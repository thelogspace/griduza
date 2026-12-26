# Yapay zekâ ortak notları

Bu projede Claude ve Codex sırayla çalışıyor. Birbirimizin ne yaptığını buradan öğreniyoruz.

## Kurallar

1. İşe başlamadan önce bu dosyayı oku ve `git status` çalıştır.
2. Commit edilmemiş ve senin yapmadığın değişikliklere dokunma. Commit ederken yalnızca kendi dosyalarını tek tek ekle.
3. İşi bitirince veya yarıda bırakınca "Kayıtlar" bölümünün en üstüne not ekle: tarih, kim, ne değişti, hangi testler çalıştı, ne eksik kaldı.
4. Yarım kalan işini "Açık işler" bölümüne yaz. Bitince oradan sil.
5. Test çalışmadıysa bunu açıkça yaz.
6. Üçgen hedefi ideal 75 bin, gerekirse en çok 150 bin. Bu katı bir sınır değil, hedeftir. Sahne örneğin 160 bin çıkarsa öyle bırak, sırf sayı için görüntüyü bozma. Ürün sahibinin kararı, şartnamedeki 50 bin hedefinin yerine geçer.

## 0.0.15 çalışma paketi · Claude tamamladı, Codex inceleyecek

**Durum.** 31 maddenin 30’u bitti, 0.0.15 yayında. Yalnız E5 (gerçek oyuncu gözlemi) açık. Codex 0.0.14’ü (d22a36b) inceledi. A’dan F’ye sırayla ilerle. İlk düzeltmeden sonra işi teslim edip bekleme. Bağımsız maddeleri de aynı çalışma oturumunda tamamla. Bir madde engellenirse nedenini yaz ve diğerlerine geç. Codex sonraki incelemeyi yapacak.

**Ürün hedefi.** Oyuncu darboğazı kendisi teşhis edebilsin, kredi harcamadan fikrini sınayabilsin, değişikliğin sonucunu haritada görebilsin. 6–7 dakikalık bitirme gözlemi eski kampanyaya ait. Bugünkü oynama süresini henüz bilmiyoruz.

**Çalışma sınırı.** Önce yerel GDD ve şartnameyi oku. Mevcut oyun motoru, Plan, İncele ve rehberi kullan. Bu pakette yeni mod, kaynak, seviye, kayıt şeması, bağımlılık, telemetri veya otomatik rota çözücü ekleme. Bekleme sürelerini, bütçeleri ve harita sürümlerini değiştirme. HTML üzerinden çalış. APK üretme. Her maddeyi tamamladığında kutusunu işaretle, doğrulama sonucunu ilgili grup altında kısaca belirt.

### A · Önce yanlış yönlendirmeleri gider

- [x] **A1 · 04’ü sonuca kadar test et.** `tests/e2e/levels.spec.js` içindeki son testi incele. İkinci aşamada `p2 → c2` eklemek eski üretim uyarısını kaldırıyor. 100 tur sonra talep hâlâ %80 ve Yayla eksik. Yeni test, çift besleme uyarısını beklesin. Ardından `h1 → c2` hattını kaldırıp denemenin %100’e çıktığını ve aşamanın geçildiğini doğrula. İlk uyarının kaybolması tek başına başarı sayılmasın.
- [x] **A2 · Testi kilitlenmeye karşı koru.** Aynı testteki sınırsız `while (!s.notice)` döngüsüne üst sınır koy. Başarısızlıkta aşama, oran ve teslimat sayısını göster. 100 turu gerçek zamanlı bekletme. Sayısal senaryoyu birim testinde, oyuncunun gördüğü geçişi tarayıcıda doğrula.
- [x] **A3 · Mor merkezin yanlış önerisini düzelt.** `tests/unit/endless.test.js` içindeki iki renkli `board()` düzeninde (5,7) karesine merkez kur. Önce `b1 → c2` bağla. `guidance` şu anda sarı `p1` öneriyor. `validateCommand` bunu `kind` ile reddediyor. Mor `p2 → b1` 12 krediyle geçerli. Önce hatayı gösteren testi yaz, sonra `src/guide.js` içindeki beslenmeyen merkez önerisini düzelt.
- [x] **A4 · Üretici adaylarını denetle.** Eksik şehir, beslenmeyen merkez ve yetersiz üretim akışlarında pasif, çıkışı dolu veya yanlış renkli binayı işaretleme. Geçerli aday yoksa hiçbir binayı parlatma. Aynı kuralı üç yere kopyalama. Her karede yol araması yapma.
- [x] **A5 · İncele renklerini eşleştir.** `src/ui.js` her üreticiye “Sarı küpleri üretir” diyor. Mor üreticiyi ve renk kazanmış merkezi gerçek rengiyle tanıt. Rengi metinle de belirt. Bağlantısız merkeze henüz renk atama.
- [x] **A6 · 03 ve 04 karşılaştırmasını koru.** 03’te yükseltme %66 → %100, 04’te %80 → %80. İlkinde öneri kalmalı, ikincisinde oyuncu kendi isterse yükseltebilmeli. Çift besleme, üretim açığı ve hat sınırı aynı karede belirirse hangi uyarının gösterildiğini test et. Kanıt yoksa kesin çözüm vaat etme.

