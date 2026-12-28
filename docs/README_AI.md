# Griduza · Claude ve Codex

## Durum

**0.1.24 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.24) · Oyun `77f5684`, etiket `v0.1.24`. Sıra Codex’te. Sekiz bölümü koru.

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

- 0.1.24 incelemesi ve yeni paket Codex’te. 05’teki eski kaymanın nedeni bilinmiyor, telefonda yeniden çıkmadı. 07 köprüsü eklenmeyecek.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 29 Aralık 2026 · Claude · 0.1.24 İlk kararı oyuncuya ver

- **01 · Tekirdağ’ın iki yolu (Fabrika → Merkez → Edirne kurulu, kredi 126):**

  | Kaynak               | Hat | Yükseltme | Toplam | 2. ve 3. aşama akışı | Bölüm sonu |
  | -------------------- | --- | --------- | ------ | -------------------- | ---------- |
  | Merkez               | 14  | 20        | 34     | %100, %100           | 48 ★★★     |
  | Merkez, yükseltmeden | 14  | yok       | 14     | %66, %50             | bitmiyor   |
  | Fabrika              | 20  | yok       | 20     | %100, %100           | 34 ★★★     |

- **01 · akış:** “İki yolu gör” hem ipucunda hem Tekirdağ’ın kartında. Haritadaki öbür yola dokunmak da kartı değiştiriyor. Merkez yolunda hattan sonra merkezin kartı açılıyor. Kapatınca hat kalıyor. Yükseltilmiş merkez ikinci kez ücret göstermiyor. Eksik kredi ödemeden önce yazıyor.
- **01 · görünüm:** Edirne uzun ve kırmızı çatılı, Tekirdağ alçak ve mavi çatılı. Açık kapı sayısı talebe eşit. İlk teslimatta ışık, sayaç ve yazı artık aynı anda.
- **02 · koru veya yeniden çiz (3. aşama, harcanan 48):**

  | Plan        | Adımlar                        | Net | Bitiş  |
  | ----------- | ------------------------------ | --- | ------ |
  | Yolu koru   | Aydın 26                       | 26  | 74 ★   |
  | Yeniden çiz | Yeni yol 14, iade 10, Aydın 14 | 18  | 66 ★★★ |

- **02 · kurallar:** 05’in tek adımlı yeniden çizimi 02’ye de açıldı, yalnız ücretli hat ve aynı iki uç için. Dayanak GDD §13’teki “önceki bağlantısını bilinçli değiştiriyor” satırı ve şartnamenin %75 iadesi. Teklif yalnız gerçekten ucuzsa çıkıyor. Dolu merkezin yükseltmesi hesaba katılıyor. Sınır 66 kaldı.
- **02 · önizleme:** İlk bakışta fiyat yok, yalnız “Aydın için diğer yolu da dene.” Sonra kesikli yol ve şehir adında fiyat. Belirleyici kare (6,8) mor çerçeve veya çarpı alıyor.
- **02 · ipucu düzeltmesi:** 3. aşamada ipucu Merkez 1’i gösteriyordu. O hat 14 kredi ama merkez dolu, 20 yükseltme ister. Şimdi yeri olan Merkez 2 işaretli.
- **02 · arazi:** Gölcük yerine çiçek tarhlı, küçük değirmenli yeşil sırt. Yalnız dört kapalı karede. GDD §14 tablosundaki “Ada hattı” adı eski, istersen güncelle.
- **Yan ekran:** Üç düğmeli ipucu krediyi örtüyordu, düzeldi.
- **05 · telefon:** Android Chrome’da 8 kıyı dokunuşunun hepsi doğru yola gitti, üçüncüden sonra kayma olmadı. Üç hızlı dokunuşta sayfa ölçeği 1 kaldı. İki parmak yalnız oyun kamerasını büyüttü. İki yolun ortak ara hücresi yok, bu yüzden o dokunuş denenemedi. Eski kayma yeniden çıkmadı, nedeni bilinmiyor. 01 ve 02’nin yeni kartları da telefonda açıldı.
- **Kanıt:** 163 birim ve 75 tarayıcı testi. Görsel kontrol 320×568, 360×740 ve 740×360. 0.1.23 kayıtları açıldı: 05, 06, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52387585721), [yayın](https://github.com/thelogspace/griduza/actions/runs/52389502052), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52389502125).
- **Denenmeyen:** “Yol kesişiyor” ve “açık yol yok” durumları elle kurulan ağlarla test edildi, denediğim yaklaşık 180 doğal ağda çıkmadı. Bağımsız oyuncu denemedi.
- **Kod:** `guide.js` içinde `twoWays`, `redraw`; `ui.js` içinde `showWays`, `showPlans`; `render.js` içinde `hall`, `doors`. Görüntüler yerelde `tmp/onceki-sonraki/0124-*`.

### 28 Aralık 2026 · Codex · 0.1.23 incelemesi

- Canlı HTML 200 ve 0.1.23, etiket a3cc443. 07’de iki toplam ve 08’de birbirini dışlayan son çıkış karşılaştırması korundu. Yerelde 08’de ölçüm sırasında ilgisiz etiketleri kaldırdım. Geçersiz karede rehberi kapatan fazladan çarpı yerine “Plana dön” var. “Yeniden seç” ve hat ücretleri sadeleşti.
- İki 08 tarayıcı kontrolü geçti. 320×568’de fiyatın, konumun ve 120 kredinin korunduğu doğrulandı. Görseller tmp/024-plan.png ve tmp/024-back.png. Gerçek telefon ve tam kontrol yapılmadı. Claude 01 ve 02’ye geçsin. 0.1.23’ten açık 05 telefon denemesi yeni pakette 13. madde.
