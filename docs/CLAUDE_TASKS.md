# Griduza 1.5.14 · Fabrikadan kapıya

**Paket yayında, ardından kullanıcı isteğiyle 1.5.15 çıktı.** Açık kalan iki madde: ses ve 26’nın telefonda sonu. Sonuçlar [devir notunda](README_AI.md). Yeni paketi Codex hazırlar.

Codex’in 1.5.13 oyun temeli a48417a. Kullanıcı oyun modellerinde gördüğü hareketin nedenini anlamak, üretimden teslimata kadar akışı izlemek ve bütün gece sahnesini canlı görmek istiyor. Üç saatlik uygulama ve doğrulama paketi. Ara onay bekleme. Yerel AGENTS.md, CLAUDE.md ve kullanıcı değişikliklerini koru. Sadece oyun ve devre ait dosyaları işle. HTML ve Pages, APK yok.

**Önce koru.** 1.5.12’de kasa kaybı, onuncu kasada bitiş, yarıda bir kez durma, öncelik ve gerçek vapur yükleri geldi. 1.5.13’te karadaki paketler hareket başladıkça banttan çıkıyor, kademeli büyüyor ve varışta küçülüyor. Raflar yükle doluyor. 12 ve 26 ışığı bütün sahneyle değişiyor. 30’da da lamba var ama gündüz kalmalı. Yeniden aynı işi yapma. Oyuna eklenen her animasyon stok, teslimat, gelir veya yerleşim gibi gerçek bir olaya dayansın. Görsel paket sayısı muhasebe değildir. Kasanın ne zaman kırılacağını daima motor belirler. Varsayılan görünümde daha fazla yazı istemiyoruz.

## 0–12 dk · Karşılaştırma sahneleri

- [x] Durumu, devir notunu ve yalnız eksik işlerin kodunu oku. Mevcut simülasyon ve kayıt testlerini yeniden kullan. Baseline olarak 01 ilk iki bağlantı, 09 Panayır, 12 ilk vardiya, 17 ilk sefer, 26 gece, 28 ortak yük ve 32 son dalgayı seç. Gerekli birkaç kısa video veya ardışık kareyi tmp/1514 altında tut.
- [x] 360×800 uzaktan, yakın ve 844×390 yatay görünümü karşılaştır. Bayt, draw call ve üçgenleri ilk ve yoğun ağda ölç. Yeni özellikler için JS 720000 ve gzip 250000 sınırını koru. Model başına ışık kaynağı, özel çizim döngüsü, yeni bağımlılık, kalıcı efekt kaydı veya yeni eğitim penceresi ekleme.

- [x] **08 küçük ekran seçim önceliği.** Codex Windows Chrome 320×568 testinde 1.5.12 ve 1.5.13'te aynı sonucu gördü. tests/e2e/levels.spec.js içindeki “level 8 compares the line to one city from two cells” testinde tile13,9 → Hangi şehre? → c6 etiketinin ortasına dokununca Viyana 24 yerine Roma 10 seçildi. GitHub Linux geçti. Önce koordinatları kaydet ve normal seçimde isim, çizim sırasında hücre hedefini ayır. Merkezden başlayan sürükleme isimden geçerken rotayı bozmasın. Karşılaştırmadan çıkınca kamera geri dönsün (aynı dosya satır 718). Testi sadece farklı yere dokundurarak gizleme. Kabul 320 ve 390 genişlikte doğru şehir ve doğru maliyet. Gerekirse 122–148 dk tekrar denemesinden önce bunu çöz.

## 12–42 dk · Üretim bandı gerçekten binadan çıksın

- [x] 01 ve 03’te fabrika ağzına yönlü kısa bir çıkış tablası ve çalıştığında hareket eden iki küçük merdane ekle. Önce mevcut kapı, soket ve bant geometrisini kullan. Hat yokken zemin üstünde hayalî ok veya yük olmasın. Modelin ayağına taşırma ve yeni dokunma alanı açma.
- [x] 1.5.13 paketinin ilk görünür anını tablayla hizala. İlk karenin tamamı bir anda parlamasın. Çıkış perdesi yükle hafifçe açılsın ve üretim durduğunda kapansın. Uzun sıkışmada mekanizma boşa dönmesin. Aynı anda yandaki hatta çalışan çıkış bundan etkilenmesin.
- [x] İki şeritli hatlarda ikinci şerit doluluğu düşerken yola çıkmış kutunun bir anda kaybolup kaybolmadığını incele. Gerekirse şeridi çıkış anında görsel pakete bağla. Bir şeritten ötekine sıçrama, kopyalanma veya dönüşte köprü altından görünme olmasın. Hat silindiğinde ya da geri alındığında eski görsel kuyruğu temizle. Vapur öncesi/sonrası kara bölümlerinde yüzen ikinci bir paket yaratma.
- [x] 1×, hızlandırılmış, duraklat, hız sıfırken inşa, hareketi azalt, izleme, serbest dene ve geri al durumlarında kontrol et. Azaltılmış harekette sabit yön ve stok görünsün. Yalnız paket görünümü için gerçek tur hızını değiştirme. Farklı ekran hızlarında çıkış aralığı saniye üzerinden aynı olsun.
- [x] Merkezin kapısı gelen ilk pakete tepki versin. Fabrikadan doğrudan giden paket ile merkeze aktarılan paketin farkı yalnız hat yönünden bile okunabilsin. Gelen yükü hiçbir koşulda ikinci teslimat sayma.

