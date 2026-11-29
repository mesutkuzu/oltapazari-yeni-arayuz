# KMK panel ve özellik haritası

29 Kasım 2026. Bu belge panelde **salt okunur** inceleme ve yerel tema çalışmasının sözleşmesidir. Canlı siteye veya KMK ayarlarına yazma yapılmadı.

## 1. Panelde doğrulanan yönetim yüzeyleri

| Yüzey | Doğrulanan durum | Tema karşılığı |
|---|---|---|
| Tema kartı | Aktif tema `Oltapazarı` / ID `1` / `Progressive` | Yerel önizleme bu temanın anonim HTML’ini kullanır |
| Kopya tema | `Oltapazarı (Kopya)` / ID `8`; header alanları boş | **Güvenli deneme teması değildir**; preview’i eski görünümü gösterir |
| Tema Ayarları → Genel | Logo, renk, genişlik, arkaplan, üst bar, footer, ana sayfa yerleşimi | Renk/boşluk tasarımı tema CSS’inde; mevcut ayarlar ezilmez |
| Header Özelleştir | `mainTopBar`, `mainHeader`, mağaza karşılıkları; `%...%` değişkenleri | Tema JS yalnız sunum ekler, form/oturum değişkenlerini yeniden üretmez |
| İçerik Grubu 1–4 | Grup başlığı, veri türü, içerik sayısı, görünüm | Ürün bölümlerinin başlığı panelden okunur; JS artık başlığı ezmez |
| Blok Yönetimi → Hero Area (ID 20) | CKEditor HTML; ana görsel + yan kartlar | `.op-hero-slide` / `.op-service-strip` sözleşmesiyle yönetilen hero |
| Blok Yönetimi → Category Carousel (ID 21) | Kategori kartları | `.op-section-heading` snippet’i ile panel başlığı |
| Blok Yönetimi → Disiplinler (ID 22) | Av türü kartları | `.op-section-heading` snippet’i ile panel başlığı |
| Blok Yönetimi → Metro 1 (ID 2) | Kampanya kartları | Yalnız sunum; içerik panelde |
| Footer blokları | Footer Contact / Icons vb. | Footer içeriği panelde; menüye kopyalanmaz |
| Banner Yönetimi | 1 pasif kayıt; hero’yu yönetmiyor | Hero için Blok 20 kullanılır |
| Tema Bileşenleri | `css/`, `js/`, `fonts/`, `img/` dosya yöneticisi | Paket dosyaları bu klasörlere yüklenir |

## 2. İçerik → panel eşlemesi

| İçerik | Tek doğru kaynak | Tema davranışı |
|---|---|---|
| Hero görseli, başlığı, açıklaması, CTA’ları | Blok 20, `docs/kmk/snippets/hero-area.html` | Panelde `.op-hero-slide` varsa onu kullanır; yoksa yerel önizleme fallback’i |
| Hizmet şeridi | Hero Area bloğu içindeki `.op-service-strip` | Panelde varsa kullanılır; yoksa önizleme fallback’i |
| Kategori vitrini başlığı | Blok 21 içindeki `.op-section-heading` | Panel başlığı korunur |
| Av türleri başlığı | Blok 22 içindeki `.op-section-heading` | Panel başlığı korunur |
| Ürün bölümü başlıkları | Tema Ayarları → İçerik Grubu 1–4 | `Grup Başlığı` okunur; boşsa fallback |
| Ürünler, fiyat, stok, varyant, sepet | KMK motoru | Tema hiçbir form/ID/action’ı yeniden yazmaz |
| Sayaçlar | KMK ürün kartı `.limit-offer[data-end]` + `county-*` span’ları | Aynı DOM ve tarih korunur; kart içinde rozet görünümü |
| Header/menü bağlantıları | Header Özelleştir + KMK menü yapısı | JS yalnız kopya/sunum üretir; ölü genel adres uydurmaz |
| Footer | Panel footer blokları | Menüye kopyalanmaz; footer’da kalır |

## 3. Gezinme kararı (tek kategori girişi)

| Bağlam | Kategori girişi | Diğer erişim |
|---|---|---|
| Masaüstü ana sayfa (≥1200) | Sol kategori ağacı + “Tüm ekipmanlar” | Üst kategori düğmesi gizlenir; kategori vitrini kalır |
| Masaüstü diğer sayfalar (≥1200) | Üst “Kategoriler” düğmesi → kompakt dialog | Quick-nav: Fırsat, Yeni, Mağazalar, Markalar, Rehber |
| Tablet (601–1199) | Üst “Kategoriler” düğmesi | Kategori ağacı dialogda; quick-nav görünür |
| Mobil (≤600) | Alt menü “Kategoriler” → dialog; kategori ağacı ilk sırada | Hesap/sepet alt menüde; header’da tekrarlanmaz |