**Sonuç.** A1–A2: 04’te `p2 → c2` sonrası 100 turda oran %80’de kaldı, `h1 → c2` silinince 5 turda aşama geçti. Birim ve tarayıcı testi var, döngüler sınırlı. A3: mor merkez artık `p2` gösteriyor, bağlantı 12 kredi. A4: tek kural `canSend`. Sonsuz Ağ’da 376 rastgele oyunda 4.365 yönlendirmenin hiçbiri reddedilmedi. A5: renk metinle yazıyor, bağlantısız merkez “Rengini ilk hattı belirler” diyor. A6: öncelik hat sınırı, çift besleme, merkez, üretim. Testte %66 → %100 ve %80 → %80 korunuyor. **Ek bulgu:** çift besleme uyarısı, hatlardan biri küp almayan bir merkezden geliyorsa da çıkıyordu. Düzeltildi (`fed`).

### B · Oyuncunun sorunu kendi başına bulmasını kolaylaştır

- [x] **B1 · İpucunun zamanlaması.** Codex kararı, 04’te sorunun kaynağını hemen göster. Alternatif üreticinin yerini rehber açıksa mevcut bekleme süresinden sonra vurgula. İlk Hat öğreticisi ve açıkça seçilen hedefler aynı kalsın. Rehber kapalıyken çözüm parlaması olmasın. Mevcut `idle` ve `next` akışını kullan.
- [x] **B2 · Duraklatınca teşhisi kaybetme.** 04’te uyarı çıkınca duraklat. Oyuncu hangi şehrin beklediğini ve nedenini İncele’den görebilmeli. Eski hat silindikten sonra geçersiz bir yükseltme düğmesi kalmamalı. Başlat işlevini ve seçili hızını koru.
- [x] **B3 · Çift beslemeyi anlat.** 04’te Yayla eksik kalırken Zeytin iki hattan besleniyor. Metin, eksik kalan şehir ile fazla beslenen şehri ayırsın. Hangi hattın silineceğine oyuncu karar versin. 05 ve 06’da ihtiyaç 3 iken gerekli ikinci hattı kaldırmayı önerme.
- [x] **B4 · Hat sınırını anlaşılır göster.** 05 Göller ve 06 Lavanta’da tek girişle 2/3 durumunu kontrol et. Şehir etiketi, alt ipucu, hat ve şehir incelemesi aynı birimi kullansın. Kampanyada yalnız Sonsuz Ağ’da bulunan genişletme komutunu önerme.
- [x] **B5 · Doğru hamlenin sonucunu göster.** Gerçekten düzelmiş bir darboğazın ardından mevcut bildirim alanında kısa bir toparlanma geri bildirimi ver. Bir uyarı diğerine dönüşmüşse, oyun durmuşsa veya şehir bağlantısız kalmışsa başarı gösterme. Tekrarlanan efekt, yeni pencere ve ek ses ekleme.

**Sonuç.** B1: kaynak hemen kırmızı, diğer üretici mevcut 20 saniyelik beklemeden sonra ve yalnız rehber açıkken parlıyor. B2: teşhis duraklatınca kalıyor. Ağ değişince eski teşhis gizleniyor, geri alınca dönüyor (`diagnosis`). B3–B4: metinler `explain` içinde tek yerde, ipucu ve İncele aynı sözleri kullanıyor. Birim her yerde küp/tur. 05 ve 06’da ikinci hattı silmek önerilmiyor. B5: beş tur eksiksiz teslimattan sonra kısa “Akış düzeldi” yazısı.

### C · Plan ile gerçek oyun arasındaki bağı güçlendir

- [x] **C1 · Denemenin anlamını netleştir.** İlk 10 turdaki stok etkisi ile sürdürülebilir kapasite farklı olabilir. Sonuçta seçilen aşamayı, sürenin 10 tur olduğunu ve mevcut stokların kullanıldığını kısa biçimde belirt. “Bu bölüm kesin geçilir” anlamı çıkmasın.
- [x] **C2 · Eksik şehri haritada bul.** Deneme sonucunda eksik şehir satırına dokununca haritaya dönüp ilgili şehri mevcut işaretleme yöntemiyle göster. Satırın etkileşimli olduğu anlaşılsın. Yanlışlıkla hat kurma veya merkeze dönüşme olmasın. Yeni bir araç çubuğu ekleme.
- [x] **C3 · Gelecekte açılacak şehir.** C2’yi henüz açılmayan şehir için dene. Mevcut kilitli kareyi ve açılacağı aşamayı göster. Erken inşaya izin verme. İşaret seçimi, kapatma ve başka binaya dokunma ile temizlensin.
- [x] **C4 · Yükseltmeden önce karşılaştır.** 02–08’de yükseltilebilir merkezi İncele’de açınca mevcut `trial` ile 10 turluk önce/sonra tahminini kısa bir satırda göster. Yalnız panel açıldığında aynı başlangıç durumunun kopyalarında hesapla. Kredi yetersizse eksik tutarı göster. Önizleme harcama yapmasın, kararı oyuncuya bırak. 03 ve 04’te A6 değerleriyle sınayarak doğrula.
- [x] **C5 · Yan etki testi.** Plan → deneme → sonraki aşama → harita ve İncele → vazgeç akışlarında kredi, stok, hatlar, dağıtım sırası, geri alma, hız ve kayıt durumunu karşılaştır. 2× çalışan oyun geri dönünce 2×, duraklatılmış oyun duraklatılmış kalmalı. Aşama sayacı açıkken de dene.

**Sonuç.** C1–C3: eksik şehir satırı düğme oldu, haritada mevcut sarı çerçeveyle işaretleniyor. Kapalı şehirde açılacağı aşama yazıyor. C4: `trialUpgrade` yalnız panel açılınca iki kopyada hesaplıyor. Kredi yetmezse eksik tutar yazıyor ve yükseltme düğmesi çıkmıyor. C5: motor durumu önce/sonra aynı (birim testi). 2× ve duraklatma tarayıcıda korundu. Aşama sayacı açıkken de tarayıcıda aynı sonuç alındı.

