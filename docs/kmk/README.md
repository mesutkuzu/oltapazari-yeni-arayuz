# KMK tasarım ve prototip çalışma dosyaları

Son araştırma: **29 Kasım 2026**, Europe/Istanbul. **Önce [güncel oturum devri ve panel rehberini](HANDOFF.md) okuyun.** Üçüncü pasif temaya dosyalar aktarıldı; header bağlantısının normal siteye de yansıdığı görülünce ek geri alındı. Güvenli KMK önizleme bağlantısı henüz tamamlanmadı.

## Güncel yerel UX turu

Kullanıcının son talebiyle profesyonel kaynaklar araştırıldı; arama, kart/widget, filtre, ürün adedi, giriş/hesap, iletişim ve mobil sepet iyileştirildi. Bu tur yalnız `codex/kmk-prototype` ve yerelde çalışır; panel/prod değişmedi.

- [Araştırma ve kaynaklar](UX-RESEARCH.md)
- [Sorunlar, düzeltmeler ve 20 rota × 4 ekran denetimi](UI-AUDIT.md)
- [Kapalı başlangıç ve sayfa bazlı aşamalı geçiş planı](ROLLOUT-PLAN.md)

Yeni aday paketin bağlantısı `data-op-page-classes="none"` ile kapalıdır. Bu, güvenli sunucu bağlama sorununu çözmez. Fiziksel cihaz/tam KMK işlem ve yayın onayı açıktır.

## Nereden başlanır?

Sunucuyu değiştirmeden gerçek KMK sayfasında çalışma seçeneği: [yerel Chrome tasarım önizlemesi](BROWSER-PREVIEW.md). Kullanıcı onayıyla Chrome’a kuruldu; gerçek KMK arama → ürün geçişi ve normal site izolasyonu kontrol edildi. Tam işlev/cihaz ve sunucudan yükleme kabulü açık.

1. [Bilgi tabanı](KNOWLEDGE.md): doğrulanmış panel alanları, tema yetenekleri, değişkenler, sınırlamalar ve kaynaklar.
2. [Uygulama planı](DEPLOYMENT.md): paket dosyaları, panelde karşılığı, etkinleştirme ve geri alma.
3. [Kabul durumu](ACCEPTANCE.md): tamamlanan işler ve üretime hazır olmayı engelleyen açıklar.
4. [Tasarım kararları](UX.md): ilk demonun sadeliğini KMK üzerinde sürdürme.
5. [Özellik ve panel haritası](FEATURE-MAP.md): panelden neyin yönetildiği, gezinme kararı ve özellik koruma kontrolü.
6. [Kamusal yakalama envanteri](capture-inventory.json): gerçek sayfa adresleri, yönlenmiş son adres, gövde sınıfları, form sözleşmesi ve kaynak hataları.

## İki arayüzün farkı

Eski bağımsız demo kaldırıldı. Kök `index.html` yalnız tanıtım/durak sayfasıdır; KMK motoru değildir ve mağaza önizlemesi yerel Python sunucusunda açılır.

`kmk/theme/oltapazari.css` ve `oltapazari.js`, gerçek KMK HTML'i üzerinde çalışan yeni sunum katmanıdır. Yerel laboratuvar bu dosyaları anonim kaynak HTML'ine ekler; üretim paketi aynı dosyalardan üretilir. Kaynak formlar, ürün işlem kimlikleri ve sayaç verileri tema tarafından silinmez; ayrıntılı eşleme [özellik ve panel haritasındadır](FEATURE-MAP.md).

## Yerel çalıştırma

Python 3.9+ ve Node 20.19+ / 22.12+ gerekir. Sunucu Python ile çalışır; Node, mevcut kontroller ve DOM sözleşme testleri içindir.

```sh
python3 -m pip install -r requirements-kmk.txt
python3 scripts/kmk_capture.py
python3 scripts/kmk_serve.py --port 4173
```

