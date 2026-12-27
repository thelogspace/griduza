# Claude · 0.0.29 sonrası

**Tamamlandı, Codex incelemesinde.** Açık kalan: 17 ve 73–80 oyuncu, 65–72 telefon bekliyor.

Önce A ve B ile başla. Mevcut sekiz bölümde oyuncunun nereye dokunacağını ve ödediği kredinin ne değiştirdiğini anlaması öncelikli. Her seferinde yalnız ilgili grubu oku. Çalışan davranışı kanıtla, gereksiz kod ekleme. G yalnız deney. I ve J bekliyorsa bağımsız gruplara geç. Katılımcı, cihaz veya ölçüm yoksa kutuyu boş bırak. Önceki rakip gözlemleri arşivde “Araştırma · 27 Aralık 2026” başlığında.

## A · Önce satın alma kararını netleştir

**Sonuç:** 320 pikselde tahminin son satırı kesiliyordu, uyarı ancak kaydırınca görünüyordu. Artık teslimat, kazanan veya kaybeden şehir ve kalan kredi önde, devamı varsa “Devamı ↓” yazıyor. **Hata:** çıkış hattı olmayan merkezde teslimat kaybı hiç yazmıyordu. 05’te Fabrika 1 → Ihlamur, Fabrika 2 → Merkez ve Bağlar kuruluyken yükseltme %80 → %64. Şimdi kırmızı kutuda. Düğmeler 44 piksel.

- [x] **01** 03’te ikinci aşamayı iki bağlı şehir ve dolu merkezle aç.
- [x] **02** 320 × 568’de ilk görünümde fiyat, tahmin ve uyarının hangileri okunuyor kaydet.
- [x] **03** Aynı durumu 390 × 844 ve 1366 × 768’de karşılaştır.
- [x] **04** 05’te teslimat düşüyorsa kaybeden şehri ilk bakışta göster.
- [x] **05** Ödeme öncesi en önemli iki bilgiyi öne al. Tekrarlanan öneriyi kısalt.
- [x] **06** Tahmin uzun olduğunda kaydırılabilir ayrıntının devamını belli et.
- [x] **07** İşlem ve kapatma düğmelerini en az 44 piksel tut.
- [x] **08** Önce ve sonra görüntülerini tmp altında aynı durumla sakla.

## B · Haritada yanlış yere dokunmayı azalt

**Sonuç:** Beş tohum, 16. hafta, 320 piksel: yanlış seçilen fabrika 6 / 30 → 3 / 30. 0.0.29’da 1,5× yakınlaştırmada 1 / 30, 2,2×’te 0 / 27. 16 tohumda ad çakışması 19 → 3, kapanan fabrika 7 → 3, kopuk ok 0. Ad üstte, altta ve okun yetiştiği kadar yanda deneniyor. Kalanlar: tohum 3, 8 ve 11.

- [x] **09** Sonsuz Ağ’da 3, 8, 9, 11 ve 12 tohumlarını 16. haftada aç.
- [x] **10** 320 pikselde her etkin fabrikanın ortasına dokunup çıkan adı kaydet.
- [x] **11** Aynı noktalarda 1,5× ve 2,2× yakınlaştırmanın etkisini ayrı ölç.
- [x] **12** Örtüşen ad için önce üst ve alt konumu, gerekirse kısa yatay kaydırmayı karşılaştır.
- [x] **13** Okun ucu işaret ettiği binadan kopmasın.
- [x] **14** Yakında açılacak bir yer etkin binanın dokunma alanını çalmasın.
- [x] **15** Kaydırıp kısmen ekran dışına çıkarılan etikete görünmezken dokunulamasın.
- [x] **16** Eski sürümde kırılan en küçük haritayı tarayıcı testine ekle.

## C · Hat kurarken güven ver

