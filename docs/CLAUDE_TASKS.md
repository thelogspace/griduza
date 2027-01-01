# Griduza 1.5.24 · Bağlı Şehirler

**Sıra Claude’da.** Kullanıcı tek büyük oynanabilir güncelleme istedi. Bu belge önceki araştırma merkezi ret kararını ve 1.5.25’e erteleme önerisini değiştirir. Kavşak, yoldan yola bağlantı, şehirler arası aktarma, araştırma merkezi, birleşik inşaat, işlevsel depo ve son denge bu sürümün kapsamı. Önce [devir](README_AI.md) ve [kampanya planı](STRATEJI_32.md). Kod, harita, kullanıcı deneyimi, test, rapor ve yayını birlikte tamamla. Ara onay bekleme. Zorunlu özellik çalışmazsa eksikliği gizleme, yayını durdur ve en son çalışan sürümü koru.

## Öncelikli kullanıcı kararı · 1.5.24’te herkes sıfırdan başlar

Bu karar eski ilerlemeyi koruma talimatlarının yerini alır. Yayın öncesinde değişikliği sürüm notlarında açıkça duyur. Önceki sürümden gelen oyuncuya ana menüde bir kez “Ağ kuralları değişti. Bölümler, rekorlar ve ayarlar sıfırlandı.” bilgisini göster. İlk defa oynayana uyarı çıkarma.

- Kampanya ilk bölümden başlar. Bütün yıldızlar, en iyi süre ve harcamalar, söz başarıları, bölge açılışları, devam oyunları, vardiyalar, Sonsuz Ağ rekorları ve saklanan haritalar, Üç Mevsim seçimleri ve karşılaştırmaları, rehber, son mod ve ses dahil tercihler varsayılana döner. Cihazın hareket azaltma tercihine saygı sürer.
- Tek bir yeni kayıt nesli kullan. 1.5.24 öncesi veriyi hiçbir giriş yolundan içeri alma. Yeni anahtarları sürüm numarası her değiştiğinde döndürme. Yeni kayıtların sayfa yenileme, ertesi açılış, mod geçişi ve 1.5.25 güncellemesinde korunması zorunlu.
- Ana menü özetleri ve doğrudan #mevsim dahil ilk okumadan önce kayıt sınırını uygula. src/save.js, region.js, seasons.js, shift.js ve main.js içindeki griduza.intro, griduza.open, griduza.mevsim, griduza.mevsim.yol, griduza.son, griduza.vardiya ve bunların gerçek yedeklerini denetle. Sadece tanımlı eski Griduza verilerini temizle. localStorage.clear kullanma. Başka uygulamaların verilerine, kaynak ZIP’ine veya gelecekteki kayıt nesline dokunma. Eski açık sekme yeni kaydı ezemesin.
- Geçişi gerçek kullanıcı profillerinde geliştirme sırasında çalıştırma. İzole test profilinde dolu 1.5.23, boş profil, yarım geçiş, yazılamayan depolama ve iki açık sekmeyi dene. Her modda yeni ilerleme oluştur ve iki kez yeniden aç. Eski rekor geri dönmemeli, yeni kayıt kaybolmamalı. 1.5.23 verisini sadece geçiş testi ve karşılaştırma için kullan.

## 0 · Başlangıç ve oyuncuya verilen söz

- 1.5.23 canlı taban b44889e. Codex’in develop üzerindeki ses ve uzak fabrika düzeltmesini koru. 1.5.23 sürümünü tekrar etiketleme. Tüm paket tek 1.5.24 olacak. Başlamadan develop ile çalışma kopyanı doğrula. Kullanıcı dosyalarını, özel belgeleri ve arşivleri değiştirme.
- İlk beş bölümde oyuncu fabrikadan şehre paket taşımayı öğrenir. Ortada aynı yolu paylaşmakla yeni yol açmak arasında seçim yapar. Sonlarda bir şehri beslerken diğerine nasıl yetişeceğini çözer. Yeni yatırımın sonucu haritadan görülebilmeli.
- İlk iş 06, 16 ve 28 vardiyasının mevcut kazanan ağlarını gerçek komutlarla kaydet. Sırasıyla ortak gövde, aktarma ve araştırma için kısa oynanabilir örnek oluştur. Sonra aşağıdaki sırayla genişlet. Sadece hesapta kalan özellik teslim sayılmaz.
- Bütçe dar. Codex tabanı yaklaşık 713 kB JS. Mevcut komut, çizim, önizleme, geri al, kayıt ve ölçüm yollarını paylaş. Kullanılmayan veya yinelenen akışları kaldır. İkinci simülatör, yeni bağımlılık, küresel otomatik rota, yeni para birimi yok. Bütçe testini devre dışı bırakma. Gerekirse seyrek kullanılan mevcut ekranları ölçerek sadeleştir.

