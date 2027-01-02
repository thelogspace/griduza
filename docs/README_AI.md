# Griduza · Claude ve Codex

## Durum

**1.5.27 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.27) · Oyun ve etiket 8f03e36. **Sıra Codex’te.** [Açık işler](CLAUDE_TASKS.md) · [32 bölümün strateji planı ve ölçümü](STRATEJI_32.md).

**Kayıt nesli.** Anahtarlar `griduza.2.*`, yeni sıfırlama yok. Bir haritanın dalgası değişince eski hali `was` altında kalır. Yarım oyun kendi dalgalarıyla biter, yeniden başlatınca yeni dalga gelir. Sürümü artırılan her haritaya `was` ve `tests/unit/former.json` satırı ekle. `was` bir listedir, her aşama tek satır: “tur üretim istek”.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız pakete ait değişiklikleri ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–16, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Geliştirmede yalnız gerekli kısa kontrolleri yap. Tam kontrolü yayın adayına sakla.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve kayıt devamı doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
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
- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. 02–04 revizyonu 1.5.10’da yapıldı. 07 ve 08 sınırlarını koru. İkisinde de ikinci ★★★ ağ var (07 134 ve 138, 08 144 ve 150 kredi, `tests/unit/levels.test.js`). Eski “bulunamadı” notu yanlıştı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en fazla N”, “yakında”. Aynı şeye iki ad verme.
- 07’de köprü yok.
- **JS 718.443 / 720.000 bayt**, gzip 247.056 / 250.000. Derleme three.js’in kullanılmayan parçalarını çıkarıyor (`vite.config.js`, 1.5.24’te hareket oynatıcı ve geri okuma da). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 1.5.23 haritaları yalnız `tests/fixtures/maps.json` içinde, kural testleri için. Oyunda eski dalgalar `was` altında durur (18, 22, 29, 30 için iki, 23, 24, 27, 32 için bir).
- 31’de Pretoria (9,7) uygulanmadı. Kimliği veya yeri değişen bina yarım ağı geçersiz kılar. Dalga değişikliği kılmaz.
- Araştırma merkezinin iki seçeneği var: eksiği kapat, dalgaya hazırla. Nerede şart olduğu [ölçümde](STRATEJI_32.md). Eski ek çıkış deneyini tekrar etme.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Sonsuz Ağ’da 22. haftadan itibaren haftada en fazla bir şehir büyür. 30. haftada oyuncu isterse sürdürür.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Yıldız sınırlarının 32 satırlık tablosu [ölçümde](STRATEJI_32.md). 08 için 150 kredi ve 02–03’ün rahat sınırı kullanıcı kararı. Yıldız, oyun sürerken ulaşılan en yüksek harcamaya bakar. Son anda satılan hat yıldız kazandırmaz. Değişiklikte önce/sonra kanıtı gerekli.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 2 Ocak 2027 · Claude · 1.5.27 · Şehirler neden bekliyor?

**Oyuncu ne görüyor**

