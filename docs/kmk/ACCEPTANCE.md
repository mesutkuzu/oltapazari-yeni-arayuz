# Kabul ve doğrulama durumu

29 Kasım 2026. **Durum: yerel geliştirme; üretim onayı verilemez.**

Güncel kullanıcı kapsamı: yalnız normal müşteri deneyimi. Mağaza/satıcı yönetimi sonraya ertelendi. Mevcut satıcı bağlantıları korunur; satıcı ekranları bu aşamanın tamamlanma ölçütü değildir.

## Hazırlananlar

- Repo `main` dalında yerel olarak açıldı; eski bağımsız demo kaldırıldı. GitHub Pages yalnız tanıtım/durak sayfasıdır; canlı KMK paneli ve oltapazari.com.tr değiştirilmedi.
- KMK tema ayarları, header HTML alanları, gerçek değişkenler ve dosya yöneticisi salt okunur incelendi.
- Resmî tema, site ayarları, blok, banner ve sayfa dokümanları araştırıldı; kaynaklar bilgi tabanına işlendi.
- 316 kamusal sayfa durumu ve 1.817 varlık için tekrar çalıştırılabilir yakalama aracı hazırlandı.
- Kullanıcının açtığı alıcı oturumundan yedi hesap alanı salt okunur incelendi; kişisel değerleri temizlenmiş sekiz düzen örneği (yedi hesap + sepet) yalnız yerelde tutuluyor.
- Yeni/mevcut yapı/önceki demo karşılaştırması ve masaüstü/tablet/mobil çerçeveleri olan laboratuvar hazırlandı.
- Panel paketiyle aynı CSS/JS üzerinde yerel tema geliştirmesi yapılıyor.

## Açık kanıtlar

| Alan | Neden açık? | Tamamlanma ölçütü |
|---|---|---|
| Alıcı hesabının tüm durumları | Yedi girişli düzen incelendi; veri satırları ve kişisel değerler yerel örneğe alınmadı | Düzenleme, boş/dolu/hatalı durumlar ve özgün KMK olayları ayrı doğrulanır |
| Satıcı / mağaza — sonraki aşama | Kullanıcı bu kapsamı erteledi | Müşteri arayüzünden sonra ayrıca ele alınır |
| Sepet ve ödeme | Kamusal kopya dolu sepet / teslimat / ödeme durumunu kanıtlamaz | Mevcut KMK akışında doğru seçenek ve adet; son finansal işlem kullanıcıda |
| Özgün KMK JavaScript | Ayrı yerel deneyde carousel ve Bootstrap modal doğrulandı; tam KMK çalışma zamanı çalıştırılmadı | İzole önizlemede aynı tema dosyalarıyla arama, varyant, filtre, galeri ve sepet çakışma testi |
| Tema kopyası izolasyonu | Kopya kartı var; ortak ayarlar da var | Kopyaya özel dosya ve HTML yolları; aktif temaya etkisizlik doğrulanır |
| Yükleme alanı | CSS/JS dosyaları görülüyor; paket henüz yüklenmedi | Dosya uzantıları, font yolları, header eki ve önbellek davranışı doğrulanır |
| Mobil cihaz | Yerel Chromium ekran testleri gerçek cihaz değildir | iOS Safari ve Android Chrome'da temel alışveriş görevleri |
| Kaynak kırık bağlantılar | Altı iğne kategorisi 404 | Doğru karşılık panel/kaynak verisinden belirlenir; açık kayıt kapatılır |

## Korunması gereken işlevler

Kategori ağacı ve av disiplinleri; marka/mağaza dizini; mevcut arama/öneri, filtre, sıralama ve sayfalama; ürün/varyant/stok/satıcı/kargo bilgisi; çevrimiçi ürün ve iletişim ilanı ayrımı; favori, karşılaştırma ve galeri; oturum/üyelik/adres; sipariş/iade/kupon/mesaj; mağaza başvurusu ve satıcı alanları; özel ürün talebi; dil/kur; uygulama bağlantıları; blog/yardım/tam politika metinleri; balıkçı araçları; iletişim ve desi.

## Yayın ölçütü

