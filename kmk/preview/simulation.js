/* LOCAL ONLY: sample shopping state. No credentials, KMK writes, orders or payments. */
(()=>{
  if(document.body.dataset.previewCompat==='true')return;
  const storageKey='oltapazari-preview-shopping-v1',prefix=document.body.dataset.previewPrefix||'';
  let state;try{state=JSON.parse(localStorage.getItem(storageKey));}catch{}
  if(!state||!Array.isArray(state.cart)||!Array.isArray(state.favorites))state={cart:[],favorites:[]};
  state.cart=state.cart.filter(x=>typeof x.id==='string'&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=999&&typeof x.variant==='string');
  state.favorites=state.favorites.filter(x=>typeof x==='string');
  const catalog=fetch(prefix+'/__catalog').then(r=>{if(!r.ok)throw Error('catalog');return r.json();}).catch(()=>[]);
  const money=n=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY'}).format(n);
  function save(){localStorage.setItem(storageKey,JSON.stringify(state));badges();}
  function badges(){document.querySelectorAll('.cartCount').forEach(x=>x.textContent=state.cart.reduce((sum,x)=>sum+x.qty,0));document.querySelectorAll('.add-wishlist').forEach(a=>{const id=a.closest('[data-productsid]')?.dataset.productsid;if(id){const active=state.favorites.includes(id);a.setAttribute('aria-pressed',String(active));a.title=active?'Favorilerimden çıkar':'Favorilerime ekle';}});}
  function notice(message){document.dispatchEvent(new CustomEvent('kmk-preview-notice',{detail:message}));}
  function toast(message){let x=document.querySelector('.preview-toast');if(!x){x=document.createElement('div');x.className='preview-toast';x.setAttribute('role','status');document.body.append(x);}x.textContent=message;clearTimeout(toast.timer);toast.timer=setTimeout(()=>x.remove(),3500);}
  const route=document.body.dataset.previewRoute||location.pathname;
  const favoriteRoute=new URLSearchParams(location.search).has('favorilerim')||route.includes('favorilerim')||location.pathname.replace(/\/$/,'').endsWith('/favorilerim');
  function applyCustomer(){if(!state.customer)return;document.body.classList.remove('user-not-logged');document.body.classList.add('user-logged','user-logged-in');document.querySelectorAll('.user-variable-area').forEach(x=>x.textContent='Örnek Kullanıcı');document.querySelectorAll('.op-mobile-nav a,.op-menu-shortcuts a').forEach(a=>{if(a.textContent.trim()==='Hesabım')a.href=prefix+'/hesabim';});}
  applyCustomer();
  document.addEventListener('submit',event=>{if(event.target.querySelector('input[name=login_mail]')&&event.target.querySelector('input[name=login_psw]')){event.preventDefault();event.stopImmediatePropagation();state.customer=true;save();location.href=prefix+'/hesabim';}},true);

  function renderSimpleCart(items){
    const main=document.querySelector('#main');if(!main)return;
    const wrap=document.createElement('div');wrap.className='op-preview-cart';
    const heading=document.createElement('h1');heading.textContent='Sepetim';
    const note=document.createElement('p');note.className='preview-cart-note';note.textContent='Yerel deneme sepeti · Fiyat ve kargo son doğrulaması KMK’de yapılır. Sipariş oluşturulmaz.';
    const list=document.createElement('div');list.className='op-preview-cart-list';
    for(const item of items){
      const row=document.createElement('div');row.className='op-preview-cart-row';row.dataset.previewItem=item.id+'|'+item.variant;
      const image=document.createElement('img');image.src=item.product.image;image.alt=item.product.title;
      const info=document.createElement('div');info.className='op-preview-cart-info';const title=document.createElement('a');title.href=prefix+item.product.href;title.textContent=item.product.title;const variant=document.createElement('span');variant.textContent=item.variant||'';info.append(title,variant);
      const qty=document.createElement('div');qty.className='op-preview-cart-qty';const down=document.createElement('button');down.type='button';down.className='number-down';down.textContent='−';const value=document.createElement('span');value.textContent=item.qty;const up=document.createElement('button');up.type='button';up.className='number-up';up.textContent='+';qty.append(down,value,up);
      const total=document.createElement('strong');total.textContent=money(item.product.price*item.qty);
      const remove=document.createElement('button');remove.type='button';remove.className='product-remove';remove.textContent='Kaldır';
      row.append(image,info,qty,total,remove);list.append(row);
    }
    const sum=document.createElement('div');sum.className='op-preview-cart-total';const total=items.reduce((value,item)=>value+item.product.price*item.qty,0);sum.textContent='Toplam '+money(total);
    const buy=document.createElement('button');buy.type='button';buy.id='cartComplete';buy.className='btn btn-success';buy.textContent='Satın Al';
    wrap.append(heading,note,list,sum,buy);main.replaceChildren(wrap);
  }

  async function renderCart(){
    const rows=await catalog,items=state.cart.map(entry=>({...entry,product:rows.find(p=>p.id===entry.id)})).filter(x=>x.product);
    if(!items.length){
      const main=document.querySelector('#main');
      if(main){const box=document.createElement('div');box.className='op-empty-cart';const heading=document.createElement('h1');heading.textContent='Sepetin boş';const text=document.createElement('p');text.textContent='Henüz bir ürün eklemedin. Kategorilere göz atıp avına uygun ekipmanı seçebilirsin.';const cta=document.createElement('a');cta.href=prefix+'/balikcilik';cta.textContent='Alışverişe başla';box.append(heading,text,cta);main.replaceChildren(box);}
      return;
    }
    const response=await fetch(prefix+'/__cart-template');if(!response.ok){renderSimpleCart(items);return;}
    const parsed=new DOMParser().parseFromString(await response.text(),'text/html'),main=parsed.querySelector('#main');if(!main)return;
    const table=main.querySelector('.shopping-cart-table'),body=table?.querySelector('tbody'),example=body?.querySelector('tr');if(!example)return;
    const rowTemplate=example.cloneNode(true);body.replaceChildren();
    for(const item of items){const row=rowTemplate.cloneNode(true);row.dataset.previewItem=item.id+'|'+item.variant;
      row.querySelectorAll('a:not(.product-remove):not(.number-up):not(.number-down)').forEach(a=>{a.href=prefix+item.product.href;a.title=item.product.title;});
      const image=row.querySelector('img');if(image){image.src=item.product.image;image.alt=item.product.title;}
      const title=row.querySelector('.td-name .title');if(title)title.textContent=item.product.title+(item.variant?' · '+item.variant:'');
      row.querySelectorAll('.td-price,.td-name .price').forEach(x=>x.textContent=money(item.product.price));
      row.querySelectorAll('.td-total,.td-name .total').forEach(x=>x.textContent=money(item.product.price*item.qty));
      const input=row.querySelector('.products-qty');if(input){input.value=item.qty;input.type='number';input.min='1';input.max='999';input.setAttribute('aria-label',item.product.title+' adedi');}
      row.querySelector('.number-down')?.classList.remove('disabled');body.append(row);
    }
    main.querySelectorAll('.table-box').forEach((box,i)=>{if(i>0)box.remove();});
    const store=main.querySelector('#shopping-cart .title.bg');if(store){store.replaceChildren();store.textContent='Seçtiğin ürünler';}
    const total=items.reduce((sum,x)=>sum+x.qty*x.product.price,0);
    const summary=main.querySelector('#shopping-payment table tbody');if(summary){summary.replaceChildren();for(const [name,value] of [['Ürünler',money(total)],['Kargo','Teslimatta hesaplanır'],['Toplam',money(total)]]){const tr=document.createElement('tr');for(const valuePart of [name,value]){const td=document.createElement('td');td.textContent=valuePart;tr.append(td);}summary.append(tr);}const tr=document.createElement('tr'),td=document.createElement('td'),button=document.createElement('button');td.colSpan=2;button.type='button';button.id='cartComplete';button.className='btn checkout btn-success';button.textContent='Satın Al';td.append(button);tr.append(td);summary.append(tr);}
    const hint=document.createElement('p');hint.className='preview-cart-note';hint.textContent='Yerel deneme sepeti · Fiyat ve kargo son doğrulaması KMK’de yapılır. Sipariş oluşturulmaz.';main.querySelector('#shopping-cart')?.prepend(hint);
    document.querySelector('#main')?.replaceWith(main);badges();
  }
  async function renderFavorites(){
    const rows=await catalog;let content=document.querySelector('#main .content');
    if(!content){content=document.querySelector('#main');if(!content)return;content.classList.add('op-favorites-content');}
    document.title='Favorilerim - Olta Pazarı';document.body.classList.add('op-favorites-page');
    const heading=document.createElement('h1');heading.className='op-account-heading';heading.textContent='Favorilerim';const grid=document.createElement('div');grid.className='op-preview-favorites';
    for(const product of rows.filter(x=>state.favorites.includes(x.id))){
      const card=document.createElement('div');card.className='product';const inner=document.createElement('div');inner.className='default';
      const imageLink=document.createElement('a');imageLink.href=prefix+product.href;const image=document.createElement('img');image.src=product.image;image.alt=product.title;const imageBox=document.createElement('div');imageBox.className='product-image';imageBox.append(image);imageLink.append(imageBox);
      const description=document.createElement('div');description.className='product-description';const name=document.createElement('h3');name.className='product-name';const link=document.createElement('a');link.href=prefix+product.href;link.textContent=product.title;name.append(link);const price=document.createElement('p');price.className='price';price.textContent=money(product.price);description.append(name,price);
      const actions=document.createElement('div');actions.className='actions-holder';actions.dataset.productsid=product.id;const remove=document.createElement('button');remove.type='button';remove.className='add-wishlist';remove.textContent='Favorilerimden çıkar';actions.append(remove);inner.append(imageLink,description,actions);card.append(inner);grid.append(card);
    }
    if(!grid.children.length){const empty=document.createElement('p');empty.className='op-empty-results';empty.textContent='Henüz favorin yok. Ürün kartlarındaki kalple ekleyebilirsin.';grid.append(empty);}
    content.replaceChildren(heading,grid);badges();
  }
  document.addEventListener('click',async event=>{
    const a=event.target.closest('a,button');if(!a)return;
    if(a.closest('.op-mobile-nav')&&a.textContent.trim()==='Favorilerim'){event.preventDefault();event.stopImmediatePropagation();location.href=prefix+'/hesabim?favorilerim';return;}
    if(a.getAttribute('href')===prefix+'/cikis'){event.preventDefault();event.stopImmediatePropagation();state.customer=false;save();location.href=prefix+'/';return;}
    if(a.matches('#fbLogin')){event.preventDefault();event.stopImmediatePropagation();notice('Bu önizlemede harici hesap bağlantısı yapılmaz. Örnek e-posta ve parola ile yerel müşteri ekranını açabilirsin.');return;}
    if(a.matches('.product-gallery-item,#zoom-images-button')){event.preventDefault();event.stopImmediatePropagation();const source=a.querySelector('img')||document.querySelector('.product-image-slider .slick-current img');if(!source)return;const dialog=document.createElement('dialog');dialog.className='preview-image-dialog';const image=document.createElement('img');image.src=source.src;image.alt=source.alt;const close=document.createElement('button');close.type='button';close.textContent='Kapat';close.setAttribute('aria-label','Ürün görselini kapat');close.addEventListener('click',()=>dialog.close());dialog.append(close,image);document.body.append(dialog);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{dialog.remove();a.focus();},{once:true});dialog.showModal();return;}
    if(a.matches('.add-cart')){
      event.preventDefault();event.stopImmediatePropagation();const form=a.closest('form')||document.querySelector('#add-cart-form');if(!form)return;
      const missing=[...form.querySelectorAll('select.variants')].find(x=>!x.value);
      if(missing){missing.setCustomValidity('Lütfen ürün seçeneğini belirle.');missing.reportValidity();missing.focus();return;}
      const rows=await catalog,id=form.dataset.productsid,product=rows.find(x=>x.id===id);if(!product){notice('Bu ürün yerel deneme kataloğunda bulunmuyor.');return;}
      const quantity=form.querySelector('[name=productsQty]'),qty=Number(quantity?.value||1),max=Number(quantity?.max||999);
      if(!Number.isInteger(qty)||qty<1||qty>max){quantity?.setCustomValidity('Geçerli bir adet seç.');quantity?.reportValidity();return;}
      const variant=[...form.querySelectorAll('select.variants')].map(x=>x.options[x.selectedIndex]?.textContent||'').join(' · '),existing=state.cart.find(x=>x.id===id&&x.variant===variant);
      if(existing)existing.qty=Math.min(max,existing.qty+qty);else state.cart.push({id,qty,variant});save();toast('Ürün deneme sepetine eklendi.');
      if(a.classList.contains('btn-warning'))location.href=prefix+'/sepetim';return;
    }
    if(a.matches('.add-wishlist')){
      event.preventDefault();event.stopImmediatePropagation();const id=a.closest('[data-productsid]')?.dataset.productsid;if(!id)return;
      state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];save();toast(state.favorites.includes(id)?'Deneme favorilerine eklendi.':'Deneme favorilerinden çıkarıldı.');if(favoriteRoute)renderFavorites();return;
    }
    if(a.matches('.product-quick')){event.preventDefault();event.stopImmediatePropagation();const link=a.closest('.product')?.querySelector('.product-name a');if(link)location.href=link.href;return;}
    if(a.matches('.number-up,.number-down')&&a.closest('#add-cart-form')){event.preventDefault();event.stopImmediatePropagation();const input=document.querySelector('#productQuantity');if(input){input.value=Math.max(1,Math.min(Number(input.max)||999,(Number(input.value)||1)+(a.matches('.number-up')?1:-1)));input.dispatchEvent(new Event('input',{bubbles:true}));}return;}
    const row=a.closest('[data-preview-item]');
    if(row&&a.matches('.product-remove,.number-up,.number-down')){
      event.preventDefault();event.stopImmediatePropagation();const [id,...parts]=row.dataset.previewItem.split('|'),variant=parts.join('|'),item=state.cart.find(x=>x.id===id&&x.variant===variant);if(!item)return;
      if(a.matches('.product-remove'))state.cart=state.cart.filter(x=>x!==item);else item.qty=Math.max(1,Math.min(999,item.qty+(a.matches('.number-up')?1:-1)));save();if(!state.cart.length)location.reload();else renderCart();return;
    }
    if(route.split('?')[0]==='/sepetim'&&a.matches('#main header a.text-warning')&&a.textContent.trim()==='Ürünleri Sil'){event.preventDefault();event.stopImmediatePropagation();state.cart=[];save();location.reload();return;}
    if(a.matches('#cartComplete,#couponActionBtn')){event.preventDefault();event.stopImmediatePropagation();notice('Bu yerel arayüz önizlemesidir. Gerçek ödeme, sipariş ve kupon işlemi yapılmaz.');}
  },true);
  document.addEventListener('input',event=>{if(event.target.matches('select.variants,[name=productsQty]'))event.target.setCustomValidity('');});
  document.addEventListener('change',event=>{if(event.target.matches('select.variants'))event.target.setCustomValidity('');const input=event.target.closest('[data-preview-item] .products-qty');if(input){const row=input.closest('[data-preview-item]'),[id,...parts]=row.dataset.previewItem.split('|'),variant=parts.join('|'),item=state.cart.find(x=>x.id===id&&x.variant===variant),qty=Number(input.value);if(item&&Number.isInteger(qty)&&qty>=1&&qty<=999){item.qty=qty;save();renderCart();}}});
  function init(){applyCustomer();badges();if(route.split('?')[0]==='/giris'){const form=document.querySelector('input[name=login_mail]')?.closest('form');if(form){const hint=document.createElement('p');hint.className='preview-cart-note';hint.textContent='Önizleme için örnek bilgiler kullan. Gerçek oturum açılmaz; e-posta ve parola kaydedilmez.';form.prepend(hint);}}if(route.split('?')[0]==='/sepetim')renderCart().catch(()=>notice('Deneme sepeti yüklenemedi.'));if(favoriteRoute)renderFavorites();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
