const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');
const root = path.resolve(__dirname, '..');
const policyContext = { URL };
vm.runInNewContext(fs.readFileSync(path.join(root, 'kmk/browser-preview/policy.js'), 'utf8'), policyContext);
const allows = policyContext.isOltaPreviewFrame;
function frame(parentUrl, ownUrl = 'https://www.oltapazari.com.tr/default.asp') {
  const parentDocument = { location: { href: parentUrl }, defaultView: { frameElement: null } };
  const frameElement = { ownerDocument: parentDocument, closest() { return this; } };
  return { document: { defaultView: { frameElement } }, location: { href: ownUrl } };
}
const expected = 'https://www.oltapazari.com.tr/preview?oltapazariyeni';
assert(allows(frame(expected)));
assert(allows(frame(expected, 'https://www.oltapazari.com.tr/olta-makineleri')));
assert(!allows(frame('https://www.oltapazari.com.tr/')));
assert(!allows(frame('https://www.oltapazari.com.tr/preview?progressive')));
assert(!allows(frame(expected + '&other=1')));
assert(!allows(frame('https://example.com/preview?oltapazariyeni')));
assert(!allows(frame(expected, 'https://www.oltapazari.com.tr/includes/payment.asp')));
assert(!allows(frame(expected, 'https://www.oltapazari.com.tr/OAsystem/fileManager.asp')));
assert(!allows(frame(expected, 'https://www.oltapazari.com.tr.evil.example/default.asp')));
const normal = frame(expected); normal.document.defaultView.frameElement = null;
assert(!allows(normal));
const nested = frame(expected); nested.document.defaultView.frameElement.ownerDocument.defaultView.frameElement = {};
assert(!allows(nested));
const wrongContainer = frame(expected); wrongContainer.document.defaultView.frameElement.closest = () => null;
assert(!allows(wrongContainer));
const shadowedParent = frame(expected); shadowedParent.parent = { unrelatedPageVariable: true };
assert(allows(shadowedParent), 'Page-owned parent alias must not defeat the DOM frame check');
const inaccessible = frame(expected); Object.defineProperty(inaccessible.document.defaultView, 'frameElement', { get() { throw Error('cross origin'); } });
assert(!allows(inaccessible));

const out = path.join(root, 'kmk/release/browser-preview-extension');
const manifest = JSON.parse(fs.readFileSync(path.join(out, 'manifest.json')));
assert.equal(manifest.manifest_version, 3);
assert.equal(manifest.content_scripts[0].world, 'MAIN');
assert(!manifest.permissions && !manifest.host_permissions && !manifest.background);
assert(!manifest.content_scripts[0].css, 'No stylesheet may be loaded before the context guard');
const bundle = fs.readFileSync(path.join(out, 'preview.js'), 'utf8');
assert(bundle.includes(fs.readFileSync(path.join(root, 'kmk/theme/oltapazari.js'), 'utf8')));
assert(!/\b(?:fetch|XMLHttpRequest|localStorage|sessionStorage|sendBeacon|eval)\s*\(/.test(bundle));

(async () => {
  const captured = JSON.parse(fs.readFileSync(path.join(root, '.local/kmk/manifest.json')));
  const html = fs.readFileSync(path.join(root, '.local/kmk', captured.pages['/'].file), 'utf8')
    .replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  // A normal top-level storefront must remain byte-for-byte unchanged.
  const plain = new JSDOM(html, { url: 'https://www.oltapazari.com.tr/', runScripts: 'outside-only' });
  const before = plain.serialize(); plain.window.eval(bundle);
  assert.equal(plain.serialize(), before); plain.window.close();

  const outer = new JSDOM('<div id="demo-iframe-holder"><iframe src="https://www.oltapazari.com.tr/default.asp"></iframe></div>',
    { url: expected, runScripts: 'outside-only', pretendToBeVisual: true });
  const child = outer.window.document.querySelector('iframe').contentWindow;
  child.document.open(); child.document.write(html); child.document.close();
  await new Promise(resolve => child.document.readyState === 'complete' ? resolve() : child.addEventListener('load', resolve, { once: true }));
  child.matchMedia = () => ({ matches: false });
  child.HTMLDialogElement.prototype.showModal = function() { this.open = true; };
  child.HTMLDialogElement.prototype.close = function() { this.open = false; };
  // Reproduce the live guest-checkout state: native runtime removes login-only menus.
  child.document.querySelectorAll('.sub-user-menu .offline-account-menu, .sub-user-menu .login-menu').forEach(x => x.remove());
  [...child.document.querySelectorAll('a[href]')].filter(x => new URL(x.href).pathname === '/giris').forEach(x => x.remove());
  const form = child.document.querySelector('#search-form');
  const formBefore = form.outerHTML;
  child.eval(bundle);
  assert(child.document.body.classList.contains('op-v2'));
  const mobile = child.document.querySelector('.op-mobile-nav');
  assert.equal(mobile.children.length, 5, 'Guest checkout must retain all five mobile destinations');
  assert.equal(new URL([...mobile.children].find(x => x.textContent === 'Favorilerim').href).pathname, '/giris');
  assert.equal(new URL(mobile.lastElementChild.href).pathname, '/giris');

  assert.equal(child.document.querySelectorAll('[data-op-browser-preview-style]').length, 1);
  assert.equal(child.document.querySelectorAll('.op-hero-slide').length, 3);
  assert([...child.document.querySelectorAll('.op-hero-slide img')].every(x => x.src.startsWith('data:image/jpeg;base64,')));
  assert.equal(child.document.querySelector('#search-form'), form, 'Native form node is retained');
  assert.equal(form.getAttribute('method'), 'GET');
  assert.equal(form.querySelector('input').name, 'w');
  assert.equal(child.document.querySelectorAll('script[data-op-theme-config]').length, 0);
  child.eval(bundle);
  assert.equal(child.document.querySelectorAll('.op-hero').length, 1, 'Repeated activation must not duplicate layout');
  assert(formBefore.includes('id="search-form"'));
  outer.window.close();
  console.log('PASS preview context isolation, unchanged normal storefront, shared theme, embedded photos, native form and repeated activation');
})().catch(error => { console.error(error); process.exitCode = 1; });
