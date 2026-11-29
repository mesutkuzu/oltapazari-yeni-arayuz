# KMK için aşamalı prod geçiş planı

**29 Kasım 2026 — gelecekte uygulanabilecek plan; yayın yapılmadı.** Güncel kullanıcı talimatı repo ve yerelde çalışmak, prod/paneli değiştirmemektir. Bu belge yeni aktarım, tema etkinleştirme, destek mesajı veya müşteri işlemi yetkisi vermez. Tasarım kabulü ve son yayın onayı ayrı adımlardır.

Mevcut durum **NO-GO**: güvenli sunucu yükleme/bağlama izolasyonu açık, tam gerçek KMK işlem ve cihaz kabulü tamamlanmadı. [HANDOFF.md](HANDOFF.md), [DEPLOYMENT.md](DEPLOYMENT.md), [BROWSER-PREVIEW.md](BROWSER-PREVIEW.md), [UX-RESEARCH.md](UX-RESEARCH.md) ve [ACCEPTANCE.md](ACCEPTANCE.md) birlikte okunur. Eski kayıtların test sayıları yeni adayın kabulü sayılmaz.

## 1. Önce tasarım ve işlev kabulü

Yayın adayı tek committe dondurulur. Kullanıcı ana sayfa, kategori/arama, ürün, mağaza/marka dizini, bilgi/rehber, müşteri hesabı, sepet ve işlem ekranlarının mobil/masaüstü görünümünü inceler. Yönetici/satıcı ekranları bu müşteri tasarımının kapsamı değildir. Hiçbir mevcut hizmet veya gerekli bağlantı kaybolmaz; açık kritik görsel/işlev sorunu varsa yayın planı başlatılmaz.

Her aday için kaynak DOM/form/olay sözleşmeleri, sekiz temizlenmiş müşteri düzeni, yerel sunucu sınırları ve ilgili etkileşim kontrolleri çalıştırılır. CUA ile 320/390/768/1280 genişlikler, kısa ekran, büyütme, klavye ve widgetlar görülür; gerçek iOS/Android kabulü ayrıca kaydedilir. Slider jesti, uzun ürün adı, seçili filtre, boş sonuç, hata mesajı ve son footer bağlantısı özellikle kontrol edilir. Yerel simülasyon gerçek stok/oturum/ödeme testi diye raporlanmaz. Tam kabulün hangi kısmı açık olduğu saklanmaz.

## 2. İzole bağlama kanıtlanmadan yükleme yok

Yeni sunum CSS/JS'si özgün KMK temel CSS/JS yanında çalışmalıdır. `style.css` veya `component/main.js` yerine yazılmaz. Eski `--editor-files` yöntemi engellidir. Üçüncü pasif temada geçmişte temel dosyaların üzerine yazılmış olması nedeniyle bu kart doğrudan etkinleştirme adayı değildir; mevcut oturumda bu dosyalar düzeltilmez veya etkinleştirilmez.

İleride ayrıca yetkilendirilen teknik hazırlıkta dosya yüklemenin gerçek hedefi, pasif tema kapsamı ve yalnız doğru sayfada bağlama yöntemi KMK üzerinde kanıtlanmalıdır. Header Özelleştir'in daha önce normal siteyi etkilemiş olması çözülmüş varsayılmaz; bu alanda tekrar deneme yapılmaz. Site Eklentileri de kendiliğinden izole sayılmaz. Gerekirse teknik soru hazırlanır; gönderimi ayrı yetki ister. Mevcut tarayıcı eklentisi bu sunucu sorununu çözmez.

İzole yükleme noktasında CSS/JS sırası, DOM hazır olma zamanı, jQuery/Slick/Bootstrap ve KMK olaylarının çalışması sınanır. Eklentide geç başlayan kodun sunucudan `defer` ile aynı sonuç vereceği varsayılmaz. Ayrı dosya yüklemesi kabul edilmez veya kapsam güvenle doğrulanamazsa **NO-GO sürer**; canlıda deneyerek çözüm aranmaz.

## 3. Aday, yedek ve kapalı başlangıç

