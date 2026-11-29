# KMK paneline uygulama ve geri alma

Bu belge uygulanabilir dosya eşlemesini açıklar; mevcut kullanıcı talebi yalnız hazırlıktır. Henüz dosya yükleme, tema kopyalama, kaydetme veya etkinleştirme yapılmadı. [Açık kabul maddeleri](ACCEPTANCE.md) kapanmadan üretime hazır denmez.

## Paketi oluşturma

```sh
python3 scripts/kmk_package.py --theme-id progressive
```

`kmk/release/candidate-<hash>.zip` oluşur. Arşiv, KMK'nin otomatik tema içe aktarma formatı olarak sunulmaz. `manifest.json` her dosyanın hedefini ve SHA-256 özetini içerir. Kopya temanın gerçek tanımlayıcısı doğrulandığında aynı komut o tanımlayıcıyla çalıştırılır. `progressive` bu hesapta gözlenen etkin tema yoludur; kopyaya ait olduğu varsayılmaz.

| Paket dosyası | Panelde hedef |
|---|---|
| `theme-files/css/oltapazari-v2.css` | İlgili temanın `css/` klasörü |
| `theme-files/js/oltapazari-v2.js` | İlgili temanın `js/` klasörü |
| `theme-files/fonts/op-dm-sans-*.woff2` | İlgili temanın `fonts/` klasörü |
| `theme-files/img/oltapazari/hero-*-v1.jpg` | Üç özgün slider görseli; ilgili temanın `img/oltapazari/` klasörü |
| `theme-files/fonts/DM-Sans-OFL.txt` | Font lisansı; fontlarla birlikte tutulur |
| `header-append.html` | Doğrulanmış temaya özgü ortak header sonuna **eklenir** |

Kaynak CSS/JS pakete değiştirilmeden kopyalanır. Font yolları CSS'ye göre `../fonts/` olduğundan yerel ve panel klasör yapısında aynı çözülür. Orijinal KMK `style.css`, jQuery, Bootstrap ve `main.js` dosyalarının üzerine yazılmaz. Yakalanan HTML, anonim hesap şablonları, laboratuvar, mock işlem, JSON katalog veya eski bağımsız demo üretime girmez.

## Panel yolu

Gözlenen erişim: **Ayarlar → Tema Ayarları → tema kartı (…) → Tema bileşenlerini düzenle**. Doğru tema tanımlayıcısı ekranda kontrol edilir. Dosya yöneticisinden klasör seçilir; ayrı isimli dosyalar yüklenir. Yükleme araçları görülmüş olsa da bu çalışmada font uzantısı kabulü veya dosya yazma denenmedi.

Header alanı: **Tema ayarlarını düzenle → Genel Ayarlar → Header Özelleştir → Genel Üst Başlık**. Önce mevcut HTML dışa alınır. Ek, mevcut HTML'in sonuna konur; `%headerMainLogo%`, `%headerMainSearch%` ve diğer mevcut işaretler korunur. Mağaza için ayrı header seçeneği varsa aynı ekin o şablonda gerekip gerekmediği incelenir; iki kez yüklenmez. JavaScript tekrar çalıştırmaya karşı korunur.

Alternatif olarak Site Ayarları → Eklentiler, kod ve yerleşim alanları sunabilir. Bu global alanın kopya temayı sınırlayabildiği kanıtlanmadan kullanılmaz. Etkin temayı etkilemeden çalışma yapılabildiği doğrulanmadıysa panelde değişiklik yapılmaz.

## Geçiş sırası

1. Etkin tema tanımlayıcısı, header HTML'i ve değişecek dosyalar yerel yedeklenir; tarih ve hash kaydedilir. Tema ayarı ekranının başlangıç değerleri de alınır.
2. Mevcut kopyanın gerçek ID'si ve ayrılığı belirlenir. `Diğer Ayarlar`ın ortak olduğu unutulmaz. Önizleme bağlantısı bir test veritabanı sayılmaz.
3. Kullanıcı geçiş istediğinde ve izolasyon doğrulandığında ayrı aday dosyalar yüklenir; yalnız doğrulanmış şablona eklenir.
4. Özgün KMK betikleriyle masaüstü/mobil kritik senaryolar çalıştırılır. Arama önerisi, filtre/sıralama, ürün seçenekleri, galeri, favori, sepet adet/güncelleme, oturum ve satıcı bağlantıları kontrol edilir. Gerçek ödeme son adımı kullanıcıya bırakılır.
5. Aktif tema geçişi veya header eki, doğrulanmış kurulum yöntemine göre uygulanır. Önbellek davranışı gözlenir; otomatik bakım/temizleme düğmeleri gereksiz çalıştırılmaz.
6. Yeni bir anonim oturum ve mevcut oturumla ana sayfa/kategori/ürün/sepet tekrar görülür. SEO adresleri, canonical, robots ve yapılandırılmış veriler korunur.

## Geri alma

Eklenen include bloğunu kaldırıp önceki header HTML'ini geri yüklemek yeni sunum katmanını durdurur. Gerekirse önceki etkin temaya dönülür. Ayrı isimli dosyalar özgün dosyaların üzerine yazmadığından geri alma için çekirdek dosya onarmak gerekmez. Kaydırma/menü gibi istemci düzenlemelerinin temizlenmesi için sayfa yenilenir. Ürün, sipariş, stok veya hesap verisi bu paket tarafından değiştirilmez.

## Yeni araştırma gerekebilecek noktalar

Tema kopyasının dosya ve header izolasyonu; kurulumda CSS/JS ekleme için en uygun son yükleme noktası; font yükleme kabulü; farklı mağaza header'ı; Ajax ile yenilenen düğümlerin yeni sunum katmanına uyumu; eski carousel betiğinin ölçüleri. Bu noktalar tahminle tamamlanmış sayılmaz.

## Yeni vitrinin yükleme ayrıntısı

Üç fotoğraf da paketin parçasıdır. JS, kendi `src` adresinden tema kökünü türetir; kopya tema kimliği dosyaya sabitlenmez. Slider, kaynak ana sayfa banner/kategori yapısı tanındığında kurulur; özgün banner ve hedefleri daha aşağıda kalır. Bu sürümde slider metinleri ortak sunum JS'inde tanımlıdır; KMK Banner Yönetimi'ne kaydedilmiş kayıtlar oldukları iddia edilmez. Kaynak ürün, kategori, av türü ve satıcı verileri CMS/KMK'den gelir.

Yerel `simulation.js`, `presentation.js`, yakalanmış kütüphaneler, kataloğun JSON'u ve temizlenmiş sepet şablonu yüklenmez. Üretimde galeri, oturum, favori, sepet, arama ve ödeme davranışının sahibi mevcut KMK'dir. Önizleme deneme alışverişi bu motorun kabul testi yerine geçmez.