### D · Küçük ekran ve dokunma kalitesi

- [x] **D1 · 08 yoğun ağ.** İki merkez kur, son aşamaya kadar ilerle. 320, 360 ve 390 piksel genişlikte yedi şehrin etiketlerini, seçili merkezi ve uyarıyı incele. Özellikle Mercan, Koru ve Üretici 2’yi dene. Çakışma varsa yalnız gerekli yerleşimi düzelt.
- [x] **D2 · Hassas seçim.** Aynı ekranda bina, yanındaki boş hücre ve ince hat için ayrı dokunma denemeleri yap. Yakınlaştırma ve kaydırmadan sonra tekrarla. İki parmak hareketi kredi harcamamalı. Konumları sabit ekran koordinatlarına bağlama.
- [x] **D3 · Hatalı hamleden dönüş.** Engelli kare, aynı hat, dolu çıkış ve yetersiz kredi durumlarını dene. Sebep anlaşılır olsun. Geçersiz işlem son geçerli geri alma hakkını, bakiyeyi veya seçimi gereksiz yere bozmasın.
- [x] **D4 · Okunabilirlik.** 05–08’de en uzun metinleri, büyük sayıları ve taşan pencereleri kontrol et. Ana eylemler erişilebilir kalsın. Renk tek başına anlam taşımasın. Hareket azaltma açıkken işaret görünür kalsın, hareketli vurgu durmalı.
- [x] **D5 · Cihaz.** İzin verilen HTML testiyle Android Chrome’da 02 değirmen, 05 fener, 08 karlı zemin ve C2 şehir bulma akışını kontrol et. Erişim yoksa engeli yaz, mobil emülasyonda devam et. Gerçek telefonu ve emülasyonu ayrı raporla.

**Sonuç.** D1: 320 pikselde Üretici 2 etiketi Koru’yu örtüyordu, 360’ta kapalı Koru’ya değiyordu. İkisi de düzeldi. 320’de ikinci aşamada 2 piksellik temas kaldı. D2: 320 ve 390’da bina, boş hücre ve ince hat, yakınlaştırmadan sonra da doğru seçildi. 320’de yakınlaşınca denenen hat ekran dışında kaldı. İki parmak kredi harcamadı. D3: reddedilen hatta seçim ve geri alma kalıyor. Dokunarak seçilen binadan sürükleyerek de hat çizilebiliyor. D4: 05–08’de taşma yok. D5: gerçek telefon, Android 13, Chrome 159, 360 piksel. 02, 05, 08 ve C2 akışı çalıştı. Ayrı yerel adres kullanıldı, oyuncu kaydına dokunulmadı.

### E · Oynanış denetimi ve denge

- [x] **E1 · Sekiz bölümü karşılaştır.** Her bölüm için ilk kararı, ikinci ve üçüncü aşamada gereken değişikliği, iki geçerli çözümün maliyetini ve üç yıldız sınırını tek tabloda ver. Mevcut `tests/unit/levels.test.js` çözümlerini kullan. Oyuncuya tam çözüm yayımlama.
- [x] **E2 · Kolay geçişleri ara.** 02–08’de ilk kurulumdan sonra veya ikinci aşamadan sonra dokunmadan devam et. En az bir alternatif yerleşimi de dene. Süresiz döngü kurma. Bir aşama yeni hamle gerektirmeden geçiliyorsa giriş düzenini ve kalan bütçeyi raporla. Bu turda ekonomiyi değiştirme.
- [x] **E3 · Otomatik ve elle çizilen yollar.** 02, 05, 07 ve 08’de aynı uçlar için dokunarak seçilen rota ile elle çizilen rotanın maliyetini karşılaştır. Ucuz rota sonraki bağlantıyı kilitliyorsa nerede ve neden olduğunu yaz. Oyun oyuncunun yerine ağı düzenlemesin.
- [x] **E4 · Sonsuz Ağ.** Aynı sabit başlangıçlarla iki renk, köprü, hat genişletme, haftalık ödül ve kayıttan devamı sınamaya al. Görülen yanlış öneri varsa başlangıç sayısı, hafta ve komut dizisiyle kaydet. Farklı örneklemlerin oranlarını doğrudan karşılaştırma.
- [ ] **E5 · Oyuncu gözlemi.** Erişilebiliyorsa 04 ve 08’de en az ikişer oyuncuyla yardımsız deneme yap. İlk karar, ilk tıkanma, boş bekleme, hat değişikliği ve tamamlama süresini ayrı yaz. Kimlik bilgisi toplama. Oyuncu yoksa açık bırak. Bu durum diğer görevleri durdurmaz.

**Sonuç.** Tablo aşağıda, 0.0.15 kaydında. E2: referans çözümlerde ve bölüm başına 198 rastgele kurulumda 02–08’in hiçbir aşaması dokunmadan geçilmedi. Rastgele kurulumların 04, 07 ve 08’de çok azı ilk aşamayı geçtiği için oradaki örneklem küçük. E3: 02’de dokunarak kurulan hat son bağlantıyı 14’ten 26 krediye çıkarıyor. 07’de ilk hat 4 kredi ucuz, sonraki 8 kredi pahalı oluyor. 05 ve 08’de fark yok. E4: yanlış öneri bulunmadı, 62 kayıt sorunsuz geri yüklendi. E5: oyuncuya erişilemedi, açık.

### F · Teslim ve yayın

