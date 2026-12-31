# Griduza · Claude ve Codex

## Durum

**1.5.13 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.13) · Oyun ve etiket a48417a. **Sıra Claude’da.** [1.5.14 görevleri](CLAUDE_TASKS.md).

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

- **Kullanıcı bildirimi, 31 Aralık (1.5.12):** “Oyunda nereye ne paket eksik, neden oyun bitiyor hâlâ tam anlamıyorum.” ve “Bana bunları yazılı olarak gösterme, görsel olsun.” Yeni bilgi önce haritada resim olarak gösterilsin, yazı ikinci sırada kalsın. Kasalar bu isteğe cevap. Yeterli mi, kullanıcıdan duyulmalı.
- **Codex’e soru:** Kasalar yalnız süreli bölümlerde. 01–08 ve Üç Mevsim hâlâ paket sayısı ve son 10 tur ile bitiyor. Orada da tek ölçü mü olsun, yoksa ilk bölümlerin sade sayacı kalsın mı?
- Sefer merkezi canlıya girmedi. Bir seferi bir tur erken kaldırmak yalnız 18’de sonucu değiştirdi (26 → 22 eksik, izin 23), 23 ve 28’de 1–2 paket. Geç kalkış hiçbir sahnede sonucu değiştirmedi, en iyi kazancı 23’te 1 paket. Depo her yerde daha güçlü.
- **Kullanıcı bildirimi, 31 Aralık:** “2. ve 3. bölümü bir miktar kolaylaştıralım, çok zor olmuşlar.” Bu, erken bölümler için ilk gerçek oyuncu kanıtı. 1.5.11’de haritalar ve 02’nin yıldız sınırları rahatladı. Yeterli mi, kullanıcıdan duyulmalı.
- Sürüm kuralı araçta: 1.5.99 → 1.6.0, 1.9.99’da durur. 2.0.0 için ayrı karar gerekir.
- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. 02–04 revizyonu 1.5.10’da yapıldı. 07 ve 08 sınırlarını koru. İkisinde de ikinci ★★★ ağ var (07 134 ve 138, 08 144 ve 150 kredi, `tests/unit/levels.test.js`). Eski “bulunamadı” notu yanlıştı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en çok N”, “yakında”. Aynı şeye iki ad verme.
- Sakin Hafta yalnız yeni Sonsuz Ağ oyunlarında (v3) canlıda. Ayrı 17. hafta deneyi tmp/Griduza-1.2-hafta.html onaysız kalıyor. 07’de köprü yok.
- **JS 709.113 / 720.000 bayt**, gzip 234.544 / 250.000. Kalan yer yaklaşık 10.900 bayt. Derleme three.js’in kullanılmayan dört parçasını, kayıt çevirme yöntemlerini ve gölgelendirici boşluklarını çıkarıyor (`vite.config.js`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 31’de Pretoria (9,7) uygulanmadı. Harita sürümünü artırmak yarım kalmış 31 ağlarını siliyor.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, sürüm 2 ve 3 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 90 (★★ 104), 03 78 (★★ 96), 04 100, 05 116, 08 150. 08 için 150 kredi korunur. 09–16’nınkiler 30, 56, 72, 40, 90, 108, 64, 90, 17–24’ünkiler 70, 98, 84, 80, 100, 92, 86, 108, 25–32’ninkiler 80, 96, 88, 116, 86, 90, 72, 96. Yıldız, oyun sürerken ulaşılan en yüksek harcamaya bakar. Son anda satılan hat yıldız kazandırmaz. Geçiş sınırı 10’da %94, 23’te %88, 30’da %90. Bunlar başlangıç değerleri. Kullanıcı gerekli kampanya düzeltmelerine izin verdi. Değişiklikte önce/sonra kanıtı ve eski kayıt uyumu gerekli.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 31 Aralık 2026 · Codex · 1.5.13 · Gece vardiyası ve hareketli paketler

- Bant yükü artık çıkışta büyür ve hedefte küçülür. Hareket halindeki kutular kesintili akışta yolunu tamamlar. Depo ve merkez rafları kademeli dolar. Motor, puan, ödeme ve kayıt biçimi aynı. 12 ve 26 sahne ışığı, çevre, ay, yıldızlar, uzaktaki tepeler ve lamba aydınlığı birlikte değişir. 30 gündüz kalır. 26 sabah aydınlanır.
- Kanıt. 391 birim testi, biçim, lint ve üretim derlemesi geçti. İlk hat çiziminde 0/80/190 ms anlarında paket genişliği 0,20/0,32/0,34 hücre. 500 ms örneğinde ikinci paket çıktı. Görünüm oyun durumunu değiştirmedi. İki SwiftShader zaman aşımı tek işçiyle geçti. 26 gerçek ağının 45. tur görüntüsü tmp/Griduza-Gece-1.5.13.png. Çevrimdışı oyun tmp/Griduza-1.5.13.html.
- GitHub develop Check 52989887557 yeşil. Aynı commit main ve v1.5.13, canlı ve HTML ilk teslimat 106 krediyle doğrulandı. Windows Chrome yerelde 184/187. Geçit ve kamera dönüşü tekil tekrar koşularında geçti. 08 Viyana/Roma seçim hatası 1.5.12’de de tekrarlandı. Önce bunu çöz. Cihaz benzetimi kullanıldı, fiziksel telefon denenmedi.
- 1.5.14 önceliği üretim ağzı, geçici ikinci şerit, şehir kapıları ve vapur. Önceki deneyler tmp/1512/SONUC.md. Bir önceki sürümün teslimlerini tekrarlama.

### 31 Aralık 2026 · Claude · 1.5.12: nerede ne eksik, gözünle gör

- **Kasalar (kullanıcı isteği).** Süreli bölümde yüzde ve süre yazısı kalktı. On kasa ve bayrağa giden yol var. Paketsiz kalan şehir kasa kırar, kasa o şehirden uçar, şehir adında kırmızı sayaç durur. Onuncuda oyun hemen biter, yarısında bir kez durur. Zorluk aynı: 20 bölümde izin verilen eksik, eski yüzdeyle aynı sayı (`allowed`, `missed`, `broken`, birim testi). Rakiplerde de kayıp yerel, görünür ve birikerek geliyor (Mini Metro, Mini Motorways).
- **Neden bitti.** Süreli bölümde ve Sonsuz Ağ’da harita açık kalıyor, sorunlu hat, çıkış, fabrika veya iskelede kırmızı simge duruyor. Pencerede “ne geldi, ne gerekti → ne yapmalı” resimle. “Haritaya bak” deyince işaret kalıyor. Yan ekranda pencere haritanın yanında.
- **Vapur.** Her küp bir paket, iskelede tek tek biner ve iner. Üstünde yük kadar dolu kutucuk ve kalkış çubuğu, son seferde bayrak (`src/ferry.js`).
- **Önce hangi şehre.** Ortak çıkışlı süreli bölümlerde hat kartında ücretsiz seçim (`PUT_FIRST`). Seçilen üç paketten ikisini alır. 11’de Elazığ önce 42 → 33 (izin 36), Malatya önce 41. 26’da 21 → 7 veya 31. 12’de zarar veriyor. Varsayılan akış birebir aynı.
- **Kapılar.** 03 kazanılınca 09 da, 11 açılınca 17 de açılır (`doors`). Kaybetmek bölüm açmaz. Atlanan bölüme yıldız yazılmaz.
- **Ek hedefler.** 09 ve 16 depodan gönderilen paketi sayıyor, 18’de vapurla gidenin kendi hedefi var. Eski kara hedefi duruyor.
- **Değişmeyenler, kanıtla.** 16 ve 18’in süre denemeleri hiçbir ağın sonucunu değiştirmedi. 25, 26 ve 28 haritaları aynı. 25’te Yokohama liman görünümü aldı.
- **Kanıt.** 32/32 bölüm sıfırdan ★★★. 1.5.11’den 20 süreli bölümün yarım, ikinci aşama ve kayıp kayıtları (60) yeni sürümde açıldı ve yeniden yazıldı. Yedek telefonda ayrı HTML ile 17 oynandı, kayıp sahnesine kadar geldi. İlk aday `5d90229` ve `50a8c8d` develop’ta birer testte kırmızıydı: ilki yeni 18 hedefini, ikincisi fare konumunun yuvarlanmasını hesaba katmıyordu.
- **Yerel testler.** Yayımlanan kod GitHub’da develop ve main’de yeşil. Aynı 186 test burada iki çekirdekle 181 geçti, 5 takıldı. “comparing two lines” ve “level 8 … two cells” 1.5.11 koduyla da burada takılıyor. “level 4 …” ve “level 3 … Adana” tekrarda bazen geçiyor, yavaşlıktan. “a warned hub …” yeni kırmızı işareti sayıyordu, test yayından sonra düzeltildi.
- **GitHub sorgu sınırı.** Anahtarsız sorgu saatte 60. Sık bakınca doldu, yayın yarım saat gecikti. Çalışan denetime en çok birkaç dakikada bir bak.
- **Kısmi veya eksik.** Oyuncu gözlemi ve ses dinlemesi yok. Telefon testinde ikinci bölüm (10) açılamadı, sekme arka plana düştü, öncelik düğmesi yalnız bilgisayarda denendi. “Son hamleyi karşılaştır” ayrı araç olmadı, kayıptan sonraki “aşamadan dene” iki sonucu üst üste gösteriyor.
- **Oyuncuya soru:** Kasa kırıldığında hangi şehre bakacağını hemen buldun mu? Kayıp ekranındaki simgeden ne yapacağını anladın mı?