## 1 · Önce ağ kuralları

1. src/game.js içinde addEdge, under, addHub, validateCommand, applyCommand, network, tick, paid ve tahminleri birlikte izle. Çizim ve kayıt için aynı geçerlilik kuralları kullanılmalı. Yeni harita nitelikleri kısa harita biçiminden kayıpsız geçmeli.
2. Hatlar yönlü kalsın. Yalnız izinli kara parçasından dal çıkar. Kaynak ve hedef farklı hatların iç kareleri de olabilir. Uçta mevcut düğümü tekrar kullan. Bir hattı keserek kendisine bağlama, sıfır uzunluk, ters yönde besleme, farklı paket renklerini karıştırma, şehir kapı sınırını delme ve dolaylı çevrimi işlemden önce reddet.
3. Ortak gövdeyi tek kez fiyatla ve tek kez kapasiteye say. Örneğin kapasite 2 olan gövdenin iki dalı aynı turda toplam en çok 2 yeni paket alır. Birleşen iki kol dar bir hatta girince fazlası kaynakta bekler. Paket üretme, kaybetme veya kopyalama.
4. Kavşak bir yol elemanı. Stok biriktirmesin ve tek başına fazladan tur kaybettirmesin. Mevcut tur başı kapasite rezervasyonunu kullan. Birden çok kavşakta aynı paket tek hedefe ayrılsın. Normal düğümlerden aynı turda tekrar çıkmasın. Eşit taleplerde mevcut sıra ve öncelik işlesin. Bir dala sürekli açlık yaşatma.
5. Hat bölünürken ücret, genişletme, öncelik, renk, yön ve izlenen hat bilgisini koru. Bölünmüş hattı geri satmak fazladan kredi vermesin. Dal silinince uyumlu iki parçayı gereksiz düğüm bırakmadan birleştir. İki ayrı yola bağlanma tek fiyat, tek onay ve tek geri alma işlemi olsun. Son adım başarısızsa dünyayı değiştirme.
6. Gemi rotası, köprü, tünel, geçit, engel, bina tabanı, gelecekteki ayrılmış hücre ve özel taşıma alanına hat kesme uygulama. Kesişen ancak bağlanmayan yolları kavşak sayma. Bir yolun üstünden sadece geçmek satın alma işlemi başlatmasın.
7. Yalnız yeni nesil kayıtları ve yarım vardiyaları yükle. Yeni düğüm kimliklerini, araştırma tercihini, yatırımı ve sıra bilgisini kaydet. Aynı kayıt tekrar açıldığında ilk 10 tur ve ücretler aynı çıkmalı. Bozuk yeni veriyi güvenli reddet, sağlam ilerlemeyi silme.

## 2 · İnşa et ve dokunma

