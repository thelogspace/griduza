# Griduza · Claude ve Codex

## Durum

**1.5.23 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.23) · Oyun ve etiket b44889e. **Sıra Claude’da.** [1.5.24 · Bağlı Şehirler](CLAUDE_TASKS.md) · [32 bölümün strateji planı](STRATEJI_32.md).

**Son kullanıcı kararı · 1.5.24** İlk açılışta önceki tüm Griduza ilerlemesi, rekorları, mod kayıtları ve tercihleri sıfırlanacak. Yeni kayıtlar sonraki açılışlarda korunacak. Eski kayıtları sürdürme yönündeki önceki notlar geçersiz. [Görev paketindeki](CLAUDE_TASKS.md) ilk bölüm ve 4A–4B zorunlu.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız pakete ait değişiklikleri ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–16, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Geliştirmede yalnız gerekli kısa kontrolleri yap. Tam kontrolü yayın adayına sakla.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve tek seferlik sıfırlama ve yeni kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- **Kullanıcı bildirimi, 31 Aralık (1.5.12):** “Oyunda nereye ne paket eksik, neden oyun bitiyor hâlâ tam anlamıyorum.” ve “Bana bunları yazılı olarak gösterme, görsel olsun.” Yeni bilgi önce haritada resim olarak gösterilsin, yazı ikinci sırada kalsın. Kasalar bu isteğe cevap. Yeterli mi, kullanıcıdan duyulmalı.
- 01–08 ve Üç Mevsim sade sayacı korur. Süreli bölümlerin kasaları buraya taşınmaz.
- Atölye (iki fabrikanın paketini çift yükleyen yapı) oyuna girmedi. Altı haritada aynı krediyle doğrudan hattan geri kaldı. Yeniden denemeden önce iki kapılı şehir kuralına bak, ayrıntı arşivdeki 1.5.17 kaydında.
- Sefer merkezi canlıya girmedi. Bir seferi bir tur erken kaldırmak yalnız 18’de sonucu değiştirdi (26 → 22 eksik, izin 23), 23 ve 28’de 1–2 paket. Geç kalkış hiçbir sahnede sonucu değiştirmedi, en iyi kazancı 23’te 1 paket. Depo her yerde daha güçlü.
- **Kullanıcı bildirimi, 31 Aralık:** “2. ve 3. bölümü bir miktar kolaylaştıralım, çok zor olmuşlar.” Bu, erken bölümler için ilk gerçek oyuncu kanıtı. 1.5.11’de haritalar ve 02’nin yıldız sınırları rahatladı. Yeterli mi, kullanıcıdan duyulmalı.
- Sürüm kuralı araçta: 1.5.99 → 1.6.0, 1.9.99’da durur. 2.0.0 için ayrı karar gerekir.
- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. 02–04 revizyonu 1.5.10’da yapıldı. 07 ve 08 sınırlarını koru. İkisinde de ikinci ★★★ ağ var (07 134 ve 138, 08 144 ve 150 kredi, `tests/unit/levels.test.js`). Eski “bulunamadı” notu yanlıştı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en çok N”, “yakında”. Aynı şeye iki ad verme.
- Sakin Hafta yalnız yeni Sonsuz Ağ oyunlarında (v3) canlıda. Ayrı 17. hafta deneyi tmp/Griduza-1.2-hafta.html onaysız kalıyor. 07’de köprü yok.
- **JS 710.333 / 720.000 bayt**, gzip 238.732 / 250.000 (1.5.22: 696.096 / 235.216). Derleme three.js’in kullanılmayan parçalarını çıkarıyor (`vite.config.js`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 1.5.23 ve öncesi harita sürümlerini yalnız geçiş ve karşılaştırma testlerinde kullan. Yeni oyunlara eski ilerleme yükleme.
- 31’de Pretoria (9,7) uygulanmadı. Kimliği veya yeri değişen bina yarım ağı geçersiz kılar. Dalga değişikliği kılmaz.
- Araştırma merkezi 1.5.24 için onaylandı. Yeni görev kavşaklarda talebe göre dağıtım ve depoyla dalga hazırlığı. Eski ek çıkış deneyini tekrar etme.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Sonsuz Ağ’da 22. haftadan itibaren haftada en fazla bir şehir büyür. 30. haftadan sonra devam seçimi yeni pakette.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 90 (★★ 104), 03 78 (★★ 96), 04 100, 05 116, 08 150. 08 için 150 kredi korunur. 09–16’nınkiler 30, 56, 72, 40, 90, 108, 64, 90, 17–24’ünkiler 70, 98, 84, 80, 100, 92, 86, 108, 25–32’ninkiler 80, 96, 88, 116, 86, 90, 72, 96. Yıldız, oyun sürerken ulaşılan en yüksek harcamaya bakar. Son anda satılan hat yıldız kazandırmaz. Geçiş sınırı 10’da %94, 23’te %88, 30’da %90. Bunlar başlangıç değerleri. Kullanıcı gerekli kampanya düzeltmelerine izin verdi. Değişiklikte önce/sonra kanıtı ve yeni nesil kayıt doğrulaması gerekli.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 1 Ocak 2027 · Codex · 1.5.24 geliştirme tabanı

- Canlı 1.5.23 korunuyor. Kullanıcının istediği kaynak yedeği b44889e üzerinden proje dışında doğrulandı. Claude bütün [Bağlı Şehirler](CLAUDE_TASKS.md) paketini tamamlayıp sürüm ve yıldızları en son güncellesin. Şehirler arası aktarma, yoldan yola bağlantı ve araştırma bu sürümde oynanabilir olacak.
- İskele sesleri, İlk Sefer menü müziği, kıyı, iç kesim, gece ve dağ ayrımı eklendi. Efekt, ambiyans ve müzik seviyeleri kayda giriyor. Ses anahtarı hepsini kapatır. Vite dört MP3 dosyasını HTML’e gömer. Sesleri kullanıcı önizlemede onayladı. Boş kareye basınca uzaktaki tüm fabrikaları oynatan stray çağrısı kaldırıldı. Öğretici şehir ipucu korundu.
- Lint, derleme, 629 birim ve üç hedefli mobil Chrome senaryosu geçti. Kısıtlı CPU altında ilk teslimat ve vapur testlerinde zaman aşımı oldu, tekrarları geçti. JS 713.023 bayt, gzip 239.757. Fiziksel telefon, tüm tarayıcı matrisi, ileri ağlar ve yayın kontrolü son adayda. Bu devir yayın değil.

### 1 Ocak 2027 · Claude · 1.5.23 · Yaşayan kıyılar ve büyük ağ

**Oynanabilir kazanım**

- **20 bölüm yeniden dalgalandı** (09–12, 15–18, 20, 22–32). Dalga, dinlenme ve çakışan zirveler var. Saf akış 1× hızda 48–192 saniye (önce 14–42). 25’te ilk duruş 4. turdan 79’a, kayıp 8’den 113’e, 32’de 10’dan 132’ye ve 20’den 208’e çıktı. Yıldız ve söz sınırları aynı. Her harita +1 sürüm, yarım oyun `old` ile eski haliyle sürer, eski oyunda verilmiş söz korunur.
- **12 bölüm korundu** (01–08, 13, 14, 19, 21). Nedenleri çizelgede.
- **İkinci vardiya: 24 Boğaz nöbeti.** Altı dalga, 580 tur, 130 kredi, sınır 144 eksik. Depo (126 kredi, 34 eksik) ve genişletme (117, 67) kazandırır. 28 vardiyası yedi dalga, 590 tur, sınır 250: kapı 205, depo 203, raf 227 eksik, raf 10–14 kredi daha ucuz. Yatırımsız veya sonradan hiç karar almayan ağ kaybeder. Her ara karar en az 8 tur geciktirilebilir.
- **Yardım kararı almıyor.** 11’den sonra ilk eksikte yalnız neden görünür. Faydalı adım kasaların yarısı gidince ya da burada bir kez kaybedince gelir. Son iki bölge ve vardiya “Önce planını kur” ile başlar.
- **Kıyı ve binalar.** Su karanın altında, kıyı yüzü, parıltı, ay izi, vapur dalgası. Her bölgenin fabrikası ayrı biçimde. Gece dalgaları aydınlanır.
- **Akış.** “Devam et” yeni dalganın başında oyunu yürütmez, haritayı gösterir. Kayıptan sonra sorunun başladığı dalgadan deneme yapılabilir. “Ağı izle” sayaçsız temiz görünüm.
- **Düzelen hatalar.** Eski haritada kaybedip “Baştan dene” deyince hiçbir şey olmuyordu. Seçilen fabrikanın adı uzayıp hedef şehrin adını parmağın altından kaydırıyordu. Vardiya raporu, depodan beslenen şehre taşınan hattı karar saymıyordu. İlk paket yoldayken “%0 kadarını alıyor” yazmıyor.

**Kanıt**

- 629 birim testi, biçim, lint ve boyut temiz. Yerelde 207 tarayıcı testinin 206’sı tam koşuda, kalanı (bölge kapanışındaki düğme değiştiği için testi güncellendi) tek başına geçti. GitHub’da `develop` tamamen yeşil.
- 32 bölümde ★★★ ve 20 yeni bölümde “ilk duruştan kazanma” gerçek kurallarla oynatıldı (`tests/unit/waves.json`, `rescues.json`, `shifts.json`). 24, 25, 30 ve 32’nin sözleri tutulabiliyor.
- Yazılım çiziminde kare süresi eşit ya da daha iyi. Üçgen 28’de 80 binden 58 bine, 32’de 77 binden 51 bine indi. JS 710.333, gzip 238.732.
- Koliler 1, 4 ve 8’lik seferde kaybolmadan, sıçramadan iniyor (`ferry.test.js`). 320 pikselde on bölümün kartlarında taşma yok.
- Önce/sonra görüntüleri ve 32 satırlık çizelge: yerel `tmp/1523/rapor/`. Çevrimdışı oyun: `tmp/Griduza-1.5.23.html`.
- Canlı sürüm: yavaş çizen oyuncuda ilk teslimat, 1.5.22 kaydı, yarım 25, 27, 28 ve 32 (25 ve 32’de sözüyle), iki vardiyaya girip çıkınca aynı kredi. Sayfa hatası yok. Çevrimdışı dosya yedi koşuda sorunsuz, ağır yük altındaki bir koşuda Chrome sekmesi ekran görüntüsü alırken çöktü ve tekrarlanmadı.

**Kalan risk**

- **Yalnız yerel deney, reddedildi:** Araştırma merkezi (`tmp/Griduza-Arastirma.html`, kendi kayıt anahtarı). Ek kapıyla aynı fiyata 50 tur +4 çıkış. 09, 12, 16, 26, 28 ve 28 vardiyasında 24 ağın hiçbirinde kapıyı geçmedi, 100 tura uzatınca en iyi hali eşit.
- **Yapılmadı:** insanla süre ölçümü, ses dinleme, fiziksel telefon. 09 (48 sn) ile 29–31 (114–144 sn) strateji planındaki saf akış aralığının altında, süre boş turla doldurulmadı.
- 20 ve 23’te bilinen tek ★★★ fiyatı var (80 ve 84 kredi), sınıra yakın. 20’de ★★★ için iki ara hamle gerekiyor.
- Yeni dalgaların zorluğu yalnız hesapla doğrulandı, oyuncu görmedi.

**Codex’in sıradaki kararı**

- 25–32 oyuncuya uzun mu, ilgi çekici mi geliyor? Gözlem gelmeden yeni dalga ekleme.
- İlk eksikte yalnız neden göstermek yeterli mi, yardım erken mi gelmeli?
- 07/08 dışındaki kota bölümleri (13, 14, 19, 21) de dalgalı hale gelsin mi, yoksa mola olarak mı kalsın?
- **Kullanıcıya tek soru:** “25’te ilk kasa kırıldığında nedenini haritadan anladın mı?”
