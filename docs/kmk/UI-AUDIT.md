# Müşteri arayüzü: araştırma sonrası denetim

29 Kasım 2026. Yalnız repo/yerel geliştirme turu; KMK panelinde kayıt, dosya yükleme veya prod değişikliği yapılmadı. Dal `codex/kmk-prototype`. Bu rapor tüm KMK işlemlerinin, fiziksel cihazların veya kusursuzluğun kabulü değildir.

## Uygulanan düzeltmeler

| Alan | Sorun ve yapılan değişiklik |
|---|---|
| Arama | Sonuçta silinen sorgu, boş kaynak alana mevcut GET `w` değerinden geri konur. Kullanıcının yazdığı değer ezilmez; form/alan/action/handler korunur. |
| Gezinme | Yeni menüler gerçek mevcut hedefi işaretler. Ana sayfa kısayolunun `#` hesap tetikleyicisinden türemesi önlendi. Mobil hesap/sepet üstte tekrar gösterilmez; alt menünün gerçek yüksekliği içerik payını belirler. |
| Ana sayfa widgetları | Başlık, bağlantı ve masaüstü ürün listesi okları aynı başlık satırında düzenlendi. Kart fiyat/satıcı metni kırpılması, görsel iç çerçeveleri ve farklı fiyat markup'ının font farkı giderildi. Kategori kartının görseli ve başlığı aynı mevcut hedefe tıklanır. Av türü/marka listelerinin devamı görünür. |
| Hero / hizmetler | Üç mevcut kıyı/göl/tekne fotoğrafı korundu; görünür ok/pause/autoplay eklenmedi. Yerel pointer ve klavye geçişi doğrulandı. 844×390 kısa ekranda hero 460 yerine 320 px; kompakt ikonlu hizmetler korunur. |
| Filtre / sıralama | Mobil filtreler 60dvh ile sınırlı kaydırılır; Escape kapatır ve odağı döndürür. KMK'nin kendi `#sort-by-select` çıktısı ortak CSS ile düzenlenir; gerçek native sıralama handlerı değiştirilmez. |
| Ürün | Uzun breadcrumb sarılır; galeri seçili küçük görseli ayırt edilir. Kaynak adet girişinin `left:35px` konumu ve mutlak regulator düğmeleri çakışıyordu: aynı alan/düğmeler 44 px hedeflerle yan yana düzenlendi, çift ikon kaldırıldı. |
| Giriş / müşteri hesabı | Özgün 135 px üst boşluk ve yinelenen genel başlık azaltıldı; kaynak form kutuları korundu. Profil/adres/parola gibi hash bağlantılarını yanlışlıkla eleyen mobil hesap sekmesi düzeltildi. |
| İletişim / footer | İkon, etiket ve numara ayrı grid alanlarına alındı. Telefon hedefi yalnız mevcut footer numarası eşleştiğinde kullanılır; WhatsApp mevcut ikonla gösterilir. İletişim alanı ve bültende kalıcı etiketler, daha okunur iletişim metni sağlandı. |
| Sepet | Mobilde dev ürün fotoğrafı, mutlak fiyatlar ve yinelenen toplamlar aynı satırı bozuyordu. Kaynak tablo/alan/olaylar korunarak 80 px fotoğraf, akan ürün adı/fiyat, ayrı adet ve toplam satırı oluşturuldu; kaldırma 44 px hedeflidir. |
| Alt çağrılar | Google değerlendirme, bülten ve topluluk kartlarının metin/ikon/hedefleri korunarak mobil boşlukları azaltıldı: 390 px ekranda toplam 855,6 → 710 px. |
| Klavye | İçeriğe geç bağlantısı, görünür odak ve alt menünün altında kalmayan scroll payı eklendi. |

Araştırma kaynakları ve proje çıkarımları [UX-RESEARCH.md](UX-RESEARCH.md) içindedir. W3C AA minimumu ile projedeki 44 px rahatlık hedefi karıştırılmaz. Hero'nun yalnız sürükleme + klavye tercihi WCAG 2.5.7 için açık sınırdır; genel WCAG uyumu ilan edilmiyor.

## Yerel önizlemedeki sadakat düzeltmeleri

Bunlar üretim dosyalarına girmez:

