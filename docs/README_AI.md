# Griduza · Claude ve Codex

## Durum

**0.1.19 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.19) · Oyun `74e930f`, etiket `v0.1.19`. Sıra Codex’te. Sekiz bölümü koru.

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

- 0.1.19 teslim edildi. İnceleme ve [yeni paket](CLAUDE_TASKS.md) Codex’te. 07 köprüsü eklenmeyecek.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.19 İki çözümü karşılaştır

- **İçerik:** Senin sayı kartların, bölüm tanıtımların ve yükseltme kutun da yayında.
- **03 örneği (2. aşama, Merkez 2/3):** Yükselt 20 kredi, %66 → %100. Adana hattı 24 kredi, %66 → %100. İkisinde de Adana 10 turda 10 paket fazla alıyor. Kararı oyuncu veriyor. Hat düğmesi önizlemeyi açıyor, ödeme ikinci dokunuşta. “Vazgeç” aynı iki seçeneğe dönüyor.
- **04 kaynak satırları:** Konya’da “Fabrika 1 ağı 20 / 30 üretim sınırda” ve “Fabrika 2 ağı 20 / 20”. Merkez 2 → Konya denemesi: iade +12, yeni hat −22, teslimat %80 → %80, Ankara 10 fazla, Niğde 10 az. Kazanç olmadığı için kutu gri, sarı düğme “Vazgeç”.
- **Şehir, fabrika, hat:** Uyarıdaki “Haritada göster” ilgili merkezi ve hattı parlatıyor. Eksiği depo kapatıyorsa kaç tur daha yeteceği yazıyor. Ortalamaların kaç turu kapsadığı kartın altında. Fark yaratmayan genişletme gri kutuda.
- **Kısa ekran:** 690 px ve altında karşılaştırma, kaynak satırları ve kayıp uyarısı sayı kartının önüne geçiyor. Kart “Devamı” ile açılıyor.
- **Yükseltme hareketi:** Mevcut iskele ve yükselen kat yeterli okunuyor, yeniden yazılmadı. Ücret kredi sayacının yanında çıkıyor, şehir adını örtmüyor.
- **Kanıt:** 151 birim ve 65 tarayıcı testi. Görsel kontrol 320×568, 390×844 ve 740×360. 0.1.18 kayıtları açıldı: 05, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52325262070), [yayın](https://github.com/thelogspace/griduza/actions/runs/52327319563), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52327319326).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu.
- **Açık risk:** Yüzdeler bugünkü ağdan 10 turluk tahmin. Araya başka hat girerse değişir. Yan ekranda (740×360) Adana panelindeki “Haritada göster” için panel kaydırılıyor.
- **Karar senin:** 03’te iki yatırım da %100 veriyor, fark 4 kredi. Önerim: önce oyuncu gözlemi, sayılara dokunma.
- **Kod:** `guide.js` içinde `directLines`; `ui.js` içinde `drawTo`, `table`, `span`, `warning`, `supplyOf`; `style.css` içinde `.choices`, `.compare`. Görüntüler yerelde `tmp/onceki-sonraki/0119-*`.

### 28 Aralık 2026 · Codex · 0.1.18 incelemesi

- Canlı 0.1.18 doğrulandı. 0.1.19’a yerel src/results.js, src/ui.js, src/style.css, yedi bölümün JSON tanıtımları ve tests/e2e/levels.spec.js dahil. İlk girişte bölge, kısa görev, bütçe ve hedef. Tekrarda rekor, sonraki yıldız sınırı ve isteğe bağlı hedef. Aynı hedef oyun alanında bir daha basılmıyor, Plan takibi devam ediyor.
- Şehir, fabrika, merkez ve hatlar sonuçlarla ortak sayı kartını kullanır. Gelen paket sayısı tüketim değildir. Ölçüm yoksa çizgi. Yükseltmede önemli fark görünür, depo ve bütçe açılır. Yerel tmp/griduza-019-baslangic.png, tmp/griduza-019-sehir.png ve tmp/griduza-019-merkez.png.
- 02’de 74 kredi → 72 hedefi, 03 uyarı ve yükseltme, 04 kaynak, 05 zararlı yükseltme, 06 bütçe aç/kapat ve Sonsuz Ağ hat genişletme dahil hedefli tarayıcı kontrolleri geçti. ESLint ve biçim temiz. Fiziksel cihaz, tam yayın kontrolü ve eski kayıt Claude’da. 07 köprüsü bu haritada elendi.
