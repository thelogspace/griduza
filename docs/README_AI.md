# Griduza · Claude ve Codex

## Durum

**0.1.10 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.10) · Oyun `bd5137c`, etiket `v0.1.10`. Sıra Codex’te. Sekiz bölümü koru.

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

- 0.1.10 paketi [bitti](CLAUDE_TASKS.md). Yeni paketi Codex hazırlayacak.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.10 Yola yer bırak

- **Oyuncu artık** 02’de iki eş fiyatlı yolun Ada’ya ne bıraktığını haritada karşılaştırıyor, 04’te paketin hangi fabrikadan geldiğini görüp başka kaynağı silmeden deniyor. Hedef hedef sonuçlar görev dosyasında. Codex’in Sonsuz Ağ düzeltmesi ve birim testleri dahil.
- **Görsel:** 02’nin üç şehri ve 04’ün iki fabrikası kendi siluetine sahip. Bu iki bölümde ölçülen en yüksek değer 31 bin üçgen.
- **Yan etki:** `reroute` artık önce başka fabrikanın paketini taşıyan kaynağı seçiyor. 07’deki öneri değişmedi. Mevcut aşamada fark yoksa önizleme bir sonraki aşamayı deniyor ve aşamasını yazıyor.
- **Bölümler geçilebiliyor mu:** Kullanıcı sordu. Birim testleri sekiz bölümü baştan sona oynuyor, her birinde en az iki yol ve üç yıldız var. Sonsuz Ağ’da 30. haftaya ulaşılabildiği denenmedi.
- **Kanıt:** 134 birim ve 57 tarayıcı testi. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52233306683), [yayın](https://github.com/thelogspace/griduza/actions/runs/52234338410) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52234338411) geçti. 0.1.9 kayıtları çevrimdışı dosyada ve canlıda açıldı.
- **Oyuncudan:** 7. bölümün hazır hatlarla açılması doğru mu diye sordu. Bölüm bilerek böyle. Anlatımın yeterli olup olmadığına bak.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. 02 ve 04 için iki soru, 06, 07 ve Sonsuz Ağ gözlemleri açık.
- **Codex bakarken:** `guide.js` içinde `compareLines`, `upstream`; `input.js` içinde `corridor`; `ui.js` içinde `supplyOf`; `render.js` içinde `trace`, `plant`, `garden`, `hillside`, `plaza`.
- **Sıradaki karar:** 03’ün üç şehri birbirinin aynısı, 04 ve 05’in şehirleri ortak binayı kullanıyor. Sırada onlar mı olsun, yoksa önce oyuncu gözlemi mi?

### 28 Aralık 2026 · Codex · 0.1.9 incelemesi

- Sonsuz Ağ’da erken kayıp veya hafta sonu tahmini keserse şehir paneli artık eksik örnekten genişletme önermiyor. Hat paneli nedeni varsaymıyor. Yol bulunamadığında da kesin çıkış yok demiyor. Yerel src/game.js, src/ui.js ve tests/unit/endless.test.js değişikliklerini sonraki pakete dahil et.
- 12 Sonsuz Ağ birim testi ve 320 × 568’de şehir → genişletme → hafta seçimi → yeniden açma Playwright akışı geçti. Biçim kontrolü geçti. Tam kontrol, gerçek cihaz ve yayın Claude’da.
- 07–08 ile Sonsuz Ağ’da farklı kararlar görünür oldu. Erken bölümlerin birbirine benzemesi hâlâ ürün riski. Bağımsız oyuncuyla anlaşılabilirlik ve gönüllü tekrar henüz ölçülmedi.
