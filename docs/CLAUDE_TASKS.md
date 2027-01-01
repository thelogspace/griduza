# Griduza 1.5.25 · Akışı gör, ağı değiştir

**Sıra Claude’da.** 1.5.24 canlı. Codex’in develop düzeltmelerini koru. Tek oynanabilir sürümde aşağıdaki işleri uygula, ölç, düzelt ve yayın kapısından geçir. Ara onay bekleme. [Güncel devir](README_AI.md) ve [kampanya tablosu](STRATEJI_32.md) başlangıç verisi. Önceki sıfırlama tamamlandı. **griduza.2 kayıtlarına ikinci sıfırlama yok.** Yeni kuralları eski koşunun ortasında uygulama.

## 1 · Denetim ve başarı ölçüsü

- Codex 22 süreli bölümde tests/unit/waves.json içindeki 173 çözümü gerçek komutlarla oynattı. 94 üç yıldız kaydı var. Aynı ağın varyasyonları bulunuyor. Bu sayı 94 bağımsız tasarım anlamına gelmez. 09, 12, 15, 18, 22, 29 ve 30’da bilinen en az bir kurulum sonraki komutlar çıkarıldığında da ★★★ alıyor. 12 ve 15’te bunun bilinçli bir kestirme olup olmadığını değerlendir. 09 nefes alanı kalsın. 18, 22, 29 ve 30’a öncelik ver.
- ★★★ kayıtları arasında terminal 15, 16, 18, 20’de, araştırma 21, 22, 26, 28, 30’da görülüyor. Son sekizde terminal yok. 10, 18, 23 ve 32’de yalnız düz hat komutlarıyla ★★★ örneği var. 32’de bu çözümler farklı turlarda yeni hat gerektiriyor. Sadece ucuz diye iyi çözümü cezalandırma.
- Başarı ölçüsü oyuncunun eksik paketi görmesi, iki çözüm deneyebilmesi ve yatırımın sonucunu izlemesi. Her kalıcı ekrana birincil eylem koy. Yeni para birimi, bina kataloğu, üçüncü araştırma türü, yeni mod ve giriş anketi ekleme.
- İlk oynanabilir kesit 18, 29 ve 30. Harita işaretleri, alternatif düzenleme ve karşılaştırmalı ölçüm burada birlikte çalıştıktan sonra diğerlerine yay. Önceki ve sonraki aynı kamera görüntülerini ve çözümleri yerelde tut.

## 2 · Neresi tıkandı?

1. Eksik şehre dokununca mevcut rota vurgusunu kullanarak geriye doğru izle. En yakın gerçek kısıtı işaretle. Üretim yetersiz, yol dolu, merkez çıkışı dolu, gemi bekleniyor, yerel talep arttı veya hiç bağlantı yok durumlarını ayır. En fazla bir neden ve bir öneri göster.
2. Tek turun boşluğu yüzünden kırmızı uyarı yakma. Mevcut birkaç turluk veriyi kullan. Vapurun normal sefer aralığını, dalga başındaki ilk teslimatı ve yeni kurulmuş hattın yolculuğunu hesaba kat. Ağ toparlanınca işaret sönsün. Kullanıcı kapatınca aynı uyarı her tur dönmesin.
3. Tıkanan yol diliminde kısa kesikli akış, bekleyen kasalar ve yön oku. Renk körlüğü için biçim de değişsin. Seçilmemiş haritada tüm ağı parlatma. Öncelik, gemi ve köprü aynı noktadaysa yalnız seçilen bağlamı öne al.
4. Hattı seçince ortak gövde ve ilgili iki dal görünür olsun. Gerçek akış ile kapasiteyi ayır. Kısa örnek “Yol dolu · 2/2”. Anlık boş bir dalı “çalışmıyor” diye etiketleme. Darboğaz başka yerdeyse etkisiz genişletmeyi tavsiye etme.
5. Şehir kartında önce durum, sonra çözüm, altında isteğe bağlı ayrıntı. Mevcut 12. bölüm görüntüsünde üstte Şanlıurfa ve iki fabrikayı birlikte anlatan cümle etiketleri tekrarlıyor. Başlığa yalnız öncelikli değişimi bırak. Diğer iki değişimi etiketlerde okla anlat. Her yerde aynı şehrin adını tam göster.
6. Ekran dışında kritik şehir varsa kenarda tek yön göstergesi. Dokununca hedefe git, kapatınca önceki yakınlığa dön. Oyuncu yol çizerken kamerayı oynatma. İşaret en yakın şehir veya yanlış isim üzerinden hat başlatmasın.
7. Bitmeden önce kalan kasa ile toparlanmaya ayrılan süre uyumlu olsun. Yavaşlatma ve mevcut ilk duruş aynı sorunda iki pencere açmasın. Sonuçta neden kaybedildiğini tek bağlantıyla göster. “Tekrar dene” ve uygun bölümde “Buradan dene” ayrımı belirgin olsun.

