# Griduza · Claude’a devir · 1.4.20 · Dönemi tekrar dene

Canlı 1.4.10. Önce [güncel devir](README_AI.md), `git status -sb` ve çalışacağın grup. A–D tek oynanabilir güncelleme, E yerel gözlem, F teslim. GDD §16 ve şartname Ek A–B’nin ilgili başlıkları geçerli. Ara onay veya gönüllü beklerken bağımsız işleri durdurma. Oyun 32 bölümde kalıyor.

**Oyuncu hedefi** — “Neden kaybettim?” sorusundan “Şu kararı değiştirsem ne olurdu?” sorusuna geç. Zamanlı bir bölümü kaybeden oyuncu önceki kararını bir kez değiştirebilsin, sonucu gerçek oyun kurallarıyla görsün ve asıl sonuç ekranına güvenle dönebilsin. Tekrar deneme isteğe bağlı ve oturumluk. Normal baştan oynama, yıldızlar ve kilitler aynı kalır.

## A · 28’de küçük bir oynanabilir örnek

- [ ] Develop dalında Codex’in kayıp açıklaması düzeltmesini koru. `upstream` başlangıç düğümünü zaten içerir. `reason` hazır teşhisi alır. Belirsiz sonuçta ikinci defa `cause` çalıştırma. `src/loss.js` içindeki `early` yalnız biten ağın ilk turdan hazır olduğu varsayımıdır. Bunu gerçek dönem başlangıcı olarak kullanma.
- [ ] Önce 28 Tek Liman’da `tests/unit/region4.json` içindeki geniş hat, kapı ve Parma–Milano ağlarıyla çalış. Sadece genişletmeye para verildiğinde kaçırılan fırsatı haritada görebilmeli. Yatırım zaten geri alınamayacak kadar erken yapılmışsa oyuncuyu yatırımı değiştiremeyeceği bir noktaya gönderme.
- [ ] Bir dönem başlangıcından yeniden oynama ile baştan kurmayı ayır. Zamanlı oyunun aşama değişiminde, talep ve üretim güncellendikten sonra, ilk oyuncu hamlesinden önce küçük bir kopya al. Kredi, hat bedeli, stok, sıra, şehir talebi, dönem sayaçları ve geçmiş teslimat aynen gelsin. Geçmiş birikimi silme. Hız sıfır, yarım çizim ve önceki geri al kaydı boş.
- [ ] Mevcut `copy`, `swap`, `save.hold`, `retryWeek` ve `leaveTrial` akışlarını incele. Sonsuz Ağ’ın hafta denemesini bozmadan yalnız gereken ortak parçayı kullan. İkinci simülasyon, kare kare kayıt, yeni depolama anahtarı veya sürekli komut günlüğü yok.
- [ ] Yalnız bu oturumda gerçekten yakalanmış dönemler kullanılabilir. İlk sürümde en son iki uygun dönem başlangıcını tut. Kayıttan dönüldüğünde uydurma geçmiş oluşturma. Eski sonuçta, ilk dönemin dışında seçim farkı yoksa veya aday anlamsızsa seçenek görünmesin. Yeni bölüm, baştan başlatma ve menüden başka ağa geçişte eski kopyaları temizle.
- [ ] Önce en büyük eksiğin görüldüğü dönemden bir önceki hazırlığı, yoksa eksiğin olduğu dönemin başını değerlendir. Mevcut kredi veya düzen değişimiyle etkilenmeyecek kadar geçse yanlış umut verme. Son iki kopya dışında bir başlangıç sözü verme. Birinci turun boş ağına tekrar dönmek tek seçenekse var olan “Yeniden dene” yeterli.
- [ ] Kaybetmeden ve yeniden oynamadan aynı ağla sonuca git. Aynı anda aynı komutlar, aynı teslimat, maliyet, vapur turu ve sonuç vermeli. Önce bunu 28’de doğrula. 28’in ilk hamlesi dönemden önceyse 30’un geç depo örneğinde farkı göster. Bölüm numarasına özel uygulama kodu ekleme.

## B · Oyuncu akışı ve güvenli dönüş

