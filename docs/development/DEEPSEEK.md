# Sınırlı DeepSeek inceleme yardımcısı

Kullanıcının 29 Kasım 2026 talebiyle kuruldu. Codex'in yerleşik subagent listesi değiştirilmez. Ayrı araç yalnız seçilen kaynak parçalarını inceler; shell, tarayıcı, dosya düzenleme veya üretim erişimi verilmez. Sonuçları ana ajan doğrular. Yardımcı, proje sitesine veya KMK paketine eklenmez.

## Anahtarı bir kez ekleme

Kendi terminalinde:

```sh
cd /Users/paribu-satis-008/Desktop/oltapazari-new
python3 scripts/deepseek_helper.py configure
```

Gizli giriş kullanılır. Anahtar yalnız Git dışında tutulan `.local/assist/deepseek/api-key` dosyasına 0600 izinle yazılır; sohbet, Git veya komut argümanına eklenmez. Alternatif olarak çalıştırılan sürecin `DEEPSEEK_API_KEY` ortam değişkeni kullanılabilir. `status` yalnız hazır olup olmadığını gösterir, ağ isteği göndermez.

## Çalıştırma

```sh
python3 scripts/deepseek_helper.py review --task 'Bu slider kodunda klavye ve zamanlayıcı hatalarını incele.' --file kmk/theme/oltapazari.js:145:190 --dry-run
```

Satır aralığı güncel dosyaya göre seçilir. `--dry-run` kaldırıldığında tek API isteği yapılır. Aynı içerik+görev sonucu yerel önbellekten gelir. Varsayılanlar: `deepseek-flash`, thinking kapalı, en fazla 18.000 UTF-8 bayt bağlam, 1.800 çıktı tokenı, çalıştırmada tek istek ve UTC gününde en fazla altı istek. Hatalarda otomatik tekrar yoktur; başarısız denemeler de günlük sınıra sayılır. API kullanımı ücretlidir; gerçek token kullanımı sonuç JSON'unda raporlanır. Sınırlar bir dolar bütçesi veya token tasarrufu garantisi değildir.

Yalnız `kmk/theme/`, `checks/` ve `scripts/kmk_` kaynaklarından açıkça seçilen dosyalar kabul edilir. Özel dosyalar, dış yollar, gizli klasörler ve olası anahtar içeriği reddedilir. Bu filtre kişisel veri tanıma garantisi değildir: gönderilen kaynaklar ayrıca gözden geçirilir. Müşteri HTML'i, oturum, anahtar ve `.local` kayıtları seçilmez. Yanıt yalnız öneridir; otomatik uygulanmaz.

Resmî kaynaklar (29 Kasım 2026 kontrolü): [Chat Completions API](https://api-docs.deepseek.com/api/create-chat-completion/), [model ve fiyatlar](https://api-docs.deepseek.com/quick_start/pricing/). Anahtar ve sonuçlar yalnız yerel özel alanda tutulur; tasarruf iddiası için karşılaştırmalı ölçüm yapılmadı.

## İlk kullanım kaydı

Anahtar eklenmesinden sonra slider için tek sınırlı inceleme yapıldı: 3.141 giriş + 1.200 çıkış = 4.341 token. Çıktı limite ulaştığı için `finish_reason=length`; sonuç tam inceleme sayılmaz. Ana ajan bulguları kaynak koduyla karşılaştırdı: kaynak kategori bulunamadığında CTA için mevcut av türleri bölümüne yerel çapa yedeği eklendi. Link klonlama, `aria-current=false` ve optional chaining hakkındaki iddialar mevcut kodla doğrulanmadığı için uygulanmadı; odak yeniden zamanlama iddiası mevcut `activeElement` kontrolünü yeterince hesaba katmıyordu. Gereksiz yeniden çağrı yapılmadı. Sonuçlar test kanıtı olarak kullanılmaz.


## Uygulama taslakları ve son UX incelemesi

`draft` komutu aynı sınırlarla dar bir bileşene kod taslağı yazdırır. Araç dosya düzenlemez; ana ajan taslağı okuyup uygun kısmını uygular. `review` bulgu üretir. Kullanıcının mobil işi DeepSeek'e yaptırma talebiyle dört taslak istendi: ilk mobil taslak reddedildi; ikinci mobil, jest ve widget taslakları kapsamı daraltılıp düzeltildi. Bu dört çağrı 22.070 token kullandı ve `stop` ile tamamlandı. Form/ID/hedef değiştiren veya gereksiz alan büyüten öneriler uygulanmadı. Sabit kaynak boyutlarından doğan ek hatalar ana ajanın CUA incelemesinde bulundu.

Kullanıcı yeni mantık hatalarını bildirdikten sonra tek bir ek UX incelemesi için günlük sınır 5'ten 6'ya çıkarıldı. Ek çağrı 3.622 giriş + 1.300 çıkış = 4.922 token kullandı; `length` ile bitti ve tam inceleme sayılmıyor. Sepet adedi değişimini duyurma önerisi doğrulanıp uygulandı. Misafir favorilerinin girişe yönlenmesi kaynak KMK davranışıdır; bağlantı klonlama ve gizli filtreye `hidden` ekleme önerileri uygulanmadı. Favoriler sayfasının aktif alt menü öğesi ayrıca kaynak sorgu adresiyle düzeltilip test edildi. Sonuçlar tek başına test kanıtı değildir; sınırsız tekrar veya otomatik düzenleme açılmadı.
