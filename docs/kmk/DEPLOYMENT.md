# KMK paketleme, önizleme ve geri alma

Güncel panel adımları, gerçek dosya yolları, içerik hash'leri ve açık işler **[HANDOFF.md](HANDOFF.md)** içindedir. [Kabul durumu](ACCEPTANCE.md) tam geçişe hazır değildir.

## Yetki ve hedef

Kullanıcı yeni tasarımın yalnız üçüncü pasif `oltapazariyeni` temasına aktarılmasını istedi. Etkin `progressive` ve mevcut `kopya` teması, ortak CMS blokları ve aktif tema seçimi korunur. Bir tema dosya klasörünün ayrı olması, ayarların veya işlem verilerinin ayrı olduğu anlamına gelmez.

## Paket üretme

```sh
python3 scripts/kmk_package.py --theme-id oltapazariyeni --editor-files
```

`kmk/release/candidate-<hash>/` ve aynı adlı ZIP oluşur. Bu arşiv KMK'nin otomatik içe aktarma formatı değildir; araç yayın yapmaz. Hash hem hedef tema tanımlayıcısına hem dosya içeriklerine bağlıdır. Manifest her hedefin SHA-256 değerini taşır. `--editor-files`, mevcut `progressive` ve `kopya` hedeflerini reddeder.

| Ortak kaynak | Üçüncü temada hedef |
|---|---|
| `kmk/theme/oltapazari.css` | `/theme/oltapazariyeni/css/style.css` |
| `kmk/theme/oltapazari.js` | `/theme/oltapazariyeni/component/main.js` |
| `assets/home/hero-*-v1.jpg` | Yeni temanın `img/oltapazari/` klasörü; yükleyici yeni WebP adları üretir |

CSS/JS yerel önizlemeyle birebir aynı dosyalardır. Font ve OFL lisansı CSS içine gömülüdür; ayrı WOFF2/TXT yüklemesi desteklenmedi. ASCII güvenli kaçışlar panelde karakter bozulmasını önler; Türkçe ekran metni kaybolmaz. Yerel simülasyon, laboratuvar, özel HTML, müşteri örnekleri, katalog JSON'u ve yakalanmış KMK vendor betikleri pakete alınmaz.

## Dosya aktarımı

**Ayarlar → Tema Ayarları → yeni tema (…) → Tema bileşenlerini düzenle**. Yönetici başlığında `Tema: oltapazariyeni` doğrulanır. Önce ilgili yeni tema dosyası yedeklenir; sonra dosyayı seç → Düzenle → tüm içeriği değiştir → Kaydet. Aynı adlı dosya aynı klasörde değiştirilir; otomatik sürüm geçmişi yok varsayılır. Etkin temanın çekirdek dosyaları değiştirilmez.

Her kayıttan sonra kamusal hedef URL salt okunur indirilip ortak kaynakla bayt eşitliği karşılaştırılır. Kuyruktaki “Tamamlandı” veya editördeki “Kaydedildi” tek başına kabul değildir. Önbellek nedeniyle yeni içerik hash/sürümü kullanılmalıdır.

Görsel yükleyici JPG'yi WebP'ye çevirir ve adını değiştirir. Dosya → İncele ekranından gerçek URL alınır. HTTP 200'e ek olarak MIME türü, piksel boyutu ve fotoğrafın kendisi kontrol edilir; eksik JPG adresi 200×200 yer tutucu döndürebilir. JS üzerindeki `data-hero-1/2/3` eşlemesi dönüşen adları destekler.

## Bloke yükleme noktası

**Header Özelleştir → Genel Üst Başlık** alanı yeni tema ayarından kaydedilse de ek normal siteye yansıdı. Ek geri alındı ve normal site yanıtında artık bulunmadığı doğrulandı. Bu alana yeniden CSS/JS ekleme yapılmaz. Paket `header-append.html` dosyası yalnız incelenecek taslaktır; uygulanacak talimat değildir. Site Ayarları/Eklentiler veya ortak içerik blokları da izole alternatif diye varsayılmaz.

Önce KMK'de gerçek tema kapsamı doğrulanmalı: `oltapazariyeni` dosya kimliği, `progressive` türü, header ayarının kapsamı ve `/preview?oltapazariyeni` içindeki `default.asp` seçimi ayrı kanıt gerektirir. Gerekirse KMK desteğine sorulacak kesin soru HANDOFF.md'de hazırdır. Kullanıcı istemeden destek mesajı gönderilmez.

## Geri alma ve kontrol

Eklenen include bloğu varsa önceki **tam** header geri yüklenir; kesilmiş AX metni tam yedek sayılmaz. Başlık eski içeriğine döndürüldü. Yeni temanın değişmiş dosyalarının öncekileri `.local/kmk/new-theme-backup/` içindedir; yalnız gerekirse bu temanın dosyaları eski içerikle değiştirilir. Dosyaların sunucuda kalması tek başına temayı etkinleştirmez.

Normal site oturumsuz GET ile HTTP 200 dönmeli, özgün başlık/arama formu bulunmalı ve `/theme/oltapazariyeni/` bağlantısı içermemelidir. Üçüncü kart pasif kalır. Gerçek KMK arama, varyant, filtre, galeri, sepet ve hesap davranışı ile mobil/masaüstü görünüm kabul edilmeden; kullanıcı “olmuş” demeden etkin tema geçişi yapılmaz.