Her kritik ekran için masaüstü ve mobil görünüm, tüm gerekli bağlantılar, form/olay sözleşmeleri ve gerçek KMK davranışı kanıtlanmış olmalı. Paket hash'leri, yedek ve geri alma adımı hazır olmalı. Kullanıcının hazırlık aşamasını bitirip canlıya geçişi istemesi gerekir. Mevcut talep canlı değişikliği kapsamıyor.

Test sonuçları ve ekran ölçümleri bu dosyanın devamına tarihli olarak eklenir; önceki demonun test sayıları yeni KMK temasına aitmiş gibi raporlanmaz.

## 29 Kasım doğrulama kaydı

- `node checks/kmk-theme.cjs`: 316 gerçek kamusal sayfanın form sözleşmeleri, ürün işlem kimlikleri, özgün olay öznitelikleri ve bağlantı hedefleri korunuyor. Anonim ziyaretçiye mağaza rolü kısayolları eklenmiyor. Kontrol, görsel SVG / stil / betik metinlerini ayıklayıp DOM sözleşmelerini inceler; KMK sunucu betiklerini çalıştırmaz.
- `node checks/kmk-account.cjs`: yedi anonimleştirilmiş müşteri düzeninde aynı sunum katmanı uygulanıyor; alan ID/ad/değerleri korunuyor, profil etiketleri, hesap başlığı ve rol kısayolları doğrulanıyor. Bu, gerçek hesap kaydı testi değildir.
- `python3 checks/kmk_server.py`: dokuz HTTP/izolasyon testi geçti. Özel yerel dosyalar servis edilmiyor; site yazma istekleri iletilmiyor; şablon içe aktarma origin kontrolü var; ortak tema dosyaları değiştirilmeden sunuluyor. Ayrı uyumluluk sayfası yalnız yerel sunum betiklerini yüklüyor.
- Eski bağımsız demo ve ona ait 118 kontrol kaldırıldı; eski test sayıları yeni KMK teması için kanıt sayılmıyor.
- Tarayıcıda dokuz temsilci sayfa × dört genişlik incelendi: ana sayfa, kategori, ürün, giriş, boş sepet, mağaza dizini, marka dizini, hesap özeti, profil/adres. Genişlikler 320, 390, 768, 1280 px. Kaynakta ayrı sunucudan gelen ürün görselleri yerelleştirildi; tablet ürün başlığı taşması düzeltildi.
- 320 px ana sayfada başlık araçları çakışmıyor; banner düğmeleri görünüm içinde. Menüde `misina` araması dört sonuç gösterdi. Escape kapattı ve odağı açan düğmeye döndürdü.
- Gerçek iOS/Android cihazı, özgün canlı KMK betikleri ve dolu sepet/teslimat/ödeme hâlâ ayrı doğrulama gerektiriyor. Bu kayıt üretim onayı değildir.

## Özgün sunum betikleriyle ek kontrol

- `/__compat/new/` sayfasında yakalanmış jQuery 3.6.2, Migrate 3.4.0, Bootstrap 3.4.1, touchSwipe ve carouFredSel 6.2.1 yerelden yüklendi. Özgün `main.js` içinden yalnız `carousel()` fonksiyonu çalıştırıldı; işlem/oturum kodları ve satır içi kaynak betikleri çalıştırılmadı.
- Beş özgün carousel başlangıcı gözlendi. Kaynak ölçümlü kaydırıcı ile CSS kaydırma aynı listeyi yönetince okların gizlenmesi tespit edildi. Yeni tema yalnız `.carousel-box .carousel` listelerinde eski kaydırıcıyı aynı sürümün `destroy` olayıyla bırakıyor; ürün galerisi `#thumblist` seçilmiyor. CSS liste sarılması ve gizlenmiş oklar düzeltildi.
- Fırsat Avı listesinin 36 ürünü korundu, ilk ürün `products12373` kaldı. İleri düğmesi yatay konumu 0 → 924 px taşıdı; geri düğmesi 0'a döndürdü. Eski kaydırıcı sarmalayıcısı kalmadı; konsolda hata gözlenmedi.
- KMK'nın özgün Bootstrap `Favorilerim` giriş gerekliliği penceresi açılıp kapandı. Bu kontrol favoriye kayıt veya girişli favori servis testi değildir.
- Uyumluluk deneyi üretim paketine dahil değildir. Tam canlı çalışma zamanı, Ajax güncellemeleri ve kalan kritik işlemler için yukarıdaki açık maddeler geçerlidir.

