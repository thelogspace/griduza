# Griduza 1.5.11 · Son sevkiyat ve yaşayan bölgeler

1.5.10 canlı temel 174d7fa. Kullanıcı üç saatlik uygulama ve test paketi istedi. Sıra Claude’da. Ara onay bekleme. Önce mevcut davranışı gör, işe yarayanı koru. Aşağıdaki süreler toplam 180 dakika, bekleme kotası yok. Tek yayın. Gerçek oyuncu kanıtı ile otomatik çözümü ayır.

**Oyuncu hedefi** — Haritaya bakarken hangi yerin değiştiğini, sıradaki tehlikeyi ve oyunun neden biteceğini anlayayım. Kurduğum ağı kaybetmeden son hamlemin etkisini göreyim. Bölge değişince kararım da değişsin.

## A · 0–10 dk · Temeli doğrula, sürüm kuralını düzelt

- [ ] git status -sb ve README_AI.md. Kullanıcının AGENTS.md ve CLAUDE.md değişikliklerini koru. tmp/1511 altında yerel kanıt tut. 1.5.10’da 23 son aşama, 32 başarısız final ve 03 başarıyı sabit girişlerle kaydet. Aynı girişleri adayla karşılaştır. Önceki raporları tekrar üretme.
- [ ] Kullanıcının kalıcı kararı. 1.5.10 → 1.5.11, 1.5.29 → 1.5.30, 1.5.98 → 1.5.99, 1.5.99 → 1.6.0. Sonraki alt serilerde de 99 dahil. 1.9.99’da dur, açık karar gelmeden 2.0.0 üretme ve dosya yazma. scripts/version.js, tests/unit/version.test.js, README.md ve varsa diğer etkin doğrulayıcıları birlikte düzelt. 0.x geçmişini ve eski notları değiştirme. Geçersiz 1.5.100 ile baştaki fazla sıfırları reddet. Oyun içi son beş not.
- [ ] Son ölçüm JS 708234/720000, gzip 231008/250000. Önce gerçek üretim ölçümü al. Mevcut kartları, çizimi, zaman çizelgesini ve sesleri kullan. Eşiği yükseltme, eski haritaları silme, kodu okunmaz hale getirme. Yeni bağımlılık, tren altyapısı, yeni para türü, APK yok.

## B · 10–39 dk · Ani bitişi çöz

İnceleme bulguları. 12 bölümde hedef + son 10 tur koşulu sağlanınca oyun anında duruyor. 20 süreli bölümde son aşama bittiğinde tüm aşamaların teslimatı belirleyici. 23’te son 10 tur 1× hızda 2 saniye. main.js close normalde 750 ms sonra sonuç açıyor. İlk kampanya finali ve Sonsuz Ağ kaybı zaten ayrı. timed.js içindeki kalan süreyi kopyalama. game.js endPeriod hem kazançta hem kayıpta completed veriyor. main.js içinde s.lost olmayan süreli başarısızlık da win ve celebrate dalına girebiliyor.

