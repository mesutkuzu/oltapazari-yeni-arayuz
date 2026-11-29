# Olta Pazarı çalışma kuralları

## Güncel devir — 29 Kasım 2026, kullanıcının 16:57 ekran görüntüsünden sonra

**Kullanıcı başka ajana geçmek için bu ayrıntılı devri istedi. Ürün sayfası sorunu henüz düzeltilmedi. Son testlerin geçmesi tasarımın doğru veya yayına hazır olduğu anlamına gelmiyor.** Önce bu bölüm ve dosyanın sonundaki ayrıntılı devir okunmalı.

- Çalışma dizini `/Users/paribu-satis-008/Desktop/oltapazari-new`; dal `codex/kmk-prototype`.
- Devir öncesi son kod commit'i `8bbc5b5`; bu dal origin'e pushlandı. `main` üzerine gönderilmedi.
- Kullanıcı görünür sorunları tekrar tekrar kendisi bulmak zorunda kaldı. Yeni ajan önce mevcut ekranı gerçekten görmeli, sonra mobil ve masaüstünde bölüm bölüm SS alıp düzeltme sonucunu karşılaştırmalı. Yalnız yatay taşma, HTTP 200 veya DOM sözleşmesi sonucu ile görsel kabul verilmez.
- **Son açık hata ürün detay şablonu:** başlık/galeri/bilgi/mağaza sütunları hizasız, eski renk ve boşluklar kalmış; açıklamada literal `**...**` görünüyor. 16:57 ekranındaki Ajicore ürünü aşağıdaki ayrıntıda var. Bu devamda yalnız teşhis yapıldı; ürün CSS/JS düzeltmesi uygulanmadı.
- Repo/yerel ve kullanıcı onaylı yerel Chrome önizlemesi üzerinde çalışılabilir. **KMK paneline/sunucuya dosya veya ayar yazma; temayı etkinleştirme; prod'u değiştirme.** Yerel eklenti gerçek işlem motoruna bağlıdır; deneme siparişi, sepet/hesap yazması yapma.
- Önceki “13 bölüm incelendi” kaydı ana sayfa alt bölümleri içindir; ürün detayları veya bütün site için eksiksiz görsel kabul değildir.