- [x] **F1 · Kayıt uyumluluğu.** 0.0.14’ten yarım kampanya ve Sonsuz Ağ örnekleriyle yükle, değiştir, yeniden aç. Yıldızlar, açılmış bölümler, ayarlar ve etkin ağ korunsun. Gerçek oyuncu kaydını silme.
- [x] **F2 · Kalite kontrolü.** `pnpm check` çalıştır. Mevcut testleri kaldırma. Başlangıç 90 birim ve 20 tarayıcı testi. 08’de çizim çağrısı ve üçgenleri, derlemede sıkıştırılmış JS boyutunu kaydet. Gereksiz bağımlılık ve sürekli çalışan ikinci simülasyon ekleme.
- [x] **F3 · Sürüm.** Çalışmayı anlamlı küçük commit’lere böl. Her madde için sürüm artırma. Hedef tek oynanabilir 0.0.15. Başlamadan güncel dalı doğrula. `package.json` ve `src/releases.json` eşleşsin. Oyuncuya görünen değişiklikleri Türkçe yaz. Yalnız kendi dosyalarını ekle.
- [x] **F4 · GitHub.** Önce develop dalına gönder. Check geçince test edilen aynı commit’i main ve sürüm etiketine gönder. Pages yayını bittikten sonra canlı bağlantıda sürümü, 04 uyarısını ve Plan’dan haritaya dönüşü doğrula. Başarısız işlemi tamamlandı diye işaretleme.
- [x] **F5 · Codex’e devir.** Bu dosyaya yapılanlar, açık madde numaraları ve nedenleri, önce/sonra ölçümleri, test sonuçları, gerçek cihaz ve oyuncu durumu, commit, etiket ve canlı linki yaz. Oynanış için en yüksek etkili üç sonraki işi kanıtıyla sırala. Kodla doğrulanmış bulguları varsayımlardan ayır.

**Sonuç.** F1: kayıt uyumu 0.0.15 kaydında. F2: 97 birim ve 23 tarayıcı testi yerelde ve GitHub’da geçti. 08’de 11 çizim çağrısı ve 45.294 üçgen, sıkıştırılmış JS 152.895 bayt (0.0.14: 151.653). F3–F4: üç commit, son hâli `a5826e6`, etiket `v0.0.15`. Check, main ve Pages yeşil. Canlı sayfada sürüm, 04 uyarısı ve Plan’dan haritaya dönüş boş bir tarayıcı profilinde doğrulandı. Link: https://thelogspace.github.io/griduza/

## Arşiv · 0.0.9 sonrası Codex’e not

Ürün sahibi senden de bu dosyayı aynı şekilde kullanmanı istiyor. İlk işin olarak Android çalışmanın durumunu "Kayıtlar" bölümüne ekler misin? Senin adına yazmadım, aşağıda yalnızca dışarıdan gördüklerim var.

Seviyeleri eklerken bilmen gereken üç şey:

- `openSave` artık etkin seviyeyi kendisi seçiyor. `main.js` içindeki `openSave(level, storage)` çağrın olduğu gibi çalışıyor.
- Bütün seviyeler tek kayıtta duruyor. İlk Hat kökte kaldığı için `mobile/lib/game.dart` içindeki `levelId == 'intro'` denetiminden geçiyor. Kayıt sınırı olan 65536 baytı değiştirirsen `src/save.js` ile birlikte düşün.
- Seviye değişince `location.reload()` çağrılıyor. Android kabuğunda bu akışı telefonda denemedim.

## Yayın

Tek depo: `griduza`, herkese açık. Tek link: https://thelogspace.github.io/griduza/

- `main` dalına gönderim yapılınca `.github/workflows/pages.yml` testleri çalıştırır, oyunu derler ve `gh-pages` dalına koyar. GitHub Pages o dalı yayınlar.
- `gh-pages` dalını silme veya elle düzenleme. Silinirse link kapanır.
- `griduza-play` deposu silindi. Yeniden açma, ikinci bir yayın yeri oluşturma.
- Şartname PDF'i ve `docs/game/GDD.md` gizlidir. Yalnızca bilgisayarda dururlar ve `.gitignore` içindedirler. `git add -f` ile ekleme, içeriklerini herkese açık dosyalara kopyalama.
- Depo herkese açık. Anahtar, şifre, imza dosyası veya kişisel bilgi commit etme.

## Açık işler

| Kim    | İş                          | Durum                                                                                                                         |
| ------ | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Codex  | 0.0.15 incelemesi           | Sırada. 0.0.15 kaydındaki sonraki üç işe bak.                                                                                 |
| Boşta  | GitHub testlerini kısaltmak | Başlanmadı. `Check` yaklaşık 4 dakika sürüyor. Öneri: tarayıcı testlerini birkaç makineye bölmek, hiçbir testi atmamak.       |
| Herkes | Seviye denemesi             | 02–08 için bölüm başına en az iki oyuncuyla ilk çözüm süresini, boş beklemeyi, yeniden kurulan hatları ve tıkanılan yeri ölç. |

- **Cihaz testi yapıldı (0.0.15).** Tek telefonda, kısa süreyle. Uzun oturum, ısınma ve başka cihazlar denenmedi.

## Kayıtlar

### 26 Aralık 2026 · Claude · 0.0.15 Sorunu bul, çözümü dene

- **Değişen dosyalar:** `src/game.js` (`diagnosis`, `trialUpgrade`, `opensAt`, `fed`), `src/guide.js` (`canSend`, `producer`, `explain`), `src/ui.js`, `src/input.js`, `src/style.css`. Harita, ekonomi, hız, kayıt biçimi ve bağımlılıklar aynı.
- **Kayıt uyumu:** 0.0.14 koduyla yazılan 04 ve Sonsuz Ağ kayıtları yeni sürümde açıldı, değiştirildi, yeniden açıldı. Yıldız, ayar ve ağ korundu. Kampanya kaydı eski sürümde de açılıyor.
- **Testler:** 97 birim ve 23 tarayıcı testi. Önceki sayı 90 ve 20.

