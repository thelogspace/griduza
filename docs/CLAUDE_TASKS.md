# Claude · 0.1.1 sonrası

Önce A–C. Oyuncu 02’de aynı ücretli iki yolun sonraki hamleyi nasıl değiştirdiğini görebilsin. Yanıtı onun yerine seçme. Yalnız ilgili grubu oku. Harita, fiyat ve kayıt biçimi sabit. D yerel ölçüm. I ve J bekliyorsa bağımsız işlere geç. Mevcut davranış doğruysa kanıt yeterli. Önceki 17 ve 73–80 J’ye, 65–72 I’ya taşındı.

## A · 02’de yolun gelecekteki bedeli

**Sonuç:** 02’de Pınar hattının iki yolu da 14 kredi, ama Ada hattı sonra 26 veya 14 kredi. Teklifte artık “Bu yolla sonra Ada hattı: 26 kredi.” yazıyor, yol değişince 14 oluyor. Yanıt seçilmiyor, yalnız sonraki fiyat söyleniyor.

- [x] **01** Önce 02’nin 62 ve 74 kredilik oyunlarını aynı kayıttan üret.
- [x] **02** İlk 14 kredilik iki hattın nerede ayrıldığını göster.
- [x] **03** Üçüncü aşamada Ada’ya ulaşan son hattın her iki fiyatını ölç.
- [x] **04** Teklif açıkken mevcut deneme ekranında sonraki aşamayı seç.
- [x] **05** Henüz açılmayan şehir için kalan en kısa geçerli yolu mevcut route ile ölç.
- [x] **06** Fark varsa “Ada’ya sonraki hat en az … kredi” gibi tek satır dene.
- [x] **07** Tahmini, bugünkü ücretten ve kesinleşmiş harcamadan ayır.
- [x] **08** Ek bilgi anlaşılırsa 02’ye al. Oyuncu adına otomatik yol seçme.

## B · Karşılaştırma güvenilir olsun

**Sonuç:** Hesap kopya ağda, oyunun kendi kurallarıyla ve kuruluş sırasıyla yapılıyor. “En az” denmiyor, çünkü 6 dönüş sınırı yüzünden 3.075 çiftin 17’sinde önerilen yol en kısa mesafe değil. Yol yoksa “yol kalmıyor” yazıyor.

- [x] **09** Deneme hesabını kopya ağda yap. Canlı nesnelere yazma.
- [x] **10** İki yolda da aynı kaynağı ve gelecekteki hedefi karşılaştır.
- [x] **11** Kaynağın ikinci çıkışı dolduysa geçersiz fiyat gösterme.
- [x] **12** Engel ve ortak hücre kurallarını gerçek doğrulamayla denetle.
- [x] **13** Erişim yoksa yalnız seçilen kaynaktan erişilemediğini söyle.
- [x] **14** Bir rotayı en ucuz diye sunmadan önce gerçekten en kısa olduğunu kanıtla.
- [x] **15** Yanlış kesinlik varsa yalnız “Bu rotayla … kredi” de.
- [x] **16** Yol değiştirip geri dönünce teklif ve bakiye ilk değerine dönsün.

## C · Yeniden oynama için somut ipucu

**Sonuç:** Bölüm sonunda eksik kredi ve en çok uzayan hat adıyla yazıyor. 62 ve 66 ★★★, 74 ★ alıyor. Kötü sonuç rekoru ezmiyor.

- [x] **17** 02’de 74 krediyle biten ağda pahalı son hattı bul.
- [x] **18** Aynı sonuca farklı bir hat dizisinden ulaşıldığında varsayımı kontrol et.
- [x] **19** Maliyetin kaynağı kanıtlanıyorsa sonuçta ilgili iki bina adını ver.
- [x] **20** Alternatifi açıklamadan oyuncuyu bir sonraki kararına yönlendir.
- [x] **21** 62 kredilik sonuçta gereksiz tasarruf çağrısı olmasın.
- [x] **22** 66 kredilik çözümde kalan farkın 4 olduğunu doğrula.
- [x] **23** Tekrar dene düğmesi aynı haritayı sıfır yatırımla açsın.
- [x] **24** Üç yıldızdan sonra daha düşük bir sonuç en iyi kaydı ezmesin.

## D · Zorluk ayarı için kanıt

**Sonuç:** Kullanıcı kararıyla yalnız 02’nin üç yıldız sınırı 66, 04’ünki 108 oldu. Bilinen en ucuz çözüme göre pay: 01 21, 02 4, 03 2, 04 6, 05 3, 06 8, 07 4, 08 0 kredi. Bir hücre yana sapma 4 kredi: 03, 05 ve 08’de yıldız düşürüyor. 02 ve 04’te sınırın altında iki ayrı ağ var, 06’da en az üç, 07’de 134 ve 144. Düzeltme: 06 en az 136, 07 en az 134 krediyle bitiyor. 06 ve 08’in bilinen çözümlerinde ücretli hat silinmiyor, net kayıp 0. 04’te silme 4 veya 6 kredi. **30 açık:** 06 kısmen, 08 hiç taranamadı.

