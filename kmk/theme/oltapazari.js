/* KMK progressive presentation enhancement. No fetch, storage, cart or account API. */
(() => {
  'use strict';
  function init() {
    if(document.body.classList.contains('op-v2'))return;
    const header=document.querySelector('header.header');
    const nativeNav=header?.querySelector('.primary');
    const search=header?.querySelector('#search-form');
    if(!header||!nativeNav||!search)return; // Unknown KMK layout: leave its original UI intact.
    const first=(selector)=>document.querySelector(selector);
    const canonicalPath=(url)=>{
      // Same function in offline fixtures and production; fixture prefixes are evidence only.
      try{return new URL(url,location.href).pathname.replace(/^\/__kmk\/(new|current)/,'')||'/';}catch{return '';}
    };
    const findLink=(path)=>[...document.querySelectorAll('a[href]')].find(a=>canonicalPath(a.href)===path);
    const link=(source,label)=>{
      const a=document.createElement('a');a.href=source.getAttribute('href');a.textContent=label||source.textContent.trim();return a;
    };
    const menu=document.createElement('dialog');menu.className='op-v2-menu';menu.id='op-v2-menu';
    if(typeof menu.showModal!=='function')return; // Keep the native KMK UI in older browsers.
    menu.setAttribute('aria-labelledby','op-v2-menu-title');
    menu.innerHTML='<div class="op-menu-head"><div><span>OLTA PAZARI</span><h2 id="op-v2-menu-title">Neye ihtiyacın var?</h2></div><button type="button" data-op-close aria-label="Menüyü kapat">×</button></div><label class="op-menu-search">Kategori veya hizmet ara<input type="search" placeholder="Örn. spin, misina, sipariş" autocomplete="off"></label><nav class="op-menu-shortcuts" aria-label="Alışveriş kısayolları"></nav><div class="op-menu-results" aria-live="polite"></div><nav class="op-menu-list" aria-label="Tüm kategoriler ve hizmetler"></nav>';
    const all=new Map();
    const userLogged=document.body.classList.contains('user-logged')||document.body.classList.contains('user-logged-in');
    const storeLogged=document.body.classList.contains('store-logged')||document.body.classList.contains('store-logged-in');
    const accountSelectors=['.sub-user-menu .default-menu a[href]'];
    if(userLogged)accountSelectors.push('.sub-user-menu .user-account-menu a[href]');
    else accountSelectors.push('.sub-user-menu .login-menu a[href]','.sub-user-menu .offline-account-menu a[href]');
    if(storeLogged)accountSelectors.push('.sub-user-menu .store-account-menu a[href]');
    const candidates=[...nativeNav.querySelectorAll('a[href]'),...document.querySelectorAll(accountSelectors.join(',')),...document.querySelectorAll('.main-nav a[href], #footer a[href], .application-box a[href]')];
    candidates.forEach(a=>{
      const href=a.getAttribute('href');const label=(a.getAttribute('title')||a.textContent).replace(/Tüm Ürünler/g,'').replace(/\s+/g,' ').trim();
      if(!href||href.startsWith('#')||href.startsWith('javascript:')||!label||all.has(href+'|'+label))return;
      all.set(href+'|'+label,{href,label});
    });
    const menuList=menu.querySelector('.op-menu-list');
    for(const {href,label} of all.values()){const a=document.createElement('a');a.href=href;a.textContent=label;a.dataset.opLabel=label.toLocaleLowerCase('tr-TR');menuList.append(a);}
    menuList.hidden=true;
    const groups=document.createElement('nav');groups.className='op-menu-groups';groups.setAttribute('aria-label','Kategori ve hizmet grupları');
    const grouped=new Set();
    const addGroup=(label,sources)=>{
      const details=document.createElement('details'),summary=document.createElement('summary'),links=document.createElement('div');summary.textContent=label;details.append(summary,links);
      const seen=new Set();sources.forEach(a=>{const href=a.getAttribute('href');if(!href||href.startsWith('#')||seen.has(href))return;seen.add(href);grouped.add(href);links.append(link(a,a.textContent.replace(/Tüm Ürünler/g,'').replace(/\s+/g,' ').trim()||a.title));});
      if(links.childElementCount)groups.append(details);
    };
    nativeNav.querySelectorAll('.navbar-nav > li:not(.tum-kategoriler)').forEach(li=>{
      const a=li.querySelector(':scope > a[href]');if(!a)return;
      const children=[...li.querySelectorAll('a[href]')];
      if(children.length>1)addGroup(a.textContent.trim(),children);
      else{groups.append(link(a));grouped.add(a.getAttribute('href'));}
    });
    addGroup('Hesap ve müşteri hizmetleri',candidates.filter(a=>!grouped.has(a.getAttribute('href'))));
    menuList.before(groups);
    for(const [path,label] of [['/giris','Hesabım'],['/hesabim','Hesabım'],['/sepetim','Sepetim'],['/magazalar','Mağazalar'],['/markalar','Markalar']]){
      const a=findLink(path);if(a&&!menu.querySelector('.op-menu-shortcuts').textContent.includes(label))menu.querySelector('.op-menu-shortcuts').append(link(a,label));
    }
    const toggle=document.createElement('button');toggle.type='button';toggle.className='op-menu-button';toggle.dataset.opMenu='';
    toggle.setAttribute('aria-controls',menu.id);toggle.setAttribute('aria-haspopup','dialog');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Kategoriler ve hizmetler menüsünü aç');
    toggle.innerHTML='<span aria-hidden="true">☰</span><span>Kategoriler</span>';
    const searchContainer=search.closest('.search-active');searchContainer?.before(toggle);
    document.body.append(menu);
    const close=()=>{menu.close();toggle.setAttribute('aria-expanded','false');};
    toggle.addEventListener('click',()=>{menu.showModal();toggle.setAttribute('aria-expanded','true');menu.querySelector('input').focus();});
    menu.querySelector('[data-op-close]').addEventListener('click',close);
    menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');toggle.focus();});
    menu.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}});
    menu.addEventListener('click',e=>{if(e.target===menu)close();});
    menu.querySelector('input').addEventListener('input',e=>{
      const query=e.target.value.trim().toLocaleLowerCase('tr-TR');let count=0;groups.hidden=!!query;menuList.hidden=!query;
      menuList.querySelectorAll('a').forEach(a=>{const show=!query||a.dataset.opLabel.includes(query);a.hidden=!show;if(show)count++;});
      menu.querySelector('.op-menu-results').textContent=query?count+' sonuç':'';
    });
    const quickNav=document.createElement('nav');quickNav.className='op-v2-links container';quickNav.setAttribute('aria-label','Alışveriş menüsü');
    for(const [path,label] of [['/balikcilik','Tüm ekipmanlar'],['/indirimli-urunler','Fırsat Avı'],['/yeni-gelenler','Yeni gelenler'],['/magazalar','Mağazalar'],['/markalar','Markalar'],['/blog','Olta rehberi'],['/satici-ol','Satıcı ol']]){
      const a=findLink(path);if(a)quickNav.append(link(a,label));
    }
    header.append(quickNav);
    const mobile=document.createElement('nav');mobile.className='op-mobile-nav';mobile.setAttribute('aria-label','Mobil alışveriş');
    const icons={home:'m3 10 9-7 9 7v11h-6v-7H9v7H3Z',categories:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',user:'M20 21v-2a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0',bag:'M5 7h14l2 14H3L5 7ZM8 8V6a4 4 0 0 1 8 0v2',heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z'};
    const accountPath=userLogged?'/hesabim':'/giris';
    for(const [path,label,symbol] of [['/','Ana sayfa','home'],['/balikcilik','Kategoriler','categories'],[accountPath,'Favorilerim','heart'],['/sepetim','Sepetim','bag'],[accountPath,'Hesabım','user']]){
      const source=label==='Favorilerim'?document.querySelector('.sub-user-menu '+(accountPath==='/giris'?'.offline-account-menu':'.user-account-menu')+' a[href*="favorilerim"]')||[...document.querySelectorAll('.sub-user-menu a')].find(a=>a.textContent.trim()==='Favorilerim'&&a.closest(accountPath==='/giris'?'.offline-account-menu':'.user-account-menu')):findLink(path);
      if(source){const item=link(source,label);item.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[symbol]+'"/></svg>');if((canonicalPath(location.href)===path&&label!=='Favorilerim')||(document.body.classList.contains('prg-myAccount')&&label==='Hesabım'))item.setAttribute('aria-current','page');mobile.append(item);}
    }
    document.body.append(mobile);
    // Clone each original link into the menu before the crowded legacy navigation is hidden.
    nativeNav.classList.add('op-native-navigation');
    document.querySelectorAll('.main-nav').forEach(e=>e.classList.add('op-native-tools'));
    // Search keeps KMK name=w, method, submit listener and autocomplete container.
    const input=search.querySelector('input[name=w]');
    if(input){input.setAttribute('aria-label','Ürün, marka veya mağaza ara');input.setAttribute('placeholder','Ürün, marka veya mağaza ara');}
    search.querySelector('button')?.setAttribute('aria-label','Ara');
    document.querySelectorAll('#main .alert button.close').forEach(button=>{button.removeAttribute('aria-hidden');button.setAttribute('aria-label','Bildirimi kapat');});
    document.querySelectorAll('#main .form-item input,#main .form-item select,#main .form-item textarea').forEach(field=>{
      if(field.hasAttribute('aria-label')||field.hasAttribute('aria-labelledby'))return;
      const label=field.closest('.form-item')?.querySelector('.data-title');
      if(label)field.setAttribute('aria-label',label.textContent.replace(/\*/g,'').trim());
    });
    if(document.body.classList.contains('prg-myAccount')&&!document.querySelector('h1')){
      const content=document.querySelector('#main .content');
      if(content){const heading=document.createElement('h1');heading.className='op-account-heading';heading.textContent=document.querySelector('#sidebar .main-menu li.active a')?.textContent.trim()||'Hesabım';content.prepend(heading);}
    }
    if(document.body.classList.contains('prg-home')){
      const banner=first('.op-banner-area');const rail=first('.storyCarousel');
      const content=banner?.parentElement;
      if(content&&rail&&rail.parentElement===content){
        content.classList.add('op-home-content');
        content.prepend(rail);content.prepend(banner);
        const heading=banner.querySelector('.op-banner-main h2');
        if(heading&&!document.querySelector('h1')){const h1=document.createElement('h1');h1.className=heading.className;while(heading.firstChild)h1.append(heading.firstChild);heading.replaceWith(h1);}
        // Secondary banners remain available after the primary shopping content.
        const side=banner.querySelector('.op-banner-side');
        if(side){side.classList.add('op-secondary-banners');const deals=content.querySelector('.prg-home-BE');if(deals)deals.after(side);else content.append(side);}
        if(!rail.querySelector('.op-section-heading')){
          const title=document.createElement('div');title.className='op-section-heading';title.innerHTML='<span>AVINA HAZIRLAN</span><h2>Ne arıyorsun?</h2>';rail.prepend(title);
        }
      }
    }
    // Carousel controls operate on their existing items; no product data or IDs are replaced.
    document.querySelectorAll('.carousel-box').forEach(box=>{
      const rail=box.querySelector('.carousel');if(!rail)return;
      box.querySelectorAll('.next,.prev').forEach(button=>{
        button.classList.add('op-rail-control');
        if(!button.hasAttribute('aria-label'))button.setAttribute('aria-label',button.classList.contains('next')?'Sonraki ürünler':'Önceki ürünler');
        button.addEventListener('click',e=>{
        e.preventDefault();e.stopImmediatePropagation();rail.scrollBy({left:button.classList.contains('next')?rail.clientWidth*.8:-rail.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        },true);
      });
    });
    // KMK's measured-width carousel and CSS scroll lists must not own the same rail.
    // Use the destroy event implemented by the observed carouFredSel 6.2.1 library.
    // Product galleries (#thumblist) and other slider types are not selected here.
    function releaseLegacyRails(){
      const jq=window.jQuery;if(!jq?.fn?.carouFredSel)return;
      document.querySelectorAll('.carousel-box .carousel').forEach(rail=>{
        if(jq(rail).data('_cfs_isCarousel'))jq(rail).trigger('_cfs_triggerEvent',['destroy',true]);
      });
    }
    if(window.jQuery?.fn?.carouFredSel){
      const root=document.querySelector('#main');
      if(root)new MutationObserver(releaseLegacyRails).observe(root,{childList:true,subtree:true});
      window.jQuery(()=>requestAnimationFrame(releaseLegacyRails));
      window.addEventListener('load',releaseLegacyRails,{once:true});
      releaseLegacyRails();
    }
    document.body.classList.add('op-v2');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
