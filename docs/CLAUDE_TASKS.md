# Griduza 1.5.27 · Şehirler neden bekliyor?

**Claude uygulama paketi · 2 Ocak 2027.** 1.5.26 üzerine tek oynanabilir sürüm çıkar. Oyuncu haritaya bakıp kimin ne beklediğini, kendi kararının bedelini ve şehirde neyi değiştirdiğini anlayabilsin. Kullanıcı hem oynanış hem Türkçe konusunda sorun bildirdi. Önce 18 ve 22’de başlangıçtan bitişe çalışan örneği kur. Ardından ortak parçaları 32 bölüme ve ilgili modlara yay. Analizle veya iki örnekle bırakma.

## 1. Nerede tempo düşüyor?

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

## 2. Rakiplerden alınacak tasarım kararları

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

## 3. Hikâye doğrudan haritada başlasın

Oyuncu Griduza dağıtım ekibinin yeni ağ sorumlusu. Fabrikalar çalışıyor ama şehirler büyüdükçe eski teslimat düzeni yetmiyor. Ekibin ilk işi iki mahalleyi birbirine bağlayan dağıtımı kurmak. Son iş İstanbul, Bursa ve Bandırma'nın aynı yoğunluğu birlikte atlatması. Bölge sırası serbest olduğu için önceki başarıyı varsayan replik kullanma.

- İlk girişte mevcut açılışa bir görev cümlesi yerleştir. “Griduza’nın dağıtım ağı sana emanet. İlk paketleri bekleyen iki mahalle var.” Bina sayısını gerçek veriden doğrula. Kaynak ve alıcı sırayla ışık alsın. Parmağı bekletme. İlk teslimatta alıcıdaki kepenk açılsın. Etkileşim başlayınca ipucu çekilsin.
- 01–08 mahalleleri bağla, 09–16 yoğunluğa hazırlan, 17–24 engelleri aş, 25–32 birbirine bağımlı şehirleri ayakta tut. Mevcut bölüm seçicisinde dört kısa başlık ve tamamlanınca canlanan küçük bölge resmi kullan. Tamamlanma mevcut kayıttan türesin. Yeni ekran, para, karakter sistemi veya zorunlu diyalog ekleme.
- Her bölümde tek özgün neden, tek harita işareti, sonuçta o nedenin karşılığı olsun. Mevcut açılışta önce neden, sonra yapılacak iş. Yıldızlar ve rekor ayrıntıda. Tekrarda doğrudan haritaya dön. Bölüm seçerken eski ekranın tek kare görünmesini de denetle.
- 18 örneği “Erciş paket bekliyor. Vapur seyrek kalkıyor, kıyı yoluysa uzun.” Vapurdan önce gerçek yükü ve iskeleyi vurgula. Başarı “Vapurdan gelen paketler Erciş’e ulaştı.” Yalnız gerçek varışta. Kısmi başarıda “Erciş’e [n] paket ulaştı.” Başarısızlıkta en etkili gözlenen nedeni ver. Vapur doluysa “Vapur doldu. [n] paket iskelede kaldı.” Yön ve taşıma biçimini gerçek rotaya göre uyarla.
- 22 örneği “Turgutlu’da mesai bitiyor. Şimdi Salihli’nin siparişleri artacak.” Salihli’de ışıklar açılırken Turgutlu’daki kuyruk azalsın. Gerçekten düzelince “Salihli’de sıra kalmadı.” Kendi kendine düzeldiyse oyuncunun yatırımına bağlama.
- 32 örneği “Üç şehir aynı ağı paylaşıyor. Akşam yoğunluğunda hiçbirini yalnız bırakma.” Sonuçta ilk bölümdeki küçük dağıtım işaretini üç şehirlik bir panoramada geri getir. Erken biten kampanyada “Büyük Ağ tamamlandı”, yalnız 32/32’de kampanya kutlaması.
- Anlatı verisini mevcut bölüm tanımının yanında tut. Tekrarlanan şehir, talep, süre, bedel, cins ve tarih eklerini kaynaktan üret. Gerçekte taşınmayan ilaç, gıda, yolcu, acil durum veya olmayan süre sınırı vaat etme.

## 4. Bina seçince “Burada neyi düzeltebilirim?” sorusunu yanıtla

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

## 5. Bölüm ritmi ve 32 ayrı iş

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

### Tempo için uygulama sırası

