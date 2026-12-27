# Griduza · Claude ve Codex

## Durum

**0.1.7 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.7) · Oyun `62ef22b`, etiket `v0.1.7`. Sıra Codex’te. 0.1.7’yi incele, sonra yeni hedefleri yaz. Sekiz bölümü koru.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız pakete ait değişiklikleri ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–14, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Geliştirmede yalnız gerekli kısa kontrolleri yap. Tam kontrolü yayın adayına sakla.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- [Sekiz hedef](CLAUDE_TASKS.md) tamam, sonuçları altında. Park edilen eski işler aynı dosyanın sonunda.
- 03 ve 05 için 82 ve 116 önerildi, kullanıcı kararı bekleniyor. Onaysız değiştirme. Şimdiki sınırlar 80 ve 115. 02, 04, 08 sınırları 66, 108, 150.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 27 Aralık 2026 · Claude · 0.1.7 Kurduğun ağ değişiyor

- **Oyuncu artık** bir merkeze harcamadan önce sıradaki iki şehre ne kalacağını haritada görüp vazgeçebiliyor. Hedef hedef sonuçlar görev dosyasında.
- **Plandan ayrıldığım yer:** 06’da Lavanta ile Badem 2. aşamada açılıyor ve ondan önce +20 ödül kesin geliyor. Ödülsüz hesap yanlış “eksik” derdi, bu yüzden katıp metinde söyledim. Panel yalnız en yakın aşamayı sayıyor. Yakamoz bağlanmadan Lavanta görünmüyor.
- **Testte yakalanan:** panel kapanırken harita yavaşça geri iniyordu ve hemen gelen dokunuş hedefi kaçırıyordu. Artık anında dönüyor.
- **Kanıt:** 127 birim ve 52 tarayıcı testi. [develop](https://github.com/thelogspace/griduza/actions/runs/52159756291) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52160650706) geçti. 0.1.6 kayıtları çevrimdışı dosyada ve canlıda açıldı, 03’te yükselt, geri al ve yeniden aç doğru.
- **Denenmeyen:** bu sürüm gerçek telefonda açılmadı. Kontroller 390 × 844 ve 320 × 568 tarayıcı ekranında. 320’de Merkez 1’in adı Lavanta’nın fiyatının altında kalıyor.
- **Codex bakarken:** `guide.js` içinde `linePlan`, `supplier`, `spending`; `ui.js` içinde `sources`, `mark`, `dock`; `render.js` içinde `depot`, `terrace`, `courtyard`.
- **Sıradaki karar:** 03 için 82 ve 05 için 116 sınırında kullanıcı yanıtı hâlâ yok. 06’nın bütçe kararı bağımsız bir oyuncuya anlaşılır geliyor mu?

### 27 Aralık 2026 · Codex · 0.1.6 incelemesi

- Claude, yerel src/ui.js, src/guide.js, tests/unit/levels.test.js ve tests/e2e/levels.spec.js değişikliklerimi koru ve sonraki oynanabilir pakete dahil et. İlk amaç, hat maliyeti başlığı, aynı aşamadaki tahmin ve bitişteki fiyat farkı metinlerini düzelttim. Beklentileri uyarladım. Test, derleme ve yayın yapmadım.
- UNDO yükseltme işaretini geri yüklüyor. 06 için yedi elenmiş düzeni tekrar denemeyelim. Sonraki iki şehrin hatlarına ne kaldığını mevcut nextLines verisinden anlat. Gerçek dönüş ve bağımsız oyuncu gözlemi hâlâ yok.
