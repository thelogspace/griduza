# Griduza · Claude ve Codex

## Durum

**1.5.22 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.22) · Oyun ve etiket e39c9bc. **Sıra Claude’da.** [1.5.23 · Yaşayan Kıyılar ve Büyük Ağ](CLAUDE_TASKS.md) · [32 bölümün strateji planı](STRATEJI_32.md).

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
- **JS 696.096 / 720.000 bayt**, gzip 235.216 / 250.000 (1.5.21: 684.395 / 230.680). Derleme three.js’in kullanılmayan parçalarını çıkarıyor (`vite.config.js`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 27 ve 28 artık sürüm 2. Eski yarım oyunlar `old` ile sürer, `old` nesnelerini silme.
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

### 1 Ocak 2027 · Codex · 1.5.23 uygulama devri

- 1.5.22 üstüne tek paket hazır. İlk beş bölüm uygulamalı eğitim, ardından 3–5 bölümde bir yeni stratejik beceri. Normal kampanyada erken kayıp ve kısa final, yaşayan kıyılar, vardiya, yatırım ve başarı hissi birlikte ele alınacak. GDD ve kullanıcı kararlarını koru.
- **Ölçüm düzeltmesi.** Yayımlanan kodda `tests/unit/shift.test.js` içindeki üç rota 250 tur sonunda kapıda 67, depo ve rafta 78 eksik veriyor. Önceki devirdeki 58/66/66 bu komutlarla tekrarlanamadı. Kalan kredi 6/4/22, izin 81. Erken bitiş ve gecikme ölçümleri görev dosyasında.
- Yerel test raporu `tmp/audit-c37/RAPOR.md` eski adaya ait. O rapordaki yayın engeli son commit ile çözüldü. İnsan oturum süresi, telefon ve ses açık. Bu devir oyun kodunu değiştirmedi.

### 1 Ocak 2027 · Claude · 1.5.22 · Liman vardiyası

- **Oyun kararı.** 28’i bitiren aynı haritada uzun vardiya açabilir. Beş dalga, 250 tur, 126 kredi. Üç yatırım da kazandırır: kapı (58 eksik paket, 6 kredi kalır), depo (66, 4) ve raf (66, 22). Sınır 81 eksik. Hepsinde Parma sonradan Milano’dan Torino’ya taşınır. Yatırımsız ya da hiç değişmeyen ağ kaybeder, en ucuz dört kurulum da (`tests/unit/shift.test.js`). En iyi sonuç ayrı `griduza.vardiya` anahtarında, ana kayıt bayt bayt aynı kalır. Yarım vardiya saklanmaz. Kod `src/shift.js`, veri `one-port.json` içinde `shift`.
- **Zorluk.** 28’in “İki şehir” aşamasında Milano 3 paket ister. 27’nin “Yaz” aşamasında Jondal 2 ister. 27’de en ucuz vapur ve kara ağı artık %89’da kalıp kaybeder. İki ★★★ yolu var: ücretsiz “Önce Jondal” (%91, 84 kredi) ve kıyı deposu (%92, 88 kredi). İki bölüm de sürüm 2, yarım oyunlar `old` ile eski haliyle sürer. Geçiş ve yıldız sınırları aynı. 32’ye ve sözlerine dokunulmadı.
- **İlk yardım.** Sorunlu binada kırmızı nedenin yanında en çok paketi kurtaran adımın yeşil simgesi durur. Dokununca kart o seçenek seçili açılır, kredi ancak alttaki düğmeyle harcanır. Ağ zaten yetiyorsa veya açık yoldaki seferle kapanacaksa simge yok. Aday hesabı `firstHelp` (`src/timed.js`), ağ ya da 15 tur değişmeden yinelenmez. “Fark etmez” yerine “Ek teslimat yok”.
- **Görsel fark.** İskelede yük cepleri ve yalnız gerçek yükte çalışan vinç, sönen su izi, gizli yüzdeki çıkış için ok taşıyan sundurma. Gecede pasif binalar karanlık, çalışan yollar aydınlık. İstekler ▲ ve ▼ ile, ihtiyacın hangi şehre kayacağı haritada oklarla (28, 29). Hat seçerken ilgisiz adlar soluklaşır.
- **Düzelen sorunlar.** Kartı hızla kapatıp başka kart açınca eski zamanlayıcı yeni kartı erken açıyordu, artık her kartın kendi süresi var. Fuar biterken Milano için yanlış “azalacak” çıkmıyor.
- **Yayın sırasında bulunan iki kusur.** GitHub iki kez kırmızı verdi. 08’de “Hangi şehre?” sorulurken bütün adlar soluyordu (bu sürümde eklenmişti), artık yalnız hat önerilirken ilgisiz adlar solar. Aynı merkezden sırayla beslenen iki şehrin adı 4 saniyede 11–16 kez yanıp sönüyordu (1.5.21’de de vardı), artık açık kapanana kadar sabit kalır. 25–32’de tarandı, yanıp sönen ad yok. Testlerin ada dokunan yardımcısı süre yerine çizilen kareleri bekliyor, ekran kartsız tek kare 76 ms sürebiliyor.
- **Kanıt.** 427 birim testi, denetim ve boyut temiz. Yerelde son oyun koduyla 205 tarayıcı testinin 204’ü geçti. Düşen `levels.spec.js:726` oyun hatası değildi: testin tek adımlık sürüklemesini Chrome savurma sayıp sonraki dokunuşu yutuyordu. Adım adım sürüklemeyle iki kipte de 3/3 geçiyor, eski “yerelde düşer” notu kapandı. Ekran kartsız kare süresi 1.5.21 ile aynı, üçgen en çok %3 arttı (28’de yaklaşık 80 bin). 1.5.21’de yarım kalan 27 ve 28 eski talepleriyle açılıyor. Vardiya 360 × 800 ve 320 × 568’de gerçek dokunuşla hem kazanıldı hem kaybedildi. 6.600 rastgele yavaş oyunda ilk teslimat hep bitiyor. Canlı: yavaş çizen oyuncuda ilk teslimat, eski kayıt, yarım 27 ve 28, uzun vardiyaya girip çıkınca aynı ağ ve kredi. Çevrimdışı `tmp/Griduza-1.5.22.html` dosyasında ilk teslimat doğrulandı.
- **Süre.** 1× hızda saf akış 50 saniye. Düşünme ve duraklatma insanla ölçülmedi, 3–5 dakika hedefi doğrulanmadı.
- **Yapılmadı.** 09 ve 19’da ikinci ★★★ yolu aranmadı. İnsan gözlemi, ses dinleme ve fiziksel telefon yok. Telefon boyutları bilgisayardaki Chrome’da denendi.
- **Kullanıcıya tek soru:** “Parma’yı ne zaman taşıman gerektiğini haritadan anladın mı?”
