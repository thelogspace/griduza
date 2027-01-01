# Griduza 1.5.23 · Yaşayan Kıyılar ve Büyük Ağ

**Sıra Claude’da.** Kullanıcı bu paketin tamamının uygulanmasını istiyor. Oyun temeli 1.5.22, e39c9bc. [Güncel devir](README_AI.md) ve [32 bölümün tasarım planı](STRATEJI_32.md) birlikte geçerli. Aşağıdaki gruplar tek teslimin parçaları. İlk oynanabilir örneği yaptıktan sonra durma. Gerçek bir engelde o değişikliği ayır, diğer gruplara devam et. Sonunda oynanabilir HTML, doğrulanmış yayın, yerel karşılaştırma görüntüleri ve dürüst devir bırak.

## Teslimin oyuncuya vereceği dört cevap

1. **İlk kez açtım.** Birinci dakikada küçük, çalışan bir kasaba görüyorum. Yükün nasıl çıktığını, neden beklediğini ve teslimatı okuyabiliyorum. Beşinci bölümde yardım almadan rota kurabiliyorum.
2. **Ağım iyi çalışıyordu.** İsteğin nereye kayacağını ve müdahale etmezsem ne olacağını önceden görebiliyorum. Hata yaptığımda gerçek bir kurtarma fırsatım var.
3. **İleri bölüme geldim.** İlk çizdiğim ağ değerini koruyor ama her şeyi çözmüyor. Bir şehri beslerken diğerini korumak, suyu geçmek, stok ve kapasite arasında karar vermek gerekiyor.
4. **Başardım.** Son teslimatı görüyorum. Hangi yatırımımın fark yarattığını ve bir daha oynarsam neyi farklı deneyebileceğimi biliyorum. Kazanma ekranı yenilgi gibi görünmüyor.

## Uygulama sırası ve kalite sınırı

- Önce A ve B’nin pilotlarını, sonra C’yi uygula. D1’de vardiya dengesini ve E’de okunabilirliği doğrula. Kalan kampanya haritalarını, ikinci vardiyayı ve Sonsuz Ağ iyileştirmelerini tamamla. D3 yalnız yerel davranış deneyi. G’nin kontrollerini ilgili işler biterken yap.
- Aynı anda tek karar ve tek görsel neden göster. Ekonomiyi, kamera kontrollerini ve kayıt uyumunu bozan bir görsel değişikliği düzeltmeden yayımlama. Her bölümde yeni dekor veya yeni düğme zorunlu değil. Ortak iyileştirme gerçekten işe yarıyorsa paylaş.
- Çakışan önerilerde kullanıcı kararları, kayıtların korunması ve mevcut geçerli çözümler önce gelir. Sonra erken kayıpların giderilmesi, normal kampanyadaki karar derinliği, su ve bina kalitesi gelir. İsteğe bağlı deneyler, yerel hatıra görseli ve ilave dekor bunların önüne geçmesin. Sırf listeyi tamamlamak için ana oyuna zayıf mekanik koyma.
- İlerlemeyi yerel rapor dizininde tek kısa kontrol listesiyle takip edebilirsin. Bağlam yenilenirse biten grupları tekrar uygulama. Geriye iş kaldığında açıkça belirt.

## 0 · Önce gerçek temeli sabitle

- `git status -sb`, çalıştığın commit, `package.json`, aktif görev dosyaları ve yayındaki sürümü karşılaştır. Çalışma kopyası eski ise değişiklikleri ezmeden güncel temel kullan. AGENTS.md, CLAUDE.md, önceki yerel devirler ve kullanıcı dosyalarını koru. Git’e özel tasarım belgeleri, yerel rapor, geçici araç ve kullanıcı verisi gönderme.
- 1.5.22, 28’de vardiya, 27 ve 28’de zorluk revizyonu, iskele cepleri, vinç, yardım işareti, yön okları ve kart koruması getirdi. Son yayın 04’te sırayla beslenen şehir adlarının yanıp sönmesini ve 08’de yanlış solan hedefleri düzeltti. Eski kırmızı adayı başlangıç alma. Aynı özellikleri yeniden yazma.
- Mevcut yaklaşımı koru. `src/game.js` kuralları, `src/levels/*.json` bölüm verisini, `src/shift.js` vardiyayı, `src/timed.js` ile `src/inspection.js` prova ve önerileri yönetiyor. Önce gerçek kodu doğrula. Yeni genel görev, fizik, kayıt, olay veya çizim motoru kurma. Yeni bağımlılık, APK, reklam, zorunlu günlük giriş ve sunucu yok.
- Temelde JS 696.096 / 720.000 bayt, gzip 235.216 / 250.000. Yaklaşık 23.900 bayt JS alanı var. Ortak hesapları birleştir, kopya talimat ve kullanılmayan sunumu azalt. Yeni bölümlere özel dalları her yere dağıtma. Bütçeyi yükseltme. Açıklamaları silerek veya değişken adlarını okunmaz yaparak yer kazanma.
- Önce yerel karşılaştırma kaydı oluştur. 01 ilk teslimat, 05 göl, 17 kıyı, 25 ilk baskı, 26 gece, 28 vardiya sonu ve 32 final. Önceki görüntü varsa aynı sürüm, kamera, tur ve boyutla uyumlu olanı kullan. Ölçümü oyuncu verisi gibi sunma.