[Doğrudan site önizlemesi](http://127.0.0.1:4173/) ana adrestir. Çerçeve, sayfa seçimi, yeni/mevcut/önceki demo kontrolleri müşteri görünümünden kaldırıldı. Normal site yolları (`/olta-makineleri`, `/sepetim`, `/hesabim?bilgilerim`) aynı yerel sitede açılır. Teknik laboratuvar yalnız `/__lab/` adresinde tutulur; müşteri arayüzünden bağlantı verilmez.

[Sunum bileşeni uyumluluk deneyi](http://127.0.0.1:4173/__compat/new/) yakalanmış jQuery, Migrate, Bootstrap, touchSwipe ve carouFredSel dosyalarını yerelden yükler. Özgün `main.js` içinden yalnız `carousel()` sunum fonksiyonu çalıştırılır. Bu, güvenli HTML önizlemesinden ayrı, dar kapsamlı bir çakışma deneyidir; KMK hesap/sepet/ödeme motorunu çalıştırmaz. CSP ve yazma engelleri burada da geçerlidir.

[Widget görsel kontrolü](http://127.0.0.1:4173/kmk/preview/responsive.html) yalnız geliştirici aracıdır: 320/390/442/768/844/1280 px ekranları ve 16 ana sayfa alanını, ayrıca 20 müşteri rotasını seçip aynı temayla gösterir. Müşteri gezinmesine veya panel paketine dahil değildir. Kontrol aracının görünmesi ana önizleme olduğu anlamına gelmez; müşteri adresi daima `/` olur.

Yakalama yalnız herkese açık GET istekleri yapar; çerez veya kimlik bilgisi kullanmaz. `.local/kmk` tekrar üretilebilir, Git'e girmez. Sunucu yalnız `127.0.0.1` dinler; ağ geçidi değildir. Site formu POST/PUT/PATCH/DELETE işlemleri 405 döner. Laboratuvarın ayrı yerel şablon içe aktarma aracı yalnız aynı origin'den JSON kabul eder; bu bir KMK yazma servisi değildir. Eksik sayfa, 404 ve açıklamayla görünür; başka sayfa gibi taklit edilmez.

Girişli alıcıdan alınan sekiz anonimleştirilmiş düzen örneği yalnız bu bilgisayardadır. Yeniden yakalama komutu kimlik doğrulamadığı için bunları yeniden oluşturmaz. Yeni hesap durumu gerektiğinde oturum tarayıcıda kullanıcı tarafından açılır; değerleri temizlenen şablon laboratuvarın içe aktarma alanından eklenir. Kimlik bilgileri veya çerezler araçlara aktarılmaz.

`pnpm install` ardından `pnpm test` çalıştırılabilir; testler 316 kaynak sayfasını, hero sözleşmesini, sayaç korumasını, yerel sepeti ve müşteri düzenlerini kapsar. Paket: `python3 scripts/kmk_package.py --theme-id progressive`. Paket oluşturmak yayın yapmaz.

Sunucu sınırları için `python3 checks/kmk_server.py`; bu bilgisayardaki girişli şablonlar için, önizleme sunucusu açıkken `node checks/kmk-account.cjs` çalıştırılır. Anonim hesap şablonları başka bilgisayarda otomatik bulunmaz. Sayfa görselleri kaynaktaki ayrı sunucudan geliyorsa `python3 scripts/kmk_sync_remote_images.py` mevcut yakalamayı yeniden indirmeden bunları tamamlar; güncel ana yakalama aracı da aynı görselleri destekler.

## İddia sınırı

Kaynak HTML, aynı CSS/JS ve korunan form sözleşmeleri **görünüm sadakatinin temeli**dir. Olağan önizlemede KMK işlem/oturum betikleri çalıştırılmaz. Yalnız yakalanmış jQuery, Bootstrap ve Slick sunum kütüphaneleri yerelden yüklenir; ürün galerisi özgün Slick seçenekleriyle başlatılır. Ayrı uyumluluk deneyinde carouFredSel de çalışır. Bu nedenle yerel görünüm tek başına tüm canlı betik çakışmalarını, oturum yetkilerini, stok/ödeme doğruluğunu veya tüm durumların birebirliğini kanıtlamaz. Açık kalan kanıtlar [kabul dosyasında](ACCEPTANCE.md) izlenir.

## Yerel etkileşimlerin kapsamı

`kmk/preview/simulation.js` yalnız örnek alışveriş durumunu bu tarayıcının ayrı `oltapazari-preview-shopping-v1` alanında tutar. Gerekli varyant seçimi, deneme sepetine ekleme, adet/toplam güncelleme, çıkarma ve örnek favoriler gösterilir. Dolu sepet, bu bilgisayarda temizlenmiş gerçek KMK düzenini kullanır; kargo, varyant fiyatı, indirim ve stok son doğrulaması simüle edilmiş sayılmaz. Ödeme/kupon/sipariş işlemleri açıkça durdurulur. Bu dosya ve örnek veriler panel paketine girmez.

`/__catalog` yalnız yakalanmış kamusal kartlardan oluşan 86 ürünlük önizleme kataloğudur. Arama, ad/fiyat sıralaması ve fiyat aralığı bunun üzerinde çalışır. Tüm canlı ürünleri, satış/değerlendirme sıralamalarını veya KMK arama servisini temsil etmez. `python3 scripts/kmk_catalog.py` yerel indeksi ağ isteği yapmadan yeniler. Kaynak arama sayfaları KMK referer kontrolü nedeniyle ilk yakalamada hata ekranıydı; anonim GET isteğinin normal kaynak referer'ı eklenerek düzeltildi. `python3 scripts/kmk_refresh_metadata.py` hedefli yeniden yakalamadan sonra kamusal envanteri günceller.

Ek kontroller: `node checks/kmk-home.cjs`, `node checks/kmk-hero-managed.cjs`, `node checks/kmk-countdown.cjs`, `node checks/kmk-simulation.cjs`, `python3 checks/deepseek_helper.py`. DeepSeek yardımcısı site veya KMK motoru parçası değildir; [geliştirme notu](../development/DEEPSEEK.md).

Örnek müşteri geçişi giriş formuyla yerelde denenebilir; gerçek e-posta/parola gerekmez. Değerler saklanmaz/gönderilmez, yalnız örnek müşteri durumu tutulur. Kaynak login/register görünürlüğü yerel sunum kodunda taklit edilir; `node checks/kmk-presentation.cjs` bu davranışı ve korunan alanları denetler. Gerçek KMK kimlik doğrulamasının kanıtı değildir.