- Kaynakta zaten yakalanmış uzak `img[data-src]` fotoğrafları doğru yerel dosyaya eşleniyor. Önceden iki Daiwa ürününde kalan yükleme GIF'i, tarayıcıda 800 px gerçek fotoğraflarla değişti; benzer başka fotoğraf kullanılmadı.
- Yerel stillerin URL'si içerik hash'i taşır. Kontrol çerçevesinde eski stil farkı görülünce sürümlü URL ile yeniden yüklenip doğrudan mobil sayfayla aynı 18 px kart iç payı ve yaklaşık 710 px toplam alt kart alanı doğrulandı; yalnız yeniden boyutlandırma güncel CSS kabulü sayılmaz.
- Sayfa sonundaki gerçek KMK inline üreticisinin yalnız DOM oluşturan alt kümesi yerelde sıralama selectini kuruyor. Kaynak anchorlar ve query formu korunuyor; native `collectData()` çalıştırılmıyor. Ad/fiyat artan/azalan yerel 86 ürünlük katalogda çalışır; satış/değerlendirme gibi mevcut olmayan veri açık açıklamayla durur.
- Dinamik yerel sonuçların yanında eski yakalamanın `Toplam 7877` yazısı kaldırıldı. Yerel filtre sonucunun tamamı gösterilir; ilk 48 üründen sonrası erişilemez bırakılmaz. Bu tüm canlı katalog değildir.
- Yerel sepet şablonunun örnek mağaza başlığı gerçek ürünün satıcısıymış gibi gösterilmez. İşlem, stok, kargo, varyant fiyatı veya indirim son doğrulaması taklit edilmiş sayılmaz.

## CUA ölçümleri ve görsel inceleme

20 rota × **320×568, 390×844, 768×1024, 1280×900** = **80 durum**: `documentElement.scrollWidth − innerWidth` en fazla **0 px**. İlk taramada form/menü varlığı ayrıca okundu. Son tekrar, ortak CSS `855fe1172fb2` içerik sürümüyle 80/80 durumda yapıldı. Bu sayılar 80 ayrı tam sayfa görsel onayı anlamına gelmez; taşma ölçümü ile aşağıdaki ekran incelemeleri ayrıdır.

Rotanın tamamı:

`/`, `/olta-makineleri`, `/arama?w=misina`, `/arama?w=olmayanurunxyz`, `/hk-bait-krill-5-cm-karides-kokulu-silikon-teke-yemi-6-adet`, `/giris`, `/kayitol`, `/sepetim`, `/hesabim`, `/hesabim?bilgilerim`, `/hesabim?favorilerim`, `/hesabim?aldiklarim`, `/magazalar`, `/markalar`, `/blog`, `/destek-merkezi`, `/hakkimizda`, `/iptal-ve-iade-politikasi`, `/iletisim`, `/teklif`.

Görsel olarak incelenen alanlar: 320 px giriş/kayıt, boş/dolu sepet, profil, ürün, dizinler, destek/hakkımızda/politika/iletişim/talep; 390 px ana sayfa, hizmet/kategori, fırsat/marka/bireysel ürün/rehber ve dolu sepet; 768 px ana sayfa ve üç sütunlu ürün vitrinleri; 1280 px ana sayfa, kategori, ürün, kampanya/yan banner/kaynak banner, footer ve giriş. 844×390 hero ayrıca görüldü. Uzun metnin tümü her ekranda yeniden okunmuş sayılmaz.

Düzeltme sonrası ek tarayıcı görevleri:

- Kategori fotoğrafları tam yüklü; sıralama fiyat azalan seçimi yerel URL'ye geçti, üç mevcut yerel kategori sonucunda 46.834 → 17.000 → 550 TL sırası görüldü.
- Ürün küçük görsel 0 → 1, 1000 px büyütme aç/kapat, T01 varyant seçimi, adet ve sepete ekleme geçti.
- Yerel sepet 2 → 3 → 2 adette 360 → 540 → 360 TL; kaldırma → boş sepet geçti. Satın Al, açık engel penceresi gösterdi. Hiçbir sipariş/ödeme isteği gönderilmedi.
- 390 px footer'da klavyeyle odaklanan son site bağlantısının altı 721 px, alt menünün başlangıcı 783 px; alan görünür kaldı. Menüye ayrılan alt pay 61 px olarak ölçüldü.
- Mobil filtre açıkken panel yaklaşık 506 px ile sınırlı; üst hesap/sepet tekrarları yok. Gerçek ekran klavyesi ve iOS güvenli alanı fiziksel cihazda henüz görülmedi.

## Otomatik kanıt ve kalanlar

Kaynak sözleşmeleri, yerel sunum/simülasyon, hesap düzenleri, yeni kullanılabilirlik ve HTTP sınır kontrolleri [ACCEPTANCE.md](ACCEPTANCE.md) içinde güncellenir. Yerel görünüm ve aynı dosya/hash, gerçek KMK başlangıç sırası veya sepet/ödeme kabulü değildir.

Kaynak sıralama kodunda ayrıca araştırma bulgusu var: yön `.val()` ile değiştirilirken `collectData()` boşluğu `[value=""]` özniteliğinden kontrol ediyor. Başlangıç `r=""` olduğunda izole kaynak/jQuery deneyi yönün query'den düşebildiğini gösterdi. Gerçek Chrome KMK uçtan uca kanıtı yok; görünüm çalışması içinde motor sessizce yamalanmadı. Son gerçek motor kabulünde artan/azalan yön özellikle sınanmalı.

