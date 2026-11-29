# Gerçek KMK motoruyla, yalnız kendi Chrome'unda tasarım önizlemesi

29 Kasım 2026. **Hazırlandı ve DOM sınır testleri geçti; henüz Chrome'a kurulmadı.** KMK'ye dosya yüklemez, ayar kaydetmez veya tema etkinleştirmez.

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

**Onaydan sonra:** Chrome'da `chrome://extensions` → Geliştirici modu → Paketlenmemiş öğe yükle ile bu klasör seçilir, KMK önizlemesi yenilenir. Bu adımlar henüz uygulanmadı. Kapatmak için eklentiyi devre dışı bırakıp sayfayı yenilemek yeterli; sunucuda geri alma gerekmez.

## Kanıt ve açıklar

`checks/kmk-browser-preview.cjs`, doğru çerçeveye izin/diğer bağlamları ret; normal mağaza HTML'inin byte eşitliğiyle değişmemesi; uygun iframe'de tek stil, üç gömülü fotoğraf ve yinelenmeyen slider; özgün arama düğümü/GET/`w`; ortak JS birebirliği ve ağ/storage/eval yokluğu kontrollerini geçti. Bu DOM testidir. Chrome kurulumu, gerçek KMK betikleriyle görsel/etkileşim kabulü, CSP ve cihaz kontrolleri açık.

Ortak JS'de yalnız `script[data-op-theme-config]` alternatif yapılandırma okuması eklendi; varsayılan KMK dosya yüklemesi aynı kalır. **Bu son JS değişikliği sunucuya yüklenmedi.** HANDOFF.md'deki sunucu hash'leri aktarım anının kaydıdır; yeni yerel JS ile birebirlik iddiası olarak kullanılmaz.

## KMK'deki diğer alanların son incelemesi

Site Ayarları → mevcut kayıt → Eklentiler salt okunur incelendi. Formda ad, kod, yerleşim, sıra, durum var; incelenen formda tema kimliği/yalnız önizleme filtresi yok. Yerleşim Header/Footer/Body, belirli alışveriş sayfaları, mağaza/müşteri paneli veya yalnız ana sayfa seçebiliyor. Hiçbir değer değiştirilmedi/kaydedilmedi. [Resmî site ayarları belgesi](https://www.kmk.net.tr/destek/pazaryeri-yazilimi/ayarlar/site-ayarlari-nasil-yapilandirilir-ve-yonetilir) bu alanı anlatır; izole pasif tema çalışmasını garanti etmez.

Sunucudaki önizlemenin neden `progressive` dosyalarını seçtiği hâlâ açık. Tarayıcı yöntemi bunu çözmüş sayılmaz; sunucuya dokunmadan gerçek sayfa üzerinde geliştirme yoludur. KMK desteğine mesaj gönderilmedi.
