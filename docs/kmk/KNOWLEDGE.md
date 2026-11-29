# KMK / Olta Pazarı bilgi tabanı

29 Kasım 2026. Bu belge tek seferlik kesin şartname değildir: tasarım kararından önce ilgili gözlem güncellenir. Resmî doküman, kurulu panel ve kamusal HTML ayrı kanıt türleridir.

## Güncel aktarım bulgusu — önce bunu oku

[Oturum devri ve panel rehberi](HANDOFF.md) 29 Kasım'daki üçüncü tema aktarımının güncel kaydıdır. `oltapazariyeni` dosya alanı ayrı oluşturuldu, CSS/JS geri okunup kaynakla birebir doğrulandı, üç JPG KMK tarafından WebP ve yeni adlara dönüştürüldü. Font uzantıları reddedildi; font/lisans ortak CSS içinde tutuluyor.

**Header Özelleştir alanına eklenen yeni dosya bağlantıları normal siteye de yansıdı; ek geri alındı.** Pasif tema kartı ve ayrı dosya URL'si ayar izolasyonunu kanıtlamaz. Aşağıdaki ilk inceleme kayıtları bu yeni kanıtı geçersiz kılmaz. Güvenli önizleme yükleme noktası hâlâ açık; global header'a yeniden ekleme yapılmaz.

## Kurulumda doğrudan gözlenenler

Yönetim adresi: `https://apps.kmk.net.tr/panelModules/businessC2C/`. Açık Chrome oturumu salt okunur incelendi. Alt bilgi **KMK Assist v2.08.5700** gösterdi. Bu, platformun tüm modüllerinin aynı sürümde olduğunu kanıtlamaz.

**Ayarlar → Tema Ayarları** ekranında `Oltapazarı` ve `Oltapazarı (Kopya)` kartları var. İlk kartın bileşen yöneticisi **Tema: progressive** gösteriyor. Tema menüsünde Önizleme, Tema bilgilerini düzenle, Tema ayarlarını düzenle, Tema bileşenlerini düzenle ve Temayı çoğalt işlemleri gözlendi. İlk kartın önizleme bağlantısı `/preview?progressive`. Kopya temanın gerçek tanımlayıcısı, dosya izolasyonu ve önizleme davranışı henüz doğrulanmadı. Kopyanın varlığı ayrı bir test veritabanı anlamına gelmez.

Tema yöneticisinde `component`, `css`, `fonts`, `img` ve alt klasörler var. Klasör seçme, dosya arama, yükleme ve indirme araçları gözlendi. `css/style.css` seçildiğinde **Düzenle / İncele / İndir** seçenekleri açıldı. Dosya kaydedilmedi veya yüklenmedi.

Kamusal HTML'de `/theme/progressive/`, jQuery **3.6.2**, jQuery Migrate **3.4.0**, Bootstrap JS **3.4.1** görülüyor. CSS bağlantısı `bootstrap.min.css`; JS sürümü CSS dosyasının sürümünü kesinleştirmez. HTML gövdesi `prg-home`, `prg-category`, `prg-products` gibi sayfa türü sınıfları taşıyor. İşlev kimlikleri ve `.asp` adresleri sunucunun sözleşmesidir; bağımsız demo bunları yeniden tanımlayamaz.

## Tema genel ayarları: bu kurulumun mevcut değerleri

| Alan | Okunan değer |
|---|---|
| Logo | `logo.svg` |
| Renk şeması | Gök Mavisi |
| Tema modu | Geniş |
| Arkaplan | Arkaplan 19 |
| Üst Başlık / Üst Bar / Menü Tipi | Standart |
| Üst Bar İçerik | e-Ticaret |
| e-Ticaret Sepet | Aktif |
| Üst İçerik Tipi | Yok |
| Üst İçerik Verisi | Sayfalar |
| Üst İçerik (Promo) | Pasif |
| Ana Sayfa İçerik & Banner Yerleşimi | İçerik, Banner |
| İletişim Sayfası Tipi | Geniş Harita (Üstte) |
| Footer Yerleşimi | 4 Sütun |
| Durum | Aktif |

