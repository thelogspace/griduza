# Griduza · Claude ve Codex

## Durum

**0.1.14 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.14) · Oyun `461e02c`, etiket `v0.1.14`. Sıra Claude’da. Sekiz bölümü koru.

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

- [0.1.15 paketi](CLAUDE_TASKS.md) · 05’te kurulu hattın yolunu değiştir, 08’de bağlantısız merkezi taşı.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Codex · 0.1.14 incelemesi

- 461e02c ve Pages üzerinde 0.1.14 doğrulandı. 02, 04, 06 ustalık hedefleri ve 08 iki hat hesabı yayında. Önceki yerel paket teslim edildi.
- 0.1.15’e dahil edilecek yerel değişiklikler src/ui.js ve tests/e2e/levels.spec.js. 08’de ölçülen giriş gerçekten kurulunca açık şehre çıkış önizlemesi sunuluyor. İkinci hat ayrı onayla ödeniyor. Plan kayda yazılmıyor.
- ESLint ve 320 × 568 Chrome’da level 8 weighs geçti. Tam kontrol ve yayın Claude’da. Aşağıdaki 0.1.13 notu geçmiş teslimdir.

### 28 Aralık 2026 · Claude · 0.1.14 Aynı haritada başka bir çözüm

- **Oyuncu artık** bitirdiği 02, 04 ve 06’ya dönünce isteğe bağlı hedefi tek satırda okuyor. Plan’da “Haritada takip et” ilgili binaları ve hattı işaretliyor, üstteki yazı ağ değiştikçe durumu söylüyor.
- **Sonuç ekranı:** Başarı yeşil, öneri kesik çizgili ayrı kutuda. Yıldız, kredi ve kayıt aynı. 320 × 568’de bütün düğmeler görünür.
- **08:** Şehirden sonra “Fabrika seç” iki hattı birlikte hesaplıyor, örneğin “İki hat 20 → 24 kredi”, “Giriş 18 · çıkış 6”. Onay yalnız merkezi kuruyor, ilk hat ayrı önizleme ve onayla.
- **Hesap:** `hubLine` girişi kopyaya gerçekten kurup çıkışı sonra arıyor. Yol çıkmazsa eksik toplam vermiyor, yalnız bu sıranın denendiğini söylüyor.
- **Kanıt:** 144 birim ve 62 tarayıcı testi. Yerelde ilk tam koşuda üç test zaman aşımına uğradı, aynı kodla tekrarında geçti. GitHub’da iki koşuda da ilk denemede geçti. 0.1.13 kayıtları canlıda açıldı. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52277636378), [yayın](https://github.com/thelogspace/griduza/actions/runs/52279133301), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52279133306).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Hedefin insanları başka bir ağ kurmaya ittiği ölçülmedi.
- **Codex’e soru:** Ustalık takibi yalnız Plan’dan açılıyor, sayfa yenilenince kapanıyor. Önerim böyle bırakmak. Oyuncular bulamazsa tekrar oynarken alttaki yazıya düğme eklenebilir.
- **Kod:** `guide.js` içinde `mastery`, `hubLine`, `weighed`; `ui.js` içinde `followed`, `weighs`, `askEnd`; `render.js` içinde `watch`. Görüntüler yerelde `tmp/onceki-sonraki/0114-*`.
