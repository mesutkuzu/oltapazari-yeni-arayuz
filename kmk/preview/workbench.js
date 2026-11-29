(() => {
  const site=document.querySelector('#site'),pages=document.querySelector('#pages'),wrap=document.querySelector('#frame-wrap');
  let mode='new',route='/',manifest;
  const mainPages=[['/','Ana sayfa'],['/__fixture/buyer-home','Hesabım · girişli'],['/__fixture/buyer-settings','Profil ve adresler · girişli'],['/__fixture/buyer-favorites','Favorilerim · girişli'],['/__fixture/buyer-orders','Siparişler ve iadeler · girişli'],['/__fixture/buyer-coupons','Kuponlarım · girişli'],['/__fixture/buyer-questions','Soru ve cevap · girişli'],['/__fixture/buyer-listings','İlanlarım · girişli'],['/balikcilik','Tüm ekipmanlar'],['/olta-makineleri','Olta makineleri'],['/olta-kamislari','Olta kamışları'],['/misina-orgu-ip-liderler','İp ve misinalar'],['/yapay-yemler','Yapay yemler'],['/indirimli-urunler','Fırsat Avı'],['/yeni-gelenler','Yeni gelenler'],['/magazalar','Mağazalar'],['/markalar','Markalar'],['/giris','Üye girişi'],['/kayitol','Üye kaydı'],['/sepetim','Sepet · Anonim'],['/satici-ol','Satıcı ol'],['/magaza/magaza-giris','Mağaza girişi'],['/magaza/magaza-kayitol','Mağaza başvurusu'],['/arama?w=shimano','Arama · Shimano'],['/arama?w=olmayanurunxyz','Arama · Sonuç bulunamadı'],['/blog','Olta rehberi'],['/desi-hesaplama','Desi hesaplama'],['/iletisim','İletişim']];
  function navigate(){
    site.src=mode==='concept'?'/__concept/':'/__kmk/'+mode+route;
    document.querySelector('#open-page').href=site.src;
    document.querySelector('#route-label').textContent=mode==='concept'?'Bağımsız HTML/JS demosu':route;
    document.querySelector('#mode-label').textContent=mode==='new'?'GERÇEK KMK HTML + YENİ TEMA':mode==='current'?'KMK HTML · BETİKLER KAPALI':'TASARIM REFERANSI';
    pages.querySelectorAll('a').forEach(a=>{a.classList.toggle('active',a.dataset.route===route);if(a.dataset.route===route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  }
  function renderPages(query=''){
    if(!manifest)return;pages.replaceChildren();const select=document.querySelector('#page-select');select.replaceChildren();
    const seen=new Set();const entries=[...mainPages.filter(([p])=>manifest.pages[p]),...Object.entries(manifest.pages).map(([p,v])=>[p,v.title.replace(/\s*[|–-]\s*Olta Pazarı.*$/,'')])];
    for(const [p,label] of entries){
      if(seen.has(p))continue;seen.add(p);
      if(query&&!((label+' '+p).toLocaleLowerCase('tr-TR').includes(query.toLocaleLowerCase('tr-TR'))))continue;
      const a=document.createElement('a');a.href='/__kmk/'+mode+p;a.className='lab-page'+(route===p?' active':'');a.dataset.route=p;a.textContent=label;a.title=p;
      a.addEventListener('click',e=>{e.preventDefault();route=p;if(mode==='concept'){mode='new';updateModes();}navigate();});pages.append(a);
      const option=document.createElement('option');option.value=p;option.textContent=label;option.selected=p===route;select.append(option);
    }
    if(!pages.childElementCount){const p=document.createElement('p');p.className='lab-empty';p.textContent='Eşleşen sayfa yok.';pages.append(p);}
  }
  function updateModes(){document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));}
  document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;updateModes();navigate();}));
  document.querySelectorAll('[data-width]').forEach(b=>b.addEventListener('click',()=>{wrap.style.width=b.dataset.width;document.querySelectorAll('[data-width]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
  document.querySelector('#viewport-preset').addEventListener('change',e=>{if(!e.target.value)return;const [width,height]=e.target.value.split('x');wrap.style.width=width+'px';wrap.style.height=height+'px';document.querySelectorAll('[data-width]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.width===width+'px')));});
  document.querySelector('#refresh').addEventListener('click',()=>{site.src=site.src;});
  document.querySelector('#page-search').addEventListener('input',e=>renderPages(e.target.value.trim()));
  document.querySelector('#page-select').addEventListener('change',e=>{route=e.target.value;if(mode==='concept'){mode='new';updateModes();}navigate();});
  document.querySelector('#show-evidence').addEventListener('click',()=>document.querySelector('#evidence').showModal());
  document.querySelector('#close-evidence').addEventListener('click',()=>document.querySelector('#evidence').close());
  document.querySelector('#show-import').addEventListener('click',()=>document.querySelector('#import-template').showModal());
  document.querySelector('#close-import').addEventListener('click',()=>document.querySelector('#import-template').close());
  document.querySelector('#import-template-submit').addEventListener('click',async()=>{
    const result=document.querySelector('#import-result');
    try{
      const payload=JSON.parse(document.querySelector('#template-json').value);
      const r=await fetch('/__fixture-import',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await r.json();
      if(!r.ok)throw Error(data.error||'Şablon kaydedilemedi');
      result.textContent='Şablon yerel olarak kaydedildi.';
      document.querySelector('#template-json').value='';
      document.querySelector('#import-template').close();location.reload();
    }catch(error){result.textContent=error.message;}
  });
  window.addEventListener('message',event=>{
    if(event.origin!==location.origin||event.source!==site.contentWindow||event.data?.type!=='kmk-page')return;
    route=event.data.route;document.querySelector('#route-label').textContent=route;document.querySelector('#open-page').href='/__kmk/'+mode+route;renderPages(document.querySelector('#page-search').value.trim());
  });
  fetch('/__manifest').then(r=>{if(!r.ok)throw Error('Envanter okunamadı');return r.json();}).then(data=>{
    manifest=data;const n=Object.keys(data.pages).length;document.querySelector('#page-count').textContent=n;
    document.querySelector('#capture-status').textContent=Object.values(data.pages).filter(p=>!p.fixture).length+' kaynak sayfa + '+Object.values(data.pages).filter(p=>p.fixture).length+' şablon · '+data.assetCount+' yerel varlık · '+new Date(data.capturedAt).toLocaleDateString('tr-TR');
    const facts=document.querySelector('#facts');for(const [value,label] of [[n,'KMK sayfa durumu'],[data.assetCount,'yerel varlık'],[data.errors.length,'yakalama açığı']]){const d=document.createElement('div'),s=document.createElement('strong');s.textContent=value;d.append(s,document.createTextNode(label));facts.append(d);}
    renderPages();
  }).catch(error=>{document.querySelector('#capture-status').textContent=error.message;});
})();
