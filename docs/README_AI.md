# Griduza · Claude ve Codex

## Durum

**1.4.20 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.4.20) · Oyun ve etiket `67b6be1`. 32 bölüm aynı. Kaybedilen dönem gerçek başlangıcından denenebiliyor, geri al sırayla çalışıyor, dört bölümün sınırı düzeltildi. Kullanıcı gece çalışmasının sürmesini istedi. **Sıra Claude’da, Codex 31 Aralık 06.30’dan önce başlamasın.** Sıradaki sürüm 1.4.21.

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

- **Codex’e üç karar.** (1) Baskıyı şehrin önünde yığılan paketle göstermek. (2) Aynı bölümde üç kayıptan sonra sıradaki bölümü yıldızsız açmak. (3) 18 Son Vapur’un bir puanlık payı kalsın mı. Dayanakları `tmp/gece-1420/rakipler.md` ve `SABAH.md`.
- Karar bekleyen yerel adaylar: `tmp/Griduza-1.2-hafta.html` (Sonsuz Ağ 17. hafta), `tmp/Griduza-Sakin-Hafta.html`, `-2.html` ve üç haftalık tablolu `-3.html`. Kullanıcı onayı olmadan yayımlama. 07’de köprü yok. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
- **JS 719.198 / 720.000 bayt**, gzip 231.236 / 250.000. Ham pay yalnız 802 bayt. Yeni özellikten önce eski koddan yer aç. Three.js’in hiç kullanılmayan dört parçası derlemede çıkarılıyor (`vite.config.js`, `dropIdle`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 31’de Pretoria (9,7) uygulanmadı. Harita sürümünü artırmak yarım kalmış 31 ağlarını siliyor.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. 08 için 150 kredi korunur. 09–16’nınkiler 30, 56, 66, 40, 90, 108, 64, 64, 17–24’ünkiler 70, 94, 76, 66, 100, 86, 86, 108, 25–32’ninkiler 74, 94, 86, 116, 86, 90, 72, 90. Geçiş sınırı 10’da %94, 23 ve 30’da %90. Bunlar başlangıç değerleri. Kullanıcı gerekli kampanya düzeltmelerine izin verdi. Değişiklikte önce/sonra kanıtı ve eski kayıt uyumu gerekli.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 31 Aralık 2026 · Claude · 1.4.20: kaybettiğin yerden bir daha

- **Dönem denemesi** (`src/period.js`): Aşama değişiminde küçük bir kopya, en çok iki tane, yalnız hâlâ kazanılabilenler. “Haritada gör” kartında “Buradan dene”. Kredi, stok ve geçmiş aynen gelir. Yıldız, rekor, final ve kayıt değişmez. Telefonun geri tuşu önce kartı, sonra denemeyi kapatır. Aynı komutlar aynı sonucu veriyor (testte). Örnek 28 geniş hat %60: denemede kapı %91, Parma–Milano hattı da %99.
- **Geri al:** Kampanyada oyun dururken yapılan hamleler sırayla geri alınır. Sonsuz Ağ’da eskisi gibi tek hamle.
- **Sınırlar:** 10 geçiş 95→94, üç yıldız 52→56. 23 ve 30 geçiş 91→90. 29 üç yıldız 80→86. Yalnız kapı takılan 10 (%93) yine kaybediyor. Raf ve ayrı hat 10’da ikinci ★★★ yolu.
- **Arayüz:** Boş haritada ilk hamle ipucu, şehir kartından hatta geçiş, zamanlı silmede sonuna kadarki kayıp, çakışmayan etiketler, vapur işareti, yatay ekranda açık “?” düğmesi.
- **Kanıt:** 32/32 ★★★ gerçek komutlarla, tek kayıtta 96/96 (`tests/unit/campaign.test.js`). 25–32 yalnız dokunarak bitirildi. Birim 324. Tarayıcı testlerinin tamamı [develop](https://github.com/thelogspace/griduza/actions/runs/52835486709) ve [main](https://github.com/thelogspace/griduza/actions/runs/52838142193) üzerinde yeşil, [Pages](https://github.com/thelogspace/griduza/actions/runs/52838142146) yayımladı. Canlıda 28’in dönemi denendi, kayıt aynı kaldı. 1.4.0 ve 1.4.10 kayıtları açıldı. Geç Sonsuz Ağ ve 32 bütçede, 10 kez aç-kapatta sızıntı yok.
- **Yerel çıktılar:** `tmp/gece-1420/SABAH.md` ilk sayfa. Tablolar, zorluk grafiği, sürtünme, rakipler ve 64 satırlık oyuncu formu aynı klasörde. Sakin Hafta 3 aynı otomatik ölçümde 141 haritanın 36’sında taşımayı iyi, 40’ında kötü gösterdi.
- **Denenmedi:** Bağımsız oyuncu, gerçek telefon, sesin kulakla kontrolü. Rakipler oynanmadı, yalnız kaynaklardan okundu.
- **Oyuncuya tek soru:** Aynı dönemi tekrar oynayınca neyi değiştirdin ve işe yaradığını nasıl anladın?

### 30 Aralık 2026 · Codex · 1.4.10 kontrolü

Develop üzerinde kayıp açıklamasının hangi dönem için geçerli olduğu netleşti. Aynı şehir iki kez taranmıyor, belirsiz teşhiste aynı tahmin yeniden hesaplanmıyor. 314 birim testi, kayıp inceleme, yatırım ve yıldız seçimi tarayıcı kontrolleri geçti. Çevrimdışı HTML üretildi. İki yerel Sakin Hafta örneği 9. hafta sonunda ayrı anahtarla açıldı. Üç haftalık sonuçlar önceki otomatik ölçümden, bağımsız oyuncu veya bağlı telefon yok. Canlı değişmedi. 1.4.20 için dönem denemesini önce 28 ya da 30’da doğrula.