### Bulgular ve kararlar

| Gözlem                                                                                                                             | Bu paketteki karşılığı                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 25’te en ucuz tek hat sonrası ilk duruş 0,8 sn, kayıp toplam 1,6 sn. 32’de 2 ve 4 sn. Duraklamalar hariç.                          | Yarım kasayı beklemeden hazırlık ve gerçekten kurtarılabilir ilk baskı                                                           |
| 25’te tam akış 14,4 sn, 32’de 23 sn. 32’yi ucuz hat yaklaşımı 96 krediyle ★★★ bitiriyor.                                           | Normal kampanyada da yeni kararlar. Yalnız isteğe bağlı vardiya eklemek yetmiyor.                                                |
| 27 ve 28’de ucuz ağ artık kaybediyor. 25–28’in tamamında aynı basit strateji kaybetti.                                             | Dört bölüm üst üste zorluk duvarı yaratma. 25’te güvenli öğretim, 27–28’de bilinçli tercih                                       |
| 28 uzun vardiya toplam 250 tur, 1× akış 50 sn. Kayıtlı kapı çözümü 120 kredi ve 67 eksik, depo 122 ve 78, raf 104 ve 78. Sınır 81. | 1.5.22 test rotalarıyla yeniden ölçüldü. Önceki 58/66/66 sayıları bu rotaların sonucu değil. Başka çözüm bulursan yolunu da yaz. |
| Kapı rotası 4. dalgada 15 tur geç kalabiliyor. Depo ve raf 2. veya 4. dalgada yalnız 4 tur gecikmeyi kaldırıyor.                   | Duruşta karar açık olsun. Başlatıldıktan sonra makul bir düzeltme fırsatı ölçülsün.                                              |
| Vardiya kazanımında iki sağlam, sekiz kırmızı kasa ve büyük negatif sayılar var.                                                   | Başarıyı ve yatırımı öne çıkar, kayıp dökümünü ayrıntıya taşı.                                                                   |

## A · Ani bitişi ve boşa beklemeyi aynı anda çöz

1. İlk olarak 25 ve 32’de kaybı yeniden üret. En ucuz etkin fabrika–şehir hattı, 25’te Kawasaki–Tokyo ve 32’de Gebze–İstanbul. Başlangıç, ilk uyarı, yarım kasa duruşu, son kurtarılabilir hamle ve bitiş turunu kaydet. Oyuncu beklemesi ile simülasyonu ayır. Tamamlanan kayıttan son tura dönmeyi de ayrı kontrol et.
2. İlk çalıştırmada bir şehir tamamen bağlantısızsa henüz çizim sırasında boş bağlantı ağzı ve şehir nazikçe eşleşsin. Devam etmek serbest kalsın. Sorun bir vapur seferi veya mevcut stokla kendiliğinden düzelecekse alarm verme.
3. Başlangıç talebini ve yeni şehrin gelişini kademelendir. Süreli kampanyada tek hat kurabilmiş bir oyuncunun ilk hatası daha haritayı okuyamadan bitişe dönüşmesin. Pilot 25 ve 32’de ilk 15 saniyede ne olduğunu görme ve mümkünse düzeltme alanı hedefle. Sıfır üretimle bilerek bekleyen oyuncuya sınırsız koruma verme.
4. Mevcut duruşu, kurtuluş mümkünken kullan. Uyarı anından aynı durumu iki kez çalıştır. İlkinde müdahale etme, diğerinde o anda erişilebilir gerçek bir hat, ücretsiz öncelik, taşıma veya yatırım kullan. İkinci koşu toparlanamıyorsa yalnız bildirimi erkene çekmek yetmez. Aşama verisini düzelt. Kredi yetmeyen çözüm öne çıkmasın.
5. Kalan kayıp hakkı tüm aşamaların toplam talebine bağlı. İlave turların kasaları aşırı ucuzlatmadığını doğrula. Sabit bir açıkta çok uzun süre kazanılamayacak ağ izletme. Sonuç kesinleştiğinde oyun dürüstçe bitsin. Görsel gecikme ve simülasyon sonucu birbirine karışmasın.
6. Bir kararın etkisi anlaşılınca kısa sakin akış ver. Sonraki şehir, değişen kaynak veya yatırım fırsatı yeni bir problem sunsun. Oyuncuya aynı ağı tekrar tekrar kurdurma. Zaten hazırlanmış bir ağ ödül olarak bir dalgayı kendi kendine geçebilsin.
7. 1× ve 2× seçeneklerini koru. Küresel tur süresini değiştirme. 2× hızda son birkaç turun tek karede bütün uyarıları atlamasını önle. Duraklamada talep, kutu, animasyon ve kredi sayacı aynı durumu göstersin.