- Güncel panel aday paketi `54b33b336b02`: SHA-256 özetleri ve kaynak CSS/JS ile birebirliği doğrulandı. Önizleme kodları, özel şablonlar ve özgün KMK kütüphaneleri arşive alınmadı.

## Kullanıcı geri bildirimi sonrası ikinci sürüm — 29 Kasım

İlk sözleşme/taşma kontrolleri tasarım bütünlüğünü kanıtlamıyordu. Kullanıcı eksik sliderı, yanlış görselleri, bozuk blok yerleşimlerini ve laboratuvar ekranının müşteri deneyimini kapattığını bildirdi. Önceki hazır önizleme ifadesi tam işlev veya geçiş kabulü anlamına gelmemelidir.

### Düzeltilen görünüm ve yerel akışlar

- Ana adres doğrudan mağazadır. Sürüm seçimi, iframe ve laboratuvar başlığı müşteri görünümünden kaldırıldı. Teknik araç yalnız `/__lab/` adresinde, müşteri navigasyonunun dışındadır.
- İlk reponun aynı kıyı/göl/tekne görselleriyle üç slayt. İleri/geri, noktalar, klavye ve duraklatma doğrulandı. Dokunma desteği uygulandı; gerçek iOS/Android cihazında henüz test edilmedi.
- Kaynak kategorilerden iç içe, aranabilir menü ve masaüstü yan menüsü. Mevcut ana banner, yan kampanyalar, ürünler, markalar, bireysel ilanlar, rehber ve alt widget bağlantıları korunuyor.
- Eski flex/clearfix kurallarının yeni grid içinde fazladan boşluk oluşturması, başlığın kırpılması ve yinelenmesi, küçük adet düğmeleri düzeltildi.
- 871 eksik geç yüklenen varlık eklendi; ilk tamamlamada 1.792. Arama hata ekranı yerine gerçek kaynak HTML yakalandı. Örnek arama kataloğu ayrıca 86 doğrulanmış detay adresine dayanıyor; tüm canlı katalog değildir. Türkçe harf eşleme hatası `krill` → `KRILL` senaryosuyla düzeltildi.
- Özgün Slick galerisinde resim değiştirme; yerel büyütme penceresinde 1000 px görsel aç/kapat tarayıcıda doğrulandı.
- Kaynak giriş formu Isotope başlangıcı olmadan gizli kalıyordu. Yerel sunum kodu aynı login/register kutularını açıp kapatıyor; alan/action değiştirilmiyor. Örnek e-posta/parolayla yalnız yerel Örnek Kullanıcı hesabı açılıyor; değerler saklanmıyor veya gönderilmiyor. Bu gerçek kimlik doğrulama testi değildir.
- Gerçek dolu sepet düzeni salt okunur incelenip temizlenmiş sekizinci yerel şablona alındı. Gerçek sepete dokunulmadı. Yerel örnekte varyant zorunluluğu, ekleme, 1 → 2 adet ile 180 → 360 TL, çıkarma/boşaltma ve ödeme engeli doğrulandı. Kargo/varyant fiyatı/indirim/stoğun son doğrulaması yoktur.
- Yerel favoriye ekleme → müşteri listesinde görme → çıkarma senaryosu tarayıcıda geçti. Gerçek KMK favori servisine istek yapılmadı.

### Güncel kontroller