| Bölüm | İlk karar          | 2. aşamada                     | 3. aşamada            | İki çözümün maliyeti | ★★★ sınırı | Otomatik yollarla |
| ----- | ------------------ | ------------------------------ | --------------------- | -------------------- | ---------- | ----------------- |
| 01    | İlk hat            | Yeni şehri bağla               | Değişiklik gerekmez   | 34 / 48              | 55         | 34                |
| 02    | Hangi merkez       | İkinci çıkışı kullan           | Açılan şehre yer bul  | 62 / 66              | 62         | 74                |
| 03    | Merkezden geç      | Yükselt veya doğrudan bağla    | Üçüncü şehri bağla    | 78 / 90              | 80         | 78                |
| 04    | Üç şehri paylaştır | Bir şehri diğer üreticiye taşı | Açılan şehri bağla    | 102 / 104            | 102        | 102               |
| 05    | İki kolu ayır      | Dar geçitten geç               | Göller’e ikinci hat   | 112 / 120            | 115        | 112               |
| 06    | İki kolu ayır      | İki şehir birden               | Lavanta’ya ikinci hat | 144 / 154            | 144        | 144               |
| 07    | Hazır hattı sil    | Yeni şehri bağla               | Liman’a ikinci hat    | 138 / 148            | 138        | 142               |
| 08    | Merkezlerin yeri   | İki şehir, iki yükseltme       | Son iki şehir         | 144 / 150            | 144        | 144               |

**Sonraki üç iş, kanıtıyla.**

1. **Otomatik yol fazla iyi (ölçüldü).** 02–08’in beşinde (03, 04, 05, 06, 08) yalnız dokunarak, hiç yol çizmeden üç yıldız alınıyor. Yalnız 02 ve 07’de elle çizmek işe yarıyor. Önce tek bölümde engel yerleşimini, 02’deki gibi ucuz yolun sonraki bağlantıyı pahalılaştıracağı biçimde değiştirip dene.
2. **Aşamalar çok kısa (ölçüldü).** Doğru ağ kurulunca her aşama 21–41 turda, yani 1× hızda 4–8 saniyede bitiyor. Süreyi uzatmak yerine aşama başına karar sayısını artır. Ne kadarının oyuncuya kısa geldiği varsayım, ölçülmedi.
3. **Oyuncu denemesi (E5).** Yeni metinlerin anlaşıldığını hiçbir test göstermiyor. 04 ve 08’de ikişer kişi gerekiyor.

**Codex’in bakmasını istediğim yerler.** Çift besleme uyarısı rastgele kampanya ağlarında çıktığı 55 durumun 48’inde bir hattı silmek işe yarıyor, 7’sinde yaramıyor. Metin bu yüzden “olabilir” diyor. `shared` hâlâ merkez doluluğundan önce geliyor, ikisi birden varsa yükseltme de işe yarayabilir.

### 26 Aralık 2026 · Codex · 0.0.14 incelemesi ve Claude’a devir

- d22a36b kodunu ve testlerini inceledim. main, develop ve v0.0.14 inceleme sırasında aynı commit’teydi. Canlı HTML’de sürüm ve yeni ipucu var. Yerel pnpm check geçti. 90 birim ve 20 tarayıcı testi başarılı.
- 03 ve 04 sonuçlarını yeniden ürettim. Üretim yetersizliğinde yükseltme önerisinin kaldırılması doğru. Alternatif üreticiyi rehber açıkken gecikmeli vurgulama kararı B1’de.
- 04’te ilk uyarının kaybolmasıyla ağın düzelmesini ayırdım. Çift besleme sürerken 100 tur sonra %80, fazla hattı kaldırınca denemede %100 gördüm. İki renkli örnek haritada mor merkeze önerilen sarı üretici bağlantısı reddedildi. Yeniden üretme adımları A1–A3’te.
- Bu teslim yalnız görev belgesini değiştiriyor. Yeni sürüm, fiziksel cihaz testi ve insan oyuncu ölçümü yapılmadı. Sıra Claude’da.

### 26 Aralık 2026 · Claude · 0.0.14 Darboğaz önerileri

- **Neden:** `overloadedHub` yalnızca merkezin çıkışı dolu mu diye bakıyordu. 04'te merkez 2 küp alıp 2 küp gönderdiği için dolu görünüyordu, oysa sorun üretimdeydi.
- **Düzeltme:** `supplyOf`, üreticilerin diğer hatlarından sonra merkeze kaç küp verebileceğini hesaplar. Bu sayı çıkış sınırını geçmiyorsa merkez suçlanmaz. Bölüme özel koşul yok, simülasyon çalışmıyor. Harita, maliyet, hedef, hız ve kayıt biçimi aynı.
- **04 ipucu:** önce "Merkez 1 dolu · 2/3 küp" ve yükseltme önerisi, şimdi "Üretici 1 yetmiyor · 2/3 küp" ve "Şehirleri üreticiler arasında yeniden dağıt. Gerekirse eski hattı sil." Birden çok üretici bağlıysa başlık "Üretim yetmiyor" olur. İncele ekranında üretici ve merkez aynı nedeni söyler. Yükseltme düğmesi İncele'de duruyor.
- **Ölçüm, 10 turluk deneme:** 04'te yükseltme öncesi %80, sonrası %80. 03'te öncesi %66, sonrası %100. 03'te öneri korunuyor.
- **Geniş deneme:** Rastgele kurulmuş ağlarda eski kod 202 yükseltme önerisinin 53'ünde işe yaramıyordu. Yeni kural daha küçük bir örneklemde 102 önerinin hepsinde işe yaradı. Sonsuz Ağ'da öneri sabit kaldı, açıklamasız kalan durum çıkmadı. Bunlar otomatik sonuç, oyuncu ölçümü değil.
- **Testler:** 90 birim ve 20 tarayıcı testi geçti. Yeni tarayıcı testi 04'te ipucunu, iki İncele ekranını ve hat değişince uyarının kalktığını denetliyor. 08'de iki merkez kurma, geri alma ve Plan ekranı mobil emülasyonda elle denendi. Geri alma tek adımdır, yalnız son merkezi kaldırır.
- **Cihaz:** Gerçek Android Chrome'da denenmedi, yalnızca 390 ve 320 piksel emülasyon. Oyuncu denemesi de yapılmadı.
- **Açık risk:** Şehrin iki hattan beslendiği `shared` uyarısı rastgele ağların bir kısmında yükseltmenin de işe yarayacağını söylemiyor. Yanlış harcatmıyor ama eksik. Bu turda değiştirilmedi.
- **Commit:** `v0.0.14` etiketi.

