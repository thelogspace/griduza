# Griduza · 1.1.0 → 1.2.0 · Önce sade menü ve kesintisiz bölüm geçişi

Önce güncel devir ve git durumu. **Durum: üç grup da bitti.** 1.1.10 canlı, 1.1.20 ve 1.2.0 içeriği yerelde oyuncu denemesi bekliyor. Tek yarım madde 02’de addan çizim. Sonuçlar [güncel devirde](README_AI.md). Oyuncu gözlemi bekleyen içeriği yerel HTML’de tut, bağımsız işleri sürdür.

## 1.1.10 · Önce oyuna giriş ve bölüm seçimi

Kullanıcı açılış, bölüm seçimi ve Üç Mevsim’in birbirine karıştığını, bölüm seçince ekranın gidip geldiğini bildirdi. İlk teslimde bu iki sorunu birlikte çöz. Yatırım ve yeni harita işlerinden önce oynanabilir hale getir. Yeni bir giriş penceresi veya zorunlu mod seçimi ekleme.

### Oyuncunun göreceği düzen

- [x] Tek ana ekran kullan. Temiz kayıtta büyük **Oyna**, altında **Bölümler** ve **Diğer modlar**, köşede adı erişilebilir bir ayarlar düğmesi. Oyna ilk haritayı bir dokunuşta başlatsın. İlk hedefi haritada göster. Arka arkaya Oyna ve Başla isteme.
- [x] Kayıt varsa ana eylem **Devam et** olsun. Hemen yanında döneceği bölüm veya mod ve ilerlemesi görünsün. Yarım kalan ağı aynen aç. Bitmiş bölümde sıradaki açık bölümü öner. Son bölüm bitmişse otomatik yeniden başlatma. Devam et hiçbir zaman kayıt silmesin.
- [x] **Bölümler** yalnız kampanyayı göstersin. Sonsuz Ağ kartını buradan çıkar. **Diğer modlar** içinde yalnız **Üç Mevsim** ve **Sonsuz Ağ** olsun. Her kartta tek satırlık amaç, varsa kaldığın yer ve tek eylem. Sonsuz Ağ kilitliyse gerçek açılma koşulunu yaz. Sürekli görünen “yeni” ibaresini kaldır.
- [x] Üç Mevsim’i ilk bölümden, bölüm özetlerinden ve duraklatma listesinden çıkar. Doğrudan `#mevsim` bağlantısı çalışsın. Moddan çıkınca ana menüye dönülsün, mevcut kampanya ve mod kayıtları değişmesin. Son kullanılan modu yalnız gerçekten oynandığında hatırla.
- [x] Oyun içinde **Devam et**, **Bölümler** (yalnız kampanyada), **Yeniden başlat** ve **Ana menü** yeterli. Ayarlar aynı köşede kalsın. Hakkında ve son beş sürüm notuna Ayarlar’dan erişilsin. Yeniden başlat onay istesin. Modlara özgü harita saklama ve tekrar işlevleri ilgili modda erişilebilir kalsın.
- [x] Başlangıç, duraklatma ve sonuç ekranlarında tek baskın eylem olsun. Geri, Escape ve kapatma aynı bağlamı geri getirsin. Kilitli kart, boşluk veya ikinci hızlı dokunuş arkadaki haritaya geçmesin. Açılan menüde oyun zamanı ilerlemesin.

### Bölümler ekranında sıçramayı gider

- [x] İki akışı ayrı ele al. `src/ui.js` içinde `chooseLevel(picked)` tamamlanmış bölüm seçerken `follow` ile pencereyi kapatıp listeyi baştan kuruyor. `modal` kaydırmayı sıfırlıyor. `open` ise farklı bölüm açılırken `location.reload()` çağırıyor. Sadece birini düzeltmek yeterli değil.
- [x] Tamamlanmış karta dokununca aynı liste içinde seçimi vurgula. Alt bölümde ayrılmış sabit alanda **Yeniden oyna** ve kayıt varsa **Ağı incele** göster. Kartlara bakmak kaydı, etkin bölümü ve arka haritayı değiştirmesin. Başlık, pencere yüksekliği, kaydırma ve klavye odağı sıçramasın. Yeni veya yarım bölüm tek dokunuşla açılsın.
- [x] Bölümü gerçekten açarken tarayıcı belgesini yeniden yükleme. Aynı ekranda eski görüntüyü yeni haritanın ilk çizilmiş karesine kadar koru. Boş tuval, beyaz flaş, ana menünün bir an görünmesi veya kamera sıçraması olmasın. Bekleme süresi veya uzun karartmayla sorunu gizleme. Hareket azaltıldığında doğrudan geç.
- [x] Mevcut oyun başlatma ve temizleme kodunu kullan. `src/save.js` içindeki `select` başarıda eski kaydı yazmaya kapatıyor. Yeni etkin kaydı doğru aç. `main.js` içindeki `swap` tek başına bölümle ilgili tüm sabitleri değiştirmiyor. Giriş, kamera, etiketler, rehber, ses ve ilk hedef yeni bölüme ait olsun. Tek çizim döngüsü ve tek dokunma dinleyicisi takımı kalsın. Yeni yönlendirme kütüphanesi kurma.
- [x] Kaydetme başarısızsa önceki ağda kal ve kısa açıklama göster. Sayfa yenileme, iki sekme arasında kayıt koruması, veri sıfırlama ve tarayıcı geri davranışını ayrı tut. Projedeki tüm reload çağrılarını topluca silme. Mod geçişinde de menü veya boş sayfa parlaması olmasın.
- [x] Güncel akışı `docs/MAP.md` içine işle. İlk giriş, duraklatma ve Üç Mevsim testlerini yeni kullanıcı yoluna uyarla. Bir komutla eski testleri atlama veya koruyucu kontrolleri kaldırma.