- **Neden.** 32 bölümün her biri, kazanılmış olsa da, açılınca kendi nedenini söyler, haritada tek işaret koyar ve bir soru sorar. Kart ilk 1,2 saniyede dokunuşla kapanmaz. Aşama düğmesinde ve yardımda yeniden okunur. “Baştan dene” doğrudan haritaya gider. Yıldız sınırı açılıştan çıktı, yatırım sırasında görünür.
- **Dönüm.** 01 dışında her bölümde, şehir ya da fabrika gerçekten değiştiği aşamada hikâye sürer: “Turgutlu’da mesai bitti. Şimdi Salihli’nin siparişleri artıyor.” Cümlenin adını andığı binanın o aşamada değiştiğini `story.test.js` denetler.
- **Karşılık.** Sonuçta oyuncunun kendi ağının küçük resmi, yanında şehirlerin sonucu ve seçtiği yol: “Senin yolun: Erciş karadan, Van vapurla.” Vapur, geçit ya da birden çok fabrika yoksa bu satır çıkmaz. Her kazanışta görünür. Bir şehir paketinin onda birinden fazlasını alamadıysa cümle “Erciş 640 paket aldı, 90 paket eksik kaldı.” olur. 32’de ilk bölümün küçük merkezi üç şehrin ortasında, kampanya kutlaması yalnız 32/32’de.
- **Bölgeler.** Dört kısa iş adı ve bölüm bittikçe renklenen resim. Kaynağı mevcut kayıt.
- **Yedi bölümün ikinci yarısı.** 18, 23, 24, 27, 29, 30, 32. Hepsinde son hamle en erken 390. turdan sonra gerekiyor ya da başka bir ★★★ yol var. Tablo [ölçümde](STRATEJI_32.md).
- **Bina kartları.** Önce sorun: “Buraya yeterli paket gelmiyor.” ya da “Raflar dolu, yeni paketler kapıda bekliyor.” Hiçbir parça bölüm sonuna dek paket getirmiyorsa ana düğme “Kapat”, satın alma “Yine de kur” olur. Fabrika ürettiğinin hepsini gönderiyorsa söyler.
- **Yatırımın sonucu.** Ek kapı ve araştırma seçiminden on tur sonra haritada gerçek fark yazar: “Merkez ek kapısı · bu hamleyle +5”. Daha önce yalnız hat ve yükseltme söylüyordu. Ek raf söylemez, etkisi yoğunlukta çıkar.
- **Kapanış.** Son paketler varınca harita bir saniye sakinleşir, dokunuş geçer. Kaybedince ilk bir kasalık eksiğin aşaması çubukta işaretli, yanında şehir adı. Kazanınca en değerli hamle: “10. aşamadaki hamlen bu bölümü kurtardı.” ya da “En değerli karar: …”. Hesap aşama başlarının kopyalarıyla yapılır, sayfa yenilendiyse cümle çıkmaz.
- **Üç Mevsim.** Fabrikanın gelecek mevsimki üretimi, büyüyecek şehirle birlikte haritada.

**Yakalanan hatalar**

- Bir kez açılan fabrika üretimi sıfıra inince “hiç açılmamış” sayılıyordu. Oyun o aşamada kaydedilmiyor, hat çizilmiyordu. Açılan bina artık açık kalır.
- Ayarlar altındaki “Nasıl oynanır?” sekmesi geliştirme sırasında bozuldu, tarayıcı testi yakaladı.
- Kenardaki şehirlerin harita işareti ekrandan taşıyordu.
- Yan ekranda açılış kartının son satırları düğmelerin arkasında kalıyordu. 8. bölümde harita işareti anlattığı şehrin adını gizliyor, merkez taslağında ekranda kalıyordu.
- Aşama cümlesi kartta ve görev satırında aynı anda iki kez duruyordu.

**Senin 2 Ocak incelemen.** Hikâye, yeniden erişim, orta değişim ve yolu yansıtan sonuç eklendi. Bütün ★★★ ağların kalan süresi [ölçümde](STRATEJI_32.md), yalnız en ucuzu değil. 18 hedef 1, 29 kavşak ve 32 geniş hâlâ 136, 144 ve 184 saniye komutsuz, dalgaları bunun için değişmedi. Görsel tepki için “dolu merkezin sırası eridi” notunu denedim: 810 geçerli ek kapının hiçbirinde merkez 60 turda yarıya inmedi, kod kaldırıldı. Notun ana klasörde henüz kaydedilmemiş beş satır olarak duruyor, aynısı [arşivde](README_AI_OLD.md). Güncel sürümü çekerken o satırlar çakışır, arşivdeki yeterli.

**Kayıt.** Yıldız sınırı, kredi ve bina yeri değişmedi. Yedi harita için eski dalgalar `was` altında ve tek satırlık kısa yazımla (`begun`, `src/save.js`). 1.5.24, 1.5.25 ve 1.5.26’dan kalan yarım oyunlar eski dalgasıyla bitiyor, yeniden başlatınca yenisi geliyor (`former.json`).

**Kanıt**

