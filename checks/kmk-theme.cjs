const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
const manifestPath=path.join(root,'.local/kmk/manifest.json');
if(!fs.existsSync(manifestPath))throw Error('Run python3 scripts/kmk_capture.py before the KMK contract tests.');
const manifest=JSON.parse(fs.readFileSync(manifestPath));
const entries=Object.entries(manifest.pages);
if(!process.env.KMK_TEST_OFFSET){
  const {spawnSync}=require('node:child_process');let total=0;
  for(let offset=0;offset<entries.length;offset+=10){
    const result=spawnSync(process.execPath,[__filename],{encoding:'utf8',env:{...process.env,KMK_TEST_OFFSET:String(offset+1)}});
    if(result.status!==0){process.stderr.write(result.stderr||result.stdout);process.exit(result.status||1);}
    total+=Math.min(10,entries.length-offset);
  }
  process.stdout.write(`PASS ${total} real KMK page contracts; native forms, product IDs, handlers, destinations, account roles and repeated init preserved.\n`);process.exit(0);
}
const source=fs.readFileSync(path.join(root,'kmk/theme/oltapazari.js'),'utf8');
assert(!/\b(fetch|XMLHttpRequest)\s*\(|\b(localStorage|sessionStorage)\s*[.[]/.test(source),'Theme must not implement upstream state or APIs');
const fields=d=>[...d.querySelectorAll('form')].map(f=>({id:f.id,method:f.getAttribute('method'),action:f.getAttribute('action'),
  fields:[...f.querySelectorAll('input,select,textarea,button')].map(e=>({tag:e.tagName,id:e.id,name:e.getAttribute('name'),type:e.getAttribute('type'),value:e.getAttribute('value'),onclick:e.getAttribute('onclick'),onchange:e.getAttribute('onchange'),disabled:e.disabled,required:e.required}))}));
// Accessible quantity labels are the only intended markup additions inside native product forms.
const productMarkup=d=>[...d.querySelectorAll('[data-productsid]')].map(e=>e.outerHTML.replace(/ aria-label="Adedi (artır|azalt)"/g,''));
let pages=0,enhanced=0;
const offset=Number(process.env.KMK_TEST_OFFSET)-1;
for(const [route,record] of entries.slice(offset,offset+10)){
  // Graphics and stylesheet/script text are irrelevant to native form/link contracts.
  // Omitting these large repeated payloads keeps all-page checks bounded in memory.
  const html=fs.readFileSync(path.join(root,'.local/kmk',record.file),'utf8').replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
  const dom=new JSDOM(html,{url:'https://www.oltapazari.com.tr'+route,runScripts:'outside-only'});
  const w=dom.window,d=w.document;
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
  w.matchMedia=()=>({matches:false});
  const before=fields(d);
  const hrefs=new Set([...d.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')));
  const products=productMarkup(d);
  const controls=[...d.querySelectorAll('[onclick],[onchange]')].map(e=>[e.getAttribute('onclick'),e.getAttribute('onchange')]);
  w.eval(source);d.dispatchEvent(new w.Event('DOMContentLoaded'));
  assert.deepEqual(fields(d),before,route+': native form contracts changed');
  const afterHrefs=new Set([...d.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')));
  assert([...hrefs].every(h=>afterHrefs.has(h)),route+': native destination lost');
  assert.deepEqual(productMarkup(d),products,route+': product action data changed');
  assert.deepEqual([...d.querySelectorAll('[onclick],[onchange]')].map(e=>[e.getAttribute('onclick'),e.getAttribute('onchange')]),controls,route+': native inline behavior changed');
  if(d.body.classList.contains('op-v2')){
    enhanced++;
    const menu=d.querySelector('.op-v2-menu');assert(menu,route+': menu missing');
    const publicMenu=[...menu.querySelectorAll('a')].map(a=>new URL(a.href).pathname);
    if(d.body.classList.contains('user-not-logged'))assert(!publicMenu.some(p=>p==='/cikis'||p.startsWith('/magaza/magazam')),route+': privileged account links exposed');
    const accountMenu=d.querySelector('.sub-user-menu .offline-account-menu');
    if(accountMenu)assert(d.querySelector('.op-mobile-nav').textContent.includes('Favorilerim'),route+': favorites shortcut missing');
    w.eval(source);assert.equal(d.querySelectorAll('.op-v2-menu').length,1,route+': repeated init duplicates menu');
    if(route==='/'){
      assert.equal(d.querySelectorAll('h1').length,1,'Home must expose one main heading');
      assert.equal(d.querySelectorAll('.op-home-content .op-secondary-banners').length,1,'Secondary calls to action must remain');
      assert.equal(d.querySelector('.op-banner-area .op-banner-side'),null,'Secondary campaign must not crowd the hero');
    }
  }
  pages++;w.close();
}
process.stdout.write(`PASS ${pages} real KMK page contracts; ${enhanced} enhanced; forms, product IDs, handlers, links, roles and repeated init preserved.\n`);