1. Önce 18, 23, 27, 29, 30, 32. 18’de mevcut dalgayı sertleştirmek bütün ★★★ çözümlerini kırdı. İlk olarak kıyı güzergâhının açık karelerini ve ikinci yoğunluğun yerini değiştir. Gerekirse eski yerleşimi sürümle saklayarak binaları taşı. Eski yarım oyun eski koordinat ve kurallarla bitmeden geçişi kabul etme.
2. 23/27’de seferler arasında hazırlık ve sonradan telafi yolu, 29/30’da diğer kaynağa ihtiyaç doğuran bir arz değişimi kur. 32’de son üçte birde daha önce seçilen hattın işe yaradığı veya değiştirilebildiği bir final oluştur. Her olay önceden görülsün. Sürpriz ceza, rastgele bozulan bina veya sırf dokundurmak için kilit ekleme.
3. Her birinde en az iki farklı ★★★ ağı, bir makul ★ toparlanması ve eski kısa yolun yeni sonucu kaydedilsin. 18’de başlangıç sonrası iki, 27–32 öncelikli haritalarında üç ayrı anlamlı karar anı hedefle. Bir rotada hamleleri silerek sonucu göster. Kusursuz planı olduğu gibi bırakmak bilinçli bir seçenek olabilir. Her kayıt baştan sona aynıysa yeniden tasarla.
4. Sonra 12, 15, 24–26, 28, 31. Yeni tercih oluştuysa süreyi kademeli genişlet. 1× doğal akışta 17–24 için yaklaşık 2–3, 25–31 için 3–4, final için 4–5 dakika ilk tasarım hedefi. Zorunlu taban yok. 2×, duraklatma ve erken ustalık korunur. Son 30 saniyede hiçbir tercih veya yeni sonuç yoksa beklemeyi kısalt. Sayacı yavaşlatma, aynı dalgayı çoğaltma. 01–08, 13, 19’da hedefe dayalı yapıyı koru.
5. Kapanış yaklaşırken son yoğunluk ve son teslimat ayrı görünsün. Geri dönüş mümkünken kaybetti demesin. Son paket varır, gerçek sonuç işlenir, harita kısa süre sakinleşir, sonuç kartı açılır. Dokunarak geçilebilir. Kaybedince hangi şehirde ilk açık başladığını ve son etkili müdahaleyi göster. Geçmişe dönüş yoksa “Yeniden dene” de. Hayalî geri alma vaat etme.

## 6. Etkileşim, tatmin ve Türkçe

- Dokunuşta yalnız hedef kare tepki versin. Boş kareye uzak binaların zıplamadığını, etiket üzerinden hat çizerken hedefin değişmediğini denetle. Geçersiz harekette tek yerel iz ve gerekiyorsa tek kısa sebep.
- Hat kurulduğunda çizgi boyunca kısa yön izi, ilk başarılı teslimatta alıcının açılması, sıkışıklık giderildiğinde gerçek kuyruk kısalması. Aynı anda benzer yapı hareketlerine 60–100 ms görsel fark ver. Simülasyon gecikmesin. 2× hızda biriken efektleri birleştir.
- Üretim bandından çıkan, gemiye yüklenen, kıyıya indirilen, depoya giren ve aktarılan paketlerin kesintisiz görsel devrini denetle. Tek paket iki yerde görünmesin. Dolu gemi boş görünmesin. Hareket azaltıldığında düz durum değişimi yeterli.
- Gerçek kredi kazanımında rakam önce ilgili yerde, sonra bakiyede tek kez hareket etsin. Gelir üretmeyen teslimata sahte altın ekleme. Her tur ses çalma. Mevcut sesleri olaylara bağla, miks ve varlıkları koru. Gece kıyı, ot, su ve arka planı birlikte etkilesin.
- İlk başarı, sıkışıklığın çözülmesi, bölge finali farklı ağırlıkta olsun. Tekrarlanan hatada aynı kutlamayı yeniden oynatma. Finalde “Ağı incele” ile son görünümü koru ve mevcut sonuç kartına dön. Tek ekranda bir ana eylem kullan.
- Tüm görünür metinlerde önce şehir ve olay, gerekiyorsa ikinci satırda eylem. “Talep karşılanamadı” yerine “Van’a 3 paket eksik gitti.” Neden biliniyorsa “Kıyı yolu dolu.” Eylem “Diğer yolu göster”. “Fabrika 1 sonda yavaşlayacak” yerine “Son aşamada ilk fabrika daha az paket üretecek.” “Şehir açılacak” yerine “Aydın da paket isteyecek.” Bunlar yazım örneği, koşula göre üret.
- Yüzde ve ham sayı ayrıntıda. Son 10 tur, gelecek 10 tur, bölüm toplamı ve her tur ifadelerini karıştırma. Birim, sıfır/tekil, şehir ekleri, yabancı adlar, büyük İ ve noktasız ı, dar ekranda satır kırılması için kontrol yap. Ek belirsizse “Tokyo için” gibi doğal bir yapı seç. Ekranda aynı cümleyi iki kez gösterme. Başlangıç, yapım, yetersiz bakiye, başarısızlık, yardım, öğretici, sonuç ve son beş sürüm notunu birlikte oku.
- Sonuçta en değerli tek değişimi göster. Örneğin “Son yoğunlukta Bursa’ya 12 paket daha ulaştı.” Ancak karşılaştırma penceresi ve fark gerçekten hesaplandıysa. Aksi halde mutlak teslimat ver. Öneri, başarısızlığın gerçek nedenine dayansın. Sadece yıldız kaçtıysa mevcut en yüksek harcama üzerinden tek kredi farkını göster.