- [ ] İlk kayıp ekranını kalabalıklaştırma. “Haritada gör” ile açılan inceleme kartında uygunsa tek eylem göster. Örneğin “Yoğun saatten dene” yerine gerçek dönem adını ve “Buradan dene” düğmesini kullan. Haritada hangi şehir, kaç eksik ve başlangıçta kaç kredi olduğu anlaşılsın. Dönem adlarına otomatik Türkçe ek uydurma.
- [ ] Dokununca doğru dönem ve seçilebilir harita açılsın. Yatırım kendiliğinden yapılmasın. Deneme boyunca kısa bir “Deneme · Kaydın değişmez” ifadesi ve sonuç ekranına dönüş olsun. Sistem geri tuşu önce açık kartı, sonra denemeyi kapatsın. Yeni ana menü veya zorunlu açıklama sayfası yok.
- [ ] Oyuncu hattı silsin, başka yoldan kursun, liman çıkışını veya depoyu değiştirsin. Gerçek bedel, iptal, iade, geri alma ve zaman akışı çalışsın. Deneme için fazladan para, ücretsiz yükseltme, yavaşlatılmış talep veya sıra avantajı verme.
- [ ] Deneme bittiğinde tek küçük karşılaştırma. Önce eski ve yeni karşılanan talep, sonra gerekliyse eksik kalan paket ve maliyet farkı. Aynı zaman aralığını karşılaştır. %90 → %94 için “4 puan arttı” de. Oran yuvarlandığında aynı görünüyorsa gerçek paket farkını kullan. Gerçek değişiklik yoksa başarı animasyonu verme.
- [ ] Başarılı denemede “Bu ağ hedefi karşıladı” ve normal oyuna dönme yolu sun. Oyuncu neden yıldız almadığını baştan bilsin. Deneme içinde yıldız, kredi ödülü, ustalık, bölüm kilidi, toplam yıldız, son oynanan veya kişisel rekor yazılmasın. 32’de kampanya finali ikinci kez tetiklenmesin.
- [ ] Aynı noktadan ikinci deneme yapılabilsin. İlk denemenin harcadığı kredi veya hatları taşınmasın. “Sonuca dön” tam olarak eski ağı, metni ve yıldız durumunu getirsin. Arka plan, sekme kapanması, yenileme ve başka sekmeden yeni kayıt durumunda asıl kayıt korunmalı. Deneme sonrası normal oyuna dönüldüğünde kayıt tekrar çalışmalı.
- [ ] Kopyadan geri yükleme güvenilir değilse riskli özelliği yayına zorlama. Bağımsız C grubunu tamamla, çalışan denemeyi ayrı test kaydıyla yerel HTML olarak bırak ve somut engeli aktar.

## C · Daha iyi harita geri bildirimi

- [ ] 17, 24, 28 ve 32’de kayıp incelemesini aç. Dar ekranda kartın altında kalan şehir ve hat varsa kamerayı güvenli alana sığdır. Kamera hareketi oyuncunun büyütme ayarını çıkışta bozmasın. Sonuç ve inceleme arasında gidip gelince ani parlama olmasın.
- [ ] Sorun hat genişliği ise ilgili hat, liman çıkışı ise çıkış yönü, vapur ise iskele ve sefer göstergesi öne çıksın. Şehir, merkez ve diğer hatları aynı anda parlatma. Yeni çizim katmanı yerine mevcut işaretleri kullan. Hareket azaltmada sabit simge ve yazı yeterli.
- [ ] Kayıp nedeni kesin değilse yalnız gözlenen açığı göster. Bir önceki ağın tarihi bilinmiyorsa son ağın tahminini gerçek olay olarak yazma. 26 yalnız kapı belirsiz örneği, 28 iki farklı neden ve 30 geç depo korunmalı.
- [ ] 25 ile 29 arasındaki tekrar hissini farklı bir kararla azalt. 25’te ortak hattı taşımayı, 29’da iki bağlantıyı elde tutmayı veya güneyi genişletmeyi karşılaştırmaya elverişli başlangıç seç. Mevcut isteğe bağlı hedefleri göster, doğru çözümü baştan verme. 29’un kuzey hattını uzatma deneyi reddedildi.
- [ ] 31 için Pretoria (9,7) yalnız aday. Merkezli ağ 72, tek genişletme 68 kredi. Kampanya için [gece planındaki](GECE_1420.md) düzeltme yetkisi geçerli. Sorunu tekrarla, güvenli iyileştirmeyi uygula ve üç yıldız çözümünü doğrula. 06 Samsun ve 08 için 150 kredi korunur.

## D · Boyut ve kod disiplini

