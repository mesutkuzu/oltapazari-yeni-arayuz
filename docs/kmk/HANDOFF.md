# KMK: sonraki oturum için çalışma ve aktarım rehberi

Son güncelleme: **29 Kasım 2026, Europe/Istanbul**. Bu dosya güncel durumun başlangıç noktasıdır. Eski tarihli kabul kayıtları tarihçedir; güncel tamamlanma durumu değildir.

**Son olay düzeltmesi:** Önceki include geri alması üst barı tam geri döndürmemişti. Kullanıcı bildirimi üzerine özgün etkin kaydın üst bar çıktısı yeniden oluşturuldu; ana sayfa/kategori/sepet HTML eşitliği ve açık Chrome görünümü doğrulandı. Ayrıntılı olay kaydı dosyanın sonunda.

## Şu anki durum

**Sunucuya dokunmayan yeni seçenek:** [Tarayıcı önizlemesi](BROWSER-PREVIEW.md) üreticisi ve DOM izolasyon testleri hazır; kullanıcı onayıyla Chrome’a kuruldu. Güncel kaynak sürümü `a3c3c62764c3`; gerçek kontrol ve açıklar BROWSER-PREVIEW.md içinde. Gerçek KMK motorunun ürettiği sayfaya tasarımı yalnız yerel Chrome'da uygular. Sunucudaki önizleme sorununun çözüldüğü veya ayrı test veritabanı olduğu anlamına gelmez. Bu yöntem için eklenen son ortak JS yapılandırma alternatifi sunucuya yüklenmedi; aşağıdaki dosya hash'leri aktarım anının kaydıdır.