Fiziksel iOS/Android, kaynak kırık iki alias, güvenli sunucu bağlama, gerçek KMK stok/varyant/kargo/kupon/oturum/ödeme ve hata durumları açık. Güncel Chrome'da kurulu eski önizleme sürümünün testi yeni yerel revizyonun motor kabulü diye aktarılmaz. Yeni paket üretmek kurulu eklentiyi otomatik yenilemez. Üretim kararı hâlâ **NO-GO**; güvenli aşamalar [ROLLOUT-PLAN.md](ROLLOUT-PLAN.md) içindedir.


## Kullanıcının ekran görüntülerinden sonra yapılan görsel düzeltme — 29 Kasım 2026

Önceki 80 durumluk taşma ölçümü, kullanıcının gösterdiği dev hero, uzun kategori sütunu ve mobilde üç satıra kırılan dar düğmeleri yakalamadı. Bu ölçüm görsel kabul olarak kullanılmamalı. Bu devam turunda CUA ile ekran görüntüsü alınıp bölüm bölüm incelendi; panel/prod yazması yapılmadı.

| Alan | Son düzeltme ve görülen sonuç |
|---|---|
| Masaüstü giriş alanı | Hero 300 px. 1280×900 ölçümünde hero+hizmet alanı 388 px, kategori sütunu 220×388 px; sütun kendi içinde kayıyor ve sayfanın devamını aşağı itmiyor. Sonraki ana içerik 24 px aralıkla başlıyor. Header 138 px. |
| Mobil hero | Yan yana iki dar kutu yerine tam genişlikte 44 px ana düğme ve altında 44 px hedefli ikincil metin bağlantısı. 375 px ekranda her ikisi 307 px genişliğinde, tek satır; hero yaklaşık 311 px. 320 px KMK telefon çerçevesinde de metinler ve beşli alt menü görüldü. Link hedefleri korunuyor. |
| Arama | KMK'nin eski inline blur olayı açıklamayı gerçek input değerine yazıyordu. Handler/GET/alan adı korunarak yalnız bu açıklama değeri boşaltılıyor; kısa placeholder görünüyor. Yazılmış arama sorguları korunuyor. Gerçek KMK telefon çerçevesinde kısa placeholder görüldü; bu tur yeni arama gönderilmedi. |
| Kampanya metni | Alt yan kampanyanın açık fon üzerinde kaybolan beyaz açıklamasına koyu yazı ve hafif açık arka plan verildi. |
| Alt çağrılar | Masaüstü üç kartın düğmeleri aynı alt çizgide; mobilde e-posta alanındaki iç içe kenarlık ve alanı daraltan tekrarlı ikonlar kaldırıldı. 320 px yerel son sürümde satır 250 px, input 151 px, düğme 74 px, taşma 0. Kalıcı etiket ve özgün mail_data/mail_button korunur. |
| Footer | Mobil e-posta bağlantısı iki sütuna bölünmüyor; iletişim/adres, ödeme, sosyal ve uygulama bağlantıları korunuyor. |

Yerelde **13 alt bölümün hem 1280 hem 390 px ekran görüntüsü** incelendi: ekipman kategorileri, av türleri, fırsatlar, mağaza ürünleri, markalar, bireysel ilan çağrısı, bireysel ürünler, kampanya kartları, yan kampanyalar, kaynak kampanya, rehber, alt çağrılar, footer. Header/hero/hizmetler ayrıca 375 px ve masaüstünde; son revizyon 320 px bülten/filtre, 768 px ana sayfa ve 1280 px kategori ekranında görüldü. Kategori fotoğrafı ilk anlık görüntüde yüklenmemişti; sonraki DOM ve ekran incelemesinde gerçek Shimano fotoğrafının naturalWidth>0 olduğu doğrulandı. Görseller yüklenmeden çekilen ilk görüntü son kabul sayılmaz. Ekran görüntüleri CUA çıktılarına verildi; Git'e özel HTML veya müşteri ekranı eklenmedi.

Chrome'da yerel eklenti gerçekten yenilendi; Ayrıntılar ekranındaki **0.1.0 (ff9b887a1418)** görüldü. Önceki “paket üretildi ama kurulu sürüm eski” durumu bu revizyon için geçerli değil. Gerçek KMK önizlemesinde ana sayfa üst/orta/alt bölümleri ve yerelde dış ağ kapalı olduğu için çalışmayan Google yorum widgeti ayrıca masaüstü ve telefon çerçevesinde görüldü. Son bülten CSS düzeltmesinden sonra Chrome bağlantısı noWindowsAvailable verdi; bu son küçük değişikliğin gerçek KMK bülten ekranı yereldeki görüntüyle eşdeğer diye ilan edilmedi.

**Açık sınırlar:** KMK telefon maketi fiziksel iOS/Android değildir. Native Chrome sürükleme denemesinde slayt değişimi görülmedi; jest kabulü açık kalıyor, JSDOM pointer testi bunu kapatmaz. Otomatik oynatma/ileri-geri/durdurma düğmeleri eklenmedi. Gerçek sepet/oturum/sıralama/ödeme işlemleri bu tur gönderilmedi. Güvenli sunucu bağlama ve fiziksel cihaz kabulü tamamlanmadan üretim NO-GO.
