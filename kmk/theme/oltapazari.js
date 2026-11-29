/* KMK progressive presentation enhancement. No fetch, storage, cart or account API. */
(() => {
  'use strict';
  const themeScript=document.currentScript||document.querySelector('script[data-op-theme-config]');
  const imageOverrides={};
  ['hero-coast-v1.jpg','hero-lake-v1.jpg','hero-boat-v1.jpg'].forEach((name,index)=>{const url=themeScript?.getAttribute('data-hero-'+(index+1));if(url)imageOverrides[name]=url;});
  const assetBase=new URL('../img/oltapazari/',themeScript?.src||new URL('/theme/progressive/js/oltapazari-v2.js',location.href)).href;
  function init() {
    if(document.body.classList.contains('op-v2'))return;
    // Optional release scope uses observed KMK page classes, never customer/session data.
    const scope=(themeScript?.getAttribute('data-op-page-classes')??'all').trim();
    const allowed=scope.split(/[,\s]+/).filter(Boolean);
    if(scope==='none')return;
    if(scope!=='all'&&(!allowed.length||allowed.some(name=>!/^prg-[a-zA-Z0-9_-]+$/.test(name))||!allowed.some(name=>document.body.classList.contains(name))))return;
    const header=document.querySelector('header.header');
    const nativeNav=header?.querySelector('.primary');
    const search=header?.querySelector('#search-form');
    if(!header||!nativeNav||!search)return; // Unknown KMK layout: leave its original UI intact.
    const first=(selector)=>document.querySelector(selector);
    const basePrefix=(document.body.dataset.previewPrefix||'').replace(/\/$/,'');
    const canonicalPath=(url)=>{
      // Same function in offline fixtures and production; fixture/page prefixes are evidence only.
      try{let path=new URL(url,location.href).pathname.replace(/^\/__kmk\/(new|current)/,'');if(basePrefix&&path.startsWith(basePrefix+'/'))path=path.slice(basePrefix.length);return path||'/';}catch{return '';}
    };
    // Verified against the live parent hook-category sidebar and anonymous page GETs.
    // Native source links remain untouched; only the newly built menus use canonical URLs.
    const verifiedRoutes={'/tekli-igneler':'/tekli-olta-igneleri','/uclu-igneler':'/uclu-olta-igneleri','/offset-igneler':'/offset-worm-igneleri','/assist-igneler':'/jigging-assist-igneleri'};
    const presentationHref=value=>{try{const path=canonicalPath(value),target=verifiedRoutes[path];if(!target)return value;const parsed=new URL(value,location.href),prefix=parsed.pathname.startsWith('/__kmk/')?parsed.pathname.slice(0,parsed.pathname.length-path.length):basePrefix;return prefix+target+parsed.search+parsed.hash;}catch{return value;}};
    const findLink=(path)=>[...document.querySelectorAll('a[href]')].find(a=>{const href=a.getAttribute('href');return href&&!href.startsWith('#')&&!href.startsWith('javascript:')&&canonicalPath(a.href)===path;});
    const link=(source,label)=>{
      const a=document.createElement('a');a.href=presentationHref(source.getAttribute('href'));a.textContent=label||source.textContent.trim();return a;
    };
    const menu=document.createElement('dialog');menu.className='op-v2-menu';menu.id='op-v2-menu';
    if(typeof menu.showModal!=='function')return; // Keep the native KMK UI in older browsers.
    menu.setAttribute('aria-labelledby','op-v2-menu-title');
    menu.innerHTML='<div class="op-menu-head"><div><span>OLTA PAZARI</span><h2 id="op-v2-menu-title">Kategoriler ve hizmetler</h2></div><button type="button" data-op-close aria-label="Men\u00fcy\u00fc kapat">\u00d7</button></div><label class="op-menu-search">Kategori veya hizmet ara<input type="search" placeholder="\u00d6rn. spin, misina, sipari\u015f" autocomplete="off"></label><div class="op-menu-results" aria-live="polite"></div><nav class="op-menu-list" aria-label="T\u00fcm kategoriler ve hizmetler"></nav>';
    const all=new Map();
    // Stable global shortcuts; source links win, fallbacks cover page-specific menu omissions.
    const quickDestinations=[['/indirimli-urunler','F\u0131rsat Av\u0131'],['/yeni-gelenler','Yeni gelenler'],['/magazalar','Ma\u011fazalar'],['/markalar','Markalar'],['/blog','Olta rehberi']];
    const userLogged=document.body.classList.contains('user-logged')||document.body.classList.contains('user-logged-in');
    const storeLogged=document.body.classList.contains('store-logged')||document.body.classList.contains('store-logged-in');
    const accountSelectors=['.sub-user-menu .default-menu a[href]'];
    if(userLogged)accountSelectors.push('.sub-user-menu .user-account-menu a[href]');
    else accountSelectors.push('.sub-user-menu .login-menu a[href]','.sub-user-menu .offline-account-menu a[href]');
    if(storeLogged)accountSelectors.push('.sub-user-menu .store-account-menu a[href]');
    const candidates=[...nativeNav.querySelectorAll('a[href]'),...document.querySelectorAll(accountSelectors.join(',')),...document.querySelectorAll('.main-nav a[href]')];
    candidates.forEach(a=>{
      const href=a.getAttribute('href');const label=(a.getAttribute('title')||a.textContent).replace(/T\u00fcm \u00dcr\u00fcnler/g,'').replace(/\s+/g,' ').trim();
      const destination=presentationHref(href);
      // The captured site has no global /bireysel-ilanlar index; only seller-scoped ?u= pages exist.
      if(canonicalPath(href)==='/bireysel-ilanlar'&&!new URL(href,location.href).search)return;
      if(!href||href.startsWith('#')||href.startsWith('javascript:')||!label||all.has(destination))return;
      all.set(destination,{href,label});
    });
    for(const [path,label] of quickDestinations){const destination=presentationHref(path);if(!all.has(destination))all.set(destination,{href:path,label});}
    const menuList=menu.querySelector('.op-menu-list');
    for(const {href,label} of all.values()){const a=document.createElement('a');a.href=presentationHref(href);a.textContent=label;a.dataset.opLabel=label.toLocaleLowerCase('tr-TR');menuList.append(a);}
    menuList.hidden=true;
    // Full taxonomy is owned by the desktop sidebar.
    const sidebarGroups=document.createElement('nav');sidebarGroups.className='op-menu-groups';sidebarGroups.setAttribute('aria-label','Kategori a\u011fac\u0131');
    const grouped=new Set();
    const addGroup=(label,sources)=>{
      const details=document.createElement('details'),summary=document.createElement('summary'),links=document.createElement('div');summary.textContent=label;details.append(summary,links);
      const seen=new Set();sources.forEach(a=>{const href=a.getAttribute('href');if(!href||href.startsWith('#')||seen.has(href))return;seen.add(href);grouped.add(href);links.append(link(a,a.textContent.replace(/T\u00fcm \u00dcr\u00fcnler/g,'').replace(/\s+/g,' ').trim()||a.title));});
      if(links.childElementCount)sidebarGroups.append(details);
    };
    nativeNav.querySelectorAll('.navbar-nav > li:not(.tum-kategoriler)').forEach(li=>{
      const a=li.querySelector(':scope > a[href]');if(!a)return;
      const children=[...li.querySelectorAll('a[href]')];
      if(li.querySelector('.sub-list .box')){
        const top=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('div');summary.textContent=a.textContent.trim();top.append(summary,body);body.append(link(a,a.textContent.trim()+' \u00b7 T\u00fcm \u00fcr\u00fcnler'));
        li.querySelectorAll('.sub-list .box').forEach(box=>{const parent=box.querySelector('h6 a');if(!parent)return;const childLinks=[...box.querySelectorAll('ul a[href]')];const seen=new Set([parent.getAttribute('href')]);if(childLinks.length){const branch=document.createElement('details'),title=document.createElement('summary'),items=document.createElement('div');title.textContent=parent.getAttribute('title')||parent.textContent.replace('T\u00fcm \u00dcr\u00fcnler','').trim();branch.append(title,items);items.append(link(parent,'T\u00fcm \u00fcr\u00fcnler'));childLinks.forEach(child=>{const href=child.getAttribute('href');if(!href||seen.has(href))return;seen.add(href);items.append(link(child,child.getAttribute('title')||child.textContent.trim()));});body.append(branch);}else body.append(link(parent,parent.getAttribute('title')||parent.textContent.replace('T\u00fcm \u00dcr\u00fcnler','').trim()));});
        children.forEach(child=>grouped.add(child.getAttribute('href')));sidebarGroups.append(top);
      }else if(children.length>1)addGroup(a.textContent.trim(),children);
      else{sidebarGroups.append(link(a));grouped.add(a.getAttribute('href'));}
    });
    // The dialog is a compact menu: top-level categories + account/services + discovery.
    const menuGroups=document.createElement('nav');menuGroups.className='op-menu-groups';menuGroups.setAttribute('aria-label','Kategori ve hizmet gruplar\u0131');
    const menuGrouped=new Set();
    nativeNav.querySelectorAll('.navbar-nav > li:not(.tum-kategoriler)').forEach(li=>{
      const a=li.querySelector(':scope > a[href]');if(!a)return;
      const href=a.getAttribute('href');if(!href||href==='/'||href.startsWith('#'))return;
      const label=a.textContent.replace(/T\u00fcm \u00dcr\u00fcnler/g,'').replace(/\s+/g,' ').trim();if(!label)return;
      menuGroups.append(link(a,label));menuGrouped.add(presentationHref(href));
    });
    const accountCandidates=[...document.querySelectorAll(accountSelectors.join(',')),...document.querySelectorAll('.main-nav a[href]')];
    const accountLinks=accountCandidates.filter(a=>{const href=a.getAttribute('href');if(!href||href.startsWith('#'))return false;if(canonicalPath(href)==='/bireysel-ilanlar'&&!new URL(href,location.href).search)return false;return !menuGrouped.has(presentationHref(href));});
    if(accountLinks.length){
      const details=document.createElement('details'),summary=document.createElement('summary'),links=document.createElement('div');summary.textContent='Hesap ve m\u00fc\u015fteri hizmetleri';details.append(summary,links);
      const seen=new Set();accountLinks.forEach(a=>{const href=a.getAttribute('href');if(!href||seen.has(href))return;seen.add(href);links.append(link(a,a.textContent.replace(/\s+/g,' ').trim()||a.title));});
      menuGroups.append(details);
    }
    const missingQuick=quickDestinations.filter(([path])=>!menuGrouped.has(presentationHref(path)));
    if(missingQuick.length){
      const details=document.createElement('details'),summary=document.createElement('summary'),links=document.createElement('div');summary.textContent='Ke\u015ffet';details.append(summary,links);
      missingQuick.forEach(([path,label])=>{const a=document.createElement('a');a.href=basePrefix+presentationHref(path);a.textContent=label;links.append(a);});
      menuGroups.append(details);
    }
    menuList.before(menuGroups);
    const toggle=document.createElement('button');toggle.type='button';toggle.className='op-menu-button';toggle.dataset.opMenu='';
    toggle.setAttribute('aria-controls',menu.id);toggle.setAttribute('aria-haspopup','dialog');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Kategoriler ve hizmetler men\u00fcs\u00fcn\u00fc a\u00e7');
    toggle.innerHTML='<span aria-hidden="true">\u2630</span><span>Kategoriler</span>';
    const searchContainer=search.closest('.search-active');searchContainer?.before(toggle);
    document.body.append(menu);
    let menuOpener=toggle;
    const openMenu=opener=>{menuOpener=opener;menu.showModal();opener.setAttribute('aria-expanded','true');menu.querySelector('input').focus();};
    const close=()=>{menu.close();toggle.setAttribute('aria-expanded','false');};
    toggle.addEventListener('click',()=>openMenu(toggle));
    menu.querySelector('[data-op-close]').addEventListener('click',close);
    menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');menuOpener.setAttribute('aria-expanded','false');menuOpener.focus();});
    menu.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}});
    menu.addEventListener('click',e=>{if(e.target===menu)close();});
    menu.querySelector('input').addEventListener('input',e=>{
      const query=e.target.value.trim().toLocaleLowerCase('tr-TR');let count=0;menuGroups.hidden=!!query;menuList.hidden=!query;
      menuList.querySelectorAll('a').forEach(a=>{const show=!query||a.dataset.opLabel.includes(query);a.hidden=!show;if(show)count++;});
      menu.querySelector('.op-menu-results').textContent=query?count+' sonu\u00e7':'';
    });
    const quickNav=document.createElement('nav');quickNav.className='op-v2-links container';quickNav.setAttribute('aria-label','Al\u0131\u015fveri\u015f men\u00fcs\u00fc');
    for(const [path,label] of quickDestinations){
      const source=findLink(path);const a=source?link(source,label):document.createElement('a');if(!source){a.href=basePrefix+presentationHref(path);a.textContent=label;}quickNav.append(a);
    }
    header.append(quickNav);
    // Keep buyer destinations in one primary row; the utility row keeps seller entry.
    document.querySelectorAll('.top-navbar .navbar-nav > li').forEach(item=>{
      const source=item.querySelector(':scope > a[href]');
      if(source&&['/magazalar','/markalar','/blog'].includes(canonicalPath(source.href)))item.classList.add('op-repeated-utility');
    });
    const mobile=document.createElement('nav');mobile.className='op-mobile-nav';mobile.setAttribute('aria-label','Mobil al\u0131\u015fveri\u015f');
    const icons={home:'m3 10 9-7 9 7v11h-6v-7H9v7H3Z',categories:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',user:'M20 21v-2a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0',bag:'M5 7h14l2 14H3L5 7ZM8 8V6a4 4 0 0 1 8 0v2',heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z'};
    const accountPath=userLogged?'/hesabim':'/giris';
    const accountLabel=userLogged?'Hesab\u0131m':'Giri\u015f';
    const favoritePage=new URL(location.href).searchParams.has('favorilerim')||location.pathname.endsWith('/favorilerim');
    let currentMobileItem=false;
    for(const [path,label,symbol] of [['/','Ana sayfa','home'],['/balikcilik','Kategoriler','categories'],[accountPath,'Favorilerim','heart'],['/sepetim','Sepetim','bag'],[accountPath,accountLabel,'user']]){
      let source=label==='Favorilerim'?document.querySelector('.sub-user-menu '+(accountPath==='/giris'?'.offline-account-menu':'.user-account-menu')+' a[href*="favorilerim"]')||[...document.querySelectorAll('.sub-user-menu a')].find(a=>a.textContent.trim()==='Favorilerim'&&a.closest(accountPath==='/giris'?'.offline-account-menu':'.user-account-menu')):findLink(path);
      // Guest-checkout runtime can remove the hidden account menus after page load.
      // These buyer routes are verified KMK destinations, matching the native login gate.
      if(!source&&(symbol==='heart'||symbol==='user')){
        source=document.createElement('a');
        source.href=basePrefix+(symbol==='heart'&&userLogged?'/hesabim?favorilerim':accountPath);
      }
      if(source){const item=link(source,label);if(label==='Sepetim')item.dataset.opCart='';item.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[symbol]+'"/></svg>');const active=label==='Favorilerim'?favoritePage:label==='Hesab\u0131m'?(document.body.classList.contains('prg-myAccount')||canonicalPath(location.href)===path)&&!favoritePage:canonicalPath(location.href)===path;if(active&&!currentMobileItem){item.setAttribute('aria-current','page');currentMobileItem=true;}if(label==='Kategoriler'){item.setAttribute('aria-controls',menu.id);item.setAttribute('aria-haspopup','dialog');item.setAttribute('aria-expanded','false');item.addEventListener('click',e=>{e.preventDefault();openMenu(item);});document.body.classList.add('op-bottom-categories');}mobile.append(item);}
    }
    document.body.append(mobile);
    // Match reserved page space to the actual tab bar, including larger text/safe area.
    if(typeof ResizeObserver==='function')new ResizeObserver(()=>{
      const height=mobile.getBoundingClientRect().height;
      if(height>0)document.documentElement.style.setProperty('--op-mobile-nav-height',height+'px');
    }).observe(mobile);
    const mainContent=document.querySelector('#main');
    if(mainContent){
      mainContent.tabIndex=-1;
      const skip=document.createElement('a');skip.className='op-skip-link';skip.href='#main';skip.textContent='\u0130\u00e7eri\u011fe ge\u00e7';document.body.prepend(skip);
    }

    // Mirror KMK's own cart count into its single mobile destination.
    const mobileCart=mobile.querySelector('[data-op-cart]')||mobile.querySelector('a[href*="/sepetim"]');
    if(mobileCart){
      const badge=document.createElement('span');badge.className='op-mobile-cart-count';badge.hidden=true;badge.setAttribute('aria-hidden','true');mobileCart.append(badge);
      const status=document.createElement('span');status.className='op-sr';status.setAttribute('role','status');mobileCart.append(status);let lastCount;
      const syncCount=()=>{const text=header.querySelector('#menu-cart-data .cartCount')?.textContent.trim()||'0';const empty=!/^\d+$/.test(text)||Number(text)===0;badge.textContent=text;badge.hidden=empty;header.querySelector('#menu-cart-data')?.classList.toggle('op-cart-empty',empty);mobileCart.setAttribute('aria-label',Number(text)>0?'Sepetim, '+text+' \u00fcr\u00fcn':'Sepetim');if(lastCount!==undefined&&lastCount!==text)status.textContent='Sepetinde '+text+' \u00fcr\u00fcn var';lastCount=text;};
      syncCount();new MutationObserver(syncCount).observe(header.querySelector('.right-header-tools')||header,{childList:true,subtree:true,characterData:true});
    }
    // Clone each original link into the menu before the crowded legacy navigation is hidden.
    nativeNav.classList.add('op-native-navigation');
    document.querySelectorAll('.main-nav').forEach(e=>e.classList.add('op-native-tools'));
    // Search keeps KMK name=w, method, submit listener and autocomplete container.
    const input=search.querySelector('input[name=w]');
    if(input){input.setAttribute('aria-label','\u00dcr\u00fcn, marka veya ma\u011faza ara');input.setAttribute('placeholder','\u00dcr\u00fcn, marka ara');}
    if(input){
      // KMK's legacy inline blur writes its prompt into value; retain the handler,
      // then restore an empty value so the real short placeholder can be shown.
      const hint='\u00dcr\u00fcn, marka veya ma\u011faza ara';
      const clearPrompt=()=>{if(input.value===hint&&new URL(location.href).searchParams.get('w')!==hint)input.value='';};
      clearPrompt();input.addEventListener('blur',()=>queueMicrotask(clearPrompt));
    }
    if(document.body.hasAttribute('data-preview-prefix'))search.addEventListener('submit',e=>{if(search.getAttribute('action'))return;const value=input?.value.trim();if(!value)return;e.preventDefault();location.href=basePrefix+'/arama?w='+encodeURIComponent(value);},true);
    if(input&&!input.value.trim()&&canonicalPath(location.href)==='/arama'){
      const query=new URL(location.href).searchParams.get('w');
      if(query)input.value=query;
    }
    const newsletter=document.querySelector('#mail_data');
    if(newsletter&&!newsletter.hasAttribute('aria-label')){
      newsletter.setAttribute('aria-label','E-posta adresiniz');
      newsletter.setAttribute('inputmode','email');newsletter.setAttribute('autocomplete','email');
      const row=newsletter.closest('.op-newsletter-input');
      if(row&&!document.querySelector('label[for="mail_data"]')){
        const label=document.createElement('label');label.htmlFor='mail_data';label.className='op-field-label op-newsletter-label';label.textContent='E-posta adresiniz';row.before(label);row.classList.add('op-newsletter-labelled');
      }
    }
    search.querySelector('button')?.setAttribute('aria-label','Ara');
    document.querySelectorAll('#main .alert button.close').forEach(button=>{button.removeAttribute('aria-hidden');button.setAttribute('aria-label','Bildirimi kapat');});
    document.querySelectorAll('#main .form-item input,#main .form-item select,#main .form-item textarea').forEach(field=>{
      if(field.hasAttribute('aria-label')||field.hasAttribute('aria-labelledby'))return;
      const label=field.closest('.form-item')?.querySelector('.data-title');
      if(label)field.setAttribute('aria-label',label.textContent.replace(/\*/g,'').trim());
    });
    if(document.body.classList.contains('prg-myAccount')&&!document.querySelector('h1')){
      const content=document.querySelector('#main .content');
      if(content){const heading=document.createElement('h1');heading.className='op-account-heading';heading.textContent=document.querySelector('#sidebar .main-menu li.active a')?.textContent.trim()||'Hesab\u0131m';content.prepend(heading);}
    }
    document.querySelectorAll('#main>.megaTab').forEach(e=>{if(!e.textContent.trim()&&!e.querySelector('a,button,input,select,textarea,img,iframe'))e.classList.add('op-empty-container');});
    if(document.body.matches('.prg-login,.prg-register')){
      const intro=document.querySelector('.page-header');intro?.classList.add('op-auth-intro');intro?.querySelector('h1')?.classList.add('op-sr');
    }
    // The contact page retains the site's own published destinations and native fields.
    const contactPhone=document.querySelector('#contact-phone'),contactChat=document.querySelector('#contact-fax');
    for(const [value,selector] of [[contactPhone,'#footer a[href^="tel:"]'],[contactChat,'#footer a[href*="wa.me/"]']]){
      const source=document.querySelector(selector);
      const digits=value?.textContent.replace(/\D/g,''),target=source?.getAttribute('href').replace(/\D/g,'');
      if(value&&source&&digits?.length>=10&&target?.endsWith(digits.slice(-10))&&!value.querySelector('a')){
        const anchor=link(source,value.textContent.trim());value.replaceChildren(anchor);
      }
    }
    if(contactChat&&/whatsapp/i.test(contactChat.parentElement.querySelector('h6')?.textContent||'')){
      const source=document.querySelector('#footer a[href*="wa.me/"] svg'),icon=contactChat.parentElement.querySelector('.big-icon');
      if(source&&icon){const svg=source.cloneNode(true);svg.setAttribute('aria-hidden','true');icon.replaceChildren(svg);}
    }
    document.querySelectorAll('#reviews input[id]:not([type=hidden]),#reviews textarea[id]').forEach(field=>{
      if(!field.placeholder||field.labels?.length)return;
      const label=document.createElement('label');label.className='op-field-label';label.htmlFor=field.id;label.textContent=field.placeholder;field.before(label);
    });
    const category=document.querySelector('#main .prg-category')||(document.body.classList.contains('prg-category')?document.querySelector('#main>.container'):null);
    if(category)category.classList.add('prg-category');
    if(category){
      const filters=category.querySelector('.sidebar'),content=category.querySelector('.content');
      if(content&&!content.querySelector('h1')){const existing=document.querySelector('h1'),h=existing||document.createElement('h1'),shell=existing?.closest('.page-header');h.classList.add('op-catalog-heading');if(!existing)h.textContent=document.title.replace(/\s*[|\u2013]\s*Olta Pazar\u0131.*$/,'').trim();content.prepend(h);if(shell&&!shell.querySelector('h1'))shell.classList.add('op-empty-heading-shell');}
      if(filters){
        if(!filters.id)filters.id='op-category-filters';
        const control=document.createElement('button');control.type='button';control.className='op-filter-toggle';control.textContent='Kategoriler ve filtreler';control.setAttribute('aria-controls',filters.id);control.setAttribute('aria-expanded','false');filters.before(control);
        const setFilters=open=>{category.classList.toggle('op-filters-open',open);control.setAttribute('aria-expanded',String(open));control.textContent=open?'Filtreleri kapat':'Kategoriler ve filtreler';};
        control.addEventListener('click',()=>setFilters(!category.classList.contains('op-filters-open')));
        filters.addEventListener('keydown',event=>{if(event.key==='Escape'&&category.classList.contains('op-filters-open')&&matchMedia('(max-width:767px)').matches){event.preventDefault();setFilters(false);control.focus();}});
      }
    }
    document.querySelectorAll('.number-up,.number-down').forEach(a=>{if(!a.hasAttribute('aria-label'))a.setAttribute('aria-label',a.classList.contains('number-up')?'Adedi art\u0131r':'Adedi azalt');});
    const productForm=document.querySelector('#add-cart-form');
    if(productForm&&!document.querySelector('h1')){const h=document.createElement('h1');h.className='op-product-heading';h.textContent=document.title.replace(/\s*[|\u2013]\s*Olta Pazar\u0131.*$/,'').trim();productForm.before(h);}
    function enhanceHomepage(){
      if(!document.body.classList.contains('prg-home'))return;
      const banner=first('.op-banner-area'),categories=first('.storyCarousel');
      const content=banner?.parentElement;if(!content||!categories)return;
      content.classList.add('op-home-content');
      const layout=document.createElement('div');layout.className='op-home-layout container';content.before(layout);
      const heroColumn=document.createElement('div');heroColumn.className='op-home-hero';
      const sidebar=document.createElement('aside');sidebar.className='op-shopping-sidebar';sidebar.setAttribute('aria-label','Al\u0131\u015fveri\u015f men\u00fcs\u00fc');
      sidebar.innerHTML='<div class="op-sidebar-heading"><h2>Kategoriler</h2><a class="op-sidebar-all"></a></div><label class="op-sidebar-search">Kategori ara<input type="search" placeholder="\u00d6rn. misina, kam\u0131\u015f, yem"></label><nav class="op-sidebar-tree" aria-label="Kategori a\u011fac\u0131"></nav>';
      const allCategories=findLink('/balikcilik');
      if(allCategories){const all=link(allCategories,'T\u00fcm ekipmanlar');all.className='op-sidebar-all';sidebar.querySelector('.op-sidebar-all').replaceWith(all);}
      else sidebar.querySelector('.op-sidebar-all').remove();
      document.body.classList.add('op-home-sidebar');
      const categoryGroups=sidebarGroups.cloneNode(true);categoryGroups.removeAttribute('aria-label');
      // All services and discovery shortcuts remain in the menu; only taxonomy belongs here.
      const taxonomyLabels=new Set([...nativeNav.querySelectorAll('.navbar-nav > li')].filter(li=>li.querySelector('.sub-list .box')).map(li=>li.querySelector(':scope > a')?.textContent.trim()));
      [...categoryGroups.children].filter(e=>e.tagName!=='DETAILS'||!taxonomyLabels.has(e.querySelector(':scope > summary')?.textContent)).forEach(e=>e.remove());
      sidebar.querySelector('.op-sidebar-tree').append(categoryGroups);categoryGroups.querySelector('details')?.setAttribute('open','');
      sidebar.querySelector('input').addEventListener('input',e=>{
        const term=e.target.value.trim().toLocaleLowerCase('tr-TR');
        categoryGroups.querySelectorAll('details').forEach(group=>{const matches=[...group.querySelectorAll('a')].filter(a=>a.textContent.toLocaleLowerCase('tr-TR').includes(term));group.hidden=!!term&&!matches.length;group.open=!!term&&!!matches.length;group.querySelectorAll('a').forEach(a=>a.hidden=!!term&&!matches.includes(a));});
        categoryGroups.querySelectorAll(':scope > a').forEach(a=>a.hidden=!!term&&!a.textContent.toLocaleLowerCase('tr-TR').includes(term));
      });
      layout.append(sidebar,heroColumn);
      const disciplines=first('.storyCarouselDisiplinler');
      const disciplineLink=(name)=>[...(disciplines?.querySelectorAll('.story')||[])].find(e=>e.querySelector('strong')?.textContent.trim()===name)?.querySelector('a');
      const sourceHref=(source)=>source?.getAttribute('href');
      const slides=[
        {image:'hero-coast-v1.jpg',alt:'G\u00fcn do\u011fumunda Ege k\u0131y\u0131s\u0131ndaki kayal\u0131klardan olta atan bal\u0131k\u00e7\u0131',eyebrow:'KIYIDAN AV \u00b7 SPIN & LRF',title:'\u0130yi bir g\u00fcn,\nk\u0131y\u0131da ba\u015flar.',description:'Denizin sesine, sabah\u0131n ilk at\u0131\u015f\u0131na.\nBir sonraki av\u0131n i\u00e7in ihtiyac\u0131n olan her \u015fey burada.',label:'K\u0131y\u0131 ekipmanlar\u0131n\u0131 ke\u015ffet',href:sourceHref(disciplineLink('Spin'))||'#op-disciplines',secondary:'Av t\u00fcrlerini ke\u015ffet',secondaryHref:'#op-disciplines',caption:'G\u00fcn\u00fcn ilk at\u0131\u015f\u0131'},
        {image:'hero-lake-v1.jpg',alt:'Sisli orman g\u00f6l\u00fcnde ah\u015fap iskeleden olta atan bal\u0131k\u00e7\u0131',eyebrow:'TATLI SU \u00b7 SAZAN AVI',title:'Biraz sessizlik.\nBiraz heyecan.',description:'\u015eehrin ritmini geride b\u0131rak.\nG\u00f6l kenar\u0131ndaki yerin, ekipman\u0131nla haz\u0131r.',label:'Tatl\u0131 su ekipmanlar\u0131',href:sourceHref(disciplineLink('Sazan Av\u0131'))||'#op-disciplines',secondary:'Av t\u00fcrlerini ke\u015ffet',secondaryHref:'#op-disciplines',caption:'Do\u011fan\u0131n ritminde'},
        {image:'hero-boat-v1.jpg',alt:'Sabah \u0131\u015f\u0131\u011f\u0131nda Ege Denizindeki k\u00fc\u00e7\u00fck tekneden olta atan bal\u0131k\u00e7\u0131',eyebrow:'A\u00c7IK DEN\u0130Z \u00b7 TEKNE AVI',title:'Mavinin pe\u015finden,\nbiraz daha uza\u011fa.',description:'Yeni rotalar, yeni hik\u00e2yeler.\nTekne av\u0131na uygun ekipmanlarla denize a\u00e7\u0131l.',label:'Tekne av\u0131n\u0131 ke\u015ffet',href:sourceHref(disciplineLink('Tekne Av\u0131'))||'#op-disciplines',secondary:'Ekipman kategorileri',secondaryHref:'#op-categories',caption:'Ufkun \u00f6tesine'}
      ];
      // Panel-managed hero: the Hero Area block can contain [data-op-slide] articles.
      // The hardcoded slides below remain only as a preview fallback until that block is updated.
      const managedSlides=[...document.querySelectorAll('.op-banner-area .op-hero-slide, .op-banner-area [data-op-slide]')];
      const managedHero=managedSlides.length>0;
      const hero=document.createElement('section');hero.className='op-hero';hero.setAttribute('aria-label','Av\u0131n\u0131 ke\u015ffet');hero.setAttribute('aria-roledescription','slayt g\u00f6sterisi');hero.tabIndex=0;
      const track=document.createElement('div');track.className='op-hero-track';hero.append(track);
      if(managedHero){
        managedSlides.forEach((article,i)=>{
          article.classList.add('op-hero-slide');article.hidden=i!==0;article.setAttribute('aria-roledescription','slayt');article.setAttribute('aria-label',(i+1)+' / '+managedSlides.length);
          const copy=article.querySelector('.op-hero-copy,.op-banner-main-content');if(copy)copy.classList.add('op-hero-copy');
          const image=article.querySelector('img');if(image){if(i===0)image.fetchPriority='high';else image.loading='lazy';}
          const heading=article.querySelector('h1,h2');
          if(i===0&&heading&&heading.tagName!=='H1'){const h1=document.createElement('h1');h1.className=heading.className;h1.innerHTML=heading.innerHTML;heading.replaceWith(h1);}
          track.append(article);
        });
      }else{
        slides.forEach((slide,i)=>{
          const article=document.createElement('article');article.className='op-hero-slide';article.hidden=i!==0;article.setAttribute('aria-roledescription','slayt');article.setAttribute('aria-label',(i+1)+' / '+slides.length);
          const image=document.createElement('img');image.src=new URL(imageOverrides[slide.image]||slide.image,assetBase).href;image.alt=slide.alt;image.width=1536;image.height=1024;if(i===0)image.fetchPriority='high';else image.loading='lazy';
          const copy=document.createElement('div');copy.className='op-hero-copy';const kicker=document.createElement('span');kicker.className='op-kicker';kicker.textContent=slide.eyebrow;const heading=document.createElement(i===0?'h1':'h2');heading.textContent=slide.title;const description=document.createElement('p');description.textContent=slide.description;
          const actions=document.createElement('div');actions.className='op-hero-actions';
          [[slide.href,slide.label],[slide.secondaryHref,slide.secondary]].forEach(([href,label],j)=>{if(href){const a=document.createElement('a');a.href=presentationHref(href);a.textContent=label;a.className=j?'op-hero-secondary':'op-hero-primary';actions.append(a);}});
          copy.append(kicker,heading,description,actions);article.append(image,copy);track.append(article);
        });
      }
      const carouselData=managedHero?managedSlides.map(s=>({title:s.querySelector('h1,h2')?.textContent||''})):slides;
      function setupGestureCarousel(hero, track, slides) {
        const wrap = (n) => (n + slides.length) % slides.length;
        const articles = track.querySelectorAll('.op-hero-slide');
        const dots = document.createElement('div');
        dots.className = 'op-hero-dots';
        dots.setAttribute('role', 'group');
        dots.setAttribute('aria-label', 'Slayt konumu');
        const marks = slides.map((slide, i) => {
          const dot = document.createElement('span');
          dot.className = 'op-hero-dot';
          dot.setAttribute('aria-current', String(i === 0));
          dot.setAttribute('aria-hidden', 'true');
          dots.append(dot);
          return dot;
        });
        const status = document.createElement('span');
        status.className = 'op-sr';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        hero.append(dots, status);

        let index = 0, startX = 0, startY = 0, dragging = false, swiped = false;
        function setIndex(next, announce) {
          index = wrap(next);
          articles.forEach((a, i) => { a.hidden = i !== index; });
          marks.forEach((m, i) => m.setAttribute('aria-current', String(i === index)));
          if (announce) status.textContent = (index + 1) + ' / ' + slides.length + ': ' + String(slides[index]?.title || '').replace(/\n/g, ' ');
        }

        hero.addEventListener('dragstart', (e) => { e.preventDefault(); });
        hero.addEventListener('pointerdown', (e) => {
          if (!e.isPrimary || e.button !== 0) return;
          dragging = true; swiped = false; startX = e.clientX; startY = e.clientY;
        });
        hero.addEventListener('pointermove', (e) => {
          if (!dragging || !e.isPrimary) return;
          if(e.pointerType==='mouse'&&!e.buttons){dragging=false;hero.classList.remove('op-dragging');return;}
          const dx = e.clientX - startX, dy = e.clientY - startY;
          if (Math.abs(dx) <= Math.abs(dy)) return;
          const threshold = Math.max(40, hero.clientWidth * 0.1);
          if (Math.abs(dx) < threshold) return;
          dragging = false; swiped = true;hero.classList.add('op-dragging');
          try { hero.setPointerCapture(e.pointerId); } catch (_) {}
          setIndex(index + (dx < 0 ? 1 : -1), true);
        });
        const endDrag = () => { dragging = false;hero.classList.remove('op-dragging'); };
        hero.addEventListener('pointercancel', endDrag);
        hero.addEventListener('pointerup', endDrag);
        hero.addEventListener('click', (e) => {
          if (swiped) { swiped = false; e.preventDefault(); e.stopPropagation(); }
        }, true);
        hero.addEventListener('keydown', (e) => {
          if (e.target.matches('input,select,textarea,a')) return;
          if (e.key === 'ArrowRight') { e.preventDefault(); setIndex(index + 1, true); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); setIndex(index - 1, true); }
        });
        setIndex(0, false);
      }
      setupGestureCarousel(hero,track,carouselData);
      // The service strip can also come from the panel-managed Hero Area block.
      let services=first('.op-banner-area .op-service-strip');
      if(services){services.classList.add('op-service-strip');services.setAttribute('aria-label','Al\u0131\u015fveri\u015f bilgileri');}
      else{
        services=document.createElement('nav');services.className='op-service-strip';services.setAttribute('aria-label','Al\u0131\u015fveri\u015f bilgileri');
        const serviceIcons={store:'M3 10h18L19 3H5L3 10Zm2 0v11h14V10M9 21v-7h6v7M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0',truck:'M1 5h13v12H1zM14 9h5l4 5v3h-9M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0',box:'m12 2 10 5v10l-10 5-10-5V7l10-5Zm0 10v10M2 7l10 5 10-5M7 4.5l10 5',help:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-12-3a3 3 0 1 1 5 2c-2 1-2 1-2 3m0 3h.01'};
        for(const [path,title,description,symbol] of [['/hakkimizda','Bizi tan\u0131','Olta Pazar\u0131 hakk\u0131nda','store'],['/iptal-ve-iade-politikasi','Kargo / \u0130ade','Ko\u015fullar\u0131 \u00f6nceden \u00f6\u011fren','truck'],['/teklif','\u00dcr\u00fcn talebi','Arad\u0131\u011f\u0131n \u00fcr\u00fcn\u00fc bize bildir','box'],['/destek-merkezi','Yard\u0131m','Sorular\u0131na yan\u0131t bul','help']]){
          const source=findLink(path);if(!source)continue;const a=link(source),copy=document.createElement('span'),titleNode=document.createElement('strong'),text=document.createElement('span');copy.className='op-service-copy';text.className='op-service-description';titleNode.textContent=title;text.textContent=description;copy.append(titleNode,text);
          const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),shape=document.createElementNS('http://www.w3.org/2000/svg','path');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.6');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');svg.classList.add('op-service-icon');shape.setAttribute('d',serviceIcons[symbol]);svg.append(shape);a.replaceChildren(svg,copy);a.setAttribute('aria-label',title+'. '+description);services.append(a);
        }
      }
      function sectionHeading(section,eyebrow,title,path,label){
        if(!section)return;
        let box=section.querySelector(':scope > .title-box')||(section.matches('.prg-home-ABI4')?section.querySelector('.carousel-box > .title-box'):null)||section.querySelector('.op-section-heading');
        if(!box){box=document.createElement('div');box.className='op-section-heading';section.prepend(box);}
        let h=box.querySelector('h2,.title');
        // Panel-managed titles win. Fallback text is used only when the source block has no title.
        if(!h){h=document.createElement('h2');box.append(h);}
        if(!h.textContent.trim())h.textContent=section.dataset.opTitle||title;
        if(!box.querySelector('.op-kicker')){
          const kicker=document.createElement('span');kicker.className='op-kicker';kicker.textContent=section.dataset.opKicker||box.dataset.opKicker||eyebrow;h.before(kicker);
        }
        if(path&&!box.querySelector('.op-section-link')){const source=findLink(path);if(source){const a=link(source,label);a.className='op-section-link';box.append(a);}}
      }
      categories.id='op-categories';sectionHeading(categories,'EK\u0130PMAN KATEGOR\u0130LER\u0130','Ne ar\u0131yorsun?','/balikcilik','Bal\u0131k\u00e7\u0131l\u0131k katalo\u011fu');
      if(disciplines){disciplines.id='op-disciplines';sectionHeading(disciplines,'AV T\u00dcR\u00dcNE G\u00d6RE KE\u015eFET','Av\u0131n nerede ba\u015fl\u0131yor?');}
      const deals=first('.prg-home-AE'),featured=first('.prg-home-BE'),brands=first('.prg-home-ABI4');
      sectionHeading(deals,'SE\u00c7\u0130L\u0130 \u0130ND\u0130R\u0130MLER','F\u0131rsat Av\u0131','/indirimli-urunler','T\u00fcm f\u0131rsatlar');sectionHeading(featured,'MA\u011eAZALARDAN','Bir sonraki av\u0131n i\u00e7in','/magazalar','Ma\u011fazalar\u0131 ke\u015ffet');sectionHeading(brands,'B\u0130LD\u0130\u011e\u0130N MARKALAR','Tak\u0131m\u0131na g\u00fcven','/markalar','T\u00fcm markalar');
      const secondary=banner.querySelector('.op-banner-side');if(secondary){secondary.classList.add('op-secondary-banners');content.append(secondary);}
      banner.classList.add('op-original-campaign');if(managedHero)banner.classList.add('op-source-hero-consumed');banner.querySelector('h1')?.replaceWith(Object.assign(document.createElement('h2'),{textContent:banner.querySelector('h1').textContent}));
      // Sidebar stays beside the hero only; product/category sections use the full container width.
      const order=[categories,disciplines,deals,featured,brands,first('.prg-home-CC'),first('.prg-home-DC'),first('.metro_1'),secondary,banner];
      const tail=[...content.children].filter(e=>!order.includes(e));
      [...order.filter(Boolean),...tail].forEach(e=>content.append(e));
      heroColumn.append(hero,services);
      content.querySelectorAll(':scope > .service').forEach(section=>{const row=section.querySelector(':scope > .products');if(row){row.classList.add('op-product-rail');row.tabIndex=0;row.setAttribute('aria-label',section.querySelector('h2')?.textContent||'\u00dcr\u00fcnler');}});
    }
    enhanceHomepage();
    // Keep each existing destination and caption in one complete, named discovery card.
    document.querySelectorAll('.storyCarousel .story,.storyCarouselDisiplinler .story').forEach(card=>{
      const anchor=card.querySelector(':scope > a[href]'),caption=card.querySelector(':scope > p');
      if(anchor&&caption&&!caption.querySelector('a,button,input,select,textarea')){
        anchor.append(caption);anchor.classList.add('op-discovery-card');
        anchor.setAttribute('aria-label',caption.textContent.replace(/\s+/g,' ').trim());
        anchor.querySelector('img')?.setAttribute('alt','');
      }
    });
    // Only presentation menus receive active state; source KMK menu handlers stay intact.
    const current=new URL(location.href);
    document.querySelectorAll('.op-v2-links a,.op-v2-menu a,.op-sidebar-tree a').forEach(anchor=>{
      const target=new URL(anchor.href,location.href);
      if(canonicalPath(anchor.href)===canonicalPath(current.href)&&target.search===current.search&&!target.hash)anchor.setAttribute('aria-current','page');
    });

    // Keep KMK's campaign countdown (limit-offer/county) in every product card.
    // Moving it into the image only changes presentation; the source spans and data-end stay intact.
    function placeCountdowns(){
      if(!document?.documentElement)return;
      document.querySelectorAll('.product .limit-offer').forEach(el=>{
        const image=el.closest('.product')?.querySelector('.product-image');
        if(image&&!image.contains(el)){el.classList.add('op-countdown');image.append(el);}
        else if(image)el.classList.add('op-countdown');
        el.classList.toggle('op-countdown-empty',!el.querySelector('.county-days'));
      });
    }
    placeCountdowns();
    const countdownRoot=document.querySelector('#main');
    if(countdownRoot)new MutationObserver(placeCountdowns).observe(countdownRoot,{childList:true,subtree:true});
    // Account navigation must remain reachable when the source sidebar collapses on mobile.
    if(document.body.classList.contains('prg-myAccount')){
      const accountSidebar=document.querySelector('#sidebar');
      const accountContent=document.querySelector('#main .content');
      if(accountSidebar&&accountContent&&!document.querySelector('.op-account-tabs')){
        const accountLinks=[...accountSidebar.querySelectorAll('a[href]')];
        if(accountLinks.length){
          const tabs=document.createElement('nav');tabs.className='op-account-tabs';tabs.setAttribute('aria-label','Hesap b\u00f6l\u00fcmleri');
          const seen=new Set();accountLinks.forEach(a=>{const href=a.getAttribute('href');if(!href||href==='#'||seen.has(href))return;seen.add(href);const item=link(a,a.textContent.replace(/\s+/g,' ').trim()||a.title);if(a.closest('.active'))item.setAttribute('aria-current','page');tabs.append(item);});
          accountContent.before(tabs);
        }
      }
    }
    // Carousel controls operate on their existing items; no product data or IDs are replaced.
    document.querySelectorAll('.carousel-box').forEach(box=>{
      const rail=box.querySelector('.carousel');if(!rail)return;
      if(!rail.hasAttribute('tabindex'))rail.tabIndex=0;
      const section=box.closest('.storyCarousel,.storyCarouselDisiplinler,.prg-home-AE,.prg-home-BE,.prg-home-ABI4');
      rail.setAttribute('role','region');rail.setAttribute('aria-label',section?.querySelector('h2,.title')?.textContent.trim()||'\u00dcr\u00fcn ve kategori listesi');
      box.querySelectorAll('.next,.prev').forEach(button=>{
        button.classList.add('op-rail-control');
        if(!button.hasAttribute('aria-label'))button.setAttribute('aria-label',button.classList.contains('next')?'Sonraki \u00fcr\u00fcnler':'\u00d6nceki \u00fcr\u00fcnler');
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
    document.documentElement.classList.remove('op-booting');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