## 3 · Daha rahat ağ düzenleme

1. Bir hattı seçip uygun ara noktasını taşıyarak güzergâhı değiştirme imkânı ver. Önce mevcut yönlendirme ve önizleme komutlarını genişlet. Köprü, renk, geçit, feribot, kapı, kavşak ve çevrim kuralları aynen geçerli. Desteklenmeyen özel parçada sebebi söyle.
2. Önceki güzergâh ince siluet, yeni güzergâh belirgin çizgi. Ücret, iade ve bakiye tek kartta. Aynı kesimi iki kere faturalama. İptal mevcut akışı ve yoldaki paketleri değiştirmesin. Aynı rotaya dönmek sıfır işlem olsun.
3. Dolaylı etkileri onaydan önce göster. Ortak yol kaldırılıyorsa hangi şehirlerin bağlantısız kalacağını işaretle. Son dalı silince düğüm temizliği, genişlik, öncelik ve geri ödeme doğru kalsın. Satışla en yüksek harcamayı düşürme.
4. Duraklatılmış oyunda ardışık düzenlemeler için kısa geri alma geçmişi ekle. En az üç hamleyi sırayla geri alabilsin. Mevcut tek hamlelik geri alma verisini kullan. Her karede dünya kopyası çıkarma. Simülasyon ilerleyince, bölüm veya kayıt değişince geçmiş temizlensin. Yıldız, gelir, ödül veya geçen tur geri sarılmasın.
5. Bir düzenlemeyi onaylamadan önce “Dene” ile yalnız mevcut simülasyonun kopyasında karşılaştır. Mümkünse mevcut tahmin satırına yerleştir. Normalde 10 tur, vapurda en az bir tam sefer. Önce ve sonra etkilenen şehrin aldığı ek paket, başka şehrin kaybı ve maliyet. Geleceği kesin sonuç gibi sunma. Girdi değişince eski hesap kaybolsun.
6. Bu denemeden tek dokunuşta vazgeç. Gerçek kayıt ham baytları, sayaç, rastgele sıra, hız, ses ve kamera değişmemeli. Kaybedilen bölümün tekrar moduyla karışmasın. Önizleme çalışırken iki kez onay iki alım yapmamalı.
7. İnşa et menüsü açıkken arkadan taşan kısayolları kapat. Hat ve kavşak kartındaki aynı kare fiyatının yanında “Ortak kısım ücretsiz” gibi yalnız geçerli farkı göster. Kartları sıkıştırmadan 320 px’de dene. Parmağın altında kalan kareyi küçük önizleme ile görünür yap.
8. Dokunma ve sürükleme ayrımını 320, 360 ve 390 px’de dene. Bina, çatı, etiket, çapraz yol ve boş kareyi ayrı hedefler olarak doğrula. Yakınlaştırma ve ikinci parmak onay vermesin. Önceki uzak fabrika hatası geri gelmesin.

## 4 · Her yatırımın karşılığı