- Alt araçta **İnşa et** tek giriş olsun. Hızlı yol çizme mevcut tek hareketle sürsün. İnşa menüsünde açılmış seçenekler için simge, tek sözcüklü ad veya kısa isim, gerçek fiyat, tek işlev satırı. Sığmıyorsa iki sade grup kullan. Giriş bölümlerini kilitli düğmelerle doldurma.
- **Hat, kavşak, dağıtım merkezi, depo, aktarma terminali ve araştırma merkezi** aynı yerden erişilsin. Mevcut bina kartındaki yükseltme ve yol kartındaki genişletme kısayolları aynı işlemi çağırsın. Yeni merkez kartı ile inşa menüsü çelişmesin. Çift düğme, çift ücret yok.
- Yola kısa dokunmak bilgi kartını açar. “Dal çıkar” veya İnşa et → Kavşak uygun başlangıçları gösterir. Uygun bir yol noktasından sürükleyerek yeni dal başlatılabilsin. Etiket üzerinden geçiş hedef seçmesin. Parmağı kaldırırken en yakın uzak kente sıçrama olmasın. Kamera kaydırma ve iki parmak yakınlaştırma önizlemeyi yanlışlıkla onaylamasın.
- Önizlemede yön okları, mevcut ortak kesim, yeni kesim, iki uçtaki kavşak ve darboğaz farklı biçimde görünsün. İnşaatın yanında ✓ ve ×, toplam kredi ve kalan bakiye. Tek dokunuşla iptal. İptal ve geri alma, oyun hızını, bütçeyi ve önceki seçimi güvenli korusun.
- Geçersiz yerde yerel tepki ve tek gerekçe. “Bu yol kendine dönüyor”, “Depoyu bir hattın üstüne kur”, “Bu şehirde terminal yok”. Eksik kredi için ne kadar eksik olduğunu göster. Başka binaları zıplatma.
- İlk kullanımda bir kısa hareketli harita örneği yeterli. Yardım kapalıyken de keşfedilebilir olsun. 360 px genişlikte başparmakla çarpı ve onay ayrı basılabilsin. Menü yerleşimi haritayı zıplatmasın. Hedef görünmüyorsa panelin yönünü çevir.

## 3 · Her yatırımın kendi işi

| Yatırım               | Gerçek karar                                        | Oyuncuya gösterilecek kanıt                       |
| --------------------- | --------------------------------------------------- | ------------------------------------------------- |
| Kavşak                | Aynı yolun kapasitesini paylaşarak daha az harcamak | Ortak kesimde sıra ve ayrılan paketler            |
| Dağıtım merkezi       | Birden çok akışı toplayıp yönlendirmek              | Çıkan paketler, öncelikli kol ve bekleyenler      |
| Depo                  | Sessiz turda stoklayıp talep dalgasında boşaltmak   | Dolu raflar, artan ve azalan stok                 |
| Terminal              | Şehrin ihtiyacından artanı başka şehre göndermek    | Yerel tüketimden sonra çıkan farklı işaretli kasa |
| Araştırma merkezi     | Birden fazla koldaki dağıtım hatasını düzeltmek     | Etkilenen kollar ve önlenen eksik                 |
| Genişletme ve ek kapı | Fiziksel kapasiteyi yükseltmek                      | Aynı noktadan geçen ek paket                      |

### Şehirden şehre

- İnşa et → Aktarma terminali yalnız uygun aktif şehrin üzerine kurulur. Şehrin yanındaki peron ve ayrı çıkış noktası görünür. Gönderen şehir terminal ister, alıcı şehir normal kalabilir. Eski şehirden fabrikaya ters çizim korunur. Terminal çıkışından şehre çizim açıkça ayrışır.
- tick bugün önce gönderip sonra tüketiyor. Şehir çıkışı için tur başı stoktan yerel talebi ayır. En fazla kalan stok ve terminal çıkış limiti kadar gönder. O tur gelen paket yerelde kullanılabilir, sonraki turdan önce dışarı gönderilemez. Depolama dolu ve talep 1 iken hiç fazla tutamayan şehirde makul tampon kapasitesi sağla. Talep artışını aynı turun rezervine yansıt.
- Örnek kontrolü stok 3, talep 2, çıkış 1 ise en çok 1 aktarılır. Stok 2 olunca hiç aktarılmaz. Yerel kullanılanlar teslimat sayılır. Aktarma teslimat, altın, yıldız veya görev ilerlemesi vermez. Birden fazla terminalde aynı kasa tekrar ödüllendirilmez.
- Terminali kaldırırken bağlı çıkışları ve etkiyi göster. Dolu depo ve merkezlerde stok silme veya kredi çoğaltma açığı olmasın. Uygun değilse kaldırma işlemini açık gerekçeyle engelle.

### Araştırma merkezi · bu sürümde inşa edilecek

