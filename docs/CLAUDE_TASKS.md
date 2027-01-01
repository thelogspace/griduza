# Griduza 1.5.26 · Yaşayan Şehirler

**Sıra Claude’da.** Kullanıcı paketi onayladı ve oynanış ile Türkçe şikâyetlerini özellikle bildirdi. [Güncel devir](README_AI.md) ve [kampanya ölçümleri](STRATEJI_32.md) ile başla. Ayrı çalışma ağacındaysan yerel değişiklikleri koruyarak origin/develop ile eşitle. 743a750 düzeltmeleri tabanda olmalı. Bu belge uygulanacak pakettir. Ara onay bekleme. Oynanabilir HTML, kod, bölüm verisi, Türkçe, test ve yayın birlikte teslim edilecek.

## 1 · Öncelik ve çalışma sırası

1. İlk iş 1.5.25 sürümünde 01, 12, 18, 26, 29 ve 32’yi kaydet. Aynı kamera, ekran boyutu, tur ve ağ ile önce/sonra karşılaştır. Geçen pakette önce görüntüleri eksik kaldı. Ayrı test profilinde eski 18 ve 30 yarım kayıtlarını, 32 sonucunu, bir Sonsuz Ağ haftasını ve mevsim seçimini sakla. Özel kayıtları Git’e koyma.
2. İlk oynanabilir örneği 12’de tamamla. İsimler, yön okları, yol düzenleme, şehir durumu, yatırım kartı, dokunma tepkisi ve gece ışığı beraber çalışsın. Sonra 18 iskele ve 26 araştırma üzerinden diğer sahnelere yay. Dil ve oynanış hatalarını son cilaya erteleme.
3. Öncelik sırası yanlış bilgi veya kayıp, kontrol sürtünmesi, karar kalitesi, mimari ve animasyon, son denge. Bir özellik çalışmıyorsa kanıtıyla düzelt. Sadece rapor veya görsel taslak bırakma. Zorunlu kapsamda engel kalırsa eksik sürümü yayımlama.
4. Yeni sıfırlama yok. griduza.2 kayıtları, ayarlar, sözler, açık bölgeler, yıldızlar, yarım koşular ve rekorlar korunacak. Dalga değişen haritada sürümü ilerlet, was ve tests/unit/former.json verisini güncelle. Eski koşu kendi dalgasıyla biter. İlk sıfırlama duyurusunu yeniden gösterme.

## 2 · Türkçe ve anlaşılabilirlik · yayın koşulu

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

## 3 · Oynanış ve kontrol · yayın koşulu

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

## 4 · Yaşayan şehirler ve animasyon

- Bina formunu gerçek talep ve bölgeyle eşleştir. 1 pakette küçük yerleşim, 2’de apartman, 3’te mahalle, 4’te iş merkezi, 5’te yüksek yapı, 6 ve üstünde metropol. Ortak parçaları farklı düzenle. 1–2 ve 4–6 farkı rakam kapalıyken de seçilsin. Her tur bina yeniden kurulmasın. Kalıcı büyüme ile kısa talep düşüşünü ayır.
- Akdeniz kıyısı, dağ kasabası, sanayi, modern merkez, eski mahalle ve limanda ayırt edilebilen çatı, cephe, siluet ve çevre kullan. Bir renk değişimiyle yetinme. Bina alanı ve tıklama sınırı uyuşsun. Arka yoldaki paket, etiket ve köprü görünür kalsın.
- Büyümede kısa iskele, sırayla katlar, son ışık. Fabrikada çalışan bant, üretimle değişen hareket, merkezde kapı sayısı, depoda gerçek doluluk, terminalde peron, araştırmada etkin seçimi gösteren iki ayrı işaret. Gelecek bina siluetinde yükleme, duman, pencere veya yanlış açılış animasyonu olmasın.
- Aynı olayda birkaç yapı değişirse yaklaşık 60–90 ms arayla hareket etsin. Toplam gecikmeyi sınırla. Duraklatma, hız değiştirme ve geri alma eski efektleri yeniden başlatmasın. Hareket azaltıldığında sabit işaret ve kısa renk değişimi yeterli olsun.
- Üretim → bant → ortak yol → kavşak → vapur → iskele → depo → terminal → şehir akışını 1× ve 2× incele. Tek bir paketi aynı anda iki yerde çizme. Kutu yüklenirken görünür şekilde gemiye otursun, vardığında iskeleye geçsin. Simülasyon sonucu ile görüntü tutarlı kalsın. Birden fazla paket kısa aralıklarla çıksın.
- Su kara seviyesinden alçak kalsın. Kıyıda hafif yansıma, aralıklı köpük ve gece lambaları. Gece kenar çimleri, uzak zemin, gökyüzü ve su aynı ışıkta olsun. Ağacı, dalgayı ve fabrikayı aynı ritimde sallama. Parsel ve risk işaretleri dekorun önünde olsun.
- Gerçek kredi kazanıldığında kaynağından sayaca kısa altın hareketi. Normal kampanya teslimatına olmayan para ekleme. Birikmiş ödülleri grupla. Toparlanan şehirde kısa memnuniyet, son yıldızda kısa kutlama. Aynı paket ikinci kez ses veya ödül üretmesin.
- Codex’in İskele ve İlk Sefer seslerini koru. İlk dokunuş müziği, sessiz açılış, ayarlarda müziğin devamı, oyun içinden ayarlarda müziğin başlamaması, kara-deniz ayrımı ve boştaki sekmeyi doğrula. Yeni ses gerekiyorsa Codex’e not bırak.

