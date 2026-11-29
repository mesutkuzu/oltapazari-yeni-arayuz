/* KMK progressive presentation enhancement. No fetch, storage, cart or account API. */
(() => {
  'use strict';
  const assetBase=new URL('../img/oltapazari/',document.currentScript?.src||new URL('/theme/progressive/js/oltapazari-v2.js',location.href)).href;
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
    // Verified against the live parent hook-category sidebar and anonymous page GETs.
    // Native source links remain untouched; only the newly built menus use canonical URLs.
    const verifiedRoutes={'/tekli-igneler':'/tekli-olta-igneleri','/uclu-igneler':'/uclu-olta-igneleri','/offset-igneler':'/offset-worm-igneleri','/assist-igneler':'/jigging-assist-igneleri'};
    const presentationHref=value=>{try{const path=canonicalPath(value),target=verifiedRoutes[path];if(!target)return value;const parsed=new URL(value,location.href),prefix=parsed.pathname.startsWith('/__kmk/')?parsed.pathname.slice(0,parsed.pathname.length-path.length):'';return prefix+target+parsed.search+parsed.hash;}catch{return value;}};
    const findLink=(path)=>[...document.querySelectorAll('a[href]')].find(a=>canonicalPath(a.href)===path);
    const link=(source,label)=>{
      const a=document.createElement('a');a.href=presentationHref(source.getAttribute('href'));a.textContent=label||source.textContent.trim();return a;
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
    for(const {href,label} of all.values()){const a=document.createElement('a');a.href=presentationHref(href);a.textContent=label;a.dataset.opLabel=label.toLocaleLowerCase('tr-TR');menuList.append(a);}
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
      if(li.querySelector('.sub-list .box')){
        const top=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('div');summary.textContent=a.textContent.trim();top.append(summary,body);body.append(link(a,a.textContent.trim()+' · Tüm ürünler'));
        li.querySelectorAll('.sub-list .box').forEach(box=>{const parent=box.querySelector('h6 a');if(!parent)return;const childLinks=[...box.querySelectorAll('ul a[href]')];if(childLinks.length){const branch=document.createElement('details'),title=document.createElement('summary'),items=document.createElement('div');title.textContent=parent.getAttribute('title')||parent.textContent.replace('Tüm Ürünler','').trim();branch.append(title,items);items.append(link(parent,'Tüm ürünler'));childLinks.forEach(child=>items.append(link(child,child.getAttribute('title')||child.textContent.trim())));body.append(branch);}else body.append(link(parent,parent.getAttribute('title')||parent.textContent.replace('Tüm Ürünler','').trim()));});
        children.forEach(child=>grouped.add(child.getAttribute('href')));groups.append(top);
      }else if(children.length>1)addGroup(a.textContent.trim(),children);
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
    document.querySelectorAll('#main>.megaTab').forEach(e=>{if(!e.textContent.trim()&&!e.querySelector('a,button,input,select,textarea,img,iframe'))e.classList.add('op-empty-container');});
    const category=document.querySelector('#main .prg-category')||(document.body.classList.contains('prg-category')?document.querySelector('#main>.container'):null);
    if(category)category.classList.add('prg-category');
    if(category){
      const filters=category.querySelector('.sidebar'),content=category.querySelector('.content');
      if(content&&!content.querySelector('h1')){const existing=document.querySelector('h1'),h=existing||document.createElement('h1'),shell=existing?.closest('.page-header');h.classList.add('op-catalog-heading');if(!existing)h.textContent=document.title.replace(/\s*[|–]\s*Olta Pazarı.*$/,'').trim();content.prepend(h);if(shell&&!shell.querySelector('h1'))shell.classList.add('op-empty-heading-shell');}
      if(filters){
        if(!filters.id)filters.id='op-category-filters';
        const control=document.createElement('button');control.type='button';control.className='op-filter-toggle';control.textContent='Kategoriler ve filtreler';control.setAttribute('aria-controls',filters.id);control.setAttribute('aria-expanded','false');filters.before(control);
        control.addEventListener('click',()=>{const open=category.classList.toggle('op-filters-open');control.setAttribute('aria-expanded',String(open));control.textContent=open?'Filtreleri kapat':'Kategoriler ve filtreler';});
      }
    }
    document.querySelectorAll('.number-up,.number-down').forEach(a=>{if(!a.hasAttribute('aria-label'))a.setAttribute('aria-label',a.classList.contains('number-up')?'Adedi artır':'Adedi azalt');});
    const productForm=document.querySelector('#add-cart-form');
    if(productForm&&!document.querySelector('h1')){const h=document.createElement('h1');h.className='op-product-heading';h.textContent=document.title.replace(/\s*[|–]\s*Olta Pazarı.*$/,'').trim();productForm.before(h);}
    function enhanceHomepage(){
      if(!document.body.classList.contains('prg-home'))return;
      const banner=first('.op-banner-area'),categories=first('.storyCarousel');
      const content=banner?.parentElement;if(!content||!categories)return;
      content.classList.add('op-home-content');
      const layout=document.createElement('div');layout.className='op-home-layout container';content.before(layout);
      const sidebar=document.createElement('aside');sidebar.className='op-shopping-sidebar';sidebar.setAttribute('aria-label','Alışveriş menüsü');
      sidebar.innerHTML='<div class="op-sidebar-heading"><span>OLTA PAZARI</span><h2>Alışverişe başla</h2></div><nav class="op-sidebar-shortcuts" aria-label="Alışveriş kısayolları"></nav><h3>Kategoriler</h3><label class="op-sidebar-search">Kategori ara<input type="search" placeholder="Örn. misina, kamış, yem"></label><nav class="op-sidebar-tree" aria-label="Kategori ağacı"></nav>';
      for(const [path,label] of [['/balikcilik','Tüm ürünler'],['/indirimli-urunler','Fırsat Avı'],['/bireysel-ilanlar','Bireysel ilanlar'],['/magazalar','Mağazalar'],['/markalar','Markalar']]){const source=findLink(path);if(source)sidebar.querySelector('.op-sidebar-shortcuts').append(link(source,label));}
      const categoryGroups=groups.cloneNode(true);categoryGroups.removeAttribute('aria-label');
      // Account links stay in the account menu; this sidebar is only the native taxonomy.
      [...categoryGroups.children].filter(e=>e.tagName==='DETAILS'&&e.querySelector('summary')?.textContent==='Hesap ve müşteri hizmetleri').forEach(e=>e.remove());
      sidebar.querySelector('.op-sidebar-tree').append(categoryGroups);categoryGroups.querySelector('details')?.setAttribute('open','');
      sidebar.querySelector('input').addEventListener('input',e=>{
        const term=e.target.value.trim().toLocaleLowerCase('tr-TR');
        categoryGroups.querySelectorAll('details').forEach(group=>{const matches=[...group.querySelectorAll('a')].filter(a=>a.textContent.toLocaleLowerCase('tr-TR').includes(term));group.hidden=!!term&&!matches.length;group.open=!!term&&!!matches.length;group.querySelectorAll('a').forEach(a=>a.hidden=!!term&&!matches.includes(a));});
        categoryGroups.querySelectorAll(':scope > a').forEach(a=>a.hidden=!!term&&!a.textContent.toLocaleLowerCase('tr-TR').includes(term));
      });
      layout.append(sidebar,content);
      const disciplines=first('.storyCarouselDisiplinler');
      const disciplineLink=(name)=>[...(disciplines?.querySelectorAll('.story')||[])].find(e=>e.querySelector('strong')?.textContent.trim()===name)?.querySelector('a');
      const sourceHref=(source)=>source?.getAttribute('href');
      const slides=[
        {image:'hero-coast-v1.jpg',alt:'Gün doğumunda Ege kıyısındaki kayalıklardan olta atan balıkçı',eyebrow:'KIYIDAN AV · SPIN & LRF',title:'İyi bir gün,\nkıyıda başlar.',description:'Denizin sesine, sabahın ilk atışına.\nBir sonraki avın için ihtiyacın olan her şey burada.',label:'Kıyı ekipmanlarını keşfet',href:sourceHref(disciplineLink('Spin'))||'#op-disciplines',secondary:'Tüm ürünler',secondaryHref:sourceHref(findLink('/balikcilik')),caption:'Günün ilk atışı'},
        {image:'hero-lake-v1.jpg',alt:'Sisli orman gölünde ahşap iskeleden olta atan balıkçı',eyebrow:'TATLI SU · SAZAN AVI',title:'Biraz sessizlik.\nBiraz heyecan.',description:'Şehrin ritmini geride bırak.\nGöl kenarındaki yerin, ekipmanınla hazır.',label:'Tatlı su ekipmanları',href:sourceHref(disciplineLink('Sazan Avı'))||'#op-disciplines',secondary:'Av türlerini keşfet',secondaryHref:'#op-disciplines',caption:'Doğanın ritminde'},
        {image:'hero-boat-v1.jpg',alt:'Sabah ışığında Ege Denizindeki küçük tekneden olta atan balıkçı',eyebrow:'AÇIK DENİZ · TEKNE AVI',title:'Mavinin peşinden,\nbiraz daha uzağa.',description:'Yeni rotalar, yeni hikâyeler.\nTekne avına uygun ekipmanlarla denize açıl.',label:'Tekne avını keşfet',href:sourceHref(disciplineLink('Tekne Avı'))||'#op-disciplines',secondary:'Ekipman kategorileri',secondaryHref:'#op-categories',caption:'Ufkun ötesine'}
      ];
      const hero=document.createElement('section');hero.className='op-hero';hero.setAttribute('aria-label','Avını keşfet');hero.setAttribute('aria-roledescription','slayt gösterisi');hero.tabIndex=0;
      const track=document.createElement('div');track.className='op-hero-track';hero.append(track);
      slides.forEach((slide,i)=>{
        const article=document.createElement('article');article.className='op-hero-slide';article.hidden=i!==0;article.setAttribute('aria-roledescription','slayt');article.setAttribute('aria-label',(i+1)+' / '+slides.length);
        const image=document.createElement('img');image.src=new URL(slide.image,assetBase).href;image.alt=slide.alt;image.width=1536;image.height=1024;if(i===0)image.fetchPriority='high';else image.loading='lazy';
        const copy=document.createElement('div');copy.className='op-hero-copy';const kicker=document.createElement('span');kicker.className='op-kicker';kicker.textContent=slide.eyebrow;const heading=document.createElement(i===0?'h1':'h2');heading.textContent=slide.title;const description=document.createElement('p');description.textContent=slide.description;
        const actions=document.createElement('div');actions.className='op-hero-actions';
        [[slide.href,slide.label],[slide.secondaryHref,slide.secondary]].forEach(([href,label],j)=>{if(href){const a=document.createElement('a');a.href=presentationHref(href);a.textContent=label;a.className=j?'op-hero-secondary':'op-hero-primary';actions.append(a);}});
        copy.append(kicker,heading,description,actions);article.append(image,copy);track.append(article);
      });
      const controls=document.createElement('div');controls.className='op-hero-controls';controls.innerHTML='<span class="op-hero-count" aria-hidden="true">01 / 03</span><div class="op-hero-dots" role="group" aria-label="Slayt seçimi"></div><span class="op-hero-caption"></span><button type="button" data-op-pause aria-label="Otomatik geçişi duraklat">Ⅱ</button><button type="button" data-op-prev aria-label="Önceki slayt">‹</button><button type="button" data-op-next aria-label="Sonraki slayt">›</button>';
      const status=document.createElement('span');status.className='op-sr';status.setAttribute('role','status');hero.append(controls,status);
      let index=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
      const pauseButton=controls.querySelector('[data-op-pause]');
      function schedule(){clearTimeout(timer);if(!paused&&!document.hidden&&!hero.matches(':hover')&&!hero.contains(document.activeElement))timer=setTimeout(()=>show(index+1),6500);}
      function show(next,announce=false){index=(next+slides.length)%slides.length;track.querySelectorAll('article').forEach((slide,i)=>{slide.hidden=i!==index;});controls.querySelector('.op-hero-count').textContent=String(index+1).padStart(2,'0')+' / 03';controls.querySelector('.op-hero-caption').textContent=slides[index].caption;controls.querySelectorAll('[data-op-slide]').forEach((dot,i)=>dot.setAttribute('aria-current',String(i===index)));if(announce)status.textContent=(index+1)+' / 3: '+slides[index].title.replace(/\n/g,' ');schedule();}
      slides.forEach((slide,i)=>{const dot=document.createElement('button');dot.type='button';dot.dataset.opSlide=i;dot.setAttribute('aria-label',(i+1)+'. slayt: '+slide.title.replace(/\n/g,' '));dot.addEventListener('click',()=>show(i,true));controls.querySelector('.op-hero-dots').append(dot);});
      controls.querySelector('[data-op-next]').addEventListener('click',()=>show(index+1,true));controls.querySelector('[data-op-prev]').addEventListener('click',()=>show(index-1,true));
      function updatePause(){pauseButton.setAttribute('aria-label',paused?'Otomatik geçişi başlat':'Otomatik geçişi duraklat');pauseButton.textContent=paused?'▶':'Ⅱ';pauseButton.setAttribute('aria-pressed',String(paused));schedule();}
      pauseButton.addEventListener('click',()=>{paused=!paused;updatePause();});
      hero.addEventListener('keydown',e=>{if(e.target.matches('input,select,textarea'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1),true);}});
      let touchX;hero.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;},{passive:true});hero.addEventListener('touchend',e=>{if(touchX===undefined)return;const diff=e.changedTouches[0].clientX-touchX;if(Math.abs(diff)>60)show(index+(diff<0?1:-1),true);touchX=undefined;},{passive:true});
      hero.addEventListener('mouseenter',()=>clearTimeout(timer));hero.addEventListener('mouseleave',schedule);hero.addEventListener('focusin',()=>clearTimeout(timer));hero.addEventListener('focusout',()=>setTimeout(schedule,0));document.addEventListener('visibilitychange',schedule);window.addEventListener('pagehide',()=>clearTimeout(timer),{once:true});
      updatePause();show(0);
      const services=document.createElement('nav');services.className='op-service-strip';services.setAttribute('aria-label','Alışveriş bilgileri');
      for(const [path,title,description] of [['/magazalar','Mağazaları tanı','Satıcıları ve ürünlerini incele'],['/iptal-ve-iade-politikasi','Kargo ve iade','Koşulları önceden öğren'],['/teklif','Ürün talebi','Aradığın ürünü bize bildir'],['/destek-merkezi','Yardım merkezi','Sorularına yanıt bul']]){const source=findLink(path);if(source){const a=link(source);const titleNode=document.createElement('strong'),text=document.createElement('span');titleNode.textContent=title;text.textContent=description;a.replaceChildren(titleNode,text);services.append(a);}}
      function sectionHeading(section,eyebrow,title,path,label){
        if(!section)return;let box=section.querySelector(':scope > .title-box')||section.querySelector(':scope > .op-section-heading');
        if(!box){box=document.createElement('div');box.className='op-section-heading';section.prepend(box);}
        let h=box.querySelector('h2');if(!h){h=document.createElement('h2');box.append(h);}h.textContent=title;
        const kicker=document.createElement('span');kicker.className='op-kicker';kicker.textContent=eyebrow;h.before(kicker);
        if(path){const source=findLink(path);if(source){const a=link(source,label);a.className='op-section-link';box.append(a);}}
      }
      categories.id='op-categories';sectionHeading(categories,'EKİPMAN KATEGORİLERİ','Ne arıyorsun?','/balikcilik','Tüm kategoriler');
      if(disciplines){disciplines.id='op-disciplines';sectionHeading(disciplines,'AV TÜRÜNE GÖRE KEŞFET','Avın nerede başlıyor?');}
      const deals=first('.prg-home-AE'),featured=first('.prg-home-BE'),brands=first('.prg-home-ABI4');
      sectionHeading(deals,'SEÇİLİ İNDİRİMLER','Fırsat Avı','/indirimli-urunler','Tüm fırsatlar');sectionHeading(featured,'MAĞAZALARDAN','Bir sonraki avın için','/magazalar','Mağazaları keşfet');sectionHeading(brands,'BİLDİĞİN MARKALAR','Takımına güven','/markalar','Tüm markalar');
      const secondary=banner.querySelector('.op-banner-side');if(secondary){secondary.classList.add('op-secondary-banners');content.append(secondary);}
      banner.classList.add('op-original-campaign');banner.querySelector('h1')?.replaceWith(Object.assign(document.createElement('h2'),{textContent:banner.querySelector('h1').textContent}));
      // All original campaigns and destinations stay available, below the primary shop content.
      const order=[hero,services,categories,disciplines,deals,featured,brands,first('.prg-home-CC'),first('.prg-home-DC'),first('.metro_1'),secondary,banner];
      const tail=[...content.children].filter(e=>!order.includes(e));
      [...order.filter(Boolean),...tail].forEach(e=>content.append(e));
      content.querySelectorAll(':scope > .service').forEach(section=>{const row=section.querySelector(':scope > .products');if(row){row.classList.add('op-product-rail');row.tabIndex=0;row.setAttribute('aria-label',section.querySelector('h2')?.textContent||'Ürünler');}});
    }
    enhanceHomepage();
    // Carousel controls operate on their existing items; no product data or IDs are replaced.
    document.querySelectorAll('.carousel-box').forEach(box=>{
      const rail=box.querySelector('.carousel');if(!rail)return;
      if(!rail.hasAttribute('tabindex'))rail.tabIndex=0;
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
