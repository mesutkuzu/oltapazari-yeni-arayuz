/* OFFLINE ONLY. The deployable theme does not mock commerce or authentication. */
(() => {
  'use strict';
  document.body.classList.remove('load');
  document.querySelectorAll('.load').forEach(e => e.classList.remove('load'));
  document.querySelectorAll('img[data-original],img[data-src]').forEach(e => {e.src=e.dataset.original||e.dataset.src;e.classList.remove('lazy');});
  const prefix=document.body.dataset.previewPrefix??('/__kmk/'+document.body.dataset.previewMode);
  const fixtureRoutes=JSON.parse(document.body.dataset.previewFixtures||'{}');
  const dialog=document.createElement('dialog');dialog.className='offline-dialog';
  dialog.innerHTML='<h2>Yerel önizleme</h2><p></p><button type="button">Kapat</button>';
  document.body.append(dialog);
  dialog.querySelector('button').onclick=()=>dialog.close();
  function note(message){dialog.querySelector('p').textContent=message;if(!dialog.open)dialog.showModal();}
  document.addEventListener('kmk-preview-notice',event=>note(event.detail));
  document.addEventListener('submit',event=>{
    event.preventDefault();event.stopImmediatePropagation();
    if(event.target.id==='search-form'){
      const w=new FormData(event.target).get('w');
      if(String(w||'').trim().length<3){const input=event.target.querySelector('[name=w]');input.setCustomValidity('En az 3 karakter yaz.');input.reportValidity();return;}
      location.href=prefix+'/arama?w='+encodeURIComponent(w||'');
    }else if(['category-search','price-search'].includes(event.target.id)){
      const params=new URLSearchParams(location.search);
      for(const [key,value] of new FormData(event.target)){if(String(value).trim()&&!String(value).includes('Ürün, marka'))params.set(key,value);else params.delete(key);}
      const route=document.body.dataset.previewRoute.split('?')[0];location.href=prefix+route+'?'+params;
    }else note('Bu gerçek KMK formunun görünümüdür. Sunucuya gönderim kapalı. Giriş, kayıt, ödeme ve hesap değişikliği yapılmaz.');
  },true);
  document.querySelectorAll('#search-form input[name=w]').forEach(input=>{
    const placeholder='Ürün, marka veya mağaza ara';
    if(input.value===placeholder)input.value='';input.placeholder='Ürün, marka ara';
  });
  function fieldChanged(event){
    if(!event.target.matches('.form-datas input,.form-datas select,.form-datas textarea'))return;
    const field=event.target.closest('.form-item')||event.target.parentElement;
    let hint=field.querySelector('.offline-field-note');
    if(!hint){hint=document.createElement('small');hint.className='offline-field-note';hint.setAttribute('role','status');field.append(hint);}
    hint.textContent='Yalnız yerel önizleme. Değişiklik hesaba kaydedilmedi.';
  }
  document.addEventListener('input',event=>{if(event.target.matches('#search-form input[name=w]'))event.target.setCustomValidity('');fieldChanged(event);});
  document.addEventListener('change',fieldChanged);
  document.addEventListener('change',event=>{
    if(event.target.id!=='sort-by-select')return;
    const select=event.target,option=select.selectedOptions[0],anchor=document.getElementById(select.value);if(!anchor)return;
    const mode=anchor.dataset.value,direction=option.dataset.sort;
    if(['price','name'].includes(mode)){
      const params=new URLSearchParams(location.search);params.set('preview_sort',mode==='name'&&direction==='asc'?'name':mode+'-'+direction);
      location.href=prefix+document.body.dataset.previewRoute.split('?')[0]+'?'+params;
    }else note('Bu sıralama gerçek KMK verisine ihtiyaç duyar. Yerel katalog yalnız ad ve fiyat sıralamasını destekler.');
  });
  document.addEventListener('click',event=>{
    const a=event.target.closest('a,button');if(!a)return;
    if(a.closest('.offline-dialog')||a.matches('[data-op-menu], [data-op-close]'))return;
    const rawHref=a.getAttribute('href')||'';
    if(prefix&&rawHref.startsWith(prefix)){
      const parsed=new URL(a.href),source=parsed.pathname.slice(prefix.length)+parsed.search;
      if(fixtureRoutes[source]){event.preventDefault();location.href=prefix+fixtureRoutes[source]+parsed.hash;return;}
    }
    if(a.closest('.nav-tabs')&&rawHref.startsWith('#')){
      const target=document.getElementById(rawHref.slice(1));
      if(target){event.preventDefault();const tabs=a.closest('.tabs');tabs?.querySelectorAll('.tab-pane').forEach(p=>p.classList.toggle('active',p===target));a.closest('.nav-tabs').querySelectorAll('li').forEach(li=>li.classList.toggle('active',li.contains(a)));return;}
    }
    if(rawHref&&!rawHref.startsWith('#')){
      try{if(new URL(rawHref,location.href).origin!==location.origin){event.preventDefault();note('Bu bağlantı harici bir hizmete gider. Önizlemede dış gezinme kapalı.');return;}}catch{}
    }
    if(a.matches('.sort[data-mode="o"]')){
      event.preventDefault();const mode=a.dataset.value;
      if(['price','name'].includes(mode)){const params=new URLSearchParams(location.search);params.set('preview_sort',mode==='price'?'price-asc':'name');location.href=prefix+document.body.dataset.previewRoute.split('?')[0]+'?'+params;}
      else note('Bu sıralama sunucudaki satış ve değerlendirme verilerini kullanır. Yerel önizlemede yalnız ürün adı ve fiyat sıralaması gösterilir.');return;
    }
    if(a.closest('.op-v2-menu'))return;
    if(a.matches('.alert .close')){event.preventDefault();a.closest('.alert').remove();return;}
    if(a.closest('#menu-cart-data')||a.getAttribute('href')===prefix+'/sepetim')return;
    if(a.matches('[data-toggle="modal"],.product-quick,#addQuickProduct,[id*=addCart],[id*=addBasket]')){
      if((document.body.dataset.previewCompat==='true'||document.body.dataset.previewUi==='native-presentation')&&a.matches('[data-toggle="modal"]')&&['#modalWishlist','#modalLogin','#modalAskStore','#modalAskUser'].includes(a.getAttribute('data-target')))return;
      event.preventDefault();note('Kaynak KMK kontrolü korundu. Bu oturum anonim bir sayfa kopyasıdır; ürün ekleme, favori ve satıcıya mesaj işlemi canlıya gönderilmez.');return;
    }
    if(a.matches('.user-area')){event.preventDefault();location.href=prefix+(fixtureRoutes['/hesabim']||(document.body.classList.contains('user-logged')?'/hesabim':'/giris'));}
    if(a.matches('.flag_link1,#selectLangID')||a.closest('.translate-currency-box')){
      event.preventDefault();note('Dil ve kur arayüzü kaynakta korunuyor. Google çeviri ve KMK kur/oturum servisi yerel önizlemede çalıştırılmıyor.');
    }
    if(a.matches('.next,.prev')){
      event.preventDefault();const rail=a.closest('.carousel-box')?.querySelector('.carousel');rail?.scrollBy({left:a.matches('.next')?500:-500,behavior:'smooth'});
    }
  },true);
  // Preview-only countdown display: source spans/data-end stay authoritative in KMK.
  function previewCountdowns(){
    const parse=(value)=>{const m=String(value||'').match(/^(\d{4})[\/.-](\d{1,2})[\/.-](\d{1,2})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?/);if(!m)return null;const d=new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5],+(m[6]||0));return isNaN(d)?null:d;};
    document.querySelectorAll('.product .limit-offer[data-end]').forEach(el=>{
      const target=parse(el.dataset.end),left=target?target-Date.now():-1;
      if(left<=0){el.style.display='none';return;}
      if(!el.querySelector('.county-days')){
        el.innerHTML='<span class="county-days-wrapper first"><span class="county-days loaded"></span></span><span class="county-hours-wrapper separator-left"><span class="county-hours loaded"></span></span><span class="county-minutes-wrapper separator-left"><span class="county-minutes loaded"></span></span><span class="county-seconds-wrapper separator-left last"><span class="county-seconds loaded"></span></span><div class="clearfix"></div><span class="county-label-days">gün</span><span class="county-label-hours">saat</span><span class="county-label-minutes">dak</span><span class="county-label-seconds">san</span>';
        el.classList.add('op-countdown');el.classList.remove('op-countdown-empty');el.dataset.opPreviewCountdown='true';
      }
      const values=[Math.floor(left/86400000),Math.floor(left/3600000)%24,Math.floor(left/60000)%60,Math.floor(left/1000)%60];
      ['.county-days','.county-hours','.county-minutes','.county-seconds'].forEach((selector,index)=>{const node=el.querySelector(selector);if(node)node.textContent=String(values[index]);});
    });
  }
  previewCountdowns();setInterval(previewCountdowns,1000);
  const status=document.createElement('div');status.className='offline-indicator';status.textContent=document.body.dataset.previewSource?'Girişli şablon · Örnek veriler':'Statik önizleme · Canlı işlem yok';if(parent===window&&prefix)document.body.append(status);if(!prefix){const footer=document.querySelector('#footer');if(footer){const hint=document.createElement('p');hint.className='offline-footer-note';hint.textContent='Arayüz önizlemesi · Gerçek sipariş ve ödeme alınmaz.';footer.append(hint);}}
  if(parent!==window)parent.postMessage({type:'kmk-page',route:document.body.dataset.previewRoute,title:document.title,mode:document.body.dataset.previewMode},location.origin);
})();