## B · 32 bölüm, sekiz strateji basamağı

[STRATEJI_32.md](STRATEJI_32.md) içindeki bölüm satırları bu paketin uygulama kapsamı. Önce 01–05, 09, 25, 28 ve 32’yi oynanabilir hale getir. Sonra kalan haritaları aşağıdaki sırayla tamamla. Pilot, bütün paketin bitişi değildir. 32 satırlık yerel sonuç çizelgesi bırak. Her satırda bölümün özgün kararı, yapılan değişiklik veya korunma gerekçesi, önce/sonra tur sayısı, maliyet ve bilinen ★★★ çözümü yer alsın.

### B1 · 01–05 uygulamalı eğitim

- 01’de ilk hareketi fabrikadan gerçek hedefe göster. Merkez üzerinden giden iki adımlı rota ile doğrudan sürüklemenin ikisi de destekleniyorsa yardımı oyuncunun fiilen seçtiği yola uyarla. İlk hattı kurduktan sonra merkez dolarsa çıkış kapısı işaret versin. İkinci hattı 6 saniye sonra veya uygulamadan geri dönünce çizen oyuncu da ilk paketi görsün.
- 02’de çizim sırasında maliyet, aynı harcamalı iki rotada gelecekte boş kalan yer ve geri alma. Yanlış tercih tek dokunuşta düzeltilebilsin. 03’te iki farklı şehir siluetinin ihtiyaç farkı ilk bakışta anlaşılsın. İkinci beslemenin neden gerekli olduğu teslimatta görülsün. 02–03’ün rahatlatılmış geçişini geri alma.
- 04’te yalnız ilgili şehrin girişleri ve asıl sıkışan kaynak belirginleşsin. İki şehre dönüşümlü gelen yükte işaretler zıplamasın. 05’te yardım isteğe bağlı. İlk kez oyuncu göl çevresinde bağımsız bir karar alsın.
- İlk beş bölümde başarısızlık sonrası aynı öğreticiyi zorla oynatma. 03’ten doğrudan 09’a, 11 açılınca 17’ye geçebilen oyuncu için eksik hareketi gerektiği yerde göster. Erken açılışı veya ana menüyü değiştirme.

### B2 · 06–16 ekonomi, rezerv ve coğrafya

- 06’da kapıyı büyütmek veya yükü ikinci merkeze dağıtmak. 07’de satıp yeniden çizmenin net bedeli. 08’de ilk plan, ikinci talep yönü ve final yatırımı. 07 için 134/138, 08 için 144/150 çözüm çiftlerini koru.
- 09’da rezervin dolması ve azalmasını iki belirgin dönemle anlat. 10’da ilk zirvede depoyu tüketmenin ikinciye gerçek etkisi olsun. 11’de ücretsiz öncelik ve ek hat birbirinin anlamlı alternatifi olsun. 12’de akşam hazırlığı, gece açığı ve sabah toparlanması ışıkla uyumlu olsun.
- 13–14’te kısa geçidi şimdi kullanmak ile sonra değerlendirmek arasında coğrafi farkı büyüt. 15’te üretim yönü kaymadan önce birikim veya ikinci kaynak. 16’da iki geçit kararını son dalgada yeniden değerlendir. İlk sekizin ve 13–14’ün farklı hedef mantığını koru.
- 09 ve 19’da alternatif ★★★ için önce gerçek rotalar, ücretsiz öncelik ve zamanlama ara. Sonra 15, 17 ve 20’ye bak. 07’de iki yol zaten var, farklı maliyet ile farklı stratejiyi ayır. İkinci çözüm bulamadığın seviyede bunu açık yaz. Geçiş bütçesini kolayca artırma.