## 5 · 32 bölüm, ekonomi ve strateji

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

## 6 · Üç Mevsim ve Sonsuz Ağ

- İlkbahar sonunda aynı kayıtla hem kıyıyı hem iç kesimi oyna. Yazda değişecek kentleri haritada göster. Sonbaharda üretim kaynağı ve yoğunluğun değiştiği yer anlaşılır olsun. Renk, yaprak, ışık ve ortam bölgeyi desteklesin. İlkbahar ağındaki yatırımlar kaybolmasın. Tek seferlik bütçeyi iki kez verme.
- İki sonucu aynı ölçekli ağ görünümüyle karşılaştır. Seçilen iki yolun farkını bir ana sonuç ve isteğe bağlı detaylarla göster. “Diğer yolu dene” ilkbahar seçim noktasına dönsün. Kıyı 72/92 ve iç kesim 64/96 kredi örneklerini kontrol et. Her mevsim başında kayıt yenile.
- Sonsuz Ağ tohumları 25 ova, 30 kıyı, 35 dağ. 10. sakin haftayı, 22 sonrası yavaş büyümeyi, 30. haftada devam seçimini, eski 30 haftalık rekor ve devam toplamı ayrımını koru. 31, 40, 60 ve en az bir 100. hafta koşusunda kayıt yeniden açılışını, aynı talepleri ve büyüyen haritada dokunma rahatlığını ölç.
- Ova ve dağda terminalin ne zaman yararlı olduğunu aynı bütçede terminal, kavşak ve bağımsız hatla kıyasla. Çıkışı olmayan rengi, kendi ihtiyacını karşılayamayan şehri ve henüz açılmayan alıcıyı uygun yatırım gibi sunma. Uygun fırsat yoksa araştırma veya yol öner. Etkisiz yatırımı mecbur kılma.
- İleri haftada görüş dışındaki şehirler, iki renkli ağ, büyüyen binalar ve yoğun etiketleri incele. Oyuncunun bakmadığı her yere bildirim yığma. Sonucun nedenini bir şehir ve bir hatla göster. Yeniden başlatınca önceki uzatılmış takvim taşınmasın.

## 7 · Ekspres hat kararı

Yalnız yerel fizibilite ve karşılaştırma onaylı. Bu sürümde doğrudan yayımlama. Mevcut sistemde daha kısa hat otomatik olarak daha az tur sürmüyor. “İki kat hızlı” gibi gerçeğe aykırı bir satış vaadi kullanma.

- Bir örnek üzerinde belirli süre tek hedefe ayrılmış gönderim hakkı dene. 18, 22 ve 30’dan en az ikisinde aynı bütçeli öncelik, genişletme ve depo ile kıyasla. Diğer şehre maliyeti, kurtarılan paket ve ilave dokunuşları ölç. Ek para birimi, yeni fizik motoru ve kalıcı kayıt alanı yok.
- Mevcut öncelik ayarı aynı sonucu veriyorsa deneyi kapat. Farklı strateji doğuyorsa iki örnek, sakınca ve uygulama maliyetini Codex’e bırak. Deneysel kodu üretim paketine katma.

## 8 · Teslim ve yayın kapısı

- Ortak çizim parçalarını ve mevcut hesaplama yollarını kullan. Yalnız gerek duyulan kodu ayır. Yeni bağımlılık, genel animasyon sistemi, çeviri motoru ve başka simülatör kurma. Başlangıç JS 711.044 / 720.000 bayt, gzip 242.945 / 250.000. Bütçeyi yükseltme. Harita başına ortak parçaları tekrar kullan. 100. haftada ve finalde üçgen, çizim ve kare sürelerini önceki sürümle kıyasla.
- Dar kontrolleri değişen akışta çalıştır. Son adayda pnpm check, tek HTML çevrimdışı, küçük ekran, kayıt devamı, ilk açılış, ses ve hareketsiz görünüm. Chrome ve izinli gerçek cihaz varsa yalnız HTML. APK üretme. Denenmeyenleri açıkça yaz. Gerçek kişi yoksa oyuncu testi yapılmış gibi anlatma.
- 12, 18, 26, 29, 32 için aynı açıdan önce/sonra görüntülerini ve kısa karşılaştırmayı yerelde sakla. Araştırma, yoldan dal çıkarma ve hat değiştirme için birer oynanabilir doğrulama. Taşan yazı, yanlış yatırım tahmini, ulaşılamayan üç yıldız, bozuk kayıt ve görünmeyen düğme yayın engelidir.
- Hakkında ve son beş sürüm notunu güncelle. Kod, etiket ve HTML tek sürüm 1.5.26. Kendi dosyalarını develop’a gönder. Son commit’in bütün GitHub Check işleri yeşil olunca aynı commit ile main ve v1.5.26. Pages bitince canlı sürüm, eski kayıt devamı, ilk teslimat, yeni şehir görünümü ve 32 yıldız hesabını doğrula. Hata varsa düzelt, başarısız kontrolü geçilmiş sayma.
- Tamamlanan paketi arşivle. README_AI içinde son iki devir kalsın. Son rapora ölçülmüş farkları, test sonuçlarını, kalan riskleri ve ekspres hat kararını yaz. Yedekler, özel belgeler, ekran görüntüleri, günlükler ve ham ses Git’e girmez.
