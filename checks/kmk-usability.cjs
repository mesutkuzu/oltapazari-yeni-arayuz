const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'.local/kmk/manifest.json')));
const source=fs.readFileSync(path.join(root,'kmk/theme/oltapazari.js'),'utf8');
function load(route,htmlRoute=route,prepare=()=>{}){
 const html=fs.readFileSync(path.join(root,'.local/kmk',manifest.pages[htmlRoute].file),'utf8').replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
 const dom=new JSDOM(html,{url:'https://www.oltapazari.com.tr'+route,runScripts:'outside-only',pretendToBeVisual:true});
 dom.window.matchMedia=()=>({matches:true});
 dom.window.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
 prepare(dom.window.document);dom.window.eval(source);dom.window.document.dispatchEvent(new dom.window.Event('DOMContentLoaded'));return dom;
}
const legacy=load('/'),legacyInput=legacy.window.document.querySelector('#search-form input[name=w]');
assert.equal(legacyInput.value,'','Legacy source hint must not appear as a typed search query');
assert(legacyInput.getAttribute('onblur').includes('this.value'),'Original KMK blur handler remains intact');legacy.window.close();
const search=load('/arama?w=misina','/',d=>d.querySelector('#search-form input[name=w]').value='');
const query=search.window.document.querySelector('#search-form input[name=w]');
assert.equal(query.value,'misina');assert.equal(query.name,'w');
assert.equal(query.form.getAttribute('method'),'GET');search.window.close();
const edited=load('/arama?w=misina','/',d=>d.querySelector('#search-form input[name=w]').value='örgü misina');
assert.equal(edited.window.document.querySelector('#search-form input[name=w]').value,'örgü misina','Existing input must not be overwritten');edited.window.close();
const home=load('/'),d=home.window.document;
const cards=[...d.querySelectorAll('.op-discovery-card')];assert(cards.length>=9);
for(const card of cards){assert(card.querySelector('p'));assert(card.getAttribute('aria-label').trim());assert(!card.querySelector('a,button,input'));}
assert.notEqual(d.querySelector('.op-mobile-nav a').getAttribute('href'),'#','Home cannot clone a non-navigating source account trigger');
assert.equal(new URL(d.querySelector('.op-mobile-nav a').href).pathname,'/');
assert.equal(d.querySelector('.op-skip-link').getAttribute('href'),'#main');assert.equal(d.querySelector('#main').tabIndex,-1);
assert.equal(d.querySelector('#mail_data').getAttribute('aria-label'),'E-posta adresiniz');home.window.close();
const category=load('/olta-makineleri'),c=category.window.document;
const button=c.querySelector('.op-filter-toggle'),filters=c.querySelector('#'+button.getAttribute('aria-controls'));
const form=filters.querySelector('form');button.click();assert.equal(button.getAttribute('aria-expanded'),'true');
filters.dispatchEvent(new category.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
assert.equal(button.getAttribute('aria-expanded'),'false');assert.equal(c.activeElement,button);assert.equal(filters.querySelector('form'),form);
assert(c.querySelector('.op-v2-menu a[aria-current=page][href="/olta-makineleri"]'));
category.window.close();
for(const scope of ['none','prg-home','user-logged','prg-home<script>','']){
 let before;
 const disabled=load('/olta-makineleri','/olta-makineleri',d=>{const config=d.createElement('script');config.type='application/json';config.dataset.opThemeConfig='test';config.setAttribute('data-op-page-classes',scope);d.head.append(config);before=d.documentElement.outerHTML;});
 assert.equal(disabled.window.document.documentElement.outerHTML,before,'Disabled, invalid and nonmatching scope must leave source DOM unchanged: '+scope);disabled.window.close();
}
const staged=load('/','/',d=>{const config=d.createElement('script');config.type='application/json';config.dataset.opThemeConfig='test';config.setAttribute('data-op-page-classes','prg-home');d.head.append(config);});
assert(staged.window.document.body.classList.contains('op-v2'));staged.window.close();
console.log('PASS safe page rollout gate, search query persistence, complete named discovery links, real home target, skip link, newsletter label, mobile filter escape/focus and active scope');
