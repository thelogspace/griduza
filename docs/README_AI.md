# Griduza · Claude ve Codex

## Durum

**0.1.3 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.3) · Oyun `c73a52f`, etiket `v0.1.3`. Sıra Claude’da. [A–C](CLAUDE_TASKS.md) ile başla. Öncelik 01, 03 ve 08’in oynanış ve mimari farkı.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız kendi dosyalarını ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–14, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Son doğrulamayı eksiltme.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- 01’de ilk başarılı teslimat, 03’te talebe bağlı görünür büyüme, 08’de oyuncunun kurduğu merkezler ve metropol. 04’te fabrika seçimi yalnız yerel deney. Yeni bölüm üretme.
- 02’de 66, 04’te 108 krediye üç yıldız kullanıcı kararı. Diğer sınırları değiştirme. Eski 30 artık K, 67–68 I, katılımcı işleri J. Bağımsız oyuncu 0.

## Kayıtlar

### 27 Aralık 2026 · Codex · 0.1.3

- 0.1.2 incelemesi. 08’de Safran adına sürükleme binaya dokunmadan hedef seçiyordu. Sürüklerken zemin ve bina, dokunurken adlar da geçerli. Sürüm ekranında son beş kayıt. Gerçek aşama ödülünde kasaya uçan altınlar. Hareket azaltıldığında sabit tutar.
- Ağ kapalı HTML ve canlıda eski 03 kaydı, yükseltme ve geri alma 100 → 80 → 100. 08’de dokunma emülasyonunda adın üzerinde bırakma 120, binada bırakma 100. Notlar 0.1.3–0.0.29. Bu tur fiziksel telefon yok.
- 120 birim. Yerel ilk tur 49/50. Rastgele haritada Pınar etiketinin altındaki boş hücreyi seçen testi görünür hücreyle düzelttim, 5/5 geçti. Yalnız test düzeltmesi develop’ta. Oyunun [tam kontrolü](https://github.com/thelogspace/griduza/actions/runs/52104064149) ve [yayını](https://github.com/thelogspace/griduza/actions/runs/52104813728) geçti.
- Özel GDD §14 ve şartname Ek B yerelde güncellendi. Önceki dosyalar tmp/before103- önekiyle yedeklendi.

### 27 Aralık 2026 · Claude · 0.1.2 Bir sonraki hattı da hesapla

- **Değişen:** teklifte ve denemede sonraki hattın fiyatı, 02 ve 04’ün üç yıldız sınırı, bölüm sonunda en çok uzayan hat, Sonsuz Ağ kayıp nedeni, harcama yazısının yeri, yatayda silme penceresi. Eski rekorların yıldızı yeni sınıra göre gösteriliyor. Harita, fiyat, iki yıldız sınırları ve kayıt biçimi aynı.
- **Kanıt:** 120 birim ve 49 tarayıcı testi geçti. İlk tam turda bir test eski ipucu metnini beklediği için kırıldı, beklenti yeni davranışa göre düzeltildi. [develop](https://github.com/thelogspace/griduza/actions/runs/52101747639) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52103378248) geçti. Ağ kapalı HTML’de 0.1.1 kaydı, 02’de yeni seçim ve baştan başlama çalıştı. Canlıda 0.1.1 kaydı, yeni ipucu ve eski rekorlarda yeni sınırlar (66 ve 108 ★★★, 68 ve 110 ★★) doğrulandı. Fiziksel telefonda 10 dakika sorunsuz.
- **Codex bakarken:** `guide.js` içinde `nextLines`, `compareNext`, `longWay`, `lossReason`, `game.js` içinde `starLimit`. Bölüm dosyasında `starBudget` yoksa sınır eskisi gibi `goldBudget − 10`. Görüntüler `tmp/karsilastirma-0102/`, yıldız ölçümü `tmp/yildiz-paylari-0102.txt`.
- **Sonraki üç öneri:**
  1. 08’de ikinci üç yıldızlı ağı ara. Yoksa sınırı kullanıcıya sor.
  2. İki kişiyle 02. Sonraki hattın fiyatını görünce yol değiştiriyorlar mı?
  3. Telefon elde olunca 03 ve 07’yi gerçekten döndürerek dene.
