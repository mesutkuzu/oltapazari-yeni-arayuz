# Gerçek KMK motoruyla, yalnız kendi Chrome'unda tasarım önizlemesi

29 Kasım 2026. **Kullanıcının “Evet, yükle ve kontrol et” onayıyla Chrome’a kuruldu; gerçek KMK önizlemesinde yeni görünüm açıldı.** KMK'ye dosya yüklemez, ayar kaydetmez veya tema etkinleştirmez.

## Nasıl çalışır?

Chrome gerçek [KMK önizlemesini](https://www.oltapazari.com.tr/preview?oltapazariyeni) ve onun mağaza çerçevesini açar. Ürün, arama, oturum ve alışveriş işlevlerini mevcut KMK sunucusu üretir. Yerel eklenti yalnız bu çerçevenin DOM'una repodaki aynı tema CSS/JS'sini uygular. Yerel site sunucusu veya KMK vekil servisi yoktur.

Chrome'un resmî [content script mekanizması](https://developer.chrome.com/docs/extensions/reference/manifest/content-scripts), belirlenen adreslerde/iframe'lerde kod çalıştırmayı ve `MAIN` ortamıyla sayfanın JavaScript'ine erişimi destekler. Özgün KMK/jQuery çalışma ortamı böyle korunur. Eklenti sepet, oturum veya ödeme motorunu taklit etmez.

**Sınır:** Bu bağımsız KMK test ortamı değildir. Eklenti olmayan tarayıcı aynı URL'de yeni görünümü görmez. Gerçek alışveriş/hesap işlemleri mevcut KMK verisine gider; incelemede yalnız salt okunur adımlar kullanılır. Gerçek iOS/Android cihaz testi yapılmış sayılmaz.

## Kesin kapsam ve izin

- Yalnız HTTPS `www.oltapazari.com.tr` veya `oltapazari.com.tr`.
- Üst sayfanın yolu/sorgusu tam olarak `/preview?oltapazariyeni` olmalı.
- Yalnız bu sayfanın doğrudan mağaza iframe'inde çalışır. Normal üst düzey site sekmesinde CSS/DOM değişmez.
- Başka tema, ek sorgu parametresi, başka host, iç içe/erişilemeyen iframe ve `/includes/`, `/OAsystem/`, `/panelModules/` hedeflerinde devre dışıdır.
- Çerez, storage, kimlik bilgisi, ek ağ isteği, telemetri ve arka plan servisi yoktur. Fotoğraf/fontlar pakete gömülüdür.
- CSP yerel stili engellerse tema başlatılmaz; güvenlik başlıkları gevşetilmez.
- Gerçek form düğümleri/adları/action/olayları mevcut ortak temanın sözleşmesine göre korunur. Bu, tüm canlı işlemlerin kabul edildiği anlamına gelmez.

Chrome `content_scripts.matches` nedeniyle bu iki alan adındaki sayfaları okuma/değiştirme izni gösterir. Kod yukarıdaki daha dar koşulla çalışır. **Kurulum ve bu iznin verilmesi kullanıcı onayı gerektirir; üretici kurulum yapmaz.** `tabs`, `cookies`, `webRequest`, `debugger`, `storage` veya arka plan izni istenmez.

## Üretme, kurma ve kapatma

```sh
python3 scripts/kmk_browser_preview.py
node checks/kmk-browser-preview.cjs
```

Çıktı `kmk/release/browser-preview-extension/` altında, Git dışındadır. `manifest.json`, `preview.js`, `source-hashes.json` ve README içerir. Kaynakları `kmk/browser-preview/policy.js`, `kmk/theme/oltapazari.css`, `kmk/theme/oltapazari.js` ve üç özgün `assets/home/hero-*-v1.jpg` dosyasıdır. Ortak JS pakete değiştirilmeden eklenir; CSS/fotoğraf/config de aynı paket içindedir. Kaynak değişince üretici yeniden çalıştırılır, Chrome eklenti ekranındaki Yenile kullanılır ve önizleme yenilenir. Kısayollar: `pnpm preview:browser:build`, `pnpm test:browser`.

**Onaydan sonra:** Chrome'da `chrome://extensions` → Geliştirici modu → Paketlenmemiş öğe yükle ile bu klasör seçilir, KMK önizlemesi yenilenir. Bu bilgisayardaki açık Chrome profiline kuruldu ve güncellendi. Kapatmak için eklentiyi devre dışı bırakıp sayfayı yenilemek yeterli; sunucuda geri alma gerekmez.

## Kanıt ve açıklar

`checks/kmk-browser-preview.cjs`, doğru çerçeveye izin/diğer bağlamları ret; normal mağaza HTML'inin byte eşitliğiyle değişmemesi; uygun iframe'de tek stil, üç gömülü fotoğraf ve yinelenmeyen slider; özgün arama düğümü/GET/`w`; ortak JS birebirliği ve ağ/storage/eval yokluğu kontrollerini geçti. Bu DOM testidir. Aşağıdaki gerçek Chrome kontrolü sınırlı ek kanıttır; tüm işlemlerin veya gerçek cihazların kabulü değildir.

Ortak JS'de yalnız `script[data-op-theme-config]` alternatif yapılandırma okuması eklendi; varsayılan KMK dosya yüklemesi aynı kalır. **Bu son JS değişikliği sunucuya yüklenmedi.** HANDOFF.md'deki sunucu hash'leri aktarım anının kaydıdır; yeni yerel JS ile birebirlik iddiası olarak kullanılmaz.

## KMK'deki diğer alanların son incelemesi

Site Ayarları → mevcut kayıt → Eklentiler salt okunur incelendi. Formda ad, kod, yerleşim, sıra, durum var; incelenen formda tema kimliği/yalnız önizleme filtresi yok. Yerleşim Header/Footer/Body, belirli alışveriş sayfaları, mağaza/müşteri paneli veya yalnız ana sayfa seçebiliyor. Hiçbir değer değiştirilmedi/kaydedilmedi. [Resmî site ayarları belgesi](https://www.kmk.net.tr/destek/pazaryeri-yazilimi/ayarlar/site-ayarlari-nasil-yapilandirilir-ve-yonetilir) bu alanı anlatır; izole pasif tema çalışmasını garanti etmez.

Sunucudaki önizlemenin neden `progressive` dosyalarını seçtiği hâlâ açık. Tarayıcı yöntemi bunu çözmüş sayılmaz; sunucuya dokunmadan gerçek sayfa üzerinde geliştirme yoludur. KMK desteğine mesaj gönderilmedi.

## Kurulum sonrası gerçek Chrome kontrolü — 29 Kasım 2026

- Yüklü kaynak sürümü `a3c3c62764c3`. Eklenti üreticisinin `installsExtension: false` alanı üreticinin kendisinin kurulum yapmadığını söyler; mevcut Chrome kurulum durumunu göstermez.
- İlk bağlam denetimi gerçek doğrudan iframe’i yanlışlıkla iç içe saydı. `window.parent/top` karşılaştırması yerine `document.defaultView.frameElement`, gerçek `ownerDocument` ve `#demo-iframe-holder` denetleniyor. Legacy global gölgeleme olasılığına karşı regresyon var; bu sayfada hangi özgün betiğin neden olduğu kesinleştirilmedi.
- Masaüstü ana sayfada yeni başlık, kategori ağacı ve özgün kıyı fotoğrafı görüldü. Mobil cihaz çerçevesinde üst hesap/sepet tekrarı yoktu; alt menü ilk kontrolde yalnız üç bağlantı içeriyordu. Kaynak hesap bağlantıları yoksa doğrulanmış alıcı hedefleriyle tamamlama eklendi; yenileme sonrası beş ikon/bağlantı görüldü. Gerçek `/giris` ve `/hesabim?favorilerim` hedefleri korunur; oturum motoru taklit edilmez.
- Slider klavye ile 1 → 2 geçti; özgün göl fotoğrafı görüldü. Mouse sürükleme metin seçimine dönüşebildi; metin seçimi ve yerel link sürüklemesi engellendi. Son CUA sürükleme tekrarı zaman aşımına uğradı; **gerçek Chrome’da son mouse/parmak jest kabulü açık**. DOM pointer/klavye testleri geçtiği için bu açık kapatılmaz.
- Gerçek header aramasına `misina` yazılıp gönderildi: iframe `/arama?w=misina` açtı, KMK “1 içerik bulundu” döndürdü; Seaguar ürün bağlantısı gerçek detay sayfasına geçti. Dış adres `/preview?oltapazariyeni` kaldı. Bu yerel 86 ürün kataloğu değildir.
- KMK’nin telefon/masaüstü düğmeleri mağazayı ana sayfadan yeniden açabiliyor. Telefon çerçevesi bu pencere yüksekliğinde dış viewport’un altına uzadı; alt menü dış ekranın altında kalabildi. Bu çerçeve testi gerçek cihaz testi değildir; tüm widgetların son canlı çalışma zamanı kabulü tamamlanmadı.
- Güncel eklenti yüklüyken normal `https://www.oltapazari.com.tr/` sekmesi önbelleksiz yenilendi: özgün başlık, geniş arama, tek üst sepet ve eski banner yerleşimi korundu. Ardından yeni önizleme masaüstü sekmesi açık bırakıldı.
- Bu devam çalışmasında KMK panelinde dosya/ayar kaydı, tema etkinleştirme veya alışveriş/hesap yazma testi yapılmadı. Tarayıcının mevcut oturumunda bir sepet rozeti görülmesi yeni ürün eklendiği anlamına gelmez.

## Yayına geçiş kabulü

Bu eklenti bir dağıtım mekanizması değildir. Aynı tema kaynaklarını gerçek KMK DOM ve özgün betikleriyle incelemeye yarar. Sunucuda tema dosyalarının hangi izole yükleme noktasından bağlanacağı hâlâ açık olduğundan **“tek adımla, sürprizsiz geçiş hazır” denmez**. Önce doğru yükleme kapsamı, dosya/yol/font/görsel eşitliği, gerçek alıcı akışları, mobil widgetlar ve tam geri alma kanıtı tamamlanmalıdır. İstemci eklentisi ile sunucudan dosya yükleme farklı başlangıç zamanlarında çalışabilir; bu fark ayrıca sınanmalıdır.

Aktarım paketi ek koruması: `--editor-files` artık reddedilir. Bu seçenek sunum CSS/JS’sini özgün `style.css`/`main.js` yerine koyabildiğinden, özgün çalışma zamanı korunan eklenti testiyle eşdeğer değildi. Paket yalnız ayrı `oltapazari-v2.css/js` dosyalarını üretir ve KMK temel CSS/JS’nin korunmasını şart koşar. Üçüncü pasif temanın geçmiş aktarımı otomatik etkinleştirme için hazır sayılmaz; panelde düzeltme yapılmadı.


## Sonraki yerel UX revizyonu

Araştırma ve mobil/masaüstü düzeltmelerinden sonra kaynaklardan `d577c7368e58` eklenti paketi üretildi. Bu üretim Chrome'daki kurulu `a3c3c62764c3` sürümünü otomatik yenilemez. Yeni kaynaklar yerel CUA ve DOM/izolasyon kontrolleriyle incelendi; bu revizyon için gerçek KMK motorunda yeni tam kabul yapılmadı. Güncel rapor [UI-AUDIT.md](UI-AUDIT.md). Mevcut izin kapsamını büyüten manifest değişikliği yok; KMK sunucusu/paneli bu turda değiştirilmedi.


## Son kurulu sürüm — görsel düzeltme turu, 29 Kasım 2026

Önceki kurulu-eski-sürüm notunu bu kayıt günceller: Chrome eklentisinin Yeniden Yükle düğmesi kullanıldı, ayrıntılarda **0.1.0 (ff9b887a1418)** görüldü ve KMK önizlemesi yenilendi. Üretici artık manifest version_name içine kaynak hash'ini koyar; yalnız paket üretildi mesajı kurulum kanıtı sayılmaz. İzin kapsamı değişmedi.

Gerçek KMK ana sayfasında masaüstü üstten alta bölümler, Google yorum bloğu ve telefon çerçevesi ekran görüntüleri incelendi. Kısa arama placeholder'ı, tek satırlı tam genişlikte mobil CTA, 300 px masaüstü hero, sınırlı kategori sütunu ve hizalı alt çağrılar görüldü. Son bülten kenarlık/ikon değişikliği yerelde görüldü ve bu sürüme dahil edildi; yenilemeden sonra native Chrome erişimi noWindowsAvailable verdiğinden son bültenin native görüntüsü ayrıca kabul edilmedi.

Native mouse sürükleme ile slayt değişimi bu tur da kanıtlanmadı; gerçek dokunmatik cihaz kabulü açık. Eklenti gerçek alışveriş motorunu değiştirmez ve test hesabı/veritabanı oluşturmaz. Panel/prod yazması yapılmadı. Ayrıntılar [UI-AUDIT.md](UI-AUDIT.md).