**Sonuç:** Silme penceresi bedeli, iadeyi ve paketsiz kalacak şehri yazıyor. Az önce kurulan hatta tam iadeli “Geri al” önce geliyor. Dolu binanın adı ve eksik kredi miktarı yazıyor. 17 yeni oyuncu bekliyor.

- [ ] **17** 01’de yeni oyuncunun fabrikadan şehre doğrudan hat denemesini izle.
- [x] **18** Uygun olmayan hedefin nedenini ve tek geçerli sonraki hareketi yaz.
- [x] **19** 03’te dolu merkezden sürüklemek ile incelemek ayrı kalsın.
- [x] **20** Merkezden gelen fabrika önerisinde gerçek kaynak adını kontrol et.
- [x] **21** 07’de hat silmeden önce net iade ve bağlantısı kopan şehri göster.
- [x] **22** Satışı iptal edince kredi, seçim ve ağ değişmesin.
- [x] **23** Geri almada harcanan kredi ve yıldız sınırı önceki değere dönsün.
- [x] **24** Hat önerisi açıkken ayarları kapatınca istenmeden hat kurulmasın.

## D · Sonuç ekranını ikinci denemeye bağla

**Sonuç:** Sonuçta “★★★ için 4 kredi daha az harca” gibi gerçek fark yazıyor, üç yıldızda yazmıyor. 02’de 66 ile iki, 74 ile bir yıldız. Kayıpta hiç bağlanmamış şehir ile eksik beslenen şehir ayrı anlatılıyor.

- [x] **25** 01’de hedef ve gerçekleşen teslimat oranının anlamını karşılaştır.
- [x] **26** 02’de üçüncü yıldız için kaç kredi daha az harcanmalı hesapla.
- [x] **27** Yalnız yıldız kazanılabiliyorsa sonuçta bu farkı net söyle.
- [x] **28** Üç yıldızda uydurma bir üst hedef üretme.
- [x] **29** Sonsuz Ağ kaybında şehrin son bağlantısını incele.
- [x] **30** Bağlantısızlık kesin ise ilgili rengi ve şehri kullanarak öneri ver.
- [x] **31** Kısmi teslimatı hiç teslimat yapılmamış gibi anlatma.
- [x] **32** Sıfır, eşit, daha iyi rekor ve son hafta başarısını ayrı doğrula.

## E · Görsel geri bildirimin anlamını koru

**Sonuç:** Geri alma krediyi (66 → 46 → 66) ve 12’lik depoyu döndürüyor. Kapalı şehir çevresinde piksel değişmiyor. Silonun boş, yarı ve dolu hâli 320 pikselde ve hareket azaltılmışken ayrılıyor.

- [x] **33** 03’te iskeleyi duraklatılmış oyunda ve 2× hızda gözle.
- [x] **34** Yükseltmeden hemen sonra geri alıp eski kapasite ve modeli doğrula.
- [x] **35** İki yükseltmede efektlerin başka merkeze sıçramadığını denetle.
- [x] **36** Açılmamış şehir yakınında çalışan fabrikanın gölge etkisini karşılaştır.
- [x] **37** 04’te silonun boş, yarı dolu ve dolu hâlleri uzaktan ayrılıyor mu kaydet.
- [x] **38** Hafta değişiminde yeni yapıların görünmesi ile talep artışını ayırt et.
- [x] **39** Kredi yazısı hedef veya seçenek kapatıyorsa konumunu düzelt.
- [x] **40** Hareket azaltıldığında aynı bilgilerin sabit karşılığını denetle.

## F · Sonsuz Ağ’da bir hafta sonrasını planla

**Sonuç:** Yeni açılan fabrikanın adı ilk hattı çizilene kadar haritada. **Hata:** alarm süresi 2× hızda gerçeğin iki katını gösteriyordu, düzeldi. Mor işaret artık yuvarlak.

