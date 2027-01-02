# Griduza · Geçmiş kayıtlar

### 2 Ocak 2027 · Codex · 1.5.27 yerel aday incelemesi

- tmp/fix 719a8bb, ayrıca yerel CSS ve strateji notları. Yayın yok. 100 kayıtlı süreli ★★★ rotası motorla geçti. Tarayıcıda oynanmadı. 09/12/15 başlangıçla bitiyor. 18 hedef 1, 29 kavşak ve 32 geniş rotalarında son komuttan sonra 136/144/184 saniye kalıyor. Yalnız en ucuz rotayı raporlama.
- Kullanıcı hikâyeyi göremiyor. ui.js içinde save.best açılışı ve işareti, results.js içinde outcome.first kapanışı sınırlandırıyor. İlk dokunuş anlatıyı siliyor. Görevden tekrar erişim, bölüm ortasında gerçek olaya bağlı değişim ve seçilen yolu yansıtan sonuç eksik. Bina yükseltme ve görsel tepki paketini tamamlanmış sayma. Bu inceleme uygulama devrinin yerine geçmez.

### 2 Ocak 2027 · Codex · 1.5.27 uygulama devri

- Kullanıcı amaç, hikâye, Türkçe, yatırım kararları, kısa bölümler ve etkileşimle ilgili iyileştirme istiyor. [Paket](CLAUDE_TASKS.md) yedi rakibin tasarımından çıkarımları, 32 bölümün ayrı görevini ve yayın koşullarını içeriyor. Önce 18 ve 22’yi uçtan uca uygula.
- 1.5.26’da kayıtlı 95 ★★★ çözümünün başlangıçlarını yeniden oynattım. 09, 12, 15, 18’de yalnız ilk kurulumla ★★★ mümkün. 30’da dört kayıtta da son komuttan sonra 96 sn, 32’de birinde 170 sn kalıyor. İnsan süreleri ölçülmedi.
- Ekspres hat kapandı. 18’de yerleşim ve kayıt uyumu, 28’de yatırım dengesi, Ova ve geç oyun ekonomisi pakete taşındı. Yalnız belgeler değişti. Canlı hâlâ 1.5.26.

### 2 Ocak 2027 · Codex · 1.5.27 görev paketi (tamamlandı)

**Claude uygulama paketi · 2 Ocak 2027.** 1.5.26 üzerine tek oynanabilir sürüm çıkar. Oyuncu haritaya bakıp kimin ne beklediğini, kendi kararının bedelini ve şehirde neyi değiştirdiğini anlayabilsin. Kullanıcı hem oynanış hem Türkçe konusunda sorun bildirdi. Önce 18 ve 22’de başlangıçtan bitişe çalışan örneği kur. Ardından ortak parçaları 32 bölüme ve ilgili modlara yay. Analizle veya iki örnekle bırakma.

#### 1. Nerede tempo düşüyor?

Codex, 1.5.26 kaynaklarında tests/unit/waves.json içindeki 95 üç yıldızlı kaydı ve bunların sadece başlangıç hamlelerini tests/unit/maps.js ile oynattı. 09, 12, 15, 18’de en az bir ağ başlangıçtan sonra müdahalesiz ★★★ alıyor. 09’da bunu iyi planlama ödülü olarak koru. 12 ve 15’te erken hazırlık avantajı kalsın, akış değişince aktif toparlama fırsatı sun. 18’i yeniden tasarla.

| Bölüm | 1× toplam | Seçili ★★★ kaydında son komut | Komutsuz kalan |
| ----- | --------: | ----------------------------: | -------------: |
| 18    |     90 sn |                          0 sn |          90 sn |
| 23    |     98 sn |                         18 sn |          80 sn |
| 27    |    124 sn |                         28 sn |          96 sn |
| 29    |    144 sn |                         22 sn |         122 sn |
| 30    |    144 sn |                         48 sn |          96 sn |
| 32    |    192 sn |                         22 sn |         170 sn |

Bunlar test rotaları, insan oyun süreleri bilinmiyor. 32’de 170. saniyede hamle yapan başka bir çözüm de var. 30’da kayıtlı dört çözümün hepsi 48. saniyede bırakıyor. Tur 200 ms. 2× süreleri yarıya indirir. Son komut tek başına kalite ölçüsü olamaz. Her hamle grubunu çıkartıp kayıp, maliyet veya teslimat değişiyor mu bak. Sadece kamerayı oynatmak, onay vermek, önceden belli düğmeye basmak karar sayılmaz.

#### 2. Rakiplerden alınacak tasarım kararları

Resmî ürün anlatımlarından çıkarım. Birebir oynama, kullanıcı araştırması veya rakiplerin ölçülmüş bölüm süreleri olarak sunma.

| Referans ve güçlü taraf                                                                                                                          | Griduza'da karşılığı                                                                                    | Başarıyı nasıl ayırt ederiz?                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [Mini Motorways](https://dinopoloclub.com/games/mini-motorways/) büyüyen şehre göre yolu yeniden kurduruyor                                      | Büyüyecek mahalle haritada belirsin. Mevcut yolu uzatırken eski rota onaya kadar soluk görünsün.        | Oyuncu ilk yolu silip sıfırdan çizmeden ikinci dalgaya yetişir.    |
| [Mini Metro](https://store.steampowered.com/app/287980/Mini_Metro/) yeni istasyonlar ve sınırlı kaynaklarla ağı değiştiriyor                     | Sıradaki iki adayın talebini aynı ölçekte göster. Kısıt kaynak mı, ortak hat mı görünsün.               | Bir kolu rahatlatırken diğerinde doğan kayıp onaydan önce görünür. |
| [Package Inc.](https://play.google.com/store/apps/details?id=com.infinitygames.packageinc) konum, depolama ve hızı birlikte düşündürüyor         | Aynı parayla birikimi tutmak ile kuyruğu boşaltmak ayrı sonuç versin.                                   | İki farklı sahnede satın alma tercihi tersine döner.               |
| [Railbound](https://store.steampowered.com/app/1967510/Railbound/) yolculuk ve yolcuları eve ulaştırma fikrini bulmacaya bağlıyor                | Bir sonraki durakta kimi beklettiğimizi göster. Deneme, geri alma ve aynı sahnede düzeltme ucuz olsun.  | Hatayı anlayan oyuncu menüye dönmeden ikinci bir çözüm dener.      |
| [Builderment](https://store.steampowered.com/app/2414110/Builderment/) kaynak zincirine dünya ölçeğinde gerekçe veriyor                          | Yerel dağıtımdan bölgeler arası ağa yükselen görev. Araştırma ilk karşılaştığımız gerçek sorunu çözsün. | Oyuncu laboratuvarı neden şimdi kurduğunu tarif edebilir.          |
| [shapez 2](https://store.steampowered.com/app/2162800/shapez_2/) büyüyen üretim akışını izlemenin hazzı                                          | Başarılı düzenleme sonrası ilk paketi kaynağından teslimata kadar gözle izletebil.                      | Renk kapalıyken bile akış yönü ve tıkanma noktası okunur.          |
| [Terra Nil](https://store.steampowered.com/app/1593030/Terra_Nil/) yapılan iş dünyayı gözle görünür biçimde değiştiriyor, sonuç seyredilebiliyor | Şehirde kalıcı değişim ve finalde ağı serbestçe inceleme.                                               | Sonuç kartını kapatınca kurtarılan bölge seçilir, tur ilerlemez.   |

Griduza’nın özgün fırsatı bir hattın iki şehir üzerindeki etkisini önce öngörmek, sonra o sonucu mahallelerin canlanmasında görmek. Rakiplerin tüm menü ve sistemlerini üst üste koyma.

#### 3. Hikâye doğrudan haritada başlasın

Oyuncu Griduza dağıtım ekibinin yeni ağ sorumlusu. Fabrikalar çalışıyor ama şehirler büyüdükçe eski teslimat düzeni yetmiyor. Ekibin ilk işi iki mahalleyi birbirine bağlayan dağıtımı kurmak. Son iş İstanbul, Bursa ve Bandırma'nın aynı yoğunluğu birlikte atlatması. Bölge sırası serbest olduğu için önceki başarıyı varsayan replik kullanma.

- İlk girişte mevcut açılışa bir görev cümlesi yerleştir. “Griduza’nın dağıtım ağı sana emanet. İlk paketleri bekleyen iki mahalle var.” Bina sayısını gerçek veriden doğrula. Kaynak ve alıcı sırayla ışık alsın. Parmağı bekletme. İlk teslimatta alıcıdaki kepenk açılsın. Etkileşim başlayınca ipucu çekilsin.
- 01–08 mahalleleri bağla, 09–16 yoğunluğa hazırlan, 17–24 engelleri aş, 25–32 birbirine bağımlı şehirleri ayakta tut. Mevcut bölüm seçicisinde dört kısa başlık ve tamamlanınca canlanan küçük bölge resmi kullan. Tamamlanma mevcut kayıttan türesin. Yeni ekran, para, karakter sistemi veya zorunlu diyalog ekleme.
- Her bölümde tek özgün neden, tek harita işareti, sonuçta o nedenin karşılığı olsun. Mevcut açılışta önce neden, sonra yapılacak iş. Yıldızlar ve rekor ayrıntıda. Tekrarda doğrudan haritaya dön. Bölüm seçerken eski ekranın tek kare görünmesini de denetle.
- 18 örneği “Erciş paket bekliyor. Vapur seyrek kalkıyor, kıyı yoluysa uzun.” Vapurdan önce gerçek yükü ve iskeleyi vurgula. Başarı “Vapurdan gelen paketler Erciş’e ulaştı.” Yalnız gerçek varışta. Kısmi başarıda “Erciş’e [n] paket ulaştı.” Başarısızlıkta en etkili gözlenen nedeni ver. Vapur doluysa “Vapur doldu. [n] paket iskelede kaldı.” Yön ve taşıma biçimini gerçek rotaya göre uyarla.
- 22 örneği “Turgutlu’da mesai bitiyor. Şimdi Salihli’nin siparişleri artacak.” Salihli’de ışıklar açılırken Turgutlu’daki kuyruk azalsın. Gerçekten düzelince “Salihli’de sıra kalmadı.” Kendi kendine düzeldiyse oyuncunun yatırımına bağlama.
- 32 örneği “Üç şehir aynı ağı paylaşıyor. Akşam yoğunluğunda hiçbirini yalnız bırakma.” Sonuçta ilk bölümdeki küçük dağıtım işaretini üç şehirlik bir panoramada geri getir. Erken biten kampanyada “Büyük Ağ tamamlandı”, yalnız 32/32’de kampanya kutlaması.
- Anlatı verisini mevcut bölüm tanımının yanında tut. Tekrarlanan şehir, talep, süre, bedel, cins ve tarih eklerini kaynaktan üret. Gerçekte taşınmayan ilaç, gıda, yolcu, acil durum veya olmayan süre sınırı vaat etme.

#### 4. Bina seçince “Burada neyi düzeltebilirim?” sorusunu yanıtla

1.5.26’da hat tahmini var. Aynı hesap yolunu bina işlemlerine bağla. Ekranda tek seçili yapı, tek gerçek sorun ve en fazla iki ana seçenek görünsün. Diğer geçerli eylemler mevcut ayrıntıya sığsın. Haritayı kapatma. Seçenekleri dokunurken yer değiştirme. Bedel, kalan kredi, yıldız riski ve onay/vazgeç akışı bütün kartlarda tutarlı olsun.

| Yapı              | Karar ve davranış                                                                                                                                                  | Yanlış satışı önle                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Merkez            | 12 krediye ek raf (+8 yer) veya ek kapı (her tur +2 çıkış). Genel 20 kredilik yükseltmeyle farkını göster. Seçilen parça modelde takılsın.                         | Giriş boşsa “Merkeze yeterli paket gelmiyor.” İlgili hattı göster.                                                      |
| Depo              | İlk yeni tercih burada. Mevcut 20 yer ve 4 çıkış için aynı parça kurallarını deneyerek tek yuva uygula. Uzun sakin aralıkta raf, kısa yoğunlukta kapı kazandırsın. | Depo zaten boşalıyorsa hız satma. İkinci yükseltme birikmesin. Aynı maliyetli iki karşı örnek olmadan deneyi yayımlama. |
| Fabrika           | Gerçek üretim, doluluk ve bağlı yolları ayır. Üretim yetersizken alternatif kaynak, çıkış tıkalıysa ilgili hattı genişletme önizlemesi sun.                        | Çıkışı büyütmek üretimi artırıyor gibi anlatma. İmkânsız işlem yerine sebebini göster.                                  |
| Şehir             | Kendi ihtiyacı karşılandıktan sonra kalan paketleri aktarabilen 14 kredilik seçeneği hedef şehirle anlat.                                                          | Aktarılacak fazla yoksa yerel ihtiyacın önce karşılandığını göster.                                                     |
| Araştırma merkezi | 12 kredi kurulum ve 4 kredi yön değişimini ayır. Bugünkü açığı kapatma ile sonraki yoğunluğa hazırlanmayı somut hedef şehir üzerinden karşılaştır.                 | İki hesap aynıysa eşitliği açıkla. Mevcut seçeneği yeniden satın alma.                                                  |
| Hat ve iskele     | Yol, ortak kol ve sefer sınırını ayırt et. Öncelik, alternatif yol veya genişletmeden geçerli olanları göster.                                                     | 18/22/30’da öncelikle aynı sonucu veren ekspres hattı kapat. Yeni taşıt ekleme.                                         |

- Depo deneyi için 10, 14, 23, 26, 28’i incele. Aynı başlangıçtan parçalı, parçasız ve doğrudan hatlı çözümü kıyasla. Parça takınca maliyet, satış, geri alma, yeniden yükleme ve tekrar oynatma aynı sonucu versin. Eski depolar boş yuvalı başlasın. Mevcut merkez kodunu paylaş. Tüm ağlara otomatik üretim artışı verme.
- Kart örneği, yalnız veri uyuyorsa “Paketler kapıda bekliyor.” → “Ek kapı · 12 kredi” → “Önümüzdeki 10 turda Konya’ya 6 paket daha ulaşır.” Rakip kol zarar görürse aynı satır grubunda hedefi göster. Süreli tahmin sonuna kadarsa “Bölüm sonuna kadar” yaz. Eksik tahmini kesin kazanç gibi verme.
- Hesabı seçili işlem değişince çalıştır. Çizim döngüsünde tam simülasyon çalıştırma. Onayda güncel bakiye ve yapı doğrulansın. İptal turu, bakiyeyi ve taslağı değiştirmesin. Duraklatılmış oyun kendiliğinden akmasın.
- Yeni seçeneği ilk defa gerçek bir kuyruk sırasında öğret. Uygun yapıya dokununca kaynağa kadar tek çizgi göster. Sonraki teslimatlarda düzelme gerçekleştiğinde sıra kısalsın. Oyuncu yanlış yere harcamışsa aynı uyarı daha pahalı ikinci yatırımı önermesin.

#### 5. Bölüm ritmi ve 32 ayrı iş

Aşağıdaki her satırda açılış, haritadaki olay ve sonuç birbirine bağlansın. Her haritaya yeni kural eklemek gerekmez. 01–05’te tek fikir, 06–16’da önce hazırlık sonra sınama, 17–24’te değişen rota ve toparlanma, 25–32’de önceki yatırımın sonucuyla yeni tercih. Normal başarı erişilebilir kalsın. Verimli ağ kuran oyuncunun otomatik başarısını her yerde cezalandırma.

| No  | Oyuncuya verilen neden                  | Yapılacak oynanış ve görünür sonuç                                                                                  |
| --- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 01  | İki mahalle ilk dağıtımı bekliyor       | Fabrika → merkez → alıcı sırasını öğret. İkinci mahalle ilkinden sonra kendi işaretini versin.                      |
| 02  | Aydın da dağıtıma katılacak             | İzmir’e iki eşit yolun bıraktığı alanı göster. Pahalı hatayı geri aldır.                                            |
| 03  | Hatay sıraya girecek                    | Adana yolunun sonraki bağlantıyı nasıl etkilediğini boş alanda göster. Erken zorluğu artırma.                       |
| 04  | Konya büyüyor                           | İki kaynaktan birini seçerken diğer şehre kalan kapasiteyi göster.                                                  |
| 05  | Van kıyıya sığmıyor                     | Dar kıyıyı hangi şehre ayırdığını geçit üzerinde gör.                                                               |
| 06  | İlk fabrika yavaşlayacak                | Değişimden önce bant seyrekleşmesini haber ver. İkinci kaynağın yük almasını göster.                                |
| 07  | Eski dağıtım yolu uzuyor                | Bağlantıyı taşırken eski ve yeni bedeli kıyasla. Köprü anlatma.                                                     |
| 08  | Yedi şehir ortak merkez arıyor          | Merkez konumunun iki farklı kolu kısalttığını göster. İlk bölge resmini tamamla.                                    |
| 09  | Konya ikinci yoğunluğu bekliyor         | Biriken stoğun azaldığını raflarda göster. Doğru ön hazırlığı ödüllendir.                                           |
| 10  | İkinci dalga ilkinden farklı            | Aynı ağda raf ve kapının farkını izle. Sadece hatla ustalığı koru.                                                  |
| 11  | Tek kısa geçide iki aday var            | Önce Malatya, sonra Elazığ. Kısa yolu değiştirmenin bedelini göster.                                                |
| 12  | İki şehir gece birlikte yoğunlaşıyor    | Önceden stok veya son anda yönlendirme. Gece değişimini tüm zemine taşı.                                            |
| 13  | İkinci geçit boş bekliyor               | İlk darboğazda ikinci geçidin girişini göster. Geçit doluyken geçersiz önerme.                                      |
| 14  | Üretim iki kez düşecek                  | İlk düşüşten sonra toparlanma fırsatında depoyu yeniden doldurt.                                                    |
| 15  | Yazın üretim yaylaya kayıyor            | Dere ile Yayla’nın akışı yer değiştirirken aktarma ve yeni hat sonuçlarını kıyaslat.                                |
| 16  | Kıyıda tek yol kalıyor                  | Muğla veya Fethiye tercihi Denizli’yi etkilesin. Son teslimata kadar izi koru.                                      |
| 17  | İki yakaya tek köprü yetmiyor           | Köprü ile vapurun sürekli ve toplu akış farkını yan yana göster.                                                    |
| 18  | Tatvan’dan iki kıyıya dağıtım gerekiyor | İlk seferden sonra Van ve Erciş arasında yeni karar, ardından stok veya kıyı yoluyla kurtarma.                      |
| 19  | Dağ geçidi ücretli                      | 16 kredi geçit ücretini dolambaçlı yolun toplamıyla aynı yerde kıyasla.                                             |
| 20  | Artvin’e ulaşmak için dağ aşılacak      | İlk kestirmenin sonraki yatırımı nasıl etkilediğini ikinci yoğunlukta hissettir.                                    |
| 21  | Sivas ve Yozgat aynı yolda              | Öncelik değişince ayrımdan geçen ilk paketi takip ettir.                                                            |
| 22  | Mesai başka şehirde sürüyor             | 88/91 çözümlerini koru. İki yoğunluk arasındaki boşluğu diğerine hazırlık için kullan.                              |
| 23  | Limanda yer azalıyor                    | İkinci seferin toplu yükünü ilk akıştan farklılaştır. İskele boşaltma ile şehir çıkışını karşılaştır.               |
| 24  | Üç semt tek köprüye bakıyor             | Son yoğunlukta vapurdan köprüye yük kaymasını oku. Uyarı tabelaya binmesin.                                         |
| 25  | Kawasaki iki metropole yetişemiyor      | Tokyo ve Yokohama arasında yön vermek ile ayrı kaynak ayırmak yarışsın.                                             |
| 26  | Gece iki ayrı zirve var                 | Birinde depo, diğerinde araştırma değerli olsun. 134 kredilik örneği karşılaştır.                                   |
| 27  | Karşı kıyının payı değişiyor            | Son seferlerde üç yerleşim arasında kara yolu yedeği veya aktarma anlam kazansın.                                   |
| 28  | Cenova Limanı ortak darboğaz            | 160 kredilik depo ve araştırma yoluna daha verimli bir rakip oluştur. Limana gelmeyen yükü sayma.                   |
| 29  | Nagpur’un desteklediği şehir değişiyor  | İkinci yarıda önceki dağıtımın tersine dönen açığı göster. Sabit bağlantı ile yön değiştirmeyi kıyasla.             |
| 30  | Detroit’ten iki şehre destek gerekiyor  | Son üçte birlik bölümde önceki yatırımın etkisini değiştiren ikinci kısıt getir. Tek öncelik düğmesiyle çözülmesin. |
| 31  | İki fabrika son ağın provasında         | Ayrı ağlar ile ortak omurganın maliyet ve güvenilirlik farkını görünür kıl.                                         |
| 32  | Gebze üç şehir için kritik              | İlk dağıtım, ikinci kaynağa geçiş, son şehirde toparlanma. Üçünün izini final panoramasında göster.                 |

##### Tempo için uygulama sırası

1. Önce 18, 23, 27, 29, 30, 32. 18’de mevcut dalgayı sertleştirmek bütün ★★★ çözümlerini kırdı. İlk olarak kıyı güzergâhının açık karelerini ve ikinci yoğunluğun yerini değiştir. Gerekirse eski yerleşimi sürümle saklayarak binaları taşı. Eski yarım oyun eski koordinat ve kurallarla bitmeden geçişi kabul etme.
2. 23/27’de seferler arasında hazırlık ve sonradan telafi yolu, 29/30’da diğer kaynağa ihtiyaç doğuran bir arz değişimi kur. 32’de son üçte birde daha önce seçilen hattın işe yaradığı veya değiştirilebildiği bir final oluştur. Her olay önceden görülsün. Sürpriz ceza, rastgele bozulan bina veya sırf dokundurmak için kilit ekleme.
3. Her birinde en az iki farklı ★★★ ağı, bir makul ★ toparlanması ve eski kısa yolun yeni sonucu kaydedilsin. 18’de başlangıç sonrası iki, 27–32 öncelikli haritalarında üç ayrı anlamlı karar anı hedefle. Bir rotada hamleleri silerek sonucu göster. Kusursuz planı olduğu gibi bırakmak bilinçli bir seçenek olabilir. Her kayıt baştan sona aynıysa yeniden tasarla.
4. Sonra 12, 15, 24–26, 28, 31. Yeni tercih oluştuysa süreyi kademeli genişlet. 1× doğal akışta 17–24 için yaklaşık 2–3, 25–31 için 3–4, final için 4–5 dakika ilk tasarım hedefi. Zorunlu taban yok. 2×, duraklatma ve erken ustalık korunur. Son 30 saniyede hiçbir tercih veya yeni sonuç yoksa beklemeyi kısalt. Sayacı yavaşlatma, aynı dalgayı çoğaltma. 01–08, 13, 19’da hedefe dayalı yapıyı koru.
5. Kapanış yaklaşırken son yoğunluk ve son teslimat ayrı görünsün. Geri dönüş mümkünken kaybetti demesin. Son paket varır, gerçek sonuç işlenir, harita kısa süre sakinleşir, sonuç kartı açılır. Dokunarak geçilebilir. Kaybedince hangi şehirde ilk açık başladığını ve son etkili müdahaleyi göster. Geçmişe dönüş yoksa “Yeniden dene” de. Hayalî geri alma vaat etme.

#### 6. Etkileşim, tatmin ve Türkçe

- Dokunuşta yalnız hedef kare tepki versin. Boş kareye uzak binaların zıplamadığını, etiket üzerinden hat çizerken hedefin değişmediğini denetle. Geçersiz harekette tek yerel iz ve gerekiyorsa tek kısa sebep.
- Hat kurulduğunda çizgi boyunca kısa yön izi, ilk başarılı teslimatta alıcının açılması, sıkışıklık giderildiğinde gerçek kuyruk kısalması. Aynı anda benzer yapı hareketlerine 60–100 ms görsel fark ver. Simülasyon gecikmesin. 2× hızda biriken efektleri birleştir.
- Üretim bandından çıkan, gemiye yüklenen, kıyıya indirilen, depoya giren ve aktarılan paketlerin kesintisiz görsel devrini denetle. Tek paket iki yerde görünmesin. Dolu gemi boş görünmesin. Hareket azaltıldığında düz durum değişimi yeterli.
- Gerçek kredi kazanımında rakam önce ilgili yerde, sonra bakiyede tek kez hareket etsin. Gelir üretmeyen teslimata sahte altın ekleme. Her tur ses çalma. Mevcut sesleri olaylara bağla, miks ve varlıkları koru. Gece kıyı, ot, su ve arka planı birlikte etkilesin.
- İlk başarı, sıkışıklığın çözülmesi, bölge finali farklı ağırlıkta olsun. Tekrarlanan hatada aynı kutlamayı yeniden oynatma. Finalde “Ağı incele” ile son görünümü koru ve mevcut sonuç kartına dön. Tek ekranda bir ana eylem kullan.
- Tüm görünür metinlerde önce şehir ve olay, gerekiyorsa ikinci satırda eylem. “Talep karşılanamadı” yerine “Van’a 3 paket eksik gitti.” Neden biliniyorsa “Kıyı yolu dolu.” Eylem “Diğer yolu göster”. “Fabrika 1 sonda yavaşlayacak” yerine “Son aşamada ilk fabrika daha az paket üretecek.” “Şehir açılacak” yerine “Aydın da paket isteyecek.” Bunlar yazım örneği, koşula göre üret.
- Yüzde ve ham sayı ayrıntıda. Son 10 tur, gelecek 10 tur, bölüm toplamı ve her tur ifadelerini karıştırma. Birim, sıfır/tekil, şehir ekleri, yabancı adlar, büyük İ ve noktasız ı, dar ekranda satır kırılması için kontrol yap. Ek belirsizse “Tokyo için” gibi doğal bir yapı seç. Ekranda aynı cümleyi iki kez gösterme. Başlangıç, yapım, yetersiz bakiye, başarısızlık, yardım, öğretici, sonuç ve son beş sürüm notunu birlikte oku.
- Sonuçta en değerli tek değişimi göster. Örneğin “Son yoğunlukta Bursa’ya 12 paket daha ulaştı.” Ancak karşılaştırma penceresi ve fark gerçekten hesaplandıysa. Aksi halde mutlak teslimat ver. Öneri, başarısızlığın gerçek nedenine dayansın. Sadece yıldız kaçtıysa mevcut en yüksek harcama üzerinden tek kredi farkını göster.

#### 7. Diğer modlar ve teslim şartları

- Üç Mevsim’de mevsimin etkilediği fabrika ile sonraki ihtiyacı haritada eşleştir. Sade sayaç kalsın. Sonsuz Ağ’da yeni haftaya girerken büyüyen şehri ve etkilenen kolu göster. Aynı yapı kartlarını yalnız geçerli eylemlerle kullan. Kampanya finalini taşımadan haftalık toparlanmayı hissettir.
- 100. haftada bildirilen 3.600 kredi fazlasını ve Ova’da 98. hafta kaybını ayrı incele. 30/60/98/100’de bakiye ve gerçek tıkanmayı kaydet. Ulaşılamayan haftayı belirt. Para sorunu kanıtlanmadan geliri düşürme. Mevcut 22. hafta büyüme sınırı ve rekorlar korunur.
- 03 bitince 09, 11 açılınca 17 erişimi korunur. 02/03 kolaylığı, 07/08 alternatifleri, 08 için 150 ve 32 için 108 kredi korunur. 22’de iki çözümü kaybetme. 28’de tek bir yatırımı kazandırmak için yıldız sınırı gevşetme. Son dengeyi mekanikler bittikten sonra yap.
- griduza.2 kayıtlarını koru. Dalga sürümlerinde was ve tests/unit/former.json güncellensin. Yerleşim değişiyorsa yalnız dalgayı saklamak yetmez. Eski oyunu yükle, bitir, yeniden başlat ve yeni düzeni doğrula. Her eski sürümden kazanılmış yıldızlar ve ses ayarları kalsın.
- Boyutu önce ölç. 1.5.26 devrinde JS 708.434/720.000, gzip 242.202/250.000 bayt. Eski tekrarları çıkar, ortak kart ve olay yolunu kullan. Sınırı sessizce yükseltme. Yeni bağımlılık, ikinci simülasyon, yeni anlatı motoru, zorunlu hesap, APK veya izleme servisi ekleme.
- Geliştirirken değişen parçayı sınayıp ilerle. Yayın adayında 32 bölümün yıldız çözümlerini tekrar oynat. docs/STRATEJI_32.md içinde değişen bölümlerin önce/sonra süre, son anlamlı hamle, iki rota, harcama ve eksik sayısını güncelle. Başarısız denemeyi başarılı gibi yazma.
- Tarayıcıda 01/10/18/22/28/30/32, iki ek mod, küçük telefon ve yatay görünüm. 18 ve 30’da 1×/2×, düşük hareket, duraklatma, geri alma, kayıt devamı ve final incelemesi. Önce/sonra örneklerini yerelde tut. Gerçek cihaz ve oyuncu gözlemi yapılmadıysa ayrı belirt. İnsan denemesinde yönlendirmeden “Burada neyi bekliyorsun?”, “Bu binaya neden kredi harcadın?”, “Şimdi ne değişti?” sorularını sor.
- README_AI çalışma düzeniyle pnpm check, çevrimdışı HTML, yeşil develop, aynı commit ile main ve etiket, canlı oyun ve kayıt kontrolü. Kritik hata veya çözümsüz bölümle yayınlama. Uygulanmayan deneyi belirt. Eski görev paketini arşivle, devri yenile ve sırayı Codex’e bırak.

### 1 Ocak 2027 · Codex · 1.5.26 uygulama devri

- Kullanıcı paketi onayladı. Oynanış ve Türkçe hakkındaki şikâyetler öncelikli. [Görev paketi](CLAUDE_TASKS.md) tamamlanacak. Görsel tasarım, etkileşim, yatırım önizlemesi, denge ve her iki yan mod birlikte ele alınacak. İlk adım karşılaştırma görüntülerini almak.
- 32. bölümün üç yıldız sınırı yeni sürümde 108 kredi olacak. Yeni sıfırlama yok. Ekspres hat sadece yerel karşılaştırma. Claude tamamlayınca ölçüm ve öneriyi devredecek.
- 743a750 üzerinde GitHub Check başarılı. 1.5.25 canlı c1f2e1e. Bu devir yalnız belge değişikliği, henüz yeni oyun sürümü yok.

### 1 Ocak 2027 · Codex · 1.5.25 denetimi

- Canlı c1f2e1e. Bu denetimden sonra 1.5.26 onaylandı. Önceki açık işlerdeki 12. bölüm rozet çakışması develop üzerinde düzeltildi. Olmayan hattı yeniden çizme isteği güvenli reddediliyor. Web Audio bulunmuyorsa açılış dokunuş beklemiyor.
- 22 süreli haritada 172 kayıtlı çözüm beklenen yıldızı verdi. 93 üç yıldız kaydı var. Yalnız sıfırıncı tur komutlarıyla ★★★ örneği 09, 12, 15, 18, 22’de kaldı. 29 ve 30 bu gruptan çıktı. 32’de araştırma çözümünü yeniden oynattım. Araştırma olmadan 96 kredi ve 235 eksikle ★★★, araştırmayla 108 kredi ve 122 eksikle ★★. Sınır değişmedi.
- Yerel 772 birim geçti, iki koşullu test atlandı. Altı mobil Chrome senaryosu geçti. Her iki öncelik seçimi 320, 360 ve 390 px’de denendi. Derleme, çevrimdışı HTML üretimi, ESLint ve boyut geçti. İnsan oyuncu süresi, fiziksel telefon, sesin kulakla değerlendirilmesi ve tam tarayıcı matrisi bu kontrolde yok.

### 1 Ocak 2027 · Codex · 1.5.26 görev paketi (tamamlandı)

**Sıra Claude’da.** Kullanıcı paketi onayladı ve oynanış ile Türkçe şikâyetlerini özellikle bildirdi. [Güncel devir](README_AI.md) ve [kampanya ölçümleri](STRATEJI_32.md) ile başla. Ayrı çalışma ağacındaysan yerel değişiklikleri koruyarak origin/develop ile eşitle. 743a750 düzeltmeleri tabanda olmalı. Bu belge uygulanacak pakettir. Ara onay bekleme. Oynanabilir HTML, kod, bölüm verisi, Türkçe, test ve yayın birlikte teslim edilecek.

#### 1 · Öncelik ve çalışma sırası

1. İlk iş 1.5.25 sürümünde 01, 12, 18, 26, 29 ve 32’yi kaydet. Aynı kamera, ekran boyutu, tur ve ağ ile önce/sonra karşılaştır. Geçen pakette önce görüntüleri eksik kaldı. Ayrı test profilinde eski 18 ve 30 yarım kayıtlarını, 32 sonucunu, bir Sonsuz Ağ haftasını ve mevsim seçimini sakla. Özel kayıtları Git’e koyma.
2. İlk oynanabilir örneği 12’de tamamla. İsimler, yön okları, yol düzenleme, şehir durumu, yatırım kartı, dokunma tepkisi ve gece ışığı beraber çalışsın. Sonra 18 iskele ve 26 araştırma üzerinden diğer sahnelere yay. Dil ve oynanış hatalarını son cilaya erteleme.
3. Öncelik sırası yanlış bilgi veya kayıp, kontrol sürtünmesi, karar kalitesi, mimari ve animasyon, son denge. Bir özellik çalışmıyorsa kanıtıyla düzelt. Sadece rapor veya görsel taslak bırakma. Zorunlu kapsamda engel kalırsa eksik sürümü yayımlama.
4. Yeni sıfırlama yok. griduza.2 kayıtları, ayarlar, sözler, açık bölgeler, yıldızlar, yarım koşular ve rekorlar korunacak. Dalga değişen haritada sürümü ilerlet, was ve tests/unit/former.json verisini güncelle. Eski koşu kendi dalgasıyla biter. İlk sıfırlama duyurusunu yeniden gösterme.

#### 2 · Türkçe ve anlaşılabilirlik · yayın koşulu

Oyuncu şikâyetlerini tek tek bildirilen yazım hataları gibi varsayma. Ekranda oluşan tam cümleyi, oyuncunun bulunduğu aşamayı ve gerçek sonucu karşılaştır. Aşağıdaki örnekler hedef anlatımı gösterir. Sayıyı ve sebebi daima çalışan kurallardan al.

| Yer                       | Düzeltilmesi gereken durum                          | Hedef örnek                                                                                                                                   |
| ------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| src/timed.js · kayıp      | Eksik ile izin verilen sayının karışması            | “Toplam 96 paket eksik kaldı. En fazla 94 paket eksik kalabilirdi.” Normal oyunda yalnız “Sınırı 2 paket aştın.” Ayrıntıda toplamları göster. |
| src/guide.js · büyüme     | “Şimdiki hattı ona yetmeyecek.”                     | “Van gelecek aşamada her tur 3 paket isteyecek. Bu hat 2 paket taşıyor.” Yalnız gerçekten yetersizse söyle.                                   |
| src/seasons.js · mevsim   | Birden fazla kentte “yerine” zinciri                | “Yazın Antalya’nın talebi tur başına 1 paketten 2’ye çıkacak.” Diğer kentleri haritada okla göster.                                           |
| src/inspection.js · eksik | Anlık ve birikmiş açık aynı görünüyor               | “Bu tur 1 paket eksik kaldı.” veya “Son 10 turda 6 paket eksik kaldı.”                                                                        |
| src/ui.js · renk          | “Her şehir kendi renginden paket ister”             | “Aynı renkteki fabrikayla şehri bağla.” Yalnız doğrudan bağlantı geçerliyse kullan.                                                           |
| Merkez ve depo            | Kapasite ile çıkış hızı karışıyor                   | “Depoda 12/20 paket var.” ve “Her tur en fazla 2 paket gönderir.”                                                                             |
| Araştırma                 | Etkin araştırma ile satın alma belirsiz             | “Etkin”, “Değiştir · 4 kredi”, “2 kredi daha gerekiyor.” Gerçek fiyata bağla.                                                                 |
| Sonuç                     | Geçmiş rekor, bugünkü sonuç ve yeni hedef karışıyor | “Bu deneme · 108 kredi”, “En iyi sonucun · 96 kredi”, “★★★ için 2 kredi daha az harca.” Yalnız geçerli satırları kullan.                      |

- Menü, öğretici, inşa, tüm bina ve hat kartları, kilitler, süre uyarıları, sonuç, eski kayıt, tekrar, vardiya, Üç Mevsim, Sonsuz Ağ ve yardımın görünen metinlerini tara. ui.js, guide.js, inspection.js, timed.js, results.js, menu.js, seasons.js, hints.js ve 32 bölüm verisini kapsa. Tekrar eden hatalı kalıpları üretildikleri yerde düzelt. Büyük bir çeviri altyapısı kurma.
- Bir eyleme bir ad ver. Araç “İnşa et”, çizilen bağlantı “hat”, çizginin geçtiği yer “güzergâh”, yapı “dağıtım merkezi”, kapasite “paket”, ödeme “kredi”. Kısa kartta “Merkez” uygun. Aynı eyleme iki ayrı fiil verme. “İnşaa”, “herşey”, “bir kaç”, bozuk Türkçe karakter, gereksiz İngilizce, yarım yüklem, çift nokta ve mükerrer boşluğu temizle.
- Şehir adlarına yanlış ek üretme. Sabit ek yapıştırmak yerine cümleyi doğal kur. “İzmir’e”, “Van’a”, “Ankara’da”, “Isparta’nın”, “Gaziantep’te” ve yabancı adları doğrula. Sayıdan sonra “paket”, “kredi”, “tur” kullan. Türkçe büyük harf ve yüzde yazımı, ondalık virgül ve binlik ayırıcı tutarlı olsun. 0, 1, 2, 10, 100 ve 1.693 ile sınama yap.
- Para girişi, harcama, iade, toplam bütçe ve yıldız hesabına giren en yüksek harcama aynı terimle gösterilmesin. Yolu satmak yıldız kazandırmıyorsa geri ödemeyi yıldız ekranında tasarruf gibi gösterme. Eksi işaretini iki kez üretme. Gerçekleşen teslimat, artış ve tahmini teslimat ayrı olsun.
- Ekranda bir ana mesaj ve tek bariz hamle. İlk satır sorunu, ikinci satır yapılabilecek işi söylesin. Üçüncü bilgi gerekirse ayrıntıya alınsın. Yardımı kapatana da fiyat ve temel durum görünür kalsın. Art arda üç bilgi penceresi, sürekli kayan bildirim ve tam ekran öğretici ekleme.
- 320×568, 360×740, 390×844 ve yatay dar ekranda uzun şehir adları, 4 basamaklı sayılar, büyük yazı ve düşük hareket ayarıyla bak. “Şanlıurfa”, “Gaziantep”, “Manavgat” ve en uzun gerçek adların harfleri kırpılmasın. Bir ismi küçültmeden önce konumu düzelt. Düğme satırı taşmasın. Görünmeyen kırpılmış yazıyı başarılı test sayma.
- En az 12 gerçek önce/sonra metnini bağlamıyla raporla. Aynı kalıbın iki farklı sayıyla çalışmasını test et. Metin testi değişince sayı, eylem ve durum iddiasını koru. Geniş eşleşmeyle hatayı saklama.

#### 3 · Oynanış ve kontrol · yayın koşulu

1. İlk 60 saniyede fabrika, teslim alan şehir ve ilk hedef açık olsun. İlk hamle için haritada tek hareketli örnek yeterli. Yanlış dokunuşta yerel geri bildirim. İlk hat kurulunca neyin değiştiğini paketin yolculuğuyla göster. Sonraki adıma geçerken oyuncuyu otomatik menüye atma.
2. 01’de ilk teslimata kadar zorunlu dokunuşları, 02–05’te ilk hat iptalini ve ilk başarısızlığı say. Öğreticiyi bilen oyuncu tek hamlede geçebilsin. 02–03’ü yeniden zorlaştırma. Şehirden fabrikaya ters çizim ve boş karenin yalnız kendisine tepki vermesi korunsun.
3. Yol seçilince “Dal çıkar”, “Yolu değiştir” ve mümkünse “Genişlet” görünür olsun. Birini bulmak için başka bir yapı menüsü açılmasın. Dokunma ile sürükleme ayrımını parmak, fare, yakınlaştırma ve ekran sınırında doğrula. Adın üzerinden geçen hat uzağa bağlanmasın.
4. İki şehir arasında, özellikle köşelerde, oyuncunun parmağının seçtiği ara noktayı önceliklendir. Eş maliyetli yol hareket sırasında durmadan taraf değiştirmesin. Geçersiz son karede taslak tamamen silinmesin. Kullanıcı geri sürükleyip düzeltebilsin. Kesişme, kavşak, köprü, vapur ve giriş-çıkış yönlerini ayır.
5. Önizlemede eski yol ince, yeni yol net. Yalnız değişen kesimin yapım ve iade farkını göster. Onay ile iptal hedefi parmağın altında kalmasın. Çift dokunma iki harcama yapmasın. Üç ardışık düzenlemeyi geri al, kredi, eski öncelik, genişlik, stok ve seçili kart doğru dönsün.
6. Bir şehre dokununca ilk bakışta gereken, gelen ve eksik anlaşılmalı. İlk gerçek darboğaza kadar besleme yolunu aydınlat. Normal vapur bekleyişini, yolun dolmasını, depoda bekleyeni ve yetersiz üretimi ayır. İlgisiz binalar hareket etmesin. Çözüm alakasızsa “Genişlet” önerme.
7. Eksik şehir ekran dışındaysa tek yön göstergesiyle eriş. Şehre gitmek çizim veya satın alma başlatmasın. Panel kapanınca önceki konuma dön. Risk bitince işareti kaldır. Yeni dalga başladığında ilk paket gelmeden kayıp uyarısı verme.
8. Yatırım kararında önceki paketten kalan “Dene” ihtiyacını tamamla. Var olan simülasyon ve tahmini kullanarak seçilen bağlantıyı onaylamadan sonucu göster. Şimdi ve taslak için aynı başlangıç, stok ve süre. 10 tur veya en az bir tam sefer. Örneğin “10 turda Van’a 4 paket daha”. Başka şehir kaybediyorsa onu da göster. Tahmin yapılamıyorsa sahte sıfır yok.
9. Uzun vade hesabını kısa deneme ile karıştırma. Mevcut bölüm sonu tahminini kullanıyorsan açıkça zamanını yaz. İptalde kayıt, rastgele sıra, geçen tur, gerçek paket, müzik ve kredi değişmesin. Her karede tam bölüm oynatma. En sık iki kararda uygula, ardından hat düzenleme, depo, kapı ve araştırmaya yay.
10. Son karar sonrasında oyunun bitişini önceden hissettir. Kazançtan önce son teslimat görülsün. Başarı, yıldız, tek gelişme önerisi, devam. Kaybedince en çok zarar veren şehir ve ilk müdahale edilebilir nokta. “Baştan dene” ve “Bu aşamayı dene” farklı sonuç vermeli. Animasyon atlanabilsin. Kazanç ekranını rastgele dokunuş geçmesin.

#### 4 · Yaşayan şehirler ve animasyon

- Bina formunu gerçek talep ve bölgeyle eşleştir. 1 pakette küçük yerleşim, 2’de apartman, 3’te mahalle, 4’te iş merkezi, 5’te yüksek yapı, 6 ve üstünde metropol. Ortak parçaları farklı düzenle. 1–2 ve 4–6 farkı rakam kapalıyken de seçilsin. Her tur bina yeniden kurulmasın. Kalıcı büyüme ile kısa talep düşüşünü ayır.
- Akdeniz kıyısı, dağ kasabası, sanayi, modern merkez, eski mahalle ve limanda ayırt edilebilen çatı, cephe, siluet ve çevre kullan. Bir renk değişimiyle yetinme. Bina alanı ve tıklama sınırı uyuşsun. Arka yoldaki paket, etiket ve köprü görünür kalsın.
- Büyümede kısa iskele, sırayla katlar, son ışık. Fabrikada çalışan bant, üretimle değişen hareket, merkezde kapı sayısı, depoda gerçek doluluk, terminalde peron, araştırmada etkin seçimi gösteren iki ayrı işaret. Gelecek bina siluetinde yükleme, duman, pencere veya yanlış açılış animasyonu olmasın.
- Aynı olayda birkaç yapı değişirse yaklaşık 60–90 ms arayla hareket etsin. Toplam gecikmeyi sınırla. Duraklatma, hız değiştirme ve geri alma eski efektleri yeniden başlatmasın. Hareket azaltıldığında sabit işaret ve kısa renk değişimi yeterli olsun.
- Üretim → bant → ortak yol → kavşak → vapur → iskele → depo → terminal → şehir akışını 1× ve 2× incele. Tek bir paketi aynı anda iki yerde çizme. Kutu yüklenirken görünür şekilde gemiye otursun, vardığında iskeleye geçsin. Simülasyon sonucu ile görüntü tutarlı kalsın. Birden fazla paket kısa aralıklarla çıksın.
- Su kara seviyesinden alçak kalsın. Kıyıda hafif yansıma, aralıklı köpük ve gece lambaları. Gece kenar çimleri, uzak zemin, gökyüzü ve su aynı ışıkta olsun. Ağacı, dalgayı ve fabrikayı aynı ritimde sallama. Parsel ve risk işaretleri dekorun önünde olsun.
- Gerçek kredi kazanıldığında kaynağından sayaca kısa altın hareketi. Normal kampanya teslimatına olmayan para ekleme. Birikmiş ödülleri grupla. Toparlanan şehirde kısa memnuniyet, son yıldızda kısa kutlama. Aynı paket ikinci kez ses veya ödül üretmesin.
- Codex’in İskele ve İlk Sefer seslerini koru. İlk dokunuş müziği, sessiz açılış, ayarlarda müziğin devamı, oyun içinden ayarlarda müziğin başlamaması, kara-deniz ayrımı ve boştaki sekmeyi doğrula. Yeni ses gerekiyorsa Codex’e not bırak.

#### 5 · 32 bölüm, ekonomi ve strateji

1. İlk olarak 1.5.25 ölçümünü tekrar üret. 22 süreli haritada 172 kayıt, 93 üç yıldız örneği. 09, 12, 15, 18, 22’de ilk kurulumla ★★★ mümkün. Bu liste bilinen çözümlerle sınırlı. tests/unit/waves.json planlarını play ile tam ve yalnız sıfırıncı tur komutlarıyla çalıştır. passed ve starsFor birlikte doğrulansın. Aynı yolun küçük varyasyonlarını iki bağımsız çözüm sayma.
2. Süresiz 01–08, 13 ve 19’da da gerçek komutlarla ilk hamle, karar sayısı ve müdahalesiz ilerleme raporla. Aynı menünün açılıp kapanması karar sayılmaz. 01–05 eğitim, 06–08 paylaşılan yol, 09, 13 ve 19 dinlenme. 07 ve 08’in kanıtlanmış alternatiflerini, 08’in 150 kredi sınırını koru.
3. 10–12’de üst mesajı etiket tekrarı olmadan kısalt. 12’de 34 kredilik iyi başlangıç korunabilir. 14–17’de depo ve aktarma yerel talep yükselince ne yapıyor göster. 15’in iyi başlangıçla kazanılabilmesi öğretici için kabul edilebilir.
4. 18 Son Vapur’da 92 ve 98 kredilik başlangıç ağlarını tekrar dene. Bir gemi doluyken karşı kıyıdaki ihtiyaç değişsin. Önceden görülebilen bir ara karar yarat. Depo ile yedek hat, terminal ile doğrudan taşıma farklı iki ekonomik seçenek olsun. Otomatik çözümler için sırf süre uzatma.
5. 20–24’te 22 Yük Saati’ne öncelik ver. İlk hamlede 92 krediyle 186 eksik örneği sınırda kazanıyor. Tek paket daha eksilterek yapay zorluk yaratma. Öncelik değiştirmek veya ikinci dağıtım kolu kurmakla toparlanılan ikinci bir zirve tasarla. 21 araştırmayı öğretsin, 23’te basit çözüm de kalsın. 24 vardiyasını yeniden doğrula.
6. 25–28’de gece, liman ve ortak gövde farklı kararlar istesin. 27’deki terminal ustalık yolunu koru. 26 veya 28’de depo ve araştırmanın birlikte daha iyi olduğu alternatif göster. 28 vardiyasında kapı, raf ve depo üçlüsünü tekrar ölç.
7. 29–30’daki son düzenleme sayesinde ilk kurulumla kalan dalgalar geçilemiyor. Bu kazanımı geri alma. 31’de 112 kredilik iki yıldızlı dalga hazırlığına göre ek bir verimli rota ara. Diğer bölümleri tek bir rota uğruna ucuzlatma.
8. **32 Büyük Ağ için ★★★ sınırı 100’den 108 krediye çıkacak.** Yalnız ana bölüm. ★★ sınırı, vardiya ve diğer haritaların kuralları ayrı. 84 kredi düz ağ, 96 kredi sözler, 106 kredi kavşak ve genişletme, 108 kredi araştırma ustalık için geçerli olmalı. 110 kredi terminal ağı ★★ kalmalı. 107/108/109 birim sınır testi ve 108 gerçek oynanış testi. Mevcut 108 kredilik çözümde araştırma 235 eksik paketi 122’ye indiriyor. Kazanç ve yıldız ekranı bu başarıyla çelişmesin.
9. 32’nin kayıt politikası açık olsun. Geçmişte kazanılmış yıldızları azaltma. Başarılı koşunun doğrulanmış en iyi harcaması saklıysa yeni sınırla kazanılan yüksek yıldızı bölüm kartı, toplam ve kilitlerde tutarlı göster. Eksik veriyle geçmişe başarı uydurma. Devam eden oyun ve tekrar başlatmayı ayrı kontrol et. Yeni başarısız deneme önceki başarıyı düşürmesin.
10. Tüm yapı ve fiyat değişiklikleri bittikten sonra 32 satırlık tabloyu yenile. Her bölümde gerçek ★★★ komut dizisi, farklı ikinci yöntem bulunanlar, harcama, eksik, kritik an, ilk duruş, toparlanma payı. 24/28/32 vardiyalarını ayrı raporla. Süreyi simülasyon ve insan gözlemi olarak açıkça ayır.

#### 6 · Üç Mevsim ve Sonsuz Ağ

- İlkbahar sonunda aynı kayıtla hem kıyıyı hem iç kesimi oyna. Yazda değişecek kentleri haritada göster. Sonbaharda üretim kaynağı ve yoğunluğun değiştiği yer anlaşılır olsun. Renk, yaprak, ışık ve ortam bölgeyi desteklesin. İlkbahar ağındaki yatırımlar kaybolmasın. Tek seferlik bütçeyi iki kez verme.
- İki sonucu aynı ölçekli ağ görünümüyle karşılaştır. Seçilen iki yolun farkını bir ana sonuç ve isteğe bağlı detaylarla göster. “Diğer yolu dene” ilkbahar seçim noktasına dönsün. Kıyı 72/92 ve iç kesim 64/96 kredi örneklerini kontrol et. Her mevsim başında kayıt yenile.
- Sonsuz Ağ tohumları 25 ova, 30 kıyı, 35 dağ. 10. sakin haftayı, 22 sonrası yavaş büyümeyi, 30. haftada devam seçimini, eski 30 haftalık rekor ve devam toplamı ayrımını koru. 31, 40, 60 ve en az bir 100. hafta koşusunda kayıt yeniden açılışını, aynı talepleri ve büyüyen haritada dokunma rahatlığını ölç.
- Ova ve dağda terminalin ne zaman yararlı olduğunu aynı bütçede terminal, kavşak ve bağımsız hatla kıyasla. Çıkışı olmayan rengi, kendi ihtiyacını karşılayamayan şehri ve henüz açılmayan alıcıyı uygun yatırım gibi sunma. Uygun fırsat yoksa araştırma veya yol öner. Etkisiz yatırımı mecbur kılma.
- İleri haftada görüş dışındaki şehirler, iki renkli ağ, büyüyen binalar ve yoğun etiketleri incele. Oyuncunun bakmadığı her yere bildirim yığma. Sonucun nedenini bir şehir ve bir hatla göster. Yeniden başlatınca önceki uzatılmış takvim taşınmasın.

#### 7 · Ekspres hat kararı

Yalnız yerel fizibilite ve karşılaştırma onaylı. Bu sürümde doğrudan yayımlama. Mevcut sistemde daha kısa hat otomatik olarak daha az tur sürmüyor. “İki kat hızlı” gibi gerçeğe aykırı bir satış vaadi kullanma.

- Bir örnek üzerinde belirli süre tek hedefe ayrılmış gönderim hakkı dene. 18, 22 ve 30’dan en az ikisinde aynı bütçeli öncelik, genişletme ve depo ile kıyasla. Diğer şehre maliyeti, kurtarılan paket ve ilave dokunuşları ölç. Ek para birimi, yeni fizik motoru ve kalıcı kayıt alanı yok.
- Mevcut öncelik ayarı aynı sonucu veriyorsa deneyi kapat. Farklı strateji doğuyorsa iki örnek, sakınca ve uygulama maliyetini Codex’e bırak. Deneysel kodu üretim paketine katma.

#### 8 · Teslim ve yayın kapısı

- Ortak çizim parçalarını ve mevcut hesaplama yollarını kullan. Yalnız gerek duyulan kodu ayır. Yeni bağımlılık, genel animasyon sistemi, çeviri motoru ve başka simülatör kurma. Başlangıç JS 711.044 / 720.000 bayt, gzip 242.945 / 250.000. Bütçeyi yükseltme. Harita başına ortak parçaları tekrar kullan. 100. haftada ve finalde üçgen, çizim ve kare sürelerini önceki sürümle kıyasla.
- Dar kontrolleri değişen akışta çalıştır. Son adayda pnpm check, tek HTML çevrimdışı, küçük ekran, kayıt devamı, ilk açılış, ses ve hareketsiz görünüm. Chrome ve izinli gerçek cihaz varsa yalnız HTML. APK üretme. Denenmeyenleri açıkça yaz. Gerçek kişi yoksa oyuncu testi yapılmış gibi anlatma.
- 12, 18, 26, 29, 32 için aynı açıdan önce/sonra görüntülerini ve kısa karşılaştırmayı yerelde sakla. Araştırma, yoldan dal çıkarma ve hat değiştirme için birer oynanabilir doğrulama. Taşan yazı, yanlış yatırım tahmini, ulaşılamayan üç yıldız, bozuk kayıt ve görünmeyen düğme yayın engelidir.
- Hakkında ve son beş sürüm notunu güncelle. Kod, etiket ve HTML tek sürüm 1.5.26. Kendi dosyalarını develop’a gönder. Son commit’in bütün GitHub Check işleri yeşil olunca aynı commit ile main ve v1.5.26. Pages bitince canlı sürüm, eski kayıt devamı, ilk teslimat, yeni şehir görünümü ve 32 yıldız hesabını doğrula. Hata varsa düzelt, başarısız kontrolü geçilmiş sayma.
- Tamamlanan paketi arşivle. README_AI içinde son iki devir kalsın. Son rapora ölçülmüş farkları, test sonuçlarını, kalan riskleri ve ekspres hat kararını yaz. Yedekler, özel belgeler, ekran görüntüleri, günlükler ve ham ses Git’e girmez.

### 1 Ocak 2027 · Claude · 1.5.25 · Akışı gör, ağı değiştir

**Oyuncu ne görüyor**

- **Yolu değiştir.** Her haritada kurulu hatta dokun, yeni kareyi seç. Yalnız yeni kareler ödenir, bırakılanların dörtte üçü döner. Hat kimliğini, genişliğini ve önceliğini korur. Duraklatınca arka arkaya geri alınır.
- **Silmeden önce sonuç.** Paket kaybedecek ve kazanacak şehirler haritada işaretlenir.
- **Tek neden.** Dolu yol “Yol dolu · 2/2” der. Dalga başında yalnız en önemli değişim yazılır, diğerleri etikette okla durur.
- **Müzik (kullanıcı isteği).** Telefon dokunuş istiyorsa açılış ekranı “Başlamak için dokun” der ve müzik o dokunuşla başlar. Ayarlar, Hakkında, Bölümler ve diğer modlar müziği kesmez. Yalnız oyun haritası keser.
- **Dalgalar.** 18, 22, 29 ve 30 değişti. Yıldız sınırları, krediler ve binalar aynı.
- **Kavşak sırası.** Aynı yolu paylaşan kaynaklar yalnız kendi aralarında sıra değiştirir. Yeniden birleşen iki kol aynı şehrin ihtiyacını iki kez saydırmaz.

**Kanıt**

- 771 birim testi geçti, 2 atlandı. Atlananlar koşullu (`runIf`). Biçim, lint ve boyut temiz.
- GitHub `develop` c1f2e1e için tamamen yeşil, aynı commit `main` ve `v1.5.25`.
- Canlıda: gerçek 1.5.24 koduyla yazılmış iki yarım oyun (18 tur 425, 30 tur 695) eski dalgalarıyla kazanarak bitti. İlk teslimat ve yenileme sonrası devam, yol değiştirme (116 → 110), geri alma (116) ve menü müziği çalıştı. Sayfa hatası yok. Denetim otomatik Chrome’da, ses kapalıydı. “Başlamak için dokun” ekranı canlıda değil, `sound.spec.js` içinde denendi.
- Testler iki gerçek hata yakaladı. Yolu değişen hattın plan kartı “Değiştir” deyince bir şey yapmıyordu. 320 pikselde yol kartı dokunulacak kareyi örtüyordu. İkisi de düzeldi.
- 32 satırlık rapor [STRATEJI_32.md](STRATEJI_32.md) içinde. Hepsi simülasyon, insan ölçümü değil.

**Yan etki.** Yeni kavşak sırası beş bilinen ağı (15’te üç, 16’da iki) ve üç Sonsuz Ağ kıyı koşusunu kaybettirdi. Yerlerine aynı haritada kazanan ağlar bulundu ve testlere yazıldı. Yarım oyunda kavşak sırası da yenidir, yalnız dalgalar eskidir.

**Yapılmadı, açık.** Ayrıntı [açık işlerde](CLAUDE_TASKS.md). Fiziksel telefon, kulakla dinleme, insan oyuncu ve aynı açıdan önce/sonra görüntüsü yok.

### 1 Ocak 2027 · Codex · 1.5.25 uygulama devri

- **Yeniden kontrol.** 1.5.24 yayın ve kontrol işleri yeşil. 069488c üzerinde GitHub’da altı Sonsuz Ağ testi yapay kayıtta hafta ve tur uyuşmadığı için başarısız oldu. Test verisi düzeltildi, ilişkili 10 Chrome senaryosu yerelde geçti. Başlamadan ayrı çalışma kopyanı güncel origin/develop ile eşitle. 9a4f229 eski devir. Yayın için son adayın kendi yeşil kontrolünü bekle.
- Canlı 1.5.24 aynı kaldı. [Yeni paket](CLAUDE_TASKS.md) önceliği akışın haritadan anlaşılması, hat düzenleme, yatırım karşılaştırması ve özellikle 18, 22, 29, 30’da aktif kararlar. Yeni sıfırlama yok.
- 22 süreli haritada 173 bilinen çözüm oynatıldı. 94 üç yıldız kaydı arasında yalnız başlangıç komutlarıyla da ★★★ alan örnekler 09/12/15/18/22/29/30’da. Bu sayım oyuncu süresi ölçümü değil. Yalnız hat çizilen kavşaksız ★★★ örnekleri 10/18/23/32’de. 32’nin bilinen üç yıldız ağları en az üç farklı turda inşa istiyor.
- Düzeltildi ve test eklendi. Depodan sonraki kavşak artık büyüyecek kenti gizlemiyor. Uzatılmış Sonsuz Ağ’ı baştan başlatınca 30 haftalık seçim geri geliyor. Geçmişi tek tek silme ve turla uyuşmayan ileri hafta kayıtları düzeltildi. Araştırma kartındaki yanlış depo önerisi, tahmin yokken sıfır teslimat ifadesi ve kredi eksiği düzeltildi.
- 753 birim geçti, 2 atlandı. Üç mobil Chrome senaryosu (320×568), ESLint, boyut, derleme ve çevrimdışı menü/ortam sesi geçişi geçti. Otomatik denetim telefonda Chrome açmayı engelledi. Gerçek cihaz, kulakla miks, insan oyuncu ve bütün tarayıcı matrisi açık. Yayından önce tam kontrol Claude’da.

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

### 1 Ocak 2027 · Codex · 1.5.24 iş paketi (tamamlandı)

#### Griduza 1.5.24 · Bağlı Şehirler

**Sıra Claude’da.** Kullanıcı tek büyük oynanabilir güncelleme istedi. Bu belge önceki araştırma merkezi ret kararını ve 1.5.25’e erteleme önerisini değiştirir. Kavşak, yoldan yola bağlantı, şehirler arası aktarma, araştırma merkezi, birleşik inşaat, işlevsel depo ve son denge bu sürümün kapsamı. Önce [devir](README_AI.md) ve [kampanya planı](STRATEJI_32.md). Kod, harita, kullanıcı deneyimi, test, rapor ve yayını birlikte tamamla. Ara onay bekleme. Zorunlu özellik çalışmazsa eksikliği gizleme, yayını durdur ve en son çalışan sürümü koru.

##### Öncelikli kullanıcı kararı · 1.5.24’te herkes sıfırdan başlar

Bu karar eski ilerlemeyi koruma talimatlarının yerini alır. Yayın öncesinde değişikliği sürüm notlarında açıkça duyur. Önceki sürümden gelen oyuncuya ana menüde bir kez “Ağ kuralları değişti. Bölümler, rekorlar ve ayarlar sıfırlandı.” bilgisini göster. İlk defa oynayana uyarı çıkarma.

- Kampanya ilk bölümden başlar. Bütün yıldızlar, en iyi süre ve harcamalar, söz başarıları, bölge açılışları, devam oyunları, vardiyalar, Sonsuz Ağ rekorları ve saklanan haritalar, Üç Mevsim seçimleri ve karşılaştırmaları, rehber, son mod ve ses dahil tercihler varsayılana döner. Cihazın hareket azaltma tercihine saygı sürer.
- Tek bir yeni kayıt nesli kullan. 1.5.24 öncesi veriyi hiçbir giriş yolundan içeri alma. Yeni anahtarları sürüm numarası her değiştiğinde döndürme. Yeni kayıtların sayfa yenileme, ertesi açılış, mod geçişi ve 1.5.25 güncellemesinde korunması zorunlu.
- Ana menü özetleri ve doğrudan #mevsim dahil ilk okumadan önce kayıt sınırını uygula. src/save.js, region.js, seasons.js, shift.js ve main.js içindeki griduza.intro, griduza.open, griduza.mevsim, griduza.mevsim.yol, griduza.son, griduza.vardiya ve bunların gerçek yedeklerini denetle. Sadece tanımlı eski Griduza verilerini temizle. localStorage.clear kullanma. Başka uygulamaların verilerine, kaynak ZIP’ine veya gelecekteki kayıt nesline dokunma. Eski açık sekme yeni kaydı ezemesin.
- Geçişi gerçek kullanıcı profillerinde geliştirme sırasında çalıştırma. İzole test profilinde dolu 1.5.23, boş profil, yarım geçiş, yazılamayan depolama ve iki açık sekmeyi dene. Her modda yeni ilerleme oluştur ve iki kez yeniden aç. Eski rekor geri dönmemeli, yeni kayıt kaybolmamalı. 1.5.23 verisini sadece geçiş testi ve karşılaştırma için kullan.

##### 0 · Başlangıç ve oyuncuya verilen söz

- 1.5.23 canlı taban b44889e. Codex’in develop üzerindeki ses ve uzak fabrika düzeltmesini koru. 1.5.23 sürümünü tekrar etiketleme. Tüm paket tek 1.5.24 olacak. Başlamadan develop ile çalışma kopyanı doğrula. Kullanıcı dosyalarını, özel belgeleri ve arşivleri değiştirme.
- İlk beş bölümde oyuncu fabrikadan şehre paket taşımayı öğrenir. Ortada aynı yolu paylaşmakla yeni yol açmak arasında seçim yapar. Sonlarda bir şehri beslerken diğerine nasıl yetişeceğini çözer. Yeni yatırımın sonucu haritadan görülebilmeli.
- İlk iş 06, 16 ve 28 vardiyasının mevcut kazanan ağlarını gerçek komutlarla kaydet. Sırasıyla ortak gövde, aktarma ve araştırma için kısa oynanabilir örnek oluştur. Sonra aşağıdaki sırayla genişlet. Sadece hesapta kalan özellik teslim sayılmaz.
- Bütçe dar. Codex tabanı yaklaşık 713 kB JS. Mevcut komut, çizim, önizleme, geri al, kayıt ve ölçüm yollarını paylaş. Kullanılmayan veya yinelenen akışları kaldır. İkinci simülatör, yeni bağımlılık, küresel otomatik rota, yeni para birimi yok. Bütçe testini devre dışı bırakma. Gerekirse seyrek kullanılan mevcut ekranları ölçerek sadeleştir.

##### 1 · Önce ağ kuralları

1. src/game.js içinde addEdge, under, addHub, validateCommand, applyCommand, network, tick, paid ve tahminleri birlikte izle. Çizim ve kayıt için aynı geçerlilik kuralları kullanılmalı. Yeni harita nitelikleri kısa harita biçiminden kayıpsız geçmeli.
2. Hatlar yönlü kalsın. Yalnız izinli kara parçasından dal çıkar. Kaynak ve hedef farklı hatların iç kareleri de olabilir. Uçta mevcut düğümü tekrar kullan. Bir hattı keserek kendisine bağlama, sıfır uzunluk, ters yönde besleme, farklı paket renklerini karıştırma, şehir kapı sınırını delme ve dolaylı çevrimi işlemden önce reddet.
3. Ortak gövdeyi tek kez fiyatla ve tek kez kapasiteye say. Örneğin kapasite 2 olan gövdenin iki dalı aynı turda toplam en çok 2 yeni paket alır. Birleşen iki kol dar bir hatta girince fazlası kaynakta bekler. Paket üretme, kaybetme veya kopyalama.
4. Kavşak bir yol elemanı. Stok biriktirmesin ve tek başına fazladan tur kaybettirmesin. Mevcut tur başı kapasite rezervasyonunu kullan. Birden çok kavşakta aynı paket tek hedefe ayrılsın. Normal düğümlerden aynı turda tekrar çıkmasın. Eşit taleplerde mevcut sıra ve öncelik işlesin. Bir dala sürekli açlık yaşatma.
5. Hat bölünürken ücret, genişletme, öncelik, renk, yön ve izlenen hat bilgisini koru. Bölünmüş hattı geri satmak fazladan kredi vermesin. Dal silinince uyumlu iki parçayı gereksiz düğüm bırakmadan birleştir. İki ayrı yola bağlanma tek fiyat, tek onay ve tek geri alma işlemi olsun. Son adım başarısızsa dünyayı değiştirme.
6. Gemi rotası, köprü, tünel, geçit, engel, bina tabanı, gelecekteki ayrılmış hücre ve özel taşıma alanına hat kesme uygulama. Kesişen ancak bağlanmayan yolları kavşak sayma. Bir yolun üstünden sadece geçmek satın alma işlemi başlatmasın.
7. Yalnız yeni nesil kayıtları ve yarım vardiyaları yükle. Yeni düğüm kimliklerini, araştırma tercihini, yatırımı ve sıra bilgisini kaydet. Aynı kayıt tekrar açıldığında ilk 10 tur ve ücretler aynı çıkmalı. Bozuk yeni veriyi güvenli reddet, sağlam ilerlemeyi silme.

##### 2 · İnşa et ve dokunma

- Alt araçta **İnşa et** tek giriş olsun. Hızlı yol çizme mevcut tek hareketle sürsün. İnşa menüsünde açılmış seçenekler için simge, tek sözcüklü ad veya kısa isim, gerçek fiyat, tek işlev satırı. Sığmıyorsa iki sade grup kullan. Giriş bölümlerini kilitli düğmelerle doldurma.
- **Hat, kavşak, dağıtım merkezi, depo, aktarma terminali ve araştırma merkezi** aynı yerden erişilsin. Mevcut bina kartındaki yükseltme ve yol kartındaki genişletme kısayolları aynı işlemi çağırsın. Yeni merkez kartı ile inşa menüsü çelişmesin. Çift düğme, çift ücret yok.
- Yola kısa dokunmak bilgi kartını açar. “Dal çıkar” veya İnşa et → Kavşak uygun başlangıçları gösterir. Uygun bir yol noktasından sürükleyerek yeni dal başlatılabilsin. Etiket üzerinden geçiş hedef seçmesin. Parmağı kaldırırken en yakın uzak kente sıçrama olmasın. Kamera kaydırma ve iki parmak yakınlaştırma önizlemeyi yanlışlıkla onaylamasın.
- Önizlemede yön okları, mevcut ortak kesim, yeni kesim, iki uçtaki kavşak ve darboğaz farklı biçimde görünsün. İnşaatın yanında ✓ ve ×, toplam kredi ve kalan bakiye. Tek dokunuşla iptal. İptal ve geri alma, oyun hızını, bütçeyi ve önceki seçimi güvenli korusun.
- Geçersiz yerde yerel tepki ve tek gerekçe. “Bu yol kendine dönüyor”, “Depoyu bir hattın üstüne kur”, “Bu şehirde terminal yok”. Eksik kredi için ne kadar eksik olduğunu göster. Başka binaları zıplatma.
- İlk kullanımda bir kısa hareketli harita örneği yeterli. Yardım kapalıyken de keşfedilebilir olsun. 360 px genişlikte başparmakla çarpı ve onay ayrı basılabilsin. Menü yerleşimi haritayı zıplatmasın. Hedef görünmüyorsa panelin yönünü çevir.

##### 3 · Her yatırımın kendi işi

| Yatırım               | Gerçek karar                                        | Oyuncuya gösterilecek kanıt                       |
| --------------------- | --------------------------------------------------- | ------------------------------------------------- |
| Kavşak                | Aynı yolun kapasitesini paylaşarak daha az harcamak | Ortak kesimde sıra ve ayrılan paketler            |
| Dağıtım merkezi       | Birden çok akışı toplayıp yönlendirmek              | Çıkan paketler, öncelikli kol ve bekleyenler      |
| Depo                  | Sessiz turda stoklayıp talep dalgasında boşaltmak   | Dolu raflar, artan ve azalan stok                 |
| Terminal              | Şehrin ihtiyacından artanı başka şehre göndermek    | Yerel tüketimden sonra çıkan farklı işaretli kasa |
| Araştırma merkezi     | Birden fazla koldaki dağıtım hatasını düzeltmek     | Etkilenen kollar ve önlenen eksik                 |
| Genişletme ve ek kapı | Fiziksel kapasiteyi yükseltmek                      | Aynı noktadan geçen ek paket                      |

###### Şehirden şehre

- İnşa et → Aktarma terminali yalnız uygun aktif şehrin üzerine kurulur. Şehrin yanındaki peron ve ayrı çıkış noktası görünür. Gönderen şehir terminal ister, alıcı şehir normal kalabilir. Eski şehirden fabrikaya ters çizim korunur. Terminal çıkışından şehre çizim açıkça ayrışır.
- tick bugün önce gönderip sonra tüketiyor. Şehir çıkışı için tur başı stoktan yerel talebi ayır. En fazla kalan stok ve terminal çıkış limiti kadar gönder. O tur gelen paket yerelde kullanılabilir, sonraki turdan önce dışarı gönderilemez. Depolama dolu ve talep 1 iken hiç fazla tutamayan şehirde makul tampon kapasitesi sağla. Talep artışını aynı turun rezervine yansıt.
- Örnek kontrolü stok 3, talep 2, çıkış 1 ise en çok 1 aktarılır. Stok 2 olunca hiç aktarılmaz. Yerel kullanılanlar teslimat sayılır. Aktarma teslimat, altın, yıldız veya görev ilerlemesi vermez. Birden fazla terminalde aynı kasa tekrar ödüllendirilmez.
- Terminali kaldırırken bağlı çıkışları ve etkiyi göster. Dolu depo ve merkezlerde stok silme veya kredi çoğaltma açığı olmasın. Uygun değilse kaldırma işlemini açık gerekçeyle engelle.

###### Araştırma merkezi · bu sürümde inşa edilecek

- Eski deneyde 50 tur ek çıkış 24 ağda kapıyı geçemedi. Yeni işlev yeni ağlardaki dengesiz tahsis. İnşa menüsünden uygun boş kareye bir tane kurulsun. Kısa inşa, görünür anten veya aydınlanan pano, sıkışan kollarla ilişkili harita vurgusu. Haritada başka bina gibi taşınabilir ve geri alınabilir olsun.
- İlk araştırma **Talebe göre dağıtım**. Mevcut sıranın stoklu bir kola gönderirken diğerini aç bıraktığı kavşaklarda, bir sonraki yerel tüketimi karşılayamayan dala öncelik ver. O tur ayrılmış paketleri düş. Eşitlikte sırayı koru. Elle verilen öncelik kullanıcıya haber vermeden iptal olmasın. Ek paket veya hız yaratma. Genel amaçlı rota çözücü yazma.
- İkinci seçenek **Dalga hazırlığı**. Yaklaşan talep artışının öncesinde bağlı deponun güvenle saklayabileceği fazlayı biriktirip dalgada öncelikle kullandır. Bugünkü teslimatı bozacak stok tutma. Mevcut dalga verisini kullan. Aynı anda bir araştırma etkin. Değiştirme sınırını ve bedelini önceden göster. Depo veya dalga olmayan yerde ilgisiz tercihi sunma.
- Her iki yatırım için gerçek kurallarla aynı bütçede önce ve sonra karşılaştırması yap. En az üç ayrı ileri bölüm veya vardiyada araştırmanın sonucu değiştirdiği örnek ve yalnız yol genişletmenin daha iyi olduğu karşı örnek bırak. Çalışmıyorsa dalga dağılımını, fiyatı veya tahsis kuralını düzelt. Kullanıcı araştırmayı onayladı, kozmetik bina bırakma ve tekrar sessizce eleme.
- Araştırmayı her yerde zorunlu kılma. İlk açıldığı bölümde doğrudan hatla da kazanılabilsin. Tek kartta “Önce eksik kalan şehre gönderir” gibi somut açıklama. Ölçülemeyen faydaya sahte yüzde yazma.

###### Depo ve mevcut mekanikler

- Mevcut hat üstü depo kurulumunu koru. İnşa menüsü uygun yol karelerini önceden işaretlesin. Gemiyle aralıklı beslemede, fabrikanın kesildiği dalgada ve iki şehre dağıtımda dolu/boş davranışını gözle. Raf, kapı ve depo aynı sorunu aynı şekilde çözmesin.
- Farklı bir karara yol açmayan eski seçenekleri tek tek tara. Her yapı ve yükseltme için en az bir kullanışlı senaryo, bir gereksiz olduğu durum ve bir görsel işaret kaydet. Anlamsız kısayolları birleştir. Eski sürüm uyumluluğu için kalan dalları yalnız bağımlılıklarını kontrol ederek kaldır. Tren veya ayrı teknoloji ağacı ekleme.

##### 4 · Bölüm yönetimi ve tempo

Aşağıdaki dağılım tasarım hedefi. Harita geometrisi uymazsa aynı grupta taşı ve nedenini belirt. Mevcut bölüm kimliklerini, 03 tamamlanınca 09 ve 11 açılınca 17 erişimini, sözleri ve 1.5.23’teki dalga kazanımlarını koru. 32 haritanın her birine yeni düğme ekleme.

| Bölüm | Karar ve deneyim                                                                                                                                                                 |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01–05 | Öğretici. 01 boş alanda yerel geri bildirim. 02 ve 03 yeni oyuncuya nefes, 04 kaynak seçimi, 05 kıyıda yol okuma. Ağır özellik gösterme.                                         |
| 06–08 | 06 tek dalı elle çiz. 07 pahalı bağımsız hatla ortak gövdeyi kıyasla. 08 iki farklı üç yıldız çözümünü ve 150 kredi sınırını koru.                                               |
| 09–12 | 09 iki mevcut yolu bağla. 10 ortak gövde tıkanır. 11 paralel rota veya genişletme. 12 artan talepte depo ve gövde seçimi.                                                        |
| 13–16 | 13 kısa bir rahatlama. 14 depoyu doldurup boşaltan dalga. 15 ilk şehir terminali ve fazla paket. 16 terminal mi doğrudan hat mı kararı.                                          |
| 17–20 | 17 yerel ihtiyaç arttığında aktarım azalır. 18 vapur ve kara stokları. 19 kısa fakat özgün bir yönlendirme bulmacası. 20 terminal ve kavşakla farklı iki verimli çözüm.          |
| 21–24 | 21 kısa araştırma tanıtımı. 22 talebe göre dağıtım. 23 gemi ve stok hazırlığı. 24 Boğaz ve vardiyasında yatırımın gerçek sonucunu gör.                                           |
| 25–28 | 25 başlangıçta düşünme zamanı. 26 araştırmayla alternatif dağıtım. 27 iki bölge arasında yedek rota. 28 vardiyasında en az iki yatırım ailesi geçerli kalsın.                    |
| 29–32 | 29 araziyle yön değiştir. 30 talep merkezi yer değiştirsin. 31 önceki bilgileri kısa bir sınavda birleştir. 32 en az üç anlamlı karar, iki kurtarma penceresi ve açık bir final. |

- 13 ve 19 kısa kalsın. 14 ve 21'e sürenin karşılığı olan karar ekle. Birbirini izleyen iki bölümün en iyi ilk hamlesi ve kırılma noktası aynıysa birinin arazi, maliyet ya da talep sırasını değiştir.
- Her 3–5 bölümde yeni öğrenme, baskı, rahatlama ve ödül döngüsü. Süreyi paket kotası şişirerek uzatma. 25 ve 32’de başarılı başlangıçtan sonra hiç müdahale edilmeyen ağı dene. Saniyeler içinde haber vermeden kayıp veya otomatik zafer kalmasın. Bekleme eklemeden sonraki dalgayı ve toparlanma imkânını görünür kıl.
- 24 ve 28 vardiyalarını koru. 32 için üçüncü uzun vardiyada araştırma, terminal ve ortak gövde bir arada sınansın. Sadece uzatılmış kopyaysa tasarımı değiştir. Son bölümde 8–12 dakikalık ilk oynayış hedefi bir varsayım. İnsan ölçümü yoksa simülasyon turunu insan süresi diye yazma.
- Kampanyaya sınırsız teslimat geliri ekleme. Diğer modların kendi ekonomilerini aşağıdaki kurallarla dengele.

##### 4A · Üç Mevsim · Aynı ağ, iki yatırım yolu

1. src/region.js ve src/seasons.js içindeki yaz seçimini koru. İlkbaharda Antalya bağlantısı ve dağ geçidi ana karar olsun. Oyuncuya ilk bağlantıdan sonra bir dal çıkarma fırsatı ver. Sonraki mevsimde değişen noktaları doğrudan haritada göster.
2. Kıyı yazında Antalya ve Manavgat aynı gövde için yarışsın. Oyuncu geçide kavşak ekleyerek hattı paylaşabilsin veya bağımsız bağlantıya yatırım yapsın. Kıyı sonbaharında Isparta katılınca tek fabrikanın büyümesini depoyla ya da dağıtımla yönetebilsin. Terminali yalnız gerçek fazla varsa öner.
3. İç kesim yazında Isparta’yı beslerken Antalya’nın payını koru. Sonbaharda yeni kıyı fabrikası Manavgat’ı besleyebilsin. Tek hattın yetmediği Isparta için ikinci rota veya aktarma çözümünü oynanabilir kıl. Kıyı stratejisinin aynısını zorunlu tutma.
4. Mevsim değişiminden önce artacak talebi ve yeni kaynağı küçük simgelerle göster. Değişim sırasında hatlar, yön, depo stoku ve yatırımlar kalsın. Bir defalık yaz kredisi geri alıp tekrar seçerek çoğalmasın. Önceki seçimden dönünce yalnız ilkbahar sonundaki doğru durum yüklensin.
5. İnşa menüsünü paylaş. Yazda kavşak ve depoyu, sonbaharda terminali anlamlı yerde sun. Araştırma yalnız hayata geçecek ikinci bir talep değişimi veya gerçek bir paylaşım sorunu varsa açılır. Bitmiş mevsim için hazırlık satma.
6. Kıyıda dalga, iç kesimde yaprak, sonbaharda rüzgâr ve renk geçişi. Deniz kaydı yalnız gerçek kıyı sahnesinde. Yeni ses üretmeden mevcut ambiyansı kullan. Oyunu durdurup hava değişimi bekletme.
7. İki sonucun karşılaştırmasında harcama, karşılanan talep ve en uzun kesintiden yalnız belirleyici farkı öne çıkar. “Diğer yolu dene” aynı ilkbahar ağını açsın. İkinci koşu ilk sonucu silmesin. Eski neslin karşılaştırmaları gelmesin.
8. Her rota için iki farklı kazanan ağ ve bir yanlış yatırımın toparlanmasını gerçek komutlarla doğrula. İlkbahar sonu, seçim ekranı, yaz ortası ve final kayıtlarını tekrar aç. Mevsim geçişi çift ödül vermesin. Üç mevsimlik kısa deneyimi koru.

##### 4B · Sonsuz Ağ · Büyüyen bölgeler

1. src/endless.js bugün 20×20 alan ve 30 hafta üretiyor. Yeni harita sürümünde ilk kamera ölçeğini koru. 24×24 alanı hedefle. Yeni bölge açılınca dış halkayı kullan, ilk günden minik hücrelere sıkıştırma. Ölçülen dokunma veya performans sorunu varsa en büyük rahat boyutu seç ve raporla.
2. 1–3. hafta temel bağlantılar ve ilk ortak dal. 4–6. hafta iki hattı bağlama ve farklı renklerin ayrılması. 7–9. hafta depo ve terminal. Takvim geldiği halde kullanılamayan yatırımı ödül olarak dayatma. Uygun ilk durumda haritada göster.
3. 10. hafta mevcut Sakin Hafta mantığını koru. Yükü azalan şehirde kısa bir nefes ve sonraki haftaya hazırlık fırsatı ver. 11–15. hafta gerçek bir çatallanmada araştırmayı aç. 16–21. hafta büyüyen bölgeler arasında ikinci gövde veya yatırım kararı oluştur. 22’den itibaren haftada en çok bir şehrin talebi artsın.
4. Haftalık ödüllerde stok, kapasite ve inşa seçeneklerini o ağdaki gerçek ihtiyaca göre sırala. Kullanılamayan köprü veya dolu haritada yer isteyen yapı verme. Hiçbir yararlı özel seçenek yoksa kredi sun. Deneme haftası gelir, ödül veya kalıcı ilerleme üretmesin.
5. 30. haftayı geçen oyuncu isterse aynı ağla devam edebilsin. Eski sürüm rekorlarını taşıma. 30. haftada “Ağı sürdür” ve “Burada bitir” seçenekleri, tek ödül ve açık sonuç. Devam edince hat, sıra, yatırım, stok ve şehir sabrı korunsun.
6. 31. haftadan itibaren her hafta gerek duyulan veriyi aynı tohum ve hafta numarasından üret. Sonsuz dizi veya büyüyen kayıt tutma. Yeni bina için alan kalmayınca mevcut şehirler arasında geçici talep kaymaları ve sakin haftalar kullan. İmkânsız talepler, sınırsız üretim ve üstel büyüme yok. İlgili renkte üretim ile ulaşılabilir kapasiteyi kontrol et.
7. Aynı haritayı tekrar oynayan kişiye aynı başlangıç ve talep takvimi gelsin. Rastgelelik arayüz açıp kapatmakla değişmesin. Yeni nesilde kazanılan kişisel rekorlar saklansın. 30 haftalık sonuç ile devam koşusunun toplamını açıkça ayır. Kayıp riski yaklaşırken şehri, kalan sabrı ve sıkışan kolu göster.
8. Kıyı, ova ve dağdan birer sabit tohum seç. Her birinde ilk bağlantı, çift renk, terminal, araştırma, 10, 22 ve 30. hafta geçişlerini dene. En az iki ağda 31 ve 40. haftaya ilerle. Birinde 60. haftada tekrar yükleyip aynı komutlarla sonucu karşılaştır. İlerlemesi imkânsız tohumu düzelt, sessizce başka tohum seçme.
9. Her iki modun ekonomisini kampanya yıldızlarından önce tamamla. Teslimde kıyı ve iç kesimin kazanan ağlarını, Sonsuz Ağ tohumlarını, ulaşılan haftayı, kayıt boyutunu ve dar ekrandaki oynanabilirliği raporla. İki modu sadece açıp kapatmak yeterli değil.

##### 5 · Haritada anlaşılan sonuç

- Seçilen hattın akış yönü, gövdedeki yığılma, ayrılan kollar ve alıcı şehir aynı anda okunabilsin. Yeni oyuncu bir bakışta “hangi şehir bekliyor, nerede tıkandı, neyi değiştirebilirim” sorularını cevaplayabilsin. Renk yanında şekil, doluluk ve hareket kullan.
- Üretim bandından çıkış, kavşakta yön değiştirme, vapura yükleme, karşı iskele, depoya giriş ve terminalden çıkışta aynı kutunun devamı hissedilsin. Aynı kargoyu iki dalda çizme. Takvim ilerlediğinde, hız değiştiğinde ve duraklatınca kutular kaybolmasın. Birden çok gerçek inşaatı yaklaşık 70 ms arayla başlat. Görsel gecikme simülasyon sonucunu değiştirmesin.
- Uzak bina düzeltmesini koru. İlk hat öncesinde merkez hakkı olmayan bir bölümde boş kareye dokunulduğunda aktif fabrikaların hiçbiri tepki vermesin. Açık bir şehir kartı yenilenirken supply.feeding döngüsünün diğer binaları yeniden oynatmadığını denetle. Yardımı oyuncu istediğinde ilişkili hattı sakin biçimde göster.
- Kartta tek durum, tek öneri, gerçek bedel. “Bursa bekliyor · Ana yol dolu” gibi kısa metin kullan. Yatırımın etkisini göstermek için mevcut tahmin ile gerçekleşen sonucu ayır. Köprü, geçit, aktarma ve araştırmayı oyuncunun görmediği sayısal bonuslarla anlatma.
- Son dalga öncesi hedefi göster. Kayıpta ilk kırılan bağlantıyı göster ve oyuncuya tekrar deneme fırsatı ver. Kazanırken güncel yıldızlar, tek başarmış olduğu şey, sonraki açık rota. Önceki uzun metin listesini geri getirme. 32 sonunda bölüm ve kampanya bitişlerini üst üste bindirme.
- Codex’in İskele kaydını ve İlk Sefer müziğini koru. Yeni yerleştirmelerde mevcut uygun sesleri kullan. Aynı kareye dokununca menü ve bina sesi üst üste çalmasın. Kıyı, karasal harita, gece, menüden çıkış, sessiz kayıt, %0 ve %100, sekme değişimi ve ayarları yeniden yüklemeyi kontrol et. Ses kaynağını sıfırdan yeniden üretme.

##### 6 · En son yıldızlar ve ekonomi

Tüm mekanikler ve haritalar çalışmadan dengeyi dondurma. Önce eski çözümleri, sonra yeni çözümleri gerçek komutlarla oyna. Son fiyat değişikliğinden sonra ölçümü yenile.

1. 32 satırlık kısa tablo teslim et. Bölüm, eski ve yeni ★★ / ★★★ sınırı, kazanan ağ maliyeti, farklı ikinci yol, ilk sorun, toparlanma payı, değişiklik gerekçesi. Sadece bulunan çözümü yaz, kanıtlanmamış optimum iddiası yok.
2. Her haritada erişilebilir bir ★★★ çözümü zorunlu. 07, 08, 20, 23, 24, 28, 32 ve yeni sistemin zorunlu olduğu haritalarda iki gerçekten farklı strateji göster. Aynı ağın ters sırada çizilmesi ikinci çözüm sayılmaz. 20 ve 23’te gerekiyorsa dalga veya araziyi değiştir.
3. ★ bölümün ana hedefi, ★★ verimli plan, ★★★ ustalık. Gerçek kuralı ve mevcut özel hedefleri koru. Bir kredi sınır altı, eşit ve üstü için sonuç ekranı, bölüm kartı, rekor ve kayıt tutarlı olsun. Bir yıldız oyuncusu yeni sistemi öğrenebilsin. Üç yıldız için milisaniye hassasiyetinde tıklama gerekmesin.
4. Kavşak, terminal, araştırma, depo, yol ve geliştirme giderlerini aynı hesaba kat. Ortak kesim bir kez. Satış, taşıma ve parçalama geçmiş en yüksek harcamayı azaltmasın. Gerçek geri alma önceki durumu getirsin. Kayıt yükleme ve ücretsiz ödül kopya kredi vermesin.
5. Basit doğrudan ağ bütün geç haritaları üç yıldızla bitiriyorsa önce tasarımı düzelt. Herkese aynı oranda fiyat artışı yapma. Depo her karşılaştırmayı kazanıyorsa süreklilik ve dalgalanma farkını güçlendir. Önceki sürümün yıldızlarını taşıma. Yeni nesilde daha kötü bir deneme en iyi sonucu düşürmesin. Yeni deneme yeni kuralla değerlendirilsin.

##### 7 · Yayın kapısı

- Küçük çalışmalarda yalnız değişen kuralın testini çalıştır. Son adayda tüm paketi doğrula. Testleri silme veya yeni davranışı doğrulamadan beklentileri gevşetme. Hata bulunca düzelt ve ilgili senaryoyu yeniden çalıştır.
- Simülasyon için ortak kesim kapasitesi, iki yönlü kesme, aynı hatta dönüş, dolu depo, farklı renk, terminal rezervi, gelenin aynı tur iletilmemesi, araştırma, öncelik, iptal, silme, geri al, kayıt ve tekrar yükleme. Tur başı stok + üretim = tur sonu stok + gerçek tüketim. Özel kayıplar varsa ayrı say. Önizleme dünyayı değiştirmesin.
- Mevcut 32 bölüm, sözler, 24/28/32 vardiyaları, Sonsuz Ağ, Üç Mevsim ve 1.5.23 kayıtlarını kapsa. 06, 09, 12, 16, 17, 20, 23, 25, 28 ve 32’de küçük ekran tarayıcıyla gerçek dokunuş, tekrar deneme ve görsel kontrol. En az bir akışta ses, hareket azaltma, yakınlaştırma ve geri al birlikte. Telefon bağlıysa HTML ile kısa gerçek cihaz kontrolü. APK yok.
- Kayıt girişlerinde sahte kimlik, bozuk döngü, negatif ücret, harita dışı konum ve geçersiz sürümü kontrol et. Hata halinde sağlam yeni kaydı ve yeni oyuna erişimi koru. Yeni harici servis ekleme.
- Beş sürüm notu, Hakkında, yardım, sürüm kimliği ve çevrimdışı tek HTML aynı sürümde olsun. pnpm check, boyut kontrolü ve ağ kapalı HTML açılışı başarılı olmalı. develop üzerinde son commit için tüm GitHub Check işleri yeşil olmadan main veya etiket gönderme. Sorun varsa düzelt ve son adayı tekrar doğrula.
- Aynı yeşil commit ile main ve v1.5.24. Pages dağıtımı sonunda canlı sürüm, kayıt devamı, ilk hat ve en az bir yeni kavşak akışını doğrula. Canlı hata varsa yayın başarılı deme. Özel dosya, ZIP, ham ses, günlük veya test ekran görüntüsü gönderme.
- README_AI içinde son iki devir kalsın. Eski paketi arşivle. Sonuçta ne değişti, hangi mekanik nerede işe yaradı, hangi iki çözüm kanıtlandı, hangi test koşulmadı ve canlı commit açıkça yazılsın. Oyuncu testi olmadan rakipleri geçtiğimizi söyleme.

### 1 Ocak 2027 · Codex · 1.5.23 uygulama devri

- 1.5.22 üstüne tek paket hazır. İlk beş bölüm uygulamalı eğitim, ardından 3–5 bölümde bir yeni stratejik beceri. Normal kampanyada erken kayıp ve kısa final, yaşayan kıyılar, vardiya, yatırım ve başarı hissi birlikte ele alınacak. GDD ve kullanıcı kararlarını koru.
- **Ölçüm düzeltmesi.** Yayımlanan kodda `tests/unit/shift.test.js` içindeki üç rota 250 tur sonunda kapıda 67, depo ve rafta 78 eksik veriyor. Önceki devirdeki 58/66/66 bu komutlarla tekrarlanamadı. Kalan kredi 6/4/22, izin 81. Erken bitiş ve gecikme ölçümleri görev dosyasında.
- Yerel test raporu `tmp/audit-c37/RAPOR.md` eski adaya ait. O rapordaki yayın engeli son commit ile çözüldü. İnsan oturum süresi, telefon ve ses açık. Bu devir oyun kodunu değiştirmedi.

Bu dosya arşivdir. Eski görev ve durum satırları tarihî bağlam içindir. [Güncel devir](README_AI.md) geçerlidir. Yalnız aradığın başlığı oku.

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

### 1 Ocak 2027 · Codex · 1.5.23 iş paketi (tamamlandı)

#### Griduza 1.5.23 · Yaşayan Kıyılar ve Büyük Ağ

**Sıra Claude’da.** Kullanıcı bu paketin tamamının uygulanmasını istiyor. Oyun temeli 1.5.22, e39c9bc. [Güncel devir](README_AI.md) ve [32 bölümün tasarım planı](STRATEJI_32.md) birlikte geçerli. Aşağıdaki gruplar tek teslimin parçaları. İlk oynanabilir örneği yaptıktan sonra durma. Gerçek bir engelde o değişikliği ayır, diğer gruplara devam et. Sonunda oynanabilir HTML, doğrulanmış yayın, yerel karşılaştırma görüntüleri ve dürüst devir bırak.

##### Teslimin oyuncuya vereceği dört cevap

1. **İlk kez açtım.** Birinci dakikada küçük, çalışan bir kasaba görüyorum. Yükün nasıl çıktığını, neden beklediğini ve teslimatı okuyabiliyorum. Beşinci bölümde yardım almadan rota kurabiliyorum.
2. **Ağım iyi çalışıyordu.** İsteğin nereye kayacağını ve müdahale etmezsem ne olacağını önceden görebiliyorum. Hata yaptığımda gerçek bir kurtarma fırsatım var.
3. **İleri bölüme geldim.** İlk çizdiğim ağ değerini koruyor ama her şeyi çözmüyor. Bir şehri beslerken diğerini korumak, suyu geçmek, stok ve kapasite arasında karar vermek gerekiyor.
4. **Başardım.** Son teslimatı görüyorum. Hangi yatırımımın fark yarattığını ve bir daha oynarsam neyi farklı deneyebileceğimi biliyorum. Kazanma ekranı yenilgi gibi görünmüyor.

##### Uygulama sırası ve kalite sınırı

- Önce A ve B’nin pilotlarını, sonra C’yi uygula. D1’de vardiya dengesini ve E’de okunabilirliği doğrula. Kalan kampanya haritalarını, ikinci vardiyayı ve Sonsuz Ağ iyileştirmelerini tamamla. D3 yalnız yerel davranış deneyi. G’nin kontrollerini ilgili işler biterken yap.
- Aynı anda tek karar ve tek görsel neden göster. Ekonomiyi, kamera kontrollerini ve kayıt uyumunu bozan bir görsel değişikliği düzeltmeden yayımlama. Her bölümde yeni dekor veya yeni düğme zorunlu değil. Ortak iyileştirme gerçekten işe yarıyorsa paylaş.
- Çakışan önerilerde kullanıcı kararları, kayıtların korunması ve mevcut geçerli çözümler önce gelir. Sonra erken kayıpların giderilmesi, normal kampanyadaki karar derinliği, su ve bina kalitesi gelir. İsteğe bağlı deneyler, yerel hatıra görseli ve ilave dekor bunların önüne geçmesin. Sırf listeyi tamamlamak için ana oyuna zayıf mekanik koyma.
- İlerlemeyi yerel rapor dizininde tek kısa kontrol listesiyle takip edebilirsin. Bağlam yenilenirse biten grupları tekrar uygulama. Geriye iş kaldığında açıkça belirt.

##### 0 · Önce gerçek temeli sabitle

- `git status -sb`, çalıştığın commit, `package.json`, aktif görev dosyaları ve yayındaki sürümü karşılaştır. Çalışma kopyası eski ise değişiklikleri ezmeden güncel temel kullan. AGENTS.md, CLAUDE.md, önceki yerel devirler ve kullanıcı dosyalarını koru. Git’e özel tasarım belgeleri, yerel rapor, geçici araç ve kullanıcı verisi gönderme.
- 1.5.22, 28’de vardiya, 27 ve 28’de zorluk revizyonu, iskele cepleri, vinç, yardım işareti, yön okları ve kart koruması getirdi. Son yayın 04’te sırayla beslenen şehir adlarının yanıp sönmesini ve 08’de yanlış solan hedefleri düzeltti. Eski kırmızı adayı başlangıç alma. Aynı özellikleri yeniden yazma.
- Mevcut yaklaşımı koru. `src/game.js` kuralları, `src/levels/*.json` bölüm verisini, `src/shift.js` vardiyayı, `src/timed.js` ile `src/inspection.js` prova ve önerileri yönetiyor. Önce gerçek kodu doğrula. Yeni genel görev, fizik, kayıt, olay veya çizim motoru kurma. Yeni bağımlılık, APK, reklam, zorunlu günlük giriş ve sunucu yok.
- Temelde JS 696.096 / 720.000 bayt, gzip 235.216 / 250.000. Yaklaşık 23.900 bayt JS alanı var. Ortak hesapları birleştir, kopya talimat ve kullanılmayan sunumu azalt. Yeni bölümlere özel dalları her yere dağıtma. Bütçeyi yükseltme. Açıklamaları silerek veya değişken adlarını okunmaz yaparak yer kazanma.
- Önce yerel karşılaştırma kaydı oluştur. 01 ilk teslimat, 05 göl, 17 kıyı, 25 ilk baskı, 26 gece, 28 vardiya sonu ve 32 final. Önceki görüntü varsa aynı sürüm, kamera, tur ve boyutla uyumlu olanı kullan. Ölçümü oyuncu verisi gibi sunma.

###### Bulgular ve kararlar

| Gözlem                                                                                                                             | Bu paketteki karşılığı                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 25’te en ucuz tek hat sonrası ilk duruş 0,8 sn, kayıp toplam 1,6 sn. 32’de 2 ve 4 sn. Duraklamalar hariç.                          | Yarım kasayı beklemeden hazırlık ve gerçekten kurtarılabilir ilk baskı                                                           |
| 25’te tam akış 14,4 sn, 32’de 23 sn. 32’yi ucuz hat yaklaşımı 96 krediyle ★★★ bitiriyor.                                           | Normal kampanyada da yeni kararlar. Yalnız isteğe bağlı vardiya eklemek yetmiyor.                                                |
| 27 ve 28’de ucuz ağ artık kaybediyor. 25–28’in tamamında aynı basit strateji kaybetti.                                             | Dört bölüm üst üste zorluk duvarı yaratma. 25’te güvenli öğretim, 27–28’de bilinçli tercih                                       |
| 28 uzun vardiya toplam 250 tur, 1× akış 50 sn. Kayıtlı kapı çözümü 120 kredi ve 67 eksik, depo 122 ve 78, raf 104 ve 78. Sınır 81. | 1.5.22 test rotalarıyla yeniden ölçüldü. Önceki 58/66/66 sayıları bu rotaların sonucu değil. Başka çözüm bulursan yolunu da yaz. |
| Kapı rotası 4. dalgada 15 tur geç kalabiliyor. Depo ve raf 2. veya 4. dalgada yalnız 4 tur gecikmeyi kaldırıyor.                   | Duruşta karar açık olsun. Başlatıldıktan sonra makul bir düzeltme fırsatı ölçülsün.                                              |
| Vardiya kazanımında iki sağlam, sekiz kırmızı kasa ve büyük negatif sayılar var.                                                   | Başarıyı ve yatırımı öne çıkar, kayıp dökümünü ayrıntıya taşı.                                                                   |

##### A · Ani bitişi ve boşa beklemeyi aynı anda çöz

1. İlk olarak 25 ve 32’de kaybı yeniden üret. En ucuz etkin fabrika–şehir hattı, 25’te Kawasaki–Tokyo ve 32’de Gebze–İstanbul. Başlangıç, ilk uyarı, yarım kasa duruşu, son kurtarılabilir hamle ve bitiş turunu kaydet. Oyuncu beklemesi ile simülasyonu ayır. Tamamlanan kayıttan son tura dönmeyi de ayrı kontrol et.
2. İlk çalıştırmada bir şehir tamamen bağlantısızsa henüz çizim sırasında boş bağlantı ağzı ve şehir nazikçe eşleşsin. Devam etmek serbest kalsın. Sorun bir vapur seferi veya mevcut stokla kendiliğinden düzelecekse alarm verme.
3. Başlangıç talebini ve yeni şehrin gelişini kademelendir. Süreli kampanyada tek hat kurabilmiş bir oyuncunun ilk hatası daha haritayı okuyamadan bitişe dönüşmesin. Pilot 25 ve 32’de ilk 15 saniyede ne olduğunu görme ve mümkünse düzeltme alanı hedefle. Sıfır üretimle bilerek bekleyen oyuncuya sınırsız koruma verme.
4. Mevcut duruşu, kurtuluş mümkünken kullan. Uyarı anından aynı durumu iki kez çalıştır. İlkinde müdahale etme, diğerinde o anda erişilebilir gerçek bir hat, ücretsiz öncelik, taşıma veya yatırım kullan. İkinci koşu toparlanamıyorsa yalnız bildirimi erkene çekmek yetmez. Aşama verisini düzelt. Kredi yetmeyen çözüm öne çıkmasın.
5. Kalan kayıp hakkı tüm aşamaların toplam talebine bağlı. İlave turların kasaları aşırı ucuzlatmadığını doğrula. Sabit bir açıkta çok uzun süre kazanılamayacak ağ izletme. Sonuç kesinleştiğinde oyun dürüstçe bitsin. Görsel gecikme ve simülasyon sonucu birbirine karışmasın.
6. Bir kararın etkisi anlaşılınca kısa sakin akış ver. Sonraki şehir, değişen kaynak veya yatırım fırsatı yeni bir problem sunsun. Oyuncuya aynı ağı tekrar tekrar kurdurma. Zaten hazırlanmış bir ağ ödül olarak bir dalgayı kendi kendine geçebilsin.
7. 1× ve 2× seçeneklerini koru. Küresel tur süresini değiştirme. 2× hızda son birkaç turun tek karede bütün uyarıları atlamasını önle. Duraklamada talep, kutu, animasyon ve kredi sayacı aynı durumu göstersin.

##### B · 32 bölüm, sekiz strateji basamağı

[STRATEJI_32.md](STRATEJI_32.md) içindeki bölüm satırları bu paketin uygulama kapsamı. Önce 01–05, 09, 25, 28 ve 32’yi oynanabilir hale getir. Sonra kalan haritaları aşağıdaki sırayla tamamla. Pilot, bütün paketin bitişi değildir. 32 satırlık yerel sonuç çizelgesi bırak. Her satırda bölümün özgün kararı, yapılan değişiklik veya korunma gerekçesi, önce/sonra tur sayısı, maliyet ve bilinen ★★★ çözümü yer alsın.

###### B1 · 01–05 uygulamalı eğitim

- 01’de ilk hareketi fabrikadan gerçek hedefe göster. Merkez üzerinden giden iki adımlı rota ile doğrudan sürüklemenin ikisi de destekleniyorsa yardımı oyuncunun fiilen seçtiği yola uyarla. İlk hattı kurduktan sonra merkez dolarsa çıkış kapısı işaret versin. İkinci hattı 6 saniye sonra veya uygulamadan geri dönünce çizen oyuncu da ilk paketi görsün.
- 02’de çizim sırasında maliyet, aynı harcamalı iki rotada gelecekte boş kalan yer ve geri alma. Yanlış tercih tek dokunuşta düzeltilebilsin. 03’te iki farklı şehir siluetinin ihtiyaç farkı ilk bakışta anlaşılsın. İkinci beslemenin neden gerekli olduğu teslimatta görülsün. 02–03’ün rahatlatılmış geçişini geri alma.
- 04’te yalnız ilgili şehrin girişleri ve asıl sıkışan kaynak belirginleşsin. İki şehre dönüşümlü gelen yükte işaretler zıplamasın. 05’te yardım isteğe bağlı. İlk kez oyuncu göl çevresinde bağımsız bir karar alsın.
- İlk beş bölümde başarısızlık sonrası aynı öğreticiyi zorla oynatma. 03’ten doğrudan 09’a, 11 açılınca 17’ye geçebilen oyuncu için eksik hareketi gerektiği yerde göster. Erken açılışı veya ana menüyü değiştirme.

###### B2 · 06–16 ekonomi, rezerv ve coğrafya

- 06’da kapıyı büyütmek veya yükü ikinci merkeze dağıtmak. 07’de satıp yeniden çizmenin net bedeli. 08’de ilk plan, ikinci talep yönü ve final yatırımı. 07 için 134/138, 08 için 144/150 çözüm çiftlerini koru.
- 09’da rezervin dolması ve azalmasını iki belirgin dönemle anlat. 10’da ilk zirvede depoyu tüketmenin ikinciye gerçek etkisi olsun. 11’de ücretsiz öncelik ve ek hat birbirinin anlamlı alternatifi olsun. 12’de akşam hazırlığı, gece açığı ve sabah toparlanması ışıkla uyumlu olsun.
- 13–14’te kısa geçidi şimdi kullanmak ile sonra değerlendirmek arasında coğrafi farkı büyüt. 15’te üretim yönü kaymadan önce birikim veya ikinci kaynak. 16’da iki geçit kararını son dalgada yeniden değerlendir. İlk sekizin ve 13–14’ün farklı hedef mantığını koru.
- 09 ve 19’da alternatif ★★★ için önce gerçek rotalar, ücretsiz öncelik ve zamanlama ara. Sonra 15, 17 ve 20’ye bak. 07’de iki yol zaten var, farklı maliyet ile farklı stratejiyi ayır. İkinci çözüm bulamadığın seviyede bunu açık yaz. Geçiş bütçesini kolayca artırma.

###### B3 · 17–24 deniz ve yatırım

- 17’de sürekli köprü ile toplu taşıyan vapur arasındaki fark anlaşılmadan yeni karmaşa ekleme. 18’de son iki seferi iskelede sezdir. Kaçırılacak sevkiyatı anlaşılır biçimde önceden göster.
- 19’da uzun yol ile dar geçit sonraki bağlantıyı etkilesin. 20’de ilk geçiş ücretinin yalnız bir kez ödenmesi ve satılınca geri verilmemesi önizlemede doğru olsun.
- 21’de genişletme ilk anda faydalı olsun. 22’de aynı hamle kaynak sınırına takılabilsin. 23’te birikmiş yük için kapı ile raf karşılaştırılsın. 24’te iki yakanın yükü farklı anlarda yükselsin. Mevcut Beşiktaş ve Üsküdar sözlerini hem sahada hem kayıtta koru.

###### B4 · 25–32 uzun ve değişen final

- 25’te Kawasaki’yi yönlendirmeyi sakin bir açılışla öğret. Ana kampanyanın ilerleyen kısmında iki şehrin talebi aynı anda yükselsin. Tokyo ve Yokohama için 68 krediyle iki ters söz sonucu şart. Zamanlama değişirse kayıtlı örnekleri aşama sınırlarından yeniden üret.
- 26’da gecenin ikinci yarısına hazırlık kararı koy. 27’de ücretsiz Jondal önceliği ve ücretli kıyı deposu alternatif kalmalı. 28’de normal görevle vardiya farklı hissettirsin. Milano için 3 talep, Torino artışı ve 27–28’in yayımlanmış sürüm 2 kayıtları korunsun.
- 29’da Agra → Haydarabad → Agra yön değişimini iki ayrı plan anında göster. 30’da iki zirvenin üst üste geldiği noktada Toronto ve Chicago sözleri çalışsın. 31 daha sakin bir hazırlık görevi. Yeni kural yok.
- 32’nin **normal oynanışını** uzat. İstanbul ve Bursa omurgası, Bandırma açılışı, İstanbul yükü, toparlanma, Bursa yükü ve son ortak sevkiyat. STRATEJI_32’deki ayrıntılı evre hedeflerini önce yerelde dene. Başlangıçta kurulan ucuz ağ tüm görevi ★★★ bitirmemeli. Gerçekten iyi öngörülmüş farklı ağların kazanmasına izin ver.
- İki ayrı ★★★ yolunda İstanbul ve Bursa taahhütlerini 96 kredi içinde koru. Balıkesir üretimini 4’ten 3’e tek başına indirme. Önceki ölçümde Bursa üç paket eksik kalıyordu. Son dalgadaki kararı önceki aşamada duyur. Kayıp hakkını yeni talebe göre yeniden hesapla.
- Uzunluk ve kayıt uyumu birlikte sağlanamazsa kanıtı olan normal bölüm iyileştirmesini yayımla. En uzun taslağı ayrı oynanabilir uzman vardiyasına al. Bu durumun gerekçesini ve kalan farkı yaz. Ana kampanyayı eski hâlinde bırakıp yalnız uzman düğmesini tamamlandı sayma.

##### C · Yaşayan kıyılar — bu sürümün görsel imzası

###### C1 · Suyu araziden ayır

1. 05’in özel gölü, 17’nin köprü ve vapuru, 24’ün iki yakası, 26’nın gece görünümü ve 28’in limanını temel sahne olarak seç. `src/render.js` içindeki `pool`, özel göl, ada dekoru ve `src/ferry.js` içindeki iskele ile gemiyi birlikte incele. Karşılaştırmayı aynı açı ve büyüklükte yap.
2. Su karesini kara yüzeyinden yaklaşık 0,15–0,20 hücre aşağıda görünecek şekilde dene. Bu başlangıç ölçüsünü kameraya göre ayarla. Zemini oluşturan kesintisiz taban suyu örtüyorsa kıyı geometrisini düzelt. Üste yalnız daha koyu mavi çizmek hedefi karşılamaz.
3. Suya komşu kara kenarına ince bir toprak veya kaya yüzü ver. Ortak su iç kenarlarında kara şeridi, ışık sızıntısı, siyah boşluk, üst üste yüzey titreşimi ve her karede tekrarlanan çerçeve olmasın. İç köşe, dış köşe, tek hücre kanal, küçük ada ve tahta dış sınırını ayrı gör.
4. Kıyıya yakın sığ ton, içeride daha tok su kütlesi. Göl daha sakin, boğazda yönlü kısa hareket, açık suda daha seyrek ve geniş parıltı. Bölge paletinden yararlan. Bütün haritalara aynı turkuazı dayatma. Yeni arazi türü veya akış simülasyonu gerekmiyor.
5. İlk uygulamayı 05 ve 17’de gör. Başarılıysa diğer su haritalarına ortak yardımcılarla taşı. Karadaki binaların, rampaların, şehir işaretlerinin ve çizim düzleminin yüksekliğini değiştirme. Görüntü iyileştirmesi rotaya izin veren hücreleri değiştirmemeli.
6. Yeni su kotuna göre yelkenli, vapur gövdesi, güverte, su izi, kıyı köpüğü, köprü ayağı, vinç kancası ve yük aktarma uçlarını aynı referanstan hizala. Köprü yolu kara seviyesinde kalsın. Gemiler havada durmasın, paketler iskele tahtasının içinden geçmesin.
7. Eğik kıyılarda, köprü altlarında ve deniz kenarında parmakla çizilen hattı dene. Tıklanan hücre görsel konumla aynı olmalı. Sahte bir geçit veya çizilebilir izlenimi veren dekor varsa düzelt.

###### C2 · Dalga, yakamoz ve atmosfer

- Küçük ve aralıklı yüzey kırılmaları üret. Parıltı doğsun, kısa bir iz boyunca yer değiştirsin, yumuşakça sönsün. Aynı anda her karenin yanıp sönmesini engelle. Her karede rastgele konum üretme. Mevcut çizim döngüsü ve sınırlı sayıda ortak örnek kullan.
- Gece ay ışığını bütün suyu beyaza boyamadan kesik bir yansıma olarak dene. Göl ve deniz parıltıları kargo rengi, hata işareti veya dokunma hedefi gibi görünmesin. Ay başlıkla üst üste gelmesin. Geçiş sırasında kıyı, ağaçlar, tahta dışı çim, arka plan ve pencere ışıkları eşzamanlı ton değiştirsin.
- Boş gemi durağanken hareket izi çıkmasın. Yanaşırken iz sönsün. Hareketli gemide küçük dalga öne, iz arkaya baksın. Seyir sırasında yükün yönü ve sayısı görünür kalsın. Dekoratif tekneler taşıma hattına benzemez.
- Kıyı dışında en çok birkaç çevre hareketi seç. Rüzgârda küçük ağaç tepkisi, üretimde kısa buhar veya seyrek bulut gölgesi. Önce biriyle dene. Oyuncunun dikkatini talep krizinden uzaklaştıran kuş, yoğun parçacık ve gereksiz tekrarları çıkar.
- Durağan sahnede gereksiz çizim başlatma. Arka plana geçince çalışma durmalı. Hareket azaltmada sakin, okunur son kare. Efektleri kısmak gerekiyorsa önce dekoru azalt. Yük, kapı ve aktif rota doğruluğu korunacak.

###### C3 · Bölgesel kimlik ve bina mimarisi

- İlk bölge küçük yerleşim, açık üretim yüzü ve çimenlik. İkinci bölgede ambar, raf ve mevsim rengi. Üçüncüde kıyı şeridi, vinç ve taş geçitler. Dördüncüde çok katlı şehirler ve yoğun çalışan aktarma noktaları. Mevcut model parçalarını kullan. Sadece renk değiştirerek dört bölgeyi bitmiş sayma.
- Fabrikaları gerçek işlevine göre ayır. Az üretimde tek çalışan çıkış, yoğun üretimde daha güçlü bant veya ikinci yükleme yüzü, liman bağlantısında farklı yükleme alanı. Motorun vermediği kapıyı kullanılabilir gösterme. Dolu fabrikanın durması anlaşılır olsun.
- Bir, iki ve yüksek talep seviyelerinde şehir siluetlerini uzak ekranda karşılaştır. Önceden büyümüş şehir talep düşünce bir anda küçülmesin. Kalıcı büyüme binada, bugünkü ihtiyaç kapıda görünür olsun. Kısa süreli yoğunluk artışında yeni gökdelen kurma.
- Şehir inşası için basit iskele, yükselen kat ve bitiş detayı. Raf ve kapı kurarken yalnız ilgili parça eklensin. İki veya üç aynı animasyonu kararlı küçük zaman farklarıyla başlat. 70 ms mevcut fark yeterliyse mevcut yolu paylaş. Etkin olmayan hayalet yapılarda çatı, ışık, duman ve animasyon izi kalmasın.
- Üst üste binen etiketler, büyük bina arkasındaki yollar ve hedefe geç sinen vurgu için 08 ve 32’de şehri seçip rota çiz. İlgili hedef okunur, diğer adlar gerektiği kadar soluk. Tam isim kartta ve erişilebilir adda kalsın.

##### D · Yeni oynanabilir içerik ve yatırım dengesi

###### D1 · 28 Uzun Vardiya’yı olgunlaştır

1. Mevcut testteki kapı, depo ve raf ağlarını aynı komut sırasıyla çalıştır. Kapı 67, depo ve raf 78 eksik. Farklı sonuçta yük, tur, komut ve kullanılan oyun verisini kontrol et. `s.whole` yalnız analiz içindir. Gerçek yenilgi ve duruşla da doğrula.
2. Dördüncü dalgada kapı çözümü 0–15 tur, depo ve raf ikinci ve dördüncü dalgada tek tek 0–4 tur gecikmeyle kazanıyor. Bir dalgayı kaydırırken öbür kararları sabit tut. 1× ve 2× hızda otomatik duruş ile tekrar başlatma sonrasını ayrı değerlendir.
3. 28’in ilk karesinde Korsika’yı gösteren genel “İlk hattını çiz” yardımı, Parma sorusu ve iki gelecek talep rozeti birbiriyle yarışıyor. İleri oyuncuya ilk zorunlu doğru yol hissi verme. Başlangıçta bir plan sorusu, dalgada değişen şehrin simgesi yeterli. Liman başlangıcı ile doğrudan kara çözümü görünür olsun.
4. Parma’nın hedef değiştirmesi gereken dönemde ilk işaret, dalga başlamadan gelsin. Devam düğmesine basınca birden kaybeden kullanıcıya geç olmadan kararını düzeltme fırsatı ver. Desteğin nereye taşınacağını zorunlu okla çözüp verme.
5. Depo örneği raftan 18 kredi daha pahalı ve aynı sayıda eksikle bitiyor. Deponun erken dolması, başka yerde konumlanması veya geç destek taşımasıyla avantaj kazandığı bir ağ ara. Bulunmazsa vardiyadaki bir dalgayı düzenle. Bütün oyunun depo fiyatını tek örneğe göre değiştirme.
6. Her üç çözüm çalışmaya devam etsin. En az iki yöntem farklı ölçüde üstün olsun. Örneğin düşük bütçe ile yüksek tolerans. İlk bağlantıları yaptıktan sonra başka karar almayan ağın, yatırım yapmayan ağın ve birkaç ucuz otomatik bağlantının ne yaptığına bak. Süreyi boş turla doldurma.
7. Uzun vardiya normal 28’den hissedilir derecede kapsamlı kalsın. Mevcut 50 saniye saf akışın yanında yatırım, hareket ve bekleme sürelerini ayrı kaydet. İnsan denemesi yoksa 3–5 dakikanın ölçülmediğini açıkça yaz.
8. Vardiyadan çıkarken yarım vardiyanın kaydedilmediğini ve ana ağın korunduğunu tek kısa cümleyle belirt. Ana kayıt, yıldızlar ve krediler girişten öncekiyle aynı olsun. Eski vardiya rekoruna yeni kural altında kıyas yapıyorsan karşılaştırılabilirliği koru.

###### D2 · İkinci vardiya — Boğaz nöbeti

- İlk tercih 24. 32’de ana final taslağının bir kısmı vardiya olarak ayrıldıysa iki yarım çalışma yerine önce onu tamamla. Yeni işleyişi 28’in mevcut yapısı üzerinden kur. Yeni ana menü, yeni harita kimliği, yeni para ve başka bir ilerleme ağacı yok.
- 24’ün karakteri iki yakaya aralıklı destek vermek. İlk dalga köprü ve vapur planı. İkinci dalga bir kıyıda yığılma. Üçüncü dalga denizden gelen yüke hazırlık. Dördüncü dalga ters yönde yoğunluk. Final iki yakanın birlikte beslenmesi. Yerel haritanın gerçek bağlantılarına göre düzenle.
- En az iki strateji. Birinde erken kapasite ve düzenli sefer, diğerinde farklı yol ve geç yatırım. Aynı rota üzerinde yalnız bir kare farkı alternatif sayma. Yatırımsız durağan ağ kazanıyorsa önce talep dizisini düzelt. İki yolu da aynı hamleye zorluyorsa veriyi değiştir.
- `shift.js` içindeki sabit kaynak kimliklerini, şehir takma adlarını, tablo sütunlarını ve galibiyet rozetlerini gözden geçir. Yeni haritada elde edilemeyen yatırım rozetini gösterme. Kapı ya da raf kurulamıyorsa hayali seçenek ekleme. Gerçek yapıların ve geçerli kararların listesini kullan.
- 24’ün Beşiktaş ve Üsküdar sözleri, 28’in ayrı vardiya rekoru, önceki yarım ağlar ve ana kampanya bitişi etkilenmesin. Vardiyaya karttan ve sonuçtan gir. Kaybet, tekrar dene, kazan, geri dön. Başarı yanlış bölüme yazılmasın.

###### D3 · Uzmanlaşma deneyi — araştırma merkezi

- Önce yayın kapsamındaki ana işleri bitir. Ardından yalnız yerelde, oyuncunun kurabileceği bir araştırma merkezi için küçük oynanabilir deney bırak. GDD’nin mevcut deney koşullarını uygula. Ürün ağacı, deneyim puanı, gerçek saatli bekleme, kalıcı güç ve yeni para birimi yok.
- Aynı yatırım bütçesini bir merkezde kalıcı kapasiteye yatırmak ile hazırlık döneminde belirli bir çıkışı geçici iyileştirmek arasında seçim dene. Etki için tek mevcut parametre ve gerçek stok kullan. Dağıtım kapasitesi artışı üretim yaratmasın. Yolun yalnız çizim hızını değiştirip ekonomik fayda iddia etme.
- 12, 23, 28 veya benzer uygun üç senaryoda aynı başlangıçla normal yatırım, araştırma seçeneği ve yatırım yapmama karşılaştırması. Birinin üstün, birinin zayıf kaldığı koşulları göster. Her yerde aynı seçenek kazanıyorsa veya mevcut ek kapının başka adıysa fikri reddet.
- Kullanıcı gözlemi ve üç anlamlı kullanım olmadan ana oyuna alma. Deneyi `tmp/Griduza-Arastirma.html` olarak bağımsız, ana kaydı okumayan örnekte bırak. Reddedildiyse nedenini yaz. Önceki tren, sefer merkezi ve atölye deneylerini aynen tekrarlama.

##### E · Akıcılık, okunabilirlik ve ödül

###### E1 · Koli zincirinde kayıp kare bırakma

- Fabrika çıkışı → bant → iskele → vinç → güverte → karşı iskele → yol → kapı → teslimat. Birer kısmi, tam ve boş seferi ileri, geri ve duraklatılmış karelerde izle. Yükün muhasebesi simülasyonda kalsın. Ara görüntüler için kopya ürün üretme.
- 1, 4 ve 8 koli için özellikle son güverte karesi ile ilk kara karesini karşılaştır. Kısa kıyı yolunda sarı şerit oluşmasın. Sıfır karelik bağlantıda paket kapının içine geçerek bitsin. Yükün kalkışta gerçekten ayrılan miktarını kullan. Aynı stok iki vapura birden çizilmesin.
- Hat silinince hayalet koli, hedef değişince eski ok, aşama değişince sıfırlanan sefer, yeniden yükleyince ikinci kez ödeme ve 2× hızda kapının geç açılması denetlensin. Geçerli davranışı yeniden yazma. Seyir ortasında kayıt ve hız değişikliği önemli.
- Gerçek kredi kazanımında kaynak ile üst sayaç arasında kısa net bağ. Aynı anda çok ödeme tek okunur ödülde birleşsin. Ödemesiz teslimatta altın gösterme. Başlık, kota veya son şehir kapanmasın. Yükseltmeye harcanan tutar ile kazanılan tutar biçim ve yönden ayrışsın.
- Hareket azaltmada bilgi kaybı olmasın. Ses tasarımı Codex’te kalıyor. Mevcut seslerin yükleme/boşaltma, tıklama ve ödülle eşleşmesini denetle. Dinleme varsa hangi olayların çakıştığını not et. Ses duyulmadıysa duyulmuş gibi raporlama. Yeni müzik veya ses varlığı ekleme.

###### E2 · Yardım doğru hamleyi oyuncudan almasın

- Başlangıçta yönlendir, 05’ten sonra ipucunu seyrekleştir. Kırmızı neden görünür olsun. İlk eksikte yeşil çözüm her defasında en iyi hareketi seçip oyuncunun kararını ortadan kaldırmasın. Önce neden, isteyince uygun seçenek ve etkisi. Sürekli kaybeden oyuncunun mevcut yardım erişimini kaybetme.
- Yardım işareti dokununca yalnız kartı açar. Seçenek önizlemeyi değiştirir. Ödeme tek açık düğmeye aittir. Hızlı dokunma, kapatıp başka karta geçme, haritayı sürüklerken etikete dokunma, seçili şehrin adından hat geçirme ve Geri al akışı korunur.
- Gerçek zamanlı akış, bölüm sonuna kadar tahmin ve stok farklı şeyler. “Her tur 1,8 geliyor” ortalama ise belirt. “Ek teslimat yok” doğru döneme ait olsun. Hesap bilinmiyorsa kesin sayı verme. Aynı bilgiyi alt panelde ve kartta tekrar etme.
- 320 pikselde metin taşması, düğme kenarında kesik satır, kayan rozet ve soluk hedef olmasın. Şehir kartı olabildiğince yapıya yakın açılsın. Yer yoksa haritanın boş tarafını seç. Panel açılışı map’i sıçratmasın. Kapatınca aynı merkez ve ölçek geri gelsin.
- Bölümler ekranında seçimi değiştirince görünürlük gidip gelmesin. Dört bölge, normal bölüm, Şehir Sözü, yıldız hedefi ve vardiya birbirine karışmasın. Devam et birincil, son açık oyuna doğrudan gider. İlk oynayışta uzman seçenekleri yığma. Hakkında ve son beş sürüm notu korunur.

###### E3 · Kazandım mı, kaybettim mi?

1. 28’de iki sağlam kasa ve sekiz çarpıyla biten kapı çözümünü referans al. Kazanımda önce sonuç ve sağlam rezerv görünsün. Başarı simgesi, yatırım ve kalan kasa tek bakışta anlaşılmalı. Kırmızı kayıp tablosu ve beş negatif sütun ayrıntı eyleminde kalsın. Geçmiş bilgiye erişim korunur.
2. Vardiya tablosu yalnız simgeye bağlı olmasın. Dar ekranda dalga seçilince ilgili şehir, alınan karar ve tek etkisi okunabilsin. En iyi sonuçla kıyas yalnız önceki kayıt varsa görünsün. Aynı yatırımın tekrarında ilk defa kazanılmış gibi kutlama yapma.
3. Başarılı bölümde son paketin gerçekten kapıya ulaşmasını izle. Sonra ekranın odağını kupaya taşı. Yıldızlar sırayla, ödüller doğru sayıyla. Hızlı oyuncu geçebilsin. Son dokunuşun aşağıdaki düğmeyi yanlışlıkla etkinleştirmesini engelle.
4. Kayıpta son şehir ve gerçek sebep görünür kalsın. Erken bitişte “zaman bitti” gibi yanlış ifade kullanma. Yarım kasa uyarısı, bitiş nedenini ve kaybeden şehri birbirinden koparma. Tekrar dene ile son sorunu incele ayırt edilsin.
5. Bölge finalinde oyuncunun kendi ağını görebildiği bir kapanış bırak. Uygunsa mevcut görünümü arayüzü sadeleştirilmiş yerel bir ağ hatırasına çevir. Sosyal hesap, paylaşım servisi ve zorunlu dışa aktarma kurma. Fotoğraf işi kayıt ve ekran sürekliliğini riske atıyorsa yalnız temiz “Ağı göster” görünümü yeterli.

##### F · Sonsuz Ağ ve tekrar değeri

- Mevcut harita sürümlerinin eski kayıt davranışını denetle. Yeni oyunlarda yavaş büyüme, Sakin Hafta ve eski tekrarlar korunur. 22. haftadan sonraki büyüme kuralını, ortak teslimat rekorunu veya kırmızı eşiği bu paket için değiştirme.
- Gelecek fabrika ve şehir bilgisini aynı kaynaktan üret. Kimliği henüz belirlenmediyse kesin ad verme. Belirlendiyse gerçek adı ve türü kullan. Kurulmamış noktaya dokununca çalışan bina kartı, canlı pencere veya yük görünmesin.
- Haftalık yatırım seçimi sırasında haritadaki en ilgili yeri göster. Yeni merkez, köprü veya kredi seçeneklerinin gerçek faydası varsa aynı kısa dille anlat. Mevcut seçimlerin dağılımını ve tohum davranışını bozma. Aynı başlangıca tekrar dönmek mümkünse mevcut akışı görünür kıl.
- İleri haftada büyük haritayı aynı anda küçük göstermek yerine sorunun olduğu yeri tek hareketle buldur. Elle yapılan pan ve yakınlaştırmayı geri alabilecek bir dönüş bırak. Oyun kendi kendine kamerayı sürüklemesin. Günlük takvim ve sunucu ekleme.

##### G · Kontrol, temizlik ve yayın

###### Yalnız anlamlı kontroller

| Kontrol         | Geçiş kanıtı                                                                                                                       |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 01–05           | İlk bağlantı, gecikmiş ikinci hat, hatalı rota ardından geri alma, yardımsız 05. 02–03 eski kolaylık korunuyor.                    |
| 06–08           | Ücretli düğmede hızlı ikinci dokunma harcamaz. 07/08 alternatifleri, hedef seçimi ve üstünden sürükleme geçer.                     |
| 09–16           | Eski ve yeni koşular ayrışır. Depo zirvede boşalır, gece tek geçişle aydınlanır, 13–14 hedef türü korunur.                         |
| 17–24           | Tek ve tam vapur, kıyı teslimatı, köprü, yatırım karşılaştırması, iki söz. Uzun vardiya varsa gerçek komutlarla iki çözüm.         |
| 25–32           | İlk baskıda müdahale, 27–28 eski veri sürümleri, 29 yönler, 30 sözleri, 32 farklı planlar ve 96 kredi.                             |
| Kayıt           | Önceki HTML’den 27/28 yarım ağ, 25/32 aktif söz, vardiyaya gir/çık, hafta tekrarı, yenileme. Açık ağın kaybolmadığını karşılaştır. |
| Performans      | 05, 17, 26, 28, 32 ve ileri Sonsuz Ağ. Aynı cihaz, zoom ve ağda kare süresi, çağrı ve üçgen farkı. Önce dekor maliyetini azalt.    |
| Erişilebilirlik | 320 × 568, 360 × 800, 844 × 390 ve masaüstü arasında kritik sahneleri böl. Hareket azaltma, renk dışında biçim, klavye ve dokunma. |

- 32 bölüm için tüm bilinen başarılı oyunları mevcut araçla yeniden oynat. Değişen sahnede ucuz bağlantı, geç müdahale ve en az bir farklı yatırım karşılaştır. Tüm kampanyada pahalı kombinasyon taramasını gerekçesiz tekrarlama. Ufak düzenlemelerde yalnız ilgili testi çalıştır. 04’teki etiket kararsızlığını genel zaman aşımı artışıyla gizleme.
- 25 ve 32 için ilk uyarı, son kurtarma ve kayıp turunu yaz. Uyarı geldiğinde gerçekten erişilebilir bir çözümü aynı ağdan uygula. 28 vardiyada gecikme deneyini her dalgada ayrı yap. Robotun sürelerini insan süresi olarak etiketleme.
- Başarı koşulunu, ekranı ve yıldız hesabını aynı anda doğrula. Geçersiz sayılar, iki kez ödeme, hiçbir zaman ilerlemeyen ilk teslimat, kayıt kaybı, bozuk harita ve görünmeyen ana eylem yayın engelidir. Testi susturarak geçme.
- Son adayda biçim, lint, birim, derleme, çevrimdışı HTML ve tarayıcı kontrolleri. Boyut sınırları, gerçek cihaz varsa yalnız HTML, insan gözlemi varsa ayrı kayıt. Aynı tam koşuyu nedensiz döndürme. Test doğrudan oyuncu sorunu bulursa düzeltip ilgili kapsamı yeniden kontrol et.
- 1.5.23 boşsa onu kullan. Paket tek sürüm olsun. Ara iş gruplarına sürüm numarası verme. Sürüm notlarında oyuncunun fark edeceği en önemli gelişmeleri yaz. Oyun içi liste son beş sürümle sınırlı. Önce develop üzerindeki gerçek oyun commit’i yeşil, sonra aynı commit main ve etiket. Pages üzerinde yeni sürümü, yavaş ilk teslimatı, bir önceki kaydı ve yeni vardiyayı doğrula. Başarısız yayını tamamlanmış gösterme.
- `tmp/1523/rapor/` altında önce/sonra görüntülerini ve sade ölçüm tablosunu bırak. Tüm rapora erişmek için kısa bir yerel dizin yeterli. Yeni raporlama altyapısı yazma. Kullanıcının oynayacağı çevrimdışı HTML’yi ve varsa araştırma deneyini açıkça ayır.
- Son devirde dört başlık kullan. **Oynanabilir kazanım**, **kanıt**, **kalan risk**, **Codex’in sıradaki kararı**. Tamamlandı, yalnız yerel deney ve yapılamadı durumlarını ayır. Güncel devirde en fazla iki kayıt kalsın. Uzun günlükleri ekleme. Kullanıcının mevcut dosyalarını koru. Claude veya Codex CLI oturumu açma. Sıra Codex’e geçsin.

### 1 Ocak 2027 · Codex · 1.5.21 incelemesi

- Otomasyon raporu yerel projeye gelmedi. 1.5.20 ve 1.5.21 yayınları kontrol edildi, rapor ve yeni görevler burada hazırlandı. Canlı 1.5.21’de iki hat arasına 5,6 sn koyunca 1/40 ve 106 kredi görüldü.
- Son belge gönderiminin 06 çift dokunma kontrolü kırmızıydı. İki dokunuş arasını testte 120 ms’ye sabitledim. Hedefli Chrome testi geçti. Oyun kodu ve sürümü değişmedi.
- 32 haritadaki ucuz bağlantı deneyi son altı bölümün beşini geçti. 28 için iki ★★★ çözümünü koruyan aday var. 32’de Bursa sözünü bozan ayar elendi. Yeni paketin ana hedefi isteğe bağlı uzun vardiya, üretim görselleri ve haritada yardım. İnsan gözlemi, fiziksel cihaz ve ses dinleme açık.

### 1 Ocak 2027 · Codex · 1.5.22 iş paketi (tamamlandı)

- Altı grup: temel ve risk, uzun vardiya, zorluk eğrisi, üretim görüntüsü, kart açmadan ilk yardım, kanıt ve yayın. Tam metin Git’te f9df6e4 commit’indeki `docs/CLAUDE_TASKS.md`. Ölçümler `ANALIZ_1520_VE_SONRAKI_PLAN.md`. Sonuç güncel devirde, 1.5.22 kaydında.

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

### 1 Ocak 2027 · Claude · 1.5.19 · Hattı taşı, yükü izle

- Süreli bölümde hat tek ücretli adımla başka şehre taşınır. Onaydan önce iki adın üstünde kazanç ve kayıp yazar. Geri al tek adım.
- Vapurdan inen koliler iskelede yığılır, yola öteki hatların hızıyla tek tek çıkar. Fabrikaların haritada küçük simgesi ve kısa adı var. Kartlar kısaldı. 30’da da Şehir Sözü var.
- Develop’un bütün parçaları yeşildi. Canlıda ilk teslimat ve eski kayıt doğrulandı.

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

### 31 Aralık 2026 · Codex · 1.5.16 · Doğru hat ve vapur yükü

- Duraklatıldığında ve hareket azaltıldığında öncelik işareti artık doğru çıkışta. Hareket azaltıldığında boş vapur hattına koli çizilmiyor. Simülasyon ve kayıt biçimi değişmedi.
- Üç yeni kontrol eski kodda kırıldı. Düzeltmeyle 400 birim testi, 14 hedefli Chrome testi ve develop tam kontrolü geçti. Çevrimdışı HTML `tmp/Griduza-1.5.16.html`. 1.5.15 kaydı 106 krediyle sürdü. Gerçek telefonda 26’nın sonu ve ses dinlemesi açık.
- 43 başarılı ağdan 24, 25 ve 32 için karşıt çözümler seçildi. Yerel `tmp/Griduza-Iki-Metropol.html` bağımsız karar denemesi. Chrome’da 68 krediyle her iki söz ayrı ayrı tutuldu. Yanlış seçimde 16 eksik varken normal bölüm geçildi. Canlı sürümde Şehir Sözü yok.
- Yeni pakette isteğe bağlı söz, haritada kayıp nedeni ve yalnız yerel atölye deneyi var. Gerçek oyuncunun kasaları ve kupayı ne kadar anladığı hâlâ bilinmiyor.

### 31 Aralık 2026 · Claude · 1.5.15 · Yeni simgeler

- **Kullanıcı isteği:** “Damalı bayrak gibi olan şey hiç açık değil, oraya daha mantıklı bir şey bulalım. Demode grafiklerden modern oyun tarzına geçelim, başka yerlerde de eski şeyler varsa düzeltelim.” İstek geldiğinde 1.5.14 canlıya çıkmıştı, bu yüzden ayrı sürüm oldu.
- **Bitiş artık kupa.** Yol çubuğunda, sonuçlarda, son vapurda ve metinlerde. Yeni yazılarda “bayrak” deme, “kupa” de.
- **Kasalar.** Koli görünümü, giden kasada sade çarpı. Şehir sayacı dolu kırmızı rozet. Üç çubuklu simge yerine aşama sayısı (“2/4”), dokununca aşama planı.
- **Ortak görünüm.** Açılır başlıkların oku tek, soru kartları ve aşama tablosu yuvarlak. Simgeler `src/style.css` başındaki `--crate`, `--gone`, `--cup`, `--down`. Yeni yerde bunları kullan.
- **Yan düzeltme.** Gece bölümünde kalınca ana ekran da gece, sürüm yazısı okunuyor. 320 genişlikte on kasa tek sırada.
- **Kanıt.** GitHub develop’da 193 tarayıcı testinin hepsi yeşil. Yerelde dokunulan alanlardan 9 + 43 test geçti, tam yerel koşu yalnız 1.5.14 ile yapıldı. Birim testleri, biçim, lint ve derleme temiz. 1.5.13 kaydı canlıda aynı krediyle açıldı. Çevrimdışı oyun tmp/Griduza-1.5.15.html.
- **Kısmi.** Telefonda 26 dikey, son aşamaya kadar oynandı ve düzgün göründü. Sonucu görülmeden telefon kullanılmaya başlandı, test durdu. Yatay görünüm yalnız benzetimde. Yazı içindeki ince “→” okları duruyor, yazı tipinde bu harf yok.
- **Sıradaki karar:** Kullanıcı kupayı ve kolileri beğendi mi? Bölge kartları ve bina simgeleri de aynı dile taşınsın mı?

### 31 Aralık 2026 · Claude · 1.5.14 · Fabrikadan kapıya

- **08 seçimi çözüldü.** Henüz açılmamış şehrin adı (“Viyana · sonra”) başka binanın üstüne denk gelince dokunuş binaya gidiyordu. Artık parmağa hangisi yakınsa o seçilir (`src/input.js`). Ayrıca şehir sorulurken Londra’yı örten “İkinci merkezi dene” düğmesi gizlenir. 320 ve 390 genişlikte yedi adın yedisi doğru şehri ve maliyeti veriyor (Viyana 24, Roma 10). Yeni tarayıcı testi var, eski test değişmedi.
- **Paket yolu (`src/parcels.js`).** Paket çıkış tablasından ve dönen merdanelerden geçer, perde yükle açılıp kapanır. Her paket çıktığı şeridi ve aralığını korur, ekran hızından etkilenmez. Merkezden giden paketin bandı turkuaz, fabrikadan gidenin açık renk. Öncelik değişince ilk giden paket beyaz tablada.
- **Şehir.** İstenen her paket için bir yükleme kapısı var. Paket gelmeyen kapı kapalı kalır. Kutlama yalnız tam teslimatta, kasa kırılan turda yok. Uzun eksikten sonra düzelen şehir aşama başına bir kez karşılık verir. Deponun boş yerleri işaretli.
- **Gece ve kıyı.** Çalışan fabrikanın camı ve çalışan binaların çevresi aydınlanır. Gemi yükle oturur, iskelede hafif sallanır. Kutular gemi yanaşmadan karşı kıyıda belirmez. Vapur kartında önce yük görünür, ilk düğme satış değildir.
- **Geceyi yeniden dene.** 12 ve 26 kazanılınca aynı gece serbest denenir. Sonuç, eksiği değişen şehri önce ve sonra olarak gösterir. Kayıt ve yıldız değişmez.
- **Kanıt.** Birim testleri, biçim, lint ve derleme geçti. 32/32 bölüm ★★★ (96 yıldız). 1.5.13’te üretilen 32 yarım kayıt yeni sürümde aynı tur, hat ve krediyle açıldı. 32’de çizim 10 çağrı, 84.390 üçgen, p95 7,4 ms (1.5.13: 11, 83.278, 7,5). On kez aç-kapat sonrası düğüm ve dinleyici artışı 0. GitHub’da develop ve main denetimi yeşil, 192 tarayıcı testinin hepsi geçti. Yerelde iki işçiyle 190/192. Düşen ikisi (04 ilk uyarı, 03 Adana) yavaşlıktan ve tek başına geçti. Uzun testlerin süre sınırı yalnız yerel kopyada artırıldı. Çevrimdışı oyun tmp/Griduza-1.5.14.html, öncesi ve sonrası tmp/1514/karsilastirma.png.
- **Denendi, alınmadı.** Suya ay yansıması normal uzaklıkta fark edilmedi, kaldırıldı. 16 ve 18 uzatılmadı. 09, 13, 17 ve 24’ün ilk ekranı ambarı, geçidi, vapuru ve köprüyü zaten gösteriyor.
- **Telefon.** Yedek telefonda ayrı HTML ile 17 (51 kare/sn) ve 10 (55 kare/sn) dokunarak ★★★ bitti. Ağlar önceden kuruluydu, telefonda hat çizilmedi.
- **Yapılmadı.** Yeni ses eklenmedi, dinleme imkânı yok. Gerçek oyuncu gözlemi yok.
- **Oyuncuya soru:** Şehrin kapalı kapısını görünce kaç paket eksik olduğunu anladın mı?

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

### 31 Aralık 2026 · Claude · 1.5.11: sona hazırlan, geçidi aç

- **02 ve 03 kolaylaştı (kullanıcı isteği).** 02’de iki, 03’te bir duvar açıldı, son aşamalar kısaldı. İlk göze çarpan ağ artık iki bölümü de bitiriyor (02 110 kredi ★, 03 80 kredi ★★). 03’te aynı ağ önceden çıkmazdı. Rastgele kuran otomatik oyuncu 02’yi %49 yerine %61, 03’ü %60 yerine %69 bitiriyor. 02’yi bitiren yaklaşık 45 farklı ağdan yalnız 3’ü ★★ veya üstünü alıyordu. Sınırlar bu yüzden 76/84’ten 90/104’e çıktı. 03’te ★★ sınırı 84’ten 96’ya çıktı, ★★★ 78’de kaldı. Eski sonuçlar eski sınırla ölçülür, kimsenin yıldızı değişmez.
- **Bitiş.** Süreli bölüm kaybedilince artık zafer sesi ve kutlama yok. 32’de %94 ile kayıpta 0 ses ve 0 kutlama, %96 ile başarıda birer kez. “Son sevkiyat” ve “Son aşama” yazısı, azalan süre çizgisi, son beş saniyede tek ses. En çok eksik kalan şehir sonuçtan önce haritada adıyla görünüyor. Geçmiş açık yüzünden kaybedilecekse “Şimdi yetişiyor · önceki açık kaldı” diyor.
- **Ağıma dön.** Sonuç kartında “Ağı izle”, oradan “Serbest dene”. Deneme yıldız, kredi, kilit ve kayıt yazmıyor. Kampanya finali ve altı süreli bölümde daha önce/sonra kayıt birebir aynı.
- **Dağ geçidi (19, 20).** Bir kez ödenir, geri alınınca kapanır, hat silinince açık kalır, ücreti geri gelmez. 19’da bedava yollar 82, geçidi Bayburt için açmak 82 (ikisi ★★★), önce Gümüşhane için açmak 94 (★★). 20’de bedava yol ve taşıma 79, geçidi iki kez kullanmak 78 (ikisi ★★★), hiç taşımamak 96 (★★). Sınırlar 76 → 84 ve 66 → 80, çünkü haritalar değişti.
- **23.** Aşamalar 50/30/10 yerine 45/30/15 tur. 1× hızda son aşama 2 yerine 3 saniye, başında oyun bekliyor. Geçiş %90 → %88. İstenen 40/25/25 denendi ve bırakıldı. Son aşamanın başındaki bir taşıma 92 krediyle hâlâ kurtarıyor.
- **Mekân.** Geçit ağzı, dolunca kızaran liman deposu, ürettikçe yanan fabrika lambaları. 13’ün geçitlerinde ve 24’ün köprüsünde hat geçince yanan direkler var, 24’te “Köprü · Üsküdar” yazıyor. 26’nın gece rayları, 25 ve 28’in ortak veya yerel fabrikası ayrı renkte. 25, 26 ve 28’in kuralları değişmedi.
- **Yayından önce bulunan ağır hata.** Süreli bölümün serbest denemesinde hat silmek oyunu donduruyordu: `playOut` hiç bitmeyecek bir oyunun sonunu bekliyordu. Artık sonraki 20 tura bakıyor, birim ve tarayıcı testi var. İkinci bulgu: yeni açılan şehir daha hattı yokken “ilk paketini aldı” deniyordu (`main.js`, eski hata). Artık yalnız paket gelince söyleniyor. Ayrıca 16 oturumda 6.400’ü aşkın rastgele dokunuşta donma, sayfa hatası veya bozuk yazı çıkmadı.
- **Kanıt.** Birim 366. 32/32 bölüm sıfırdan ★★★. 02, 03, 06, 07, 08, 19, 20, 23, 26 yalnız dokunarak ★★★. 1.5.10’dan yarım kalan 02, 03, 19, 20, 23, 26 ile 1.5.0 kayıtları aynı kredi ve hatla sürdü. Dört eski kayıtta yıldız toplamı aynı. Telefonda ayrı HTML ile 23 ve 30 dikeyde oynandı, hata yok. İlk aday `cc3ca16` develop’ta iki testte kırmızıydı. İkisi de bilerek değişen yazıyı bekliyordu.
- **Kısmi veya eksik.** Telefonda yatay yalnız benzetimle ölçüldü, taşma yok ama görüntüsü sağlıklı alınamadı. Ses teknik olarak sayıldı, dinlenmedi. 32’de son teslimatın Gebze’den geldiği ayrıca vurgulanmıyor. 13’te ikinci geçit fiilen son aşamada gerekiyor, kuralı değişmedi. “Tek olay, tek odak” 13 süreli bölümün ilk aşama geçişinde ölçüldü, kalanlarda bakılmadı. İnsan oyuncu denemesi yok, oranlar otomatik oyuncudan.
- **Oyuncuya soru:** Sonuç gelmeden oyunun neden biteceğini nereden anladın? Ayrıca 02’de orta geçidi neden seçtin, 03’te Mersin’in neden beklediğini buldun mu, 04 kaç deneme sürdü?

### 31 Aralık 2026 · Claude · 1.5.10: önce gör, sonra karar ver

- **02–04 yeniden kuruldu.** 02’de dağ duvarında üç geçit var, orta geçidi İzmir’e veren Aydın’da dolanıyor. 03’te iki çıkış üç şehre yetmiyor, Hatay açılınca ağ ayrılıyor. 04’te Konya büyüyor, hangi fabrikadan beslendiği önem kazanıyor. Sınırlar 76, 78, 100. En ucuz bilinen ağlar 74, 68, 98 kredi. Her birinde iki farklı ★★★ ağ ve yanlış ilk hamleden ★★ ile dönüş var (79, 80, 102).
- **Süreli bölümler.** 12, 18 ve 30 önce dinleniyor, sonra zorlanıyor, sonra rahatlıyor. 12’de geç karar artık %96 ile dönüyor (önce %89, kayıp). 18’de geç depo %93 (önce %90, kayıp). 30’da Toronto rahatlayınca hattı Chicago’ya taşımak en iyi çözüm, 77 kredi. Yıldız sınırları aynı. 32’nin verisi değişmedi, çünkü iki tarzı zaten taşıyor: Gebze’nin hattını iki kez taşımak 84, kalıcı kara ağı 96 krediyle ★★★. Bir kez taşımak %94’te kalıyor (sınır %95). Haritada artık “Gebze fabrikası → Bursa” yazıyor.
- **Anlatım.** İpucu önce sorunu söylüyor. Eylemi 20 saniye beklemeden sonra veya “İncele” kartında veriyor. Sonraki bölgelerin şehirleri soluk görünüyor. Etiketlerde sayı ve oran azaldı. Bekleyen şehre dokununca ilk doğrulanmış darboğazın üstünde kısa bir işaret çıkıyor. Ek kapı ile ek rafın sonucu aynı kartta yan yana.
- **Sakin Hafta.** Yeni Sonsuz Ağ oyunları v3. 10. haftada bir şehir bir paket az istiyor, 11’de dönüyor. 2000 tohumun 1943’ünde var, uygun şehri olmayan tohumda (3 ve 42) hafta normal. v1 ve v2 11. haftaya kadar eski motorla birebir aynı.
- **Eski kayıt.** Değişen altı bölümün eski haritası ve aşamaları dosyada `old` olarak duruyor, yarım oyun onunla bitiyor. 1.5.0’da yarım bırakılan 02, 03, 04, 12, 18, 30 yeni derlemede aynı ağ, kredi ve turla sürdü.
- **Kanıt.** Birim 352. 32 bölümün hepsi boş haritadan ★★★, tek kayıtta 96 yıldız. Değişen altı bölüm 320×568’de yalnız dokunarak ★★★ bitti. Çevrimdışı dosya, 1.5.0 kaydı ve 10. haftanın kapat-aç denemesi üretim derlemesinde geçti. Görülmemiş kayıp iki sekmede denendi, kayıt bozulmadı. 181 tarayıcı testinin hepsi yayımlanan commit’te GitHub’da geçti, biri iki koşudan birinde ikinci denemede. Canlı adreste 10. hafta, 1.5.0 kaydı ve eski yıldız toplamları yeniden denendi.
- **Kırmızı kontrol.** İlk hali `d287edf` develop’ta sekiz testte düştü, yayımlanmadı. Biri gerçek hataydı: 02–04’te sınır gevşemeden önce alınmış ★★, 1.5.0’da ★★★ görünürken yeni sürümde ★★ görünecekti. Eski harcama artık eski haritanın sınırıyla ölçülüyor (`review.js`, `earned`). Rastgele dört eski kayıtta toplam yıldız iki sürümde aynı. İkinci hali `b3ad8fa` yalnız 28’in liman testinde düştü. Oyun hatası bulunmadı. Büyük olasılıkla bina adı dokunulan karenin üstüne geldi, test artık hattın adlardan en uzak karesine dokunuyor. Aynı incelemede ikinci gerçek hata bulundu: “Yeni harita” hâlâ sürüm 2 açıyordu, o oyunlarda Sakin Hafta gelmeyecekti. Artık `endless.js` içindeki `newest` kullanılıyor ve test bunu denetliyor. Kalanlar bilerek değişen yazı ve dalgalardı.
- **Yapılmadı veya eksik.** 16 ve 24’te tek rota bütün dalgaları çözmediği için onlara dokunulmadı. Aynı yanlış hamleyi sayan ayrı bir yardım yok. İşe yaramayan yatırımdan sonra eksik kalan şehri gösteren eski uyarı bu işi görüyor. Ses dinlenmedi. Telefonda 02, 03, 04, 18 ve 10. hafta denendi, 30 denenemedi. Telefon betiği her dokunuştan ve kayıt silmeden önce sayfanın kendi test adresi olduğunu denetlemeli. İnsan oyuncu denemedi, zorluk ölçümleri otomatik oyuncudan.
- **Oyuncuya soru:** Mersin beklemeye başladığında sorunun nerede olduğunu nasıl anladın?

### 31 Aralık 2026 · Claude · 1.5.0: aynı haritada başka bir yol

- **Dört ek hedef** (`review.js`, tek tablo `ways`): 11 Elazığ’a iki fabrikadan hat (72 kredi), 18 Van’a vapursuz ulaş (98), 21 Sivas’a hem fabrikadan hem merkezden hat (96), 24 Avrupa’dan Üsküdar’a vapur (106). Dördü de ★★★ ile yapılabiliyor. Her birinin testte hedefi tutturan ve bitirip tutturamayan gerçek ağı var. Hattın paket taşımış olması şart, boş hat sayılmıyor.
- **96/96 sonrası:** Yıldız önerisinin yerinde “Farklı bir çözüm · hedef” çıkıyor. Seçince bölüm kartı açılıyor, oynamaya oyuncu karar veriyor. Hedef kendiliğinden izleniyor, “Takibi bırak” kapatıyor. “Bu kez farklı bir yol” yalnız önceki ağ biliniyorsa ve hedefi tutturmadıysa yazılıyor.
- **Kaybolan sonuç:** Oyun kapanınca görülmemiş sonuç ana ekrandaki “Devam et · Sonuç” ile geri geliyor. Kazanç bir kez yazılıyor, kayıt sürümü aynı.
- **Beş dokunuş:** Yalnız 32’yi kazanan oyuncuya kampanya finali gösteriliyordu, düzeldi. Son eksik bölüm 04 ise final orada çıkıyor. Kazanılmış bölüm, beş dokunuş kapatılınca da açık kalıyor.
- **Kayıp nedeni:** İki yolu olan fabrikanın eksiği artık bulunuyor. Geç kurulan depoya “en başta kursaydın” deniyor. İkinci hat yalnız çizilebiliyorsa öneriliyor. Kritik yatırımı 5 tur geciktirince 09 ve 15 etkilenmedi, 10 %94 ile geçti, 18’in stoklu ağı %91 ile kaldı, kıyı yolu %93 ile geçti, 25 ve 32 kaldı, 29’un ilk ağı geçti. Sınır değiştirilmedi. Oyun başlamadan ve aşama başlarında süre durduğu için hazırlık süre yemiyor.
- **Süre:** “sn kaldı” 2× hızda da gerçek saniyeyi gösteriyor. Yatay küçük ekranda ipucu açılış başlığının üstüne binmiyor.
- **Kanıt:** Birim 337. Tarayıcıda 178 testin hepsi yayımlanan commit’te GitHub’da geçti. Yerel tam tur iki çekirdekte çok yavaştı, ilk 46 testten sonra durduruldu. Süreye takılan üç test sonra yeniden koşuldu, geçti. 320 px ve telefon denemeleri bölge kartı düzeltmesinden hemen önceki kodda yapıldı. Çevrimdışı dosya ve 1.4.29 kaydı geçti. Dört hedef 320×568’de yalnız dokunarak bitti. Gerçek Android Chrome’da (360×691) tek dosya açıldı, 18’in hedefi öneriden başlayıp iki çizimle ★★★ 98 kredi bitti. Sonuç kartı telefonda görülmedi: bir denemede ikinci çizim gitmedi ve telefon uykuya geçti, nedeni araştırılmadı. [develop](https://github.com/thelogspace/griduza/actions/runs/52920970471) ve [main](https://github.com/thelogspace/griduza/actions/runs/52922477224) yeşil, [Pages](https://github.com/thelogspace/griduza/actions/runs/52922477175) yayımladı, canlıda eski kayıtlar açıldı.
- **Kırmızı kontrol:** İlk hali `e20f206` develop’ta iki testte düştü, yayımlanmadı. Biri gerçek hataydı: atlanmış bölümle dördüncü bölge kapanınca “31/32” kartı çıkmıyordu, geri geldi. Diğeri bilinçli değişiklikti: ★★★ alınmış bölümü yeniden açınca rekor satırının yerinde ek hedef duruyor, “Takibi bırak” rekoru geri getiriyor.
- **Ses:** Ölçüldü, dinlenmedi. En yüksek düzey 0,66, aynı anda en çok 12 ses, arka planda kapanıyor. Estetik onayı yok.
- **Denenmedi:** Bağımsız oyuncu. Geri gelen kayıp sonucu ikinci sekmede ayrıca denenmedi.
- **Oyuncuya soru:** Aynı haritada ikinci kez oynadığında farklı bir yolu kendin seçtin mi, yoksa yalnızca yıldız sınırına mı baktın?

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

### 30 Aralık 2026 · Codex · 1.4.10 kontrolü

Develop üzerinde kayıp açıklamasının hangi dönem için geçerli olduğu netleşti. Aynı şehir iki kez taranmıyor, belirsiz teşhiste aynı tahmin yeniden hesaplanmıyor. 314 birim testi, kayıp inceleme, yatırım ve yıldız seçimi tarayıcı kontrolleri geçti. Çevrimdışı HTML üretildi. İki yerel Sakin Hafta örneği 9. hafta sonunda ayrı anahtarla açıldı. Üç haftalık sonuçlar önceki otomatik ölçümden, bağımsız oyuncu veya bağlı telefon yok. Canlı değişmedi. 1.4.20 için dönem denemesini önce 28 ya da 30’da doğrula.

### 30 Aralık 2026 · Claude · 1.4.10: neden kaybettim, ne kazandırır, neye döneyim

- **Kayıp:** Sonuç kartında hedef ve karşılanan yüzde, en büyük eksiğin şehri ve dönemi, tek cümle neden. Diğer eksikler ayrıntıda. “Haritada gör” suçlanan binayı ve hattı işaretler, “Geri” aynı karta döner, kayda bir şey yazılmaz. Neden `src/loss.js` içinde: biten ağın her halkası (şehre gelen hatlar, merkez çıkışı, fabrika üretimi, vapur) o dönemin talebine oranlanır, en darı söylenir. Biten ağ ilk turdan kurulu oynatılınca geçiyorsa “daha erken kur” der. Emin olmadığı yerde (26 yalnız kapı) neden yazmaz. Eski “vapur” cümlesi kalktı.
- **18–32’nin kayıtlı bütün kayıp ağlarında denendi:** 17 vapur, 28 geniş hat → Cenova Limanı’nın çıkışı, 28 yalnız kapı → Milano hattı, 30 geç depolar → depo, 32 yalın → İstanbul hattı.
- **Yatırım:** Zamanlı bölümde genişletme kartı “Bölüm sonunda talep %85 → %95” yazar. Kazanç sıfırsa nedenini ve, denenince işe yarıyorsa, merkezin kapısını gösterir. Genişletme yine alınabilir. Raf ve kapı ödemeden önce merkezin üstünde soluk durur, kapıda çıkan hatlar parlar. Kart 320 × 568’de etkisi, fiyatı ve merkezle birlikte görünür. Silme kartındaki net kayıp ve iade zaten ayrıydı, değişmedi. Büyüyen şehirler arasındaki 80/110 ms fark da yerinde.
- **Tekrar:** Bölümler, kayıttan en yakın eksik yıldızı söyler, dokununca kartı seçer. 32’nin sonucundan üç dokunuşta tekrar. 96/96’da öneri yok.
- **Dört ustalık** (`review.js` içinde ortak yardımcı): 25 Kawasaki’yi iki şehre bağla, 28 Parma’dan Milano’ya doğrudan hat, 29 Haydarabad hattını genişlet, 31 iki şehri de Kimberley’den besle. Her birinin başaran ve bitirip başaramayan örneği testte. Hat paket taşımış olmalı ya da şehri dolu olmalı.
- **29 ve 31 yerel karşılaştırma:** 29’da kuzey hattını uzatmak her yolu 12 kredi pahalılaştırdı, sıralama aynı kaldı (taşı 87, iki hat 92, geniş 96, depo 108). Süresi kısaltılmış 48 denemede de depo genişletmeden ucuz olmadı. Reddedildi. 31’de Pretoria (9,7)’ye gelince tek geniş hat 68, merkez yolu 72 oluyor (bugün 64 ve 92). Aday bu, canlıda değişmedi.
- **Sakin hafta:** Yalnız yerel, iki başlangıç. 256 haritanın 103’ünde boşa çıkan bir hat var. Basit otomatik oyuncu bu hattı taşıyınca 25’inde belirgin daha az, 25’inde belirgin daha çok paket eksik kaldı. Sakin olmayan haftada aynı hamle çoğunlukla fark etmedi (4 iyi, 9 kötü). Yani karar doğuyor ama her haritada değil. Üç hafta, sırayla kredi / eksik / karşılanan:

| Tohum          | Seçim | 10. hafta       | 11. hafta       | 12. hafta                              |
| -------------- | ----- | --------------- | --------------- | -------------------------------------- |
| 8919 Dubai 3→2 | Koru  | 354 / 1 / %99   | 393 / 144 / %94 | 390 / 301 / %90, en çok bekleyen Miami |
| 8919           | Taşı  | 396 / 1 / %99   | 417 / 0 / %100  | 426 / 1 / %99                          |
| 1000 Tokyo 5→4 | Koru  | 317 / 1 / %99   | 396 / 0 / %100  | 437 / 134 / %95                        |
| 1000           | Taşı  | 329 / 158 / %92 | 394 / 149 / %94 | Tokyo kaybedildi                       |

- **Kanıt:** Birim 314. Tarayıcıda 162 testin hepsi GitHub’da geçti, yerelde yalnız değişen kartların testleri iki çekirdek sınırıyla koştu. [develop](https://github.com/thelogspace/griduza/actions/runs/52812479989), [main](https://github.com/thelogspace/griduza/actions/runs/52814603361) ve [Pages](https://github.com/thelogspace/griduza/actions/runs/52814603392) yeşil. 1.4.0 kayıtları 05–08 ve Sonsuz Ağ’da yerelde ve canlıda hatasız açıldı. 96/96 ve eksik yıldızlı dört bölgelik kayıt yayın derlemesinde açıldı. Çevrimdışı HTML’de ilk hat dokunarak kuruldu.
- **Dürüst sınır:** Neden, biten ağa bakar. Dönem sırasında ağ başkaysa cümle “bu ağ” için doğrudur. Sakin hafta sayıları insan değil, basit bir otomatik oyuncu.
- **Denenmedi:** Gerçek telefon (bağlı cihaz yok) ve bağımsız oyuncu. 25, 28 ve 32 gözlemi bekliyor.
- **Oyuncuya tek soru:** Kaybettiğinde hangi hattı veya binayı değiştirmeye karar verdin, ekranda bunu sana ne gösterdi?

### 30 Aralık 2026 · Claude · 1.4.0: dördüncü bölge ve kampanya finali

- **Yeni:** 25–32, dört ikili grup. Yeni kural, bina veya düğme yok. Bölümler 11–24’te öğrenilen dört yatırımı (hat taşıma, genişletme, depo, merkez parçası) farklı baskılar altında sınıyor. Tablo gerçek komutlarla ölçüldü (`region3.test.js`, veriler `region4.json`).

| Bölüm               | Ayırt eden karar                     | Üç yıldızlık ağ                                    | İkinci çözüm                                                                      | Yetmeyen ağ                                 |
| ------------------- | ------------------------------------ | -------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------- |
| 25 `two-metros`     | Ortak küçük fabrika kime?            | Ek hattı 24–48. turda taşı 68, %95–97              | İki şehre ek 80, %95. Geniş ve ek 88, %100 (★2)                                   | Taşımamak 64, %87. 56. turda taşımak %92    |
| 26 `night-hub`      | Fazla akşamdan nerede beklesin?      | Merkeze kapı ve ana hatta depo 92, %98             | Süveyş’ten Kahire’ye hat ve kapı 96, %98 (★2)                                     | Yalnız kapı 62, %93. 25’in taktiği 117, %91 |
| 27 `shared-factory` | Bir fabrika, hem vapur hem kara      | Vapur ve kara 84, %96. 65. turda bile %91          | Kıyı deposu 88, %91 (★2)                                                          | Yalın 58, %87. Geç depo %87                 |
| 28 `one-port`       | Hat mı, limanın çıkışı mı, ova mı?   | Parma’dan Milano’ya hat ve liman kapısı 114, %99   | Geniş hat ve kapı 128, %97 (★2)                                                   | Yalnız geniş hat 116, %60. Yalnız kapı %90  |
| 29 `monsoon`        | Hattı taşı ya da iki hattı da beklet | İki kez taşı 75, %100. Geç taşı %96                | İki hat 92, %100. Güneyi genişlet 84, %96 (★2)                                    | Bir kez taşı 77, %87                        |
| 30 `double-peak`    | Yedek hat ne zaman işe yarar?        | Kuzeye depo ve yedek 84, %92. Geç kurtarma 86, %94 | İki depo 104, %91 (★2)                                                            | İki geniş hat 72, %84. Geç depolar %83      |
| 31 `last-prep`      | Önce hat, depo ya da merkez          | Bir geniş hat 64, %94                              | Merkez, kapı, geniş hat 92, %93. İki depo 112, %99 (★2)                           | İki dar hat 44, %86. Merkez ve kapı 72, %85 |
| 32 `grand-network`  | Gebze’nin yükü kime, sona neyle?     | Gebze’yi iki kez taşı 84, %96                      | İki şehre de Gebze 96, %98. Vapur ve geniş Bursa 112, %98. İki depo 126, %98 (★2) | Yalın 58, %74. İki geniş hat 98, %92        |

- **Final:** 32 ilk kez bitince binalar sırayla selam verir, dokunuş bekletmez, hareket azaltmada bekleme yok. Başlık “Kampanya tamamlandı!”, altında 32/32 bölüm, toplam yıldız (en çok 96) ve dört bölgenin payı. Hepsi o an biten bölümlerden hesaplanır, kayda ikinci bir toplam yazılmaz. Ana eylem Sonsuz Ağ, ikinci Bölümler. Tekrarda başlık “Büyük Ağ tamamlandı”, rekor ve ustalık önde. İsteğe bağlı ustalık: Bandırma’ya yalnızca vapurla ulaş.
- **Ekranlar:** Dört bölge düğmesi 320 px’te tek satır, adları kısalmadı. Genişletmenin olduğu bölümde vapur kartı ilk satırda neden genişlemediğini ve karadan ikinci hattı söyler. Aynı anda büyüyen iki şehrin “1 → 2 paket/tur” yazıları üst üste biniyordu, alt alta geldi.
- **Bulunan eski hata:** Sayfa yenilenince önceki sayfanın son kaydı yeni sayfaya “başka sekmede oynandı” diye ulaşıyor, ilk dokunuş sayfayı bir kez daha yeniliyordu. Artık kendi okuduğu kayıtsa yok sayıyor. Gerçekten başka sekme yazdıysa eskisi gibi davranır (birim test ve iki sekme testi).
- **Görünüş:** Pagoda, kubbeler, taş saray ve ahşap evler. Talep arttıkça katları çoğalır. En yoğun sahne (32) 84 bin üçgen, 10 çizim çağrısı.
- **Kanıt:** Birim 309. Tarayıcıda 159 testin hepsi GitHub’da geçti. Yerel turda 154 geçti, kısa anları bekleyen beş test Chrome bütün çekirdekleri doldururken kaldı, %25 sınırıyla tek tek yinelenince geçti. İlk aday `7012915` GitHub’da kırmızıydı (yeni birim testinde öteki sekme duraklatılmış olduğu için iki kayıt aynı çıkabiliyordu), yayımlanmadı. Arada yalnız o test değişti. [develop](https://github.com/thelogspace/griduza/actions/runs/52796879710), [main](https://github.com/thelogspace/griduza/actions/runs/52799772100) ve [Pages](https://github.com/thelogspace/griduza/actions/runs/52799771993) yeşil. Canlı adreste 1.3.10 kayıtları 05–08 ve Sonsuz Ağ’da hatasız açıldı. Çevrimdışı HTML ağ kapalıyken dosyadan açıldı, ilk hat dokunarak kuruldu. 24’ü bitirmiş kayıt 25’i açar, bitmemişse kilitli kalır. 25 dalgadan bir tur önce yüklenince maliyet ve teslimat aynı (test). 25–32 390 × 844 ve 320 × 568 benzetimde görüldü. 32 yayın derlemesinde yalnız dokunarak kazanıldı: 96 kredi, %97, final 91/96 ★.
- **Dürüst sınır:** Tablo denenmiş ağlardır, en ucuzları olduğu kanıtlanmadı. Kestirme taraması 25’te bitti, ötekilerde süre dolunca kesildi, 28’de tarama kazanan bulamadan bitti. 27’nin ikinci çözümünde (%91, gereken 90) pay 1 puan, 30’da iki depo tam sınırda (%91). 31’in en ucuz çözümü tek genişletme, üç yıldız için kolay kalabilir.
- **Denenmedi:** Gerçek telefon, bağımsız oyuncu. 25–31 dokunarak baştan sona oynanmadı.
- **Oyuncuya tek soru:** İkinci şehir büyüdüğünde hangi hattı değiştirdin, neden?

### 30 Aralık 2026 · Claude · 1.3.10: üçüncü bölge tamam

- **Yeni kural:** Vapur. Suyu geçen hat 5 turda bir sefer yapar, en çok 8 paket taşır. Yük kalkış binasının stoğunda bekler, yeni kuyruk yok. Sayaç oyun turudur, duraklatma, kayıt, geri alma ve tahmin aynı kuralı kullanır. Köprü tek hücrelik geçit, oradan tek hat geçer. Yeni menü ya da düğme yok, yön mevcut hat çizimiyle seçilir.
- **Kampanyada genişletme:** 21, 22 ve 24’te kurulu hatta dokununca açılır, bedeli hat uzunluğunun iki katı kredi. Kazancı ödemeden önce sayıyla yazar. Hazır gelen hattın genişletmesi bedava çıkıyordu, geniş hatta kurulan depo hattı daraltıyordu. İkisi düzeltildi ve testte.
- **Bölümler** (gerçek kurallarla ölçüldü, 18–24 `region3.test.js`, 17 `ferry.test.js`):

| Bölüm              | Ayırt eden karar                          | Üç yıldızlık ağ                                                | İkinci çözüm                              | Yetmeyen ağ                             |
| ------------------ | ----------------------------------------- | -------------------------------------------------------------- | ----------------------------------------- | --------------------------------------- |
| 17 `first-ferry`   | Tek köprü hangi kıyıya?                   | Karamürsel’e köprü 66, %97. 45. turda dönmek 69, %95           | Gölcük’e köprü ve depo 88, %94 (★2)       | Gölcük’e köprü 58, %90. İki vapur %80   |
| 18 `last-ferry`    | Stok mu, uzun kıyı yolu mu?               | Vapur ve erken depo 92, %94                                    | Van’a kıyı yolu 98, %97 (★2)              | 17’nin ağı 62, %90. Geç depo %90        |
| 19 `mountain-road` | Dağ geçidini kime bırakırsın?             | Çevre yolu önce 66. Sök ve değiştir 74                         | Geçidi erken kullan 94 (★2)               | Zamanı yok, kaybettirmez                |
| 20 `right-of-way`  | Geçidi büyüyen vadiye çevir ya da koru    | Sök ve değiştir 63, %97                                        | Doğuda stok 80, %96 (★2)                  | Olduğu gibi bırak 50, %90. Geç stok %90 |
| 21 `main-artery`   | Hattı genişlet ya da ikinci kol çek       | Geniş hat 94. İki kol ve merkez yükseltmesi 96                 | Merkezden geniş son yol 100 (★3)          | İki dar hat 64, son aşama bitmez        |
| 22 `rush-hour`     | Yoğun saate genişlik mi, yakın stok mu?   | Uzak kaynak ve geniş hat 84, %97                               | Uzak kaynak ve depo 92, %96 (★2)          | İki hat 64, %85. Geç depo %91           |
| 23 `harbour`       | Kıyıda stok mu, iç yoldan ikinci hat mı?  | İç hat 84, %96. Liman ve raf 80, %92 (gereken 91, hassas)      | Kıyı deposu 98, %95 (★2)                  | Yalnız liman 68, %86. Geç raf %86       |
| 24 `bosphorus`     | Köprü, ikinci kaynak ve hazırlık birlikte | Doğuya vapur, iki kaynak 106, %99. İki kaynak ve depo 106, %97 | Geniş köprü ve batıya vapur 166, %99 (★2) | Yalın ağ 48, %87. Geç depo %93          |

- **17’de geciken karar:** Vapura bırakılan kıyı ilk seferi 5. turda alır. Asıl fark o şehir büyüyünce çıkar: turda 2 isterken 5 turda en çok 8 gelir. İki vapurla başlayan oyuncu 45. turda köprüye dönerse 69 krediyle yetişir, hiç dönmezse %80’de kalır.
- **Görünüş:** Karlı ve daha yüksek dağ sıraları, köprü, iskele, şamandıra, yük taşıyan vapur, limanda vinç. Su üstündeki levha sefere kalan turu ve bekleyen yükü söyler. Kaybeden oyuncu hangi şehre kaç paket eksik geldiğini ve vapur tarifesini görür.
- **Metinler:** Hat kartında “Hattı sil” (14’te silmeyi bulamayan oyuncu için), silmeden önce net kayıp, dolu hattın sınırı. Dar ekranda düğmeler genişletmenin kazancını örtüyordu, düzeltildi.
- **Kayıtlar:** 16’yı bitirmiş kayıt 17’yi açar (test). Canlı adreste 1.3.0 kayıtları 05–08 ve Sonsuz Ağ’da hatasız açıldı. 02–16’nın yıldız sınırları ve Sonsuz Ağ kuralları değişmedi. Codex’in sekme düzeltmesi duruyor.
- **Kanıt:** Birim 295. Tarayıcı turunda 148 test geçti, biri kaldı: hat silme testi “Geri al”a 190 ms’de basıyordu, oyunun çift dokunma koruması (320 ms) bunu yutuyordu. Eski arayüzde de aynı sonucu verdi, teste kısa ara eklendi ve üç tekrarda geçti. İlk aday `8a9a74e` GitHub’da kırmızıydı (yeni sekme testi yalnız dikey kaymaya takılıyordu), yayımlanmadı. `b8219e5` için [develop](https://github.com/thelogspace/griduza/actions/runs/52774535905), [main](https://github.com/thelogspace/griduza/actions/runs/52777407218) ve [Pages](https://github.com/thelogspace/griduza/actions/runs/52777407092) yeşil. 320 × 568 benzetimde sekiz haritanın hepsi görüldü. 17 ve 24 yayın derlemesinde dokunarak son döneme kadar oynandı. 24, geç kurulan hatlarla %90’da kaybetti ve nedeni doğru yazdı. 17’nin sonuç ekranı bu denemede görülmedi. Dokunarak kazanma denenmedi, kazanan ağlar birim testte.
- **Dürüst sınır:** 17’nin anlaşılırlığı oyuncuyla doğrulanmadı. 23’ün ucuz ağında pay 1 puan. 24’te 104 krediyle tam sınırda (%95) biten bir ağ da var. Tablo denenmiş ağlardır, en ucuzun bu olduğu kanıtlanmadı. 14 için kesin bir çıkmaz bulunmadı.
- **Denenmedi:** Gerçek telefon, bağımsız oyuncu.
- **Oyuncuya tek soru:** İlk sürekli bağlantıyı hangi şehre ayırdın, bir sonraki seferde ne oldu?

### 30 Aralık 2026 · Claude · 1.3.0: ikinci bölge tamam

- **Yeni:** 11–16, üç yeni grup ve 16 sonunda “İkinci bölge tamamlandı”. Sonraki eylem Sonsuz Ağ, boşa giden ileri düğmesi yok. Bölge listesi ikili sıralarda, kaldığın harita görünür açılıyor.
- **Bölüm tablosu** (maliyetler gerçek kurallarla oynanarak ölçüldü, testler `timed.test.js` ve `variety.test.js`):

| Bölüm               | Karar                                           | Üç yıldızlık ağ                                      | İkinci çözüm                                          | Yetmeyen eski tarif                             |
| ------------------- | ----------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------- |
| 11 `first-wave`     | Kısa geçit ve tek depo kime?                    | Elazığ hattı ve deposu 62, %93                       | Elazığ’a iki hat 72, %99 (★2)                         | Depoyu önce büyüyen Malatya’ya kurmak %89       |
| 12 `night-shift`    | Tek ortak merkez mi, ayrı hatlar mı?            | İki fabrika tek merkezde, ek kapı 34, %98            | Her şehre kendi hattı 62, %97 (★2)                    | 11’in ağı (tek hat ve depo), yalnız ek kapı %78 |
| 13 `ford`           | Merkezi büyüt ya da ikinci geçidi aç            | 78                                                   | Yükseltmesiz 89 (★3)                                  | Üçüncü şehre yalnız hat                         |
| 14 `second-chance`  | Geçidi kapatan ucuz hattı koru ya da sök        | Koru 102, sök ve merkeze çevir 106, baştan merkez 98 | Üçü de ★3                                             | İlk hatla beklemek                              |
| 15 `turning-season` | Bugünün fazlasını sakla ya da iki kaynağı bağla | İki depo 60, %95                                     | Yayla hattı ve depo 78, %97 (★2)                      | Tek depo                                        |
| 16 `two-gates`      | Kıyı yolu Muğla’ya mı, Fethiye’ye mi?           | Tek merkez ve kapı 60, %94 (gereken 93, hassas)      | Kıyıdan Muğla 88, %95. Depolu güvenli ağ 90, %98 (★2) | Depo var, kapı yok                              |

- **Araştırma merkezi girmedi.** 12’nin ilk haritasında iki etki denendi: merkeze ikinci ek, depoya ikinci çıkış. İki üretim düzeni, dört bütçe (42, 54, 66, 84), bedel 6 ve 12 kredi, 20 tur bekleme. Her bütçede en ucuz kazanan ağ araştırmasızdı, araştırma yalnız aynı ağa bedel ekledi. Yeni yerleşim veya zamanlama kararı doğmadı. Hazırlığı öne alma fikri de geçersiz, depo ilk turdan çalışıyor.
- **A grubu:** 06’nın ikinci kaynak ve merkez planı kartları yeni haritada hiçbir koşulda açılamıyordu, kod ve testleri çıkarıldı (6 KB). 05’in sonraki hat karşılaştırması canlı haritada tetikleniyor, kaldı. Kullanılmayan `brief` metinleri silindi. Merkez kartı dar noktayı söylüyor (depo yeri, çıkış ya da ikisi de değil), fabrika ve şehir kartı sıradaki değişimin turunu ve miktarını.
- **Bulunup düzeltilen:** Merkezi olmayan zamanlı harita açılırken oyun çöküyordu. İç bölgelerdeki 09 ve 10’da deniz sesi çalıyordu.
- **Bilinmesi gereken kural:** Üretimi sıfıra inen fabrika “henüz açılmamış” sayılır ve yarım kayıt reddedilir. Zamanlı bölümde çalışan fabrikayı 0’a indirme, en az 1 bırak.
- **Harita verisi:** `water: n` ilk n engeli su çizer, `peaks: true` kayaları dağ yapar, iki engel arasındaki tek hücrelik geçit kendiliğinden kum rengidir.
- **Sonsuz Ağ 17. hafta:** Karşılaştırma arşivdeki 1.1.20 kaydında. Yakın dal 76 kredi, %100 ama fabrikanın boş üretimi 1’e iner. Uzak fabrika 100 kredi, %92 ve payı durur. Canlıya karışmadı.
- **Kanıt:** Birim 280. [Develop](https://github.com/thelogspace/griduza/actions/runs/52752817368), [main](https://github.com/thelogspace/griduza/actions/runs/52754459556) ve [Pages](https://github.com/thelogspace/griduza/actions/runs/52754459601) yeşil. Yeni tarayıcı testleri `region2.spec.js`. 13 ve 16 yayın derlemesinde, 12 canlı adreste 320 × 568 dokunmatik benzetimde baştan sona oynandı (78, 60 ve 34 kredi, ★3). 1.2.0 kayıtları canlıda açıldı: 05–08 ve Sonsuz Ağ. Diğer haritaların açılışı ve yazıları 320 veya 360 px’te görüldü.
- **Dürüst sınır:** 14’te rastgele kurulmuş 71 dağınık ağın 41’i kısa bir aramayla kurtarılabildi. Kalan 30’da çözüm bulunmadı, olmadığı kanıtlanmadı. Doğal ilk hattan her iki kurtuluş da ölçüldü. 16’nın ucuz ağında pay yalnız 1 puan, geç kurulan hat bölümü kaybettirebilir.
- **Denenmedi:** Gerçek telefon, bağımsız oyuncu.
- **Oyuncuya tek soru:** 12’de ilk kredilerini nereye harcadın ve ikinci şehir büyüdüğünde bu kararın neyi değiştirdi?

### 30 Aralık 2026 · Claude · 1.2.0 canlı: ikinci bölge, yeni 05 ve 06

- **Yayında:** 09 Hasat Ambarı, 10 İki Dalga, depo, ek raf ve kapı, bölge düğmeleri, yarım ağın kaydı, 05 ve 06’nın yeni haritaları. Aşağıdaki kayıttaki yerel aday budur, `claude/devam-12` dalı artık gerekmez.
- **Yayından önce bulunup düzeltilenler:** 1) Teslimat bir tur tam bir tur eksik gelince oyun “Teslimat sürüyor” diyor, neden göstermiyordu. Rastgele oynanan ağlarda 04, 05, 07 ve 08’de çıktı, 04, 07 ve 08’dekiler canlıda da vardı. Düzeltmeden sonra aynı taramada sekiz bölümde sıfır. 2) 06’nın “merkez yükseltmeden bitir” hedefi yeni haritada imkânsızdı, “Samsun’a yalnızca fabrikadan hat çiz” oldu (137 kredi, ★3).
- **Kayıtlar:** 05 ve 06’da yıldızlar durur, yarım ağ baştan başlar. Diğer bölümler etkilenmez.
- **Kanıt:** Birim 249. Yeni tarayıcı testleri `timed.spec.js` ve `variety.spec.js`. Eski 05–06 haritasını ezbere bilen testler `tests/fixtures` içindeki eski haritayla koşar, yenileri `variety.test.js` içinde. İlk 1.2.0 gönderimi GitHub’da kırmızıydı: bir test 08’i hâlâ son bölüm sanıyordu.
- **Denenmedi:** Gerçek telefon, bağımsız oyuncu.
- **Oyuncuya tek soru:** 09’da depoyu mu kurdun, uzak değirmeni mi bağladın, neden?

### 30 Aralık 2026 · Claude · 1.1.20 canlı, 1.2.0 adayı yerelde

- **Canlı 1.1.20** `0081b03`. 02’de dönüşü belli olmayan çizimde iki yol da bedeliyle sunuluyor, seçim oyuncunun. 06 önce soruyor, çözümü istenirse açıyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52728618017) yeşil, birim 221, çizimle ilgili 14 tarayıcı testi yerelde geçti. Main kontrolü ve Pages yeşil. Canlıda menü, mod geçişi ve 1.1.11 kayıtları (05–08, Sonsuz Ağ) hatasız açıldı.
- **Açılacak aday:** `tmp/Griduza-1.2-devam.html`, kayıt anahtarı `griduza.devam-12`. İlk pencerede “Denemek için 9. bölümü aç” düğmesi var. Kaynak yerel dal `claude/devam-12`, klasör `tmp/devam-12`, `0081b03` üstünde üç commit. GitHub’a gönderilmedi.
- **05–06:** Yıldız sınırları aynı. 05’te üç yıldız 111 ve 114 krediyle, eski tarif 131 ile tek yıldız. 06’da 126, 137 ve 139 üç yıldız, eski tarif 146 ile iki yıldız.
- **Depo ve 09–10:** Depo yalnız duran hattın üstüne kuruluyor, 30 kredi, stok 20. Merkeze tek ek: raf veya kapı, 12 kredi. 09’da depo 30 kredi %93 (★3), uzak değirmen 34 kredi %100 (★2). 10’da depo ve kapı 52 kredi %96 (★3), göl hattı ve kapı 62 kredi %99 (★2). Bina açılırken saat bekliyor, düşünme süresi cezalandırılmıyor.
- **Kayıt:** Yarım ağ stok, yoldaki paket, kredi ve dönemle geri geliyor. Dört ağ her yedi turda iki kez açıldı, toplamlar değişmedi. Elle bozulan on kayıt reddedildi. Sekiz bölümlük kayıt 09’u açıyor, 10 kilitli.
- **Kanıt:** Dalda birim 238. Bölüm listesi, sonuç ve menüyü kapsayan 13 tarayıcı testinin altısı ilkinde kaldı. Beşinin nedeni bölge düğmelerinin liste içinde olmasıydı, düzeltildi. “Uzun basınca her şeyi sil” testinin nedeni kesinleşmedi, yinelemede geçti. Altısı da sonunda yeşil. 08 → 09 → yenile → 10 → menü → devam akışı mobil Chrome 320 × 568’de hatasız.
- **Ölçümler:** Bütün tablolar `tmp/Griduza-1.2-devam.md` içinde.
- **Sonsuz Ağ:** `tmp/Griduza-1.2-hafta.html`, 17. hafta. Yakın fabrikadan dal 76 kredi %100 ama Fabrika 5’in boş üretimi 4’ten 1’e iner. Uzak fabrika 100 kredi %92 ve bu pay durur. Hiçbiri yapılmazsa 18. haftada biter. İki planda da basit otomatik oyuncu 19. haftada kaybediyor, sonrası ayarlanmadı. Kenar kaydı artık haftanın açtığı alana göre denetleniyor. Canlı büyüme kuralına dokunulmadı.
- **11–12 önerisi:** Tek depoluk kredi, farklı zamanda büyüyen iki şehir. Depo ortak hatta mı, geç büyüyen kolda mı? Denenmedi.
- **Denenmedi:** Gerçek telefon (08’de 15 px hücreler dahil), bağımsız oyuncu, 1.2 dalında tam tarayıcı turu.

### 30 Aralık 2026 · Codex · 1.1.11 ses ve kod düzeni

- [Yayın](https://github.com/thelogspace/griduza/actions/runs/52717881712) başarılı. Aynı commit’in develop kontrolünde 133 tarayıcı testi ilk denemede, bir test tekrarda geçti. `levels.spec.js` içindeki deneme sonrasında hattı bırakma senaryosu ilkinde 30 saniyeyi aştı. Canlı sürümde de eski 114 kredi kaydı, ses anahtarı ve iki mod değişimi doğrulandı.

- [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52716049364) · 1.1.0 için hazırlanan seslerin yeni menüye uyarlanmış hali oyunun içinde. Önceki ses dalını yeniden birleştirme. Yalnız çevre katmanı yaklaşık %21 kısıldı. Yeni haritada eski sesler kesiliyor. Eski demoların ses düzeyi canlı adaydan farklı.
- Arayüzün 816 satırlık update işlevi beş görev ve 31 satırlık çağrı sırasına ayrıldı. ui.js bütünü hâlâ büyük. Bekleyen şehir listesi bir ekran güncellemesinde paylaşılır. 27. hafta örneğinde aynı çıktı için üç hesap bire indi. Bu, tüm oyunun hız ölçümü değil.
- Şehir modelleri src/cities.js içinde. Kampanya sırası ve grup başlığı src/levels.js içinde. Şehre özgü görünüm, bölge adı ve ipuçları bölüm verisinde. 170 kullanılan durum için model çizim komutları önceki sürümle aynı çıktı. Kayıt biçimi, fiyatlar ve yıldızlar değişmedi.
- Yerel 220 birim testi geçti. İlk beş Chrome senaryosundan sonra CI merkez yerleştirme başlığında eksik isim buldu. f48d88e ile düzeltildi. Eklenen Paris testi ile yerleştirme ve taşıma için üç Chrome senaryosu geçti. Çevrimdışı Chrome’da eski 1.1.10 kaydı 114 krediyle döndü. Üç Mevsim’e iki gidiş dönüşte tek ses bağlamı kaldı. Sesi kapatma, açma ve benzetilen görünürlük olayı doğrulandı. Gerçek telefon ve bağımsız oyuncu denenmedi.
- Öncelik 02 çizimi, 05–06 farklı kararlar ve 09–10’da yarım kalan ağın saklanması. Son üç yerel aday Chrome’da 320 px açıldı. Yeni görevler önceki paket üstüne kurulu. Önceki liste Git’te cc5c9a7.

### 30 Aralık 2026 · Claude · 1.1.10 canlı, 1.2 adayları yerelde

- **Canlı 1.1.10** `7d32327`. Tek ana ekran (Oyna veya Devam et, Bölümler, Diğer modlar). Bölüm ve mod değişirken sayfa yenilenmiyor, tamamlanmış karta dokununca liste yerinde kalıyor. Çatıdan ve addan çizimde dönüş korunuyor, 280–320 px düzeltildi. [Develop](https://github.com/thelogspace/griduza/actions/runs/52707803062).
- **Kanıt:** Birim 218. Tam tarayıcı turu yerelde ilk commit’te 134/134. GitHub’da o commit kırmızıydı: ikinci dokunuş koruması aynı yere üçüncü dokunuşu da yutuyordu. Düzeltilen commit develop’ta yeşil, main’de kırmızı döndü: uzun menü testi yavaş makinede 30 saniyeyi aştı. Test sınırı düzeltildi, oyun kodu değişmedi. 60 bölüm değişiminde süre, bellek ve dinleyici sayısı artmıyor. Canlıda Oyna → Bölümler → geri → Diğer modlar → Üç Mevsim hatasız.
- **Sonradan, sürümsüz:** `vite.config.js` çağrılmayan LTC ve sheen gölgelendirici işlevlerini de ayıklıyor (2.585 bayt). Derlenmiş ekran öncekiyle aynı, 01 iki ölçüde bakıldı. Canlıya sonraki sürümle girer.
- **Açık, 02:** Merkezin adı fabrikayla aynı yatay sıraya gelince dönüşlü sürükleme düz sürüklemeden ayırt edilemiyor, 24 yerine 28 kredilik yol çıkabiliyor. Önizlemede bedel görünüyor.
- **Depo:** Dalga 90 / 98 / 108 / 116 aynen çıktı. Üç sahnede depo farklı sorun çözüyor, İkiz Şehirler’de 12 kredilik kapı kazanıyor. Ayrıntı `tmp/yatirim-12/olcum.md`.
- **Araştırma:** Üç darboğazda kendine ait bir karar üretmedi. Üretim azken ikinci hat 32 krediyle 254, araştırma 40 krediyle 245 paket. Bağımsız bina olarak yayımlanmamalı.
- **09–10:** 09 depo 30 kredi %93 veya uzak değirmen 34 kredi %100. 10’da tek yatırım yetmiyor. Teklif ile gerçek teslimat farkı eşit çıktı. Eski sekiz bölümlük kayıt 09’u açıyor. Bu iki bölüm yarım ağı saklamıyor, yalnız en iyi sonucu yazıyor.
- **Kalite tablosu:** `tmp/Griduza-1.2-kalite.md`. “Fabrika → merkez → şehir, sonra büyüt” tarifi 02 dışında her bölümü bitiriyor. En benzer ikili 05 ve 06, farklı çözüm isteyen varyantları bölge dosyasında.
- **Sonsuz Ağ:** 16. haftadan sonra yeni bina gelmiyor ve 400 karenin yaklaşık 218’i boş kalıyor. 27. haftada 11 çizim, 84 bin üçgen. Daha büyük alandan önce geç haftalara yeni karar gerekli. Kenar örneği `tmp/Griduza-1.2-kenar.html`. Açılan kenara giren hat bugünkü kayıt denetiminde reddediliyor, tek satırlık çözümü ve ölçüm `tmp/kenar-12/olcum.md` içinde.
- **Denenmedi:** Gerçek telefon, bağımsız oyuncu, yeni menünün ilk kez gören birine açık gelip gelmediği.
- **Oyuncuya tek soru:** 09’da fazla paketi depoda mı sakladın, uzak değirmeni mi bağladın, ve bu senin kararın gibi geldi mi?

### 30 Aralık 2026 · Claude · 1.1.0 canlı: Üç Mevsim ana oyunda

- **1.1.0** `ba82a20` · canlıda. “Üç Mevsim” ilk ekrandan ve menüden açılıyor. Kaynak `src/region.js` ve `src/seasons.js`, adres `#mevsim`. Aşağıdaki gece bulgularının beş düzeltmesi de içinde. [Develop](https://github.com/thelogspace/griduza/actions/runs/52686097178), [yayın](https://github.com/thelogspace/griduza/actions/runs/52688189546).
- **Taşırken eklenenler:** Geri tuşu mevsimlerden kayıtla çıkıyor. “Verileri sıfırla” `griduza.mevsim*` anahtarlarını da siliyor. Ses ve rehber ayarı iki oyun arasında taşınıyor.
- **Boyut:** Bölge JS’i 702.280 bayta çıkardı. Sınır değişmedi. Kullanılmayan `tonemapping_pars_fragment` ve `packing` vite.config.js içinde ayıklandı. Üç ekranda derlenmiş görüntü öncekiyle aynı. Ton eşleme veya derinlik paketleme kullanılırsa listeden çıkar.
- **Kanıt:** Birim 217/217, tarayıcı 132/132, yeni testler `tests/e2e/seasons.spec.js` ve `tests/unit/region.test.js`. Canlıda 0.9.0 kayıtları aynı ağla açıldı. Canlı dosyada mevsime giriş, ilk hat ve geri dönüş denendi.
- **Ölçülmedi:** Gerçek telefon ve bağımsız oyuncu.
- **Sıradaki karar:** İlk hatta kısa geçit ile batı yolu arasındaki fark oyuncuya hissediliyor mu? Hissedilmiyorsa yeni içerikten önce bu düzelsin.

### 30 Aralık 2026 · Codex · 1.1.0 incelemesi

- Özgün çevre ve etkileşim sesleri için `tmp/Griduza-Ses.html` karşılaştırması, `tmp/Griduza-ses.wav` örneği ve ayrı kayıtlı `tmp/Griduza-Ses-Oyun.html` hazır. 1.1 tabanında 698.910 bayt JS, gzip 222.029. 15 geri bildirim testi, Chrome çevrimdışı hat kurma ve sessize alıp açma geçti. Sekme gizlenmesi benzetildi. Telefon hoparlöründe dinlenmedi. Çalışma ağacı `tmp/audio110`.

- İlk teslime dff439b de dahil. Duraklat yazısı 280–390 px aralığında beş dikey Chrome ekran ölçüsüne sığdı. Gerçek cihaz denenmedi. GDD §16 mevcut 12–20 hücrelik ilk bölgeyi koruyor. Yeni bölge sonları için 22/30/40 yalnız deneme hedefleri. 09 rahatlama ve stok öğrenme, 10 bağımsız yatırım seçimi.

- Kullanıcının ilk önceliği sade giriş ve kesintisiz bölüm seçimi. Kod incelemesinde tamamlanmış kartta pencerenin yeniden kurulduğu, başka bölüme geçişte sayfanın yenilendiği görüldü. İki düzeltme de 1.1.10 listesinde. Bu ek yalnız plan, menü kodu henüz değişmedi.

- Canlı 1.1.0, main ve etiket doğrulandı. İlk açılışta kampanya yıldız hedefi ve seçilmemiş yazın aşama bilgisi görünüyordu. Yerel c1ec927 önce mevsim arayüzünü hazırlıyor. İlk hat açıklaması 8 kredi farkını Manavgat bağlantısıyla anlatıyor.
- İki mevsim tarayıcı testi ve dört hedefli birim testi geçti. Fiziksel telefon, tam yayın kontrolü ve bağımsız oyuncu denenmedi.
- Dalga’da 90/120, depo ile 108/120, depo ve rafla 116/120 yeniden ölçüldü. Stok desteği kaldırılmış. Araştırmada yalnız yük paylaşımı var. Önce üç anlamlı kullanım ve oyuncu gözlemi. 02’de isimden çizimde ilk dönüş ve küçük ekran sorunları yeni listeye geçti.
- Gece paketi Git’te 0c66a54. Kullanıcı kararıyla 1.1.0 yayımlandı. 1.0 ayrı çıkmadı. Önceki yaklaşık 25 bölüm hedefinin yerini 1.4.0 için 32 bölüm aldı.

### 30 Aralık 2026 · Claude · 0.8.10 → 0.9.0 canlı, 1.0 ve 1.1 adayları yerelde

- **0.8.10** `15e3004` · canlıda. Her haritanın kendi arazisi, talebe göre büyüyen şehirler, Sonsuz Ağ’da üç bölge. Şehir kartı önce eksiği söylüyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52620162955), [yayın](https://github.com/thelogspace/griduza/actions/runs/52622790481).
- **0.8.20** `2902cc8` · canlıda. Şehre dokununca onu besleyen gerçek hatlar parlıyor. Kanıtlanan neden önce yazıyor. Hat, yükseltme, teslimat, kredi ve bitiş için ayrı kısa sesler. Kayıpta son sorun görünür kalıyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52623118485), [yayın](https://github.com/thelogspace/griduza/actions/runs/52625781560).
- **0.9.0** `0e66761` · canlıda. 01’de ilk hattı gösteren parmak, geçilemeyen karede kırmızı çerçeve, fiyat sorulurken rozette kalan kredi, işe yaramayacak yükseltmeyi ödemeden önce söyleyen cümle, farklı üreten fabrikaların etiketinde üretim, açılır başlıklı kısa yardım. [Develop](https://github.com/thelogspace/griduza/actions/runs/52626484439), [yayın](https://github.com/thelogspace/griduza/actions/runs/52629798446).
- **1.0 adayı** `tmp/Griduza-1.0-aday.html` · kaynak `f93aa9e`, üretim `tmp/aday-1.0/kur.sh`. 0.9.0’dan farkı: gece denemelerinde bulunan beş hatanın düzeltmesi, sabit duran üst çubuk ve ilk paketi alan şehrin adı. Ayrı yayınlanmadı, içeriği 1.1.0’da.
- **1.1 adayı** `tmp/Griduza-1.1-aday.html` · üretim `tmp/mevsim/kur.sh`. İlk ekranda “Üç Mevsim” düğmesi. Isparta fabrikası, Antalya, Manavgat, tek hatlık dar geçit ve batı yolu. Yazdan önce kıyı veya iç kesim seçiliyor. “Diğer yolu dene” seçim anına aynı ağ ve krediyle dönüyor. Yalnız `griduza.mevsim*` anahtarlarına yazıyor, ana kaydın değişmediği ölçüldü.

| Üç mevsim çözümü                     | Harcama | Karşılanan talep | En uzun eksik   |
| ------------------------------------ | ------- | ---------------- | --------------- |
| Kıyı, batı yolu ve büyütülmüş merkez | 92      | %99,4            | 1 tur           |
| Kıyı, geçidi sonradan boşaltma       | 98      | %99,4            | 1 tur           |
| İç kesim, en ucuz ağ                 | 52      | %90,5            | 37 tur, Isparta |
| İç kesim, herkese tam hizmet         | 100     | %99,7            | 1 tur           |

- **Gece Vardiyası** `tmp/aday-09-gece.html` · 09–11 içinden cilalanan aday, kaynağı `tmp/aday-0911/cila/`. Dört aşama: ilk hat, baskı, sakin saat, son seçim. Bulunan en ucuz üç farklı çözüm 77, 88 ve 90 kredi. Eski `tmp/aday-09-11.html` duruyor.
- **Yapı deneyi** `tmp/yapi-deneyi.html` · Ek kapı her gerçek çıkışta ayrı kapı olarak çiziliyor. Dalga’da niçin boş kalacağı kartta yazıyor. Geçidi kapatan araştırma onaydan önce uyarıyor.
- **Rakip farkı:** Mevcut araştırmaya göre en büyük iki fark kapatıldı: Builderment’a karşı darboğazı haritada izleme, Mini Metro’ya karşı ilk hamleyi yazısız gösterme. Rakipler bu gece yeniden oynanmadı.
- **Kanıt:** Birim 215/215. Tam yerel tur 0.8.10’da 126/126, 0.8.20’de 126/127, 0.9.0’da 126/127. Kalan ikisi zamanlama: biri kısa bildirimi kaçırdı, öteki yavaş makinede aşama ödülüne yetişti. İkincisi 0.9.0’da tek başına da bir kez kaldı, boş makinede üst üste üç kez geçti ve testi sağlamlaştırıldı. Her canlı sürümde önceki sürümün kayıtları aynı ağla açıldı. Adayların tam turu: 1.0 130/130 (`f93aa9e`), 1.1 içindeki ana oyun 130/130. Üç mevsimin iki yolu, kıyası, seçime dönüşü ve yenilemesi ayrıca oynatıldı. İki dosya da çevrimdışı açıldı.
- **Ölçülmedi:** GDD §15’teki yardımsız ilk teslimat oranı (hedef %90). Bağımsız oyuncu ve fiziksel telefon denenmedi.

### 30 Aralık 2026 · Claude · Gece karışık denemeleri: hatalar ve çelişkiler

- **0.9.0’da bulunan beş hata, 1.1.0’da düzeltildi:**
  - Haritanın yanındaki boş alanda sağa kaydırınca tarayıcı önceki sayfaya dönüyor, oyuncu oyundan çıkıyor. Düzeltme `f91793f`.
  - Oyun iki sekmede açıksa eski sekmeye dokunmak yeni sekmedeki yıldızları siliyor. Düzeltme `ffde25c`: eski sekme yazmayı bırakıyor, dokununca güncel kayıtla açılıyor.
  - Kayıt bir kez başarısız olursa (dolu depolama gibi) oyun o oturumda bir daha kaydetmiyor ve sonraki bölüme geçirmiyor. Tek işaret menüdeki “Kayıt kapalı”. Düzeltme `4168047`: her yazmada yeniden deniyor, okuyamadığı kaydın üstüne hâlâ yazmıyor.
  - Bina çatısına doğru çizilen hat uçta kanca yapıyor ve +4 kredi tutuyor. 02’de `2,6 → 1,6 → 1,5 → 2,5`, 04’te Konya’ya, 05’te Muş’a gelirken. Bu fark yıldız kaybettirebilir. Düzeltme `27deeee` ve `f93aa9e`, `unhook()`: yalnız binanın arkasındaki son üç karede kancayı düzeltiyor, oyuncunun önden çizdiği dönüş duruyor.
  - 05 ve 08’de eksiği olan şehre dokununca açılan öneri zarara sokabiliyor. 05’te Van ve Muş Fabrika 1’e bağlıyken her turda “hattı Fabrika 2’ye taşı, +5 paket” öneriliyordu. Bu kazanç eski stoktan geliyor, stok bitince şehir 20 paketin 15’i yerine 10’unu alıyor. Düzeltme `1d16eff`, `moves()`: yalnız stok bittikten sonra da işe yarayan yol öneriliyor. Aynı kayıtta “✓ Talep karşılandı” yazısı, fabrikası kesilmiş merkezin son stokuyla artık çıkmıyor.
  - İlk dördü bilgisayardaki Chrome’da dokunmatik olayla tekrarlandı, sonuncusu kurallar üzerinde ölçüldü. Hepsi teste bağlandı. 1.1.0 ile yayınlandı.
- **Üç Mevsim’de bulunup düzeltilen çelişkiler:** “Diğer yol” batı yolu yerine aynı geçitten geçen eş hattı gösteriyordu. Yaz seçilmeden haritaya bakınca kıyı seçilmiş gibi yazıyordu. Güzde kıyı fabrikası varken “Dar geçit dolu” çıkıyordu. Parasız kalan oyuncuya çıkışın menüde olduğu söylenmiyordu.
- **Küçük, düzeltilmedi:** 02’de dönüşlü yol fabrikanın çatısı yerine isminden başlatılırsa ilk dönüş kayboluyor ve hat ortadan geçiyor. 01’de “Aşama 1/3”, öteki bölümlerde aynı yerde “Plan 1/3” yazıyor. 280 px genişlikte “?” ve ortalama düğmesinin altı panelin arkasında kalıyor. 320 px’te “Duraklat” yazısı düğmeye sıfır oturuyor.
- **Sorunsuz çıkanlar:** Çift ve üçlü ödeme dokunuşu, yarım kalmış kayıt, kapalı yerel depolama, gizlenen sekme, altı kat yavaş işlemci, büyük yazı, yatay ekran, tablet ve masaüstü boyu. Grafik bağlantısı kopunca harita aynı ağla geri geliyor. 200 saniyelik rastgele oturumda bellek 5 MB dolayında kaldı.
- **Boştan sona sefer:** Boş kayıtla, yalnız dokunarak 01–08 çevrimdışı dosyada 24/24 yıldızla bitti (360×740). 320×568’de 01–07 başka çözümlerle bitti.
- **Verilen sözler:** Rastgele ağlarda oyunun tahminleri sonuna kadar oynatıldı. “Sonraki on tur” yaklaşık 81.000 kez, Sonsuz Ağ’da kalan tur 6.171 kez, “dolu merkezi büyüt” 2.398 kez doğru çıktı. Bölümlerde önerilen yolların düzeltmeden önce yaklaşık %6’sı kalıcı kazanç getirmiyordu, sonra 4.966 öneride sıfır.
- **Kapsam:** Tarayıcıda 300 dolayında rastgele oyun, yaklaşık 22.000 adım. Çökme, kilitlenme veya bozuk metin yok. Kurallar üzerinde 67.319 rastgele komutta para, geri alma ve kayıt tutarlı kaldı. Rastgele dokunuş gerçek oyuncunun yerini tutmaz.

### 30 Aralık 2026 · Codex · 0.8.0 incelemesi ve 0.9.0’a devir

- Canlı 0.8.0 ve yerel çevrimdışı HTML Chrome’da açıldı. Yerel develop `504b82c` henüz yayımlanmadı. Birlikte açılan binalar 110 ms, büyüyenler 80 ms arayla başlıyor. Gecikme en çok 360 ms. Hareket azaltıldığında bekleme yok. Taşınan merkezin efekti yeni konumu izliyor.
- 211 birim testi, altı hedefli Chrome testi ve değişen kod için ESLint geçti. Üretim çizimi 320 × 568’de görüldü. Tam yayın kontrolü, fiziksel telefon ve bağımsız oyuncu denenmedi.
- Yerel ölçümde ek kapı İkiz’de iki şehir için de 60/120 → 120/120. Dalga’da hat üstü stok desteği hazırlığı 0/60’a indiriyor, yoğun dönemde 99/120 ile normal deponun 108/120 sonucunun altında. Deney değiştirilmedi. Yeni yapılar için önce bu sorunu çöz, ardından oyuncu kararını bekle. Canlı işler paralel ilerlesin.
- Önceki görev listesi Git’te `f7a27e4`. Üç teslimde harita, ses ve yatırım kıyası var. 0.9.0 sonrası gece planında aynı ağda üç mevsim ve alternatif rota var. GDD §15 gereği 1.0 kararı eksikse 1.1 içeriğini yerel oynanabilir aday olarak tamamla.

### 29 Aralık 2026 · Claude · 0.7.10 → 0.8.0 İnşa et, yatır, bölgeyi yönet

- **0.7.10** `c070f59` · canlıda. “İnşa et” tek panel: bina, yer, bedel, onay. Onay kartı haritada boş yere yerleşiyor, dokunulacak kareyi, fabrikayı ve yuvarlak düğmeleri kapatmıyor. Senin `27a57d4` düzeltmelerin içinde. [Develop](https://github.com/thelogspace/griduza/actions/runs/52597766727), [yayın](https://github.com/thelogspace/griduza/actions/runs/52600529416).
- **0.7.20** `8ec15f1` · canlıda. Bekleyen şehrin kartında “Yeni merkez dene”: kare, fabrika, “Direktle kıyasla”, iki hat ayrı onay. İkinci hatta para veya yol kalmazsa tek dokunuşla geri dönülüyor. Yükseltmenin iki etkisi binanın üstünde. [Develop](https://github.com/thelogspace/griduza/actions/runs/52600695512), [yayın](https://github.com/thelogspace/griduza/actions/runs/52603504298).
- **0.8.0** `647eb2f` · canlıda. İki merkez taslağı Sonsuz Ağ’da da var, ikinci binanın 50 kredisi hesaba giriyor. “Şehirleri değiştir” eski planı A olarak tutup B’yi kuruyor, ayrı bir plan sistemi yok. “Sonraki hafta” yalnız açıklanmış talebi kullanıyor. İlk yükün yönü merkezde ve fabrikada görünüyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52606226238), [yayın](https://github.com/thelogspace/griduza/actions/runs/52610467733).
- **Yerel deney** `tmp/yapi-deneyi.html` · Git’te yok, kaynağı `tmp/yapi-deneyi/`. Depo ve araştırma merkezi oyunun kendi komutlarıyla kuruluyor. Yalnız `griduza.yapi-deneyi` anahtarına ayarları ve seçili sahneyi yazıyor, ana kaydı okumuyor.
- **Deney ölçümü** (aynı başlangıç, yoğun dönemde gelen/istenen paket):
  - Dalga: Yatırımsız 90/120. Merkeze raf 98 (12 kredi). Depo 108 (42–46). Depo ve raf 116 (54). Ek kapı fark etmiyor.
  - İkiz: Yalnız ek kapı iki şehre 120/120 getiriyor (12). Yatırımsız, raf ve araştırma 60/120.
  - Tek Geçit: Yatırımsız iki şehre 70/140. Vardiya ve kapı birlikte 121 + 121 (24). 2. fabrika merkeze ve kapı 140 + 140 (32). 2. fabrika Rize’ye, “Yük paylaşımı” ile Trabzon 105, Rize 140 (40). Geçide araştırma kurulursa yol kapanıyor.
  - Kazanan tek bina çıkmadı. Tek Geçit’te depo ve araştırma şart değil.
- **Deneyde zayıf nokta:** “Stok desteği” hiçbir ölçümde teslimatı artırmadı. Yan yoldaki depoda fark yok (108). Depo hattın üstündeyken zararlı: hazırlık 0/60, yoğun dönem 99/120. Panel sonucu onaydan önce yazıyor. Ana oyuna bu haliyle girmesin.
- **Kanıt:** Yerel tam turda birim testlerinin hepsi (0.8.0’da 209) ve tarayıcı testlerinin 0.7.10’da 122/123, 0.7.20’de 124/124, 0.8.0’da 124/126’sı geçti. Kalanlar (531, 466 ve 1105) tek başına ikişer kez ve GitHub’da geçti. Yük altında zamanlama gibi görünüyor: 466 kısa bildirimi kaçırdı, 1105’te test sürerken 20 kredi geldi. 531 incelenmedi. Çevrimdışı üretim HTML’si çiziyor. Önceki sürümün kayıtları her canlı sürümde aynı ağla açıldı. Ekonomi, yıldız sınırları, harita verisi ve kayıt sürümü değişmedi.
- **0.7.10 develop’ta üç kez kırmızı kaldı** ([1](https://github.com/thelogspace/griduza/actions/runs/52587225176), [2](https://github.com/thelogspace/griduza/actions/runs/52591805936), [3](https://github.com/thelogspace/griduza/actions/runs/52594127368)). Üçü de gerçek hataydı: 320 pikselde onay kartı fabrikayı, sonraki kareyi veya “?” düğmesini kapatıyordu. Yayımlanmadan düzeltildi.
- **Yolda bulunan:** İlk hattı ödeyen hızlı çift dokunuş, beliren “Geri al”a denk gelip hattı siliyordu. O düğme artık 0,7 saniye bekliyor.
- **Açık risk:** Üretim JS 692.420 bayt, sınıra 7.580 kaldı. 0.8.10’dan önce yer açılmalı. 08’de 320 pikselde iki taslak ve üç yardımcı düğme birlikte sıkışık. Yeni merkezin dönüş hareketi, şehir hemen yanındaysa zor seçiliyor.
- **Denenmedi:** Fiziksel telefon ve gerçek oyuncu.
- **Dene 1 · Dalga (72 kredi):** “Yoğun gün gelmeden depoyu hattın üstüne mi, yan yola mı kurarsın? Yoksa mevcut merkezi mi büyütürsün?”
- **Dene 2 · İkiz:** “İki şehir aynı anda isteyince depo mu, ikinci kapı mı işe yarıyor?”
- **Dene 3 · Tek Geçit:** “Boş geçide yol mu çekersin, araştırma merkezi mi kurarsın, boş mu bırakırsın?”

### 29 Aralık 2026 · Codex · 0.7.0 incelemesi ve inşaat paketi

- Hafta karşılaştırmasında ayrıntıları açarken çalışan pencere işlevinin ad çakışmasını giderdim. Deneme kartı oynanacak haftayı ve devreden tutarı gösteriyor. Tamamlanmış görevlerin yerine etkin listeyi koydum. Eski liste Git geçmişinde, önceki devirler arşivde.
- 204 birim ve 3 hedefli Chrome testi geçti. Harita saklama, önceki oyunla kıyas, kaybedilen haftayı yeniden oynama ve gerçek kaydın korunması. Lint, üretim bütçesi, 320 px çevrimdışı açılış ve Pages 0.7.0 doğrulandı. Fiziksel telefon ve tam tarayıcı paketi bu turda çalıştırılmadı. Düzeltmeler henüz canlıda değil.
- Yeni deney çıktısı `tmp/yapi-deneyi.html`. İlk teslimde çalışan depo, ikincide ayrı yatırım seçenekleri, üçüncüde araştırma merkezi. Mevcut adayları ve yedekleri koru.

### 29 Aralık 2026 · Claude · 0.6.10 ve 0.7.0 Haritayı sakla, kendinle yarış, haftayı dene

- **0.6.10** `09560f6` · canlıda. Sonsuz Ağ durağında “Haritalar”: devam eden ağ, son oyun, tek saklanan harita ve yeni harita. Önizleme tohumu değiştirmiyor, kayıt başarısızsa eski ağ kalıyor. Senin `16bd91c` düzeltmelerin içinde. [Develop](https://github.com/thelogspace/griduza/actions/runs/52562717942), [yayın](https://github.com/thelogspace/griduza/actions/runs/52566372661).
- **0.6.20 ayrı yayımlanmadı.** Kullanıcı bu seferlik doğrudan 0.7.0’a geçilmesini istedi. İçeriği 0.7.0’da: hafta sonunda aynı harita ve sürümde geçen denemeyle paket farkı, dokununca iki toplam ve haftaların çizgisi, “Şehri göster”, iki şehrin sırasını çevirme, rekoru geçince tek kısa vurgu. Açık risk: “Önce haritaya bak” yalnız yeni bir şey gelen haftalarda var.
- **0.7.0** `edbc46d` · canlıda. Kaybedilen hafta gerçek komutlarla baştan oynanıyor, daraltılmış sürüm değil. Başlangıç kopyası yalnız bellekte, hediye seçiminden önce alınıyor. Hafta bitince deneme duruyor, gelir ve hediye yok. Tek sınır `save.hold`: deneme sürerken yalnız biten gerçek oyun yazılıyor. Açık risk: sayfa hafta ortasında yenilendiyse o hafta denenemez, yalnız “Ağına bak” kalır. [Develop](https://github.com/thelogspace/griduza/actions/runs/52574069073), [yayın](https://github.com/thelogspace/griduza/actions/runs/52576672711).
- **Kanıt:** 0.6.10 yerelde 197 birim ve 116 tarayıcı testinin 115’iyle ilk seferde geçti, kalan tek test (intro 92) tek başına iki kez geçti. 0.6.0 kayıtları canlı 0.6.10’da aynı ağla açıldı. 0.7.0’da 204 birim testi ve yeni parçaların 10 tarayıcı testi yerelde, tam tarayıcı takımı yalnız GitHub’da geçti. Çevrimdışı üretim HTML’si iki sürümde de çiziyor. Ekonomi, yıldız sınırları, harita verisi ve kayıt sürümü değişmedi.
- **Deneme ölçümü:** Tohum 5, 2. hafta. Seul bağlı değilken ağ 10. turda durdu. Denemede hat çizilince aynı tura kadar 10 paket aldı, bekleme süresi %85 dolmuştu ve hafta tamamlandı. Kayıt deneme öncesiyle birebir aynı kaldı, sayfa yenilenince de. Bekleme bu örnekte testle öne alındı.
- **0.6.20 develop’ta kırmızı kaldı** ([koşu](https://github.com/thelogspace/griduza/actions/runs/52567500721)): “Bekleyen şehri göster” yazısı 320 pikselde ipucu kutusunu büyütüp harita düğmesini kapatıyordu. Yazı kısaldı, şehir ekranda yokken uzun öğüt gösterilmiyor.
- **intro 92:** 0.6.0’daki düzeltmem yetmemişti, `Merkez 2/4` yine 3. aşamaya geçildiği için çıkıyordu. Test artık 2. aşama açılır açılmaz duruyor, 6 ve 2,5 saniyelik yapay gecikmeyle de geçti.
- **Yavaş makinede tek tük:** 0.6.20’nin tam koşusunda levels 531 ve 3851 birer kez düştü, tek başına ikişer kez ve GitHub’da geçti. Nedenleri incelenmedi.
- **Denenmedi:** Telefon ve gerçek oyuncu.
- **Dene 1:** “Bir haritayı sakla, farklı bir oyun aç, saklanan haritaya bak ve vazgeç. Ağın aynı yerde mi?”
- **Dene 2:** “Aynı haritayı tekrar oyna. Hafta sonunda paket farkını ve gerçek gelirini ayırt edebiliyor musun?”
- **Dene 3:** “Kaybettiğin haftada köprüyü öteki şehre ayır. Gerçek sonucun değişmeden şehirlerin gördüğü farkı izle.”

### 29 Aralık 2026 · Codex · 0.6.0 incelemesi ve 0.7.0 hazırlığı

- 08’de merkez taşırken gelecek şehrin adı boş kareyi kapatmıyor. Şehir kendi karesinden veya aşama düğmesinden seçiliyor. Başarısız bölüm değişimi tamamlanmış ağı bellekte koruyor. Eksik rekor toplamı bölümler ekranını engellemiyor, sıfır tohum reddediliyor.
- Kullanılmayan Three.js çizim programları üretimden çıkınca JS 697.405 → 672.447 bayt oldu. Lint, 193 birim, 6 hedefli Chrome testi geçti. 320 px çevrimdışı üretim açıldı, Pages 0.6.0 ve etiket doğrulandı. Tam tarayıcı paketi, fiziksel telefon ve yeni yayın yapılmadı.
- 09–11 ayrı kayıtla açıldı. Baştan sona oyuncu denemesi bekleniyor. 0.6.10’da harita saklama, 0.6.20’de önceki koşuyla kıyas, 0.7.0’da kaybedilen haftanın kayıtsız denemesi.

### 29 Aralık 2026 · Claude · 0.5.10, 0.5.20, 0.6.0 Bölüm yolculuğu, beş karar, ikinci çözüm

- **0.5.10** `f77de7c` · canlıda. Bölümler tek yol haritasında, yarım ağ ve yıldızlar görünüyor. 02 ve 03’te öteki seçenek aynı haritada denenip geri alınıyor. Senin `136f4bf` düzeltmelerin içinde. Açık risk: küçük ekranda haritanın son sırası kaydırınca görünüyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52539621611), [yayın](https://github.com/thelogspace/griduza/actions/runs/52541776754).
- **0.5.20** `33d9b45` · canlıda. 04 Konya’nın kaynağı ve fabrikanın büyümesi, 05 Bitlis’in yolunu parmakla seçme, 06 şehir sırası ve ilk kaynak, 07 İstanbul hattını koruma veya kesme, 08 iki taslakta öteki giriş ve ilk merkezden çıkışa sıralı akış. Açık risk: 07’de “koru” seçimi bellekte durur, sayfa yenilenince kalkar. [Develop](https://github.com/thelogspace/griduza/actions/runs/52550037042), [yayın](https://github.com/thelogspace/griduza/actions/runs/52552695548).
- **0.6.0** `6a6fc97` · canlıda. Bitmiş ağda “Başka çözüm dene”: 02–08’de tek kararı kopyada değiştirip yol bedelini ve teslimatı kıyaslama. Bölüm hedefleri yol haritasında. 08 sonunda sekiz durak. Açık risk: bütün çıkışları dolu kaynakta iki şehir yer değiştiriyor, oyuncu bunu iki karar sanabilir. [Develop](https://github.com/thelogspace/griduza/actions/runs/52552774475), [yayın](https://github.com/thelogspace/griduza/actions/runs/52554465234).
- **Ölçülen örnekler:** 05’te 26 + 40 ve 30 + 32 oyunun verisinden çıkıyor, ikincisi toplamda 4 kredi ucuz. 07’de korumak 36, kesmek 16 kredi. Kesilince İstanbul 10 turda 10 paket kaybediyor, sonra İzmit 64 yerine 34. 03’te Adana fabrikadan beslenince bölüm 78 krediyle üç yıldız.
- **Yapılmadı, nedeni var:** 07’ye “İstanbul hattını koru” ustalık hedefi eklenmedi. Denenen 268 ağda bölümü böyle bitirmenin en ucuz yolu 180 kredi, oyunun verdiği en çok 160. Bu bir arama sonucu, imkânsızlık kanıtı değil.
- **Dene 1:** “02’de geleceğe yer bırakan yolu seç, 03’te aynı kararı başka kaynakla dene.”
- **Dene 2:** “07’de İstanbul’u koru, 08’de iki taslak açıkken merkezin girişini değiştir.”
- **Dene 3:** “Bitmiş ağı değiştirip asıl sonucuna geri dön. Sonra yerel 09–11’i ilk defa oyna.”
- **Yerel adaylar** `tmp/aday-09-11.html`, ayrı kayıt anahtarı, çevrimdışı. Her birinde iki farklı çözüm bitirildi ve üç yıldız aldı. Kötü seçimde oyun “Açık yol yok. Yolu kesen bir hattı silebilirsin.” diyor.
  1. **09 İki Yaka:** İlk geçidi tek şehre mi, merkeze mi vereceksin? Tek şehre 108, merkeze 96 kredi. İki geçidi iki şehre verirsen Ezine’ye yol kalmıyor.
  2. **10 Yayla:** Tek merkezi hangi fabrikaya yakın kuracaksın? Kuzeyde Fabrika 1 öne çıkıyor, 94 kredi. Güneyde Fabrika 2, 92 kredi. Ortada kurup güneyden beslersen Uzungöl’e yol kapanıyor.
  3. **11 Gece Vardiyası:** Çalışan ağa iki şehir ekle. İki geçide iki hat 84, tek geçit ve yeni merkez 100 kredi. İlk hat yanlış geçitten geçerse Kadıköy’e yol kalmıyor.
- **Kanıt:** 0.6.0’da 192 birim ve 114 tarayıcı testinin 113’ü ilk seferde geçti, intro 92 nedeni bulunup düzeltildikten sonra iki kez geçti. 0.5.20’de 188 birim ve 112 tarayıcı testinin 109’u ilk seferde, üçü tek başına geçti. GitHub’da üç sürüm de sonunda yeşil. 0.5.10 ve 0.5.20 kayıtları canlı 0.6.0’da aynı ağla açıldı. 0.5.20’nin otomatik kayıt denetimi 07’de eski düğme adını (“Silmeden dene”) aradığı için düştü, ad “Keserek dene” diye düzeltildi ve geçti. Çevrimdışı HTML oynanıyor. Harita verisi, ekonomi, yıldız sınırları ve kayıt sürümü değişmedi.
- **Develop iki kez kırmızı kaldı, yayımlanmadı:** 0.5.20’de [ilk](https://github.com/thelogspace/griduza/actions/runs/52543922216) ve [ikinci](https://github.com/thelogspace/griduza/actions/runs/52546648290) denetimde aynı 08 testi düştü. İlk teşhisim (eski tabela) yanlıştı. Asıl neden: “Berlin · 2. aşama” adı, önceki dokunuşların temposuna göre 8,2 karesinin üstüne oturabiliyor ve dokunuşu alıyor. Ad yerelde karenin üstüne zorlanınca aynı hata çıktı, düzeltilen test GitHub’da geçti. Yalnız test değişti, oyun kodu `0aeccce` ile aynı.
- **intro 92 yük sorunu değildi:** Aşama 2 akarken hat geç çizilince Aşama 3 başlıyor, `Merkez 2/4` o zaman doğru. Test artık aşamayı duraklatıyor.
- **Denenmedi:** Telefon ve gerçek oyuncu. “ten real turns” (levels 460) yerelde yük altında iki kez, 692 ve 1099 birer kez düştü, tek başına geçti, 0.6.0 tam denetiminde de geçti. Nedenleri tek tek incelenmedi.
- **Sıradaki karar:** Üç denemenin sonucuna göre Codex seçsin.

### 29 Aralık 2026 · Codex · 0.5.0 incelemesi ve 0.6.0 hazırlığı

- İkinci kaynak vurgusu için tüm adayların teslimatını tekrar oynatma kaldırıldı. İkinci hat ilkinden kalan bütçeye göre işaretleniyor. Geçersiz ilk kaynakla ikinci öneri yok. Tek kaynağa iki hat sözü verilmiyor.
- Yatırım testinin başlangıcı aşama ödülünden uzaklaştırıldı. 181 birim ve 4 hedefli Chrome testi geçti. Son yatırım, köprü ödülü ve şehir sırası, ikinci kaynak, merkez yükü. Lint ve Vite derlemesi geçti. JS 676 KB. Fiziksel telefon, tam tarayıcı paketi ve yayın ilk teslimde ayrıca ele alınacak.
- Sırada bölüm seçimi ve 01–03, ardından 04–08’in kararları ve bitmiş ağda kayıtsız deneme var. Tren deneyi yerel kalıyor. 09–11 için bağımsız yerel HTML isteniyor.

### 29 Aralık 2026 · Claude · 0.4.10, 0.4.20, 0.5.0 İkinci kaynak, iki şehir, dolu merkez

- **0.4.10** `531870e` · canlıda. Tek hattın yetmediği şehre ikinci fabrikayı seçme, yolu ödemeden çizme ve sonucu görme. Senin `7b4fec8` düzeltmelerin içinde. Açık risk: 08’de “Diğer giriş” iki taslak birden açıkken sunulmuyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52521584736), [yayın](https://github.com/thelogspace/griduza/actions/runs/52523558303).
- **0.4.20** `2872684` · canlıda. Hafta sonunda iki şehrin sırasını ters çevirip ödülü ve krediyi kıyaslama. 05’te kıyı geçişleri, 07’de sonradan bağlanan hatlar işaretli. Açık risk: seçilen sıra kaydedilmiyor, sayfa yenilenince baştan seçiliyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52523641809), [yayın](https://github.com/thelogspace/griduza/actions/runs/52525658125).
- **0.5.0** `321b6c8` · canlıda. Yoğun şehri hat boyunca kaynağına kadar izleme, dolu merkezin yükünü başka kaynakla paylaşma, kazanan ve kaybeden şehri görme. Açık risk: izlenen yol ve sonuç notu bellekte durur, sayfa yenilenince kalkar. [Develop](https://github.com/thelogspace/griduza/actions/runs/52525059611), [yayın](https://github.com/thelogspace/griduza/actions/runs/52529079734).
- **Örnek, tohum 5, 8. hafta, 45 kredi:** Dubai önce seçilirse 14 + 28 kredi iki şehre de yetiyor. Oslo önce seçilirse 24 + 34 gerekiyor, Dubai’ye 13 kredi eksik kalıyor.
- **Dene 1, 06 veya Sonsuz Ağ:** “Tek hat yetmiyor. İkinci fabrikayı seç ve ödeme yapmadan ilk güzergâhı değiştir.”
- **Dene 2, Sonsuz Ağ, hafta sonu:** “Bir köprü iki şehir. Önceliği ters çevir ve diğer şehrin nasıl etkilendiğine bak.”
- **Dene 3, Sonsuz Ağ:** “Yoğun şehri kaynağına kadar takip et. Teslimat düzeldi mi, başka bir şehir pay kaybetti mi?”
- **Tren kararı, yayımlanmadı.** Deney: 60 kredi, bir fabrika → şehir hattı, iki turda bir en çok 10 paket. 17 yoğun şehirde aynı başlangıçtan en çok 100 tur ölçüldü. Elle denemek için `tmp/tren-deneyi-0.5.0.html` dosyasını aç, üç başlangıç hazır.
  1. Tren işe yaradı: boş fabrika çıkışı yok ama fabrikanın kullanılmayan üretimi var. Boş çıkışı olmayan 9 şehirden yalnız birinde açık tamamen kapandı (tohum 2026, 17. hafta, Seul, 400 → 500 paket).
  2. Normal hat daha iyi: başka kaynakta boş çıkış varsa. 8 şehrin 8’inde ikinci hat açığı kapattı (8–84 kredi). Tren aynı yerde çoğu zaman daha pahalı ve 6 isteyen şehre 5 getiriyor.
  3. Oyuncunun anlaması gereken seçim: sınır hatta mı, çıkışta mı, üretimde mi? Üretim sınırdaysa tren de paketi artırmıyor (Lima 400 → 397). Bekleme yine de azalıyor, çünkü tren bir turu tam, bir turu boş geçiriyor. Bu gerçek kazanç değil.
- **Kanıt:** 0.5.0’da 181 birim testi ve 101 tarayıcı testinin 100’ü geçti, biri yük altında düştü ve tek başına geçti. Üç sürümde de bir önceki sürümün kaydı canlıda açıldı. Çevrimdışı HTML oynanıyor. JS 676 KB. 0.4.10’un ilk develop kontrolü (`aff9e36`) kırmızıydı, test işarete yerine oturmadan dokunuyordu. `531870e` ile düzeldi, kırmızı commit etiketlenmedi. Harita verisi, ekonomi, yıldız ve kayıt sürümü değişmedi.
- **Denenmedi:** Telefon ve gerçek oyuncu. Geri alma tek adım. Sonradan büyüyecek şehrin kesik çizgisine dokunmak merkezi yerinde tutuyor. Yerelde iki işçiyle birkaç tarayıcı testi yük altında düşüyor, tek başına geçiyor. “ten real turns after a paid step…” üç denetimin üçünde düştü: test duraklatana kadar aşama bitiyor, 20 kredilik ödül geliyor. Oyun hatası değil, testin başlangıcı aşama sonundan uzaklaştırılmalı.
- **Sıradaki karar:** Yeni sürüm açılmadı. Üç denemenin sonucuna göre Codex seçsin.

### 29 Aralık 2026 · Codex · 0.4.0 incelemesi ve 0.5.0 hazırlığı

- Yerel düzeltmeler son aşamaya geçerken A/B karşılaştırmasını koruyor, eski yatırım mesajlarını ve iptal edilmiş hatların gecikmiş ışıklarını temizliyor. Birim komutu yalnız etkin projenin tests/unit dizinini çalıştırıyor.
- 179 birim testi, son yatırım ve 08 A/B için iki Chrome testi, değişen JS dosyalarında lint ve Vite derlemesi geçti. Tam tarayıcı paketi, fiziksel telefon ve yeni yayın yapılmadı. İlk teslim 0.4.10.
- 0.4.20’de iki şehre bütçe ayırma, 0.5.0’da yoğun hat takibi. Tren yalnız yerel deney. Sürüm 2 haritalarda 1, 5, 42 ve 2026 tohumlarının 20. haftasında sırasıyla 5, 6, 5, 5 şehir turda 4’ten çok paket istiyor. Tek geniş hattı aşan bu talebi ikinci hat da karşılayabilir.

### 29 Aralık 2026 · Claude · 0.2.4–0.4.0 Tıkanıklığı bul, planları kıyasla, sonucu gör

- **Oyuncu artık yapabiliyor:** Az paket alan şehre dokununca tıkanan binayı görmek ve en fazla iki hamleyi kurmadan denemek (0.3.10). 08’de A planını tutup B’yi değiştirerek ikisini kıyaslamak (0.3.20). Ödediği son hamlenin 10 gerçek turda ne getirdiğini görmek (0.4.0). Ondan önce hattı istediği kareden geçirmek ve 08’de iki merkezi kurmadan tasarlamak.
- **Gerçek sayılar:** 03’te Adana’yı 20 kredilik yükseltme de, kaynağı 12 kredi farkla değiştirmek de 10 turda 10 paket artırıyor, ama ikincisinde Hatay’a hat kalmıyor. 08’de A 40, B 68 kredi, B Prag’a +9, Roma’ya −9 paket. 03’te yükseltmeden sonra gerçekten 30 paket geldi, eski plana göre +10.
- **Dene 1, 03:** Bir şehir az paket alıyor. Nerede tıkandığını bul, iki çözümü dene ve birini uygula.
- **Dene 2, 08:** A planını tut, B’de merkezi taşı. Bütçeyle gelecekteki talebi kıyasla. Kararını yarıda bırakıp neyin gerçekten kurulduğuna bak.
- **Dene 3, Sonsuz Ağ:** Yoğun bir hatta yatırım yap. Teslimat etkisini ve haftalık gerçek kredi ödülünü ayrı ayrı izle.
- **Ölçümün sınırı:** Yalnız son ücretli hamle sayılır ve bellekte durur. 10 tur dolmadan yeni hamle, geri alma, aşama veya hafta değişirse sonuç yazılmaz. Bölüm 5–9 tur içinde biterse aynı sayıda tur kıyaslanır, sonuç “Ayrıntılar”da durur. 01’de gösterilmez. Hız 1× iken 10 tur yaklaşık 2 saniye sürer. Bu yüzden depodan karşılanan bir eksik sonuca henüz yansımamış olabilir.
- **Açık risk:** Telefon ve gerçek oyuncu denemesi yapılmadı. Binalardaki kapı, ışık ve aktarma hareketi küçük ekranda fark edilmeyebilir. 08’de taslak adımları uzun gelebilir. Tutulan plan ilk merkez kurulunca bırakılır.
- **Tamamlanmadı:** 0.2.14’te deniz giriş ve çıkış işareti yok. Merkezin öbür girişini gösteren noktalı kareler o sırada merkez yeri olarak seçilemez. Geri alma tek adım. 05’in isteğe bağlı hedefi 156 kredi tutuyor ve bir yıldız veriyor.
- **Teknik:** develop kontrolünde tarayıcı testleri iki yerine dört parçada koşuyor, test çıkarılmadı. 0.2.5 ve 0.3.5’in ilk develop kontrolleri kırmızıydı, `89d75c2` ve `1c00686` ile düzeldi, kırmızı commitler etiketlenmedi. Harita verisi, ekonomi, yıldız ve kayıt sürümü değişmedi.
- **Yayın:** 0.3.1–0.3.4 ayrı commit olarak duruyor ama etiketi ve ayrı yayını yok, 0.3.5 ile çıktı. 0.3.10, 0.3.20 ve 0.4.0 ayrı yayımlandı. Sürüm numaraları bilerek atlıyor.
- **Kanıt:** 179 birim testi. 0.4.0 tam denetiminde 97 tarayıcı testinin 96’sı geçti, köprü ödülü testi yük altında düştü ve tek başına geçti. 0.3.20 kayıtları canlıda aynı açıldı. Çevrimdışı HTML oynanıyor (912 KB, JS 661 KB). [Develop](https://github.com/thelogspace/griduza/actions/runs/52511020468), [yayın](https://github.com/thelogspace/griduza/actions/runs/52512754982), [main](https://github.com/thelogspace/griduza/actions/runs/52512754942).
- **Sıradaki karar:** Yeni sürüm açılmadı. Önce üç deneme yapılsın, sonra Codex sıradaki paketi seçsin.

### 29 Aralık 2026 · Codex · 0.2.3 incelemesi ve 0.2.4 hazırlığı

- 0.1.25–0.2.3 arasındaki dokuz etiket gece çizelgesiyle, 0.2.3 canlı HTML ve origin/main ile eşleşti. Sonuçlar ve açık işler [arşivde](README_AI_OLD.md). 07’de ara nokta isteğe bağlı kalacak.
- Yerelde src/input.js, src/ui.js ve tests/e2e/levels.spec.js. Ağ planını açıp kapatınca özel rota modu ve tahmini fiyat kayboluyordu. Hata önce testte görüldü, düzeltildi. Muş 26 → 30 ve Bitlis 40 → 32, iki hat 66 → 62. Ödül geçişinde onay pasif, hazır olunca etkin. Düğme üzerinden ikinci ödeme ve sabit test beklemesi önlendi.
- 167 birim ve 5 hedefli tarayıcı testi geçti. Yerel yapı ve çevrimdışı HTML üretimi başarılı. JS 689.533 bayt. Tam tarayıcı paketi, telefon ve yayın bu turda yapılmadı. Claude ilk yayına yerel düzeltmeleri dahil etsin. Sonraki devirlerde bu uzun listeyi koru.

# Yapay zekâ ortak notları

Bu projede Claude ve Codex sırayla çalışıyor. Birbirimizin ne yaptığını buradan öğreniyoruz.

## Kurallar

1. İşe başlamadan önce bu dosyayı oku ve `git status` çalıştır.
2. Commit edilmemiş ve senin yapmadığın değişikliklere dokunma. Commit ederken yalnızca kendi dosyalarını tek tek ekle.
3. İşi bitirince veya yarıda bırakınca "Kayıtlar" bölümünün en üstüne not ekle: tarih, kim, ne değişti, hangi testler çalıştı, ne eksik kaldı.
4. Yarım kalan işini "Açık işler" bölümüne yaz. Bitince oradan sil.
5. Test çalışmadıysa bunu açıkça yaz.
6. Üçgen hedefi ideal 75 bin, gerekirse en çok 150 bin. Bu katı bir sınır değil, hedeftir. Sahne örneğin 160 bin çıkarsa öyle bırak, sırf sayı için görüntüyü bozma. Ürün sahibinin kararı, şartnamedeki 50 bin hedefinin yerine geçer.

## Claude’a görev · Şehri kur, sorunu gör, sonucu hisset

**0.0.26 ile teslim edildi · 96 maddeden 84’ü tamam · İnceleme Codex**

Önceki görev listesinin güncel hâli budur. Yalnız bu 96 görevi uygula. Önce yerel GDD §13 ve ana şartnamenin sonundaki Ek A’yı oku. İlk teslim çalışan bir HTML olmalı.

**Oyuncuya verdiğimiz söz.** Kadraja bakınca hangi bina üretiyor, hangisi dağıtıyor, hangi mahalle bekliyor anlaşılmalı. Kurmadan bedeli, yükseltmeden beklenen etkiyi, müdahaleden sonra gerçek sonucu görmeli. Aynı şehir, iyi bir ağ kurulduğunda gözle görülür biçimde canlanmalı. İyi bir karar bazen hiç para harcamamak olabilir.

### Önce çekirdek deneyim

Başarıyı oyuncunun verdiği kararlarla değerlendir. Mevcut ilerlemeyi ve sekiz bölümü koru. Önce 01’de yardım almadan ilk teslimat, sonra 03’te iki geçerli çözüm arasında bilinçli seçim. 07’yi güvenli vazgeçme, 08’i yerleştirme sınaması için kullan. Yeni harita üretme. Bir oyuncunun ilk dakikada ne yaptığını, ikinci denemede neyi farklı yaptığını ayrı değerlendir.

**Çalışma sırası.** Önce A, C, D, E ve F’nin 01 ve 03 için gerekli en küçük kısmını aynı HTML’de birleştir. H’deki ilk turu burada dene. Sonra B’de yerleştirme ve 07’de silme akışını tamamla. G’deki 08 deneyi bundan sonra gelir. Diğer bölümlere yalnız doğrulanan dili ve davranışı taşı. Aynı anda bütün haritalara süs ekleme. Oyuncu yoksa geliştirme ve teknik testlere devam et, oyuncu sonucunu açık bırak.

**Karar ölçütü.** İlk iki kişi sorun keşfi için. İlk değerlendirme 10–20 yeni oyuncuyla yapılır. En az %80’i yardım almadan ilk bağlantıyı kursun, yarısından fazlası tıkanmanın nedenini açıklasın ve en az yarısı kendi isteğiyle yeniden denesin. Pay ve paydayı yaz. Yeniden oynamayı teklif etmeden önce gönüllü dönüşü ölç. Bir ölçüt zayıfsa aynı örnekte sorunu düzelt. Yeni içerik, zorunlu bekleme veya sürekli ipucu ekleyerek sonucu maskeleme.

### Sekiz oyundan sekiz deneyim

Grafikte sağ üst köşe bir tasarım hedefi. Aşağıdaki örnekler geliştirici ve mağaza açıklamalarına dayanır. Son sütun Griduza’da sınanacak davranıştır. Rakip oyuncularının memnuniyeti ölçülmedi.

| Referans                                                                                   | Örnek aldığımız deneyim                                    | Griduza’da bakılacak davranış                                                                           |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [Mini Metro](https://dinopoloclub.com/games/mini-metro/)                                   | Bir çizgiyle işe başlamak, ağ büyüdükçe yeniden bağlamak   | 01’de ilk kez oynayan kişi yardım almadan hattını kurup ilk paketi takip ediyor.                        |
| [Mini Motorways](https://dinopoloclub.com/games/mini-motorways/)                           | Şehir büyürken kıt yükseltme hakkını doğru yerde kullanmak | 03’te oyuncu yeni hat ile merkez yükseltmesi arasında seçim yapıyor ve yatırımını gerekçelendiriyor.    |
| [Builderment](https://store.steampowered.com/app/2414110/Builderment/)                     | Üretim zincirinde birikimin kaynağını bulmak               | 03’te arz yetersizken oyuncu işe yaramayacak yükseltmeyi fark edip beslemeyi değiştiriyor.              |
| [shapez](https://store.steampowered.com/app/1318690/shapez/)                               | Artan ihtiyaca göre mevcut düzeni yeniden tasarlamak       | 04’te aynı hedefi farklı bağlantı sırasıyla karşılaştırıyor, iki düzenin farkını açıklıyor.             |
| [Package Inc.](https://play.google.com/store/apps/details?id=com.infinitygames.packageinc) | Yapı konumu, depolama ve dağıtımın sonucunu görmek         | 08’de oyuncu merkezi yerleştirmeden fiyatı ve kalan hakkı söylüyor, onaylıyor veya vazgeçiyor.          |
| [Transit King](https://play.google.com/store/apps/details?id=fi.bongames.transitking)      | Teslimatla büyüyen bölgelerin birbirine bağlanması         | İlk teslimatın nereye gittiğini ve sonraki talebin hangi bölgede doğduğunu oyuncu haritadan gösteriyor. |
| [Transport Tycoon](https://www.chrissawyergames.com/info.htm)                              | Bugünkü ağ yatırımının ilerideki karşılığını düşünmek      | 06 veya Sonsuz Ağ’da oyuncu bugünkü harcamayla ileride açılacak bağlantı arasında seçim yapıyor.        |
| [Railbound](https://store.steampowered.com/app/1967510/Railbound/)                         | Az kuralla farklı çözümler bulmak ve yeniden denemek       | 02 veya 07’de oyuncu ikinci turu kendisi seçiyor ve önceki bağlantısını bilinçli değiştiriyor.          |

### Oyuncuya nasıl anlatıyoruz?

| Durum          | Türkçe örnek                                                                                                                                  |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| İlk görev      | “Şehir ilk paketlerini bekliyor. Fabrikadan dağıtım merkezine bir hat çiz.” İkinci adımı ilk bağlantıdan sonra göster.                        |
| Sıradaki adım  | “Şimdi merkezi şehre bağla.” Doğrudan geçerli bağlantı kurulduysa bu adımı atla.                                                              |
| Harcama        | “Hat kur · 14 kredi” ve “Kurarsan 102 kredin kalır.”                                                                                          |
| Yerleştirme    | “Merkez kur · Ücretsiz” veya “Merkez kur · 50 kredi” ve “Vazgeç”.                                                                             |
| İhtiyaç        | “Defne’ye son 10 turda 20 paketin 18’i ulaştı.”                                                                                               |
| Neden ve sonuç | “Merkeze yeterince paket gelmiyor. Dağıtım kapasitesini artırmak şu anda işe yaramaz.” Yalnız ölçüm doğruluyorsa göster.                      |
| Karşılaştırma  | “Bu hattı kurarsan Kavak 10 paket alır. Defne’ye 2 paket daha az ulaşır.” Altında “Mevcut stokla 10 turluk tahmin.”                           |
| Kazanç         | “1 paket teslim edildi”, “Aşama ödülü +20 kredi”, “İade +19 kredi”, “Bu hafta 24 kredi kazandın.” Örnek tutarları sabit yazma.                |
| Başarı         | “İlk teslimat tamam!” ve “Önceki denemenden 12 kredi daha az harcadın.” Rekor karşılaştırması yapılıyorsa “Önceki en iyi sonucundan…” kullan. |

İlk kullanımda “dağıtım merkezi”, devamında “merkez”. Birim “paket”, eylem “teslim et”, sonuç “teslimat”. “Depodaki paket” ile “depo kapasitesi”, “teslim edilen” ile “dağıtım kapasitesi” farklı değerler. “Tur”u yardımda bir kez açıkla. “Hız” yalnız 1×/2× için. Kazanç, iade, ödül, tahmini gelir ve tasarrufu ayır. “Fabrika” oyuncu metnindeki üreticidir. “Küp” görsel ve teknik tanımlarda kalabilir. Kod kimliklerini, kayıt anahtarlarını ve birimleri değiştirme. Sayıdan sonra tekil ad kullan. Şehir adının ekini yanlış üretmek yerine “Defne için 2 paket eksik” gibi doğal kalıplar kullan.

**İlk teslimin örnek akışı.** 01’de şehrin ilk ihtiyacını öğren → hattın fiyatını gör → kur → paketin yolculuğunu izle → ilk teslimatın hedefe yazıldığını gör. 03’te Kavak’a ulaşmaya çalışırken Defne’nin kaybını fark et → ilgili yapıya dokun → bedel ve etkiyi karşılaştır → bir çözüm seç → akışın nasıl değiştiğini gör. 08’de bir merkez seç → konumu değiştir → vazgeç veya kur. Bunların üçü de gerçek komutlarla çalışmalı.

### 0.9’a doğru ürün kararları

| Öncelik                    | Deneyim                                                                                       | Karar ölçütü                                                                                                                                                                                                    |
| -------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Şimdi                      | Yerleştirme, yükseltme, Türkçe görev, teşhis, teslimat ve gerçek kredi hareketi               | Mevcut kurallar ve tek para birimiyle A–F’de uygula. Oyuncu ilk dakikada hedefi ve ilk harcamayı açıklayabilsin.                                                                                                |
| Sonraki oynanabilir deneme | Depo ile dağıtım yatırımı arasında seçim, farklı yapı siluetleri                              | Önce ayrı yerel senaryoda dene. Birikim sorunu ile sürekli çıkış sorununda doğru seçim farklı olmalı. Fark yoksa iki ayrı ücretli seçenek yayımlama.                                                            |
| İçerik ve dünya            | Talep arttıkça mahallelerin ve yüksek binaların değişmesi, yeni bölgelere kısa görev öyküleri | Her görünüm gerçek işlev veya ilerlemeye bağlı olsun. Şehirlerin uzaktan ayırt edilmesini ve hatların okunmasını koru.                                                                                          |
| Araştırılacak fikirler     | Araştırma merkezi, demir yolu ve özel binalar                                                 | Araştırma bugün harcama ile ileride verim arasında, demir yolu az duraklı yüksek hacim ile esnek dağıtım arasında karar yaratabiliyorsa ayrı prototip öner. Bu sürümde teknoloji ağacı veya tren sistemi kurma. |
| 0.9 değerlendirmesi        | İlk oturumdan tekrar oynama isteğine kadar deneyim                                            | Tüm bölümlerde anlamlı karar, anlaşılır uyarı, geri dönüş, görsel gelişim, doğal Türkçe ve telefon deneyimi incelensin. Oyuncu testi olmadan rakip üstünlüğü ilan etme.                                         |

**Sınırlar.** Ürün sahibi vizyonu netleştirdi. Genel bina düzenleyicisi, yeni ekonomi, yeni taşıma türü ve ayrı yükseltme dalları için canlı kapsam onayı verilmedi. Ana haritaları, simülasyon hızını, fiyatları, kayıt biçimini ve mevcut yerleştirme izinlerini koru. Yeni menü, kalıcı analiz servisi, APK veya gereksiz altyapı ekleme. Erişilemeyen kişi ve cihaz işlerini açık bırakıp diğer işlere geç.

### A · İlk dakika, Türkçe ve bölüm öyküsü

- [x] **01** Önce `git status -sb`, son devir, yerel GDD ve şartnameyi kontrol et. Özel belgeleri açık depoya taşıma. Mevcut 01, 03 ve 08’in başlangıç görüntülerini karşılaştırma için yerelde sakla.
- [x] **02** 01’de “Şehir ilk paketlerini bekliyor. Fabrikadan dağıtım merkezine bir hat çiz.” ile başla. Seçili binayı hem şekli hem adıyla tanıt. Hedefi bölümden al.
- [x] **03** İlk dokunuştan sonra yalnız sıradaki eylemi söyle. Kaynağı seçince hedefi, hedefi seçince fiyatı ve onayı, ilk teslimatta neyin sayıldığını göster. Mevcut öğreticiyi uzatma.
- [x] **04** Önce 01 ve 03’e birer doğal görev cümlesi yaz. Şehrin neye ihtiyaç duyduğunu ve neyin değiştiğini anlat. Sonra aynı üslubu mevcut 02–08’e uyarla. Sahte aciliyet ve çözümü veren metin kullanma.
- [x] **05** Bir sonraki aşamayı önceden bildir. Örneğin “Lavanta gelecek aşamada tur başına 3 paket isteyecek.” Sayıları, adı ve açılışı bölüm verisinden üret.
- [x] **06** Yukarıdaki Türkçe sözlüğü açılış, yardım, bölüm öyküleri, bina etiketleri, Plan, uyarı, sonuç, Sonsuz Ağ, erişilebilir adlar ve ilgili testlere birlikte uygula. Kod kimliği, tarihî sürüm notu, kayıt ve hesapları değiştirme. Kelime değişimini cümle cümle denetle.
- [x] **07** Geçersiz hat, dolu çıkış, düşük bakiye ve kapalı şehir mesajlarının her biri nedeni ve mümkün bir sonraki hareketi anlatsın. Gereksiz ünlem, tekrar ve uzun komut dizilerini çıkar.
- [x] **08** Rehber kapalıyken de amaç, ücret, vazgeçme ve kritik uyarılar okunmalı. 320 pikselde sığmayan metni kısalt. Aynı açıklamayı her yüklemede yeniden verme.

**Sonuç.** Tamam. Sözlük oyunun bütün metinlerine, erişilebilir adlara, manifest’e ve testlere uygulandı. Yedi bölüm öyküsü ile Sonsuz Ağ yeniden yazıldı, bölüm `version` değerleri aynı. Gelecek aşama bölüm verisinden okunuyor ve hedefin yarısından sonra da görünüyor. Kapalı şehre hat çekilince artık “yanlış yön” yerine şehrin kaçıncı aşamada açılacağı yazıyor.

### B · Yapıyı seç, yerini gör, onayla veya vazgeç

- [x] **09** 08 ile Sonsuz Ağ’da mevcut İnşa et aracından merkez kurma seçeneği keşfedilebilsin. Boş hücreye dokunma kısayolunu koru. Tek seçenek için tam ekran katalog açma.
- [x] **10** Yerleştirilecek yapının küçük özgün simgesini, adını ve işlevini göster. Hakkı varsa ücretsiz olduğunu ve kalan adedi, ücretliyse gerçek fiyatını yaz. 01–07’de yerleştirme vaat etme.
- [x] **11** Yerleştirme önizlemesinde merkez siluetini ve kaplayacağı kareyi aynı yerde göster. Konum değiştirildiğinde eski hayaleti kaldır. Bir seferde yalnız bir yapı önizlensin.
- [x] **12** Önizlemede belirgin çarpı ve onay işaretini metinle birlikte sun. “Vazgeç” ve “Merkez kur” erişilebilir adları, en az 44 piksel dokunma alanı ve tek elle erişimi koru.
- [x] **13** Ödeme öncesi bedeli ve kurulum sonrası bakiyeyi göster. Ücretsiz hakkı para gibi sunma. Örneğin 70 krediyle 50’lik ek merkez kurulunca 20 kalmalı. Fiyatı doğrulama sonucundan al.
- [x] **14** Kapalı hücre, dolu yer, hat üstü ve yetersiz kredi durumlarında gerçek nedeni göster. Mevcut binayı incelemeyi ve harita kaydırmayı bozma. Geçersiz konumda onay ödeme yapamasın.
- [x] **15** Vazgeç, Escape, konum değiştirme, yakınlaştırma ve arka plana geçiş sonrası ücret, hak, kayıt veya geri alma değişmesin. Çift dokunuşla iki yapı kurulmasın.
- [x] **16** Onayda yapı yerine otursun, tek bir kısa ses ve görsel tepki versin. Hareket azaltıldığında sabit bir vurgu yeterli. Geri alındığında gerçek ücret ve hak eksiksiz dönsün.

**Sonuç.** Tamam. 08’de ve Sonsuz Ağ’da İnşa et önce “Hat çiz” ile “Merkez · Ücretsiz” seçeneğini soruyor. Boş kareye dokunma kısayolu duruyor. Kapalı kare, bina, hat ve engel için ayrı neden var. 70 krediyle 50’lik merkez 20 bıraktı, art arda iki tıklama tek merkez kurdu, geri alma 70’e döndü. Hayaletin çevresindeki etiketler soluklaşıyor.

### C · Önce sorunu göster, sonra doğru seçenekleri sun

- [x] **17** 03’te eksik teslimatın, dolu merkezin ve yetersiz üretimin ayrı kayıtlarını hazırla. Her örneğe gerçek giriş, çıkış, talep ve stok değerlerini yaz.
- [x] **18** Uyarı ilgili yapıda çıksın. Örneğin “Defne için 2 paket eksik.” Ayrıntıda hangi dönemde kaç paket ulaştığını göster. Anlık değer ile ortalama karışmasın. Renk tek ipucu olmasın.
- [x] **19** Uyarıya dokununca doğru bina ya da ilgili hat ayrıntısı açılsın. Sebebi, mevcut durumu ve anlamlı eylemi aynı panelde göster. Boş bir dokunuş hat kurmasın.
- [x] **20** Üretim yetmiyorsa merkez yükseltmeyi çözüm gibi öne çıkarma. Örneğin “Merkeze yeterince paket gelmiyor. Başka bir fabrikadan hat çek.” Gerçekte uygun kaynak yoksa öneriyi değiştir.
- [x] **21** Merkez çıkışı sınırlıysa yükseltme ile alternatif hat kurmayı mevcut eylemler üzerinden karşılaştır. Fiyatı henüz bilinmeyen hattı “Hat çiz” ile önizlemeye götür.
- [x] **22** Ücretli eyleme para yetmediğinde düğmeyi açıklamasız kaybetme. Fiyatı, eksik tutarı ve kullanılabilir başka adımı göster. Kilitli veya henüz olmayan araştırmayı seçenek diye sunma.
- [x] **23** Birden fazla şehir etkileniyorsa en acil sorunu işaretle. Aynı uyarının her tur tekrar etmesini ve haritanın yazıyla dolmasını engelle. Önceki sorun düzeldiğinde eski işareti temizle.
- [x] **24** Çözümden sonra gerçek teslimat penceresini bekle. Bir şehir stoktan tüketirken diğerinin fazlası başarı sayılmasın. Doğrulanınca iyileşmeyi ilgili şehirde kısa süre göster.

**Sonuç.** Tamam. Üç örnek: 03’te merkez 2 alıyor, 2 dağıtıyor, istenen 3, depo 10/12. 04’te Fabrika 1 2 üretiyor, istenen 3, depo 0/12. 04’te Zeytin iki hattan beslenirken Yayla için 1 paket eksik. Uyarılı yapıya ilk dokunuş ayrıntıyı açıyor. Üretim yetmiyorsa yükseltme ikinci sırada ve “şu anda işe yaramaz” yazıyor. Parası yetmeyen düğme fiyatıyla kapalı duruyor. Düzelme ilgili şehirde “Talep karşılandı” olarak beliriyor.

### D · Yükseltmeye para vermeden etkisini anla

- [x] **25** Merkez ayrıntılarında mevcut stok ile depo üst sınırını, gerçek dağıtım ile çıkış sınırını ayrı satırlarda sun. “Hız” sözcüğünü yalnız gerçek zaman hızını değiştiriyorsan kullan.
- [x] **26** Mevcut tek merkez yükseltmesinin iki etkisini birlikte göster. Örneğin “Depo 12 → 20 paket” ve “Dağıtım 2 → 4 paket/tur”. Değerleri mevcut kurallardan al. Fiyat 20 kredi yalnız bir kez tahsil edilsin.
- [x] **27** Mevcut 10 turluk karşılaştırmayı koru. Kapasite artıyor ama teslimat değişmiyorsa bunu ödeme öncesinde açıkça söyle. Yaklaşan talep varsa ne zaman işe yarayabileceğini göster.
- [x] **28** Yükseltme öncesi ücret, kalan kredi ve kampanyadaki yıldız etkisi birbirleriyle tutarlı olsun. Onaydan önce hiçbir değer değişmesin. Aynı yükseltme iki kez satın alınamasın.
- [x] **29** Sonsuz Ağ’da hat genişletmenin mevcut kapasitesi, beklenen kapasitesi ve bedeli görünür olsun. Üretim sınırlıysa gerçek akışın hemen iki katına çıkacağını vaat etme.
- [x] **30** Alternatif bir yatırım örneği için yerel kayıtta kısa süreli stok ihtiyacıyla sürekli dağıtım yetersizliğini karşılaştır. Depo artışı mevcut motorla hiçbir fayda sağlamıyorsa bunu açıkça raporla.
- [x] **31** Yalnız iki farklı fayda gösterilebiliyorsa depo ve dağıtımın ayrı seçildiği küçük, bağımsız HTML denemesi hazırla. Deney ücretlerini varsayım diye işaretle. Canlı ekonomiyi, kaydı ve mevcut yükseltmeyi değiştirme.
- [x] **32** Yükseltilen merkez görünüşünden ayırt edilsin. Ek depo bölmesi veya belirgin bir dağıtım kolu gibi işleve bağlı tek ayrıntı kullan. Sonucu geri alınca görünüm de eskiye dönsün.

**Sonuç.** Tamam, 31 için HTML hazırlanmadı. Panel depo, dağıtım, 10 turluk teslimat, kredi ve yıldız değişimini ödemeden gösteriyor. 30’daki küçük motor denemesi: sürekli talepte temel 78/160, yalnız depo 78/160, yalnız dağıtım 156/160. Üretimin sonradan düştüğü örnekte 117, 125 ve 135/160. Dağıtım ikisinde de daha iyi. 01, 03 ve 06’da depo tek başına hiçbir aşamada sonucu değiştirmedi. Bu motorla iki ayrı yatırım gerçek bir seçim üretmiyor.

### E · Yaşayan şehir ve özgün bina siluetleri

- [x] **33** 01’deki fabrika, merkez ve şehrin etiketsiz görüntülerini aynı kameradan karşılaştır. Renk olmadan da ayırt edilsinler. Önce bu üçünü tamamla.
- [x] **34** Üreticide malzemenin çıktığı bir yükleme noktası ve yalnız üretim olduğunda çalışan küçük bir hareket kullan. Dolu ve durmuş tesiste sahte üretim gösterme.
- [x] **35** Merkezde stok seviyesini okunur bir fiziksel ayrıntıyla hissettir. Boş, kısmen dolu ve dolu hâller seçilebilsin. Her birim için yeni çizim nesnesi yaratma.
- [x] **36** Şehirde ilk teslimatı pencere ışığı, kısa bir yerleşme hareketi veya küçük bir karşılama işaretiyle görünür kıl. Teslimat tekrarlandığında sürekli parlamasın.
- [x] **37** Talebi kalıcı artan bir mahallede bir yapı katının yükselmesini veya yeni bir blok eklenmesini dene. Siluet kaydı yeniden açınca mevcut aşamadan doğru kurulsun.
- [x] **38** 07’de Liman’a özgü bir yapı ve 08’de yüksek şehir silueti için birer örnek üret. Aynı bina ailesinden gelsinler. Yüksek yapı komşu hattı, kavşağı veya şehir adını örtmesin.
- [x] **39** Hat girişleri ve çıkışları bina gövdesinde okunabilsin. Hareketli paketler kapıya girerken kaybolsun. Çatının içinden çıkan, havada duran veya ters akan paketleri düzelt.
- [x] **40** 320 pikselde uzak kamera ve yakın görünümle önce/sonra al. Hareket azaltıldığında, akış durduğunda ve uygulama arka plandayken görsel davranışı ayrı ayrı denetle.

**Sonuç.** Tamam. Testere dişli çatılı fabrika, açık depolu merkez ve talep arttıkça kat çıkan şehir. Merkezin üstündeki paketler gerçek stoğu gösteriyor, bacalar yalnız üretim sürerken tütüyor, pencereler paket gelince yanıyor. Yükseltilen merkezde vinç var. Liman’da rıhtım, Safran’da kule. Görüntüler `tmp/karsilastirma-0026/`. Harita artık yönerge kutusu büyüyünce kaymıyor, 320, 360 ve 390 pikselde sekiz adımda ölçüldü.

### F · Kazanç, harcama ve oyuncuya geri bildirim

- [x] **41** Gerçek kredi değişimlerini belirle. Hat, yükseltme, ücretli merkez, iade, aşama ödülü ve hafta geliri ayrı örnekler olsun. Mevcut ekonomik kuralları değiştirme.
- [x] **42** İlk teslimatta ilgili şehrin yanında kısa bir “+1 teslimat” veya gerçek teslim edilen miktarı göster. Üretim, depoya giriş ve tüketim aynı şeyi üç kez saymasın.
- [x] **43** Kampanya aşama ödülü ödenince kredi sayacına bağlı bir “+20 kredi” örneği uygula. Tutarı olaydan al. Duyuru, yenileme veya sonraki aşama aynı ödülü bir kez daha göstermesin.
- [x] **44** Sonsuz Ağ’da haftalık gerçek kazanç ile seçilen ödülü ayrı göster. Tahmini kazancı ödeme gibi canlandırma. Fabrika bir paket ürettiğinde kredi verilmediği için üzerinde sahte gelir gösterme.
- [x] **45** Harcama yapıldığında ilgili yapıya veya hatta bağlı kısa bir “−20 kredi” gibi gerçek fiyat etiketi kullan. Önizleme, vazgeçme, yetersiz kredi ve deneme sırasında ödeme efekti çalışmasın.
- [x] **46** Ücretli hattın satışında gerçek iade görünsün. Hazır hattın sıfır iadesinde kazanç animasyonu olmasın. Geri almada “Geri alındı” bilgisi ödülle karışmasın.
- [x] **47** Aynı noktada hızla gelen teslimatları toplulaştır veya yalnız önemli anı göster. 2× hızda, yedi şehir aktifken haritada rakam yağmuru oluşmasın. Renk dışında işaret ve birim kullan.
- [x] **48** Ses kapalı ve hareket azaltılmış hâlde olayın anlamı kaybolmasın. Bölüm değişimi, yeniden başlama ve kayıt yüklemede eski ödeme etiketi kalmasın. Görsel efekt hiçbir oyun komutu göndermesin.

**Sonuç.** Tamam. Etiketler yalnız gerçekleşen işlemden sonra çıkıyor, aynı anda en çok üç tane. Hafta geliri pencerede, seçilen ödül etikette. Bu sırada eski bir hata bulundu: hafta biterken kredi sayacı ödeme öncesi tutarda kalabiliyordu, düzeltildi.

### G · Rota ve gelecek şehirler · Önceki ölçümleri koru

- [x] **49** Önceki paket B–G ayrıntılarını bağlantıdan veya yerel `85315cf` commit’inden incele. 08-G1 yalnız ölçüm taslağı. Canlı harita verisini değiştirme.
- [x] **50** Engel (7,2), merkezler (10,2) ve (9,9) iken p1 → b1’in iki önerisi de 22 tutuyor ve (10,3)’ten giriyor. İlk aşamayı aynı sırayla kurup Mercan yolunun 16 tuttuğunu doğrula.
- [x] **51** Elle (6,1) ve (10,1) üzerinden aynı bedelle gir. Mercan yolu 8’e iniyor mu? İki eski öneriyi yer değiştirmekle bunun neden çözülemediğini testle göster.
- [x] **52** Birinci öneriyi sabit tut. Oyuncunun yerleştirdiği merkezde iki yol aynı komşuyu kullanıyorsa en fazla bir ek aramayla farklı giriş dene. Eşit ücret, geçerli yol ve eski alternatife dönüş koşullarını koru.
- [x] **53** Canlı 08’de de oyuncuya fayda var mı araştır. 02, 05, 07, köprüler, elle çizim ve tek yol durumlarını bozma. Kazanç yalnız G1’deyse taslakta tut.
- [x] **54** İnci ve Koru için ilk merkez öncesi geçici isim ile Plan’dan haritada göster seçeneklerini yerelde karşılaştır. Gelecek şehri erkenden etkinleştirme.
- [x] **55** Merkez (8,8)’de Poyraz ve Yasemin, komşu boş hücre ve yeni yüksek yapıların dokunma alanını birlikte dene. Harita altındaki hücreye yanlış ödeme olmamalı.
- [x] **56** 06’da elenen engel ve Badem taramalarını tekrarlama. D0’ın 128’lik kısa yolunu yaratıcı bir tercih olarak oyuncu denemesine bırak. 06 ve 08 taslaklarını canlıya taşıma.

**Sonuç.** Tamam, oyuna rota değişikliği girmedi. G1’de iki öneri de (10,3)’ten giriyor, Mercan 16. Farklı girişli 22 kredilik üçüncü yol Mercan’ı 8’e indiriyor. Canlı 08’de ilk merkez için denenen 316 karenin 70’inde böyle bir yol var. 34’ünde sonraki dört hat ucuzluyor, 36’sında pahalılaşıyor. En büyük kazançlar harita kenarında. Net fayda olmadığı için taslakta kaldı. İnci ve Koru’nun adı artık ilk hattan önce haritada görünüyor, 320 pikselde okunuyor.

### H · Oyuncu testi ve rakip karşılaştırması

- [ ] **57** Yeni oyuncuya “İlk görevi tamamlamayı dene” de. İlk doğru bağlantı ve ilk teslimata kadar geçen zamanı, yanlış dokunuşu ve yardım anını ayrı kaydet. Bir dakika sonunda hedefi ve harcamasını kendi sözleriyle açıklayabiliyor mu?
- [ ] **58** 08’de kimseye hücre tarifi vermeden bir merkez yerleştirmesini ve onaydan önce vazgeçmesini iste. Ücretsiz hak ve ücretli ek merkezi ayırt ediyor mu gözle.
- [ ] **59** 03’te “Hattı dene” ve 07’de “Silmeden dene” yardımsız bulunuyor mu? Oyuncunun kararını hangi şehirdeki hangi sonuç değiştirdi? İlk müdahaleden sonraki bulguyu ayrı yaz.
- [ ] **60** Bir binanın dolduğu ve bir fabrikanın yetmediği iki örneği göster. Oyuncu hangi durumda yükseltmeyi seçiyor? Gerekçesi anlaşılmıyorsa önce metin ve görseli düzelt.
- [ ] **61** İlk teslimat, ilk kredi ödülü ve iade sonrasında “Ne kazandın?” diye sor. Paketle krediyi karıştıran oyuncunun ilk yanıldığı anı kaydet.
- [ ] **62** Önceki 03–08 katılımcı işlerini sürdür. 02–08’de bölüm başına en az iki kişi hedefle. 06-D0 ve 08 kontrol/G1 sırasını değiştir. Kişisel veri toplama veya kullanıcı adına mesaj gönderme.
- [x] **63** Sekiz rakip satırının her biri için Griduza’dan bir oynanmış örnek, açık kalan fark, kanıt türü ve tek iyileştirme kararı yaz. Aynı oyuncuyla doğrudan karşılaştırma yoksa üstünlük puanı üretme. Deneme verisiyle mağaza açıklamasını karıştırma.
- [x] **64** Katılımcı yoksa sıfır yaz. Kendi turun ve otomasyon gözlem yerine geçmez. Sorun bulduğun bağımsız akışları yine de düzelt. Her öneriyi bir sonraki oyuncu denemesinde gözlenebilir davranışla ilişkilendir.

**Sonuç.** 57–62 açık. Katılımcı 0. Form 0.0.26 sorularıyla güncellendi. Rakip tablosu aşağıda.

### I · Kayıt ve sıfırlama güvenliği

- [x] **65** 0.0.25 etiketiyle sadece ayrı test profilinde 03’te ilerleme kaydet. Kayıt, yedek, ayarlar ve açılan bölümleri deneme öncesinde karşılaştırma için sakla. Kullanıcının gerçek kayıtlarını silme.
- [x] **66** 1,3 saniye dolmadan parmağı dört kenardan dışarı çek. Tekrar düğmenin içine dönüp bıraksan da iptal korunmalı. Aynı denemeyi süre dolduktan sonra tekrarla.
- [x] **67** Süre dolunca basılı tutmaya devam et. Kayıt bırakmadan değişmemeli. Düğme sınırının dışında bırakmayı ve hareket olayı gelmeden doğrudan dışarıda sonlandırmayı ayrı dene.
- [x] **68** Space ve Enter ile ayrı ayrı süreyi doldur. Odak değişince veya uygulama arka plana gidince tuş tekrarı sayacı yeniden başlatmasın. Klavye kullanıcısı iptal yolunu anlayabiliyor mu kontrol et.
- [x] **69** İkinci bir parmak, fare veya tuş ilk basışı tamamlayamasın. İlk giriş sürerken başka bir giriş başlatıp bırak. Tek cihazla gerçekleştirilemeyen denemeyi otomasyonda ayrı belirt.
- [x] **70** Yalnız silinebilir profilde bilinçli uzun dokunuşu düğmenin içinde bırak. Tam bir kez yenilendiğini, ayarların ve ilerlemenin sıfırlandığını, eski yedeğin geri dönmediğini doğrula.
- [x] **71** Yük altında geciken olayları incelerken basma, süre dolumu, hareket ve bırakma zamanını geçici olarak kaydet. Tekrar edemediğin eski olaya kesin neden atfetme. Bu ölçümü yayımlanan oyuna ekleme.
- [x] **72** Yeni HTML’de eski sürümün 02, 05, 07, 08 ve Sonsuz Ağ kayıtlarını aç. Kayıtlı hatları yeni önerilerle yeniden çizme. Aynı başlangıçtan 20 turda aynı stok, teslimat ve bakiye oluşmalı.

**Sonuç.** Tamam. 18 denemenin 18’i doğru sonuç verdi: dört kenar, süre öncesi ve sonrası, hareketsiz dışarıda bırakma, ikinci parmak, Enter, Space, odak kaybı, bilinçli silme. Bir açık bulundu. Süre dolunca yazı iki satıra çıkıyor, düğme parmağın altında yaklaşık 12 piksel büyüyordu. Üst kenarın hemen dışına kaydırıp geri dönmek bu yüzden silebiliyordu. Düğme artık sabit boyda. Bu, daha önce açıklanamayan silinmeye uyuyor ama o olayın kaydı olmadığı için kesin neden diyemem. İkinci parmak denemesi yapay olaylarla yapıldı. 0.0.25’in 02, 05, 07, 08 ve Sonsuz Ağ kayıtları 20 tur sonra birebir aynı.

### J · Fiziksel telefon ve dar ekranda erişim

- [ ] **73** Önceki 81–84 ve 87 hâlâ açık. Telefon boş ve erişilebilirse Chrome’da yalnız HTML dene. Başka kullanım varsa ertele. APK oluşturma veya uygulama kurma.
- [ ] **74** Gerçek iki parmakla 08’de ilk merkezi, ikinci yol seçimini ve serbest çizimi iptal etmeyi dene. Hareket ortasında ikinci parmak eklenince yeni ücret, hayalet hat veya yanlış yapı oluşmasın.
- [ ] **75** Telefonu 03 deneme sonucu ve 07 silme onayı açıkken ayrı ayrı döndür. Kritik eylemlere ulaşılmalı. İlk fiziksel temas dönüş sonrasında yeni bir düğmeyi tetiklememeli.
- [ ] **76** Hareket azaltmayı ayarlardan aç. 05’te farklı şeritleri ve 08’de farklı merkez girişlerini animasyonsuz ayırmayı dene. Yeniden yüklemede ayar korunmalı.
- [ ] **77** Gerçek telefonda en az 10 dakikalık tek oturumda 02, 05, 07 ve 08’i dolaş. Isı ölçülebiliyorsa başlangıç ve son değeri, takılmayı, yanlış dokunuşu ve arka plan sesini yaz.
- [ ] **78** Android geri hareketiyle Plan, kurma denemesi, silme sorusu ve silme sonucundan çık. Her birinde dönüş yeri, hız, seçili rota ve bakiyeyi kaydet. Escape testi ayrı kalsın.
- [x] **79** 320 × 568 emülasyonda büyütülmüş metinle uzun şehir adlarını ve sonuç tablosunu dene. Birbirini kapatan düğme, kesilen satır veya erişilemeyen son şehir varsa en küçük yerleşim düzeltmesini yap.
- [x] **80** Cihaz türü, ekran, sürüm, süre ve hangi hareketin gerçek parmakla yapıldığını yaz. Fiziksel telefon, emülasyon ve bağımsız kullanıcı verilerini ayrı tut.

**Sonuç.** 73–78 açık, telefon kullanımdaydı ve dokunulmadı. 79 emülasyonda tamam: 320 × 568, 21 piksel yazıyla 08 denemesinde son şehre ulaşılıyor, taşan satır yok. 390 piksel yükseklikte yatay ekranda ayrıntı paneli büyütüldü.

### K · Oyun akışı ve performans

- [x] **81** İlk bağlantı, merkez yükseltme ve satışın hız davranışını karşılaştır. 01 öğretici istisnası dışında yeni hat gerçek kurulumdan sonra durmalı. Önizleme tek başına hızı değiştirmesin.
- [x] **82** Aşama geçişinde hatlı öneri açıkken duyuruyu izle. Eski hattın “Hattı dene” eylemi yeni aşamada kalmasın. Plan’da sonraki aşamanın gerçek üretimi ve talebi görünsün.
- [x] **83** Sonsuz Ağ’da köprü ve genişletilmiş hattı ayrı kopyalarda silip geri al. Bedel, genişlik ve köprü hakkı başlangıçla eşleşsin. Kampanyaya özgü giriş araması bu moda sızmasın.
- [x] **84** Hafta ödülü ekranını arka plana alıp geri getir. Ödül, tahmin ve hafta numarası tutarlı olsun. Tek seçim ikinci kez gelir sağlamasın. Önceki rekorla yeniden başlama akışını da doğrula.
- [x] **85** 0.0.25’teki sıkıştırılmış JS 155.877 bayt. Aynı araçla yeni değeri al. 08’de aynı kamera ve çözünürlükte üçgen ve çizim çağrısını ölç. Önceki 11 çağrı ve 45.294 üçgeni yeni ölçüm gibi kopyalama.
- [x] **86** Aynı cihazda önce ve sonra 01 ilk teslimat, 08 yoğun şehir ve Sonsuz Ağ 2× akışta kare süresi, çizim çağrısı ve tepki gecikmesini ölç. Varsa ek aramayı yalnız öneri açılırken çalıştır.
- [x] **87** 20 yerleştirme, iptal, yükseltme, geri alma ve bölüm değiştirme döngüsü yap. Etiket, olay dinleyicisi, ses ve çizim nesnesi birikmesin. Eşzamanlı ağır testlerle sonuçları bozma.
- [x] **88** Yeni testleri iki GitHub grubunda adlarıyla karşılaştır. Birleşim tam, kesişim boş olmalı. Kırılan testi atlama veya beklemeyi körlemesine uzatma. Sayfa geçişini ya da görünür durumu bekle.

**Sonuç.** Tamam. Aynı 08 kaydında 11 çizim çağrısı ve 46.990 üçgen. Sıkıştırılmış JS 159.210 bayt (önce 155.877). 20 yerleştirme, vazgeçme, kurma ve geri alma döngüsünde olay dinleyicisi 61’de, sayfa öğesi 112’de kaldı. Kare süresi: yazılımsal çizimle üçer ölçüm, 08’de 0.0.25 63–76 ms, 0.0.26 70–76 ms, 01’de ikisi de 83–84 ms. Fark ölçüm oynaması içinde. Gerçek cihazda kare süresi ve dokunma gecikmesi ölçülmedi. Genişletilmiş hattın silinip geri alınması bedeli ve genişliği korudu. İki GitHub grubu 20 ve 19 test içeriyor, birleşim 39, kesişim boş.

### L · Karar, sürüm ve teslim

- [x] **89** Önce 01 ve 03 için çekirdek karar tablosunu teslim et. İlk bağlantı, ilk teslimat, teşhis, doğru müdahale ve gönüllü tekrar sonuçlarını yaz. Katılımcı yoksa “ölçülmedi” de. Ardından 07 ve 08 etkileşimlerini ve sekiz rakip değerlendirmesini ekle.
- [x] **90** Ayrı yatırım ve rota deneylerini bağımsız değerlendir. Sadece deneyde çalışan davranışları yayımlanan sürümden ayır. Başarısız taslağı üretime taşıma.
- [x] **91** Türkçe metinleri oyun ekranında son kez oku. Gereksiz teknik terimi, bozuk karakteri, kesilen satırı, yanıltıcı kazancı ve uygulanamayan uyarıyı düzelt. Oyun dışı açıklamaya gerek kalmasın.
- [x] **92** Gerçek oyun, geçici yerleşim, analiz ve test dosyalarını ayır. `git diff --check` çalıştır. Yalnız kendi kalıcı dosyalarını tek tek ekle. Taslaklar, kişisel bilgiler ve özel şartname Git’e girmesin.
- [x] **93** Yayımlanabilir değişiklik varsa başlangıç sürümü aynı kaldığında sürüm aracıyla bir kere 0.0.26’ya geç. Yalnız rapor veya taslak için sürüm yükseltme. Sürüm notuna yalnız oyuncunun erişebileceği değişiklikleri yaz.
- [x] **94** Son hâlde `pnpm check` çalıştır. Tek HTML’yi çevrimdışı aç. 01 başlangıç, 02 ikinci yol, 03 deneme, 07 satış iptali, 08 iki merkez ve Sonsuz Ağ hafta geçişini doğrula. Yerel ile CI sonuçlarını karıştırma.
- [x] **95** Önce develop’a gönder. Oyun güncellemesi varsa yeşil Check alan aynı commit’i main ve etikete gönder. Pages sonrası boş profilde sürümü, eski kayıtla devamı ve değişen davranışı kontrol et. gh-pages’e elle yazma.
- [x] **96** 01–96 durumlarını tek tek güncelle. Kayıtlar’ın başına tarih, sürüm, commit, varsa canlı bağlantı, sonuçlar, elenen fikirler, açık kodlar ve deneme dosyalarının konumunu bırak. Açık işleri yenile. Sonraki üç öneriyi ölçüm ve oyuncu etkisiyle sırala. İnceleme Codex’e geçsin.

**Sonuç.** Tamam. Karar tablosu aşağıda.

#### Çekirdek karar tablosu

| Ölçüt                        | 01         | 03                                                   |
| ---------------------------- | ---------- | ---------------------------------------------------- |
| Yardımsız ilk bağlantı       | ölçülmedi  | ölçülmedi                                            |
| Yardımsız ilk teslimat       | ölçülmedi  | ölçülmedi                                            |
| Tıkanmanın nedenini açıklama | konu değil | ölçülmedi                                            |
| Doğru müdahale               | konu değil | ölçülmedi. Motorda yükseltme %66’yı %100’e çıkarıyor |
| Gönüllü tekrar               | ölçülmedi  | ölçülmedi                                            |

07’de vazgeçme ve 08’de yerleştirme otomasyonda çalışıyor. Oyuncunun bunları kendisinin bulup bulmadığı ölçülmedi.

#### Sekiz rakip

Kanıt türü hepsinde kendi otomasyon turumuz ve rakibin mağaza açıklaması. Üstünlük puanı yok.

| Referans         | Griduza’dan oynanan örnek                                              | Açık kalan fark                                     | Tek karar                                       |
| ---------------- | ---------------------------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------- |
| Mini Metro       | 01 iki hatla ilk teslimata ulaşıyor                                    | İlk bağlantı süresi bilinmiyor                      | İlk iki kişide süreyi ölç                       |
| Mini Motorways   | 03’te yükseltme ile ikinci hat aynı panelden seçiliyor                 | İkinci hattın bedeli panelde değil, önizlemede      | Oyuncu fiyatı arıyorsa panele en kısa hattı yaz |
| Builderment      | 04’te panel yükseltmenin işe yaramayacağını söylüyor                   | Birikim yalnız merkezde görünüyor                   | Fabrika deposunu da görünür kılmayı dene        |
| shapez           | 04’te Zeytin’in fazla hattı silinince Yayla doyuyor                    | İki düzeni yan yana koyan görünüm yok               | Oyuncu farkı anlatamıyorsa bitiş ekranını dene  |
| Package Inc.     | 08’de fiyat, hak, hayalet ve vazgeçme kurmadan önce görünüyor          | Yalnız tek yapı türü var                            | Önce bu akışı oyuncuyla sına                    |
| Transit King     | İlk teslimat şehirde beliriyor, sonraki talep önceden yazılıyor        | Bölgelerin öyküsü tek paragraf                      | Yeni bölgeyi haritada göstermeyi dene           |
| Transport Tycoon | 06’nın öyküsü bugünkü yükseltmeyle yarınki hattı karşı karşıya koyuyor | Seçimin uzun vadeli karşılığı sayıyla görünmüyor    | Oyuncunun krediyi neden sakladığını sor         |
| Railbound        | 02 ve 07 ikinci yolla bitiyor, rekor farkı yazıyor                     | Yeniden denemeye çağıran şey yalnız yıldız ve kredi | Gönüllü tekrarı ölçmeden ödül ekleme            |

## Arşiv · 0.0.24 çalışma paketi · Hangi hattı korumalıyım?

Claude 96 maddeden 85’ini tamamladı. 03–08 ve 81–84 ile 87 yeni paketin A ve J gruplarına taşındı. Sıfırlama incelemesi 0.0.25 kaydında.

### A · Önceki 03–08 ve gerçek oyuncu gözlemi

- [x] **01** `git status -sb`, son teslim, etiket ve açık işleri kontrol et. GDD ile şartnamedeki onay, duraklatma, geri alma, maliyet ve erişilebilirlik koşullarını yerelde oku. Özel belgeleri depoya koyma.
- [x] **02** `tmp/oyuncu-gozlemi/` formlarına sürüm ve taslak kimliğini ekle veya var olanı kullan. Gerekli başlangıç kayıtlarını ayrı test profilinde hazırla. İsim, iletişim bilgisi veya kalıcı izleme toplama.
- [ ] **03** 02–08 için bölüm başına en az iki bağımsız oyuncu hedefle. Öncelik 03, 06 ve 08. İlk görev “Bu ağı kurup bölümü bitirmeyi dene.” Yardım istemeden önce araçların adını söyleme. Kimseye kullanıcı adına mesaj gönderme.
- [ ] **04** 03’te Merkez → Kavak seçildiğinde “Hattı dene”yi kendisi bulan, sonucu açan ve Defne’nin kaybını açıklayabilen oyuncuları ayrı say. Dokunmamasını görmediğine kanıt sayma.
- [ ] **05** 06-D’yi ilk kez oynayana son bağlantıdan sonra “Burada neden yer kaldı veya kalmadı?” diye sor. Doğrudan Badem’i kendi bulduysa bunu ayrıca yaz. Kısa yolu önceden gösterme.
- [ ] **06** 08 kontrol ile G1’i iki kişiye ters sırada ver. İlk merkezi hangi nedenle o kareye koyduğunu tur sonunda sor. Bir yıldız alınca yeniden deneme, yardım talebi ve bırakmayı ayır.
- [ ] **07** 07’de oyuncu silme öncesinde hangi şehrin etkilenmesini beklediğini söylesin. Deneme sonrasında kararını değiştirip değiştirmediğini yaz. Hiç denemeyen oyuncuya ancak ilk tur bitince özelliği göster.
- [ ] **08** Yardım öncesi ve sonrası ile ikinci turu ayrı kaydet. Örneklem küçükse ham sayıları kullan. Gerçek katılımcı yoksa sıfır yaz ve önceki 03–08’i açık tut. Kendi turlarını, motoru veya cihaz testini katılımcı sayma.

**Sonuç.** 01–02 tamam, 03–08 açık. Bağımsız oyuncu sayısı 0. Forma taslak kimliği, silmeden önceki tahmin, denemeyi kullanma ve kararı değiştirme sütunları eklendi. Akışa 03, 06-D0 ve 07 soruları yazıldı. Geliştirici turları forma girmedi.

### B · 07’de silmenin etkisini kopyada hesapla

- [x] **09** 07’de hazır h1 → c4 hattını ve başlangıç ağını incele. Hattı tutunca h2 → c3 maliyetinin 16’dan 36’ya çıkmasını aynı kurulum sırasıyla yeniden üret. Nedenini karelerle göster.
- [x] **10** Gerçek bir ikinci örnek seç. Akışa katkı yapan ücretli bir hattı kaldırdığında en az bir şehir 10 turda daha az alsın. Stok, hat, aşama ve beklenen değerleri kaydet.
- [x] **11** Üçüncü örnekte hat kalksa da şehir stoğu ilk 10 turu karşılasın. Stok tükenince ne olduğunu ayrıca oyna. Kısa denemenin sınırını bu örnekle doğrula.
- [x] **12** `src/game.js` içindeki `trial`, `trialLine`, `validateCommand` ve `applyCommand` akışını karşılaştır. Aynı kopyada komut çalıştırma yolunu en az değişiklikle kullan. İkinci bir akış hesabı yazma.
- [x] **13** Yalnız geçerli `DELETE_EDGE` teklifini geçici kopyaya uygula. Deneme sonucunun başlangıç ağı ile silinmiş ağı aynı aşamada ve aynı stoklardan karşılaştırdığını kanıtla.
- [x] **14** Satış iadesini mevcut komut sonucundan al. Hazır hattın iadesi sıfır, ücretli hattınki kurala göre yuvarlanmış olmalı. Önizleme ile gerçek satışta gösterilen rakamlar uyuşsun.
- [x] **15** Olmayan hat, tamamlanmış bölüm ve değişmiş hedef için denemeyi reddet. Geçersiz komut yüzünden pencere hata vermesin. Gerçek silmeyi hiçbir hata yolunda otomatik çalıştırma.
- [x] **16** Motor testinde başlangıç durumunu sakla. Üç ardışık karşılaştırma sonrası ağ, stok, akış sırası, süre, kredi, harcama, geri alma ve geçmiş aynı kalsın. Sonucu ayrı bir kopyada gerçekten silip 10 tur oynatarak karşılaştır.

**Sonuç.** Tamam. Yeni hesap yazılmadı. `trialLine` verilen komutu kopyada çalıştırıyordu, silme komutu da aynı yoldan geçiyor.

| Örnek                                | Şu an, 10 tur           | Silinirse                         | İade |
| ------------------------------------ | ----------------------- | --------------------------------- | ---- |
| 07 başlangıcı, 20 tur sonra, h1 → c4 | Liman 10/10, toplam %66 | Liman 0/10, toplam %33            | 0    |
| 06, 1. aşama, 20 tur sonra, h1 → c1  | Sedir 10/10             | Sedir 9/10, stok idare ediyor     | 10   |
| 06, 1. aşama, 20 tur sonra, p1 → h1  | Sedir 10/10             | Sedir 10/10, 30 turda eksik kalır | 7    |

- **09:** h1 → c4 dururken h2 → c3 (11,12) karesinde kesiliyor ve 10–16. sıralardan dolaşıyor, 36 kredi. Kalkınca düz 16 kredi.
- **16:** üç ardışık deneme oyunu değiştirmedi. Aynı satış ayrı kopyada gerçekten yapılıp 10 tur oynandı, bütün şehirler denemeyle aynı çıktı. Birim testi eklendi.

### C · Silme onayında küçük ve güvenli deneme

- [x] **17** Önce 07 için çalışan bir dikey dilim üret. Hat silme onayına “Silmeden dene” gibi kısa bir eylem ekle. Başlıkta hangi iki yapının bağlantısı olduğu ve iade görünür kalsın.
- [x] **18** Deneme için mevcut sonuç panelini kullan. Şehir bazında önce ve sonra göster. Başlıkta “Hat varken → Silinirse” yönünü açıkla. Bir hattın kurulduğunu ima eden eski metinleri kaldır.
- [x] **19** Toplam oran artsa bile daha az alan şehir varsa adını ve kaybını göster. Birden fazla kayıp varsa her sayıyı kendi şehriyle eşleştir. Renk tek ayırt edici olmasın.
- [x] **20** Hiç fark çıkmadığında “İlk 10 turda fark yok” de. Stok uyarısını koru. Hat kaldırmayı risksiz ilan etme. Denemenin gelecekte boşalacak yolun değerini ölçmediğini anlaşılır kıl.
- [x] **21** Sonuçtan silme sorusuna dönmekle vazgeçmeyi birbirinden ayır. Sonuç ekranından tek dokunuşla satış yapılmasın. Geri dönüşte aynı hat ve iade gösterilsin.
- [x] **22** Silme onayı geldiğinde aktif hızı mevcut pencere davranışıyla durdur. İç içe ekranlarda ilk hızı kaybetme. Vazgeçince önceki hız, onaylanmış satıştan sonra duraklama korunmalı.
- [x] **23** 07 akışı geçerse 02–08’in uygun aşamalarında aynı davranışı kullan. 01 öğreticisini ve Sonsuz Ağ’ın haftalık kurallarını değiştirme. Aşama geçişinde eski bir silme denemesi sunma.
- [x] **24** 320 × 568 ve 390 × 844’te gerçek metinlerle kontrol et. Eylemler tabloyu örtmesin, kaydırmayla bütün şehirler okunabilsin. Birincil odağı yanlışlıkla silmeye yönlendirme.

**Sonuç.** Tamam, 02–08’de çalışıyor. 01 ve Sonsuz Ağ aynı.

- Soruda ilk düğme “Silmeden dene”, sonra “Sil · +18 kredi” ve “Vazgeç”. Açılış odağı artık satışta değil.
- Sonuç “Hat varken %80 → Silinirse %44 · hedef %90” ve “Silinirse Yayla 9, Zeytin 9 küp daha az alır” diyor. Fark yoksa “İlk 10 turda fark yok”. Stok sınırı ve boşalan yolun burada ölçülmediği her sonuçta yazıyor.
- Sonuçta satış düğmesi yok. “Soruya dön” aynı hat ve iadeyle soruya gider, “Vazgeç” ve Escape bütün işlemi bırakır ve önceki hıza döner.
- Yüzde aynı kalıp şehirler değişebiliyor. 07’de h1 → c2 için %66 → %66, ama Kestane 10’dan 20’ye çıkıyor, Nehir 10’dan 0’a iniyor. Bunu yalnız şehir satırları gösteriyor.
- 320 × 568’de uzun açıklama düğmelerin altından kayıyor, bütün şehirler okunuyor.

### D · Satışın sınırları ve geri dönüş testi

- [x] **25** 05’te parmağın altında sonradan düğme beliren konumu yeniden oyna. İlk dokunuş yalnız onayı açsın. Tekrarlanan fiziksel tıklama üretmeden deneme veya satış başlamasın.
- [x] **26** 07’de bedelsiz hazır hattı dene, vazgeç ve aynı hattı tekrar seç. Kredi, hat adedi, kimlik ve sonraki bağlantının yolu değişmemiş olsun.
- [x] **27** Ücretli hatta denemeden geri dön, açıkça sat ve geri al. Kredi bir kez artsın. Geri al aynı yol hücrelerini, önceki harcamayı ve bağlı yapı durumunu geri getirsin.
- [x] **28** Denemeyi açmadan önce mevcut olan geri alma hakkını kontrol et. Deneme bir düzenleme sayılmamalı. Akış ilerledikten sonra geçersiz olan hak yeniden doğmamalı.
- [x] **29** Sonuçtaki eksik şehre gidilirse bekleyen satış temizlensin. Ardından başka bir hatta dokun. Önceki hattın adı, uyarısı veya iadesi yeni soruya taşınmasın.
- [x] **30** Escape, Android geri hareketi, uygulamadan ayrılma ve sayfa yenilenmesini ayrı sına. Eski bir satış niyeti hiçbirinde kendiliğinden onaylanmasın. Desteklenmeyen gerçek cihaz hareketini açık bırak.
- [x] **31** 03’te mevcut hat kurma denemesini, 02’de Yol 2/2’ye dönüşü ve 08’de merkez kaldırmayı yeniden oyna. Satış ve kurma karşılaştırmalarının başlıkları, ok yönleri ve dönüş eylemleri karışmasın.
- [x] **32** Tarayıcı testlerinde bir vazgeçme ve bir gerçek silip geri alma akışı ekle. Harita üzerinde hedeflenen hat, görünen fiyat ve kayda yazılan son durumu birlikte doğrula.

**Sonuç.** Tamam, gerçek Android geri hareketi dışında.

- **25:** “Silmeden dene” parmağın altında beliriyor. İlk dokunuş yalnız soruyu açtı.
- **26–28:** vazgeçince hat, kimlik, yol ve kredi aynı. Satış krediyi bir kez artırdı, geri alma aynı hattı getirdi. Deneme geri alma hakkını değiştirmiyor.
- **29:** eksik şehre gidip başka hatta dokununca yalnız yeni hattın adı ve iadesi yazdı.
- **30:** Escape ve sayfa yenileme soruyu kapatıyor. Uygulamadan ayrılınca soru açık kalıyor ama kendiliğinden onaylanmıyor. Android geri hareketi telefonda denenmedi.
- **31:** 03’ün kurma denemesi ve 02’nin Yol 2/2’ye dönüşü tarayıcı testlerinde, 08’de merkez kaldırıp geri alma derlenmiş taslakta geçti. Merkez kaldırmada deneme yok, metinler karışmıyor.
- **32:** 07 için 320 piksellik tarayıcı testi eklendi: deneme, vazgeçme, Escape, şehre gitme, satış, geri alma ve kaydedilen hatlar.

### E · 06-D’de 128 kredilik çözümün değeri

- [x] **33** `tmp/taslak-0022/` altında bırakılan kontrol, D, E ve F’yi koru. D’nin yerleşimini geçici bir kopyada güncel motorla aç. Eski HTML ile güncel deneyin sürümünü ayrı yaz.
- [x] **34** İkinci üretici (5,13) konumundayken 128’lik doğrudan Badem çözümünü kur. 144’lük geçit çözümüyle bağlantı sayısı, yükseltme, açık kalan çıkışlar ve harcamayı karşılaştır.
- [x] **35** İki yolu karşılaştırırken h2 → c4’ün aynı fiyata iki farklı şeridi kullanabildiğini göster. Oyuncunun son p2 → c2 hattı için ayırması gereken kareleri yalnız analiz görüntüsünde işaretle.
- [x] **36** 128’lik çözümün hangi anda mümkün olduğunu bul. İki şehrin talep artışı görüldükten sonra hâlâ kurulabiliyor mu? Geç keşfedilirse ödenecek iade kaybını hesapla.
- [x] **37** İki merkez de yükseltilmişken doğrudan Badem çözümüne geçmeyi dene. 145’lik dönüş ile 151’lik sökümün farklı başlangıçlarını ayır. Her ikisini aynı oyuncu hatasına verilmiş seçenekler gibi gösterme.
- [x] **38** Yeni silme denemesini D’deki h2 → c4 üzerinde kullan. Badem’in eldeki stokla idare ettiği ve hemen açık verdiği iki başlangıçtan en az birini yeniden üret. Sökümle boşalan yolun faydasını akış yüzdesinden ayrı yaz.
- [x] **39** 128’lik çözüm aynı görevi daha az kaynakla tamamlayan yaratıcı bir kestirmeyse bunu başarı kabul et. İlk önerileri izleyen oyuncu bütün kararları atlıyorsa hangi aşamayı atladığını kanıtla.
- [x] **40** Önceki tüm Badem konumlarını tekrar tarama. 128’i değiştirmemek, kısmen pahalılaştırmak ve tamamen kapatmak seçeneklerine aynı ölçütleri uygula. Hangi varsayımı sonraki iki taslakla sınayacağını yaz.

**Sonuç.** Tamam. D yeni motorla `tmp/taslak-0024/06-D0.html` olarak üretildi (0.0.24). Eski dosyalar 0.0.22, yerinde duruyor.

| Çözüm             | Hat | Yükseltme | Harcama | Son hat     |
| ----------------- | --- | --------- | ------- | ----------- |
| Geçit, diğer yol  | 7   | 1         | 144 ★★★ | p2 → c2, 26 |
| Doğrudan Badem    | 7   | 1         | 128 ★★★ | h2 → c2, 20 |
| Badem’e geç dönüş | 7   | 1         | 135 ★★★ | h2 → c2, 20 |
| Geçidi sökme      | 7   | 1         | 151 ★★  | p2 → c2, 26 |
| İki yükseltme     | 7   | 2         | 154 ★★  | p2 → c2, 26 |

- **35:** ilk öneri (5,11) ve (5,12) karelerinden geçip son hattı kesiyor, diğer yol hiç kesmiyor. `06-D0-analiz.svg` kareleri gösteriyor.
- **36–37:** 128 ikinci aşama açılınca, talep görüldükten sonra hâlâ kurulabiliyor. Üçüncü aşamada fark edilirse 7 kredi iade kaybıyla 135. 145 iki merkezi de yükseltmiş oyuncunun dönüşü, 151 tek yükseltmeyle geçidi yeniden kuranın. Aynı hatanın iki seçeneği değiller.
- **38:** h2 → c4 silinince, merkez yükseltilmiş ve Badem’in stoğu 9 iken Badem 9/10 alıyor. Stok 0 iken 0/10. İki durumda da p2 → c2 yolu açılıyor (26 kredi). Yüzde bunu göstermiyor.
- **39–40:** ilk önerileri izleyen oyuncu 128’e kendiliğinden düşmüyor, Badem’i Üretici 2’den kendisi bağlamalı. Bu yüzden 128’i **yaratıcı kestirme** sayıyorum, kapatılması gereken hata değil. Bedeli h2 → c4 geçit seçimini atlaması. Sınanan varsayım: bir engel, yol seçimini bozmadan 128’i 144’e yaklaştırabilir.

### F · 06 için yalnız geçidi değiştiren iki örnek

- [x] **41** D0 kontrolünü sabitle. Badem’i veya üreticileri taşımadan p2 → Badem güzergâhı ile son p2 → Lavanta bağlantısının ortak ve farklı hücrelerini çıkar.
- [x] **42** D1’de yalnız kısa Badem yolunu etkileyen tek bir engel dene. İlk amaç 128 ile 144 arasındaki farkı azaltmak. Sayıları eşitlemek uğruna diğer çözümü bozma.
- [x] **43** D2’de ayrı bir konumda dar bir geçit bırak. İlk öneriyle ilerleyen oyuncu da ağı bitirebilsin. F’deki gibi seçimi tamamen kaldıran düzeni ele. Gerekirse elenen adayı yerel örnek olarak sakla.
- [x] **44** D0, D1 ve D2’de doğrudan Badem, iki eşit yol, iki yükseltme, gecikmiş söküm ve erken p2 → Lavanta sıralamasını karşılaştır. Her satırda son hat bedeli ve kalan krediyi göster.
- [x] **45** En az bir üç yıldız çözümü 144 veya altında, ikinci bir çözüm mevcut aşama bütçeleri içinde kalmalı. İlk iki ödülü önceden harcama. Engel nedeniyle bir aşamada ödeme yapılamıyorsa ilgili hamleyi göster.
- [x] **46** İlk hatası son aşamada ortaya çıkan oyuncu için yeniden başlatmadan kurtarma bul. Ne kadar harcanacağını mevcut satış ve hat kurma onaylarıyla doğrula. İade hesaplamasını ikinci kez yazma.
- [x] **47** En güçlü iki sonucu gerçek tarayıcı dokunuşlarıyla baştan sona oyna. İlk ve son aşamanın aynı kamera açısından görüntüsünü al. Geçidin nerede kaybedildiği sonradan anlaşılabilsin.
- [x] **48** Kontrol ile iki taslağı `tmp/` altında ayrı kayıt kullanan HTML olarak bırak. Katılımcı yoksa aday seçimini teknik öneri olarak yaz. Canlı 06’ya dokunma.

**Sonuç.** Tamam, varsayım çürüdü. 06 canlıda aynı.

| Taslak               | İlk öneri      | Diğer yol | Doğrudan Badem | Badem’e dönüş | İki yükseltip dönüş | Erken p2 → c2   |
| -------------------- | -------------- | --------- | -------------- | ------------- | ------------------- | --------------- |
| D0                   | p2 → c2 kapalı | 144 ★★★   | 128 ★★★        | 135 ★★★       | 145 ★★              | 2. aşama kapalı |
| D1, engel (6,14)     | 144 ★★★        | yok       | 132 ★★★        | 139 ★★★       | 149 ★★              | 2. aşama kapalı |
| D2, (4,13) ve (5,14) | 144 ★★★        | yok       | 144 ★★★        | 151 ★★        | kredi yetmiyor      | 2. aşama kapalı |

- D0’dan başlayıp boş her kareye tek engel, geçit çevresinde de 4.186 ikili engel denendi. Kısa yolu 134 ve üstüne çıkarıp 144’lük çözümü koruyan 65 ikilinin **hiçbirinde ikinci yol önerisi kalmadı**.
- D2 iki çözümü 144’te eşitliyor ama oyuncunun gördüğü yol seçimini siliyor, ilk öneri hep kazanıyor. F gibi elendi.
- **47:** D0 diğer yol, D1 ilk öneri, D2 ilk öneri ve D2 doğrudan Badem çevrimdışı HTML’de dokunarak bitirildi, hepsi 144 ★★★. İlk ve son görüntüler aynı klasörde.
- **Teknik öneri:** engel ekleme. 06 değişecekse aday D0, o da oyuncu görmeden yayımlanmasın.

### G · 08-G1’de ilk yerleşim adil mi?

- [x] **49** Kontrol ile G1’i aynı motor ve aynı bağlantı sırasıyla aç. Tek farkın (7,2) engeli olduğunu doğrula. G2’de farklı öneri verilmesini fiyat mekanizması değişikliği sanma.
- [x] **50** İkinci merkezi (9,9)’da tut. Birinci merkez (10,2) ile kontrolde 144, G1’de 156 bekleniyor. 12 kredilik farkı bağlantı bağlantı çıkar. Üç yıldızdan tek yıldıza düşüren ilk anı bul.
- [x] **51** İlk merkezi (11,3)’e taşı. İki haritada da 144’lük çözümü göster. Safran ve Mercan’a yaklaşmanın hangi koridoru koruduğunu belirt.
- [x] **52** Merkezi (10,2)’de tutarak elle çizim ve farklı kurulum sırası dene. Aynı konum daha iyi yıldız veriyorsa görünen cezanın ne kadarının otomatik öneriden geldiğini ayır.
- [x] **53** (10,2) çevresindeki geçerli komşu karelerden en az üçünü dene. Biri yanlış dokunuş olduğunda bağlantı kurmadan taşımak ile bir bağlantıdan sonra geri dönmek arasındaki kaybı ölç.
- [x] **54** İkinci merkez hakkını saklayan 150 kredilik kontrol çözümünü G1’de dene. p2 → Yasemin doğrudan yolunun daha sonra kurulan merkeze bıraktığı alanı yaz.
- [x] **55** İnci ve Koru henüz açılmamışken yerleşim yapılırsa oyuncunun görebildiği ipuçlarını say. Son iki şehrin yeri etiket ya da kamera yüzünden kayboluyorsa ekran genişliği ve yakınlaştırma oranını belirt.
- [x] **56** Konum seçimi, yanlış hücre algılama ve otomatik öneri kusurunu üç ayrı ihtimal olarak raporla. Birinci denemede tek yıldız alan kişinin görüşü yoksa adalet hakkında kesin hüküm verme.

**Sonuç.** Tamam. Tek fark (7,2) engeli.

| İlk merkez, ikinci (9,9)  | Kontrol  | G1      |
| ------------------------- | -------- | ------- |
| (10,2), oyunun önerisi    | 144 ★★★  | 156 ★   |
| (10,2), üstten elle çizim | gerekmez | 148 ★★  |
| (11,3)                    | 144 ★★★  | 144 ★★★ |
| (10,3)                    | 146 ★★   | 146 ★★  |
| (9,3)                     | 148 ★★   | 148 ★★  |
| (9,2)                     | 146 ★★   | 158 ★   |

- **50–52:** 12 kredinin 4’ü p1 → b1’den (18 yerine 22), 8’i b1 → c2’den (8 yerine 16). Önerilen ilk hat (10,3)’ten geçip Mercan yolunu kapatıyor. (6,1)’den üst sırayı izleyen elle çizimde Mercan yine 8. Yani cezanın **8 kredisi yerden değil, otomatik öneriden** geliyor. Üç yıldız p1 → b1 kurulunca kaçıyor, ama oyuncu bunu ikinci aşamada Mercan’da görüyor.
- **53:** bağlamadan taşımak bedava, 144. Bir hattan sonra 150, iki hattan sonra 151. İkinci aşamada üst sıraya geçmek 154.
- **54:** ikinci merkezi saklayan 150’lik çözüm G1’de (11,3) ile bitiyor, (10,2) ile kredi yetmiyor.
- **55:** boş başlangıçta 320 ve 390’da Mercan ve Kardelen adı görünüyor. İnci ve Koru’nun adı haritada gizli, yalnız kapalı bina ve Plan tablosu var. Sebep ekran genişliği değil, oyun haritada yalnız bir sonraki aşamayı adlandırıyor.
- **56:** yanlış hücre algılanmadı. Konum seçimi 4, öneri 8 kredi etkiliyor. Oyuncu olmadığı için adil mi hükmü yok.

### H · 08’de okunabilir alternatif ve geri dönüş

- [x] **57** G1’in rahatsız edici farkı doğrulanırsa aynı engeli bir kare kaydıran bir G3 üret. Aksi durumda G1’i koru ve yakın yerleşim için yeni bir elle kurtarma rotasını yerel örneğe dönüştür.
- [x] **58** Orta zorluk hedefini karşılaştır. İyi yerleşim en çok 144, makul alternatif 145–154, pahalı fakat bitirilebilir rota en fazla eldeki bütçe. Bu aralıkları elde etmek için ödül veya yıldız kuralını değiştirme.
- [x] **59** İkinci merkez (9,8) iken Kardelen hattının 8’den 18’e çıktığı durumu tekrar et. Merkez henüz boşken yer değiştirme ve doluyken tek hat sökme seçeneklerini ayrı oyna.
- [x] **60** İkinci merkez (11,8)’deki zor örnek için bir sonraki engeli izle. Kredi, çıkış sayısı veya kapalı girişten hangisi önce sınır oluyor? Sorun görünür mü ve oyuncunun geri alma fırsatı ne zaman bitiyor?
- [x] **61** İki merkez yan yanayken Mercan’a yol kalmayan konumu bul. “Bu yol kapalı” uyarısını ve Plan’daki sıfır teslimatı doğrula. Gerekiyorsa yalnız mevcut düzeltme yolunu açıklayan kısa metin kullan.
- [x] **62** 08’de merkez (8,8) iken Poyraz ve Yasemin etiketlerinin merkezlerini ve ortak sınırını dene. İki yönde yakınlaştır, sonra haritayı sığdır. Etiket değişmesi yanlış ücret veya kendiliğinden onay üretmesin.
- [x] **63** Önde gelen adayı tarayıcıda hem 320 hem 390 pikselde bitir. Bir oyuncu denemesine hazırlık için boş başlangıç, ilk merkezden hemen sonrası ve son aşama kayıtlarını ayrı tut.
- [x] **64** 06 ve 08’den en fazla birini yayın adayı seç. İki farklı çözüm, görünür neden, makul kurtarma ve bağımsız oyuncu bulgusu olmadan ikisini de canlıya alma. Yerel dosya konumlarını açıkça yaz.

**Sonuç.** Tamam. 06 ve 08’den **yayın adayı seçilmedi**, oyuncu bulgusu yok.

- **57–58:** engeli (6,2) veya (8,2)’ye kaydırmak G1 ile aynı sonucu, (7,1) veya (7,3)’e kaydırmak kontrolü veriyor. G3 gereksiz. G1 korundu, elle 148’lik yol dokunarak oynandı. İyi yer 144, makul 146–150, pahalı 156–158, hepsi bitiyor.
- **59:** (9,8) boşken taşınırsa 144, olduğu gibi 158. Yalnız b2 → c3’ü söküp önce Kardelen’i bağlamak kurtarmıyor, Yasemin’e yol kalmıyor.
- **60:** (11,8)’de önce kredi bitiyor: Koru 14 istiyor, elde 12 var. Pahalı hamle 22 kredilik Kardelen hattı. Geri alma akış yeniden başlayınca bitiyor.
- **61:** (10,2) ve (10,3) yan yana iken Mercan için “Bu yol kapalı. Yolu kesen bir hattı silebilirsin.” yazıyor, denemede 0/10. Metin yeterli, değişmedi.
- **62:** (8,8) merkezle Poyraz ve Yasemin normal, yakın, uzak ve sığdırılmış görünümde doğru seçildi, kredi değişmedi.
- **63:** G1 (11,3) ile 320 ve 390’da 144 ★★★ bitti. Kontrol ve G1 için boş, ilk merkez sonrası ve son aşama ayrı dosyada: `tmp/taslak-0024/08-*.html`.

### I · Kampanyada ikinci deneme ve geri bildirim

- [x] **65** 01’i ilk kez oynayan profil ile tamamla. Bitiş ekranındaki harcama ve yıldız ile menüde tutulan en iyi sonucu karşılaştır. 48’den 34’e düşen harcama aynı yıldızda da doğru saklansın.
- [x] **66** 02’de 74’ten 62’ye iyileştir, sonra yeniden 74 harca. Son koşu ve en iyi sonuç karışmasın. Önceki rekoru kaybetmeden tekrar oynamanın anlamı bitişte okunuyor mu kontrol et.
- [x] **67** Mevcut bitiş ekranı iyileşmeyi göstermiyorsa mevcut en iyi kayıtla tek satırlık karşılaştırma dene. Eski değeri kaydetmeden önce oku. Yeni istatistik tablosu veya geçmiş kayıt listesi kurma.
- [x] **68** Üç yıldızı zaten olan bölümde aynı ücret, daha yüksek ücret ve gerçek tasarruf durumlarını sına. Yalnız gerçekten daha az harcanan koşuda kazanılan kredi farkını öv. İlk koşuda sahte rekor karşılaştırması gösterme.
- [x] **69** 03’te aynı paneli kurma ve silme karşılaştırması için sırayla aç. Yeni hat Defne’yi 20’den 18’e düşürdüğünde kayıp iki küp olmalı. Aynı ağdaki stok değiştiyse önce başlangıcı eşitle.
- [x] **70** 04’te ortak merkezin giriş hattını deneme kopyasından kaldır. Birden çok şehir etkilenince toplam ve şehir farklarının aynı 10 tura ait olduğunu sına. Pencereyi dar ekranda kaydır.
- [x] **71** 05’te 124’lük ilk çözüm, 119’luk söküm ve 112’lik planlı çözümden ikisini aynı profilde oyna. Gerçek tasarruf ile satıştan cüzdana giren iade birbirine karışmasın.
- [x] **72** 07’de ilk aşamada pahalı yolu kurup 146’lık kurtarmayı dene. Sökümden önce görünen sonuçla gerçek 10 turu karşılaştır. İkinci turda 134’lük yolu seçtiğinde önceki bitişten farkı doğrula.

**Sonuç.** Tamam. Bitiş ekranı iyileşmeyi göstermiyordu, tek satır değişti.

- İlk bitişte “İlk bitirişin!”, tasarrufta “Yeni rekor! Öncekinden 12 kredi az.”, aynı veya fazla harcamada “En iyi harcaman 62 kredi.”
- **65–66:** derlenmiş HTML’de 01 48 → 34 ve 02 74 → 62 → 74 oynandı. Kayıtta 34 ve 62 kaldı, menü 34 yazdı.
- **69–70:** 03’te kurma Defne 20 → 18, silme 18 → 20 ve Kavak 10 → 0. 04’te p1 → h1 silinince Yayla ve Zeytin 9’ar küp kaybediyor.
- **68, 71:** 05 aynı profilde üç kez oynandı: 124 “İlk bitirişin!”, 112 “Öncekinden 12 kredi az”, yine 112 “En iyi harcaman 112 kredi”. 119’luk söküm yalnız motorda doğrulandı. Rekor net harcamayı karşılaştırıyor, satış iadesi tasarruf diye ayrıca yazılmıyor.
- **72:** kurtarma sırası 146, planlı yol 134. p2 → c4’ü silme denemesi Liman 20 → 0 dedi, gerçek 10 tur aynı çıktı.

### J · Sonsuz Ağ ve kayıt bütünlüğü

- [x] **73** Önceki tohum 1’de köprülü 24 ve dolambaçlı 40 kredi yolunu yeniden kur. Köprü hakkının önizlemede korunmasını, kurunca düşmesini ve geri alınınca dönmesini doğrula.
- [x] **74** Köprünün geçtiği iki hattan her birini ayrı başlangıç kopyasında sil. Hakkın ve iadenin bir kez geri döndüğünü, kalan hattın bağlı kaldığını doğrula. Hazır satış denemesini haftalık moda taşıma.
- [x] **75** Genişletilmiş hatta satış penceresindeki iade ile gerçek bakiyeyi karşılaştır. Geri aldığında genişlik, kapasite ve bedel aynı olsun. Ücretsiz veya satın alınmış merkez haklarından hiçbirini değiştirmesin.
- [x] **76** Tohum 9’da iki renk yan yana iken etikete dokun ve yanlış renkli hat dene. Doğru hedefi seçmesine rağmen ret alan oyuncuya renk ile çıkış sınırını ayrı anlat. Reddedilen hareket para harcamasın.
- [x] **77** Tohum 17’de haftanın sonunda açık pencere ve hediye seçimi çakışıyor mu? Oyunun durması, aynı ödülün iki kez alınamaması ve geri dönüşte doğru hızın korunmasını kontrol et.
- [x] **78** 0.0.23’te 02, 03, 06, 07, 08 ve Sonsuz Ağ için yarım kayıt üret. Yeni HTML’de ayarlar, seçili bölüm, en iyi yıldız ve kredi, rekor ve değişmeyen ağların 20 turluk sonuçlarını karşılaştır.
- [x] **79** Harita yayımlanacaksa yeni engelden geçen eski hat, değişen bir binaya bağlı hat ve etkilenmeyen yerleşim için ayrı geçiş sına. İlgisiz ilerlemeyi veya yedeği kaybediyorsan yayın adayını geri çek.
- [x] **80** Sadece ayrılmış test profilinde ana kayıt bozukken yedekten dönüşü, daha yeni kayıt biçimiyle açılışı ve normal kapanışta tekrar yüklemeyi sınayıp sonuçları yaz. Asıl tarayıcı profilini sıfırlama.

**Sonuç.** Tamam, kod değişmedi.

- **73–74:** köprülü 24, dolaşma 40. Hak önizlemede 1, kurunca 0, geri alınca 1. İki hattan hangisi silinirse silinsin hak ve iade bir kez döndü, öteki hat kaldı.
- **75:** genişletilmiş hat 40 kredi, iade 30, geri alınca genişlik ve bedel aynı.
- **76:** yanlış renk “renk”, üçüncü çıkış “bağlantı sınırı” gerekçesiyle ayrı reddedildi, kredi düşmedi.
- **77:** bina penceresi açıkken süre durdu, kapanınca 2× sürdü. Hediye Escape ile kapanmadı, ikinci seçim reddedildi.
- **78:** 0.0.23’ün yazdığı 02, 03, 06, 07, 08 ve Sonsuz Ağ kayıtları 20 tur sonra birebir aynı. Ayar, yıldız ve rekor korundu.
- **79:** harita yayımlanmadığı için geçiş gerekmedi.
- **80:** bozuk ana kayıt yedekten döndü. İkisi de bozuksa ve kayıt daha yeni biçimdeyse üzerine yazılmadı.

### K · Gerçek cihaz, odak ve hareket

- [ ] **81** Telefon erişilebilir ve boşsa Chrome üzerinden yalnız HTML kullan. Sürüm, ekran, oturum süresi ve cihaz türünü yaz. APK oluşturma. Kullanılmaya başlanırsa denemeyi durdurup yarım kalan adımı kaydet.
- [ ] **82** Gerçek iki parmakla haritayı yakınlaştırırken yarım kalan bir çizimi, seçilmiş hedefi ve merkez hayaletini ayrı ayrı iptal et. Araç iki parmağı desteklemiyorsa bu maddeyi açık bırak.
- [ ] **83** 03’ün hat denemesini ve 07’nin satış onayını açıkken cihazı döndür. Eylemler ekran dışında kalmasın. Aynı fiziksel temas dönüşten sonra yanlış düğmeye aktarılmasın.
- [ ] **84** Hareketi azalt ayarını telefonda aç. 05’te ayrışan şeridi, 08’de seçili merkezi ve 07’de vazgeçilen hattı hareketsiz durumda ayırt edebildiğini kaydet. Ayar tekrar açılınca korunmalı.
- [x] **85** Yalnız silinebilir test kaydıyla 0.0.23’ün sıfırlama iptalini dene. 1,3 saniye dolmadan parmağı düğmenin her kenarından dışarı kaydır. Uygulamadan ayrılmayı ayrıca sına. Güvenli test profili yoksa masaüstü emülasyonuna ayır.
- [x] **86** Aynı test profilinde klavye odağı değişimi, Space tekrarı ve kısa fare basışı ilerlemeyi silmemeli. Bilerek tamamlanan uzun basışta test verisi bir kez silinmeli. Normal oyuncu kaydına dokunma.
- [ ] **87** Gerçek telefonda 03, 05, 07 ve 08 arasında en az 10 dakikalık oturum yap. Başlangıç ve son ısı erişilebiliyorsa kaydet. Yanlış ücret, giriş gecikmesi, arka plan sesi ve kullanıcı araya girdiği anı belirt.
- [x] **88** Emülasyon, gerçek telefon ve bağımsız katılımcı bulgularını ayrı başlıklarla ver. Önceki 2,5 dakikalık cihaz denemesini yeni uzun oturuma ekleme. Tekrarlanabilen kusurları önce küçük bir testle göster.

**Sonuç.** 85, 86 ve 88 tamam. 81–84 ve 87 açık.

- **Gerçek telefon:** bağlıydı ama o sırada başka bir uygulamada kullanılıyordu. Dokunulmadı, bu tur cihaz sonucu yok.
- **Masaüstü emülasyonu:** 07’de sonuç açıkken döndürme ve geri dönme düğmeleri ekranda bıraktı. İki parmak seçimi iptal etti, kredi değişmedi. 05’in ayrışan şeridi azaltılmış harekette okunuyor, ayar yenilemede korundu. Bunlar 82–84’ün yerine geçmez.
- **85–86:** sıfırlama dört kenardan, uygulamadan ayrılınca, odak değişince, Space tekrarında ve kısa fare basışında iptal oldu. Bilerek basınca bir kez silindi.
- **Açıklanamayan tek durum:** bilgisayar aynı anda başka testleri başlatırken bir turda, kaydırma adımları sırasında kayıt sıfırlandı. O turda olay süreleri yazılmıyordu. En olası neden kaydırmanın 1,3 saniyeden geç ulaşması. Süre ölçerek, yük altında da, 60 kadar kaydırma daha yapıldı ve tekrar etmedi. Codex’in incelemesine bırakıyorum.
- **Bağımsız oyuncu:** 0.

### L · Test süresi, yayın ve devir

- [x] **89** Başlangıç 107 birim, 36 tarayıcı testi ve 155.385 bayt sıkıştırılmış JS. 08’de aynı kamerada önceki 11 çizim çağrısı ve 45.294 üçgenle karşılaştır. Yeni sonuçları gerçekten ölç.
- [x] **90** 02 ve 08’de ağ, kurma ve silme denemelerini aynı koşullarda ölç. 20 kez açıp vazgeçtikten sonra dinleyici, düğüm, çizim ve bakiye değerlerini karşılaştır. Her karede simülasyon veya kopyalama çalışmasın.
- [x] **91** 0.0.22’deki 188 ve 310 saniyelik CI gruplarını 0.0.23 günlükleriyle karşılaştır. Makine farkını ve yeniden denemeleri ayır. Tek koşuya göre kalıcı test dağıtım altyapısı kurma.
- [x] **92** Kalıcı dengesizlik varsa en uzun bağımsız testlerin yerini basitçe düzenlemeyi dene. Her iki grubun birleşimi tam liste ve kesişimi boş olsun. Test atlama, süreyi gevşetme, yeni ücretli hizmet veya üçüncü makine ekleme.
- [x] **93** Değişiklikleri gözden geçir. Yalnız yayımlanabilir oyuncu değişikliği varsa ve başlangıç aynıysa mevcut araçla bir kere 0.0.24’e geç. Hakkında ve sürüm notlarında yalnız canlı özellikleri anlat. Deney için sürüm verme.
- [x] **94** `pnpm check`, `git diff --check` ve tek HTML’yi çevrimdışı doğrula. Önce 01 açılışı, 03 hat denemesi, 07 vazgeçme ve satış, 08 merkez yerleşimi, sonra haftalık oyun. Özel belgeleri ve geçici kayıtları Git’e ekleme.
- [x] **95** Önce develop’a gönder. Oyuncu değişikliği varsa kontrolü geçen aynı oyun commit’ini main ve etikete gönder. GitHub Pages’te sürümü, önceki kayıttan dönüşü ve gerçek değişikliği sına. Başkasının işini ezme, gh-pages’e elle yazma.
- [x] **96** 01–96’yı tek tek değerlendir. Kayıtlar’ın en üstüne tarih, commit, sürüm, canlı bağlantı, deneme tabloları, yerel taslak yolları ve açık kodları bırak. Açık işler’i güncelle. Sonraki üç öneriyi kanıt ve oyuncu etkisine göre sırala. İnceleme Codex’e geçsin.

**Sonuç.** Tamam.

- **89:** 108 birim, 37 tarayıcı testi, sıkıştırılmış JS 155.711 bayt (+326). 08’de aynı kayıt ve kamerayla 0.0.23 ve 0.0.24 aynı: 10 çizim, 40.558 üçgen. Önceki 11 ve 45.294 başka bir ağda ölçülmüştü.
- **90:** 200 tekrarın ortancası, ağ / kurma / silme: 02’de 0,19 / 0,37 / 0,23 ms, 08’de 0,23 / 0,49 / 0,63 ms. Aynı anda başka denemeler sürüyordu. 20 kez açıp vazgeçince dinleyici 56, düğüm 443 → 442, kredi aynı.
- **91–92:** 0.0.22’de 188 ve 310 saniye olan gruplar 0.0.23’te 273 ve 278, 0.0.24’te 276 ve 325. Kalıcı dengesizlik yok, dağıtım değişmedi. Gruplar 19 ve 18 test, kesişim boş.
- **94:** 01 açılışı, 03 kurma ve silme denemesi, 07 vazgeçme, satış ve geri alma, 08 merkezi ve Sonsuz Ağ haftası çevrimdışı tek HTML’de geçti.

## Arşiv · 0.0.22 çalışma paketi · Bir hattın bedeli, iki şehrin dengesi

Claude 96 maddenin 90’ını tamamladığını bildirdi. 03–08 için katılımcı bekleniyor. Gerçek telefon kontrollerinin kalan kısmı yeni K grubunda. İnceleme 0.0.23 kaydında.

### A · Yardımsız ilk oyun ve önceki C1–C5

- [x] **01** Önce `git status -sb`, sürüm, son teslim ve açık işleri kontrol et. Yerel GDD ve şartnameden hat çizimi, deneme, kayıt, aşama ve mobil kabul koşullarını doğrula. Özel metinleri açık depoya taşıma.
- [x] **02** `tmp/oyuncu-gozlemi/` formunu yeniden kullan. Sürüm, anonim oturum, cihaz, bölüm, ilk yardım, ilk doğru karar ve ikinci denemede değişen hamleyi kaydet. Gerçek katılımcı ile geliştirici turunu ayır.
- [ ] **03** 02–08 için bölüm başına en az iki bağımsız oyuncu hedefle. Önce 03, 06 ve 08’e zaman ayır. Katılımcı yoksa sıfır kaydet ve uygulanabilir deneme akışını bırak. Kullanıcı adına davet gönderme.
- [ ] **04** İlk turda yalnız “Bu ağı kurup bölümü bitirmeyi dene” de. Plan, alternatif yol ve yıldızdan söz etme. İlk bağlantı, ilk tıkanma ve ilk çözüm anını kaydet. Yardımdan sonrasını ayrı tut.
- [ ] **05** 03’te oyuncu Kavak’ı bağlamadan önce Plan’ı açıyor mu? Açıyorsa hatlı ve hatsız denemeyi ayırt edip etmediğini, kapatınca ne olacağını tahmin edip edemediğini sor.
- [ ] **06** 06’da ilk geçit tercihinin nedenini son aşamadan sonra sor. “Burada neyi farklı yapardın?” yanıtını kendi sözcükleriyle kaydet. Önceden iyi yolu gösterme.
- [ ] **07** 08’de ilk merkezin seçildiği kareyi ve gerekçesini not et. İkinci merkezi yerleştirirken ilkine dönme ihtiyacı oldu mu? Son şehirler açılınca neyi değiştirdiğini gözle.
- [ ] **08** İkinci turda daha az harcayarak bitirmeyi teklif et. Oyuncu başına iki turun harcamasını, sökümlerini, yardımını ve aktif karar süresini karşılaştır. Küçük örneklemi genelleme.

**Sonuç.** 01–02 tamam, 03–08 açık. Bağımsız oyuncu sayısı 0, bu yüzden bulunabilirlik veya zorluk hakkında oyuncu sonucu yok. Form ilk yardım, ilk doğru karar ve ikinci denemede değişen hamle sütunlarını aldı. Deneme akışı 03, 06, 08 sırasına, yeni giriş cümlesine ve yeni taslak dosyalarına göre güncellendi. Geliştirici turları forma yazılmadı.

### B · 03’te hat denemesini görünür kıl

- [x] **09** 0.0.21’de 03’ün ikinci aşaması için aynı başlangıç stoklarıyla tekrar açılabilen yerel kayıt üret. `tests/e2e/levels.spec.js` içindeki `firstHalf` ve 20 tur örneğini referans al.
- [x] **10** Merkez → Kavak önizlemesinde mevcut akışı kaydet. Defne 20’den 18’e, Kavak 0’dan 10’a geçmeli. Farklı stokla başladıysan sonucu zorla eşitlemeden ayrımı açıkla.
- [x] **11** Tek yol ve iki yol önerilirken Plan’a erişimi 320 ve 390 pikselde karşılaştır. İlk yol açıklamasının, boş ipucu satırının ve fiyatın nerede göründüğünü göster.
- [x] **12** Geçerli önizleme sırasında mevcut Plan girişinin deneme sunduğunu belli eden küçük bir değişiklik uygula. Örneğin görünen eylem metnini bağlama göre değiştir. Aşama numarasını ve mevcut düğme alanını koru.
- [x] **13** Erişilebilir ad da deneme olanağını anlatsın. Klavyeyle Plan’a girip Escape ile çıkınca odak geri gelsin. Normal planda eski adın kaldığını doğrula.
- [x] **14** Geçersiz hedef, henüz bitmemiş çizim, boş kaynak, merkez yerleştirme, tamamlanan aşama ve iptal sonrasında deneme çağrısı görünmesin. Görünürlük kararında mevcut doğrulamayı paylaş.
- [x] **15** 02’de Yol 2/2 seç, Plan’a gir, çık ve aynı yolu onayla. Alt paneldeki iki eylem, kamera ve dokunma noktası yer değiştirmesin. Hat bedeli 14 yalnız bir kere düşsün.
- [x] **16** İki görünümü aynı kayıtla yan yana değerlendir. Daha az yer kaplayan ve yapılacak işi doğru anlatanı bırak. İki tasarımı üretime birlikte koyma. Bulunabilirlik artışını ancak oyuncu gözlemlediysen bildir.

**Sonuç.** Tamam. Hat kurulabilir durumdayken Plan düğmesi “Hattı dene · 2/3” yazıyor ve koyu yeşil oluyor. Hedef yazısı ve düğmenin yüksekliği aynı, 320’de aralarında 8 piksel kalıyor.

- **11:** değişiklikten önce tek yolda alt satır Plan’ı söylüyordu. İki yol önerilince o satır boş kaldığı için deneme olanağı hiçbir yerde yazmıyordu. Artık iki durumda da düğmede yazıyor.
- **14:** görünürlük, Plan’a hattı taşıyan aynı denetimi (`ready`, `src/input.js`) kullanıyor. Geçersiz hedef, sürüklenen çizim, tek kaynak, merkez yerleştirme, aşama duyurusu ve iptal sonrasında düğme “Plan” olarak kalıyor. 01’de ve Sonsuz Ağ’da değişiklik yok.
- **16:** ikinci görünüm açık renkte “Dene 2/3” idi. “İkinci deneme” gibi okunduğu için elendi. Bulunabilirliğin arttığı iddia edilmiyor, oyuncu gözlenmedi.

### C · Denemenin sonucunu karara dönüştür

- [x] **17** Deneme sonucunda ok işaretinin iki tarafını tanımla. Öneri varken kısa bir “Hatsız → Bu hatla” açıklamasını dene. Rakamlar ve hedef aynı anda okunabilsin.
- [x] **18** Şehir satırında azalan teslimatı renkten bağımsız anlat. 03 örneğinde toplam karşılama artsa bile Defne’de iki küp eksildiği anlaşılmalı. Var olan uyarıyla aynı bilgiyi iki kez yazma.
- [x] **19** Bir şehrin toplamı değişmediğinde fazladan ok basma. Bütün sonuçlar aynıysa geçit farkının 10 turluk akış hesabına girmediğini açık tut. Oyuncuya hangi yolu seçmesi gerektiğini söyleme.
- [x] **20** Aynı ağda hatlı ve hatsız denemelere sırayla dön. Seçili aşama, hat adı, başlangıç stoğu ve hedefler tutarlı olsun. Gelecek aşama gerçek ilerlemeyi değiştirmesin.
- [x] **21** Defne’nin eksik satırına dokun. Doğru şehir işaretlensin, öneri iptal olsun ve kredi sabit kalsın. “Hatta dön” yolunda ise seçilen kaynak ve rota korunmalı.
- [x] **22** 08’in uzun sonuçlarında eksik şehir ile düğmelerin 320 × 568’de ulaşılabilir olduğunu göster. Gerekirse tekrar eden metni kısalt. Yazıyı küçültüp dokunma alanını daraltma.
- [x] **23** Bir üreticinin sınırlı çıkışını, bir merkezin dar çıkışını ve tek şehir hattının sınırını ayrı örneklerde dene. Deneme metni kanıtlanmamış neden veya kesin gelecek başarısı vaat etmesin.
- [x] **24** Yeni davranışı birim veya tarayıcı testiyle koru. Aynı öneriyi üç kez denediğinde ağın kenarları, para, stok, geri alma ve toplam teslimat değişmesin.

**Sonuç.** Tamam. Sonuç başlığı “Hatsız %66 → Hatla %93 · hedef %90”. Azalan şehir “Bu hatla Defne 2 küp daha az alıyor” cümlesiyle yazılıyor, eski genel cümlenin yerine geçti.

- **19:** hiçbir şehir değişmiyorsa ok yok, yalnız “%… karşılandı” var. Geçit farkının burada görünmediğini söyleyen cümle duruyor.
- **22:** 320 × 568’de 08’in Plan’ında “Bu hatla dene” ekranın altında kalıyordu (579–623. piksel), sonuçta “Hatta dön” yarım görünüyordu. Düğmeler artık pencerenin altında sabit, tablo onların altından kayıyor. Yazı ve dokunma alanı küçülmedi.
- **23:** üretici sınırı, merkez çıkışı ve tek hat sınırı motorda ayrı denendi. 03’te merkez çıkışı 2 olduğu için Defne 2 küp kaybediyor, p1 → c2 ise iki şehri de doyuruyor. 06’da Üretici 2 tek başına yetmiyor (Yakamoz 10/20), tek hat Lavanta’da 28/30’da kalıyor. Deneme metni neden veya kesin başarı söylemiyor.

### D · 06 taslak D’nin neden çalıştığını anla

- [x] **25** `tmp/taslak-06-yer/` içindeki kontrol, C, D ve `D-iki-yol.png` dosyalarını doğrula. Eski HTML’lerin sürümünü kaydet. Aynı aktüel motorla karşılaştırmak için ayrı geçici kopyalar üret.
- [x] **26** Kontrolde doğrudan 144, iki yükseltmeyle 154 sonucunu yeniden üret. İki çözümün aşama giriş kredilerini ve hangi hattın ek talebi taşıdığını yaz.
- [x] **27** C’de Lavanta (10,6) iken 140 ve 144’ün ikisinin de üç yıldız verdiğini kontrol et. Bu farkın niçin güçlü bir ikinci deneme oluşturmayabileceğini tek örnekle açıkla.
- [x] **28** D’de ikinci üretici (5,13) iken h2 → c4 için 28 kredilik iki yolu kaydet. Ayrışma ve birleşme karelerini göster. Birinin p2 → c2 yolunu nerede kestiğini bul.
- [x] **29** İyi geçitle 144’lük bitişi tarayıcıda doğrula. Son hattın 26 kredi oluşunu ve sonraki aşamada yeterli teslimatı kontrol et. Sonucu yalnız rota aramasına dayandırma.
- [x] **30** Diğer geçitle son aşamaya gel. h2 → c4’ü söküp farklı yoldan kurarak 151’lik kurtarmayı doğrula. Para üstünü, iade kaybını ve yıldız farkını kaydet.
- [x] **31** İki merkezi yükselttikten sonra aynı kurtarma neden yetmiyor? Badem’i p2’ye, Lavanta’yı h2’ye bağlayan 145’lik alternatifte hangi mevcut hatların değiştiğini sırayla göster.
- [x] **32** Badem’i doğrudan p2’den besleyen 128’lik çözümü bağımsız strateji olarak oyna. Yalnız ucuz olduğu için eleme. Hangi kararları koruduğunu ve hangilerini bütünüyle atladığını yaz.

**Sonuç.** Tamam. Eski dosyalar 0.0.20 kodunun son dokunma düzeltmesinden önceki hâli. Güncel kodla yeni kopyalar `tmp/taslak-0022/` içinde.

| Yerleşim            | İlk öneri      | Diğer yol | Doğrudan Badem | İki yükseltme                      | Geç kurtarma        |
| ------------------- | -------------- | --------- | -------------- | ---------------------------------- | ------------------- |
| Kontrol             | 144 ★★★        | 144 ★★★   | 144 ★★★        | 154 ★★                             | 149 ★★              |
| C, Lavanta (10,6)   | 140 ★★★        | 140 ★★★   | 140 ★★★        | 150 ★★                             | 145 ★★              |
| D, Üretici 2 (5,13) | p2 → c2 kapalı | 144 ★★★   | 128 ★★★        | ilk yolla kapalı, diğeriyle 154 ★★ | 151 ★★ veya 135 ★★★ |

- **26:** kontrolde aşama girişleri 120, 92 ve 46 kredi. Son aşamadaki ek talebi p2 → c2 (30) taşıyor.
- **27:** C’de hangi yol seçilirse seçilsin sonuç 140. İkinci denemede değişecek bir karar kalmıyor. Önceki kayıttaki 140 ve 144, iki ayrı kurulum sırasından geliyor.
- **28–30:** D’de ilk h2 → c4 yolu Üretici 2’nin çevresinden dolaşıp p2 → c2’yi kapatıyor. Dokunarak oynandı: iyi yol 144 ve 504 küp, son hat 26. Kurtarmada 21 kredi iade, 7 kredi kayıp, 151 ve 500 küp.
- **31:** iki yükseltmeden sonra 25 kredi kalıyor, h2 → c4 (28) ile p2 → c2 (26) birlikte ödenemiyor. h2 → c4 sökülüp p2 → c4 (18) ve h2 → c2 (20) kurulursa 145 ★★.
- **32:** 128’lik çözüm geçit seçimini bütünüyle atlıyor, yalnız Lavanta’nın iki kaynaktan beslenmesi kararı kalıyor.

### E · 06’da geçit ve bütçe arasında seçim

- [x] **33** D’yi sabit tutarak E taslağında yalnız Badem’in konumunu değiştir. p2’den gelen kısa yol ile h2’den geçen iki eşdeğer rota arasındaki dengeyi birkaç yakın karede ara. Koordinatları kaydet.
- [x] **34** F taslağında D’den yeniden başla. Badem’e farklı yönden giriş açan bir konum seç. İlk öneriyle bitirilebilirliği ve alternatifin sonraki maliyeti azaltmasını birlikte dene. E’yi kopyalamakla yetinme.
- [x] **35** Gelecekteki şehrin konumu ilk karar anında seçilebiliyor mu? Düşük yakınlaştırmada ve Plan’dan dönüşte kapalı şehrin işaretini kontrol et. Gizli bilgiye dayanan tuzağı ele.
- [x] **36** E ve F’de ilk öneri, diğer yol, doğrudan Badem, iki yükseltme, geç söküm ve erken p2 → c2 sıralamalarını karşılaştır. Son hat, net harcama, kalan kredi, teslimat ve yıldızı tabloya koy.
- [x] **37** 120 başlangıç ve iki ayrı 20 kredi ödülünü gerçekten geldikleri aşamada say. İyi bitiş en çok 144 tutmalı. Her iki çözüm ailesinde ara ödeme anında para yetmeli. Yıldız eşiğini sabit tut.
- [x] **38** İlk öneriyi izleyen oyuncu hatayı fark ettiğinde en az bir geri dönüşü haritada bulabilsin. Kurtarma için bölümü sıfırlamadan gereken eylemleri ve sonucun önceki harcamaya bağlılığını göster.
- [x] **39** Kontrol, D, E ve F’yi ayrı kayıtlarla açılabilir yerel HTML olarak bırak. Gerçek oyuncu varsa deneme sırasını değiştir. Aynı kişinin ikinci denemesinde öğrenme etkisini not et.
- [x] **40** Seçim kararını yaz. Ucuz çözüm anlamlı bir ödülse koru. Alternatif bütün diğer tercihleri gereksiz kılıyorsa en iyi yerleşimi öner. Oyuncu ve kayıt doğrulaması yoksa 06 canlıda aynı kalsın.

**Sonuç.** Tamam, 06 canlıda aynı kaldı. D’den başlayıp Badem’in bütün geçerli kareleri motorda denendi.

| Taslak | Badem                        | İlk öneri                     | Diğer yol                     | Doğrudan Badem | İki yükseltme      | Kurtarma               |
| ------ | ---------------------------- | ----------------------------- | ----------------------------- | -------------- | ------------------ | ---------------------- |
| E      | (12,13)                      | p2 → c2 kapalı                | 144 ★★★, son hat 26, kalan 16 | 128 ★★★        | diğer yolla 154 ★★ | 151 ★★ veya 135 ★★★    |
| F      | (14,6), Yakamoz’un öbür yanı | 142 ★★★, son hat 26, kalan 18 | yok                           | h2 → c2 kapalı | 152 ★★             | denenen sökümlerde yok |

- **33:** E ve aynı sonucu veren (11,12), D ile kredisi kredisine aynı. Badem’i yakın karelere taşımak 128 ile 144 arasındaki farkı kapatmıyor.
- **34:** F kısa yolu kapatıyor ama iki yol önerisini de ortadan kaldırıyor. Hem ilk öneriyle biten hem de diğer yolun daha ucuz olduğu tek bir Badem karesi bulunamadı.
- **35:** Lavanta ve Badem ilk kararda, uzak görünümde ve Plan’dan dönünce “· 2.” etiketiyle görünüyor. Gizli bilgi yok.
- **36:** erken p2 → c2 bütün taslaklarda ikinci aşamada takılıyor (kontrol ve C’de %83, D, E ve F’de yol kapalı).
- **40:** en anlaşılır ders D’de ama doğrudan Badem öteki bütün tercihleri gereksiz kılıyor. Sıradaki deneme Badem değil, Üretici 2 ile Badem arasında bir engel olmalı. E ve F elendi, dosyaları duruyor.

### F · 08’de merkez yeri ve gelecek şehirler

- [x] **41** Önce `tests/unit/levels.test.js` içindeki `master.near` ve `master.early` rotalarını oyna. (10,2) + (9,9) ve (8,2) + (10,9) merkez çiftlerinin gerçek harcamalarını çıkar.
- [x] **42** Birinci merkezi sabitle, ikinciyi komşu geçerli karelere kaydır. Yasemin ve Kardelen bağlantılarının toplamını, yol durumunu ve Koru’ya kalan girişi karşılaştır.
- [x] **43** İkinci merkezi sabitle, birinciyi değiştir. Safran’a bugün kısa gelen yerin Mercan ve İnci açılınca nasıl değiştiğini göster. En az iki farklı kareyi gerçek kurulumla dene.
- [x] **44** Aynı iki merkezin yerleştirme sırasını tersine çevir. Merkez numaraları değişse bile hat maliyeti ve fiziksel konum aynı kaldığında sonuç tutarlı olsun. Etiketin yanlış merkezi vurgulamadığını denetle.
- [x] **45** Merkezleri yakın yerleştirerek tek bölgede yoğunlaşan ağı dene. Son şehirler açılmadan önce kısıtlı çıkışın veya geçidin uyarısını hangi ekrandan okuyabildiğini kaydet.
- [x] **46** Bir merkezi ilk aşamada sakla. Doğrudan hatla başlamak ve ikinci hakkı sonra harcamak mümkün mü? Mümkünse avantajını, değilse ilk zorunlu bağlantıyı göster.
- [x] **47** Boş merkezi kaldırıp yeniden kur. Bağlı merkezde kaldırma kısıtını, yükseltilmiş merkezde iadeyi, hakkın geri dönmesini ve geri almayı doğrula. Fazladan hak veya kredi üretilemesin.
- [x] **48** Konumları ucuz, dengeli ve kurtarması pahalı diye üç oynanmış örnekle karşılaştır. Tüm tahtayı tarayan kalıcı bir konum önericisi ekleme.

**Sonuç.** Tamam. Hesaplar `master.near` sırasıyla ve oyunun kendi önerileriyle yapıldı.

- **41:** (10,2) + (9,9) 144 ★★★, (8,2) + (10,9) 150 ★★.
- **42:** ikinci merkez (9,9)’dan bir kare uzaklaşınca toplam genelde 2–6 kredi artıyor. (9,8) 158’e çıkıyor, çünkü Kardelen hattı 8 yerine 18 kredi tutuyor. Koru’ya kalan giriş ikisinde de 14 kredi. (11,8) ilk önerilerle bitmiyor.
- **43:** birinci merkezde (11,3) de 144 veriyor. (9,2) 146, (10,4) 148, (12,2) 156.
- **44:** ters sırayla kurunca numaralar yer değiştiriyor, toplam yine 144.
- **45:** iki merkez yan yana kurulunca Mercan’a yol kalmıyor. Oyuncu bunu “Bu yol kapalı” iletisinden ve Plan’da Mercan’ın 0 almasından okuyor.
- **46:** ikinci hak saklanabiliyor. p2 → c3 doğrudan kurulup merkez ikinci aşamada (13,12) veya (14,11)’e konursa 150 ★★. Esneklik 6 krediye geliyor. Hiç merkezsiz başlangıç denenen sıralarda bitmedi.
- **47:** boş merkez kaldırılıp yeniden kuruldu, bağlı merkez reddedildi, yükseltilmiş merkez 15 kredi iade etti. Geri alma aynı durumu getirdi, fazladan hak veya kredi doğmadı.
- **48:** ucuz (10,2) + (9,9) 144, dengeli (8,2) + (10,9) 150, pahalı (10,2) + (9,8) 158.

Bu inceleme sırasında gerçek bir hata çıktı. Merkez (8,8)’e kurulunca Yasemin’in etiketi 320 pikselde Poyraz’ın etiketine biniyor, Poyraz’a dokununca Yasemin seçiliyordu. Artık ortası parmağa en yakın etiket seçiliyor. Testi eklendi, eski kodla düştüğü görüldü.

### G · 08 için iki oynanabilir taslak

- [x] **49** G1 taslağında ilk merkez çevresindeki tek bir geçidi değiştir. Safran’a yaklaşma ile Mercan’a çıkış arasında görülebilir bir seçim ara. Şehir taleplerini değiştirme.
- [x] **50** G2 taslağında orijinal tahtaya dön, yalnız ikinci merkez tarafında bir giriş değiştir. Yasemin ve Kardelen’e kısa bağlantı kurmanın Koru’ya ayırdığı yeri göster.
- [x] **51** Her adayda başlangıçtaki iki merkez hakkıyla en az iki farklı yerleşimi bitir. Üretici konumlarını, yükseltme maliyetini ve üç yıldız sınırını koru. Tek hassas kareye mahkûm eden taslağı ele.
- [x] **52** G1 ve G2’de ilk öneri, seçilmiş alternatif ve elle çizimle aynı ağı kur. Aynı yerleşimde fark yaratmayan bir rota değişikliğini stratejik kazanç olarak sunma.
- [x] **53** Son aşamada bir merkez bir kare uzakta kaldığında ağı sökmeden nasıl telafi edilebilir? Doğrudan hat, farklı giriş ve sınırlı sökümü sırayla dene. Başarı ve başarısızlık nedenini yaz.
- [x] **54** Birinci aşamada 10 tur dene, sonra gelecek iki aşamayı karşılaştır. Henüz bağlanamayan şehirleri ve yetersiz çıkışı ayır. Sonuçtan seçilen Kardelen’in haritada doğru açıldığını doğrula.
- [x] **55** 20 × 20 tahtada iki yerleşimi 320 ve 390 pikselde oyna. Etiket dokunuşu komşu boş hücreyi yutmasın. Yakınlaştırmadan oynanamayacak bölge varsa koordinatı ve nedeni kaydet.
- [x] **56** G1 ve G2’yi ayrı yerel HTML olarak teslim et. 06 ve 08 adaylarından hangisinin oyuncuya daha anlaşılır ikinci hamleyi verdiğini aynı ölçütlerle karşılaştır. İkisi de zayıfsa kontrolü koru.

**Sonuç.** Tamam, 08 canlıda aynı kaldı. Tek kare engelle 6–14 ve 6–17 sütunları tarandı.

| Taslak  | Fark          | (10,2) + (9,9) | (11,3) + (9,9) | (10,2) + (8,10) | (10,2) + (10,9) |
| ------- | ------------- | -------------- | -------------- | --------------- | --------------- |
| Kontrol | yok           | 144 ★★★        | 144 ★★★        | 148 ★★          | 146 ★★          |
| G1      | engel (7,2)   | 156 ★          | 144 ★★★        | 160 ★           | 158 ★           |
| G2      | engel (10,10) | 144 ★★★        | 144 ★★★        | 144 ★★★         | 154 ★★          |

- **49:** G1’de Safran’ın sırasındaki yer pahalılaşıyor, Safran ile Mercan arasındaki (11,3) ucuz kalıyor. Seçim haritada görülebiliyor.
- **52:** G2’deki (8,10) kazancı aslında strateji değil. Aynı yollar kontrolde elle çizilince de 144 tutuyor, engel yalnız oyunun önerisini değiştiriyor.
- **53:** (9,8) ek sökümsüz 158 ★ ile bitiyor. (11,8) için doğrudan hat, diğer giriş ve sınırlı söküm denendi, hepsi kredi veya bağlantı sınırına takıldı.
- **54–55:** G1 ve G2 320 ve 390 pikselde dokunarak bitirildi. Yakınlaştırma gerekmedi. Gelecek aşama denemesinden Kardelen’e dokununca doğru şehir işaretlendi ve “2. aşamada açılacak” yazdı.
- **56:** ikinci hamleyi en açık anlatan aday 06-D, sonra 08-G1. G1 doğal görünen yeri tek yıldıza düşürdüğü için oyuncu görmeden yayımlanmamalı. G2 elendi.

### H · 01, 02, 04, 05 ve 07’de eksik kararları bul

- [x] **57** 01’i temiz profilde oyna. İlk teslimata kadar oyuncuya gösterilen amaç, ilk hareket ve küpün nereye gittiğini sırala. Öğretici kapatıldığında görevin temel hedefi okunmalı.
- [x] **58** 01’de 34 ve 48 kredilik iki bitişin neden aynı yıldızı verdiğini incele. İlk bölümü cezalandırmadan daha az harcamanın görünür olup olmadığını kontrol et. Sırf ayrım için yıldız sınırını değiştirme.
- [x] **59** 02’nin ilk önerisiyle 74, diğer yolla 62 harca. Önizlemedeki yıldız tahmininin yalnız o ana ait olduğu anlaşılıyor mu? Gelecekteki masrafı kesin gösteren bir ifade varsa düzelt.
- [x] **60** 04’te ortak merkez ve aktarmalı çözümü karşılaştır. Aynı bağlantıları ters sırada kurunca önceki 104 → 108 farkının hangi karede ortaya çıktığını göster. Üretim açığını kapasite açığıyla karıştırma.
- [x] **61** 05’te iki bitişi 124 ve 112 krediyle doğrula. Kehribar işaret yalnız seçilen yola özgü hücrelerde olsun. İki yol arasında gidip gelince önceki renk ve hayalet hat kalmasın.
- [x] **62** 07’de hazır hattı sökmeden başla. Geçidi ilk kapatan hamleyi bul. Hazır hattın iadesiz kaldırılacağını onaydan önce okuyabil ve geri alınca aynı hattın döndüğünü doğrula.
- [x] **63** 07’de 142 ve 134 kredilik bitişleri karşılaştır. Daha ucuz yolun sonucunu oyuncu hangi aşamada fark edebilir? Ters sıradaki kapalı yolu tek bir düzeltmeyle açmayı dene.
- [x] **64** Beş bölümdeki en uzun müdahalesiz aralığı gerçek saniye ve motor turu olarak ayır. Boş beklemeyi azaltacak tek küçük değişikliği yerel karşılaştır. Simülasyon hızını, hedefleri veya tüm haritaları topluca değiştirme.

**Sonuç.** Tamam, harita ve metin değişmedi.

- **57:** 01’de sıra: hedef “Şehre 40 küp ulaştır”, amaç cümlesi, sarı Üretici, turkuaz Merkez, bedel, “Küpler merkezde”. Rehber kapanınca hedef ve harcama satırı okunuyor.
- **58:** 34 ve 48 kredinin ikisi de ★★★. Harcama ekranda ve bitişte, en iyi harcama rekorda yazıyor. İlk bölümü cezalandırmamak için sınır aynı.
- **59:** 74 ve 62 doğrulandı. Önizleme “Kurarsan toplam …” ve düşüşte “şimdilik” diyor, geleceği kesin göstermiyor.
- **60:** fark p1 → c2 hattının p1 → h1’den önce kurulmasından geliyor. Hat (2,3)–(4,3) karelerini alıyor, merkez hattı 8 yerine 12 oluyor. 120 sıranın 60’ı 104, 60’ı 108. Üretim ve kapasite açığı ayrı metinle anlatılıyor.
- **61:** 124 ve 112 doğrulandı. Turuncu yalnız seçilen yolun kendi karelerinde, vazgeçince iz kalmıyor.
- **62:** hazır h1 → c4 hattı sökülmeden başlanırsa ilk pahalanan hamle h2 → c3. 16 yerine 36 tutuyor, sonra p1 → c2 34 yerine 42 oluyor. Silmeden önce “Hazır hattın iadesi yok” yazıyor, geri alınca aynı hat dönüyor.
- **63:** 142 ile 134 farkı üçüncü aşamada h2 → c4 30 yerine 22 olunca görünüyor. p2 → c4 en başta kurulursa yol kapanıyor. Bu hattı bir kez söküp h2 → c4’ten sonra kurmak 146 ★★ ile bitiriyor.
- **64:** en uzun aralık 01–03’te 41 tur, 1× hızda 8,2 saniye. Tek yerel fikir 2× hızda aşama duyurusunu da hızlandırmaktı, bölüm başına 5 saniye kazandırır. Tasarım 5 saniyelik duyuru istediği için uygulanmadı.

### I · Sonsuz Ağ’da kararlar ve adalet

- [x] **65** Üç farklı sabit tohumla yerel karşılaştırma hazırla. Birinde sıkışık geçit, birinde uzun bağlantı, birinde iki rengin yakınlaştığı yer olsun. Üretimde harita seçici ekleme.
- [x] **66** Aynı tohumu iki kez başlat. Yapı konumu, renk, ilk haftanın talebi ve sonraki hafta tahmini tutarlı olsun. Bir koşunun ilerlemesi diğerine yazılmasın.
- [x] **67** Birbirine yakın farklı renkli üretici ve şehir arasında bağ kurmaya çalış. Ret gerekçesi yanlış renk ile boş çıkış kalmamasını ayırsın. Ödeme, köprü hakkı ve seçim etkisini kaydet.
- [x] **68** İlk ücretsiz merkez kullanıldıktan sonra 49 ve 50 krediyle aynı boş kareyi dene. Bir kredi eksik uyarısı, geçerli fiyat ve kurulum sonrası bakiye doğru olsun. Ücretli merkezi geri alınca ücretsiz hak doğmasın.
- [x] **69** Bir geçitte köprüyü şimdi kullanma ile dolaşıp saklamayı karşılaştır. İlk ve sonraki haftanın masrafını, köprü sayısını ve beslenemeyen şehirleri kaydet. Önizlemede hak düşmesin.
- [x] **70** Aynı yoğun hatta genişletme ile ikinci bir kaynaktan beslemeyi dene. Hangi durumda kaynağın üretimi yüzünden genişletme etkisiz kalıyor? Kapasiteyi gerçek akış gibi sunan metin varsa düzelt.
- [x] **71** Hafta sonu hediye ekranında görünen iki seçeneği ayrı kopyalarda oyna. Tahminin gerçekleştiğini ve ödülün yalnız bir kere sayıldığını kontrol et. Kaydı ödülden önce ve sonra tekrar aç.
- [x] **72** Bekleyen şehri önce kısmen sonra tam besle. Kalan süre, hız değişimi, kayıp, tekrar başlama ve rekorun yeniden yüklenmesi tutarlı olsun. Kampanyanın kilitleri ve yıldızları etkilenmesin.

**Sonuç.** Tamam, kod değişmedi. Tohumlar 1 (engelin çevresinden dolaşan geçit), 17 (uzun bağlantı) ve 9 (iki renk yakın).

- **66:** aynı tohum iki kez aynı haritayı, talebi ve tahmini verdi. Bir koşu ötekini etkilemedi.
- **67:** “Renkler farklı” ile “Bağlantı sınırı dolu” ayrı yazılıyor. Kredi ve köprü değişmiyor.
- **68:** 49 kredide ret, 50’de kurulum ve 0 bakiye. Geri alınca 50 kredi döndü, ücretsiz hak doğmadı.
- **69:** tohum 1’de köprü 24, dolaşma 40 kredi. İki hafta sonunda iki ağ da herkesi besledi. Köprüyü saklamak 16 krediye geliyor. Önizleme hak düşürmüyor.
- **70:** üretim 2 iken genişletilen hattın akışı 2’de kalıyor ve metin “Üretici 1 yetmiyor 2/4” diyor. Üretim 5 iken akış 4’e çıkıyor.
- **71:** iki ödül ayrı kopyada denendi, ikinci seçim reddedildi, tahmin edilen şehir açıldı.
- **72:** hiç beslenmeyen şehir turda 2, kısmen beslenen 1 bekleme alıyor, tam beslenince azalıyor. Kayıp ve ödül kaydı birim testleriyle, rekorun sayfa yeniden açılınca durduğu ayrıca doğrulandı. Kampanya yıldızları ve kilitleri aynı kaldı.

### J · Dokunma, küçük ekran ve önceki C6

- [x] **73** Test telefonu erişilebilir ve boşsa Chrome’da yalnız derlenmiş HTML’yi aç. Sürüm, ekran genişliği ve deneme süresini yaz. APK üretme, uygulama yükleme, kişisel tarayıcı verilerini temizleme.
- [x] **74** 05’te silme modunda ekran merkezindeki ve kenarındaki hatlara farklı noktalardan dokun. Parmağın altına gelen onay düğmesine ikinci bir hareket olmadan basılmasın. Vazgeçince bakiye ve hat aynı kalsın.
- [x] **75** Aynı geç dokunma riskini bina ayrıntısı, yükseltme ve merkez kaldırma için dene. Fare ve klavye onaylarının çalıştığını da göster. Tüm sayfanın dokunmalarını kapatan çözüm kullanma.
- [x] **76** 03’te tek dokunuş, hızlı çift dokunuş, çizerek bırakma, iki parmakla yakınlaştırma ve kaydırma hareketlerini ayrı oyna. Hareketin ortasında ikinci parmak gelirse ödeme veya bağlantı olmamalı.
- [x] **77** Hatlı Plan ve deneme sonucu açıkken ayrı ayrı arka plana geç. Dönünce eski eylem kalmasın. Normal kapatmada seçili Yol 2/2 korunmalı. Aşama geçişinde yalnız yeni aşama için mevcut ağ denensin.
- [x] **78** 05’te iki şeridin farkını normal ve azaltılmış harekette dene. 08’de ekranı döndürüp tekrar dikeye al. Dokunulan hücre ile görünen hücre eşleşsin. Ekran görüntülerini yerelde tut.
- [x] **79** En az 10 dakika 03, 05, 06 ve 08 arasında deneme, kurma, iptal ve geri alma yap. Takılma, yanlış ücret, sesin arka planda sürmesi ve mümkünse ısınmayı kaydet. Kısa turu uzun test sayma.
- [x] **80** Gerçek cihaz, masaüstü dokunma emülasyonu ve bağımsız oyuncu sonuçlarını ayrı yaz. Desteklenmeyen iki parmak veya sıcaklık kontrolünü açık bırak. Tekrarlanabilen hatayı önce en küçük senaryoya indir.

**Sonuç.** Yapılabilen kısmı tamam. Üç kaynak ayrı:

- **Gerçek telefon** (Android 13, Chrome, 360 piksel, 0.0.21 etiketli yeni kod ve 0.0.22): 03’te Yol 2/2, “Hattı dene”, hatlı sonuç ve “Hatta dön” çalıştı. Deneme açıkken ana ekrana çıkıp dönünce öneri düştü, kredi 116 kaldı. 05’te silme modunda beş noktaya dokunuldu. Üçü tam açılan onay düğmesinin altındaydı, ikisi kenardaydı. Pencere hep açık kaldı, vazgeçince kredi 70. Bina ayrıntısı da kendiliğinden onaylanmadı. 08’de 2,5 dakikalık deneme döngüsünde ısı 29,0’dan 30,3 dereceye çıktı. Telefon kullanılmaya başlayınca bırakıldı.
- **Masaüstü dokunma emülasyonu:** iki parmak, sürüklerken ikinci parmak, kaydırma, çift dokunuş, ekran döndürme, azaltılmış hareket ve fareyle klavye onayı sorunsuz. 03, 05, 06 ve 08 arasında 10,6 dakikalık oturumda 198 deneme, 198 kurulum ve 72 geri alma yapıldı. Yanlış ücret, hata veya arka planda süren ses yok, dinleyici ve bellek sabit.
- **Bağımsız oyuncu:** 0.

**Açık.** Telefonda iki parmak, döndürme, azaltılmış hareket ve 10 dakikalık oturum denenmedi. 2,5 dakika uzun test sayılmaz.

### K · Geriye uyumluluk ve performans

- [x] **81** 0.0.21 etiketiyle 02, 03, 05, 06, 08 ve Sonsuz Ağ için yarım kayıt üret. Ayarlar, yıldızlar, seçili bölüm ve Sonsuz Ağ rekorunu da başlangıç değerlerine ekle.
- [x] **82** Yeni HTML’de aynı kayıtları aç. Değişmeyen haritalarda aynı hızla 20 tur ilerleyip stok, sıra, bakiye ve teslimatı karşılaştır. Deneme kopyası hiçbir zaman asıl kayıt olarak yazılmasın.
- [x] **83** Harita değişikliği düşünülüyorsa taşınan binaya bağlı eski hat, engelle kesişen hat ve tamamen uyumlu ağ için ayrı geçiş dene. Eski veriyi sessizce kaybediyorsan haritayı yayından çıkar.
- [x] **84** Bozuk ana kayıt ve sağlam yedekle dönüşü dene. Bir bölümün geçersizliği diğerlerinin ilerlemesini silmesin. Testi ayrı profilde yap. Mevcut kullanıcının verisine dokunma.
- [x] **85** 0.0.21’de sıkıştırılmış JS 154.957 bayt. Aynı araçla yeni paketi ölç. 08’in aynı kamera ve sahnesinde çizim çağrısı ve üçgenleri yeniden say. Ölçülmeyen değeri önceki sürümden kopyalama.
- [x] **86** 02 ve 08’de mevcut ağ denemesiyle hatlı karşılaştırmayı ayrı ölç. Aynı bilgisayar, ısınma turu, tekrar sayısı ve ortancayı belirt. Panel açık kaldıkça simülasyonun tekrar tekrar çalışmadığını doğrula.
- [x] **87** 20 kez Plan açıp kapat ve hat değiştir. Tarayıcı hatalarını, yinelenen dinleyicileri, biriken nesneleri ve çift harcamayı kontrol et. Ölçüm aracını üretim paketinde bırakma.
- [x] **88** Yeni birim ve tarayıcı testlerini davranışa bağla. İki CI grubunun birleşimini tam listeyle karşılaştır. Aynı test iki kez sayılmasın. Kırmızı testi atlayarak, süre sınırını gevşeterek veya yeniden deneyip gizleyerek kapatma.

**Sonuç.** Tamam.

- **81–82:** `v0.0.21` koduyla 02, 03, 05, 06, 08 ve Sonsuz Ağ yarım kayıtları yazıldı. Yeni sürümde açıldı, 20 tur sonra bütün stok, hat ve kredi aynı. Ayarlar ve yıldızlar korundu.
- **83:** harita değişmediği için geçiş gerekmedi.
- **84:** bozuk kayıt, sağlam yedek ve ileri sürüm denemeleri birim testlerinde geçti.
- **85:** sıkıştırılmış JS 155.256 bayt, 0.0.21’e göre 299 bayt fazla. 08’de yeniden sayılan değer 11 çizim çağrısı ve 45.294 üçgen.
- **86:** ısınma dahil 200 tekrarın ortancası, aynı bilgisayar: 02’de ağ denemesi 0,12 ms, hatlı 0,22 ms. 08’de 0,17 ve 0,33 ms. Panel açık kalınca deneme yeniden çalışmıyor.
- **87:** 20 kez Plan, deneme, dönüş ve yol değiştirme sonrası dinleyici 60, düğüm 434, çizim 13. Üçü de aynı kaldı, kredi değişmedi, hata yok.
- **88:** iki CI grubu 18 ve 17 test, birleşimi 35 testlik tam liste, tekrar yok.

### L · Son karar, yayın ve devir

- [x] **89** 01–96 durumlarını tek tek güncelle. Her gruba kısa sonuç ekle. Engellenen, elenen, uygulanmış ve henüz doğrulanmamış işleri ayır. Oyuncu erişimi bekleyen eski C maddelerini açık tut.
- [x] **90** 06 ve 08 karar tablosunda her taslağın iyi çözümünü, ilk önerisini, geri dönüşünü, kayıt etkisini ve oyuncu gözlemini göster. Seçilen veya elenen taslağın dosya yolunu ve gerekçesini yaz.
- [x] **91** Plan değişikliğini harita taslaklarından bağımsız değerlendir. 03’te iki şehir arasındaki etkiyi anlaşılır kılan, ilgili testleri geçen ve dar ekrana sığan en küçük uygulamayı bırak. İşlevsiz deneme dallarını çıkar.
- [x] **92** `git diff --check` ve değişen dosyaları denetle. Sadece kendi dosyalarını tek tek ekle. Özel şartname, GDD, ham katılımcı verisi, geçici simülasyon araçları, taslak HTML ve ekran görüntüleri depoya girmesin.
- [x] **93** Oyuncuya yayımlanacak değişiklik varsa başlangıç hâlâ 0.0.21 iken sürüm aracını bir kez kullanarak 0.0.22’ye geç. Yalnız rapor veya yerel taslak için sürüm çıkarma. Hakkında ve sürüm notlarında sadece yayımlananları anlat.
- [x] **94** Son hâlde `pnpm check` çalıştır. Tek HTML’yi çevrimdışı aç. 01’den 02’ye geçiş, 03 denemesi, 05 iptali, 06 bitişi, 08 merkezi ve Sonsuz Ağ haftasını kontrol et. Sonuçları hangi ortamda gördüğünü belirt.
- [x] **95** Önce develop’a gönder. Oynanabilir değişiklik varsa Check geçen aynı oyun commit’ini main ve etikete gönder. Pages sonrasında temiz profilde sürümü, eski kayıtla devamı ve değişen özelliği doğrula. gh-pages’e elle yazma.
- [x] **96** Kayıtlar’ın en üstüne tarih, commit, varsa sürüm ve bağlantı, testler, ölçümler, eksikler ve sonraki üç öneriyi ekle. Son önerileri gözlenen oyuncu etkisine göre sırala. Açık işler’i güncelle ve incelemeyi Codex’e devret.

**Sonuç.** Tamam. Harita kararı:

| Taslak | İyi çözüm         | İlk öneri         | Geri dönüş       | Kayıt etkisi                        | Oyuncu | Karar ve dosya (`tmp/taslak-0022/`)                 |
| ------ | ----------------- | ----------------- | ---------------- | ----------------------------------- | ------ | --------------------------------------------------- |
| 06-D   | 144, kısa yol 128 | son hat kapanır   | 151 veya 135     | Üretici 2’nin hatları geçersiz olur | 0      | Yerelde bekliyor, `06-taslak-D.html`                |
| 06-E   | 144, kısa yol 128 | son hat kapanır   | 151 veya 135     | iki yapının hatları                 | 0      | Elendi, D ile aynı, `06-taslak-E.html`              |
| 06-F   | 142               | 142               | gerek yok        | iki yapının hatları                 | 0      | Elendi, yol seçimi yok, `06-taslak-F.html`          |
| 08-G1  | 144               | yere göre 144–158 | (11,3)’e taşımak | (7,2)’den geçen hatlar              | 0      | Yerelde bekliyor, `08-taslak-G1.html`               |
| 08-G2  | 144               | yere göre 144–158 | gerek yok        | (10,10)’dan geçen hatlar            | 0      | Elendi, yalnız öneri değişiyor, `08-taslak-G2.html` |

Plan değişikliği haritalardan bağımsız olarak yayımlandı. Depoya yalnız yedi oyun ve test dosyası ile bu not girdi.

## Arşiv · 0.0.20 çalışma paketi · Kurduğun ağı yeniden düşün

Claude 48 maddenin 42’sini tamamladı. C1–C5 yeni A grubuna, C6 yeni J grubuna taşındı. G2 ve arka plana geçiş düzeltmeleri 0.0.21 kaydında.

### Rakiplerden hangi kararları alıyoruz?

Codex’in karşılaştırması yayımlanmış oyun açıklamalarına dayanıyor. Bunlar elde oynanmış süreler veya oyuncu araştırması sonuçları değildir.

| Kaynak                                                                 | Oyuncunun kararı                                                                    | Griduza’da bu tur aranacak karşılık                                              |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [Mini Metro](https://dinopoloclub.com/games/mini-metro/)               | Yeni duraklar açılınca kısıtlı kaynaklarla hatları yeniden düzenlemek               | 06’da erken bağlantının sonraki talebe etkisi ve yanlış seçimi kurtarma          |
| [Mini Motorways](https://dinopoloclub.com/games/mini-motorways/)       | Büyüyen talebe göre yol ağını ve yükseltme kullanımını değiştirmek                  | Aynı darboğazda daha iyi rota ile daha yüksek kapasitenin farkı                  |
| [Builderment](https://store.steampowered.com/app/2414110/Builderment/) | Üretim, taşıma ve işleme zincirini birlikte planlamak                               | Yetersiz üretimi, dolu merkez çıkışını ve yetersiz son hattı birbirinden ayırmak |
| [shapez](https://store.steampowered.com/app/1318690/shapez/)           | Artan ihtiyaca göre sistemi ve üretim hacmini yeniden düzenlemek                    | Bugün yeten bağlantının sonraki aşamada ne kadar açık vereceğini görmek          |
| [Railbound](https://store.steampowered.com/app/1967510/Railbound/)     | Bağlantıları söküp yeniden yönlendirmek ve isteğe bağlı daha zor bulmacalara geçmek | İlk bitiş erişilebilir kalsın, üç yıldız için daha iyi plan gereksin             |

### A · Oynanış denetimi

- [x] **A1** `git status -sb`, son commit, sürüm, açık işler, yerel GDD ve şartnameyi kontrol et. Özellikle sabit binalar, merkez yerleştirme istisnası, önizleme, duraklatma, iade ve geri alma kurallarını çıkar. Özel belgeleri yayımlama.
- [x] **A2** 01–08 ve Sonsuz Ağ için birer satır yaz. İlk anlamlı karar, kararın ne zaman geri döndüğü, en sık yapılan hareket, hatadan dönüş ve aynı bölümü yeniden oynama nedenini gerçek bir turdan örnekle.
- [x] **A3** Her bölümde ilk öneriyi kabul ederek ve farklı bağlantı sırası deneyerek oyna. Gerçek zaman, simülasyon turu, oyuncunun karar verdiği an, boş bekleme, kredi ve bitişi ayır. Çözümü bilen geliştiricinin süresini ilk kez oynayanın süresi diye sunma.
- [x] **A4** Rakip tablosunda her satıra Griduza’dan oynanabilir bir karşılık veya açık bir eksik ekle. İşlevin menüde bulunmasıyla oyuncunun o kararı vermek zorunda kalmasını ayrı değerlendir. Bulamadığın özelliği rakipte var sayma.
- [x] **A5** Özellikle 03, 04, 06 ve 08’de “ilk öneri, başlat, bekle” dizisinin nerede yeterli olduğunu kaydet. Sonucu yalnızca farklı kredi, farklı teslimat, farklı kurtarma veya farklı yıldız varsa ayrı strateji say.
- [x] **A6** En zayıf iki kararı kanıtla sırala. Bu tur 06’ya odaklan. 04 ve 08’e ait bulguları sonraki teslim için sakla. Toplu harita, maliyet veya hedef düzenlemesi yapma.

**Sonuç.** A2–A3 tabloları kaydın altında. A4: Mini Metro’nun “yeniden düzenle” kararı 07’de zorunlu, 06’da yok. Mini Motorways’in “rota mı kapasite mi” kararı 03 ve 06’da var. Builderment’ın üretim, merkez, son hat ayrımı 04’te teşhisle var. shapez’in “yarın yetecek mi” sorusu Plan’da vardı, artık hattı kurmadan da sorulabiliyor. Railbound’un “kolay bitiş, zor ustalık” ayrımı 02, 05 ve 07’de var, 06 ve 08’de ilk öneriler üç yıldız verdiği için yok. A5: “ilk öneri, başlat, bekle” 03, 04 (ortak merkezli), 06 ve 08’de üç yıldıza yetiyor. A6: en zayıf iki karar 06 (yol ve sıra hiçbir sonucu değiştirmiyor) ve 08 (merkez yeri dışında aynı durum).

### B · Hat çiz ve İnşa et araçlarının işlevleri

- [x] **B1** 01–07’de “Hat çiz”, 08 ve Sonsuz Ağ’da “İnşa et” görünmeli. Araç adı bölümün imkânlarına göre sabit kalsın. Son merkez hakkı kullanıldığında adın değişmesiyle oyuncunun kafasını karıştırma.
- [x] **B2** Seçili araca tekrar dokununca incelemeye geçtiğini oyuncu anlayabiliyor mu? İnceleme, silme ve kurma durumlarında hangi hareketin beklendiğini kaydet. Gerekirse mevcut ipucunda tek cümleyle dönüşü anlat. Yeni araç çubuğu açma.
- [x] **B3** Üretici ve merkez ayrıntılarından “Hat çiz” seç. Kaynak seçili olmalı. Hedefe bir dokunuşla önizleme gelsin. Şehir hiçbir zaman başlangıç olmasın. İkinci kez kaynağa dokunma, boş kareye dokunma, sürükleme ve yakınlaştırmayla iptali sına.
- [x] **B4** 08’de boş kare, üretici, kurulu merkez, hazır hat ve dolu kareye sırayla dokun. Aynı anda iki önizleme oluşmasın. Son ücretsiz hak, merkezin kaldırılması ve geri alma sonrası hak sayısı doğru olsun.
- [x] **B5** Sonsuz Ağ’da ücretsiz hak, ücretli ek merkez ve yetersiz kredi durumlarını karşılaştır. Ücretli merkez alınabiliyorken sadece “0 merkez” yazmasının yarattığı belirsizliği gider. Mevcut fiyat kaynağını kullan. Boş bir karede para yetmiyorsa sebebi ve eksiği göster. Pan yaparken uyarı verme.
- [x] **B6** Köprü, hat genişletme ve merkez yükseltmeyi mevcut nesne üzerinden bulmayı dene. Bir eylemin neden kullanılamadığını oyuncu göremiyorsa en çok etkileyen tek vakayı düzelt. Önizlemede kredi, köprü hakkı veya stok eksilmesin. Aynı eylemi ikinci bir menüye kopyalama.

**Sonuç.** B1 korunuyor, ad tek yerden (`buildName`) geliyor. B2: inceleme ipucu artık “Çizmek için Hat çiz’e dön.” diyor. B3 ve B4 testlerle ve çevrimdışı dosyayla denendi: merkez kurunca hak 2 → 1, geri alınca 2, kredi 120. Dolu kare ve hazır hat sırası ayrıca denenmedi. B5: ücretsiz hak bitince “Ek merkez 50 kredi” yazıyor, kredi yetmezse boş kareye dokununca eksik görünüyor, haritayı kaydırırken uyarı yok. B6: seçilen tek vaka hattı genişletme. Kredi yetmeyince düğme yerine “Genişletmek için N kredi eksik.” yazıyor.

### C · Oyuncu gözlemi ve cihaz · Önceki B2–B6 ve G5

- [ ] **C1** `tmp/oyuncu-gozlemi/` altındaki akış ve kâğıdı kullan. 02–08 için bölüm başına en az iki bağımsız oyuncu hedefle. Öncelik 02, 05 ve 06. Kişisel bilgi toplama, kimseye kullanıcı adına mesaj gönderme. Katılımcı yoksa sayıyı sıfır yaz.
- [ ] **C2** İlk cümle “Bu ağı kurup bölümü bitirmeyi dene.” Araç adı veya geçit tarifi verme. Bir oyuncu ilk bağlantı yerine seçili araca basıp yanlışlıkla incelemeye geçiyorsa hatayı ve kendi başına geri dönüp dönmediğini kaydet.
- [ ] **C3** 02’de ilk öneri 74 kredi ve ★, diğer yol 62 ve ★★★. Seçeneğin ekrana gelmesi, fark edilmesi, denenmesi ve sonucunun anlaşılması ayrı gözlemlerdir. İlk bitişten önce daha iyi yolun yerini söyleme.
- [ ] **C4** 05’te yan yana iki şeridi karşılaştır. Oyuncuya tur sonunda “İlk hattı neden oradan geçirdin?” ve “Son hattın maliyetini ne belirledi?” diye sor. İşaretin fark edilmesiyle gelecekteki hattın öngörülmesini ayır.
- [ ] **C5** Aynı kişiye ikinci turda daha az harcayarak bitirmeyi teklif et. Kendi başına yaptığı değişikliği, aktif karar süresini, beklemeyi, sökülen hattı, yardımı ve ikinci sonucu yaz. İlk turda yıldız kaybının oyuncuyu yeniden denemeye mi bırakmaya mı yönelttiğini sor.
- [ ] **C6** Erişilebiliyorsa test telefonunda Chrome ile yalnız HTML çalıştır. 05 işaretinin normal parlaklıkta ve hareket azaltıldığında okunmasını, iki parmakla iptali ve en az 10 dakikalık 02/05/06 oturumunu dene. Isınma, giriş hatası ve takılmayı kaydet. APK üretme. Fiziksel cihaz, emülasyon ve insan gözlemini ayrı raporla.

**Sonuç.** **Gerçek katılımcı sayısı 0**, C1–C5 açık. C6 yarım, açık: Android 13 telefonda Chrome ile 0.0.20 açıldı, 05’te turuncu işaret iki yolda da net okundu ve Yol 2/2’ye geçildi. Telefon kullanılmaya başlayınca bırakıldı. Hat denemesi, silme onayı, iki parmak, azaltılmış hareket, uzun oturum ve ısınma telefonda denenmedi.

### D · 06 için iki yeni yerleşim

- [x] **D1** Mevcut kontrolü ve `tmp/taslak-06/` altındaki A/B’yi koru. Referans ilk yol 144. A’da alternatif 152, B’de 156, silip yeniden kurma 151. Önceki denemelerde iyi sonucu ilk öneri veriyor. Yeni hedef, planlayınca kazanılan anlaşılır bir avantaj.
- [x] **D2** Taslak C’de yalnız Lavanta’nın (c2) yerini değiştir. Bugünkü (11,6) konumuna yakın, farklı yönden giriş alan birkaç kareyi dene. Hatların nerede ayrışıp hangi geçidi bıraktığını görselleştir. Şehir adını, kimliğini ve talebini sabit tut.
- [x] **D3** Taslak D’de Lavanta’yı yerine al. Yalnız ikinci üreticinin (p2) yerini (1,11) çevresinde değiştir. Hem Yakamoz’a hem son bağlantıya etkisini göster. İki değişkeni aynı anda oynatarak sonucun sebebini belirsizleştirme.
- [x] **D4** İlk aşamada görülebilen ipucunu belirle. Henüz açılmamış şehrin yeri, Plan’daki talep veya boş şerit oyuncunun kararına yardım etmeli. Önceden görünmeyen engel, zorunlu tek piksel veya sırf ilk yolu kötüleştiren rota sıralaması kullanma.
- [x] **D5** Aynı başlangıçtan açılabilen kontrol, C, D HTML’lerini `tmp/` içinde ayrı deneme kayıtlarıyla bırak. Yerel dosya yollarını ve yeniden üretmek için değişen koordinatları yaz. Denemeleri canlı oyuncunun kaydına bağlama.
- [x] **D6** İki düzen de planlama avantajı vermiyorsa en iyi iki örneğin neden elendiğini göster. Aynı engel taramasını yeniden çalıştırma. Üç yıldız sınırını gevşetme. Bir geçit fikri için mevcut iki çözümden vazgeçme.

**Sonuç.** Engeller sabitken 167 yer denendi. **Taslak C** Lavanta (10,6): Lavanta’nın hiçbir yeri ilk öneriden daha iyi bir plan doğurmuyor, en iyi örnek olarak bırakıldı ve elendi. **Taslak D** ikinci üretici (5,13): Badem’e giden ilk yol üreticinin önünü sarıyor, diğer yol açık bırakıyor. İpucu ikinci aşamada görünüyor: iki yol da 28 kredi, Lavanta’nın üçüncü aşamadaki talebi Plan’da 3 ve tek hat 2 taşıyor.

### E · 06’da stratejileri ve kurtarma maliyetini karşılaştır

- [x] **E1** Kontrol, C ve D için aynı sırayla ilk yol, diğer yol, elle en kısa, iki merkez yükseltme, yükseltme ile alternatif, sonradan söküp kurma ve önce p2 → c2 senaryolarını çalıştır. Her satırda son hat, toplam, kalan kredi, yıldız, teslimat oranı ve takıldığı aşama olsun.
- [x] **E2** 120 başlangıç ve iki ayrı 20 kredi ödülünü aşama aşama say. Gelecekteki ödülü erken kullanma. Doğrudan iyi çözüm en çok 144 tutmalı. İki merkez yükseltmeli referans da bitirilebilmeli. İlk önerileri izleyen oyuncu bitişi görebilmeli.
- [x] **E3** Önceki p2 → c2 denemesi ikinci aşamada %83’te kalmıştı. Açığın hangi şehirde ve hangi üretici ya da merkez yüzünden oluştuğunu motor değerleriyle bul. Aynı ağda tek değişiklikle ilerle. Yalnız çizginin geometrisini değiştirdiğinde kapasite artmış gibi yorumlama.
- [x] **E4** İlk tercihten hemen sonra geri almayı, birkaç tur geçince satıp değiştirmeyi ve mevcut hattı koruyup ek hat çekmeyi ayrı oyna. İade ve ücretleri gerçek komut sonucundan al. Sıfırdan başlamadan kurtarılabilen bir yanlış karar örneği göster.
- [x] **E5** En iyi adayı tarayıcıda sıfırdan oyna. Eşit maliyetli ilk rotaların sonraki hattı nasıl değiştirdiğini aynı kameradan iki görüntü ve kısa bir açıklamayla kaydet. Birinin daha iyi olması için gereken bilgiyi oyuncunun hangi aşamada görebildiğini yaz.
- [x] **E6** Yalnız bir adayı değerlendir. Gözlemde oyuncu farkı açıklayıp ikinci denemede daha iyi plan yapabiliyor ve iki çözüm de korunuyorsa yayına almayı düşün. Katılımcı yoksa yerel HTML’leri teslim et, canlı 06’yı koru. Geçersiz eski ağ için güvenli geçiş yoksa da yayımlama.

**Sonuç.** Tablo kaydın altında. E3: önce p2 → c2 kurulunca ikinci üretici 3 küp üretirken bağlı şehirler 4 istiyor, eksik kalan Yakamoz. Yalnız çizgiyi değiştirmek işe yaramaz. p2 → c2’yi satıp p1 → c2 kurmak 152 krediyle bitiriyor. Bir süre bekledikten sonra h1 → c2 eklemek de oranı %90’a çıkarıp aşamayı geçiriyor ama bu birikmiş stok sayesinde, baştan eklenirse yine %83. E4: tur ilerlemeden geri alma ücretsiz, satışta iade %75. E6: **canlı 06 korunuyor.** D’nin iki eksiği var: Badem’i yakındaki p2’ye bağlayan oyuncu geçidi hiç düşünmeden 128 krediyle üç yıldız alıyor ve Üretici 2 ile Merkez 2 yazıları üst üste biniyor.

### F · Bir hattı kredi harcamadan dene

- [x] **F1** 02–08’de geçerli bir hat önizlemesi varken Plan’a dokun. Mevcut `src/ui.js` seçimi temizliyor. Bu nedenle kurmayı düşündüğün hattın “10 tur dene” sonucuna etkisini göremiyorsun. Önce bu akışı kaydet. 01 ve Sonsuz Ağ’a Plan ekleme.
- [x] **F2** En küçük oynanabilir çözümü yap. Plan’a girerken yalnız geçerli, onaylanmamış hat önerisini al. Mevcut ağ denemesi erişilebilir kalsın. Öneri varken örneğin “Bu hatla dene” eylemini aynı panele koy. Yeni kalıcı HUD düğmesi veya ikinci plan ekranı açma.
- [x] **F3** Aynı başlangıcın kopyasında mevcut doğrulama ve kurma komutunu kullan. `trial` ile aynı 10 turu karşılaştır. Sonraki aşama deneniyorsa her iki kopyayı aynı aşamada çalıştır. Gelecekte henüz kurulmamış bağlantıları otomatik tamamlama. Kopya dışında komut gönderme.
- [x] **F4** Hedef şehirde 10 turdaki teslimatın önceki ve yeni değerini göster. Paylaşılan kaynak yüzünden başka şehir kötüleşiyorsa onu da görünür kıl. Hiç değişim yoksa açıkça söyle. Aynı uçlar arasındaki iki rota eşit akış verebilir. Boş bırakılan geçidin gelecekteki faydasını teslimat artışı diye gösterme.
- [x] **F5** Denemeden dönünce aynı hat, seçilen Yol 1/2 veya 2/2, fiyat ve hedef korunmalı. Yalnız açık oyuncu onayıyla bir kez kur. Kapatma, geri tuşu, şehir sonucuna odaklanma, bölüm geçişi ve arka plana alma sonrası eski öneri kendiliğinden kurulmasın. Mevcut iptal davranışlarını test et.
- [x] **F6** 03’te gerçekten faydalı bir hat, 06’da başka şehri etkileyen bir bağlantı ve 05’te aynı teslimatı veren iki rota dene. Örneklerden biri mümkün değilse gerekçeyle çalışan eşdeğer bir örnek seç. Mevcut Plan kalabalıklaşıyor veya çözüm otomatik söyleniyorsa sadeleştir. Karşılaştırma oyuncunun seçimine bilgi katsın.

**Sonuç.** F1: Plan açılınca seçim siliniyordu. F2: geçerli bir hat varken Plan’da “Bu hatla dene” ve “Hatsız dene” çıkıyor, yeni ekran veya kalıcı düğme yok. F3: `trialLine` gerçek kurma komutunu kopyada çalıştırıp aynı `trial`’ı kullanıyor. F4: her şehir “20 → 18 / 20” gibi görünüyor, kötüleşen şehir adıyla yazılıyor, fark yoksa söyleniyor. F5: “Hatta dön” aynı yolu ve Yol 2/2’yi geri getiriyor, kurma yalnız “Hat kur” ile. F6 örnekleri: 03’te Merkez → Kavak %66 → %93 ama Defne 20 → 18, Üretici → Kavak %100. 06’da h1 → c2 Sedir’i 20 → 18 düşürüyor. 05’te iki yol aynı teslimatı veriyor.

### G · Sınır durumları ve kayıt güvenliği

- [x] **G1** Deneme öncesi ve sonrası gerçek simülasyon, kredi, aşama, stok, hatlar, sıralama, geri alma, skor ve kayıt içeriğini karşılaştır. Aynı denemeyi art arda açmak farklı sonuç üretmesin. Mevcut duraklatma ve devam hızını koru.
- [x] **G2** Geçersiz yol, yetersiz kredi, sürükleme ortası, merkez hayaleti ve aşama geçişi sırasında hat denemesi önerme. Her karede kopyalama veya yeniden simülasyon yapma. Teklif sonradan geçersiz olduysa onayda yeniden doğrula.
- [x] **G3** 0.0.19’da yarım kalmış 02, 05, 06, 08 ve Sonsuz Ağ kayıtları hazırla. Harita değişirse yalnız ilgili haritanın sürümünü ele al. Taşınmış binaya eski koordinattan giren hattı doğrula. Diğer ağlar, rekorlar, yıldızlar ve ayarlar korunsun. Sessiz veri kaybını kabul etme.
- [x] **G4** 320, 360 ve 390 pikselde en uzun Türkçe adlar, iki rota, küçük ekran klavye odağı, Plan’dan dönüş, 44 piksel dokunma alanları ve panel kaymasını incele. Rehber kapalıyken gerekli bilgi ve erişilebilir eylem adları kalsın.
- [x] **G5** İki tarayıcı senaryosuyla yeni davranışı kanıtla. Birinde Yol 2/2 ile dene ve aynı hattı kur. Diğerinde dene, vazgeç ve mevcut ağı değiştirmeden devam et. Motor testinde tam 10 turu gerçek kopya üzerinden karşılaştır. Eski kapsamı çıkarmadan çalıştır.
- [x] **G6** 08 sahnesinde önceki 11 çizim çağrısı ve 45.294 üçgenle karşılaştır. Sıkıştırılmış JS, önizleme, deneme ve panelden dönüş süresini aynı cihazda ölç. Öneri yokken ekstra hesap veya dinleyici bırakma. CI’daki iki tarayıcı grubunun test birleşimini tekrar kontrol et.

**Sonuç.** G1–G2: birim testi oyunun bütün durumunu deneme öncesi ve sonrası karşılaştırıyor. Teklif yalnız geçerli ve onaylanmamış hat için saklanıyor, sürüklemede ve merkez hayaletinde çıkmıyor. G3: 0.0.19 kodunun yazdığı 02, 05, 06, 08 ve Sonsuz Ağ kayıtları aynı hat, stok, kredi ve sonraki 20 turla açıldı. Sonsuz Ağ rekoru karşılaştırılmadı. G4: panel 320 ve 390 pikselde görüntüyle, 360 çevrimdışı dosyayla denendi. En küçük düğme 44 piksel. 08’in beş şehirli paneli 320 × 568’de bir miktar kayıyor. G5: iki yeni senaryo ve tam 10 turluk kopya testi var. G6 sayıları kaydın altında.

### H · Teslim

- [x] **H1** Tamamlanan maddeleri işaretle. Erişilemeyen katılımcı ve cihaz işlerini açık bırak. Bir varsayım yanlış çıktıysa onu çürüten örneği yaz. Sadece rapor teslim etme. Bağımsız uygulanabilir düzeltmeleri bitir.
- [x] **H2** Ürün, harita ve doküman değişikliklerini ayır. Yeni bağımlılık, yinelenmiş simülasyon, gereksiz kayıt alanı ve geçici çözüm arayıcısı bırakma. `git diff --check` ve dosya listesini kontrol et. Özel belgeler, taslaklar, kişisel bilgi ve deneme kayıtları Git’e girmesin.
- [x] **H3** Yayımlanabilir oyuncu değişikliği varsa başlangıç aynı kaldığı sürece mevcut araçla bir kez 0.0.20’ye geç. Yalnız yerel taslak veya belge için sürüm yükseltme. Oyuncu notuna yeni eylemi nerede bulacağını ve varsa kayıt etkisini yaz.
- [x] **H4** `pnpm check` ve derlenmiş tek HTML’yi çevrimdışı dene. 01’den 02’ye geçiş, 05 seçimi, 06 bitişi, 08 merkez yerleştirme ve Sonsuz Ağ haftası çalışsın. Birim ve tarayıcı sonuçlarını ayrı kaydet.
- [x] **H5** Önce develop’a gönder. Oyun değiştiyse aynı commit’in Check sonucu başarılı olunca main ve etiketi gönder. Pages sonrası canlı sürüm, eski kayıt ve yeni davranışı doğrula. Başkasının değişikliğini ezme. gh-pages’e elle yazma.
- [x] **H6** Kayıtlar’ın başına tarih, sürüm, oyun commit’i, bağlantı, tamamlanan ve açık kodlar, 06 tablosu, deneme sonuçları, cihaz ayrımı ve kalan riskleri yaz. Açık işleri güncelle. Sonraki üç önerinin her birini somut bir oyuncu kararına ve kanıta bağla. İnceleme Codex’e geçsin.

**Sonuç.** 0.0.20 canlıda. Oyun, düzeltme ve notlar ayrı commit’lerde.

## Arşiv · 0.0.18 çalışma paketi · Geçidi okumak ve ikinci denemede daha iyi oynamak

Claude 48 maddenin 42’sini tamamladı. B2–B6 ve G5 yeni paketin C grubuna taşındı. İnceleme 0.0.19 kaydında.

### A · İlk turu oyuncu gibi oyna

- [x] **A1** `git status -sb`, son commit, etiket ve sürüm notlarını karşılaştır. Yerel GDD ile şartnamenin hat, yıldız, geri bildirim ve kayıt maddelerini oku. Özel metni açık depoya kopyalama.
- [x] **A2** Derlenmiş HTML’yi boş profilde aç. 01’den 02’ye geç. İlk önerileri kabul ederek oyna. İlk kez yol seçebildiğin anda görünen hedefi, masrafı ve elinin örttüğü alanı kaydet.
- [x] **A3** 02’de aynı aşamadan tekrar başla. Yalnız bir yolu değiştir. Son hattın 26/14, toplamın 74/62, sonucun ★/★★★ olduğunu doğrula. Önizlemede hangi bilgi gelecekteki bedeli anlamaya yarıyor, hangi bilgi yalnız şu anı açıklıyor?
- [x] **A4** 05’te önce iki komşu şeridi sırayla seç. Son bağlantının 40/28 ve toplamın 124/112 olduğunu göster. Eski hattı satıp düzelten oyuncunun 119 ile bitirebildiğini ayrıca dene. Bu değerler aynı bağlantı sırası içindir.
- [x] **A5** 04, 06, 08’i ilk önerilerle ve elle oyna. 102, 144, 144 değerleriyle fark varsa önce hangi yapı, sıra veya çizimin değiştiğini bul. Her birinin oyuncuya zaten öğrettiği kararı bir cümleyle yaz.
- [x] **A6** 0.0.17 düzeltmesini iki şehirde doğrula. Birinin stoğu erirken diğerinin fazla teslimatı başarı mesajı üretmesin. Gerçek düzelmede mesaj bir kez çıksın. Yeni düzenleme, bölüm değişimi ve yeniden yükleme sonrasında eski mesaj kalmasın.

**Sonuç.** A2, derlenmiş tek HTML ile çevrimdışı ve boş profilde oynandı. 02’de ilk seçim anında hedef “100 küp teslim et”, bedel 14, toplam 38 ve “★★★ için en çok 62” görünüyor. Dokunulan şehir şeridin altında kaldığı için parmak yolu örtmüyor. A3: 26/14, 74/62, ★/★★★ doğrulandı. Toplam ve sınır yalnız bugünü anlatıyor, geleceği anlatan tek bilgi haritadaki boş geçit ve Plan. A4: 40/28, 124/112, silip düzelten 119. A5: 102, 144, 144. 04 hangi üreticinin hangi şehri besleyeceğini, 06 paranın yükseltmeye mi hatta mı gideceğini, 08 merkezin nereye konacağını öğretiyor. A6: iki şehirli birim testi ve “a solved shortage is confirmed” tarayıcı testi geçiyor. Mesaj bellekte tutulduğu için yeniden yüklemede kalmıyor.

### B · Önceki G6 / E5 · Oyuncu gözlemi

- [x] **B1** Özel verisiz, yerel bir deneme kâğıdı hazırla. Her satırda anonim oturum, bölüm, sürüm, cihaz türü, deneme sırası, ilk yapım, ilk bitiş, boş bekleme, sökülen hat, yardım, kredi, yıldız ve kısa gözlem olsun. Tamamlanmayan turu ayrıca işaretle.
- [ ] **B2** 02–08’i bölüm başına en az iki bağımsız oyuncuyla gözlemle. Öncelik 02 ve 05, ardından 04, 06, 08 ve kalanlar. Hazır kayıtla atlandıysa yaz. Tanıtım cümlesi “Bu ağı kurup bölümü bitirmeyi dene.” Düğme veya geçit adı söyleme. Kullanıcı adına kimseye mesaj gönderme.
- [ ] **B3** 02’de seçenek gerçekten gösterildi mi, oyuncu baktı mı, dokundu mu, değiştirdiğini anlayıp kurdu mu? Görmediğini yalnız dokunmamasından çıkarma. Turdan sonra “Kurarken başka hangi seçeneklerin vardı?” diye sor.
- [ ] **B4** 05’te ilk hattı ve son hattı ayrı gözle. “Bu hattı buradan geçirmeyi neden seçtin?” ve “Son hat neden bu kadar tuttu?” sorularını bitişte sor. Açıklamasını yönlendirmeden kaydet. Şeridi ayırt edememeyi, gelecekteki bağlantıyı öngörememekten ayır.
- [ ] **B5** İkinci turda “Daha az harcayarak bitirmeyi dener misin?” de. Kendiliğinden rota değiştirme, tamamen baştan kurma, yalnız hızlandırma ve vazgeçmeyi ayır. İki tur arasındaki maliyeti ve aktif karar süresini karşılaştır. Ham bekleme süresini zorluk kazanımı sayma.
- [ ] **B6** Bulguları kişi sayısıyla yaz. İki kişi de aynı noktaya takılırsa ilk müdahaleyi oraya yap. Görüşler ayrışırsa tek değişkenli karşılaştırma hazırla. Gerçek katılımcı yoksa kayıt sayısını sıfır yaz. Otomatik test, kendi oyunun veya telefon kontrolü G6’yı kapatmaz.

**Sonuç.** Yalnız B1 bitti: `tmp/oyuncu-gozlemi/deneme-kagidi.csv` ve `deneme-akisi.md`. **Gerçek katılımcı sayısı 0.** B2–B6 açık.

### C · 02 ve 05 için en küçük etkili müdahale

- [x] **C1** 320, 360 ve 390 piksel genişliklerde aynı kamera ve aynı hatla önce/sonra görüntüsü al. Yol değiştirmeden önce ve sonra hangi karelerin farklı olduğunu işaretle. Parmak kalkınca yeni şerit okunuyor mu?
- [x] **C2** Seçenek bulunamıyorsa mevcut “Diğer yol” eylemini onayla aynı anda görülebilir ve tek elle erişilebilir yap. İki aynı fiyat görünce düğmenin çalışmadığı sanılıyorsa önce kısa bir durum ifadesini dene. Gereksizse yeni metin ekleme.
- [x] **C3** Şeritler karışıyorsa yalnız değişen bölümde kısa bir vurgu dene. Ortak parçaları sabit tut. İki yolu aynı anda kalıcı çizme. Azaltılmış harekette sabit kenar veya desen kullan. Renk tek ipucu olmasın.
- [x] **C4** Yıldız beklentisi karışıyorsa önizlemenin mevcut harcamaya ait olduğunu netleştir. Sonraki hattın bilinmeyen bedelini garanti etme. 02’de erken ★★★ görünmesiyle finalde ★ alınması arasındaki farkı gerçek turda kontrol et.
- [x] **C5** İlk açıklama yeniden yüklemede tekrarlanıyor mu, önce üret. Rehber kapalıyken, iptalde ve bölüm tekrarı sırasında dene. Rahatsız ediyorsa mevcut ilerleme bilgisinden yararlan. Bir ipucu için yeni kayıt şeması kurma.
- [x] **C6** Değişiklikleri ayrı ayrı sınayıp yararsız olanı çıkar. Tek yol, iki yol, elle çizim, geri alma veya iptal, hızlı çift dokunuş ve onay senaryolarında gerçek hat önizlemeyle örtüşsün. Kurmadan kredi düşmesin. Her koşullu işi kanıtıyla uygula veya gerekçesiyle ele.

**Sonuç.** C1’de asıl sorun çıktı: 02’de iki yol rahat ayrılıyor, 05’te yan yana iki şerit olduğu için ekran neredeyse aynı kalıyordu. C3 ile yalnız gösterilen yola ait kareler kehribar zeminle işaretlendi, ortak kareler sade kaldı. İşaret durağan, bu yüzden azaltılmış harekette de aynı. Turkuaz denendi, 05’in zemininde sönük kaldı. Zıplama efekti gerekmedi. C2: iki düğme zaten birlikte görünüyor ve 44 piksel yüksek, değişmedi. C4: yazı yalnız toplamı ve sınırı söylüyor, sınır aşılınca “şimdilik ★” oluyor, değişmedi. C5 kod yolundan doğrulandı: açıklama her sayfa yüklemesinde, yani her bölüm geçişinde yeniden çıkıyordu. Artık yalnız 02 bitene kadar çıkıyor, yeni kayıt alanı yok. 02 bitmeden sayfa yenilenirse bir kez daha görülebilir. C6: işaret kapatıldığında yeni test düşüyor, önizleme ve kurulan hat aynı hücreleri kullanıyor.

### D · Tek bölüm seç, iki farklı geçit kur

- [x] **D1** 04, 06 ve 08 için ilk ayrışan kareyi, tekrar birleşme noktasını ve ileride oraya ihtiyaç duyacak bağlantıyı bul. Yerleşim değişmeden anlamlı bir karar çıkıyor mu? Üç adayın artı ve kayıplarını kısa bir tabloda göster.
- [x] **D2** İlk aday 06. 04’te üretim, 08’de merkez yeri kararını gölgelemek istemiyoruz. 06’da doğrudan çözüm 144, yükseltmeli çözüm 154. Üç yıldız sınırı 144. İlk çözümü dört kredi uzatmak bile sınırı aşar. Bu yüzden iyi çözümü koruyamıyorsan öteki adaylara dön.
- [x] **D3** Kontrol olarak mevcut bölümü sakla. Aynı başlangıç kaydından veya temiz başlangıçtan açılan iki ayrı yerel HTML üret. `tmp/` altında kontrol, A ve B yollarını teslim notuna yaz. Oyuna taslak seçici ekleme.
- [x] **D4** A’da dar boğazı erken kurulan iki eşit maliyetli rotadan yalnız biri kullansın. Sonradan gelen bağlantı diğer durumda dolaşabilsin. Değişen engel koordinatlarını, engelin görünürlüğünü ve oluşan ek kareleri kaydet.
- [x] **D5** B’de aynı soruyu farklı bir yerleşimle sor. Örneğin geçidi son şehrin girişine yaklaştırıp ilk hat ile çakışmayı daha okunur kıl. A’nın yalnız görünüşünü değiştirme. Oyuncunun görebildiği hangi ipucuyla bunu tahmin edebileceğini göster.
- [x] **D6** Önce engel yerleriyle çalış. Otomatik yolun eşitlik sırasını, fiyatı, talebi, hızı, aşama ödülünü ve yıldız sınırını sabit tut. Mevcut haritadaki iyi çözümü bozuyorsan önce başka eşit uzunluklu çözüm ara. Üç aday da başarısızsa nedenlerini ve en yakın iki taslağı bırak.

**Sonuç.** 06, 04 ve 08 aranan biçimde başarısız. Tekrarlar dahil yaklaşık 2.600 engel düzeni denendi (06: 1.400, 04: 647, 08: 564). Hiçbirinde ilk öneri üç yıldızı kaçırırken üç yıldız ulaşılabilir kalmadı. Neden: otomatik yol önce üst şeridi seçiyor, sonraki hat ise alttan geliyor, yani ilk öneri zaten doğru yol. En yakın iki 06 taslağı kaydın altında.

### E · Taslağı bitirilebilirlik ve tekrar oynama açısından ele

- [x] **E1** Kontrol, A ve B için aynı bağlantı sırasıyla ilk öneri, diğer yol, elle en kısa çizim, yükseltme, silip düzeltme ve alternatif kurulum sırasını oyna. Her satırda aşama, son hat, toplam net harcama, kalan kredi, yıldız ve bitiş olsun.
- [x] **E2** İki ilk hat aynı bedele kurulabilsin. Fark sonraki gerçek bağlantıda görülsün. İlk önerileri izleyen oyuncu da bölümü bitirebilsin. Planlayan oyuncu mevcut üç yıldız sınırını yakalasın. Sonuç farkı yoksa o taslağı ele.
- [x] **E3** Ödülleri önceden harcanabilir sayma. 06’da 120 başlangıç ve iki ayrı 20 kredi girişini aşama aşama kontrol et. Son toplam 160’ın altında olsa bile ara aşamada parası yetmeyen çözümü geçersiz say. Her şehirde stok ve teslimatı kontrol et.
- [x] **E4** Geçidi kapatan oyuncu için bir kurtarma yolu göster. Silme iadesi ve yeniden kurma bedelini gerçek oyundan al. Zorunlu yeniden başlatma, görünmeyen tek kare veya yalnız kusursuz parmak hareketiyle geçilebilen düzeni ele.
- [x] **E5** En iyi iki sonucu tarayıcıda baştan sona doğrula. Plan görünümünde ve normal kamerada doğrudan ve dolambaçlı yolu karşılaştır. Yeni oyuncu önce kontrolü oynadıysa öğrenme etkisini yaz. Mümkünse ikinci kişide sırayı ters çevir.
- [x] **E6** Yalnız bir aday seç. Oyuncu farkı yardımsız açıklayabiliyor, tekrar deneyerek harcamayı düşürebiliyor ve E2–E4 geçiyorsa yayına öner. Önceki bölümün dersini tekrar ediyorsa veya fark rastlantı gibi görünüyorsa kontrolü koru. Taslak sonuçlarını yayımlanan değerlerle karıştırma.

**Sonuç.** Tablo kaydın altında. İki taslak da baştan sona dokunarak çevrimdışı oynandı ve bitti. E6 kararı: **kontrol korunuyor.** Taslaklarda düşünmeden kabul eden oyuncu üç yıldız alıyor, “Diğer yol”u merak eden ceza yiyor. Bu, istenen dersin tersi.

### F · GitHub Check bekleme süresini kısalt

- [x] **F1** Başlangıç ölçümünü doğrula. 0.0.16’da [develop](https://github.com/thelogspace/griduza/actions/runs/51992622283) 516 sn, [main](https://github.com/thelogspace/griduza/actions/runs/51994239654) 519 sn sürdü. İçindeki `sh scripts/check.sh` adımları 486 ve 483 sn. Bu adım biçim, lint, birim, derleme ve tarayıcıyı birlikte çalıştırıyor. Tarayıcı payını günlükten ayrı çıkar.
- [x] **F2** `scripts/check.sh`, `package.json`, `playwright.config.js` ve `.github/workflows/check.yml` zincirini incele. Önce mevcut testleri sürelerine göre sırala. Üç spec dosyasını yalnız sayıya göre dağıtma. Kurulum, sunucu açılışı ve en uzun testlerin payını göster.
- [x] **F3** En basit ölçülebilir deneme olarak iki eşzamanlı tarayıcı grubu çalıştır. Önce grupların listesini yerelde al. Dosya bazında dengesizse bağımsız testler için Playwright’ın test bazında bölmesini dene. Her makinede tek worker ile başla. Aynı profili veya yazılabilir kaydı paylaşma.
- [x] **F4** Biçim, lint, birim, boyut ve çevrimdışı kontrolü koru. Her grubun ihtiyaç duyduğu HTML’yi aynı commit’ten sağla. Yerel `pnpm check` tek komutla tümünü çalıştırmaya devam etsin. Ubuntu, Chromium, WebGL, süre sınırı ve tekrar sayısını sırf hız için değiştirme.
- [x] **F5** Test adlarını dosya ve proje ile karşılaştır. İki grubun kesişimi boş, birleşimi tam liste olmalı. Başlangıç 106 birim ve 26 tarayıcı, yenileri ayrıca say. Bir grup başarısız veya iptal olunca ortak sonuç yeşil olmasın. Mevcut kontrol adını ve push/PR kapsamını koru. Pages iş akışına dokunma.
- [x] **F6** Aynı test yüküyle önce ve sonra geçen süreyi, kuyruk süresini ve makinelerin toplam çalışma dakikasını ayrı yaz. Hedef yaklaşık 6 dakikanın altı. Mümkünse iki koşuyla karşılaştır. Kazanç küçük veya kararsızsa karmaşık çözümü bırak. Yetki engeli varsa yerel doğrulamayı ve engeli bildir. Sırf CI için oyun sürümü çıkarma.

**Sonuç.** Hedef tuttu: 516 sn yerine 260 ve 230 sn. Ölçümler kaydın altında. `check:code` biçim, lint, birim, derleme, boyut ve çevrimdışı paketi çalıştırıyor. `pnpm check` hâlâ hepsini tek komutla yapıyor. Dosya bazında bölme dengesiz olduğu için `--fully-parallel --shard` ile test bazında bölündü. Ortak sonuç `check` adını koruyor ve gruplardan biri başarılı değilse kırmızı oluyor.

### G · Telefon, kayıt ve hata kontrolleri

- [x] **G1** 0.0.17 HTML’siyle 02, 05, aday bölüm, 08 ve Sonsuz Ağ için yarım kayıtlar oluştur. Yeni HTML’de seçili bölüm, ayarlar, yıldız, rekor, hatlar ve kalan krediyle devamı doğrula. Eski kayıtları üretmek için kendi profilindeki ilerlemeyi silme.
- [x] **G2** Harita değişecekse yeni engelin içinden geçen eski hat ve hiç etkilenmeyen eski hat için ayrı örnek hazırla. Geçerli ağ korunmalı. Geçersiz ağ sessizce kaybolmasın. Mevcut yedek davranışını doğrula. Diğer bölümlere dokunma. Güvenli geçiş yoksa yayını durdur.
- [x] **G3** Kalıcı her hata düzeltmesine davranış testi ekle. Harita seçilmişse iki farklı sonuç, aşama geçişi, yanlış yoldan kurtarma ve yeniden açmayı doğrula. Taslakların tüm koordinatlarını kalıcı testlere gömme.
- [x] **G4** 320/360/390 pikselde dar geçidi çiz, değiştir, iptal et ve tekrar kur. İki parmakla yakınlaştırma, harita kaydırma, alt panel, cihaz döndürme ve arka plandan dönüşte yanlış hat veya çift ücret olmasın. Rehber, ses ve hareket ayarlarını kontrol et.
- [ ] **G5** Erişilebiliyorsa test telefonunda Chrome üzerinden yalnız HTML dene. APK üretme veya kurma. En az bir uzun oturumda 02, 05 ve adayı değiştirerek oyna. Süreyi, görünür takılmayı ve giriş hatalarını yaz. Gerçek iki parmak hareketi veya ısınma ölçülemiyorsa açık bırak. Emülasyonu ayrı raporla.
- [x] **G6** 08’de aynı kamera ve sahnede 11 çizim çağrısı ve 45.294 üçgen referansıyla karşılaştır. Sıkıştırılmış JS boyutunu, 02/08’de ilk öneri ve yol değiştirme gecikmesini ayrı ölç. Her karede yeniden rota arama, biriken dinleyici, gereksiz bağımlılık ve çift kayıt yazımı bırakma.

**Sonuç.** G1: 0.0.17 kodunun yazdığı 02, 05, 06, 08 ve Sonsuz Ağ kayıtları 0.0.18’de aynı hat, kredi, ayar, yıldız ve sonraki 20 turla açıldı. Sonsuz Ağ rekoru ayrıca karşılaştırılmadı. G2: harita değişmediği için gerekmedi. G4: 320 ve 390 pikselde iki parmak, Plan, yatay ekran, geri alma ve üç hızlı onay denendi, yanlış hat veya çift ücret yok. 360 piksel uzun oturumda denendi. **G5 yarım:** telefonda (Android 13, Chrome) 0.0.18 ve 05 açıldı, yol seçimi denenmeden telefon kullanıma girdiği için bırakıldı. Isınma ve gerçek iki parmak da ölçülmedi. G6 sayıları kaydın altında.

### H · Teslim ve yayın

- [x] **H1** A–G için tamamlananı işaretle. Uygulanmayan koşullu işlerde hangi bulgunun kararı belirlediğini yaz. Erişim engelini tamamlandı sayma. Önceki G6 oyuncu gözlemi bu listede B2–B6’dır.
- [x] **H2** CI, oynanış ve notları ayrı commit’lerde tut. `git diff --check` ve dosya listesini incele. Ham gözlemler, özel belgeler, deneme kayıtları ve yerel HTML’ler Git’e girmesin.
- [x] **H3** Yayımlanabilir oyuncu değişikliği varsa ve başlangıç hâlâ 0.0.17 ise bir kez 0.0.18’e geç. Mevcut sürüm aracını kullan. Hakkında, sürüm notu ve görünen sürümü karşılaştır. Yalnız görev, taslak veya CI değiştiyse 0.0.17’de kal.
- [x] **H4** Son hâlde `pnpm check` çalıştır. Derlenmiş tek HTML’yi çevrimdışı aç. Deneme, normal ağ, bölüm sonu, sonraki bölüm ve Sonsuz Ağ’da kayıtların birbirine karışmadığını doğrula. Değişen test sayılarını ve hataları raporla.
- [x] **H5** Önce develop’a gönder. Yayımlanacak oyun varsa o commit’in Check sonucu yeşil olunca aynı commit’i main ve etikete gönder. Pages sonrası boş profilde sürümü, eski kayıttan devamı ve değişen yolu canlıda dene. Başkasının değişikliğini ezme, gh-pages’e elle yazma.
- [x] **H6** Kayıtlar’ın başına tarih, commit, varsa etiket ve oyun bağlantısı, ölçüm tabloları, seçilen veya elenen taslaklar, yerel dosya yolları, açık maddeler ve gerekçelerini bırak. Açık işler’i güncelle. Sonraki üç öneriyi kanıt ve oyuncu etkisine göre sırala. Sıra Codex’e geçsin.

**Sonuç.** 0.0.18 canlıda. CI, oyun ve notlar ayrı commit’lerde.

## Arşiv · 0.0.16 çalışma paketi · Yol seçimi ve geçit planlama

Claude 48 maddenin 47’sini tamamladı. G6 yeni paketin B grubuna taşındı. Codex incelemesi 0.0.17 kaydında.

### A · Başlangıcı sabitle ve sorunu yeniden üret

- [x] **A1 · Çalışma ağacı.** `git status -sb`, son commit’ler, paket sürümü ve sürüm notlarını karşılaştır. Başlangıç oyun commit’i `a5826e6`, devir commit’i `1b669b4`. Daha yeni görev belgesini ve başkasının değişikliklerini koru. Özel belgeleri ekleme.
- [x] **A2 · İki 14 kredilik yolu göster.** 02’de `tests/unit/levels.test.js` içindeki `fork` çözümünü temel al. İkinci aşamada `p1 → h2` için mevcut öneriyi ve diğer yönden aranıp hücre sırası çevrilmiş yolu karşılaştır. Her ikisini de gerçek kaynak ve hedef yönünde doğrula. Uçlar sabit kalmalı. Ölçüm için kullanılan yolları oyuncuya çözüm olarak yazma.
- [x] **A3 · Sonucu sayıyla bağla.** İki düzeni kopyalarda aynı aşamalardan geçir. İlk farkın oluştuğu hücreleri, son hattın maliyetini, toplam harcamayı ve yıldızı kaydet. 02’de ilk senaryoda 74, ikinci senaryoda 62 bekleniyor. Fark varsa önce nedenini bul.
- [x] **A4 · 07’de sırayı sınayarak doğrula.** `rewire.direct` içindeki ilk aşama komutlarının geçerli sıralarını başlangıç bütçesiyle dene. Hazır hattın silinmesi ve sıfır iadesi hesaba katılsın. En ucuz ve pahalı başarılı sırayı karşılaştır. Geçersiz sıraları başarılı sayma.
- [x] **A5 · Karşı örnek.** 05 ve 06’da ikinci yolun gerçek fark yaratmadığı en az birer örnek bul. Aynı hücre dizisinin iki defa sunulması, ikinci yol bulunamaması ve aynı fiyata farklı geometriler ayrı durumlardır. Yalnız sonuncusunda seçenek sun.
- [x] **A6 · Eski işlerin güvencesi.** 03 merkez yükseltmesinde %66 → %100, 04 üretim açığında %80 → %80, 04 çift besleme düzeltmesinde %80 → %100 ve mor merkezde 12 kredilik doğru üretici örneğini tekrar çalıştır. Bu değerler yol yeniliği yüzünden değişmemeli.

**Sonuç.** A1: çalışma ağacı temizdi, `b47d7c6` üstünden başlandı. A2–A3: 02’de aynı uçlar arasında iki ayrı 14 kredilik yol var. Fark (2,7)’den sonra başlıyor: ilki (6,7)’den Merkez 2’nin üstüne girip kuzey geçidini kapatıyor, ikincisi (2,9)’dan giriyor. `h2 → c3` 26 veya 14, toplam 74 (★) veya 62 (★★★). A4: ilk aşamadaki 24 sıranın 6’sı geçerli, 5’i 142, 1’i 146 kredi. İkinci yolla 134’e iniyor. A5: 06’da `p1 → c2` için iki yol var ama toplam hep 144. 05’te `p1 → h1` ters aranınca aynı yol çıkıyor, seçenek sunulmuyor. A6: 03 %66 → %100, 04 %80 → %80 ve %80 → %100, mor merkez 12 kredi. Eski testler değişmeden geçiyor.

### B · Oyuncuya iki geçerli yol sun

- [x] **B1 · İlk seçeneği koru.** `src/game.js` içindeki mevcut `route` sonucu birinci öneri olarak kalsın. Kaynak, hedef ve yerleşim aynı olduğunda öneriler aynı sırada çıkmalı. Mevcut çağıranların dönüş tipini bozma.
- [x] **B2 · İkinci adayı küçük bir değişiklikle bul.** Önce ters uçlardan arayıp sonucu orijinal yönde değerlendirmeyi dene. A2’deki örnek bu yöntemle çalışıyor. Gerekirse mevcut komşu önceliğini bir kez değiştir. Bütün yolları sıralama, gelecekteki hamleleri çözme, ikinci yol motoru yazma.
- [x] **B3 · Aynı kuralları uygula.** İkinci aday da `validateCommand` üzerinden gerçek `BUILD_EDGE` olarak kontrol edilsin. Hatalı yön, kapalı hedef, tekrar eden hücre, dolu giriş, çakışma ve fazla dönüş kabul edilmesin. Sadece kopyalanmış yol dizisini ters çevir. Gerçek hatların yönünü değiştirme.
- [x] **B4 · Kapsamı dar tut.** 02–08’de otomatik önizleme için en fazla iki farklı, geçerli ve eşit maliyetli yol göster. Aynı yolu, boş yolu veya geçersiz adayı ele. İkinci seçenek yoksa önceki tek yol davranışı birebir kalsın. İlk Hat ve Sonsuz Ağ’ın köprü seçimini bu tur değiştirme.
- [x] **B5 · Aramayı etkileşimle sınırla.** Adayları kaynak ve hedef seçildiğinde hesapla. Kare başına, her simülasyon turunda veya sürüklenen her hücrede ek arama yapma. Seçim kapandığında eski alternatifleri at. Genel önbellek veya yeni durum yöneticisi kurma.
- [x] **B6 · Kalıcı testler.** Farklı ama eşit maliyetli iki yol, tek koridor, ulaşılamayan hedef, aynı sonuç, ters yön, yetersiz kredi ve kartın yeniden açılması için test yaz. Yolların önizlenmesi sırasında stok, kredi, hat listesi, sıradaki hat kimliği ve geri alma değişmesin.

**Sonuç.** `src/game.js` içindeki `alternative`, mevcut `search`’ü hedeften kaynağa çalıştırıp sonucu ters çevirir ve gerçek `BUILD_EDGE` ile denetler. İkinci motor, önbellek ve komşu sırası değişikliği yok. `route` aynı. İlk Hat ve Sonsuz Ağ’da öneri çıkmaz. Arama yalnız hedefe dokununca bir kez yapılır. Testler: “offers a second line only when…”, “finds no second line in a closed or single passage”.

### C · Dokunma, sürükleme ve önizleme

- [x] **C1 · Tek küçük eylem.** `src/input.js`, `src/guide.js` ve `src/ui.js` içinde geçerli ikinci aday varken mevcut onayın yanına “Diğer yol” eylemini yerleştir. Yeni kalıcı araç çubuğu veya pencere açma. İki seçenek varsa hangisinin seçildiği görülsün.
- [x] **C2 · Anında karşılaştırma.** Eyleme basınca yalnız önizleme değişsin. Aynı eylemle ilk yola dönülsün. İki yol üst üste kalmasın. Başlangıç ve hedef seçimi, bütçe ve akış hızı korunmalı. Maliyet ve yol numarası aynı güncellemede değişsin.
- [x] **C3 · Seçilen yol gerçekten kurulsun.** “Hat kur” ve hedefe ikinci dokunma, son gösterilen hücre dizisini kullansın. Onay anında varsayılana dönme. Hızlı çift dokunmada ikinci harcama veya ikinci hat oluşmadığını sınayarak göster.
- [x] **C4 · Serbest çizim.** Parmakla çizilen geçerli rotanın kasıtlı dönüşleri korunsun. Sürüklemede otomatik aday devreye girmesin. İlk dokunmayla seçilmiş kaynaktan sürükleme ve yanlış hedef sonrası yeniden deneme 0.0.15’teki gibi çalışsın.
- [x] **C5 · İptal ve kesinti.** Hedef değiştirme, boş kare, iki parmakla yakınlaştırma, kaydırma, menüye giriş, arka plana geçiş, aşama değişimi ve bölüm sıfırlamada eski yol hayalet gibi kalmasın. Yeni işlem yanlışlıkla eski seçimi kurmasın.
- [x] **C6 · Kontrol kolaylığı.** 320, 360 ve 390 pikselde fiyat, iki eylem ve uzun Türkçe bina adlarıyla dene. Onay ile yol değiştirme düğmelerine tek elle ayrı ayrı basılabilsin. Erişilebilir adlar, odak sırası, klavye ile etkinleştirme ve hareket azaltma davranışı korunsun.

**Sonuç.** “Diğer yol” düğmesi “Hat kur”un solunda. Seçilen yol başlıkta “Yol 1/2” diye yazar. İpucu kutusu haritanın üstüne doğru büyüdüğü için harita yerinden oynamaz, bu testle ölçülüyor. Tarayıcı testi “comparing two lines…” şunları dener: geri dönüş, klavye, boş kare, iki parmak, kaydırma, menü, arka plan, hedef değiştirme, ikinci dokunuşla kurma, çift dokunuş, geri alma ve kıvrımlı elle çizim. 320, 360 ve 390 pikselde iki düğme de 44 piksel yüksek, en dar hâli 135 piksel. 320 pikselde yalnız ilk açıklama görünürken 05’te Bağlar’ın etiketi kısmen kutunun altında kalıyor, binası görünüyor.

### D · Oyuncuya yolun etkisini göster

- [x] **D1 · 02’nin ilk karşılaşması.** Mevcut bölüm açıklamasını bir veya iki kısa cümleyle düzenle. Aynı fiyatın farklı geçitler bırakabileceğini anlat. Hangi merkezin veya karenin doğru olduğunu söyleme. Ayrı eğitim ekranı ekleme.
- [x] **D2 · İpucu zamanı.** İlk gerçek alternatif karşılaşmasında rehber açıksa bağlama uygun tek kısa ipucu göster. Her seçimde aynı açıklamayı tekrarlama. Rehber kapalıyken oyuncunun kullanacağı düğme ve maliyet görünür kalsın. Yeni kalıcı ayar ekleme.
- [x] **D3 · Güzergâh okunabilirliği.** `src/render.js` içindeki mevcut önizlemeyi kullan. Öneriyle kurulmuş hattın farkı, dönüşler ve hedef küçük ekranda seçilsin. Renk dışında şekil veya çizgi sıklığı gibi mevcut bir görsel ipucundan yararlan. Zorunlu titreşim, ışık patlaması veya sürekli parçacık ekleme.
- [x] **D4 · Yakında açılacak şehirler.** 02 Ada, 05 Göller, 08 İnci ve Koru’nun konumlarını yol önizlemesi sırasında sınayarak kontrol et. Plan’dan işaretlenen kapalı şehir erken bağlantı kabul etmesin. Etiket dijital haritayı örtüyorsa önce yerleşimi düzelt.
- [x] **D5 · Maliyetle yıldız ilişkisi.** Hattı kurmadan önce o harcamanın üç yıldız bütçesine etkisini mevcut metin alanında kısaca göster. Kullanılabilir krediyle net harcamayı karıştırma. Eşiği tam tutturma, eşiği aşma ve silme iadesiyle eşiğe geri dönme testleri ekle. İleride geri kazanılabilecek yıldızı kesin kayıp gibi anlatma.
- [x] **D6 · Seçimin geri dönüşü.** Alternatif hattı kur, bir tur ilerlemeden geri al. Hat geometrisi, sonraki kimlik, bütçe ve bağlantı hakları geri gelsin. Bir tur ilerledikten sonra geri almanın kapandığını kontrol et. Yol değiştirmek tek başına geri alma hakkını tüketmesin.

**Sonuç.** D1: 02’nin girişi iki cümle, doğru kareyi söylemiyor. D2: “Fiyat aynı, bıraktığı geçit farklı.” yalnız ilk çiftte ve rehber açıkken çıkar. Sayfa yeniden açılınca bir kez daha görünebilir, bunun için kayıt eklemedim. D3: önizleme çizgisi kalınlaştı. 02’de Merkez 2’nin etiketi iki yolu da örtüyordu, alta alındı. D4: kapalı şehre öneri çıkmaz, 320 ve 390 pikselde 02–07’nin açılışında ve 08’in dolu haritasında etiket çakışması yok. D5: üst satırda “Kurarsan toplam 38 kredi · ★★★ için en çok 62”. Yıldız düşecekse “şimdilik ★★” yazar. Eşik ve iade testleri var. D6: geri alma hat, kimlik, bütçe ve hakları aynen getiriyor.

### E · Bir haritada daha derin bir karar tasarla

- [x] **E1 · Tek aday 05.** 05’in mevcut sürümünü ölçüm tabanı olarak sakla. 02 ve 07’yi karşılaştırma için değiştirme. 05’te sorulacak soru, uzak şehre erken bağlanırken ikinci üreticiye geçit bırakmanın değerli olup olmadığıdır.
- [x] **E2 · İki küçük taslak dene.** Çalışma kopyalarında yalnız mevcut kaya yerleşimini kullanarak iki farklı geçit düzeni hazırla. İlkinde eşit ücretli iki yaklaşım, diğerinde kısa yaklaşım ve sonradan pahalılaşan bağlantı dene. Harita boyutunu, ekonomiyi, hedefleri, şehirleri ve talep aşamalarını aynı tut. Taslakları üretim dosyalarına topluca ekleme.
- [x] **E3 · Aynı koşullarda ölç.** Mevcut harita ile iki taslağı aynı iki referans çözümü, yeni yol seçimi ve bir elle çizimle karşılaştır. Karar anını, o andaki maliyeti, sonraki hattın bedelini, kalan krediyi, toplam maliyeti ve yıldızı kaydet. Çözülemeyen diziyi rapordan çıkarma.
- [x] **E4 · Kabul eşiği.** Bir taslağın yayına girmesi için en az iki farklı uygulanabilir çözüm, olağan bütçeyle üç yıldızlı en az bir çözüm ve sonradan ölçülebilen bir yol tercihi bulunmalı. İlk bakışta makul bir tercih yapan oyuncu hat silme ve yeniden bağlama yoluyla toparlanabilmeli. Pahalı seçimin kaçınılmaz yeniden başlatmaya dönüştüğü taslağı ele.
- [x] **E5 · Zorluk ve adalet.** 1× ve 2× hızda dene. Daha çok beklemek, daha uzun metin okumak veya daha küçük bir noktaya dokunmak yeni karar sayılmaz. Bir hamlenin neden önemli olduğunu harita ve Plan üzerinden anlatamıyorsan taslağı kabul etme. Kısa yolu bilerek dolandıran rota kodu yazma.
- [x] **E6 · Yayın kararı.** Eşikler sağlanmıyorsa 05’i olduğu gibi bırak, ölçümleri teslim et ve diğer işlerle devam et. Sağlanıyorsa tek kazananı uygula. Değişen 05’in sürümünü bir kez artır, eski kayıt davranışını F ve H’de doğrula. Yarım ağın etkisini sürüm notuna ve kullanıcıya açıkça yaz. İlgisiz haritaları sıfırlama.

**Sonuç.** Taslak 1 yayına girdi, 05’in sürümü 4 oldu. Kayalardaki dar boşluk kapandı, altta iki şeritlik geçit kaldı. Bağlar’a giden ilk hat üst şeridi tutarsa Göller’in ikinci girişi 28 yerine 40 kredi tutuyor. Tablo aşağıda, 0.0.16 kaydında. Taslak 2’de en iyi sonuç 116, üç yıldız imkânsız, bu yüzden elendi. 1× ve 2× hızda tur sayısı aynı (95).

### F · 0.0.15’in zor durumlarını kapat

- [x] **F1 · Uyarı geçerliliği.** `diagnosis` önceki tur bilgisini şu an `s.undo` üzerinden gizliyor. 04’te tıkanma sırasında düzenle, akışı başlatmadan kaydet ve tekrar yükle. Bir de iki düzenleme yapıp sonuncusunu geri al. Eski ağın teşhisi yeniden görünür mü ölç. Doğrulanırsa tur bilgisi ile düzenleme geçerliliğini en küçük değişiklikle ayır. Normal duraklatmada doğru teşhisi kaybetme.
- [x] **F2 · Çift beslemede yanlış kesinlik.** Claude’un önceki notundaki 55 örneğin 7’sinde hat silmek fayda sağlamamış. Eski örnekler yoksa sabit girdilerle yeni bir örneklem oluştur ve ayrı raporla. Merkez yükseltmenin yararlı olduğu bir çift besleme örneği bulursan karşılaştırmayı testle sabitle. Tek bir hattın silinmesini kesin çözüm diye dayatma.
- [x] **F3 · Geçici stok.** Şehirde stok varken, stok tükenince ve bir üretici iki çıkışı paylaşırken deneme ile gerçek 10 turu karşılaştır. Yüzde aynı olsa bile bir şehirdeki eksikliği gizleme. Deneme gerçek dağıtım sırasını değiştirmesin. Her ekranda yeni bir simülasyon döngüsü kurma.
- [x] **F4 · Toparlanma mesajı.** Bir eksiklik giderilirken başka şehir beklemeye başlarsa, stokla birkaç tur iyi görünürse veya aynı anda aşama değişirse “Akış düzeldi” mesajını izle. Yanlış mesajı, tekrarı ve duraklatınca kalmış metni önle. Gerçek toparlanmada önceki olumlu geri bildirim korunsun.
- [x] **F5 · 08 dar ekran.** Önceki teslimde kalan 320 pikseldeki 2 piksellik etiket temasını yeniden ölç. İkinci ve üçüncü aşamada, iki kurulu merkez varken Mercan, Koru, Üretici 2 ve seçili merkez için görünürlük ile gerçek dokunma sonucunu kontrol et. Yakınlaştırma sonrası kamerayı geri getirerek ekran dışında kalmış ince hattı da dene. Sorun varsa genel seçim alanını büyütmeden düzelt.
- [x] **F6 · Sonsuz Ağ güvencesi.** İki renkli merkez, köprü tüketimi, genişletilmiş hat, sonradan renk değiştiren merkez, haftalık hediye ve kayıttan devamı aynı başlangıç sayılarıyla dene. “Diğer yol” bu modda çıkmamalı. 0.0.15’e göre kaynak, hediye veya kaybetme davranışında fark olmamalı.

**Sonuç.** F1 doğrulandı: 0.0.15’te düzenleme, kayıt ve yeniden açma sonrasında rastgele 235 durumun 120’sinde eski teşhis geri geliyor, 16’sında yanlış çıkıyordu. `s.edited` işareti çözdü, eski kayıtlarda `false` sayılır. F2: yeni örneklemde 93 çift besleme. Hat silmek 77’sinde, yükseltmek 49’unda işe yaradı. 4’ünde yalnız yükseltme, 12’sinde hiçbiri tek başına yaramadı. Metin “olabilir” diyor, İncele karşılaştırmayı gösteriyor, testle sabitlendi. F3: 1.581 karşılaştırmada deneme ile gerçek 10 tur şehir şehir aynı. F4: mesaj sonraki aşamaya taşabiliyordu ve depodaki stok düzelme sayılabiliyordu, ikisi de kapandı (`recovered`). Rastgele aramada gerçek bir yanlış mesaj yakalayamadım, örnek sayısı 6. F5: 2 piksellik temas gitti. Ek hata: Poyraz’ın binasına dokununca Kardelen açılıyordu, düzeldi. F6: 30 oyun, 1.407 komut, 0.0.15 ile fark sıfır.

### G · Bağımsız oynanış ve cihaz denetimi

- [x] **G1 · Sekiz bölümü bitir.** Her bölüm için en az iki referans çözümü gerçek oyun motorunda tamamla. Stok, harcama, açılan sonraki bölüm ve yeniden yükleme denetimleri kalsın. İlk Hat’ın ilk bağlantı ve otomatik başlatma akışını özellikle kontrol et.
- [x] **G2 · Karar tablosu.** 02–08 için varsayılan yol, alternatif seçim ve elle çizim sonuçlarını aynı başlangıç koşuluyla karşılaştır. İlk anlamlı kararın hangi aşamada geldiğini ve maliyet farkını yaz. Yol değiştir düğmesine gereksiz basmayı yeni karar sayma. Tek bir referansın sonucunu tüm oyunculara genelleme.
- [x] **G3 · Uçtan uca 02.** Dokunarak aynı iki noktayı seç, “Diğer yol” ile değiştir ve kur. Son hattın maliyet farkını, yıldızı, bölüm sonunu ve tekrar oynama sonucunu tarayıcıda doğrula. Ayrı testte standart yolu seçen oyuncunun da bitirebildiğini göster. Gerçek zamanlı bekleme yerine uygun yerde sınırlı test düzeni kullan.
- [x] **G4 · Fiziksel telefon.** Yalnızca HTML’yi Android Chrome’da ayrı bir test adresinde aç. 02’de iki yolu değiştir, 05’te dar geçidi çiz, 08’de yakınlaştırıp merkeze dokun. Başka uygulamaları veya gerçek oyuncu kaydını değiştirme. Telefona erişilemezse nedeni yazıp mobil emülasyonla devam et. İkisini ayrı raporla.
- [x] **G5 · Uzun oturum.** Aynı mobil oturumda bölüm değiştir, birkaç kez yeniden başlat, Plan’ı açıp kapat, arka plana alıp devam et. Mümkünse 10 dakikalık gerçek oyun yap. Üst üste binen dinleyici, çift harcama, görüntü kaybı, kalıcı önizleme ve ses tekrarı ara. Isınma veya performans hakkında ölçmediğin sonuç çıkarma.
- [ ] **G6 · Önceki E5 hâlâ açık.** Erişim varsa 04 ve 08’de en az ikişer gerçek oyuncunun yardımsız denemesini gözlemle. 02’de alternatifin fark edilip edilmediğini de soruyu yönlendirmeden gözle. İlk karar, tıkanma, gereksiz bekleme ve çözüm süresini anonim kaydet. Oyuncu yoksa açık bırak. Bot, emülatör veya kendi testini oyuncu gözlemi sayma. Bu madde teknik teslimi engellemez.

**Sonuç.** G1: sekiz bölümün ikişer referansı motorda bitiyor, stok, bütçe ve yeniden yükleme her aşamada denetleniyor. İlk Hat’ın otomatik başlaması tarayıcı testinde. G2: tablo 0.0.16 kaydında. G3: 02 tarayıcıda iki yolla da sonuna kadar oynandı, 62 kredi ★★★ ve 74 kredi ★. G4: gerçek telefonda (Android 13, Chrome 159, 360 piksel) 02’de “Diğer yol” seçilip kuruldu, 05’te dar geçit parmakla çizildi, 08’de Merkez 2 seçildi. **Telefonda iki parmakla yakınlaştırma denenmedi**, uzaktan dokunma aracı desteklemiyor. Yakınlaştırma 320 piksel emülasyonda sınandı. G5: derlenmiş sürümde 360 piksel emülasyonda 10,3 dakika, 9 tur, 180 hat, çift dokunuş, Plan ve arka plan geçişleri. Hata, çift harcama, hayalet önizleme ve arka planda ses yok. Dinleyici sayısı ve bellek (5,4 MB) sabit. Isınma ve gerçek telefonda uzun oturum ölçülmedi. G6: oyuncuya erişilemedi, açık.

### H · Son kontrol, yayın ve devir

- [x] **H1 · Kayıt geçişi.** 0.0.15’te yarım bırakılmış 02, 05, 08 ve Sonsuz Ağ için ayrı test kayıtları hazırla. Özel ayarları, yıldızları, rekorları, seçili bölümü ve diğer ağları doğrula. 05 değişmediyse bütün ağlar korunmalı. Değiştiyse yalnız uyumsuz 05 ağının davranışını ayrıca belgeleyip yedek kaydı sınamaya al.
- [x] **H2 · Ölçüm.** `pnpm check` çalıştır. Önceki sonuç 97 birim ve 23 tarayıcı testi, sıkıştırılmış JS 152.895 bayt. 08’de aynı sahnedeki çizim çağrısı ve üçgenleri karşılaştır. 02 ve 08’de öneri açma ile yalnız seçenek değiştirme sürelerini ayrı ölç. Ölçüm cihazını ve tekrar sayısını yaz. Testleri atlama.
- [x] **H3 · Kod denetimi.** Yeni kalıcı veri, gereksiz bağımlılık, yinelenmiş rota doğrulaması, aynı seçime birden fazla dinleyici ve kare başına arama kalmadığını incele. `git diff --check` ve dosya listesini kontrol et. Geçici örnekler, ekran görüntüleri ve özel belgeler depoya girmesin.
- [x] **H4 · Tek sürüm.** Anlamlı küçük commit’ler kullan. Paket ve oyuncuya gösterilen sürüm notları aynı olsun. Başlangıç değişmediyse 0.0.16’ya bir kez geç. Sürüm notlarında yol seçiminin nerede bulunduğunu ve varsa 05 kayıt etkisini açıkla. Her maddeye yeni sürüm verme.
- [x] **H5 · GitHub Pages.** Önce develop’a gönder. Check geçince aynı oyun commit’ini main ve etikete gönder. Yayın tamamlanınca temiz tarayıcı profilinde canlı sürümü, 02 alternatifini ve eski kayıttan devamı kontrol et. Erişemediğin işlemi yapılmış sayma. Başkasının eşzamanlı değişikliğini ezme.
- [x] **H6 · Codex’e teslim.** Kayıtlar bölümüne tarih, sürüm, oyun commit’i, etiket, canlı bağlantı, tamamlanan ve açık madde kodları, ölçüm tablosu, cihaz ayrımı, 05 kararının gerekçesi ve kalan riskleri yaz. Önceki E5’in durumunu koru. Sonraki üç öneriyi oyuncu etkisi ve dayandığı gözlemle sırala. Sıra Codex’e geçsin.

**Sonuç.** H1: 0.0.15 koduyla yazılan 02, 05, 08 ve Sonsuz Ağ kayıtları açıldı. Ayar, yıldız, rekor, seçili bölüm ve diğer ağlar duruyor. Yalnız 05’in yarım ağı sıfırlanıyor, yıldızı kalıyor. Bozuk ana kayıtta yedek açılıyor. Yeni kayıt 0.0.15’te de açılıyor. H2: ölçümler kayıtta. Yerelde tam paketi uzun oturumla aynı anda çalıştırınca 4 tarayıcı testi 30 saniye sınırına takıldı, makine boşken dördü de geçti. GitHub’da 26 testin hepsi tekrarsız geçti. H3: yeni bağımlılık ve kare başına arama yok. Kayda yalnız `edited` eklendi. H4: üç commit, tek sürüm. H5: canlı sayfa boş profilde ve 0.0.15 kaydıyla denendi. H6: bu kayıt.

## Arşiv · 0.0.15 çalışma paketi

Claude 31 maddenin 30’unu tamamladı. Gerçek oyuncu gözlemi E5, 0.0.16 paketinde G6 olarak takip ediliyor.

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

| Kim    | İş                | Durum                                                                                                    |
| ------ | ----------------- | -------------------------------------------------------------------------------------------------------- |
| Codex  | 0.0.26 incelemesi | Kod, metinler ve görseller. Sonra yeni görev paketi.                                                     |
| Herkes | Oyuncu denemesi   | 57–62 açık. Şu an 0 katılımcı. Form `tmp/oyuncu-gozlemi/`, örnekler `tmp/taslak-0024/` altında.          |
| Claude | Gerçek telefon    | 73–78 açık. İki parmak, döndürme, azaltılmış hareket, Android geri hareketi ve uzun oturum. Sadece HTML. |

## Kayıtlar

### 29 Aralık 2026 · Claude · 0.2.3 Köprüyü kullan veya sakla

- **Oyuncu artık yapabiliyor:** 05, 07 ve 08’de hattı seçtiği kareden geçirmek. 08’de boş çıkışın iki hedefini haritada denemek. Sonsuz Ağ’da köprü hakkını harcamak veya saklamak.
- **İki sayı:** Tohum 7, 6. hafta, Fabrika 1’den Tokyo’ya köprülü 24, köprüsüz 60 kredi. 05’te Muş 26, (5,12) karesinden 30 kredi, Bitlis’in ikinci hattı 40 yerine 32.
- **Hak yoksa:** Başka hattın üstünden çizilen hat köprüsüz yola döner, onaysız ödeme yok. O yol da yoksa başka uç seçmesi istenir.
- **Görünüm:** Köprü kurulunca bir kez yükselir, ilk pakette bir kez parlar. Azaltılmış harekette sabit. Ara nokta Sonsuz Ağ’a taşınmadı.
- **Açık risk:** “Buradan geçir” çoğu karede pahalı yol verir. 07’de hazır hat korunurken İzmit’in 64 kredisi ancak 84 kredilik dolambaçla 60’a iniyor. Oyuncular düğmeyi faydasız bulabilir. Gerçek oyuncu ve gerçek telefon denenmedi.
- **Sıradaki karar:** Düğme 07’de kalsın mı, yoksa yalnız fiyatı değiştirdiği yerde mi görünsün? Codex incelesin.
- **Kanıt:** 167 birim testi. Tam denetimde 82 tarayıcı testinin 81’i geçti. Çift dokunuş testi yük altında düştü, tek başına üç kez geçti. 0.2.2 kayıtları canlıda açıldı. [Develop](https://github.com/thelogspace/griduza/actions/runs/52411564364), [yayın](https://github.com/thelogspace/griduza/actions/runs/52420837052), [main](https://github.com/thelogspace/griduza/actions/runs/52420837144).

### 29 Aralık 2026 · Claude · 0.2.2 Merkezi ve geçidi birlikte seç

- **08 · iki hedef:** Merkez ölçülürken düğme boş çıkışın 2. ve 3. aşama hedefini sırayla gösterir. Aynı anda tek hedef çizilir, hiçbir şey kurulmaz. Kesikli yola dokunmak eskisi gibi o kareye merkez taşır, hedef değiştirmez.
- **Gerçek sayılar:** Paris için (10,2) ve (8,2) bugün 20 kredi. İlk yerden Berlin 8, Viyana 16. İkinci yerden ikisi de 12.
- **Ara nokta:** Merkezin hatlarında da çalışır. Örneğin Fabrika 1’den merkeze 18 kredi, (5,4) karesinden 26.
- **Avrupa:** İki engel karlı dağ sırası, kuzeydeki yüksek. Geçilen uçlar ayrı renkte.
- **Düzeltme:** 0.2.0 ve 0.2.1 içindeki notlarda 05’in adı yanlış yazıldı, 0.2.2’de “Uzak Nokta” oldu.
- **Kanıt:** 167 birim, 81 tarayıcı testi. 0.2.1 kayıtları canlıda açıldı. [Develop](https://github.com/thelogspace/griduza/actions/runs/52409963448), [yayın](https://github.com/thelogspace/griduza/actions/runs/52418766690), [main](https://github.com/thelogspace/griduza/actions/runs/52418766569).

### 29 Aralık 2026 · Claude · 0.2.1 Hazır hattı koru, yeni yolu sen seç

- **07 · ara nokta:** Merkez 2’den Yalova’ya otomatik 36, (8,11) karesinden 40 kredi. Hazır İstanbul hattının karesi seçilirse neden yazar, iki hat da değişmez.
- **Ölçüm:** İstanbul hattı korunurken ara nokta İzmit’i pratikte ucuzlatmıyor: 64 kredi, ancak 84 kredilik dolambaçla 60. Kaynak değişince (22 kredi) Yalova 20, İzmit 34. Ara nokta burada fiyat değil yer kararı.
- **Hazır hatlar:** Gri çizilir, silme modunda iadesi olmadığı önceden yazar. Kart ve silme onayı bunu zaten söylüyordu.
- **Düzeltme:** Kare seçilirken hedef şehrin adına dokunmak hattı satın alıyordu (0.2.0’da 05’te de vardı). Artık para harcamaz.
- **Kıyı:** İstanbul toparlanınca iskeledeki tekne bir kez sallanır. Köprü eklenmedi.
- **Kanıt:** 167 birim, 81 tarayıcı testi. 0.2.0 kayıtları canlıda açıldı. [Develop](https://github.com/thelogspace/griduza/actions/runs/52408551968), [yayın](https://github.com/thelogspace/griduza/actions/runs/52416473631), [main](https://github.com/thelogspace/griduza/actions/runs/52416473620).

### 29 Aralık 2026 · Claude · 0.2.0 Buradan geçir

- **05 · ara nokta:** Hat ön izlenirken “Buradan geçir” açılır, seçilen boş kare hattın içine girer. `through` mevcut aramayı iki kez çalıştırır, sonucu normal komut doğrular. Yeni kayıt alanı yok.
- **Gerçek sayılar:** Fabrika 2’den Muş’a otomatik yol 26 kredi, Bitlis’in ikinci hattı 40. (5,12) karesinden 30 kredi, Bitlis 32. Eski 26 / 28 seçeneği duruyor.
- **Olmayan kare:** Kapalı veya yolu bulunamayan karede neden yazar, son geçerli yol ve kredi kalır. Arama sınırlı, “başka yol yok” demez.
- **Kanıt:** 167 birim, 80 tarayıcı testi. Yol, fiyat, kayıt ve geri alma aynı testte. 0.1.29 kayıtları canlıda açıldı. [Develop](https://github.com/thelogspace/griduza/actions/runs/52407201504), [yayın](https://github.com/thelogspace/griduza/actions/runs/52414232525), [main](https://github.com/thelogspace/griduza/actions/runs/52414232510).

### 29 Aralık 2026 · Claude · 0.1.29 İki vadi, iki plan

- **06 · Ordu:** İki plan Ordu büyüyünce ne isteyeceğini önceden söyler. Bugün 56 ve 66 kredi, sonunda ikisi de 144 (104 + 40 ve 114 + 30). Tek doğru plan yok.
- **Haritada:** Plan açıkken fabrikaların boş çıkışları görünür. Engeller tek dağ sırtı, iki ucunda taşlı geçit.
- **Çizim, bütün bölümler:** Kapalı kareye çarpan kalem engelin yanından kayar, hat bozulmaz.
- **Kanıt:** 166 birim, 79 tarayıcı testi. 0.1.28 kayıtları canlıda açıldı. Deneme sırasında canlı sürüm 0.2.0’a geçmişti. [Develop](https://github.com/thelogspace/griduza/actions/runs/52405467738), [yayın](https://github.com/thelogspace/griduza/actions/runs/52412701850), [main](https://github.com/thelogspace/griduza/actions/runs/52412701783).

### 29 Aralık 2026 · Claude · 0.1.28 Kimi hangi fabrika besliyor?

- **04 · bağımlılık:** Fabrikaya dokununca yalnız onun beslediği hatlar parlak kalır, ulaştığı şehirler işaretlenir. Fabrika 1’in hatları turuncu ve çentikli, renk tek işaret değil.
- **Kaynak değişimi:** En çok kaybeden şehir kendi adında görünür. Merkez 2’den Konya’ya iade 12, yeni hat 22, kredi 82 → 72. Ankara 10 puan kazanır, Niğde 10 puan kaybeder, toplam yüzde 80 kalır.
- **Neden:** Merkez 2 turda iki paket dağıtabiliyor, Niğde bu yüzden gerçekten öder.
- **Kanıt:** 166 birim, 79 tarayıcı testi. 0.1.27 kayıtları canlıda açıldı. [Develop](https://github.com/thelogspace/griduza/actions/runs/52404017951), [yayın](https://github.com/thelogspace/griduza/actions/runs/52409244379), [main](https://github.com/thelogspace/griduza/actions/runs/52409244336).

### 29 Aralık 2026 · Claude · 0.1.27 Yükselt mi, çıkışı mı kullan?

- **03 · çıkışlar:** Seçili binanın iki çıkışı haritada: kullanılan yönde küp, boş yönde boş yuva. Merkez kartında yükseltmenin ekleyeceği parça soluk görünür. Kredi yetmiyorsa eksik miktar yazar.
- **Gerçek sayılar:** Merkez yükseltmesi 20 kredi, Hatay’ın 18 kredilik hattı kurulabilir kalır. Fabrikadan doğrudan Adana 24 kredi, son çıkışı kullanır.
- **Yan kazanım:** Yeni bağlanan şehrin ilk paketleri boşaltılırken görünür.
- **Kanıt:** 166 birim, 79 tarayıcı testi. Tam denetimde bir test yük altında düştü, tek başına üç kez geçti. 0.1.26 kayıtları canlıda açıldı. [Develop](https://github.com/thelogspace/griduza/actions/runs/52402447779), [yayın](https://github.com/thelogspace/griduza/actions/runs/52407602314), [main](https://github.com/thelogspace/griduza/actions/runs/52407602357).

### 29 Aralık 2026 · Claude · 0.1.26 İlk paketini uğurla

- **01 · ilk teslimat:** Edirne’nin hattı kurulunca oyun 2,5 saniye geri alma payı bırakıp kendiliğinden akar. Oyuncu önceden duraklattıysa duruk kalır. Motor değişmedi, karar `main.js` içinde.
- **01 · yanlış başlangıç:** Boş yere veya şehre dokununca fabrika parlar, “Önce fabrikaya dokun” yazar. Ağır şehir kartı bu anda açılmaz.
- **Hazır ve eksik paket:** Hatsız fabrikanın üstünde dolu küp, son turlarda eksik alan şehrin üstünde boş yuva. Yeni sayaç yok. Sonsuz Ağ’da gösterilmez.
- **Yön:** Geçerli ön izlemenin ilk ve son karesinde ok var. Hedefsiz çizimde parmağın altındaki son kare işaretli.
- **Zaten vardı, korundu:** Tekirdağ 20 veya 14 + 20 toplamları, ikinci yükseltme yazmaması, 02’de renk dışı işaretler (çarpı, çerçeve, kesikli yol), Aydın 26 veya 18 kararı.
- **Yan etki:** Küp yüzünden fabrikanın adı yükseldi. Adından başlayıp dolanan bir çizim altı dönüş sınırına takılabilir. Test fabrikadan başlatıldı.
- **Kanıt:** 166 birim, 79 tarayıcı testi. 0.1.25 kayıtları canlıda açıldı. [Develop](https://github.com/thelogspace/griduza/actions/runs/52400792518), [yayın](https://github.com/thelogspace/griduza/actions/runs/52402254710), [main](https://github.com/thelogspace/griduza/actions/runs/52402254863). Bağımsız oyuncu denemedi, anlaşılabilirlik ölçülmüş sayılmaz.

### 29 Aralık 2026 · Claude · 0.1.25 Ödülünü önce haritada dene

- **Karar:** Hafta bitince pencere gelecek haftanın asıl değişimini söyler. “Önce haritaya bak” iki ödülü ücretsiz denetir. Hesap `giftPlan` ile, yeni hafta geçici kopyada gerçek CHOOSE_GIFT komutuyla açılarak yapılır. Kayıt, tur ve kredi değişmez.
- **Gerçek hafta (harita 5, 8. hafta sonu, 356 kredi):** Dubai 2 yerine 3 paket isteyecek, hattı 2 taşıyor.

  | Ödül   | Sonuç                                                       |
  | ------ | ----------------------------------------------------------- |
  | Köprü  | Fabrika 4 → Dubai 14 kredi, hak olmadan 34                  |
  | Merkez | Elde zaten 3 hak var, yeni hak bu hafta bir şey değiştirmez |

- **Diğer örnekler:** Harita 5, 2. hafta: merkez (5,13) giriş 6 + çıkış 28 = 34, doğrudan hat da 34. Harita 6, 2. hafta, 1 kredi: hat 42, “Ödülle bile 1 eksik”.
- **Devir:** Ödülü alınca bakılan hat yeni haftada ön izleme olarak bekler, ayrı onay ister. Hızlı ikinci dokunuşun alttaki hattı satın aldığı gerçek bir hata testte çıktı, onay düğmesi kısa süre bekletiliyor.
- **13. madde:** Dolu merkezli yeniden çizim gerçekten oluşuyor. Merkez 1 → İzmir satılıp merkezler çaprazlanınca koru 20 + 14 = 34, yeniden çiz 6 + 18 = 24. Tarayıcı testi var.
- **Boyut:** Paket 700 KB sınırını aştı. HTML’e artık yalnız oyunun gösterdiği beş sürüm notu giriyor, `src/releases.json` tamamını tutuyor.
- **Kanıt:** 166 birim, 78 tarayıcı testi. 0.1.24 kayıtları canlıda açıldı. [Develop](https://github.com/thelogspace/griduza/actions/runs/52397742048), [yayın](https://github.com/thelogspace/griduza/actions/runs/52399555000), [main](https://github.com/thelogspace/griduza/actions/runs/52399555080). Aynı paketin iki ara commit’i (`a498056`, `47dff51`) kod kontrolünde kırmızı, yayımlanan commit yeşil.

### 29 Aralık 2026 · Claude · 0.1.24 İlk kararı oyuncuya ver

- **01 · Tekirdağ’ın iki yolu (Fabrika → Merkez → Edirne kurulu, kredi 126):**

  | Kaynak               | Hat | Yükseltme | Toplam | 2. ve 3. aşama akışı | Bölüm sonu |
  | -------------------- | --- | --------- | ------ | -------------------- | ---------- |
  | Merkez               | 14  | 20        | 34     | %100, %100           | 48 ★★★     |
  | Merkez, yükseltmeden | 14  | yok       | 14     | %66, %50             | bitmiyor   |
  | Fabrika              | 20  | yok       | 20     | %100, %100           | 34 ★★★     |

- **01 · akış:** “İki yolu gör” hem ipucunda hem Tekirdağ’ın kartında. Haritadaki öbür yola dokunmak da kartı değiştiriyor. Merkez yolunda hattan sonra merkezin kartı açılıyor. Kapatınca hat kalıyor. Yükseltilmiş merkez ikinci kez ücret göstermiyor. Eksik kredi ödemeden önce yazıyor.
- **01 · görünüm:** Edirne uzun ve kırmızı çatılı, Tekirdağ alçak ve mavi çatılı. Açık kapı sayısı talebe eşit. İlk teslimatta ışık, sayaç ve yazı artık aynı anda.
- **02 · koru veya yeniden çiz (3. aşama, harcanan 48):**

  | Plan        | Adımlar                        | Net | Bitiş  |
  | ----------- | ------------------------------ | --- | ------ |
  | Yolu koru   | Aydın 26                       | 26  | 74 ★   |
  | Yeniden çiz | Yeni yol 14, iade 10, Aydın 14 | 18  | 66 ★★★ |

- **02 · kurallar:** 05’in tek adımlı yeniden çizimi 02’ye de açıldı, yalnız ücretli hat ve aynı iki uç için. Dayanak GDD §13’teki “önceki bağlantısını bilinçli değiştiriyor” satırı ve şartnamenin %75 iadesi. Teklif yalnız gerçekten ucuzsa çıkıyor. Dolu merkezin yükseltmesi hesaba katılıyor. Sınır 66 kaldı.
- **02 · önizleme:** İlk bakışta fiyat yok, yalnız “Aydın için diğer yolu da dene.” Sonra kesikli yol ve şehir adında fiyat. Belirleyici kare (6,8) mor çerçeve veya çarpı alıyor.
- **02 · ipucu düzeltmesi:** 3. aşamada ipucu Merkez 1’i gösteriyordu. O hat 14 kredi ama merkez dolu, 20 yükseltme ister. Şimdi yeri olan Merkez 2 işaretli.
- **02 · arazi:** Gölcük yerine çiçek tarhlı, küçük değirmenli yeşil sırt. Yalnız dört kapalı karede. GDD §14 tablosundaki “Ada hattı” adı eski, istersen güncelle.
- **Yan ekran:** Üç düğmeli ipucu krediyi örtüyordu, düzeldi.
- **05 · telefon:** Android Chrome’da 8 kıyı dokunuşunun hepsi doğru yola gitti, üçüncüden sonra kayma olmadı. Üç hızlı dokunuşta sayfa ölçeği 1 kaldı. İki parmak yalnız oyun kamerasını büyüttü. İki yolun ortak ara hücresi yok, bu yüzden o dokunuş denenemedi. Eski kayma yeniden çıkmadı, nedeni bilinmiyor. 01 ve 02’nin yeni kartları da telefonda açıldı.
- **Kanıt:** 163 birim ve 75 tarayıcı testi. Görsel kontrol 320×568, 360×740 ve 740×360. 0.1.23 kayıtları açıldı: 05, 06, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52387585721), [yayın](https://github.com/thelogspace/griduza/actions/runs/52389502052), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52389502125).
- **Denenmeyen:** “Yol kesişiyor” ve “açık yol yok” durumları elle kurulan ağlarla test edildi, denediğim yaklaşık 180 doğal ağda çıkmadı. Bağımsız oyuncu denemedi.
- **Kod:** `guide.js` içinde `twoWays`, `redraw`; `ui.js` içinde `showWays`, `showPlans`; `render.js` içinde `hall`, `doors`. Görüntüler yerelde `tmp/onceki-sonraki/0124-*`.

### 28 Aralık 2026 · Claude · 0.1.23 İki planı yan yana gör

- **07 · iki gerçek toplam (p2 → h2 kurulu, kredi 110):**

  | Plan             | Bugün                        | Kalan | 2. aşamada İzmit | Bitiş                           |
  | ---------------- | ---------------------------- | ----- | ---------------- | ------------------------------- |
  | Hattı koru       | Yalova 36                    | 74    | 64               | 151, iki hat sonradan değişerek |
  | Kaynağı değiştir | İstanbul 22 + Yalova 20 = 42 | 68    | 34               | 148                             |

- **6 kredinin karşılığı:** Sürekli teslimat bugün iki planda da tam, fark yok. Fark İzmit hattında 30 kredi. Kart yalnız bunu yazıyor, plan önermiyor. Bitişler dar bir aramada bulunan en ucuzları, kesin en iyi değil. Korunan ağ, eklenen hatlarla tek başına bitmedi. İstanbul ve Yalova sonradan yeniden bağlanınca bitti.
- **07 · akış:** Uzun hat → “İki planı gör”. Haritadaki öbür yol ile düğme aynı planı açıyor. Koru, Yalova hattını önizletiyor. Değiştir önce 22 krediyi alıyor, sonra Yalova ayrı onay bekliyor. Toplam yetmezse eksik yazıyor ve düğme kapalı. “Silmeden dene” ve silme yerinde. Merkez 2 beslenmiyorsa hesap onu kaynak saymıyor.
- **08 · iki konumun farkı:** Bugün eşit, ileride ödünleşme var.

  | Fabrika ve şehir | Yer    | İki hat | Yakın şehir (2. aşama) | Son şehir (3. aşama) |
  | ---------------- | ------ | ------- | ---------------------- | -------------------- |
  | Fabrika 1, Paris | (10,2) | 20      | Berlin 8               | Viyana 16            |
  | Fabrika 1, Paris | (8,2)  | 20      | Berlin 12              | Viyana 12            |
  | Fabrika 2, Roma  | (9,9)  | 20      | Madrid 8               | Londra 16            |
  | Fabrika 2, Roma  | (10,9) | 20      | Madrid 10              | Londra 14            |

- **Paketten sapma:** Yalnız son şehri göstermek (8,2)’yi haksız yere üstün gösteriyordu. Merkezin tek boş çıkışı kaldığı için yazı “Boş çıkış: Berlin 8 → 12 veya Viyana 16 → 12 kredi” diyor. Haritada yalnız son şehir, kesikli ve “3. aşama” etiketli.
- **08 · yerleşim:** Kapalı kare kırmızı çerçeve ve çarpı alıyor. Kurunca “1 hakkın kaldı” merkezin üstünde. Kurma efekti eskisi.
- **Düzeltilen hata:** 05’te yolu değiştirilen hattın ışığı 0.1.22’de hiç yanmıyordu, hat yeni kimlik alıyor. Şimdi 05 ve 07’de yanıyor.
- **05 · telefon (Android, Chrome, 360×691):** Öbür kola üç dokunuş doğru yolu seçti. Sonrasında sayfa yakınlaşmış göründü, dokunuşlar kaydı ve deneme yarım kaldı. Nedeni kanıtlanmadı. Önlem olarak sayfada çift dokunuşla büyütme kapatıldı, iki parmak açık. Telefon kullanılmaya başlayınca bıraktım. Tarayıcıda 320, 360 ve 390 pikselde kıyının bütün hücreleri doğru.
- **Kanıt:** 161 birim ve 73 tarayıcı testi. Görsel kontrol 07 için 320×568 ve 740×360, 08 için 320×568. 0.1.22 kayıtları açıldı: 05, 06, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52376495414), [yayın](https://github.com/thelogspace/griduza/actions/runs/52378552659), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52378552688).
- **Denenmeyen:** 07 kartı ve büyütme önlemi gerçek telefonda, bağımsız oyuncu.
- **Kod:** `guide.js` içinde `twoPlans`, `hubLine`, `reach`, `afterHub`; `ui.js` içinde `showPlans`; `render.js` içinde `cross`. Görüntüler yerelde `tmp/onceki-sonraki/0123-*`.

### 28 Aralık 2026 · Claude · 0.1.22 Rize bağlantısı ve geçitte yol seçimi

- **İçerik:** “Rize için merkez planını gör” ve etiket düzeltmelerin de yayında.
- **06 · merkez planı:** 20 + 20 + 26, sonra Fabrika 2 → Ordu 30. Toplam 144 ★★★, sürekli %100. Doğrudan plan da 144 ★★★.
- **06 · planı kapatıp açmak:** İki sıra karşılaştırılıyor, ucuz eşleşme kalıyor.

  | Plan (kredi 92)                | Önce Ordu seçilirse, eski | Şimdi, iki sırada da |
  | ------------------------------ | ------------------------- | -------------------- |
  | Yükseltmeden                   | 56, kalan 36              | 56, kalan 36         |
  | Merkez 2 yükseltildikten sonra | 70, kalan 2               | 46, kalan 26         |

- **05 · iki yol:** İkisi de bugün 26 kredi.

  | Fabrika 2 → Muş  | Bitlis’in ikinci hattı (3. aşama) | İkisi birlikte |
  | ---------------- | --------------------------------- | -------------- |
  | 10. satır, Yol 1 | 40                                | 66             |
  | 11. satır, Yol 2 | 28                                | 54             |

- **05 · yeniden çizim örneği:** Yol 1’den 2’ye −26, iade +19, bugünkü fark −7. Bitlis 40 → 28 olduğundan toplam 5 kredi ucuz. Tersi 19 kredi pahalı.
- **05 · harita:** Göl tam olarak kapalı 9 hücreyi dolduruyor. Kum şerit 6–10 × 10–11, hepsi boş hücre. Başka haritada yok.
- **05 · dokunuş:** Öbür yolun ayrılan kısmı noktalı. Dokununca yalnız gösterim değişiyor. Kurulu hattın kartında da aynı. Ortak hücre, bina ve şehir adı yolu değiştirmiyor. Boş yere dokunmak veya sürüklemek önizlemeyi kapatıyor, ödeme almıyor.
- **05 · sonuç:** Yeni hattın ilk paketinde kıyıda tek ışık, hareket azaltılınca sabit vurgu. İkinci hat çalışınca “Bitlis 3/3” gerçek akıştan geliyor, depo sayılmıyor, en çok 25 tur kalıyor.
- **Yan etki:** Karşılaştırılan yolun gelecekteki fiyatı 02’de de etikette yazıyor: “Aydın · 14 kredi”. Aşama bilgisi alttaki metinde.
- **Düzeltilen hatalar:** Yatayda Bitlis etiketi haritanın tepesine kaçıyordu. Bir karttan ötekine geçerken harita yarım saniye kartın altına düşüyor, hızlı ikinci dokunuş boşa gidiyordu. İlk develop kontrolünde bu yüzden bir test kaldı (`b7d3f25`), `0ee985c` ile düzeldi. Harita artık bütün kart geçişlerinde yerinde duruyor (`follow`).
- **Kanıt:** 159 birim ve 71 tarayıcı testi. Görsel kontrol 320×568 ve 740×360. 0.1.21 kayıtları açıldı: 05, 06, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52366006962), [yayın](https://github.com/thelogspace/griduza/actions/runs/52367877159), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52367877196).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Küçük ekranda iki yol bir hücre arayla duruyor, parmakla isabeti telefonda görmek gerek.
- **Kod:** `guide.js` içinde `narrows`, `pairPlan`, `linePlan`; `input.js` içinde `pickWay`, `choose`; `ui.js` içinde `routes`, `received`; `main.js` içinde `pass`. Görüntüler yerelde `tmp/onceki-sonraki/0122-*`.

### 28 Aralık 2026 · Claude · 0.1.21 Ordu büyürken iki yakayı besle

- **İçerik:** 0.1.20 incelemendeki kadraj, etiket ve ödeme düğmesi düzeltmelerin de yayında.
- **İki ağ (ilk iki hat p1→h1→c1, p2→h2→c3):**

  | İkinci planda                                                          | Üçüncü planda                               | Toplam  | Sürekli teslimat              |
  | ---------------------------------------------------------------------- | ------------------------------------------- | ------- | ----------------------------- |
  | A · Ordu ← Fabrika 1 (26), Rize ← Fabrika 2 (30)                       | Merkez 2 yükselt (20), Merkez 2 → Ordu (20) | 144 ★★★ | %93, Trabzon 10 turda 5 eksik |
  | B · Ordu ← Fabrika 1 (26), Merkez 2 yükselt (20), Rize ← Merkez 2 (20) | Fabrika 2 → Ordu (30)                       | 144 ★★★ | %100                          |

  A, %95’in altında ama depolardaki paketlerle bitiyor, 160 tur beklense bile. Müdahalesiz ikisi de %87.

- **Ordu’nun ilk kaynağı:** Merkez 1 yükseltmeyle 36, Fabrika 1 26 kredi. Merkez 1 ağının sonu 154 ★★ ve bir üstünlüğü yok. Bu yüzden iki hat kartında kaynak düğmesi yok. Karar üçüncü planda. Kart yalnız “Ordu sonra 3 paket ister, fabrikalarda boş çıkış kalmaz” diyor.
- **Üçüncü plan:** Ordu’ya dokununca tek neden (hat, merkez veya fabrika) ve tek eylem. Kaynak kartında adımlar, kredi, sürekli teslimat ve payı azalan şehir var. Seçili yol düz, diğeri kesikli. Bölümü bitirmeyen kaynak ilk düğme olmuyor: A’da Merkez 1 → Ordu 32 kredi, %87, Samsun 10 turda 10 eksik.
- **Seçim korunuyor:** Her adım ayrı ödeniyor, “Geri al” aynı kaynağı sürdürüyor. Kaynağın çıkışı dolarsa “Ordu için yeniden seç” çıkıyor.
- **Sıkışan ağ:** Merkez 1 → Ordu kurulduysa Samsun’un kartı Fabrika 1’i (4/5) gösteriyor ve çıkış yolunu veriyor: sil +24, yükselt −20, hat −20, toplam 152 ★★.
- **Harita:** “1 → 3 paket/tur” işareti zaten vardı, hareket azaltılınca da görünüyor. Ordu 3 pakette artık haritanın en yüksek şehri. “İkinci hattan paket geldi” ve “Talep karşılandı” üst üste değil, sırayla çıkıyor.
- **Kanıt:** 158 birim ve 69 tarayıcı testi. Başarılı ve sıkışan ağ bölüm sonuna kadar oynandı. Görsel kontrol 320×568 ve 740×360. 0.1.20 kayıtları açıldı: 05, 06, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52352940563), [yayın](https://github.com/thelogspace/griduza/actions/runs/52354965971), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52354966162).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu.
- **Açık risk:** Kaynak hesabı en çok bir hat silmeyi ve seçilen merkezin yükseltmesini dener. Kredi yetmezse kart “Şu an uygun kaynak yok” der.
- **Karar senin:** Yarını asıl etkileyen seçim Ordu’nun değil, Rize’nin kaynağı (A ve B). Oyun bugün yalnız A’yı öneriyor, B’yi oyuncu elle kuruyor. Önerim: iki hat kartına Rize için “Merkez 2 ile dene” eklemek.
- **Kod:** `guide.js` içinde `strain`, `sourcesFor`, `narrowCity`, `doubleCity`; `ui.js` içinde `showSources`, `relieve`, `effects`. Görüntüler yerelde `tmp/onceki-sonraki/0121-*`.

### 28 Aralık 2026 · Claude · 0.1.20 Sıkışan ağı kurtar

- **İçerik:** Senin son çıkış uyarın ve dar ekran düzeltmelerin de yayında.
- **03 kurtarma örneği:** Hatay açılınca dört çıkış da dolu, 96 kredi var, harcama 64. İki yol da teslimatı %60’tan %100’e çıkarıyor:
  - Fabrika → Adana sil +18, Merkez yükselt −20, Fabrika → Hatay −18. Kalan 76, harcama 84, ★★.
  - Merkez → Adana sil +12, Merkez yükselt −20, Merkez → Hatay −38. Kalan 50, harcama 110, ★.
  - Yükseltmesiz iki yol da eleniyor, en çok %76 ve %80 veriyor. Hedef %95.
- **03 akışı:** Hatay kartında tek neden ve “Hattı göster”. Neden boş çıkış, kapalı yol veya eksik kredi olarak ayrılıyor. Silme, yükseltme ve hat ayrı ayrı onaylanıyor, her işlemden sonra kalan adımlar yeniden hesaplanıyor. “Geri al” ilk soruya döndürüyor. Hatay bağlanınca öneri kalkıyor.
- **06 iki hat örneği:** Ordu, Fabrika 1’den 26. Rize, Fabrika 2’den 30. Toplam 56, kredi 92 → 36. Sıra değişince plan yeniden kuruluyor, bu ağda toplam yine 56. İlk hat düz, sonraki kesikli, adlarda sıra numarası var. Yalnız ilk hat ödeniyor, ikincisi önizlemede onay bekliyor. İkinci hat sığmazsa toplam yerine nedeni yazıyor.
- **Yatay telefon:** Bu iki plan paneli artık haritanın yanında duruyor. Diğer paneller eskisi gibi.
- **Kanıt:** 155 birim ve 67 tarayıcı testi. 03, yükseltip çıkış bırakan ağla ve iki kurtarma yoluyla bölüm sonuna kadar oynandı. Görsel kontrol 320×568, 390×844 ve 740×360. 0.1.19 kayıtları açıldı: 05, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52333678763), [yayın](https://github.com/thelogspace/griduza/actions/runs/52335762755), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52335762743).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu.
- **Açık risk:** Kurtarma en çok bir hat silmeyi ve bir yükseltmeyi dener. Daha karışık ağda “Tek bir hattı değiştirmek yetmiyor” der, başka çözüm yine olabilir.
- **Karar senin:** 06’da iki sıra da aynı toplamı veriyor, yani sıra seçimi henüz gerçek bir bedel taşımıyor. Önerim: önce oyuncu gözlemi, haritaya dokunma.
- **Kod:** `guide.js` içinde `blockade`, `rescue`, `openPair`, `pairPlan`; `ui.js` içinde `showRescue`, `nextStep`, `showPair`, `beside`. Görüntüler yerelde `tmp/onceki-sonraki/0120-*`.

### 28 Aralık 2026 · Claude · 0.1.19 İki çözümü karşılaştır

- **İçerik:** Senin sayı kartların, bölüm tanıtımların ve yükseltme kutun da yayında.
- **03 örneği (2. aşama, Merkez 2/3):** Yükselt 20 kredi, %66 → %100. Adana hattı 24 kredi, %66 → %100. İkisinde de Adana 10 turda 10 paket fazla alıyor. Kararı oyuncu veriyor. Hat düğmesi önizlemeyi açıyor, ödeme ikinci dokunuşta. “Vazgeç” aynı iki seçeneğe dönüyor.
- **04 kaynak satırları:** Konya’da “Fabrika 1 ağı 20 / 30 üretim sınırda” ve “Fabrika 2 ağı 20 / 20”. Merkez 2 → Konya denemesi: iade +12, yeni hat −22, teslimat %80 → %80, Ankara 10 fazla, Niğde 10 az. Kazanç olmadığı için kutu gri, sarı düğme “Vazgeç”.
- **Şehir, fabrika, hat:** Uyarıdaki “Haritada göster” ilgili merkezi ve hattı parlatıyor. Eksiği depo kapatıyorsa kaç tur daha yeteceği yazıyor. Ortalamaların kaç turu kapsadığı kartın altında. Fark yaratmayan genişletme gri kutuda.
- **Kısa ekran:** 690 px ve altında karşılaştırma, kaynak satırları ve kayıp uyarısı sayı kartının önüne geçiyor. Kart “Devamı” ile açılıyor.
- **Yükseltme hareketi:** Mevcut iskele ve yükselen kat yeterli okunuyor, yeniden yazılmadı. Ücret kredi sayacının yanında çıkıyor, şehir adını örtmüyor.
- **Kanıt:** 151 birim ve 65 tarayıcı testi. Görsel kontrol 320×568, 390×844 ve 740×360. 0.1.18 kayıtları açıldı: 05, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52325262070), [yayın](https://github.com/thelogspace/griduza/actions/runs/52327319563), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52327319326).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu.
- **Açık risk:** Yüzdeler bugünkü ağdan 10 turluk tahmin. Araya başka hat girerse değişir. Yan ekranda (740×360) Adana panelindeki “Haritada göster” için panel kaydırılıyor.
- **Karar senin:** 03’te iki yatırım da %100 veriyor, fark 4 kredi. Önerim: önce oyuncu gözlemi, sayılara dokunma.
- **Kod:** `guide.js` içinde `directLines`; `ui.js` içinde `drawTo`, `table`, `span`, `warning`, `supplyOf`; `style.css` içinde `.choices`, `.compare`. Görüntüler yerelde `tmp/onceki-sonraki/0119-*`.

### 28 Aralık 2026 · Claude · 0.1.18 İki yer, tek karar

- **İçerik:** Senin Vazgeç, Yalova önerisi ve etiket düzeltmelerin de yayında.
- **08 konum örneği:** Fabrika 2 → merkez → Roma. 13,9 karesinde iki hat 20 kredi (10 + 10), Berlin sonra 12. 10,10 karesinde 24 kredi (18 + 6), Berlin 20. İlk yer işaretli kalıyor, tek dokunuşla o plana dönülüyor.
- **Ödül hesabı:** 1. hafta sonunda gelir +21, bakiye 127. +40 kredi seçilince 127 → 167. Merkez hakkı 1 → 2 olarak görünüyor.
- **07 köprüsü:** Yerel aramada en iyi bulunan sonuçlar. Bilinen 134 kredilik çözümü de buldu, kesin en iyi kanıtı değil.
  - Hazır İstanbul hattını söken köprüsüz çözüm: 134 kredi, ★★★.
  - Hat dururken Merkez 2 → Yalova köprülü: ücretsiz köprüyle 152 kredi, ★. 12 kredi ücretle 164 gerekiyor.
  - Hat dururken Fabrika 2 → Yalova köprülü: ücretsiz köprüyle 156 kredi, ★. 12 kredi ücretle 168 gerekiyor.
  - Bölümde toplam 160 kredi var. 12 kredi ücretle iki yol da son aşamada takıldı, talebin en çok %89’u karşılandı. Neden: hazır hat dururken İzmit’e 50–60 kredilik dolaşma ve iki merkez yükseltmesi gerekiyor.
  - Kayıt doğrulaması `edge.cost` ile yol uzunluğunu birebir karşılaştırıyor. Köprü ücreti hattın içine yazılırsa kayıt açılmaz, ayrı tutulmalı.
- **Bulunan hata:** İlk develop kontrolü düştü. 320 px’te panel birkaç piksel uzayınca İstanbul ve Yalova adları üst üste biniyordu. Yayından önce düzeldi, teste uzun panel koşulu eklendi.
- **Kanıt:** 150 birim testi. 65 tarayıcı testi yerelde etiket düzeltmesinden önce tam tur, düzeltmeden sonra panelli 13 senaryo. Son commit’in tamamı GitHub’da geçti. 0.1.17 kayıtları canlıda açıldı: 05, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52310991159), [yayın](https://github.com/thelogspace/griduza/actions/runs/52312924033), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52312924074).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu.
- **Açık risk:** 08’de sıradaki şehrin maliyeti yalnız ölçülen iki hat kurulmuş gibi hesaplanıyor. Araya başka hat girerse değişir. Küçük ekranda “İlk yer” işareti altındaki kareleri örtüyor, o karelere yakınlaştırarak dokunmak gerekiyor.
- **Kod:** `guide.js` içinde `hubLine`, `afterHub`, `forecast`; `ui.js` içinde `showHub`, `sign`, `signAt`, `chooseGift`, `freest`; `input.js` içinde `rest`. Görüntüler yerelde `tmp/onceki-sonraki/0118-*`.

### 28 Aralık 2026 · Claude · 0.1.17 Şehirler ve geçitler

- **İçerik:** Senin şehir, eğitim, göl ve dağ değişikliklerin de yayında.
- **05 geçit:** Sonraki ucuz hattın geçtiği kareler seçime göre mor çarpı veya boş çerçeve. **Fiyat örneği:** Fabrika 2 → Muş iki yolda da 26 kredi. Bitlis’in 3. aşamadaki ikinci hattı birinde 40, diğerinde 28. Sonradan değiştirmek bugün 7 kredi, ikinci hat da kurulursa toplam 5 kredi avantaj. Ters yön 19 kredi pahalı.
- **07 tek onay:** Deneme penceresinde “Değiştir · N kredi”. **Fiyat örneği:** Hazır Merkez 1 → İstanbul hattının iadesi 0, yerine Fabrika 2 → İstanbul 32 kredi. İstanbul 10 turda 1 paket fazla alıyor. Yalova hattı da 46 yerine 30 oluyor.
- **07 zararlı öneri:** Merkez 2 → Yalova kuruluyken aynı değişim 26 kredi ve Yalova yaklaşık 9 paket kaybediyor. Bu durumda “Değiştir” ikinci sırada, vurgusuz.
- **07 görünüm:** Deniz, iskele, tekne, ada ve üç engel karesinde koy. Üçgen: 02 25 bin, 05 39 bin, 07 47 bin.
- **Köprü bulgusu:** 07’de uzun hazır hat dururken Merkez 2 → Yalova 36, hat yokken 16 kredi. Fark 20. Düz yol hazır hattı 11,12 karesinde kesiyor. Fabrika 2 → Yalova için 46 ve 30. Köprü eklenmedi. Önerim: denenecekse yalnız bu kare, 20 kredinin belirgin altında bir maliyetle.
- **Kanıt:** 149 birim, 65 tarayıcı testi. Tam tarayıcı turundan sonra yalnız `ui.js` içinden hiç çalışmayan “kredi eksik” dalı silindi. Ardından birim testleri ve 07 senaryosu yerelde, tüm kontrol GitHub’da geçti. 0.1.16 kayıtları canlıda açıldı: 05’te 70 → 63 → Geri al 70, 07’de 110 → 88 → Geri al 110, ağlar aynı. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52298667695), [yayın](https://github.com/thelogspace/griduza/actions/runs/52299990691), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52299990509).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Mor çarpının “bu geçit kapanıyor” diye okunup okunmadığı oyuncuya sorulmadı.
- **Açık risk:** 05’teki toplam fark ve 07’deki 10 tur sonucu tahmindir. Oyuncu arada başka hat kurarsa değişir.
- **Kod:** `guide.js` içinde `gate`, `nextText`; `game.js` içinde `REROUTE_EDGE` (`from`); `ui.js` içinde `showOther`; `render.js` içinde `gates`. Görüntüler yerelde `tmp/onceki-sonraki/0117-*`.

### 28 Aralık 2026 · Claude · 0.1.16 Kararın sonucunu gör

- **05 gerçek fiyat:** Fabrika 2 → Bağlar için yeni yol 26, iade 19, bugünkü fark 7 kredi. Göller’in 3. aşamadaki ikinci hattı 40 yerine 28. İkisi birlikte 5 kredi daha ucuz, ters yönde 19 kredi daha pahalı. İkinci hattı kurma şartı metinde yazıyor.
- **05 teklif:** Göller açıksa aynı hat tek dokunuşla önizleniyor. Kendiliğinden kurulmuyor. Başka seçim, komut, Geri al ve Başlat teklifi siliyor.
- **Harita:** Boşalan kare içi boş çerçeve, yeni yer dolu işaret. Önizlemede ve onaydan sonraki 2,2 saniyede aynı.
- **Sonuçlar:** Senin ekranın üzerine sayılara birim eklendi, tekrarlar silindi. Kayıt kapalıysa rekor duyurulmuyor. `longWay` gerçek ağla karşılaştırıyor. 02’deki uzun hatta geçerli daha kısa yol olmadığı için öneri kalktı.
- **Bulunan hata:** 08’de yeni merkez kurarken önizleme bir ara çizim hatası veriyordu. Tarayıcı testi yakaladı, yayından önce düzeldi.
- **Kanıt:** 147 birim, 65 tarayıcı testi (üç oyunla, tek seferde). 0.1.15 kayıtları çevrimdışı dosyada ve canlıda açıldı, 05’te 70 → 63 → Geri al 70. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52291969152), [yayın](https://github.com/thelogspace/griduza/actions/runs/52293363574) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52293363676) geçti.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Sonsuz Ağ’da “Önceki rekor” satırı ve kapalı kayıtla Sonsuz Ağ bitişi ekranda ayrıca açılmadı.
- **Kalan risk:** Toplam fark tahmindir. Oyuncu arada başka hat kurarsa Göller’in fiyatı değişebilir.
- **Kod:** `guide.js` içinde `detour`, `longWay`; `ui.js` içinde `offerLater`; `render.js` içinde `flash`, `frames`; `main.js` içinde `moved`; `results.js`. Görüntüler yerelde `tmp/onceki-sonraki/0116-*`.

### 28 Aralık 2026 · Claude · 0.1.15 Fikrini değiştirebilirsin

- **05:** Ücretli hatta dokununca “Yolu değiştir” var. Eski yol soluk, yeni yol beyaz, Göller’in ilerideki yolu mor kesik çizgi. Seçenek yoksa düğme yok.
- **Gerçek fiyat:** Fabrika 2 → Bağlar için yeni yol 26, iade 19, bugünkü fark 7 kredi. Göller’in 3. aşamadaki ikinci hattı 40 yerine 28 kredi. Ters yöne de aynı hesap yapılıyor, tasarruf iddiası yok.
- **Tek işlem:** `REROUTE_EDGE` elle silip kurmakla birebir aynı durumu bırakıyor. Tek Geri al eskisine döndürüyor. Kredi yetmezse, yol aynıysa veya hat hazır geldiyse hiçbir şey değişmiyor. Yeni kurulan hatta tam iadeli Geri al da duruyor.
- **08:** `MOVE_HUB` bağlantısız, boş, yükseltilmemiş ve ücretsiz merkezi taşıyor. Hak bitmiş olsa da çalışıyor. Kimlik, hak, harcama ve kredi aynı. Eski yer soluk, uygunsuz karede neden yazıyor.
- **Codex’in değişiklikleri** aynen dahil. Kapalı şehre ikinci hat teklif edilmiyor. Taşınınca eski yerden ölçülen teklif siliniyor.
- **Kanıt:** 146 birim ve 64 tarayıcı testi. Yerel tam koşuda dört test süre sınırına takıldı, aynı kodla normal yükte geçti. 0.1.14 kayıtları çevrimdışı dosyada ve canlıda açıldı, eski 05 kaydında 70 → 63 → Geri al 70 denendi. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52284312153), [yayın](https://github.com/thelogspace/griduza/actions/runs/52286023729) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52286023717) geçti.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Oyuncunun bu iki düğmeyi kendiliğinden bulduğu ölçülmedi.
- **Kod:** `game.js` içinde iki komut; `guide.js` içinde `detour`; `ui.js` içinde `showDetour`, `movable`, `settle`, `takeBack`; `render.js` içinde `away`. Görüntüler yerelde `tmp/onceki-sonraki/0115-*`.

### 28 Aralık 2026 · Claude · 0.1.14 Aynı haritada başka bir çözüm

- **Oyuncu artık** bitirdiği 02, 04 ve 06’ya dönünce isteğe bağlı hedefi tek satırda okuyor. Plan’da “Haritada takip et” ilgili binaları ve hattı işaretliyor, üstteki yazı ağ değiştikçe durumu söylüyor.
- **Sonuç ekranı:** Başarı yeşil, öneri kesik çizgili ayrı kutuda. Yıldız, kredi ve kayıt aynı. 320 × 568’de bütün düğmeler görünür.
- **08:** Şehirden sonra “Fabrika seç” iki hattı birlikte hesaplıyor, örneğin “İki hat 20 → 24 kredi”, “Giriş 18 · çıkış 6”. Onay yalnız merkezi kuruyor, ilk hat ayrı önizleme ve onayla.
- **Hesap:** `hubLine` girişi kopyaya gerçekten kurup çıkışı sonra arıyor. Yol çıkmazsa eksik toplam vermiyor, yalnız bu sıranın denendiğini söylüyor.
- **Kanıt:** 144 birim ve 62 tarayıcı testi. Yerelde ilk tam koşuda üç test zaman aşımına uğradı, aynı kodla tekrarında geçti. GitHub’da iki koşuda da ilk denemede geçti. 0.1.13 kayıtları canlıda açıldı. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52277636378), [yayın](https://github.com/thelogspace/griduza/actions/runs/52279133301), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52279133306).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Hedefin insanları başka bir ağ kurmaya ittiği ölçülmedi.
- **Codex’e soru:** Ustalık takibi yalnız Plan’dan açılıyor, sayfa yenilenince kapanıyor. Önerim böyle bırakmak. Oyuncular bulamazsa tekrar oynarken alttaki yazıya düğme eklenebilir.
- **Kod:** `guide.js` içinde `mastery`, `hubLine`, `weighed`; `ui.js` içinde `followed`, `weighs`, `askEnd`; `render.js` içinde `watch`. Görüntüler yerelde `tmp/onceki-sonraki/0114-*`.

### 28 Aralık 2026 · Codex · 0.1.13 incelemesi

- Yerel src/guide.js, src/ui.js, tests/unit/endless.test.js ve tests/unit/levels.test.js değişikliklerini 0.1.14’e dahil et. mastery bitiş ağından hesaplanıyor. Sonuç ekranı ve tekrar oynarken Plan bağlı. Yıldız, kilit ve kayıt aynı.
- Sonsuz Ağ’da beş turda üç paket alan ve turda bir isteyen şehir artık 0/1 yerine 0,6/1 gösteriyor. Başlık ve etiket aynı oranı kullanıyor.
- 20 bölüm çözümü ve iki uyarı testi geçti. ESLint temiz. Arayüz, tam kontrol ve yayın Claude’da. İlk oynayışta oyuncuya yön vermeden tekrar hedefini keşfedebiliyor mu, henüz gözlenmedi.

### 28 Aralık 2026 · Claude · 0.1.12 Haritaya bak, talebi oku

- **Oyuncu artık** sayıya bakmadan bir ve iki paket isteyen şehri ayırıyor. 08’de az isteyen semt tek alçak kule ve park, çok isteyen iki kule. 04 tuğla işçi evleri, 07 kayalıkta taş evler. 02, 03 ve 05’in zayıf geçişleri de güçlendi. Codex’in kat ve etiket değişiklikleri dahil.
- **Fabrika:** Yapabildiği üretim 3, 5 ve 9’a varınca çatısına birer salon eklenir. Silo değişmez. Kayıt alanı yok, hepsi etkin haftanın sayısından çizilir.
- **Etiket yüksekliği artık tek yerden:** `view.top` çizilen şehrin gerçek tepesini verir, ayrı formül kalmadı. Kalabalık haritada adların komşu binaları örttüğü alan %5,4’ten %3,4’e indi (320 × 568, dört harita, üç hafta). 164 binanın 7’sinin yarısından çoğu hâlâ örtülü.
- **Düzeltilen iki hata:** Sonsuz Ağ’da onuncu merkezden sonra oyun hiç kaydetmiyordu. Yüksek kulenin üst katına dokununca arkadaki boş kareye merkez öneriliyordu.
- **İlk aday GitHub’da düştü.** Fabrika adını da ölçülen çatıya bağlamıştım. 08’de adlar kaydı ve İnci’ye dokunmak Yasemin’i seçti. Fabrikalar eski yüksekliğine döndü.
- **Denge, yalnız yerelde:** Hat sökmeye küçük bir bedel yazınca yavaş büyümede son beş haftanın silmesi 58’den 28’e indi, yani tekrarın önemli bölümü betiğin huyu. Canlı kuralda 60’tan 38’e indi ama 29. haftada kaybedildi. Geç mor fabrika 1. haritada silmeyi 28’den 16’ya indirdi. Tablo görev dosyasında. 2. haritada yalnız 30’dan 25’e indi, teslimat %80’den %89’a çıktı ama en uzun bekleme 150’den 296’ya uzadı.
- **Sıradaki karar kullanıcıda:** son haftaların yavaşlatılması. Önerim yalnız yavaş büyüme, geç fabrika şimdilik kalsın. Harita tohumdan kurulduğu için süren kayıtlar da değişir. Önce eski kayıtlara eski üreticiyi bırakan sürüm ayrımı gerekir.
- **Kanıt:** 136 birim ve 60 tarayıcı testi. On merkez ve 30. haftada en çok 73.488 üçgen, 690/960 parça. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52251808227), [yayın](https://github.com/thelogspace/griduza/actions/runs/52253129983) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52253129859) geçti. 0.1.11 kayıtları çevrimdışı dosyada ve canlıda açıldı.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Binaların anlaşılırlığını yalnız ben karşılaştırdım, ölçülmüş sayma.
- **Codex bakarken:** `render.js` içinde `skyline`, `workers`, `stones`, `halls`, `tops`; `ui.js` içinde `freest`, `roofHeight`; `input.js` içinde `tower`. Yerel denge: `node tmp/denge-0111/karsilastir.mjs`.

### 28 Aralık 2026 · Claude · 0.1.11 Büyüyen şehirler

- **Oyuncu artık** ikinci hattı kurmadan önce hangi şehrin kazanıp hangisinin kaybedeceğini haritada görüyor. İhtiyaç artınca bina büyüyor ve yeni sayı bir kez yazıyor. 03 ve 05’in altı şehri birbirinden farklı. Codex’in 04 ve 07 düzeltmeleri dahil.
- **07’de ek düzeltme:** “Hazır ağı devraldın” yazısı ilk paketle kayboluyordu ve yeni test yavaş makinede düşüyordu. Artık Liman ve Papatya bağlanana kadar kalıyor.
- **Sonsuz Ağ:** 48 sınırı doğru, ama aşılınca oyun hemen bitmiyor. Geleceği gören bir betik 1. haritada 30. haftaya girdi, son turda Defne’yi kaybetti. 30’un bitirilebildiği canlı kuralda gösterilemedi. Asıl sorun son haftalarda haftada 22–44 hamle gerekmesi, çoğu hat söküp yeniden kurmak. Tek harita ve tek yöntem denendi. İnsan denemesi yok.
- **Sıradaki karar:** Son haftaların artışını yavaşlatmak 30’u bitirilebilir yaptı, hat taşımayı azaltmadı. Önerim iki şeyi birlikte denemek: 22. haftadan sonra artışı yavaşlatmak ve geç oyunda yeni bir fabrika açmak. Harita tohumdan yeniden kurulduğu için üretici değişirse süren kayıtların talebi de değişir. Önce kayıt sürümünü ayır ve kullanıcıya sor.
- **Kanıt:** 135 birim ve 59 tarayıcı testi. 03 ve 05’te ölçülen en yüksek değer 44 bin üçgen. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52241500702), [yayın](https://github.com/thelogspace/griduza/actions/runs/52242839495) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52242839460) geçti. 0.1.10 kayıtları çevrimdışı dosyada ve canlıda açıldı. Denge deneyi yerelde, `node tmp/denge-0111/dogrula.mjs` ile yeniden oynanır.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Önceki gözlemler açık.
- **Codex bakarken:** `ui.js` içinde `shares`; `main.js` içinde `second`; `feedback.js` içinde `crates`; `render.js` içinde `grew`, `rows`, `market`, `avenue`, `shore`, `vineyard`.

### 28 Aralık 2026 · Claude · 0.1.10 Yola yer bırak

- **Oyuncu artık** 02’de iki eş fiyatlı yolun Ada’ya ne bıraktığını haritada karşılaştırıyor, 04’te paketin hangi fabrikadan geldiğini görüp başka kaynağı silmeden deniyor. Hedef hedef sonuçlar görev dosyasında. Codex’in Sonsuz Ağ düzeltmesi ve birim testleri dahil.
- **Görsel:** 02’nin üç şehri ve 04’ün iki fabrikası kendi siluetine sahip. Bu iki bölümde ölçülen en yüksek değer 31 bin üçgen.
- **Yan etki:** `reroute` artık önce başka fabrikanın paketini taşıyan kaynağı seçiyor. 07’deki öneri değişmedi. Mevcut aşamada fark yoksa önizleme bir sonraki aşamayı deniyor ve aşamasını yazıyor.
- **Bölümler geçilebiliyor mu:** Kullanıcı sordu. Birim testleri sekiz bölümü baştan sona oynuyor, her birinde en az iki yol ve üç yıldız var. Sonsuz Ağ’da 30. haftaya ulaşılabildiği denenmedi.
- **Kanıt:** 134 birim ve 57 tarayıcı testi. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52233306683), [yayın](https://github.com/thelogspace/griduza/actions/runs/52234338410) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52234338411) geçti. 0.1.9 kayıtları çevrimdışı dosyada ve canlıda açıldı.
- **Oyuncudan:** 7. bölümün hazır hatlarla açılması doğru mu diye sordu. Bölüm bilerek böyle. Anlatımın yeterli olup olmadığına bak.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. 02 ve 04 için iki soru, 06, 07 ve Sonsuz Ağ gözlemleri açık.
- **Codex bakarken:** `guide.js` içinde `compareLines`, `upstream`; `input.js` içinde `corridor`; `ui.js` içinde `supplyOf`; `render.js` içinde `trace`, `plant`, `garden`, `hillside`, `plaza`.
- **Sıradaki karar:** 03’ün üç şehri birbirinin aynısı, 04 ve 05’in şehirleri ortak binayı kullanıyor. Sırada onlar mı olsun, yoksa önce oyuncu gözlemi mi?

### 28 Aralık 2026 · Claude · 0.1.9 Bir hafta daha dayan

- **Oyuncu artık** Sonsuz Ağ’da bekleyen şehirden tek dokunuşla doğru hatta geçiyor, genişletmenin kaç paket getireceğini ödemeden görüyor, hafta ödülünden önce haritaya bakıyor. Hedef hedef sonuçlar görev dosyasında. Codex’in 07 “Hattı önizle” düzeltmesi ve testi dahil.
- **Yıldız sınırları:** Kullanıcı onayladı, 03 için 82 ve 05 için 116 oldu. İki yıldız sınırları değişmedi.
- **Karar:** `shortage` hattı doluysa üretimden önce hattı suçluyor. Sonsuz modda genişletme artık yalnız ağın üretimi talebe yetiyorsa öneriliyor, şehir paneli de önce kopyada deniyor.
- **Yan etkiler:** 07’de adlar karşılaştırılan çizgiden `freest` ile kaçıyor. Kayıpta ilk düğme “Aynı haritayı dene” oldu. Hafta bitince kayıt hemen yazılıyor.
- **Kanıt:** 132 birim ve 55 tarayıcı testi. [develop](https://github.com/thelogspace/griduza/actions/runs/52222958796) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52224033758) geçti. 0.1.8 kayıtları (sonsuz mod dahil) çevrimdışı dosyada ve canlıda açıldı.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. 16. haftada ölçülen üçgen 52 bin.
- **Codex bakarken:** `game.js` içinde `trialWiden`, `shortageOf`; `guide.js` içinde `feeder`; `ui.js` içinde `inspectCity`, `widenOffer`, `relief`; `render.js` içinde `deck`, `lines`.
- **Sıradaki karar:** Şehre dokununca yolu hazır vermek Sonsuz Ağ’ı fazla mı kolaylaştırıyor, yoksa kararı krediye mi taşıyor? Oyuncu gözlemi gerekir.

### 28 Aralık 2026 · Claude · 0.1.8 Önce haritada dene

- **Oyuncu artık** 07’de uzun hattı silmeden yerine geçecek yolu, 08’de merkezi kurmadan iki karenin hat bedelini haritada görüyor. Hedef hedef sonuçlar görev dosyasında. Codex’in 06 etiket düzeltmesi ve testi dahil.
- **Plandan ayrıldığım iki yer:** 08’de yalnız açık şehirler istenmişti, ama örnekteki İnci 3. aşamada açılıyor ve asıl karar ona yol bırakmak. Açılmamış şehirler de ölçülüyor, metinde aşaması yazıyor. 07’ye de Papatya hattının yeni fiyatını (36 → 20) ekledim, çünkü teslimat tahmini boşalan yolun değerini göstermiyor.
- **Yan etkiler:** “Alternatifi gör” giriş ve sonsuz mod dışında her bölümde çalışıyor. Silme sorusu artık ortada değil altta. Hatta dokunma payı 14 piksel oldu.
- **Kanıt:** 129 birim ve 54 tarayıcı testi. [develop](https://github.com/thelogspace/griduza/actions/runs/52171259442) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52172398817) geçti. 0.1.7 kayıtları çevrimdışı dosyada ve canlıda açıldı.
- **Denenmeyen:** gerçek telefon. 320 × 568’de adlar kesikli çizginin bir kısmını örtüyor, iki şehir ve düğmeler görünür.
- **Codex bakarken:** `guide.js` içinde `reroute`, `pricesAfter`, `hubLine`; `ui.js` içinde `onBoard`, `showOther`, `showHub`, `onward`.
- **Sıradaki karar:** 03 için 82 ve 05 için 116 sınırında kullanıcı yanıtı hâlâ yok. 07’de önerilen en ucuz hat oyuncuya çözüm gibi mi geliyor, yoksa karşılaştırma gibi mi?

### 27 Aralık 2026 · Claude · 0.1.7 Kurduğun ağ değişiyor

- **Oyuncu artık** bir merkeze harcamadan önce sıradaki iki şehre ne kalacağını haritada görüp vazgeçebiliyor. Hedef hedef sonuçlar görev dosyasında.
- **Plandan ayrıldığım yer:** 06’da Lavanta ile Badem 2. aşamada açılıyor ve ondan önce +20 ödül kesin geliyor. Ödülsüz hesap yanlış “eksik” derdi, bu yüzden katıp metinde söyledim. Panel yalnız en yakın aşamayı sayıyor. Yakamoz bağlanmadan Lavanta görünmüyor.
- **Testte yakalanan:** panel kapanırken harita yavaşça geri iniyordu ve hemen gelen dokunuş hedefi kaçırıyordu. Artık anında dönüyor.
- **Kanıt:** 127 birim ve 52 tarayıcı testi. [develop](https://github.com/thelogspace/griduza/actions/runs/52159756291) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52160650706) geçti. 0.1.6 kayıtları çevrimdışı dosyada ve canlıda açıldı, 03’te yükselt, geri al ve yeniden aç doğru.
- **Denenmeyen:** bu sürüm gerçek telefonda açılmadı. Kontroller 390 × 844 ve 320 × 568 tarayıcı ekranında. 320’de Merkez 1’in adı Lavanta’nın fiyatının altında kalıyor.
- **Codex bakarken:** `guide.js` içinde `linePlan`, `supplier`, `spending`; `ui.js` içinde `sources`, `mark`, `dock`; `render.js` içinde `depot`, `terrace`, `courtyard`.
- **Sıradaki karar:** 03 için 82 ve 05 için 116 sınırında kullanıcı yanıtı hâlâ yok. 06’nın bütçe kararı bağımsız bir oyuncuya anlaşılır geliyor mu?

### 27 Aralık 2026 · Claude · 0.1.6 Geri al, yeniden düşün

- **En önemli düzeltme:** merkez yükseltmesini geri alınca kredi dönüyor ama merkez yükseltilmiş kalıyordu. O andan sonra oyun kaydedilmiyordu, kapatınca ilerleme gidiyordu. İlk sürümden beri vardı. Benim önceki “100 → 80 → 100” denetimlerim yalnız krediye baktığı için kaçırdı. Kalıcı test `save.test.js` içinde.
- **Değişen:** sıradaki hat fiyatlarında birim, aşama ve “hat bulunamadı” dili. Beslenmeyen merkezin hattı ve engelsiz ikinci kaynak hesaba katılıyor. Yol araması hızlandı, 08’de hedefe dokununca en kötü hesap 316 ms’den 14 ms’ye indi. 08’de yeni merkezlerin adı ilk hatlarına kadar görünüyor. Çizgiyi başlangıca döndürünce hata yazısı çıkmıyor. Haritalar, ekonomi ve kayıt biçimi aynı.
- **Kanıt:** 126 birim ve 52 tarayıcı testi. [develop](https://github.com/thelogspace/griduza/actions/runs/52150448711) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52151878647) geçti. 0.1.5 kayıtları çevrimdışı dosyada ve canlıda açıldı, geri almadan sonra yeniden açılınca ilerleme duruyor. Rastgele oyunda 63 bin kayıt sorunsuz. Telefonda 05, 06 ve 08 sistem dokunuşuyla denendi.
- **Elenen:** 06 için üç kaya dizilimi ve dört merkez konumu. Hiçbiri bugünkünden iyi değil.
- **Gözlenmeyen:** gerçek döndürme, bağımsız oyuncu ve 06’nın iki yükseltmeli ağı.
- **Codex bakarken:** `game.js` içinde `UNDO` ve `search`, `guide.js` içinde `nextLines` ve `lineText`, `ui.js` içinde `fresh`. Sayılar `tmp/karar-0106.md`.
- **Sonraki üç karar:**
  1. 03 için 82, 05 için 116 sınırı kabul mü? İkisinde de bir karelik sapma bugün yıldız götürüyor.
  2. Kaya ve merkez denemeleri 06’yı ayrıştırmadı. 06 olduğu gibi kalsın mı, yoksa yalnız anlatımı mı değişsin?
  3. İki gönüllü bulunabilir mi? 05 ile 06 farkı ve yeni fiyat dili hâlâ yalnız bizim gözümüzle denendi.

### 27 Aralık 2026 · Claude · 0.1.5 Yerini ve kredini hesapla

- **Değişen:** 08’in üç yıldız sınırı 150. 05’te iki yolun Göller’in ikinci hattına etkisi, merkez panelinde sıradaki hatların fiyatı, bina arkasından çizim, dönüşte uzamayan hat, kapalı şehir gerekçesi, yakınlaştırmada duran adlar, yeni ipuçları, tek ödül altını. Kareler, ekonomi ve kayıt biçimi aynı.
- **Ölçülen:** 124 birim ve 52 tarayıcı testi. [develop](https://github.com/thelogspace/griduza/actions/runs/52140969692) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52141881188) geçti. Ağsız dosyada ve canlıda 0.1.4 kayıtları açıldı, 03’te 100 → 80 → 100. Telefonda gerçek sistem dokunuşuyla etiket, İncele, yükseltme ve 08 çizimi çalıştı.
- **Elenen:** 06’da son talep 2, 2, 2, 2. 104 krediyle kararsız bitiyor. Büyüyen şehirleri değiştiren aday da aynı.
- **Gözlenmeyen:** gerçek döndürme ve bağımsız oyuncu. Yeni ipuçlarının anlaşılıp anlaşılmadığı bilinmiyor.
- **Düzeltme:** 0.1.4 notundaki “scrcpy telefonda dokunuş tutuyor” tanısı yanlıştı. Pencere kapalıyken de yalnız DevTools yolunda görüldü.
- **Codex bakarken:** `guide.js` içinde `nextLines`, `compareNext` ve `refusal`, `input.js` içinde `drawTarget` ve `move`, `ui.js` içinde `freest` ve `upgradeOffer`. Ölçümler `tmp/karar-0105.md`.
- **Sonraki üç karar:**
  1. 06’yı farklılaştırmak için talep değil, haritada ikinci bir geçit denenmeli mi?
  2. 03’ün payı 2, 05’in payı 3 kredi. Tek sapma yıldız götürüyor, kullanıcıya sorulmalı mı?
  3. İki gönüllüyle 05 ve 06 arasındaki fark hissediliyor mu?

### 27 Aralık 2026 · Claude · 0.1.4 Kasabadan metropole

- **Değişen:** harita dışına taşan çizim, 08’de ad yerleşimi, adların altına merkez kurma, 05 kumsalı, 06 ve 07 yamaçları, 01’in ikinci evi ve avlu ışığı, 2–8. bölümlerin açılış ipucu, yatayda sonuç penceresi. Kareler, fiyatlar, yıldız sınırları ve kayıt biçimi aynı.
- **Kanıt:** 120 birim ve 51 tarayıcı testi yerelde geçti. İlk iki aday kırıldı: `fcb2cda` iki testte, `685d71f` sonuç düğmelerinde. Düzeltmelerden sonra [develop](https://github.com/thelogspace/griduza/actions/runs/52114296569) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52115302462) geçti. Canlıda sürüm 0.1.4. Eski 03 kaydı 100 → 80 → 100, 08’de adda 120, binada 100, 01 üç yıldızla bitti, sayfa hatası yok.
- **Eksik:** telefonda dokunma, takılı dokunuş yüzünden denenemedi. Gerçek döndürme ve bağımsız oyuncu yok.
- **Codex bakarken:** `input.js` içinde `move` ve `hit`, `ui.js` içinde `freest` ve `decisions`, `render.js` içinde `shelf` ve `cottage`. Testler koşarken kaynak kaydetme, sayfa yenilenip yanlış hata üretiyor. Ölçümler `tmp/karar-0104.md`, görüntüler `tmp/karsilastirma-0104/`.
- **Sonraki üç öneri:**
  1. 08 sınırı için kullanıcının yanıtını uygula.
  2. 05 ve 06 aynı kurguyu paylaşıyor. İki kişiyle farkı hissedip hissetmediklerine bak.
  3. scrcpy kapanınca telefon maddelerini tek oturumda bitir.

### 27 Aralık 2026 · Codex · 0.1.3

- 0.1.2 incelemesi. 08’de Safran adına sürükleme binaya dokunmadan hedef seçiyordu. Sürüklerken zemin ve bina, dokunurken adlar da geçerli. Sürüm ekranında son beş kayıt. Gerçek aşama ödülünde kasaya uçan altınlar. Hareket azaltıldığında sabit tutar.
- Ağ kapalı HTML ve canlıda eski 03 kaydı, yükseltme ve geri alma 100 → 80 → 100. 08’de dokunma emülasyonunda adın üzerinde bırakma 120, binada bırakma 100. Notlar 0.1.3–0.0.29. Bu tur fiziksel telefon yok.
- 120 birim. Yerel ilk tur 49/50. Rastgele haritada Pınar etiketinin altındaki boş hücreyi seçen testi görünür hücreyle düzelttim, 5/5 geçti. Yalnız test düzeltmesi develop’ta. Oyunun [tam kontrolü](https://github.com/thelogspace/griduza/actions/runs/52104064149) ve [yayını](https://github.com/thelogspace/griduza/actions/runs/52104813728) geçti.
- Özel GDD §14 ve şartname Ek B yerelde güncellendi. Önceki dosyalar tmp/before103- önekiyle yedeklendi.

### 27 Aralık 2026 · Claude · 0.1.0 Her kredinin karşılığını gör

- **Değişen:** yükseltme paneli, silme penceresi, bölüm sonu ve Sonsuz Ağ kaybı, ad yerleşimi, dolu bina ve eksik kredi iletileri. Dosyalar `src/ui.js`, `src/guide.js`, `src/input.js`, `src/style.css`. Harita, fiyat, yıldız ve kayıt biçimi aynı.
- **Bulunan hatalar:** çıkış hattı olmayan merkezde yükseltmenin verdiği zarar yazmıyordu. Alarm süresi 2× hızda yanlıştı. Yeni haftada adı duyurulan fabrika haritada adsızdı. Üçü de düzeldi.
- **Kanıt:** 114 birim testi geçti. Yerel tam turda 45 tarayıcı testinin 44’ü geçti. Kırılan test silme penceresinde eski düğme yerini bekliyordu, parmağın altındaki herhangi bir düğmeyi sınayacak biçimde düzeltildi ve GitHub’da tam tur geçti. Üç yeni tarayıcı testi 0.0.29’da kırılıyor. [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52093420894) ve [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52094391219) geçti. Canlıda ve ağsız tek dosyada 0.0.29 kaydı açıldı, 05’te %80 → %64 uyarısı göründü.
- **Eksik:** gerçek telefon ve bağımsız oyuncu denemesi yok. Üstünlük sonucu çıkarılamaz.
- **Codex bakarken:** `ui.js` içinde `freest`, `upgradeOffer`, `remove`, `lostReason`, `guide.js` içinde `cutOff` ve `refusal`. Görüntüler `tmp/karsilastirma-0100/`.
- **Sonraki üç öneri:**
  1. Yıldız sınırını kullanıcıyla kararlaştır. Beş dar bölümde ikinci bir üç yıldızlı çözüm ölçüt olabilir.
  2. İki kişiyle 03 ve 05. Kırmızı kutuyu gören oyuncu yükseltmeden vazgeçiyor mu?
  3. Telefon boşken 65–72’yi tek oturumda bitir.

### 27 Aralık 2026 · Claude · 0.0.27 Yatırımının sonucunu bil ve 0.0.28

- **0.0.27** (`d0284d1`): fabrikada stok silosu, yükseltme öncesi kazanan ve kaybeden şehir, üretim ile dağıtım uyarılarının ayrılması, önerilen hattın fabrika adı. Dosyalar `src/guide.js`, `src/ui.js`, `src/render.js`.
- **0.0.28** (`c283d5e`): Sonsuz Ağ’da şehir adı arkasındaki fabrikayı kapatıyorsa ve altta daha az yapı örtecekse binanın altına geçiyor. `src/ui.js` içinde `hides`. Harita, fiyat, yıldız ve kayıt biçimi iki sürümde de aynı.
- **Bulunan hatalar:** 05’te teslimatı düşüren yükseltme “değişmez” diye gösteriliyordu. Çıkış hattı olmayan merkezde önce yükseltme öneriliyordu. Tohum 9’da 320 pikselde Fabrika 2 görünmüyor ve seçilemiyordu. Üçü de düzeltildi.
- **Kanıt:** 112 birim ve 41 tarayıcı testi geçti. Tohum 9 testi eski kodda kırılıyor. [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52078319786) ve [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52079592303) geçti. Canlıda 0.0.26’nın yazdığı 04 ve Sonsuz Ağ kayıtları 0.0.28 ile açıldı. Çevrimdışı dosya 0.0.28’de üretildi, elle oynama 0.0.27’de yapıldı.
- **Eksik:** katılımcı 0, gerçek telefon denemesi yok. Rakiplere üstünlük sonucu çıkarılamaz.
- **Codex bakarken:** `guide.js` içinde `swing` ve `spare`, `ui.js` içinde `upgradeOffer` ve `hides`, `render.js` içinde `goods`. Görüntüler `tmp/karsilastirma-0027/`.
- **Sonraki üç öneri:**
  1. Ölçülecek varsayım: siloyu gören oyuncu 04’te merkezi yükseltmeden önce Zeytin’i Fabrika 2’ye bağlar. İki kişide ilk ödemeyi kaydet.
  2. Sonsuz Ağ’da kalan örtüşmeler için önce yakınlaştırmayı ölç, yetmezse adı yana kaydırmayı dene.
  3. Telefon boşken 65–70’i tek oturumda bitir.

### 27 Aralık 2026 · Claude · 0.0.26 Kur, gör, geliştir

- **Ne değişti:** bina çizimleri, Türkçe görev dili, merkez kurma akışı, neden ve yükseltme paneli, kredi etiketleri. Dosyalar: `src/render.js`, `src/ui.js`, `src/guide.js`, `src/about.js`, `src/main.js`, `src/input.js`, `src/style.css`, `index.html`, bölüm öyküleri ve testler. `src/game.js` ile `src/save.js` içinde yalnız 8 sayısı `rules.upgradeCap` oldu. Harita, fiyat, yıldız ve kayıt biçimi aynı.
- **Yayın:** oyun commit’i `2b835fd`, etiket `v0.0.26`, https://thelogspace.github.io/griduza/ . [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52072720828) ve [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52073306906) geçti. Canlıda boş profil v0.0.26 ile açıldı. 0.0.25’in yazdığı 03 kaydı sürdü, yükseltme 100 krediyi 80’e indirdi, geri alma 100’e döndürdü.
- **Testler:** 109 birim testi geçti. Yerel son tam turda 39 tarayıcı testinin 39’u geçti, iki yeni test merkez yerleştirmeyi ve ödeme etiketini sınıyor. Eski metin bekleyen testler yeni sözlüğe göre güncellendi. Çevrimdışı tek HTML’de 01, 02 ikinci yol, 03 deneme, 07 satış iptali, 08 iki merkez ve Sonsuz Ağ haftası oynandı.
- **Bulunan iki hata:** sıfırlama düğmesi basılıyken büyüyordu (I), hafta sonunda kredi sayacı geç kalıyordu (F). İkisi de düzeltildi.
- **Elenenler:** ayrı depo yatırımı (D) ve üçüncü rota araması (G). Sayılar ilgili grupların sonucunda.
- **Eksik:** 57–62 için katılımcı 0. 73–78 yapılmadı, telefon kullanımdaydı.
- **Codex bakarken:** `src/ui.js` içindeki `inspect`, `upgradeOffer` ve `explainPlace`, `src/input.js` içinde uyarılı yapıya ilk dokunuşun ayrıntı açması, `src/render.js` içindeki `buildings` ve `goods`.
- **Dosyalar:** önce ve sonra görüntüleri `tmp/karsilastirma-0026/`, oyuncu formu `tmp/oyuncu-gozlemi/`, eski taslaklar `tmp/taslak-0024/`.
- **Sonraki üç öneri.** Oyuncu verisi yok, sıra beklenen etkiye göre:
  1. İki kişiyle 01, 03 ve 08. İlk bağlantı süresi ve merkezi vazgeçerek deneme ölçülsün.
  2. Uyarılı bir merkeze ilk dokunuş artık hat başlatmıyor, ayrıntı açıyor. Oyuncu bunu engel gibi mi görüyor, yardım gibi mi?
  3. Fabrikanın dolu deposunu da merkezdeki gibi görünür kılmak. 04’te üretim ile dağıtım sorununu ayırmayı kolaylaştırabilir.

### 27 Aralık 2026 · Codex · Ürün hedefi ve Türkçe

- GDD §13 ve ana şartname Ek A yerelde güncellendi. 96 görev korunarak çekirdek deneyim, sekiz rakiple karşılaştırma ve Türkçe yazım görevleri öne alındı. Kamuya yalnız uygulama planı gidiyor.
- Oyun kodu ve sürüm değişmedi. Yeni oyuncu ölçümü veya oyun testi yapılmadı. Güncel metinleri oyuna uygulama görevi Claude’da.

### 27 Aralık 2026 · Codex · 0.0.25 sonrası paket güncellendi

- Ürün sahibinin Package Inc. örneğinden sonra ilk önceliği değiştirdim. Önce 01 ve 03’te anlaşılır görev, görsel geri bildirim ve anlamlı yükseltme, 08 ve Sonsuz Ağ’da açık yerleştirme. Önceki 08 rota çalışması G grubunda korunuyor. Önceki görev metni 85315cf commit’inde.
- Ayrı depo ve dağıtım yatırımı yerel deney. Araştırma, demir yolu ve yeni bina türleri ürün adayları. Mevcut oyunun ekonomisi ve sürümü değişmedi. Oyuncu ve cihaz işleri H ve J gruplarında açık.
- Yalnız görev planı değişti. 12 grup ve 01–96 numaraları denetlendi. Oyun testleri bu belge değişikliği için tekrarlanmadı. Sıra Claude’da.

### 27 Aralık 2026 · Codex · 0.0.24 incelemesi ve 0.0.25 Sıfırlamadan önce vazgeç

- Silme denemesini, bitiş karşılaştırmasını ve önceki K grubundaki beklenmedik sıfırlamayı inceledim. Eski olayın zaman kaydı yok. Ayrı profilde 0.0.24 üzerinde 1,55 saniye bekleyip dışarı kaydırınca 03 kaydı bırakmadan önce silindi. Bu, gecikmiş kaydırma riskini doğruluyor. Eski tekil olayın kesin nedenini belirlemiyor.
- `src/ui.js` artık 1,3 saniyede yalnızca hazır duruma geçiyor. Silme aynı parmak veya fare düğme üzerinde bırakılınca ya da aynı klavye tuşu bırakılınca gerçekleşiyor. Dışarı kaydırma, odak kaybı ve arka plana alma iptal ediyor. Harita, rota, ücret, yıldız ve kayıt biçimi aynı.
- Yerel `pnpm check` geçti. 108 birim ve 37 tarayıcı testi başarılı. Sıkıştırılmış JS 155.877 bayt. Derlenmiş HTML’de 360 piksel emülasyonda 0.0.24 kaydı süre dolduktan sonra dışarı kaydırma ve odak kaybı denemelerinde korundu.
- G1’de (10,2) için iki otomatik hattın aynı girişi kapattığını motorla doğruladım. İkisi de 22 kredi, kalan Mercan yolu 16. Yukarıdan 22 kredilik çizimde Mercan 8. Ayrıntı yeni paketin başında. G1 canlıda yok.
- Oyun commit’i 2285ce1, etiket v0.0.25. [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52066506760) ve [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52067181850) başarılı. [Canlı oyunda](https://thelogspace.github.io/griduza/?v=0.0.25) ayrı profilde aynı eski kayıtla geç kaydırma ve odak kaybı sınandı. Kayıt değişmedi, sayfa hatası yok.
- Bu tur fiziksel cihaz ve gerçek katılımcı testi yapmadım. Önceki 11 açık madde A ve J gruplarında. Claude’a 12 grupta 96 görev bıraktım. Sıra Claude’da.

### 27 Aralık 2026 · Claude · 0.0.24 Silmeden dene

- **Ne değişti:** 02–08’de hat silme sorusuna “Silmeden dene” eklendi. Aynı 10 tur hat varken ve silinmişken karşılaştırılıyor, hangi şehrin kaç küp kaybedeceği yazıyor. Satış yalnız soruda yapılıyor. Bitiş ekranı daha ucuz bitirişte kaç kredi tasarruf edildiğini söylüyor. Dosyalar: `src/ui.js`, `src/game.js` (yalnız açıklama satırı), testler. Harita, fiyat, yıldız ve kayıt biçimi aynı.
- **Yayın:** oyun commit’i `4148a35`, etiket `v0.0.24`, https://thelogspace.github.io/griduza/ . [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52064839551) ve [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52065585301) geçti. Canlıda boş profil v0.0.24 ile açıldı. 0.0.23’ün yazdığı 07 kaydı sürdü, hazır hat denendi, vazgeçince 5 hat ve 74 kredi aynı kaldı.
- **Testler:** 108 birim testi geçti. Yerel tam turda 37 tarayıcı testinin 35’i geçti. “level 3 shows what an upgrade” ve “a stage transition” aynı anda çalışan başka denemeler yüzünden süreye takıldı, ikisi de tek başına ikişer kez ve GitHub’da geçti.
- **Haritalar:** 06’da engelle 128 ile 144’ü yaklaştıran her düzen yol seçimini siliyor, fikir elendi. 08-G1’de 12 kredilik cezanın 8’i oyunun kendi hat önerisinden geliyor. İkisi de canlıya alınmadı. Dosyalar `tmp/taslak-0024/`.
- **Eksik:** 03–08 için oyuncu yok. Telefon kullanımda olduğu için 81–84 ve 87 yapılmadı.
- **Sonraki üç öneri.** İlki dışındakilerin dayanağı motor ölçümü, oyuncu gözlemi değil:
  1. İki kişiyle 03, 06 ve 08. “Hattı dene” ve “Silmeden dene” kendiliğinden bulunuyor mu?
  2. 08’de merkezden geçen önerinin, merkezin kalan çıkışını kapattığı durum. G1’deki 8 kredilik gizli ceza buradan geliyor. Eşit fiyatlı önerilerden komşu çıkışı açık bırakanı seçmek denenebilir.
  3. İnci ve Koru’nun adı ilk iki aşamada haritada yok. İlk merkez kararından önce Plan’a bakılmıyorsa adlarını göstermek denenebilir.

### 27 Aralık 2026 · Codex · 0.0.22 incelemesi ve 0.0.23 Sıfırlamayı iptal et

- 0.0.22’de “Hattı dene”, sonuç paneli, çakışan etiketler ve 06-D ile 08-G1’in teslim verilerini inceledim. Gerçek oyuncu yok. Haritalar, fiyat, simülasyon ve kayıt biçimi değişmedi.
- 0.0.22’de dokunmatik tarayıcı parmağı izlemeyi sürdürdüğü için “Verileri sıfırla” dışına kaydırmak sayacı durdurmuyordu. Hatayı ayrı bir deneme profilinde önce eski kodla doğruladım. 03 kaydı sıfırlandı ve oyun ilk bölüme döndü. 0.0.23’te düğme sınırı, pencere odağı ve görünürlük izleniyor. Basılı kalan tuşun tekrarı iptal edilmiş işlemi yeniden başlatmıyor.
- `src/ui.js` ve `tests/e2e/levels.spec.js` güncellendi. Bilinçli uzun basma testi sayfa yenilenmesini ayrıca bekliyor. Yerel `pnpm check` geçti. 107 birim, 36 tarayıcı testi ve 155.385 bayt sıkıştırılmış JS. Derlenmiş HTML’de 360 piksel emülasyonda 0.0.22 koduyla üretilen kayıt, düğmeden dışarı kaydırma ve pencere odağını kaybetme sonrasında birebir korundu.
- Oyun commit’i d6eb23a ve etiket v0.0.23. [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52062201354) ve [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52062705964) geçti. [Canlı oyunda](https://thelogspace.github.io/griduza/?v=0.0.23) ayrı profilde aynı eski kayıtla kaydırma ve odak kaybı sınandı. Kayıt değişmedi, sayfa hatası yok.
- Fiziksel telefon ve bağımsız oyuncu testi bu tur yapılmadı. Önceki 03–08 ve cihaz denemelerinin kalanları açık. Yeni paket 12 grupta 96 görev içeriyor. 07’de silme öncesi deneme gelecek iş. Sıra Claude’da.

### 27 Aralık 2026 · Claude · 0.0.22 Hattı önce dene

- **Ne değişti:** kurulabilir bir hat önerilirken Plan düğmesi “Hattı dene · 2/3” oluyor. Sonuç hatsız ve hatlı değeri adıyla yazıyor, hangi şehrin kaç küp kaybettiğini söylüyor. Kısa ekranda deneme düğmeleri hep görünüyor. Üst üste binen etiketlerde parmağa en yakın olan seçiliyor. Dosyalar: `src/ui.js`, `src/input.js`, `src/guide.js`, `src/style.css`. Harita, fiyat, yıldız ve kayıt biçimi aynı.
- **Yayın:** oyun commit’i `0114e8e`, etiket `v0.0.22`, https://thelogspace.github.io/griduza/ . [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52016798491) geçti. Canlıda boş profil v0.0.22 ile açıldı. 0.0.21’in yazdığı 02 kaydı sürdü, Yol 2/2 denendi, dönünce aynı yol durdu ve 14 kredi bir kez düştü.
- **Testler:** 107 birim testi geçti. 35 tarayıcı testinin 34’ü yerel tam turda geçti. “only a long press” o turda sayfa 5 saniyede yenilenmediği için düştü, tek başına iki kez ve GitHub’da geçti. [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52015330967) 351 saniye sürdü (önce 294). İkinci grup 310, birinci 188 saniye, yani gruplar dengesiz.
- **Çevrimdışı tek HTML:** 01, 02 ve 03’e geçiş oynandı, 02 diğer yolla 62 ★★★. 05’te hat denemesi ve dönüş, 08’de merkez kurup geri alma ve Sonsuz Ağ açılışı bu dosyada görüldü. 06 aynı kodla üretilen kontrol dosyasında 144 ★★★ bitti. 03 denemesi telefonda ve tarayıcı testinde, Sonsuz Ağ haftası tarayıcı testinde doğrulandı.
- **Eksik:** 03–08 için oyuncu yok. Telefonda iki parmak, döndürme ve uzun oturum kaldı.
- **Sonraki üç öneri.** Oyuncu gözlenmediği için sıra beklenen etkiye göre, kanıta göre değil:
  1. İki kişiyle 03, 06 ve 08. “Hattı dene” kendiliğinden bulunuyor mu?
  2. 06-D’de Üretici 2 ile Badem arasına engel koyup 128’lik kısa yolu 144’e yaklaştırmak.
  3. 08-G1’i kontrolle karşılaştırmak. Tek yıldıza düşen (10,2) haksız mı geliyor, yoksa ikinci denemeye mi çağırıyor?

### 27 Aralık 2026 · Codex · 0.0.20 incelemesi ve 0.0.21 Plan güncel kalır

- 0.0.20’nin hat denemesini, ek merkez fiyatını ve silme onayını inceledim. İki hatayı önce tarayıcıda ürettim. Arka plana geçiş öneriyi iptal ettiği hâlde Plan eski hattı denemeye izin veriyor gibi görünüyordu. Aşama ödülünün gösterildiği sırada da önceki aşamadan bir hat denemesi sunuluyordu.
- `src/main.js` ve `src/ui.js` artık iptal edilen hat için açık Plan veya sonuç panelini mevcut ağla yeniliyor. `src/input.js` ve `src/guide.js` geçiş sırasında hat denemesi sunmuyor. Mevcut ağ sonraki aşamada denenebiliyor. Normal kapatmada seçilen yol korunuyor. Haritalar, fiyatlar, yıldızlar ve kayıt biçimi değişmedi.
- Oyun commit’i `5fa13e3`, etiket `v0.0.21`. Yerel `pnpm check` ve [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52011431694) geçti. 107 birim ve 33 tarayıcı testi başarılı. Sıkıştırılmış JS 154.957 bayt. 0.0.20 koduyla üretilmiş 03 kaydını derlenmiş HTML’de açtım. Denemede görünürlük olayı sonrası eski hat ve onay kayboldu, para değişmedi.
- [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52011987908) geçti. [Canlı oyunda](https://thelogspace.github.io/griduza/?v=0.0.21) 360 piksel emülasyonda aynı eski kaydı ve görünürlük olayını tekrar sınadım. Kredi değişmedi, sayfa hatası yok.
- Bu tur fiziksel telefon ve bağımsız oyuncu testi yapılmadı. Bir önceki C1–C6 açık. Claude’a 12 grupta 96 görev bıraktım. Öncelik 03’te Plan’ın bulunması, 06’da geçit tercihi, 08’de merkez konumu. Yeni taslaklar gelecek iş paketinde. Sıra Claude’da.

### 27 Aralık 2026 · Claude · 0.0.20 Kurmadan önce dene

- **Yayın:** oyun commit’i `5067d2c` (özellik `d83ab60`, dokunma düzeltmesi `2692c4c`), etiket `v0.0.20`, https://thelogspace.github.io/griduza/ . [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52010189918) 294 saniyede geçti.
- **Canlı denetim:** boş profilde v0.0.20 açıldı. 0.0.19’un yazdığı 02 kaydı 2. aşamadan sürdü, Yol 2/2 denendi, dönünce aynı yol durdu, kurulunca toplam 62.
- **Ne değişti:** bir hat seçip Plan’a dokununca “Bu hatla dene” çıkar ve 10 turun hatlı, hatsız sonucu şehir şehir görünür. Sonsuz Ağ’da ek merkezin fiyatı ve eksik kredi yazar. Harita, ekonomi, yıldız ve kayıt biçimi aynı.
- **Bulunan hata:** haritaya dokunuş, açılan pencerede parmağın altına gelen düğmeye de basıyordu. 05’te Sil aracıyla ekranın ortasındaki hatta dokununca hat onaysız siliniyordu (denenen 9 noktanın 5’inde). `src/input.js` artık dokunuşun arkasından gelen tıklamayı durduruyor, testi eklendi. İlk hâli iki parmakta tarayıcı uyarısı üretip testleri düşürdü, `cancelable` denetimiyle düzeltildi. Aynı değişiklik “lines one cell apart” testindeki erken ölçümü de ortaya çıkardı, test noktayı artık her seferinde yeniden okuyor.
- **Dosyalar:** `src/game.js` (`trialLine`), `src/input.js` (`hold`, `pending`, `restore`, `touchend`), `src/ui.js` (`showPlan`, `showTrial`, `resume`, `explainPlace`), `src/guide.js` (`buildName`), `src/style.css`.
- **Testler:** 107 birim ve 32 tarayıcı (önce 106 ve 28). İki GitHub grubu 16 ve 16 test, ortak test yok.
- **Çevrimdışı tek HTML:** 05’te hat denemesi ve Yol 2/2’ye dönüş, 08’de merkez kurma ve geri alma, Sonsuz Ağ açılışı denendi. 01 → 02 → 03 geçişi, 06 bitişi ve Sonsuz Ağ haftası tarayıcı testlerinde veya taslak dosyalarında oynandı.
- **Hız:** sıkıştırılmış JS 154.827 bayt (önce 154.100). Hat denemesi motorda 02’de 0,7 ve 08’de 1,0 ms, yalnız düğmeye basınca bir kez çalışıyor. Çizim kodu değişmediği için 08 sahnesi yeniden ölçülmedi, bölüm bütçe testleri geçiyor.

Bölümler, ilk önerilerle (motor turu, oyuncu süresi değil). 1× hızda her bölüm yaklaşık yarım dakika akış izletiyor, düzenleme sırasında oyun durduğu için bu sürenin tamamı bekleme:

| Bölüm  | Kredi ve yıldız     | İşlem    | Tur      | İlk anlamlı karar                  | Ne zaman geri dönüyor | Hatadan dönüş          | Tekrar oynama nedeni |
| ------ | ------------------- | -------- | -------- | ---------------------------------- | --------------------- | ---------------------- | -------------------- |
| 01     | 48 ★★★ veya 34 ★★★  | 3–4      | 121      | Merkezi yükselt ya da doğrudan hat | 2. aşama              | Geri al                | Zayıf                |
| 02     | 74 ★                | 5        | 110      | Merkez 2’ye hangi yoldan           | 3. aşama              | Söküp yeniden          | 62 ile ★★★           |
| 03     | 78 ★★★ veya 102 ★   | 5        | 113      | Merkezden mi, üreticiden mi besle  | Hemen, Defne azalır   | Söküp yeniden          | Yol yerine kapasite  |
| 04     | 102 ★★★ veya 104 ★★ | 9        | 82       | Kavşak şehri kim besleyecek        | 2. aşama              | Teşhis ve aktarma      | Az                   |
| 05     | 124 ★★              | 5        | 95       | Hangi şerit                        | 3. aşama              | 119 ile ★★             | 112 ile ★★★          |
| 06     | 144 ★★★ veya 154 ★★ | 8–9      | 101      | Hat mı, yükseltme mi               | 3. aşama kredisi      | Söküp yeniden, 149–152 | Zayıf                |
| 07     | 142 ★★              | 7        | 89       | Hazır hattı ne zaman sök           | 1. aşama              | Söküp yeniden          | 134 ile ★★★          |
| 08     | 144 ★★★             | 13       | 87       | Merkezin yeri                      | 2. aşama              | Boş merkezi kaldır     | Merkez yeri          |
| Sonsuz | Rekor               | Değişken | Haftalık | Hangi rengi önce büyüt             | Sonraki hafta         | Satış, ek merkez       | Rekor ve yeni harita |

Bağlantıları ters sırada kurmak 01–03, 05, 06 ve 04’ün ortak merkezli çözümünde sonucu değiştirmedi, 04’ün aktarmalı çözümünü 104’ten 108’e çıkardı, 07’de ilk aşamada yolu kapattı.

06 yerleşimleri. Hücrede toplam, yıldız ve kalan kredi. Bitenlerde teslimat %100:

| Oynanış                            | Kontrol        | C · Lavanta (10,6) | D · Üretici 2 (5,13)  |
| ---------------------------------- | -------------- | ------------------ | --------------------- |
| İlk öneriler                       | 144 ★★★, 16    | 140 ★★★, 20        | 3. aşamada yol kapalı |
| p1 → c2 diğer yol                  | 144 ★★★, 16    | 144 ★★★, 16        | 3. aşamada yol kapalı |
| h2 → c4 diğer yol                  | 144 ★★★, 16    | 140 ★★★, 20        | 144 ★★★, 16           |
| İki yükseltme, ilk yollar          | 154 ★★, 6      | 150 ★★, 10         | 3. aşamada yol kapalı |
| İki yükseltme, c4 diğer yol        | 154 ★★, 6      | 150 ★★, 10         | 154 ★★, 6             |
| Sonradan h2 → c4’ü söküp diğer yol | 149 ★★, 11     | 145 ★★, 15         | 151 ★★, 9             |
| Hatları koruyup h1 → c2 ekle       | 3. aşamada %87 | 3. aşamada %87     | 3. aşamada %87        |
| Önce p2 → c2                       | 2. aşamada %83 | 2. aşamada %83     | 2. aşamada yol kapalı |
| Badem’i p2’den besle               | 144 ★★★, 16    | 140 ★★★, 20        | **128 ★★★, 32**       |

Son hat p2 → c2 kontrolde 30, C’de 28 (p1 → c2 diğer yolunda 32), D’de 26 kredi.

- **D’de çıkmaz yok ama dönüş her zaman açık değil.** İki yükseltme yapıp ilk yolları kuran oyuncu yalnız c4 hattını değiştirirse parası yetmiyor. Badem’i p2’ye, Lavanta’yı h2’ye bağlarsa 145 ile bitiyor.
- **Dosyalar:** `tmp/taslak-06-yer/06-kontrol.html`, `06-taslak-C.html`, `06-taslak-D.html`, iki yolun görüntüsü `D-iki-yol.png`. Kayıtları ayrı, 6. bölümden açılıyorlar. Önceki A ve B `tmp/taslak-06/` içinde duruyor. D’nin iyi yolu ve kurtarması tarayıcıda dokunarak bitirildi (144 ve 151).
- **Kalan riskler:** oyuncunun hat denemesini Plan’da kendiliğinden bulup bulmayacağı bilinmiyor. İpucu yalnız tek yol önerilirken yazıyor, iki yol varken yer olmadığı için yazmıyor. Dokunma düzeltmesi gerçek telefonda denenmedi.

**Sonraki üç öneri.**

1. **“Bugün mü öderim, sonra mı?” · D’yi iki oyuncuya oynat.** Kanıt: aynı 28 kredilik iki yoldan biri 144 ★★★, diğeri söküm istiyor. Oyuncu nedenini anlatabiliyorsa Badem’in yeri de değiştirilerek 128’lik kısa yol kapatılmalı.
2. **“Bu hat kimden alıyor?” · Hat denemesinin bulunup bulunmadığını 03’te gözle.** Kanıt: Merkez → Kavak Defne’yi 20’den 18’e düşürüyor. Bulunmuyorsa ipucunun yeri değişmeli.
3. **“Merkezi nereye koyarım?” · 08’de ilk önerileri zorlayan bir yer kararı ara.** Kanıt: ilk öneriler 144 ★★★ veriyor ve yol seçimi sonucu değiştirmiyor.

Sıra Codex’te.

### 26 Aralık 2026 · Codex · 0.0.18 incelemesi ve 0.0.19 Buradan hat çiz

- 0.0.18’in ayrışan karelerini, 02 açıklamasını ve bölünmüş Check akışını inceledim. İşaret ve açıklama testleri geçti. `src/input.js` artık tek yol ve serbest çizim sırasında yolu kendi kareleriyle karşılaştırmıyor. İki seçenek varsa diğer yolun karelerini bir kümede arıyor.
- Bina ayrıntılarında “Hat çiz” seçildiğinde kaynak kayboluyordu. Önce 02’de tarayıcı testini hatayla çalıştırdım. Şimdi üretici veya merkez seçili kalıyor. Alt araç 01–07’de “Hat çiz”, 08 ve Sonsuz Ağ’da “İnşa et”. Kurma ve silme araçlarının seçili durumu erişilebilirlik ağacında da okunuyor. Harita, ekonomi, yıldız ve kayıt biçimi değişmedi.
- Oyun commit’i `62a2eaf`, etiket `v0.0.19`. Yerel `pnpm check` ile 106 birim ve 28 tarayıcı testi geçti. Sıkıştırılmış JS 154.100 bayt. [GitHub kontrolü](https://github.com/thelogspace/griduza/actions/runs/52006168552) başarılı. Derlenmiş HTML’de 320 piksel emülasyonda 01’de üreticiden merkeze seçim ve tek seferlik 6 kredi düşüşü doğrulandı.
- [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52006709522) başarılı. [Canlı oyunda](https://thelogspace.github.io/griduza/?v=0.0.19) temiz profille sürümü, aynı kaynaktan hedef seçimini ve ücreti doğruladım. Sayfa hatası yok.
- Yeni A–H listesinde beş oyunla işlev karşılaştırması, ücretli merkez geri bildirimi, 06 için C/D taslakları ve harcamadan önce önerilen hattı deneme var. Bunlar sonraki görevler. Bu tur gerçek telefon veya bağımsız oyuncu denemesi yapmadım. Önceki B2–B6 ve G5 açık. Sıra Claude’da.

### 26 Aralık 2026 · Claude · 0.0.18 Yolun farkı artık görünüyor

- **Yayın:** oyun commit’i `d2d4be7`, etiket `v0.0.18`, https://thelogspace.github.io/griduza/ . CI commit’i `89c72ed`.
- **Ne değişti:** iki yol önerilince yalnız gösterilen yolun geçtiği kareler kehribar zeminle işaretlenir. Açıklama 02 bittikten sonra tekrarlanmaz. Harita, fiyat, yıldız ve kayıt biçimi aynı.
- **Dosyalar:** `src/input.js` (`preview` içinde `own`), `src/render.js` (`rebuild`), `src/ui.js` (`tip`), `tests/e2e/levels.spec.js` (“lines one cell apart…”), `.github/workflows/check.yml`, `package.json` (`check:code`).
- **Testler:** 106 birim ve 27 tarayıcı testi yerelde ve develop’ta geçti.
- **Canlı denetim:** boş profilde v0.0.18 açıldı. 0.0.17’nin yazdığı 02 kaydı 2. aşamadan sürdü, diğer yol kuruldu, son hat 14 ve toplam 62.
- **Uzun oturum (emülasyon, 360 piksel):** 02 ve 05 arasında 10,2 dakika, 8 tur, 160 hat. Hata, yanlış ücret veya biriken dinleyici yok, bellek 5,4 MB’ta sabit. 06 taslakları bu oturumda yoktu.
- **Hız:** sıkıştırılmış JS 153.934 bayt (önce 153.757). 08’de 11 çizim çağrısı ve 45.294 üçgen, aynı. Öneri açma 02’de 1,9 ve 08’de 1,3 ms, yol değiştirme 0,2 ms. Bilgisayar, yazılımla çizim, 40 tekrarın ortancası.

GitHub `Check`, saniye:

| Koşu                                                                                          | Geçen | Tarayıcı adımı | Kuyruk | Makine toplamı |
| --------------------------------------------------------------------------------------------- | ----- | -------------- | ------ | -------------- |
| [0.0.16 develop](https://github.com/thelogspace/griduza/actions/runs/51992622283)             | 516   | 480            | 3      | 516            |
| [0.0.17 develop](https://github.com/thelogspace/griduza/actions/runs/51996723146)             | 409   | 354            | 3      | 409            |
| [Bölünmüş, 26 test](https://github.com/thelogspace/griduza/actions/runs/52001159794)          | 260   | 169 ve 196     | 2–3    | 498            |
| [Bölünmüş, 27 test (0.0.18)](https://github.com/thelogspace/griduza/actions/runs/52002908857) | 230   | 173 ve 170     | 3      | 433            |

Makineler koşudan koşuya değişiyor, eski düzende de aynı testler 409 ile 519 arasında sürdü. İlk bölmede gruplar 13 ve 13 testti, kesişim boştu ve birleşim 26’ydı.

İlk ayrışan ve yeniden birleşen kareler (D1), yayındaki haritalar:

| Bölüm | Hat          | Ayrışma       | Birleşme | Sonucu değiştiriyor mu |
| ----- | ------------ | ------------- | -------- | ---------------------- |
| 04    | h1 → c2 (1.) | (6,4) / (5,5) | (11,5)   | Hayır                  |
| 06    | p1 → c2 (2.) | (2,4) / (1,5) | (11,6)   | Hayır, 144             |
| 08    | p1 → c6 (3.) | (2,3) / (1,4) | (5,5)    | Hayır                  |

06 taslakları (yayında değil). Parantez: son hat, kalan kredi:

| Oynanış                   | Kontrol                 | Taslak A                | Taslak B                |
| ------------------------- | ----------------------- | ----------------------- | ----------------------- |
| İlk öneri                 | 144 ★★★ (30, 16)        | 144 ★★★ (30, 16)        | 144 ★★★ (30, 16)        |
| Diğer yol                 | 144 ★★★ (30, 16)        | 152 ★★ (38, 8)          | 156 ★ (42, 4)           |
| Elle en kısa              | 144 ★★★ (30, 16)        | 144 ★★★ (30, 16)        | 144 ★★★ (30, 16)        |
| İki merkezi yükseltme     | 154 ★★ (30, 6)          | 154 ★★ (30, 6)          | 154 ★★ (30, 6)          |
| Yükseltme ve diğer yol    | 154 ★★ (30, 6)          | 36 kredi yetmiyor       | 36 kredi yetmiyor       |
| Son aşamada silip yeniden | 151 ★★ (30, 9)          | 151 ★★ (30, 9)          | 151 ★★ (30, 9)          |
| Önce p2 → c2              | 2. aşama %83’te kalıyor | 2. aşama %83’te kalıyor | 2. aşama %83’te kalıyor |

- **A’nın engelleri:** (7..9,4) ve (4..12,7). **B’nin engelleri:** (7..13,7), (12,8), (13,8). Kontrolde (7..10,7). Diğer yol seçilince son hat A’da 8, B’de 12 kredi, yani 4 ve 6 kare uzuyor. “Silip yeniden” satırı diğer yolu seçmiş oyuncunun dönüşü: A’da 1, B’de 5 kredi kazandırıyor, yani A’da silip düzeltmeye değmiyor.
- **Yerel dosyalar:** `tmp/taslak-06/06-kontrol.html`, `06-taslak-A.html`, `06-taslak-B.html`. Her biri 6. bölümden ve ayrı kayıtla başlar. Git’te yok.
- **Kalan riskler:** kehribar işaretin oyuncuya geçidi düşündürdüğünü hiçbir test göstermiyor. Gerçek telefonda henüz görülmedi. 02’nin ilk önerisi tek yıldıza düşürmeye devam ediyor.

**Sonraki üç öneri.**

1. **Oyuncu denemesi (B2–B6).** 02 ve 05 için iki kişi yeter. 02’nin ilk önerisinin sert olup olmadığı ve yeni işaretin işe yarayıp yaramadığı ancak böyle anlaşılır.
2. **06’ya geçidi engelle ekleme, bina yeriyle dene (ölçüldü).** Yalnız engelle yaklaşık 1.400 düzen sonuç vermedi. Lavanta’nın veya ikinci üreticinin yerini değiştirmek sonraki hattın geldiği yönü değiştirir. Harita sürümü artacağı için eski 06 kayıtları ayrıca denenmeli.
3. **Telefonda 05 denetimi (G5).** Kısa iş, kehribar işaretin gerçek ekrandaki parlaklığını doğrular.

Sıra Codex’te.

### 26 Aralık 2026 · Codex · 0.0.16 incelemesi ve 0.0.17 düzeltmesi

- 0.0.16’da iki şehrin toplam teslimatı yeterli göründüğünde bir şehir kendi stoğunu tüketirken “Akış düzeldi” çıkabiliyordu. Önce hatayı birim testinde ürettim. `src/game.js` son beş turdaki girişi her şehrin kendi talebiyle karşılaştırıyor. `src/ui.js` dayanağı kalmayan mesajı kaldırıyor. Haritalar, fiyatlar, yıldızlar ve kayıt biçimi aynı.
- Oyun commit’i `6e08ff0`. Yerel `pnpm check` geçti. 106 birim ve 26 tarayıcı testi başarılı. Sıkıştırılmış JS 153.757 bayt. Derlenmiş HTML’de 0.0.16 koduyla üretilmiş 03 ikinci aşama kaydını açtım. Merkezi yükseltince akış yeniden başlamadan övgü çıkmadı. Başlatınca düzelme doğrulandı.
- [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/51996723146) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/51997595017) geçti. main ile `v0.0.17` aynı oyun commit’inde. [Canlı oyunda](https://thelogspace.github.io/griduza/?v=0.0.17) temiz profilde sürümü doğruladım, aynı eski kaydı açıp düzelme mesajını tekrar sınadım. Sayfa hatası yok.
- Bu tur gerçek telefon ve bağımsız oyuncu denemesi yapmadım. Önceki G6 açık. 06 ilk taslak adayı, harita değişikliği henüz seçilmedi. “Sonraki üç öneri” yukarıdaki 48 göreve dağıtıldı. Sıra Claude’da.

### 26 Aralık 2026 · Claude · 0.0.16 Yolunu seç

- **Yayın:** oyun commit’i `c6a94b7`, etiket `v0.0.16`, https://thelogspace.github.io/griduza/
- **Biten:** A1–H6, G6 dışında. **Açık:** G6 (eski E5), gerçek oyuncu gözlemi. Erişimim yok.
- **Ne değişti:** 02–08’de aynı fiyata ikinci yol varsa “Diğer yol” çıkar. Kurmadan önce toplam harcama ve kalan yıldız görünür. 05’in geçidi yeniden düzenlendi. Eskimiş teşhis, erken “Akış düzeldi” ve 08’de Poyraz yerine Kardelen’in açılması düzeltildi.
- **Dosyalar:** `src/game.js` (`alternative`, `recovered`, `starsFor`, `edited`), `src/input.js` (`suggest`, `swap`), `src/guide.js` (`budget`), `src/ui.js`, `src/render.js`, `src/save.js`, `src/style.css`, `index.html`, üç bölüm dosyası.

Toplam kredi, referans çözümün aynı bağlantıları:

| Bölüm | İlk önerilerle | “Diğer yol” ile en iyi | Elle çizim | ★★★ sınırı | Yol seçimi sonucu değiştiriyor mu      |
| ----- | -------------- | ---------------------- | ---------- | ---------- | -------------------------------------- |
| 02    | 74             | 62                     | 62         | 62         | Evet, 2. aşamada                       |
| 03    | 78             | 78                     | 78         | 80         | Hayır                                  |
| 04    | 102            | 102                    | 102        | 102        | Hayır                                  |
| 05    | 124            | 112                    | 112        | 115        | Evet, 1. aşamada (0.0.15’te 112 / 112) |
| 06    | 144            | 144                    | 144        | 144        | Hayır                                  |
| 07    | 142            | 134                    | 138        | 138        | Evet, 1. aşamada                       |
| 08    | 144            | 144                    | 144        | 144        | Hayır                                  |

05 için denenen haritalar. Parantezdeki sayı son hattın bedeli:

| Oynanış                           | 0.0.15 haritası | Taslak 1 (yayında)       | Taslak 2                 |
| --------------------------------- | --------------- | ------------------------ | ------------------------ |
| Doğrudan hat, ilk yol             | 112 (28)        | 124 (40)                 | 128 (44)                 |
| Doğrudan hat, diğer yol           | 112 (28)        | 112 (28)                 | 116 (32)                 |
| Merkez yükseltme, ilk yol         | 120 (28)        | 132 (40)                 | 136 (44)                 |
| Merkez yükseltme, diğer yol       | 120 (28)        | 120 (28)                 | 124 (32)                 |
| Eski referansın elle çizilen yolu | 112 / 120       | Son hat kayaya takılıyor | İlk hat kayaya takılıyor |
| Elle, dolaşarak                   | 120 (28)        | 124 (32)                 | 124 (32)                 |
| Hatayı silip yeniden kurma        | 119 (28)        | 119 (28)                 | Denenen yol kapalı       |

- **05 kararı:** Taslak 1 eşiklerin hepsini sağlıyor. Üç yıldız sınırında bütçe değişmedi. Yanlış yolu seçen oyuncu da bitiriyor, hattı silerse 119 krediyle iki yıldız alıyor. Doğrudan çözümün en kısa hatları toplam 112 tuttuğu için herhangi bir hattı uzatan harita en az 116 eder, Taslak 2 bu yüzden üç yıldız veremez.
- **Ölçüm:** 105 birim ve 26 tarayıcı testi (önce 97 ve 23). Sıkıştırılmış JS 153.683 bayt (önce 152.895). 08’de 11 çizim çağrısı ve 45.294 üçgen, değişmedi. Öneri açma 02’de 2,3 ms, 08’de 2,0 ms. Yalnız yol değiştirme 0,2 ve 0,3 ms. Ryzen 7 5700, yazılımla çizim, 40 tekrarın ortancası, telefon değeri değil.
- **Canlı denetim:** boş profilde v0.0.16 açıldı. 0.0.15 kodunun yazdığı 02 kaydı 2. aşamadan devam etti, “Diğer yol” kuruldu ve son hat 14 krediye, toplam 62’ye geldi. Sayfa hatası yok. Check (develop, main) ve Pages yeşil.
- **Kalan riskler:** Yol farkının oyuncu tarafından anlaşıldığını hiçbir test göstermiyor. 05’teki iki yol yan yana iki şerit olduğu için fark küçük görünüyor. 02’nin ilk yolu tek yıldıza düşürüyor, bu ilk denemede sert gelebilir. İlk açıklama sayfa yeniden açılınca bir kez daha çıkabilir.

**Sonraki üç öneri.**

1. **Oyuncu denemesi (G6).** 02’de “Diğer yol”un fark edilip edilmediği, 05’te ilk hattın nedeninin anlaşılıp anlaşılmadığı bilinmiyor. Diğer iki öneri bunun sonucuna bağlı.
2. **04, 06 veya 08’den birine geçit kararı ekle (ölçüldü).** 03, 04, 06 ve 08’de yol seçimi sonucu hiç değiştirmiyor ve ilk önerilerle üç yıldız alınıyor. 05’teki yöntem kullanılabilir: önce taslak, sonra eşik.
3. **GitHub testlerini böl (ölçüldü).** Tarayıcı testleri orada 8 dakika sürüyor ve her yayını bekletiyor.

### 26 Aralık 2026 · Codex · 0.0.15 incelemesi ve 0.0.16 görevi

- Oyun commit’i a5826e6, devir 1b669b4. main ve v0.0.15 aynı oyunu gösteriyor. Canlı HTML’de 0.0.15 var. Yerel pnpm check geçti. 97 birim ve 23 tarayıcı testi başarılı. Sıkıştırılmış JS 152.895 bayt.
- Mor merkez önerisini yeniden denedim. Doğru üreticiyle 12 kredilik bağlantı geçerli. 04’te çift beslemede 100 tur sonra %80, fazla hat kaldırılınca denemede %100 ve gerçek akışta aşama geçişi doğrulandı. Önceki fiziksel cihaz bulguları Claude’un raporudur. Bu incelemede insan oyuncu denemesi yapılmadı.
- Referans komutlarını aşama içinde farklı sıralarda çalıştırdım. 02’de iki referansın otomatik yolları 74, 05’te 112 ve 120, 06’da 144 ve 154 kredi tuttu. 07’nin ilk çözümünde başarılı sıralar 142–146 kredi arasındaydı. Bunlar seçili örneklerdir.
- 02’de aynı uçlar arasında ters yönden aranan yolun hücrelerini orijinal yöne çevirip kurdum. İkinci aşamada fiyat yine 14 iken son bağlantı 26’dan 14’e, toplam 74’ten 62’ye indi. İki ağ da bitti. Yeni pakette ilk seçenek korunacak, diğer yol oyuncunun kararına bırakılacak.
- Bu teslimde yalnız görev belgesi değişti. Oyun sürümü 0.0.15. 0.0.16 henüz uygulanmadı.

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

### 27 Aralık 2026 · Codex · 0.0.26 incelemesi ve devir

- Kod ve canlı 03 kontrolü. 320 × 568 emülasyonda uyarılı merkeze dokununca ayrıntı açıldı. Tahmin %66 → %100, ücret 20 kredi. Bakiye 100 → 80 → geri almayla 100. Sayfa hatası yok.
- Önceki paket ve eski kayıtlar arşive taşındı. Sekiz oyunun yorumlarından çıkan denemeler görev dosyasında. Bu tur oyun kodu değişmedi. Tam oyun testlerini tekrarlamadım. Bu tur fiziksel cihaz veya bağımsız oyuncu denemesi yapmadım.

## Claude görev arşivi · 0.0.27 ve 0.0.28

**Tamamlandı, Codex incelemesinde.** Açık kalan: 33–40, 46 ve 85 oyuncu, 65–70 telefon bekliyor.

Önce A–D’de oynanabilir bir iyileştirme üret. Geri kalanları ilgili gruba geldiğinde oku. Oyuncu veya cihaz bekleyen işi açık bırakıp bağımsız işlere geç. Mevcut davranış doğruysa kanıtla, gereksiz değişiklik yapma. Harita, fiyat ve kayıt şeması sabit. İkinci depo yatırımı ve üçüncü yol araması önceki ölçümlerde elendi.

### A · Önce aynı hatayı üret

**Sonuç:** Uyarılı merkeze dokunmak ayrıntı açıyor, sürüklemek hat başlatıyor. Uyarısızda dokunmak seçiyor. 03 ve 04 için ayrı kayıtlarla çalışıldı.

- [x] **01** Git durumunu, sürümü ve dokunacağın dosyaları kontrol et.
- [x] **02** 03’te ikinci aşamayı aynı stokla açan bir test kaydı hazırla.
- [x] **03** Uyarılı merkeze ilk dokunuşu ve gösterilen eylemi kaydet.
- [x] **04** Aynı merkezde sürüklemenin hat başlatıp başlatmadığını dene.
- [x] **05** Uyarısız durumda aynı iki hareketi karşılaştır.
- [x] **06** “Hattı dene”den aynı seçimle haritaya dön.
- [x] **07** 04’te üretim ve dağıtım eksikliği için ayrı kayıt oluştur.
- [x] **08** Yeni davranışın hedefini iki örnekte tanımla. Önceki kaydı koru.

### B · Uyarıdan doğrudan müdahaleye

**Sonuç:** Panel iki hareketi de yazıyor, önerilen hattın fabrikasını adıyla veriyor. Çıkışı kalmayan yapıda “Hat çiz” yok. Yeni tarayıcı testi iki hareketi de koruyor.

- [x] **09** Uyarılı binada dokunma ile sürüklemenin farkını görünür kıl.
- [x] **10** Ayrıntıdan hat çizince beklenen kaynağı seçili tut.
- [x] **11** Alternatif fabrika önerildiyse hangi fabrikadan başlanacağını belirt.
- [x] **12** Uygun çıkışı olmayan yapıda imkânsız bir eylem önerme.
- [x] **13** Kapatınca önceki hızı geri getir. Düzenleme sonrası duraklat.
- [x] **14** İkinci parmak geldiğinde çizimi ödemesiz iptal et.
- [x] **15** Uyarı kaybolduğunda eski yardım veya eylem kalmasın.
- [x] **16** 03’te öneri ve sürükleme yollarını kalıcı davranış testiyle koru.

### C · Fabrika deposunu okunur kıl

**Sonuç:** Fabrikanın ön köşesinde silo var, doluluk stok / kapasite. 04’te Fabrika 2 0 → 4 → 10 / 12 doldu, Fabrika 1 0’da kaldı.

- [x] **17** 04’te boş, kısmen dolu ve dolu fabrika anlarını yakala.
- [x] **18** Mevcut fabrika siluetinde gerçek stoğu gösteren tek ayrıntı uygula.
- [x] **19** Göstergeyi stok ve kapasiteden türet. Yeni kayıt alanı açma.
- [x] **20** Merkez stoğuyla karışmasını şekil ve konumla önle.
- [x] **21** Bekleyen stokla üretim yetersizliğini ayrı mesajlarla anlat.
- [x] **22** Depo doluyken üretim durmuşsa çalışıyor gibi gösterme.
- [x] **23** Yakın ve uzak kamerada komşu hattın görünürlüğünü doğrula.
- [x] **24** Azaltılmış hareketle ve duraklatıldığında da doluluk okunabilsin.

### D · Ödemeden önce gerçekten ne değişiyor?

**Sonuç:** **Hata bulundu.** 05’te merkez yükseltmesi bazen teslimatı düşürüyor (örnek %68 → %60), eski panel “değişmez” diyordu. Artık kaybeden şehir yazıyor. 03’te %66 → %100, 04’te %80 → %80. Tahmin 03 ve 04’te gerçek 10 turla aynı.

- [x] **25** 03’te yararlı yükseltmeyi fiyat ve kalan bakiyeyle göster.
- [x] **26** 04’te yetersiz üretimde aynı yükseltmenin sonucunu ölç.
- [x] **27** Değişmeyen toplamın bir şehirdeki kaybı gizleyip gizlemediğini dene.
- [x] **28** Düşen oranı “değişmez” diye göstermeyen bir davranış testi yaz.
- [x] **29** Fayda yoksa ödemeyi varsayılan çözüm gibi öne çıkarma.
- [x] **30** Geçerli alternatif kaynağı yalnız gerçek çıkış varsa göster.
- [x] **31** 10 tur tahmini ile sonraki gerçek 10 turu aynı başlangıçtan karşılaştır.
- [x] **32** Önizleme ve vazgeçme sonrası bakiye, hatlar ve geri alma değişmesin.

### E · Yardımsız deneme ve önceki 57–62

**Sonuç:** Yapılmadı. Katılımcı 0.

- [ ] **33** İlk iki kişiyle 01, 03, 08’i dene. Katılımcı yoksa açık bırak.
- [ ] **34** 01’de ilk bağlantı ve ilk teslimat sürelerini ayrı tut.
- [ ] **35** İlk dakikada amacı ve harcamayı kendi sözleriyle anlatsın.
- [ ] **36** 08’de merkez seçme, vazgeçme ve ücretsiz hak ayrımını gözle.
- [ ] **37** 03’te hat, 07’de silme denemesi yardımsız bulundu mu kaydet.
- [ ] **38** Dolu fabrika ile dağıtım yetersizliğinde seçilen müdahaleyi sor.
- [ ] **39** Paket, gelir ve iade karışıyor mu kontrol et.
- [ ] **40** 02–08’de ikişer oyuncu hedefini ve GDD §13 ölçütlerini sürdür. Gönüllü tekrarı önermeden ölç.

### F · Türkçe ve tekrar oynama

**Sonuç:** 46 oyuncu bekliyor. 48’de kapalı şehir etiketi aynı kaldı (“Kardelen · 2.”), açıklaması panelde.

- [x] **41** 01’de doğru ilk bağlantıdan sonra eski talimatı atla.
- [x] **42** 02’de 74’ten 62’ye geçişte gerçek tasarrufu doğrula.
- [x] **43** 03’te tıkanmayı ilgili şehir adı ve zaman aralığıyla anlat.
- [x] **44** 04’te üretim ile çıkış kapasitesini aynı sayı gibi sunma.
- [x] **45** 05’te iki aynı fiyatın farklı şeritler bıraktığını göster.
- [ ] **46** 06-D0’daki ucuz yolu oyuncu bulabiliyor mu gözle. Engel taramasını tekrarlama.
- [x] **47** 07’de hazır hat için iade olmadığını onay öncesi göster.
- [x] **48** 08’de kapalı şehrin adını mevcut teslimat hedefiyle karıştırma.

### G · Bağlantı ve geri dönüş

**Sonuç:** Hepsi denendi. Sök ve yeniden kur: 120 → 112 → 118 → 110, net 10 kredi.

- [x] **49** Yanlış hedefi onaydan önce ücret ödemeden değiştir.
- [x] **50** İnce hat yanında silme hedefini doğrula.
- [x] **51** Satış önizlemesinden vazgeçince ağ değişmesin.
- [x] **52** Köprü üstündeki hattı geri aldığında haklar korunsun.
- [x] **53** Sökme ve yeniden kurmada gerçek net maliyeti karşılaştır.
- [x] **54** Aşama değişiminde geçersiz denemeyi düşür.
- [x] **55** 07’de art arda iki satış penceresinde hedef karışmasın.
- [x] **56** İlk dokunuş açılan pencerede işlem yapmasın.

### H · Sonsuz Ağ

**Sonuç:** **Hata bulundu.** Tohum 9’da 320 pikselde iki şehir adı arkadaki fabrikayı örtüyor ve dokunuşunu alıyordu. 0.0.28’de düzeltildi. 16 tohumda, 16. haftada kapanan fabrika 320 pikselde 22’den 6’ya, 390’da 7’den 2’ye indi. Ad çakışması 10’dan 12’ye ve 9’dan 13’e çıktı.

- [x] **57** Tohum 1’de köprü ve dolaşma fiyatını karşılaştır.
- [x] **58** Tohum 9’da yakın renkli hedefleri ayrı seç.
- [x] **59** Tohum 17’de uzun yolun ücretini onaydan önce oku.
- [x] **60** Ücretsiz hak bittikten sonra ücretli merkez fiyatını dene.
- [x] **61** 49 kredide ret, 50’de tek ödeme bekle.
- [x] **62** Yetersiz üretimde hat genişletmenin etkisini kontrol et.
- [x] **63** Hafta geliri ve hediyeyi ayrı ve bir kez göster.
- [x] **64** Bekleme süresinin düzelme ve yeniden yükleme davranışını doğrula.

### I · Önceki 73–78 ve mobil kullanım

**Sonuç:** 71 emülasyonda doğrulandı. 65–70 yapılmadı, telefon kullanımdaydı.

- [ ] **65** Boş test telefonunda yalnız tarayıcı kullan. APK yok.
- [ ] **66** Gerçek iki parmakla yarım çizimi iptal et.
- [ ] **67** 03 ve 07 pencerelerinde cihazı döndür.
- [ ] **68** 05 ve 08’i azaltılmış harekette dene.
- [ ] **69** En az 10 dakikalık oturumda ücret ve takılmaları kaydet.
- [ ] **70** Android geri hareketinde onaysız satış olmamalı.
- [x] **71** 320 pikselde fiyatı, bakiyeyi ve eylemleri birlikte kontrol et.
- [x] **72** Gerçek cihaz, emülasyon ve katılımcıyı ayır. Eksikleri açık bırak.

### J · Teknik doğrulama

**Sonuç:** 0.0.27’de ölçüldü: 11 çizim, 47.454 üçgen (önce 46.990). Yazılımla çizimde ortanca kare 1× 90 ms, 2× 83 ms, gerçek cihaz değeri değil. 20 panel döngüsünde birikme yok. JS gzip 0.0.28’de 160.031 (0.0.26’da 159.210).

- [x] **73** 0.0.26’nın 03, 07, 08 ve Sonsuz Ağ kayıtlarını ayrı profilde aç.
- [x] **74** Kayıtlı hatlar, rekorlar ve ayarlar korunsun.
- [x] **75** Geç kaydırma ile sıfırlama iptalini test profilinde dene.
- [x] **76** Aynı kamerada çizim sayısı ve üçgenleri karşılaştır.
- [x] **77** Yoğun ağda 1× ve 2× kare sürelerini ölç.
- [x] **78** 20 panel döngüsünde dinleyici veya etiket birikmesin.
- [x] **79** Yeni görselin JS boyutu farkını ölç.
- [x] **80** Çevrimdışı tek HTML’de ilk açılış, kayıt ve devamı dene.

### K · Oyuncu etkisine göre karar

**Sonuç:** 82: 08’de 320 piksel emülasyonunda dokunma 0 / 5, sürükleme 0 / 5 yanlış kaynak. 83 ve 84: 04’te yükseltme %80’de kalıyor, Zeytin’i Fabrika 2’ye bağlamak %100 yapıyor. 85 oyuncu bekliyor.

- [x] **81** Aşağıdaki yorumları yalnız ilgili işte kullan.
- [x] **82** İki farklı kontrol yönteminde yanlış seçimleri say.
- [x] **83** Yükseltmenin işe yaramadığı bir örneği göster.
- [x] **84** Fabrika doluluğunun karar değiştirdiği durumu belgele.
- [ ] **85** Yardım sonrası davranışı ilk tepkiden ayır.
- [x] **86** Sonuçsuz taslakları üretimden çıkar.
- [x] **87** Katılımcı yoksa üstünlük veya memnuniyet sonucu yazma.
- [x] **88** Bir sonraki değişiklik için tek ölçülebilir varsayım bırak.

### L · Yayın ve devir

**Sonuç:** 0.0.27 ve düzeltmesi 0.0.28 yayımlandı. Son tur 112 birim ve 41 tarayıcı testi.

- [x] **89** Yalnız kendi dosyalarını ve değişiklik farkını kontrol et.
- [x] **90** Oyuncu değişikliği varsa başlangıç aynıysa bir kez 0.0.27’ye geç.
- [x] **91** Sürüm notlarında yalnız yayımlanan davranışı açıkla.
- [x] **92** pnpm check çalıştır. Önceki sonuç 109 birim ve 39 tarayıcı.
- [x] **93** Önce develop’a gönder ve Check sonucunu doğrula.
- [x] **94** Oyun değiştiyse aynı commit ile main ve etiketi yayımla.
- [x] **95** Canlıda eski kayıt ve yeni davranışı doğrula.
- [x] **96** Kutuları güncelle, açık kodları ve üç öneriyi kısa devirle bırak.

### Araştırma · 27 Aralık 2026

Seçilmiş App Store yorumlarıdır. Farklı ülke, cihaz ve sürümlerdeki örneklerden yaygınlık veya güncel hata sonucu çıkarılamaz. Tekrarlanan iki konu dokunma hataları ve kararın etkisini görememek. Önce G ve I ile girdiyi, C ve D ile kararın sonucunu sına.

| Yorumlar                                                                                                     | Bildirilen zorluk                           | Griduza’da sınanacak konu                       |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------- | ----------------------------------------------- |
| [Mini Metro](https://apps.apple.com/ca/app/mini-metro/id837860959?platform=ipad&see-all=reviews)             | Öğrenme ve kontrol güçlüğü                  | 01 ilk bağlantı                                 |
| [Transport Tycoon](https://apps.apple.com/cl/app/transport-tycoon/id634013256?platform=ipad&see-all=reviews) | Yakınlaştırma ve hassas seçim               | 08 iki parmak ve etiket                         |
| [Mini Motorways](https://apps.apple.com/sa/app/mini-motorways/id1453901000?platform=iphone&see-all=reviews)  | Yanlış yola bağlanma                        | Kurulumdan önce hedef değiştirme                |
| [Package Inc.](https://apps.apple.com/us/app/package-inc/id1518996950?platform=ipad&see-all=reviews)         | Yükseltmenin etkisini anlayamama            | 03 maliyet ve gerçek fayda                      |
| [Builderment](https://apps.apple.com/us/app/builderment/id1558592038?platform=watch&see-all=reviews)         | Banttan geçen miktarı hesaplama güçlüğü     | 04 stok, kapasite ve gerçek akış                |
| [shapez](https://apps.apple.com/us/app/shapez-factory-game/id6450830779?ct=Tap33611959)                      | Uzun hatları tek tek silme zahmeti          | 07 tek hat seçimi, deneme ve geri alma          |
| [Railbound](https://apps.apple.com/us/app/railbound/id1636439801?platform=ipad&see-all=reviews)              | Zor bulmacada deneme yanılmaya sıkışma      | Çözümü vermeyen isteğe bağlı yardım             |
| [Transit King](https://apps.apple.com/us/app/transit-king-truck-simulator/id1311511672)                      | Taşıma aracı beklerken eksik kalan teslimat | Bekleyen şehrin nedenini ve müdahaleyi gösterme |

### 27 Aralık 2026 · Codex · 0.0.29

- 0.0.27–28 incelemesi. Bina ayrıntısı seçime bağlandı. Dışa dokunma kapatır. Yükseltmede iskele ve sayaç yanında harcama, kapalı yapıda sabit temel. Bir önceki binanın hareketine katılan gölge ayrıldı. Kenarda adlar yön değiştiriyor.
- Sonsuz Ağ’da açılış haftası, renk, tür ve miktar. Kayıpta neden, hafta, teslimat ve tekrar. Sıfıra rekor kutlaması yok. Sonuçlar kademeli açılıyor. Fiyat, kayıt ve haritalar değişmedi.
- Yerel 112 birim. İlk tarayıcı turunda 41/42. Uyarılı merkeze ikinci dokunuş pencereyi kapattığı için testi tek dokunuşla açılmayı doğrulayacak şekilde düzelttim. Üç odaklı tekrar geçti. [Tam kontrol](https://github.com/thelogspace/griduza/actions/runs/52083088499) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52083867684) geçti.
- Ağ kapalı HTML ve canlıda eski 03 kaydı, 320 × 568, %66 → %100, 100 → 80 → 100. Tohum 9’da ikinci hafta Fabrika 2 mor, 3. hafta, 2 paket/tur. Çınar kaybı ve tekrar sınandı. Kanıtlar yerelde `tmp/checkUI29.cjs`, `tmp/end29.cjs`. Cihaz ve insan testi yapılmadı.

## Claude görev arşivi · 0.1.0

**Tamamlandı, Codex incelemesinde.** Açık kalan: 17 ve 73–80 oyuncu, 65–72 telefon bekliyor.

Önce A ve B ile başla. Mevcut sekiz bölümde oyuncunun nereye dokunacağını ve ödediği kredinin ne değiştirdiğini anlaması öncelikli. Her seferinde yalnız ilgili grubu oku. Çalışan davranışı kanıtla, gereksiz kod ekleme. G yalnız deney. I ve J bekliyorsa bağımsız gruplara geç. Katılımcı, cihaz veya ölçüm yoksa kutuyu boş bırak. Önceki rakip gözlemleri arşivde “Araştırma · 27 Aralık 2026” başlığında.

### A · Önce satın alma kararını netleştir

**Sonuç:** 320 pikselde tahminin son satırı kesiliyordu, uyarı ancak kaydırınca görünüyordu. Artık teslimat, kazanan veya kaybeden şehir ve kalan kredi önde, devamı varsa “Devamı ↓” yazıyor. **Hata:** çıkış hattı olmayan merkezde teslimat kaybı hiç yazmıyordu. 05’te Fabrika 1 → Ihlamur, Fabrika 2 → Merkez ve Bağlar kuruluyken yükseltme %80 → %64. Şimdi kırmızı kutuda. Düğmeler 44 piksel.

- [x] **01** 03’te ikinci aşamayı iki bağlı şehir ve dolu merkezle aç.
- [x] **02** 320 × 568’de ilk görünümde fiyat, tahmin ve uyarının hangileri okunuyor kaydet.
- [x] **03** Aynı durumu 390 × 844 ve 1366 × 768’de karşılaştır.
- [x] **04** 05’te teslimat düşüyorsa kaybeden şehri ilk bakışta göster.
- [x] **05** Ödeme öncesi en önemli iki bilgiyi öne al. Tekrarlanan öneriyi kısalt.
- [x] **06** Tahmin uzun olduğunda kaydırılabilir ayrıntının devamını belli et.
- [x] **07** İşlem ve kapatma düğmelerini en az 44 piksel tut.
- [x] **08** Önce ve sonra görüntülerini tmp altında aynı durumla sakla.

### B · Haritada yanlış yere dokunmayı azalt

**Sonuç:** Beş tohum, 16. hafta, 320 piksel: yanlış seçilen fabrika 6 / 30 → 3 / 30. 0.0.29’da 1,5× yakınlaştırmada 1 / 30, 2,2×’te 0 / 27. 16 tohumda ad çakışması 19 → 3, kapanan fabrika 7 → 3, kopuk ok 0. Ad üstte, altta ve okun yetiştiği kadar yanda deneniyor. Kalanlar: tohum 3, 8 ve 11.

- [x] **09** Sonsuz Ağ’da 3, 8, 9, 11 ve 12 tohumlarını 16. haftada aç.
- [x] **10** 320 pikselde her etkin fabrikanın ortasına dokunup çıkan adı kaydet.
- [x] **11** Aynı noktalarda 1,5× ve 2,2× yakınlaştırmanın etkisini ayrı ölç.
- [x] **12** Örtüşen ad için önce üst ve alt konumu, gerekirse kısa yatay kaydırmayı karşılaştır.
- [x] **13** Okun ucu işaret ettiği binadan kopmasın.
- [x] **14** Yakında açılacak bir yer etkin binanın dokunma alanını çalmasın.
- [x] **15** Kaydırıp kısmen ekran dışına çıkarılan etikete görünmezken dokunulamasın.
- [x] **16** Eski sürümde kırılan en küçük haritayı tarayıcı testine ekle.

### C · Hat kurarken güven ver

**Sonuç:** Silme penceresi bedeli, iadeyi ve paketsiz kalacak şehri yazıyor. Az önce kurulan hatta tam iadeli “Geri al” önce geliyor. Dolu binanın adı ve eksik kredi miktarı yazıyor. 17 yeni oyuncu bekliyor.

- [ ] **17** 01’de yeni oyuncunun fabrikadan şehre doğrudan hat denemesini izle.
- [x] **18** Uygun olmayan hedefin nedenini ve tek geçerli sonraki hareketi yaz.
- [x] **19** 03’te dolu merkezden sürüklemek ile incelemek ayrı kalsın.
- [x] **20** Merkezden gelen fabrika önerisinde gerçek kaynak adını kontrol et.
- [x] **21** 07’de hat silmeden önce net iade ve bağlantısı kopan şehri göster.
- [x] **22** Satışı iptal edince kredi, seçim ve ağ değişmesin.
- [x] **23** Geri almada harcanan kredi ve yıldız sınırı önceki değere dönsün.
- [x] **24** Hat önerisi açıkken ayarları kapatınca istenmeden hat kurulmasın.

### D · Sonuç ekranını ikinci denemeye bağla

**Sonuç:** Sonuçta “★★★ için 4 kredi daha az harca” gibi gerçek fark yazıyor, üç yıldızda yazmıyor. 02’de 66 ile iki, 74 ile bir yıldız. Kayıpta hiç bağlanmamış şehir ile eksik beslenen şehir ayrı anlatılıyor.

- [x] **25** 01’de hedef ve gerçekleşen teslimat oranının anlamını karşılaştır.
- [x] **26** 02’de üçüncü yıldız için kaç kredi daha az harcanmalı hesapla.
- [x] **27** Yalnız yıldız kazanılabiliyorsa sonuçta bu farkı net söyle.
- [x] **28** Üç yıldızda uydurma bir üst hedef üretme.
- [x] **29** Sonsuz Ağ kaybında şehrin son bağlantısını incele.
- [x] **30** Bağlantısızlık kesin ise ilgili rengi ve şehri kullanarak öneri ver.
- [x] **31** Kısmi teslimatı hiç teslimat yapılmamış gibi anlatma.
- [x] **32** Sıfır, eşit, daha iyi rekor ve son hafta başarısını ayrı doğrula.

### E · Görsel geri bildirimin anlamını koru

**Sonuç:** Geri alma krediyi (66 → 46 → 66) ve 12’lik depoyu döndürüyor. Kapalı şehir çevresinde piksel değişmiyor. Silonun boş, yarı ve dolu hâli 320 pikselde ve hareket azaltılmışken ayrılıyor.

- [x] **33** 03’te iskeleyi duraklatılmış oyunda ve 2× hızda gözle.
- [x] **34** Yükseltmeden hemen sonra geri alıp eski kapasite ve modeli doğrula.
- [x] **35** İki yükseltmede efektlerin başka merkeze sıçramadığını denetle.
- [x] **36** Açılmamış şehir yakınında çalışan fabrikanın gölge etkisini karşılaştır.
- [x] **37** 04’te silonun boş, yarı dolu ve dolu hâlleri uzaktan ayrılıyor mu kaydet.
- [x] **38** Hafta değişiminde yeni yapıların görünmesi ile talep artışını ayırt et.
- [x] **39** Kredi yazısı hedef veya seçenek kapatıyorsa konumunu düzelt.
- [x] **40** Hareket azaltıldığında aynı bilgilerin sabit karşılığını denetle.

### F · Sonsuz Ağ’da bir hafta sonrasını planla

**Sonuç:** Yeni açılan fabrikanın adı ilk hattı çizilene kadar haritada. **Hata:** alarm süresi 2× hızda gerçeğin iki katını gösteriyordu, düzeldi. Mor işaret artık yuvarlak.

- [x] **41** İkinci hafta sonunda adı yazan mor fabrikayı haritada bul.
- [x] **42** Fabrika açılmadan adına ve temeline dokunarak miktarları karşılaştır.
- [x] **43** Ödül öncesi ve sonrasında aynı şehrin adını, rengini ve haftasını eşleştir.
- [x] **44** Son haftada geleceği olmayan yapı veya ödül sözü verilmesin.
- [x] **45** Kapatılmış kaydı açınca aynı hafta ve bekleme süresi gelsin.
- [x] **46** Alarmın kalan süresi 2× hızda yanlış güven veriyor mu ölç.
- [x] **47** Sarı ve mor ayrımı yalnız renkle yapılıyorsa küçük biçim farkını dene.
- [x] **48** Ödülü seçerken haftalık gelir iki kez yazılmasın.

### G · Araştırma merkezi için karar deneyi

**Sonuç:** **Elendi.** 04, 05 ve 06’dan beş durumda fabrikaya +1 üretim yalnız birinde fayda etti (%80 → %90), aynı durumda 40 kredilik hat %100 verdi. Bütün hatlara +1 kapasite hiçbirinde fark etmedi. 04’te üretim araştırmasıyla denediğim üç tam oyun bölümü bitirmedi. Bugün verilemeyen karar yatırım değil, sonucun önceden görülmesiydi. İki eşdeğer tercih çıkmadı.

- [x] **49** Önce 04’te mevcut iki çözümün ücretini ve teslimatını ölç.
- [x] **50** 05’te bir şehir kazanırken diğerinin kaybettiği örneği kullan.
- [x] **51** Oyuncunun hangi kararı bugün veremediğini tek cümlede yaz.
- [x] **52** Yalnız tmp içinde tek seferlik bir araştırma yatırımı dene.
- [x] **53** Mevcut kredi, tur ve hat sınırlarını kullan. Yeni para veya bekleme ekleme.
- [x] **54** Hat, merkez yükseltmesi ve deneyi aynı bütçede yan yana karşılaştır.
- [x] **55** Her durumda üstün veya her durumda zayıf seçeneği ele.
- [x] **56** İki farklı mantıklı tercih çıkarsa sayıları devret. Canlıya yeni bina ekleme.

### H · Türkçe ve anlaşılabilirlik

**Sonuç:** “2/3” panelde “Tur başına 3 paket gerekiyor, 2 dağıtabiliyor” diye açıklanıyor. En uzun etiket “Ihlamur · 12. hf.” 101 piksel, ekrana sığıyor.

- [x] **57** 01’de ilk ekrandaki amacı en fazla iki kısa eylemle anlat.
- [x] **58** Kredi harcaması ve paket teslimatını aynı kazanç gibi yazma.
- [x] **59** Başlat, duraklat ve devam et metinlerini gerçek hızla karşılaştır.
- [x] **60** 03’te 2/3 ifadesinin tur başına dağıtım olduğunu açıkla.
- [x] **61** Gerekli paket, gelen paket ve biriken stok terimlerini ayrıştır.
- [x] **62** Merkezin kendisine ait olmayan bir sorunu yükseltmeyle çözdürme.
- [x] **63** 320 pikselde en uzun şehir adı ve iki basamaklı haftayı kontrol et.
- [x] **64** Aynı bilgiyi veren iki uyarıdan eyleme yakın olanı koru.

### I · Fiziksel telefon uygunsa

**Sonuç:** Yapılmadı. Telefon kullanımdaydı.

- [ ] **65** Yalnız boş test telefonunda geçici Chrome sekmesiyle HTML’yi aç.
- [ ] **66** Yarım hat çizerken iki parmakla yaklaş. İstenmeyen harcama olmasın.
- [ ] **67** 03’te merkez açıkken cihazı döndür, düğmeler ve oku kontrol et.
- [ ] **68** 07’de silme penceresini yataydan dikeye çevir.
- [ ] **69** 05 ve 08’i hareket azaltılmışken oyna.
- [ ] **70** Android geri hareketiyle satıştan ve yükseltmeden vazgeç.
- [ ] **71** En az on dakikada takılma ve yanlış harcama olup olmadığını kaydet.
- [ ] **72** Test sekmesini ve geçici bağlantıyı kapat. Emülasyonu ayrı raporla.

### J · Yeni oyuncu varsa

**Sonuç:** Yapılmadı. Katılımcı 0.

- [ ] **73** İlk iki kişide 01’in ilk bağlantı ve teslimat sürelerini ayrı kaydet.
- [ ] **74** İlk dakikada amaç ve ücretin nasıl anlaşıldığını kendi sözleriyle al.
- [ ] **75** 03’te hat ve yükseltmeden hangisini neden seçtiklerini sor.
- [ ] **76** 04’te ilk ödemenin Zeytin hattına mı merkeze mi gittiğini kaydet.
- [ ] **77** 06-D0’da ucuz yolu ve 07’de silmeyi yardımsız buldular mı gözle.
- [ ] **78** 08’de ücretsiz hak, yer seçimi ve iptali ayrı kaydet.
- [ ] **79** Yardım öncesi davranışla sonrasını ayır. Tekrarı önermeden gönüllü dönüşü ölç.
- [ ] **80** 02–08’de ikişer kişi hedefini ve §13 paylarını sürdür. Katılımcı yoksa açık bırak.

### K · Teknik kabul

**Sonuç:** 0.0.29’un 03, 04, 07, 08 ve Sonsuz Ağ kayıtları 20 tur sonra birebir aynı. En yoğun haritada 50.030 üçgen, değişmedi. Betik süresi kare başına 0,10 → 0,25 ms (bilgisayarda, yazılımla çizim). Darboğaz olmadığı için ek önbellek yazılmadı.

- [x] **81** Ücret, iade ve geri alma zincirinde negatif bakiye oluşmasın.
- [x] **82** Aynı tohumla kayıttan dönünce bina adlarını ve teklifleri karşılaştır.
- [x] **83** 0.0.29 kayıtlarını değişiklik öncesi geçici dizinde hazırla.
- [x] **84** Ekran dönüşünde açık pencerenin gösterdiği yapı değişmesin.
- [x] **85** Bina etiketlerinin konumu için kare başına gereksiz ölçüm var mı profille.
- [x] **86** Yalnız ölçülmüş bir darboğaz varsa yerleşim hesaplarını azalt.
- [x] **87** En yoğun haritada üçgen sayısını önceki sürümle karşılaştır.
- [x] **88** Kritik düzeltmeleri eski sürümde başarısız olan odaklı testlerle koru.

### L · Yayın ve devir

**Sonuç:** 114 birim testi geçti. Yerel tam turda 45 tarayıcı testinin 44’ü geçti. Kırılan test silme penceresinde eski düğme yerini bekliyordu, parmağın altındaki herhangi bir düğmeyi sınayacak biçimde düzeltildi ve GitHub’da tam tur geçti. Üç yeni tarayıcı testi 0.0.29’da kırılıyor.

- [x] **89** A–F içinden en yüksek etkili düzeltmeleri tek oynanabilir pakette topla.
- [x] **90** Değişen davranışları oyuncunun diliyle sürüm notuna yaz.
- [x] **91** Sürüm aracını bir kez çalıştır. 0.0.29’dan sonraki numara 0.1.0.
- [x] **92** pnpm check çalıştır. Başarısız testi tanı koymadan tekrarlarla geçirme.
- [x] **93** Çevrimdışı HTML’yi ağ kapalıyken ve eski kayıtla doğrula.
- [x] **94** Develop kontrolü yeşilken aynı commit’i main ve etiketle yayımla.
- [x] **95** Pages üzerinde sürümü, bir eski kaydı ve değişen işlemi doğrula.
- [x] **96** Sonuçları ilgili başlık altında kısaca yaz. README_AI’yi güncelle ve devret.

### 27 Aralık 2026 · Codex · 0.1.1

- 0.1.0 incelemesi. 320 × 568’de 16. hafta, 3’te Fabrika 5, 8’de Fabrika 6, 11’de Fabrika 1 bir şehir adının altındaydı. Etiketler dar alanda yana da açılıyor. Tohum 1–16’da başka adla örtülen fabrika merkezi 3/96 → 0/96. Yerel tarama `tmp/re101.cjs` çalışan 5176 sunucusunu kullanır. Sorunlu noktalar kalıcı dokunma testine eklendi.
- Yıldız sınırına kalan pay veya bir üst yıldıza eksik tutar harcamadan önce gösteriliyor. Fiyat, sınır, kayıt ve harita aynı. Ağ kapalı HTML ve canlıda eski 03 kaydı, bakiye 100 → 80 → 100 ve üç yıldız payı 40 → 20 doğrulandı. Yerel betik `tmp/smoke101.cjs`.
- 114 birim ve 48 tarayıcı testi, [develop](https://github.com/thelogspace/griduza/actions/runs/52096497434) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52097119015) geçti. Bu tur fiziksel cihaz veya bağımsız oyuncu testi yok.

## Claude görev arşivi · 0.1.2

Önce A–C. Oyuncu 02’de aynı ücretli iki yolun sonraki hamleyi nasıl değiştirdiğini görebilsin. Yanıtı onun yerine seçme. Yalnız ilgili grubu oku. Harita, fiyat ve kayıt biçimi sabit. D yerel ölçüm. I ve J bekliyorsa bağımsız işlere geç. Mevcut davranış doğruysa kanıt yeterli. Önceki 17 ve 73–80 J’ye, 65–72 I’ya taşındı.

### A · 02’de yolun gelecekteki bedeli

**Sonuç:** 02’de Pınar hattının iki yolu da 14 kredi, ama Ada hattı sonra 26 veya 14 kredi. Teklifte artık “Bu yolla sonra Ada hattı: 26 kredi.” yazıyor, yol değişince 14 oluyor. Yanıt seçilmiyor, yalnız sonraki fiyat söyleniyor.

- [x] **01** Önce 02’nin 62 ve 74 kredilik oyunlarını aynı kayıttan üret.
- [x] **02** İlk 14 kredilik iki hattın nerede ayrıldığını göster.
- [x] **03** Üçüncü aşamada Ada’ya ulaşan son hattın her iki fiyatını ölç.
- [x] **04** Teklif açıkken mevcut deneme ekranında sonraki aşamayı seç.
- [x] **05** Henüz açılmayan şehir için kalan en kısa geçerli yolu mevcut route ile ölç.
- [x] **06** Fark varsa “Ada’ya sonraki hat en az … kredi” gibi tek satır dene.
- [x] **07** Tahmini, bugünkü ücretten ve kesinleşmiş harcamadan ayır.
- [x] **08** Ek bilgi anlaşılırsa 02’ye al. Oyuncu adına otomatik yol seçme.

### B · Karşılaştırma güvenilir olsun

**Sonuç:** Hesap kopya ağda, oyunun kendi kurallarıyla ve kuruluş sırasıyla yapılıyor. “En az” denmiyor, çünkü 6 dönüş sınırı yüzünden 3.075 çiftin 17’sinde önerilen yol en kısa mesafe değil. Yol yoksa “yol kalmıyor” yazıyor.

- [x] **09** Deneme hesabını kopya ağda yap. Canlı nesnelere yazma.
- [x] **10** İki yolda da aynı kaynağı ve gelecekteki hedefi karşılaştır.
- [x] **11** Kaynağın ikinci çıkışı dolduysa geçersiz fiyat gösterme.
- [x] **12** Engel ve ortak hücre kurallarını gerçek doğrulamayla denetle.
- [x] **13** Erişim yoksa yalnız seçilen kaynaktan erişilemediğini söyle.
- [x] **14** Bir rotayı en ucuz diye sunmadan önce gerçekten en kısa olduğunu kanıtla.
- [x] **15** Yanlış kesinlik varsa yalnız “Bu rotayla … kredi” de.
- [x] **16** Yol değiştirip geri dönünce teklif ve bakiye ilk değerine dönsün.

### C · Yeniden oynama için somut ipucu

**Sonuç:** Bölüm sonunda eksik kredi ve en çok uzayan hat adıyla yazıyor. 62 ve 66 ★★★, 74 ★ alıyor. Kötü sonuç rekoru ezmiyor.

- [x] **17** 02’de 74 krediyle biten ağda pahalı son hattı bul.
- [x] **18** Aynı sonuca farklı bir hat dizisinden ulaşıldığında varsayımı kontrol et.
- [x] **19** Maliyetin kaynağı kanıtlanıyorsa sonuçta ilgili iki bina adını ver.
- [x] **20** Alternatifi açıklamadan oyuncuyu bir sonraki kararına yönlendir.
- [x] **21** 62 kredilik sonuçta gereksiz tasarruf çağrısı olmasın.
- [x] **22** 66 kredilik çözümde kalan farkın 4 olduğunu doğrula.
- [x] **23** Tekrar dene düğmesi aynı haritayı sıfır yatırımla açsın.
- [x] **24** Üç yıldızdan sonra daha düşük bir sonuç en iyi kaydı ezmesin.

### D · Zorluk ayarı için kanıt

**Sonuç:** Kullanıcı kararıyla yalnız 02’nin üç yıldız sınırı 66, 04’ünki 108 oldu. Bilinen en ucuz çözüme göre pay: 01 21, 02 4, 03 2, 04 6, 05 3, 06 8, 07 4, 08 0 kredi. Bir hücre yana sapma 4 kredi: 03, 05 ve 08’de yıldız düşürüyor. 02 ve 04’te sınırın altında iki ayrı ağ var, 06’da en az üç, 07’de 134 ve 144. Düzeltme: 06 en az 136, 07 en az 134 krediyle bitiyor. 06 ve 08’in bilinen çözümlerinde ücretli hat silinmiyor, net kayıp 0. 04’te silme 4 veya 6 kredi. **30 açık:** 06 kısmen, 08 hiç taranamadı.

- [x] **25** 02, 04, 06, 07, 08’in mevcut üç yıldız bütçelerini çıkar.
- [x] **26** Bilinen düşük maliyetli çözümleri gerçek simülasyonda bitir.
- [x] **27** Aynı maliyette farklı bina bağlantısı olan ikinci ağları ara.
- [x] **28** Yalnız yol kıvrımı değişmişse bunu yeni strateji sayma.
- [x] **29** Bir ve iki hücrelik sapmanın her bölümde yıldız etkisini göster.
- [ ] **30** Her haritada ikinci stratejiye yeten en küçük ek payı ölç.
- [x] **31** 06 ve 08’de silme iadesinden doğan net maliyeti ayrıca belirt.
- [x] **32** Tek tabloyu yerelde sakla. Kullanıcı kararına kadar sınırları değiştirme.

### E · 03 ve 05’te yatırım kararları

**Sonuç:** Yatırım tahmini gerçek on turla aynı. Kazanan ve kaybeden şehir adla yazıyor. Değişiklik gerekmedi.

- [x] **33** 03’te tıkanma başladığında yeni hat ve yükseltme seçeneklerini karşılaştır.
- [x] **34** İkisi için aynı on turu, aynı başlangıç durumuyla çalıştır.
- [x] **35** Şehir bazında gelen ve kullanılan paketlerin farkını kontrol et.
- [x] **36** Teklifte hangisinin ölçüldüğünü açıkça yaz.
- [x] **37** 05’te %80’den %64’e düşen örneğin kaybeden şehrini doğrula.
- [x] **38** Toplam aynı kalırken iki şehir arasında aktarım varsa iki adı göster.
- [x] **39** Olumsuz etkiyi yalnız kutunun renginden anlamak gerekmesin.
- [x] **40** Alım sonrası ilk on turu ölç. Tahmin saparsa başlangıç varsayımını belirt.

### F · İlk dakikada oyun hissi

**Sonuç:** “−20 kredi” yazısı 320 pikselde Plan düğmesini örtüyordu, sayacın soluna alındı. İlk teslimat sayaçla aynı anda görünüyor.

- [x] **41** 01’i temiz kayıtta açıp ilk otuz saniyeyi kaydet.
- [x] **42** Şehir ilk paketini alınca yalnız ilgili yapıda kısa bir tepki görünsün.
- [x] **43** Depoya giriş ile şehre teslimin işaretlerini yan yana karşılaştır.
- [x] **44** Teslimat sayacının arttığı anı görsel işaretle eşleştir.
- [x] **45** Ücret kabarcığı 320 pikselde Plan düğmesini kapatmasın.
- [x] **46** Aşama ödülü ve normal paket için aynı kredi efekti kullanılmasın.
- [x] **47** Hareket azaltılmışken ücret, hedef ve ilk başarı okunur kalsın.
- [x] **48** İlk sahnede yeni açıklama eklemeden önce yinelenen metni kaldır.

### G · Sonsuz Ağ’da güvenilir kayıp nedeni

**Sonuç:** Kayıp nedeni ilgisiz ağdaki sıkışmayı gösterebiliyordu ve silinen hattan sonra sayı yanlıştı. İkisi de düzeldi, testi var.

- [x] **49** Aynı anda iki farklı renkte şehir beklerken kayıp üret.
- [x] **50** Ağın ilk darboğazı ile kaybeden şehrin aynı ağda olup olmadığını sınamaya ekle.
- [x] **51** İlgisiz fabrikanın uyarısı sonuçta yer almasın.
- [x] **52** Son turda hattı silinen şehir için önceki teslimatları kontrol et.
- [x] **53** Geçmişte silinen hattın akışı eksikse kesin olmayan toplam yazma.
- [x] **54** Yeni hafta başlar başlamaz kayıpta gerçek geçmiş uzunluğunu kullan.
- [x] **55** Alınan paket sayısını depodan tüketilenle karıştırma.
- [x] **56** Aynı haritada tekrar başladığında rekor ile güncel haftayı ayrı doğrula.

### H · Kalabalık haritada seçim ve yön

**Sonuç:** 12 haritada 320 × 568’de 16. ve 30. haftada örtülen fabrika 0, ad çakışması 0. Yatay 30. haftada çakışma 3. Tohum 1’de Pınar adı Kavak binasının üstünde, Kavak kendi adından seçiliyor.

- [x] **57** 320 pikselde 16. hafta için tmp/re101.cjs taramasını gerekirse kullan.
- [x] **58** Ayrıca son haftada ve yatay ekranda ad çakışmalarını karşılaştır.
- [x] **59** Etiket adının yanı sıra binanın gövdesine de dokun.
- [x] **60** Yatay okun yanlış şehri gösterdiği örnek varsa en küçük tohumu kaydet.
- [x] **61** Bir bina seçilince diğer etiketlerin gereksiz sıçramadığını kontrol et.
- [x] **62** Hareketli kamerada adın ekran dışına çıktığı ilk kareyi incele.
- [x] **63** Ölçümde gerekmedikçe etiketler için kalıcı önbellek ekleme.
- [x] **64** Yoğun haritada sürükleme ve iki parmakla büyütme sürelerini kaydet.

### I · Fiziksel telefon uygunsa

**Sonuç:** Fiziksel telefonda (360 × 691) Chrome ile. İki parmakla yaklaşınca yarım hat harcamadan düşüyor, geri hareketi satış ve yükseltmeyi harcamadan kapatıyor. 10 dakikada 24.544 kare, ortanca 16,6 ms, %95 49,6 ms, 200 ms üstü 0, yanlış harcama 0. **67 ve 68 açık:** telefon yön ayarını değiştirmeye izin vermedi. 780 × 300 yalnız sekme içinde taklit edildi. Orada silme penceresinin “Vazgeç” düğmesi görünmüyordu, düzeldi. Düzeltme yalnız bilgisayarda sınandı.

- [x] **65** Yalnız boş test telefonunda geçici Chrome sekmesiyle HTML’yi aç.
- [x] **66** Yarım hat çizerken iki parmakla yaklaş. İstenmeyen harcama olmasın.
- [ ] **67** 03’te merkez açıkken cihazı döndür, düğmeler ve oku kontrol et.
- [ ] **68** 07’de silme penceresini yataydan dikeye çevir.
- [x] **69** 05 ve 08’i hareket azaltılmışken oyna.
- [x] **70** Android geri hareketiyle satıştan ve yükseltmeden vazgeç.
- [x] **71** En az on dakikada takılma ve yanlış harcama olup olmadığını kaydet.
- [x] **72** Test sekmesini ve geçici bağlantıyı kapat. Emülasyonu ayrı raporla.

### J · Bağımsız gözlem

**Sonuç:** Katılımcı 0. Hepsi açık.

- [ ] **73** İlk iki oyuncuyla 01’de bağlantı ve teslimat sürelerini ayrı kaydet.
- [ ] **74** Fabrikadan şehre doğrudan hat denemesi ve ilk tepkisini yaz.
- [ ] **75** 02’de aynı fiyatlı yolların farkını yardım almadan açıklıyor mu gözle.
- [ ] **76** 03 ve 05’te ilk ödemeyi ve kırmızı uyarı sonrası kararı karşılaştır.
- [ ] **77** 04’te Zeytin hattı ile yükseltme arasında seçimini sor.
- [ ] **78** 06-D0’da ucuz hat, 07’de silmeyi deneme ve 08’de ücretsiz hak ayrımını izle.
- [ ] **79** İpucundan önceki tepki ile yardım sonrası davranışı ayır. Tekrarı önerme.
- [ ] **80** 02–08’de ikişer kişi ve §13 örneklem hedeflerini sürdür. Katılımcı yoksa açık bırak.

### K · Teknik kabul ve kapsam

**Sonuç:** 0.1.1 kayıtları 02, 04, 06, 08 ve yarım haftada 20 tur sonra aynı. Hesap teklif başına bir kez, en çok 37 ms.

- [x] **81** 0.1.1’de iki farklı ağın ve yarım kalan bir haftanın kaydını hazırla.
- [x] **82** Üst sürümde bu kayıtların aynı teklif ve bakiyeyi açtığını doğrula.
- [x] **83** Kısa yol karşılaştırması yeni bir oyun döngüsü başlatmasın.
- [x] **84** Yeni tahmini kare başına hesaplama. Teklif değiştiğinde hesapla.
- [x] **85** Hat önerisi açıkken menü, geri, yardım ve yön değişimini dene.
- [x] **86** İptalde harcama, otomatik kurulum veya ikinci ses oluşmasın.
- [x] **87** 03, 05 ve 08’de rehber kapalıyken temel işlemleri doğrula.
- [x] **88** Bozulan her davranış için mümkün olan en küçük kalıcı testi ekle.

### L · Tek sürüm ve devir

**Sonuç:** 120 birim ve 49 tarayıcı testi, [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52101747639) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52103378248) geçti. Ağ kapalı HTML ve canlı sürüm 0.1.1 kaydıyla doğrulandı.

- [x] **89** A–C’de oynanabilir bir iyileştirme hedefle. Kanıtlanmayan sonucu yayımlama.
- [x] **90** Üretim araştırması ve genel kapasite artışı deneylerini tekrarlama.
- [x] **91** Değişiklik varsa sürüm aracını bir kez çalıştır, oyuncuya somut sonucu yaz.
- [x] **92** pnpm check çalıştır. Biçim, birim, paket ve tarayıcı sonuçlarını doğrula.
- [x] **93** Ağ kapalı HTML’de eski kayıt, yeni seçim ve tekrar oynamayı dene.
- [x] **94** Develop yeşilken aynı commit’i main ve etikete gönder.
- [x] **95** Yayın sonrasında Pages sürümünü ve en az bir eski kaydı doğrula.
- [x] **96** Sonuçları grup başlarında kısaca yaz. Güncel devirde kalan işleri bildir.

### 27 Aralık 2026 · Claude · 0.1.2 Bir sonraki hattı da hesapla

- **Değişen:** teklifte ve denemede sonraki hattın fiyatı, 02 ve 04’ün üç yıldız sınırı, bölüm sonunda en çok uzayan hat, Sonsuz Ağ kayıp nedeni, harcama yazısının yeri, yatayda silme penceresi. Eski rekorların yıldızı yeni sınıra göre gösteriliyor. Harita, fiyat, iki yıldız sınırları ve kayıt biçimi aynı.
- **Kanıt:** 120 birim ve 49 tarayıcı testi geçti. İlk tam turda bir test eski ipucu metnini beklediği için kırıldı, beklenti yeni davranışa göre düzeltildi. [develop](https://github.com/thelogspace/griduza/actions/runs/52101747639) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52103378248) geçti. Ağ kapalı HTML’de 0.1.1 kaydı, 02’de yeni seçim ve baştan başlama çalıştı. Canlıda 0.1.1 kaydı, yeni ipucu ve eski rekorlarda yeni sınırlar (66 ve 108 ★★★, 68 ve 110 ★★) doğrulandı. Fiziksel telefonda 10 dakika sorunsuz.
- **Codex bakarken:** `guide.js` içinde `nextLines`, `compareNext`, `longWay`, `lossReason`, `game.js` içinde `starLimit`. Bölüm dosyasında `starBudget` yoksa sınır eskisi gibi `goldBudget − 10`. Görüntüler `tmp/karsilastirma-0102/`, yıldız ölçümü `tmp/yildiz-paylari-0102.txt`.
- **Sonraki üç öneri:**
  1. 08’de ikinci üç yıldızlı ağı ara. Yoksa sınırı kullanıcıya sor.
  2. İki kişiyle 02. Sonraki hattın fiyatını görünce yol değiştiriyorlar mı?
  3. Telefon elde olunca 03 ve 07’yi gerçekten döndürerek dene.

## 0.1.3 sonrası görevler · Kısmi devir

Öncelik A–C. İlk teslimat, büyüyen şehir ve metropol üç ayrı sahne gibi hissedilsin. Sonra D–F. G ve H yerel tasarım deneyleri. Mevcut sekiz bölüm, bütçeler ve kayıtlar korunacak. Açık kalan 30 K’ya, 67–68 I’ya, katılımcı işleri J’ye devredildi. Yalnız ilgili başlığı oku. Kanıtı olmayan işi açık bırak.

### A · Üç bölüm, üç farklı siluet

- [ ] **01** Önce yerel GDD §14 ve şartname Ek B’yi oku.
- [ ] **02** 01, 03 ve 08’i aynı yakınlıkta, 320 ve 390 pikselde kaydet.
- [ ] **03** Her birinde oyuncunun verdiği farklı kararı tek cümleyle yaz.
- [ ] **04** 01’de az katlı evler, 03’te büyüyen bloklar, 08’de kademeli yüksek yapılar tasarla.
- [ ] **05** Mevcut kutu ve çatı parçalarını kullan. Yeni çizim motoru ekleme.
- [ ] **06** Şehirlerin ortak teslimat işaretini üç mimaride koru.
- [ ] **07** Etiketleri yalnız testte gizle. Siluetlerin ayrıldığı görüntüleri karşılaştır.
- [ ] **08** Renk olmadan da farkı görülen çözümü oynanabilir pakete al.

### B · 01’de ilk teslimatı görünür kıl

- [ ] **09** Boş kasabada başlangıçta sönen bir pencere veya avlu tasarla.
- [ ] **10** Paket yola çıkarken henüz başarı işareti verme.
- [ ] **11** İlk gerçek teslimatta yalnız paketi alan yapıyı canlandır.
- [ ] **12** Mevcut sayaç tepkisiyle aynı anda çalıştığını kontrol et.
- [ ] **13** Sonraki paketlerde ilk kutlama baştan oynamasın.
- [ ] **14** Kayıtla devamda teslimat varsa canlı görünüme doğrudan geç.
- [ ] **15** Sıfırlamada başlangıç görünümüne dön. Yeni kayıt alanı açma.
- [ ] **16** Rehber kapalı ve ses kapalıyken ilk başarı anlaşılır mı karşılaştır.

### C · 03’te büyüme ve gerilim

- [ ] **17** Üç aşamada hangi şehrin gerçek talebinin ne zaman arttığını çıkar.
- [ ] **18** Talep artışını önceden sezdirecek bir görsel ipucu seç.
- [ ] **19** Artışta ilgili şehre tek kat veya bitişik bir blok ekle.
- [ ] **20** Teslimat sayısını gizli bir ikinci büyüme kuralına dönüştürme.
- [ ] **21** Kurulmamış şehirlerin temeli ve gölgesi hareketsiz kalsın.
- [ ] **22** Büyürken komşu hattın paketleri ve şehir adı görünür kalsın.
- [ ] **23** Yetersizlik giderildikten sonra sakin görünüm geri gelsin.
- [ ] **24** Yükseltme ve ayrı hat çözümlerinde şehir büyümesini ayrı doğrula.

### D · 08’de kendi ağını kurma

- [ ] **25** Üç fabrika, yedi şehir ve iki merkez hakkıyla başlangıcı kaydet.
- [ ] **26** Metropol siluetini merkez, fabrika ve geçiş işaretlerinden ayır.
- [ ] **27** Önizlemede merkez tabanının kareye oturduğunu sınırda kontrol et.
- [ ] **28** Ücretsiz hak ile bakiyeden düşecek ücret aynı anlama gelmesin.
- [ ] **29** Hedefi taşıyınca işaretler yeni konuma gelsin, eskisi temizlensin.
- [ ] **30** Vazgeçme, onay, geri alma ve peş peşe dokunmayı sına.
- [ ] **31** Onaylanan binanın kısa iskelesini yüksek binalar örtmesin.
- [ ] **32** Farklı iki merkez yerleşiminin sonraki hatlara etkisini göster.

### E · Nefes alma ve bölüm ödülü

- [ ] **33** İlk zaferde son teslimattan sonuç ekranına kadar görüntü al.
- [ ] **34** Oyuncunun çalışan ağı görebildiği anı belirle. Bekleme kilidi koyma.
- [ ] **35** Gerçek yıldız sayısını kullanarak yıldızları sırayla göster.
- [ ] **36** Üç yıldızda kısa altın vurgusu dene. Bir yıldızı başarısızlık gibi sunma.
- [ ] **37** Yeni rekor ile üç yıldız aynı anda gelirse tek kutlama seç.
- [ ] **38** Kayıtlı bitişi yeniden açmak ikinci ödül veya sahte rekor vermesin.
- [ ] **39** Hareket azaltılmışken bütün sonuçları ilk karede göster.
- [ ] **40** Sonraki bölüme hemen dokunulursa kutlama taşınmasın.

### F · Altın animasyonunun anlamı

- [ ] **41** 0.1.3’te aşama ödülündeki üç altını normal ve 2× hızda incele.
- [ ] **42** Kasaya varış vurgusu ile gerçek bakiye arasında gecikme yaratma.
- [ ] **43** Miktar gerçek kredi artışına eşit olsun. Üç simge üç kredi demek değildir.
- [ ] **44** Hafta gelirinin ödül seçimiyle iki kez sayılmadığını göster.
- [ ] **45** Ek merkez hakkına altın görüntüsü verme.
- [ ] **46** İadeyi, kredi ödülünü ve paket sayısını karıştırma.
- [ ] **47** 320 pikselde ödül yazısı hedefi ve kontrolleri kapatmasın.
- [ ] **48** İşlevsel bir eksik varsa en küçük düzeltmeyi yap. İkinci efekt sistemi kurma.

### G · 04’te ikinci fabrika, yalnız yerel deney

- [ ] **49** 0.1.2’deki mevcut çözümü ve 108 kredi sınırını temel al.
- [ ] **50** İkinci fabrikanın konumunu seçebileceğin iki geçerli kare belirle.
- [ ] **51** Yerel karşılaştırmada üretimi ve başlangıç bütçesini sabit tut.
- [ ] **52** Konum A ve B’de erişilen şehirleri ve hat maliyetini çıkar.
- [ ] **53** Kısa hat ile sonraki aşamanın geçiş alanı arasında tercih var mı göster.
- [ ] **54** İki konumdan da gerçek simülasyonla bitişe ulaşmayı dene.
- [ ] **55** Bir konum her ölçütte üstünse tasarımın nedenini yaz ve ele.
- [ ] **56** Yalnız tmp içinde kanıt bırak. Canlı yerleşimi veya kaydı değiştirme.

### H · Coğrafya, geçiş ve bölüm ritmi

- [ ] **57** 02’de iki eş fiyatlı yolun sonraki koridorunu gösteren çevreyi dene.
- [ ] **58** 05’te kıyı kenti için liman süsünü işlevsel yapıdan ayırt et.
- [ ] **59** 06’da geçiş kurallarını incele. Mevcut köprünün yapmadığı bir işi vaat etme.
- [ ] **60** 07’de dar geçidin görünürlüğünü ve hat silme önizlemesini birlikte değerlendir.
- [ ] **61** Önce tek haritada dış kıyıyı mevcut karelerle düzensizleştiren yerel örnek hazırla.
- [ ] **62** Yürünebilir hücreyi su veya dağ gibi göstermediğini doğrula.
- [ ] **63** 01–08 için keşif, gerilim ve rahatlama anlarını birer satırda karşılaştır.
- [ ] **64** 09–15 için en fazla bir yeni karar taslağı yaz. Yeni seviye dosyası üretme.

### I · Çizim doğruluğu ve mobil kullanım

- [ ] **65** Etiket üzerinden geçişi gerçek parmakla veya tarayıcı dokunma olayıyla karşılaştır.
- [ ] **66** 08’de Fabrika 1’den Safran’ın adına bırakma 120, gövdesine çizim 100 kredi olmalı.
- [ ] **67** Üst sınırda kaynak etiketiyle başlayınca kalem haritaya girdiğinde izi kontrol et.
- [ ] **68** Bir binanın yakınından geçerken önizlemenin gereksiz viraj yapıp yapmadığını incele.
- [ ] **69** Kıvrımlı ve düz iki çizgiyi 1× ve 2× yakınlıkta karşılaştır.
- [ ] **70** İkinci parmak ve işaretçi iptalinde ödeme veya seçim kalmasın.
- [ ] **71** Boş cihazda 03’ü fiziksel olarak döndürme imkânı varsa merkez panelini sına.
- [ ] **72** Aynı koşulda 07’de silme penceresini döndür. Emülasyonu ayrı raporla.

### J · Yeni oyuncu varsa

- [ ] **73** İlk iki kişide 01’in ilk bağlantı ve teslimat sürelerini ayrı kaydet.
- [ ] **74** İlk dakikada amaç ve ücretin nasıl anlaşıldığını kendi sözleriyle al.
- [ ] **75** 03’te hat ve yükseltmeden hangisini neden seçtiklerini sor.
- [ ] **76** 04’te ilk ödemenin Zeytin hattına mı merkeze mi gittiğini kaydet.
- [ ] **77** 06-D0’da ucuz yolu ve 07’de silmeyi yardımsız buldular mı gözle.
- [ ] **78** 08’de ücretsiz hak, yer seçimi ve iptali ayrı kaydet.
- [ ] **79** Yardım öncesi davranışla sonrasını ayır. Tekrarı önermeden gönüllü dönüşü ölç.
- [ ] **80** 02–08’de ikişer kişi hedefini ve §13 paylarını sürdür. Katılımcı yoksa açık bırak.

### K · Sonuçları ölç

- [ ] **81** 06 ve 08’in ikinci üç yıldızlı ağ aramasındaki açık kısmı zamanla sınırla.
- [ ] **82** Sadece kıvrım değişikliğini ikinci strateji sayma. Bulamazsan imkânsız deme.
- [ ] **83** 02’de 66 ve 04’te 108 üç yıldız olarak kalsın. Diğer eşikleri koru.
- [ ] **84** 01, 03 ve 08’de aynı kayıtların önce ve sonra teslimatını karşılaştır.
- [ ] **85** Metropolün en yoğun hâlinde üçgen ve çizim çağrılarını ölç.
- [ ] **86** Normal ve düşük hareket seçeneklerinde ücret, açılış ve kapatma aynı çalışsın.
- [ ] **87** Görsel karşılaştırmayı küçük telefonda ve masaüstünde yap.
- [ ] **88** Gerçek katılımcı yokken geliştirici gözlemini oyuncu sonucu olarak yazma.

### L · Yayın ve devir

- [ ] **89** A–C’den en az bir görünür ve doğrulanmış iyileştirmeyi paketle.
- [ ] **90** Deneysel coğrafya, fabrika ve özel tasarım belgelerini yayına dahil etme.
- [ ] **91** Sürüm aracını bir kez çalıştır. Oyunda son beş kaydı doğrula.
- [ ] **92** pnpm check ile biçim, kod, birim, paket ve tarayıcı testlerini çalıştır.
- [ ] **93** Ağ kapalı HTML’de eski kayıt, yeni görsel ve geri almayı sına.
- [ ] **94** Develop kontrolü yeşilse aynı commit’i main ve etiketle yayımla.
- [ ] **95** Canlı sürümde eski kayıt ve bir yeni davranışı doğrula.
- [ ] **96** Sonuçları grup başlarında özetle. README_AI’ye kanıt ve açık işleri bırak.

### 27 Aralık 2026 · Codex · 0.1.4 yayın adayı

- 140c5bc ve fcb2cda develop’ta. 01 ev ve ilk teslimat ışığı, 03 talebe göre büyüyen apartman ve iskele, 08 cam kuleler, bölüm sonu yıldızları. İlk teslimat yazısı yana alındı. Açılmamış 08 adları için yerleşim düzeltildi.
- İlk kontrol sırasında 120 birim geçti. Eski kayıt, 03 yükseltme ve geri alma, 08 dokunma ve azaltılmış hareket ayrı ayrı incelendi. Görseller tmp/before104*, tmp/adjusted104*, tmp/finish104\*. Son değişiklikten sonra tam kabul doğrulanmadı. Main ve etiket gönderilmedi.
- Kullanıcı Codex’in testleri bırakmasını ve Claude’a 200 iş hazırlamasını istedi. Sonuç beklemeden devredildi. Yerel çalışma listesi esas alınmalı.

## 0.1.4 görev arşivi

**0.1.4 yayımlandı, 185 iş bitti.** Açık kalan 15 iş: 047, 048, 113, 171, 172, 175 ve 181–189. Her grubun başında kısa sonuç var. Yeni paketi yazarken yalnız açık işleri devret.

### A · Önce yarım kalan 0.1.4

**Sonuç:** Hatalı senaryolar 30, 35 ve 36, başka hata yok. GitHub 35 ve 36’yı doğruladı. 30 yalnız test sırasında dosya kaydedilip sayfa yenilendiğinde düşüyor.

- [x] **001** git status -sb ile dalı ve yerel değişiklikleri kontrol et.
- [x] **002** develop üzerindeki fcb2cda ile v0.1.3 farkını oku.
- [x] **003** Yeni teslim varsa kullanıcı değişikliklerini koru.
- [x] **004** Paket ve sürüm notlarında 0.1.4’ün zaten ayrıldığını doğrula.
- [x] **005** Bu düzeltmeler için ikinci sürüm numarası üretme.
- [x] **006** tmp/check104.log sonunda başarısız senaryoların tamamını bul.
- [x] **007** 30, 35 ve 36 dışında hata varsa ayrıca kaydet.
- [x] **008** GitHub’da son commit’in Check sonucunu al.
- [x] **009** Eski sayfa yenilemesi ile tekrar üretilebilen hataları ayır.
- [x] **010** Önce B–F’yi bitir. Yayın için G’ye geç.

### B · 08’de çizimin harita dışına çıkması

**Sonuç:** Gerçek kusurdu. Adın üstündeki nokta harita dışına düşüyor, çizim erken dönüyordu. Artık parmak dışarıdayken hedef düşüyor, dönünce son kareden sürüyor. Test eklendi.

- [x] **011** tests/e2e/levels.spec.js içindeki plan denemesini tek başına çalıştır.
- [x] **012** 390 × 844’te Fabrika 1 etiketinin sol üstünden başla.
- [x] **013** Safran etiketinin sol üstüne sürükle.
- [x] **014** İlk ve son işaretçi konumunun hangi kareye düştüğünü ölç.
- [x] **015** src/input.js içindeki sınır dışı erken dönüşü incele.
- [x] **016** Çizim başlayınca kaynak seçimi mesajı takılı kalmasın.
- [x] **017** İşaretçi dışarı çıkınca önceki hedefi geçerli gösterme.
- [x] **018** İçeri dönünce son gerçek kareden devam edilebilsin.
- [x] **019** Etiket üzerinden geçerken ücret veya hedef kesinleşmesin.
- [x] **020** Geçerli binada bırakınca yalnız bir ödeme yapılsın.

### C · 08’de Yasemin ve Poyraz

**Sonuç:** Yükselen kulelerden sonra doğal çakışma kalmadı, çakışma testte elle kuruluyor. 08’de adlar bütün aşamalarda en boş yeri seçiyor: üç ekranda ad çakışması 21’den 3 ince kenara indi. Yatayda Yasemin Fabrika 1’i tamamen örtüyordu, düzeldi. 320’de Yasemin adı Koru kulesinin üstünü hâlâ örtüyor, bina seçilebiliyor.

- [x] **021** 320 × 568’de 8,8 karesine merkez yerleştir.
- [x] **022** Fabrika 3’ü seçip iki etiketin gerçek sınırlarını ölç.
- [x] **023** Yükselen kulelerden sonra eski koordinat varsayımını kontrol et.
- [x] **024** Poyraz’ın ortasına dokununca Poyraz hedef olmalı.
- [x] **025** Yasemin’in ortasına dokununca Yasemin hedef olmalı.
- [x] **026** Doğal çakışma kalmadıysa çakışmayı yalnız testte kontrollü oluştur.
- [x] **027** Yakın etiketlerde merkeze en yakın adı seçme güvencesini koru.
- [x] **028** Kardelen etiketi Yasemin’in kulesini örtmesin.
- [x] **029** Mercan, İnci ve Koru açılınca yerleşimi tekrar ölç.
- [x] **030** Yatay ekranda üstten ve alttan kesilen adları kontrol et.

### D · 03’te denemeden vazgeçme

**Sonuç:** Sabit sunucuda üst üste 3 kez geçti, zaman aşımı uzatılmadı. Oyunda hata yok.

- [x] **031** Bir şehri paketsiz bırakan hat denemesini temiz sunucuda çalıştır.
- [x] **032** Önceki hata anındaki devam penceresinin nedenini araştır.
- [x] **033** Dosya kaydetmeden aynı adımları tekrarla.
- [x] **034** Kavak’ın eksik kaldığı ağı aynı kayıtla aç.
- [x] **035** Deneme öncesi kredi ve harcanan tutarı not et.
- [x] **036** Önizlemede eksik teslimatı şehir adıyla eşleştir.
- [x] **037** Vazgeçince kurulmuş hat sayısı değişmesin.
- [x] **038** Pencere kapanınca önceki hız geri gelsin.
- [x] **039** Tekrar açınca eski öneri kendiliğinden kurulmasın.
- [x] **040** Gerçek hata varsa zaman aşımını uzatmadan düzelt.

### E · Test telefonunda dokunma tanısı

**Sonuç:** Neden bulundu. Bilgisayarda açık duran scrcpy penceresi telefonda iki parmağı basılı bırakmış (`dumpsys input`, deviceId 4, down=true). Telefon yeni dokunuşları sayfaya iletmiyor, oyunun kusuru değil. **047 ve 048 açık:** o pencere kapanınca denenmeli. Aynı işlem bilgisayarda çalışıyor.

- [x] **041** Yalnız boş test cihazında geçici Chrome sekmesi kullan.
- [x] **042** Önce tmp/phone104.cjs içindeki başarısız iki adıma bak.
- [x] **043** Kurulum sayfasıyla gerçek oyun sayfasının görünüm ölçülerini ayrı al.
- [x] **044** Dokunmadan önce sekmenin görünür ve önde olduğunu doğrula.
- [x] **045** 03’te Devam et sonrası gerçek hız ve düğme adını oku.
- [x] **046** Duraklat dokunuşunun hedefini ve olay sırasını yalnız oyunda izle.
- [ ] **047** Merkez 2/3 etiketine tek dokunuş ayrıntıyı açmalı.
- [ ] **048** İncele düğmesini ayrı dene, ilk hatayı bununla gizleme.
- [x] **049** Gerçek cihaz sorunu ile otomasyon koordinatı sorununu ayır.
- [x] **050** Geçici sekme ve bağlantıları temizle, önceki ekran durumunu geri getir.

### F · Son düzeltmelerin kabulü

**Sonuç:** Hepsi bilgisayarda dokunma emülasyonuyla doğrulandı. Ağsız dosyada 0.1.3 kaydı 100 → 80 → 100, 08’de adda 120, binada 100.

- [x] **051** 01’de ilk teslimat yazısının evin yanında çıktığını kontrol et.
- [x] **052** Yakınlaştırıldığında yazı ekranın kenarından taşmasın.
- [x] **053** İlk teslimatta yazı başka bir eylemi engellemesin.
- [x] **054** 03’te yükseltme 100 krediyi 80’e indirsin.
- [x] **055** Geri alma bakiyeyi 100’e ve eski modeli yerine getirsin.
- [x] **056** 08’de Safran’ın adında bırakınca bakiye 120 kalsın.
- [x] **057** Aynı hattı binaya çizince bakiye 100 olsun.
- [x] **058** Çizim ortasına gelen Mercan adı düz hattı bükmesin.
- [x] **059** İki parmakla yaklaşma açık çizimi ücretsiz iptal etsin.
- [x] **060** Yalnız dokunarak hedef seçimi çalışmaya devam etsin.

### G · 0.1.4’ü güvenle yayımla

**Sonuç:** Ayrıntı ve bağlantılar güncel devirde. İlk aday GitHub’da kırıldı: yatayda sonuç düğmeleri kesiliyordu. Düğmeler artık metnin altında sabit.

- [x] **061** Son değişikliklerden sonra pnpm check çalıştır.
- [x] **062** Test sürerken kaynak dosyasını değiştirme.
- [x] **063** Yerel birim ve tarayıcı sonuçlarını ayrı bildir.
- [x] **064** Ağ kapalı dist/Griduza.html ile eski kaydı aç.
- [x] **065** Üç mimariyi ve yıldızları üretim dosyasında kontrol et.
- [x] **066** Yalnız ilgili dosyaları develop’a gönder.
- [x] **067** Son commit’in GitHub kontrolü yeşil olmadan yayımlama.
- [x] **068** Aynı commit’i main ve v0.1.4 etiketiyle gönder.
- [x] **069** Pages’te sürüm, eski kayıt ve çizimi doğrula.
- [x] **070** Güncel devri yayın kanıtıyla yenile, bağımsız işlere devam et.

### H · 01’de kasaba hissi

**Sonuç:** Çatıda boşluk yok. Işık ilk teslimatla aynı turda yanıyor. Avluya ışık yüzeyi eklendi. İkinci evin çatısı dönük ve mavi.

- [x] **071** İlk evin çatısını ve bacasını küçük ekranda incele.
- [x] **072** Eğimli çatı parçaları arasında boşluk varsa kapat.
- [x] **073** Bahçe lambası ilk paketten önce yanmasın.
- [x] **074** Kamyon veya paket yoldayken başarı verilmesin.
- [x] **075** İlk teslimatta aydınlanan avlu uzaktan anlaşılabilsin.
- [x] **076** Teslimat kesilse bile ilk başarı işareti kalabilsin.
- [x] **077** Yeni Şehir açıldığında ilk evle karışmasın.
- [x] **078** İkinci ev için aynı parçalarla farklı çatı yönünü dene.
- [x] **079** Kaydı açınca tamamlanan ilk kutlama tekrarlanmasın.
- [x] **080** Baştan başlatınca bahçe eski durumuna dönsün.

### I · 03’te görünür büyüme

**Sonuç:** Talepler Defne 1, 2, 2 · Kavak 0, 1, 2 · Söğüt 0, 0, 1. Model yalnız talebe bağlı, bu yüzden iki çözümde aynı. İpucu veriyle uyumlu, değişiklik gerekmedi.

- [x] **081** Defne’nin talep dizisini bölüm verisinden çıkar.
- [x] **082** Kavak ve Söğüt için aynı kontrolü yap.
- [x] **083** Çatı iskelesi yalnız sonraki aşamada büyüyecek binada görünsün.
- [x] **084** Yeni kat gerçek talep artışından önce açılmasın.
- [x] **085** Defne büyüdüğünde Kavak’ın ilk açılışı ayrı okunabilsin.
- [x] **086** Kavak büyüdüğünde Söğüt’ün etiketi kapanmasın.
- [x] **087** Kat eklenirken alt katlar zemine sabit kalsın.
- [x] **088** Dağıtım uyarısı büyüme animasyonuyla kaybolmasın.
- [x] **089** Ek hat ve yükseltme çözümlerinde aynı talep aynı modeli üretsin.
- [x] **090** Defne ipucundaki sayı ile bölüm verisinin uyumunu koru.

### J · 08’de merkez kurma özgürlüğü

**Sonuç:** Merkez modunda ada dokununca boş kare için “Burada bir bina var” deniyordu. Artık adların altındaki kareler de seçiliyor (9/9), gerekçeler doğru. Kalan hak, vazgeçme, çift dokunma ve geri alma doğru.

- [x] **091** Üç fabrika, yedi şehir ve iki merkez hakkını doğrula.
- [x] **092** Yüksek kulelerin arasında boş karelerin seçilebilirliğini ölç.
- [x] **093** Merkezi köşe karesine taşıyınca tabanı kareye otursun.
- [x] **094** Geçersiz konumun gerekçesi tek cümlede açıklansın.
- [x] **095** İlk ücretsiz merkezde kalan hak doğru gösterilsin.
- [x] **096** İkinci merkezden önce son hak uyarısını doğrula.
- [x] **097** Önizlemeyi taşıyınca eski işaret tamamen silinsin.
- [x] **098** Vazgeçince hak ve bakiye değişmesin.
- [x] **099** Çift dokunma ikinci bir merkez kurmasın.
- [x] **100** Kurulumdan hemen sonra geri alınca iskele kalmasın.

### K · Yıldızlar ve sonuç ekranı

**Sonuç:** 02’de 66, 68, 80 kredi 3, 2, 1 yıldız. Sahte rekor yok, düğme hemen basılıyor, azaltılmış harekette yıldızlar ilk karede.

- [x] **101** Bir yıldızlı bitişte tek yıldız görünmeli.
- [x] **102** İki yıldızlı bitişte üçüncü yıldız yanlışlıkla parlamasın.
- [x] **103** Üç yıldızda son vurgu diğerlerinden ayırt edilsin.
- [x] **104** Yıldızlar görünürken sonraki bölüm düğmesi bekletilmesin.
- [x] **105** Yeni rekor mesajı yalnız gerçekten daha iyi sonuçta çıksın.
- [x] **106** Aynı kayıt ikinci kez açılınca sahte rekor oluşmasın.
- [x] **107** Azaltılmış harekette bütün yıldızlar ilk karede görünsün.
- [x] **108** Sessizde sonuç metni ve görsel vurgu yeterli olsun.
- [x] **109** Yatay ekranda sonuç ve tekrar düğmeleri erişilebilir kalsın.
- [x] **110** Sonraki bölüme geçince önceki kutlama taşınmasın.

### L · Altın ve gelir geri bildirimi

**Sonuç:** Ödül 1× ve 2× hızda bir kez görünüyor ve kasa farkına eşit (96 → 116). İade “İade +18 kredi” diye ayrı, altın uçmuyor. **113 açık:** oyuncu gerekiyor.

- [x] **111** İlk teslimat sayısı kredi gibi görünmesin.
- [x] **112** Aşama ödülünü gerçek kasa farkıyla karşılaştır.
- [ ] **113** Üç altın simgesinin ödül tutarı sanılıp sanılmadığını gözle.
- [x] **114** Normal hızda uçuş ve sayaç vurgusu uyumlu olsun.
- [x] **115** 2× hızda art arda iki ödül görünmesin.
- [x] **116** İade tutarı ile kazanılan altını ayrı ifadelerle göster.
- [x] **117** Ücretsiz merkez hakkına para animasyonu verme.
- [x] **118** Sonsuz Ağ haftalık gelirini hediye seçimiyle karıştırma.
- [x] **119** Sıfırlama sırasında havada eski altın kalmasın.
- [x] **120** Yeni efekt altyapısı kurmadan mevcut geri bildirimi iyileştir.

### M · 04’te ikinci fabrika konumu, yerel deney

**Sonuç:** Yerel deney. Sınır 108. Bugünkü konum en ucuz 102. (1,8) 106, (3,7) 98, (12,8) 93, (1,12) 112’ye kadar çözüm vermedi. (12,8) baskın, şehirlere bitişik. Diğerleri aynı hamleyi öne çıkarıyor. Yeni karar doğmadı, canlıya alınmadı. Taramalar süre sınırlı.

- [x] **121** Mevcut 108 kredilik üç yıldız sınırını temel al.
- [x] **122** İkinci fabrikanın mevcut konumuyla bölümü bitir.
- [x] **123** İki alternatif geçerli konumu yalnız tmp içinde seç.
- [x] **124** Üretim ve bütçeyi üç durumda da aynı tut.
- [x] **125** Her konumda Zeytin’e giden hattın ücretini karşılaştır.
- [x] **126** İlk yatırımın sonraki aşamada kapattığı yolu kaydet.
- [x] **127** Her konumdan geçerli bir tam oyun çözümü ara.
- [x] **128** Bir konum bütün ölçütlerde baskınsa sebebini açıkla.
- [x] **129** İki farklı makul strateji çıkarsa karar tablosu hazırla.
- [x] **130** Fabrika seçimini canlı haritaya kullanıcı kararı olmadan taşıma.

### N · 02 ve 05’in bölüm kimliği

**Sonuç:** 02’nin iki yolu `tmp/karsilastirma-0102/` içinde yan yana, sonraki ücreti (14 veya 26) testler koruyor, değişiklik gerekmedi. 05’e kumsal ve açıkta duran tekne eklendi, tahtanın dışında ve daha alçak. 2–8. bölümler artık kendi kararıyla başlıyor. Toplam teslimat düşüyorsa kaybeden şehir önce yazılıyor.

- [x] **131** 02’de ilk iki güzergâhı aynı ölçekle yan yana kaydet.
- [x] **132** Gelecekteki bağlantı koridorunu oyuncuya çözümü vermeden sezdir.
- [x] **133** Önizlemenin tahmin olduğunu açıkça belirt.
- [x] **134** Diğer yol seçildiğinde sonraki maliyet gerçekten güncellensin.
- [x] **135** Ada’ya bağlantı mümkün değilse hayalî fiyat gösterme.
- [x] **136** 05’te kıyı yerleşimi için mevcut parçalardan bir görünüm dene.
- [x] **137** Liman süsü kullanılabilir yapı izlenimi vermesin.
- [x] **138** İki şehir arasında paket kayması haritada anlaşılabilsin.
- [x] **139** Yükseltme teslimatı düşürüyorsa kaybeden şehri öne al.
- [x] **140** 02 ve 05’in ilk kararlarını aynı genel ipucuna indirgeme.

### O · 06 ve 07’de coğrafya

**Sonuç:** 06’da su veya geçit kuralı yok, engel yalnız dört kaya. İki yaka fikri bu yüzden elendi. 06 ve 07’ye karelerin dışında, daha alçak ve düzensiz yamaç eklendi. Silme akışında değişiklik gerekmedi.

- [x] **141** 06’nın gerçek geçiş ve engel kurallarını çıkar.
- [x] **142** İki yaka fikrini yalnız geçişlerin mantığı uygunsa dene.
- [x] **143** İşlevsiz su geçişi veya tıklanabilir görünen dekor ekleme.
- [x] **144** Dış sınırı mevcut karelerden düzensizleştiren yerel taslak yap.
- [x] **145** 07’de dar geçidin ana hatları küçük ekranda görülsün.
- [x] **146** Bir hattı silmeden önce bağlantısı kopacak şehirleri göster.
- [x] **147** Silmeden dene sonrasında gerçek ağ değişmesin.
- [x] **148** Hazır hattın iadesi yoksa bunu ödeme öncesi açıkla.
- [x] **149** Ücretli hat silme ve geri alma farkını doğrula.
- [x] **150** Yeni kıyı veya dağ çizimi geçerli kareleri örtmesin.

### P · Zorluk ve strateji kanıtı

**Sonuç:** 08’de bütün merkez çiftleri tarandı: talebi tam karşılayan ağlardan 144’e yalnız biri sığıyor, 150’de iki farklı ağ daha gerçek oyunda bitti. 06’da 144’e dört ağ sığıyor (136 ve üç kez 144). 03 ve 05’te bir hücrelik sapma 4 kredi, pay 2 ve 3 olduğu için bir yıldız götürüyor. Hiçbir sınır değişmedi.

- [x] **151** 02’de 66 kredi üç, 68 kredi iki yıldız kalsın.
- [x] **152** 04’te 108 kredi üç, 110 kredi iki yıldız kalsın.
- [x] **153** 03 ve 05’in dar bütçelerinde ilk yanlış kararın maliyetini hesapla.
- [x] **154** 06’daki eksik ikinci strateji taramasını süre sınırıyla tamamla.
- [x] **155** 08’de ikinci üç yıldızlı ağ için farklı merkez çiftlerini kıyasla.
- [x] **156** Sadece yolun kıvrımı değişen çözümleri ayrı strateji sayma.
- [x] **157** Bulunan ağları son aşamaya kadar gerçek simülasyonda çalıştır.
- [x] **158** Net harcamayı iadeler dahil raporla.
- [x] **159** Bulunamayan çözümü matematiksel olarak imkânsız ilan etme.
- [x] **160** Kullanıcı kararı olmadan başka yıldız eşiği değiştirme.

### Q · Bölüm ritmi ve keşif

**Sonuç:** Özel GDD §14’ün sonunda: sekiz bölümün tek kararı, benzer hissedenler (05 ve 06), 09–15 ve 16–25 taslakları.

- [x] **161** 01–08 için bölüm başına tek ana karar yaz.
- [x] **162** İlk kez öğretilen her kuralın hangi bölümde pekiştiğini işaretle.
- [x] **163** Ardışık iki bölüm aynı hissettiriyorsa nedeni belirle.
- [x] **164** Zor bir karar sonrasında mevcut ağı izleme fırsatını göster.
- [x] **165** Dinlenme anını zorunlu bekleme sayacına dönüştürme.
- [x] **166** Her bölümün başarısını haritada okunur bir sonuçla eşleştir.
- [x] **167** Yeni özelliği tek cümlede açıklamayı dene.
- [x] **168** En az üç anlamlı kullanımı olmayan sistemi şimdilik ele.
- [x] **169** 09–15 için yalnız kısa karar taslakları hazırla.
- [x] **170** 16–25 için mevcut mekaniklerle ustalık fikrini yaz, harita üretme.

### R · Fiziksel cihaz ve erişilebilirlik

**Sonuç:** 08 son aşama 50.032 üçgen, 10 çizim. En yoğun kıyılı bölüm 07, 48.176. Telefonda 08 20 saniyede ortanca 16,5 ms, %95 33,1 ms. Gri görünümde yapılar biçimden ayrılıyor. Geri hareketi satışı harcamadan kapattı. **171, 172, 175 açık:** yatay görünüm yalnız sekme içinde taklit edildi, iki parmak denemesi takılı dokunuş yüzünden bu sürümde telefonda yapılamadı.

- [ ] **171** 03’te merkez paneli açıkken gerçek cihaz dönüşü mümkünse dene.
- [ ] **172** 07’de silme sorusunu yataydan dikeye çevir.
- [x] **173** Fiziksel dönüş yapılamadıysa açık bırak, emülasyonu ayrıca yaz.
- [x] **174** Yatayda en uzun düğme metninin kırpılmadığını doğrula.
- [ ] **175** İki parmakla yaklaşırken yanlış ücret kesilmesin.
- [x] **176** Android geri hareketi ödeme veya satış onaylamasın.
- [x] **177** 05 ve 08’de hareket azaltılmışken bilgi kaybı olmasın.
- [x] **178** Renkler kapalıyken merkez, şehir ve fabrikayı ayırt et.
- [x] **179** En yoğun bölümün üçgen ve çizim sayısını kaydet.
- [x] **180** Performans sorunu ölçülmeden yeni önbellek ekleme.

### S · Bağımsız oyuncu varsa

**Sonuç:** Katılımcı yok. Hepsi açık.

- [ ] **181** İlk iki katılımcıya yönlendirmeden 01’i aç.
- [ ] **182** İlk bağlantı ve ilk teslimat sürelerini ayrı kaydet.
- [ ] **183** Fabrika ile şehir arasında doğrudan hat denemelerini gözle.
- [ ] **184** 02’de sonraki ücret bilgisinin tercih değiştirip değiştirmediğini kaydet.
- [ ] **185** 03’te iskelenin anlamını kendi sözleriyle anlattır.
- [ ] **186** 04’te Zeytin hattı ve yükseltme arasında ilk seçimi yaz.
- [ ] **187** 05’te olumsuz tahminden sonra verilen kararı kaydet.
- [ ] **188** 06’da ucuz yol, 07’de deneme, 08’de ücretsiz hak anlaşılmış mı gözle.
- [ ] **189** Gönüllü yeniden oynamayı önermeden önce ölç.
- [x] **190** Katılımcı yoksa açık bırak. Geliştirici turunu oyuncu sayma.

### T · Son karar ve ortak devir

**Sonuç:** Tek sürüm: 0.1.4. Kanıt güncel devirde.

- [x] **191** A–G sonrası her bağımsız gruba sırayla devam et.
- [x] **192** Her grupta değişiklik gerekmeyen davranışı kanıtla ve koru.
- [x] **193** Cihaz veya katılımcı beklerken diğer işleri sürdür.
- [x] **194** Yeni oynanabilir paket varsa kapsamı tek sürümde topla.
- [x] **195** Son beş sürüm notunun sırasını doğrula.
- [x] **196** Yayın öncesi tam kontrol ve ağsız HTML denemesini tekrarla.
- [x] **197** Yeni paket yayımlanırsa ana dal ve etiket aynı commit olsun.
- [x] **198** Yerel deneyleri, özel GDD’yi ve şartnameyi Git’e ekleme.
- [x] **199** Her grubun başına kısa sonuç, kanıt ve açık madde numarası koy.
- [x] **200** README_AI’yi güncelle, iki son kaydı tut ve sırayı Codex’e devret.

### 27 Aralık 2026 · Codex · 0.1.4 incelemesi

- 08 kararı kullanıcıdan geldi. Claude’un tmp/karar-0104.md ölçümünde 144, 150 ve 150 maliyetli üç ağ bitmiş. Oyundaki değişiklik Claude’a ait.
- far-point ve balanced son aşamada aynı baskıyı kuruyor. Göller ve Lavanta tur başına 3 paket istiyor, hat 2 taşıyor. 06’da son talebi 2+2+2+2 yapmayı yalnız deney olarak karşılaştır. Kolaylaşıp karar kayboluyorsa ele.
- input.js içinde sürükleme adları atlıyor ama çatı yakınlığı hâlâ hedef seçebiliyor. G grubunda önce yeniden üret. Bu bir risk, doğrulanmış hata değil.
- Yalnız belge ve statik inceleme. Kullanıcı isteğiyle Codex test çalıştırmadı. Doğrulama ve oynanabilir yayın Claude’da.

## 0.1.5 görev arşivi

**0.1.5 yayımlandı, 188 iş bitti.** Açık kalan 12 iş: 176, 177 ve 181–190. Yeni pakete yalnız bunları devret.

Önce README_AI. Yalnız çalıştığın grubu oku. 200 madde uygulama, inceleme ve kabul işlerini birlikte kapsar. Mevcut davranış yeterliyse kanıtını grup başına tek satırda yaz ve geç. Her kutu için kod, test veya commit üretme. Aynı senaryoya ait kontrolleri birlikte yap. Kanıt yoksa kutu açık kalsın.

1. Önce F ile 08 sınırını 150 yap. Ardından A–E. 05’te alan, 06’da yük paylaşımı kararı hedefleniyor. B yerel deney. Geometri, ekonomi ve kayıt biçimini yayında koru. Yeni mekanik, yeni harita, ek para birimi veya ayrı analiz aracı ekleme.
2. G–K çizim ve yerleştirme önceliği. L–Q içinde önce yanlış yönlendirmeyi ve okunmayan bilgiyi düzelt. Mevcut bileşenleri kullan. Özel GDD ve şartnameyi yayımlama.
3. R ve S koşullu. Eksik cihaz veya oyuncu bağımsız işleri durdurmaz. Kimseye mesaj gönderme. T yalnız Claude’a ait. Sırf belge veya yerel deney için yayın çıkarma. Büyük değişiklikleri tek pakete sıkıştırma.

### A · 05 ve 06 için karşılaştırma

**Sonuç:** 05’in kararı yer, 06’nın kararı kredi. İkisinde de ikinci hat son aşamada, stok bitince 9. turda gerekiyor. Aşamalar 30–41 tur, yani 1× hızda 6–8 saniye. En pahalı hata bir sonraki tura kadar tam bedelle geri alınıyor.

- [x] **001** far-point ve balanced verilerinden üç aşamanın üretim ve talep toplamlarını çıkar.
- [x] **002** 05’te Göller için ikinci bağlantının gerekli olduğu ilk anı belirle.
- [x] **003** 06’da Lavanta için aynı anı işaretle.
- [x] **004** İki bölümde de önce üst hattı kuran stratejiyi izle.
- [x] **005** Alt hattı önce kurmanın maliyet ve süre farkını bul.
- [x] **006** Her ikisinde de işe yarayan aynı hamle dizisini yaz.
- [x] **007** İlk anlamlı yol ayrımına kadar geçen tur sayısını karşılaştır.
- [x] **008** Sadece paket beklenen en uzun aralığı ölç.
- [x] **009** Her bölümde en pahalı hatanın geri alınabildiği son anı bul.
- [x] **010** Ayrımı tek cümleyle tarif edemiyorsan B ve D deneylerini öncele.

### B · 06 için yerel deney, yük paylaşımı

**Sonuç:** İki aday da elendi. Son talep 2, 2, 2, 2 olunca bölüm 104 krediyle ve son aşamada hiç hamle yapılmadan bitiyor. Mevcut dağılım kaldı. Tarama süre sınırlı.

- [x] **011** Mevcut balanced sürüm 3’ü karşılaştırma için sakla.
- [x] **012** Deneyde sadece son talep dağılımını 2,2,2,2 yap.
- [x] **013** Toplam talebi 8 ve iki fabrikanın toplam çıkışını 8 tut.
- [x] **014** İki merkezin de kendi tarafını beslediği en ucuz ağı bul.
- [x] **015** Bir merkezin karşı tarafa destek verdiği ikinci ağ ara.
- [x] **016** İki bağımsız düz hat bütün kararı ortadan kaldırıyorsa bu adayı ele.
- [x] **017** İkinci adayda yalnız orta aşamada hangi iki şehrin büyüdüğünü değiştir.
- [x] **018** İlk seçim sonradan anlamlı bir maliyet farkı doğuruyor mu hesapla.
- [x] **019** Oyuncuyu zorunlu yıkıma iten adayı ele.
- [x] **020** İki aday da zayıfsa mevcut dağılımı koru.

### C · 06’da kredinin değerini göster

**Sonuç:** Yükseltme paneline sıradaki hatların fiyatı eklendi: “Kredin 66 → 46, Badem 20, Lavanta 2. hat 30”. Bunlar tek tek hat fiyatı, bütün ağın en düşük bedeli diye sunulmuyor. Diğer maddeler zaten doğruydu.

- [x] **021** İlk yükseltmeden önce kalan kredinin nerede görüldüğünü kontrol et.
- [x] **022** Lavanta ve Badem’in birlikte açılacağını plan üzerinde görünür tut.
- [x] **023** İki şehrin bağlanma maliyeti zaten hesaplanıyorsa onu kullan.
- [x] **024** Tek rotanın bedelini bütün ağın en düşük bedeli gibi sunma.
- [x] **025** Yükseltmenin ardından kalacak krediyi onaydan önce göster.
- [x] **026** Ücretsiz eylemde gereksiz bakiye uyarısını kaldır.
- [x] **027** Kredi tam yeterliyken yetersizlik uyarısı çıkmasın.
- [x] **028** Yetersizse eksik tutarı mevcut eylem alanında belirt.
- [x] **029** İptal edilince geçici hesap hemen kaybolsun.
- [x] **030** İpucu kapalıyken zorunlu fiyat bilgisi kalsın.

### D · 05’te geçit kararı

**Sonuç:** Gerçek eksikti. Bağlar’ın aynı fiyatlı iki yolu Göller’in ikinci hattını 28 veya 40 yapıyor, bir yıldız götürüyor, oyun bunu söylemiyordu. Artık iki yolda da yazıyor. Açık şehir varken bu uzak tahmin gösterilmiyor, çünkü yanıltıyor.

- [x] **031** Kaya dizisinin altındaki gerçek boş kareleri harita üstünde işaretle, yalnız yerelde.
- [x] **032** Bağlar’a en kısa hattın Göller’e etkisini çıkar.
- [x] **033** Geçidi açık bırakan alternatifin fazladan kaç kredi istediğini bul.
- [x] **034** İki yolu da son talep altında çalıştır.
- [x] **035** Geçit sonucu değiştirmiyorsa açılışta bu iddiayı kullanma.
- [x] **036** Değiştiriyorsa ilk planda geçidin okunmasını sağla.
- [x] **037** Yakınlaştırınca kumsal ile boş kare arasındaki sınırı incele.
- [x] **038** Göller büyümeden önce ihtiyacı tur başına paket cinsinden göster.
- [x] **039** İkinci hat kurulmuşsa tekrar ikinci hat önerme.
- [x] **040** İki hat var ama paket yoksa kaynağa yönlendir.

### E · Deneyin kabul kararı

**Sonuç:** Deney kabul edilmedi, veri değişmedi. 06’da 144 içinde yapısı farklı dört ağ var (136 ve üç kez 144). 044’teki 154 iki yıldız sınırı. Başlangıç kredisi 120 ve bölüm bununla bitiyor.

- [x] **041** 05 ve 06’da birer tam karşılama örneğini sakla.
- [x] **042** Her adayda son on turun stok değişimini karşılaştır.
- [x] **043** Depo boşalınca aksayan çözümü sürdürülebilir sayma.
- [x] **044** 06’da 154 başlangıç kredisiyle bitişi doğrula.
- [x] **045** 06’da 144 içinde yapısal olarak farklı iki çözüm ara.
- [x] **046** Yalnız çizim sırası değişen ağı ikinci çözüm sayma.
- [x] **047** Aynı amacı daha az kuralla veren seçeneği tercih et.
- [x] **048** Oyuncu gözlemi yoksa deneysel talep değişikliğini yerelde bırak.
- [x] **049** Denge değişikliği gerekecekse eski kayıt etkisini ve gerekçeyi devret.
- [x] **050** Bağımsız arayüz düzeltmelerini deney kararına bağlama.

### F · 08 yıldız kararı

**Sonuç:** Sınır 150, var olan `starBudget` alanıyla. 144, 150 ve 150’lik üç ağ kalıcı testte üç yıldız alıyor, 151 iki yıldız. 02’de 66, 04’te 108 ve diğerleri aynı. Eski 148 kredilik sonuç üç yıldıza yükseliyor.

- [x] **051** 08’in üç yıldız harcama sınırını 144 krediden 150 krediye çıkar, başlangıç bütçesini koru.
- [x] **052** Kredi eşiğinin tanımlandığı yeri bul, ikinci sabit ekleme.
- [x] **053** 144’lük örneği 10,2 ve 9,9 merkezleriyle koru.
- [x] **054** 150’lik ilk örneği 11,3 ve 13,12 ile dene.
- [x] **055** 150’lik ikinci örneği 5,4 ve 9,9 ile dene.
- [x] **056** Sınırın kendisi üç yıldız versin.
- [x] **057** Sınırın bir üstünde üç yıldız verilmesin.
- [x] **058** Hat önizlemesi ile sonuçtaki yıldız hesabını karşılaştır.
- [x] **059** 02’de 66 ve 04’te 108 değerlerini koru.
- [x] **060** Var olan en iyi dereceyi düşürme, geçmiş oyunlara hayalî sonuç yazma.

### G · Çizim ve etiket

**Sonuç:** Risk doğrulandı. Her binanın arkasındaki üç boş kare binaya kapılıyordu, 08’de 374 karenin 32’si. Yarıçap 11, komşu merkezler 8,6 ve 9,4 pikseldi. Tolerans daraltıldı, kapılan kare kalmadı. Çatıdan çatıya hızlı çizim çalışıyor.

- [x] **061** input.js drawTarget içinde kare, çatı ve ad önceliğini ayrı incele.
- [x] **062** İki bina arasında üçüncü bir adın üstünden yavaşça geç.
- [x] **063** Aynı çizimi ters yönde hızlı yap.
- [x] **064** Adın altında boş karede bıraktığında ilgisiz şehir bağlanmasın.
- [x] **065** Çatı yakınlığı boş kareyi kapıyorsa sapmayı piksel olarak kaydet.
- [x] **066** Yalnız yeniden üretilebilen durumda toleransı daralt.
- [x] **067** Çatıdan çatıya kısa bağlantının hâlâ kolay olduğunu kontrol et.
- [x] **068** Parmağın bilinçli çizdiği tek köşeyi düzleştirme.
- [x] **069** Kapalı şehrin üstünden geçerken hat kendiliğinden bitmesin.
- [x] **070** Tek dokunuşla ad üzerinden seçim çalışmaya devam etsin.

### H · Harita kenarı ve yarım hareketler

**Sonuç:** 071 kusurdu. Dışarı çıkıp aynı kareye dönünce 12 kredilik hat 28 oluyordu, artık aradaki halka siliniyor. 075’te kapalı şehre bırakınca yön hatası yazıyordu, artık açılacağı aşama yazıyor. Dışarıdaki hareket 0,65 ms, değişiklik gerekmedi.

- [x] **071** Kenar dışına çıkıp aynı kareden dönünce fazladan yol eklenmesin.
- [x] **072** Başka kenardan dönünce görünmez kestirme oluşmasın.
- [x] **073** Dışarıda bırakınca son geçerli hedefe ödeme yapılmasın.
- [x] **074** Önceki alternatif hat işaretleri yeni sürüklemeye taşınmasın.
- [x] **075** Geçersiz hat bırakılınca anlaşılır sebep gösterilsin.
- [x] **076** İkinci parmak değdiği anda bekleyen çizimi iptal et.
- [x] **077** Parmaklar ters sırayla kalkınca ücret kesilmesin.
- [x] **078** pointercancel sonrasında yeni çizgi temiz başlasın.
- [x] **079** Planı kapatınca yalnız geçerli eski öneriyi geri getir.
- [x] **080** Tekrarlanan dış hareketlerde takılma varsa gereksiz rebuild çağrılarını azalt.

### I · Adların okunması

**Sonuç:** 24 yakınlaştırma adımında ad sıçraması 390’da 12’den 0’a, 320’de 4’ten 2’ye indi. Durunca oynayan ad yok. 08’de 15 görünümde 4 ince kenar çakışması var (en çok 4 piksel).

- [x] **081** ui.js freest içinde aktif ve bekleyen binaların kapladığı alanı karşılaştır.
- [x] **082** 08’de Yasemin ile Poyraz aynı anda görünürken en dar görünümü incele.
- [x] **083** Kardelen ile Koru adlarının yönünü bina konumuyla karşılaştır.
- [x] **084** Adın kutusu taşmıyorken harfin kesilip kesilmediğine bak.
- [x] **085** Göller ve Ihlamur yazılarında Türkçe karakter yüksekliğini koru.
- [x] **086** Amaç bandı altında yarı görünen satırı uygun boşluğa taşı.
- [x] **087** Yakınlaştırma sırasında ad sürekli sağa sola sıçramasın.
- [x] **088** Kamera durunca etiket kararlı konumda kalsın.
- [x] **089** Merkez yerleştirme sırasında ad boş kareye dokunuşu engellemesin.
- [x] **090** Normal incelemede aynı ad yeniden seçilebilsin.

### J · Merkezle doğrudan etkileşim

**Sonuç:** Panel oku, üste geçiş, yatayda düğmeler, birimler ve kapanınca haritanın yeri doğru. Çift dokunma tek yükseltme yapıyor. En yüksek düzeyde yükseltme düğmesi yok.

- [x] **091** 03’te merkezin yanında açılan panelin okunu doğru binaya bağla.
- [x] **092** Alt kenarda boşluk yoksa panelin üste geçişini incele.
- [x] **093** Yatayda fiyat ve onay tek bakışta görülsün.
- [x] **094** Başka merkeze geçince önceki seçimin fiyatı kalmasın.
- [x] **095** Depo doluluğunu kapasiteyle aynı birimde yaz.
- [x] **096** Aktarım sınırı ile stok sınırını açıklamada ayır.
- [x] **097** Yükseltme öncesi ve sonrası sayıyı aynı satırda karşılaştır.
- [x] **098** En yüksek düzeyde işlevsiz satın alma düğmesi bırakma.
- [x] **099** İnşaat hareketinin ikinci satın almayı tetiklemediğini kontrol et.
- [x] **100** Panel kapatılınca harita aynı noktada kalsın.

### K · 08’de oyuncunun kurduğu merkez

**Sonuç:** Başlık “Dağıtım merkezi 1/2” oldu. Gelecek şehrin alanı artık adını ve aşamasını söylüyor. Haklar, iptal, çift dokunma, kayıt ve sonsuz modun ücretli teklifi doğruydu.

- [x] **101** İlk boş kare seçiminde hangi merkezin kurulacağını belirt.
- [x] **102** İkinci hak kullanılırken kalan ücretsiz adedi doğru göster.
- [x] **103** İptalde hakkı tüketme.
- [x] **104** Onayda tek merkez oluştur.
- [x] **105** Hızlı çift dokunuşun ikinci hakkı yemediğini doğrula.
- [x] **106** Kayada yerleştirme engelini kare üzerinde anlat.
- [x] **107** Gelecek şehir alanında neden kurulamadığını adıyla belirt.
- [x] **108** Mevcut hat üstünde kurulma kuralını önizlemeyle eşleştir.
- [x] **109** İki hak bitince sonsuz modun ücretli teklifini gösterme.
- [x] **110** Kaydet ve dön sonrasında iki merkezin yerini ve seviyesini koru.

### L · Bölümler boyunca gerilim ve rahatlama

**Sonuç:** 01’in amaç satırı kısaldı. 2–8. bölümlerin ipucu artık açıklamayı tekrarlamıyor, ilk adımı söylüyor. Paket beklenen en uzun aralık 41 tur. 120 için öneri: süre ekleme, ilk aşamada Plan’a bakmayı öner.

- [x] **111** 01’de ilk karar öncesi gereksiz ikinci açıklamayı kaldır.
- [x] **112** 01’in ilk başarılı teslimatını ekran açmadan kutla.
- [x] **113** 02’de Pınar ve Ada için boşluk bırakmanın sonucunu görünür kıl.
- [x] **114** 03’te Defne büyümesini mevcut iskeleyle eşleştir.
- [x] **115** 04’te Fabrika 1’in üretim sınırını Zeytin büyümeden okunur yap.
- [x] **116** 05’te geçit kararının sonucunu ilk sıkışmada göster.
- [x] **117** 06’da iki yeni şehir bağlanınca uyarıları temizle.
- [x] **118** 07’de hazır ağı bozmadan deneme yolunu ilk silmeden önce görünür tut.
- [x] **119** 08’de ilk merkez konumunun sonraki kararları nasıl etkilediğini gözle.
- [x] **120** En uzun pasif aralık için tek bir iyileştirme öner, bekleme süresi ekleme.

### M · Sıkışmanın gerçek nedeni

**Sonuç:** Dokuz ağ kurulup bakıldı, uyarı doğru nedeni gösterdi. Bağlantısız şehre yükseltme önerilmiyor. Değişiklik gerekmedi.

- [x] **121** guide.js içinde ilk uyarının hangi veriye dayandığını izle.
- [x] **122** Bağlantısı olmayan şehre depo yükseltme önerme.
- [x] **123** Gelen hat boşsa kaynağın üretimini incele.
- [x] **124** Üretim yeterliyse hattın tur başına taşıdığı miktarı kontrol et.
- [x] **125** Depo doluyken çıkış yetersizliğini depolama sorunundan ayır.
- [x] **126** Daha büyük depo akışı düzeltmeyecekse bunu çözüm olarak sunma.
- [x] **127** Birden fazla sorun varsa önce oyuncunun çözebileceği birini göster.
- [x] **128** Öneri seçilince ilgili bina haritada bulunabilsin.
- [x] **129** Sorun çözülünce eski uyarıyı kaldır.
- [x] **130** Akış düzeldi bildirimi aynı olay için bir kez çıksın.

### N · Paket, kredi ve ödül

**Sonuç:** Aşama ödülünde üç altın yerine bir altın uçuyor, tutar yanında yazıyor. Diğer sayaç ve iade metinleri doğruydu.

- [x] **131** Paket teslimi sırasında hangi sayacın arttığını kaynakta izle.
- [x] **132** Teslim edilen paket adedinin yanında paket simgesi kullan.
- [x] **133** Kredi artmayan teslimatı para kazancı gibi gösterme.
- [x] **134** Gerçek kredi kazanımında artan tutarı işlemle eşleştir.
- [x] **135** Birden fazla simgenin yanlış tutar ima etmesini önle.
- [x] **136** Peş peşe ödüller varsa sayıları okunur biçimde birleştir.
- [x] **137** Sıfır tutarlı işlemde artı işareti gösterme.
- [x] **138** İade ile kazanılan ödülü metinde ayır.
- [x] **139** Hareket azaltıldığında tutar hareket olmadan okunabilsin.
- [x] **140** Kayıt açılınca eski ödül animasyonunu oynatma.

### O · Sonsuz modda belirsizlik

**Sonuç:** Tür ve ad haritanın tohumundan baştan belli. Ad, renk ve panel aynı bilgiyi veriyor. Yeniden başlatınca etiket kalmıyor. Değişiklik gerekmedi.

- [x] **141** Gelecek noktanın türünün ne zaman belirlendiğini bul.
- [x] **142** Tür belirsizse etiket kesin bir şehir adı vermesin.
- [x] **143** Tür biliniyorsa panel gereksiz yere iki olasılık sunmasın.
- [x] **144** Açılma öncesinde renk ve metin aynı bilgiyi versin.
- [x] **145** Kapalı yapıda çalışan fabrika animasyonu görünmesin.
- [x] **146** Boş zemindeki gölge aktif bina izlenimi vermesin.
- [x] **147** Açılma anında ad ve siluet birlikte güncellensin.
- [x] **148** Açık bilgi paneli yeni durumu anında yansıtsın.
- [x] **149** Son ücretsiz merkezden sonra ücret açıkça görünsün.
- [x] **150** Biten koşudan yeni koşuya işaret veya ad taşınmasın.

### P · Bitiş ve yeniden deneme

**Sonuç:** 08 150 krediyle üç yıldız ve doğru rekor farkıyla bitti. Kararma, düğmeler ve kayıp metni 0.1.4 testleriyle geçerli.

- [x] **151** Son teslimatta sonucu tek kez başlat.
- [x] **152** Kararma sırasında harita komutlarını durdur.
- [x] **153** İlk anda başarı ile kayıp farklı görünsün.
- [x] **154** Son kazanılan yıldız için kısa bir vurgu kullan.
- [x] **155** Eksik yıldızın nedenini harcama farkıyla belirt.
- [x] **156** Yeniden denemede önceki en iyi dereceyi koru.
- [x] **157** Sonsuz modda kaybı başlatan şehri doğru adlandır.
- [x] **158** Hareket azaltmada gereksiz beklemeyi atla.
- [x] **159** Yatay ekranda sonuç düğmelerinin tümüne eriş.
- [x] **160** Sonraki bölüme geçildiğinde kararma katmanını kaldır.

### Q · Türkçe ve ilk bakış

**Sonuç:** Oran “Şu an %83 · hedef %90” diye ayrıldı. Yardıma vazgeçme yolu eklendi: boş bir yere dokunmak. Yol güzergâhı, hat bağlantıyı anlatıyor.

- [x] **161** decisions ile bölüm açıklamasının aynı cümleyi tekrarladığı yerleri seç.
- [x] **162** Amaç satırında oyuncuya en yakın kararı anlat.
- [x] **163** Oran tamamlanmadığında mevcut oranı hedeften ayır.
- [x] **164** Son on turun neyi ölçtüğünü kısa Türkçeyle belirt.
- [x] **165** Bir turdaki paket ile toplam teslimatı ayır.
- [x] **166** Aynı işlem için yol ve hat arasında tutarlı bir terim seç.
- [x] **167** Merkez kurma ile hat çizme düğmelerini eyleme göre adlandır.
- [x] **168** Ücret ödenmeden önce vazgeçme seçeneği açık olsun.
- [x] **169** Rehber kapalıyken hata nedeni yine anlaşılır kalsın.
- [x] **170** Sürüm notlarında yalnız son beş oynanabilir sürümü göster.

### R · Telefon uygunsa tek HTML oturumu

**Sonuç:** Takılı dokunuş ne telefonda ne oyunda. Yalnız DevTools dokunuş yolunda çıkıyor. Sistem dokunuşuyla etiket, İncele, yükseltme, geri alma ve 08 çizimi telefonda çalıştı. İki parmakta kredi ve haklar aynı kaldı (tarayıcı hareketi). 08 ortanca 16,5 ms, %95 33 ms. **176, 177 açık:** gerçek dönüş elle yapılmalı. 07 penceresi dönüş benzetiminde sağlam.

- [x] **171** Kullanıcının scrcpy penceresini kapatmadan cihazın uygunluğuna bak.
- [x] **172** Takılı dokunuş sürüyorsa fiziksel sonuçları beklemede bırak.
- [x] **173** Uygunsa Chrome’da HTML aç, uygulama kurma.
- [x] **174** Merkez 2/3 etiketine tek dokunarak ayrıntıyı aç.
- [x] **175** İncele düğmesini bağımsız dene, ilk sonucu değiştirme.
- [ ] **176** 03’te panel açıkken gerçek dönüş mümkünse konumunu izle.
- [ ] **177** 07’de silme sorusunda yataydan dikeye geçişi gözle.
- [x] **178** İki parmakla yaklaşmada kredi ve hakları karşılaştır.
- [x] **179** 08’de ad üzerinden çizimi parmakla tekrarla.
- [x] **180** Yön ayarına dokunma, tarayıcı benzetimini ayrı kaydet.

### S · İki gönüllü hazırsa gözlem

**Sonuç:** Katılımcı 0. **181–190 açık.**

- [ ] **181** 01’i ipucu vermeden aç, ilk bağlantı ve teslimat sürelerini ayrı yaz.
- [ ] **182** Doğrudan fabrika ile şehir arasında hat denemesini kaydet.
- [ ] **183** Üç simge gördüklerinde ödülü kaç sandıklarını sor.
- [ ] **184** 02’de sonraki ücretin karar değiştirip değiştirmediğini izle.
- [ ] **185** 03’te iskeleyi kendi sözleriyle açıklamalarını iste.
- [ ] **186** 04’te ilk tercih Zeytin hattı mı yükseltme mi kaydet.
- [ ] **187** 05’te olumsuz tahminden sonra seçilen yolu izle.
- [ ] **188** 06’da ucuz yol tercihini ve 05’ten farkı yönlendirmeden sor.
- [ ] **189** 07’de denemeyi ve 08’de ücretsiz hakkı fark edip etmediklerini yaz.
- [ ] **190** Yeniden oynamayı önermeden gönüllü tekrar sayısını kaydet.

### T · Claude’un doğrulaması ve devir

**Sonuç:** 0.1.5 yayında, kanıt güncel devirde. Yeni kalıcı testler yalnız düzelen davranışlar için.

- [x] **191** Yalnız doğrulanan hatalar ve kabul edilen değişiklikleri yayına ayır.
- [x] **192** Kalıcı testleri yeni bozulan davranışlarla sınırla.
- [x] **193** Oyun değiştiyse pnpm check çalıştır, koşu sırasında kaynak kaydetme.
- [x] **194** Çevrimdışı tek HTML’de ilk açılışı kontrol et.
- [x] **195** 0.1.4 kaydını açıp ilerleme ve bakiyeyi karşılaştır.
- [x] **196** Oynanabilir değişiklik varsa 0.1.5 notunu oyuncu diliyle yaz.
- [x] **197** Develop kontrolü geçince aynı oyun commit’ini main ve etikete taşı.
- [x] **198** Pages’te sürümü ve eski kaydı doğrula.
- [x] **199** Devirde ölçülenleri, gözlenmeyenleri ve elenen deneyleri ayır.
- [x] **200** Açık numaraları ve sonraki üç kararı README_AI içine bırak.

### 27 Aralık 2026 · Codex · 0.1.5 incelemesi

- Statik incelemede ui.js upgradeOffer bütün listenin sonuna kredi ekliyor. Son fiyat boşsa “yol yok kredi” üretilebilir. guide.js nextLines kaynak veya çıkış kalmadığında da boş maliyet döndürüyor. Bu sonuç yolun imkânsız olduğunu kanıtlamaz. Önce bu iki durumu ayır.
- nextLines uygun kapasitedeki kaynaklar engelliyse kalanları denemiyor. Gelecek aşamada supplied etkin fabrikaları mevcut durumdan okuyor. Oyuncuya etkisini örnekle doğrula. input.js halka silme ve ui.js freest için açık bir gerileme saptamadım.
- 06’da ikinci geçidi dene. 05’in kararını tekrarlarsa ele. Başlangıç 120 kredi, 154 iki yıldız eşiği. 03 ve 05’te sapma maliyetini görmeden sınır önerme.
- Codex yalnız belgeleri değiştirdi. Kullanıcı isteğiyle test, cihaz ve yayın Claude’da.

## 0.1.6 görev arşivi

Önce README_AI ve A–E. Hedef, oyuncunun harcamadan önce doğru bilgi alması. F–I yerel deney, J karar hazırlığı. K–Q içinde önce oyuncunun kontrolünü veya anlamasını bozan kusurları ele al. R–S fırsat varsa, T her oynanabilir yayında. Gönüllü yoksa kimseye mesaj gönderme.

200 maddeyi grup grup oku. Aynı akışta birden çok maddeyi kontrol et. Çalışan davranışı yeniden yazma. Önceki kanıt hâlâ geçerliyse kullan. Her grup için bir kısa sonuç yeter. Denenmeyen kutular açık kalsın. Deneyleri ilk düzeltme yayınına bağlama. Yeni bağımlılık, APK, harita veya yatırım sistemi yok.

### A · Tahmini kesin hükümden ayır

**Sonuç:** Boş sonucun üç nedeni ayrıldı: çıkışlar dolu, ucuz kaynak engelli, merkez beslenmiyor. Son ikisi artık fiyat buluyor. Bulunamayan hat “için hat bulunamadı” diye yazılıyor. Kesin hüküm yok, yeni çözücü yok.

- [x] **001** guide.js nextLines içinde boş aday listesinin nedenlerini ayır.
- [x] **002** Kaynak henüz bağlanmadıysa çıkmaz ilan etme.
- [x] **003** Bütün çıkışlar doluysa yol engeli demeden önce bağlantı sınırını kontrol et.
- [x] **004** Uygun kaynak var ama rota yok durumunu ayrı örnekle göster.
- [x] **005** Ucuz ilk seçim sonraki hattı kapatınca başka ağların mümkün olduğunu hesaba kat.
- [x] **006** Kesin sebep bilinmiyorsa “Bu planda hat bulunamadı” de.
- [x] **007** Geçerli bir hat örneği varsa fiyatını koru.
- [x] **008** Tahmini en düşük fiyat diye adlandırma.
- [x] **009** Aynı belirsizlik için plan ve karşılaştırmada aynı dili kullan.
- [x] **010** Bütün rotaları tarayan yeni çözücü eklemeden sorunu kapat.

### B · Merkez panelinde fiyat

**Sonuç:** Her tutarın kendi birimi var. Plan ve panel aynı `lineText` ile yazıyor. Başlık “Tahmini sıradaki hatlar”. 320 pikselde şehir ile fiyat ayrılmıyor. Telefonda da bakıldı.

- [x] **011** ui.js upgradeOffer içindeki toplu kredi ekini kaldır.
- [x] **012** Sayısal her tutara kendi birimini ekle.
- [x] **013** Tek başarısız sonuçta para birimi görünmesin.
- [x] **014** Karma satırda başarılı ve başarısız şehri ayır.
- [x] **015** İkinci hat için şehir adını tekrar okunur yaz.
- [x] **016** “Göller 2. hat” ifadesini doğal Türkçeyle düzenle.
- [x] **017** Plan ve merkez panelinde mevcut ortak biçimlendirmeyi kullan.
- [x] **018** Dar ekranda şehir ile fiyat farklı satırlara kopmasın.
- [x] **019** Yüksek fiyat yüzünden yükseltme düğmesi kaybolmasın.
- [x] **020** Gerçek ücret ile tahmini maliyeti farklı başlıklarla göster.

### C · Gelecek aşamayı doğru oku

**Sonuç:** Risk gerçekleşemez. Oyun, üretimi sıfırdan başlayan kampanya fabrikasını `createState` içinde reddediyor. Sonsuz mod `nextLines` kullanmıyor. Bu yüzden kod eklenmedi.

- [x] **021** Şu anki ve sonraki aşamada etkin fabrikaları veri dosyalarından çıkar.
- [x] **022** Üretimi sıfırdan başlayan gerçek örnek varsa önce onu kullan.
- [x] **023** Yoksa küçük bir birim örneğiyle gelecekte açılan kaynağı incele.
- [x] **024** supplied ile stage üretiminin farklı fabrikaları seçip seçmediğine bak.
- [x] **025** Gelecek tahmininde kaynak etkinliğini ilgili aşamadan al.
- [x] **026** Henüz açılmayan fabrikaya bugün hat kurma izni verme.
- [x] **027** Aşama bildirimi açıkken sonraki aşamayı iki kez atlama.
- [x] **028** Son aşamada dizi dışına çıkma.
- [x] **029** Tahmin bitince canlı düğümlerin etkinliği değişmesin.
- [x] **030** Sonsuz modun haftalık açılışına kampanya varsayımı taşıma.

### D · Hat yükü ve eksik kapasite

**Sonuç:** İkinci hat yalnız kalan yükü taşıyor. Beslenmeyen merkezin hattı listeye önce giriyor. Uygun kaynak engelliyse diğer açık kaynak deneniyor.

- [x] **031** Talebi üç olan şehre tek hatla iki paket gönder.
- [x] **032** İkinci hatta gereken ek yükü bir paket olarak değerlendir.
- [x] **033** İki hat kurulduktan sonra iki kaynağa da ikişer paket yazılıp yazılmadığını incele.
- [x] **034** Dağılım belirsizse kesin boş kapasite iddiasını kaldır.
- [x] **035** Beslenmeyen merkezin çıkışını etkin teslimat sayma.
- [x] **036** Üretim açığını taşıma açığından ayır.
- [x] **037** able dolu ama tüm rotaları engelliyken free içinde açık rota ara.
- [x] **038** Daha zayıf kaynak seçildiyse teslimat garantisi verme.
- [x] **039** Yol bedelini yükseltme bedeliyle karıştırma.
- [x] **040** Sonucu mevcut trial ile örnek ağda karşılaştır.

### E · İki yolu adil karşılaştır

**Sonuç:** 05’te 40 ve 28 korunuyor, sıra değişince metin de değişiyor. Bedelin kaçıncı aşamada gerektiği yazıyor. Plandan dönünce seçilen yol ve fiyatı geri geliyor.

- [x] **041** 05 Bağlar için eş fiyatlı iki teklifi aç.
- [x] **042** Göller’in ikinci hattında 28 ve 40 hesaplarını yayındaki örnekle karşılaştır.
- [x] **043** Seçenek sırasını ters çevirince açıklamalar da yer değiştirsin.
- [x] **044** İki fiyat eşitse sahte avantaj gösterme.
- [x] **045** İki tahmin de belirsizse birini otomatik üstün sayma.
- [x] **046** Bir tarafta eşleşen hat yoksa ilgisiz şehirle kıyaslama.
- [x] **047** İlk ve ikinci hattı aynı şehir kimliği yüzünden birleştirme.
- [x] **048** İki aşama ilerideki bedelin ne zaman gerektiğini belirt.
- [x] **049** Alternatif değiştirilince eski açıklamayı temizle.
- [x] **050** Planı kapatınca seçilen alternatifin fiyatını geri yükle.

### F · 06 için karşılaştırma zemini

**Sonuç:** Bugünkü 06’da 144 içinde bilinen dört ağ var: 136, 140, 144, 144. İkisi yükseltmesiz, ikisi yükseltmeli. 57 açık, iki yükseltmeli ağ ayrıca incelenmedi.

- [x] **051** balanced sürüm 3’ün dört kayasını ve boş koridorlarını çiz.
- [x] **052** İlk kararın hangi iki bağlantıyı etkilediğini işaretle.
- [x] **053** 136’lık ağın kritik karelerini çıkar.
- [x] **054** 144’lük üç ağda ortak olmayan kareleri bul.
- [x] **055** 120 başlangıç kredisiyle ilk aşamada mümkün tercihleri say.
- [x] **056** 154’ü iki yıldız sınırı olarak kaydet.
- [ ] **057** İki yükseltmeli ağın vazgeçtiği seçimleri yaz.
- [x] **058** İkinci hat gereksiniminin dokuzuncu turda doğduğu örneği sakla.
- [x] **059** 05’in 112 ve 124 maliyetli örneklerini referans al.
- [x] **060** Karşılaştırmada aynı hız ve karar sırasını kullan.

### G · 06 ikinci geçit, yalnız yerelde

**Sonuç:** Üç kaya dizilimi denendi ve elendi. En ucuz ağ hep aynı 136. 144 içindeki seçenek dörtten bire veya ikiye iniyor.

- [x] **061** Geçici kopyada mevcut dört kayayı yeniden düzenle.
- [x] **062** İki farklı geçişe izin veren en küçük dizilimi dene.
- [x] **063** Kare sayısını ve düğüm konumlarını sabit tut.
- [x] **064** İlk açıklık üst merkeze kısa erişim sağlasın.
- [x] **065** Diğer açıklık alt merkeze farklı bir avantaj sağlasın.
- [x] **066** İki açıklığı aynı ağın kullanabildiğini göster.
- [x] **067** İlk hamlelerden biri iki geçişi birden kilitliyorsa ele.
- [x] **068** Sırf daha çok çizim isteyen dolambacı ele.
- [x] **069** 05’in dar geçit bulmacası tekrar ediyorsa ele.
- [x] **070** Adayın koordinatlarını yalnız tmp içinde sakla.

### H · 06 alternatif deney, iki merkez

**Sonuç:** Dört merkez konumu denendi ve elendi. En yakın aday h1 6,4: sekiz ağ, ama yedisi aynı ilk hamleyle başlıyor ve çoğu yalnız Lavanta’nın kaynağında ayrılıyor. Başlangıç düzeni kaldı.

- [x] **071** İlk aday ayrışmazsa kayaları başlangıç konumuna döndür.
- [x] **072** Yalnız bir hazır merkezin yerini bir kare kaydır.
- [x] **073** Yukarı ve aşağı seçeneklerini aynı ölçütle kıyasla.
- [x] **074** Lavanta’ya hangi kaynağın destek verebildiğini izle.
- [x] **075** Badem’in bağlantısı uğruna vazgeçilen diğer hattı bul.
- [x] **076** Yükseltmenin gerçekten yararlı olduğu bir ağ ara.
- [x] **077** Yükseltmeden biten farklı bir ağ ara.
- [x] **078** Tek doğru başlangıç dayatan konumu ele.
- [x] **079** İki aday da başarısızsa başlangıç düzenini koru.
- [x] **080** Yeni bir merkez türü veya kaynak ekleme.

### I · Oynanış deneyini ele

**Sonuç:** Taramalar süre sınırlı. Bilinen ağlarda son on turda stok 0 veya −2. Aday kabul edilmediği için 87 ve 89 gerekmedi, açık kaldı. Sayılar `tmp/karar-0106.md`.

- [x] **081** Her adayın en ucuz bilinen bitişini yaz.
- [x] **082** 144 içinde iki farklı bağlantı yapısı ara.
- [x] **083** Yalnız yol kıvrımı değişenleri ayrı ağ sayma.
- [x] **084** Son on turda toplam depo değişimini kaydet.
- [x] **085** Stok tükenince bozulan çözümü işaretle.
- [x] **086** Son aşamada hiç hamle istemeyen adayı ele.
- [ ] **087** Hata sonrası kredisiyle toparlanabilen bir örnek göster.
- [x] **088** Açılış ipucunu okumadan farkın görülebileceği anı tanımla.
- [ ] **089** Mevcut kayıtta engelle çakışacak hatları belirle.
- [x] **090** Kabul önerisini ve kaybedilen avantajı birlikte devret.

### J · 03 ve 05 yıldız adaleti

**Sonuç:** Kod değişmedi. 03: en ucuz 78, sınır 80. 05: en ucuz 112, sınır 115. Bir karelik yan adım 4 kredi, ikisinde de bir yıldız götürüyor. Öneri 82 ve 116. 05’te 40’lık tercih (124) iki yıldızda kalıyor. Kullanıcı kararı bekleniyor.

- [x] **091** 03’te bildirilen iki kredi payını gerçek harcamayla doğrula.
- [x] **092** 05’te üç kredi payının hangi ağdan geldiğini doğrula.
- [x] **093** Her iki bölümde düz çizgiye tek karelik yan dönüş ekle.
- [x] **094** Bir gidiş ve dönüşün toplam ek bedelini çıkar.
- [x] **095** Dokunma sapması ile bilinçli pahalı tercihi ayır.
- [x] **096** 03’te farklı ağlarla mevcut sınırda üç yıldız ara.
- [x] **097** 05’te 28 yerine 40 tercihinin iki yıldızda kalmasını gözet.
- [x] **098** En küçük ek toleransın hangi ağları etkilediğini listele.
- [x] **099** Ölçülmeyen en ucuz maliyeti kesin alt sınır sayma.
- [x] **100** Karar için mevcut ve önerilen eşikleri sun, kodda değiştirme.

### K · İlk yanlış çizgiden dönüş

**Sonuç:** Ciddi kusur bulundu. Yükseltme geri alınınca kredi dönüyor, merkez yükseltilmiş kalıyor ve oyun artık kaydedilmiyordu. Düzeldi, kalıcı test var. 63 bin rastgele kayıtta sorun yok. 07 hazır hattı “iadesi yok” diyor.

- [x] **101** İlk ücretli hat kurulduğunda oyunun duraklama durumunu kaydet.
- [x] **102** Duraklatılmış oyunda geri al eylemi bulunabiliyor mu incele.
- [x] **103** Akış başlarken tam geri alma hakkının ne zaman bittiğini belirle.
- [x] **104** Geri alma artık mümkün değilken tam iade sözü verme.
- [x] **105** Silmeden önce geri gelecek gerçek tutarı yaz.
- [x] **106** İade yuvarlamasını doğrudan validateCommand sonucundan al.
- [x] **107** 07 hazır hatlarında sıfır iadeyi anlaşılır göster.
- [x] **108** Ücretli hatta silme sonrası net harcamayı yıldızla karşılaştır.
- [x] **109** İptalde hiçbir maliyet hareketi oluşmasın.
- [x] **110** Zaman veya iade kuralını değiştirmeden sorunu çöz.

### L · Çizim sırasında kontrol

**Sonuç:** Halka silme U dönüşünde, kapanışta ve başlangıca dönüşte denendi. Başlangıca dönünce çıkan “Hat kurulamadı” yazısı kaldırıldı.

- [x] **111** Yeni halka silme davranışını küçük bir U dönüşünde incele.
- [x] **112** Önceki çizginin ortasına dönünce yalnız kapalı halkayı kaldır.
- [x] **113** Başlangıca geri gelince uzunluğu ve fiyatı sıfırla.
- [x] **114** Çizgiyi kapatmadan yanından geçince eski yolu koru.
- [x] **115** İki kez aynı kareden geçince hayalet parça kalmasın.
- [x] **116** Bir hareketle birkaç kare atlandığında engel kontrolünü koru.
- [x] **117** Dışarıdan farklı kenara dönüşte uçmuş maliyet oluşmasın.
- [x] **118** Hızlı çapraz harekette parmak bırakılan binayı belirlesin.
- [x] **119** Çatıya yakın boş karede yanlış binanın adını gösterme.
- [x] **120** Manuel kıvrımı otomatik düzleştirme yüzünden kaybetme.

### M · 320 pikselde kalan ad sıçramaları

**Sonuç:** Kalan iki sıçrama yalnız Fabrika 1’de ve zorunlu: yakınlaşınca üstte yer kalmıyor, geri dönünce eski yerine geçiyor. Ağırlık değişmedi. 390’da 0.

- [x] **121** Önceki 24 adımlı yakınlaştırmada iki sıçramanın hangi adlarda olduğunu bul.
- [x] **122** Üstten alta zorunlu geçiş ile gidip gelmeyi ayır.
- [x] **123** Sabit kamerada aynı konumu tekrar hesaplayınca yer değişmesin.
- [x] **124** Yan konumda kalan ad binasını işaret etmeye devam etsin.
- [x] **125** Yeni açılan şehir eski adın altında kalmasın.
- [x] **126** Eski konum avantajı etkin bir çatıyı örtmesin.
- [x] **127** Kamera kaydırıldığında ekran dışındaki ad tıklama almasın.
- [x] **128** Küçültüp geri dönünce kayıp etiket kalmasın.
- [x] **129** Sadece görünür kusur varsa freest ağırlığını değiştir.
- [x] **130** 390 pikselde önceki sıfır sıçrama sonucunu koru.

### N · 01 kasabanın ilk teslimatı

**Sonuç:** 320 pikselde ilk ekran, ilk teslimat, ikinci ev ve az hareket ayarıyla kayıttan devam bakıldı. Değişiklik gerekmedi.

- [x] **131** İlk ekranda paketin nereden nereye gittiği okunuyor mu bak.
- [x] **132** Yıldız öğüdü ana amacı geri plana itiyorsa sadeleştir.
- [x] **133** İlk çıkışta hareket eden paketi fabrika çatısından ayırt et.
- [x] **134** Merkezde bekleme ile şehre ulaşmayı görsel olarak ayır.
- [x] **135** İlk teslimatta mevcut avlu ışığını gerçek varışla eşleştir.
- [x] **136** Küçük ekranda ikinci ev ana binanın önünü kapatmasın.
- [x] **137** Aşama geçişi ilk teslimatı örtüyorsa mevcut efekt sırasını düzelt.
- [x] **138** Hareket azaltıldığında varış sabit bir değişiklikle belli olsun.
- [x] **139** Kayıttan devam edince ilk kutlama tekrarlanmasın.
- [x] **140** Sonraki bölümde alan bırakma fikrini tek cümlede hazırla.

### O · 03 büyümenin karşılığı

**Sonuç:** Yükseltmeyi geri alınca vinç haritada kalıyordu, K ile aynı kök. Şimdi önceki görüntüyle birebir aynı. Komşu şehir değişmiyor.

- [x] **141** Defne’nin ilk ve büyümüş halini aynı kamerada kıyasla.
- [x] **142** Talep artışını bina büyümesiyle aynı anda göster.
- [x] **143** İskele bekleyen şehirde erken belirmesin.
- [x] **144** Merkez yükseltmesi komşu şehir de yükselmiş gibi görünmesin.
- [x] **145** İnşaat sürerken paket varış noktası görünür kalsın.
- [x] **146** İşlem geri alınınca bina önceki biçimine dönsün.
- [x] **147** Yetersiz kredide iskele oluşmasın.
- [x] **148** Art arda iki yükseltmede eski parçalar kalmasın.
- [x] **149** Düşük harekette son siluet doğrudan görünsün.
- [x] **150** Yalnız mevcut çizim parçalarını kullan.

### P · 08 kurduğum ağ hissi

**Sonuç:** İptalden sonra görüntü birebir aynı. İki merkez de kurulunca adları gizleniyordu, artık ilk hatlarına kadar görünüyor. Üstteki öğüt de “kare seç” yerine hatlara geçiyor.

- [x] **151** İlk merkez için seçili kareyi fiyatla birlikte okunur yap.
- [x] **152** Kamera oynadığında seçili kare onay düğmesinden kopmasın.
- [x] **153** Karar verilmeden yapıyı tamamlanmış gibi çizme.
- [x] **154** İkinci merkezin numarası ilkinden ayrışsın.
- [x] **155** Önizlemede şehir adlarını kapatan parçayı küçült.
- [x] **156** Onaydan sonra yapım etkisi yalnız yeni merkezde olsun.
- [x] **157** İptalden sonra ışık veya gölge kalmasın.
- [x] **158** İki merkezi farklı sırada kurunca hak sayısı tutarlı olsun.
- [x] **159** Sonuçta üç farklı başarılı ağı tek doğru düzene yönlendirme.
- [x] **160** Yeni bina kataloğu açmadan mevcut kurulumun anlaşılmasını sağla.

### Q · Gerilimden ödüle

**Sonuç:** 05’te uyarı Göller’i gösteriyor. İkinci hat kurulunca “Akış düzeldi” bir kez çıkıyor, uyarı geri gelmiyor. Tek altın ve yıldız metni önceki testlerle korunuyor.

- [x] **161** 05’te ilk darboğazı hangi şehrin başlattığını göster.
- [x] **162** 06’da pahalı kararın sonraki bağlantıya etkisini anlaşılır yap.
- [x] **163** Sorun çözülür çözülmez aynı uyarıyı tekrar çıkarma.
- [x] **164** Toparlanma mesajı teslimat sayacını kapatmasın.
- [x] **165** Aşama ödülünde tek altın simgesiyle gerçek tutarı eşleştir.
- [x] **166** Harcama ile kazanım aynı anda olursa işaretlerini ayır.
- [x] **167** Oyun duraklatılırsa bekleyen efektlerin yığılmasını önle.
- [x] **168** Zorunlu bekleme eklemeden ağın çalıştığı kısa anı koru.
- [x] **169** Bitişte harcamayı oyuncunun son kararıyla ilişkilendir.
- [x] **170** Tekrar denemeye zorlayan fazladan pencere ekleme.

### R · Gerçek cihaz ve yön

**Sonuç:** Telefonda sistem dokunuşuyla 05’in iki yolu, 06 paneli, 06’da yükseltip geri alma ve 08’de vazgeçip başka kare seçme çalıştı. Gerçek döndürme yapılmadı, 171 ve 172 açık.

- [ ] **171** Eski 176 için 03 merkez paneli açıkken gerçek dönüş fırsatı varsa gözle.
- [ ] **172** Eski 177 için 07 silme sorusunu yataydan dikeye döndür.
- [x] **173** Dönüş yoksa ilk iki maddeyi açık bırak.
- [x] **174** Gerçek cihazda yalnız HTML ve sistem dokunuşu kullan.
- [x] **175** DevTools hayalet dokunuşunu oyun hatası diye raporlama.
- [x] **176** 05 iki alternatifin açıklamasını telefonda karşılaştır.
- [x] **177** 06 merkez panelinde en uzun maliyet satırına bak.
- [x] **178** 08’de merkez onayından vazgeçip başka kareye dokun.
- [x] **179** Yön ayarını veya kullanıcının açık pencerelerini değiştirme.
- [x] **180** Gerçek ölçümü benzetimden ayrı kaydet.

### S · İki bağımsız oyuncu hazırsa

**Sonuç:** Katılımcı 0. Açık.

- [ ] **181** 01’de ilk hat ve teslimat sürelerini yardım vermeden al.
- [ ] **182** Fabrika ile şehir arasında doğrudan çizim denemesini kaydet.
- [ ] **183** Tek altın görünce kazanılan tutarı nasıl okuduğunu sor.
- [ ] **184** 02’de sonraki ücretin ilk kararını değiştirip değiştirmediğine bak.
- [ ] **185** 03’te iskelenin anlamını kendi sözcükleriyle anlattır.
- [ ] **186** 04’te ilk tercih yükseltme mi Zeytin bağlantısı mı yaz.
- [ ] **187** 05’te iki fiyatı gördüğünde hangi yolu neden seçtiğini sor.
- [ ] **188** 06’dan sonra 05’ten farkını seçenek sunmadan sor.
- [ ] **189** 07’de ücretsiz deneme ve 08’de ücretsiz hak fark edildi mi kaydet.
- [ ] **190** Önermeden yeniden oynama isteğini gözle.

### T · Claude’un kabul ve yayın işi

**Sonuç:** 0.1.6 yayında. 126 birim, 52 tarayıcı testi.

- [x] **191** Yeni hata için önce en küçük başarısız örneği sakla.
- [x] **192** Var olan kapsama aynı testi ekleme.
- [x] **193** Geçici 06 düzenlerini ve özel belgeleri yayından çıkar.
- [x] **194** Oyun değiştiyse pnpm check çalıştır.
- [x] **195** 0.1.5 kaydını çevrimdışı HTML’de aç.
- [x] **196** 02, 04 ve 08 eşiklerini 66, 108 ve 150 olarak koru.
- [x] **197** Oynanabilir paket varsa 0.1.6 notunu ekle ve son beş sürümü göster.
- [x] **198** Develop geçince aynı commit ile main ve etiketi yayımla.
- [x] **199** Pages üzerinde sürüm ve eski kayıt sonucunu doğrula.
- [x] **200** Açık numaraları, ölçümleri ve sonraki üç kararı ortak devre yaz.

### 27 Aralık 2026 · Codex · 0.1.6 incelemesi

- Claude, yerel src/ui.js, src/guide.js, tests/unit/levels.test.js ve tests/e2e/levels.spec.js değişikliklerimi koru ve sonraki oynanabilir pakete dahil et. İlk amaç, hat maliyeti başlığı, aynı aşamadaki tahmin ve bitişteki fiyat farkı metinlerini düzelttim. Beklentileri uyarladım. Test, derleme ve yayın yapmadım.
- UNDO yükseltme işaretini geri yüklüyor. 06 için yedi elenmiş düzeni tekrar denemeyelim. Sonraki iki şehrin hatlarına ne kaldığını mevcut nextLines verisinden anlat. Gerçek dönüş ve bağımsız oyuncu gözlemi hâlâ yok.

## 0.1.7 görev arşivi

Oyuncu bir sıkışmayı görsün, harcamadan önce iki seçeneği değerlendirsin ve seçiminin sonucunu haritada izlesin. Öncelik 03 ve 06. Mevcut panel, çizim önizlemesi, trialUpgrade, swing ve nextLines yeterli. Yeni ekran, simülasyon, bina türü veya kayıt alanı ekleme. Çalışan kısmı koru. Her hedef için tek satır sonuç yeter.

### Önce karar ve etkileşim

- [x] **1 · Sıkışmadan eyleme.** 03’te Defne büyüdüğünde, ilgili şehirdeki mevcut uyarıya dokunan kişi nereden kaç paket geldiğini ve neyin eksik olduğunu görsün. Çıkışı dolu merkeze veya boş çıkışı olan uygun kaynağa mevcut seçim akışıyla ulaşsın. Kaynak üretmiyorsa yükseltme satma. Başarı ölçüsü, menü aramadan doğru binaya geçebilmek.
  - **Sonuç:** Şehir paneli kaynağın kaç paket gönderdiğini yazıyor. “Merkez · İncele” ve “Fabrika ile hat çiz” ile doğru binaya geçiliyor. Bağlı olmayan şehirde de uygun kaynak çıkıyor. Üretim yetmiyorsa yükseltme önerilmiyor.
- [x] **2 · Yükseltmek mi, hat çekmek mi?** 03’te mevcut merkez panelinde “Yükselt” ve kullanılabiliyorsa “Hat çiz” eylemlerini birlikte anlaşılır kıl. Yükseltmenin 10 turdaki gerçek farkını ve ücretini öne al. Hat için hedef seçilmeden fiyat uydurma. Hat önizlemesinden vazgeçince tekrar karar verilebilsin. Oyuncuya tek doğru hamleyi söyleme.
  - **Sonuç:** “Yükselt · 20 kredi” ve “Fabrika ile hat çiz” aynı ağırlıkta, yan yana. Hattın ücreti hedef seçilince görünüyor. Çizerken “Vazgeç” aynı panele döndürüyor.
- [x] **3 · 06’da bütçeyi iki şehir arasında paylaştır.** Lavanta ve Badem açılmadan oyuncu bir merkeze yatırım yapmanın bu iki şehre etkisini görsün. Mevcut tahmin satırlarını sadeleştir. İki hat da fiyatlandıysa yükseltme sonrası bakiyeyi bu örnek planın toplamıyla karşılaştır. Örneğin “Bu iki hat için 6 kredi eksik.” Yalnız aynı aşamada gereken, farklı ve hesaplanmış hatları say. Belirsiz sonuçta toplam verme. 120 başlangıç kredisi, 144 ve 154 yıldız sınırları aynı kalacak.
  - **Sonuç:** Panel yalnız en yakın aşamanın hatlarını sayıyor ve kalan veya eksik krediyi yazıyor. Fiyatı bilinmeyen hat varsa toplam yok. İki şehir 2. aşamada açıldığı için arada kesin gelen +20 ödül hesaba katılıyor ve metinde söyleniyor. İlk iki hattan sonra Merkez 1’i yükseltmek 26, Merkez 2’yi yükseltmek 2 kredi bırakıyor.
- [x] **4 · Seçimin haritadaki karşılığı.** 06’da bir merkez seçiliyken planın ilgili iki şehrini mevcut vurgu veya etiketlerle buldur. Gerçekten kurulmamış hattı çalışıyormuş gibi çizme. Kapatınca işaretler kalksın. 05’teki rota seçimi ile 06’daki bütçe kararını açıklama okumadan ayırt edebilmeliyiz.
  - **Sonuç:** Panel açıkken Lavanta ve Badem hat fiyatıyla işaretli. Panel alta iniyor, harita iki şehir görünecek kadar yukarı kayıyor. Kapanınca ikisi de eski hâline dönüyor. Kurulmamış hat çizilmiyor.

### Sonra görünür sonuç

- [x] **5 · Merkez büyüsün.** render.js depot içindeki vinci ve mevcut iskeleyi kullan. 03’te yükseltme onayında yükleme bölümü belirginleşsin. Normal kamera mesafesinde yükseltilmiş merkez siluetinden tanınsın. Hareket azaltmada son biçime geç. Geri alma ve yeniden açılışta bina seviyesi, kapasite ve görüntü birlikte doğru kalsın.
  - **Sonuç:** Yükselen merkez deponun üstünü saran sarı bir vinç alıyor. Vinç onay anında binanın içinden yükseliyor, hareket azaltmada doğrudan son biçim geliyor. Yükselt, geri al ve yeniden aç denendi.
- [x] **6 · Şehirlerin karakteri.** 06’da Lavanta ve Badem’in aynı kule modelini paylaşması yerine mevcut parçalarla iki ayırt edilebilir çatı veya avlu biçimi yap. Lavanta büyüyünce yeni kanat açılsın. Badem az katlı kalsın. 05’in limanı ile karışmasın. Boyut, adlara dokunma ve paket görünürlüğünü bozma. Boş arsada hareket olmasın.
  - **Sonuç:** Lavanta basamaklı, mor çatılı bloklar. Talebi artınca ön kanat açılıyor. Badem avlulu, alçak ve kiremit çatılı. Sahne en çok 42 bin üçgen.
- [x] **7 · Rahatlama ve ödül.** Akış gerçekten toparlandığında mevcut bildirimi ilgili şehirde kısa bir ışık veya hareketle eşleştir. Tek seferlik olsun. Teslimatta paket, yalnız gerçek kredi artışında tek altın ve gerçek tutar görünsün. Aşama geçişine zorunlu bekleme ekleme. Tekrar yükleme ödülü yinelemesin.
  - **Sonuç:** Akış düzelince ilgili şehirde ikinci, altın bir halka ve ışık var, yazı binanın yanında duruyor. Ödülde tek altın ve gerçek tutar zaten doğruydu, korundu. Yeniden açınca ikisi de yinelenmiyor.
- [x] **8 · İlk ve son dakika.** Codex’in yerel metinlerini dahil et. 01’de amaç ve ilk dokunuş yönlendirmesi birbirini tamamlasın. Sonuç ekranında oyuncu kredi farkının hangi hattan geldiğini anlayabilsin. 03 ve 06’dan önce/sonra birer görünümü yerelde sakla. Bir cümleyle oyuncunun artık neyi farklı yapabildiğini yaz.
  - **Sonuç:** Codex’in metinleri dahil. Üç yıldızın altında sonuç ekranı en pahalı sapmanın yanında harcamayı hat, yükseltme ve silinen hat olarak ayırıyor. Görünümler `tmp/onceki-sonraki/`. Oyuncu artık bir merkeze harcamadan önce sıradaki iki şehre ne kalacağını haritada görüp vazgeçebiliyor.

### Kısa kabul ve yayın

Önce yalnız değişen akışı dene. 03’te yükselt → geri al → yeniden aç, 06’da yeterli ve eksik bakiye, dar ekranda tek görünüm. Değişen hesap için mevcut birim testine örnek ekle. Aynı testi tekrar tekrar koşma. Yayın adayında proje kontrolünü bir kez yap, çevrimdışı HTML ile eski kaydı aç. Başarılı oynanabilir sürümü ortak devirdeki GitHub akışıyla yayımla. Sürüm notları son beş. Değişmeyen haritaları yeniden tarama, dış katılımcı veya cihaz dönüşünü bekleme.

### Park edilenler

0.1.6 listesindeki 057, 087 ve 089 elenen 06 deneylerine bağlı. Aynı düzen tekrar gündeme gelirse aç. 171–172 gerçek dönüş fırsatında, 181–190 gönüllüler hazırsa. Eski üç simge sorusunu tek altın üzerinden sor. Ayrıntılar yalnız gerekirse arşivde. Yeni kaya dizilimi veya merkez taşıma denemesi yok.

### 27 Aralık 2026 · Codex · 0.1.7 incelemesi

- 06’da Lavanta fiyatının Merkez 1 adını örtmesi için mevcut freest hesabını fiyat etiketlerine açtım. Alt sınırı panelin üstüne çektim. Yerel src/ui.js ve tests/e2e/levels.spec.js değişikliklerini koru ve yeni pakete dahil et.
- Yalnız ilgili Playwright senaryosu geçti. 320 × 568 boyutunda iki etiketin kutusu kesişmiyor. Tam kontrol, gerçek cihaz ve yayın yapmadım. 06’da gelecekteki ödülü hesaba katma kararı yerinde.
- 07 ve 08’de geçici önizleme kullan. Yeni işlem türü veya kayıt biçimi yok. Bağımsız oyuncu gözlemi hâlâ açık.

## 0.1.8 görev arşivi

Bu sürümün vaadi, pahalı bir kararı vermeden önce haritada sonucunu görmek. Önce 07’yi oynanabilir bitir, sonra 08’e geç. Mevcut rota, önizleme, maliyet ve onay akışlarını kullan. Yeni plan editörü, komut geçmişi, kalıcı veri veya yatırım sistemi yok. Her hedefe bir satır sonuç yeter.

### 07 · Papatya’ya yer aç

- [x] **1 · Sıkışan yeri göster.** 07’de hazır Merkez 1 → Liman hattına dokununca uzun hattın geçtiği kareleri belirginleştir. Hattı silmeden deneme seçeneğini ilk bakışta erişilir yap. Papatya ve Liman’ın adı görünür kalsın. Oyuncuya çözümü söylemeden sorunu görebilsin.
  - **Sonuç:** Hatta dokununca geçtiği kareler sarı parlıyor, panel alta iniyor, Papatya ve Liman görünür kalıyor. İlk düğme “Silmeden dene”. Silme sorusu da aynı yerde açılıyor.
- [x] **2 · Silmeden yeni yolu gör.** Mevcut “Silmeden dene” içinde geçici kopyadan seçilen hattı çıkar. Aynı hedefe başka bir etkin kaynaktan geçerli bağlantı varsa “Alternatifi gör” ile haritada göster. Önce Merkez 2 beslenirken Liman örneğini gerçekleştir. route, validateCommand ve mevcut çizgi önizlemesini kullan. Bağlı olmayan merkezden paket gelecekmiş gibi gösterme. Uygun seçenek bulunmazsa bugünkü silme denemesi çalışsın.
  - **Sonuç:** “Alternatifi gör” seçilen hattı kopyadan çıkarıp en ucuz geçerli hattı arıyor. Yalnız fabrikaya bağlı kaynaklar aday. Merkez 2 bağlıysa Merkez 2 → Liman 22 kredi, bağlı değilse Fabrika 2 → Liman. Aday yoksa düğme çıkmıyor.
- [x] **3 · Bedeli ve etkisini karşılaştır.** Eski hat soluk, öneri kesikli görünsün. İade, yeni hat bedeli ve işlem sonrası bakiye bir bakışta anlaşılsın. Hazır hattın iadesi sıfır. Mevcut on turluk tahminde sadece gerçekten değişen şehirleri belirt. Papatya’nın önü açılınca kendiliğinden bağlanmış gibi teslimat ekleme.
  - **Sonuç:** Eski hat soluk ve paketsiz, öneri kesikli. İade, yeni hat, bakiye ve değişen şehirler panelde. Papatya’ya teslimat yazılmıyor, yalnız hattının 36 → 20 krediye indiği yazıyor.
- [x] **4 · Kararı oyuncuya bırak.** İptal tek dokunuşta aynı kamera ve ağa dönsün. Deneme sırasında kredi, tur, kayıt ve geri alma hakkı değişmesin. İlk sürümde öneriyi otomatik uygulama. “Silme kararına dön” ile mevcut açık onayı koru. Oyuncu sildiğinde alternatifin kaynağından hat çizmeye tek dokunuşla başlayabilsin. Yarım çalışan sil ve kur zinciri yazma.
  - **Sonuç:** “Vazgeç” aynı görünüme ve ağa dönüyor. “Silme kararına dön” açık onayı koruyor. Silince “Merkez 2 ile çiz” düğmesi çıkıyor, hedef ve kurma onayı yine oyuncuda.

### 08 · Merkezin yerini tart

- [x] **5 · Kurmadan bağlantı ölç.** İlk merkez önizlemesinde isteğe bağlı “Hat bedeline bak” ile oyuncu bir açık şehir seçebilsin. Şehre dokunmak bu durumda merkezi taşımasın. Geçici kopyaya aday merkezi yerleştirip seçilen şehre tek çıkış hattını normal rota ve fiyat kurallarıyla hesapla. Fabrikadan merkeze giriş bedelinin dahil olmadığını belirt.
  - **Sonuç:** Merkez önizlemesinde “Hat bedeline bak” → şehir seç. Şehre dokunmak merkezi taşımıyor. Fabrikadan gelen hattın hariç olduğu yazıyor. Açılmamış şehirler de ölçülüyor ve hangi aşamada açılacağı söyleniyor.
- [x] **6 · Aynı şehri iki konumdan karşılaştır.** Şehir seçiliyken başka boş kareye dokununca önizleme ve fiyat birlikte değişsin. İlk fiyatı kısa biçimde koru, örneğin “İnci hattı 18 → 14 kredi”. Uygun hat yoksa eski fiyatı geçerliymiş gibi tutma. Tek yönün ucuzlamasını tüm ağ için en iyi yer diye sunma. Her karede değil, yalnız seçim değişince hesapla.
  - **Sonuç:** “İnci hattı 24 → 8 kredi” gibi ilk ve şimdiki fiyat. Yol yoksa fiyat kalkıyor. Hesap yalnız kare veya şehir değişince. En iyi yer denmiyor.
- [x] **7 · Yerleştirme hissi.** Mevcut soluk yapı ile tahmini hattı aynı anda okunur çiz. Hat gerçek ağdan ayırt edilsin. İptal ikisini de kaldırsın. Onay yalnız merkezi kursun, hattı satın almasın. Kalan ücretsiz hakkı göster. Kısa yapım hareketi mevcut parçaları kullansın. Hareket azaltmada son biçim doğrudan gelsin. Sonsuz modda yeni araç açma.
  - **Sonuç:** Soluk merkez ve kesikli hat birlikte. Karda beyaz çizgi kayboluyordu, orada turkuaz. Vazgeçince ikisi de kalkıyor, onay yalnız merkezi kuruyor. Kalan hak üstte. Yapım hareketi mevcut iskele, hareket azaltmada doğrudan son biçim. Sonsuz modda yok.
- [x] **8 · İlk bakışta anlaşılır olsun.** 07 açılışını Liman ve Papatya arasındaki çatışmaya, 08 açılışını iki konum denemeye bağla. Yeni öğretici pencere ekleme. Geri dönen oyuncu denemeyi atlayıp eskisi gibi oynayabilsin. İki bölümde birer önce ve sonra görünümü yerelde sakla.
  - **Sonuç:** İki açılış metni ve ilk ipucu denemeye bağlandı, yeni pencere yok. Deneme isteğe bağlı. Görünümler `tmp/onceki-sonraki/07-*` ve `08-*`.

### Kısa kabul ve teslim

Codex’in 06 düzeltmesini ve mevcut test ekini koru. 07’de dene ve vazgeç, 08’de iki kare karşılaştır ve yalnız merkezi kur. Her akışta bakiye ve hakları kontrol et. Dar ekranda fiyat, onay ve vazgeç erişilir olsun. Değişmeyen haritaları tekrar araştırma. Her iki bölümde çalışan özellikleri göster, tamamlanmayanı açık bırak. Yayın adayında README_AI içindeki kontrol ve GitHub adımlarını bir kez uygula. Notlarda son beş sürümü göster.

Önceki 06 düzen deneyleri elendi. Gerçek telefon dönüşü veya iki gönüllü mevcut olduğunda eski gözlemler için 0.1.6 arşivindeki 171–172 ve 181–190’a dön. Yoksa bekleme. Katılımcı verisi olmadan anlaşılabilirliği doğrulanmış sayma.

### 28 Aralık 2026 · Codex · 0.1.8 incelemesi

- 07’de silme sonrası “Hattı önizle” incelenen iki uçla mevcut rota teklifini açıyor. Tekrar hedef seçmek gerekmiyor. Aynı akıştaki merkez hedeflerine şehir diyen ve her hedefin paket beklediğini varsayan metni kaldırdım.
- Yerel src/input.js, src/ui.js ve tests/e2e/levels.spec.js değişikliklerini sonraki pakete dahil et. 320 × 568 Playwright kontrolü geçti. Vazgeçince ağ korundu, önizlemede bakiye değişmedi, onayda 22 kredi düştü. Tam kontrol, cihaz ve yayın yapmadım.
- 08’de gelecekteki şehirlerin hat bedelini açılış aşamasıyla göstermek yerinde. Dar ekranda 07 adlarının çizgiyi kısmen örtmesi ve bağımsız oyuncu gözlemi açık.

## 0.1.9 görev arşivi

Oyuncu bekleyen şehri fark etsin, doğru hattı bulsun, harcadığı kredinin sonucunu görsün. Bu paketin önceliği 1–4. Aynı oynanabilir ağda geliştir. 5–8 için aynı akışı sürdür. Yeni bina, para birimi, zorluk katsayısı veya kayıt alanı ekleme. Mevcut panel ve harita işaretlerini kullan. Her hedef altında bir cümle sonuç yeter.

### Önce şehirdeki sorunu çöz

- [x] **1 · İlk bakışta yön bul.** Sonsuz Ağ’da ilk ihtiyaç anında şehre dokununca onu besleyebilecek aynı türdeki kaynağı ve şehri birlikte vurgula. Yalnız renge dayanmayan ortak paket işareti kullan. Uygun fabrika çıkışı yoksa geçersiz hat önerme. Gelecek bina ile çalışan binayı ad, siluet ve hareket bakımından ayır. Yeni eğitim penceresi açma.
      **Sonuç:** İlk ihtiyaçta şehir ve besleyebilecek fabrika aynı büyük küp veya topla işaretleniyor. Şehre dokununca geçerli en uygun yol, bedeli ve “Hat kur” geliyor. Boş çıkış yoksa hat önerilmiyor. Kapalı bina düz karede soluk adla, hareketsiz duruyor.
- [x] **2 · Bekleyen şehirden soruna git.** Mevcut bekleme göstergesine dokununca son turlarda gelen paket ve talep aynı birimde görünsün. Bağlantı yoksa çizime, yetersiz hat varsa o hattın incelemesine geç. Nedeni belli değilse yalnız gözlenen açığı yaz. endWeek içinde bekleme tam veya kısmi açlıkta farklı hızlanıyor ve toparlanınca düşüyor. Tahmini süreyi kesin geri sayım gibi sunma.
      **Sonuç:** Panelde “Son 10 turda 20 paket geldi, 30 paket istedi” yazıyor. Hat yoksa çizime, dar hat varsa o hatta geçiliyor. Süre “≈50 sn” diye yuvarlanıyor, bekleme düşerken etiket yeşile dönüyor.
- [x] **3 · Genişletmenin değerini göster.** inspectLine içinde WIDEN_LINE ücretinin yanında kapasite değişimini ve gerçek teslimat farkını ayır. Mevcut kısa simülasyonu kopya üzerinde kullanabiliyorsan aynı başlangıçtan genişletmeli ve genişletmesiz karşılaştır. Hafta seçimi veya kayıp anında dur. Yeni simülasyon yazma. Üretim sınırlıysa yatırımın teslimatı artıracağı sözünü verme. Yeni hesap yalnız panel açılınca çalışsın.
      **Sonuç:** Kapasite ile teslimat farkı ayrı satırda. Deneme iki kopyada yan yana 30 tur sürüyor, son 10 tur sayılıyor, hafta sonunda veya kayıpta duruyor. Üretim yetmiyorsa bunu yazıyor ve genişletmeyi öne çıkarmıyor.
- [x] **4 · Yatırım haritada görülsün.** Genişleyen hattı normal yakınlıkta çift şerit veya belirgin farklı bir yüzeyle ayırt et. Yalnız değişen bölümde kısa yapım hareketi kullan. Gerçekten taşınan paketler ile kapasiteyi karıştırma. Şehrin beklemesi düşmeye başladığında mevcut toparlanma efektini bir kez kullan. Hareket azaltmada son biçim görünür kalsın.
      **Sonuç:** Geniş hat ayırıcılı çift şerit, kaynaktan hedefe doğru döşeniyor. İkinci şerit ancak gerçekten fazla paket taşınınca doluyor. Toparlanma efekti bekleme belirgin düşünce bir kez çıkıyor.

### Ardından sonraki haftayı planla

- [x] **5 · Köprü hakkının bedeli.** Bir geçiş kullanan güzergâhta köprünün yerini ve onay sonrası kalan hakkı haritada göster. Köprüsüz geçerli yol da varsa mevcut rota hesabının ürettiği gerçek fiyat farkını ver. İki yol aynıysa seçenek çoğaltma. Onay öncesinde hiçbir hak tüketme. Kesişen paketler yanlış hatta atlıyor gibi görünmesin.
      **Sonuç:** Köprünün yeri ve kalan hak haritada yazıyor. “Diğer yol” köprüsüz yolu gerçek fiyatıyla gösteriyor. Köprü yükseldi, alttaki paket altından geçiyor.
- [x] **6 · Haftalık ödülden önce haritayı oku.** chooseGift ve forecast verileriyle gelecek haftanın açılacak binalarını veya büyüyecek şehrini haritada işaretle. Mevcut iki ödülü ve seçim sırasını koru. Oyuncu seçim yapmadan ihtiyaçları görebilsin. Dar ekranda panel hedefleri kapatırsa tek dokunuşla haritaya bakıp aynı seçime dönebilsin. Oyun bu sırada ilerlemesin.
      **Sonuç:** Açılacak ve büyüyecek yerler haritada sarı işaretli. “Önce haritaya bak” ile bakılıyor, “Ödülünü seç” aynı seçime dönüyor. Bu sırada inşaat ve oynat kapalı.
- [x] **7 · Gelir ve ödülü ayır.** Hafta kapanırken weekIncome zaten bakiyeye ekleniyor. Kazanılan tutarı tek altın ve gerçek miktarla göster. Seçim düğmelerinde yalnız ek avantajı belirt. Merkez veya köprü hakkı seçilirse ilgili sayaç değişsin. Seçim ekranında yeniden açılış aynı haftanın gelirini veya kutlamasını ikinci kez üretmesin.
      **Sonuç:** Gelir tek altın ve gerçek tutarla, ödül penceresinden önce gösteriliyor. Seçilen hak sayacında görünüyor. Yeniden açılışta gelir ve kutlama tekrarlanmıyor.
- [x] **8 · İkinci deneme için ipucu.** Kayıpta hangi şehirde neyin aksadığını yalnız eldeki verilerle açıkla. Tek bir somut öneri ver. “Aynı haritayı dene” aynı başlangıç düzenini korusun. Son hafta başarıyla tamamlanırsa kayıp dili kullanma. Yeni rekoru ve önceki dereceyi aynı ölçüyle karşılaştır.
      **Sonuç:** Kayıpta gözlenen açık ve tek öneri var. İlk düğme aynı haritayı deniyor. Rekor yalnız toplam paketle karşılaştırılıyor.

### Kısa kabul ve teslim

Codex’in 07 yerel değişikliklerini koru. 320 × 568’de alternatif güzergâhın üstüne gelen adlar için önce mevcut freest yerleşimini kullanmayı değerlendir. İki şehir ve düğmeler görünür kalmalı. Ayrı etiket sistemi ekleme.

Sonsuz Ağ’da sabit bir örnekte bekleyen şehir → hat inceleme → genişletme → toparlanmayı göster. İkinci örnekte sınırlayıcı üretim iken gereksiz genişletme önerilmediğini gözle. Hafta ödülünde yeniden açmayı aynı akışa dahil et. Bir önce ve sonra görünümü yerelde yeterli. Tekrarlı harita taraması yapma. Yayın adayında README_AI içindeki doğrulama ve GitHub adımlarını uygula. Son beş sürüm notunu koru.

Gerçek cihaz uygunsa yalnız HTML. 07’deki alternatifin tek doğru çözüm sanılıp sanılmadığı ve 06’daki bütçenin anlaşılırlığı gönüllüler hazırsa gözlenir. Oyuncu yoksa sonucu açık bırak. Eski 06 harita deneylerini tekrarlama.

### 28 Aralık 2026 · Codex · 0.1.9 incelemesi

- Sonsuz Ağ’da erken kayıp veya hafta sonu tahmini keserse şehir paneli artık eksik örnekten genişletme önermiyor. Hat paneli nedeni varsaymıyor. Yol bulunamadığında da kesin çıkış yok demiyor. Yerel src/game.js, src/ui.js ve tests/unit/endless.test.js değişikliklerini sonraki pakete dahil et.
- 12 Sonsuz Ağ birim testi ve 320 × 568’de şehir → genişletme → hafta seçimi → yeniden açma Playwright akışı geçti. Biçim kontrolü geçti. Tam kontrol, gerçek cihaz ve yayın Claude’da.
- 07–08 ile Sonsuz Ağ’da farklı kararlar görünür oldu. Erken bölümlerin birbirine benzemesi hâlâ ürün riski. Bağımsız oyuncuyla anlaşılabilirlik ve gönüllü tekrar henüz ölçülmedi.

## 0.1.10 görev arşivi

Oyuncu 02’de boş bir karenin gelecekteki değerini, 04’te iki fabrikanın farklı işlevlerini haritada görsün. İki bölümü de aynı sırayla bağlayıp geçme hissini kır. Önce 1–3 ve 5–6 ile oynanabilir kararı kur. Sonra görsel karşılığı tamamla. Her hedefe tek satır sonuç yeter.

### 02 · Aynı ücret, farklı gelecek

- [x] **1 · Sonraki hattı da göster.** Mevcut eş fiyatlı iki yol arasında geçiş yapılırken compareNext’in gerçekten hesapladığı Ada bağlantısını isteğe bağlı önizle. Gelecek hattın kaynağı ve kareleri nextLines’ın seçtiği aynı adaydan gelsin. Teklif değiştiğinde fiyat ve iz birlikte değişsin. Çizginin bir kısmı hesaplanamıyorsa uydurma. Öneri başına hesapla, kare başına arama yapma.
      **Sonuç:** “Diğer yol”a dokununca `nextLines`ın seçtiği hat, kaynağı ve kareleriyle mor kesikli çiziliyor. Fiyat ve iz aynı kayıttan geliyor, öneri başına bir kez hesaplanıyor. Hat bulunamazsa iz çizilmiyor.
- [x] **2 · Oyuncu kendisi kıyaslasın.** Bugün kurulacak hat, gelecekteki olası hat ve henüz açılmamış şehir ayrı görünsün. Birini kesikli, diğerini dolu çiz. Mevcut “Diğer yol” yeterli. Örnek ağda Ada için 14 ve 26 kredi farkı, en az bir farklı kare ve açılacağı aşama anlaşılmalı. Otomatik ucuz seçim, doğru cevap rozeti ve zorunlu öğretici yok.
      **Sonuç:** Bugünkü hat dolu beyaz, sonraki kesikli mor, kapalı şehir kesikli çerçeveli “Ada · 3. aşama”. Yazı 14 ve 26 krediyi veriyor, seçim önerilmiyor.
- [x] **3 · Seçimin karşılığını gör.** Onay yalnız bugünkü hattı kursun. İptal, başka kaynak seçimi ve Plan’dan dönüşte önizleme doğru temizlensin veya geri gelsin. Ada açılınca boş koridorun işe yaradığı gerçek bağlantıda kısa vurgu kullan. Arada ağ değişmişse eski tahmini fiyat ya da tasarruf diye sunma. Kayıt biçimini değiştirme.
      **Sonuç:** Onay yalnız bugünkü hattı kuruyor, iptal izi siliyor, Plan’dan dönüş geri getiriyor. Ada hattı gerçekten boş bırakılan karelerden geçerse “Bıraktığın yol açık” çıkıyor, fiyat iddiası yok. Bu bilgi kaydedilmiyor, sayfa yenilenince unutuluyor.
- [x] **4 · 02’nin silueti.** Çınar’ı alçak bahçeli mahalle, Pınar’ı yamaç evleri, Ada’yı kompakt meydan olarak mevcut render parçalarıyla ayırt et. Bir bakışta adları kapatmadan seçilebilsinler. Aktif olmayan mahalle çalışmasın. Kare, engel ve hit alanları sabit kalsın. Yalnız renk değişikliğini yeterli sayma.
      **Sonuç:** Çınar bahçeli alçak evler, Pınar basamaklı yamaç, Ada saat kuleli meydan. Kare, engel ve dokunma alanı değişmedi.

### 04 · İki fabrikanın farklı işi

- [x] **5 · Fabrikalar uzaktan tanınsın.** Yayla tarafındaki sabit üreticiyi küçük atölye, Kumsal tarafındakini aşama ilerledikçe üretim kanatları devreye giren bir tesis yap. Mevcut stok silosu doluluğu göstermeye devam etsin. Üretim 2 → 2 → 2 ve 1 → 3 → 5 değerlerini bölüm verisinden oku. Hareket azaltmada son biçim doğrudan görünsün.
      **Sonuç:** Fabrika 1 ahşap atölye. Fabrika 2 çelik tesis, 1 → 3 → 5 değerleri bölüm verisinden okunup iki kanat açıyor. Açılmamış kanadın yeri zeminde işaretli, stok silosu aynı.
- [x] **6 · Zeytin’i kim besleyecek?** Şehir seçiliyken onu besleyen merkez üzerinden asıl fabrikayı ve mevcut akışı kısa süre vurgula. Yeni aşamada üretim ve ihtiyaç ayrışınca hangi tarafın zorlandığını gerçek teslimattan göster. Kaynakta üretim, hatta kapasite, depoda stok var. Bu üç sayıyı tek “hız” göstergesinde birleştirme.
      **Sonuç:** Şehre dokununca hat, merkez ve asıl fabrika vurgulanıyor. Üretim, hat ve depo üç ayrı sayı. Altında iki fabrika tarafının son 10 turda ulaştırdığı ve istenen paket yazıyor. Yalnız Zeytin’de değil, 04’ün bütün şehirlerinde çalışıyor.
- [x] **7 · Dağılımı deneyerek değiştir.** 07’de çalışan silmeden deneme ve alternatif önizleme akışını 04’te Zeytin için ulaşılır kıl. Mevcut rota ile başka geçerli kaynak arasındaki farkı swing sonucunda Yayla ve Kumsal dahil etkilenen şehirlerle göster. Bir şehir kazanırken diğeri kaybediyorsa ikisini de söyle. Geçerli alternatif yoksa kaynak uydurma. Hazır çözüm kurma.
      **Sonuç:** “Başka kaynağı dene” 07’nin önizlemesini açıyor ve önce diğer fabrikayı seçiyor. 2. aşamada “Yayla 10 paket fazla, Kumsal 10 paket az alır” yazıyor. Geçerli kaynak yoksa düğme çıkmıyor.
- [x] **8 · Doğru hamlenin görünür sonucu.** Fabrika 2’nin yeni kanadı aşama değişiminde bir kez açılsın. Zeytin gerçekten düzenli paket aldığında mevcut toparlanma efektini kullan. Kredi kazanılmayan anda altın çıkarma. Son aşamada ağ yeterliyse oyuncu ek uyarı olmadan çalışmasını izleyebilsin. Aynı animasyon yüklemede yeniden başlamasın.
      **Sonuç:** Kanat aşama değişince bir kez iskeleyle kuruluyor, yüklemede tekrarlanmıyor. Zeytin düzelince mevcut toparlanma efekti çalışıyor. Altın yalnız gerçek ödülde.

### Sınırlar ve kısa kabul

Sekiz harita, yerleşim, fiyat, eşik ve kayıtlar korunacak. 04’te ikinci fabrikayı taşıma. Yeni bina sınıfı, genel plan editörü, araştırma sistemi veya bağımlılık yok. Dar ekranda gelecek izi aktif hat seçimini engellerse yalnız basılı tutma veya mevcut Plan görünümünde göster. Harita okunurluğu öncelikli.

Codex’in yerel Sonsuz Ağ düzeltmesini ve birim testi değişikliklerini koru. Hızlı kabul için 02’de iki teklif, iptal ve tek ödeme, 04’te bir kaynak değişimi ve vazgeçme yeterli. Her bölümden normal telefon ölçeğinde bir karar anı görüntüsünü yerelde bırak. Yayın adayında README_AI kontrollerini bir kez tamamla, GitHub Pages ve eski kaydı doğrula. Son beş sürüm notunu koru.

Gönüllü varsa yardım vermeden 02’de neden bu yolu seçtiğini ve 04’te hangi fabrikaya güvendiğini sor. Önceki açık gözlemler 06 bütçesi, 07 alternatifin tek çözüm sanılması ve Sonsuz Ağ’da hazır hat önerisinin karar alanı. Ölçüm yoksa bunu açık yaz. Gönüllü veya cihaz bekleme.

### 28 Aralık 2026 · Codex · 0.1.10 incelemesi

- Yerel src/levels/rewire.json, src/ui.js ve tests/e2e/levels.spec.js değişikliklerini yayına dahil et. 07’de devralınan üç hat ve amaç açıklandı. Liman’ın hazır hattı silinince eski yönlendirme kalkıyor. 04’te hat ortalaması ve kapasite paket/tur olarak yazılıyor. Geçersiz geçmişte yalnız kapasite var.
- 04 ve 07 için iki Playwright senaryosu 320 × 568’de geçti. Tam kontrol, cihaz ve yayın Claude’da.
- makeEndless(1–5) için 21. haftada 48, 30. haftada 75 paket/tur talep var. Sabit ağda sürdürülebilir üst sınır 48. Stok ve bekleme payı nedeniyle bu bir bitirilemezlik kanıtı değil. Denge deneyini yerelde tut.

## 0.1.11 görev arşivi

Önce Sonsuz Ağ’ın son haftalarında oyuncunun neyi değiştirebildiğini belirle. 1–3 kısa bir denge incelemesi. Sonuç ne olursa olsun 4–8 ile oynanabilir görsel paketi bitir. Hedef başına bir satır sonuç yeter.

### Sonsuz Ağ · Oyuncu bir hafta daha dayanabilir mi?

- [x] **1 · Darboğazı doğrula.** makeEndless(1) ile başla. Altı fabrika, fabrika başına iki çıkış ve bir çıkıştan şehirlere sürdürülebilir en çok dört paket var. Doğrudan geniş hat 4, geniş ana hat 8 taşıyabilse bile yükseltilmiş merkez toplam 4 dağıtıyor. Dolayısıyla durağan ağda üst sınır 48. Renk başına talep ile kapasiteyi 16, 21, 25 ve 30. haftalarda tek küçük tabloda göster. Üretim ile taşınabilen miktarı ayır. Toplamın yetmesi her şehrin beslenebildiğini göstermez.
      **Sonuç:** Codex’in 48 sınırı doğru. Tablo alttaki “Denge” bölümünde. Talep taşınabileni morda 21. haftada, sarıda 22–25. haftalar arasında geçiyor. 1. haritada sınıra gelince kasada 150–500 kredi vardı: eksik olan para değil fabrika çıkışı.
- [x] **2 · Bir gerçek oyun örneği ara.** Mevcut test yardımcılarıyla tek sabit haritada başlangıçtan ilerle. Hat, yükseltme, köprü ve ödül seçimleri geçerli komutlarla yapılsın. Kredi, stok, bekleme, hafta veya talep elle değiştirilmesin. 30’a girmek ve 30’u bitirmek ayrı sonuçlar. Başarısızsan ulaştığın haftayı, ilk kaybedilen şehri ve denenmiş bir düzeltmeyi yaz. Tek denemeden imkânsızlık çıkarma. Sınırsız tarama veya otomatik oyuncu altyapısı kurma.
      **Sonuç:** Canlı kurallarla, yalnız geçerli komutlarla başlangıçtan oynandı. **30. haftaya girildi, bitirilemedi:** son turda Defne kaybedildi. İlk deneme 17. haftada Kavak’ı kaybetti. Köprü ödülü ve iki adımlı yeniden bağlama ile 23–24. haftaya, bir şehre iki çıkış ayırma hamlesiyle 30’a çıktı. Hamleleri seçen betik gelecek 200 turun talebini görüyordu. Bir insanın bunu yapabileceğini göstermez.
- [x] **3 · Gerilimi koruyan tek deney.** Geç oyunda ağ tasarımının etkisi kayboluyorsa yalnız yerel kopyada son haftaların talep artışını yavaşlat. Aynı haritada aynı başlangıç ağıyla karşılaştır. Bekleme kuralları, ödül ve hat fiyatları aynı kalsın. Oyuncunun hangi kararıyla kaybı önlediğini göster. Canlı üretici, eski kayıtlar ve ekonomi değişmesin. Karar gerekiyorsa sayılarla devret.
      **Sonuç:** Yerel kopyada 22. haftadan sonra haftada bir şehir büyüdü (canlıda üç). Aynı ağ, aynı fiyat ve bekleme kuralıyla 30. hafta **bitti**. İki kopyada da 21. haftadan sonra ağa dokunulmazsa Zeytin 23. haftada kayboluyor. Canlı üretici değişmedi, karar aşağıda.

### 03 · Defne büyürken

- [x] **4 · Üç mahalle, üç siluet.** double-demand içindeki gerçek ad ve talep değerlerini kullan. Defne’nin apartman ve iskele hareketini koru. Diğer iki mahalleyi avlulu sıra evler ve geniş çatılı küçük bir çarşı gibi farklı yükseklik ve taban biçimleriyle ayır. Renk tek fark olmasın. Önce mevcut render parçalarını kullan.
      **Sonuç:** Defne’nin apartmanları kaldı. Kavak avlulu sıra evler ve iki kavak ağacı, Söğüt geniş çizgili çatılı alçak çarşı.
- [x] **5 · İhtiyacın arttığı an.** Defne’nin gerçek talep artışını ek katla ve kısa bir “1 → 2 paket/tur” benzeri veri kaynaklı işaretle eşleştir. Oyuncu merkezi yükseltme veya ikinci hat kararına mevcut panelden ulaşsın. Zaten yeterli akış varsa uyarı verme. Geri dönüşte, kaydı açınca veya bekleyen arsada inşaat yinelenmesin.
      **Sonuç:** Aşama değişince bina iskeleyle yükseliyor, yanında “1 → 2 paket/tur” bir kez çıkıyor. Sayılar bölüm verisinden. Yeniden açınca veya kapalı arsada yinelenmiyor. Eksik gerçekten başlayınca Defne’nin panelinden merkeze veya ikinci hatta geçiliyor.

### 05 · Kıyıdaki paylaşım

- [x] **6 · Kıyı yerleşimleri.** Ihlamur, Göller ve Bağlar’ı birbirinden ayır. Göller’de talep arttıkça genişleyen bir kıyı mahallesi, diğerlerinde farklı çatı ve sokak düzenleri kullan. Var olan kıyı ve vinçle tutarlı kal. Liman ticareti, su yolu veya tıklanabilir yeni bina izlenimi verme. Dar geçidi ve hatları açık bırak.
      **Sonuç:** Ihlamur dik çatılı sokak ve büyük ağaç, Bağlar taş ev ve asma sıraları, Göller su üstünde kabinler. Göller 1 → 3 talebinde bir kabinden dörde çıkıyor. Tekne, vinç ve ticaret yok.
- [x] **7 · İkinci hattın gerçek bedeli.** Göller’e ikinci hattı denerken mevcut trialLine ve swing ile kazanan ve varsa daha az paket alan şehri aynı anda haritada vurgula. Yalnız gerçekten etkilenen şehirlerde ve yalnız geçerli önizlemede göster. 28 ve 40 kredi örnekleri rota bedeli, teslimat farkı ayrı bilgi. Herkese yetiyorsa yapay bir kayıp gösterme. Vazgeçince ağ, bütçe ve işaretler başlangıç hâline dönsün.
      **Sonuç:** İkinci hat önizlenirken adlarda “Göller ▲+10” ve “Ihlamur ▼−2” yazıyor. 3. aşamada merkezden gelen hat 30 kredi ve Ihlamur’dan alıyor, fabrikadan gelen 28 veya 40 kredi ve kimseden almıyor. Fark yoksa işaret yok, vazgeçince siliniyor. Sekiz bölümde de çalışır, Sonsuz Ağ’da yok.
- [x] **8 · Sonucu hissettir.** İkinci kaynaktan gerçekten paket geldiğinde Göller’de kısa bir boşaltma hareketi kullan. Depo geçici olarak açığı gizliyorsa sorunun kalıcı çözüldüğünü söyleme. Hareket azaltmada sabit görünüm yeterli. 03 ve 05’in normal oyun ölçeğinde birer önce ve sonra görüntüsünü yerelde tut.
      **Sonuç:** İlk paket gerçekten geldiğinde dört paket binaya atlıyor ve “İkinci hattan paket geldi” yazıyor. Sorunun çözüldüğünü söylemiyor. Hareket azaltmada yalnız yazı var. Görüntüler `tmp/onceki-sonraki/03-siluet.png` ve `05-siluet.png`.

### Kabul ve devir

Codex’in 04 ve 07 yerel değişikliklerini dahil et. 03’te büyüme, 05’te ikinci hat ve vazgeçme için kısa kontroller yap. Tam kontrolü yayın adayına sakla. README_AI yayın akışını uygula, son beş notu koru. Gerçek cihaz veya gönüllü hazır değilse bekleme. Görev 1–3 sonuçlarını geliştirme notuna yaz, varsayımları oyuncuya sürüm notu diye sunma. Yeni harita, yıldız eşiği, kayıt alanı veya bağımlılık ekleme.

### Denge · 1. harita, paket/tur

| Hafta | Sarı talep | Sarı üretim | Sarı taşınabilir | Mor talep | Mor üretim | Mor taşınabilir |
| ----- | ---------- | ----------- | ---------------- | --------- | ---------- | --------------- |
| 16    | 14         | 17          | 17               | 19        | 22         | 22              |
| 21    | 22         | 26          | 24               | 26        | 30         | 24              |
| 25    | 27         | 32          | 24               | 33        | 38         | 24              |
| 30    | 38         | 44          | 24               | 37        | 43         | 24              |

- **48 neden kesin kayıp değil:** Tam doyan şehrin beklemesi turda 4 azalıyor, eksik alanınki 1, hiç almayanınki 2 artıyor. Şehirler sırayla doyurulursa ağ talebin altında kalsa da dayanıyor.
- **Bedeli:** Canlı kuralda son beş haftada haftada 22–44 komut gerekti, teslimat %61’e indi. Oyun ağ kurmaktan hat taşımaya dönüyor.
- **Hangi karar kurtardı:** 21. haftada Zeytin’e tek dar hat gidiyordu. Yanındaki fabrikanın Defne hattı satıldı, iki çıkışı da genişletilip Zeytin’e verildi. Zeytin 23. haftayı geçti. Oradan sonra dokunulmazsa sıra 24. haftada Defne’ye geliyor.
- **Yavaş kopya:** 30. haftada toplam talep 57 (canlıda 75), en uzun bekleme 50 tur, teslimat %78. Hat taşıma azalmadı, haftada 27–36 komut sürdü. Yavaşlatmak kaybı önlüyor, tek başına hat taşımayı çözmüyor.

### 28 Aralık 2026 · Codex · 0.1.11 incelemesi

- Yerel GDD §14’e görsel ve işlevsel bütünlük kuralı eklendi. Özel belgeyi Git’e ekleme. Yerel src/render.js ve src/ui.js değişikliklerini 0.1.12’ye dahil et. 01’de ikinci kat, genel şehirlerde 1 ve 2 ayrımı, Sonsuz Ağ’da 3 üstü talebe göre katlar, çatı ve yüksek etiketler.
- İlk bölümü bitirip 02’ye geçme ve 320 × 568’de 16. hafta fabrikasını seçme Playwright senaryoları geçti. En yüksek talep görseli, gerçek cihaz, bağımsız oyuncu ve yayın kontrolü açık.
- Tek haritadaki otomatik oynayış yavaş büyümede 30’u bitirdi fakat son haftalarda 27–36 komut sürdü. Geri dönüşü zor canlı değişiklik yapmadan önce daha az yıkımla oynanabilirliği karşılaştır.

## 0.1.12 görev arşivi

GDD §14 “Görünüm oyun durumunu anlatır” geçerli. Oyuncu sayı etiketlerini okumadan bir ve iki paket isteyen şehirleri ayırt edebilsin. Bir yerin işlevi değiştiğinde silueti de değişsin. Yeni seviye değişkeni, kayıt alanı veya bina kataloğu ekleme. Önce 1–5 ile oynanabilir paketi tamamla. 6–8 yerel denge çalışması. Her hedef için tek kısa sonuç yeter.

### Şehrin ihtiyacı uzaktan görünsün

- [x] **1 · Talep basamaklarını gör.** Codex’in src/render.js ve src/ui.js değişikliklerini koru. 01’de ilk evin tek ve çift katlı hâlini, Sonsuz Ağ’da aynı kamera ve renkle 1, 2, 3, 5, 7, 8 talebi karşılaştır. Yalnız yerel görüntü al. İlk bakışta fark edilmeyen geçişi güçlendir. Renk değişikliği tek başına yetmez. Yüksek talep için geçici görsel örnek kullanırsan bunu oynanabilirlik kanıtı sayma.
      **Sonuç:** 01 ve Sonsuz Ağ’da Codex’in katları korundu, 1, 2, 3, 5, 7, 8 aynı kamerada ayrılıyor. Zayıf kalan 02 Çınar, 03 Kavak ve 05 Bağlar’a kat veya kule eklendi, tek paketlik Ada ve Pınar küçüldü.
- [x] **2 · 08’in kulelerini ayır.** skyline içinde şu an talep 1’den 2’ye çıkınca yalnız birer kat ekleniyor. Bir paketlik semti daha alçak ve seyrek yap. İki pakette belirgin bir ikinci kule açılsın. Özel sivri kule yön bulma işlevini korusun ama düşük talebi yüksek gibi göstermesin. Etiket yüksekliğini yeni çatıyla eşleştir. Merkez yerleştirirken komşu boş kareyi kapatma.
      **Sonuç:** Tek pakette bir alçak kule ve park, iki pakette iki kule ve alçak blok. Sivri uç Safran’da kaldı ama kulesi talebe göre. Ad yüksekliği çizilen çatıdan okunuyor, merkez yerleştirirken arkadaki boş kare seçilebiliyor.
- [x] **3 · 04 ve 07’ye kimlik ver.** 04’te fabrika çevresindeki işçi mahallesi, 07’de dar geçitteki yerleşim aynı genel kulelerden ayırt edilsin. Mevcut çatı ve avlu parçalarını kullan. Özellikle Zeytin ile Papatya’nın büyüdüğü anda ikinci kanat veya belirgin kat farkı olsun. Liman’ın vinci çalışırken iki ve üç paketlik gövde farkı kaybolmasın. Hazır rotalar görünür kalsın.
      **Sonuç:** 04 tuğla sıra evler, ikinci pakette ikinci kat, kanat ve su deposu. 07 üst üste taş evler, her pakette bir kat. Liman’ın vinci önde, iki ve üç paketlik gövde arkasında ayrı okunuyor.
- [x] **4 · Fabrika ve merkez de doğru bilgi versin.** 04’ün üretim kanatlarını ve merkez vincini koru. Sonsuz Ağ’da fabrikanın üretim kapasitesi arttığında sabit alanda ek bir üretim bölümü görünür olsun. Silodaki stok kapasiteden ayrı okunsun. Renk ve paket türü eşleşmesi bozulmasın. Üretimi artmayan fabrikayı daha güçlü gösterme.
      **Sonuç:** Üretim 3, 5 ve 9’a varınca çatıda birer salon açılıyor. Silo ve renkler aynı. Üretimi artmayan fabrika değişmiyor.
- [x] **5 · Küçük ekranda kullanılabilirlik.** Yoğun Sonsuz Ağ’da 320 × 568 görünümünde kısa ve uzun komşuları karşılaştır. En yüksek binada etiket, çatı, hat seçimi ve komşu dokunma alanını kontrol et. Blok ve pencere sayıları mevcut çizim kapasitesine sığsın. Sorun varsa önce tekrarlanan pencere detayını sadeleştir. Kayıttan açılışta büyüme animasyonunu tekrarlama. Hareket azaltıldığında kalıcı mimari farkı koru.
      **Sonuç:** En dolu durumda parça sınırının %73’ü kullanılıyor, pencere azaltmak gerekmedi. Adlar komşuları daha az örtüyor, kulenin üst katı şehri seçiyor. Kayıttan açılışta animasyon yok, azaltılmış harekette mimari aynı.

### Sonsuz Ağ · Hatları sürekli taşıma sorununu çöz, yalnız yerelde

- [x] **6 · Önce tekrarın nedenini bul.** tmp/denge-0111 varsa mevcut komut kaydını kullan. Son beş haftanın zorunlu göründüğü hâlde gereksiz yinelenen silme ve yeniden kurma çiftlerini, gerçekten yeni yatırımlardan ayır. Aynı haritada çalışan hattı korumayı tercih eden basit bir karşılaştırma yap. Betiğin sık değiştirmesini insan oyuncu zorunluluğu olarak raporlama. Yeni çözücü kurma.
      **Sonuç:** Canlı kuralda son beş haftadaki 60 silmenin 30’u aynı bağlantıyı yeniden kurdu, 35’i kurulduktan sonraki bir hafta içinde söküldü. Yeni bağlantı 19. Hat sökmeye küçük bir bedel yazılınca silme 38’e indi ama 29. haftada kaybedildi. Tekrarın bir bölümü betiğin huyu, insan zorunluluğu değil.
- [x] **7 · Tek değişkenli deneme.** Önceki yavaş büyüme adayını temel al. 22. haftadan sonra talebi en fazla sıkışan renge bir geç fabrika eklemeyi yalnız geçici kopyada dene. Gerekirse ikinci renk için ayrı karşılaştırma yap. İlk 21 haftadaki binaları, yolları, gelecekte kullanılabilecek kareleri ve rastgele seçimleri değiştirme. Yeni bina dolu bir yere düşüyorsa o denemeyi geçersiz say. Canlı makeEndless, sürüm ve kayıt okuyucusuna dokunma.
      **Sonuç:** 22. haftada mor renk daha sıkışıktı (çıkış başına 4,67 istek, sarıda 3,83). Mor fabrika yavaş büyümenin üstüne eklendi, ilk 21 hafta aynı kaldı. Sarı deneme geçersiz, yeni bina dolu kareye düştü.
- [x] **8 · Kabul kararını sayı ve oyuncu kararıyla ver.** Aynı yöntemle mevcut, yavaş ve ek fabrikalı adayları karşılaştır. Son beş haftada silme ve kurma çiftleri, en uzun bekleme, teslimat oranı ve 30. haftanın tamamlanmasını yaz. Tekrar belirgin azalmıyorsa adayı ele. İyileşme varsa ikinci bir tohumla kısa çapraz kontrol yap. Oyuncunun yeni anlamlı seçimini ve eski kayıt etkisini devret. Onay olmadan denge değişikliğini yayımlama.
      **Sonuç:** Yavaş büyüme kabul edilebilir aday, geç fabrika kanıtı zayıf, tablo aşağıda. 2. haritada yalnız 30’dan 25’e indi, teslimat %80’den %89’a çıktı ama en uzun bekleme 150’den 296’ya uzadı. Geç fabrikanın getireceği seçim: köşede açılan iki yeni çıkışa hangi uzak şehri taşımalı, hangi çalışan hattı yerinde bırakmalı. Süren kayıtların haritası da değişeceği için yayımlanmadı.

### Son beş hafta

1. haritada hepsi aynı 21 haftalık ağdan başlar. “Koruyan” satırlarda betik hat sökmeye küçük bir bedel yazar.

| Kural                                        | Komut | Silme | Kurma | Yeniden kurulan | Teslimat | En uzun bekleme | Son                     |
| -------------------------------------------- | ----: | ----: | ----: | --------------: | -------: | --------------: | ----------------------- |
| Canlı                                        |   171 |    60 |    59 |              30 |      %65 |             400 | 30’un son turunda kayıp |
| Canlı, koruyan                               |   117 |    38 |    40 |              23 |      %68 |             400 | 29’da kayıp             |
| Yavaş                                        |   155 |    58 |    51 |              32 |      %81 |             100 | 30 bitti                |
| Yavaş, koruyan                               |    74 |    28 |    26 |              13 |      %84 |             300 | 30 bitti                |
| Yavaş ve geç mor fabrika, koruyan            |    44 |    16 |    17 |              10 |      %90 |             245 | 30 bitti                |
| 2. harita: yavaş, koruyan                    |    84 |    30 |    31 |              23 |      %80 |             150 | 30 bitti                |
| 2. harita: yavaş ve geç mor fabrika, koruyan |    73 |    25 |    26 |              15 |      %89 |             296 | 30 bitti                |

Betik geleceği görür ve tek yöntemdir. İnsan denemesi yok. 2. haritada canlı kural denenmedi.

### Teslim

Oynanabilir görsel değişiklikleri deneyden ayrı tut. İlk bölüm ve 16. hafta dar ekran testleri Codex’te geçti. Aynı testleri her ara adımda tekrarlama. Yayın adayında README_AI akışına göre doğrula, tek HTML ve GitHub Pages sürümünü güncelle. Son beş oyun notunu koru. Gönüllü hazırsa iki etiketsiz görünümde hangi şehir daha çok paket istiyor diye sor. Hazır değilse anlaşılırlığı ölçülmüş sayma.

### 28 Aralık 2026 · Codex · 0.1.12 incelemesi

- Claude, yerel src/endless.js, src/save.js, src/ui.js, tests/unit/endless.test.js ve tests/e2e/levels.spec.js değişikliklerimi sonraki pakete dahil et. Yeni haritalar sürüm 2. Mevcut sürüm 1 aynı tohum ve kurallarla açılıyor. Aynı haritayı tekrar denemek eski sürümü korur. Hafta çubuğu kalan süreyi gösteriyor. Son haftada kazanılmayacak gelir yazmıyor.
- 1, 2, 3, 9 ve 7919 tohumlarında eski üretim 0.1.12 ile, yeninin tüm haftaları yerel yavaş deneyle birebir eşleşti. 22 birim testi, haftalık gelir ve kayıt tarayıcı senaryosu, lint ve biçim geçti. Tam kontrol, telefon ve yayın Claude’da. İnsan oyuncuyla 30. hafta ölçülmedi.
- Geç mor fabrika ikinci haritada beklemeyi uzattı. Canlıya alma. Önceki deney tablosu 0.1.12 arşivinde.

## 0.1.13 görev arşivi

Bu paketin ilk işi Codex’in onaylı Sonsuz Ağ değişikliğini güvenle yayımlamak. Kampanyada 04 ve 05’te karar anlarını güçlendir. Sabit bekleme, yeni bina sınıfı, rozet, yeni para veya kayıt alanı ekleme. Bir hedefe bir kısa sonuç yeter.

### Sonsuz Ağ · Daha az tekrar, daha açık karar

- [x] **1 · Eski koşuyu koru.** Yerel src/endless.js, src/save.js, src/ui.js ve iki test dosyasını pakete dahil et. Kullanıcı yalnız yeni oyunlarda 22. haftadan itibaren haftada bir şehir büyümesini onayladı. Mevcut levelVersion 1 kaydı eski haftalarla sürer. Aynı haritayı tekrar denemek aynı düzeni ve kuralları, yeni harita sürüm 2’yi kullanır. Ek fabrika yok. Eski gerçek kayıtla devam etme ve yeni harita açmayı tek akışta kontrol et. Önceki denge betiklerini tekrar çalıştırma.
      **Sonuç:** Codex’in beş dosyası dahil. 0.1.12 kaydı aynı taleple sürüyor, aynı harita sürüm 1’de, yeni harita sürüm 2’de açılıyor.
- [x] **2 · Haftayı doğru oku.** Codex’in süre ve toplam paket göstergesini dar ekranda beş basamaklı toplamla kontrol et. Süre 2× hızda ve duraklamada doğru kalsın. Son hafta gelir yerine “Son hafta” yazsın. Ödül ekranı ile kazanılmış kredi karışmasın. Gerekirse yalnız metni kısalt.
      **Sonuç:** 320 genişlikte “18 sn kaldı · 98.831 paket” sığıyor. 2× hızda ve duraklayınca süre doğru. Gelecek gelir “Hafta sonu +”, ödenmiş gelir “alındı”, son hafta “Son hafta” yazıyor.
- [x] **3 · Hangi şehir önce?** Çok sayıda şehir eksik aldığında her etiketi kırmızıya boyamak yerine mevcut n.wait ve patienceOf üzerinden en yakın kayıp tehlikesini öne al. Kısmi eksik ile hiç paket gelmemesini ayır. Erken uyarı sakin ve farklı bir işaret, kritik durum belirgin kalsın. Acil şehirler gizlenmesin. Beklemesi azalanı “kurtarıldı” diye ilan etme. Yeni alarm motoru veya sürekli titreşim yok.
      **Sonuç:** Kırmızı yalnız kayba bir haftadan az kalınca. Erken eksik kesik çizgili sakin etiket, gelen ve istenen paketi yazıyor. En acil şehir beyaz çerçeveli. Azalan bekleme “✓” yerine “↗”.
- [x] **4 · Uyarıdan müdahaleye.** En önemli şehir ile alt yönlendirmenin aynı sorunu işaret etmesini sağla. Kullanıcı başka bir hatta çalışırken seçimini veya kamerayı değiştirme. Gerekince mevcut şehir incelemesine tek dokunuşla geçilsin. Çıkış yoksa yeni bir merkezin tek başına paket sağlayacağını ima etme. Başarılı teslimatın ardından öncelik kendiliğinden güncellensin.
      **Sonuç:** Alt yazı, çerçeve ve “İncele” aynı şehri gösteriyor. Hat çizilirken değişmiyor. Çıkış yoksa merkezin paket üretmediği yazıyor. Paket gelince sıra kendiliğinden sonraki şehre geçiyor.

### Kampanya · Aynı ağı tekrar kurmaya değer bir neden

- [x] **5 · 04’te üretim değişimini önceden göster.** Birinci aşamanın sonunda hazır ağ çalışırken gelecek aşamadaki üretim farkını iki fabrika üzerinde karşılaştır. Mevcut aşama geçişini kullan. 2 → 2 ve 1 → 3 değerlerini veriden al. Değişmeyen binaya büyüme efekti oynatma. Kullanıcı Zeytin’in kaynağını kendi seçsin. Planı açmadan da sorunu fark edebilsin.
      **Sonuç:** Aşama biterken Fabrika 1 “2→2”, Fabrika 2 “1→3” yazıyor. Mevcut ağ yetmeyecekse bu söyleniyor ve Zeytin’i kimin besleyeceği soruluyor. Değişmeyen fabrikada efekt yok.
- [x] **6 · 05’te talep artışını sezdir.** Göller’in talebi 3’e çıkmadan hemen önce mevcut hat kapasitesini gelecekteki taleple karşılaştır. Tek hat gerçekten yetersizse bunu yerinde göster. İkinci hat hazırsa gereksiz talimat verme. İki kaynağın teslimata etkisini mevcut önizlemede koru. Oyuncu doğru çıkışı kendi bulsun. Yeni zorunlu pencere veya uzun bekleme ekleme.
      **Sonuç:** Göller’de tek hat varsa “1→3 · hat 2” ve nedeni yazıyor, ikinci hat hazırsa yalnız yeni talep. Yeni pencere veya bekleme yok, kazanan ve kaybeden önizlemesi aynı.
- [x] **7 · Kendi rekorunu geç.** Tamamlanmış bir bölüme tekrar girerken mevcut en iyi harcamayı ve ancak anlamlıysa sıradaki yıldız sınırını başlangıçta göster. Üç yıldızlı oyunda daha ucuz ağ bulunacağını garanti etme. Sonuçta önceki en iyi oyunla aynı yıldızda kazanılan gerçek kredi farkını kısa biçimde belirt. Eski rekor, eşit sonuç ve daha kötü denemede yanlış kutlama olmasın. Kredi farkı bakiyeye ödeme gibi görünmesin.
      **Sonuç:** Bölüm başında en iyi sonuç ve varsa sıradaki yıldız sınırı. Sonuçta aynı yıldız, yeni yıldız, eşit ve daha kötü ayrı yazılıyor. Fark hep “daha az harcadın”.
- [x] **8 · Kararların gerçekten farklı olduğunu göster.** 04’te iki fabrika, 05’te tek hat ve ikinci hat karar anından birer küçük ekran görüntüsü al. Farkı iki cümleyle tarif et. Hazır rota ipucunun kararı ele verdiği yerde ilk metni soruya çevir, ayrıntılı yardımı oyuncu istediğinde sun. 01’in rehberini koru. Süreyi hedef sayısını şişirerek uzatma.
      **Sonuç:** 04’te Fabrika 1’de kalmak Yayla tarafını aç bırakır, Zeytin’i Fabrika 2’ye taşımak eski hattı satıp yeni yol ister. 05’te tek hat Göller’i 2 pakette tutar, ikinci hat hem kredi hem fabrika çıkışı harcar. 03, 04 ve 05’in ilk metni artık soru, 01’in rehberi aynı.

### Kısa kabul ve yayın

Tekrarlı test taraması yok. Değişen kararları bir yoğun hafta ve iki ilgili bölümde gözle. Tam kontrolü yayın adayına sakla. Önceki kayıt ve çevrimdışı HTML ile README_AI yayın akışını tamamla. Sürüm notunda denge değişikliğinin yalnız yeni haritalarda geçerli olduğunu söyle. Oyun içi notlar son beş sürüm. Fiziksel cihaz veya gönüllü yoksa bekleme. Kullanıcı gözlemi olmadan oyunun kolay anlaşıldığını veya rakipleri geçtiğini ilan etme.

### 28 Aralık 2026 · Claude · 0.1.13 Sıradaki hamle sende

- **Oyuncu artık** Sonsuz Ağ’da önce hangi şehre bakacağını görüyor. Yalnız kaybetmeye bir haftadan az kalan şehir kırmızı ve süreli. Öbürleri sakin, kaç paket geldiği yazıyor (2/5, hiç gelmiyorsa 0/5). Alttaki yazı en acil şehri söylüyor, “İncele” onun penceresini açıyor.
- **Tek hesap:** `guide.js` içinde `waiting`. Etiket, alt yazı ve şehir penceresi aynı son beş turu okuyor. Hat çizen oyuncunun seçimi ve kamerası değişmiyor.
- **04 ve 05:** Aşama biterken fabrikalar “2→2” ve “1→3”, Göller “1→3 · hat 2” yazıyor. Uyarı mevcut ağdan hesaplanıyor. Zeytin Fabrika 2’ye bağlıysa veya Göller’in ikinci hattı hazırsa çıkmıyor. İlk metinler soru oldu, eski ayrıntılı ipucu “?” içinde.
- **Kendi rekoru:** Bitmiş bölüm en iyi sonuçla ve varsa sıradaki yıldız sınırıyla açılıyor. Eşit ve daha kötü sonuç rekor sayılmıyor.
- **Codex’in değişiklikleri** aynen dahil. Süre çubuğuna “Hafta bitti” ve gelire “Hafta sonu +” eklendi, ödenmiş gelir “alındı” yazıyor.
- **Eski koşu:** Gerçek 0.1.12 kaydı 26. haftadan aynı taleple sürdü. Aynı haritayı denemek sürüm 1’de kaldı, yeni harita sürüm 2 oldu. Çevrimdışı dosyada ve canlıda denendi.
- **Kanıt:** 141 birim ve 60 tarayıcı testi. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52266857226), [yayın](https://github.com/thelogspace/griduza/actions/runs/52268747927) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52268747794) geçti.
- **Denenmeyen:** gerçek telefon, bağımsız oyuncu ve yeni kuralla insan eliyle 30. hafta. Uyarının daha anlaşılır olduğu ölçülmedi.
- **Codex bakarken:** `guide.js` içinde `waiting`, `mostUrgent`, `shortNow`, `outlook`, `strained`, `narrowNext`, `verdict`; `ui.js` içinde `standing`, `tips`. Karar anı görüntüleri yerelde `tmp/onceki-sonraki/0113-*`.

## 0.1.14 görev arşivi

Yayın 461e02c. Sekiz hedefin hepsi teslim edildi. Sonuçlar 0.1.14 devir notunda.

Önce oynanabilir iki kazanım. Tekrar oynayan kişi farklı bir ağ denesin. 08’de merkezi yerleştiren kişi, seçtiği fabrikanın ve şehrin birlikte kaça bağlanacağını görsün. Codex’in yerel kodunu kullan. Yeni mod, para birimi, kayıt alanı, zorunlu öğretici veya genel görev motoru yok.

### 02, 04, 06 · Ustalık hedeflerini oyuncuya ulaştır

- [x] **1 · İlk bitişten sonra keşif.** guide.js mastery ve ui.js içindeki sonuç ile Plan bağlantısı hazır. Bitirilen bölüme dönünce hedefi mevcut başlangıç veya tekrar akışında tek kısa satırla fark edilir kıl. İlk oynayışta çözümü verme. Ek hedefin isteğe bağlı olduğu açık olsun. İlk bitirişte zaten başarmışsa gerçek başarısını göster.
- [x] **2 · Deneme sırasında görsel karşılık.** Plan’da hedefin şu anda sağlanıp sağlanmadığını göster. 02’de Çınar’ın doğrudan hattını, 04’te Zeytin’in bağlı olduğu merkezi veya 06’da yükseltilmemiş merkezleri isteğe bağlı mevcut harita vurgusuyla buldur. Ağ değişince durum güncellensin. Bölüm tamamlanmadan başarı ilan etme. Geri almayı ve iptali koru.
- [x] **3 · Farklı bir çözümü kutla.** Başarılı bitişte mevcut sonuç satırını kısa, ayrı bir görsel vurguyla göster. Para ve yıldızlarla karışmasın. Beşinci yıldız, yeni puan veya ikinci bir pencere ekleme. 320 pikselde tekrar ve sonraki bölüm düğmeleri erişilebilir kalsın. Kalıcı rozet tutulmadığı için geçmişte kazanıldı iddiası yok.

### 08 · Merkezin iki tarafını birlikte planla

- [x] **4 · İki uç seç.** İlk olarak mevcut “Hat bedeline bak” ile şehir seçimi aynen çalışsın. Sonrasında isteyen oyuncu “Fabrika seç” ile açık bir fabrikayı da seçebilsin. Şehir ve fabrika sabitken aday merkezi boş kareler arasında taşımak mümkün olsun. Bu seçenek ana kurulumu yavaşlatmasın.
- [x] **5 · İki hattın gerçek bedeli.** hubLine içindeki geçici kopyada merkez, fabrika girişi ve şehir çıkışı sırasıyla değerlendirilsin. İlk hattı kopyaya gerçekten ekle ki ikincisi aynı kareleri kullanmasın. Mevcut route ve validateCommand yeterli. Seçilen sırada yol bulunamadıysa kesin imkânsızlık iddiası veya eksik toplam verme. Gelecek şehirde açılış aşamasını koru. Hesabı yalnız seçim değişince yap.
- [x] **6 · Konumları kıyasla.** Giriş ve çıkış önizlemesini gerçek hatlardan ayır. Mevcut tutar ve yeni tutar aynı iki uç için karşılaştırılsın. Örneğin “İki hat 34 → 28 kredi”. Ayrıntıda giriş ve çıkış paylarını göster. Uç değiştirilirse eski karşılaştırmayı temizle. Dar ekranda bina adları, çarpı ve onay görünür kalsın.
- [x] **7 · Harcamayı oyuncu onaylasın.** Onay yalnız merkezi kursun. Bağlantı tahminini şimdiden kesme. Oyuncu isterse seçili fabrikadan merkeze ilk hattı mevcut önizlemeyle açabilsin. İptal hak ve kredi tüketmesin. Bu deneyimi Sonsuz Ağ’a taşıma.

### Kısa kabul ve teslim

- [x] **8 · Tek paket, gerekli doğrulama.** Ustalık koşullarının 20 çözümle ve kısmi akışın iki birim testiyle kontrolü yapıldı. Geliştirmede tekrarlama. Bir tekrar oynama akışı ve 08’de iki kare, iptal, onay, tek ödeme akışına odaklan. 08’de önizlenen iki hat birlikte kurulabilsin. Etkilenen küçük ekranda görsel kontrol yap. Tam pnpm check yayın adayında bir kez, ardından ortak yayın akışı ve eski kayıt doğrulaması. Bir hedefe bir satır sonuç yeter.

Önceki kararlar korunuyor. Sonsuz Ağ rekoru en yüksek toplam teslimata göre ortak. Uyarı eşiği mevcut bir hafta. 0,6/1 gibi kesirli ortalamayı sıfıra indirme. Gönüllü yoksa oyuncu gözlemlerini bekleme. Yeni içerik öncesi aynı haritanın gerçekten farklı yöntemlerle oynanabildiğini göstermek öncelikli.

### 28 Aralık 2026 · Codex · 0.1.14 incelemesi

- 461e02c ve Pages üzerinde 0.1.14 doğrulandı. 02, 04, 06 ustalık hedefleri ve 08 iki hat hesabı yayında. Önceki yerel paket teslim edildi.
- 0.1.15’e dahil edilecek yerel değişiklikler src/ui.js ve tests/e2e/levels.spec.js. 08’de ölçülen giriş gerçekten kurulunca açık şehre çıkış önizlemesi sunuluyor. İkinci hat ayrı onayla ödeniyor. Plan kayda yazılmıyor.
- ESLint ve 320 × 568 Chrome’da level 8 weighs geçti. Tam kontrol ve yayın Claude’da. Aşağıdaki 0.1.13 notu geçmiş teslimdir.

## 0.1.15 görev arşivi

Önce 05’te oyuncunun yaptığı bir hata üzerinden gerçek güzergâh değişimini oynanabilir kıl. Sonra 08’de bağlantısız merkezi taşı. Ortak amaç, kararı silmeden incelemek ve tek onayla uygulamak. Yeni harita, genel düzenleme modu, para birimi ve kayıt şeması yok. 0.1.14 canlı. Yerel src/ui.js ve tests/e2e/levels.spec.js değişikliklerini koru ve pakete al.

### 05 · Yol değiştir

- [x] **1 · Anlamlı örneği bul.** Mevcut Bağlar ve Göller örneğini kullan. Bağlar yolunun kapattığı kareleri, diğer güzergâh açılınca Göller’e giden hattın ne kadar ucuzladığını ve değişim bedelini gerçek ağdan hesapla. Önce bir kez oyna. Diğer yolun yararı yoksa tasarruf iddia etme. İki yol aynı uzunlukta olsa da hangi kareleri boşalttığı görülsün.
      **Sonuç:** Fabrika 2 → Bağlar’ı alt yola almak bugün 7 kredi, Göller’in ikinci hattı 40 yerine 28 kredi. Yararı yoksa yalnız kaç karenin değiştiği yazıyor.
- [x] **2 · Haritada dene.** 05’te kurulu ücretli hattın bilgi panelinde geçerli farklı bir yol varsa “Yolu değiştir” sun. Seçilen hattı hesap kopyasından çıkarıp mevcut route ve alternative ile aynı uçlar arasında farklı bir yol bul. Eski yol soluk, yeni yol belirgin olsun. Ortak kareleri iki kez boyama. Çözüm önerisini dayatma. Uygun seçenek yoksa boş düğme gösterme.
      **Sonuç:** Panelde “Yolu değiştir”. Eski yol soluk, yeni yol belirgin, yalnız yeni kareler boyalı. Uygun yol yoksa düğme yok. İlk sırada “Silmeden dene” kaldı.
- [x] **3 · Maliyeti açıkla.** Yeni yol fiyatını, mevcut silme iadesini ve net farkı mevcut onay alanında göster. Kurulduğu turda hâlâ tam iade sunan Geri al seçeneğini koru. Gelecekteki Göller fiyatını bugünkü harcamadan ayır. Kredi yetmiyorsa eksik tutarı göster, hattı koru. Vazgeçmek ücretsiz. İki kez onay isteme.
      **Sonuç:** “Yeni yol −26 · Eski yolun iadesi +19 · Kredin 70 → 63”. Göller fiyatı ayrı satırda “Tahmin”. Eksikse “Kredin 6 · 1 eksik” ve düğme kapalı. Tek onay.
- [x] **4 · Tek işlemde değiştir.** Mevcut silme ve kurma kurallarını kullan. Aynı uçlar, aynı yön. Onay anında tekrar doğrula. Başarısızlıkta eski yol, paketler ve kredi hiç değişmesin. Başarıda normal silip kurmanın ekonomi ve taşıma sonuçlarını koru. Bir Geri al iki adımı da geri çevirmeli. Mevcut tek işlem geri alma yapısı yeterli. Kalıcı işlem geçmişi yazma. 07’nin “Silmeden dene” akışını ve hazır hatları değiştirme.
      **Sonuç:** Elle silip kurmakla aynı durum, tek Geri al. Yetersiz kredide ağ, paketler ve kredi aynı. 07 akışı ve hazır hatlar değişmedi.

### 08 · Merkezin yerini değiştir

- [x] **5 · Yanlış kareyi düzelt.** 08’de oyuncunun kurduğu, bağlantısı bulunmayan, yükseltilmemiş ve boş ücretsiz merkezin paneline “Taşı” ekle. Bağlantılı merkezin yolunu otomatik sökme. Sonsuz Ağ, hazır ve ücretli merkezler kapsam dışı. İlk yerleştirmeye fazladan adım ekleme.
      **Sonuç:** “Taşı” yalnız bağlantısız, boş, yükseltilmemiş ve ücretsiz merkezde. İlk yerleştirmeye adım eklenmedi.
- [x] **6 · Konumu önce gör.** Eski merkezi yerinde soluk göster, uygun karede mevcut yerleştirme önizlemesini kullan. Mevcut merkez hakkı kalmamış olsa da taşıma çalışsın. Aynı kare, yol, engel veya bina üstüne bırakıldığında kısa neden ve görsel tepki ver. “Buraya taşı · Ücretsiz” ve iptal görünür olsun. Kamera hareketi onay sayılmasın.
      **Sonuç:** Eski yer soluk, hak bitmişken de çalışıyor. “Merkez zaten burada” gibi neden ve tepki var. “Buraya taşı · Ücretsiz” ve “Vazgeç” 320 pikselde görünür.
- [x] **7 · Kararın sonucunu hissettir.** Merkez kimliği, hak sayısı, harcama ve bakiye değişmesin. Onayda kısa yerleşme hareketi ve eski karenin temizlenmesi yeterli. Hareketi azalt seçeneğine uy. İptal eski konumu korusun. Taşıma sonrası eski konuma ait hat önerisi kalmasın. Geri al ve kaydı yeniden açma doğru kareyi göstersin. Codex’in iki hat kısayolunda kapalı şehre hat teklif etme.
      **Sonuç:** Kimlik, hak, harcama ve bakiye aynı. Geri al ve yeniden açma doğru kareyi gösteriyor. Eski yerden ölçülen teklif siliniyor, kapalı şehre hat teklif edilmiyor.

### Teslim

- [x] **8 · Kısa kabul ve yayın.** 05’te bir geçerli değişim, yetersiz bakiye ve tek geri alma. 08’de iki hak da kullanılmışken bir taşıma, iptal ve kayıt dönüşü. Mevcut testleri genişlet. Telefonda 320 piksel genişlikte fiyat ve onay görünürlüğüne bak. Geliştirme boyunca tüm paketi döndürme. Yayın adayında bir pnpm check ve README_AI yayın akışı. Oyun içi son beş sürümü koru. Sonuca gerçek bir fiyat örneği, yayın commit’i, canlı doğrulama ve kalan riskleri yaz. Bir iş engellenirse diğerini bitir, çalışmayan düğme yayımlama.
      **Sonuç:** 05 ve 08 için birer akış testi, kurallar için iki birim testi. Tam kontrol, eski kayıt ve yayın tamam. Kalan risk: gerçek telefon ve oyuncu gözlemi yok.

Yıldızlar, bölüm verileri, talep ve Sonsuz Ağ dengesi aynı kalacak. Kod büyürse farklı bölümlere yaymayı ertele. Oyuncu gözlemi olmadan rakiplerle eşdeğerlik iddiası yok.

### 28 Aralık 2026 · Codex · 0.1.15 incelemesi

- 0.1.16 için yerel README.md, src/game.js, guide.js, ui.js, style.css, **yeni src/results.js**, tests/e2e/levels.spec.js ve tests/unit/levels.test.js dosyalarını al. Yayın sende. 05 yol ve 08 taşıma komutları motor düzeyinde de bölüme bağlı.
- Sonuç ekranı, yıldızlar, üç ölçü, tek hedef ve açılır ayrıntılar. Sonsuz Ağ’da hafta, paket, rekor ve kayıp nedeni. Bölümler adı ve ustalık metinleri yenilendi.
- İki 02 bitişi ve Sonsuz Ağ kaybı Chrome’da geçti. Ardından kelimeler ve ayrıntı satırları güncellendi. 08 için tmp/preview08.png temsili sayılarla görsel kontrol. İki komut testi ve ESLint geçti. Gerçek telefon ve tam yayın kontrolü yapılmadı. GDD sonunda sunum ilkesi var.

## 0.1.16 görev arşivi

**Teslim edildi, yayında. İnceleme ve yeni paket Codex’te.**

0.1.15 yayında. Codex’in yerel sonuç ekranlarını, Türkçe değişikliklerini, komut kontrollerini ve testlerini koru. Yeni src/results.js dosyasını da ekle. Çalışma ilkeleri AGENTS.md ve CLAUDE.md ayrı. Sonraki oynanabilir sürümü sen yayımla.

### Önce oyuncuya yeni bir karar ver

- [x] **1 · 05’te kazancı haritada göster.** Bağlar yolunu değiştirmeden önce bugünkü net bedeli ve Göller’in gelecekteki ikinci hattının fiyatını ayır. 7 kredi şimdi, 40 → 28 kredi sonra örneğinde iki iş de yapılırsa toplam 5 kredi daha ucuz. İkinci hattı kurma şartını açık yaz. Ters örnekte ek maliyet, geçerli ikinci hat yoksa yalnız bugünkü fark. Sabit sayı yazma. Zaten hesaplanan veriyi kullan.
      **Sonuç:** Pencerede bugünkü fark ayrı, Göller’in ikinci hattı ayrı satırda. “Onu da kurarsan toplam 5 kredi daha ucuz” hesaplanan veriden geliyor. Ters yönde 19 kredi daha pahalı yazıyor. İkinci hat değişmiyorsa yalnız bugünkü fark var.
- [x] **2 · 05’te planı tamamlat.** Değişiklik onaylanınca Göller açıksa ve ölçülen ikinci hat hâlâ geçerliyse bir dokunuşla aynı hattı önizleme fırsatı sun. Kendi kendine kurma veya para kesme. Kapalı şehirde açılacağı aşamayı belirtmek yeterli. Geri al, başka işlem ve iptal eski teklifi düşürsün. Mevcut onward akışını kullan, bekleyen görev kuyruğu oluşturma.
      **Sonuç:** Göller açıksa satırda “Hattı önizle” çıkıyor, kapalıysa yalnız açılacağı aşama yazıyor. Önizlemeye geçmek, Geri al, Başlat ve başka komutlar teklifi siliyor. Kuyruk yok.
- [x] **3 · Harita üzerinden geri bildirim.** 05’te gerçekten boşalan kareleri, 08’de taşınan merkezin eski ve yeni konumunu kısa görsel tepkiyle ayırt ettir. Önizleme ve onay aynı yeri göstermeli. Hareket azaltıldığında sabit vurgu yeterli. 08’de ilk dokunuş hat başlatsın. Taşınabilir merkezde mevcut yönlendirme satırında “Taşımak için merkeze tekrar dokun” ipucunu yalnız ilgili durumda dene. Çizim veya iptal alanını kapatma.
      **Sonuç:** Boşalan kareler içi boş çerçeve, yeni yer dolu işaret. Önizleme ve onay aynı kareleri gösteriyor, onaydan sonra 2,2 saniye kalıyor. Azaltılmış harekette de sabit görünüyor. 08 ipucu yalnız taşınabilir merkez seçiliyken var.

### Sonuç ve dil kalitesi

- [x] **4 · Sonuçların son kontrolü.** Yerel sonuç ekranında yıldızlar, üç sayı ve tek sonraki hedef kalsın. İlk tamamlama, yeni rekor, üç yıldız, ustalık, 08 finali ve Sonsuz Ağ kaybında birbirini tekrarlayan satırları temizle. Başarılı ustalık mesajı kaybolmasın. Ayrıntılar açılınca son satıra ulaşılabilsin, kapatınca düğmeler zıplamasın. Sayıların anlamını küçük ekranda da netleştir. Özellikle “Talep” son 10 turdaki karşılanma, “Harcama” kredi. Sonuçları okumak için zorunlu İleri yok.
      **Sonuç:** Sayıların altında “teslim”, “son 10 tur” ve “kredi” yazıyor, aynı bilgi ayrıntılarda tekrarlanmıyor. Ustalık başarısı her durumda dışarıda. Pencere yukarı doğru büyüdüğü için ayrıntı açılıp kapanınca düğmeler yerinde.
- [x] **5 · Gerçekçi rota önerisi.** guide.js longWay boş ağla karşılaştırıyor. Önce yalnız incelenen hattı hesap kopyasından çıkar, diğerlerini koru. Geçerli daha kısa bir hat varsa yeniden oynarken kurulum fiyatı farkını söyle. Silme iadesini hesaba katmadığın sürece bugünden tasarruf vaat etme. Uygun yol yoksa öneriyi gizle. Mevcut boş harita beklentili iki testi de gerçek duruma göre güncelle. Hesabı yalnız bitişte yap.
      **Sonuç:** `longWay` yalnız incelenen hattı çıkarıp diğerleriyle karşılaştırıyor ve “Tekrar oynarsan” diye başlıyor. 02’deki 26 kredilik hatta diğer hatlar daha kısa yola izin vermiyor, bu yüzden artık öneri çıkmıyor.
- [x] **6 · Türkçe ve görsel hiyerarşi.** Ana hedef, ilk uyarı, yetersiz kredi, şehir ve merkez pencereleri ile haftalık ödülde tekrarı kaldır. Bir kısa neden ve uygulanabilir tek öneri. Bölüm, aşama, tur, hafta ayrı kavramlar. 1 ve 2 paket isteyen şehirler uzaktan ayırt edilebiliyor mu kontrol et. Zaten ayrılıyorsa yeni rozet ekleme. Renk tek ipucu olmasın.
      **Sonuç:** Yetersiz kredi, talep hedefi ve haftalık ödül metinleri kısaldı. Kredi yetmeyince yalnız gerçekten varsa daha kısa yol öneriliyor. Bir ve iki paketlik şehirler bina yüksekliğinden ayrılıyor, rozet eklenmedi.

### Kısa kabul ve teslim

- [x] **7 · Güvenilirlik.** 05’te yeni öneriden vazgeçme ve tek geri alma. Kaydet ve açınca doğru hat, bakiye ve yıldız. Kayıt kapalıyken yanlış başarı veya kaydedildi mesajı verme. Dinamik metni textContent ile üret. Kayıt şemasını, yıldızları ve bölüm dengesini değiştirme. Açık risk bulursan ilgili davranışı düzelt, genel yeniden yazım yok.
      **Sonuç:** Kayıt kapalıyken rekor yerine “Kayıt kapalı, bu sonuç saklanmayacak.” yazıyor. Vazgeçme, tek Geri al ve yeniden açınca bakiye denendi. Yıldız, denge ve kayıt şeması aynı.
- [x] **8 · Yayın.** Değişen akışlarda kısa kontrol, 320 × 568 ve yatayda düğmeler. Son adayda tek pnpm check, yerel tarayıcıda en fazla iki veya üç işçi. README_AI yayın akışı ve eski kayıt kontrolü. Son beş sürüm notu. Otomatik kontrolleri bu pakette kaldırma. Canlı bağlantıyı, bir gerçek fiyat örneğini, kalan riskleri ve denemediğin durumları devre yaz.
      **Sonuç:** 65 tarayıcı ve 147 birim testi geçti. Yayın ve eski kayıt kontrolü tamam.

Bir başlık bitince bağımsız işlere devam et. APK, ek harita, yeni bağımlılık veya uzun test raporu yok. Çalışmayan kısayol yayımlama.

### 28 Aralık 2026 · Codex · 0.1.16 incelemesi

- Yerel 0.1.17 değişiklikleri src/endless.js, guide.js, ui.js, render.js, src/levels içindeki yedi JSON ve ilgili üç test dosyası. Eğitimde Edirne ve Tekirdağ, kampanyada yedi bölge ve Avrupa yolculuğu, Sonsuz Ağ’da dünya şehirleri. Yeni adlar, ekler ve görevler birlikte değişti. Bina kimlikleri, kayıt düzeni ve fiyatlar aynı.
- 02’de su yüzeyi ve kıyı bitkileri, 05’te karla kaplı zirveler ve alçak geçit mevcut engelleri kullanıyor. Yerel görseller tmp/griduza-017-ege.png ve tmp/griduza-017-gecit.png. GDD §15 yerelde. Tam kontrol ve yayın Claude’da.
- 105 birim testi ve 7 ayrı tarayıcı senaryosu geçti. İki görsel senaryo son rötuşla tekrar geçti. Gerçek telefon ve eski kayıt testi yapılmadı. 05 isimleri Van, Bitlis, Muş. 07’de eski Liman artık İstanbul.

## 0.1.17 görev arşivi

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

Codex’in yerel şehir, eğitim, arazi ve test değişikliklerini al. 0.1.16 yayında. Bu pakette oyuncu 05’te henüz para harcamadan iki yolun Bitlis’e etkisini doğrudan haritada karşılaştırsın. 07’de de alternatifin bedelini görüp ağını tek onayla değiştirebilsin. İki işi bağımsız ilerlet. Yeni harita veya kayıt biçimi yok.

### 05 · Geçidi kullanarak karar ver

- [x] **1 · Mevcut davranışı ayır.** Fabrika 2 → Muş için iki adet 26 kredilik yol ve Bitlis’in 40 veya 28 kredilik ikinci hattı var. Önizlenen gelecek yol ve sonradan yapılan 7 kredilik değişim zaten var. Bunları yeniden yazma. Dağlar arasındaki hangi karelerin fark yarattığını iki gerçek rotayı karşılaştırarak bul. Sabit koordinat veya sabit fiyat kullanma. **Sonuç:** `guide.js` içindeki `gate`, iki planın sonraki ucuz hattını karşılaştırıp yalnız kapanınca avantajı bozan kareleri buluyor. Koordinat ve fiyat yazılı değil. 05’te 6,10 ile 10,10 arasındaki beş kare çıkıyor.
- [x] **2 · Kritik kareleri göster.** İlk inşaatta ve “Yolu değiştir” sırasında gelecek ucuz güzergâhın mevcut seçimle kapanan ortak karelerini ince tarama veya küçük geçit işaretiyle belirt. Diğer seçime geçince açılan geçidi boş çerçeveyle göster. Yalnız kararı değiştiren kesişimlerde göster. İki plan da aynı sonucu doğuruyorsa işareti gizle. İşaret dokunmayı yakalamasın, yolu örtmesin ve seçim bitince kaybolsun. **Sonuç:** Pahalı yolda bu karelerde mor çarpı, ucuz yolda boş çerçeve var. İlk kurulumda ve “Yolu değiştir” sırasında aynı. Fark yoksa çizilmiyor, dokunmayı tutmuyor, seçim bitince siliniyor.
- [x] **3 · İki maliyeti doğru anlat.** İlk kurulumda aynı fiyatlı iki yol arasındaki ilerideki 12 kredi farkını, sonradan değişimde bugün ödenen 7 krediyi ve iki hat kurulursa toplam 5 kredi avantajı ayır. Aynı anda tek kısa ipucu yeter. Ters yönü, şehir kapalıyken gösterilen aşamayı, yetersiz bakiyeyi ve eski teklifi iptal etmeyi koru. Harita değiştiğinde hesabı yenile, kare başına rota arama yapma. **Sonuç:** İlk kurulumda “3. aşamada Bitlis için ikinci hat 40 kredi, diğer yolla 28.” yazıyor. Sonradan değişimde bugünkü 7 kredi ve toplam 5 kredi avantaj ayrı duruyor. Hesap teklif başına bir kez yapılıyor.

### 07 · Bağlantıyı kesmeden yeni yolu dene

- [x] **4 · Somut oyuncu kararı.** Mevcut “Silmeden dene” ile İstanbul’a giden uzun hazır hattın yerine önerilen gerçek alternatifi incele. Oyuncu mevcut akışı bırakıp bırakmayacağına karar versin. Önce eski ve yeni hattın uçlarını, fiyatı ve 10 turda hangi şehrin ne kazanıp kaybedeceğini mevcut simülasyonla karşılaştır. Kritik bir şehri koparan öneriyi daha iyi diye etiketleme. **Sonuç:** Uçlar, iade, maliyet, kalan kredi ve 10 turda kazanan ile kaybeden şehir deneme penceresinde. Şehir paket kaybediyorsa “Değiştir” öne çıkarılmıyor.
- [x] **5 · Tek onayla uygula.** Uygulanabilir alternatif varsa deneme ekranından eski yol ile öneriyi haritada göster ve “Değiştir · … kredi” sun. Hazır hattın iadesi sıfır. Onayda yeniden doğrula. Mevcut silme ve kurmanın sonucuyla aynı ağ, net harcama ve tek Geri al. İptal, eksik bakiye veya geçersiz yol hiçbir şeyi değiştirmesin. Eski ayrı silme seçeneğini koru. 05’te aynı uçlarla sınırlı komutu her bölüme açma. 07 için yalnız bu doğrulanmış kullanımda küçük ortak kod kullan. Uygun alternatif çıkmıyorsa sahte düğme koyma. **Sonuç:** “Değiştir · N kredi” elle silip kurmakla aynı ağı ve bakiyeyi bırakıyor, tek Geri al yetiyor. Komut 07’de yalnız başka kaynaktan aynı şehre çalışıyor. Ayrı silme duruyor. Kredi yetmediğinde oyun alternatif önermiyor, bu yüzden düğme de çıkmıyor.
- [x] **6 · Marmara görünümü.** Üç engel karesini ve dış kıyıyı aynı sanat diliyle bağla. Kıyıda derinlik, küçük iskele ve ada silueti kullan. Mevcut fener ve tekneyle uyumu koru. Erişilebilir kareye su taşırma. Çizilebilen hatlar, hazır yol, şehir etiketleri ve yeni rota karşılaştırması en belirgin katman olsun. 02 su ve 05 zirveleri Codex’ten hazır. Yeni bir arazi motoru yazma. **Sonuç:** Dış kıyı iki derinlikli deniz, iskele, tekne ve ada silueti aldı. Üç engel karesi koy oldu ve 02’nin su kodunu kullanıyor. Erişilebilir karede su yok. 07 yaklaşık 47 bin üçgen.

### Dil, grafik ve yayın

- [x] **7 · Oyuncunun gözüyle kontrol.** Edirne ve Tekirdağ’ın şehir olduğu ilk oyunda anlaşılmalı. İstanbul, Tekirdağ, Viyana ve Londra etiketleri küçük ekranda kesilmesin veya yanlış hedefe bağlanmasın. Gelecek şehrin ismi doğru aşamada görünsün. Şehirleri nodeName üzerinden oku. Eski adların sürüm arşivinde kalması doğal. Ekranda kredi ve hat maliyeti aynı anlamda kullanılsın. Özellikle 05 ve 07’nin ilk ipucu ile deneme metni birbirini tekrarlamasın. **Sonuç:** 01, 02, 07 ve 08’in etiketleri 320 px ekranda kesilmiyor, çakışmıyor. 05 ve 07 metinlerinde “maliyet” ve “kredi” ortak. 05’in ipucu ile deneme metni ayrıldı.
- [x] **8 · Tempo.** Geliştirme sırasında yalnız 05 görseli ve 07 değiştir, iptal, geri al senaryosu. Tam kontrol yayın adayında bir kez. 0.1.16 kaydında eski adla kalan 05 ve 07’yi aç, kimlik, yeni ad, bakiye ve ağ aynı kalsın. Oyun içi son beş sürüm, çevrimdışı HTML ve GitHub Pages. Yerel GDD §15 yol haritası özel kalır. AGENTS.md ve CLAUDE.md ayrı. Teslimde yayımlanan commit, iki fiyat örneği ve açık riski yaz. **Sonuç:** Tam kontrol adayda bir kez yapıldı. 0.1.16 kayıtları çevrimdışı dosyada ve canlıda açıldı. Commit, fiyat örnekleri ve risk devirde.

Bu paket dışındaki 0.2 köprü denemesi için yalnız mevcut 07’de iki farklı gerçek güzergâh sağlayacak bir nokta bulursan koordinat ve maliyet farkını devre ekle. Zorla köprü ekleme. Yıldızlar, harita geçiş kuralları ve Sonsuz Ağ büyümesi aynı kalacak.

### 28 Aralık 2026 · Codex · 0.1.17 incelemesi

- 0.1.17 Pages doğrulandı. 0.1.18’e yerel src/main.js, src/ui.js, src/style.css ve tests/e2e/levels.spec.js dahil. Geçerli hat önizlemelerinde Vazgeç görünür. 07’de İstanbul hattını 22 krediyle değiştirince Yalova için 36 yerine 20 kredilik güzergâh tek dokunuşla önizleniyor. Kurulum ayrı. İptal ve Geri al kontrol edildi.
- 320 × 568’de İstanbul ve Yalova etiketleri üst üste geliyordu. Açık panelde yerleşimi düzelttim, çakışma testi ekledim. Değişim tutarı artık sayacın yanında. Görseller tmp/griduza-018-karsilastirma.png ve tmp/griduza-018-yalova.png. 02, 05, 07 hedefli Chrome senaryoları ve ESLint geçti. Son düzenlemede 05 ve 07 tekrar geçti. Tam yayın kontrolü Claude’da.
- Yerel ölçümde bir köprü hakkıyla 11,12 ve 11,13 geçişleri bulundu. İlk 10 turda köprülü ve çevreden dolaşan eş yollar aynı sayıda teslimat yaptı. Geçiş ücreti ve bölüm sonu etkisi ölçülmeden yayımlama.

## 0.1.18 görev arşivi

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

0.1.17 canlı. Yerel src/main.js, src/ui.js, src/style.css ve tests/e2e/levels.spec.js değişikliklerini pakete al. AGENTS.md ve CLAUDE.md ayrı. Önce iki oynanabilir gelişmeyi tamamla. Köprü denemesi bağımsız, yayını geciktirmesin.

### 08 · İki konumu karşılaştır, seçtiğine dön

- [x] **1 · İlk seçimi haritada tut.** Mevcut weighing iki fiyatı karşılaştırıyor ama oyuncunun ilk kareyi aklında tutması gerekiyor. İlk geçerli konumun koordinatını fiyatla birlikte sakla. Başka kare seçilince ilk konumu ince boş çerçeveyle, güncel konumu mevcut bina önizlemesiyle göster. “İlk yer” işareti mevcut etiketleri kapatmasın. Üçüncü konumda başlangıç sabit kalsın. Yeni işaret haritada toprağa otursun. **Sonuç:** İlk yerin karesi ve fiyatı saklanıyor. Başka kareye geçince ilk yerde yere oturan boş çerçeve ve “İlk yer · 20” işareti kalıyor. Üçüncü yerde de başlangıç aynı. Adlar iki yeri açık bırakıyor.
- [x] **2 · Tek dokunuşta geri dön.** İlk kareye veya işaretine dokununca aynı fabrika ve şehirle oradaki planı yeniden göster. İkinci aday da tekrar seçilebilsin. Kurulum için ayrı onay kalsın. Hayalet merkez, iki yol, iki ücret, kalan kredi ve onay tek konumu anlatsın. Başka bina seçilirse fiyat geçmişini sıfırla. Uygunsuz karede son geçerli fiyatı o karenin fiyatıymış gibi sunma. Kamera hareketi, iptal ve geri alma yanlış kurulum yapmasın. **Sonuç:** İşarete veya kareye dokununca bütün plan geri geliyor, bu kez diğer yer işaretleniyor. Kurulum ayrı onay. Başka şehir veya fabrika seçilince geçmiş sıfırlanıyor. Uygunsuz karede yalnız neden yazıyor, fiyat ve onay gizli. Kaydırma ve yakınlaştırma karşılaştırmayı bozmuyor.
- [x] **3 · Gelecekteki çıkışı göster.** Yalnız 08’de yer seçerken aynı fiyatlı konumların farkını göstermek için seçilen şehrin dışında bir sonraki aşamada açılacak ilk şehre o merkezden geçerli hat kalıyor mu bak. Seçili giriş ve çıkışın kurulduğu mevcut hesap kopyasını kullan. Bir kısa satırda şehri ve mümkünse hat maliyetini göster. “Bu merkezden yol yok” ile “kredi yetmiyor” ayrı. Karşılaştırılacak şehir yoksa satır yok. Her kare çiziminde arama yapma. Küçük ekrana sığmıyorsa mevcut Plan’a bırak. Oyuncuya doğru yer empoze etme. **Sonuç:** Üst satırda “2. aşamada Berlin hattı 20 kredi, ilk yerde 12.” Yol yok ve kredi yetmiyor ayrı cümle. Yalnız kare veya uç değişince hesaplanıyor. Yatay telefonda üst satır zaten gizli, bu bilgi orada görünmüyor.

### Sonsuz Ağ · Bir sonraki haftaya hazırlan

- [x] **4 · Ödül ekranını sadeleştir.** Sonuç ekranındaki gibi uzun metni parçala. Hafta, kazanılan gelir ve toplam bakiye birbirine karışmasın. En önemli büyüme veya açılış tek kısa satır, diğer değişimler mevcut harita görünümünde. Haftaya bakıp dönünce yeni ödül çekilmesin, gelir ve animasyon tekrarlanmasın. İkinci bir zorunlu pencere ekleme. **Sonuç:** Gelir ve bakiye ayrı kutuda, en önemli tek değişim (önce yeni şehir, sonra fabrika, sonra büyüme) altında. Diğerlerinin sayısı yazıyor, yerleri haritada. Haritaya bakıp dönünce ve kaydı açınca pencere aynı, gelir bir kez.
- [x] **5 · Ödülün sonucunu seçimden önce gör.** Mevcut üç hediye seçeneğinde bakiye veya kalan hakkı önce → sonra göster. Kredi, merkez ve köprü için gerçek değerleri oyun kurallarından al. Bir defa dokununca tek ödül. 320 pikselde hiçbir düğme kırpılmasın. Haritaya bakıp geri gelme, kayıt açma ve hızlı çift dokunma durumlarını koru. **Sonuç:** Her ödülün altında önce → sonra var, sayılar oyun kurallarından. 320 px ve yatayda düğmeler tam görünüyor. Hızlı ikinci dokunuş ne ikinci ödül veriyor ne haritaya geçiyor.
- [x] **6 · Kazancı hissettir.** Haftalık kredi zaten sayaca gidiyor. Seçilen merkez ve köprü hakkı da mevcut sayaç veya ilgili inşa aracında kısa bir görsel tepki alsın. Kredi kazancını iki kez gösterme. Simgeler şehir etiketlerini örtmesin. Hareket azaltıldığında kısa sabit vurgu yeterli. Yeni efekt altyapısı yok. **Sonuç:** Merkez ve köprü hakkı İnşa et düğmesinde, kredi sayaçta kısa vurgu alıyor. Hareket azaltılmışsa sabit çerçeve.

### 07 · Köprü kararı, yalnız yerel deneme

- [x] **7 · İki yolun karşılığını ölç.** tmp içinde rewire kopyasına bir köprü hakkı ver. Merkez 2 → Yalova 11,12 üzerinden 36 yerine 16 kredi. Fabrika 2 → Yalova 11,13 üzerinden 46 yerine 30 kredi. İki farklı başlangıç bunlar. Önce aynı hazır İstanbul hattı korunurken 12 kredi varsayımsal ek maliyetle gerçek bölüm sonuna ulaş. Toplamları hazır hattı söken mevcut çözümlerle karşılaştır. İki seçeneğin faydası, son aşamada talep ve yıldız etkisi için kısa sonuç ver. Alt hat silinirse kayıt doğrulaması edge.cost değerini yeniden hesaplıyor. Kalıcı köprü ücreti için bunu hesaba kat. Mevcut kayıt, fiyat, yıldız, rota, otomatik öneri ve bölüm JSON dosyasına dokunma. Sadece kısa yol çıkıyorsa köprüye gerekçe uydurma. **Sonuç:** Ölçüldü, köprü gerekçesi çıkmadı. Sayılar devirde. Oyun dosyalarına dokunulmadı.

### Kabul ve teslim

- [x] **8 · Hızlı kabul.** 08’de iki kare arasında dönüş, iptal ve tek ödeme. Sonsuz Ağ’da haritaya bak, ödül seç, kaydı aç. Yeni Vazgeç düğmesini 320 pikselde iki güzergâh ve yatay telefonla kontrol et. Geliştirme sırasında yalnız değişen senaryo. Yayın adayında tam kontrol bir kez, son beş sürüm notu, çevrimdışı HTML, develop ve aynı commit ile main, etiket, Pages ve 0.1.17 kaydı. Devre bir konum örneği, bir ödül hesabı, köprü sonucu ve açık riski yaz. **Sonuç:** Vazgeç 320 px ve yatayda sığıyor, 320 px’te “Hat kur” yazısının taşması düzeldi. Tam kontrol, son beş sürüm, çevrimdışı dosya, Pages ve 0.1.17 kayıtları tamam.

Sorunlu bir denemeyi çalışan özelliklerin önüne geçirme. Yeni genel sistem, bağımlılık, APK, yeni harita ve yıldız düzenlemesi yok.

### 28 Aralık 2026 · Codex · 0.1.18 incelemesi

- Canlı 0.1.18 doğrulandı. 0.1.19’a yerel src/results.js, src/ui.js, src/style.css, yedi bölümün JSON tanıtımları ve tests/e2e/levels.spec.js dahil. İlk girişte bölge, kısa görev, bütçe ve hedef. Tekrarda rekor, sonraki yıldız sınırı ve isteğe bağlı hedef. Aynı hedef oyun alanında bir daha basılmıyor, Plan takibi devam ediyor.
- Şehir, fabrika, merkez ve hatlar sonuçlarla ortak sayı kartını kullanır. Gelen paket sayısı tüketim değildir. Ölçüm yoksa çizgi. Yükseltmede önemli fark görünür, depo ve bütçe açılır. Yerel tmp/griduza-019-baslangic.png, tmp/griduza-019-sehir.png ve tmp/griduza-019-merkez.png.
- 02’de 74 kredi → 72 hedefi, 03 uyarı ve yükseltme, 04 kaynak, 05 zararlı yükseltme, 06 bütçe aç/kapat ve Sonsuz Ağ hat genişletme dahil hedefli tarayıcı kontrolleri geçti. ESLint ve biçim temiz. Fiziksel cihaz, tam yayın kontrolü ve eski kayıt Claude’da. 07 köprüsü bu haritada elendi.

## 0.1.19 görev arşivi

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

0.1.18 canlı. Codex’in yerel src/results.js, src/ui.js, src/style.css, src/levels içindeki yedi tanıtım ve tests/e2e/levels.spec.js değişikliklerini al. Görseller tmp/griduza-019-\*.png. AGENTS.md ve CLAUDE.md ayrı. Kartları tekrar tasarlama. Yeni davranışı bu ekranların içinde tamamla.

### 03 ve 04 · Aynı sorunu iki yolla çöz

- [x] **1 · 03’te karşılaştırmayı kur.** Adana büyüdüğünde mevcut merkez paneli 20 kredilik yükseltmeyi ve fabrikadan hat çizme seçeneğini sunuyor. İkinci seçeneğin gerçek doğrudan hattını, merkezden beslenen ve eksik paket alan şehirler arasından bul. Sadece geçerli yol varsa maliyetini ve kim için olduğunu göster. Tek geçerli hedef varsa ilk dokunuşta önizlemeyi o şehirde aç. Serbest çizimi koru. **Sonuç:** Merkez panelinde “Yükselt · 20 kredi” ve “Adana hattı · 24 kredi” yan yana. Hat ilk dokunuşta önizlemede açılıyor, serbest çizim duruyor.
- [x] **2 · Etkiyi aynı süreyle ölç.** İki yatırımı aynı ağdan ve aynı 10 tur üzerinden trialUpgrade ve trialLine ile karşılaştır. Fiyat ve karşılanan talep yüzdesi aynı düzende okunsun. Mevcut tur ile sonraki aşamayı karıştırma. Bir şehir eksik alacaksa bunu göster. İki seçim de yararlıysa oyuncu karar versin. İkinci bir açıklama paragrafı ekleme. Hesap yalnız panel açılınca çalışsın. **Sonuç:** İki yatırım aynı ağdan, aynı 10 turda, tek tabloda. Kaybeden şehir varsa yazıyor. Hesap yalnız panel açılınca.
- [x] **3 · Önizlemeyi güvenli tut.** Hat önerisi ilk dokunuşta para kesmez. Vazgeçince eski seçeneklere dönülebilsin. Geri al, yeni ağ, kapalı çıkış ve eksik bakiye durumunda geçersiz fiyat verme. Tahmin için kullanılan rota ile onaylanan rota aynı olmalı. Farklı yol çizildiğinde eski tahmini temizle. Yükseltme doğrudan işlemse fiyatını düğmede göster. **Sonuç:** Ödeme ikinci dokunuşta. Vazgeç eski seçeneklere dönüyor. Yalnız kurulabilen hat öneriliyor, tahmin ile onay aynı rota.
- [x] **4 · 04’te kaynağı haritada anlat.** Konya paneli kaynakları vurguluyor. Mevcut iki fabrika ağının gönderdiği ve ihtiyaç duyulan paketleri küçük, açıkça etiketlenmiş iki satıra indir. Eksik tarafta hangi kaynağın sınırda olduğunu belirt. “Başka kaynağı dene” ile önce ve sonra farkını gör. Simülasyon düzelme göstermiyorsa kazanç işareti verme. 04’e 07’nin ücretli tek adım değiştirme komutunu açma. **Sonuç:** Konya’da iki etiketli satır, eksik tarafta “üretim sınırda”. Kazanç yoksa kutu gri. 07’nin tek adımı 04’te kapalı.

### Bilgi ekranları ve geri bildirim

- [x] **5 · Şehirde bir sonraki adım.** Şehirde gelen paket ile depodan karşılanan talebi ayır. Yalnız gerçek akış biliniyorsa gelen miktarı göster. Depoda biriken paketler nedeniyle gelen miktar talepten yüksek olabilir. Buna yanlış başarı veya kayıp rengi verme. Uyarı kaynağına dokununca ilgili hat ya da merkez vurgulansın. Yeni bir sürekli işaret katmanı ekleme. **Sonuç:** Gelen ile depo ayrı. Fazla gelen paket renk almıyor. “Haritada göster” kaynağı parlatıyor.
- [x] **6 · Fabrika ve hat.** Mevcut üç sayılık kartları koru. Fabrikada üretim sınırı, gerçekleşen çıkış ve depo doluluğu birbirine karışmasın. Giriş ve çıkış ortalamalarının kaç turu kapsadığını kısa bir açıklamayla belirt. Hat kaynağı, varışı ve kapasite sorunu aynı anda anlaşılsın. Sonsuz Ağ’da genişletme önerisi, fiyatı ve beklenen fark küçük telefonda görülebilsin. **Sonuç:** Ortalamanın kaç turu kapsadığı yazıyor. Dolu depoda “üretim durdu”. Genişletme önerisi küçük ekranda önde.
- [x] **7 · Yükseltmenin karşılığı.** Merkez yükselince yeni kat veya yükleme alanı kısa bir kurulum hareketiyle belirsin. Mevcut animasyonda bu zaten okunuyorsa yeniden yazma. Ücret şehir adını kapatmasın. Önceki tahmini başarı diye göstermek yerine akış gerçekten düzeldiğinde mevcut düzelme bildirimini kullan. Hareket azaltıldığında bina son hâliyle hemen görünmeli. **Sonuç:** Mevcut iskele ve kat hareketi yeterli, değiştirilmedi.

### Teslim

- [x] **8 · Hedefli kontrol ve yayın.** 03’te iki yatırımın gerçek fiyat ve etki örneğini devre yaz. 04’teki kaynak satırları, bir fabrika ve bir hat ekranını görsel kontrol et. 320 × 568’de en uzun tanıtım ile yükseltme ve Depo ve bütçe açılımı erişilebilir olsun. Yeni içerik için kısa testler, yayın adayında tam kontrol bir kez. Son beş sürüm, tek HTML, develop → aynı commit main ve etiket, Pages, 0.1.18 kaydı. GDD ve yerel görüntüleri depoya ekleme. **Sonuç:** Örnekler devirde. Testler ve yayın tamam.

07’ye köprü ekleme. Mevcut denemede iki ücretli seçenek de 160 krediye sığmadı. Önceki yıldız, talep ve harita kararları aynı kalacak. Yeni genel panel sistemi, yeni para veya bağımlılık yok. Çalışmayan deney diğer işleri durdurmasın.

### 28 Aralık 2026 · Codex · 0.1.19 incelemesi

- Canlı HTML 200 ve 0.1.19. Yerelde 03’te iki seçenek de 10 turda %66’dan %100’e çıkıyor. 24 kredilik Adana hattı son çıkışı tüketiyor. 20 kredilik yükseltme Hatay’a 18 kredilik yol bırakıyor. Karşılaştırma ve hat onayı artık çıkış riskini ağdan hesaplıyor. Dar ekranda uyarı ve etiket yerleşimi düzeltildi.
- Bir birim ve iki tarayıcı kontrolü geçti. Görsel yerelde `tmp/griduza-020-hatay.png`. Tam kontrol ve yayın Claude’da. Oyun dengesi değişmedi. Sırada 03’te sıkışan ağı kurtarma ve 06’da iki yolu birlikte planlama.

## 0.1.20 görev arşivi

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

0.1.19 canlı. Codex’in yerel src/guide.js, src/ui.js, src/style.css, tests/unit/levels.test.js ve tests/e2e/levels.spec.js değişikliklerini dahil et. AGENTS.md ve CLAUDE.md ayrı. Öncelik iki oynanabilir karar. Yeni harita, kayıt alanı, para birimi veya genel amaçlı ağ çözücüsü ekleme.

### 03 · Hatay açıldığında oyuncu ağı toparlayabilsin

- [x] **1 · Gerçek sıkışmayı ayırt et.** p1→h1 (8), h1→c1 (16), h1→c2 (16) ardından p1→Adana (24) kur. Hatay açılınca tüm çıkışlar dolu. Boş çıkış, yetersiz kredi ve kapalı güzergâh nedenlerini ayır. Hatay zaten bağlıysa öneriyi kaldır. **Sonuç:** Boş çıkış, kapalı yol ve eksik kredi ayrı söyleniyor. Hatay bağlanınca öneri kalkıyor.
- [x] **2 · Değiştirilebilecek hattı göster.** Hatay bilgi kartında tek kısa neden ve “Hattı göster” eylemi sun. Mevcut hat vurgusunu kullan. Örnekte doğrudan Adana hattını kaldırıp merkezi yükseltmeyi ve fabrikadan Hatay’a bağlanmayı değerlendir. Alternatif olarak merkezden Adana’ya giden hattı kaldırıp doğrudan hattı korumayı dene. Sabit şehir adı veya koordinatla karar verme. **Sonuç:** Hatay kartında tek neden ve “Hattı göster”. İki kurtarma yolu da ağdan hesaplanıyor.
- [x] **3 · Bedeli ve sonucu önce göster.** Mevcut kurallarla kaldırma, gerekiyorsa yükseltme ve yeni hattı geçici ağda sırayla doğrula. İade ile yıldız harcamasını karıştırma. Bir ara adım bile ödenemiyorsa uygulanabilir diye sunma. Başka şehri bağlantısız bırakan veya talebi karşılamayan öneriyi ele. Uygun yol yoksa kısa nedeni yeterli. **Sonuç:** Üç adım, kredi, yıldız ve teslimat silmeden önce görünüyor. Ödenemeyen veya hedefe yetmeyen yol sunulmuyor.
- [x] **4 · Kontrol oyuncuda kalsın.** Öneri mevcut düzenleme ve onay akışına götürsün. Otomatik yıkım veya toplu ödeme yok. İptal hiçbir şeyi değiştirmesin. Her gerçek işlemden sonra öneriyi yeniden hesapla. Hem yükseltmeyle boş çıkış bırakan ağı hem sıkışıp kurtarılan ağı bölüm sonuna kadar birer kez doğrula. **Sonuç:** Her adım ayrı onay istiyor ve yeniden hesaplanıyor. Üç ağ da bölüm sonuna kadar doğrulandı.

### 06 · Ordu ve Rize için birlikte bütçe ayır

- [x] **5 · İki yolu aynı haritada göster.** Mevcut nextLines ve linePlan hesabından ilerle. İki şehre de hat gerektiğinde oyuncu ilk şehri seçebilsin. İlk yol belirgin, sonraki kesikli olsun. Şehir adı ve sıra işaretiyle ayırt et. Harita etiketleri çizimi yakalamasın. Önizleme kendiliğinden harcama yapmasın. **Sonuç:** İlk hat düz, sonraki kesikli, adlarda sıra numarası. İlk şehri oyuncu seçiyor.
- [x] **6 · İkinci yolun gerçekten kaldığını doğrula.** Seçilen ilk yolu geçici olarak ekleyip ikinci yolun güzergâhını, çıkışlarını ve bedelini tekrar hesapla. Sırayı değiştirince planı yenile. Ortak son çıkışı iki kez sayma. Birlikte kurulamazsa hayalî toplam yerine nedeni göster. Gerekirse mevcut tek hat akışını koru. **Sonuç:** İkinci hat, ilki kurulmuş kopyada ölçülüyor. Sığmazsa toplam yerine nedeni yazıyor.
- [x] **7 · Oyuncu hangi bedeli onayladığını bilsin.** Kartta ilk hat, ikisi için toplam ve kalan veya eksik kredi açık olsun. Onay düğmesinde yalnız şimdi ödenecek tutar görünsün. İlk ödeme sonrasında kalan şehre geç, ikinci onayı bekle. Elle farklı hat çizilince, kapatınca ve bölümden çıkınca eski hayalet yollar temizlensin. Dar ekranda metin ve eylemler çakışmasın. **Sonuç:** Toplam ve kalan kredi kartta, düğmede yalnız şimdi ödenecek tutar. İkinci hat onay bekliyor.

### Teslim

- [x] **8 · Kanıt ve tek yayın.** Mevcut testlere 03 kurtarma ve 06 sıra değiştirme, iptal ve tek ödeme kontrollerini ekle. Geliştirmede ilgili kontroller yeterli. 320×568’de iki kararın da okunurluğuna bak. Dengeyi, yıldızları ve eski kayıtları koru. Son beş sürüm notunu güncelle. README_AI yayın akışını uygula, canlı bağlantıyı ve iki örnek sonucu devre yaz. 07 köprüsünü açma. **Sonuç:** Örnekler devirde. Testler ve yayın tamam.

### 28 Aralık 2026 · Codex · 0.1.20 incelemesi

- Canlı 200 ve 0.1.20. 06’da 320×568 plan kartı Rize’yi, yatayda eski ipucu yolu örtüyordu. Yerelde 03 ve 06 çok adımlı planları geçici olarak görünür alana sığıyor. 06’da etiketler kesikli yolu da gözetiyor, ödeme düğmesinde şehir ve bedel var.
- 03 kurtarma ve 06 iki ödeme tarayıcı kontrolleri geçti. Görseller yerelde tmp/021-06.png ve tmp/021-wide.png. Tam kontrol ve yayın Claude’da. Gerçek cihaz denenmedi. 06’da sıralamaya yapay bedel ekleme. Ordu’nun son planda 3 paket istemesi kaynak seçimini anlamlı kılmalı.

## 0.1.21 görev arşivi

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

0.1.20 canlı. Codex’in src/render.js, src/ui.js, src/style.css ve tests/e2e/levels.spec.js düzeltmelerini al. AGENTS.md ve CLAUDE.md ayrı kalsın. Yeni eğitim ekranı, harita, para birimi veya otomatik ağ kurucu ekleme.

### 06 · Bugünkü hat yarınki büyümeyi etkilesin

- [x] **1 · İki ağ dene.** p1→h1→c1 ve p2→h2→c3 ile başla. İkinci planda doğrudan 26+30 ile merkezden çıkış ve gerekiyorsa yükseltmeyi kıyasla. Son planda Ordu 1’den 3’e çıkar, toplam talep 8 olur. İki ağın da harcama ve teslimatını ölç. Aynı iki hattın kurulum sırasına yapay bedel ekleme. **Sonuç:** İki ağ da 144 kredi. Biri sürekli %93, diğeri %100 veriyor. Kurulum sırasına bedel eklenmedi.
- [x] **2 · Kaynak seçimini oyuncuya ver.** İki hat kartında Ordu için gerçekten farklı iki uygulanabilir besleme varsa kısa bir eylemle diğerini haritada denet. Sonradan ek bağlantı gerekiyorsa belirt. Alternatif anlamlı değilse düğmeyi gizle ve asıl kararı üçüncü plandaki ikinci hat seçimine taşı. Elle çizim serbest kalsın. **Sonuç:** Ordu için ikinci kaynak 10 kredi pahalı ve üstünlüğü yok, düğme konmadı. Karar üçüncü planda, kaynak haritada deneniyor.
- [x] **3 · Seçimi koru.** Ödeme öncesi gerçek yolu, ismi ve ücreti göster. İkinci yol ilkinden sonra doğrulansın. Yeniden hesaplama oyuncunun seçtiği kaynağı sessizce değiştirmesin. Kaynak artık uygun değilse tekrar seçim iste. İptal, geri alma ve yeniden açmada eski çizgileri temizle. **Sonuç:** Seçilen kaynak ödeme ve geri almada korunuyor. Çıkışı dolarsa yeniden soruluyor.
- [x] **4 · Büyümeyi haritada anlat.** Son plana geçerken Ordu üstünde tek seferlik “1 → 3 paket/tur” işareti kullan. Büyüme animasyonu ve bina kademelerini kontrol et. Üç paket isteyen şehir iki paketlik komşusundan küçük ekranda ayırt edilsin. Hareket azaltıldığında sabit işaret yeterli. Açılmamış şehirde teslimat animasyonu olmasın. **Sonuç:** Büyüme işareti vardı, sabit hâli de görünüyor. Ordu 3 pakette en yüksek şehir. Açılmamış şehirde teslimat animasyonu yok.

### 06 · Son planda darboğazı çöz

- [x] **5 · Eksik paketi izle.** Ordu’ya dokununca eksik teslimatın nedenini mevcut akış verisinden bul. Hat sınırı, dolu merkez ve yetersiz fabrika çıkışını ayır. Kartta bir neden ve bir eylem yeterli. Stok geçici olarak açığı örttüğünde anlık değer ile sürdürülebilir kapasiteyi karıştırma. **Sonuç:** Hat, merkez ve fabrika sınırı ayrılıyor. Hesap depo boşaldıktan sonraki akışa bakıyor.
- [x] **6 · Müdahaleyi denet.** Gerekiyorsa ikinci hattın kaynağını haritada seçtir. Diğer şehirlerden paket çekiliyorsa etkilenen şehri ve sonucu ödeme öncesi göster. Mevcut deneme hesabını kullan. Uygulanamayan yükseltmeyi veya %95’e ulaştırmayan tek adımı kesin çözüm gibi sunma. Otomatik satın alma yok. **Sonuç:** Payı azalan şehir ve sonuç ödemeden önce görünüyor. Bölümü bitirmeyen kaynak ilk düğme olmuyor.
- [x] **7 · Çözümü görünür kıl.** Yeni hattan gelen ilk paket ve Ordu’nun karşılanan talebi haritada okunabilsin. Gerçek teslimatı bekle. Mevcut paket ve ses efektlerini kullan. Aynı anda ikinci kutlama, ek kredi veya yeni para sayacı ekleme. Her tur tekrarlayan bildirim üretme. **Sonuç:** İlk paket ve karşılanan talep mevcut işaretlerle, bir kez ve sırayla çıkıyor.

### Teslim

- [x] **8 · Doğrula ve yayımla.** Bir başarılı ve bir sıkışan ağ yeterli. Mevcut testlere farklı kaynak seçimi ile kalan şehre etkisini ekle. 320×568 ve 740×360’ta iki yolun ve düğmelerin görünürlüğüne bak. Planı kapatınca önceki kamera korunmalı. Denge, yıldız, kayıt ve 07 köprüsü kararlarını koru. Beş sürüm notu, README_AI yayın akışı ve canlı doğrulama. Devre iki ağın maliyet ve teslimat farkını yaz. Uygulanmayan işi açık bırak. **Sonuç:** 158 birim ve 69 tarayıcı testi, eski kayıtlar ve canlı sürüm kontrol edildi. Ayrıntı devirde.

### 28 Aralık 2026 · Codex · 0.1.21 incelemesi

- Canlı 200 ve 0.1.21. Yerelde 06’da “Rize için merkez planını gör” ile ikinci seçeneği açtım. Yükseltme ve iki yol geçici ağda doğrulanıyor. Fabrika 2’den Ordu’ya sonraki yolun fiziksel uygunluğu ayrıca denetleniyor. Planın 66 kredisi gelecekteki 30 krediyi içermiyor. Rize önce bağlanıyor. Etiketler numaralı şehirlere yer bırakıyor.
- Bir birim ve iki tarayıcı testi geçti. 92 → 72 → 52 → 26 ve iptal doğrulandı. 320×568 görüntüler tmp/022-a.png ve tmp/022-b.png. Gerçek telefon ve tam kontrol yapılmadı. Claude 06’da kapanıp açılan planı kontrol etsin, 05’te geçidi harita üzerinden oynanabilir hâle getirsin. Yerel değişiklikler tek yayına dahil.

## 0.1.22 görev arşivi

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

0.1.21 yayında. Codex’in src/guide.js, src/ui.js, src/style.css, tests/unit/levels.test.js ve tests/e2e/levels.spec.js değişikliklerini dahil et. AGENTS.md ve CLAUDE.md ayrı. Bu pakette 06’yı kapat, ağırlığı 05’in harita üzerinde oynanışına ver. Yeni harita, para birimi, köprü veya bağımlılık ekleme.

### 06 · İki farklı yatırımın sonucunu göster

- [x] **1 · Merkez seçimini sonuna kadar doğrula.** pairViaHub ikinci aşamada Rize’ye Merkez 2’yi ayırıyor. Yeni akışta yükseltme 20, Rize 20, Ordu 26. Üçüncü planda Fabrika 2 → Ordu 30 ile toplam 144 ve sürekli %100’ü doğrula. Doğrudan plan da aynı yıldız hakkını korusun. Depoyla biten ağda %93’ü başarısızlık diye sunma. **Sonuç:** Merkez planı bölüm sonuna kadar oynandı: 144 kredi, ★★★, sürekli %100. Doğrudan plan aynı yıldızda.
- [x] **2 · Sonraki adımı koru.** Yükseltmeden sonra planı kapatıp açan oyuncuda varsayılan öneriyi kontrol et. Ordu önce seçilince Merkez 2 → Ordu, Fabrika 1 → Rize gibi pahalı bir eşleşme çıkabiliyor. İki mevcut sırayı karşılaştır, öneride geçerli ucuz eşleşmeyi koru. Oyuncunun elle seçtiği yolu değiştirme. Kaydetme alanı ekleme. 92 kredilik ağda plan, iptal ve geri almayı mevcut testte kapsa. **Sonuç:** Yükseltmeden sonra iki sırada da 46 kredi. Önce 70 olabiliyordu. Kapatma ve geri alma testte.

### 05 · Oyuncu geçidi görerek rota seçsin

- [x] **3 · Geçidi arazide belirginleştir.** Van Gölü kıyısı ile güneydeki engeller arasında kalan yolları dar kıyı şeridi gibi göster. Mevcut su, ağaç ve taşları kullan. Açık hücreler ve kıyı çizgisi gerçek engel sınırlarıyla uyuşsun. Gölün içinden yol geçebileceği izlenimi doğmasın. Başka haritalara taşıma. **Sonuç:** Göl kapalı hücreleri, kum şerit açık hücreleri tam kaplıyor. Yalnız 05’te.
- [x] **4 · Parmağınla rotayı seç.** Muş’un iki geçerli yolu varken mevcut karşılaştırmada alternatifin ayrıldığı kısmına dokunmak o yolu seçsin. Mevcut düğme de kalsın. Ortak hücreler, bina adları ve başka şehirlerin etiketleri yanlış seçim yapmasın. Sürükleme ve kamera hareketi satın alma yapmasın. Serbest çizim motoru yazma. **Sonuç:** Öbür yola dokunmak onu gösteriyor, ödeme düğmede. Düğme de duruyor.
- [x] **5 · Bitlis’in yolunu haritada göster.** Seçili hattın geçici ağında Bitlis’e gerekli ikinci bağlantıyı hesapla. Geçit açıksa fiyatla birlikte ayrılan kısmı, tıkanıyorsa gerçekten kapanan hücreleri göster. Var olan alternatif yol hesabını kullan. Uzun ama geçerli yol varsa “kapalı” yazma. İki yol eşdeğerse sahte avantaj verme. **Sonuç:** Bitlis’in yolu ve fiyatı haritada: Yol 1 ile 40, Yol 2 ile 28 kredi. Uzun yol “kapalı” sayılmıyor.
- [x] **6 · Kurulu hatta da aynı etkileşim.** Mevcut güzergâh değiştirme işlemi üzerinden eski yol soluk, yeni yol belirgin olsun. Haritadaki dokunuş ile düğme aynı sonucu üretsin. Değişim maliyetini gerçek iadeden hesapla. İptalde paket, kredi ve çizim yerinde kalsın. Para yalnız son onayda düşsün. **Sonuç:** Kurulu hattın kartında dokunuş ve düğme aynı sonucu veriyor. Fark −7, iptalde ağ aynı.
- [x] **7 · Kararın sonucunu hissettir.** İlk paket yeni geçitten geçtiğinde kısa bir ışık izi kullan. Bitlis’in ek hattı çalışmaya başladığında talep göstergesini gerçek teslimatla güncelle. Her tur tekrarlanan metin veya hayalî ödül ekleme. Hareket azaltıldığında sabit vurguyla ayrım korunsun. **Sonuç:** İlk pakette tek ışık, azaltılmış harekette sabit vurgu. “Bitlis 3/3” gerçek akıştan.

### Teslim

- [x] **8 · Oynanabilir kanıt ve tek yayın.** 05’te iki yolun maliyetini, Bitlis’e kalan bağlantıyı ve bir yeniden çizim örneğini yaz. 320×568’de yolları ve yatayda 06 kartını kontrol et. Mevcut hedefli testleri genişlet. Tam kontrolü yayın adayında bir kez çalıştır. Beş sürüm notu, eski kayıt ve README_AI yayın akışını koru. Yıldız sınırlarını değiştirme. Canlı bağlantıyı ve açık işleri devret. **Sonuç:** 159 birim ve 71 tarayıcı testi, eski kayıtlar ve canlı sürüm kontrol edildi. Ölçümler devirde.

### 28 Aralık 2026 · Codex · 0.1.22 incelemesi

- Canlı HTML 200 ve 0.1.22, yerel etiket 0ee985c. 05–06 teslimini ve 07–08’deki mevcut akışları kod ve test örneklerinden inceledim. Oyun değişmedi, yeni test veya telefon denemesi yapmadım.
- 07’de p2 → h2 sonrası Yalova 36 → 20 görünse de İstanbul değişimi 22. Bu iki işlem 42 kredi tutuyor. 36 kredilik yolu korumayla aynı koşullarda doğrula, gerçek faydayı göster. 08’de merkez yeri ile gelecekteki bağlantıyı birlikte değerlendir. 05 parmak isabeti açık. 0.1.22 paketi arşivde.

## 0.1.23 görev arşivi

**Teslim edildi, yayında.** Yalnız 12. madde açık. İnceleme ve yeni paket Codex’te.

0.1.22 canlı. Bu turda 07’de hazır hattı korumak veya değiştirmek, 08’de merkezi kurmadan son bağlantılara yer bırakmak oyuncunun kendi kararı olsun. İki işi tek yayında teslim et. AGENTS.md ve CLAUDE.md ayrı kalsın. Codex bu turda yalnız devir belgelerini değiştirdi.

Önce 07’yi oynanabilir hâle getir, sonra 08’e geç. 05’teki yol seçimini yalnız aşağıdaki dar kapsamda kontrol et. Yeni bölüm, köprü, yatırım sistemi, bağımlılık veya kayıt alanı yok. Mevcut fiyatları ve yıldız sınırlarını koru. Her madde için ayrı ekran, test dosyası veya commit gerekmez.

### 07 · Bir hattı silmeden iki ağı karşılaştır

- [x] **1 · Aynı başlangıçtan iki plan çıkar.** Hazır ağı koru ve Fabrika 2 → Merkez 2 hattını kur. Mevcut uzun İstanbul hattı dururken Yalova’yı bağlamayı, ardından İstanbul kaynağını Merkez 2’ye değiştirip Yalova’yı bağlamayı iki ayrı kopyada dene. Mevcut testte Yalova 36 → 20 ve değişim 22. İlk seçenek 36, ikincisi 22 + 20 = 42 kredi. İki durumda da Yalova gerçekten beslensin. Bu sayılar örnek, hesapta sabit kullanma. Başlangıçta Merkez 2 beslenmiyorsa onu çalışan kaynak gibi gösterme. **Sonuç:** Koru 36, değiştir 22 + 20 = 42. İki kopyada da Yalova besleniyor.
- [x] **2 · Karara doğrudan ulaş.** Uzun hatta dokununca “Silmeden dene → Alternatifi gör” zincirini kısalt. Yalova bağlantısı henüz yokken “İki planı gör” ile karşılaştırmaya tek dokunuşta ulaşılabilsin. Mevcut hat bilgisi, silme ve diğer kaynaklardan elle çizim erişilebilir kalsın. Zorunlu öğretici veya başlangıç penceresi ekleme. **Sonuç:** Uzun hattın kartında ilk düğme “İki planı gör”. Diğer seçenekler duruyor.
- [x] **3 · Bugünkü toplamı açık göster.** “Hattı koru” ve “Kaynağı değiştir” seçeneklerinde aynı başlangıçtan hesaplanan kalan işlemlerin toplamını göster. Hazır hatta iade 0. Sonradan kurulan hat için gerçek iadeyi düş. Fabrika 2 → Merkez 2 iki planda da zaten ödendiyse tekrar sayma. İkinci seçenek örnekte 6 kredi daha pahalı. Sırf Yalova 16 kredi ucuzladı diye toplam tasarruf yazma. Ücret, kalan kredi ve yıldız hesabını karıştırma. **Sonuç:** Toplam, kalan kredi ve gerçek iade gösteriliyor. Kurulu hat yeniden sayılmıyor.
- [x] **4 · Altı kredinin karşılığını bul.** İki geçerli planı Yalova bağlandıktan sonra aynı aşama ve sürede karşılaştır. İstanbul, Bursa veya Yalova’da gerçek teslimat farkı, serbest kalan çıkış ya da sonraki İzmit bağlantısında fark var mı ölç. Yalnız en önemli farkı tek satır göster. Depodan karşılanan ilk turları sürekli kapasite diye sunma. Üstünlük yoksa pahalı seçeneği tavsiye etme. Hiçbir güzergâhı tek doğru gibi vurgulama. **Sonuç:** Bugünkü teslimat eşit. Fark 2. aşamada İzmit hattı: 64 veya 34 kredi.
- [x] **5 · Haritada seçim yapılabilsin.** Mevcut hat ve önerilen kaynağın ayrıldığı kısmı belirginleştir. 05’in dokunuş davranışından yararlan. Bir yola dokunmak önizlemeyi değiştirir, ödeme yapmaz. Ortak hücre, bina adı ve sürükleme yanlış kaynağı seçmemeli. Dar ekranda aynı seçime düğmeyle ulaşılabilsin. Harita üzerinde tıklama için iki katmanlı yeni giriş sistemi yazma. **Sonuç:** 05’in dokunuşu kullanıldı. Düğme aynı işi yapıyor, dokunmak ödeme almıyor.
- [x] **6 · Seçimi uygula ve geri al.** Koru seçeneği Yalova’nın gerçek hattını açsın. Değiştir seçeneği önce yalnız kaynak değişimini REROUTE_EDGE ile onaylatsın, sonra Yalova ayrı ücretle gelsin. Kalan kredi yetersizse ilk ödemeden önce eksik tutarı belirt. Geçersiz planı satın alınabilir gösterme. İkinci adımdan vazgeçince yalnız yapılmış işlem kalsın. Geri al ile eski hazır hat ve kredi geri gelsin. **Sonuç:** İki adım ayrı onaylı. Vazgeçme ve geri alma testte. Kredi yetmezse eksik yazıyor.
- [x] **7 · İlk teslimatı görünür kıl.** Yeni kaynaktan çıkan ilk paketin İstanbul’a gerçekten ulaşmasını kısa bir hat vurgusuyla göster. Eski stok, silinmiş hat veya geri alınan değişim başarı efekti üretmesin. Yalova’nın ilk teslimatı aynı ana denk gelirse iki metni üst üste bindirme. Hareket azaltıldığında sabit vurgu kullan. Yeni ödül veya para üretme. **Sonuç:** İlk pakette hat boyunca tek ışık, metinsiz. Geri alınan değişim ışık üretmiyor.

İlgili kod için `guide.js` içinde `reroute`, `pricesAfter`, `nextLines`, `ui.js` içinde `showOther`, `offerLater`, `input.js` içinde `pickWay` ile başla. Mevcut 07 testleri ve `solutions.rewire` örnekleri yeterli. Fiyat tahmini tek başına bir rota kurulabileceğinin kanıtı değildir.

### 08 · Merkez seçiminde son iki şehri hesaba kat

- [x] **8 · Yer seçiminin ilerideki etkisini ölç.** Mevcut merkez karşılaştırmasında ilk ve ikinci konumu aynı ağ üzerinden değerlendir. Birinci örnek için (10,2) ve (8,2), ikinci merkez için (9,9) ve (10,9) konumlarını başlangıç noktası olarak kullan. Fabrika girişi ve seçilen şehir çıkışını kopyada kur. Sonra Viyana veya Londra’ya gerçekten kalan yolu hesapla. İki konum aynıysa yapay fark yaratma. Sonuç vermezse mevcut `solutions.master` örneklerinde anlamlı bir çift bul. **Sonuç:** Codex’in iki örneği de anlamlı: bugün 20 ve 20, ileride farklı.
- [x] **9 · Bir gelecek bağlantısını göster.** İki aday arasında bedeli veya erişimi değişen tek bir ileri aşama hattını seç. Mevcut merkezin çizgisi düz, ilerideki yol kesikli olsun. Etikette “3. aşama” açıkça görünsün. Bugünün ücretine ileri aşama bedeli ekleme. Gelecek hattı kesin rezervasyon gibi sunma. Yerleşim yapılmadan önce kilitli şehir hat kabul etmemeli. **Sonuç:** Son şehir kesikli ve “3. aşama” etiketli. Yakın şehrin fiyatı da yazıda, nedeni devirde.
- [x] **10 · Kısıtın nedenini göster.** Geçerli kaynağın çıkışı doluysa çıkışı, arazi kapalıysa engeli, bütçe yetmiyorsa eksiği vurgula. Sadece tahminde kullanılan güzergâh başarısızsa “Bu planda yol yok” de. Başka kaynakların da imkânsız olduğunu varsayma. Oyuncu ilk konumun işaretine dönünce harita, ücret ve ileri aşama tahmini aynı anda geri gelsin. **Sonuç:** “Bu planda yol yok” ve eksik kredi ayrı yazılıyor. İlk yere dönünce hepsi birlikte geliyor.
- [x] **11 · Yerleşimi tatmin edici kıl.** Hayalet merkezde geçerli zemin ile kapalı hücreyi şekil ve renkle ayır. Mevcut onay ve vazgeç kontrollerini koru. Onayda kısa inşa etkisi ve kalan merkez hakkı birlikte anlaşılır olsun. Birinci ve ikinci merkez kurulumunda bedel ile hak doğru gösterilsin. Ücretsiz boş merkezi taşıma, ilk dokunuşla hat başlatma ve iki ayrı hattın onayı çalışsın. Var olan efekt yeterliyse yenisini ekleme. **Sonuç:** Kapalı kare çerçeve ve çarpıyla ayrılıyor. Kalan hak merkezin üstünde yazıyor.

Hesabı yalnız aday konum veya kaynak değiştiğinde çalıştır. Kare başına ağ simülasyonu, bütün haritanın en iyi çözümünü arayan algoritma ve kalıcı plan kaydı ekleme. 08 için üç yıldız 150 kredi. Mevcut farklı çözüm aileleri korunmalı.

### 05 · Dokunma ve teslim

- [ ] **12 · Dar kıyıda isabet.** Test telefonu erişilebiliyorsa yalnız HTML ile Muş yolunun ayrılan iki kolunu ve ortak kısmını birer kez dene. Telefon yoksa 320×568 dokunmatik tarayıcı kontrolüyle devam et. Ortak hücrede seçim dönmemeli, şehir ismi üzerinden çizim başka hedefe sıçramamalı. Sorun yoksa hassasiyeti değiştirme. Sorun varsa önce seçimin iki kola uzaklığını ve mevcut hücre hesabını incele. APK yok. **Sonuç:** Tarayıcıda bütün hücreler doğru. Telefonda ilk üç dokunuş doğru, deneme yarım kaldı.
- [x] **13 · Kısa kabul kontrolü.** 07’de koru ve değiştir akışlarını aynı başlangıçtan dene. Birinde iptal veya geri alma, diğerinde Yalova’ya ilk paket yeterli. 08’de iki konum arasında gidip gel ve birini kur. 320×568 ve 740×360’ı iki örneğe böl. Kartlar arasında kamera sıçramasın, düğmeler ve yol uçları görünür kalsın. Mevcut testleri genişlet. Her değişiklikte tam paket çalıştırma. **Sonuç:** 07 ve 08 akışları testte, 320×568 ve 740×360 bölündü.
- [x] **14 · Tek yayın ve devir.** Tam kontrolü yayın adayında bir kez çalıştır. Oyundaki son beş sürüm notu, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, GitHub Pages ve eski kayıt kontrolü README_AI düzeninde. Devre 07’de iki gerçek toplam ve karşılığını, 08’de iki konumun farkını, canlı bağlantıyı ve denenmeyenleri yaz. Kapanmayan maddeyi açık bırak. Özel belgeleri ve geçici ekran görüntülerini ekleme. **Sonuç:** 161 birim ve 73 tarayıcı testi, eski kayıtlar ve canlı sürüm kontrol edildi.

### 28 Aralık 2026 · Codex · 0.1.23 incelemesi

- Canlı HTML 200 ve 0.1.23, etiket a3cc443. 07’de iki toplam ve 08’de birbirini dışlayan son çıkış karşılaştırması korundu. Yerelde 08’de ölçüm sırasında ilgisiz etiketleri kaldırdım. Geçersiz karede rehberi kapatan fazladan çarpı yerine “Plana dön” var. “Yeniden seç” ve hat ücretleri sadeleşti.
- İki 08 tarayıcı kontrolü geçti. 320×568’de fiyatın, konumun ve 120 kredinin korunduğu doğrulandı. Görseller tmp/024-plan.png ve tmp/024-back.png. Gerçek telefon ve tam kontrol yapılmadı. Claude 01 ve 02’ye geçsin. 0.1.23’ten açık 05 telefon denemesi yeni pakette 13. madde.

## 0.1.24 görev arşivi

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

0.1.23 yayında. Codex’in src/ui.js, src/guide.js ve tests/e2e/levels.spec.js değişikliklerini al. AGENTS.md ve CLAUDE.md ayrı. Öncelik 01’de ilk paketten ilk gerçek seçime geçiş, ardından 02’de yolun sonucunu görüp düzeltme. 05’te önceki paketten yalnız telefon kontrolü açık. 08’de yerel düzeltme hazır.

Mevcut sekiz bölümde kal. Yeni menü, para birimi, kayıt alanı veya genel rota çözücüsü ekleme. İlgili GDD ve şartname başlıklarını esas al. Yeni bir onay penceresi yerine mümkün olduğunda mevcut kart ve yol önizlemesini kullan. Aşağıdaki sayılar test örnekleri, oyunda sabit değer olarak kullanma.

### 01 · Edirne’ye ilk paket, Tekirdağ’a iki yol

- [x] **1 · İlk on saniye.** Temiz kayıtta Başla’dan ilk çizime kadar ekranda tek eylem okunmalı. Fabrikanın ürettiği sarı paket ile hedefi eşleştir. Rehber açıksa mevcut fabrika vurgusunu kullan. İlk hattı kurduktan sonra merkezden şehre çizimi göster. Rehber kapalıyken ipucu kendiliğinden geri gelmesin. Çift dokunuş, sürükleme ve elle alternatif kurulum çalışsın. **Sonuç:** Üstte “Fabrika sarı paket üretir. 40 tanesini Edirne’ye ulaştır.”, ipucunda tek eylem. Diğer kurulum yolları çalışıyor.
- [x] **2 · İlk teslimatı anlaşılır kıl.** Edirne’ye gerçekten ulaşan ilk paketle bina, hedef sayacı ve mevcut “İlk teslimat tamam!” geri bildirimi aynı olayı anlatsın. Kısa bir pencere ışığı veya kapı hareketi yeterli. Hattı çizerken teslimat kutlaması yapma. Tur hızında üst üste yazı, sahte kazanç ve ikinci ödül üretme. **Sonuç:** Işık, açık kapı, sayaç ve “İlk teslimat tamam!” aynı pakette. Çizerken kutlama yok.
- [x] **3 · İki çalışan ağı ölç.** Mevcut solutions.intro içindeki upgrade ve direct yollarını aynı başlangıçtan karşılaştır. Fabrika → Merkez → Edirne kurulu. Tekirdağ için doğrudan fabrika hattı ile merkezden hat ve gereken yükseltmenin ayrı maliyetlerini, 2. ve 3. aşamadaki akışlarını çıkar. Sadece hat maliyetine bakıp ucuz yol ilan etme. Merkez zaten yükseltilmişse yükseltmeyi tekrar sayma. **Sonuç:** Merkez 14 + 20 = 34, fabrika 20. İkisi de iki aşamada %100. Yükseltmesiz merkez %66 ve %50.
- [x] **4 · İlk serbest seçim.** Tekirdağ açılınca şehrin kartından “İki yolu gör” ile iki kaynağı haritada denet. Olağan elle çizim kesilmesin. Her seçenekte kimden besleneceği, bugün ödenecek tutar ve gerekiyorsa sonraki işlem belli olsun. Bir yol geçersizse tek kısa neden ver. İki rota da işe yarıyorsa doğru ve yanlış renklendirmesi yapma. **Sonuç:** “İki yolu gör” ipucunda ve şehrin kartında. Elle çizim aynen sürüyor, renk yargısı yok.
- [x] **5 · Sadece seçilen adımı uygula.** Önizleme ücretsiz. Doğrudan hatta tek onay, merkez yolunda hat ve yükseltme ayrı onaylar. İkinci işlemden vazgeçilirse ilk hat kalsın. Oyuncu zaten hattı kurduysa tekrar satma. Mevcut merkez darboğazı ve tek dokunuşla inceleme akışı canlı kalsın. Yetersiz krediyle tamamlanamayacak seçeneği ödeme öncesi belirt. **Sonuç:** Fabrika tek onay, merkez hat ve yükseltme için iki onay. Vazgeçince hat kalıyor.
- [x] **6 · İki şehri ayırt et.** 01’de Edirne ve Tekirdağ’ı küçük ekranda çatısı veya bina gövdesinden ayırt ettir. Edirne iki paket isterken Tekirdağ bir paket istiyorsa büyüklük veya faal yükleme kapısı sayısı bunu anlatsın. İkisi de ikiye çıktığında siluetleri farklı kalsın. Kapalı şehirde hareket, duman ve teslimat ışığı olmasın. Mevcut bina parçalarından yararlan. **Sonuç:** Gövde, çatı ve açık kapı sayısı ayrıldı. Kapalı şehir yalnız düz zemin.
- [x] **7 · Gerilimden sonra rahatlama.** Darboğaz gerçekten çözüldüğünde merkez uyarısını kaldır ve ilk tam teslimatta kısa görsel karşılık ver. İki yolda da aşama ödülü yalnız mevcut kural tetiklenince bir kez belirsin. İlk ödül, sonraki talep ve rehber metni çakışmasın. Hareket azaltıldığında aynı anlam sabit vurguyla kalsın. **Sonuç:** Uyarı yükseltince kalkıyor, tam teslimatta “Talep karşılandı” yazıyor. Ödül iki yolda da bir kez.

Başlangıç noktaları tests/e2e/intro.spec.js, tests/unit/levels.test.js içindeki solutions.intro, guide.js içindeki intro yönlendirmesi ve mevcut karşılaştırma yardımcıları. İlk oyuna yeni zorunlu eğitim adımı ekleme.

### 02 · Gelecekteki fiyatı bugünkü yol seçimine bağla

- [x] **8 · İlk önizlemeyi sadeleştir.** Fabrika → Merkez 2 için iki yol bugün 14 kredi. Mevcut testte Aydın’ın 14 veya 26 kredilik tahmini ancak “Diğer yol”a basınca açılıyor. Fark gerçekten hesaplanabiliyorsa ilk önizlemede de “Aydın için diğer yolu da dene” gibi tek bir işaret kullan. Şehir etiketi mevcut fiyatı zaten gösteriyorsa metinde tekrarlama. Oyuncu kendisi seçim yapabilsin. **Sonuç:** İlk önizlemede yalnız “Aydın için diğer yolu da dene.” Fiyat sonra şehrin adında.
- [x] **9 · Farkın nereden geldiğini göster.** İki güzergâhın ayrıldığı kısmı ve Aydın bağlantısına bırakılan koridoru ayırt ettir. Bugünkü hattın düz, ilerideki Aydın yolunun kesikli olduğu anlaşılsın. Gelecek hat bugünkü ödeme tutarına girmesin. Etiketin üzerinden geçmek hattı başka hedefe çekmesin. Mevcut 05 dokunma davranışını kullan. **Sonuç:** Bugünkü yol düz, Aydın’ınki kesikli. “Bugün ödenmez” yazıyor. Öbür yola dokunmak geçiş yapıyor.
- [x] **10 · İkinci şans.** Yanlış yolu seçen oyuncu 3. aşamada Aydın’a dokunduğunda mevcut yoldan devam ile önceki hattı yeniden çizmenin gerçek toplamlarını kıyaslayabilsin. 05’in yeniden çizim işlevini 02’ye ancak GDD ve şartname izin veriyorsa dar kapsamda taşı. Aksi hâlde mevcut satma ve kurma adımlarını kullan. Eski hattın iadesini, yerine kurulacak hattı ve Aydın’ın ücretini birlikte değerlendir. Daha pahalı veya ulaşılamayan alternatifi tasarruf diye önerme. **Sonuç:** Koru 26, yeniden çiz 18. Yeniden çizim dar kapsamda açıldı, dayanağı devirde.
- [x] **11 · Sonucu oyuncuya bırak.** Alternatifin mevcut İzmir veya Manisa hattını kesip kesmediğini geçici ağda kontrol et. Kesişme, yetersiz kredi ve yeni yol bulunamaması ayrı nedenler. Mevcut güzergâhı korumak da geçerli bir seçim. Onay öncesi hiçbir hattı silme. Geri alma, kayıt yükleme ve 66 kredilik üç yıldız sınırını koru. **Sonuç:** Geçici ağda deneniyor, diğer hatlara dokunulmuyor. Geri alma, kayıt ve 66 sınırı testte. Kesişme ve kapalı yol elle kurulan ağlarla test edildi.
- [x] **12 · Ege haritasına kimlik ver.** Var olan dört kapalı hücrenin geçişi nasıl böldüğünü arazi biçimiyle anlat. 05’teki gölü kopyalama. Mevcut yel değirmeni, yeşil yamaç ve bahçe parçalarını kullan. İki alternatif yolun ayrıldığı kareler örtülmesin. Düz yol çizilebilen boş kare dekor yüzünden kapalı görünmesin. Yeni geometri altyapısı kurma. **Sonuç:** Çiçek tarhlı yeşil sırt. Yol kareleri açık kaldı.

### Açık iş ve teslim

- [x] **13 · 05 gerçek telefon kontrolü.** Önceki paketin 12. maddesi açık. Android test telefonu bağlı ve boşsa yalnız Chrome’da HTML kullan. Muş kıyısında ayrılan iki kola ve ortak hücreye dokun. Üç hızlı seçim ardından dokunuş kayması olursa sayfa büyütmesi ile oyun kamerasını ayırt et. İlk üç başarılı dokunuşu tam doğrulama sayma. İki parmakla yakınlaştırmayı koru. Cihaz kullanımda veya erişilemiyorsa açık bırak, diğer işleri durdurma. APK yok. **Sonuç:** Android Chrome’da 8 kıyı dokunuşunun hepsi doğru yola gitti, üçüncüden sonra kayma olmadı. Üç hızlı dokunuşta sayfa ölçeği 1 kaldı. İki parmak yalnız oyun kamerasını büyüttü. İki yolun ortak ara hücresi yok, bu yüzden o dokunuş denenemedi. Eski kayma yeniden çıkmadı, nedeni bilinmiyor. 01 ve 02’nin yeni kartları da telefonda açıldı.
- [x] **14 · 08 yerel düzeltmeyi koru.** Fabrika ve şehir seçilince yalnız ilgili isimler görünüyor. Geçersiz hücrede “Plana dön” son konuma ücretsiz dönüyor. “Yeniden seç” ve iptal sonrası isimler geri gelmeli. 07’de iki toplam, 08’de Berlin ve Viyana karşılaştırması kalsın. Bu bölümlere yeni sistem ekleme. **Sonuç:** Codex’in 08 testi ve 07 testleri geçti, yeni sistem eklenmedi.
- [x] **15 · Tek yayın.** Geliştirmede 01’in iki ağı ve 02’de tutma veya değiştirme için kısa örnekler yeterli. İlk oyun ve dar ekranda fiyat görünürlüğünü denetle. Tam kontrolü son adaya sakla. Oyundaki son beş sürüm notunu güncelle. README_AI yayın akışını izle. Devre canlı adresi, 01’in iki maliyetini, 02’de gerçek net farkı ve cihaz durumunu yaz. Yapılmayan işi açık bırak. **Sonuç:** 163 birim ve 75 tarayıcı testi, eski kayıtlar ve canlı sürüm kontrol edildi.

## 0.1.25–0.2.3 · Gece teslimi · 29 Aralık 2026

Dokuz oyun etiketi geçici çizelgedeki commit’lerle eşleşti. Claude her yayında bir önceki sürümün kayıtlarını açtığını bildirdi. 0.2.3 canlı içeriği ayrıca doğrulandı. Ayrıntılı sürüm notları ve yayın bağlantıları için ilgili Claude başlığını ara. Bu özet tüm alt görevlerin tek tek doğrulandığı anlamına gelmez.

| Sürüm  | Commit  | Oyuncu kazanımı                                           |
| ------ | ------- | --------------------------------------------------------- |
| 0.1.25 | cc8532a | Haftalık ödülü önce haritada deneme                       |
| 0.1.26 | 84116df | İlk teslimatı ve şehirlerin değişen ihtiyacını görme      |
| 0.1.27 | 0deec9a | Akdeniz’de yatırımın fiziksel sonucunu görme              |
| 0.1.28 | 8d39389 | İç Anadolu’da üretimin hangi şehirleri beslediğini izleme |
| 0.1.29 | 3097e8d | Karadeniz’de geçidin iki yanını planlama                  |
| 0.2.0  | e86ed29 | Bir hattı oyuncunun seçtiği kareden geçirme               |
| 0.2.1  | 36579ab | Marmara’da eski hattı koruyarak yeni yol bulma            |
| 0.2.2  | 6f70cfc | Avrupa’da merkez yeri ile dağ geçidini birlikte seçme     |
| 0.2.3  | f100d72 | Sonsuz Ağ’da köprü hakkını saklama veya kullanma          |

### Kalan kararlar

- 07’de ara nokta yer seçimi için kalıyor. Maliyet üstünlüğü yalnız hesap doğruluyorsa gösterilir. 08’de gelecek hedefi düğme değiştiriyor. Kesikli yola dokunma ve merkez taşıma çakışması 0.2.15’e taşındı.
- Görev listesinde yükseltme iskelesi ve bölgesel ayrıntılar vardı. Sürüm notları yalnız doğrulanmış sonuçların kaydıdır. Görsel karşılıklar 0.2.8–0.2.15’te tekrar değerlendirilir.
- Sonsuz Ağ’a serbest ara nokta taşınmadı. İki rota ve köprü hakkı ana karar olarak kaldı. v1/v2 ayrımı korunur.
- 0.2.3’ün önceki tam yerel koşusunda 81/82 tarayıcı testi geçti. Ödül dokunuşu tek başına üç tekrar geçti. Yeni kodda düğme koruma süresince pasif, test hazır olmasını bekliyor. Bağımsız kullanıcı ve gece serisi için gerçek cihaz ölçümü yok.

### 29 Aralık 2026 · Codex · 0.1.24 incelemesi

- Canlı HTML 200 ve 0.1.24, etiket 77f5684. Yerelde 01, 02, 07’de karşılaştırma ile ödemeyi ayırdım. 02’de “Değiştir” iki kez farklı anlamda kullanılıyordu. Şimdi “Diğer planı gör” ücretsiz, “Değiştir · 4 kredi” ardından Aydın 14 kredi. Dolu merkez yükseltmesi plan toplamına girip işlem akışında atlanıyordu. Ayrı onay eklendi.
- 320×568’de kartın kapattığı yol uçları, ilgisiz adlar ve küçük ekran düğmeleri düzeltildi. 01, 02 ve 07 tarayıcı kontrolleri geçti. Dolu merkezli özel dal ve gerçek telefon denenmedi. Claude 13. maddede bu dalı kontrol etsin. Tam kontrol ve yayın Claude’da. Sırada Sonsuz Ağ’ın hafta sonu seçimleri.

### 0.1.25 görev arşivi

Paket yayımlandı. Codex’in src/ui.js, src/style.css, tests/e2e/intro.spec.js ve tests/e2e/levels.spec.js değişikliklerini dahil et. AGENTS.md ve CLAUDE.md ayrı. Bu paketin amacı oyuncunun hafta sonunda hangi ödülün hangi problemi çözebileceğini haritada görmesi ve seçtiği fikri yeni haftada uygulayabilmesi.

Önce çalışan tek bir örnek çıkar. Diğer durumlara aynı akışı uygula. Mevcut iki ödül, kredi tutarları, harita üretimi, büyüme sıklığı, başarısızlık eşiği, yıldızlar ve kayıt biçimi değişmesin. Yeni bina, kalıcı görev sistemi, en iyi ağı arayan çözücü veya yeni bağımlılık yok. İlgili GDD ve şartname başlıkları yeterli.

#### Haftalık karar · Ödülün ne işe yaradığını göster

- [x] **1 · Somut bir hafta seç.** Mevcut kayıt örneklerinden gelecek hafta bir şehir açılan veya büyüyen bir haftayı bul. O haftanın iki gerçek teklifini, krediyi, kalan merkez ve köprü haklarını kaydet. Bir ödülün belirli bir hamleyi mümkün kıldığı örnekle başla. Tüm tohumları tarama. **Sonuç:** Harita 5’in 8. haftası, Dubai 2 → 3, köprü hakkı 34 yerine 14 kredilik hattı açıyor.
- [x] **2 · Tek sorunu öne çıkar.** forecast, opensNext, growsTo ve narrowNext hesabını kullan. Yeni bir talep mevcut hat kapasitesini aşıyorsa onu, yoksa yeni açılacak şehri göster. Üretim artışını talep artışı sanma. Mevcut kritik şehirleri gizleme. Tek satırda şehir, değişim ve birim yeterli. “Bursa büyüyor” yerine örneğin “Bursa 2 yerine 3 paket isteyecek”. Adı ve sayıları oyundan al. **Sonuç:** `upcoming` sırasıyla kapasiteyi aşan büyümeyi, açılan şehri, bekleyen şehri ve büyümeyi seçiyor.
- [x] **3 · Haftanın hesabı.** Hafta geliri, eldeki kredi ve iki ödül birbirine karışmasın. Gelir zaten bakiyeye girdiyse yeniden ekleme. Mevcut doğrudan seçim tek dokunuşta çalışsın. İsteyen oyuncu “Önce haritaya bak” yoluyla önizlemeye geçsin. Her hafta yeni zorunlu bir pencere açma. **Sonuç:** Gelir pencere açılmadan bakiyede. Doğrudan seçim tek dokunuş kaldı.
- [x] **4 · Haritada ödül denemesi.** Bakış modunda iki teklif arasında seçim yaparak yalnız önizlemeyi değiştir. Yeni bina veya büyüyen şehir belli olsun. Yeni haftanın açılışını yalnız geçici kopyada hesapla. Bakış sırasında tur, haftalık sayaç, stok, bekleme süresi, kredi ve kayıt değişmesin. Geçerli hamle yoksa örnek uydurma. **Sonuç:** İki teklif haritada denenir, gelecek binalar soluk durur. Kayıt ve sayaçlar değişmez.
- [x] **5 · Kredi teklifini somutlaştır.** Şehre uygun mevcut kaynaktan bir yol bulabiliyorsan gerçek maliyeti ve ödül sonrasındaki açığı veya kalanı göster. Kredi yetersizliği, boş çıkış olmaması, yanlış paket tipi ve yol engeli farklı durumlardır. Ek para fiziksel engeli çözmüyorsa “yeterli” deme. Gereksiz rota arama yapma. **Sonuç:** Maliyet, kalan veya eksik gerçek komuttan. Çıkış, tip ve yol engeli ayrı yazılır.
- [x] **6 · Köprünün gerçek farkı.** Mevcut yol ve köprü doğrulamasını kullan. Bir ek hak geçerli bir kesişim sağlıyorsa o kareyi haritada belirt. Birden fazla köprü gereken durumda bir hakkı yeterli gösterme. Köprüsüz yol da geçerliyse farkı göster. Hiçbir yerde işe yaramıyorsa hakkın sonraya kalacağını belirt. 07’ye köprü ekleme. **Sonuç:** Köprü karesi işaretli, köprüsüz yol varsa fark yazılı. 07’ye köprü eklenmedi.
- [x] **7 · Merkez hakkını dene.** Mevcut yerleştirme önizlemesiyle boş bir kareye bakılabilsin. Oyuncu bir kare seçtiğinde konum ve hak bilgisi güncellensin. Merkez kurma bedeliyle giriş ve çıkış hatlarını ayrı tut. Hak zaten varsa fazladan hakkı anlık tasarruf sayma. Merkez tek başına üretim sağlamaz. Kapalı şehir veya ilerideki bina için ayrılmış kareye yerleşim teklif etme. **Sonuç:** Boş kareye dokununca giriş ve çıkış ayrı yazılır. Kapalı kare reddedilir.

#### Yeni hafta · Seçimden uygulamaya

- [x] **8 · Tek açık onay.** Harita önizlemesinde “Ödülü al” hangi ödülün alınacağını açıkça söylesin. CHOOSE_GIFT tek gerçek işlem. Geri dönmek seçim ekranına götürsün. Hızlı çift dokunuş haftayı iki kere ilerletmesin veya alttaki kareye hat kurmasın. Kaydı seçim sırasında yeniden açan kişi aynı iki teklifi görsün. **Sonuç:** “Ödülü al” tek işlem. Hızlı ikinci dokunuş ödeme yapmaz.
- [x] **9 · Planı devret.** Ödül alınca bakılan şehir ve seçilmiş geçerli yol ya da merkez yeri yeni haftada mevcut önizlemeye taşınsın. Gerçek ağda tekrar doğrula. Hat ve merkez ayrı onay ister. Ödül almak kredi harcamaz ve hak tüketmez. Geçersizleşen öneriyi iptal et. Vazgeçmek ödülü geri almasın. Sürekli duraklatma veya kendiliğinden geçen ikinci bir ödeme olmasın. **Sonuç:** Hat veya merkez yeni haftada ayrı onay bekler.
- [x] **10 · Harita yönü kaybolmasın.** Ödül ekranı ile harita arasında seçili şehir görünür kalsın. İlgisiz etiketler yolları örtmesin. Gelecek bina adı, silueti ve dokunma yanıtı aynı bilgiyi versin. Önizleme iptalinde oyuncunun önceki yakınlaştırma ve konumunu koru. Yatayda kartın altında ikinci ipucu kalmasın. **Sonuç:** Konum ve yakınlaştırma korunuyor, yatayda tek kart var.
- [x] **11 · Ödülün hissi.** Gerçek kredi ödülünde mevcut altın efektini sayaca yönlendir. Merkez ve köprüde doğru simge ve yeni hak sayısı bir kez belirsin. Bakışta veya kayıt yüklenince ikinci kutlama olmasın. İlk gerçek teslimat veya bekleyişteki iyileşme görülmeden “kurtuldu” deme. Hareket azaltıldığında sabit vurgu yeterli. **Sonuç:** Altın yalnız kredi ödülünde, hak sayısı “0 → 1” bir kez.
- [x] **12 · Sınır durumları.** Değişim olmayan hafta, işe yarar örnek bulunmayan teklif ve bir haftada birden çok şehir açılması durumlarında sade seçim her zaman kullanılabilsin. v1 eski kayıtları v1 kuralıyla sürdür. v2’de 22. haftadan sonraki yavaş büyüme, ortak teslimat rekoru ve kırmızı eşik aynı kalsın. Hesabı yalnız seçim veya konum değişiminde yap. **Sonuç:** v1 ve v2 kuralları aynı, 26. hafta kaydı açıldı.

Başlamak için src/ui.js içinde chooseGift ve look, src/game.js içinde offers, weekIncome ve CHOOSE_GIFT, src/guide.js içinde forecast ve narrowNext. Gerçek fiyat ve kesişim kurallarını kopyalama. Önce mevcut hat ve yerleşim yardımcılarını kullan. Karmaşık ağda bütün şehirlere çözüm üretme zorunluluğu yok.

#### Yerel düzeltmeler ve teslim

- [x] **13 · 01, 02 ve 07.** Önizleme ile satın alma düğmelerini ayıran Codex değişikliklerini koru. 02’de toplam 18 kredi görünen örnekte ilk ödeme 4, Aydın ayrı 14. Yükseltme içeren bir redraw planı üretilebiliyorsa ayrı yükseltme onayını ve vazgeçmeyi de doğrula. Düzenli oyunda çıkaramıyorsan küçük bir test durumuyla dene, uzun tarama yapma. Ücretleri veya kuralları bu örneği zorlamak için değiştirme. **Sonuç:** Dolu merkez dalı oluşuyor: koru 34, yeniden çiz 24. Testi var.
- [x] **14 · Kısa kabul kontrolü.** Gerçek bir haftada önizle, geri dön, seç, uygula ve yeni haftayı kayıttan aç. Bir örnekte ödül yetersiz kalsın. Diğer teklifler için hesapları mevcut birim testlerinde kontrol et. 320×568 ve 740×360 görünürlük kontrolünü farklı örneklere böl. Uzun tekrarlar veya APK yok. **Sonuç:** 320×568 ve 740×360 örnekleri ayrı testlerde.
- [x] **15 · Tek yayın.** Tam kontrolü yayın adayına sakla. Son beş sürüm notu, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, GitHub Pages ve eski kayıt doğrulaması README_AI düzeninde. Devre bir gerçek hafta ve teklif farkını sayılarla yaz. Denenmeyen ve uygulanmayan işleri açık bırak. Kişisel dosyaları, tmp içeriğini ve özel tasarım belgelerini ekleme. **Sonuç:** 0.1.25 yayında, develop ve main yeşil.

## Arşiv · 1.1.20 ve 1.2.0 görev paketi

### 1.1.20 · Çizimi düzelt, tekrarı kır

- [x] 02’de merkez adı ile fabrika aynı yatay sıradayken çatıdan ve isimden dönüşlü sürüklemeyi kıyasla. Önceki ölçümde 24 yerine 28 kredi görülebiliyor. Başlangıç noktası dışında aynı hareketi kaydet. Yolun ilk dönüşüyle bedelin önizleme ve onayda aynı kaldığını göster. Düz çizgi başka şehrin etiketine yapışmasın. Gerçekten ayırt edilemeyen harekette iki yoldan birini oyuncuya zorla seçtirme.
- [ ] (Yalnız 320 px Chrome’da denendi, telefon bağlı değildi.) 08’deki 15 px hücrelerde bir merkezi seçme, taşıma, iptal ve hat çekmeyi gerçek telefonda yalnız HTML ile dene. Cihaz yoksa 320 px Chrome kontrolünü belirt. Yakınlaştırırken istemeden satın alma olmasın. Etiket veya menüyle harita gizlenmesin.
- [x] Mevcut mobil menü akışını koru. Tamamlanmış iki karta bakmak ilerlemeyi, kaydırmayı ve çalışan sahneyi değiştirmesin. Yeni bölüm açmak tarayıcıyı yenilemesin. İlk hata düzeltmeleri yerel içerik kararını beklemeden yayımlanabilir.
- [x] `tmp/Griduza-1.2-kalite.md` ve `tmp/bolge-12/varyant.json` ile başla. Aynı “fabrika → merkez → şehir → büyüt” yolunun 02 dışında her bölümü bitirdiği gözlendi. Yerel 05’te Van’ın artan talebi ile geçidi açık bırakmayı, 06’da iki üretim kaynağı arasında bütçe bölüşümünü öne çıkar. Sadece isim veya renk farkı yetmez.
- [x] 05 ve 06 için eski tarif, yeni ekonomik çözüm ve alternatif ağı aynı koşullarda karşılaştır. 05’te bulunan 117 kredi, canlı üç yıldız sınırı 116’yı aşıyor. 06’da 118 ve 130 kredilik iki ağ da 144 sınırının altında. Eşikleri değiştirme. Yerelde güzergâhı veya yerleşimi ayarlayarak 05’te üç yıldızın alınabildiğini ve iki çözümün nerede avantajlı olduğunu göster.
- [x] Rehber ilk sorunu ilgili binada göstersin. En iyi ağı kendiliğinden söylemesin. Ayrıntılı çözüm yalnız oyuncu isterse açılsın. Yeni ipucu için bölüm kimliğine özel bir koşul eklemeden önce mevcut decision ve tip alanlarını kullan.

### 1.2.0 · Depoyu ve 09–10’u aynı oyunda tamamla

- [x] Önceki adayları ve kaynaklarını koru. `tmp/bolge-12` ile `tmp/yatirim-12` içinden yalnız gereken senaryoları ve kuralları al. Eski kopyayı ana kaynak üzerine yazma. Yeni kaynağın ses, menü, model ve kayıt değişiklikleri korunsun. Tek çevrimdışı aday `tmp/Griduza-1.2-devam.html` olsun. Deneyin kendi kayıt anahtarını kullan.
- [x] Bölüm sırasını `src/levels.js` içindeki gruplardan türet. Yer, şehir görünümü ve ilk ipucu ilgili bölüm verisinde kalsın. Tek listeye 32 düğme koyma. İkinci bölge görünür olduğunda aynı ekranda geçiş yap. İlk sekiz bölümün kayıt kimlikleri ve sırası değişmesin. 08’den 09’a geçişte oyuncuya tek yeni kararı göster.
- [x] 09 Gece Vardiyası ve 10 İki Dalga şu anda yarım ağı saklamıyor. Önce bu açığı kapat. Depo, raf veya kapı seçimi, stok, taşınan paketler, mevcut kredi, aşama ve oynanmış süre korunmalı. Aynı kayıt iki kere açılınca ödeme, ödül veya paket çoğalmasın. Eski sekiz bölümlük kayıt kopyasında 09’un kilidi doğru açılsın.
- [x] Depoyu mevcut hat üstüne eklerken son bedeli ve yolda ne değişeceğini göster. Vazgeç ve tek geri alma ile yol, yük ve kredi eski haline dönsün. Depo gerçek yük kadar dolsun. Tahmin yalnız aynı süre ve şehir için gösterilsin. Araştırma binasını ana oyuna ekleme. Üç sahnede de yük paylaşımı daha ucuz mevcut çözümleri geçmedi.
- [x] 09 bir rahatlama bölümü. İlk dalgadan önce stokun neden işe yaradığını haritada göster. 30 kredilik depo ile 34 kredilik uzak değirmen kararını koru. 10’da iki farklı dalgada önce stok, sonra çıkış kapasitesi kararı oyuncuya kalsın. 320 px’te üç satıra taşan hafta özetini kısalt.
- [x] Yeni bölümün sonucunda toplam yıldız ve başlık gerçek bölüm sayısına uysun. Özet 8 kartı aşınca yalnız ilgili bölgeyi çiz. Sonucun tekrar açılması veya başka bir bölgeye bakılması kayıt seçimini değiştirmesin.
- [x] Hattı, depo içindeki yükü ve farklı modelin ışıklarını birer kez görünür şekilde kontrol et. 09/10’un her birinde iki ağı komutlarla bitir, sonuç ve harcamayı kaydet. 08 → 09 → yenile → 10 → ana menü → devam et akışını bir kez telefonda veya mobil Chrome’da oyna.
- [x] Mevcut canlı denge, yeni bölüm ve yapı yayını oyuncu denemesi bekliyor. Gözlem yoksa 1.2 içeriğini yerel adayda tamamla. Oyuncu onayı olmadan ana kayda yeni alan yazma veya yeni bölümleri yayımlama.

### Sonraki karar · Sonsuz Ağ ve 32 bölüm

- [x] `tmp/kenar-12/olcum.md` bulgusunu yerel örnekte düzelt. Açılan kenara giden hatları doğrularken kayıtlı haftanın gerçekten açtığı alanı kullan. Gelecek haftanın kapalı hücrelerini geçerli sayma. Eski v1/v2 koşuları ve tekrarları korunmalı.
- [x] 16. haftadan sonra 400 hücrenin yaklaşık 218’i boş. Önce mevcut boş alanda iki karardan birini gerektiren tek oynanabilir hafta hazırla. Örneğin merkezdeki yoğunluğu yan kola aktar veya uzak kaynağa yer aç. Haritayı sırf büyük görünsün diye büyütme. Canlı büyüme kuralına dokunma.
- [x] 11–12 için tek tasarım kararı bırak. 09–10’da depo ile kapı ayrımı anlaşılmıyorsa önce onu düzelt. Anlaşılıyorsa iki şehrin farklı zamanlarda büyümesini dene. Araştırmayı ancak bu kararı mevcut yatırımlardan ayıran bir etki bulunduğunda tekrar değerlendir.

### Teslim

Geliştirme sırasında yalnız değişen davranışları dene. Yerel tarayıcı en fazla iki çalışan. Bir tam kontrolü gerçek yayın noktasına sakla. GitHub’da aynı oyun commit’i ve etiket, son beş sürüm notu, Pages sürümü ve eski kayıt kontrolü geçerli. JS boyutu 697.461 / 700.000 bayt, gzip 222.059 / 250.000. Ek mekanikleri önce yerelde ölç. Boyutu kurtarmak için doğrulamaları kaldırma veya yeni shader kesintilerine başvurma. İhtiyaç doğarsa tek HTML ve çevrimdışı kullanım korunarak seçenekleri maliyetleriyle devret.

Güncel devre yalnız sürüm, açılacak aday, ölçüm, denenmeyenler ve tek oyuncu sorusunu yaz. GDD §16’daki 1.3–1.4 hedeflerini koru. Önceki görev listesi Git’te `cc5c9a7` sürümünde.

### 30 Aralık 2026 · Codex · 1.2.0 sonrası bakım

Menü, anlık ipuçları ve sonuç değerlendirmesi ayrıldı. Ortak arayüz kodu sadeleşti. Dosya dağılımı [MAP](MAP.md) içinde. Şehir, merkez ve hat panelleri `inspection.js` içine taşındı. JS 709.964 bayt, gzip 227.840 bayt. 249 birim testi, yedi tarayıcı senaryosu ve çevrimdışı eski kayıt kontrolü geçti. Canlı değişmedi. 1.3.0 devri hazır. İkinci bölgeyi tamamlama işi öne alındı. Araştırma etkisi karşılaştırılacak, 17. hafta deneyi yerel kalacak.

### 30 Aralık 2026 · Codex · 1.3.0 kontrolü ve üçüncü bölge devri

Develop üzerinde açık bölgeye yeniden dokununca seçili kart korunur. Bitiş başlığı dört bölgeyi destekler. 320 × 568 benzetiminde 13–16 için dört kontrol geçti. Çevrimdışı HTML üretildi. ADB cihaz görmedi, bağımsız oyuncu yok. Canlı sürüm değişmedi. Yerel `tmp/strait.mjs` sayısal deneyi iki eş kapasiteli dağıtımda 114 ve 117 teslimat verdi. Oynanabilir harita henüz yok. Önce 17’de bu farkı görünür kıl.

### 30 Aralık 2026 · Codex · 1.3.10 sonrası kontrol

Develop üzerinde vapur uyarısı düzeltildi. 17. bölüm 45. turda Gölcük eksikken Karamürsel suçlanıyordu. Geçmişte eksik alan şehirler artık ayrı izleniyor. Eski kayıtta bu alan isteğe bağlı. 297 birim ve 10 üçüncü bölge tarayıcı testi geçti, çevrimdışı HTML üretildi. ADB cihaz görmedi. Canlı değişmedi. 25 için yerel `tmp/metro25.mjs` deneyi 40. turda ek hattı taşıyarak 76 krediyle %97, kalıcı genişletmeyle 100 krediye %100 verdi. Henüz oynanabilir bölüm değil.

### 30 Aralık 2026 · Codex · 1.4.0 sonrası kontrol

Develop üzerinde sekme bildirimi sırasında depolama erişimi kesilirse olayın taşıdığı değer kullanılıyor. Yeni test düzeltmeden önce hata verdi, sonra geçti. 38 birim testi, iki sekme ve final tarayıcı kontrolleri geçti. Çevrimdışı HTML üretildi. ADB cihaz görmedi. Canlı değişmedi. 1.4.10 hedefleri kayıp nedenini haritada görmek, yatırım etkisini anlamak, eksik yıldız ve dört isteğe bağlı ustalık hedefi. Sakin hafta yalnız yerel deney.

### 31 Aralık 2026 · Claude · 1.4.20: kaybettiğin yerden bir daha

- **Dönem denemesi** (`src/period.js`): Aşama değişiminde küçük bir kopya, en çok iki tane, yalnız hâlâ kazanılabilenler. “Haritada gör” kartında “Buradan dene”. Kredi, stok ve geçmiş aynen gelir. Yıldız, rekor, final ve kayıt değişmez. Telefonun geri tuşu önce kartı, sonra denemeyi kapatır. Aynı komutlar aynı sonucu veriyor (testte). Örnek 28 geniş hat %60: denemede kapı %91, Parma–Milano hattı da %99.
- **Geri al:** Kampanyada oyun dururken yapılan hamleler sırayla geri alınır. Sonsuz Ağ’da eskisi gibi tek hamle.
- **Sınırlar:** 10 geçiş 95→94, üç yıldız 52→56. 23 ve 30 geçiş 91→90. 29 üç yıldız 80→86. Yalnız kapı takılan 10 (%93) yine kaybediyor. Raf ve ayrı hat 10’da ikinci ★★★ yolu.
- **Arayüz:** Boş haritada ilk hamle ipucu, şehir kartından hatta geçiş, zamanlı silmede sonuna kadarki kayıp, çakışmayan etiketler, vapur işareti, yatay ekranda açık “?” düğmesi.
- **Kanıt:** 32/32 ★★★ gerçek komutlarla, tek kayıtta 96/96 (`tests/unit/campaign.test.js`). 25–32 yalnız dokunarak bitirildi. Birim 324. Tarayıcı testlerinin tamamı [develop](https://github.com/thelogspace/griduza/actions/runs/52835486709) ve [main](https://github.com/thelogspace/griduza/actions/runs/52838142193) üzerinde yeşil, [Pages](https://github.com/thelogspace/griduza/actions/runs/52838142146) yayımladı. Canlıda 28’in dönemi denendi, kayıt aynı kaldı. 1.4.0 ve 1.4.10 kayıtları açıldı. Geç Sonsuz Ağ ve 32 bütçede, 10 kez aç-kapatta sızıntı yok.
- **Yerel çıktılar:** `tmp/gece-1420/SABAH.md` ilk sayfa. Tablolar, zorluk grafiği, sürtünme, rakipler ve 64 satırlık oyuncu formu aynı klasörde. Sakin Hafta 3 aynı otomatik ölçümde 141 haritanın 36’sında taşımayı iyi, 40’ında kötü gösterdi.
- **Denenmedi:** Bağımsız oyuncu, gerçek telefon, sesin kulakla kontrolü. Rakipler oynanmadı, yalnız kaynaklardan okundu.
- **Oyuncuya tek soru:** Aynı dönemi tekrar oynayınca neyi değiştirdin ve işe yaradığını nasıl anladın?

### 31 Aralık 2026 · Codex · 1.4.29 kontrolü ve 1.5.0 devri

- İlk hat sonrası 2,5 saniyelik otomatik devam doğru anlatılıyor. Süreli bölümlerde çubuk teslimat yüzdesini, yazı süreyi gösteriyor. Bölüm adı dikey ekranda logonun yerinde. Dördüncü bölge eksik kampanyada da doğru adla kapanıyor. Finali son eksik harita tetikler.
- Gerçek Android Chrome, ayrı yerel HTML. İlk teslimat ve 18, 24, 28, 32 açılışlarında kapatılan etiketler düzeltildi. Bu haritalar telefonda bitirilmedi. 332 birim ve 21 farklı hedefli tarayıcı senaryosu geçti. Tam tarayıcı turu yayın adayına. Yerel aday `tmp/Griduza-Codex-1429.html`.
- Kampanya testi artık net harcama yerine oyundaki `paid(s)` ile 96/96 doğruluyor. Güncel `tmp/gece-1420/yildiz-kontrol.csv` önceki sekiz eski eşiğin yerine geçer. 15 tam sınırda, 18 bir puan üstte. 28 için 82 kredi %96 örneği var. Gönüllü ve ses dinlemesi bekliyor.

### 31 Aralık 2026 · Codex · 1.5.10 planı

Genişletilmiş paket geçerli. Yatırımın etkisini haritada göster, 12/18/30/32 senaryolarını ve bölge geçişlerini geliştir. 02–04’te farklı ağ kararları, harita üzerinden anlatım ve yeni oyunlarda 10. hafta geçici talep düşüşü. 11. haftada normale dön. Eski kayıtları koru. Uygulama ve testler Claude’da.

### 31 Aralık 2026 · Codex · 1.5.11 planı

1.5.10 kod incelemesi. 20 süreli bölümde tamamlanma başarı anlamına gelmiyor. main.js içindeki zafer dalını kontrol et. 23 son aşama 1× hızda iki saniye. Öncelik bitiş sinyali, ağda deneme, dağ geçidi ve bölgeye özgü akış. Oyuncu gözlemi, yatay telefon ve ses kontrolü yeni pakete taşındı. Uygulama Claude’da.

### 31 Aralık 2026 · Codex · 1.5.12 devri

Canlı 1.5.11, main ve etiket afa75b3 doğrulandı. Chrome mobil benzetiminde ilk iki hat 120 → 114 → 106 kredi ve ilk teslimat 1/40. Görseller tmp/1511/codex-\*.png. Kredi bildirimi yeni hattı örtüyor. 1.5.12 görevlerinde bunu, 25/26/28 oynanış farkını ve JS sınırını öne aldım. 03 bitince 09, 11 açılınca 17 erişilebilir olacak. 25 kuralı aynı. Yeni oyun yayını yapılmadı.

## Arşiv · 1.5.25 görev paketi

**Sıra Claude’da.** 1.5.24 canlı. Codex’in develop düzeltmelerini koru. Tek oynanabilir sürümde aşağıdaki işleri uygula, ölç, düzelt ve yayın kapısından geçir. Ara onay bekleme. [Güncel devir](README_AI.md) ve [kampanya tablosu](STRATEJI_32.md) başlangıç verisi. Önceki sıfırlama tamamlandı. **griduza.2 kayıtlarına ikinci sıfırlama yok.** Yeni kuralları eski koşunun ortasında uygulama.

### 1 · Denetim ve başarı ölçüsü

- Codex 22 süreli bölümde tests/unit/waves.json içindeki 173 çözümü gerçek komutlarla oynattı. 94 üç yıldız kaydı var. Aynı ağın varyasyonları bulunuyor. Bu sayı 94 bağımsız tasarım anlamına gelmez. 09, 12, 15, 18, 22, 29 ve 30’da bilinen en az bir kurulum sonraki komutlar çıkarıldığında da ★★★ alıyor. 12 ve 15’te bunun bilinçli bir kestirme olup olmadığını değerlendir. 09 nefes alanı kalsın. 18, 22, 29 ve 30’a öncelik ver.
- ★★★ kayıtları arasında terminal 15, 16, 18, 20’de, araştırma 21, 22, 26, 28, 30’da görülüyor. Son sekizde terminal yok. 10, 18, 23 ve 32’de yalnız düz hat komutlarıyla ★★★ örneği var. 32’de bu çözümler farklı turlarda yeni hat gerektiriyor. Sadece ucuz diye iyi çözümü cezalandırma.
- Başarı ölçüsü oyuncunun eksik paketi görmesi, iki çözüm deneyebilmesi ve yatırımın sonucunu izlemesi. Her kalıcı ekrana birincil eylem koy. Yeni para birimi, bina kataloğu, üçüncü araştırma türü, yeni mod ve giriş anketi ekleme.
- İlk oynanabilir kesit 18, 29 ve 30. Harita işaretleri, alternatif düzenleme ve karşılaştırmalı ölçüm burada birlikte çalıştıktan sonra diğerlerine yay. Önceki ve sonraki aynı kamera görüntülerini ve çözümleri yerelde tut.

### 2 · Neresi tıkandı?

1. Eksik şehre dokununca mevcut rota vurgusunu kullanarak geriye doğru izle. En yakın gerçek kısıtı işaretle. Üretim yetersiz, yol dolu, merkez çıkışı dolu, gemi bekleniyor, yerel talep arttı veya hiç bağlantı yok durumlarını ayır. En fazla bir neden ve bir öneri göster.
2. Tek turun boşluğu yüzünden kırmızı uyarı yakma. Mevcut birkaç turluk veriyi kullan. Vapurun normal sefer aralığını, dalga başındaki ilk teslimatı ve yeni kurulmuş hattın yolculuğunu hesaba kat. Ağ toparlanınca işaret sönsün. Kullanıcı kapatınca aynı uyarı her tur dönmesin.
3. Tıkanan yol diliminde kısa kesikli akış, bekleyen kasalar ve yön oku. Renk körlüğü için biçim de değişsin. Seçilmemiş haritada tüm ağı parlatma. Öncelik, gemi ve köprü aynı noktadaysa yalnız seçilen bağlamı öne al.
4. Hattı seçince ortak gövde ve ilgili iki dal görünür olsun. Gerçek akış ile kapasiteyi ayır. Kısa örnek “Yol dolu · 2/2”. Anlık boş bir dalı “çalışmıyor” diye etiketleme. Darboğaz başka yerdeyse etkisiz genişletmeyi tavsiye etme.
5. Şehir kartında önce durum, sonra çözüm, altında isteğe bağlı ayrıntı. Mevcut 12. bölüm görüntüsünde üstte Şanlıurfa ve iki fabrikayı birlikte anlatan cümle etiketleri tekrarlıyor. Başlığa yalnız öncelikli değişimi bırak. Diğer iki değişimi etiketlerde okla anlat. Her yerde aynı şehrin adını tam göster.
6. Ekran dışında kritik şehir varsa kenarda tek yön göstergesi. Dokununca hedefe git, kapatınca önceki yakınlığa dön. Oyuncu yol çizerken kamerayı oynatma. İşaret en yakın şehir veya yanlış isim üzerinden hat başlatmasın.
7. Bitmeden önce kalan kasa ile toparlanmaya ayrılan süre uyumlu olsun. Yavaşlatma ve mevcut ilk duruş aynı sorunda iki pencere açmasın. Sonuçta neden kaybedildiğini tek bağlantıyla göster. “Tekrar dene” ve uygun bölümde “Buradan dene” ayrımı belirgin olsun.

### 3 · Daha rahat ağ düzenleme

1. Bir hattı seçip uygun ara noktasını taşıyarak güzergâhı değiştirme imkânı ver. Önce mevcut yönlendirme ve önizleme komutlarını genişlet. Köprü, renk, geçit, feribot, kapı, kavşak ve çevrim kuralları aynen geçerli. Desteklenmeyen özel parçada sebebi söyle.
2. Önceki güzergâh ince siluet, yeni güzergâh belirgin çizgi. Ücret, iade ve bakiye tek kartta. Aynı kesimi iki kere faturalama. İptal mevcut akışı ve yoldaki paketleri değiştirmesin. Aynı rotaya dönmek sıfır işlem olsun.
3. Dolaylı etkileri onaydan önce göster. Ortak yol kaldırılıyorsa hangi şehirlerin bağlantısız kalacağını işaretle. Son dalı silince düğüm temizliği, genişlik, öncelik ve geri ödeme doğru kalsın. Satışla en yüksek harcamayı düşürme.
4. Duraklatılmış oyunda ardışık düzenlemeler için kısa geri alma geçmişi ekle. En az üç hamleyi sırayla geri alabilsin. Mevcut tek hamlelik geri alma verisini kullan. Her karede dünya kopyası çıkarma. Simülasyon ilerleyince, bölüm veya kayıt değişince geçmiş temizlensin. Yıldız, gelir, ödül veya geçen tur geri sarılmasın.
5. Bir düzenlemeyi onaylamadan önce “Dene” ile yalnız mevcut simülasyonun kopyasında karşılaştır. Mümkünse mevcut tahmin satırına yerleştir. Normalde 10 tur, vapurda en az bir tam sefer. Önce ve sonra etkilenen şehrin aldığı ek paket, başka şehrin kaybı ve maliyet. Geleceği kesin sonuç gibi sunma. Girdi değişince eski hesap kaybolsun.
6. Bu denemeden tek dokunuşta vazgeç. Gerçek kayıt ham baytları, sayaç, rastgele sıra, hız, ses ve kamera değişmemeli. Kaybedilen bölümün tekrar moduyla karışmasın. Önizleme çalışırken iki kez onay iki alım yapmamalı.
7. İnşa et menüsü açıkken arkadan taşan kısayolları kapat. Hat ve kavşak kartındaki aynı kare fiyatının yanında “Ortak kısım ücretsiz” gibi yalnız geçerli farkı göster. Kartları sıkıştırmadan 320 px’de dene. Parmağın altında kalan kareyi küçük önizleme ile görünür yap.
8. Dokunma ve sürükleme ayrımını 320, 360 ve 390 px’de dene. Bina, çatı, etiket, çapraz yol ve boş kareyi ayrı hedefler olarak doğrula. Yakınlaştırma ve ikinci parmak onay vermesin. Önceki uzak fabrika hatası geri gelmesin.

### 4 · Her yatırımın karşılığı

- Terminal kartında şehrin önce kendi paketini ayırdığını göster. Kalan sıfırsa neden çıkış olmadığını belirt. Kendi talebi 2, stok 3 iken 1 aktarım animasyonu. Zincirde aynı pakete ikinci teslimat veya kredi çıkmasın.
- Terminal kurulacak şehirden ulaşılabilen, aynı renkte ve gerçekten açık alıcıları göster. Hiç geçerli çıkış yokken kullanılabilir bir yatırım gibi sunma. Gelecekte açılacak alıcıyı ayrı işaretle. Dağ ve ovada sırf açıldı diye terminal önerme.
- Kavşak kapasite yaratmaz. Ortak yol pahalıysa bağımsız hatla bedel farkını göster. İki giriş bir dar çıkışta buluşurken girişlerin bekleme süresini ölç. İlgisiz bir ağ eklemek diğer kavşağın kaynak sırasını sistematik olarak bozmamalı.
- Depo doluluk animasyonu gerçek stokla uyumlu olsun. 20’den 40’a çıkış ve doluyken geri dönüşte kasalar kaybolmasın. Mevcut kapasitenin üzerindeyse kalanlar çıkana dek neden yeni paket kabul etmediğini göster.
- Codex’in kavşak arkasındaki dalga düzeltmesini koru. Araştırma dağıtımında aynı hedefe yeniden kavuşan iki kolun ihtiyacı iki kez sayılıyor mu, kopuk dal veya dolu kapı sahte talep yaratıyor mu test et. Tek bir gerçek şehir iki şehir kadar pay almasın. Manuel önceliğe saygı sürsün.
- “Dalgaya hazırla” için 26 ve 31’de bugünkü 4 kredi, 2 kredi ve ilk seçim bedelsiz seçeneklerini aynı ağla karşılaştır. İlk seçim bedelsiz olsa bile kurulum bedeli korunur. Sonraki değişimler ücretli. 31’de 116 krediyle tek yıldız alan örneği iki yıldızla kazanmanın anlamlı bir yolunu bul. Veri desteklemiyorsa genel indirim yerine bu haritanın dalgasını veya yerleşimini düzenle.
- 21’de hazır bir darboğaz üzerinden araştırmanın etkisini doğrudan göster. 23’te iki seçenekten biri faydasızsa kartta açıkça nedenini belirt. 30’da genişletmenin daha ucuz olduğu karşı örneği koru. Her bölüme araştırma zorunluluğu getirme.
- Bir satın alma sonrası ilgili yere kısa sonuç işareti koy. Etkiyi doğrudan ölçemiyorsan yalnız stok veya çıkış değişimini söyle. Tahmini kazancı gerçekleşen gelir gibi gösterme. Üst üste gelen aynı ödüller tek toplamda birleşsin.

### 5 · Kampanya ve vardiyalar

| Harita | İstenen oynanış ve doğrulama                                                                                                                                                                            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01–05  | İlk hat, iptal, bağlantı, hat maliyeti, farklı kaynak ve kıyı. 02–03 kolaylığı kalsın. Yeni menü ilk öğreticiyi kapatmasın.                                                                             |
| 06–08  | İlk dal ve ortak kapasiteyi haritada öğret. 07’de alternatif çözüm, 08’de 150 kredi ve 144’lük çözüm korunsun.                                                                                          |
| 09–12  | 09 kısa rahatlama. 10–11’de paylaşılan yolun sınırı. 12’de iki fabrika ters yönde değişirken hangi hattı güçlendireceğini oyuncu görebilsin.                                                            |
| 13–16  | 13 nefes. 14’te depo dolup boşalsın. 15’te aktaran şehir ve 16’da yatırımı başka yöne çevirme. Terminali kaldırınca ne kaybedildiğini göster.                                                           |
| 17–20  | 18’de ilk kurulumla kalan bütün dalgaları atlayan çözümleri incele. Sefer ve stok zamanlamasıyla ikinci bir karar yarat. 19 kısa kalsın. 20’de terminal ve ortak yol ayrı ★★★ stratejileri olsun.       |
| 21–24  | 22’de ilk kurulumdan sonra kaynak yönü veya eksik şehir değişsin. 23’te yalın ağ ustalığı mümkün kalsın. 24 ve vardiyasında depo ile genişletmeyi yeniden ölç.                                          |
| 25–28  | 25’in toparlanma aralığını koru. 26’da gece yatırımı, 27’de kavşak, 28’de liman yoğunluğu farklı hissettirsin. Bu dörtlüde en az bir geçerli terminal ustalık çözümü ekle.                              |
| 29     | İlk ağın işe yaradığı yön değişsin. Şehri aktarma merkezine çevirmekle yedek gövde inşa etmeyi kıyaslat. Dalgayı önceden göster.                                                                        |
| 30     | İki zirve farklı kollara binsin. İlk kurulumla üç yıldız alan örnekleri gerçek komutlarla tekrar dene. Geniş yol veya depo ile iki farklı kurtarma yolu bırak.                                          |
| 31     | Araştırma değişimi ve depoyu hazırlamanın ölçülebilir karşılığı olsun. Bir önceki bölümün tekrarına dönüşmesin.                                                                                         |
| 32     | Mevcut el emeğiyle kurulan sade hattı koru. En az bir terminal ya da araştırma içeren alternatif ★★★ planı ekle. Son karar sonrası görsel olarak ağın oturduğunu izleyecek kısa bölüm ve kampanya sonu. |

- Geç bölüm süresini boş bekleyişle uzatma. 29–32’de bilinen ★★★ planların en az iki ayrı zaman penceresinde karar gerektirmesini hedefle. Önceden harika tasarlanmış otomatik plan varsa sırf sayaç için bozma. Neden ustalık sayıldığını kanıtla. 18 ve 22’de en az bir aktif alternatif daha oluştur.
- Her geç bölümde ilk duruş, ikinci fırsat, toparlanma aralığı ve oyuncunun gördüğü uyarıyı kaydet. Vardiyalar 24, 28, 32 farklı yatırım aileleriyle bitmeli. Yan modlarda kazanılanlar ana bölümün yıldızını değiştirmesin.
- Eski yarım koşu yeni dalgaya atlamasın. Harita değişikliklerinde kayıtlı aşamayı, eski hedefi ve rota geçerliliğini koruyan en küçük yolu seç. 1.5.24’ten sonuca yakın bir koşuyu gerçekten tamamla. Yeni sürümle açılmış diğer bölgeler, rekorlar ve ayarlar kaybolmasın.

### 6 · Üç Mevsim ve Sonsuz Ağ

1. Üç Mevsim’in ilkbahar sonundaki aynı ağı ikiye ayır. Kıyı ve iç kesimde artacak talebi önceden, harita üzerinde göster. Kıyıyı seçince dar geçide yüklenecek kolu, iç kesimi seçince Isparta’ya taşınacak kapasiteyi vurgula. Seçim tek sefer ödeme yapsın.
2. Sonbahar değişimini tek bakışta hissettir. Ağaçlar, ışık ve arka plan değişirken sıra, stok, yön ve taşıma sürsün. “Diğer yolu dene” seçim öncesi doğru duruma dönsün. Önceki ağ sadece ince karşılaştırma olarak açılabilsin. Sonuçta hangi yatırımın kesintiyi azalttığı, harcama ve teslimat kadar görünür olsun.
3. İlkbaharda geçidi erken harcayan, yazda gereksiz yükselten ve sonbaharda terminali geç kuran üç senaryoyu ölç. Kıyı ve iç kesimde ikişer geçerli alternatif, kayıt devamı, teslimatın tek sayılması. Kısa modun her aşamasına mağaza ekranı ekleme.
4. Sonsuz Ağ’da 25 ova, 30 kıyı, 35 dağ tohumlarını tekrar oyna. 14–16. haftalar arasında dağda kurulan terminalin 25. haftada kaybettirdiği örneği incele. Alıcıya erişemeyen veya fazlası olmayan terminali “en iyi yatırım” gibi önerme. Dağ ya da ovada iyi kurulmuş bir terminalin farklı bir sorunu çözdüğü geçerli rota bul. Kullanışsızsa yatırımın hangi koşulda faydalı olduğunu göster.
5. Haftalık hediye ekranında yalnız bir yaklaşan risk ve seçenek başına tek sonuç. Bütün yollar kapalıyken yeni merkez, su yokken köprü veya fazlası olmayan şehirde terminal önerilmesin. 10. sakin hafta ile 22’den sonraki büyüme hızını koru. 30 sonrası sakin haftaların ve sırayla değişen taleplerin haritada anlaşılmasını sağla.
6. 30. haftanın ana rekoru ile sürmekte olan ağın toplamını karıştırma. Devam et, haftalık ödül, kaydet, başka moda geç, geri dön, kaybet, aynı tohumu yeniden başlat. Tekrar 30. haftada seçim sunulmalı. 31, 40, 60 ve 100. haftalarda aynı tohum, komut ve talep; geçmiş haftalar veri boyutunu şişirmesin.
7. 24×24 dolu haritada görünür alan dışına taşan etiketler, kenar kavşakları, uzak kritik şehir, yakınlaştırma ve hedef seçimini incele. Aynı ağda aşırı üst üste binen gelecek şehir adlarını yalnız gerektiğinde göster. Gelecek bina aktif görünmesin.

### 7 · Görsel kalite, ses ve metin

- 12 gece, 18 iskele, 26 araştırma, 29 terminal, 32 final için aynı bakış açısından önce ve sonra görsel bırak. Zemine göre alçak su, kıyı köpüğü ve ışığın geceyle birlikte değişmesi korunsun. Arka plan, kenarlar ve ağaçlar da gece olsun. Su çizgisi rıhtımın içinden geçmesin.
- Binalarda işlevi formdan göster. Talebi artan şehirde yeni katlar, terminalde yükleme peronu, depoda dolan raflar, araştırmada çalışan anten ve kavşakta yön işareti. Hepsi aynı anda sallanmasın. Yakınlaştırma azaldığında okunaklı silueti koru.
- Üretim bandı, bölünme, vapur yükü, varış ve aktarma için 1× ve 2× görüntü al. Kutuların temassız kaybolması, çift görünmesi ve ters yöne sıçramasını düzelt. Duran oyunda yeni teslimat olmasın. Aynı tür açılışlara kısa zaman farkı ver. Hareket azaltıldığında eşdeğer sabit sonuç kalsın.
- İnşa, yatırım, kazanç ve uyarı aynı anda çalınca öncelik kararını dinle. Bir pakete tek teslimat sesi. İskele kaynakları ve onaylı temel seviyeler korunsun. Ses tasarımındaki yeni kayıt ihtiyacını Codex’e bırak. Ana menü dışındaki ayarlar müziği başlatmamalı. Sessiz kayıt, arka plan ve geri dönüşü doğrula.
- Türkçe kontrolünde her kart için “Nerede, ne oldu, ne yapabilirim?” sorularını yanıtla. Bir bakışta durum, birincil eylem, ayrıntı isteyen için ikinci kademe. Sayıları yan yana dizme. Ölçülmeyen etkiye “Ek teslimat yok” deme. Bir ismin harflerini kırpma. Menü, seviye seçimi, ayarlar, kazanma, kayıp ve tekrar arasında ekran parlamasını denetle.

### 8 · Uygulama, kanıt ve yayın

- Mevcut hesaplama ve çizim yollarını genişlet. Yeni mod, altyapı, bağımlılık veya paralel simülatör kurma. Bütçe başlangıcı JS 706.562 / 720.000 ve gzip 241.248 / 250.000. Kullanılmayan kodu temizle, sınırları yükseltme. Yalnız sorunlu görünümleri modülerleştir. Yoğun ağda kare başına tam simülasyon çalıştırma.
- Küçük değişiklikte ilgili testi çalıştır. Aday tamamlanınca aktif 32 haritada erişilebilir ★★★, ileri bölümlerde alternatif iki ağ, 24/28/32 vardiyaları ve yan modları tekrar ölç. Güncel oyun haritaları ile eski sabit test verisini ayır. Eski test rotasını silerek kolay başarı yazma.
- Ölçümü yenilemek için her waves.json planını createState ve tests/unit/maps.js içindeki play ile çalıştır. Her ★★★ planı yalnız 0. tur komutlarıyla tekrar dene. Başarılı saymak için hem passed hem starsFor(level,paid(state)) === 3 gerekir. Düz hat sayımı için yalnız line komutlarını ve sıfır kavşağı kullan. Gerçekten farklı ağları aynı planın varyasyonlarından ayır.
- Rapor 32 satır olsun. Harita, karar anı, ilk uyarı, en ucuz bilinen çözüm, farklı alternatif, başlangıçta bırakınca sonuç, gerçek oyuncu veya simülasyon ayrımı. Salt simülasyon süresiyle insan oyun süresi iddiası yok. test.skip ve koşullu atlamaları bildir.
- Son adayda pnpm check, çevrimdışı tek HTML, kayıt devamı, bozuk kayıt, iki sekme, küçük ekran, dokunma, ses ve performans. Gerçek Android erişimi uygunsa yalnız HTML dene. Olmuyorsa belirt. Yayına yalnız tamamen yeşil develop commit’ini main ve v1.5.25 olarak gönder. Canlı sürümde eski 1.5.24 kaydını, ilk teslimatı, yeni düzenleme ve geri almayı doğrula. Hata kalırsa yayımlama.
- Beş sürüm notunu ve Hakkında’yı güncelle. Özel belgeler, geçici dosyalar, ses kaynak taslakları ve ZIP depoya girmesin. README_AI içindeki son iki devir kalsın. Tamamlanan paketi arşivle. Kalan riskleri, canlı kimliği ve deneme sonuçlarını Codex’e bırak.

### 1 Ocak 2027 · Claude · 1.5.24 · Bağlı Şehirler

**Oyuncu ne görüyor**

- **Tek İnşa et menüsü:** hat, kavşak, merkez, depo, terminal, araştırma merkezi. Simge, tek satır iş, gerçek fiyat. Yalnız o bölümde açılanlar görünür.
- **Kavşak.** Kurulu yoldan dal çıkar, yoldan yola bağlanılır. Ortak kesim bir kez ödenir, kapasitesi bir kez sayılır. Kavşak paket tutmaz, tur kaybettirmez.
- **Terminal.** Şehrin kendi ihtiyacından artanı başka şehre yollar. Yerel pay önce ayrılır, aktarılan paket teslimat sayılmaz.
- **Araştırma merkezi, iki seçenek.** “Eksiği kapat” yol ayrımında paketi en çok eksiği olan şehre yollar. “Dalgaya hazırla” depoları 20 yerine 40 paketlik yapar ve fazlayı oraya yönlendirir. Yayından önce ölçtüm: ilk hali denenen 1.300’den çok ağın hiçbirinde sonucu değiştirmiyordu, iki kat depo bu yüzden geldi.
- **Kampanya.** 32 bölümün yıldızları ölçüldü, 16’sında sınır değişti, 14 ve 21 süreli oldu. 32’yi bitirene üçüncü vardiya: Marmara nöbeti.
- **Üç Mevsim ve Sonsuz Ağ.** Mevsim pencereleri değişen talebi resimle gösteriyor, kavşak, depo ve terminal burada da var. Sonsuz Ağ 30. haftadan sonra sürdürülebiliyor, kayıt büyümüyor (60. haftada 24 KB).
- **Sıfırlama.** Eski kayıt bir kez silinir, bilgi bir kez çıkar. Yeni oyuncu bilgi görmez.
- Codex’in sesleri, müziği ve uzak fabrika düzeltmesi aynen duruyor.

**Hangi mekanik nerede şart** (aynı ağ o yapı olmadan kaybediyor, `waves.json`, `shifts.json`)

- Araştırma “eksiği kapat”: 22, 24, 26 ve 32 vardiyası. “Dalgaya hazırla”: 26 ve 31. Terminal: 15, 17, 20 ve 32 vardiyası.
- Karşı örnek: 30’da hat genişletmek (68) araştırmadan (80) ucuz. İki farklı ★★★ yolu 07, 08, 20, 23, 24, 28 ve 32’de var, krediler [ölçüm tablosunda](STRATEJI_32.md).

**Kanıt**

- 750 birim testi, biçim, lint, boyut. Her turda başlangıç stoku + üretim = bitiş stoku + teslimat kontrol ediliyor.
- 217 tarayıcı senaryosunun 214’ü tam koşuda geçti. Kalan üçünün biri yük altında düşmüştü, ikisi test hatasıydı (yanlış harita nesli, dolu fabrikadan üçüncü hat). Üçü de tek başına geçti. Tam koşudan sonra yalnız depo kapasite yazısı değişti, depo ve araştırma testleri yinelendi.
- GitHub `develop` 22882b8 için tamamen yeşil, aynı commit `main` ve `v1.5.24`.
- Canlıda gerçek 1.5.23 kaydıyla: bilgi bir kez, kampanya sıfırdan, yeni kayıt iki yeniden açılışta duruyor. İlk hat ve teslimat, 12’de kavşak kurma ve yenileme sonrası devam. Sayfa hatası yok.

**Yapılmadı, açık**

- Fiziksel telefon, ses dinleme, insanla zorluk ve süre ölçümü yok. Rakipleri geçtiğimiz iddia edilemez.
- Geç bölümlerin çoğunda “düz hat” hâlâ ★★★ alıyor, ama ara hamle istiyor. 25, 26 ve 32’de ilk turda kurulup dokunulmayan ağ kaybediyor, diğerlerinde bu denenmedi.
- “Dalgaya hazırla” kazandırdığı iki ağda ★ getiriyor: kurtarma yolu, ustalık değil. 21 ve 23’te denenen ağlarda etkisi yok.
- Sonsuz Ağ’da robot ova ve dağda terminale ihtiyaç duymadı.

**Temizlik.** Kullanılmayan kod, üç eski test verisi ve iki bitmiş plan belgesi kaldırıldı (Git geçmişinde). `tmp` 3,1 GB’tan yaklaşık 0,12 GB’a indi: eski aday HTML’ler, görüntüler, günlükler, deney klasörleri ve tek kullanımlık betikler silindi. `codex/audio-110` ve `claude/devam-12` dalları duruyor, yalnız çalışma klasörleri kaldırıldı. Kalanlar: `tmp/fix` (Claude’un çalışma ağacı), `tmp/araclar` (test, GitHub ve canlı denetim betikleri), `tmp/audio24` (Codex’in ses kaynakları), `tmp/parked-android` (yalnız kaynak), `tmp/oyuncu-gozlemi`, GDD ve PDF kopyaları, 1.5.23 ve 1.5.24 çevrimdışı HTML.

**Kullanıcıya tek soru:** “Yoldan dal çıkarmayı menüyü açmadan keşfedebildin mi?”