- Güncel kullanıcı talimatı: yalnız hazırlık ve yerel prototip; KMK paneline dosya yükleme, ayar kaydetme, tema etkinleştirme veya canlı site değişikliği yapma. Kullanıcı ayrıca yerel Chrome önizleme eklentisinin kurulumunu ve kontrolünü açıkça onayladı. Bu yalnız tarayıcıda sunum iznidir; panel/sunucu yazma yetkisi değildir.
- Önceki üçüncü tema aktarımının olay kaydı korunur; bu geçmiş yetki güncel panel yazma yasağını kaldırmaz. Header özelleştirme ortak çıktıyı etkilemiştir; yeniden deneme yapma. Ayrıntı docs/kmk/HANDOFF.md.
- Güncel kullanıcı tercihleri: ilk repodaki sadelik; mevcut KMK işleyişine dokunmadan mümkün olan en iyi kullanım deneyimi; hiçbir mevcut hizmeti veya gerekli bağlantıyı kaybetmeme.
- Güncel aşama yalnız normal müşteri deneyimidir. Kullanıcı mağaza/satıcı ekranlarını sonraya bıraktı; bu aşamada satıcı girişi isteme veya satıcı ekranlarını kapsam engeli sayma.
- Önce `docs/kmk/README.md`, `docs/kmk/KNOWLEDGE.md` ve `docs/kmk/ACCEPTANCE.md` oku. Bulguları yeni kanıtla güncelle. Belgede eksik bilgi varsa resmî KMK kaynağına veya salt okunur panel incelemesine dön.
- Eski bağımsız demo kaldırıldı; kök `index.html` yalnız tanıtım/durak sayfasıdır, canlı KMK motoru değildir. Gerçek tema kaynakları `kmk/theme/` altındadır.
- Tasarım katmanı KMK form/ID/action/handler, ürün işlem verisi ve sayaç verisini silmez; yalnız sunum değiştirir. Görünürlük değişikliklerinde eşdeğer erişim kanıtlanır.
- Prototip ve panel paketi aynı tema CSS/JS dosyalarını kullanmalı. `.local/` ve `kmk/preview/` üretim paketine girmemeli.
- Gerçek ürün/sepet/oturum formlarının kimliklerini, alan adlarını, olaylarını veya sunucu adreslerini tasarım amacıyla değiştirme. Görünüm iyileştirmesinin işlemleri koruduğunu sınamadan hazır deme.
- Oturum bilgileri, tokenlar, müşteri verileri ve özel HTML yakalamaları `.local/` dışında kaydedilmez; Git'e eklenmez. Kamusal veri envanteri bile kişisel hesap verisi içermemeli.
- Bir kaynak bağlantı kırık ise benzer başka bir adrese sessizce yönlendirme. Kaynak sorununu belgeleyip doğrulanmış çözümle düzelt.
- Yerel HTTP sunucusu canlıya vekil sunucu olmamalı. Yazma işlemleri ve dış ağ kaynakları önizlemede kapalı kalmalı.
- Bu oturumdaki güncel AGENTS.md talimatıyla `codex/kmk-prototype` dalını kullan. Main GitHub Pages yayınına bağlıdır; yeni önizleme onayı olmadan main üzerine gönderme. Önceki main commitleri tarihçedir.
- `node checks/kmk-theme.cjs` kaynak DOM sözleşmelerini denetler; `python3 checks/kmk_server.py` yerel sunucu sınırlarını denetler. Tarayıcı kontrolü için CUA kullan.

- Kullanıcının son talebi: ana önizleme doğrudan canlı site gibi açılmalı; yeni/mevcut/önceki demo kontrolleri müşteri görünümünde bulunmamalı. `/__lab/` yalnız teknik tanı aracıdır. İlk reponun üç slider görseli kullanılmalı.
- Yerel alışveriş simülasyonu `kmk/preview/simulation.js` altında kalır; gerçek KMK backend doğrulaması olarak sunulmaz ve panel paketine girmez.
- Kullanıcı DeepSeek yardımcı kullanımını yetkilendirdi. Yalnız seçilen kamusal kod parçaları için `scripts/deepseek_helper.py` kullanılabilir; sonuçlar ana ajan tarafından doğrulanır. Anahtar/özel kaynak gönderilmez, tekrar döngüsü açılmaz.
- Sliderda ok, duraklatma veya otomatik geçiş istenmiyor; parmak/mouse kaydırma ve klavye kullanılacak. Hizmet alanları küçük ve ikonlu olmalı.
- Mobilde hesap/sepet/kategoriler alt navigasyonda birer kez bulunur; üstte tekrar edilmez. Masaüstünde mağaza/marka/rehber ana menüde, satıcı girişi üst yardımcı satırda kalır. Sol sütun yalnız kategori ağacıdır. Tüm widgetlar gerçek tarayıcıda tek tek incelenir; yalnız taşma/sözleşme testi görsel kabul sayılmaz.

- 29 Kasım aktarımında `Header Özelleştir → Genel Üst Başlık` eki normal siteye de yansıdı ve geri alındı. Bu alan pasif tema kartında olsa da izole kabul edilmez; yeniden global include ekleme. Yeni tema dosyalarının ayrı olması ayar izolasyonunu kanıtlamaz. Önce `docs/kmk/HANDOFF.md` güncel durumunu oku; gerçek önizleme yükleme izolasyonu henüz açık.

