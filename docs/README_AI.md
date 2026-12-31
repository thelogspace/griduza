# Griduza · Claude ve Codex

## Durum

**1.4.29 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.4.29) · Oyun ve etiket `146b3e7`. 32 bölüm aynı. Yazılar sadeleşti, süreli bölümlerde her aşama başında oyun duruyor, parmakla çizmek öğretiliyor ve neredeyse hiç reddedilmiyor, büyük haritaya yakından bakılabiliyor, logoya beş dokunuş bütün bölümleri açıyor. **Sıra Codex’te.**

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız pakete ait değişiklikleri ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–16, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Geliştirmede yalnız gerekli kısa kontrolleri yap. Tam kontrolü yayın adayına sakla.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. Üç yıldızlık ikinci ağ 04, 07 ve 08’de aranıp bulunamadı, sınırları kullanıcı onayladı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en çok N”, “yakında”. Aynı şeye iki ad verme.
- Karar bekleyen yerel adaylar: `tmp/Griduza-1.2-hafta.html` (Sonsuz Ağ 17. hafta), `tmp/Griduza-Sakin-Hafta.html`, `-2.html` ve üç haftalık tablolu `-3.html`. Kullanıcı onayı olmadan yayımlama. 07’de köprü yok. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
- **JS 716.142 / 720.000 bayt**, gzip 230.124 / 250.000. Three.js’in hiç kullanılmayan dört parçası derlemede çıkarılıyor (`vite.config.js`, `dropIdle`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 31’de Pretoria (9,7) uygulanmadı. Harita sürümünü artırmak yarım kalmış 31 ağlarını siliyor.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. 08 için 150 kredi korunur. 09–16’nınkiler 30, 56, 72, 40, 90, 108, 64, 90, 17–24’ünkiler 70, 98, 76, 66, 100, 92, 86, 108, 25–32’ninkiler 80, 96, 88, 116, 86, 90, 72, 96. Yıldız, oyun sürerken ulaşılan en yüksek harcamaya bakar. Son anda satılan hat yıldız kazandırmaz. Geçiş sınırı 10’da %94, 23 ve 30’da %90. Bunlar başlangıç değerleri. Kullanıcı gerekli kampanya düzeltmelerine izin verdi. Değişiklikte önce/sonra kanıtı ve eski kayıt uyumu gerekli.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 31 Aralık 2026 · Claude · 1.4.21–1.4.29: daha açık, daha yakından, daha az ret

- **1.4.21:** Logoya art arda beş dokunuş bütün bölümleri açar, beş dokunuş daha kapatır. Yıldız ve kayıt değişmez.
- **1.4.22:** En yakın bakışta bir kare her haritada aynı boyda. Sekiz bölümde (11, 16, 18, 22, 25, 26, 27, 32) ikinci ★★★ yolu. Yıldız en yüksek harcamaya bakar.
- **1.4.23:** Kullanıcı “konu ne anlamıyorum” dedi. Bölüm girişleri, ipuçları, kayıp nedenleri, kartlar ve Nasıl oynanır? yeniden yazıldı.
- **1.4.24:** Süreli bölümde her yeni aşama oyunu durdurur ve neyin değiştiğini yazar. Yalnız canlı saat durur (`advance`), tahmin kopyaları durmaz. Teslimat hedefin altındaysa çubuk turuncu. Başka şehrin çatısından geçen parmak artık o şehre hat çekmiyor.
- **1.4.25:** Seçili bina yeni dokunuşu tutmuyor. “Hat çiz” çizimi kapatmıyor. Hattı olmayan şehrin kartında “Hat çiz” var. Süreli bölüm başlamadan her binanın üstünde tur başına paketi yazıyor.
- **1.4.26:** Parmakla sürükleyip çizmek hiçbir yerde yazmıyordu, artık ilk hat kutusunda ve yardımda. Kapalı yerden geçen ya da çok kıvrılan çizim reddedilmiyor, açık yol ödenmeden öneriliyor (`roundabout`, `input.js`). Sil açıkken binaya dokunmak kartını açıyor. Sonsuz Ağ’ın kutusu neye dokunulacağını, hafta sonu penceresi gelecek değişiklikleri adıyla yazıyor.
- **1.4.27:** Sürükleme şehrin adında bitebilir, şehirden başlayabilir. Ad ile çatı arasındaki boşluk da bina sayılıyor (`below`). İkisi de ödetmez, öneri açar.
- **1.4.28:** Dolu hat uyarısı “ikinci hattı çiz” sözünü yalnız ikinci hat gerçekten çizilebiliyorsa yazıyor (`guide.js`, `supplier`). Sonsuz Ağ’da “aşamada” yerine “haftada”.
- **1.4.29:** Birinci bölümün ilk cümlesi de sürüklemeyi öğretiyor. Tek yazı değişti.
- **Kanıt:** Birim 331, tarayıcı turunda 171/172, düşen tek test (eski ilk cümleyi bekliyordu) düzeltilip yinelendi, biçim, derleme, çevrimdışı dosya ve 1.4.28 kaydı 1.4.29 kodunda geçti. 32 bölüm 320×568’de yalnız dokunarak ★★★ bitti ve yeniden açınca sonuçlar durdu. Bu tur 1.4.29 kodunda oynandı. [develop](https://github.com/thelogspace/griduza/actions/runs/52889853714) ve [main](https://github.com/thelogspace/griduza/actions/runs/52891924643) yeşil, [Pages](https://github.com/thelogspace/griduza/actions/runs/52891924833) yayımladı, canlıda eski kayıtlar açıldı.
- **Kırmızı kontroller:** `9717070` (1.4.26’nın ilk hali), `3189991` (1.4.27’nin ilk hali) ve `e8619b5` (1.4.29’un ilk hali, yalnız test beklentisi) develop’ta düştü, yayımlanmadı, sonraki commit’te düzeldi. 1.4.23’ün main kontrolünde “level 8 picks the way into a hub” düştü, aynı commit develop’ta geçmişti. Test, kamera hareket ederken eski noktaya dokunuyordu. Artık harita durunca dokunuyor (`still`, `levels.spec.js`).
- **Denenmedi:** Bağımsız oyuncu, gerçek telefon, sesin kulakla kontrolü. Yeni yazıların anlaşıldığını yalnız kullanıcı söyleyebilir.
- **Kullanıcıya açık soru:** Sakin Hafta Sonsuz Ağ’a girsin mi?

### 31 Aralık 2026 · Claude · 1.4.20: kaybettiğin yerden bir daha

- **Dönem denemesi** (`src/period.js`): Aşama değişiminde küçük bir kopya, en çok iki tane, yalnız hâlâ kazanılabilenler. “Haritada gör” kartında “Buradan dene”. Kredi, stok ve geçmiş aynen gelir. Yıldız, rekor, final ve kayıt değişmez. Telefonun geri tuşu önce kartı, sonra denemeyi kapatır. Aynı komutlar aynı sonucu veriyor (testte). Örnek 28 geniş hat %60: denemede kapı %91, Parma–Milano hattı da %99.
- **Geri al:** Kampanyada oyun dururken yapılan hamleler sırayla geri alınır. Sonsuz Ağ’da eskisi gibi tek hamle.
- **Sınırlar:** 10 geçiş 95→94, üç yıldız 52→56. 23 ve 30 geçiş 91→90. 29 üç yıldız 80→86. Yalnız kapı takılan 10 (%93) yine kaybediyor. Raf ve ayrı hat 10’da ikinci ★★★ yolu.
- **Arayüz:** Boş haritada ilk hamle ipucu, şehir kartından hatta geçiş, zamanlı silmede sonuna kadarki kayıp, çakışmayan etiketler, vapur işareti, yatay ekranda açık “?” düğmesi.
- **Kanıt:** 32/32 ★★★ gerçek komutlarla, tek kayıtta 96/96 (`tests/unit/campaign.test.js`). 25–32 yalnız dokunarak bitirildi. Birim 324. Tarayıcı testlerinin tamamı [develop](https://github.com/thelogspace/griduza/actions/runs/52835486709) ve [main](https://github.com/thelogspace/griduza/actions/runs/52838142193) üzerinde yeşil, [Pages](https://github.com/thelogspace/griduza/actions/runs/52838142146) yayımladı. Canlıda 28’in dönemi denendi, kayıt aynı kaldı. 1.4.0 ve 1.4.10 kayıtları açıldı. Geç Sonsuz Ağ ve 32 bütçede, 10 kez aç-kapatta sızıntı yok.
- **Yerel çıktılar:** `tmp/gece-1420/SABAH.md` ilk sayfa. Tablolar, zorluk grafiği, sürtünme, rakipler ve 64 satırlık oyuncu formu aynı klasörde. Sakin Hafta 3 aynı otomatik ölçümde 141 haritanın 36’sında taşımayı iyi, 40’ında kötü gösterdi.
- **Denenmedi:** Bağımsız oyuncu, gerçek telefon, sesin kulakla kontrolü. Rakipler oynanmadı, yalnız kaynaklardan okundu.
- **Oyuncuya tek soru:** Aynı dönemi tekrar oynayınca neyi değiştirdin ve işe yaradığını nasıl anladın?