### B3 · 17–24 deniz ve yatırım

- 17’de sürekli köprü ile toplu taşıyan vapur arasındaki fark anlaşılmadan yeni karmaşa ekleme. 18’de son iki seferi iskelede sezdir. Kaçırılacak sevkiyatı anlaşılır biçimde önceden göster.
- 19’da uzun yol ile dar geçit sonraki bağlantıyı etkilesin. 20’de ilk geçiş ücretinin yalnız bir kez ödenmesi ve satılınca geri verilmemesi önizlemede doğru olsun.
- 21’de genişletme ilk anda faydalı olsun. 22’de aynı hamle kaynak sınırına takılabilsin. 23’te birikmiş yük için kapı ile raf karşılaştırılsın. 24’te iki yakanın yükü farklı anlarda yükselsin. Mevcut Beşiktaş ve Üsküdar sözlerini hem sahada hem kayıtta koru.

### B4 · 25–32 uzun ve değişen final

- 25’te Kawasaki’yi yönlendirmeyi sakin bir açılışla öğret. Ana kampanyanın ilerleyen kısmında iki şehrin talebi aynı anda yükselsin. Tokyo ve Yokohama için 68 krediyle iki ters söz sonucu şart. Zamanlama değişirse kayıtlı örnekleri aşama sınırlarından yeniden üret.
- 26’da gecenin ikinci yarısına hazırlık kararı koy. 27’de ücretsiz Jondal önceliği ve ücretli kıyı deposu alternatif kalmalı. 28’de normal görevle vardiya farklı hissettirsin. Milano için 3 talep, Torino artışı ve 27–28’in yayımlanmış sürüm 2 kayıtları korunsun.
- 29’da Agra → Haydarabad → Agra yön değişimini iki ayrı plan anında göster. 30’da iki zirvenin üst üste geldiği noktada Toronto ve Chicago sözleri çalışsın. 31 daha sakin bir hazırlık görevi. Yeni kural yok.
- 32’nin **normal oynanışını** uzat. İstanbul ve Bursa omurgası, Bandırma açılışı, İstanbul yükü, toparlanma, Bursa yükü ve son ortak sevkiyat. STRATEJI_32’deki ayrıntılı evre hedeflerini önce yerelde dene. Başlangıçta kurulan ucuz ağ tüm görevi ★★★ bitirmemeli. Gerçekten iyi öngörülmüş farklı ağların kazanmasına izin ver.
- İki ayrı ★★★ yolunda İstanbul ve Bursa taahhütlerini 96 kredi içinde koru. Balıkesir üretimini 4’ten 3’e tek başına indirme. Önceki ölçümde Bursa üç paket eksik kalıyordu. Son dalgadaki kararı önceki aşamada duyur. Kayıp hakkını yeni talebe göre yeniden hesapla.
- Uzunluk ve kayıt uyumu birlikte sağlanamazsa kanıtı olan normal bölüm iyileştirmesini yayımla. En uzun taslağı ayrı oynanabilir uzman vardiyasına al. Bu durumun gerekçesini ve kalan farkı yaz. Ana kampanyayı eski hâlinde bırakıp yalnız uzman düğmesini tamamlandı sayma.

## C · Yaşayan kıyılar — bu sürümün görsel imzası

### C1 · Suyu araziden ayır

1. 05’in özel gölü, 17’nin köprü ve vapuru, 24’ün iki yakası, 26’nın gece görünümü ve 28’in limanını temel sahne olarak seç. `src/render.js` içindeki `pool`, özel göl, ada dekoru ve `src/ferry.js` içindeki iskele ile gemiyi birlikte incele. Karşılaştırmayı aynı açı ve büyüklükte yap.
2. Su karesini kara yüzeyinden yaklaşık 0,15–0,20 hücre aşağıda görünecek şekilde dene. Bu başlangıç ölçüsünü kameraya göre ayarla. Zemini oluşturan kesintisiz taban suyu örtüyorsa kıyı geometrisini düzelt. Üste yalnız daha koyu mavi çizmek hedefi karşılamaz.
3. Suya komşu kara kenarına ince bir toprak veya kaya yüzü ver. Ortak su iç kenarlarında kara şeridi, ışık sızıntısı, siyah boşluk, üst üste yüzey titreşimi ve her karede tekrarlanan çerçeve olmasın. İç köşe, dış köşe, tek hücre kanal, küçük ada ve tahta dış sınırını ayrı gör.
4. Kıyıya yakın sığ ton, içeride daha tok su kütlesi. Göl daha sakin, boğazda yönlü kısa hareket, açık suda daha seyrek ve geniş parıltı. Bölge paletinden yararlan. Bütün haritalara aynı turkuazı dayatma. Yeni arazi türü veya akış simülasyonu gerekmiyor.
5. İlk uygulamayı 05 ve 17’de gör. Başarılıysa diğer su haritalarına ortak yardımcılarla taşı. Karadaki binaların, rampaların, şehir işaretlerinin ve çizim düzleminin yüksekliğini değiştirme. Görüntü iyileştirmesi rotaya izin veren hücreleri değiştirmemeli.
6. Yeni su kotuna göre yelkenli, vapur gövdesi, güverte, su izi, kıyı köpüğü, köprü ayağı, vinç kancası ve yük aktarma uçlarını aynı referanstan hizala. Köprü yolu kara seviyesinde kalsın. Gemiler havada durmasın, paketler iskele tahtasının içinden geçmesin.
7. Eğik kıyılarda, köprü altlarında ve deniz kenarında parmakla çizilen hattı dene. Tıklanan hücre görsel konumla aynı olmalı. Sahte bir geçit veya çizilebilir izlenimi veren dekor varsa düzelt.