**Kabul** · Tek kısa tarayıcı senaryosunda 320 px genişlikte temiz başlangıç → Oyna → Bölümler → tamamlanmış iki kart arasında seçim → Ağı incele → geri → başka bölüm → Devam et akışını dene. Seçim sırasında belgenin, listenin ve kaydırma konumunun korunduğunu doğrula. Bölüm açılırken belge değişmemeli. İlk ve son kare yanında geçişin kendisini kısa kayıt veya ardışık karelerle izle. Aynı bölüm değişimini birkaç kez yapıp tek dokunmanın tek ödeme ürettiğini kontrol et. Üç Mevsim ve Sonsuz Ağ’a girip çıkınca doğru kayıt açılmalı. Dikey telefonda ana eylemler kaydırmadan görünmeli.

### Aynı teslimde kalan çizim işleri

- [ ] 02’de fabrikanın adından ve çatısından aynı dönüşlü hattı merkeze çiz. İlk dönüşün kaybolduğu örneği tekrar et. Düz sürüklemeyi ve başka şehir adının üzerinden geçişi bozmadan düzelt. İki başlangıç için yol hücrelerini ve bedeli aynı testte karşılaştır.
- [x] 280 px’te yardım ve ortalama düğmeleri, 320 px’te Duraklat yazısı örtülmesin. Plan düğmesi ve aşama sayacı farklı anlam taşıyorsa kısa ve tutarlı ad ver. İlk bölümde yardım metniyle eşleştir.
- [x] Üç Mevsim’de ilk hattın iki önizlemesinde bedel, kalacak kredi ve geçidin durumu birlikte okunsun. Yeni pencere ekleme. İlkbaharda hangi yazın seçileceğini varsayma. Bir kararın maliyeti sonraki mevsimde değişiyorsa geriye dönük yanlış tasarruf sözü verme.
- [x] Üretim boyutunu ölç. Mevcut 696.697 baytın üstüne yalnız 3.303 bayt kalmıştı. Önce yinelenen veya kullanılmayan kodu kaldır. Shader kesintilerini körlemesine artırma. Sınırı büyütme.

## 1.1.20 · Bir depo gerçekten nerede işe yarıyor?

- [x] Sekiz bölümün her birinde oyuncunun ilk zor kararını ve kolayca tekrarlanabilen çözümü belirle. En çok birbirine benzeyen iki bölüm için farklı çözüm gerektiren yerel birer varyant üret. Ana haritaları ve yıldız sınırlarını koru. Bu denemeler 1.1.10 menü yayınını bekletmesin.

