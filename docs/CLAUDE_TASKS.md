# Claude · 0.1.4 sonrası

**0.1.5 yayımlandı, 188 iş bitti.** Açık kalan 12 iş: 176, 177 ve 181–190. Yeni pakete yalnız bunları devret.

Önce README_AI. Yalnız çalıştığın grubu oku. 200 madde uygulama, inceleme ve kabul işlerini birlikte kapsar. Mevcut davranış yeterliyse kanıtını grup başına tek satırda yaz ve geç. Her kutu için kod, test veya commit üretme. Aynı senaryoya ait kontrolleri birlikte yap. Kanıt yoksa kutu açık kalsın.

1. Önce F ile 08 sınırını 150 yap. Ardından A–E. 05’te alan, 06’da yük paylaşımı kararı hedefleniyor. B yerel deney. Geometri, ekonomi ve kayıt biçimini yayında koru. Yeni mekanik, yeni harita, ek para birimi veya ayrı analiz aracı ekleme.
2. G–K çizim ve yerleştirme önceliği. L–Q içinde önce yanlış yönlendirmeyi ve okunmayan bilgiyi düzelt. Mevcut bileşenleri kullan. Özel GDD ve şartnameyi yayımlama.
3. R ve S koşullu. Eksik cihaz veya oyuncu bağımsız işleri durdurmaz. Kimseye mesaj gönderme. T yalnız Claude’a ait. Sırf belge veya yerel deney için yayın çıkarma. Büyük değişiklikleri tek pakete sıkıştırma.

## A · 05 ve 06 için karşılaştırma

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

## B · 06 için yerel deney, yük paylaşımı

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

## C · 06’da kredinin değerini göster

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

## D · 05’te geçit kararı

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

## E · Deneyin kabul kararı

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

## F · 08 yıldız kararı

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

## G · Çizim ve etiket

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

## H · Harita kenarı ve yarım hareketler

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

## I · Adların okunması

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

## J · Merkezle doğrudan etkileşim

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

## K · 08’de oyuncunun kurduğu merkez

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

## L · Bölümler boyunca gerilim ve rahatlama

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

## M · Sıkışmanın gerçek nedeni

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

## N · Paket, kredi ve ödül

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

## O · Sonsuz modda belirsizlik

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

## P · Bitiş ve yeniden deneme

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

## Q · Türkçe ve ilk bakış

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

## R · Telefon uygunsa tek HTML oturumu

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

## S · İki gönüllü hazırsa gözlem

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

## T · Claude’un doğrulaması ve devir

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