İçerik Grubu 1–4, Mega Menü, Yan Menüler ve Diğer Ayarlar sekmeleri gözlendi. Footer listesi: Footer Contact, Popüler Destek Konuları, Müşteri Hizmetleri, Sözleşmeler, Kurumsal ve Footer İcons. Bu adlar bu hesabın içeriğidir; KMK'nin her müşterisinde aynı kayıtların olması beklenmez.

**Diğer Ayarlar** ekranında logo 230×75, footer logo 96×50, banner 1616×500, ürün görseli 1000×1000 ve küçük ürün görseli 100×100 gibi değerler bulunuyor. Ekran açıkça şu uyarıyı taşıyor: **“Ayarlar ‘Progressive’ tema sistemi ve tüm dil varyasyonlarında ortak kullanılmaktadır.”** Bu yüzden kopya tema üzerinde çalışırken bu alanlar otomatik olarak izole kabul edilmez. Mevcut değerler değiştirilmedi.

Resmî [tema belgesi](https://www.kmk.net.tr/destek/pazaryeri-yazilimi/ayarlar/tema-ayarlari-nasil-yapilandirilir-ve-yonetilir) ayrıca mobil tema bölümlerini anlatıyor; bu kurulumda ayrı Mobile Ayarları sekmesinin kullanılabildiği henüz gözlenmedi. Duyarlı CSS ile mobil uyum geliştirmek bundan bağımsızdır.

## Header Özelleştir ve değişkenler

Genel Ayarlar → **Header Özelleştir** açıldı. Dört sekme var: Genel Üst Bar, Genel Üst Başlık, Mağaza Üst Bar, Mağaza Üst Başlık. Genel alanların HTML'i salt okunur incelendi.

Genel Üst Bar'da doğrudan gözlenen dinamik işaretler:

```text
%userLogin%  %storeLogin%  %menuLink%  %topCurrencyData%
```

Genel Üst Başlık'ta doğrudan gözlenenler:

```text
%headerMainLogo%  %headerMainSearch%
```

Bunlar metin veya bağımsız demo HTML'iyle değiştirilmez. KMK oturum, logo ve arama içeriğini bu alanlarda üretir. İncelemede görülmeyen başka değişken adları tahmin edilmemeli. Görünen arama formu `id=search-form`, GET ve `name=w` kullanıyor. Kamusal kaynakta submit işleyicisi hedefi `/arama` yapıyor; en az üç karakter kontrolü ve `/includes/theme/progressive/smartSearch.asp` üzerinden öneri isteği var. Bu adresler yeni tasarımın sunucu uygulaması değildir; özgün işleyiciler korunur.

## Değişiklik sınırları

| Değişiklik | Uygulama alanı | Doğrulama |
|---|---|---|
| Renk, font, kart, boşluk, odak, ekran kırılımları | Tema CSS | Dosya yöneticisi ve kaynak CSS yolu gözlendi |
| Menü sunumu, erişilebilir aç/kapat, kaydırma | Tema JavaScript | JS dosyaları kaynakta mevcut; eklenti/HTML yükleme noktası doğrulanacak |
| Üst alanın HTML yerleşimi | Header Özelleştir | Düzenleme alanı ve dinamik işaretler gözlendi |
| Kampanya, vitrin metni ve görsel | İçerik blokları / bannerlar / tema içerik grupları | Kaynak bloklar ve resmî yönetim belgeleri |
| Bilgi sayfası, tam politika, rehber | Sayfa/Haber yönetimi | Kaynak tam içerik korunur |
| Arama, filtre, ürün/varyant, sepet, oturum | Mevcut KMK motoru | Tasarım katmanı mevcut form/olayları korur |
| Yeni ödeme, sipariş, yetki veya stok kuralı | KMK sunucusu / doğrulanmış API | Bu çalışma kapsamında yeni servis yazılmaz |

CSS kaynak HTML'i biçimlendirir; Bootstrap sütunlarını ve eski özel seçicileri etkileyebilir. Bu nedenle yalnız yeni `body.op-v2` kapsamı etkinleştiriliyor. Yeni JavaScript, tanıdığı header/arama yapısı yoksa özgün arayüzü olduğu gibi bırakıyor. Aynı olayın iki kez çalışması, eski carousel konumlandırması, hesap menüsündeki rol görünürlüğü ve Ajax güncellemeleri özel kontrol gerektirir.

## İçerik düzenleme yüzeyleri

[Blok Yönetimi](https://www.kmk.net.tr/destek/pazaryeri-yazilimi/icerikler/blok-nasil-eklenir-ve-yonetilir): resim/link, eklenti ve HTML içerik türleri var. Kaynak ana sayfanın `.op-banner-area`, `.storyCarousel`, `.storyCarouselDisiplinler` gibi yapıları, bu tür içeriklerin gerçek çıktılarıdır. Yeni sunum katmanı içerikleri CMS'den koparıp JSON'a taşımıyor.

[Banner Yönetimi](https://www.kmk.net.tr/destek/pazaryeri-yazilimi/icerikler/banner-yonetimi-nasil-yapilir): banner türü, içerik bağlantısı, sıra, dil, durum ve zamanlı etkinleştirme yönetilebiliyor. Hazır slider türü kurulumda doğrulanmadan yeni bir slider API'si varsayılmaz.

[Sayfa Yönetimi](https://www.kmk.net.tr/destek/pazaryeri-yazilimi/icerikler/sayfa-yonetimi-nasil-yapilir): HTML içerik, sayfa görünümü, ilişkili içerikler ve SEO alanları var. Mevcut ürün/kategori/rehber adresleri korunacak; bağımsız demonun `#product` adresleri canlı SEO adresi yerine geçmez.

[Site Ayarları](https://www.kmk.net.tr/destek/pazaryeri-yazilimi/ayarlar/site-ayarlari-nasil-yapilandirilir-ve-yonetilir): site durumuna, SEO'ya ve kod eklentilerine erişim tanımlanıyor. Eklentide kod, yerleşim, medya, sıra ve durum alanları bulunuyor. Bu alan global olabileceği için kopya temaya özel kullanım doğrulanmadan ekleme yapılmaz. Paneldeki gerçek alanlar sonradan salt okunur incelendi; görülen formda tema/yalnız önizleme filtresi yoktu. Ayrıntı BROWSER-PREVIEW.md.

## Yerel kopyanın sadakati ve sınırı

316 anonim sayfa durumu ve 1.817 varlık 29 Kasım'da toplandı. Varlıkların 94'ü kaynakta gözlenen `oltapazari.bahtiyar.me` görsel sunucusundan geliyor; önizlemede bu fotoğraflar da yerel dosyalardan sunuluyor. Sayfa adresi ve yanıtın son adresi ayrı tutuldu; örneğin anonim `/hesabim` yakalanmış olması giriş yapılmış hesap ekranının elde edildiğini göstermez. Form ID, yöntem ve action alanları envanterde. Tam HTML/varlıklar `.local/` içinde, Git dışında.

Kullanıcı daha sonra Codex tarayıcısında üye girişi yaptı. Gerçek alıcı rolü `user-logged-in` / `user-logged`, hesap sayfası `prg-myAccount` sınıflarıyla gözlendi. Hesabım, profil/adres, alınanlar/iade, favori, kupon, ilanlar ve soru-cevap olmak üzere yedi alan salt okunur incelendi. Kişisel değerleri, kayıt satırları ve olay öznitelikleri temizlenmiş düzen örnekleri yerel laboratuvara eklendi. Bunlar gerçek sipariş/adres/veri kaydı değildir; özgün davranışın veya tüm hata durumlarının doğrulanması anlamına gelmez. Kullanıcı şimdilik müşteri tarafıyla ilerlemeyi, mağaza yönetimini sonraya bırakmayı istedi.

Yerel kopyada sunucunun özgün betikleri, harici iframe'ler ve olay öznitelikleri çalıştırılmıyor; kaynak HTML üzerinde görünüm geliştiriliyor. Bu koşul, veri ve işlem güvenliği sağlar fakat gerçek oturum/ödeme/filtre davranışını birebir simüle etmez. Canlıya uyumluluk için özgün betiklerle ayrı doğrulama gereklidir.

Ayrı `/__compat/new/` deneyinde yalnız yakalanmış jQuery/Migrate/Bootstrap/touchSwipe/carouFredSel ve özgün `carousel()` sunum fonksiyonu yerelden çalıştırıldı. Özgün carouFredSel 6.2.1, `_cfs_isCarousel` durumunu ve `_cfs_triggerEvent` → `destroy` olayını kullanıyor. Yeni temanın CSS kaydırma listelerinde bu eski motorun ölçü/olay sahipliği bırakılıyor; `#thumblist` ürün galerisi bu seçime dahil değil. Beş başlangıç, ürün listesi ileri/geri hareketi ve özgün Bootstrap favori penceresi tarayıcıda doğrulandı. Tam `main.js`, hesap/sepet işleyicileri ve kaynak satır içi kodlar bu deneyde de çalıştırılmadı. Sonuç tüm KMK işlevlerinin kanıtı olarak genişletilmez.

Altı mevcut kategori adresi kaynakta 404 döndü: `/tekli-igneler`, `/uclu-igneler`, `/jigheadler`, `/offset-igneler`, `/assist-igneler`, `/sazan-igneleri`. Yanlış bir adrese sessizce yönlendirmek yerine bu kaynak sorunu açık olarak tutuluyor. Katalogdaki 7.972 kaydın tamamı indirildi iddiası yoktur.

## Sonraki araştırmada izlenecek sıra

Önce ilgili kanıt dosyasını ve tarihini kontrol et; sonra resmî belgeyi ve bu hesaptaki gerçek alanı karşılaştır. Belgenin genel bir yeteneği anlatması, kurulumun aynı alanı sunması anlamına gelmez. İddiaları **panelde gözlendi**, **kaynak HTML'de gözlendi**, **dokümante**, **henüz doğrulanmadı** olarak ayır. API adresi, tema kopyası izolasyonu, mobil ayar veya özel şablon düzenleme yetkisi tahmin edilmez. Form ve işlem alanları değiştirilmeden önce sözleşme çıkarılır.

## İkinci inceleme bulguları

- Ana önizleme artık doğrudan site yollarını sunar; iframe/sürüm seçimi yalnız teknik `/__lab/` aracındadır. Prototipin panel dosyalarıyla aynı CSS/JS kullanma kuralı sürer.
- Kaynakta `img[data-src]` kullanan geç yüklenen fotoğraflar da yakalanmalıdır. Bu eksik yüzünden 871 varlık ilk kopyada yoktu; toplam 1.792 varlığa tamamlandı. Yakalama/yerelleştirme/sunum bu alanı da destekler.
- `/arama` normal kaynak referer'ı olmayan anonim GET'e `Site harici aramalar kabul edilmiyor` ekranı döndürür. Kaynak referer'ı eklenince normal HTML alınır. Böyle bir hata ekranı, arama sonucu yakalaması sayılmaz.
- 316 kaynak durumun 313'ünde `#main` vardır. Hakkımızda, Destek Merkezi ve Satıcı Ol içerikleri kendi özel düzenini kullanır; `#main` yokluğu tek başına hata kanıtı değildir. Header arama yapısı yine gözlenir.
- Özgün ürün galerisi `.product-image-slider` ve `.product-image-slider-thumbnails` seçicileriyle Slick kullanıyor. Kaynak `custom.js`: ana galeri fade, tek slayt, adaptiveHeight, infinite=false; küçükler dört, focusOnSelect, infinite=false ve karşılıklı asNavFor. Yerelde yalnız bu sunum kurulumu yürütülür; tam `custom.js` veya KMK işlem kodları yüklenmez.
- Üç slider görseli mevcut `assets/home/hero-*-v1.jpg` dosyalarıdır; panel paketinde ayrı `img/oltapazari/` yoluna alınır. Eski bağımsız demo kaldırılmıştır; bu görseller yalnız tema paketi ve yerel hero önizlemesi için tutulur. Vitrin bağlantıları tahmin edilmiş slug yerine kaynak av türü linklerinden türetilir.
- Kaynak `#main > .container` flex kuralları yeni yan menü ızgarasıyla çakıştı; yalnız `.op-home-layout` özelinde açık ızgara ve pseudo-element temizliği gerekiyor. Boş flex çocuğu da görünür boşluk oluşturabiliyor.
- Dolu sepetin gerçek HTML düzeni kullanıcı hesabından yalnız okundu; kişisel değerleri/olayları temizlenerek sekizinci yerel şablona alındı. Gerçek sepetin adedi, kuponu veya ürünü değiştirilmedi. Yerel deneme alışverişi gerçek stok/kargo/ödeme kanıtı değildir.

### Kırık iğne menüsü adresleri için yeni kanıt

Kaynak [üst kategori](https://www.oltapazari.com.tr/olta-igneleri-jigheadler) yan ağacında gerçek çocuk adresleri okundu ve anonim GET ile doğrulandı: `/tekli-olta-igneleri`, `/uclu-olta-igneleri`, `/offset-worm-igneleri`, `/jigging-assist-igneleri`, `/jighead-igneleri`, `/hazir-jigheadler`. İlk dört adres sırasıyla eski `/tekli-igneler`, `/uclu-igneler`, `/offset-igneler`, `/assist-igneler` menü aliaslarının karşılığıdır. Yeni üretilen menüler bunları kullanır; kaynak motorun anchorları değiştirilmez. Genel `/jigheadler` iki ayrı gerçek kategoriyle ilişkili olduğundan tekine tahminen yönlendirilmedi. `/sazan-igneleri` için de bu ağaçta aynı kapsamda kayıt doğrulanmadı.

Bu altı kaynak durum ayrıca yakalandı; güncel toplam 316 sayfa, 1.817 varlıktır. Eski 404 kayıtları kaynak hatası olarak kalır; sunucuda düzeltilmiş sayılmaz.
## Son yerel sunum bulgusu — 29 Kasım 2026

Widget boyutu ve gezinme tekrarları KMK'nin tasarım sınırı olarak doğrulanmadı. Kaynak CSS'deki `.discountRate` alt konumu, `.product .actions` dar genişliği, rehberin sabit grid/max-height değerleri ve footer `.widget` yüzde genişlikleri yeni yerleşimi bozuyordu. Aynı tema CSS/JS dosyalarında bileşene özel kurallarla düzeltildi; form kimliği/adı/action/handler veya sunucu işlemi değiştirilmedi. Mobilde özgün üst hesap/sepet gizlenip aynı hedefler tek alt menüde sunulur. Yerel DOM sözleşmesi ve görsel sonuç, tam canlı KMK betikleriyle uyumun yerine geçmez. Son ölçüm ve sınırlar [kabul kaydında](ACCEPTANCE.md).

## Gerçek motorla tarayıcı önizlemesi

Kullanıcı onaylı yerel Chrome eklentisi, tam `/preview?oltapazariyeni` altında doğrudan mağaza iframe’ine aynı kaynak tema CSS/JS’sini uygulayabiliyor. Gerçek KMK arama ve ürün geçişi bu yolla gözlendi; normal siteye uygulanmadığı Chrome’da kontrol edildi. Bu, sunucu önizleme seçim sorununu veya sunucudan güvenli yüklemeyi çözmez. Client başlangıç zamanı ile sunucudan include başlangıç zamanı aynı varsayılmaz. Son kapsam, testler ve açıklar BROWSER-PREVIEW.md içindedir.


## Araştırma sonrası yeni sunum bulguları

Güncel 20 rota/4 genişlik kaydı ve bileşen düzeltmeleri [UI-AUDIT.md](UI-AUDIT.md) içindedir. Kaynak `#sort-by-select`, temel `main.js` seçici dönüştürmesinden değil kategori sonundaki özel inline üreticiden gelir. Güvenli yerelde yalnız DOM üretimi yürütülür; gerçek sıralama/GET zinciri değiştirilmez. `img[data-src]` dış görseli indirildiyse sunucuda `src` kadar bu öznitelik de tam manifest URL'siyle yerelleştirilmelidir. Mobil sepetin eski mutlak fiyat/konum kuralları yeni grid kurallarından daha güçlü olabilir; yalnız yatay taşma testi bu örtüşmeleri yakalamaz.

Kapsamı kapatan `data-op-page-classes="none"` ve gözlenmiş sayfa sınıflarıyla aşamalı açma ortak JS'de bulunur. Geçersiz/boş/eşleşmeyen listede DOM değişmez. Bu katman, pasif tema izolasyonu veya sunucu bağlama çözümü değildir. Ayrıntı [ROLLOUT-PLAN.md](ROLLOUT-PLAN.md).