- [ ] Önce 32’de %94 ile kaçırılan ve %95 veya üstü geçen iki koşu. Aynı sonuç kaynağını ses, renk, efekt, sonuç kartı, yıldız ve kayıt için kullan. Süreli kayıpta kutlama ve zafer sesi sıfır. Önceki ödülün bekleyen animasyonu da kutlama başlatmasın. Sonsuz Ağ kaybını, hafta provasını, Üç Mevsim’i ve ilk 32 finalini ayrı doğrula. Normal aşama ödülünü bozma.
- [ ] Hedefli bölümlerde son aşamaya girişte mevcut başlığı “Son sevkiyat” gibi açık bir ifadeye dönüştür. Hedefe yaklaşma mevcut çubukta son bir işaret olsun. Paketler yetti ama son 10 tur yetersizse bekleyen gerçek şehri göster. Hızlı toparlanmada kaçırılabilir geri sayım veya sahte teslimat sözü verme. Kazanmak için zorunlu ek tur yok.
- [ ] Sürelilerde son aşama başlamadan mevcut hazırlık anında son değişen şehir, neyin biteceği ve toplam teslimatın önemi anlaşılsın. Oynarken mevcut göstergede azalan halka/çubuk. Son beş saniyede bir defa vurgu. Kısa aşamada baştan göster. Hız ve duraklama ile uyumlu olmalı. Her saniye konuşma, titreşim veya bildirim yok. Hızı habersiz değiştirme.
- [ ] **Kritik sahne** — Ağ şu anda tam çalışırken geçmiş açık yüzünden kayıp mümkün. period.js ve mevcut hesapla “Şimdi yetişiyor · önceki açık kaldı” gibi dürüst bir durum ver. Henüz kapanabilecek açığa kayıp deme. Matematiksel kesinlik yoksa yalnız mevcut durum. Sonuçta en büyük doğrulanmış açığın şehri ve aşaması ile mevcut geri dönüş işlemini yan yana koy. Son aşamanın tek başına geri alamayacağı kayıpta boşuna aynı aşamayı önermeme.
- [ ] Sonsuz Ağ’da sabır tükenen şehir üzerinde azalan halka, kısa alarm ve kurtarılınca gevşeme. Birden fazlaysa en acil olanı öne al. Ekran dışında en yakın kenarda yön ver. Eşik 150 tur ve v1–v3 aynı. Kamera kendiliğinden sıçramasın.
- [ ] Son gerçek paketi/eksik şehri kısa süre haritada bırak. Dokunarak geçilebilir. Sonucu geciktiren zorunlu tuş ekleme. Bitişten önce başlamış sürüklemenin bırakılması sonuç düğmesine basmasın. Azaltılmış harekette sabit son kare ve anlaşılır başlık. Ödül ile kayıt tek kez, uygulama arka plana gitse de.

## C · 39–61 dk · Ağıma dön ve son hamleyi dene

- [ ] Sonuç kartında mevcut harita incelemesini genişlet. Başarılı kampanya sonunda **Ağı izle** ile kartı indir, oyuncunun ağı aynı yakınlıkta kalsın. Son teslimatı yapan hatları mevcut akıştan göster. Sonuçlara tek dokunuşla dön. Sonraki bölüm ana eylem olarak kalsın.
- [ ] **Serbest dene**. Başarılı bir kampanya ağının bellekteki kopyasında son talebi sabitle. Kalan gerçek bütçe ve mevcut inşa araçlarıyla bir hattı söküp başka rota kurabilsin. Son aşamanın akışı devam etsin. Yeni yıldız, gelir ödülü, kayıt, kilit, süre rekoru, ustalık ve ilerleme yazma. Kalıcı oyunu geri yüklenebilir tut. Mevcut deneme/kopya mekanizmasını kullan. Sonsuz Ağ haritasına çevirmeye çalışma. Ekranda tek küçük “Deneme · Sonuca dön” işlemi yeterli. Çıkış, Android geri, yeniden yükleme, sonraki bölüm ve ilk kampanya sonunu dene.
- [ ] Kopya güvenli değilse kalıcı kayıt riski alma. En azından son akışı izleme, sonucu yeniden açma ve süreli kayıpta mevcut güvenli aşamadan yeniden oynama teslim edilsin. Salt izlemeyi serbest inşa diye raporlama. Kaybetmek bölüm açmaz.
- [ ] Başarıda yıldızın ve kişisel iyileşmenin nedenini tek bakışta göster. Kayıpta bir uygulanabilir hamle ver. Yedi satırlık sonuç özeti, art arda iki zorunlu pencere veya yeni ana menü yok.

## D · 61–96 dk · İşlevi farklı yeni bir harita nesnesi

**Öncelikli yeni mekanik — oyuncunun açtığı dağ geçidi.** Var olan köprü, engel ve hat önizlemesini kontrol et. Yeni nesne şu farkı yaratmalı. Uzun ücretsiz dolaşım yolu her zaman açık, oyuncu isterse bir kez yatırım yapıp örneğin dağ sırtını geçen kısa bir koridoru açar. Hat sökülse de açılmış geçit o oyun boyunca yeniden kullanılabilir. Sadece farklı renkli bir köprü sayılmaz.