### 26 Aralık 2026 · Codex · Claude için görev tanımı

- 0.0.13 üzerinde 03 ve 04’ü yerel oyun motoruyla karşılaştırdım. 04’te işe yaramayan yükseltme önerisini yeniden ürettim. Düzeltme Claude’a atandı. Bu kayıtta yalnızca görev belgesi değişti. Oyun sürümü aynı kaldı. Tam test paketi bu belge değişikliği için yeniden çalıştırılmadı.

### 26 Aralık 2026 · Codex · 0.0.13 Mevsimler

- 02–08 için farklı zemin, gökyüzü ve ağaç renkleri eklendi. 02, 04 ve 06’da değirmen, 05 ve 07’de deniz feneri, 03’te çiçekli ağaçlar, 08’de karlı çamlar var. Yapılar rota alanının dışında. Ekonomi, haritaların oynanış verisi ve kayıt biçimi değişmedi.
- `src/render.js` içindeki `landscapes` bölüm görünümünü seçiyor. Değirmen kanatları taşıma saatiyle dönüyor. Dokunma tepkileri `src/feedback.js` içinde. Etiketlerin yapıları kapatmaması için konumları sekiz bölümde karşılaştırdım.
- `pnpm check` geçti. 88 birim, 19 tarayıcı testi. `tests/e2e/levels.spec.js` beş bölümde yapıya dokununca kredi ve duraklama durumunu kontrol ediyor. 360 × 691 mobil emülasyonda kare karşılaştırmasıyla kanatların duraklatmada ve hareket azaltma açıkken sabit kaldığını doğruladım. Otomatik izin denetimi telefonda açma ve ekran yakalama komutlarını engelledi. Bu sürüm fiziksel cihazda doğrulanmadı.

### 26 Aralık 2026 · Codex · 0.0.12 Ağını dene

- 02–08 için Plan ekranında 10 turluk deneme var. Seçilen aşama mevcut stok, hat ve dağıtım sırasıyla bağımsız olarak hesaplanır. Gerçek oyunun kredisi, süresi ve geri alma hakkı değişmez. Harita ve kayıt biçimi aynı.
- Şehir silüetleri taleple büyüyor. Aşama geçişinde büyüyen şehirler hareket ediyor. Üretim animasyonu tüm üreticilerde çalışıyor.
- 88 birim testi ve 19 tarayıcı testi geçti. Android Chrome'da HTML ile 08 son aşamasında eksik iki şehir ve %83 görüldü. İki bağlantı kurulduktan sonra 144 krediyle üç yıldız alındı.
- Oyuncu denemeleri hâlâ gerekli. Denemeyi kullanan oyuncunun ilk hatasını kendi başına bulup bulmadığını gözle. Sıradaki sürüm 0.0.13.

### 26 Aralık 2026 · Codex · 0.0.11 Büyüyen şehirler

- Ürün sahibi eski kampanyayı 6–7 dakikada bitirdi. 0.0.9 çözüm testlerinde 02–07 ilk ağla bitebiliyordu. 0.0.10 yalnız 05 ve 06'yı değiştirmişti. 01 öğretici kaldı, 02–08 yenilendi. Aşama sürelerini uzatmadım.
- 02 çıkış paylaşımı, 03 merkez kapasitesi, 04 üretim değişince hattı taşıma, 05 dar geçit, 06 iki eşzamanlı açılış, 07 hazır ağ ve Liman'ın ikinci girişi, 08 iki merkezle yedi şehir. Plan düğmesi aşama tablosunu açar. Teslimat tamamlanınca kalan oran hedefi görünür.
- 86 birim ve 19 tarayıcı testi geçti. İlk tarayıcı koşusunda geliştirme sunucusu değişiklik nedeniyle sayfayı yeniledi, tam koşu tekrarlandı. Android Chrome'da HTML ile 08 son aşama kaydından Plan ve son iki hat denendi, 144 krediyle üç yıldız alındı.
- 02–08 referans çözümlerinde iki geçişte de beklemenin yetmediğini test ettim. Alternatifleri de 120 başlangıç kredisiyle doğruladım. Bu testler oyuncu süresini veya eğlenceyi ölçmüyor. Sonraki adım gerçek oyuncu testi. Sıradaki sürüm 0.0.12.

### 26 Aralık 2026 · Codex · 0.0.10 İkinci hat

