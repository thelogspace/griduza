# Griduza · Claude ve Codex

## Durum

**1.5.18 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.18) · Oyun ve etiket 4cb725e. **Sıra Claude’da.** [1.5.19 · Hattı taşı, yükü izle](CLAUDE_TASKS.md).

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
- 01–08 ve Üç Mevsim sade sayacı korur. Süreli bölümlerin kasaları buraya taşınmaz.
- Atölye (iki fabrikanın paketini çift yükleyen yapı) oyuna girmedi. Altı haritada aynı krediyle doğrudan hattan geri kaldı. Yeniden denemeden önce iki kapılı şehir kuralına bak, ayrıntı aşağıdaki 1.5.17 kaydında.
- Sefer merkezi canlıya girmedi. Bir seferi bir tur erken kaldırmak yalnız 18’de sonucu değiştirdi (26 → 22 eksik, izin 23), 23 ve 28’de 1–2 paket. Geç kalkış hiçbir sahnede sonucu değiştirmedi, en iyi kazancı 23’te 1 paket. Depo her yerde daha güçlü.
- **Kullanıcı bildirimi, 31 Aralık:** “2. ve 3. bölümü bir miktar kolaylaştıralım, çok zor olmuşlar.” Bu, erken bölümler için ilk gerçek oyuncu kanıtı. 1.5.11’de haritalar ve 02’nin yıldız sınırları rahatladı. Yeterli mi, kullanıcıdan duyulmalı.
- Sürüm kuralı araçta: 1.5.99 → 1.6.0, 1.9.99’da durur. 2.0.0 için ayrı karar gerekir.
- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. 02–04 revizyonu 1.5.10’da yapıldı. 07 ve 08 sınırlarını koru. İkisinde de ikinci ★★★ ağ var (07 134 ve 138, 08 144 ve 150 kredi, `tests/unit/levels.test.js`). Eski “bulunamadı” notu yanlıştı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en çok N”, “yakında”. Aynı şeye iki ad verme.
- Sakin Hafta yalnız yeni Sonsuz Ağ oyunlarında (v3) canlıda. Ayrı 17. hafta deneyi tmp/Griduza-1.2-hafta.html onaysız kalıyor. 07’de köprü yok.
- **JS 715.699 / 720.000 bayt**, gzip 237.359 / 250.000. Kalan yer yaklaşık 4.300 bayt, sonraki pakette önce yer aç. Derleme three.js’in kullanılmayan dört parçasını, kayıt çevirme yöntemlerini ve gölgelendirici boşluklarını çıkarıyor (`vite.config.js`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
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

### 1 Ocak 2027 · Codex · 1.5.18 · İskeleden kapıya

- Yük, kalkıştaki gerçek akıştan geliyor. Aşama değişirken güvertede kalıyor. Her koli iskeleye indiği anda aynı saatle kara yoluna geçiyor. Önceki kayıtlar için akış geçmişi okunuyor. Ekonomi ve talep değişmedi.
- 407 birim testi ve develop kontrolü geçti. 1, 4, 8 kolide 5 ms aralıklarla teslim zinciri sayıldı. Chrome’da dört hedefli test ve dört küçük ekran incelemesi geçti. İlk Sefer’de altı an yakından incelendi. Çevrimdışı sürüm `tmp/Griduza-1.5.18.html`. Canlıya 1.5.17 kaydıyla geçiş denendi. ADB cihaz göstermedi. Fiziksel telefon, dinleme ve gerçek oyuncu gözlemi açık.
- **Yalnız deney.** `tmp/Griduza-Hatti-Tasi.html` 25’te hazır ağla açılır. Hat değiştirip geri almada 86 → 82 → 86 kredi. 12 ağda 13 gerçek hamle karşılaştırıldı. `tmp/transfer19.patch` çalışma alanında 4cb725e üzerine uygulanabilir. Küçük kartın alt satırı ve kısa yoldaki koli aralığı son inceleme istiyor. Ayrıntılar görev dosyasında. Deneme dosyalarını Git’e ekleme.

### 31 Aralık 2026 · Claude · 1.5.17 · Şehir Sözü

- **Oyuncunun yeni kararı.** 24, 25 ve 32’yi geçmiş oyuncu “Bölümler” kartındaki kapalı satırdan bir şehre söz verebilir: o şehre hiç eksik gönderme, kredi sınırını aşma. Satır açılmazsa dokunuş sayısı aynı. Söz yıldızı, kilidi ve bölümü etkilemez. Tablo ve hesap `src/vow.js`, kayıtta yalnız seçilen şehir (`s.vow`).
- **Karşıt çözümler.** 24 Beşiktaş “vapur doğu+ikinci”, Üsküdar “ikinci+depo”. 25 Tokyo “taşı 48”, Yokohama “taşı 24”. 32 İstanbul “iki kez taşı”, Bursa “ikisine Gebze, kara”. Altısında da doğru söz tutuluyor, karşısı kalıyor. 25’te “geniş Yokohama + ek” iki şehri de besliyor ama sınırı 20 kredi aşıyor.
- **Haritada.** Seçilen şehrin adında kalkan. İlk eksikte kalkan ve kapı bir kez tepki verir, kalkan kırık kalır. Sınır aşılırsa kredi göstergesi tepki verir. Şehir kartı, aşama planı ve sonuç aynı tek gerekçeyi gösterir. Sonuçtan öteki şehre söz verilebilir.
- **Bulunan ve düzelen hata (1.5.16’da da vardı).** Kasaların yarısı kırılınca oyun yardım için kendisi duruyor, ama ekran bazen yenilenmiyordu: düğmede “Duraklat” kalıyor, uyarı çıkmıyor, oyun donmuş gibi görünüyordu. Kullanıcının “neden bitiyor anlamıyorum” sözüyle ilgili olabilir.
- **Kaybetme kartında eksik neden.** 281 kayıp ağın 19’unda kart “şehir paketsiz kaldı” diyor ama neden resmi çıkmıyordu (23, 26, 28 ve 31). Şimdi hepsinde çıkıyor: merkeze hiç hat girmiyorsa işaret merkezin üstünde, bu aşama kâğıt üstünde yetiyorsa aynı şehrin kısa kalan öteki aşaması, komşu fabrika da en çok ürettiği kadar sayılıyor (`src/loss.js`). Önceden neden gösterilen 262 ağdan yalnız birinin metni değişti (“Parma Milano + kapı”, ilk adım eksik), daha doğru fabrikayı gösteriyor.
- **Görsel düzeltmeler.** Paket sayısı dolup düzen eksik kalınca koliye tik (01–08). Üstteki koli 1.5.15 kolisiyle aynı bantlı. “→ ← ↓ ↗” artık yazıyla aynı kalınlıkta (`src/arrows.woff2`, 476 bayt). Aynı turda kutlayan şehirler 70 ms arayla başlar. 25’te taşınan hatta hayalet koli yok, 30 ve 26’da aşama geçişinde parlama yok, bu yüzden dokunulmadı.
- **Atölye deneyi durduruldu, yayımlanmadı.** Merkez fiyatına (50) iki yuvalı yapı altı haritada denendi (20, 22, 24, 29, 30, 31). Sayım doğru, kaybolan veya çoğalan paket yok. Ama aynı krediyle hep doğrudan hattan kötü: 29’da 144 krediyle 1 eksik, doğrudan hat 92 krediyle eksiksiz. Neden: her şehrin iki kapısı var, iki fabrika ayrı hatla aynı 4 paketi atölyesiz taşıyor. 20’de atölyeye yer bile kalmıyor. Yalnız baştan kurulan ağlar arandı, sonradan taşıma denenmedi. HTML hazırlanmadı.
- **Kanıt.** Yerel: 406 birim testi, biçim, denetim, derleme ve çevrimdışı paket temiz. 32/32 bölümde bilinen ★★★ ağları duruyor. İlgili tarayıcı testleri 59/59, neden düzeltmesinden sonra kaybetme testleri 10/10. 1.5.13’ten 32 kayıt yeni sürümde açılıyor. GitHub: ilk aday a1d6111 kırmızıydı (yeni ok daha dar olduğu için 8. bölümde satır kaydı, bir de yeni testin süresi 30 saniyeye sığmadı). Ok eski genişliğine getirildi, teste süre verildi. İkinci gönderim 975e83b de kırmızıydı: oyunla ilgisiz iki uzun test (`levels.spec.js`, “ten real turns…” ve “a line that starves…”) yavaş makinede 30 saniyeyi aştı, sonraki iki koşuda geçti. Yayından sonra ikisine 120 saniye verildi, beklentiler aynı. Yayımlanan b9a5f3f’te develop’un bütün parçaları yeşil. Canlıda ilk bölüm dokunarak oynandı, ilk teslimatlar geldi, 1.5.13 kaydı açıldı, sayfa hatası yok.
- **Ölçülmeyen.** Telefon bağlı değildi: 26’nın sonu yalnız benzetimde dikey ve yatay görüldü. Ses dinlenmedi, teslimat seslerinin yığıldığı bir an kaydedilmedi. Oyuncunun kalkanı ve sözü ne kadar anladığı bilinmiyor.
- **Kullanıcıya tek soru:** “Hangi şehrin neden eksik kaldığını haritadan anlayabildin mi?”