- [ ] Yalnız tasarımcının işaretlediği geçitte uygula. İki ağızda taş kemer ve kapalıyken engel, açıldığında ışıklı açıklık. Haritada normal dağ ve vapur iskelesi ile karışmasın. Model dosyası eklemeden mevcut geometriyi paylaş. Oyuncu geçide dokununca iki ucu ve bedeli görsün.
- [ ] Hat önizlemesinde inşa + açılış maliyeti tek toplam. Normal onay/iptal. Çizgi sırf yakından geçti diye satın alma. Bütçe yetmezse eksik tutar ve açık alternatif görülsün. İptal sıfır kesinti. Aynı geçidi yeniden kullanınca çift ödeme yok. Geri al ilgili açılış ve harcamayı mevcut kurala göre geri getirsin. Hat sökümü açılış gelirine dönüşmesin. Yıldız harcaması, en yüksek harcama, yeniden başlatma, kayıt yükleme, önizleme ve gerçek yol aynı kuralı kullansın.
- [ ] **19 Dağ Yolu** ilk oynanabilir sahne. Gümüşhane ve Bayburt için uzun hat ile erken geçit yatırımını karşılaştır. İki farklı geçerli ağ ve en az bir ★★★ kanıtı. Satın alma zorunlu olmasın. **20 Geçit Hakkı** ikinci kullanım. İlk vadide bedeli ödeyip ikinci vadide aynı koridoru kullanmakla dışarıdan dolaşmayı karşılaştır. İki haritada da hep aynı karar üstün çıkarsa bedeli, mesafeyi veya talep sırasını düzelt.
- [ ] Eski yarım oyun ve eski yıldızlar korunacak. Yeni harita sürümünde mevcut old yolunu kullan. Genel yol bulucuyu yeniden yazma. Kalıcı geçit için güvenli sürümleme veya bütçe sağlanamıyorsa 19 ve 20’de mevcut hat maliyetiyle ücretli kısa güzergâh ve açık dolambaç oluştur. Bu durumda kalıcılık vaat etme, yalnız ilk hedefin eksik kaldığını raporla. Oyuncu kararı yine teslim edilmeli.

## E · 96–123 dk · Aynı çizgiyi tekrar çizme hissini kır

Her sahnede önce mevcut çözümü dene. Ad veya doku değişikliğini oynanış kazanımı sayma. 23 ve 26 öncelikli. Sonra 25 ve 28. Hazır ağ zaten amaçlanan kararı sağlıyorsa yeni baskıyı görünür hale getir, kanıtla. 1.5.10’da değişen 02–04, 12, 18, 30’u baştan tasarlama.

- [ ] **23 Aktarma Limanı · rıhtım.** Şu anda aşamalar 50/30/10 tur. İlk boş süreden son yoğunluğa pay aktararak 40/25/25 dene. Vapurun beş turluk döngüsüyle ölç. Limanda boş yer ile gelen yükü sandık sırası ve yanaşan vapurla göster. Kırıkhan ile Antakya’ya çıkışı hızlandırmak veya erken depolamak gerçek seçenek olsun. Geç kalan bir hamleyle toparlanma dene. Süre uzatıp bekletme. %90 geçişi kolayca bozma.
- [ ] **26 Gece Merkezi · vardiya.** Gize ve Süveyş üretim değişimi makine ışığında anlaşılmalı. Tanta’da gece öncesi stok veya ikinci besleme. Gündüz üretim, gece tüketim, sabah toparlanma görünür olsun. Geceye hazırlanmayan ağda ilk yanlışın nedenini göster. Karanlıkta hat kontrastı azalmamalı.
- [ ] **25 İki Metropol · yön değiştirme.** 24 finalinden sonra nefes alan giriş. Kawasaki’nin Tokyo ve Yokohama arasında nereye yardım ettiği gerçek akışta görünsün. Sürekli tek şehre bağlamak ile doğru anda yön değiştirmeyi karşılaştır. İkinci yoğunluğun ipucunu ilk dalga bitmeden ver. İlk oynayışta milisaniyelik karar gerekmesin.
- [ ] **28 Tek Liman · kaynak ayrımı.** Cenova üzerinden gelen yük ile yerel fabrikaları tek dokunuşla ayırt ettir. Yalnız limana yatırım ve Milano/Torino’yu farklı kaynaklarla besleme arasında seçim kur. 23’teki depo bulmacasını aynen tekrarlama. Liman etiketinin inşa dokunuşlarını kapatıp kapatmadığını gerçek koordinatla dene.
- [ ] Her değişiklikte sabit ağ, bilinçli müdahale, geç müdahale ile maliyet ve teslimat farkını ölç. Yeni verilerde geçerli ★★★ çözüm, başka geçiş ve mümkünse yanlış başlangıçtan dönüş. Hedefi tutturmak için sessizce yıldız sınırını gevşetme. 07, 08, 31 konumları ve geçmiş kararlar korunacak.

