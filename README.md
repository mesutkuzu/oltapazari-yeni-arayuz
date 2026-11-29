# Olta Pazarı — KMK Progressive tema prototipi

Bu depo, **Olta Pazarı’nın gerçek KMK HTML’i üzerinde çalışan yeni müşteri sunum katmanını** ve KMK paneline yüklenecek aday tema dosyalarını içerir. Canlı siteye veya KMK panel ayarlarına bağlı değildir; bu çalışmada hiçbir üretim değişikliği yapılmadı.

Eski bağımsız demo kaldırıldı. Kökteki `index.html` yalnızca bu depo için bir tanıtım/durak sayfasıdır; mağaza önizlemesi yerel Python sunucusunda açılır.

## Hızlı başlangıç

Python 3.9+ ve Node 20.19+ / 22.12+ gerekir.

```sh
python3 -m pip install -r requirements-kmk.txt
python3 scripts/kmk_capture.py
python3 scripts/kmk_serve.py --port 4173
```

Ardından [http://127.0.0.1:4173/](http://127.0.0.1:4173/) adresini açın. Ana adres doğrudan mağazadır; teknik karşılaştırma aracı yalnız `/__lab/` altındadır.

Yakalama yalnız herkese açık GET istekleri yapar; çerez veya oturum kullanmaz. Ham HTML ve görseller `.local/kmk/` içinde tutulur ve Git’e girmez. Yerel sunucu yalnız `127.0.0.1` dinler; siteye yazma istekleri 405 döner.

## Neler var?

- `kmk/theme/oltapazari.css` ve `oltapazari.js`: yerel önizleme ile panel paketinin kullandığı ortak sunum katmanı.
- `kmk/preview/`: yerel önizleme, anonim hesap şablonları ve widget ölçüm aracı. Üretim paketine girmez.
- `scripts/`: kamusal yakalama, yerel sunucu, katalog ve aday paket üretimi.
- `checks/`: kaynak DOM sözleşmeleri, sunucu izolasyonu, hero, sayaç, sepet ve hesap düzenleri.
- `docs/kmk/`: panel haritası, bilgi tabanı, kabul durumu ve panel snippet’leri.

## Kontroller

```sh
pnpm install
pnpm test
python3 checks/kmk_server.py
```

`pnpm test` şunları çalıştırır:

- `kmk-theme.cjs`: 316 gerçek KMK sayfasında form ID/action, ürün işlem verisi, bağlantı ve olay sözleşmeleri.
- `kmk-home.cjs`: üç özgün slider görseli, dokunma/fare/klavye, otomatik geçiş yokluğu, hizmet şeridi, menü ve sepet sayacı.
- `kmk-hero-managed.cjs`: panel Hero Area snippet’inin üç slaytı, h1’i, hizmet şeridini ve yan kartları.
- `kmk-countdown.cjs`: KMK kampanya sayacının `data-end` ve `county-*` span’larını koruduğunu; boş yer tutucuların görünmediğini.
- `kmk-presentation.cjs`, `kmk-simulation.cjs`, `kmk-account.cjs`: yerel giriş, örnek sepet ve temizlenmiş müşteri düzenleri.

Sunucu sınırları için `python3 checks/kmk_server.py`; DeepSeek yardımcısı sınırları için `python3 checks/deepseek_helper.py` çalıştırılır.

## GitHub Pages statik vitrin

`main` dalına yapılan push, `.github/workflows/pages.yml` ile **anonim kamusal KMK sayfalarını** yakalar, aynı tema CSS/JS’iyle statik bir vitrin üretir ve yalnız GitHub Pages deploy artifact’ına koyar. Yakalanmış HTML ve görseller Git’e girmez; `.local/` ve `dist/` Git dışıdır.

Bu Pages çıktısı **canlı KMK mağazası değildir** ve KMK paneline yükleme yapmaz. Statik olduğu için kaynak JS’in doldurduğu sayaçlar, gerçek sepet/ödeme, Ajax filtreleri ve oturum durumları görünmez. Gerçek parite testi KMK kopya temasında yapılır.

## Panel paketi

```sh
python3 scripts/kmk_package.py --theme-id progressive
```

`kmk/release/candidate-<hash>.zip` oluşur. Paket oluşturmak yayın yapmaz. Dosyaların paneldeki hedefleri ve SHA-256 özetleri `manifest.json` içindedir. Paket; önizleme kodlarını, yakalanmış HTML’i, kişisel şablonları, sahte sepet/ödeme akışını ve KMK kütüphanelerini içermez.

Hero Area bloğu için `docs/kmk/snippets/hero-area.html`; kategori ve av türü başlıkları için `docs/kmk/snippets/` altındaki parçalar kullanılır. Panelde hangi içeriğin nereden yönetildiği [özellik ve panel haritasında](docs/kmk/FEATURE-MAP.md) yazılıdır.

## Sınırlar

- Bu çalışma **yerel prototiptir**; üretim onayı değildir. KMK paneli, kopya tema, canlı mağaza ve gerçek ödeme değiştirilmedi.
- Kaynak JS’in tamamı yerelde çalıştırılmaz. Bu nedenle dinamik sayaçlar, Ajax sepet/filtre güncellemeleri ve oturum davranışı yerel önizlemede birebir simüle edilmez; DOM ve veri sözleşmeleri korunur.
- Gerçek iOS Safari/Android Chrome, canlı KMK betikleri, kopya tema izolasyonu ve dolu sepet/teslimat/ödeme akışı ayrıca doğrulanmalıdır.
- Yerel görünümün iyi olması, canlı KMK işlemlerinin doğruluğunu tek başına kanıtlamaz.
