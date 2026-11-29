# KMK desteğine teknik soru taslağı

**Durum: taslak. Kullanıcı gönderme izni vermeden gönderilmez.**

Konu: Pasif kopya temanın önizleme dosya seçimi ve header kapsamı

Merhaba,

oltapazari.com.tr üzerinde etkin `Oltapazarı` / `progressive` ve mevcut pasif kopyaya dokunmadan, `oltapazariyeni` tanımlayıcılı üçüncü pasif bir tema oluşturduk. Tema bilgi ekranı: Site Teması, tip progressive, durum Pasif.

1. Panelin verdiği `/preview?oltapazariyeni` adresi yeni tema adını gösteriyor; ancak içindeki `/default.asp` mağaza iframe'i `/theme/progressive/css/style.css` ve `/theme/progressive/component/main.js` dosyalarını yüklüyor. Bu davranış, önizlemeyi açtıktan sonra aynı anonim oturumda iframe hedefi çağrıldığında da tekrarlandı.
2. Yeni temanın dosya yöneticisi `/theme/oltapazariyeni/` altında ayrı dosyalar oluşturuyor; bunlara erişilebiliyor. Bu dosyaları yalnız bu önizlemede yükletecek desteklenen yöntem nedir?
3. Yeni tema ayarlarındaki Genel Ayarlar → Header Özelleştir → Genel Üst Başlık alanına eklenen CSS/JS bağlantıları, oturumsuz normal site yanıtında da göründü. Ekler kaldırılıp önceki başlık geri yüklendi; normal sitede artık bulunmuyor. Bu alan site genelinde mi, tema tipine göre mi, yoksa tema kaydına göre mi saklanıyor?

Etkin temayı değiştirmeden, ortak header/eklenti/içerik bloklarına dokunmadan yeni görünümü gerçek KMK motoruyla önizlemek istiyoruz. Gerekli panel adımlarını veya önizleme seçimi için yapılması gereken KMK tarafı düzeltmesini paylaşabilir misiniz? Etkin temayı açma/kapatma, ortak ayar değiştirme veya canlıya geçiş istemiyoruz.

Teşekkürler.
