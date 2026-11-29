# KMK paketleme, önizleme ve geri alma

Güncel panel adımları, gerçek dosya yolları, içerik hash'leri ve açık işler **[HANDOFF.md](HANDOFF.md)** içindedir. [Kabul durumu](ACCEPTANCE.md) tam geçişe hazır değildir.

## Yetki ve hedef

Geçmiş aktarım hedefi üçüncü pasif `oltapazariyeni` temasıydı. Güncel kullanıcı talimatı yalnız hazırlık/yerel prototiptir; bu oturumda panel yükleme/kaydetme yapılmaz. Kullanıcı Chrome önizleme eklentisinin kurulumunu ayrıca onayladı. Etkin `progressive` ve mevcut `kopya` teması, ortak CMS blokları ve aktif tema seçimi korunur. Bir tema dosya klasörünün ayrı olması, ayarların veya işlem verilerinin ayrı olduğu anlamına gelmez.

## Paket üretme

```sh
python3 scripts/kmk_package.py --theme-id oltapazariyeni
```

`kmk/release/candidate-<hash>/` ve aynı adlı ZIP oluşur. Bu arşiv KMK'nin otomatik içe aktarma formatı değildir; araç yayın yapmaz. Hash hem hedef tema tanımlayıcısına hem dosya içeriklerine bağlıdır. Manifest her hedefin SHA-256 değerini taşır. Eski `--editor-files` seçeneği artık tüm hedeflerde reddedilir; sunum katmanı özgün KMK temel dosyalarının yerine yazılamaz.

| Ortak kaynak | Üçüncü temada hedef |
|---|---|
| `kmk/theme/oltapazari.css` | `/theme/oltapazariyeni/css/oltapazari-v2.css` |
| `kmk/theme/oltapazari.js` | `/theme/oltapazariyeni/js/oltapazari-v2.js` |
| `assets/home/hero-*-v1.jpg` | Yeni temanın `img/oltapazari/` klasörü; yükleyici yeni WebP adları üretir |

CSS/JS yerel önizlemeyle birebir aynı dosyalardır. Font ve OFL lisansı CSS içine gömülüdür; ayrı WOFF2/TXT yüklemesi desteklenmedi. ASCII güvenli kaçışlar panelde karakter bozulmasını önler; Türkçe ekran metni kaybolmaz. Yerel simülasyon, laboratuvar, özel HTML, müşteri örnekleri, katalog JSON'u ve yakalanmış KMK vendor betikleri pakete alınmaz.

## Dosya aktarımı

Şu an yalnız yerel paket üretilir. İleride kullanıcı panel aktarımını yeniden yetkilendirse de önce ayrı ek dosyaların gerçekten yüklenip yalnız doğru temada bağlanabildiği doğrulanmalıdır. Yükleyicinin ayrı CSS/JS kabul sorunu özgün `style.css` / `main.js` dosyalarının üzerine sunum kodu yazarak çözülmez. Özgün temel CSS/JS yüklenmeye devam etmelidir. Önceki üçüncü pasif tema aktarımı bu nedenle doğrudan etkinleştirme adayı değildir; bu oturumda sunucudaki dosyalar değiştirilmedi.

Her kayıttan sonra kamusal hedef URL salt okunur indirilip ortak kaynakla bayt eşitliği karşılaştırılır. Kuyruktaki “Tamamlandı” veya editördeki “Kaydedildi” tek başına kabul değildir. Önbellek nedeniyle yeni içerik hash/sürümü kullanılmalıdır.

Görsel yükleyici JPG'yi WebP'ye çevirir ve adını değiştirir. Dosya → İncele ekranından gerçek URL alınır. HTTP 200'e ek olarak MIME türü, piksel boyutu ve fotoğrafın kendisi kontrol edilir; eksik JPG adresi 200×200 yer tutucu döndürebilir. JS üzerindeki `data-hero-1/2/3` eşlemesi dönüşen adları destekler.

## Bloke yükleme noktası

**Header Özelleştir → Genel Üst Başlık** alanı yeni tema ayarından kaydedilse de ek normal siteye yansıdı. Ek geri alındı ve normal site yanıtında artık bulunmadığı doğrulandı. Bu alana yeniden CSS/JS ekleme yapılmaz. Paket `header-append.html` dosyası yalnız incelenecek taslaktır; uygulanacak talimat değildir. Site Ayarları/Eklentiler veya ortak içerik blokları da izole alternatif diye varsayılmaz.