- [x] Yerelde `tmp/yapi-deneyi.html` ve `tmp/aday-09-gece.html` özgün dosyalarını koru. Deneyi ayrı klasörde güncel kaynakla çalıştır. Eski deneyden oyun motorunun tamamını geri taşıma.
- [x] Dalga’da normal depo, depo ve raf, yalnız raf ve yatırım yapmama seçeneklerini aynı başlangıçla karşılaştır. Beklenen yoğun dönem teslimatları sırasıyla 108, 116, 98 ve 90 / 120. Yeni sonuç farklıysa nedenini bul.
- [x] Gece Vardiyası’nda önce yük biriktirme, sonra yoğunluk, dinlenme ve son seçim oynansın. Depo ile ikinci çıkış birbirinden farklı sorun çözsün. Çözümü ekranda verme.
- [x] Üçüncü depo kullanımında iki şehrin farklı zamanda büyümesini kullan. Oyuncu hangi hatta stok tutacağına karar versin. Depo zorunlu olmasın. İkiz Şehirler’de ek kapının üstün olduğu karşı örneği koru.
- [x] İnşaatta uygun kare, etki, bedel, kalan kredi ve çarpı/onay aynı akışta olsun. Depo gerçek yüke göre dolsun. İptal, geri alma ve yeniden yükleme kredi veya paket çoğaltmasın.
- [x] Araştırma merkezinde mevcut Yük paylaşımı kararını üç ayrı darboğazda sına. En uzun bekleme, toplam teslimat ve harcamayı göster. Başka bir yükseltmeyle aynı sonucu veriyorsa bağımsız binayı zorla yayına sokma. Kaldırılmış stok desteğini geri getirme.
- [x] Tek çevrimdışı dosya bırak. `tmp/Griduza-1.2-yatirim.html` içinde doğrudan sahne seçilebilsin. Ana kayıt anahtarını kullanma. Oyuncu değerlendirmesi eksikse bulguları otomatik ölçüm olarak etiketle.

## 1.2.0 · İlk bölgeyi tamamla, ikinciyi oynat

- [x] 08 → 09 geçişinde gerilimi düşür. Yeni yapıyı yalnız oynanabiliyorsa kısa ve geçilebilir bir açılışla göster. 09’da oyuncu stok birikimini ve sonrasında dağıtımı binada görsün. 10’da bir hattın stok, diğerinin çıkış kapasitesi istediği iki durum oluştur. Her durumda aynı yükseltme kazanıyorsa senaryoyu değiştir. Yatırım öncesi teklif ile gerçek teslimat farkını aynı şehir ve süre için karşılaştır.

- [x] Yerel GDD §16 geçerli. Dört bölge × sekiz bölüm hedefi var. Mevcut kimlikleri ve kayıtları koru. 09’dan önce 32 boş veya kilitli kart gösterme. Tek bölge varsa 1.1.10’daki sade listeyi koru. İkinci bölge açılınca aynı ekran üzerinde bölge değiştir, yeni pencere zinciri kurma.
- [x] Yerel adayda 09–10 için ilk bölgeden ikinciye geçişi oynat. Liste son oynanan bölgeyi açsın. Devam et doğrudan oyuna götürsün. 08 bitişi, 09 kilidi, geri dönüş ve eski sekiz bölümlük kayıtla erişimi kontrol et.
- [x] 09’da hazırlık kararını öğret. 10’da daha geniş alan ve iki farklı talep dalgasıyla bağımsız uygulat. 11–12’de aynı soruyu tekrar etmemek için hangi yatırımın farklı sonuç verdiğini ölç. Yeterli oyuncu kanıtı yoksa adayları kampanyaya katma.
- [x] İlerideki Sonsuz Ağ için mevcut iki haritanın açık hücre sayısını, görünür alanını ve yoğun hafta performansını ölç. Ayrı örnekte bir kenarı açıp geri dönüş, yakınlaştırma, dokunma ve kayıt davranışını incele. 3–4 kat alan hedefi 1.3–1.4 çalışması. Canlı v1/v2 kurallarına dokunma.
- [x] 01–10 için kısa kalite tablosu bırak. Her satırda ana karar, ölçülen geçerli çözüm ve maliyet, farklı yaklaşım, yıldız, küçük ekran ve denenmemiş kısım yer alsın. Her bölümün eğlenceli olduğu sonucunu otomatik testten çıkarma.
- [x] Kalıcı iyileştirmeleri ve kullanıcı kararı bekleyen içerikleri ayır. Deneysel bölgeyi `tmp/Griduza-1.2-bolge.html` olarak bırak. Canlıya uygun yeterli içerik yoksa sürüm doldurma. Yerel adayları açıp doğrula.

## Teslim

Her grupta ilgili kısa kontrolleri kullan. Tam kontrol yalnız gerçek yayın adayında bir kez. Başarısız senaryoyu tek başına yinele. Eski kayıtlar, çevrimdışı WebGL, küçük ekran, bedel ve iptal öncelikli. Yayında güncel devirdeki GitHub akışını uygula. En fazla son beş sürüm notu. APK yok.

Sonraki hedefler 1.3 büyük harita ve ulaşım, 1.3.10 ilk sekiz bölümün kalite kararı, 1.3.20 ikinci bölge, 1.3.29 üçüncü bölge, 1.4.0 dördüncü bölge ve genişleyen Sonsuz Ağ. 1.2 sonunda ölçümleri, açılacak dosyaları ve oyuncuya sorulacak en önemli tek soruyu devret.
