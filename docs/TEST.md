# İlk Hat test planı

## Otomatik kontrol

`pnpm check` sonrasında `test-results/` içindeki ekran görüntüleri incelenir. Chromium ve SwiftShader ile 390 × 844 CSS pikselde dokunma, iki parmakla yakınlaştırma, önizleme, ilk teslimat, merkez yükseltme ve tekrar oynama sınanır. Masaüstü görünümü 1440 × 900 boyutunda kontrol edilir. Bu ölçümden gerçek cihaz FPS sonucu çıkarılmaz.

## Seviye kontrolü

`tests/unit/levels.test.js` her seviyeyi 120 krediyle, reklamsız ve en az iki farklı çözümle bitirir. Her aşamada kaynak korunumu ile kayıt ve geri yükleme sınanır. En ucuz bilinen çözüm üç yıldız almalıdır. Bu testler çözülebilirliği gösterir, zorluğu veya keyfi göstermez. Şartname seviye başına en az iki oyuncu denemesi istiyor, bunlar henüz yapılmadı.

03 ve 05 numaralı taslaklar dikdörtgendir. Motor kare tahta kullandığı için bunlar 14 × 14 ve 16 × 16 oldu, koordinatlar değişmedi. 02 numaralı harita ürün sahibinin isteğiyle 12 × 12 yerine 14 × 14 oldu. Yapılar arası uzaklık aynı kaldı, bu yüzden bütçe ve eski rekorlar geçerli.

0.0.16 ile 02 ve 05 için aynı fiyatlı iki yolun sonucu da sınanır. İlk yol 02’de 74, 05’te 124 kredi tutar. Diğer yol 62 ve 112 krediyle üç yıldız alır. İki yolla da bölüm biter.

## Oyuncu testi

W2 için 10–20 yeni oyuncuyla ilk deneme yapılacak. Oyuncuya çözüm anlatılmadan başlangıçtan ilk akışa kadar geçen süre, yardım ihtiyacı, tıkanma nedenini kendi sözleriyle açıklayıp açıklamadığı ve gönüllü tekrar kaydedilecek. İlk bağlantı için 30 saniye, yardımsız başarı için en az %80, doğru teşhis için çoğunluk, gönüllü tekrar için en az %50 hedefleniyor. Bunlar henüz ölçülmedi.

## Android hazırlığı

[Google Play kapalı test koşulları](https://support.google.com/googleplay/android-developer/answer/14151465?hl=tr) 13 Kasım 2023 sonrasında açılmış kişisel hesaplarda en az 12 kişinin aralıksız 14 gün kayıtlı olmasını gerektiriyor. Hesap türü ve konsol uygunluğu doğrulanmadı. Gerekiyorsa katılım kaybına karşı 15 gönüllü planlanmalı. Davet gönderilmedi. İlk imzalı Android sürümünde fiziksel cihaz, çevrimdışı açılış, arka plan ve kapanma sonrası kayıt kontrol edilecek.

## 0.0.4 mobil kontrolü

26 Aralık 2026 tarihinde bağlı Android telefonda Chrome 159 ile geçici yerel test adresi kullanıldı. Görünüm 360 × 691 CSS piksel, piksel oranı 3. Raporlanan girdiler Chrome üzerinden otomatik dokunma olaylarıdır.

- Ayarlar içinden ses kapatıldı. İlk iki hat kuruldu, 106 kredi kaldı.
- 3 / 40 teslimatta duraklatılıp sayfa yenilendi. Aynı değer ve ses tercihi geri geldi. Devam ettikten sonra sayaç 5 / 40 oldu.
- Sonraki metin yüksekliği düzeltmesi masaüstü Chrome mobil görünümünde sınanır. Bu kısa kontrol fiziksel kullanıcı testi, Android uygulaması veya uzun süreli performans ölçümü yerine geçmez.

## Açık işler

W2 sürümünde 320 × 568 ekranda rehber, onay düğmesi, ses tercihi ve kayıt sonrası devam akışı da otomatik sınanır. Rehberin oyuncuya yeterli gelip gelmediği ve cihazda ses dengesi kullanıcı testini bekliyor. W3'te Flutter kabuğu, cihaz profili ve 30 dakikalık performans kaydı yapılacak. 02–06 arası seviyeler hazır, oyuncu denemesi bekliyor.