- Son canlı geri alma kontrolü: yeni include yokluğu tek başına yeterli değil. Header kaydı ortak üretilmiş üst bar çıktısını da değiştirdi; özgün aktif kaydı içeriğini değiştirmeden yeniden kaydederek geri alındı. Tam header + üst bar HTML eşitliği, tek `#menu-cart-data` ve gerçek tarayıcı görünümü birlikte kontrol edilir. Native Chrome'da URL/alan/düğme güncel AX'te doğrulanmadan eski indeksle işlem yapma. Ayrıntı HANDOFF.md son olay kaydı.

- Sunucuya dokunmayan yerel Chrome önizleme paketi `scripts/kmk_browser_preview.py` ile hazırlanır; durum ve izin sınırı `docs/kmk/BROWSER-PREVIEW.md` içinde. Kurulum kullanıcı tarafından açıkça onaylandı ve yapıldı; 29 Kasım Chrome kontrolü BROWSER-PREVIEW.md içinde. Yalnız tam yeni tema önizlemesinin doğrudan mağaza iframe'inde çalışır; normal siteye stil uygulama. Bu ayrı veri tabanı değildir, gerçek KMK işlemlerine yazma testi yapma.

- Kullanıcının son talebi: soru sormadan web kaynaklarından profesyonel UI/UX araştırması yap, mevcut müşteri arayüzünü repo/yerelde iyileştir ve tarayıcıda doğrula. Prod/KMK panelinde değişiklik yapma. İnceleme sonrası güvenli, parça parça prod geçiş planı hazırla; bu yayın yetkisi değildir. Açık doğrulamalar varken kusursuz veya yayına hazır deme.


## Ayrıntılı oturum devri: ne yapıldı, ne kaldı, nereden devam edilmeli

### Kullanıcının amacı ve çalışma sınırı

Kullanıcı ilk reponun sadeliğini koruyan, mevcut KMK hizmetlerini/işlevlerini eksiltmeyen, mobil ve masaüstünde özenli bir müşteri tasarımı istiyor. Uzun vadede güvenli ve parça parça prod geçişi istiyor; şu an yayın izni yok. Satıcı yönetimi sonraki aşama. Kullanıcı şu an yeni sorular veya ek onay turları istemiyor; mevcut yetkiyle repo/yerelde ilerlenmeli. Satıcı hesabı veya şifre isteme.

### Şu anki mimari ve dosyalar

- Ortak gerçek tema kaynakları: `kmk/theme/oltapazari.css` ve `kmk/theme/oltapazari.js`. JS ASCII kaçışları kullanır; Türkçe yeni metinlerde mevcut düzen korunmalı.
- Kök `index.html` mağaza motoru değil, durak/tanıtım sayfası. Eski bağımsız demo kaldırılmış durumda.
- `scripts/kmk_serve.py` salt okunur yerel sunucudur. Ana inceleme adresi `http://127.0.0.1:4173/`. Son kontrolde HTTP 200, sunucu açık bırakıldı. Yeniden başlatmak gerekirse önce mevcut süreci/portu kontrol et; kullanıcının paralel diğer sunucularını kapatma. 4180/4181'e müdahale etme.
- `http://127.0.0.1:4173/kmk/preview/responsive.html` yalnız teknik kontrol aracıdır. Sayfa, genişlik ve ana sayfa widgeti seçer. Müşteri görünümüne bu araç veya yeni/mevcut/önceki demo sekmeleri eklenmez.
- `.local/kmk/manifest.json`: anonim HTML/varlık eşlemesi; `.local/kmk/pages/`: kaynak HTML. 316 kaynak durum ve 86 ürün detay şablonu var. Sekiz temizlenmiş hesap/sepet düzeni de yalnız yerelde. Özel yakalamaları veya hesap verilerini Git'e koyma.
- `kmk/preview/` altındaki presentation/simulation/offline kodu yalnız yerel önizleme içindir. KMK işlem motoru yerine geçtiği veya tam canlı doğrulama olduğu söylenmez; üretim paketine girmez.
- `scripts/kmk_browser_preview.py`: aynı CSS/JS ve üç fotoğrafı yalnız Chrome'da doğru önizleme iframe'ine uygulayan paket üreticisi. Çıktı `kmk/release/browser-preview-extension/` (Git dışında). İzin kapsamı `kmk/browser-preview/policy.js` ile sınırlı.
- `scripts/kmk_package.py`: ayrı CSS/JS/görsel adayını ve hash manifestini üretir; bir KMK otomatik import formatı değildir, yayın yapmaz. `--editor-files` güvenlik nedeniyle reddedilir; özgün KMK style.css/main.js üzerine overlay yazılmaz.