- Eski deneyde 50 tur ek çıkış 24 ağda kapıyı geçemedi. Yeni işlev yeni ağlardaki dengesiz tahsis. İnşa menüsünden uygun boş kareye bir tane kurulsun. Kısa inşa, görünür anten veya aydınlanan pano, sıkışan kollarla ilişkili harita vurgusu. Haritada başka bina gibi taşınabilir ve geri alınabilir olsun.
- İlk araştırma **Talebe göre dağıtım**. Mevcut sıranın stoklu bir kola gönderirken diğerini aç bıraktığı kavşaklarda, bir sonraki yerel tüketimi karşılayamayan dala öncelik ver. O tur ayrılmış paketleri düş. Eşitlikte sırayı koru. Elle verilen öncelik kullanıcıya haber vermeden iptal olmasın. Ek paket veya hız yaratma. Genel amaçlı rota çözücü yazma.
- İkinci seçenek **Dalga hazırlığı**. Yaklaşan talep artışının öncesinde bağlı deponun güvenle saklayabileceği fazlayı biriktirip dalgada öncelikle kullandır. Bugünkü teslimatı bozacak stok tutma. Mevcut dalga verisini kullan. Aynı anda bir araştırma etkin. Değiştirme sınırını ve bedelini önceden göster. Depo veya dalga olmayan yerde ilgisiz tercihi sunma.
- Her iki yatırım için gerçek kurallarla aynı bütçede önce ve sonra karşılaştırması yap. En az üç ayrı ileri bölüm veya vardiyada araştırmanın sonucu değiştirdiği örnek ve yalnız yol genişletmenin daha iyi olduğu karşı örnek bırak. Çalışmıyorsa dalga dağılımını, fiyatı veya tahsis kuralını düzelt. Kullanıcı araştırmayı onayladı, kozmetik bina bırakma ve tekrar sessizce eleme.
- Araştırmayı her yerde zorunlu kılma. İlk açıldığı bölümde doğrudan hatla da kazanılabilsin. Tek kartta “Önce eksik kalan şehre gönderir” gibi somut açıklama. Ölçülemeyen faydaya sahte yüzde yazma.

### Depo ve mevcut mekanikler

- Mevcut hat üstü depo kurulumunu koru. İnşa menüsü uygun yol karelerini önceden işaretlesin. Gemiyle aralıklı beslemede, fabrikanın kesildiği dalgada ve iki şehre dağıtımda dolu/boş davranışını gözle. Raf, kapı ve depo aynı sorunu aynı şekilde çözmesin.
- Farklı bir karara yol açmayan eski seçenekleri tek tek tara. Her yapı ve yükseltme için en az bir kullanışlı senaryo, bir gereksiz olduğu durum ve bir görsel işaret kaydet. Anlamsız kısayolları birleştir. Eski sürüm uyumluluğu için kalan dalları yalnız bağımlılıklarını kontrol ederek kaldır. Tren veya ayrı teknoloji ağacı ekleme.

## 4 · Bölüm yönetimi ve tempo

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

## 4A · Üç Mevsim · Aynı ağ, iki yatırım yolu

