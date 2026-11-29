const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..'),manifest=JSON.parse(fs.readFileSync(path.join(root,'.local/kmk/manifest.json')));
const source=fs.readFileSync(path.join(root,'.local/kmk',manifest.pages['/'].file),'utf8').replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
const snippet=fs.readFileSync(path.join(root,'docs/kmk/snippets/hero-area.html'),'utf8');
const dom=new JSDOM(source,{url:'https://www.oltapazari.com.tr/',runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window,d=w.document;
w.matchMedia=()=>({matches:false});w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'));};

// Simulate pasting the documented panel snippet into the Hero Area block.
const banner=d.querySelector('.op-banner-area');
const template=new JSDOM(snippet).window.document.querySelector('.op-banner-area');
banner.replaceChildren(...[...template.children].map(node=>d.importNode(node,true)));

w.eval(fs.readFileSync(path.join(root,'kmk/theme/oltapazari.js'),'utf8'));d.dispatchEvent(new w.Event('DOMContentLoaded'));
const hero=d.querySelector('.op-hero'), slides=[...hero.querySelectorAll('.op-hero-slide')];
assert.equal(slides.length,3,'Panel snippet must provide exactly three hero slides');
assert.equal(slides.filter(s=>!s.hidden).length,1);
assert(slides[0].querySelector('h1')?.textContent.includes('İyi bir gün'),'First panel slide must supply the page h1');
assert.deepEqual(slides.map(s=>new URL(s.querySelector('img').src).pathname),[
  '/theme/progressive/img/oltapazari/hero-coast-v1.jpg',
  '/theme/progressive/img/oltapazari/hero-lake-v1.jpg',
  '/theme/progressive/img/oltapazari/hero-boat-v1.jpg'
]);
assert(!hero.innerHTML.includes('panel-1.jpg'),'Fallback mock image must not appear');
assert.deepEqual([...slides[0].querySelectorAll('.op-hero-actions a')].map(a=>a.getAttribute('href')),[
  '/balikcilik?p=1&v=1-349%230&o=line','/balikcilik?p=1&v=1-349%231&o=line'
]);
assert(d.querySelector('.op-home-content>.op-source-hero-consumed'),'Consumed source hero must be hidden');
assert.equal(d.querySelectorAll('.op-home-content>.op-secondary-banners').length,1,'Panel side cards remain available');
const service=d.querySelector('.op-service-strip');
assert(service.textContent.includes('Bizi tanı'),'Service strip must come from the panel block');
assert.equal(service.querySelectorAll('a').length,4,'Panel service links must not be replaced by fallback links');
assert.equal(service.querySelectorAll('svg').length,4,'Panel service icons must be preserved');
assert.equal(d.querySelectorAll('h1').length,1,'Managed hero must expose one h1');
hero.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));
assert.equal(slides.findIndex(s=>!s.hidden),1,'Managed hero keeps keyboard navigation');
w.close();process.stdout.write('PASS panel-managed Hero Area snippet: three editable slides, page h1, no fallback images, managed services and side cards.\n');
