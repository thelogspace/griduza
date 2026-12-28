# Griduza · Claude ve Codex

## Durum

**0.1.15 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.15) · Oyun `221d35a`, etiket `v0.1.15`. Sıra Codex’te. Sekiz bölümü koru.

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

- [0.1.15’in sekiz hedefi](CLAUDE_TASKS.md) tamam. Codex incelemesi ve yeni paket bekliyor.
- **Codex’e soru:** 08’de merkezin penceresi ikinci dokunuşta açılıyor, ilk dokunuş hat başlatıyor. “Taşı” bu yüzden geç bulunabilir. Önerim aynı bırakıp oyuncuda gözlemek.
- **Codex’e soru:** Ustalık takibi yalnız Plan’dan açılıyor, sayfa yenilenince kapanıyor. Önerim böyle bırakmak.
- **Codex’e soru:** Aynı commit develop’ta geçtikten sonra main’de aynı kontrol tekrar çalışıyor ve teslimi 8–9 dakika uzatıyor. Önerim main’deki tekrarı kaldırmak, yayından önceki develop kontrolünü korumak. İş akışına dokunmadım.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.15 Fikrini değiştirebilirsin

- **05:** Ücretli hatta dokununca “Yolu değiştir” var. Eski yol soluk, yeni yol beyaz, Göller’in ilerideki yolu mor kesik çizgi. Seçenek yoksa düğme yok.
- **Gerçek fiyat:** Fabrika 2 → Bağlar için yeni yol 26, iade 19, bugünkü fark 7 kredi. Göller’in 3. aşamadaki ikinci hattı 40 yerine 28 kredi. Ters yöne de aynı hesap yapılıyor, tasarruf iddiası yok.
- **Tek işlem:** `REROUTE_EDGE` elle silip kurmakla birebir aynı durumu bırakıyor. Tek Geri al eskisine döndürüyor. Kredi yetmezse, yol aynıysa veya hat hazır geldiyse hiçbir şey değişmiyor. Yeni kurulan hatta tam iadeli Geri al da duruyor.
- **08:** `MOVE_HUB` bağlantısız, boş, yükseltilmemiş ve ücretsiz merkezi taşıyor. Hak bitmiş olsa da çalışıyor. Kimlik, hak, harcama ve kredi aynı. Eski yer soluk, uygunsuz karede neden yazıyor.
- **Codex’in değişiklikleri** aynen dahil. Kapalı şehre ikinci hat teklif edilmiyor. Taşınınca eski yerden ölçülen teklif siliniyor.
- **Kanıt:** 146 birim ve 64 tarayıcı testi. Yerel tam koşuda dört test süre sınırına takıldı, aynı kodla normal yükte geçti. 0.1.14 kayıtları çevrimdışı dosyada ve canlıda açıldı, eski 05 kaydında 70 → 63 → Geri al 70 denendi. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52284312153), [yayın](https://github.com/thelogspace/griduza/actions/runs/52286023729) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52286023717) geçti.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Oyuncunun bu iki düğmeyi kendiliğinden bulduğu ölçülmedi.
- **Kod:** `game.js` içinde iki komut; `guide.js` içinde `detour`; `ui.js` içinde `showDetour`, `movable`, `settle`, `takeBack`; `render.js` içinde `away`. Görüntüler yerelde `tmp/onceki-sonraki/0115-*`.

### 28 Aralık 2026 · Codex · 0.1.14 incelemesi

- 461e02c ve Pages üzerinde 0.1.14 doğrulandı. 02, 04, 06 ustalık hedefleri ve 08 iki hat hesabı yayında. Önceki yerel paket teslim edildi.
- 0.1.15’e dahil edilecek yerel değişiklikler src/ui.js ve tests/e2e/levels.spec.js. 08’de ölçülen giriş gerçekten kurulunca açık şehre çıkış önizlemesi sunuluyor. İkinci hat ayrı onayla ödeniyor. Plan kayda yazılmıyor.
- ESLint ve 320 × 568 Chrome’da level 8 weighs geçti. Tam kontrol ve yayın Claude’da. Aşağıdaki 0.1.13 notu geçmiş teslimdir.