- [x] **25** 02, 04, 06, 07, 08’in mevcut üç yıldız bütçelerini çıkar.
- [x] **26** Bilinen düşük maliyetli çözümleri gerçek simülasyonda bitir.
- [x] **27** Aynı maliyette farklı bina bağlantısı olan ikinci ağları ara.
- [x] **28** Yalnız yol kıvrımı değişmişse bunu yeni strateji sayma.
- [x] **29** Bir ve iki hücrelik sapmanın her bölümde yıldız etkisini göster.
- [ ] **30** Her haritada ikinci stratejiye yeten en küçük ek payı ölç.
- [x] **31** 06 ve 08’de silme iadesinden doğan net maliyeti ayrıca belirt.
- [x] **32** Tek tabloyu yerelde sakla. Kullanıcı kararına kadar sınırları değiştirme.

## E · 03 ve 05’te yatırım kararları

**Sonuç:** Yatırım tahmini gerçek on turla aynı. Kazanan ve kaybeden şehir adla yazıyor. Değişiklik gerekmedi.

- [x] **33** 03’te tıkanma başladığında yeni hat ve yükseltme seçeneklerini karşılaştır.
- [x] **34** İkisi için aynı on turu, aynı başlangıç durumuyla çalıştır.
- [x] **35** Şehir bazında gelen ve kullanılan paketlerin farkını kontrol et.
- [x] **36** Teklifte hangisinin ölçüldüğünü açıkça yaz.
- [x] **37** 05’te %80’den %64’e düşen örneğin kaybeden şehrini doğrula.
- [x] **38** Toplam aynı kalırken iki şehir arasında aktarım varsa iki adı göster.
- [x] **39** Olumsuz etkiyi yalnız kutunun renginden anlamak gerekmesin.
- [x] **40** Alım sonrası ilk on turu ölç. Tahmin saparsa başlangıç varsayımını belirt.

## F · İlk dakikada oyun hissi

**Sonuç:** “−20 kredi” yazısı 320 pikselde Plan düğmesini örtüyordu, sayacın soluna alındı. İlk teslimat sayaçla aynı anda görünüyor.

- [x] **41** 01’i temiz kayıtta açıp ilk otuz saniyeyi kaydet.
- [x] **42** Şehir ilk paketini alınca yalnız ilgili yapıda kısa bir tepki görünsün.
- [x] **43** Depoya giriş ile şehre teslimin işaretlerini yan yana karşılaştır.
- [x] **44** Teslimat sayacının arttığı anı görsel işaretle eşleştir.
- [x] **45** Ücret kabarcığı 320 pikselde Plan düğmesini kapatmasın.
- [x] **46** Aşama ödülü ve normal paket için aynı kredi efekti kullanılmasın.
- [x] **47** Hareket azaltılmışken ücret, hedef ve ilk başarı okunur kalsın.
- [x] **48** İlk sahnede yeni açıklama eklemeden önce yinelenen metni kaldır.

## G · Sonsuz Ağ’da güvenilir kayıp nedeni

**Sonuç:** Kayıp nedeni ilgisiz ağdaki sıkışmayı gösterebiliyordu ve silinen hattan sonra sayı yanlıştı. İkisi de düzeldi, testi var.

- [x] **49** Aynı anda iki farklı renkte şehir beklerken kayıp üret.
- [x] **50** Ağın ilk darboğazı ile kaybeden şehrin aynı ağda olup olmadığını sınamaya ekle.
- [x] **51** İlgisiz fabrikanın uyarısı sonuçta yer almasın.
- [x] **52** Son turda hattı silinen şehir için önceki teslimatları kontrol et.
- [x] **53** Geçmişte silinen hattın akışı eksikse kesin olmayan toplam yazma.
- [x] **54** Yeni hafta başlar başlamaz kayıpta gerçek geçmiş uzunluğunu kullan.
- [x] **55** Alınan paket sayısını depodan tüketilenle karıştırma.
- [x] **56** Aynı haritada tekrar başladığında rekor ile güncel haftayı ayrı doğrula.

## H · Kalabalık haritada seçim ve yön

**Sonuç:** 12 haritada 320 × 568’de 16. ve 30. haftada örtülen fabrika 0, ad çakışması 0. Yatay 30. haftada çakışma 3. Tohum 1’de Pınar adı Kavak binasının üstünde, Kavak kendi adından seçiliyor.

- [x] **57** 320 pikselde 16. hafta için tmp/re101.cjs taramasını gerekirse kullan.
- [x] **58** Ayrıca son haftada ve yatay ekranda ad çakışmalarını karşılaştır.
- [x] **59** Etiket adının yanı sıra binanın gövdesine de dokun.
- [x] **60** Yatay okun yanlış şehri gösterdiği örnek varsa en küçük tohumu kaydet.
- [x] **61** Bir bina seçilince diğer etiketlerin gereksiz sıçramadığını kontrol et.
- [x] **62** Hareketli kamerada adın ekran dışına çıktığı ilk kareyi incele.
- [x] **63** Ölçümde gerekmedikçe etiketler için kalıcı önbellek ekleme.
- [x] **64** Yoğun haritada sürükleme ve iki parmakla büyütme sürelerini kaydet.