- `node checks/kmk-theme.cjs`: 316 kaynak sayfanın form, hedef, ürün işlem verisi ve olay sözleşmeleri geçti. Ürün alanı içindeki iki açık erişilebilir adet etiketi, izin verilen tek markup farkı olarak karşılaştırmadan ayıklanır; diğer işlem markup'ı aynen denetlenir.
- `node checks/kmk-home.cjs`: üç özgün görsel, kaynak av türü hedefleri, tek zamanlayıcı, pause, noktalar, klavye, iç içe taksonomi ve korunan kampanyalar.
- `node checks/kmk-presentation.cjs`: giriş içeriğinin açılması, login/register geçişi ve değişmeyen alan/action sözleşmeleri.
- `node checks/kmk-simulation.cjs`: yerel varyant zorunluluğu, ekleme, gerçek sepet şablonu, adet/toplam ve ödeme engeli.
- `node checks/kmk-account.cjs`: sekiz temizlenmiş alıcı/sepet düzeni.
- `python3 checks/kmk_server.py`: 12 HTTP/izolasyon testi; düz root, özgün görseller, arama sonuç/boş durumları ve yerel sunum izin listesi dahil.
- `python3 checks/deepseek_helper.py`: beş yardımcı sınır/istek kontrolü. DeepSeek siteye/panel paketine dahil değildir.
- Tarayıcı: sekiz temel ekran × 320/390/768/1280 = 32 görünümde yatay sayfa taşması yoktu. Kategori/rehber/destek/hakkımızda ayrıca 320/768/1280'de tarandı. Kategori ve blog başlıkları takip düzeltmesinden sonra tek ve görünür. Anlık görsel yükleme geçişleri ayrı tutuldu; tüm canlı katalog görsellerinin doğrulandığı iddia edilmiyor.
- Güncel aday paket `8be0cfb7e225`. Aynı CSS/JS, fontlar ve üç slider fotoğrafı içerir. Yerel simülasyon, teknik araçlar, özel şablonlar, API anahtarı ve KMK kütüphaneleri dışarıda kalır. SHA-256 ve dosya birebirliği doğrulandı.

**Açık sınır:** ikinci sürüm de tam KMK işlem motorunun veya kusursuz üretim geçişinin kanıtı değildir. Stok/varyant, oturum, kupon/kargo/ödeme, kaynak hata adresleri, tema kopyası izolasyonu ve gerçek cihaz maddeleri geçerlidir. Canlı değişiklik yasağı sürüyor.

- Ek kaynak doğrulaması: `/olta-igneleri-jigheadler` yan ağacı dört bozuk aliasın gerçek karşılığını gösterdi. Tekli/üçlü/offset/assist için yeni menüde doğru adresler kullanılıyor; asıl kaynak bağlantıları değiştirilmedi. Altı gerçek alt kategori anonim GET ile ayrıca yakalandı: toplam 316 sayfa, 1.817 varlık. Genel Jighead ve Sazan İğneleri aliasları için aynı kapsamda tek karşılık doğrulanmadı; kaynak kaydı açık.

## Son kullanıcı geri bildirimi: widget ve mantık denetimi — 29 Kasım

Bu kayıt, yukarıdaki sliderın pause/ok/otomatik geçiş kararlarını değiştirir. Kullanıcı bunları istemiyor. Geçmiş testlerin geçmesi görsel kabul olarak kullanılmadı; bu tur widgetlar ayrı ayrı tarayıcı ekranından incelendi.

- Sliderda düğme veya otomatik zamanlayıcı yok. Üç özgün görsel, özgün av türü bağlantıları ve üç dekoratif konum işareti korunuyor. CUA ile gerçek tarayıcıda sola sürükleme 1 → 2, sağa sürükleme 2 → 1, dikey hareket 1 → 1; klavye ile 1 → 2 doğrulandı. Parmak pointer olayları ayrıca DOM testinde sınandı; gerçek iOS/Android cihazı henüz yok.
- Mobil hesap/sepet yalnız alt menüde. Üstte logo/dil ve tam genişlik arama var; ikinci kategori düğmesi gizlenir. Alttaki kategoriler aynı erişilebilir dialogu açar; kapatınca odak aynı görünür açıcıya döner. Sepet adedi özgün `.cartCount` alanından izlenir; 0 → 3 → 0, gizleme ve sesli durum testi geçti. Favoriler sorgu sayfasında yalnız Favorilerim aktif gösterilir.
- Mağaza/marka/rehber üst yardımcı satırdan çıkarılıp tek ana menüde tutuldu; satıcı girişi yardımcı satırda kaldı. Sol sütundaki alışveriş kısayolları kaldırıldı; yalnız kaynak kategori ağacı var. Aynı hedefli menü arama sonuçları ayıklandı. Alt kampanya ve footer bağlantıları bağlamında korunuyor.
- Hizmetler dört SVG ikonlu Bizi tanı / Kargo-İade / Ürün talebi / Yardım bağlantısı. 390/442 px genişlikte dış kutu 76 px, 320 px'de 81 px; önceki 147–183 px alan daraltıldı. Marka başlığının gizlenmesi, beyaz kampanya CTA metni, tam karta uzayan indirim rozeti, 30 px işlem alanı, rehber sabit grid satırları, footer ASIDE genişlikleri ve düğme/metin çakışmaları giderildi.
- 15 widget grubu incelendi: slider, hizmet, kategori, av türü, fırsat, mağaza ürünleri, marka, bireysel ilan, bireysel ürün, metro kampanya, yan kampanya, kaynak banner, rehber, alt çağrılar, footer. 320/390/442/768/1280 px'de tamamı ölçüldü. Mobil ve masaüstü ekran görüntüleri incelendi; bu tüm ürünlerin veya kullanıcı durumlarının görsel olarak tek tek doğrulandığı anlamına gelmez.

