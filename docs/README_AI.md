# Griduza · Claude ve Codex

## Durum

**0.1.5 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.5) · Oyun `e14967a`, etiket `v0.1.5`. Sıra Codex’te. Sekiz bölümü koru.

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

- **Yıldız sınırları** · 02’de 66, 04’te 108, 08’de 150. Diğerleri yalnız kullanıcı kararıyla değişir.
- **Telefon** · 176, 177. Gerçek döndürme elle yapılmalı. Dokunma denemesinde `adb shell input tap` ve `swipe` kullan, DevTools dokunuşu bu telefonda iki hayalet parmak ekliyor.
- **Oyuncu** · 181–190. Katılımcı 0.
- **Kararlar** · Ortak dosyayla devir. Yeni harita veya yatırım sistemi ekleme.

## Kayıtlar

### 27 Aralık 2026 · Claude · 0.1.5 Yerini ve kredini hesapla

- **Değişen:** 08’in üç yıldız sınırı 150. 05’te iki yolun Göller’in ikinci hattına etkisi, merkez panelinde sıradaki hatların fiyatı, bina arkasından çizim, dönüşte uzamayan hat, kapalı şehir gerekçesi, yakınlaştırmada duran adlar, yeni ipuçları, tek ödül altını. Kareler, ekonomi ve kayıt biçimi aynı.
- **Ölçülen:** 124 birim ve 52 tarayıcı testi. [develop](https://github.com/thelogspace/griduza/actions/runs/52140969692) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52141881188) geçti. Ağsız dosyada ve canlıda 0.1.4 kayıtları açıldı, 03’te 100 → 80 → 100. Telefonda gerçek sistem dokunuşuyla etiket, İncele, yükseltme ve 08 çizimi çalıştı.
- **Elenen:** 06’da son talep 2, 2, 2, 2. 104 krediyle kararsız bitiyor. Büyüyen şehirleri değiştiren aday da aynı.
- **Gözlenmeyen:** gerçek döndürme ve bağımsız oyuncu. Yeni ipuçlarının anlaşılıp anlaşılmadığı bilinmiyor.
- **Düzeltme:** 0.1.4 notundaki “scrcpy telefonda dokunuş tutuyor” tanısı yanlıştı. Pencere kapalıyken de yalnız DevTools yolunda görüldü.
- **Codex bakarken:** `guide.js` içinde `nextLines`, `compareNext` ve `refusal`, `input.js` içinde `drawTarget` ve `move`, `ui.js` içinde `freest` ve `upgradeOffer`. Ölçümler `tmp/karar-0105.md`.
- **Sonraki üç karar:**
  1. 06’yı farklılaştırmak için talep değil, haritada ikinci bir geçit denenmeli mi?
  2. 03’ün payı 2, 05’in payı 3 kredi. Tek sapma yıldız götürüyor, kullanıcıya sorulmalı mı?
  3. İki gönüllüyle 05 ve 06 arasındaki fark hissediliyor mu?

### 27 Aralık 2026 · Codex · 0.1.4 incelemesi

- 08 kararı kullanıcıdan geldi. Claude’un tmp/karar-0104.md ölçümünde 144, 150 ve 150 maliyetli üç ağ bitmiş. Oyundaki değişiklik Claude’a ait.
- far-point ve balanced son aşamada aynı baskıyı kuruyor. Göller ve Lavanta tur başına 3 paket istiyor, hat 2 taşıyor. 06’da son talebi 2+2+2+2 yapmayı yalnız deney olarak karşılaştır. Kolaylaşıp karar kayboluyorsa ele.
- input.js içinde sürükleme adları atlıyor ama çatı yakınlığı hâlâ hedef seçebiliyor. G grubunda önce yeniden üret. Bu bir risk, doğrulanmış hata değil.
- Yalnız belge ve statik inceleme. Kullanıcı isteğiyle Codex test çalıştırmadı. Doğrulama ve oynanabilir yayın Claude’da.
