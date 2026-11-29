# Olta Pazarı çalışma kuralları

- Kullanıcı son mesajında tüm tasarımın `https://www.oltapazari.com.tr/preview?oltapazariyeni` önizlemesine aktarılmasını yeniden açıkça istedi. Bu izin yalnız yeni pasif tema dosyaları ve kendi header alanını kapsar; bu kapsamdaki panel yükleme/kaydetme yasağı kaldırılmıştır.
- Kullanıcı 29 Kasım'da mevcut iki temayı değiştirmeden üçüncü pasif tema oluşturulmasını ve yeni tasarımın oraya aktarılmasını yetkilendirdi. Yeni tema `oltapazariyeni` / “Oltapazarı — Yeni Tasarım”dır. Yalnız bu temaya özel olduğu doğrulanmış dosya alanlarında çalış; Header Özelleştir denemesi ortak çıktıya yansıdığı için geri alındı, bu alana yeniden include kaydetme; aktif `Oltapazarı` ve mevcut `Oltapazarı (Kopya)` kayıtlarını, ortak Progressive dosyalarını/ayarlarını ve ortak içerik bloklarını değiştirme. Yeni temayı etkinleştirme. Kapsamı belirsiz bir kaydetme/yükleme işlemi yapma.
- Güncel kullanıcı tercihleri: ilk repodaki sadelik; mevcut KMK işleyişine dokunmadan mümkün olan en iyi kullanım deneyimi; hiçbir mevcut hizmeti veya gerekli bağlantıyı kaybetmeme.
- Güncel aşama yalnız normal müşteri deneyimidir. Kullanıcı mağaza/satıcı ekranlarını sonraya bıraktı; bu aşamada satıcı girişi isteme veya satıcı ekranlarını kapsam engeli sayma.
- Önce `docs/kmk/README.md`, `docs/kmk/KNOWLEDGE.md` ve `docs/kmk/ACCEPTANCE.md` oku. Bulguları yeni kanıtla güncelle. Belgede eksik bilgi varsa resmî KMK kaynağına veya salt okunur panel incelemesine dön.
- Eski bağımsız demo kaldırıldı; kök `index.html` yalnız tanıtım/durak sayfasıdır, canlı KMK motoru değildir. Gerçek tema kaynakları `kmk/theme/` altındadır.
- Tasarım katmanı KMK form/ID/action/handler, ürün işlem verisi ve sayaç verisini silmez; yalnız sunum değiştirir. Görünürlük değişikliklerinde eşdeğer erişim kanıtlanır.
- Prototip ve panel paketi aynı tema CSS/JS dosyalarını kullanmalı. `.local/` ve `kmk/preview/` üretim paketine girmemeli.
- Gerçek ürün/sepet/oturum formlarının kimliklerini, alan adlarını, olaylarını veya sunucu adreslerini tasarım amacıyla değiştirme. Görünüm iyileştirmesinin işlemleri koruduğunu sınamadan hazır deme.
- Oturum bilgileri, tokenlar, müşteri verileri ve özel HTML yakalamaları `.local/` dışında kaydedilmez; Git'e eklenmez. Kamusal veri envanteri bile kişisel hesap verisi içermemeli.
- Bir kaynak bağlantı kırık ise benzer başka bir adrese sessizce yönlendirme. Kaynak sorununu belgeleyip doğrulanmış çözümle düzelt.
- Yerel HTTP sunucusu canlıya vekil sunucu olmamalı. Yazma işlemleri ve dış ağ kaynakları önizlemede kapalı kalmalı.
- Kullanıcının son talimatıyla çalışma dalı `main` oldu; değişiklikleri burada commit edip pushla. Önceki `codex/kmk-prototype` dalı zorunluluğu kaldırıldı. Main, GitHub Pages önizlemesine bağlıdır; bu izin KMK panelinde veya oltapazari.com.tr canlısında değişiklik yapma izni değildir.
- `node checks/kmk-theme.cjs` kaynak DOM sözleşmelerini denetler; `python3 checks/kmk_server.py` yerel sunucu sınırlarını denetler. Tarayıcı kontrolü için CUA kullan.

- Kullanıcının son talebi: ana önizleme doğrudan canlı site gibi açılmalı; yeni/mevcut/önceki demo kontrolleri müşteri görünümünde bulunmamalı. `/__lab/` yalnız teknik tanı aracıdır. İlk reponun üç slider görseli kullanılmalı.
- Yerel alışveriş simülasyonu `kmk/preview/simulation.js` altında kalır; gerçek KMK backend doğrulaması olarak sunulmaz ve panel paketine girmez.
- Kullanıcı DeepSeek yardımcı kullanımını yetkilendirdi. Yalnız seçilen kamusal kod parçaları için `scripts/deepseek_helper.py` kullanılabilir; sonuçlar ana ajan tarafından doğrulanır. Anahtar/özel kaynak gönderilmez, tekrar döngüsü açılmaz.
- Sliderda ok, duraklatma veya otomatik geçiş istenmiyor; parmak/mouse kaydırma ve klavye kullanılacak. Hizmet alanları küçük ve ikonlu olmalı.
- Mobilde hesap/sepet/kategoriler alt navigasyonda birer kez bulunur; üstte tekrar edilmez. Masaüstünde mağaza/marka/rehber ana menüde, satıcı girişi üst yardımcı satırda kalır. Sol sütun yalnız kategori ağacıdır. Tüm widgetlar gerçek tarayıcıda tek tek incelenir; yalnız taşma/sözleşme testi görsel kabul sayılmaz.

- 29 Kasım aktarımında `Header Özelleştir → Genel Üst Başlık` eki normal siteye de yansıdı ve geri alındı. Bu alan pasif tema kartında olsa da izole kabul edilmez; yeniden global include ekleme. Yeni tema dosyalarının ayrı olması ayar izolasyonunu kanıtlamaz. Önce `docs/kmk/HANDOFF.md` güncel durumunu oku; gerçek önizleme yükleme izolasyonu henüz açık.

- Son canlı geri alma kontrolü: yeni include yokluğu tek başına yeterli değil. Header kaydı ortak üretilmiş üst bar çıktısını da değiştirdi; özgün aktif kaydı içeriğini değiştirmeden yeniden kaydederek geri alındı. Tam header + üst bar HTML eşitliği, tek `#menu-cart-data` ve gerçek tarayıcı görünümü birlikte kontrol edilir. Native Chrome'da URL/alan/düğme güncel AX'te doğrulanmadan eski indeksle işlem yapma. Ayrıntı HANDOFF.md son olay kaydı.

- Sunucuya dokunmayan yerel Chrome önizleme paketi `scripts/kmk_browser_preview.py` ile hazırlanır; durum ve izin sınırı `docs/kmk/BROWSER-PREVIEW.md` içinde. Kurulum kullanıcı onayı gerektirir, henüz yapılmadı. Yalnız tam yeni tema önizlemesinin doğrudan mağaza iframe'inde çalışır; normal siteye stil uygulama. Bu ayrı veri tabanı değildir, gerçek KMK işlemlerine yazma testi yapma.