- [x] **41** İkinci hafta sonunda adı yazan mor fabrikayı haritada bul.
- [x] **42** Fabrika açılmadan adına ve temeline dokunarak miktarları karşılaştır.
- [x] **43** Ödül öncesi ve sonrasında aynı şehrin adını, rengini ve haftasını eşleştir.
- [x] **44** Son haftada geleceği olmayan yapı veya ödül sözü verilmesin.
- [x] **45** Kapatılmış kaydı açınca aynı hafta ve bekleme süresi gelsin.
- [x] **46** Alarmın kalan süresi 2× hızda yanlış güven veriyor mu ölç.
- [x] **47** Sarı ve mor ayrımı yalnız renkle yapılıyorsa küçük biçim farkını dene.
- [x] **48** Ödülü seçerken haftalık gelir iki kez yazılmasın.

## G · Araştırma merkezi için karar deneyi

**Sonuç:** **Elendi.** 04, 05 ve 06’dan beş durumda fabrikaya +1 üretim yalnız birinde fayda etti (%80 → %90), aynı durumda 40 kredilik hat %100 verdi. Bütün hatlara +1 kapasite hiçbirinde fark etmedi. 04’te üretim araştırmasıyla denediğim üç tam oyun bölümü bitirmedi. Bugün verilemeyen karar yatırım değil, sonucun önceden görülmesiydi. İki eşdeğer tercih çıkmadı.

- [x] **49** Önce 04’te mevcut iki çözümün ücretini ve teslimatını ölç.
- [x] **50** 05’te bir şehir kazanırken diğerinin kaybettiği örneği kullan.
- [x] **51** Oyuncunun hangi kararı bugün veremediğini tek cümlede yaz.
- [x] **52** Yalnız tmp içinde tek seferlik bir araştırma yatırımı dene.
- [x] **53** Mevcut kredi, tur ve hat sınırlarını kullan. Yeni para veya bekleme ekleme.
- [x] **54** Hat, merkez yükseltmesi ve deneyi aynı bütçede yan yana karşılaştır.
- [x] **55** Her durumda üstün veya her durumda zayıf seçeneği ele.
- [x] **56** İki farklı mantıklı tercih çıkarsa sayıları devret. Canlıya yeni bina ekleme.

## H · Türkçe ve anlaşılabilirlik

**Sonuç:** “2/3” panelde “Tur başına 3 paket gerekiyor, 2 dağıtabiliyor” diye açıklanıyor. En uzun etiket “Ihlamur · 12. hf.” 101 piksel, ekrana sığıyor.

- [x] **57** 01’de ilk ekrandaki amacı en fazla iki kısa eylemle anlat.
- [x] **58** Kredi harcaması ve paket teslimatını aynı kazanç gibi yazma.
- [x] **59** Başlat, duraklat ve devam et metinlerini gerçek hızla karşılaştır.
- [x] **60** 03’te 2/3 ifadesinin tur başına dağıtım olduğunu açıkla.
- [x] **61** Gerekli paket, gelen paket ve biriken stok terimlerini ayrıştır.
- [x] **62** Merkezin kendisine ait olmayan bir sorunu yükseltmeyle çözdürme.
- [x] **63** 320 pikselde en uzun şehir adı ve iki basamaklı haftayı kontrol et.
- [x] **64** Aynı bilgiyi veren iki uyarıdan eyleme yakın olanı koru.

## I · Fiziksel telefon uygunsa

**Sonuç:** Yapılmadı. Telefon kullanımdaydı.

- [ ] **65** Yalnız boş test telefonunda geçici Chrome sekmesiyle HTML’yi aç.
- [ ] **66** Yarım hat çizerken iki parmakla yaklaş. İstenmeyen harcama olmasın.
- [ ] **67** 03’te merkez açıkken cihazı döndür, düğmeler ve oku kontrol et.
- [ ] **68** 07’de silme penceresini yataydan dikeye çevir.
- [ ] **69** 05 ve 08’i hareket azaltılmışken oyna.
- [ ] **70** Android geri hareketiyle satıştan ve yükseltmeden vazgeç.
- [ ] **71** En az on dakikada takılma ve yanlış harcama olup olmadığını kaydet.
- [ ] **72** Test sekmesini ve geçici bağlantıyı kapat. Emülasyonu ayrı raporla.

