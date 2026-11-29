# Sade alışveriş deneyimi

29 Kasım 2026. Kullanıcı ilk reponun sadeliğini örnek almak, bunu daha iyi hale getirmek ve KMK'nin mevcut işlevlerini korumak istiyor.

## Öncelik sırası

Arama → kategori veya av türü → ürünleri inceleme → uygun seçeneği seçme → mevcut KMK satın alma akışı. Destek, satıcı işlemleri ve özel ürün talebi erişilebilir kalır; ilk ekranda ürün bulma işiyle yarışmaz.

## Bu prototipteki kararlar

- Orijinal logo ve deniz mavisi korunur. Ortak font, yazı ölçeği, kenarlık ve odak görünümü kullanılır.
- KMK'nin gerçek arama formu yerinde kalır; menü yanına tek bir kategori düğmesi eklenir. Yeni bir arama motoru yapılmaz.
- Kampanya üst görseli masaüstünde 360, mobilde 280 px ile sınırlanır. Kategoriler ve ürünler daha erken görünür.
- İki yan kampanya ürün seçkisinden sonraya taşınır; özel talep ve mağaza başvurusu bağlantıları kaybolmaz.
- “Ne arıyorsun?” alanında gerçek kaynak kategorileri ve görselleri korunur. Tekrarlı uzun navigasyon yerine aranabilir bir menü kullanılır.
- Ürün fotoğrafları aynı çerçevede; fiyat, eski fiyat ve satıcı okunaklıdır. İşlem alanları hover gerektirmeden görünür. Görsel uğruna ürün fiyatı, stok veya satış biçimi yeniden üretilmez.
- Mobilde ana sayfa, kategoriler, favoriler, sepet ve hesap erişilebilir kalır. KMK'nin gerçek oturum bağlantıları kullanılır.
- Ekran daraldığında alanlar yeniden yerleşir. Giriş alanları 16 px; temel kontroller yaklaşık 44–48 px. Azaltılmış hareket tercihi dikkate alınır.

## Gözlenen ve çözülmesi gerekenler

İlk mobil kontrolde kaynak bannerın iç padding'i yeni görünümü büyütüyordu; açık yükseklik ve kutu hesabıyla daraltıldı. Çok uzun kaynak ürün adları karttan taşmadan üç satırla sınırlandırılır; tam ad bağlantının erişilebilir adı ve detayda korunur. Hesap menüsü, anonim ziyaretçiye satıcı hesabı işlemleri göstermez.

Kategori, ürün, mağaza, giriş ve bilgi sayfalarının mobil düzeni ayrı kontrol edilir. Görsel prototipin iyi görünmesi, girişli alanların veya gerçek ödemenin çalıştığına dair kanıt değildir. Özellikle eski JavaScript'in sonradan yaptığı yerleşim değişiklikleri ayrıca test edilecektir.

## Görsel onay için kapsam

Önce ana sayfa, ürün listesi ve ürün detayında görsel yön onaylanır. Aynı sistem daha sonra sepet, teslimat, hesap ve satıcı ekranlarının gerçek durumlarına uygulanır. Farklı bir sayfayı bağımsız demodan kopyalamak, kaynak KMK ekranını doğrulamanın yerine geçmez.