| Son tarayıcı ölçümü | 320 px | 390 px | 442 px | 768 px | 1280 px |
|---|---:|---:|---:|---:|---:|
| Sayfa / yatay içerik genişliği | 320/320 | 390/390 | 442/442 | 768/768 | 1280/1280 |
| Header yüksekliği | 116 | 116 | 116 | 167 | 169 |
| Slider yüksekliği | 325 | 300 | 300 | 460 | 480 |
| Üst hesap/sepet görünür mü? | Hayır | Hayır | Hayır | Evet | Evet |
| Slider düğmesi sayısı | 0 | 0 | 0 | 0 | 0 |

Son doğrulamalar: `kmk-theme.cjs` 316 kaynak sözleşmesi; `kmk-home.cjs` jest/klavye/otoplay yokluğu, menü/odak, ikonlar, sayaç ve hiyerarşi; `kmk-hero-managed.cjs` panel hero sözleşmesi; `kmk-countdown.cjs` `data-end`/county span koruması; `kmk-account.cjs` sekiz temizlenmiş düzen; presentation ve simulation kontrolleri; 12 sunucu izolasyon testi; altı DeepSeek yardımcı testi geçti. Son CSS/JS ile paket `01ad872d1b84` üretildi. Arşivdeki sekiz tema varlığının SHA-256 ve kaynakla byte eşitliği denetlendi; toplam 11 dosya, önizleme/anahtar/özel HTML içermez.

## 29 Kasım yerel refactor sonrası

- Eski bağımsız demo ve eski `checks/` dosyaları kaldırıldı; kök `index.html` tanıtım sayfasıdır. Yerel mağaza önizlemesi `/` adresinde Python sunucusundan açılır.
- Masaüstü ana sayfada sol kategori ağacı tek taksonomi girişi; üst kategori düğmesi bu bağlamda gizlendi. Diğer sayfalarda ve tablet/mobilde üst kategori düğmesi/alt menü korunuyor. Menü dialogu footer kopyalarından arındırıldı; üst kategoriler + hesap/hizmetler + keşfet gösterir.
- Hero yalnız hero yanında kalıyor; kategori ve ürün bölümleri tam container genişliğinde. 768 px’de kategori 4, ürün 3 sütun; 1280 px’de kategori 6, ürün 4 sütun; mobilde 2,5/2 sütun.
- Ürün bölümü başlıkları panel İçerik Grubu başlığından okunur; JS tarafından ezilmez. Kategori/Disiplin panel başlıkları snippet ile desteklenir.
- Sepet sayacı 0 iken gizlenir; >0 iken ürüne bağlı küçük rozet olur. Header dil/kur, kullanıcı ve sepet araçları mobilde alt menüye taşınmıştır.
- KMK kampanya sayaçları `limit-offer`/`county-*` DOM’u ve `data-end` tarihi korunarak ürün görseli içinde rozete dönüştürüldü; boş yerel placeholder’lar görünmez. `kmk-countdown.cjs` bunu doğrular.
- `pnpm test`; `kmk-theme`, `kmk-home`, `kmk-hero-managed`, `kmk-countdown`, presentation, simulation ve account kontrollerini çalıştırır. `python3 checks/kmk_server.py` 12/12 geçti.
- GitHub Pages için `.github/workflows/pages.yml` eklendi: anonim kamusal sayfaları yakalar, aynı tema CSS/JS’iyle statik vitrin üretir ve yalnız deploy artifact’ına koyar. Bu bir KMK yüklemesi değildir; statik vitrinde kaynak JS’in doldurduğu sayaçlar, oturum ve gerçek sepet/ödeme yoktur.