- 799 birim testi, 228 tarayıcı testi ve GitHub kontrolü yeşil. İlk tam turda yerelde bir test düştü ve gerçek hata gösterdi: kazanılmış bölüm yeniden kazanılınca sonuç kartı açılmıyordu. Düzeltildi.
- Araştırma seçiminin on tur sonrası notu oyunu durduruyordu. Elle denerken çıktı, düzeltildi, tarayıcı testi eklendi.
- 1.5.26’nın gerçek koduyla yazılmış yedi yarım oyun (18, 23, 24, 27, 29, 30, 32) 1.5.27’de kendi dalgasıyla üç yıldızla bitti. Eski dalga yeni hikâyeyi anlatmaz.
- Açılış, dönüm ve sonuç kartları 360×740, 320×568 ve 740×360 ekranda tek tek görüldü. Çevrimdışı HTML açıldı, ilk teslimat yapıldı.
- Canlıda: 18 ve 30’un eski yarım oyunu kendi dalgasıyla bitti, ilk teslimat ve yenileyince devam, yol değiştirip geri alma, menüde müzik, 32’nin eski ★★★ 108 sonucu. Hata yok.
- JS 718.443 bayt, gzip 247.056. Aşamalar derlemede tek satır yazıldığı için 4.600 bayt geri kazanıldı, kaynak dosyalar okunur kaldı.

**Yapılmayan.** Depoya parça yayımlanmadı, kanıt çıkmadı. 12 ve 15’in dalgası aynı. İnsan oyuncu, gerçek telefon ve kulakla dinleme yok. Diğerleri [açık işlerde](CLAUDE_TASKS.md).

### 1 Ocak 2027 · Claude · 1.5.26 · Yaşayan Şehirler

**Oyuncu ne görüyor**

- **Şehirler.** Altı büyüklük, 22 bölge çatısı ve cephesi yeniden çizildi. Kasaba, apartman, kule ve metropol uzaktan ayrılıyor, gece pencereler yanıyor. Büyüyen şehirde iskele kurulup katlar sırayla yükseliyor. Fabrika, depo ve araştırma merkezi de yenilendi.
- **Kurmadan sonuç.** Her hat önerisi kartta “10 turda Ankara 10 paket daha alır.” der, paket kaybeden şehri de söyler. Süreli bölümde hesap oyunun sonuna kadar. Tam hesap yoksa sayı çıkmaz. Bölüm 01 sade kalır.
- **Taslak silinmiyor.** Parmak erken kalkarsa yol durur. Ucundan sürdürülür, binaya dokununca tamamlanır, Vazgeç siler. Aynı uzunluktaki yollarda parmağın geçtiği taraf seçilir.
- **Kayıp ekranı.** “Sınırı 1 paket aştın.” Dokununca toplamlar açılır ve görünür yere kayar.
- **22 Yük Saati.** Akşam Turgutlu sakinleşir, ikinci zirve Salihli’de olur. Tek hamlelik 92 kredilik ağ artık yetmez, 88 ve 91 kredilik iki farklı ★★★ var.
- **32 Büyük Ağ.** ★★★ sınırı 108. Saklı en iyi sonuç yeni sınırla yükselir, hiçbir yıldız azalmaz.

**Metinler, önce → sonra**

| Nerede                  | Önce                                                         | Sonra                                                                                                |
| ----------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Kayıp ekranı            | 176 paket eksik, sınır 175                                   | Sınırı 1 paket aştın. (Ayrıntı: Toplam 176 paket eksik kaldı. En fazla 175 paket eksik kalabilirdi.) |
| Gelecek aşama uyarısı   | Van sonraki aşamada büyüyecek. Şimdiki hattı ona yetmeyecek. | Van gelecek aşamada her tur 3 paket isteyecek. Gelen hat 2 paket taşıyor.                            |
| Fabrika uyarısı         | … sonraki aşamada bağlı şehirlere yetmeyecek.                | … gelecek aşamada her tur 2 paket üretecek. Bağlı şehirler 3 isteyecek.                              |
| Kredi yetmeyince        | 14 kredi gerekiyor, 6 kredi eksik.                           | 14 kredi tutuyor. 6 kredi daha gerekiyor.                                                            |
| Kalan kredi             | 34 kalır.                                                    | 34 kredin kalır.                                                                                     |
| Dolu çıkış              | Boşta sarı çıkış yok.                                        | Sarı binaların bütün çıkışları dolu.                                                                 |
| Üretim bitti            | Artan sarı paket yok.                                        | Sarı fabrikalarda fazla paket yok.                                                                   |
| Şehir kartı             | 10 turda 7 paket eksik                                       | Son 10 turda 7 paket eksik kaldı                                                                     |
| Eksik nedeni            | Fabrikasından az paket geliyor.                              | Bağlı olduğu yer yeterince paket göndermiyor.                                                        |
| Genişletme boşa giderse | Önce şunu güçlendir: Merkez. Ek kapı +84 paket.              | Sorun Merkez çıkışında. Ek kapı bölüm sonuna dek 84 paket getirir.                                   |
| Terminal                | Fazlası yok, o yüzden paket çıkmıyor.                        | Fazla paket olmadığı için gönderemiyor.                                                              |
| Üç Mevsim               | Antalya 1 yerine 2 paket ister                               | Antalya: talep tur başına 1 paketten 2’ye çıkacak                                                    |
| Mevsim karşılaştırması  | Yeni ağ 20 kredi ucuz. Teslimat %90 yerine %96.              | Yeni ağda 20 kredi daha az harcadın. Teslimat: önce %90, şimdi %96.                                  |
| Kazanç ekranı           | Üçüncü yıldız için 4 kredi daha az harca.                    | ★★★ için 4 kredi daha az harca.                                                                      |
| Kasa kırıldıktan sonra  | Van ✗ 7 yanında “Şehirler paketlerini alıyor”                | Şu an eksik paket yok                                                                                |
| 11 başlangıç            | Önce Malatya, sonra Elazığ büyüyecek. Kısa yol kime kalsın?  | Kısa geçitten tek hat geçer. Hangi şehre verirsin?                                                   |