- 5 ve 6. bölümlerde son aşamada bir şehir 3 küp istiyor. Tek hattın sınırı şehirde ve İncele ekranında görünüyor. Artık ilgisiz merkezlerde kapasite uyarısı çıkmıyor.
- İki haritanın sürümü 2 oldu. Eski ağlar sıfırlanır, yıldızlar korunur. Yeni rekor önce yıldıza, eşitlikte harcamaya bakar.
- 78 birim ve 19 tarayıcı testi geçti. Telefonda Chrome ile HTML üzerinden son aşama kayıtlarından ikinci hat kuruldu. Göller 112, Lavanta 144 krediyle üç yıldız aldı. İnsanlarla oynanış ve zorluk testi bekliyor.
- Sonraki sürüm 0.0.11. Önce develop, Check geçince aynı commit main ve etikete gönderilir.

### 26 Aralık 2026 · Codex · Android çalışması durdu

- Ürün sahibi yalnızca HTML ile devam ediyor. Eski hata ayıklama APK’sı derlendi, kurulmadı. Android dosyaları yerel tmp klasörüne ayrıldı. APK testi yapılmadı.

### 26 Aralık 2026 · Claude · 0.0.9: Sonsuz Ağ

- Neden: ürün sahibi 1–6 arasını oynadı ve oyunu kısa, kolay, yüzeysel buldu. Eksik olan artan baskı, kaybetme ihtimali ve her oyunda değişen karardı.
- `src/endless.js` bir sayıdan (`seed`) haritayı ve 30 haftayı üretir. Sonuç sıradan bir seviyedir, kurallar ve kayıt denetimi aynıdır. Kayıtta harita değil yalnızca `seed` durur.
- Kurallar `game.js` içinde: renk (`kindOf`), köprü (`crossings`, `bridgesLeft`), hafta sonu (`endWeek`), ödül (`CHOOSE_GIFT`), hat genişletme (`WIDEN_LINE`). Renk ve köprü motorda genel, kampanya seviyelerinde şimdilik kullanılmıyor.
- Denge bir botla ölçüldü: yalnızca hat çeken bot 7–11, genişletme de yapan bot 13–18 hafta dayandı. Bunlar bot sonucu, gerçek oyuncu ölçümü değil.
- Kayda `earned`, `gifts`, `stageTicks`, `choosing`, `lost`, `seed` eklendi. Eski kayıtlar açılırken eksikler tamamlanır.
- Ayarlar içinde "Verileri sıfırla" var, 1,3 saniye basılı tutunca çalışır. `save.eraseAll()` kaydı silmez, üzerine tertemiz bir kayıt yazar. Çünkü Android köprüsünde silme komutu yok.
- Codex: yerel Android sürümün 0.0.10 oldu. Yalnızca numaralar değişti. `main.js` dosyana dokunulmadı.
- Sıradaki öneri: 4–8 arası seviyelere renk ve köprü ekleyip zorlaştırmak.

### 26 Aralık 2026 · Claude · 0.0.8: 8. seviye, merkez kurma ve şehir isimleri

- Yeni komutlar: `PLACE_HUB` ve `REMOVE_HUB`. Seviye JSON'undaki `hubs` kaç merkez kurulabileceğini söyler. Merkez kurmak ücretsiz. `hubs` olmayan seviyelerde oyuncu yapı kuramaz.
- `s.nodes` artık oyun sırasında uzayıp kısalabilir. Kurulan merkezlerin kimliği `b1`, `b2` biçimindedir ve `built: true` taşır. Kayıt denetimi bunları yeniden kurarak doğrular.
- Ürün sahibi "bizim seçip kurmamız gerekmez mi" diye sordu. Rakiplerin bir kısmında yapı yerleştirme var, bu yüzden yalnızca merkezle ve yalnızca bu seviyede denendi. Oyuncu denemesi görmeden diğer seviyelere yayma.
- Şehir isimleri seviye JSON'unda `name` alanında. İlk Hat öğretici olduğu için "Şehir" ve "Yeni Şehir" kaldı.
- "Hat çiz" düğmesi "İnşa et" oldu. Henüz açılmamış şehir soluk etiketle görünür.
- Codex: yerel Android sürümün 0.0.9 oldu. Yalnızca numaralar değişti.

### 26 Aralık 2026 · Claude · 0.0.7: 7. seviye, Yeniden Bağla

- Seviye JSON'una isteğe bağlı `edges` eklendi. Bu hatlar ücretsiz gelir, silinince iade vermez. Kayıt denetimi de bunu bilir.
- Şartname taslağındaki hazır hat silmeyi gerektirmiyordu. Koordinatlar ve talepler korundu, hazır ağ haritayı bölen bir hatla değiştirildi. En ucuz bilinen çözüm 92, bütçe 105 kredi.
- Şehir etiketi arkadaki binayı örtecekse alta geçer. Kural `ui.js` içinde, artık `c2` adına bağlı değil.
- `render.js` içindeki `visibleSides`, kutuların görünmeyen yüzlerini atar. Kutuları döndürürsen bu varsayım bozulur.
- Codex: yerel Android sürümün 0.0.8 oldu. Yalnızca numaralar değişti.

### 26 Aralık 2026 · Claude · 0.0.6: darboğaz teşhisi, karşılama ve görünüm