### C2 · Dalga, yakamoz ve atmosfer

- Küçük ve aralıklı yüzey kırılmaları üret. Parıltı doğsun, kısa bir iz boyunca yer değiştirsin, yumuşakça sönsün. Aynı anda her karenin yanıp sönmesini engelle. Her karede rastgele konum üretme. Mevcut çizim döngüsü ve sınırlı sayıda ortak örnek kullan.
- Gece ay ışığını bütün suyu beyaza boyamadan kesik bir yansıma olarak dene. Göl ve deniz parıltıları kargo rengi, hata işareti veya dokunma hedefi gibi görünmesin. Ay başlıkla üst üste gelmesin. Geçiş sırasında kıyı, ağaçlar, tahta dışı çim, arka plan ve pencere ışıkları eşzamanlı ton değiştirsin.
- Boş gemi durağanken hareket izi çıkmasın. Yanaşırken iz sönsün. Hareketli gemide küçük dalga öne, iz arkaya baksın. Seyir sırasında yükün yönü ve sayısı görünür kalsın. Dekoratif tekneler taşıma hattına benzemez.
- Kıyı dışında en çok birkaç çevre hareketi seç. Rüzgârda küçük ağaç tepkisi, üretimde kısa buhar veya seyrek bulut gölgesi. Önce biriyle dene. Oyuncunun dikkatini talep krizinden uzaklaştıran kuş, yoğun parçacık ve gereksiz tekrarları çıkar.
- Durağan sahnede gereksiz çizim başlatma. Arka plana geçince çalışma durmalı. Hareket azaltmada sakin, okunur son kare. Efektleri kısmak gerekiyorsa önce dekoru azalt. Yük, kapı ve aktif rota doğruluğu korunacak.

### C3 · Bölgesel kimlik ve bina mimarisi

- İlk bölge küçük yerleşim, açık üretim yüzü ve çimenlik. İkinci bölgede ambar, raf ve mevsim rengi. Üçüncüde kıyı şeridi, vinç ve taş geçitler. Dördüncüde çok katlı şehirler ve yoğun çalışan aktarma noktaları. Mevcut model parçalarını kullan. Sadece renk değiştirerek dört bölgeyi bitmiş sayma.
- Fabrikaları gerçek işlevine göre ayır. Az üretimde tek çalışan çıkış, yoğun üretimde daha güçlü bant veya ikinci yükleme yüzü, liman bağlantısında farklı yükleme alanı. Motorun vermediği kapıyı kullanılabilir gösterme. Dolu fabrikanın durması anlaşılır olsun.
- Bir, iki ve yüksek talep seviyelerinde şehir siluetlerini uzak ekranda karşılaştır. Önceden büyümüş şehir talep düşünce bir anda küçülmesin. Kalıcı büyüme binada, bugünkü ihtiyaç kapıda görünür olsun. Kısa süreli yoğunluk artışında yeni gökdelen kurma.
- Şehir inşası için basit iskele, yükselen kat ve bitiş detayı. Raf ve kapı kurarken yalnız ilgili parça eklensin. İki veya üç aynı animasyonu kararlı küçük zaman farklarıyla başlat. 70 ms mevcut fark yeterliyse mevcut yolu paylaş. Etkin olmayan hayalet yapılarda çatı, ışık, duman ve animasyon izi kalmasın.
- Üst üste binen etiketler, büyük bina arkasındaki yollar ve hedefe geç sinen vurgu için 08 ve 32’de şehri seçip rota çiz. İlgili hedef okunur, diğer adlar gerektiği kadar soluk. Tam isim kartta ve erişilebilir adda kalsın.