- Kullanıcı tüm yeni tasarımı yalnız [üçüncü temanın önizlemesine](https://www.oltapazari.com.tr/preview?oltapazariyeni) aktarmayı yetkilendirdi. Aktif tema değişimi yetkilendirilmedi. Normal müşteri deneyimi kapsamda; satıcı yönetimi sonraya bırakıldı.
- Üçüncü tema oluşturuldu: **Oltapazarı — Yeni Tasarım**, dosya tanımlayıcısı **`oltapazariyeni`**. Kart pasif bırakıldı. Mevcut `Oltapazarı` / `progressive` ve `Oltapazarı (Kopya)` / `kopya` kartları etkinleştirilmedi/değiştirilmedi.
- Yeni CSS ve JS üçüncü temanın kendi dosya klasörüne kaydedildi. Üç özgün fotoğraf aynı klasöre yüklendi. **Dosya aktarımı, bağımsız önizleme izolasyonunun kanıtı değildir.**
- Başlık alanına eklenen dosya bağlantıları gerçek önizlemede çalıştı; fakat sonraki **oturumsuz normal site GET** yanıtında da göründü. Bu nedenle başlık alanı bu yöntemle izole kabul edilmedi ve ek tamamen geri alındı.
- Geri alma sonrası normal ana sayfa HTTP 200, özgün `#search-form` mevcut, `/theme/oltapazariyeni/` bağlantısı yok. **Yeni tasarımın güvenli KMK önizleme bağlantısı tamamlanmadı.** Yeni dosyalar sunucuda kalır; başlığa bağlı değildir.
- Bu oturumdaki yeni AGENTS.md talimatıyla çalışma dalı `codex/kmk-prototype` oldu; önceki main tarihçesi korundu. Yeni önizleme onayı olmadan main üzerine gönderilmez. GitHub Pages yayını KMK üretiminden ayrıdır.

## Hangi dosya ne yapıyor?

| Yol | Amaç / sınır |
|---|---|
| `kmk/theme/oltapazari.css` | Yerel önizleme ve KMK paketinin ortak gerçek tema CSS kaynağı |
| `kmk/theme/oltapazari.js` | Mevcut KMK DOM üzerinde sunum; form, API, stok, sipariş veya oturum motoru değil |
| `kmk/preview/offline.js` | Yerel kaynak görünümü; KMK paketine girmez |
| `kmk/preview/presentation.js` | Yerel giriş/kayıt ve sunum taklidi; gerçek kimlik doğrulama değil |
| `kmk/preview/simulation.js` | Yerel örnek sepet/favori; KMK paketine girmez |
| `kmk/preview/responsive.html` | Widget/ekran boyu geliştirme kontrolü; müşteri sayfası değil |
| `kmk/preview/source.html`, `source.js` | Ortak CSS/JS'yi panel editörüne kopyalamak için yerel salt okunur kod görüntüleyici; paket ve statik dışa aktarmada yok |
| `scripts/kmk_capture.py` | Kamusal GET yakalama; oturum kullanmaz |
| `scripts/kmk_serve.py` | Yerel HTTP önizlemesi; canlıya yazma/vekil servis değil |
| `scripts/kmk_package.py` | Yayın yapmadan hash/manifest/ZIP adayı üretir |
| `scripts/kmk_export_static.py` | GitHub Pages için anonim statik vitrin; gerçek KMK işlem motoru değil |
| `.local/kmk/` | Yakalama, özel temizlenmiş müşteri düzenleri ve yedek; Git dışında |
| `kmk/release/`, `dist/` | Üretilen paket/statik çıktı; Git dışında |

## Panelde ne nereden yapılıyor?

**Ayarlar → Tema Ayarları → ilgili kartın üç nokta menüsü**:

- **Temayı çoğalt**: seçilen temanın kopyasını üretir. Bu çalışmada pasif `kopya` çoğaltıldı, tanımlayıcı `oltapazariyeni` verildi. Üçüncü kart oluştu; otomatik etkinleştirilmedi.
- **Tema bilgilerini düzenle**: yeni kaydın görünen adı ve açıklaması düzenlendi. Tema türü `progressive`; dosya tanımlayıcısı ile motor/tür aynı kavram değildir.
- **Tema bileşenlerini düzenle**: dosya yöneticisi. Başlıkta **`Tema: oltapazariyeni`** görülmeden dosya işlemi yapılmaz. `component`, `css`, `fonts`, `img` klasörleri vardır.
- **Önizleme**: yukarıdaki URL, KMK demo çubuğu ve `default.asp` iframe'i. Görünmesi ayrı veritabanı veya ayar izolasyonu kanıtı değildir.
- **Tema ayarlarını düzenle → Genel Ayarlar → Header Özelleştir → Genel Üst Başlık**: HTML düzenleyicisi. **Bu denemede ek normal siteye de yansıdı. İzole yükleme noktası diye tekrar kullanılmaz.** Tema kartının pasifliği bu alanın yalıtımını garanti etmez. Diğer ayarların yalıtımı da varsayılmaz.

Header'daki `%headerMainLogo%`, `%headerMainSearch%`, `%headerMainMenu%`, hesap/sepet/mağaza değişkenleri motor tarafından doldurulur. Özgün şablon tamamen korunmalıdır; yalnız logo/arama tokenlarından tahmini bir başlık yapılmaz. Yerel AX görünümü bir alanı yaklaşık 10.000 karakterde kesebilir; görünen kesik metin tam yedek değildir.

## Yükleyici ve editör hakkında doğrudan gözlenenler

1. `.woff2` ve `.txt` yükleyicide **Geçersiz uzantı** verdi. Uzantı değiştirerek kısıt aşılmadı. DM Sans fontları ve OFL lisansı ortak CSS içine gömüldü.
2. Ayrı CSS yüklemesi arayüzde tamamlandı görünmesine rağmen beklenen dosya URL'sinde bulunmadı. Yalnız kuyruk/başarı mesajı yükleme kanıtı sayılmaz.
3. Üçüncü temanın **kendi** `css/style.css` ve `component/main.js` dosyaları, dosyayı seç → **Düzenle** → içeriği değiştir → **Kaydet** yoluyla kaydedilebildi. Bu, üçüncü kopyadaki dosyanın üzerine yazar. Otomatik sürüm geçmişi varsayılmaz.
4. Editörün CSS aktarımında Unicode karakterler bozuldu. Ortak kaynaklar CSS Unicode kaçışları ve JS `\uXXXX` kaçışlarıyla ASCII güvenli hale getirildi; ekrandaki Türkçe metinler korunur. Sunucudan geri okunan **tam bayt eşitliği** doğrulandı.
5. JPG yükleyici resimleri **WebP'ye çevirip isimlerine son ek ekler**. Orijinal JPG adının URL'de çalıştığı varsayılmaz. KMK olmayan görsel URL'sine bile 200×200 yer tutucu döndürebilir; `complete`, HTTP 200 veya `naturalWidth > 0` tek başına doğru fotoğraf kanıtı değildir.
6. Görselin **İncele** ekranı gerçek sunucu yolunu gösterir. Gerçek boyut, içerik türü ve görsel de denetlenir.

## Sunucudaki yeni dosyalar ve yedek

| Üçüncü tema yolu | Doğrulanmış SHA-256 / durum |
|---|---|
| `/theme/oltapazariyeni/css/style.css` | `c8c6f91213b8b8b71a152b5489f48e09b05fd2e545cb3c469e5d5ea964effcc3`; ortak CSS ile birebir |
| `/theme/oltapazariyeni/component/main.js` | `6d6aea634a8cc00f24c3104918bf6e34b59237df25f951646e4502245a95d2cd`; ortak JS ile birebir |
| `/theme/oltapazariyeni/img/oltapazari/hero-coast-v1_5166E17F.webp` | HTTP 200, image/webp, 1.305.952 bayt |
| `/theme/oltapazariyeni/img/oltapazari/hero-lake-v1_4389617F.webp` | HTTP 200, image/webp, 1.181.454 bayt |
| `/theme/oltapazariyeni/img/oltapazari/hero-boat-v1_4B83617F.webp` | HTTP 200, image/webp, 1.011.996 bayt |

Önceki üçüncü tema dosyaları `.local/kmk/new-theme-backup/css/style.css` ve `component/main.js` içindedir. Önceki CSS SHA-256 `fc4a28405e5645aab6ea4c8d3a2b7c40de2515d699cee322f5e65641e03d8504`, önceki JS `9c785f76cd89a386a3eac3713d06b4fca9da2ea86d6d86adcb7616984d465e46`. Bunlar özgün iki temanın değiştirilmesi değildir.

JS kendi URL'sinden görsel kökünü türetir. İleride **yalıtımı doğrulanmış** bir yükleme noktası bulunursa `script` üzerindeki `data-hero-1`, `data-hero-2`, `data-hero-3` değerleri KMK'nin dönüştürdüğü adlarla eşleşmelidir. Varsayılan yerel/JPG yolları değişmedi. Tarayıcı önbelleğini yenilemek için içerik sürümü/hash değişmeli; eski `?v=20261129a` yeniden kullanılmamalı.

## Tekrar çalıştırılacak kontroller

```sh
python3 scripts/kmk_serve.py --port 4173
pnpm test
python3 checks/kmk_server.py
python3 checks/deepseek_helper.py
python3 scripts/kmk_package.py --theme-id oltapazariyeni
```

4173 zaten çalışıyorsa ikinci sunucu başlatma. Tarayıcıda [yerel önizleme](http://127.0.0.1:4173/) ve widget aracı kullanılır. Bu turda `kmk-theme.cjs` 316 kaynak sözleşmesini, `kmk-home.cjs` üç özgün slayt/gesture/ikon/menü davranışını geçti. Önceki tam test kayıtları ACCEPTANCE.md'de; bunlar gerçek ödeme, oturum veya cihaz kabulü değildir.

`--editor-files` seçeneği son incelemede engellendi: ortak tema bir sunum ekidir, özgün `css/style.css` / `component/main.js` yerine konamaz. Tarayıcı önizlemesi özgün KMK dosyalarını koruyarak çalışır. Önceki üçüncü pasif tema dosyaları bu tarihçedeki aktarım halindedir; bu oturumda panel yasağı nedeniyle değiştirilmedi. Gelecek yayın bunları doğrudan etkinleştiremez. Ayrı dosya paketi de izole bağlama doğrulanmadan uygulanmaz; `header-append.html` otomatik talimat değildir.

## Bundan sonra yapılacak iş

1. Normal siteye yeni dosya include'u gelmediğini oturumsuz GET ile doğrula; gerekirse ilk güvenlik kontrolü olarak tekrarla.
2. KMK'de **dosya kimliği / tema türü / header ayarı / önizleme seçimi** kapsamlarını resmî doküman ve salt okunur panel kanıtıyla ayır. Mevcut `default.asp` çıktısının neden `/theme/progressive/` temel dosyalarını kullandığı açıklığa kavuşmalı.
3. Yeni temaya gerçekten özel bir CSS/JS ekleme noktası doğrulanmadan global header, Site Ayarları/Eklentiler, ortak blok 20/21/22 veya `/theme/progressive/` dosyalarına yazma. Dosyaların ayrı URL'de olması yeterli değildir.
4. Gerekiyorsa KMK desteğine sorulacak somut soru: “Pasif `oltapazariyeni` teması progressive türündeyken `/preview?oltapazariyeni` çıktısına yalnız bu tema için CSS/JS nasıl eklenir? Header Özelleştir hangi kayıt/tür/site kapsamına kaydedilir? Aktif siteye yansımadan önizleme nasıl yapılır?” Kullanıcı istemeden destek mesajı gönderme.
5. İzolasyon çözülünce aynı kaynak dosyalarını bağla; sürümü değiştir; üç gerçek fotoğrafı, mobil/masaüstü tüm widgetları ve özgün KMK arama/filtre/varyant/galeri/sepet/hesap davranışını doğrula. Gerçek işlem son adımlarını kullanıcıya bırak.
6. Kullanıcının “olmuş” onayı alınmadan etkin tema geçişi yapma. Eksik aktarımı tamamlandı diye raporlama.

## Gizlilik ve git

Çerez, token, dosya yöneticisi yetki URL'leri, müşteri adı/adresi/hesap HTML'i ve özel yakalamalar Git'e girmez. CUA AX çıktısında tokenlı URL bulunabilir; ham çıktıyı belgeye yapıştırma. Yalnız kamusal dosya yolları, anonim bulgular ve içerik hash'leri kaydedilir. Tarayıcı işlemleri CUA ile yapılır; shell HTTP yalnız kamusal salt okunur doğrulama içindir.

Son tarayıcı kontrolü: özgün kart yeşil etkin, mevcut kopya ve yeni üçüncü kart gri pasif. Geri alınmış KMK önizlemesinde `op-v2` yok, yeni tema include sayısı 0 ve özgün arama formu mevcut. Güncel paket adayı `ea677f40a63b`; manifest ortak header kullanımını BLOCKED olarak işaretler.

Ek doğrulamalar: 12 yerel sunucu sınır testi ve 6 DeepSeek yardımcı sınır testi geçti. Paket dosya hash/korunan tema hedefleri/ortak header uyarısı doğrulandı. Ayrı DOM deneyinde üç WebP override değeri yeni tema kökünde doğru URL üretip üç slaytı korudu.

## Ek teşhis: önizlemenin tema seçimi

29 Kasım'daki devam incelemesinde yeni temanın bilgi ekranı yeniden okundu: tanımlayıcı `oltapazariyeni`, özellik `Site Teması`, tip `progressive`, durum `Pasif`; bu alanlar salt okunur/disabled. Tema kök dosya yöneticisi `Tema: oltapazariyeni` gösterdi; kökte 0 dosya, alt klasörler mevcut. Burada düzenlenebilir sunucu şablonu bulunduğu varsayılmaz.

Aynı **yeni anonim HTTP oturumunda** önce `/preview?oltapazariyeni`, sonra bu sayfanın gerçek iframe hedefi `/default.asp` açıldı. Oturum çerezi otomatik korundu; değerleri kaydedilmedi/paylaşılmadı. İkinci yanıt yine `/theme/progressive/css/style.css` ve `/theme/progressive/component/main.js` içerdi. Bu, sorunun yalnız önceki girişli tarayıcı önbelleği olduğunu desteklemiyor. Kök nedenin tema türü, önizleme seçimi, sunucu şablonu veya KMK uygulama hatası olduğu henüz kesinleştirilmedi.

Önizlemenin DOM'unda yalnız `default.asp` iframe'i var. Gözlenen kamusal `includes/system/preview/general.js` ekran boyutu ve demo çubuğunu yönetiyor; kullanıcıya açık tema seçim olayı `preview?` adresine yönleniyor. Kod okunması tema değiştiren gizli bir API çağırma izni değildir; URL/parametre varyantları tahmin edilerek denenmedi.

Resmî [pazaryeri tema belgesi](https://www.kmk.net.tr/destek/pazaryeri-yazilimi/ayarlar/tema-ayarlari-nasil-yapilandirilir-ve-yonetilir) ve [online mağaza tema belgesi](https://www.kmk.net.tr/destek/online-magaza/ayarlar/tema-ayarlari-nasil-yapilir) yeniden incelendi. Kart, önizleme, tür ve dosya yönetimini anlatıyor; pasif kopyanın header/dosya kapsamını ve bu önizleme durumunun çözümünü açıklamıyor. Yalnız dokümandaki genel “tema” ifadesinden izolasyon sonucu çıkarılmaz.

Son normal site kontrolü: HTTP 200, tek özgün header, arama formu mevcut ve yeni tema include'u yok. Kullanıcıya KMK desteğine somut teknik soru gönderme izni soruldu; yanıt gelmeden mesaj gönderilmez.

## Canlı üst barın eksik geri alınması ve onarımı — 29 Kasım 2026

Kullanıcı ekran görüntüsünde daralmış arama ve üst yardımcı çubukta ikinci bir sepet bildirdi. Önceki “include yok, form var, HTTP 200” kontrolü eksik geri almayı tespit etmemişti; görsel kabul veya tam geri alma kanıtı sayılmamalı.

Teşhiste:

- Ana `header.header` HTML'i ilk yakalamayla aynıydı.
- Etkin temanın `style.css`, `settings.css`, `component/main.js` dosyaları ve sayfada kullanılan bütün 21 tema stil dosyası yakalanmış eski kaynaklarla bayt düzeyinde aynıydı. Sorun bu dosyalara tasarım kodu yazılması değildi.
- `#top-box` çıktısı ise değişmişti: özel sloganlı üst bar yerine varsayılan kur/telefon/sepet çubuğu üretilmişti. Sonuçta sayfada iki `#menu-cart-data` vardı. Özgün tasarım yalnız ana başlıkta bir tane içerir.
- **Etkin Oltapazarı kaydının Genel Üst Bar alanında özgün 2.467 karakterlik şablon hâlâ duruyordu.** Gözlenen tokenlar `%userLogin%`, `%storeLogin%`, `%menuLink%`, `%topCurrencyData%` korundu. Alanın içeriği değiştirilmeden bu özgün kayıt yeniden kaydedildi; amaç yeni tasarım değil, ortak çıktıyı geri oluşturmaktı.

Sonuç:

- Ana sayfa, `/olta-makineleri` ve `/sepetim` için yeniden alınan anonim HTML'de üst bar ve ana header ilk kayıtla birebir aynı; `#menu-cart-data` sayısı 1; yeni tema include'u yok; HTTP 200.
- Kullanıcının açık Chrome canlı sekmesi önbelleksiz yenilendi. Geniş arama alanı, geri gelen slogan ve üst çubukta ikinci sepetin kaldırılması ekran görüntüsünde doğrulandı. Bu kayıt tüm stok/ödeme/hesap işlemlerinin uçtan uca testi değildir.
- Aktif tema seçimi değiştirilmedi; yeni üçüncü tema pasif kaldı. Ürün/sipariş/müşteri verisi düzenlenmedi. Destek sorusu gönderilmedi.

**Geri alma kuralı:** Header özelleştirme kaydı, yalnız görünür alt bölümden fazlasının ortak üretilmiş çıktısını etkileyebilir. Veritabanındaki özgün alanın durması veya yeni include'un kaldırılması tüm üretilmiş üst bar/mağaza header çıktılarının geri döndüğünü kanıtlamaz. Etkin kaydın doğru tam şablonları ile önceki çıktılar karşılaştırılmalı; gerekirse özgün kayıt içeriği değiştirilmeden yeniden üretilmeli. Tam mekanizma KMK tarafından doğrulanmadan pasif kayıt üzerinden başka header denemesi yapılmaz.

Özel karşılaştırma/yedek dosyaları `.local/kmk/incident-*` altında, Git dışında tutuldu. AX özetinin ilk 10.000 karakterini tam header yedeği olarak kullanma. Native Chrome'da kullanıcı sekme değiştirebilir: her eylemden hemen önce güncel AX'te URL, alan içeriği ve hedef düğme birlikte doğrulanmalı; beklenen alan yoksa eski indeksle tıklama yapılmamalı.

## Sonraki oturum için son durum — tarayıcı önizlemesi

Kullanıcı yerel eklenti kurulumunu açıkça onayladı. Açık Chrome profiline yüklendi, gerçek yeni tema önizlemesinde görünüm çalışıyor. Normal site güncel eklenti açıkken önbelleksiz yenilendi ve özgün görünüm korundu. Gerçek KMK `misina` arama sonucu ve ürün geçişi görüldü; mobil eksik alt bağlantı düzeltildi. Mouse sürükleme tekrarında CUA zaman aşımı nedeniyle son jest kabulü açık; tüm widget/hesap/sepet/ödeme testleri tamamlandı denmez. Ayrıntı ve güncelleme/kapatma adımları BROWSER-PREVIEW.md içinde.

Bu oturumun kullanıcı AGENTS talimatı panel yazmalarını yasaklar. Bu devam turunda sunucuya dosya/ayar yazılmadı. Eklenti ayrı motor veya test veritabanı değildir; gerçek işlemlere basma. Kullanıcı özellikle sürprizsiz hızlı geçiş istedi: sunucudan tema yükleme izolasyonu henüz kanıtlanmadığı açıkça söylendi. Bu çözülmeden anında yayına geçiş sözü verme.


## Son devam: profesyonel UX ve yalnız yerel iyileştirme

Kullanıcı uyurken soru sormadan repo/yerelde tüm müşteri UI/UX alanlarını geliştirme ve güvenli aşamalı prod planı istedi; prod/panel değişikliğini yasakladı. Bu turda KMK yazması yapılmadı. Dal `codex/kmk-prototype`; main/GitHub Pages değiştirilmez. Ayrıntılı yapılanlar [UI-AUDIT.md](UI-AUDIT.md), kaynaklar [UX-RESEARCH.md](UX-RESEARCH.md), gelecekteki geçiş kapıları [ROLLOUT-PLAN.md](ROLLOUT-PLAN.md).

Yeni yerel paket `c0a421ce7b38`, tarayıcı paketi `d577c7368e58`. Bunlar üretilmiş dosyalardır; Chrome'da kurulu eski `a3c3c62764c3` otomatik yenilenmedi ve yeni kaynaklar gerçek KMK motoruyla tekrar kabul edilmedi. Gerçek motorla önceki arama/ürün kanıtını yeni CSS/JS'nin tam kabulü diye aktarma. Yerel sunucu `http://127.0.0.1:4173/` açık bırakılır.

Yeni paket `data-op-page-classes="none"` ile kapalı başlar. Sınıf listesi yalnız gözlenmiş `prg-*` body sınıflarını seçer; müşteri/oturum yüzdesi canary sistemi değildir. `prg-category` blogu da kapsadığından toplu açılmaz. Bu özellik güvenli sunucu yükleme noktasını kanıtlamaz; ortak header/eklentiler alanında yeniden deneme yapma.

Yerel önizleme sunucusunda `data-src` uzak görsel eşlemesi, eski sonuç toplamı, 48 ürün kesilmesi ve eksik sıralama DOM üretimi düzeltildi. Önizleme/simülasyon üretim paketi değildir. Kaynak sıralama yönünün `.val()` / `[value=""]` farkından kaybolabilmesi yalnız izole kod bulgusudur; native motor tasarım içinde yamalanmadı. Gerçek KMK artan/azalan testi açık kalır.


## Son durum — kullanıcının mobil/masaüstü ekran görüntülerine göre düzeltme

Dal codex/kmk-prototype. Panel/prod yazması yok. Önceki eski-kurulu-eklenti notunu güncelle: Chrome'da **ff9b887a1418** gerçekten yenilendi; ayrıntılarda version_name ile görüldü. Yerel aktarım adayı **ffd15a864a9b**. Güvenli sunucu bağlama hâlâ çözülmedi; ortak header/eklenti alanına dosya ekleme veya üçüncü temayı etkinleştirme.

Hero masaüstü 300 px; kategori sütunu 220 px genişliğinde ve hero+hizmet alanıyla aynı 388 px yüksekliğinde kayıyor. 1280 px ilk ekranda ekipman kartları görülüyor. Mobil ana CTA tam satır, ikincil bağlantı altında; legacy KMK arama açıklamasını value'da gösteren davranış handler'ı silmeden temizlendi. Yan kampanya kontrastı, alt kart düğme hizası, bülten iç kenarlığı/ikon sıkışması ve mobil mail bağlantısı düzeltildi.

13 ana sayfa alt bölümü × masaüstü/mobil ekran görüntüleri; header/hero/hizmetler, tablet ve kategori/filtre ek kontrolleri yapıldı. Gerçek KMK önizlemesinde ana sayfa ve dış Google yorum bloğu ayrıca incelendi. Son bülten CSS düzeltmesi yerelde doğrulandı, Chrome sürümü yenilendi; ardından native erişim noWindowsAvailable verdi. Native bülten son görüntüsü ve gerçek slider sürükleme hâlâ açık; kabul edilmiş gibi aktarma. Fiziksel iOS/Android yok. Ayrıntılı kanıt ve kapsam UI-AUDIT.md / ACCEPTANCE.md / BROWSER-PREVIEW.md içinde.

pnpm test (316 kaynak + tüm alt kontroller) ve son browser bundle testi geçti. Yerel 4173 sunucusu açık bırakılır. Kaynaklar commitlenip yalnız çalışma dalına gönderilir; main/GitHub Pages değiştirilmez.