Önce KMK'de gerçek tema kapsamı doğrulanmalı: `oltapazariyeni` dosya kimliği, `progressive` türü, header ayarının kapsamı ve `/preview?oltapazariyeni` içindeki `default.asp` seçimi ayrı kanıt gerektirir. Gerekirse KMK desteğine sorulacak kesin soru HANDOFF.md'de hazırdır. Kullanıcı istemeden destek mesajı gönderilmez.

## Geri alma ve kontrol

Eklenen include bloğu varsa önceki **tam** header geri yüklenir; kesilmiş AX metni tam yedek sayılmaz. Başlık eski içeriğine döndürüldü. Yeni temanın değişmiş dosyalarının öncekileri `.local/kmk/new-theme-backup/` içindedir; yalnız gerekirse bu temanın dosyaları eski içerikle değiştirilir. Dosyaların sunucuda kalması tek başına temayı etkinleştirmez.

Normal site oturumsuz GET ile HTTP 200 dönmeli, özgün başlık/arama formu bulunmalı ve `/theme/oltapazariyeni/` bağlantısı içermemelidir. Üçüncü kart pasif kalır. Gerçek KMK arama, varyant, filtre, galeri, sepet ve hesap davranışı ile mobil/masaüstü görünüm kabul edilmeden; kullanıcı “olmuş” demeden etkin tema geçişi yapılmaz.

## Tarayıcı önizlemesinden yayına kabul farkı

Kullanıcı onaylı Chrome eklentisi aynı sunum kaynaklarını gerçek sayfaya ekler; normal sitenin sunucu dosyalarını değiştirmez. Ayrıntı [BROWSER-PREVIEW.md](BROWSER-PREVIEW.md). Eklentinin DOM hazırken başlaması ve varsayılan KMK CSS/JS’nin zaten yüklenmiş olması, sunucudan yeni dosya bağlamanın her zaman aynı davranacağı anlamına gelmez. Dosya sırası/başlangıç zamanı, görsel yolları, temel bağımlılıklar, gerçek alıcı işlemleri ve tam geri alma birlikte doğrulanmadan tek adımlı geçiş sözü verilmez.

## Geçiş öncesi somut kabul kapıları

| Kontrol | Güncel durum |
|---|---|
| Önizleme/paket aynı sunum CSS/JS | Yerel üretimde hash eşitliği doğrulandı |
| Özgün KMK CSS/JS korunuyor | Eklentide korunuyor; eski üstüne-yazma paket seçeneği engellendi |
| Sunucudan yalnız doğru temaya bağlama | Açık; ortak header kullanılmaz |
| Gerçek arama → ürün | Chrome önizlemesinde doğrulandı |
| Varyant, filtre, galeri, hesap, sepet, ödeme | Tam kabul açık; bu tur veri yazılmadı |
| Mobil/masaüstü tüm widgetlar ve gerçek cihaz | Tam kabul açık |
| Tam yedek ve geri alma | Önceki olay belgeli; son yayın adayı için prova açık |
| Kullanıcının son yayın onayı | Yok; panel değişikliği yapılmaz |

Güncel ayrı dosya paketi `5955bfd82e54`; hash’ler ve temel dosyalara yazmadığı yerelde denetlendi. Paket hazırlanması yükleme veya etkinleştirme değildir.


## Güncel araştırma sonrası aday ve aşamalı yayın

Son yerel aday `c0a421ce7b38`, yalnız ayrı sunum dosyalarıdır. Script bağlantısı `data-op-page-classes="none"` ile kapalı üretilir; özgün temel KMK CSS/JS'si korunmalıdır. Bu dosyanın tarihsel paket numaraları son kabul değildir. Tek tek gözlenmiş sayfa sınıflarıyla açma, işlem ekranlarını sona bırakma, durdurma/geri dönüş ve devam eden müşteri oturumlarını koruma adımları [ROLLOUT-PLAN.md](ROLLOUT-PLAN.md) içinde somutlaştırıldı. Kullanıcı şu anda yalnız repo/yerel çalışmaya izin veriyor; planı uygulama veya panel değişikliği yapılmaz.