## D · Yeni oynanabilir içerik ve yatırım dengesi

### D1 · 28 Uzun Vardiya’yı olgunlaştır

1. Mevcut testteki kapı, depo ve raf ağlarını aynı komut sırasıyla çalıştır. Kapı 67, depo ve raf 78 eksik. Farklı sonuçta yük, tur, komut ve kullanılan oyun verisini kontrol et. `s.whole` yalnız analiz içindir. Gerçek yenilgi ve duruşla da doğrula.
2. Dördüncü dalgada kapı çözümü 0–15 tur, depo ve raf ikinci ve dördüncü dalgada tek tek 0–4 tur gecikmeyle kazanıyor. Bir dalgayı kaydırırken öbür kararları sabit tut. 1× ve 2× hızda otomatik duruş ile tekrar başlatma sonrasını ayrı değerlendir.
3. 28’in ilk karesinde Korsika’yı gösteren genel “İlk hattını çiz” yardımı, Parma sorusu ve iki gelecek talep rozeti birbiriyle yarışıyor. İleri oyuncuya ilk zorunlu doğru yol hissi verme. Başlangıçta bir plan sorusu, dalgada değişen şehrin simgesi yeterli. Liman başlangıcı ile doğrudan kara çözümü görünür olsun.
4. Parma’nın hedef değiştirmesi gereken dönemde ilk işaret, dalga başlamadan gelsin. Devam düğmesine basınca birden kaybeden kullanıcıya geç olmadan kararını düzeltme fırsatı ver. Desteğin nereye taşınacağını zorunlu okla çözüp verme.
5. Depo örneği raftan 18 kredi daha pahalı ve aynı sayıda eksikle bitiyor. Deponun erken dolması, başka yerde konumlanması veya geç destek taşımasıyla avantaj kazandığı bir ağ ara. Bulunmazsa vardiyadaki bir dalgayı düzenle. Bütün oyunun depo fiyatını tek örneğe göre değiştirme.
6. Her üç çözüm çalışmaya devam etsin. En az iki yöntem farklı ölçüde üstün olsun. Örneğin düşük bütçe ile yüksek tolerans. İlk bağlantıları yaptıktan sonra başka karar almayan ağın, yatırım yapmayan ağın ve birkaç ucuz otomatik bağlantının ne yaptığına bak. Süreyi boş turla doldurma.
7. Uzun vardiya normal 28’den hissedilir derecede kapsamlı kalsın. Mevcut 50 saniye saf akışın yanında yatırım, hareket ve bekleme sürelerini ayrı kaydet. İnsan denemesi yoksa 3–5 dakikanın ölçülmediğini açıkça yaz.
8. Vardiyadan çıkarken yarım vardiyanın kaydedilmediğini ve ana ağın korunduğunu tek kısa cümleyle belirt. Ana kayıt, yıldızlar ve krediler girişten öncekiyle aynı olsun. Eski vardiya rekoruna yeni kural altında kıyas yapıyorsan karşılaştırılabilirliği koru.

### D2 · İkinci vardiya — Boğaz nöbeti

- İlk tercih 24. 32’de ana final taslağının bir kısmı vardiya olarak ayrıldıysa iki yarım çalışma yerine önce onu tamamla. Yeni işleyişi 28’in mevcut yapısı üzerinden kur. Yeni ana menü, yeni harita kimliği, yeni para ve başka bir ilerleme ağacı yok.
- 24’ün karakteri iki yakaya aralıklı destek vermek. İlk dalga köprü ve vapur planı. İkinci dalga bir kıyıda yığılma. Üçüncü dalga denizden gelen yüke hazırlık. Dördüncü dalga ters yönde yoğunluk. Final iki yakanın birlikte beslenmesi. Yerel haritanın gerçek bağlantılarına göre düzenle.
- En az iki strateji. Birinde erken kapasite ve düzenli sefer, diğerinde farklı yol ve geç yatırım. Aynı rota üzerinde yalnız bir kare farkı alternatif sayma. Yatırımsız durağan ağ kazanıyorsa önce talep dizisini düzelt. İki yolu da aynı hamleye zorluyorsa veriyi değiştir.
- `shift.js` içindeki sabit kaynak kimliklerini, şehir takma adlarını, tablo sütunlarını ve galibiyet rozetlerini gözden geçir. Yeni haritada elde edilemeyen yatırım rozetini gösterme. Kapı ya da raf kurulamıyorsa hayali seçenek ekleme. Gerçek yapıların ve geçerli kararların listesini kullan.
- 24’ün Beşiktaş ve Üsküdar sözleri, 28’in ayrı vardiya rekoru, önceki yarım ağlar ve ana kampanya bitişi etkilenmesin. Vardiyaya karttan ve sonuçtan gir. Kaybet, tekrar dene, kazan, geri dön. Başarı yanlış bölüme yazılmasın.