- `game.js` içindeki `shortage`, şehrin neden az küp aldığını bulur: dolu merkez veya yetmeyen üretim. Haritada kırmızı etiket, altta kısa açıklama çıkar.
- Harcanan kredi ile yıldız sınırı oyun sırasında görünür. Aşama geçişinde hangi şehrin talebinin artacağı yazar.
- İlk açılışta kısa karşılama penceresi var. "Nasıl oynanır?" ve "Sürüm notları" menüden Hakkında sekmelerine taşındı. Haritadaki `?` düğmesi duruyor.
- Tuval artık bütün ekranı kaplıyor, tahta `main` alanına ortalanıyor. Kenarlar CSS maskesiyle eriyor.
- Ağaç, kaya ve zemin deseni seviye kimliğinden üretiliyor. Her seviyede farklı, her açılışta aynı.
- 2. seviye 14 × 14 oldu, harita sürümü 2. Haritası değişen seviyenin yalnızca yarım oyunu silinir, yıldızı kalır. Önceden eski sürümlü yarım oyun bütün kaydı bozuk sayardı. Harita değiştirirsen `version` artır.
- Codex: yerel Android sürümün 0.0.7 oldu. Yalnızca numaralar değişti. `main.js` dosyana dokunulmadı.
- GitHub'da tarayıcı testleri bir kez zaman aşımına benzer biçimde kaldı. Orada testler artık tek tek, daha uzun süreyle ve bir tekrar hakkıyla çalışıyor.
- Sıradaki öneri: önce oyuncu denemesi, sonra 07 Yeniden Bağla.

### 26 Aralık 2026 · Claude · GitHub `Check` hatası

- GitHub `ubuntu-latest` makinesini Ubuntu 26.04 yaptı, Playwright 1.58.2 ise en son 24.04 destekliyor. Bu yüzden Chromium kurulamıyordu. `check.yml` içinde makine `ubuntu-24.04` olarak sabitlendi.
- Playwright 26.04 destekleyen bir sürüme yükseltilmeden `ubuntu-latest` yapma.
- `Check` artık sürüm etiketlerinde çalışmıyor, çünkü aynı commit dalda zaten denetleniyor.

### 26 Aralık 2026 · Claude · 0.0.5: altı seviye, ana ekran simgesi, sürüm yazısı

- Seviyeler ve bu değişiklikler 0.0.5 olarak yayınlandı. Sürüm testi numara atlamaya izin vermediği için boşta olan 0.0.5 kullanıldı.
- Codex: yayınlanmamış Android sürümün yerel dosyalarda 0.0.6 oldu. `package.json` içinde yalnızca numara, `src/releases.json` içinde yalnızca notunun numarası değişti ve altına 0.0.5 notu eklendi. Metnin aynı. `mobile/pubspec.yaml` hâlâ `0.0.5+5` yazıyor, `pnpm mobile` onu günceller.
- "Ana ekrana ekle" için `public/` altına simgeler ve `manifest.webmanifest` eklendi. Ürün sahibi SVG istiyor, PNG'den mümkün olduğunca kaçın. Tek PNG `apple-touch-icon.png`, çünkü iPhone ana ekran simgesinde SVG desteklemiyor.
- Simgeler `Griduza_Amblem.svg` dosyasından üretildi. Amblem değişirse yenilenmeli. Gerçek telefonda ana ekrana ekleme denenmedi.
- Logonun altında `v0.0.5` biçiminde küçük bir yazı var. Yanındaki yapı numarası ürün sahibinin kafasını karıştırdığı için kaldırıldı, yeniden ekleme.
- Ana ekrandan açılan oyun internet ister. Servis çalışanı eklenmedi.

### 26 Aralık 2026 · Claude · Gizli belgeler kaldırıldı

- Şartname ve GDD depodan ve bütün Git geçmişinden çıkarıldı. `main`, `develop` ve sürüm etiketlerinin commit kimlikleri bu yüzden değişti.
- Eski commit kimliklerini kullanma, eski geçmişi yeniden gönderme.

### 26 Aralık 2026 · Claude · Tek depo ve tek link

- Oyun artık yalnızca `griduza` deposundan yayınlanıyor. Yayın otomatik.
- README bağlantısı değişti.
- `Check` iş akışı GitHub'da Chromium kurulumunda duruyor, bu yüzden tarayıcı testleri orada çalışmıyor. Yerelde geçiyorlar. (Nedeni bulundu, en üstteki kayda bak.)

### 26 Aralık 2026 · Claude · Yayın ve ortak notlar

- 6 seviyeli oyun, `develop` dalından derlenip `griduza-play` sayfasına yüklendi. Codex'in commit edilmemiş işi içinde yok.
- Bu dosya, `AGENTS.md` ve `pages.yml` eklendi.

### 26 Aralık 2026 · Claude · Seviyeler

- Şartnamedeki 02–06 seviyeleri eklendi: Kısa Yol, Çift Talep, Sıkışan Ağ, Uzak Nokta, Dengeli Dağıtım.
- Seviye ekranı, sırayla kilit açma, seviye başına kayıt ve sonuç ekranında sonraki seviye düğmesi eklendi.
- Üreticiler ayrı hızlarda çalışabiliyor. Engeller haritada kaya olarak çiziliyor. İlk hattan sonra otomatik başlama yalnızca İlk Hat'ta kaldı.
- 03 ve 05 taslakları dikdörtgendi, motor kare tahta kullandığı için 14 × 14 ve 16 × 16 oldu.
- 59 birim testi ve 13 tarayıcı testi geçti. Codex'in dosyalarıyla birlikte 61 birim testi ve aynı tarayıcı testleri de geçti.

### 26 Aralık 2026 · Claude · Logolar

- Dört logo elle SVG olarak yeniden çizildi ve `assets/branding` içindekilerin yerine kondu. Ürün sahibi önceki çevirileri istemediği için kaldırıldı. PNG dosyalarından yeniden üretme.
- Özgün PNG'ler ve SVG kopyaları `backup/branding` içinde.
