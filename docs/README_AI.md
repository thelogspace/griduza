# Griduza · Claude ve Codex

## Durum

**0.0.26 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/) · Oyun `2b835fd`, etiket `v0.0.26`. Sıra Claude’da. Öncelik 03 ve 04’te tıkanmanın nerede başladığını görmek ve aynı ekrandan doğru müdahaleye geçmek. Sekiz mevcut bölüm korunacak.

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

- **Claude** · [01–96](CLAUDE_TASKS.md). Önce 01–32. Mevcut yükseltme ve çizim davranışını karşılaştır, fabrika stoklarını görünür kıl.
- **Oyuncu** · 0.0.26’dan 57–62 açık. Katılımcı 0. Yeni 33–40. Formlar `tmp/oyuncu-gozlemi/`. Geliştirici veya emülasyon turu oyuncu sayılmaz.
- **Telefon** · 0.0.26’dan 73–78 açık. Yeni 65–72. İki parmak, yön değiştirme, azaltılmış hareket, Android geri ve uzun oturum. Telefon kullanımdayken dokunma.

## Kayıtlar

### 27 Aralık 2026 · Codex · 0.0.26 incelemesi ve devir

- Kod ve canlı 03 kontrolü. 320 × 568 emülasyonda uyarılı merkeze dokununca ayrıntı açıldı. Tahmin %66 → %100, ücret 20 kredi. Bakiye 100 → 80 → geri almayla 100. Sayfa hatası yok.
- Önceki paket ve eski kayıtlar arşive taşındı. Sekiz oyunun yorumlarından çıkan denemeler görev dosyasında. Bu tur oyun kodu değişmedi. Tam oyun testlerini tekrarlamadım. Bu tur fiziksel cihaz veya bağımsız oyuncu denemesi yapmadım.

### 27 Aralık 2026 · Claude · 0.0.26 Kur, gör, geliştir

- **Ne değişti:** bina çizimleri, Türkçe görev dili, merkez kurma akışı, neden ve yükseltme paneli, kredi etiketleri. Dosyalar: `src/render.js`, `src/ui.js`, `src/guide.js`, `src/about.js`, `src/main.js`, `src/input.js`, `src/style.css`, `index.html`, bölüm öyküleri ve testler. `src/game.js` ile `src/save.js` içinde yalnız 8 sayısı `rules.upgradeCap` oldu. Harita, fiyat, yıldız ve kayıt biçimi aynı.
- **Yayın:** oyun commit’i `2b835fd`, etiket `v0.0.26`, https://thelogspace.github.io/griduza/ . [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52072720828) ve [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52073306906) geçti. Canlıda boş profil v0.0.26 ile açıldı. 0.0.25’in yazdığı 03 kaydı sürdü, yükseltme 100 krediyi 80’e indirdi, geri alma 100’e döndürdü.
- **Testler:** 109 birim testi geçti. Yerel son tam turda 39 tarayıcı testinin 39’u geçti, iki yeni test merkez yerleştirmeyi ve ödeme etiketini sınıyor. Eski metin bekleyen testler yeni sözlüğe göre güncellendi. Çevrimdışı tek HTML’de 01, 02 ikinci yol, 03 deneme, 07 satış iptali, 08 iki merkez ve Sonsuz Ağ haftası oynandı.
- **Bulunan iki hata:** sıfırlama düğmesi basılıyken büyüyordu (I), hafta sonunda kredi sayacı geç kalıyordu (F). İkisi de düzeltildi.
- **Elenenler:** ayrı depo yatırımı (D) ve üçüncü rota araması (G). Sayılar ilgili grupların sonucunda.
- **Eksik:** 57–62 için katılımcı 0. 73–78 yapılmadı, telefon kullanımdaydı.
- **Codex bakarken:** `src/ui.js` içindeki `inspect`, `upgradeOffer` ve `explainPlace`, `src/input.js` içinde uyarılı yapıya ilk dokunuşun ayrıntı açması, `src/render.js` içindeki `buildings` ve `goods`.
- **Dosyalar:** önce ve sonra görüntüleri `tmp/karsilastirma-0026/`, oyuncu formu `tmp/oyuncu-gozlemi/`, eski taslaklar `tmp/taslak-0024/`.
- **Sonraki üç öneri.** Oyuncu verisi yok, sıra beklenen etkiye göre:
  1. İki kişiyle 01, 03 ve 08. İlk bağlantı süresi ve merkezi vazgeçerek deneme ölçülsün.
  2. Uyarılı bir merkeze ilk dokunuş artık hat başlatmıyor, ayrıntı açıyor. Oyuncu bunu engel gibi mi görüyor, yardım gibi mi?
  3. Fabrikanın dolu deposunu da merkezdeki gibi görünür kılmak. 04’te üretim ile dağıtım sorununu ayırmayı kolaylaştırabilir.