- Terminal kartında şehrin önce kendi paketini ayırdığını göster. Kalan sıfırsa neden çıkış olmadığını belirt. Kendi talebi 2, stok 3 iken 1 aktarım animasyonu. Zincirde aynı pakete ikinci teslimat veya kredi çıkmasın.
- Terminal kurulacak şehirden ulaşılabilen, aynı renkte ve gerçekten açık alıcıları göster. Hiç geçerli çıkış yokken kullanılabilir bir yatırım gibi sunma. Gelecekte açılacak alıcıyı ayrı işaretle. Dağ ve ovada sırf açıldı diye terminal önerme.
- Kavşak kapasite yaratmaz. Ortak yol pahalıysa bağımsız hatla bedel farkını göster. İki giriş bir dar çıkışta buluşurken girişlerin bekleme süresini ölç. İlgisiz bir ağ eklemek diğer kavşağın kaynak sırasını sistematik olarak bozmamalı.
- Depo doluluk animasyonu gerçek stokla uyumlu olsun. 20’den 40’a çıkış ve doluyken geri dönüşte kasalar kaybolmasın. Mevcut kapasitenin üzerindeyse kalanlar çıkana dek neden yeni paket kabul etmediğini göster.
- Codex’in kavşak arkasındaki dalga düzeltmesini koru. Araştırma dağıtımında aynı hedefe yeniden kavuşan iki kolun ihtiyacı iki kez sayılıyor mu, kopuk dal veya dolu kapı sahte talep yaratıyor mu test et. Tek bir gerçek şehir iki şehir kadar pay almasın. Manuel önceliğe saygı sürsün.
- “Dalgaya hazırla” için 26 ve 31’de bugünkü 4 kredi, 2 kredi ve ilk seçim bedelsiz seçeneklerini aynı ağla karşılaştır. İlk seçim bedelsiz olsa bile kurulum bedeli korunur. Sonraki değişimler ücretli. 31’de 116 krediyle tek yıldız alan örneği iki yıldızla kazanmanın anlamlı bir yolunu bul. Veri desteklemiyorsa genel indirim yerine bu haritanın dalgasını veya yerleşimini düzenle.
- 21’de hazır bir darboğaz üzerinden araştırmanın etkisini doğrudan göster. 23’te iki seçenekten biri faydasızsa kartta açıkça nedenini belirt. 30’da genişletmenin daha ucuz olduğu karşı örneği koru. Her bölüme araştırma zorunluluğu getirme.
- Bir satın alma sonrası ilgili yere kısa sonuç işareti koy. Etkiyi doğrudan ölçemiyorsan yalnız stok veya çıkış değişimini söyle. Tahmini kazancı gerçekleşen gelir gibi gösterme. Üst üste gelen aynı ödüller tek toplamda birleşsin.

## 5 · Kampanya ve vardiyalar

| Harita | İstenen oynanış ve doğrulama                                                                                                                                                                            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01–05  | İlk hat, iptal, bağlantı, hat maliyeti, farklı kaynak ve kıyı. 02–03 kolaylığı kalsın. Yeni menü ilk öğreticiyi kapatmasın.                                                                             |
| 06–08  | İlk dal ve ortak kapasiteyi haritada öğret. 07’de alternatif çözüm, 08’de 150 kredi ve 144’lük çözüm korunsun.                                                                                          |
| 09–12  | 09 kısa rahatlama. 10–11’de paylaşılan yolun sınırı. 12’de iki fabrika ters yönde değişirken hangi hattı güçlendireceğini oyuncu görebilsin.                                                            |
| 13–16  | 13 nefes. 14’te depo dolup boşalsın. 15’te aktaran şehir ve 16’da yatırımı başka yöne çevirme. Terminali kaldırınca ne kaybedildiğini göster.                                                           |
| 17–20  | 18’de ilk kurulumla kalan bütün dalgaları atlayan çözümleri incele. Sefer ve stok zamanlamasıyla ikinci bir karar yarat. 19 kısa kalsın. 20’de terminal ve ortak yol ayrı ★★★ stratejileri olsun.       |
| 21–24  | 22’de ilk kurulumdan sonra kaynak yönü veya eksik şehir değişsin. 23’te yalın ağ ustalığı mümkün kalsın. 24 ve vardiyasında depo ile genişletmeyi yeniden ölç.                                          |
| 25–28  | 25’in toparlanma aralığını koru. 26’da gece yatırımı, 27’de kavşak, 28’de liman yoğunluğu farklı hissettirsin. Bu dörtlüde en az bir geçerli terminal ustalık çözümü ekle.                              |
| 29     | İlk ağın işe yaradığı yön değişsin. Şehri aktarma merkezine çevirmekle yedek gövde inşa etmeyi kıyaslat. Dalgayı önceden göster.                                                                        |
| 30     | İki zirve farklı kollara binsin. İlk kurulumla üç yıldız alan örnekleri gerçek komutlarla tekrar dene. Geniş yol veya depo ile iki farklı kurtarma yolu bırak.                                          |
| 31     | Araştırma değişimi ve depoyu hazırlamanın ölçülebilir karşılığı olsun. Bir önceki bölümün tekrarına dönüşmesin.                                                                                         |
| 32     | Mevcut el emeğiyle kurulan sade hattı koru. En az bir terminal ya da araştırma içeren alternatif ★★★ planı ekle. Son karar sonrası görsel olarak ağın oturduğunu izleyecek kısa bölüm ve kampanya sonu. |