Yayın öncesi kayıt: Git commit, aday sürümü, her dosyanın SHA-256 değeri, gerçek hedef URL'si, görsel eşlemeleri, kapsam listesi, test sonucu ve geri dönüş sürümü. Paket `scripts/kmk_package.py` ile yerelde üretilir; ZIP otomatik KMK içe aktarma formatı değildir. Yalnız aynı ortak tema kaynakları kullanılır; `.local/`, önizleme/simülasyon ve özel HTML pakete girmez.

Yetkilendirilmiş yüklemeden önce özgün temel dosyalar, tam header/üst bar şablonları ve seçili tema durumu eksiksiz yedeklenir. Ham hesap verisi/HTML/token `.local/` dışında saklanmaz; Git'e girmez. Kesilmiş AX metni tam yedek kabul edilmez. Aktif sürüm üzerine belirsiz dosya yazılmaz; desteklendiği doğrulanmış sürümlü ayrı URL ve içerik sürümü kullanılır. Geri dönüş dosyaları erişilebilir kalır.

Paket taslağı `data-op-page-classes="none"` ile kapalı başlar. Önce dosyaların sunucudan geri okunan baytları, MIME türü ve görselleri doğrulanır; HTTP 200 fotoğraf kanıtı değildir. Normal sayfalarda görünüm/DOM etkisi olmadığı kontrol edilir. Bu kapalı yükleme de ancak gelecekteki açık panel yetkisi ve doğrulanmış bağlama yöntemiyle yapılabilir.

## 4. Sayfa kapsamı nasıl çalışır?

Ortak JS `data-op-page-classes` değerini başlangıçta okur. `none` sunum değişikliğini durdurur; liste yalnız eşleşen, gözlenmiş `prg-*` body sınıflarına izin verir. Boş/geçersiz liste veya eşleşmeyen sayfa DOM değiştirilmeden bırakılır. Yerel/eklenti kullanımında eksik değer varsayılan `all` olduğundan **yayın bağlantısındaki kapsam özniteliği silinmez**. İlk aşamalarda `all` kullanılmaz.

Bu mekanizma sayfa bazlı istemci kapsamıdır; sunucu taraflı canary, kullanıcı/oturum yüzdesi veya veritabanı izolasyonu değildir. Bir kullanıcı yeni ana sayfadan özgün ürün/sepet ekranına geçebilir. Geçişlerin anlaşılır ve işlevsel olması sınanır. Çerez, oturum, müşteri kimliği veya rastgele yüzdeyle ayrı deneyim dağıtılmaz.

## 5. Küçük kapsamlarla ilerleme

Aşağıdaki süreler **önerilen gözlem pencereleridir**; ölçülmüş trafik, mevcut analitik hacmi veya sıfır kesinti garantisi değildir. Süre dolması tek başına sonraki aşamaya izin vermez. Her genişletme için önceki kapsamın kabul kaydı, görevli gözlemci ve uygulanabilir geri dönüş gerekir.

| Aşama | İzin listesi ve sınır | Kabul / önerilen gözlem |
|---|---|---|
| Kapalı | `none` | Dosya/bayt, yükleme sırası ve normal site etkisizliği; yetkili teknik oturumda doğrulama. |
| Ana sayfa | Yalnız `prg-home` | Arama, kaynak kategori/hedefler, üç hero görseli/jest, tüm widgetlar ve hesap/sepet kısayolları; en az bir normal kullanım dönemi, başlangıç önerisi 24 saat. |
| Tek kategori | Önceki kapsam + `prg-category506` | Envanterde `/olta-makineleri` için gözlendi. Filtre, sıralama, sayfalama, boş sonuç, ürün geçişi/geri dönüş; öneri 24–48 saat. |
| Diğer kategoriler | Tek tek doğrulanmış `prg-category<ID>` listesi | Her eklenen kategoride farklı uzunluk ve filtre durumları kabul edilir. **Geniş `prg-category` blogu da kapsar**: `/blog` kaydında `prg-category177` gözlendi. Toplu açılmaz. |
| Ürün kohortu | Kesin gözlenmiş `prg-products<ID>` sınıfları | Örneğin envanterdeki `prg-products12373` HK Bait KRILL ürünüdür; güncel gövde sınıfı yeniden doğrulanır. Varyantsız/varyantlı, indirimli ve bireysel ürünler kademeli eklenir; öneri en az 48 saat ve ilgili bütün durumların kabulü. Genel `prg-products` ilk adım değildir. |
| Dizin / bilgi | Doğrulanmış ayrı sayfa sınıfları | Mağazalar/markalar, rehber ve politika sayfaları tek tek eklenir; mağaza yönetimi kapsam dışıdır. İçerik, bağlantılar ve farklı düzenler görülür; öneri 24 saat. |
| İşlem ekranları | Hesap/giriş/sepet/checkout ayrı son kapsam | Son teknik kabul ve **ayrı açık yayın onayı** gerekir. Kesin sınıflar yeniden gözlenir; tahmin edilmez. Gerçek KMK oturum, varyant, sepet adedi/toplamı, kargo/kupon, ödeme/hata/geri dönüş senaryoları yetkili ortamda doğrulanmadan açılmaz. |