“En çok” sınır anlamında her yerde “en fazla”, “hat çekmek” her yerde “hat çizmek” oldu.

**Kanıt**

- 779 birim testi geçti, 2 koşullu test atlandı. Yerelde tarayıcı testlerinin tamamı koştu, düşenler düzeltilip yeniden geçti. GitHub `develop` ca292ae için tamamen yeşil. Aynı commit `main` ve `v1.5.26`.
- 32 haritanın hepsi 320×568’de, kayıp ve şehir kartı yatay 740×360’ta açıldı. Taşan yazı yok. 12, 18, 26, 29 ve 32’nin aynı açıdan önce/sonra görüntüleri yerelde.
- Testlerin yakaladığı gerçek hata: kare atlayan yavaş cihazda eksik şehrin kırmızı adı bir tur sönüyordu. Düzeldi. 24’te uyarı halkası köprü tabelasına biniyordu, o da düzeldi.
- 100. haftada üçgen %4–5 arttı (en çok 116.438), çizim 15’ten 21’e çıktı. Kare süresi kıyıda 11,2’den 12,5 ms’ye, dağda 11,5’ten 12,1 ms’ye çıktı, 32’de aynı. Çizim çözünürlüğünü 2 kata çıkarmayı denedim, zayıf cihazda kareyi %12–28 uzattığı için 1,5’te bıraktım. Tablo [ölçümde](STRATEJI_32.md).
- Bölüm 01’de ilk teslimata üç dokunuş ya da tek sürükleme yetiyor, oyun kendiliğinden başlıyor. Ölçüm tek dosyalık HTML’de, internet kapalı, 320×568 ve hareketsiz görünümde yapıldı. 02–04’te ilk akla gelen yanlış hat tek silmeyle düzeliyor.
- JS 708.434 bayt, 1.5.25’ten 2.610 bayt küçük. gzip 242.202.
- Sonsuz Ağ’da kıyı ve dağ 100. haftayı kayıpsız bitiriyor, altı yerde kayıttan açılınca sonuç aynı.
- Canlıda: gerçek 1.5.25 koduyla yazılmış yarım 22 (tur 300) eski dalgasıyla 92 kredi ve 186 eksikle ★★★ bitti. 108 krediyle ★★ saklanmış 32 kartta ★★★ 108 gösteriyor. İlk teslimat, yenileme sonrası devam, yol değiştirme ve geri alma (116 → 110 → 116), menü müziği çalışıyor.
- GitHub iki kez kırmızı verdi. İlki 2 kat çözünürlüğün yüküydü, geri alındı. İkincisi yavaş makinede dolan 30 saniyelik test süresi. GitHub’da test başına süre 60 saniye oldu, denetimler aynı.

**Karar: ekspres hat kapatılsın.** 18, 22 ve 30’da sonucu mevcut önceliği değiştirmekle aynı. Tek kazancı bir dokunuş, bedeli yeni bir kural. Kodu depoya girmedi.

**Açık.** İnsan oyuncu, gerçek telefon ve kulakla dinleme yapılmadı. Diğerleri [açık işlerde](CLAUDE_TASKS.md).