- Geç bölüm süresini boş bekleyişle uzatma. 29–32’de bilinen ★★★ planların en az iki ayrı zaman penceresinde karar gerektirmesini hedefle. Önceden harika tasarlanmış otomatik plan varsa sırf sayaç için bozma. Neden ustalık sayıldığını kanıtla. 18 ve 22’de en az bir aktif alternatif daha oluştur.
- Her geç bölümde ilk duruş, ikinci fırsat, toparlanma aralığı ve oyuncunun gördüğü uyarıyı kaydet. Vardiyalar 24, 28, 32 farklı yatırım aileleriyle bitmeli. Yan modlarda kazanılanlar ana bölümün yıldızını değiştirmesin.
- Eski yarım koşu yeni dalgaya atlamasın. Harita değişikliklerinde kayıtlı aşamayı, eski hedefi ve rota geçerliliğini koruyan en küçük yolu seç. 1.5.24’ten sonuca yakın bir koşuyu gerçekten tamamla. Yeni sürümle açılmış diğer bölgeler, rekorlar ve ayarlar kaybolmasın.

## 6 · Üç Mevsim ve Sonsuz Ağ

1. Üç Mevsim’in ilkbahar sonundaki aynı ağı ikiye ayır. Kıyı ve iç kesimde artacak talebi önceden, harita üzerinde göster. Kıyıyı seçince dar geçide yüklenecek kolu, iç kesimi seçince Isparta’ya taşınacak kapasiteyi vurgula. Seçim tek sefer ödeme yapsın.
2. Sonbahar değişimini tek bakışta hissettir. Ağaçlar, ışık ve arka plan değişirken sıra, stok, yön ve taşıma sürsün. “Diğer yolu dene” seçim öncesi doğru duruma dönsün. Önceki ağ sadece ince karşılaştırma olarak açılabilsin. Sonuçta hangi yatırımın kesintiyi azalttığı, harcama ve teslimat kadar görünür olsun.
3. İlkbaharda geçidi erken harcayan, yazda gereksiz yükselten ve sonbaharda terminali geç kuran üç senaryoyu ölç. Kıyı ve iç kesimde ikişer geçerli alternatif, kayıt devamı, teslimatın tek sayılması. Kısa modun her aşamasına mağaza ekranı ekleme.
4. Sonsuz Ağ’da 25 ova, 30 kıyı, 35 dağ tohumlarını tekrar oyna. 14–16. haftalar arasında dağda kurulan terminalin 25. haftada kaybettirdiği örneği incele. Alıcıya erişemeyen veya fazlası olmayan terminali “en iyi yatırım” gibi önerme. Dağ ya da ovada iyi kurulmuş bir terminalin farklı bir sorunu çözdüğü geçerli rota bul. Kullanışsızsa yatırımın hangi koşulda faydalı olduğunu göster.
5. Haftalık hediye ekranında yalnız bir yaklaşan risk ve seçenek başına tek sonuç. Bütün yollar kapalıyken yeni merkez, su yokken köprü veya fazlası olmayan şehirde terminal önerilmesin. 10. sakin hafta ile 22’den sonraki büyüme hızını koru. 30 sonrası sakin haftaların ve sırayla değişen taleplerin haritada anlaşılmasını sağla.
6. 30. haftanın ana rekoru ile sürmekte olan ağın toplamını karıştırma. Devam et, haftalık ödül, kaydet, başka moda geç, geri dön, kaybet, aynı tohumu yeniden başlat. Tekrar 30. haftada seçim sunulmalı. 31, 40, 60 ve 100. haftalarda aynı tohum, komut ve talep; geçmiş haftalar veri boyutunu şişirmesin.
7. 24×24 dolu haritada görünür alan dışına taşan etiketler, kenar kavşakları, uzak kritik şehir, yakınlaştırma ve hedef seçimini incele. Aynı ağda aşırı üst üste binen gelecek şehir adlarını yalnız gerektiğinde göster. Gelecek bina aktif görünmesin.

## 7 · Görsel kalite, ses ve metin

