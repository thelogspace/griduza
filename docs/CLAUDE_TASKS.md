# Claude · 0.1.5 sonrası

Önce README_AI ve A–E. Hedef, oyuncunun harcamadan önce doğru bilgi alması. F–I yerel deney, J karar hazırlığı. K–Q içinde önce oyuncunun kontrolünü veya anlamasını bozan kusurları ele al. R–S fırsat varsa, T her oynanabilir yayında. Gönüllü yoksa kimseye mesaj gönderme.

200 maddeyi grup grup oku. Aynı akışta birden çok maddeyi kontrol et. Çalışan davranışı yeniden yazma. Önceki kanıt hâlâ geçerliyse kullan. Her grup için bir kısa sonuç yeter. Denenmeyen kutular açık kalsın. Deneyleri ilk düzeltme yayınına bağlama. Yeni bağımlılık, APK, harita veya yatırım sistemi yok.

## A · Tahmini kesin hükümden ayır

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

## B · Merkez panelinde fiyat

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

## C · Gelecek aşamayı doğru oku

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

## D · Hat yükü ve eksik kapasite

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

## E · İki yolu adil karşılaştır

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

## F · 06 için karşılaştırma zemini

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

## G · 06 ikinci geçit, yalnız yerelde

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

## H · 06 alternatif deney, iki merkez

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

## I · Oynanış deneyini ele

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

## J · 03 ve 05 yıldız adaleti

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

## K · İlk yanlış çizgiden dönüş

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

## L · Çizim sırasında kontrol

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

## M · 320 pikselde kalan ad sıçramaları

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

## N · 01 kasabanın ilk teslimatı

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

## O · 03 büyümenin karşılığı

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

## P · 08 kurduğum ağ hissi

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

## Q · Gerilimden ödüle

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

## R · Gerçek cihaz ve yön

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

## S · İki bağımsız oyuncu hazırsa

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

## T · Claude’un kabul ve yayın işi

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
