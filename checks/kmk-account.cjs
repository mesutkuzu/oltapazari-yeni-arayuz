const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const source=fs.readFileSync(path.join(__dirname,'../kmk/theme/oltapazari.js'),'utf8');
const offline=fs.readFileSync(path.join(__dirname,'../kmk/preview/offline.js'),'utf8');
const base='http://127.0.0.1:4173';
const controls=d=>[...d.querySelectorAll('#main input,#main select,#main textarea')].map(e=>({tag:e.tagName,id:e.id,name:e.name,type:e.type,value:e.value}));
(async()=>{
  const inventory=await fetch(base+'/__manifest').then(r=>r.json());
  const records=Object.entries(inventory.pages).filter(([,r])=>r.fixture);
  assert(records.length>=7,'Expected the seven sanitized customer layouts');
  for(const [route] of records){
    const html=await fetch(base+'/__kmk/new'+route).then(r=>r.text());
    const dom=new JSDOM(html.replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi,''),{url:route.endsWith('buyer-favorites')?base+'/hesabim?favorilerim':base+'/__kmk/new'+route,runScripts:'outside-only'});
    const w=dom.window,d=w.document;w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};
    const before=controls(d);w.eval(source);d.dispatchEvent(new w.Event('DOMContentLoaded'));
    assert(d.body.classList.contains('op-v2'),route+': shared theme not applied');
    assert.deepEqual(controls(d),before,route+': native field IDs, names or values changed');
    assert(d.querySelector('.op-mobile-nav').textContent.includes('Favorilerim'));
    assert(d.querySelectorAll('.op-mobile-nav [aria-current]').length<=1,'Only one current mobile destination');
    if(route.endsWith('buyer-favorites'))assert.equal(d.querySelector('.op-mobile-nav [aria-current]').textContent.trim(),'Favorilerim');
    assert(![...d.querySelectorAll('.op-v2-menu a')].some(a=>new URL(a.href).pathname.includes('/magaza/magazam')),'Buyer must not receive store-role shortcuts');
    assert(d.querySelector('h1'),route+': account page heading missing');
    if(route.endsWith('buyer-settings')){
      for(const anchor of d.querySelectorAll('#sidebar a[href^="#"]')){
        const href=anchor.getAttribute('href');if(href==='#')continue;
        assert([...d.querySelectorAll('.op-account-tabs a')].some(a=>a.getAttribute('href')===href),'Mobile settings must retain native section jumps: '+href);
      }
      assert.equal(d.querySelector('#usersFull').getAttribute('aria-label'),'Ad Soyad:');
      assert.equal(d.querySelector('#usersMobile').getAttribute('aria-label'),'Telefon:');
      assert.equal(d.querySelector('.alert button.close').getAttribute('aria-label'),'Bildirimi kapat');
      w.eval(offline);
      const input=d.querySelector('#usersFull');input.value='Deneme Kullanıcı';input.dispatchEvent(new w.Event('input',{bubbles:true}));
      assert(d.querySelector('.offline-field-note').textContent.includes('hesaba kaydedilmedi'),'Editing a fixture must never imply a real save');
      const external=d.querySelector('.op-v2-menu a[href^="https://"]');
      assert(external,'Expected an original external service link');
      const click=new w.MouseEvent('click',{bubbles:true,cancelable:true});external.dispatchEvent(click);
      assert(click.defaultPrevented,'External navigation from generated menus must remain blocked in the preview');
    }
    w.close();
  }
  process.stdout.write(`PASS ${records.length} sanitized customer layouts; original controls, labels, role shortcuts and headings preserved.\n`);
})().catch(error=>{console.error(error);process.exit(1);});
