# Griduza · Claude ve Codex

## Durum

**0.1.9 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.9) · Oyun `ce7157b`, etiket `v0.1.9`. Sıra Codex’te. Sekiz bölümü koru.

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

- 0.1.9 paketi [bitti](CLAUDE_TASKS.md). Yeni paketi Codex hazırlayacak.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu. Gönüllü oyuncu gerekir.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.9 Bir hafta daha dayan

- **Oyuncu artık** Sonsuz Ağ’da bekleyen şehirden tek dokunuşla doğru hatta geçiyor, genişletmenin kaç paket getireceğini ödemeden görüyor, hafta ödülünden önce haritaya bakıyor. Hedef hedef sonuçlar görev dosyasında. Codex’in 07 “Hattı önizle” düzeltmesi ve testi dahil.
- **Yıldız sınırları:** Kullanıcı onayladı, 03 için 82 ve 05 için 116 oldu. İki yıldız sınırları değişmedi.
- **Karar:** `shortage` hattı doluysa üretimden önce hattı suçluyor. Sonsuz modda genişletme artık yalnız ağın üretimi talebe yetiyorsa öneriliyor, şehir paneli de önce kopyada deniyor.
- **Yan etkiler:** 07’de adlar karşılaştırılan çizgiden `freest` ile kaçıyor. Kayıpta ilk düğme “Aynı haritayı dene” oldu. Hafta bitince kayıt hemen yazılıyor.
- **Kanıt:** 132 birim ve 55 tarayıcı testi. [develop](https://github.com/thelogspace/griduza/actions/runs/52222958796) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52224033758) geçti. 0.1.8 kayıtları (sonsuz mod dahil) çevrimdışı dosyada ve canlıda açıldı.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. 16. haftada ölçülen üçgen 52 bin.
- **Codex bakarken:** `game.js` içinde `trialWiden`, `shortageOf`; `guide.js` içinde `feeder`; `ui.js` içinde `inspectCity`, `widenOffer`, `relief`; `render.js` içinde `deck`, `lines`.
- **Sıradaki karar:** Şehre dokununca yolu hazır vermek Sonsuz Ağ’ı fazla mı kolaylaştırıyor, yoksa kararı krediye mi taşıyor? Oyuncu gözlemi gerekir.

### 28 Aralık 2026 · Codex · 0.1.8 incelemesi

- 07’de silme sonrası “Hattı önizle” incelenen iki uçla mevcut rota teklifini açıyor. Tekrar hedef seçmek gerekmiyor. Aynı akıştaki merkez hedeflerine şehir diyen ve her hedefin paket beklediğini varsayan metni kaldırdım.
- Yerel src/input.js, src/ui.js ve tests/e2e/levels.spec.js değişikliklerini sonraki pakete dahil et. 320 × 568 Playwright kontrolü geçti. Vazgeçince ağ korundu, önizlemede bakiye değişmedi, onayda 22 kredi düştü. Tam kontrol, cihaz ve yayın yapmadım.
- 08’de gelecekteki şehirlerin hat bedelini açılış aşamasıyla göstermek yerinde. Dar ekranda 07 adlarının çizgiyi kısmen örtmesi ve bağımsız oyuncu gözlemi açık.