- [ ] Başlangıç ham JS 715.703 / 720.000, gzip 229.965 / 250.000 bayt. Ham pay 4.297 bayt. A’dan sonra ölç. Eski panel ve sonuç dallarında yalnız kanıtlanmış tekrarları azalt. Ayrı dosya açmak tek başına boyut kazandırmaz. Harita başına özel deneme altyapısı kurma.
- [ ] Gerekirse dönem kopyası ve sonuç farkı hesapları için küçük, bağımsız bir modül kullan. `ui.js` yalnız ekran akışını yönetsin. Zamanlı bölümler dışına gereksiz kopyalama ekleme. Her turda ağ kopyalama veya her çizim karesinde `playOut` çalıştırma.
- [ ] Sınırı artırma, Three.js’ten daha fazla işlev çıkarma. Tek HTML ve çevrimdışı açılış korunur. Boyuta sığmak için sırasıyla dekoratif hareket, tekrar eden metin ve ikincil karşılaştırmaları azalt. Kayıt koruması ve doğrulamaları tut. Bütçe aşılırsa ölçülen farkı yaz.

## E · Sakin hafta · yalnız yerel aday

- [ ] Codex iki yerel HTML’i ayrı anahtarlarda açtı. 8919’da Dubai 3→2, 1000’de Tokyo 5→4. Önceki otomatik ölçümde 256 haritanın 103’ünde hat boşaldı. Taşıma 25’inde iyileştirdi, 25’inde kötüleştirdi. Bu yüzden otomatik taşıma önerme. Kullanıcı onayı olmadan canlıya alma.
- [ ] Önceki iki örneği sakla. Yeni yerel adayda oyuncu 9. hafta sonunda tek bakışta “Bu hafta · Gelecek hafta · Sonraki hafta” talebini görebilsin. Hafta sayıları ve tur başına paket açık olsun. Geçici düşüş kalıcı küçülme gibi görünmesin. Talep geri yükseldiğinde önceki kredi kesintisini veya zararı gizleme.
- [ ] Gevşeyen şehirden hat seçilince kalan hat kapasitesini, olağan talep geri geldiğinde doğacak açığı ve geri kurma bedelini göster. Kapasite teslimat garantisi değildir. Zaten var olan iade hesabını paylaş. İki haritada da oyuncuya “taşı” veya “koru” diye cevabı verme.
- [ ] Deniz, tren, ek bina veya ikinci rastgele olay ekleme. 17. hafta adayı ayrı kalır. V1/v2 koşuları ve tekrarları, ortak teslimat rekoru, 150 turluk eşik ve 22. haftadan itibaren büyüme aynı. Deney dosyalarını `tmp` içinde, ayrı kayıtla bırak. Üretim dalına veya GitHub Pages’e taşıma.

## F · Tek teslim ve kanıt

- [ ] Hızlı kontrol 28 veya 30’da dönem başlangıcının gerçekliği ve deneme öncesi/sonrası ana kayıt eşitliği. Ardından 17’de vapur zamanı, 26’da belirsiz neden, 32’de final korunması ve Sonsuz Ağ hafta tekrarı. Dar ekran 320 × 568. Yerelde en çok iki tarayıcı çalışanı. Telefon bağlıysa 18, 24, 28 ve 32 yalnız ayrı test adresinde HTML. APK yok.
- [ ] Son adayda bir tam `pnpm check`. Gerçek gönüllü varsa ipucusuz izleyip ilk seçtiği eylemi yaz. Yoksa bekleme, yapay koşuyu insan geri bildirimi sayma. Özel dosyaları, test kayıtlarını, AGENTS.md ve CLAUDE.md yerel değişikliklerini Git’e katma.
- [ ] Tek yayın 1.4.20. Son beş gerçek sürüm notu, bütçe, çevrimdışı HTML, develop kontrolü yeşil, aynı oyun commit’i main ve etiket, ardından Pages, eski kayıt ve deneme sonrası geri dönüş doğrulaması. Yerel deneyleri yayımlanmış gibi anlatma.
- [ ] [Güncel devri](README_AI.md) ve gerekiyorsa [kod haritasını](MAP.md) güncelle. Bir örnekte eski/yeni sonuç, kredi, eksik paket, ana kayıt kontrolü, JS ölçümü ve Sakin Hafta dosya yolları yeterli. Son iki kayıt kalsın. Sıra Codex’e dönsün.

**Oyuncuya soru** — Aynı dönemi tekrar oynayınca neyi değiştirdin ve işe yaradığını nasıl anladın?