## I · Fiziksel telefon uygunsa

**Sonuç:** Fiziksel telefonda (360 × 691) Chrome ile. İki parmakla yaklaşınca yarım hat harcamadan düşüyor, geri hareketi satış ve yükseltmeyi harcamadan kapatıyor. 10 dakikada 24.544 kare, ortanca 16,6 ms, %95 49,6 ms, 200 ms üstü 0, yanlış harcama 0. **67 ve 68 açık:** telefon yön ayarını değiştirmeye izin vermedi. 780 × 300 yalnız sekme içinde taklit edildi. Orada silme penceresinin “Vazgeç” düğmesi görünmüyordu, düzeldi. Düzeltme yalnız bilgisayarda sınandı.

- [x] **65** Yalnız boş test telefonunda geçici Chrome sekmesiyle HTML’yi aç.
- [x] **66** Yarım hat çizerken iki parmakla yaklaş. İstenmeyen harcama olmasın.
- [ ] **67** 03’te merkez açıkken cihazı döndür, düğmeler ve oku kontrol et.
- [ ] **68** 07’de silme penceresini yataydan dikeye çevir.
- [x] **69** 05 ve 08’i hareket azaltılmışken oyna.
- [x] **70** Android geri hareketiyle satıştan ve yükseltmeden vazgeç.
- [x] **71** En az on dakikada takılma ve yanlış harcama olup olmadığını kaydet.
- [x] **72** Test sekmesini ve geçici bağlantıyı kapat. Emülasyonu ayrı raporla.

## J · Bağımsız gözlem

**Sonuç:** Katılımcı 0. Hepsi açık.

- [ ] **73** İlk iki oyuncuyla 01’de bağlantı ve teslimat sürelerini ayrı kaydet.
- [ ] **74** Fabrikadan şehre doğrudan hat denemesi ve ilk tepkisini yaz.
- [ ] **75** 02’de aynı fiyatlı yolların farkını yardım almadan açıklıyor mu gözle.
- [ ] **76** 03 ve 05’te ilk ödemeyi ve kırmızı uyarı sonrası kararı karşılaştır.
- [ ] **77** 04’te Zeytin hattı ile yükseltme arasında seçimini sor.
- [ ] **78** 06-D0’da ucuz hat, 07’de silmeyi deneme ve 08’de ücretsiz hak ayrımını izle.
- [ ] **79** İpucundan önceki tepki ile yardım sonrası davranışı ayır. Tekrarı önerme.
- [ ] **80** 02–08’de ikişer kişi ve §13 örneklem hedeflerini sürdür. Katılımcı yoksa açık bırak.

## K · Teknik kabul ve kapsam

**Sonuç:** 0.1.1 kayıtları 02, 04, 06, 08 ve yarım haftada 20 tur sonra aynı. Hesap teklif başına bir kez, en çok 37 ms.

- [x] **81** 0.1.1’de iki farklı ağın ve yarım kalan bir haftanın kaydını hazırla.
- [x] **82** Üst sürümde bu kayıtların aynı teklif ve bakiyeyi açtığını doğrula.
- [x] **83** Kısa yol karşılaştırması yeni bir oyun döngüsü başlatmasın.
- [x] **84** Yeni tahmini kare başına hesaplama. Teklif değiştiğinde hesapla.
- [x] **85** Hat önerisi açıkken menü, geri, yardım ve yön değişimini dene.
- [x] **86** İptalde harcama, otomatik kurulum veya ikinci ses oluşmasın.
- [x] **87** 03, 05 ve 08’de rehber kapalıyken temel işlemleri doğrula.
- [x] **88** Bozulan her davranış için mümkün olan en küçük kalıcı testi ekle.

## L · Tek sürüm ve devir

**Sonuç:** 120 birim ve 49 tarayıcı testi, [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52101747639) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52103378248) geçti. Ağ kapalı HTML ve canlı sürüm 0.1.1 kaydıyla doğrulandı.

- [x] **89** A–C’de oynanabilir bir iyileştirme hedefle. Kanıtlanmayan sonucu yayımlama.
- [x] **90** Üretim araştırması ve genel kapasite artışı deneylerini tekrarlama.
- [x] **91** Değişiklik varsa sürüm aracını bir kez çalıştır, oyuncuya somut sonucu yaz.
- [x] **92** pnpm check çalıştır. Biçim, birim, paket ve tarayıcı sonuçlarını doğrula.
- [x] **93** Ağ kapalı HTML’de eski kayıt, yeni seçim ve tekrar oynamayı dene.
- [x] **94** Develop yeşilken aynı commit’i main ve etikete gönder.
- [x] **95** Yayın sonrasında Pages sürümünü ve en az bir eski kaydı doğrula.
- [x] **96** Sonuçları grup başlarında kısaca yaz. Güncel devirde kalan işleri bildir.