### Tamamlanan son ana sayfa revizyonu — commit 8bbc5b5

- Masaüstü hero 300 px; 1280×900 yerel ölçümünde giriş alanı 388 px, sol kategori sütunu 220×388 px. Kategori ağacı kendi içinde kayıyor; alttaki widgetları uzunluğu kadar aşağı itmiyor. Ana içerikle arası 24 px. Header 138 px.
- Mobil hero'da iki dar kutu yerine tam satırlı 44 px ana CTA ve altında 44 px hedefli ikincil metin bağlantısı var. 375 px ekranda her biri 307 px genişliğinde ve tek satır; hero yaklaşık 311 px.
- KMK'nin eski onblur olayı açıklamayı input value'suna yazıyordu. Handler silinmeden yalnız bu açıklama değeri temizleniyor; kısa placeholder görünüyor. Yazılmış gerçek sorgu/GET/name=w korunur.
- Yan kampanya açıklamasının kontrastı, üç alt çağrının masaüstü düğme hizası, mobil footer e-posta alanı, bülten iç kenarlığı ve daraltıcı ikonlar düzeltildi. mail_data/mail_button korunur.
- Ana sayfanın 13 alt bölümü 1280 ve 390 px ekranlarda CUA SS ile incelendi. Ayrıca 320/375/768 px belirli ekranlar, kategori ve filtre görüldü. Bu kapsam ürün detayı şablonunun tamamı değildir. Son kullanıcı ekranı önceki kabulün eksik olduğunu gösteriyor.

### Son paket / Chrome durumu

- Son aday paket `ffd15a864a9b`; yerel Chrome önizleme paketi `ff9b887a1418`.
- Chrome eklentisi gerçekten Yeniden Yükle ile güncellendi; Ayrıntılar ekranında `0.1.0 (ff9b887a1418)` görüldü. Üretici artık manifest version_name içine hash yazar. Sadece üretim komutunu çalıştırmak kurulu eklentiyi yenilemez.
- Chrome'daki gerçek inceleme adresi `https://www.oltapazari.com.tr/preview?oltapazariyeni` (çıplak alan adı da görüldü). Yerel eklenti yalnız bu sayfanın doğrudan mağaza iframe'inde çalışır. Normal siteye yeni stili uygulama.
- Önceki tur sonunda native Chrome pencere erişimi kesildi; son bülten düzeltmesi yerelde görülmüştü ama native son görüntüsü görülmemişti. **Bu son devamda Chrome tekrar erişilebildi.** Seçili önizlemenin iframe'i HK Bait EXO FLY Yellow Orange ürünündeydi ve aynı PDP hizasızlığı görüldü. Ürün linkine yapılan tek offscreen tıklama sonrasında Ajicore'a geçiş doğrulanmadı; eski AX indekslerini veya “tıklama döndü” sonucunu navigasyon kanıtı sayma.
- Native CUA AX bütün sayfayı içerebilir; offscreen linki click(index) gerçekten görünür alana kaydırmayabilir. Her eylemden sonra güncel URL/başlık veya ekranla sonucu doğrula. Önceki indeksleri yeni sayfada kullanma. CUA için önceki oturumun REPL değişkenlerinin varlığını varsayma.
- KMK alt araç çubuğu masaüstü/tablet/telefon maketini değiştirir ve iframe'i ana sayfadan açabilir. Maket fiziksel telefon değildir. Native sürükleme denemelerinde gerçek slayt değişimi henüz doğrulanmadı. DOM pointer/klavye testleri bu açığı kapatmaz.