**Açık sınır:** Canlı KMK JavaScript’i, kopya tema ID 8 izolasyonu, dolu sepet/ödeme, gerçek iOS/Android cihaz testi ve panel dosya yükleme bu yerel refactor ile tamamlanmış sayılmaz. Üretim onayı yoktur.

DeepSeek üç bileşen için uygulanabilir taslak üretti; ana ajan kapsamı düzeltti ve CUA ile inceledi. Son ek inceleme çıktı sınırında kesildi; tam denetim veya test sonucu sayılmadı. Ayrıntı `docs/development/DEEPSEEK.md` içinde. Bu çalışma üretim onayı değildir; gerçek KMK çalışma zamanı, tema izolasyonu, gerçek cihaz ve açık kaynak adresleriyle ilgili yukarıdaki maddeler sürer.

## Üçüncü pasif tema aktarım kontrolü — 29 Kasım 2026

Kullanıcının önceki yetkilendirmesiyle `oltapazariyeni` / “Oltapazarı — Yeni Tasarım” oluşturuldu. Etkin tema ve mevcut kopya üzerinde kaydetme yapılmadı. Yeni tema etkinleştirilmedi. Bu, ayrı veritabanlı bir test ortamı değildir.

- Yalnız üçüncü temanın `css/style.css` dosyası panel editöründe değiştirildi. Önceki içerik `.local/kmk/new-theme-backup/css/style.css` içinde korunuyor; otomatik KMK sürüm geçmişi varsayılmıyor.
- Sunucudan geri okunan CSS kaynakla birebir değil: UTF-8 özel karakterleri bazı yorumlarda ve iki eksi işareti kuralında bozuldu (`−` → `âˆ’`). Bu aktarım kabul edilmedi; düzeltilip tekrar doğrulanmadan hazır sayılmaz.
- Üçüncü temanın `component/main.js` dosyası sunucudan okundu ve önceki yedekle birebir aynı bulundu (SHA-256 `9c785f76cd89a386a3eac3713d06b4fca9da2ea86d6d86adcb7616984d465e46`). Yeni JavaScript henüz kaydedilmedi.
- Normal site, anonim GET ile HTTP 200 ve “Olta Pazarı” başlığı döndürdü; yanıtta `/theme/oltapazariyeni/`, `oltapazari-v2.css` veya `oltapazari-v2.js` bağlantısı yoktu. Bu sınırlı kontrol tüm alışveriş işlevlerinin doğrulandığı anlamına gelmez.
- Tam aktarım ve gerçek KMK önizleme kabulü açık. Kullanıcının bu turda sağladığı AGENTS.md talimatı gereği ilave panel yükleme/kaydetme yapılmadı; yalnız salt okunur kontrol yapıldı.

## Son aktarım ve geri alma doğrulaması — 29 Kasım 2026

Bu kayıt önceki “henüz JavaScript aktarılmadı” durumunu günceller. CSS karakter aktarımı düzeltildi; üçüncü tema CSS/JS kaynakla tam bayt eşitliğiyle doğrulandı. Üç görsel WebP olarak yüklendi. Güncel yollar/hash'ler [HANDOFF.md](HANDOFF.md) içinde.

Header eki gerçek önizlemede `op-v2`, tek header ve tek arama formuyla çalıştı; ancak oturumsuz normal ana sayfa yanıtında da `/theme/oltapazariyeni/` include'u bulundu. **İzolasyon kabulü başarısız.** Özgün başlık kopyası ek olmadan geri kaydedildi. Son anonim GET: HTTP 200, `#search-form` mevcut, yeni tema include'u yok. Fotoğraflar henüz gerçek tarayıcıda doğru URL/görünümle kabul edilmedi; eski JPG yolları 200×200 yer tutucu döndürdü. Önizleme tamamlandı veya kusursuz geçişe hazır denmez.

