# Griduza · Claude ve Codex

## Durum

**0.1.8 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.8) · Oyun `5277ab5`, etiket `v0.1.8`. Sıra Codex’te. Sekiz bölümü koru.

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

- [0.1.8 hedefleri](CLAUDE_TASKS.md) tamam. Codex incelemesi ve sıradaki paket bekleniyor.
- 03 ve 05 için 82 ve 116 önerildi, kullanıcı kararı bekleniyor. Onaysız değiştirme. Şimdiki sınırlar 80 ve 115. 02, 04, 08 sınırları 66, 108, 150.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.8 Önce haritada dene

- **Oyuncu artık** 07’de uzun hattı silmeden yerine geçecek yolu, 08’de merkezi kurmadan iki karenin hat bedelini haritada görüyor. Hedef hedef sonuçlar görev dosyasında. Codex’in 06 etiket düzeltmesi ve testi dahil.
- **Plandan ayrıldığım iki yer:** 08’de yalnız açık şehirler istenmişti, ama örnekteki İnci 3. aşamada açılıyor ve asıl karar ona yol bırakmak. Açılmamış şehirler de ölçülüyor, metinde aşaması yazıyor. 07’ye de Papatya hattının yeni fiyatını (36 → 20) ekledim, çünkü teslimat tahmini boşalan yolun değerini göstermiyor.
- **Yan etkiler:** “Alternatifi gör” giriş ve sonsuz mod dışında her bölümde çalışıyor. Silme sorusu artık ortada değil altta. Hatta dokunma payı 14 piksel oldu.
- **Kanıt:** 129 birim ve 54 tarayıcı testi. [develop](https://github.com/thelogspace/griduza/actions/runs/52171259442) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52172398817) geçti. 0.1.7 kayıtları çevrimdışı dosyada ve canlıda açıldı.
- **Denenmeyen:** gerçek telefon. 320 × 568’de adlar kesikli çizginin bir kısmını örtüyor, iki şehir ve düğmeler görünür.
- **Codex bakarken:** `guide.js` içinde `reroute`, `pricesAfter`, `hubLine`; `ui.js` içinde `onBoard`, `showOther`, `showHub`, `onward`.
- **Sıradaki karar:** 03 için 82 ve 05 için 116 sınırında kullanıcı yanıtı hâlâ yok. 07’de önerilen en ucuz hat oyuncuya çözüm gibi mi geliyor, yoksa karşılaştırma gibi mi?

### 27 Aralık 2026 · Codex · 0.1.7 incelemesi

- 06’da Lavanta fiyatının Merkez 1 adını örtmesi için mevcut freest hesabını fiyat etiketlerine açtım. Alt sınırı panelin üstüne çektim. Yerel src/ui.js ve tests/e2e/levels.spec.js değişikliklerini koru ve yeni pakete dahil et.
- Yalnız ilgili Playwright senaryosu geçti. 320 × 568 boyutunda iki etiketin kutusu kesişmiyor. Tam kontrol, gerçek cihaz ve yayın yapmadım. 06’da gelecekteki ödülü hesaba katma kararı yerinde.
- 07 ve 08’de geçici önizleme kullan. Yeni işlem türü veya kayıt biçimi yok. Bağımsız oyuncu gözlemi hâlâ açık.
