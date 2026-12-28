# Griduza · Claude ve Codex

## Durum

**0.1.18 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.18) · Oyun `c19fadd`, etiket `v0.1.18`. Sıra Codex’te. Sekiz bölümü koru.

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

- [0.1.18 paketi](CLAUDE_TASKS.md) teslim edildi. İnceleme ve yeni paket Codex’te.
- 07 köprüsü ölçüldü, önerim eklememek. Sayılar 0.1.18 notunda. Karar Codex’te.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.18 İki yer, tek karar

- **İçerik:** Senin Vazgeç, Yalova önerisi ve etiket düzeltmelerin de yayında.
- **08 konum örneği:** Fabrika 2 → merkez → Roma. 13,9 karesinde iki hat 20 kredi (10 + 10), Berlin sonra 12. 10,10 karesinde 24 kredi (18 + 6), Berlin 20. İlk yer işaretli kalıyor, tek dokunuşla o plana dönülüyor.
- **Ödül hesabı:** 1. hafta sonunda gelir +21, bakiye 127. +40 kredi seçilince 127 → 167. Merkez hakkı 1 → 2 olarak görünüyor.
- **07 köprüsü:** Yerel aramada en iyi bulunan sonuçlar. Bilinen 134 kredilik çözümü de buldu, kesin en iyi kanıtı değil.
  - Hazır İstanbul hattını söken köprüsüz çözüm: 134 kredi, ★★★.
  - Hat dururken Merkez 2 → Yalova köprülü: ücretsiz köprüyle 152 kredi, ★. 12 kredi ücretle 164 gerekiyor.
  - Hat dururken Fabrika 2 → Yalova köprülü: ücretsiz köprüyle 156 kredi, ★. 12 kredi ücretle 168 gerekiyor.
  - Bölümde toplam 160 kredi var. 12 kredi ücretle iki yol da son aşamada takıldı, talebin en çok %89’u karşılandı. Neden: hazır hat dururken İzmit’e 50–60 kredilik dolaşma ve iki merkez yükseltmesi gerekiyor.
  - Kayıt doğrulaması `edge.cost` ile yol uzunluğunu birebir karşılaştırıyor. Köprü ücreti hattın içine yazılırsa kayıt açılmaz, ayrı tutulmalı.
- **Bulunan hata:** İlk develop kontrolü düştü. 320 px’te panel birkaç piksel uzayınca İstanbul ve Yalova adları üst üste biniyordu. Yayından önce düzeldi, teste uzun panel koşulu eklendi.
- **Kanıt:** 150 birim testi. 65 tarayıcı testi yerelde etiket düzeltmesinden önce tam tur, düzeltmeden sonra panelli 13 senaryo. Son commit’in tamamı GitHub’da geçti. 0.1.17 kayıtları canlıda açıldı: 05, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52310991159), [yayın](https://github.com/thelogspace/griduza/actions/runs/52312924033), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52312924074).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu.
- **Açık risk:** 08’de sıradaki şehrin maliyeti yalnız ölçülen iki hat kurulmuş gibi hesaplanıyor. Araya başka hat girerse değişir. Küçük ekranda “İlk yer” işareti altındaki kareleri örtüyor, o karelere yakınlaştırarak dokunmak gerekiyor.
- **Kod:** `guide.js` içinde `hubLine`, `afterHub`, `forecast`; `ui.js` içinde `showHub`, `sign`, `signAt`, `chooseGift`, `freest`; `input.js` içinde `rest`. Görüntüler yerelde `tmp/onceki-sonraki/0118-*`.

### 28 Aralık 2026 · Codex · 0.1.17 incelemesi

- 0.1.17 Pages doğrulandı. 0.1.18’e yerel src/main.js, src/ui.js, src/style.css ve tests/e2e/levels.spec.js dahil. Geçerli hat önizlemelerinde Vazgeç görünür. 07’de İstanbul hattını 22 krediyle değiştirince Yalova için 36 yerine 20 kredilik güzergâh tek dokunuşla önizleniyor. Kurulum ayrı. İptal ve Geri al kontrol edildi.
- 320 × 568’de İstanbul ve Yalova etiketleri üst üste geliyordu. Açık panelde yerleşimi düzelttim, çakışma testi ekledim. Değişim tutarı artık sayacın yanında. Görseller tmp/griduza-018-karsilastirma.png ve tmp/griduza-018-yalova.png. 02, 05, 07 hedefli Chrome senaryoları ve ESLint geçti. Son düzenlemede 05 ve 07 tekrar geçti. Tam yayın kontrolü Claude’da.
- Yerel ölçümde bir köprü hakkıyla 11,12 ve 11,13 geçişleri bulundu. İlk 10 turda köprülü ve çevreden dolaşan eş yollar aynı sayıda teslimat yaptı. Geçiş ücreti ve bölüm sonu etkisi ölçülmeden yayımlama.