## F · 123–146 dk · Nerede ne oluyor?

- [ ] **Tek olay, tek odak.** Aynı anda yeni şehir, kredi ve talep değişimi varsa önce kayıp riski, sonra yakındaki talep, sonra ödül. İlgili binada işaret ve mevcut HUD’da bir kısa cümle yeterli. Aynı bilgiyi alt metin, balon ve kartta üç kez tekrarlama. İlgisiz bir olayı sonradan kuyruktan çıkarıp göstermeme.
- [ ] **Mekân hafızası.** Yerel mimariyi koruyarak üç işlevsel siluet teslim et. Geçit ağzı, doluluğu okunan liman, vardiyası görünen fabrika. Bir ve iki paket isteyen yerleri küçük ek bina/ışıkla ayır. Henüz açılmamış şehirde duman, çalışan pencere, paket veya aktif gölge hareketi olmasın. Ağaç ve isimler dokunma hedefini büyütmesin.
- [ ] **İzi takip et.** Bekleyen şehrin hattına dokununca mevcut darboğaz işaretine kadar gerçek akışı belirginleştir. Kullanılmayan yola paket çizme. Ekran dışı olay işaretine dokunmak o noktaya götürsün, geri önceki kadraja dönsün. Sürüklerken kamera kaçmasın. 1.5.10 işaretini geliştir, paralel ikinci seçim sistemi yapma.
- [ ] **Ritim.** Eşzamanlı kuruluşta 60–90 ms kaydırma ve toplam 300 ms sınır. Son teslimatta kısa bir canlanma. Her paket için ses yok. Mevcut seslerden faydalan. Kısık ambiyansı koru. Sessiz ve azaltılmış hareket ayarları bağımsız. Fiziksel dinleme mümkün değilse sesin yalnız teknik kontrol edildiğini yaz.
- [ ] **Türkçe.** Oyuncu “nerede, ne değişti, nasıl karşılık verebilirim” sorularını sırayla cevaplayabilsin. Örnekler “Vapur yaklaşıyor”, “Tanta’nın stoğu azalıyor”, “Kahire’ye paket yetişmiyor”. Yalnız veri destekliyorsa kullan. Yüzde ve tur dökümü ayrıntıda, maliyet onay anında, toplam hedef görünür. Görünmez teknik durum kodu veya yanlış umut yok.
- [ ] **Erken bitirirsen** 13’te iki dar geçidin zamanlamasını, 24’te tek köprüye ayrılan şehri aynı görsel dille iyileştir. 06’da bütçeyi aşan önizleme, 07’de alternatif yol ve 08’de ilk dokunuşu dene. 32’de son teslimatın Gebze’den mi geldiğini yalnız akış doğruluyorsa vurgula. Önce açık oynanış hatalarını kapat.

## G · 146–180 dk · Oyna, düzelt, doğrula, yayımla