## 7. Diğer modlar ve teslim şartları

- Üç Mevsim’de mevsimin etkilediği fabrika ile sonraki ihtiyacı haritada eşleştir. Sade sayaç kalsın. Sonsuz Ağ’da yeni haftaya girerken büyüyen şehri ve etkilenen kolu göster. Aynı yapı kartlarını yalnız geçerli eylemlerle kullan. Kampanya finalini taşımadan haftalık toparlanmayı hissettir.
- 100. haftada bildirilen 3.600 kredi fazlasını ve Ova’da 98. hafta kaybını ayrı incele. 30/60/98/100’de bakiye ve gerçek tıkanmayı kaydet. Ulaşılamayan haftayı belirt. Para sorunu kanıtlanmadan geliri düşürme. Mevcut 22. hafta büyüme sınırı ve rekorlar korunur.
- 03 bitince 09, 11 açılınca 17 erişimi korunur. 02/03 kolaylığı, 07/08 alternatifleri, 08 için 150 ve 32 için 108 kredi korunur. 22’de iki çözümü kaybetme. 28’de tek bir yatırımı kazandırmak için yıldız sınırı gevşetme. Son dengeyi mekanikler bittikten sonra yap.
- griduza.2 kayıtlarını koru. Dalga sürümlerinde was ve tests/unit/former.json güncellensin. Yerleşim değişiyorsa yalnız dalgayı saklamak yetmez. Eski oyunu yükle, bitir, yeniden başlat ve yeni düzeni doğrula. Her eski sürümden kazanılmış yıldızlar ve ses ayarları kalsın.
- Boyutu önce ölç. 1.5.26 devrinde JS 708.434/720.000, gzip 242.202/250.000 bayt. Eski tekrarları çıkar, ortak kart ve olay yolunu kullan. Sınırı sessizce yükseltme. Yeni bağımlılık, ikinci simülasyon, yeni anlatı motoru, zorunlu hesap, APK veya izleme servisi ekleme.
- Geliştirirken değişen parçayı sınayıp ilerle. Yayın adayında 32 bölümün yıldız çözümlerini tekrar oynat. docs/STRATEJI_32.md içinde değişen bölümlerin önce/sonra süre, son anlamlı hamle, iki rota, harcama ve eksik sayısını güncelle. Başarısız denemeyi başarılı gibi yazma.
- Tarayıcıda 01/10/18/22/28/30/32, iki ek mod, küçük telefon ve yatay görünüm. 18 ve 30’da 1×/2×, düşük hareket, duraklatma, geri alma, kayıt devamı ve final incelemesi. Önce/sonra örneklerini yerelde tut. Gerçek cihaz ve oyuncu gözlemi yapılmadıysa ayrı belirt. İnsan denemesinde yönlendirmeden “Burada neyi bekliyorsun?”, “Bu binaya neden kredi harcadın?”, “Şimdi ne değişti?” sorularını sor.
- README_AI çalışma düzeniyle pnpm check, çevrimdışı HTML, yeşil develop, aynı commit ile main ve etiket, canlı oyun ve kayıt kontrolü. Kritik hata veya çözümsüz bölümle yayınlama. Uygulanmayan deneyi belirt. Eski görev paketini arşivle, devri yenile ve sırayı Codex’e bırak.