- 12 gece, 18 iskele, 26 araştırma, 29 terminal, 32 final için aynı bakış açısından önce ve sonra görsel bırak. Zemine göre alçak su, kıyı köpüğü ve ışığın geceyle birlikte değişmesi korunsun. Arka plan, kenarlar ve ağaçlar da gece olsun. Su çizgisi rıhtımın içinden geçmesin.
- Binalarda işlevi formdan göster. Talebi artan şehirde yeni katlar, terminalde yükleme peronu, depoda dolan raflar, araştırmada çalışan anten ve kavşakta yön işareti. Hepsi aynı anda sallanmasın. Yakınlaştırma azaldığında okunaklı silueti koru.
- Üretim bandı, bölünme, vapur yükü, varış ve aktarma için 1× ve 2× görüntü al. Kutuların temassız kaybolması, çift görünmesi ve ters yöne sıçramasını düzelt. Duran oyunda yeni teslimat olmasın. Aynı tür açılışlara kısa zaman farkı ver. Hareket azaltıldığında eşdeğer sabit sonuç kalsın.
- İnşa, yatırım, kazanç ve uyarı aynı anda çalınca öncelik kararını dinle. Bir pakete tek teslimat sesi. İskele kaynakları ve onaylı temel seviyeler korunsun. Ses tasarımındaki yeni kayıt ihtiyacını Codex’e bırak. Ana menü dışındaki ayarlar müziği başlatmamalı. Sessiz kayıt, arka plan ve geri dönüşü doğrula.
- Türkçe kontrolünde her kart için “Nerede, ne oldu, ne yapabilirim?” sorularını yanıtla. Bir bakışta durum, birincil eylem, ayrıntı isteyen için ikinci kademe. Sayıları yan yana dizme. Ölçülmeyen etkiye “Ek teslimat yok” deme. Bir ismin harflerini kırpma. Menü, seviye seçimi, ayarlar, kazanma, kayıp ve tekrar arasında ekran parlamasını denetle.

## 8 · Uygulama, kanıt ve yayın

- Mevcut hesaplama ve çizim yollarını genişlet. Yeni mod, altyapı, bağımlılık veya paralel simülatör kurma. Bütçe başlangıcı JS 706.562 / 720.000 ve gzip 241.248 / 250.000. Kullanılmayan kodu temizle, sınırları yükseltme. Yalnız sorunlu görünümleri modülerleştir. Yoğun ağda kare başına tam simülasyon çalıştırma.
- Küçük değişiklikte ilgili testi çalıştır. Aday tamamlanınca aktif 32 haritada erişilebilir ★★★, ileri bölümlerde alternatif iki ağ, 24/28/32 vardiyaları ve yan modları tekrar ölç. Güncel oyun haritaları ile eski sabit test verisini ayır. Eski test rotasını silerek kolay başarı yazma.
- Ölçümü yenilemek için her waves.json planını createState ve tests/unit/maps.js içindeki play ile çalıştır. Her ★★★ planı yalnız 0. tur komutlarıyla tekrar dene. Başarılı saymak için hem passed hem starsFor(level,paid(state)) === 3 gerekir. Düz hat sayımı için yalnız line komutlarını ve sıfır kavşağı kullan. Gerçekten farklı ağları aynı planın varyasyonlarından ayır.
- Rapor 32 satır olsun. Harita, karar anı, ilk uyarı, en ucuz bilinen çözüm, farklı alternatif, başlangıçta bırakınca sonuç, gerçek oyuncu veya simülasyon ayrımı. Salt simülasyon süresiyle insan oyun süresi iddiası yok. test.skip ve koşullu atlamaları bildir.
- Son adayda pnpm check, çevrimdışı tek HTML, kayıt devamı, bozuk kayıt, iki sekme, küçük ekran, dokunma, ses ve performans. Gerçek Android erişimi uygunsa yalnız HTML dene. Olmuyorsa belirt. Yayına yalnız tamamen yeşil develop commit’ini main ve v1.5.25 olarak gönder. Canlı sürümde eski 1.5.24 kaydını, ilk teslimatı, yeni düzenleme ve geri almayı doğrula. Hata kalırsa yayımlama.
- Beş sürüm notunu ve Hakkında’yı güncelle. Özel belgeler, geçici dosyalar, ses kaynak taslakları ve ZIP depoya girmesin. README_AI içindeki son iki devir kalsın. Tamamlanan paketi arşivle. Kalan riskleri, canlı kimliği ve deneme sonuçlarını Codex’e bırak.
