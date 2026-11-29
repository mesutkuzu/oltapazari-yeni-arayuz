# Sade alışveriş deneyimi

29 Kasım 2026. Kullanıcı ilk reponun sadeliğini örnek almak, bunu daha iyi hale getirmek ve KMK'nin mevcut işlevlerini korumak istiyor.

## Öncelik sırası

Arama → kategori veya av türü → ürünleri inceleme → uygun seçeneği seçme → mevcut KMK satın alma akışı. Destek, satıcı işlemleri ve özel ürün talebi erişilebilir kalır; ilk ekranda ürün bulma işiyle yarışmaz.

## Bu prototipteki kararlar

- Orijinal logo ve deniz mavisi korunur. Ortak font, yazı ölçeği, kenarlık ve odak görünümü kullanılır.
- KMK'nin gerçek arama formu yerinde kalır. Masaüstünde yanında kategori düğmesi; mobilde tam genişlik arama ve alt menüde tek kategori açıcı vardır. Yeni bir arama motoru yapılmaz.
- İlk repodaki kıyı, göl ve tekne fotoğraflarıyla üç slaytlı vitrin kullanılır. Masaüstü 480 px; 390/442 px mobil genişlikte 300 px, 320 px genişlikte 325 px ölçüldü. Parmak/mouse kaydırma ve klavye ile geçilir. Ok, pause, tıklanabilir nokta veya otomatik geçiş yoktur. Üç küçük konum işareti yalnız durumu gösterir.
- İki yan kampanya ürün seçkisinden sonraya taşınır; özel talep ve mağaza başvurusu bağlantıları kaybolmaz.
- “Ne arıyorsun?” alanında gerçek kategoriler/görseller korunur. Masaüstünde aranabilir, iç içe kategori menüsü vardır; mobilde aynı ağaca menüden ulaşılır. Kategori listesindeki uzun filtre alanı mobilde aç/kapat kontrolüne alınır.
- Ürün fotoğrafları aynı çerçevede; fiyat, eski fiyat ve satıcı okunaklıdır. İşlem alanları hover gerektirmeden görünür. Görsel uğruna ürün fiyatı, stok veya satış biçimi yeniden üretilmez.
- Mobilde ana sayfa, kategoriler, favoriler, sepet ve hesap alt menüdedir. Üst başlıkta ikinci hesap/sepet veya kategori açıcı gösterilmez. Sepet adedi özgün KMK `.cartCount` alanından izlenir; ayrı servis çağrısı yapılmaz. KMK'nin gerçek oturum bağlantıları kullanılır.
- Ekran daraldığında alanlar yeniden yerleşir. Giriş alanları 16 px; temel kontroller yaklaşık 44–48 px. Azaltılmış hareket tercihi dikkate alınır.

## Gözlenen ve çözülmesi gerekenler

İlk mobil kontrolde kaynak bannerın iç padding'i yeni görünümü büyütüyordu; açık yükseklik ve kutu hesabıyla daraltıldı. Çok uzun kaynak ürün adları karttan taşmadan üç satırla sınırlandırılır; tam ad bağlantının erişilebilir adı ve detayda korunur. Hesap menüsü, anonim ziyaretçiye satıcı hesabı işlemleri göstermez.

Kategori, ürün, mağaza, giriş ve bilgi sayfalarının mobil düzeni ayrı kontrol edilir. Görsel prototipin iyi görünmesi, girişli alanların veya gerçek ödemenin çalıştığına dair kanıt değildir. Özellikle eski JavaScript'in sonradan yaptığı yerleşim değişiklikleri ayrıca test edilecektir.

## Görsel onay için kapsam

Önce ana sayfa, ürün listesi ve ürün detayında görsel yön onaylanır. Aynı sistem daha sonra sepet, teslimat, hesap ve satıcı ekranlarının gerçek durumlarına uygulanır. Farklı bir sayfayı bağımsız bir tasarımdan kopyalamak, kaynak KMK ekranını doğrulamanın yerine geçmez.

## Kullanıcı geri bildirimiyle ikinci düzenleme

İlk laboratuvar ekranı doğrudan site deneyimini engelliyordu; ana adres artık yalnız mağazadır. Laboratuvar menüleri müşteri sayfasında yer almaz. İlk görsel kontroller kusursuzluk veya geçiş onayı olarak görülmemelidir: yalnız sözleşme/taşma testleri; eksik sliderı, yanlış kaynak arama yakalamasını ve geç yüklenen görselleri ortaya çıkarmamıştı.

Yeni düzen: slider → hizmet kısayolları → ekipman kategorileri → av türleri → fırsatlar → mağaza ürünleri → markalar → bireysel ilan/ürünler → kampanyalar → rehber ve mevcut alt widgetlar. Mevcut içerikler/satıcı bağlantıları silinmez. Kaynak ana banner, yeni üç slaytlı vitrine ek olarak aşağıda korunur. Boş kaynak megaTab alanı yalnız gerçekten metin/etkileşim/görsel içermiyorsa gizlenir; CMS sonradan doldurursa görünür kalır.

## Son görsel ve gezinme düzeltmesi — 29 Kasım

Hizmet şeridi Bizi tanı / Kargo-İade / Ürün talebi / Yardım şeklinde, dört SVG ikonludur. Mobilde açıklamalar gizlenir; erişilebilir bağlantı adı ayrıntıyı korur. Mağazalar ve Markalar ana menüde tek noktadadır. Üst yardımcı satırda yalnız satıcı çağrısı kalır; aynı çağrı ana menüde tekrarlanmaz. Yan sütunda alışveriş kısayolları veya keşif bağlantıları bulunmaz. Alt bölümdeki ilgili ürün seçkisi, kampanya ve footer bağlantıları kendi bağlamında korunur.

Kaynak CSS'nin uzattığı indirim rozeti, 30 px genişliğe sıkıştırdığı ürün işlemleri, sabit yüksekliği yüzünden kırptığı rehber yazıları, beyaz CTA yazısı, gizlediği marka başlığı ve daralttığı ASIDE footer sütunları tarayıcıda tespit edilip düzeltildi. Ürün işlemleri görünür bir satırda, rehber metinleri normal akışta; alt çağrı düğmeleri açıklamaların altında yer alır. 320–442 px aralığında ürün görseli 128–170 px, kategori kartları 2,5 görünür kart, rehber yatay kaydırılabilir liste kullanır. Büyük metinler veya gerçek cihaz davranışı ayrıca sınanmalıdır.