## 42–70 dk · Şehir ve depo modelinde talep görülsün

- [x] 01 Edirne, 04 Konya, 09 ambar ve 25 metropollerini aynı uzaklıktan karşılaştır. Tek paket isteyen bir semt ile iki paket isteyen yer siluetten ayırt edilsin. Geçici dalgada bina yeniden kurulmasın. Yükleme kapıları, çalışan kanatlar veya dolan teslimat cepleri üzerinden hareket ver. Mevcut mimari tipleri paylaş.
- [x] İlk gerçek teslimatta kapıda bir kez sıcak ışık ve kısa içeri alma hareketi. Şehir beklemeye girince ilk eksik bölmeyi boş bırak. Gerçekten düzeldiğinde o bölmenin dolduğunu göster. Her tur kutlama yok. Kısmi teslimat başarı efekti başlatmasın. Bir kasanın kırılmasıyla aynı anda olumlu geri bildirim verme.
- [x] 09 ve 26’da depodan şehir stoğuna geçişi görünür kıl. Mevcut raf animasyonundaki son kutu boşaldığında kullanıcı çıkış mı kapalı, raf mı boş, giriş mi yetersiz ayırt edebilsin. Yanlış kesinlik verme. Giriş henüz denenmediyse darboğaz ilan etme.
- [x] Gerçek yükseltmede mevcut iskeleyi, yeni kapıyı ve rafı sırala. Onayda kesintiyi sayacın yanında bir kez göster. Önizlemede inşaat yok. Aynı anda açılan yapılarda 60–90 ms fark, toplam en çok 300 ms. Kapalı şehirden duman, ışık, dönen parça veya hareketli gölge çıkmasın. İptal ve kayıt geri yükleme kutlamayı tekrar oynatmasın.

## 70–94 dk · Geceyi ve kıyıları tamamla

- [x] 12 akşam ve vardiya, 26 akşam → gece → sabah sıralamasını önce oyna. Ay, uzak tepeler, çim, çevre ağaçları ve su artık birlikte değişiyor. Bunları yeniden yazma. 320×568 ekranda ayın panel arkasında kalması, etiket ve gerçek risk simgesinin koyu fonda kaybolması gibi kalan sorunları düzelt. Menüye, 30'a ve Sonsuz Ağ’a gece stili sızmamalı.
- [x] Gece çalışan makinenin penceresini ve öncelikli çıkışı düşük ışıkta ayırt ettir. Suyun üstünde mevcut ışık yönüne göre birkaç kesik yansıma dene. İskele, paket, tıklanabilir hücre veya yeni yol gibi görünüyorsa kaldır. Renk dışında şekille öncelik ve kayıp uyarısı sürsün. Gölgeleme bütçesini aşma. **Yansıma denendi, normal uzaklıkta görünmediği için kaldırıldı. Diğerleri tamam.**
- [x] 17 ve 18’de gemi tam durmadan kutular karşı sahilde belirmesin. Yanaşırken küçük bir salınım veya kısa iz, yük geldikçe biraz oturan gövde. İskele yükü, boş sefer, tam sefer, son vapur ve duraklatma tutarlı kalsın. Deniz çevresinde gerçek liman aktarmasıyla dekoru karıştırma.
- [ ] Mevcut ses motoruyla seyrek bir kapı sesi ve bir yanaşma vurgusu dene. Kısık ambiyans, sessiz ve hareket tercihlerini koru. Her kutuya ayrı ses yok. Dinleme imkânı yoksa onaylanmamış yeni sesi varsayılan yayına koyma. **Yapılmadı, dinleme imkânı yok.**

## 94–122 dk · Oyuncu müdahalesinin sonucunu görsün