Test işlemi canlı stok veya sipariş oluşturacaksa kendiliğinden uygulanmaz; doğrulanmış test ortamı/prosedürü ve açık işlem yetkisi gerekir. Mevcut yetkiyle böyle işlem yapılamaması kabul kaydında açık kalır.

## 6. Kullanıcının sürmekte olan işlemini koruma

Veritabanı, şema, sipariş, stok, ödeme sağlayıcısı veya KMK iş kuralları değiştirilmez. URL/form adı/ID/action/handler korunur. Kullanıcıları çıkışa zorlamak, çerez/oturum temizlemek, sepet sıfırlamak, sayfayı zorla yenilemek veya gönderimi otomatik tekrarlamak geçiş yöntemi değildir. Açık sayfalar zorla yeni DOM'a çevrilmez; kapsam değişimi yeni sayfa yüklemelerinde değerlendirilir. Eski/yeni sayfa arası gezinmede sepet ve hesap sürekliliği kontrol edilir. Sıfır kesinti ancak kanıtlanırsa söylenebilir; bu plan garanti vermez.

## 7. Durdurma ve geri alma

Tek bir doğrulanmış form gönderim hatası, yanlış ürün/varyant, sepet adedi veya toplam uyuşmazlığı, çalışmayan galeri/filtre, gerekli bağlantıda yeni 404/yönlenme, işlemi örten yerleşim, erişilemeyen kontrol ya da yeni kritik JS hatası görülürse genişletme durur. Son eklenen kapsam geri alınır; sorun önce yerelde çözülür. Canlıda kör düzeltme/otomatik tekrar yapılmaz.

Mevcut analitik/hata kayıtları varsa önceki karşılaştırılabilir dönemle okunur; yeni izleme betiği eklenmez ve müşteri verisi kopyalanmaz. Gerçek LCP/INP/CLS veya dönüşüm tabanı mevcut varsayılmaz. Ölçülmemiş iyileşme sayısallaştırılmaz; yeterli kanıt yoksa kapsam genişletilmez.

Geri dönüş, doğrulanmış bağlama noktasında önceki kapsamı veya `none` değerini geri yüklemek ve gerektiğinde yeni ek dosya bağlantısını kaldırmaktır; temel KMK dosyalarına dokunulmaz. Bu kapatma yalnız yeni yüklemeleri etkiler; açık sayfaların otomatik eski hâle döndüğü söylenmez. Header etkisi olmuşsa yalnız include yokluğu yeterli değildir: önceki **tam üst bar ve header çıktısı**, tek `#menu-cart-data`, özgün arama ve normal ana sayfa/kategori/sepet görünümü birlikte karşılaştırılır. Geçmiş olaydan farklı bir ortak çıktı etkisi varsa kapsam yeniden araştırılır; önceden kesilmiş kopya kullanılmaz.

## Son GO / NO-GO kararı

GO için kullanıcı tasarım kabulü, kapsamın bütün gerekli testleri, doğrulanmış sunucu bağlama/temel dosya korunması, son sürüm/hash/yedekler, geri dönüş provası ve açık yayın onayı birlikte gerekir. Eksik bir kapı varsa **NO-GO**; paket hazırlanmış veya yerel ekran güzel görünmüş olması yeterli değildir. Her aşamanın gerçekleşen kapsamı, zamanı ve sonucu kaydedilir. Bu belgenin hazırlanması hiçbir aşamanın uygulandığı anlamına gelmez.
