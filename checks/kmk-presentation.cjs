const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const {JSDOM}=require('jsdom');
(async()=>{
 const html=await fetch('http://127.0.0.1:4173/giris').then(r=>r.text());
 const dom=new JSDOM(html.replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi,''),{url:'http://127.0.0.1:4173/giris',runScripts:'outside-only'}),w=dom.window,d=w.document;
 const fields=()=>[...d.forms].map(f=>[f.getAttribute('action'),[...f.elements].map(e=>[e.id,e.name,e.type,e.value])]);const before=fields();
 w.eval(fs.readFileSync(path.join(__dirname,'../kmk/preview/presentation.js'),'utf8'));d.dispatchEvent(new w.Event('DOMContentLoaded'));
 const row=d.querySelector('.filter-elements');assert(!row.classList.contains('hidden'),'Login content must be revealed without KMK Isotope runtime');
 assert(!d.querySelector('#login-holder').hidden);assert([...row.querySelectorAll('.box.register')].every(x=>x.hidden));
 d.querySelector('#new-costumers').click();assert(d.querySelector('#login-holder').hidden);assert([...row.querySelectorAll('.box.register')].every(x=>!x.hidden));
 d.querySelector('#login-account').click();assert(!d.querySelector('#login-holder').hidden);assert.deepEqual(fields(),before,'Presentation toggles must preserve native form contracts');
 w.close();process.stdout.write('PASS local native login presentation: visible initial form, registration/login switching and unchanged fields/actions.\n');
})().catch(e=>{console.error(e);process.exit(1);});