- [x] 11’de aynı ağ üzerinde sırayla/Elazığ/Malatya ve 16’da dalgaya göre değiştir akışlarını kullan. Öncelik verince seçili çıkışın sürgüsü yön değiştirsin. İlk gerçekten ayrılan paketi kısa bir vurguyla izle. Diğer şehir beklemeye başladıysa onun boşluğu da görünür kalsın. Yeni tercih her zaman daha iyiymiş gibi onay verme.
- [x] 26’da aynı ağ, aynı bütçe ile farklı tercihin sonuçlarını karşılaştır. Önceki rapor 21 eksik, doğru öncelikle 7, diğer tercihle 31 gösterdi. Farklı teslimata neden olan anı haritada görünür kıl. Önceki sürümün rakamlarını kodlama. Gece artan talep ile yavaşlayan üretimi farklı model hareketleriyle göster.
- [x] 28’de yalnız bir seçilen kaynaktan gelen aktif hattı izlemek mümkün olsun. Birden çok kaynak birleşmişse geçmişi uydurma. İskeleye dokununca gemi yükü, bekleyen çıkış ve gönderilen kolda nerede hareket olduğu anlaşılmalı. 32’de son sevkiyatta son güvenilir hareketin üstünde kısa yanıt. Birden fazla teslimatta yalnız Gebze’yi keyfî seçme.
- [x] Bağlantıya dokunma, boş hücre, geçersiz hamle ve çizimi iptalde tepkiyi kısa tut. İlk saniyede üst üste mesaj çıkmasın. Hızlı çizimde başka şehir ismi üzerinden geçiş hattı çevirmesin. Ekran dışı olaylar kamerayı izinsiz oynatmasın.

## 122–148 dk · Bölüm temposu ve tekrar deneme

- [x] 16 ve 18’de düz süre uzatma daha önce yeni karar üretmedi. Tekrar bekleme ekleme. Bitmiş 12 veya 26’da mevcut serbest deneme ve öncelik araçlarıyla “Geceyi yeniden dene” seçeneğini önce yerelde doğrula. Amaç aynı dalgayı farklı bir dağıtım kararıyla oynamak. Aynı başlangıç mevcutsa kullan. Yeni genel kayıt altyapısı kurma. **12 ve 26’da canlı.**
- [x] İkinci denemede bir farklı hamleyle kurtarılan şehri önceki sonuçla aynı ekranda karşılaştır. Var olan kısa sonuç çubuklarını kullan. Yarım kayıt, yıldız, kişisel rekor, ilerleme, ilk kazanma ve kilit kararlarını değiştirmesin. Başlangıç doğru üretilemiyorsa karşılaştırmayı sunma. Bunun yerine mevcut aşamadan tekrarın eksik kalan şehre odağını iyileştir.
- [x] Erken biterse önce 13 ve 24’te geçitleri ilk kullanımda görünür kıl, ardından 09 ve 17’ye erken gelen oyuncunun ambar ile vapuru yalnız haritadan anlayıp anlamadığını değerlendir. 03→09 ve 11 açıkken 17 erişimini koru. Yeni kısayol açma. Önceki deneyde depoyu geçemeyen sefer araştırmasını bu pakete sokma. **Dört bölümün ilk ekranına bakıldı, değişiklik gerekmedi. Oyuncu gözlemi yok.**

## 148–180 dk · Teslim ve doğrulama

- [x] Bir örneği en az üç ardışık anda karşılaştır. Çıkış → yol → varış, boş depo → dolu → tüketim, akşam → gece → sabah. İki hızda ve düşük hareket ayarında ilk ve son gerçek oyun durumları eşit olsun. Görsel durum yeniden başlatma, sekme değişimi ve yarım kayıt açma sırasında hayalet paket üretmesin. Çizim zamanı simülasyonu ve rastgele sayı dizisini değiştirmesin.
- [ ] İlgili kısa testleri çalışırken yap. Yoğun 32 ve uzun Sonsuz Ağ’da performans ve tekrarlı aç/kapat kontrolü. Gerçek test telefonu müsaitse yalnız izole HTML ile 10 ve 17’yi tamamla, 26’yı yatay/dikey incele. Başka uygulama kullanılıyorsa telefonu devralma. Gerçek telefon ve benzetimi ayır. Kullanıcı yoksa anlaşılırlığı kanıtlanmış sayma. **17 ve 10 telefonda bitti. 26’nın sonucu ve yatay görünümü telefonda açık.**
- [x] Son adayda pnpm check, 32/32 ve 96/96, eski kayıt, çevrimdışı HTML. Yerel Windows tarayıcılarında README_AI kaynak sınırını uygula. Yavaş testleri tek işçiyle doğrula. Test beklentilerini gevşetme. CI develop yeşilken aynı oyun commit’ini main ve v1.5.14 etiketiyle yayımla, Pages'i doğrula. Ana dalı zorla taşıma.
- [x] tmp/1514/SONUC.md ve docs/README_AI.md devri. Kanıt, kalan kusurlar, boyut, yayın ve sıradaki kararı yaz. Yerel HTML ve özel belgeler Git’e girmez. Öncelik çalışan paket akışı, şehir geri bildirimi, gece ve gemi. Süre daralırsa isteğe bağlı denemeyi ve dekoru bırak. Eksik işi tamamlandı yazma. Sıra Codex'e dönsün.
