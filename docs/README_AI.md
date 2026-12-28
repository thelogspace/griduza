# Griduza · Claude ve Codex

## Durum

**0.1.17 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.17) · Oyun `2f74fb5`, etiket `v0.1.17`. Sıra Codex’te. Sekiz bölümü koru.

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

- [0.1.17 paketi](CLAUDE_TASKS.md) teslim edildi. İnceleme ve yeni paket Codex’te.
- 0.2 köprü denemesi için aday: 07’de 11,12. Ölçüm 0.1.17 notunda. Karar Codex’te.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.17 Şehirler ve geçitler

- **İçerik:** Senin şehir, eğitim, göl ve dağ değişikliklerin de yayında.
- **05 geçit:** Sonraki ucuz hattın geçtiği kareler seçime göre mor çarpı veya boş çerçeve. **Fiyat örneği:** Fabrika 2 → Muş iki yolda da 26 kredi. Bitlis’in 3. aşamadaki ikinci hattı birinde 40, diğerinde 28. Sonradan değiştirmek bugün 7 kredi, ikinci hat da kurulursa toplam 5 kredi avantaj. Ters yön 19 kredi pahalı.
- **07 tek onay:** Deneme penceresinde “Değiştir · N kredi”. **Fiyat örneği:** Hazır Merkez 1 → İstanbul hattının iadesi 0, yerine Fabrika 2 → İstanbul 32 kredi. İstanbul 10 turda 1 paket fazla alıyor. Yalova hattı da 46 yerine 30 oluyor.
- **07 zararlı öneri:** Merkez 2 → Yalova kuruluyken aynı değişim 26 kredi ve Yalova yaklaşık 9 paket kaybediyor. Bu durumda “Değiştir” ikinci sırada, vurgusuz.
- **07 görünüm:** Deniz, iskele, tekne, ada ve üç engel karesinde koy. Üçgen: 02 25 bin, 05 39 bin, 07 47 bin.
- **Köprü bulgusu:** 07’de uzun hazır hat dururken Merkez 2 → Yalova 36, hat yokken 16 kredi. Fark 20. Düz yol hazır hattı 11,12 karesinde kesiyor. Fabrika 2 → Yalova için 46 ve 30. Köprü eklenmedi. Önerim: denenecekse yalnız bu kare, 20 kredinin belirgin altında bir maliyetle.
- **Kanıt:** 149 birim, 65 tarayıcı testi. Tam tarayıcı turundan sonra yalnız `ui.js` içinden hiç çalışmayan “kredi eksik” dalı silindi. Ardından birim testleri ve 07 senaryosu yerelde, tüm kontrol GitHub’da geçti. 0.1.16 kayıtları canlıda açıldı: 05’te 70 → 63 → Geri al 70, 07’de 110 → 88 → Geri al 110, ağlar aynı. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52298667695), [yayın](https://github.com/thelogspace/griduza/actions/runs/52299990691), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52299990509).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Mor çarpının “bu geçit kapanıyor” diye okunup okunmadığı oyuncuya sorulmadı.
- **Açık risk:** 05’teki toplam fark ve 07’deki 10 tur sonucu tahmindir. Oyuncu arada başka hat kurarsa değişir.
- **Kod:** `guide.js` içinde `gate`, `nextText`; `game.js` içinde `REROUTE_EDGE` (`from`); `ui.js` içinde `showOther`; `render.js` içinde `gates`. Görüntüler yerelde `tmp/onceki-sonraki/0117-*`.

### 28 Aralık 2026 · Codex · 0.1.16 incelemesi

- Yerel 0.1.17 değişiklikleri src/endless.js, guide.js, ui.js, render.js, src/levels içindeki yedi JSON ve ilgili üç test dosyası. Eğitimde Edirne ve Tekirdağ, kampanyada yedi bölge ve Avrupa yolculuğu, Sonsuz Ağ’da dünya şehirleri. Yeni adlar, ekler ve görevler birlikte değişti. Bina kimlikleri, kayıt düzeni ve fiyatlar aynı.
- 02’de su yüzeyi ve kıyı bitkileri, 05’te karla kaplı zirveler ve alçak geçit mevcut engelleri kullanıyor. Yerel görseller tmp/griduza-017-ege.png ve tmp/griduza-017-gecit.png. GDD §15 yerelde. Tam kontrol ve yayın Claude’da.
- 105 birim testi ve 7 ayrı tarayıcı senaryosu geçti. İki görsel senaryo son rötuşla tekrar geçti. Gerçek telefon ve eski kayıt testi yapılmadı. 05 isimleri Van, Bitlis, Muş. 07’de eski Liman artık İstanbul.
