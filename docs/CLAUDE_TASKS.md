# Claude · 0.1.4 devri ve 200 iş

**0.1.4 yayımlandı, 185 iş bitti.** Açık kalan 15 iş: 047, 048, 113, 171, 172, 175 ve 181–189. Her grubun başında kısa sonuç var. Yeni paketi yazarken yalnız açık işleri devret.

## A · Önce yarım kalan 0.1.4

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

## B · 08’de çizimin harita dışına çıkması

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

## C · 08’de Yasemin ve Poyraz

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

## D · 03’te denemeden vazgeçme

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

## E · Test telefonunda dokunma tanısı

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

## F · Son düzeltmelerin kabulü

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

## G · 0.1.4’ü güvenle yayımla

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

## H · 01’de kasaba hissi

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

## I · 03’te görünür büyüme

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

## J · 08’de merkez kurma özgürlüğü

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

## K · Yıldızlar ve sonuç ekranı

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

## L · Altın ve gelir geri bildirimi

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

## M · 04’te ikinci fabrika konumu, yerel deney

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

## N · 02 ve 05’in bölüm kimliği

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

## O · 06 ve 07’de coğrafya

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

## P · Zorluk ve strateji kanıtı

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

## Q · Bölüm ritmi ve keşif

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

## R · Fiziksel cihaz ve erişilebilirlik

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

## S · Bağımsız oyuncu varsa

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

## T · Son karar ve ortak devir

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