Bu tur: `node checks/kmk-theme.cjs` 316 kaynak sözleşmesi geçti; `node checks/kmk-home.cjs` ASCII güvenli ortak JS ve görsel override desteğiyle geçti. Bu kontroller canlı ödeme/oturum uyumu veya gerçek cihaz kabulü yerine geçmez.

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

## Kullanıcı onaylı Chrome eklentisi kontrolü — 29 Kasım 2026

Yerel eklenti kuruldu; gerçek KMK önizlemesinde masaüstü ana sayfa ve mobil çerçeve görüldü. Mobil alt bağlantıların 3’e düşmesi kaynak hedef tamamlama ile düzeltildi; beş öğe yeniden görüldü. Gerçek `misina` araması → tek KMK sonucu → Seaguar ürün sayfası geçişi aynı iframe içinde doğrulandı. Eklenti açıkken normal site önbelleksiz yenilendi ve özgün görünüm korundu. Bu turda panel veya alışveriş/hesap kaydı yapılmadı.

DOM bağlam izolasyonu, aynı ortak tema, gömülü üç fotoğraf, normal sayfa byte eşitliği, kaynak arama formu, eksik kaynak hesap bağlantıları ve yinelenmeyen etkinleştirme testleri geçti. Slider klavye 1 → 2 ve göl fotoğrafı görüldü. Son mouse jest tekrarı CUA zaman aşımı nedeniyle kabul edilmedi; gerçek dokunmatik cihaz yok. KMK mobil çerçevesinin dış ekrandan taşması ayrıca kaydedildi. Tam canlı widget/akış kabulü ve sunucudan güvenli yükleme hâlâ açık; sürprizsiz tek adımlı yayına geçiş hazır değildir. Ayrıntı BROWSER-PREVIEW.md.

Aktarım paketi ek koruması: `--editor-files` artık reddedilir. Bu seçenek sunum CSS/JS’sini özgün `style.css`/`main.js` yerine koyabildiğinden, özgün çalışma zamanı korunan eklenti testiyle eşdeğer değildi. Paket yalnız ayrı `oltapazari-v2.css/js` dosyalarını üretir ve KMK temel CSS/JS’nin korunmasını şart koşar. Üçüncü pasif temanın geçmiş aktarımı otomatik etkinleştirme için hazır sayılmaz; panelde düzeltme yapılmadı.

Son kaynak doğrulaması: `node checks/kmk-theme.cjs` 316/316, `node checks/kmk-home.cjs`, `node checks/kmk-browser-preview.cjs` ve sekiz düzenli `node checks/kmk-account.cjs` geçti. Ayrı dosya paketinin SHA-256 değerleri doğrulandı; `--editor-files` reddi ayrıca sınandı. Bu sonuçlar açık gerçek cihaz/işlem/yükleme maddelerini kapatmaz.


## Araştırma sonrası UI/UX turu — son yerel kayıt

**Kapsam repo/yerel; bu tur panel/prod yazması yok. Üretim durumu NO-GO.** Değişiklik ve görsel kanıtlar [UI-AUDIT.md](UI-AUDIT.md), birincil kaynaklar [UX-RESEARCH.md](UX-RESEARCH.md), gelecekteki kademeli yayın [ROLLOUT-PLAN.md](ROLLOUT-PLAN.md) içindedir.