### D3 · Uzmanlaşma deneyi — araştırma merkezi

- Önce yayın kapsamındaki ana işleri bitir. Ardından yalnız yerelde, oyuncunun kurabileceği bir araştırma merkezi için küçük oynanabilir deney bırak. GDD’nin mevcut deney koşullarını uygula. Ürün ağacı, deneyim puanı, gerçek saatli bekleme, kalıcı güç ve yeni para birimi yok.
- Aynı yatırım bütçesini bir merkezde kalıcı kapasiteye yatırmak ile hazırlık döneminde belirli bir çıkışı geçici iyileştirmek arasında seçim dene. Etki için tek mevcut parametre ve gerçek stok kullan. Dağıtım kapasitesi artışı üretim yaratmasın. Yolun yalnız çizim hızını değiştirip ekonomik fayda iddia etme.
- 12, 23, 28 veya benzer uygun üç senaryoda aynı başlangıçla normal yatırım, araştırma seçeneği ve yatırım yapmama karşılaştırması. Birinin üstün, birinin zayıf kaldığı koşulları göster. Her yerde aynı seçenek kazanıyorsa veya mevcut ek kapının başka adıysa fikri reddet.
- Kullanıcı gözlemi ve üç anlamlı kullanım olmadan ana oyuna alma. Deneyi `tmp/Griduza-Arastirma.html` olarak bağımsız, ana kaydı okumayan örnekte bırak. Reddedildiyse nedenini yaz. Önceki tren, sefer merkezi ve atölye deneylerini aynen tekrarlama.

## E · Akıcılık, okunabilirlik ve ödül

### E1 · Koli zincirinde kayıp kare bırakma

- Fabrika çıkışı → bant → iskele → vinç → güverte → karşı iskele → yol → kapı → teslimat. Birer kısmi, tam ve boş seferi ileri, geri ve duraklatılmış karelerde izle. Yükün muhasebesi simülasyonda kalsın. Ara görüntüler için kopya ürün üretme.
- 1, 4 ve 8 koli için özellikle son güverte karesi ile ilk kara karesini karşılaştır. Kısa kıyı yolunda sarı şerit oluşmasın. Sıfır karelik bağlantıda paket kapının içine geçerek bitsin. Yükün kalkışta gerçekten ayrılan miktarını kullan. Aynı stok iki vapura birden çizilmesin.
- Hat silinince hayalet koli, hedef değişince eski ok, aşama değişince sıfırlanan sefer, yeniden yükleyince ikinci kez ödeme ve 2× hızda kapının geç açılması denetlensin. Geçerli davranışı yeniden yazma. Seyir ortasında kayıt ve hız değişikliği önemli.
- Gerçek kredi kazanımında kaynak ile üst sayaç arasında kısa net bağ. Aynı anda çok ödeme tek okunur ödülde birleşsin. Ödemesiz teslimatta altın gösterme. Başlık, kota veya son şehir kapanmasın. Yükseltmeye harcanan tutar ile kazanılan tutar biçim ve yönden ayrışsın.
- Hareket azaltmada bilgi kaybı olmasın. Ses tasarımı Codex’te kalıyor. Mevcut seslerin yükleme/boşaltma, tıklama ve ödülle eşleşmesini denetle. Dinleme varsa hangi olayların çakıştığını not et. Ses duyulmadıysa duyulmuş gibi raporlama. Yeni müzik veya ses varlığı ekleme.

### E2 · Yardım doğru hamleyi oyuncudan almasın