1. src/region.js ve src/seasons.js içindeki yaz seçimini koru. İlkbaharda Antalya bağlantısı ve dağ geçidi ana karar olsun. Oyuncuya ilk bağlantıdan sonra bir dal çıkarma fırsatı ver. Sonraki mevsimde değişen noktaları doğrudan haritada göster.
2. Kıyı yazında Antalya ve Manavgat aynı gövde için yarışsın. Oyuncu geçide kavşak ekleyerek hattı paylaşabilsin veya bağımsız bağlantıya yatırım yapsın. Kıyı sonbaharında Isparta katılınca tek fabrikanın büyümesini depoyla ya da dağıtımla yönetebilsin. Terminali yalnız gerçek fazla varsa öner.
3. İç kesim yazında Isparta’yı beslerken Antalya’nın payını koru. Sonbaharda yeni kıyı fabrikası Manavgat’ı besleyebilsin. Tek hattın yetmediği Isparta için ikinci rota veya aktarma çözümünü oynanabilir kıl. Kıyı stratejisinin aynısını zorunlu tutma.
4. Mevsim değişiminden önce artacak talebi ve yeni kaynağı küçük simgelerle göster. Değişim sırasında hatlar, yön, depo stoku ve yatırımlar kalsın. Bir defalık yaz kredisi geri alıp tekrar seçerek çoğalmasın. Önceki seçimden dönünce yalnız ilkbahar sonundaki doğru durum yüklensin.
5. İnşa menüsünü paylaş. Yazda kavşak ve depoyu, sonbaharda terminali anlamlı yerde sun. Araştırma yalnız hayata geçecek ikinci bir talep değişimi veya gerçek bir paylaşım sorunu varsa açılır. Bitmiş mevsim için hazırlık satma.
6. Kıyıda dalga, iç kesimde yaprak, sonbaharda rüzgâr ve renk geçişi. Deniz kaydı yalnız gerçek kıyı sahnesinde. Yeni ses üretmeden mevcut ambiyansı kullan. Oyunu durdurup hava değişimi bekletme.
7. İki sonucun karşılaştırmasında harcama, karşılanan talep ve en uzun kesintiden yalnız belirleyici farkı öne çıkar. “Diğer yolu dene” aynı ilkbahar ağını açsın. İkinci koşu ilk sonucu silmesin. Eski neslin karşılaştırmaları gelmesin.
8. Her rota için iki farklı kazanan ağ ve bir yanlış yatırımın toparlanmasını gerçek komutlarla doğrula. İlkbahar sonu, seçim ekranı, yaz ortası ve final kayıtlarını tekrar aç. Mevsim geçişi çift ödül vermesin. Üç mevsimlik kısa deneyimi koru.

## 4B · Sonsuz Ağ · Büyüyen bölgeler

1. src/endless.js bugün 20×20 alan ve 30 hafta üretiyor. Yeni harita sürümünde ilk kamera ölçeğini koru. 24×24 alanı hedefle. Yeni bölge açılınca dış halkayı kullan, ilk günden minik hücrelere sıkıştırma. Ölçülen dokunma veya performans sorunu varsa en büyük rahat boyutu seç ve raporla.
2. 1–3. hafta temel bağlantılar ve ilk ortak dal. 4–6. hafta iki hattı bağlama ve farklı renklerin ayrılması. 7–9. hafta depo ve terminal. Takvim geldiği halde kullanılamayan yatırımı ödül olarak dayatma. Uygun ilk durumda haritada göster.
3. 10. hafta mevcut Sakin Hafta mantığını koru. Yükü azalan şehirde kısa bir nefes ve sonraki haftaya hazırlık fırsatı ver. 11–15. hafta gerçek bir çatallanmada araştırmayı aç. 16–21. hafta büyüyen bölgeler arasında ikinci gövde veya yatırım kararı oluştur. 22’den itibaren haftada en çok bir şehrin talebi artsın.
4. Haftalık ödüllerde stok, kapasite ve inşa seçeneklerini o ağdaki gerçek ihtiyaca göre sırala. Kullanılamayan köprü veya dolu haritada yer isteyen yapı verme. Hiçbir yararlı özel seçenek yoksa kredi sun. Deneme haftası gelir, ödül veya kalıcı ilerleme üretmesin.
5. 30. haftayı geçen oyuncu isterse aynı ağla devam edebilsin. Eski sürüm rekorlarını taşıma. 30. haftada “Ağı sürdür” ve “Burada bitir” seçenekleri, tek ödül ve açık sonuç. Devam edince hat, sıra, yatırım, stok ve şehir sabrı korunsun.
6. 31. haftadan itibaren her hafta gerek duyulan veriyi aynı tohum ve hafta numarasından üret. Sonsuz dizi veya büyüyen kayıt tutma. Yeni bina için alan kalmayınca mevcut şehirler arasında geçici talep kaymaları ve sakin haftalar kullan. İmkânsız talepler, sınırsız üretim ve üstel büyüme yok. İlgili renkte üretim ile ulaşılabilir kapasiteyi kontrol et.
7. Aynı haritayı tekrar oynayan kişiye aynı başlangıç ve talep takvimi gelsin. Rastgelelik arayüz açıp kapatmakla değişmesin. Yeni nesilde kazanılan kişisel rekorlar saklansın. 30 haftalık sonuç ile devam koşusunun toplamını açıkça ayır. Kayıp riski yaklaşırken şehri, kalan sabrı ve sıkışan kolu göster.
8. Kıyı, ova ve dağdan birer sabit tohum seç. Her birinde ilk bağlantı, çift renk, terminal, araştırma, 10, 22 ve 30. hafta geçişlerini dene. En az iki ağda 31 ve 40. haftaya ilerle. Birinde 60. haftada tekrar yükleyip aynı komutlarla sonucu karşılaştır. İlerlemesi imkânsız tohumu düzelt, sessizce başka tohum seçme.
9. Her iki modun ekonomisini kampanya yıldızlarından önce tamamla. Teslimde kıyı ve iç kesimin kazanan ağlarını, Sonsuz Ağ tohumlarını, ulaşılan haftayı, kayıt boyutunu ve dar ekrandaki oynanabilirliği raporla. İki modu sadece açıp kapatmak yeterli değil.

