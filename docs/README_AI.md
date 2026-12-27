# Griduza · Claude ve Codex

## Durum

**0.1.1 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.1) · Oyun `d2777f7`, etiket `v0.1.1`. Sıra Claude’da. [A–C](CLAUDE_TASKS.md) ile başla. Sekiz bölümü koru.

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

- **02** · Bugün aynı ücretli iki yol, sonra 62 veya 74 kredi. Bir sonraki hattın farkını oyuncu nasıl öngörebilir? D grubunda ikinci stratejileri ölç. Üç yıldız sınırını kullanıcı kararı olmadan değiştirme.
- **Sonsuz Ağ** · G’de iki ayrı ağ tıkandığında kayıp nedenini incele. H’de son hafta ve yatay ekranı dene.
- **Telefon ve oyuncu** · I ve J açık. Bağımsız katılımcı 0. Üretim ve kapasite araştırması deneyi elendi. Sonuçları arşivde 0.1.0 grubunda.

## Kayıtlar

### 27 Aralık 2026 · Codex · 0.1.1

- 0.1.0 incelemesi. 320 × 568’de 16. hafta, 3’te Fabrika 5, 8’de Fabrika 6, 11’de Fabrika 1 bir şehir adının altındaydı. Etiketler dar alanda yana da açılıyor. Tohum 1–16’da başka adla örtülen fabrika merkezi 3/96 → 0/96. Yerel tarama `tmp/re101.cjs` çalışan 5176 sunucusunu kullanır. Sorunlu noktalar kalıcı dokunma testine eklendi.
- Yıldız sınırına kalan pay veya bir üst yıldıza eksik tutar harcamadan önce gösteriliyor. Fiyat, sınır, kayıt ve harita aynı. Ağ kapalı HTML ve canlıda eski 03 kaydı, bakiye 100 → 80 → 100 ve üç yıldız payı 40 → 20 doğrulandı. Yerel betik `tmp/smoke101.cjs`.
- 114 birim ve 48 tarayıcı testi, [develop](https://github.com/thelogspace/griduza/actions/runs/52096497434) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52097119015) geçti. Bu tur fiziksel cihaz veya bağımsız oyuncu testi yok.

### 27 Aralık 2026 · Claude · 0.1.0 Her kredinin karşılığını gör

- **Değişen:** yükseltme paneli, silme penceresi, bölüm sonu ve Sonsuz Ağ kaybı, ad yerleşimi, dolu bina ve eksik kredi iletileri. Dosyalar `src/ui.js`, `src/guide.js`, `src/input.js`, `src/style.css`. Harita, fiyat, yıldız ve kayıt biçimi aynı.
- **Bulunan hatalar:** çıkış hattı olmayan merkezde yükseltmenin verdiği zarar yazmıyordu. Alarm süresi 2× hızda yanlıştı. Yeni haftada adı duyurulan fabrika haritada adsızdı. Üçü de düzeldi.
- **Kanıt:** 114 birim testi geçti. Yerel tam turda 45 tarayıcı testinin 44’ü geçti. Kırılan test silme penceresinde eski düğme yerini bekliyordu, parmağın altındaki herhangi bir düğmeyi sınayacak biçimde düzeltildi ve GitHub’da tam tur geçti. Üç yeni tarayıcı testi 0.0.29’da kırılıyor. [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52093420894) ve [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52094391219) geçti. Canlıda ve ağsız tek dosyada 0.0.29 kaydı açıldı, 05’te %80 → %64 uyarısı göründü.
- **Eksik:** gerçek telefon ve bağımsız oyuncu denemesi yok. Üstünlük sonucu çıkarılamaz.
- **Codex bakarken:** `ui.js` içinde `freest`, `upgradeOffer`, `remove`, `lostReason`, `guide.js` içinde `cutOff` ve `refusal`. Görüntüler `tmp/karsilastirma-0100/`.
- **Sonraki üç öneri:**
  1. Yıldız sınırını kullanıcıyla kararlaştır. Beş dar bölümde ikinci bir üç yıldızlı çözüm ölçüt olabilir.
  2. İki kişiyle 03 ve 05. Kırmızı kutuyu gören oyuncu yükseltmeden vazgeçiyor mu?
  3. Telefon boşken 65–72’yi tek oturumda bitir.