### Son kullanıcı şikâyeti: ürün detayının somut teşhisi — DÜZELTİLMEDİ

Ekrandaki ürün:
`/hk-bait-ajicore-jig-head-13-g-sea-fang-igneli-istavrit-jig-head`

Yerel kaynak dosyası:
`.local/kmk/pages/4dddea47a69487daf77b.html`

Karşılaştırılacak ikinci ürün:
`/hk-bait-exo-fly-4-cm-yellow-orange-cift-renk-lrf-silikon-yem-12-adet`

Kaynak DOM (yerel dosyadan okundu):

- Body `prg-products`, örnekte ayrıca `prg-products12372`.
- Ana h1 `.page-header > .container > h1.title`; **.product-page dışında**. Yalnız `.product-page h1` düzeltmesi bu gerçek başlığı etkilemez.
- `#main > .container > .row.product-page.pageMode-product` iki ana çocuk içeriyor: `.col-md-9.bottom-padding-xs` ve `#sidebar.sidebar.col-md-3`.
- İlk ana sütunun ikinci `.row` çocuğu galeriyi ve ürün bilgisini taşıyan iki `.col-xs-12.col-sm-6.col-md-6` içeriyor.
- Galeri: `#asd.image-box > .product-page-image > #product-image-gallery.product-image-slider.product-image-gallery`. Kaynakta `.item > a.product-gallery-item > img` var. Altında `.product-image-slider-thumbnails`; gerçek çalışma zamanında Slick bunları sarıyor.
- Bilgi sütununda önce `.product > .limit-offer[data-end]`, `article.post` (kısa açıklama), `.evaluation-box`, sonra `form#add-cart-form` geliyor. Formun çocukları `.post.product-data.product-price`, dinamik `.unit-variant-box` ve `.post.product-data`. Son grupta `.sellerTitle`, kargo ve satın alma denetimleri var. Native JS varyant/adet alanlarını daha sonra oluşturabiliyor; kaynakta boş diye silme veya görünürlüğünü zorla açma.
- Sekmeler ayrı üçüncü satırda `.product-tab.stores-menu`, `#description`, `#installment`, `#storesAsk`, `#storesComments`. Bunların href, ID ve olayları korunmalı.
- Sağ sütunda mağaza kimliği, Soru Sor / Diğer Ürünler ve mağazanın diğer ürünleri var. Bunları kaldırarak hizayı düzeltme.

**Görülen nedenler:** yakalanmış native özel CSS `.local/kmk/assets/cfac3845631b7f7e27f94d7b.css` içinde PDP için aşağıdaki kalıntılar var. Bu vendor dosyasını değiştirmek yerine ortak temada kapsamlı ve kontrollü override gerekir:

- Galeri sütununda `margin-top:-64px` / `-59px`, farklı kırılımlarda `!important` değerler.
- Başlıkta sabit width, min/max-height 60–65 px, yüzlerce px `padding-left`, iki satır clamp, kart arka planı. Yeni genel başlık kuralları bunları tam sıfırlamamış.
- Üst ana sütunun width %78/%80 gibi important kuralları, galeri/bilgi %60/%40 varyantları ve satır `::before` arka planı.
- `.product-data` için `flex-direction:column-reverse`; fiyat satırında tüm çocukları %100 genişleten eski kurallar, gradient/turuncu indirim kutusu ve farklı renkler.
- Bilgi sütununda sellerTitle konumlandırması, 12 px iç pay/boşluklar ve tüm kısa açıklamayı font-weight:600 yapan kaynak kuralı. Bu kombinasyon başlık, galeri ve bilgi başlangıçlarını kaydırıyor.
- Mevcut yeni countdown stili ürün **kartı** görseline taşınan `.op-countdown` içindir. PDP `.limit-offer` görselsiz ayrı `.product` içinde; büyük kaynak sayacı ayrıca ele alınmalı. `data-end` ve county spanları / gerçek güncelleme mekanizması korunmalı, sahte sayaç yapılmamalı.
- Kısa açıklama kaynakta gerçekten `**HK Bait Ajicore Jig Head**` gibi ham Markdown içeriyor. Temada şu an bunu dönüştüren kod yok. Kullanıcı bunun düzeltilmesini açıkça istedi. Güvenli sunum çözümü: yalnız açıklama metin düğümlerindeki eşleşmiş çiftleri strong düğümlerine dönüştürmek; innerHTML ile tüm ürün içerik/bağlantı/formunu yeniden kurmamak. Eksik yıldızları veya gerçek HTML içeriğini bozma; ürün yönetimi/prod içeriğini şu an düzenleme.

86 kaynak ürün detayında gözlenen çeşitler: 77 pageMode-product ve 9 pageMode-advert; 35 sayfada limit-offer; bazı ürünlerde 1 veya 2 select var. Yalnız KRILL sayfasını test etmek bütün PDP kabulü değildir. Varyantlı KRILL, kampanyalı Ajicore, uzun açıklamalı EXO FLY, çok seçenekli çizme/tulum ve bireysel ilan örneğiyle denetim yapılmalı.

### Yeni ajan için doğrudan devam sırası

1. Önce Ajicore ve EXO FLY'ı gerçek Chrome önizlemesinde ve yerelde masaüstü/mobil SS ile gör; kaynak/natif çalışma zamanı farkını kaydet. Sayfanın aşağısını, varyant/adet/sepete ekleme/kargo/mağaza/sekme/açıklama/ilişkili ürün/footer alanlarını da kontrol et.
2. Ortak CSS/JS'de PDP'ye özel düzeni tamamla. Gerekirse bilinen mevcut wrapperlara yardımcı sınıf ekle; form/alan/olay/veri/URL kimliklerini veya Slick düğümlerini yeniden üretme. Yeni yardımcı PDP sınıfları henüz yazılmadı; bu devirde bir taslak uygulanmış değildir.
3. Sabit/negatif kaynak konumlarını tam resetle; galeri, bilgi ve mağaza alanları ortak başlangıç çizgisine otursun. Başlık ve renk/boşluklar tasarım sistemiyle tutarlı olsun. Mobilde okunur sıra ve dokunma hedefleri, uzun metin ve gerçek native disabled/stock durumları korunsun.
4. Ham ** metnini güvenli biçimde ele al; yalnız yıldız silip içerik kaybettirme. Açıklamadaki bağlantı, tablo, mevcut güçlü vurgu ve interaktif öğelerin düğüm kimliğini koru.
5. Uygun ürün tiplerini 320/390/768/1280 px ve geniş masaüstünde yeniden gör. Yerelde varyant/galeri/zoom/adet/örnek sepet görevlerini sınayabilirsin; gerçek KMK'ye yazma testi yapma. Son güncel eklentiyi yeniden üret + Chrome'da Yeniden Yükle + önizleme yenile + hash ve ekran doğrula.
6. İlgili sözleşme/işlev ve bundle testlerini geçir; görsel kanıtı ayrı kaydet. Bulguları UI-AUDIT/ACCEPTANCE/BROWSER-PREVIEW/HANDOFF içinde güncelle. Sonucu çalışma dalına commit/push et; main ve prod'a dokunma.

### Testler ve mevcut kabulün gerçek sınırı

