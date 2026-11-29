# KMK tasarım ve prototip çalışma dosyaları

Son araştırma: **29 Kasım 2026**, Europe/Istanbul. Üretimde hiçbir değişiklik yapılmadı.

## Nereden başlanır?

1. [Bilgi tabanı](KNOWLEDGE.md): doğrulanmış panel alanları, tema yetenekleri, değişkenler, sınırlamalar ve kaynaklar.
2. [Uygulama planı](DEPLOYMENT.md): paket dosyaları, panelde karşılığı, etkinleştirme ve geri alma.
3. [Kabul durumu](ACCEPTANCE.md): tamamlanan işler ve üretime hazır olmayı engelleyen açıklar.
4. [Tasarım kararları](UX.md): ilk demonun sadeliğini KMK üzerinde sürdürme.
5. [Kamusal yakalama envanteri](capture-inventory.json): gerçek sayfa adresleri, yönlenmiş son adres, gövde sınıfları, form sözleşmesi ve kaynak hataları.

## İki arayüzün farkı

Kök `index.html`, `app.js`, `data.json` önceki bağımsız demodur. KMK sunucu bağlantısı yoktur. Bu arayüzün `homepage.json` dosyası da bir KMK ayarı değildir.

`kmk/theme/oltapazari.css` ve `oltapazari.js`, gerçek KMK HTML'i üzerinde çalışan yeni sunum katmanıdır. Bağımsız demo yönlendiricisi, sahte oturumu veya ödeme akışı canlı sayfaya yüklenmez. Yerel laboratuvar, bu dosyaları anonim kaynak HTML'ine ekler. Üretim paketi aynı dosyalardan üretilir.

## Yerel çalıştırma

Python 3.9+ ve Node 20.19+ / 22.12+ gerekir. Sunucu Python ile çalışır; Node, mevcut kontroller ve DOM sözleşme testleri içindir.

```sh
python3 -m pip install -r requirements-kmk.txt
python3 scripts/kmk_capture.py
python3 scripts/kmk_serve.py --port 4173
```

[Tasarım laboratuvarı](http://127.0.0.1:4173/) mevcut/yeni görünüm, önceki demo, sayfa seçimi ve 320/390/768 px çerçevelerini sunar. [Doğrudan yeni tema](http://127.0.0.1:4173/__kmk/new/) ayrıca açılabilir.

Yakalama yalnız herkese açık GET istekleri yapar; çerez veya kimlik bilgisi kullanmaz. `.local/kmk` tekrar üretilebilir, Git'e girmez. Sunucu yalnız `127.0.0.1` dinler; ağ geçidi değildir. Site formu POST/PUT/PATCH/DELETE işlemleri 405 döner. Laboratuvarın ayrı yerel şablon içe aktarma aracı yalnız aynı origin'den JSON kabul eder; bu bir KMK yazma servisi değildir. Eksik sayfa, 404 ve açıklamayla görünür; başka sayfa gibi taklit edilmez.

Girişli alıcıdan alınan yedi anonimleştirilmiş düzen örneği yalnız bu bilgisayardadır. Yeniden yakalama komutu kimlik doğrulamadığı için bunları yeniden oluşturmaz. Yeni hesap durumu gerektiğinde oturum tarayıcıda kullanıcı tarafından açılır; değerleri temizlenen şablon laboratuvarın içe aktarma alanından eklenir. Kimlik bilgileri veya çerezler araçlara aktarılmaz.

`pnpm install` ardından `pnpm test` çalıştırılabilir. Paket: `python3 scripts/kmk_package.py --theme-id progressive`. Paket oluşturmak yayın yapmaz.

Sunucu sınırları için `python3 checks/kmk_server.py`; bu bilgisayardaki girişli şablonlar için, önizleme sunucusu açıkken `node checks/kmk-account.cjs` çalıştırılır. Anonim hesap şablonları başka bilgisayarda otomatik bulunmaz. Sayfa görselleri kaynaktaki ayrı sunucudan geliyorsa `python3 scripts/kmk_sync_remote_images.py` mevcut yakalamayı yeniden indirmeden bunları tamamlar; güncel ana yakalama aracı da aynı görselleri destekler.

## İddia sınırı

Kaynak HTML, aynı CSS/JS ve korunan form sözleşmeleri **görünüm sadakatinin temeli**dir. Yerelde KMK'nin özgün sunucu betikleri çalıştırılmaz. Bu nedenle yerel görünüm tek başına canlı betik çakışmalarını, oturum yetkilerini, stok/ödeme doğruluğunu veya tüm durumların birebirliğini kanıtlamaz. Açık kalan kanıtlar [kabul dosyasında](ACCEPTANCE.md) izlenir.
