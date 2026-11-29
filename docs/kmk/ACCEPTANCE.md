# Kabul ve doğrulama durumu

29 Kasım 2026. **Durum: yerel geliştirme; üretim onayı verilemez.**

Güncel kullanıcı kapsamı: yalnız normal müşteri deneyimi. Mağaza/satıcı yönetimi sonraya ertelendi. Mevcut satıcı bağlantıları korunur; satıcı ekranları bu aşamanın tamamlanma ölçütü değildir.

## Hazırlananlar

- Repo `codex/kmk-prototype` dalında yerel olarak açıldı; ana dal / GitHub Pages yayını değiştirilmedi.
- KMK tema ayarları, header HTML alanları, gerçek değişkenler ve dosya yöneticisi salt okunur incelendi.
- Resmî tema, site ayarları, blok, banner ve sayfa dokümanları araştırıldı; kaynaklar bilgi tabanına işlendi.
- 310 kamusal sayfa durumu ve 921 varlık için tekrar çalıştırılabilir yakalama aracı hazırlandı.
- Kullanıcının açtığı alıcı oturumundan yedi hesap alanı salt okunur incelendi; kişisel değerleri temizlenmiş yedi düzen örneği yalnız yerelde tutuluyor.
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

- `node checks/kmk-theme.cjs`: 310 gerçek kamusal sayfanın form sözleşmeleri, ürün işlem kimlikleri, özgün olay öznitelikleri ve bağlantı hedefleri korunuyor. Anonim ziyaretçiye mağaza rolü kısayolları eklenmiyor. Kontrol, görsel SVG / stil / betik metinlerini ayıklayıp DOM sözleşmelerini inceler; KMK sunucu betiklerini çalıştırmaz.
- `node checks/kmk-account.cjs`: yedi anonimleştirilmiş müşteri düzeninde aynı sunum katmanı uygulanıyor; alan ID/ad/değerleri korunuyor, profil etiketleri, hesap başlığı ve rol kısayolları doğrulanıyor. Bu, gerçek hesap kaydı testi değildir.
- `python3 checks/kmk_server.py`: dokuz HTTP/izolasyon testi geçti. Özel yerel dosyalar servis edilmiyor; site yazma istekleri iletilmiyor; şablon içe aktarma origin kontrolü var; ortak tema dosyaları değiştirilmeden sunuluyor. Ayrı uyumluluk sayfası yalnız yerel sunum betiklerini yüklüyor.
- Önceki bağımsız demonun 118 kontrolü de geçti; sonuçları yeni KMK motoru için kanıt sayılmıyor.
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
