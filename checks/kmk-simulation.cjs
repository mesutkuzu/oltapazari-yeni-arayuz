const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const {JSDOM}=require('jsdom');
const base='http://127.0.0.1:4173',source=fs.readFileSync(path.join(__dirname,'../kmk/preview/simulation.js'),'utf8');
const key='oltapazari-preview-shopping-v1';
async function load(route,state){const html=await fetch(base+route).then(r=>r.text());const dom=new JSDOM(html,{url:base+route,runScripts:'outside-only'});dom.window.fetch=url=>fetch(base+url);if(state)dom.window.localStorage.setItem(key,state);dom.window.eval(source);dom.window.document.dispatchEvent(new dom.window.Event('DOMContentLoaded'));return dom;}
async function until(fn){for(let i=0;i<80;i++){if(fn())return;await new Promise(r=>setTimeout(r,25));}throw Error('Local simulation did not finish');}
(async()=>{
 const product=await load('/hk-bait-krill-5-cm-karides-kokulu-silikon-teke-yemi-6-adet');const w=product.window,d=w.document;
 const form=d.querySelector('#add-cart-form'),button=form.querySelector('.btn-success.add-cart');assert(button);
 button.click();await new Promise(r=>setTimeout(r,50));assert(!w.localStorage.getItem(key),'Missing variant must block cart addition');
 const variant=form.querySelector('select.variants');variant.value=variant.options[1].value;variant.dispatchEvent(new w.Event('change',{bubbles:true}));button.click();
 await until(()=>!!w.localStorage.getItem(key));let state=JSON.parse(w.localStorage.getItem(key));assert.equal(state.cart.length,1);assert.equal(state.cart[0].qty,1);assert(state.cart[0].variant.includes('Turuncu'));
 const cart=await load('/sepetim',JSON.stringify(state)),c=cart.window.document;
 await until(()=>c.querySelector('[data-preview-item]'));assert(c.querySelector('.shopping-cart-table'));assert.equal(c.querySelector('.products-qty').value,'1');
 c.querySelector('[data-preview-item] .number-up').click();await until(()=>c.querySelector('.products-qty')?.value==='2');
 state=JSON.parse(cart.window.localStorage.getItem(key));assert.equal(state.cart[0].qty,2);assert(c.querySelector('#shopping-payment').textContent.includes('360'));
 let blocked=false;c.addEventListener('kmk-preview-notice',()=>blocked=true);c.querySelector('#cartComplete').click();assert(blocked,'Payment must remain local-only and explicit');
 product.window.close();cart.window.close();process.stdout.write('PASS local sample shopping: required variant, cart add, native cart template, quantity/total update and payment block. No KMK writes.\n');
})().catch(e=>{console.error(e);process.exit(1);});
