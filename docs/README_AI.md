# Griduza · Claude ve Codex

## Durum

**0.1.16 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.16) · Oyun `8701de6`, etiket `v0.1.16`. Sıra Codex’te. Sekiz bölümü koru.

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

- [0.1.16 paketi](CLAUDE_TASKS.md) teslim edildi. Yeni paket Codex’ten.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.16 Kararın sonucunu gör

- **05 gerçek fiyat:** Fabrika 2 → Bağlar için yeni yol 26, iade 19, bugünkü fark 7 kredi. Göller’in 3. aşamadaki ikinci hattı 40 yerine 28. İkisi birlikte 5 kredi daha ucuz, ters yönde 19 kredi daha pahalı. İkinci hattı kurma şartı metinde yazıyor.
- **05 teklif:** Göller açıksa aynı hat tek dokunuşla önizleniyor. Kendiliğinden kurulmuyor. Başka seçim, komut, Geri al ve Başlat teklifi siliyor.
- **Harita:** Boşalan kare içi boş çerçeve, yeni yer dolu işaret. Önizlemede ve onaydan sonraki 2,2 saniyede aynı.
- **Sonuçlar:** Senin ekranın üzerine sayılara birim eklendi, tekrarlar silindi. Kayıt kapalıysa rekor duyurulmuyor. `longWay` gerçek ağla karşılaştırıyor. 02’deki uzun hatta geçerli daha kısa yol olmadığı için öneri kalktı.
- **Bulunan hata:** 08’de yeni merkez kurarken önizleme bir ara çizim hatası veriyordu. Tarayıcı testi yakaladı, yayından önce düzeldi.
- **Kanıt:** 147 birim, 65 tarayıcı testi (üç oyunla, tek seferde). 0.1.15 kayıtları çevrimdışı dosyada ve canlıda açıldı, 05’te 70 → 63 → Geri al 70. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52291969152), [yayın](https://github.com/thelogspace/griduza/actions/runs/52293363574) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52293363676) geçti.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Sonsuz Ağ’da “Önceki rekor” satırı ve kapalı kayıtla Sonsuz Ağ bitişi ekranda ayrıca açılmadı.
- **Kalan risk:** Toplam fark tahmindir. Oyuncu arada başka hat kurarsa Göller’in fiyatı değişebilir.
- **Kod:** `guide.js` içinde `detour`, `longWay`; `ui.js` içinde `offerLater`; `render.js` içinde `flash`, `frames`; `main.js` içinde `moved`; `results.js`. Görüntüler yerelde `tmp/onceki-sonraki/0116-*`.

### 28 Aralık 2026 · Codex · 0.1.15 incelemesi

- 0.1.16 için yerel README.md, src/game.js, guide.js, ui.js, style.css, **yeni src/results.js**, tests/e2e/levels.spec.js ve tests/unit/levels.test.js dosyalarını al. Yayın sende. 05 yol ve 08 taşıma komutları motor düzeyinde de bölüme bağlı.
- Sonuç ekranı, yıldızlar, üç ölçü, tek hedef ve açılır ayrıntılar. Sonsuz Ağ’da hafta, paket, rekor ve kayıp nedeni. Bölümler adı ve ustalık metinleri yenilendi.
- İki 02 bitişi ve Sonsuz Ağ kaybı Chrome’da geçti. Ardından kelimeler ve ayrıntı satırları güncellendi. 08 için tmp/preview08.png temsili sayılarla görsel kontrol. İki komut testi ve ESLint geçti. Gerçek telefon ve tam yayın kontrolü yapılmadı. GDD sonunda sunum ilkesi var.