Son kod revizyonunda `pnpm test` geçti: 316 kaynak sözleşmesi, ana sayfa/hero/sayaç, yerel sunum/simülasyon, sekiz müşteri düzeni ve kullanılabilirlik. Son browser bundle testi de geçti; aday CSS/JS hash/byte eşitliği kontrol edildi. Bunlar kullanıcı ekranındaki PDP sorunlarını yakalamadı. Yeni PDP çalışması JS'yi değiştirirse sözleşmeleri yeniden denetle; 316 kontrol birkaç dakika sürebilir, aynı anda tekrar tekrar başlatma. Saf CSS sonrası bütün ağır testleri sebepsiz yeniden koşmak yerine görsel doğrulamaya öncelik ver.

Komutlar: `pnpm test`, `node checks/kmk-browser-preview.cjs`, `python3 checks/kmk_server.py`, `python3 scripts/kmk_browser_preview.py`, `python3 scripts/kmk_package.py`. Sunucu kodu son iki devamda değişmedi. Kaynak testler `.local` yakalamalarına ihtiyaç duyar. Ürün formu ID/name/action/value/inline handler/disabled/required sözleşmeleri korunmalı. Son ek arama regresyonu `checks/kmk-usability.cjs` içinde.

CUA ekran görüntüsü çıktılarını gerçek dosya gibi linkleme; şimdiye kadarki son SS'ler araç çıktısında incelendi, ayrı bir görsel arşivin repoya kaydedildiği iddia edilmedi. Görüntü yüklenmeden alınan anlık SS'yi nihai kabul sayma; naturalWidth ve son ekranı doğrula.

### Prod olayından çıkarılan zorunlu sınır

Daha önce pasif `oltapazariyeni` kartındaki Header Özelleştir'e eklenen include normal siteyi de etkilemişti. Include geri alındı; ardından ortak üst bar varsayılana dönüp ikinci sepet çıkmıştı. Özgün aktif üst bar şablonu içeriği değiştirilmeden yeniden üretilerek geri alındı; tam header+üst bar HTML ve tek #menu-cart-data ayrıca doğrulandı. Ayrıntılar HANDOFF.md'de. Bu geçmiş işlem güncel panel yasağını kaldırmaz.

Pasif tema önizlemesi hâlâ progressive temel dosyalarını açıyor. Ayrı klasör/pasif kart güvenli yükleme izolasyonu değildir. Üçüncü temanın eski aktarımında temel dosyaların yerine overlay yazılmıştı; etkinleştirmeye hazır değil. `--editor-files` engeli bu yüzden var. Yerel Chrome eklentisi bu sorunu çözmez; yalnız sunucuya dokunmadan gerçek DOM'u incelemeye yarar. Güvenli sunucu bağlama, tüm native alıcı akışları/hata durumları, fiziksel iOS/Android, gerçek slider jesti ve yayın onayı açık. **Üretim NO-GO.**

### DeepSeek ve devam belgeleri

Kullanıcı sınırlı DeepSeek yardımcısını yetkilendirdi. `scripts/deepseek_helper.py status` anahtarı göstermeden durumu verir. Kullanım/sınırlar `docs/development/DEEPSEEK.md` içinde. Sadece seçilmiş kamusal kod parçaları gönderilebilir; `.local`, müşteri HTML'i, anahtar, oturum veya özel kaynak gönderilmez. Yardımcı tarayıcı/kod düzenleme yapmaz; öneriyi ana ajan uygular ve kendisi SS ile kontrol eder. Bu son PDP teşhis turunda yeni DeepSeek çağrısı yapılmadı.

Kalıcı belgeler: `docs/kmk/README.md`, `KNOWLEDGE.md`, `HANDOFF.md`, `UI-AUDIT.md`, `ACCEPTANCE.md`, `BROWSER-PREVIEW.md`, `ROLLOUT-PLAN.md`, `UX-RESEARCH.md`, `DEPLOYMENT.md`, `FEATURE-MAP.md`. Tarihî başarı notlarını güncel kabul yerine kullanma; en son kullanıcı ekranı ve bu devir önceliklidir.
