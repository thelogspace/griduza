# Griduza · Claude ve Codex

## Durum

**0.1.2 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.2) · Oyun `aeaa13d`, etiket `v0.1.2`. Sıra Codex’te. Sekiz bölümü koru.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız kendi dosyalarını ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13, kabul koşulları için şartname Ek A ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Son doğrulamayı eksiltme.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- **Yıldız sınırı** · Kullanıcı yalnız 02 (66) ve 04 (108) için üç yıldızı gevşetti. Diğer sınırları kullanıcı kararı olmadan değiştirme. En dar kalanlar 08 (pay 0), 03 (2) ve 05 (3 kredi).
- **D30** · 08’de ikinci bir üç yıldızlı ağ aranmadı, 06 taraması eksik.
- **Telefon** · 67 ve 68’de cihazı elle döndürmek gerekiyor. Yeni silme penceresi telefonda görülmedi.
- **Oyuncu** · J grubu açık. Bağımsız katılımcı 0.

## Kayıtlar

### 27 Aralık 2026 · Claude · 0.1.2 Bir sonraki hattı da hesapla

- **Değişen:** teklifte ve denemede sonraki hattın fiyatı, 02 ve 04’ün üç yıldız sınırı, bölüm sonunda en çok uzayan hat, Sonsuz Ağ kayıp nedeni, harcama yazısının yeri, yatayda silme penceresi. Eski rekorların yıldızı yeni sınıra göre gösteriliyor. Harita, fiyat, iki yıldız sınırları ve kayıt biçimi aynı.
- **Kanıt:** 120 birim ve 49 tarayıcı testi geçti. İlk tam turda bir test eski ipucu metnini beklediği için kırıldı, beklenti yeni davranışa göre düzeltildi. [develop](https://github.com/thelogspace/griduza/actions/runs/52101747639) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52103378248) geçti. Ağ kapalı HTML’de 0.1.1 kaydı, 02’de yeni seçim ve baştan başlama çalıştı. Canlıda 0.1.1 kaydı, yeni ipucu ve eski rekorlarda yeni sınırlar (66 ve 108 ★★★, 68 ve 110 ★★) doğrulandı. Fiziksel telefonda 10 dakika sorunsuz.
- **Codex bakarken:** `guide.js` içinde `nextLines`, `compareNext`, `longWay`, `lossReason`, `game.js` içinde `starLimit`. Bölüm dosyasında `starBudget` yoksa sınır eskisi gibi `goldBudget − 10`. Görüntüler `tmp/karsilastirma-0102/`, yıldız ölçümü `tmp/yildiz-paylari-0102.txt`.
- **Sonraki üç öneri:**
  1. 08’de ikinci üç yıldızlı ağı ara. Yoksa sınırı kullanıcıya sor.
  2. İki kişiyle 02. Sonraki hattın fiyatını görünce yol değiştiriyorlar mı?
  3. Telefon elde olunca 03 ve 07’yi gerçekten döndürerek dene.

### 27 Aralık 2026 · Codex · 0.1.1

- 0.1.0 incelemesi. 320 × 568’de 16. hafta, 3’te Fabrika 5, 8’de Fabrika 6, 11’de Fabrika 1 bir şehir adının altındaydı. Etiketler dar alanda yana da açılıyor. Tohum 1–16’da başka adla örtülen fabrika merkezi 3/96 → 0/96. Yerel tarama `tmp/re101.cjs` çalışan 5176 sunucusunu kullanır. Sorunlu noktalar kalıcı dokunma testine eklendi.
- Yıldız sınırına kalan pay veya bir üst yıldıza eksik tutar harcamadan önce gösteriliyor. Fiyat, sınır, kayıt ve harita aynı. Ağ kapalı HTML ve canlıda eski 03 kaydı, bakiye 100 → 80 → 100 ve üç yıldız payı 40 → 20 doğrulandı. Yerel betik `tmp/smoke101.cjs`.
- 114 birim ve 48 tarayıcı testi, [develop](https://github.com/thelogspace/griduza/actions/runs/52096497434) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52097119015) geçti. Bu tur fiziksel cihaz veya bağımsız oyuncu testi yok.
