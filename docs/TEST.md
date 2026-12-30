# Griduza test planı

## Otomatik kontrol

`pnpm check` sonrasında `test-results/` içindeki ekran görüntüleri incelenir. Chromium ve SwiftShader ile 390 × 844 CSS pikselde dokunma, iki parmakla yakınlaştırma, önizleme, ilk teslimat, merkez yükseltme ve tekrar oynama sınanır. Masaüstü görünümü 1440 × 900 boyutunda kontrol edilir. Bu ölçümden gerçek cihaz FPS sonucu çıkarılmaz.

## Seviye kontrolü

Başlangıç kredisi ve geçiş koşulları bölüme göre değişir. Değerleri `src/levels/*.json`, `src/config.js` ve `starLimit` üzerinden al. 32 bölümün çözümlerini kontrol ederken `levels.test.js` yanında `variety`, `timed`, `ferry` ve `region3` testlerine ve `region4.json` örneklerine bak. Her bölümde iki farklı strateji, üç yıldızlık geçiş, kaynak korunumu ve kayıt dönüşünü ayrı doğrula. Bu testler çözülebilirliği gösterir, zorluğu veya keyfi göstermez. Şartname seviye başına en az iki oyuncu denemesi istiyor, bunlar henüz yapılmadı.

03 ve 05 numaralı taslaklar dikdörtgendir. Motor kare tahta kullandığı için bunlar 14 × 14 ve 16 × 16 oldu, koordinatlar değişmedi. 02 numaralı harita ürün sahibinin isteğiyle 12 × 12 yerine 14 × 14 oldu. Yapılar arası uzaklık aynı kaldı, bu yüzden bütçe ve eski rekorlar geçerli.

0.0.16 ile 02 ve 05 için aynı fiyatlı iki yolun sonucu da sınanır. İlk yol 02’de 74, 05’te 124 kredi tutar. Diğer yol 62 ve 112 krediyle üç yıldız alır. İki yolla da bölüm biter.

## Oyuncu testi

W2 için 10–20 yeni oyuncuyla ilk deneme yapılacak. Oyuncuya çözüm anlatılmadan başlangıçtan ilk akışa kadar geçen süre, yardım ihtiyacı, tıkanma nedenini kendi sözleriyle açıklayıp açıklamadığı ve gönüllü tekrar kaydedilecek. İlk bağlantı için 30 saniye, yardımsız başarı için en az %80, doğru teşhis için çoğunluk, gönüllü tekrar için en az %50 hedefleniyor. Bunlar henüz ölçülmedi.

## 0.2.3 sonrası kısa kontrol örnekleri

- 05’te Fabrika 2 → Muş için (5,12) karesini seç. Hat 30 kredi, Bitlis’in ikinci hattı 32 kredi. Ağ planını aç ve kapat. Kare, fiyat, kesikli yol ve seçim modu aynı kalmalı. Geri dönüşte para harcanmaz.
- 07’de Merkez 2 → Yalova için (8,11) karesinden yol 40 kredi. Hazır İstanbul hattının karesine dokununca geçerli yol değişmez. Yalnız onayda ödeme alınır.
- 08’de boş çıkışın iki gelecek hedefine ayrı ayrı bak. Önizleme merkez hakkını veya krediyi azaltmaz. Eski kayıt yolunu olduğu gibi açar.
- Sonsuz Ağ’da harita 5, 8. haftanın sonunda köprü ödülünden sonra art arda iki dokunuşla bir kez ödül alınır. Yeni hat yalnız ayrı onayla 14 kredi harcar. Sabit süre beklemek yerine düğmenin yeniden etkin olmasını gözle.

- 05’te Fabrika 2 → Muş 26 kredi. “Buradan geçir” açıkken hattın (2,10) karesine dokun. Kare boş kalır, Muş yine 26, Bitlis için ikinci hat 40 → 28. Aynı kareye yeniden dokununca eski yol döner.
- 07’de iki planı aç, Yalova yolunu haritadan değiştir. Toplam ve İzmit’e kalan hat yenilenir. Kaynak değişince aynı yol onay bekler.
- 08’de “İki merkezi dene”, iki boş kare, “Hatları dene”. Fabrika veya şehir değiştir, bir taslağı oynat. Kurmadan kredi 120 kalır ve kayıt değişmez. “İlkini kur” yalnız bir merkez kurar.
- 08’de çıkış hattından vazgeç. “2. taslak bekliyor” yazar. Sayfayı yenileyince yalnız kurulan merkez ve hat gelir.
- 08’de “Bir merkez kur” seçiliyken Paris’in arkasındaki kareye dokun. Merkez orada önizlenir, Paris’in örten katları kalkar, vazgeçince geri gelir.
- 03’te ikinci aşamada Adana hattını merkezden çek ve bekle. Şehre dokun, iki hamleyi dene, vazgeç. Kredi ve hatlar değişmez.
- 08’de iki merkezi tasarla, “Planı tut”, birini taşı. A ile B arasında geç. Kredi 120 kalır, “Bu planla kur” yalnız ilk merkezi kurar.
- 03’te merkezi yükselt, 10 tur bekle. “ağda 10 turda … paket” ve altında farkı bir kez çıkar. 10 tur dolmadan başka hat kurarsan çıkmaz.

## Android hazırlığı (tarihsel)

Güncel kapsam Chrome’da HTML ve çevrimdışı HTML’dir. APK ve mağaza işlemleri yapılmaz. Aşağıdaki hazırlık eski planı belgeler.

[Google Play kapalı test koşulları](https://support.google.com/googleplay/android-developer/answer/14151465?hl=tr) 13 Kasım 2023 sonrasında açılmış kişisel hesaplarda en az 12 kişinin aralıksız 14 gün kayıtlı olmasını gerektiriyor. Hesap türü ve konsol uygunluğu doğrulanmadı. Gerekiyorsa katılım kaybına karşı 15 gönüllü planlanmalı. Davet gönderilmedi. İlk imzalı Android sürümünde fiziksel cihaz, çevrimdışı açılış, arka plan ve kapanma sonrası kayıt kontrol edilecek.

## 0.0.4 mobil kontrolü

26 Aralık 2026 tarihinde bağlı Android telefonda Chrome 159 ile geçici yerel test adresi kullanıldı. Görünüm 360 × 691 CSS piksel, piksel oranı 3. Raporlanan girdiler Chrome üzerinden otomatik dokunma olaylarıdır.

- Ayarlar içinden ses kapatıldı. İlk iki hat kuruldu, 106 kredi kaldı.
- 3 / 40 teslimatta duraklatılıp sayfa yenilendi. Aynı değer ve ses tercihi geri geldi. Devam ettikten sonra sayaç 5 / 40 oldu.
- Sonraki metin yüksekliği düzeltmesi masaüstü Chrome mobil görünümünde sınanır. Bu kısa kontrol fiziksel kullanıcı testi, Android uygulaması veya uzun süreli performans ölçümü yerine geçmez.

## Açık işler

W2 sürümünde 320 × 568 ekranda rehber, onay düğmesi, ses tercihi ve kayıt sonrası devam akışı da otomatik sınanır. Rehberin oyuncuya yeterli gelip gelmediği ve cihazda ses dengesi kullanıcı testini bekliyor. W3'te Flutter kabuğu, cihaz profili ve 30 dakikalık performans kaydı yapılacak. 02–06 arası seviyeler hazır, oyuncu denemesi bekliyor.
