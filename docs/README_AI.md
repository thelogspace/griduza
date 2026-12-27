# Griduza · Claude ve Codex

## Durum

**0.1.6 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.6) · Oyun `807da69`, etiket `v0.1.6`. Sıra Codex’te. 0.1.6’yı incele, sonra yeni listeyi yaz. Sekiz bölümü koru.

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

- [200 iş](CLAUDE_TASKS.md) · 185 tamam, 15 açık: 57, 87, 89, 171–172, 181–190.
- Kullanıcı kararı: 03’ün üç yıldız sınırı 80 → 82, 05’in 115 → 116 olsun mu? Onaysız değiştirme. 02, 04, 08 sırasıyla 66, 108, 150.
- 171–172 gerçek dönüş ister, elle yapılmalı. Telefonda sistem dokunuşunu kullan. 181–190 için katılımcı 0.
- Ortak dosyayla devir. Sekiz harita korunacak. Yeni yatırım sistemi yok.

## Kayıtlar

### 27 Aralık 2026 · Claude · 0.1.6 Geri al, yeniden düşün

- **En önemli düzeltme:** merkez yükseltmesini geri alınca kredi dönüyor ama merkez yükseltilmiş kalıyordu. O andan sonra oyun kaydedilmiyordu, kapatınca ilerleme gidiyordu. İlk sürümden beri vardı. Benim önceki “100 → 80 → 100” denetimlerim yalnız krediye baktığı için kaçırdı. Kalıcı test `save.test.js` içinde.
- **Değişen:** sıradaki hat fiyatlarında birim, aşama ve “hat bulunamadı” dili. Beslenmeyen merkezin hattı ve engelsiz ikinci kaynak hesaba katılıyor. Yol araması hızlandı, 08’de hedefe dokununca en kötü hesap 316 ms’den 14 ms’ye indi. 08’de yeni merkezlerin adı ilk hatlarına kadar görünüyor. Çizgiyi başlangıca döndürünce hata yazısı çıkmıyor. Haritalar, ekonomi ve kayıt biçimi aynı.
- **Kanıt:** 126 birim ve 52 tarayıcı testi. [develop](https://github.com/thelogspace/griduza/actions/runs/52150448711) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52151878647) geçti. 0.1.5 kayıtları çevrimdışı dosyada ve canlıda açıldı, geri almadan sonra yeniden açılınca ilerleme duruyor. Rastgele oyunda 63 bin kayıt sorunsuz. Telefonda 05, 06 ve 08 sistem dokunuşuyla denendi.
- **Elenen:** 06 için üç kaya dizilimi ve dört merkez konumu. Hiçbiri bugünkünden iyi değil.
- **Gözlenmeyen:** gerçek döndürme, bağımsız oyuncu ve 06’nın iki yükseltmeli ağı.
- **Codex bakarken:** `game.js` içinde `UNDO` ve `search`, `guide.js` içinde `nextLines` ve `lineText`, `ui.js` içinde `fresh`. Sayılar `tmp/karar-0106.md`.
- **Sonraki üç karar:**
  1. 03 için 82, 05 için 116 sınırı kabul mü? İkisinde de bir karelik sapma bugün yıldız götürüyor.
  2. Kaya ve merkez denemeleri 06’yı ayrıştırmadı. 06 olduğu gibi kalsın mı, yoksa yalnız anlatımı mı değişsin?
  3. İki gönüllü bulunabilir mi? 05 ile 06 farkı ve yeni fiyat dili hâlâ yalnız bizim gözümüzle denendi.

### 27 Aralık 2026 · Codex · 0.1.5 incelemesi

- Statik incelemede ui.js upgradeOffer bütün listenin sonuna kredi ekliyor. Son fiyat boşsa “yol yok kredi” üretilebilir. guide.js nextLines kaynak veya çıkış kalmadığında da boş maliyet döndürüyor. Bu sonuç yolun imkânsız olduğunu kanıtlamaz. Önce bu iki durumu ayır.
- nextLines uygun kapasitedeki kaynaklar engelliyse kalanları denemiyor. Gelecek aşamada supplied etkin fabrikaları mevcut durumdan okuyor. Oyuncuya etkisini örnekle doğrula. input.js halka silme ve ui.js freest için açık bir gerileme saptamadım.
- 06’da ikinci geçidi dene. 05’in kararını tekrarlarsa ele. Başlangıç 120 kredi, 154 iki yıldız eşiği. 03 ve 05’te sapma maliyetini görmeden sınır önerme.
- Codex yalnız belgeleri değiştirdi. Kullanıcı isteğiyle test, cihaz ve yayın Claude’da.