- `pnpm test` geçti: 316/316 kaynak sözleşmesi, ana sayfa/jest ve yönetilen hero, sayaç, yerel giriş/sıralama sunumu, yerel varyant/sepet/toplam/ödeme engeli, sekiz temizlenmiş müşteri düzeni ve yeni kullanılabilirlik kontrolleri. Yeni kapsam testinde `none`, geçersiz/boş/eşleşmeyen sınıflar DOM'u değiştirmiyor; izin verilen sayfa etkinleşiyor. Kaynak arama alanı, tam kart hedefi, ana sayfa hedefi, skip link, bülten etiketi, filtre Escape/odak ve hesap hash sekmeleri geçti.
- `python3 checks/kmk_server.py`: **14/14**. Uzak lazy fotoğrafların tam manifest eşlemesi, eski toplamın yerel sonuçla çelişmemesi, ad/fiyat sırası ve tüm yerel sonuçların erişilebilirliği dahil. Yazma/harici kod/özel dosya sınırları korunuyor.
- `node checks/kmk-browser-preview.cjs`: yeni ortak kaynaklarla bağlam izolasyonu, normal üst sayfa değişmezliği, gömülü fotoğraflar ve yinelenmeyen etkinleştirme geçti. Bu JSDOM/bundle kontrolü, yeni revizyonun gerçek Chrome KMK motoru kabulü değildir.
- Son CUA tekrarında **20 rota × dört ekran = 80/80**, ortak CSS URL içerik hash'i `855fe1172fb2`; yatay sayfa taşması 0 px. Ölçüm bütün alanların görsel kusursuzluk onayı değildir. Görülen widgetlar, ek 844×390 kısa ekran, galeri, dolu/boş sepet ve klavye odağı ayrı denetim raporunda.
- Yerel pointer hero 1 → 2 → 3, ürün küçük görsel 0 → 1, 1000 px büyütme aç/kapat, T01 varyant ve yerel sepete ekleme görüldü. Sepet 2 → 3 → 2 / 360 → 540 → 360 TL; kaldırma ve açık ödeme engeli geçti. Son örnek ürün kaldırıldı; gerçek KMK sepetine dokunulmadı.
- Aday `c0a421ce7b38`, tarayıcı paketi `d577c7368e58`. Kaynak CSS/JS hash/byte eşitliği ve kapalı `data-op-page-classes="none"` doğrulandı. Önizleme, özel veri, vendor temel dosyaları paket dışında. Paketler yalnız yerelde üretildi; Chrome'da kurulu önceki sürüm otomatik yenilenmedi.

Açık kapılar: güvenli sunucu bağlama/ortak ayar izolasyonu, son sürümün gerçek KMK yükleme sırası ve tüm işlem/hata durumları, fiziksel iOS/Android ve yayın onayı. Kaynak sıralama yönü için `.val()`/boş öznitelik bulgusu ayrıca gerçek motor testine alınmalı. Bu eksikler nedeniyle kusursuz/tek adım geçiş iddiası yok; mevcut pasif tema etkinleştirilmez.


## Ekran görüntüsü temelli düzeltme turu — 29 Kasım 2026

- Kullanıcının gösterdiği hatalar doğrultusunda hero yüksekliği, kategori sütunu, mobil CTA, arama açıklaması, kampanya kontrastı, alt kart hizası ve bülten alanı düzeltildi. **Taşma 0 sonucu bu hataların bulunmadığı anlamına gelmiyordu.** Bölüm ve ekran bazında görsel kayıt [UI-AUDIT.md](UI-AUDIT.md) içindedir.
- `pnpm test` tekrar geçti: 316 kaynak DOM sözleşmesi, ana sayfa/pointer/klavye, yönetilen hero, sayaç, yerel sunum/simülasyon, sekiz müşteri düzeni ve kullanılabilirlik. Yeni regresyon özgün arama açıklamasının yazılmış sorgu gibi kalmamasını ve KMK blur handler'ının korunmasını denetler.
- Son `node checks/kmk-browser-preview.cjs` geçti: ortak kaynak, bağlam sınırı, normal mağaza DOM'unun değişmemesi, üç özgün görsel ve tekrarsız etkinleştirme. Bu test gerçek işlem onayı değildir.
- Son aday **ffd15a864a9b**, Chrome eklentisi **ff9b887a1418**. Eklenti gerçekten yenilendi; version_name Chrome ayrıntılarında görüldü. Paket CSS/JS kaynaklarıyla hash eşitliği ayrıca denetlenir. Yerel sunucu kodu bu tur değişmedi.
- Native KMK önizlemesi masaüstü ana sayfa ve telefon çerçevesinde görüldü. Harici Google yorumları iki ölçekte ayrıca görüldü. Son bülten CSS'si yerelde doğrulandı; native bağlantı kesintisinden sonra son küçük değişikliğe native görsel kabul eklenmedi.

**Üretim NO-GO devam eder:** fiziksel cihaz, native mouse/parmak jesti, gerçek alıcı akışlarının son sürümü ve güvenli sunucu bağlama açık. Normal mağaza sekmesi bu tur yeniden görsel kabulden geçirilmedi; sunucu/panel zaten değiştirilmedi. Yeni adayın üretilmesi pasif temayı etkinleştirme izni değildir.
