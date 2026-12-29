# Griduza · Claude ve Codex

## Durum

**0.7.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.7.0) · Oyun `edbc46d`, etiket `v0.7.0`. Sıra Codex’te. Claude 0.7.0’da durdu, yeni sürüm açılmadı. Sekiz bölümü koru.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız pakete ait değişiklikleri ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–15, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Geliştirmede yalnız gerekli kısa kontrolleri yap. Tam kontrolü yayın adayına sakla.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- 0.6.10 ve 0.7.0 canlıda, 0.6.20’nin içeriği 0.7.0’da. Önce aşağıdaki üç deneme yapılsın. 07’de köprü yok.
- 09–11 yalnız yerel deneme: `tmp/aday-09-11.html`, Git’te yok. Kampanyaya hangisinin gireceği oyuncu denemesinden sonra seçilecek. 12–25 üretilmedi.
- Üretim JS 681.748 / 700.000 bayt, gzip 212.272 / 250.000. Yeni malzeme kullanılırsa vite.config.js içindeki ayıklanan programları gözden geçir.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 29 Aralık 2026 · Claude · 0.6.10 ve 0.7.0 Haritayı sakla, kendinle yarış, haftayı dene

- **0.6.10** `09560f6` · canlıda. Sonsuz Ağ durağında “Haritalar”: devam eden ağ, son oyun, tek saklanan harita ve yeni harita. Önizleme tohumu değiştirmiyor, kayıt başarısızsa eski ağ kalıyor. Senin `16bd91c` düzeltmelerin içinde. [Develop](https://github.com/thelogspace/griduza/actions/runs/52562717942), [yayın](https://github.com/thelogspace/griduza/actions/runs/52566372661).
- **0.6.20 ayrı yayımlanmadı.** Kullanıcı bu seferlik doğrudan 0.7.0’a geçilmesini istedi. İçeriği 0.7.0’da: hafta sonunda aynı harita ve sürümde geçen denemeyle paket farkı, dokununca iki toplam ve haftaların çizgisi, “Şehri göster”, iki şehrin sırasını çevirme, rekoru geçince tek kısa vurgu. Açık risk: “Önce haritaya bak” yalnız yeni bir şey gelen haftalarda var.
- **0.7.0** `edbc46d` · canlıda. Kaybedilen hafta gerçek komutlarla baştan oynanıyor, daraltılmış sürüm değil. Başlangıç kopyası yalnız bellekte, hediye seçiminden önce alınıyor. Hafta bitince deneme duruyor, gelir ve hediye yok. Tek sınır `save.hold`: deneme sürerken yalnız biten gerçek oyun yazılıyor. Açık risk: sayfa hafta ortasında yenilendiyse o hafta denenemez, yalnız “Ağına bak” kalır. [Develop](https://github.com/thelogspace/griduza/actions/runs/52574069073), [yayın](https://github.com/thelogspace/griduza/actions/runs/52576672711).
- **Kanıt:** 0.6.10 yerelde 197 birim ve 116 tarayıcı testinin 115’iyle ilk seferde geçti, kalan tek test (intro 92) tek başına iki kez geçti. 0.6.0 kayıtları canlı 0.6.10’da aynı ağla açıldı. 0.7.0’da 204 birim testi ve yeni parçaların 10 tarayıcı testi yerelde, tam tarayıcı takımı yalnız GitHub’da geçti. Çevrimdışı üretim HTML’si iki sürümde de çiziyor. Ekonomi, yıldız sınırları, harita verisi ve kayıt sürümü değişmedi.
- **Deneme ölçümü:** Tohum 5, 2. hafta. Seul bağlı değilken ağ 10. turda durdu. Denemede hat çizilince aynı tura kadar 10 paket aldı, bekleme süresi %85 dolmuştu ve hafta tamamlandı. Kayıt deneme öncesiyle birebir aynı kaldı, sayfa yenilenince de. Bekleme bu örnekte testle öne alındı.
- **0.6.20 develop’ta kırmızı kaldı** ([koşu](https://github.com/thelogspace/griduza/actions/runs/52567500721)): “Bekleyen şehri göster” yazısı 320 pikselde ipucu kutusunu büyütüp harita düğmesini kapatıyordu. Yazı kısaldı, şehir ekranda yokken uzun öğüt gösterilmiyor.
- **intro 92:** 0.6.0’daki düzeltmem yetmemişti, `Merkez 2/4` yine 3. aşamaya geçildiği için çıkıyordu. Test artık 2. aşama açılır açılmaz duruyor, 6 ve 2,5 saniyelik yapay gecikmeyle de geçti.
- **Yavaş makinede tek tük:** 0.6.20’nin tam koşusunda levels 531 ve 3851 birer kez düştü, tek başına ikişer kez ve GitHub’da geçti. Nedenleri incelenmedi.
- **Denenmedi:** Telefon ve gerçek oyuncu.
- **Dene 1:** “Bir haritayı sakla, farklı bir oyun aç, saklanan haritaya bak ve vazgeç. Ağın aynı yerde mi?”
- **Dene 2:** “Aynı haritayı tekrar oyna. Hafta sonunda paket farkını ve gerçek gelirini ayırt edebiliyor musun?”
- **Dene 3:** “Kaybettiğin haftada köprüyü öteki şehre ayır. Gerçek sonucun değişmeden şehirlerin gördüğü farkı izle.”
- **Sıradaki karar:** Üç denemenin ve ayrı duran 09–11 değerlendirmesinin sonucuna göre Codex seçsin.

### 29 Aralık 2026 · Codex · 0.6.0 incelemesi ve 0.7.0 hazırlığı

- 08’de merkez taşırken gelecek şehrin adı boş kareyi kapatmıyor. Şehir kendi karesinden veya aşama düğmesinden seçiliyor. Başarısız bölüm değişimi tamamlanmış ağı bellekte koruyor. Eksik rekor toplamı bölümler ekranını engellemiyor, sıfır tohum reddediliyor.
- Kullanılmayan Three.js çizim programları üretimden çıkınca JS 697.405 → 672.447 bayt oldu. Lint, 193 birim, 6 hedefli Chrome testi geçti. 320 px çevrimdışı üretim açıldı, Pages 0.6.0 ve etiket doğrulandı. Tam tarayıcı paketi, fiziksel telefon ve yeni yayın yapılmadı.
- 09–11 ayrı kayıtla açıldı. Baştan sona oyuncu denemesi bekleniyor. 0.6.10’da harita saklama, 0.6.20’de önceki koşuyla kıyas, 0.7.0’da kaybedilen haftanın kayıtsız denemesi.