- [ ] Çalışırken değişen kuralın kısa testini yap. Harita verisi sabitlenince tüm çözümleri denetle. 32/32 geçiş ve 96/96 yıldız için geçerli komut dizileri. Eski yıldız toplamını yeni çözüm kanıtı sayma. Birden fazla çözümde yalnız aynı yolun ters çizimini sayma. 01–04’te ilk deneme ve kurtarma. 19/20 geçit, 23 vapur, 26 gece ve 32 kayıp/başarı çiftlerini oynat. Elle state düzenleyerek kazanma.
- [ ] 1×, hızlı, duraklat, aşama başında bekle, sekme arka planı ve geri dönüş. Son pakette işlemi iptal, dönüp tekrar sonuç açma, bir kez kayıt, başarısızlıkta kilit, ses ve animasyon. Kaybettiğinde iyi görünen bir ağda gerçek nedeni ekran görüntüsüyle belgele. Yanlış win olayını testte say.
- [ ] 1.5.10 yarım oyunlarını değişen her haritada, 1.5.0 eski 02’yi, Sonsuz Ağ v1/v2/v3 ve Üç Mevsim’i koru. Sakin Hafta için uygun ve uygun olmayan örnek. Harita tekrarı ve serbest denemeden çıkışta kalıcı veriyi önce/sonra karşılaştır.
- [ ] 360×800, 390×844, yatay 844×390 ve masaüstünde en yoğun sahneler. Bağlı test telefonu varsa yalnız izole HTML ile 23 ve 30’u yatay/dikey dene. APK yok. Başkasının tarayıcı verisini silme. CPU sınırı README_AI’ye göre. Gerçek telefon yoksa emülasyonu açıkça belirt. Eski 28 testini dokunma alanını gizleyerek geçirme.
- [ ] Önceki gözlem soruları hâlâ açık. Gerçek oyuncu yoksa rapora varsayım diye yaz. 02 orta geçidi neden seçti, 03 Mersin’in neden beklediğini buldu mu, 04 kaç deneme sürdü? Yeni tek öncelikli soru “Sonuç gelmeden oyunun neden biteceğini nereden anladın?” Botu kullanıcı gibi sunma.
- [ ] Tek tam pnpm check ve aday HTML. Hata görürsen düzelt, etkilenen kontrolü ve yayın için gereken doğrulamayı tekrar yap. develop başarılı olunca aynı commit main ve proje etiket düzeni, Pages sürümü ve kayıt açılışı. Gerçek oyun değişirse 1.5.11. CI bitmezse uygun olmayan adayı canlıya geçirme. Özel belge ve tmp dosyası yayımlama.
- [ ] tmp/1511/SONUC.md ve kısa README_AI devri. Önce/sonra görselleri ve 19/20 rota maliyetleri, 23 müdahale süresi, 32 ses sonucu, eski kayıt ve JS/gzip ölçümünü bırak. Çalışan, kısmi ve eksik işleri ayır. İlk kesilecekler 13/24 ekleri, dekoratif hareketler ve ikincil görseller. Bitiş doğruluğu, gerçek harita kararı, kayıt güvenliği ve testleri koru. Sıra Codex’e dönsün.

## Rakiplerden alınan kararlar

- [Mini Motorways resmî destek](https://dinopoloclub.com/support/mini-motorways/) finalden sonra aynı şehre Endless ile devam ettiriyor. Griduza’da hedef, puanı kesinleştirip aynı ağda güvenle deneme imkânı.
- [Mini Metro geliştirici günlüğü](https://dinopoloclub.com/2014/06/03/mini-metro-alpha13/) kalabalık istasyonun kayıp uyarısına ayrılan süreyi artırmış. Bu tarihsel örnek, güncel süre hedefi değil. Griduza’da tehdidi bulunduğu yerde ve müdahale edilebilirken göster.
- [Railbound](https://store.steampowered.com/app/1967510/Railbound/) engellerle zamanlama kararları üretiyor. Griduza’da aynı coğrafyanın iki farklı ekonomik karar doğurmasını sağla. Varlık, sahne veya arayüz kopyalama. Karşılaştırmanın ölçütü oyuncunun sonucu öngörmesi, kendi çözümünü kurması ve yeniden denemesi.