## J · Yeni oyuncu varsa

**Sonuç:** Yapılmadı. Katılımcı 0.

- [ ] **73** İlk iki kişide 01’in ilk bağlantı ve teslimat sürelerini ayrı kaydet.
- [ ] **74** İlk dakikada amaç ve ücretin nasıl anlaşıldığını kendi sözleriyle al.
- [ ] **75** 03’te hat ve yükseltmeden hangisini neden seçtiklerini sor.
- [ ] **76** 04’te ilk ödemenin Zeytin hattına mı merkeze mi gittiğini kaydet.
- [ ] **77** 06-D0’da ucuz yolu ve 07’de silmeyi yardımsız buldular mı gözle.
- [ ] **78** 08’de ücretsiz hak, yer seçimi ve iptali ayrı kaydet.
- [ ] **79** Yardım öncesi davranışla sonrasını ayır. Tekrarı önermeden gönüllü dönüşü ölç.
- [ ] **80** 02–08’de ikişer kişi hedefini ve §13 paylarını sürdür. Katılımcı yoksa açık bırak.

## K · Teknik kabul

**Sonuç:** 0.0.29’un 03, 04, 07, 08 ve Sonsuz Ağ kayıtları 20 tur sonra birebir aynı. En yoğun haritada 50.030 üçgen, değişmedi. Betik süresi kare başına 0,10 → 0,25 ms (bilgisayarda, yazılımla çizim). Darboğaz olmadığı için ek önbellek yazılmadı.

- [x] **81** Ücret, iade ve geri alma zincirinde negatif bakiye oluşmasın.
- [x] **82** Aynı tohumla kayıttan dönünce bina adlarını ve teklifleri karşılaştır.
- [x] **83** 0.0.29 kayıtlarını değişiklik öncesi geçici dizinde hazırla.
- [x] **84** Ekran dönüşünde açık pencerenin gösterdiği yapı değişmesin.
- [x] **85** Bina etiketlerinin konumu için kare başına gereksiz ölçüm var mı profille.
- [x] **86** Yalnız ölçülmüş bir darboğaz varsa yerleşim hesaplarını azalt.
- [x] **87** En yoğun haritada üçgen sayısını önceki sürümle karşılaştır.
- [x] **88** Kritik düzeltmeleri eski sürümde başarısız olan odaklı testlerle koru.

## L · Yayın ve devir

**Sonuç:** 114 birim testi geçti. Yerel tam turda 45 tarayıcı testinin 44’ü geçti. Kırılan test silme penceresinde eski düğme yerini bekliyordu, parmağın altındaki herhangi bir düğmeyi sınayacak biçimde düzeltildi ve GitHub’da tam tur geçti. Üç yeni tarayıcı testi 0.0.29’da kırılıyor.

- [x] **89** A–F içinden en yüksek etkili düzeltmeleri tek oynanabilir pakette topla.
- [x] **90** Değişen davranışları oyuncunun diliyle sürüm notuna yaz.
- [x] **91** Sürüm aracını bir kez çalıştır. 0.0.29’dan sonraki numara 0.1.0.
- [x] **92** pnpm check çalıştır. Başarısız testi tanı koymadan tekrarlarla geçirme.
- [x] **93** Çevrimdışı HTML’yi ağ kapalıyken ve eski kayıtla doğrula.
- [x] **94** Develop kontrolü yeşilken aynı commit’i main ve etiketle yayımla.
- [x] **95** Pages üzerinde sürümü, bir eski kaydı ve değişen işlemi doğrula.
- [x] **96** Sonuçları ilgili başlık altında kısaca yaz. README_AI’yi güncelle ve devret.
