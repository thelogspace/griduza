# Griduza · Claude ve Codex

## Durum

**1.5.21 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.21) · Oyun ve etiket a5a644e. **Sıra Claude’da.** [1.5.22 · Liman vardiyası](CLAUDE_TASKS.md) · [İnceleme ve denge ölçümleri](ANALIZ_1520_VE_SONRAKI_PLAN.md).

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
- Atölye (iki fabrikanın paketini çift yükleyen yapı) oyuna girmedi. Altı haritada aynı krediyle doğrudan hattan geri kaldı. Yeniden denemeden önce iki kapılı şehir kuralına bak, ayrıntı arşivdeki 1.5.17 kaydında.
- Sefer merkezi canlıya girmedi. Bir seferi bir tur erken kaldırmak yalnız 18’de sonucu değiştirdi (26 → 22 eksik, izin 23), 23 ve 28’de 1–2 paket. Geç kalkış hiçbir sahnede sonucu değiştirmedi, en iyi kazancı 23’te 1 paket. Depo her yerde daha güçlü.
- **Kullanıcı bildirimi, 31 Aralık:** “2. ve 3. bölümü bir miktar kolaylaştıralım, çok zor olmuşlar.” Bu, erken bölümler için ilk gerçek oyuncu kanıtı. 1.5.11’de haritalar ve 02’nin yıldız sınırları rahatladı. Yeterli mi, kullanıcıdan duyulmalı.
- Sürüm kuralı araçta: 1.5.99 → 1.6.0, 1.9.99’da durur. 2.0.0 için ayrı karar gerekir.
- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. 02–04 revizyonu 1.5.10’da yapıldı. 07 ve 08 sınırlarını koru. İkisinde de ikinci ★★★ ağ var (07 134 ve 138, 08 144 ve 150 kredi, `tests/unit/levels.test.js`). Eski “bulunamadı” notu yanlıştı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en çok N”, “yakında”. Aynı şeye iki ad verme.
- Sakin Hafta yalnız yeni Sonsuz Ağ oyunlarında (v3) canlıda. Ayrı 17. hafta deneyi tmp/Griduza-1.2-hafta.html onaysız kalıyor. 07’de köprü yok.
- **JS 684.395 / 720.000 bayt**, gzip 230.680 / 250.000 (1.5.19: 718.548 / 238.374). Derleme three.js’in kullanılmayan parçalarını çıkarıyor (`vite.config.js`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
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

### 1 Ocak 2027 · Codex · 1.5.21 incelemesi

- Otomasyon raporu yerel projeye gelmedi. 1.5.20 ve 1.5.21 yayınları kontrol edildi, rapor ve yeni görevler burada hazırlandı. Canlı 1.5.21’de iki hat arasına 5,6 sn koyunca 1/40 ve 106 kredi görüldü.
- Son belge gönderiminin 06 çift dokunma kontrolü kırmızıydı. İki dokunuş arasını testte 120 ms’ye sabitledim. Hedefli Chrome testi geçti. Oyun kodu ve sürümü değişmedi.
- 32 haritadaki ucuz bağlantı deneyi son altı bölümün beşini geçti. 28 için iki ★★★ çözümünü koruyan aday var. 32’de Bursa sözünü bozan ayar elendi. Yeni paketin ana hedefi isteğe bağlı uzun vardiya, üretim görselleri ve haritada yardım. İnsan gözlemi, fiziksel cihaz ve ses dinleme açık.

### 1 Ocak 2027 · Claude · 1.5.20 ve 1.5.21 · Şehri yakından gör

- **Harita.** Açılış kadrajı telefonda yaklaşık 1,5 kat yakın. Merkez yerleştirilecek bölümlerde bütün tahta görünür. Gölgeler yere düşüyor, kareler yalnız çizerken var, beslenen şehir büyüyor. Akış sürerken yalnız adlar, sayılar ve düğmeler kalıyor. Kaybedince “Haritaya bak” tek düğme bırakır.
- **Yatırım provası.** Süreli bölümde hat kartı Genişlet, Önce X ve Taşı seçeneklerini yan yana verir. Seçilenin sonucu iki şehir adında ve haritada çizilir, yalnız alttaki düğme öder. Merkez kartında raf ve kapı da böyle. Hesap bölüm sonuna kadar, işe yaramayan seçenek “Fark etmez” der ve ilk sıraya gelmez. Kod `src/timed.js` ve `src/inspection.js`.
- **Hareket.** Kararın ilk paketi parlak gider, varınca şehir karşılık verir. 01–08’de ilk paket, kutusu şehre görünür biçimde varınca sayılır. Kredi aşama rozetinden sayaca uçar.
- **Yan düzeltmeler.** Binaya hızlı çift dokunuş açılan kartta 20 kredi harcayabiliyordu, bina kartlarının düğmeleri artık yarım saniye bekler. Silerken açılmamış şehrin soluk adı altındaki hattı kapatmaz.
- **1.5.20’de ağır hata, 1.5.21’de düzeldi.** İlk hat kurulunca oyun kendiliğinden başlar. İkinci hattı birkaç saniye geç çizen oyuncuda merkez doluyor, fabrika duruyor ve “ilk kutu ne zaman varır” hesabı sonsuz çıkıyordu. Oyun da bekliyordu, sayaç 0’da kalıyordu. 200 tarayıcı testi ve GitHub bunu görmedi, çünkü testler hızlı çiziyor. Canlı denemede bulundu, yaklaşık yarım saat canlıda kaldı. Hem birim hem dokunma testi eklendi, ikisi de eski kodda düşüyor. Ders: yeni testte oyuncunun yavaş davrandığı hâli de dene.
- **Kanıt.** 416 birim testi, biçim, denetim ve boyut temiz. GitHub develop’un bütün parçaları iki sürümde de yeşil. Son kodla yerelde 201 tarayıcı testinin 199’u geçti. `levels.spec.js:182` yük altında bir kez düştü, üç tekrarda geçti. 1.5.13’ten 32 kayıt açılıyor. Önizleme ile gerçek sonuç yararlı, faydasız ve aktaran üç ağda aynı. Canlıda ilk teslimat ve eski kayıt, çevrimdışı `tmp/Griduza-1.5.21.html` dosyasında ilk teslimat doğrulandı. `ending.spec.js:148` ve `levels.spec.js:719` yerelde ekran kartıyla düşer, yazılım kipinde geçer. Eski sürümde de böyle.
- **Bölüm ve rakip raporu.** 32 bölüm için 668.981 hesaplanmış oyun. Akış 1× hızda bölüm başına 14–42 saniye, toplam yaklaşık 14 dakika. 6 bölümde tek ★★★ şeması bulundu (07, 09, 15, 17, 19, 20). Son altı bölümün beşini en basit kural kazanıyor (27, 28 ve 32’yi ★★★ ile), 02–08’de ise takılıyor. Zorluk eğrisi ters. Bulunan şema sayısı en az değerdir. Yerel rapor `tmp/1520/rapor/index.html`, araçlar `tmp/1520`.
- **Yapılmadı.** 29’un iki anı (isteğe bağlıydı). İnsan gözlemi, ses dinleme ve gerçek telefon yok. Uyarı görüntüsünde “nerede” ve “neden” görünüyor, “hangi hamle” için hâlâ karta dokunmak gerekiyor.
- **Kullanıcıya tek soru:** “Hattı taşırken hangi şehrin desteği kaybedeceği belli oldu mu?”