## 5 · Haritada anlaşılan sonuç

- Seçilen hattın akış yönü, gövdedeki yığılma, ayrılan kollar ve alıcı şehir aynı anda okunabilsin. Yeni oyuncu bir bakışta “hangi şehir bekliyor, nerede tıkandı, neyi değiştirebilirim” sorularını cevaplayabilsin. Renk yanında şekil, doluluk ve hareket kullan.
- Üretim bandından çıkış, kavşakta yön değiştirme, vapura yükleme, karşı iskele, depoya giriş ve terminalden çıkışta aynı kutunun devamı hissedilsin. Aynı kargoyu iki dalda çizme. Takvim ilerlediğinde, hız değiştiğinde ve duraklatınca kutular kaybolmasın. Birden çok gerçek inşaatı yaklaşık 70 ms arayla başlat. Görsel gecikme simülasyon sonucunu değiştirmesin.
- Uzak bina düzeltmesini koru. İlk hat öncesinde merkez hakkı olmayan bir bölümde boş kareye dokunulduğunda aktif fabrikaların hiçbiri tepki vermesin. Açık bir şehir kartı yenilenirken supply.feeding döngüsünün diğer binaları yeniden oynatmadığını denetle. Yardımı oyuncu istediğinde ilişkili hattı sakin biçimde göster.
- Kartta tek durum, tek öneri, gerçek bedel. “Bursa bekliyor · Ana yol dolu” gibi kısa metin kullan. Yatırımın etkisini göstermek için mevcut tahmin ile gerçekleşen sonucu ayır. Köprü, geçit, aktarma ve araştırmayı oyuncunun görmediği sayısal bonuslarla anlatma.
- Son dalga öncesi hedefi göster. Kayıpta ilk kırılan bağlantıyı göster ve oyuncuya tekrar deneme fırsatı ver. Kazanırken güncel yıldızlar, tek başarmış olduğu şey, sonraki açık rota. Önceki uzun metin listesini geri getirme. 32 sonunda bölüm ve kampanya bitişlerini üst üste bindirme.
- Codex’in İskele kaydını ve İlk Sefer müziğini koru. Yeni yerleştirmelerde mevcut uygun sesleri kullan. Aynı kareye dokununca menü ve bina sesi üst üste çalmasın. Kıyı, karasal harita, gece, menüden çıkış, sessiz kayıt, %0 ve %100, sekme değişimi ve ayarları yeniden yüklemeyi kontrol et. Ses kaynağını sıfırdan yeniden üretme.

## 6 · En son yıldızlar ve ekonomi

Tüm mekanikler ve haritalar çalışmadan dengeyi dondurma. Önce eski çözümleri, sonra yeni çözümleri gerçek komutlarla oyna. Son fiyat değişikliğinden sonra ölçümü yenile.