- Başlangıçta yönlendir, 05’ten sonra ipucunu seyrekleştir. Kırmızı neden görünür olsun. İlk eksikte yeşil çözüm her defasında en iyi hareketi seçip oyuncunun kararını ortadan kaldırmasın. Önce neden, isteyince uygun seçenek ve etkisi. Sürekli kaybeden oyuncunun mevcut yardım erişimini kaybetme.
- Yardım işareti dokununca yalnız kartı açar. Seçenek önizlemeyi değiştirir. Ödeme tek açık düğmeye aittir. Hızlı dokunma, kapatıp başka karta geçme, haritayı sürüklerken etikete dokunma, seçili şehrin adından hat geçirme ve Geri al akışı korunur.
- Gerçek zamanlı akış, bölüm sonuna kadar tahmin ve stok farklı şeyler. “Her tur 1,8 geliyor” ortalama ise belirt. “Ek teslimat yok” doğru döneme ait olsun. Hesap bilinmiyorsa kesin sayı verme. Aynı bilgiyi alt panelde ve kartta tekrar etme.
- 320 pikselde metin taşması, düğme kenarında kesik satır, kayan rozet ve soluk hedef olmasın. Şehir kartı olabildiğince yapıya yakın açılsın. Yer yoksa haritanın boş tarafını seç. Panel açılışı map’i sıçratmasın. Kapatınca aynı merkez ve ölçek geri gelsin.
- Bölümler ekranında seçimi değiştirince görünürlük gidip gelmesin. Dört bölge, normal bölüm, Şehir Sözü, yıldız hedefi ve vardiya birbirine karışmasın. Devam et birincil, son açık oyuna doğrudan gider. İlk oynayışta uzman seçenekleri yığma. Hakkında ve son beş sürüm notu korunur.

### E3 · Kazandım mı, kaybettim mi?

1. 28’de iki sağlam kasa ve sekiz çarpıyla biten kapı çözümünü referans al. Kazanımda önce sonuç ve sağlam rezerv görünsün. Başarı simgesi, yatırım ve kalan kasa tek bakışta anlaşılmalı. Kırmızı kayıp tablosu ve beş negatif sütun ayrıntı eyleminde kalsın. Geçmiş bilgiye erişim korunur.
2. Vardiya tablosu yalnız simgeye bağlı olmasın. Dar ekranda dalga seçilince ilgili şehir, alınan karar ve tek etkisi okunabilsin. En iyi sonuçla kıyas yalnız önceki kayıt varsa görünsün. Aynı yatırımın tekrarında ilk defa kazanılmış gibi kutlama yapma.
3. Başarılı bölümde son paketin gerçekten kapıya ulaşmasını izle. Sonra ekranın odağını kupaya taşı. Yıldızlar sırayla, ödüller doğru sayıyla. Hızlı oyuncu geçebilsin. Son dokunuşun aşağıdaki düğmeyi yanlışlıkla etkinleştirmesini engelle.
4. Kayıpta son şehir ve gerçek sebep görünür kalsın. Erken bitişte “zaman bitti” gibi yanlış ifade kullanma. Yarım kasa uyarısı, bitiş nedenini ve kaybeden şehri birbirinden koparma. Tekrar dene ile son sorunu incele ayırt edilsin.
5. Bölge finalinde oyuncunun kendi ağını görebildiği bir kapanış bırak. Uygunsa mevcut görünümü arayüzü sadeleştirilmiş yerel bir ağ hatırasına çevir. Sosyal hesap, paylaşım servisi ve zorunlu dışa aktarma kurma. Fotoğraf işi kayıt ve ekran sürekliliğini riske atıyorsa yalnız temiz “Ağı göster” görünümü yeterli.

## F · Sonsuz Ağ ve tekrar değeri

- Mevcut harita sürümlerinin eski kayıt davranışını denetle. Yeni oyunlarda yavaş büyüme, Sakin Hafta ve eski tekrarlar korunur. 22. haftadan sonraki büyüme kuralını, ortak teslimat rekorunu veya kırmızı eşiği bu paket için değiştirme.
- Gelecek fabrika ve şehir bilgisini aynı kaynaktan üret. Kimliği henüz belirlenmediyse kesin ad verme. Belirlendiyse gerçek adı ve türü kullan. Kurulmamış noktaya dokununca çalışan bina kartı, canlı pencere veya yük görünmesin.
- Haftalık yatırım seçimi sırasında haritadaki en ilgili yeri göster. Yeni merkez, köprü veya kredi seçeneklerinin gerçek faydası varsa aynı kısa dille anlat. Mevcut seçimlerin dağılımını ve tohum davranışını bozma. Aynı başlangıca tekrar dönmek mümkünse mevcut akışı görünür kıl.
- İleri haftada büyük haritayı aynı anda küçük göstermek yerine sorunun olduğu yeri tek hareketle buldur. Elle yapılan pan ve yakınlaştırmayı geri alabilecek bir dönüş bırak. Oyun kendi kendine kamerayı sürüklemesin. Günlük takvim ve sunucu ekleme.

## G · Kontrol, temizlik ve yayın

### Yalnız anlamlı kontroller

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
