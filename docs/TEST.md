# Griduza test planı

## Otomatik kontrol

`pnpm check` sonrasında `test-results/` içindeki ekran görüntüleri incelenir. Chromium ve SwiftShader ile 390 × 844 CSS pikselde dokunma, iki parmakla yakınlaştırma, önizleme, ilk teslimat, merkez yükseltme ve tekrar oynama sınanır. Masaüstü görünümü 1440 × 900 boyutunda kontrol edilir. Bu ölçümden gerçek cihaz FPS sonucu çıkarılmaz.

## Seviye kontrolü

Başlangıç kredisi ve geçiş koşulları bölüme göre değişir. Değerleri `src/levels/*.json`, `src/config.js` ve `starLimit` üzerinden al. Güncel haritaların kazanan ağları `waves.json`, kötü başlangıçtan dönüşler `rescues.json`, vardiyalar `shifts.json` içindedir. Kavşak, terminal ve araştırma `network.test.js` ile sınanır. Kuralların kendisi, sayıları değişmesin diye 1.5.23 haritalarında (`tests/fixtures/maps.json`) denenir. Her bölümde iki farklı strateji, üç yıldızlık geçiş, kaynak korunumu ve kayıt dönüşünü ayrı doğrula. Bu testler çözülebilirliği gösterir, zorluğu veya keyfi göstermez. Şartname seviye başına en az iki oyuncu denemesi istiyor, bunlar henüz yapılmadı.

03 ve 05 numaralı taslaklar dikdörtgendir. Motor kare tahta kullandığı için bunlar 14 × 14 ve 16 × 16 oldu, koordinatlar değişmedi. 02 numaralı harita ürün sahibinin isteğiyle 12 × 12 yerine 14 × 14 oldu. Yapılar arası uzaklık aynı kaldı.

0.0.16 ile 02 ve 05 için aynı fiyatlı iki yolun sonucu da sınanır. İlk yol 02’de 74, 05’te 124 kredi tutar. Diğer yol 62 ve 112 krediyle üç yıldız alır. İki yolla da bölüm biter.

## Oyuncu testi

W2 için 10–20 yeni oyuncuyla ilk deneme yapılacak. Oyuncuya çözüm anlatılmadan başlangıçtan ilk akışa kadar geçen süre, yardım ihtiyacı, tıkanma nedenini kendi sözleriyle açıklayıp açıklamadığı ve gönüllü tekrar kaydedilecek. İlk bağlantı için 30 saniye, yardımsız başarı için en az %80, doğru teşhis için çoğunluk, gönüllü tekrar için en az %50 hedefleniyor. Bunlar henüz ölçülmedi.

## 0.2.3 sonrası kısa kontrol örnekleri

- 05’te Fabrika 2 → Muş için (5,12) karesini seç. Hat 30 kredi, Bitlis’in ikinci hattı 32 kredi. Ağ planını aç ve kapat. Kare, fiyat, kesikli yol ve seçim modu aynı kalmalı. Geri dönüşte para harcanmaz.
- 07’de Merkez 2 → Yalova için (8,11) karesinden yol 40 kredi. Hazır İstanbul hattının karesine dokununca geçerli yol değişmez. Yalnız onayda ödeme alınır.
- 08’de boş çıkışın iki gelecek hedefine ayrı ayrı bak. Önizleme merkez hakkını veya krediyi azaltmaz. Eski kayıt yolunu olduğu gibi açar.
- Sonsuz Ağ’ın sabit haritaları ova 25, kıyı 30, dağ 35. Kazanan oyunların bütün hamleleri `tests/unit/endless-runs.json` içinde.

- 05’te Fabrika 2 → Muş 26 kredi. “Buradan geçir” açıkken hattın (2,10) karesine dokun. Kare boş kalır, Muş yine 26, Bitlis için ikinci hat 40 → 28. Aynı kareye yeniden dokununca eski yol döner.
- 07’de iki planı aç, Yalova yolunu haritadan değiştir. Toplam ve İzmit’e kalan hat yenilenir. Kaynak değişince aynı yol onay bekler.
- 08’de “İki merkezi dene”, iki boş kare, “Hatları dene”. Fabrika veya şehir değiştir, bir taslağı oynat. Kurmadan kredi 120 kalır ve kayıt değişmez. “İlkini kur” yalnız bir merkez kurar.
- 08’de çıkış hattından vazgeç. “2. taslak bekliyor” yazar. Sayfayı yenileyince yalnız kurulan merkez ve hat gelir.
- 08’de “Bir merkez kur” seçiliyken Paris’in arkasındaki kareye dokun. Merkez orada önizlenir, Paris’in örten katları kalkar, vazgeçince geri gelir.
- 03’te ikinci aşamada Adana hattını merkezden çek ve bekle. Şehre dokun, iki hamleyi dene, vazgeç. Kredi ve hatlar değişmez.
- 08’de iki merkezi tasarla, “Planı tut”, birini taşı. A ile B arasında geç. Kredi 120 kalır, “Bu planla kur” yalnız ilk merkezi kurar.
- 03’te merkezi yükselt, 10 tur bekle. “ağda 10 turda … paket” ve altında farkı bir kez çıkar. 10 tur dolmadan başka hat kurarsan çıkmaz.

## Açık işler

Yeni oyuncuyla ilk hat, kavşak ve araştırma merkezi denemesi yapılmadı. Cihazda ses dengesi ve 30 dakikalık performans ölçülmedi.