1. 32 satırlık kısa tablo teslim et. Bölüm, eski ve yeni ★★ / ★★★ sınırı, kazanan ağ maliyeti, farklı ikinci yol, ilk sorun, toparlanma payı, değişiklik gerekçesi. Sadece bulunan çözümü yaz, kanıtlanmamış optimum iddiası yok.
2. Her haritada erişilebilir bir ★★★ çözümü zorunlu. 07, 08, 20, 23, 24, 28, 32 ve yeni sistemin zorunlu olduğu haritalarda iki gerçekten farklı strateji göster. Aynı ağın ters sırada çizilmesi ikinci çözüm sayılmaz. 20 ve 23’te gerekiyorsa dalga veya araziyi değiştir.
3. ★ bölümün ana hedefi, ★★ verimli plan, ★★★ ustalık. Gerçek kuralı ve mevcut özel hedefleri koru. Bir kredi sınır altı, eşit ve üstü için sonuç ekranı, bölüm kartı, rekor ve kayıt tutarlı olsun. Bir yıldız oyuncusu yeni sistemi öğrenebilsin. Üç yıldız için milisaniye hassasiyetinde tıklama gerekmesin.
4. Kavşak, terminal, araştırma, depo, yol ve geliştirme giderlerini aynı hesaba kat. Ortak kesim bir kez. Satış, taşıma ve parçalama geçmiş en yüksek harcamayı azaltmasın. Gerçek geri alma önceki durumu getirsin. Kayıt yükleme ve ücretsiz ödül kopya kredi vermesin.
5. Basit doğrudan ağ bütün geç haritaları üç yıldızla bitiriyorsa önce tasarımı düzelt. Herkese aynı oranda fiyat artışı yapma. Depo her karşılaştırmayı kazanıyorsa süreklilik ve dalgalanma farkını güçlendir. Önceki sürümün yıldızlarını taşıma. Yeni nesilde daha kötü bir deneme en iyi sonucu düşürmesin. Yeni deneme yeni kuralla değerlendirilsin.

## 7 · Yayın kapısı

- Küçük çalışmalarda yalnız değişen kuralın testini çalıştır. Son adayda tüm paketi doğrula. Testleri silme veya yeni davranışı doğrulamadan beklentileri gevşetme. Hata bulunca düzelt ve ilgili senaryoyu yeniden çalıştır.
- Simülasyon için ortak kesim kapasitesi, iki yönlü kesme, aynı hatta dönüş, dolu depo, farklı renk, terminal rezervi, gelenin aynı tur iletilmemesi, araştırma, öncelik, iptal, silme, geri al, kayıt ve tekrar yükleme. Tur başı stok + üretim = tur sonu stok + gerçek tüketim. Özel kayıplar varsa ayrı say. Önizleme dünyayı değiştirmesin.
- Mevcut 32 bölüm, sözler, 24/28/32 vardiyaları, Sonsuz Ağ, Üç Mevsim ve 1.5.23 kayıtlarını kapsa. 06, 09, 12, 16, 17, 20, 23, 25, 28 ve 32’de küçük ekran tarayıcıyla gerçek dokunuş, tekrar deneme ve görsel kontrol. En az bir akışta ses, hareket azaltma, yakınlaştırma ve geri al birlikte. Telefon bağlıysa HTML ile kısa gerçek cihaz kontrolü. APK yok.
- Kayıt girişlerinde sahte kimlik, bozuk döngü, negatif ücret, harita dışı konum ve geçersiz sürümü kontrol et. Hata halinde sağlam yeni kaydı ve yeni oyuna erişimi koru. Yeni harici servis ekleme.
- Beş sürüm notu, Hakkında, yardım, sürüm kimliği ve çevrimdışı tek HTML aynı sürümde olsun. pnpm check, boyut kontrolü ve ağ kapalı HTML açılışı başarılı olmalı. develop üzerinde son commit için tüm GitHub Check işleri yeşil olmadan main veya etiket gönderme. Sorun varsa düzelt ve son adayı tekrar doğrula.
- Aynı yeşil commit ile main ve v1.5.24. Pages dağıtımı sonunda canlı sürüm, kayıt devamı, ilk hat ve en az bir yeni kavşak akışını doğrula. Canlı hata varsa yayın başarılı deme. Özel dosya, ZIP, ham ses, günlük veya test ekran görüntüsü gönderme.
- README_AI içinde son iki devir kalsın. Eski paketi arşivle. Sonuçta ne değişti, hangi mekanik nerede işe yaradı, hangi iki çözüm kanıtlandı, hangi test koşulmadı ve canlı commit açıkça yazılsın. Oyuncu testi olmadan rakipleri geçtiğimizi söyleme.