Kurallar:
- Aynı anda masaüstünde iki tam kategori ağacı gösterilmez.
- Dialog footer kopyası değildir: üst kategoriler + hesap/hizmetler + keşfet.
- `/bireysel-ilanlar` genel indeksi yakalanmamıştır; genel bir 404 linki üretilmez. Satıcıya özel `?u=` bağlantıları kaynakta varsa korunur.
- “Tüm ekipmanlar” `/balikcilik` kataloğuna gider; “tüm kategoriler” diye yanlış etiketlenmez.

## 4. Özellik koruma kontrolü

| Özellik | Koruma kanıtı |
|---|---|
| Arama formu (`id=search-form`, `name=w`, GET, öneri kutusu) | `checks/kmk-theme.cjs` alan/action sözleşmesi; JS yalnız placeholder/aria |
| Ürün formları, varyant, adet, sepet düğmeleri | 316 gerçek sayfa DOM sözleşmesi; ürün işlem kimlikleri ve handler’lar |
| Kategori/filtre/sıralama/sayfalama | Kaynak formlar ve bağlantılar korunur; testlerde hedef kaybı yok |
| Hesap, favori, adres, sipariş sayfaları | Sekiz temizlenmiş müşteri düzeni; gerçek hesap işlemi değildir |
| Sayaçlar | `data-end` ve `county-*` span’ları DOM’da; `kmk-countdown.cjs` |
| Footer ve destek bağlantıları | Menüden çıkarıldı, footer’da aynen durur |
| Satıcı girişi/bağlantıları | Header yardımcı satırında korunur; bu aşamada satıcı ekranı kapsam dışı |
| Logo, dil/kur, sepet sayacı | Kaynak KMK alanları; 0’da sayaç gizlenir, >0’da küçük rozet |

## 5. GitHub Pages statik vitrin

- `.github/workflows/pages.yml` kamusal anonim KMK sayfalarını yakalar, aynı tema CSS/JS’iyle `dist` üretir ve GitHub Pages artifact’ına yükler. Kaynak HTML Git’e girmez.
- Statik Pages canlı mağaza veya KMK yüklemesi değildir; kaynak JS’in doldurduğu sayaçlar, oturum, Ajax filtreleri ve gerçek sepet/ödeme yoktur.
- Proje sayfası `/oltapazari-yeni-arayuz/` altında yayınlandığı için export `--base-path` ile üretilir.
- Parite kabulü yalnız KMK kopya temasında gerçek HTML ve canlı JS ile yapılır.

## 6. Yerel dosya sınırı

- `.local/` yakalanmış HTML, görsel ve anonim şablonları tutar; Git dışıdır.
- `kmk/release/` aday paketleri Git dışıdır; paket üretmek yayın değildir.
- Yerel sunucu yalnız `127.0.0.1` dinler; POST/PUT/PATCH/DELETE 405 döner.
- Hiçbir oturum, çerez, parola veya kişisel değer repoya yazılmaz.

## 7. Açık kalanlar

- Kopya tema ID 8’in header’ı boş; izolasyon ve kopya önizleme için ayrıca panel çalışması gerekir.
- Hero Area bloğu snippet ile güncellenene kadar yerel önizleme fallback hero kullanır.
- Canlı KMK JavaScript’i, gerçek sepet/ödeme, Ajax yenilemeleri ve gerçek iOS/Android cihaz testi bu yerel çalışmanın kanıtı değildir.
- Misafir mobilde Favorilerim ve Hesabım aynı giriş sayfasına gider; bu bir özellik kaybı değildir, ancak oturum sonrası hedeflerin ayrışması ayrıca UX kararıdır.

## 8. Üçüncü tema aktarımı ve ortak header bulgusu

29 Kasım'da `oltapazariyeni` adlı üçüncü pasif tema oluşturuldu; dosya yönetimi, yükleyici dönüşümleri, gerçek dosya yolları ve geri alma [HANDOFF.md](HANDOFF.md) içinde. Header eki yeni tema ayarından kaydedildiğinde normal site yanıtında da görüldü ve kaldırıldı. Bu alan tema kartı pasif diye izole kabul edilmez. Yeni tasarımın güvenli KMK önizleme bağlantısı açık iş olarak kalır.
