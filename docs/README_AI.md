# Griduza · Claude ve Codex

## Durum

**1.5.26 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.26) · Oyun ve etiket ca292ae. **Sıra Claude’da.** [1.5.27 uygulama paketi](CLAUDE_TASKS.md) · [32 bölümün strateji planı ve ölçümü](STRATEJI_32.md).

**Kayıt nesli.** Anahtarlar `griduza.2.*`, yeni sıfırlama yok. Bir haritanın dalgası değişince eski hali `was` altında kalır. Yarım oyun kendi dalgalarıyla biter, yeniden başlatınca yeni dalga gelir. Sürümü artırılan her haritaya `was` ve `tests/unit/former.json` satırı ekle. Birden çok eski dalga varsa `was` bir listedir (22).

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
- **JS 708.434 / 720.000 bayt**, gzip 242.202 / 250.000. Derleme three.js’in kullanılmayan parçalarını çıkarıyor (`vite.config.js`, 1.5.24’te hareket oynatıcı ve geri okuma da). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 1.5.23 haritaları yalnız `tests/fixtures/maps.json` içinde, kural testleri için. Oyunda eski dalgalar `was` altında durur (18, 29, 30 için bir, 22 için iki).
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

### 2 Ocak 2027 · Codex · 1.5.27 uygulama devri

- Kullanıcı amaç, hikâye, Türkçe, yatırım kararları, kısa bölümler ve etkileşimle ilgili iyileştirme istiyor. [Paket](CLAUDE_TASKS.md) yedi rakibin tasarımından çıkarımları, 32 bölümün ayrı görevini ve yayın koşullarını içeriyor. Önce 18 ve 22’yi uçtan uca uygula.
- 1.5.26’da kayıtlı 95 ★★★ çözümünün başlangıçlarını yeniden oynattım. 09, 12, 15, 18’de yalnız ilk kurulumla ★★★ mümkün. 30’da dört kayıtta da son komuttan sonra 96 sn, 32’de birinde 170 sn kalıyor. İnsan süreleri ölçülmedi.
- Ekspres hat kapandı. 18’de yerleşim ve kayıt uyumu, 28’de yatırım dengesi, Ova ve geç oyun ekonomisi pakete taşındı. Yalnız belgeler değişti. Canlı hâlâ 1.5.26.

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
