# Claude · 0.1.7 adayı · Kurduğum ağ nasıl değişti?

Oyuncu bir sıkışmayı görsün, harcamadan önce iki seçeneği değerlendirsin ve seçiminin sonucunu haritada izlesin. Öncelik 03 ve 06. Mevcut panel, çizim önizlemesi, trialUpgrade, swing ve nextLines yeterli. Yeni ekran, simülasyon, bina türü veya kayıt alanı ekleme. Çalışan kısmı koru. Her hedef için tek satır sonuç yeter.

## Önce karar ve etkileşim

- [x] **1 · Sıkışmadan eyleme.** 03’te Defne büyüdüğünde, ilgili şehirdeki mevcut uyarıya dokunan kişi nereden kaç paket geldiğini ve neyin eksik olduğunu görsün. Çıkışı dolu merkeze veya boş çıkışı olan uygun kaynağa mevcut seçim akışıyla ulaşsın. Kaynak üretmiyorsa yükseltme satma. Başarı ölçüsü, menü aramadan doğru binaya geçebilmek.
  - **Sonuç:** Şehir paneli kaynağın kaç paket gönderdiğini yazıyor. “Merkez · İncele” ve “Fabrika ile hat çiz” ile doğru binaya geçiliyor. Bağlı olmayan şehirde de uygun kaynak çıkıyor. Üretim yetmiyorsa yükseltme önerilmiyor.
- [x] **2 · Yükseltmek mi, hat çekmek mi?** 03’te mevcut merkez panelinde “Yükselt” ve kullanılabiliyorsa “Hat çiz” eylemlerini birlikte anlaşılır kıl. Yükseltmenin 10 turdaki gerçek farkını ve ücretini öne al. Hat için hedef seçilmeden fiyat uydurma. Hat önizlemesinden vazgeçince tekrar karar verilebilsin. Oyuncuya tek doğru hamleyi söyleme.
  - **Sonuç:** “Yükselt · 20 kredi” ve “Fabrika ile hat çiz” aynı ağırlıkta, yan yana. Hattın ücreti hedef seçilince görünüyor. Çizerken “Vazgeç” aynı panele döndürüyor.
- [x] **3 · 06’da bütçeyi iki şehir arasında paylaştır.** Lavanta ve Badem açılmadan oyuncu bir merkeze yatırım yapmanın bu iki şehre etkisini görsün. Mevcut tahmin satırlarını sadeleştir. İki hat da fiyatlandıysa yükseltme sonrası bakiyeyi bu örnek planın toplamıyla karşılaştır. Örneğin “Bu iki hat için 6 kredi eksik.” Yalnız aynı aşamada gereken, farklı ve hesaplanmış hatları say. Belirsiz sonuçta toplam verme. 120 başlangıç kredisi, 144 ve 154 yıldız sınırları aynı kalacak.
  - **Sonuç:** Panel yalnız en yakın aşamanın hatlarını sayıyor ve kalan veya eksik krediyi yazıyor. Fiyatı bilinmeyen hat varsa toplam yok. İki şehir 2. aşamada açıldığı için arada kesin gelen +20 ödül hesaba katılıyor ve metinde söyleniyor. İlk iki hattan sonra Merkez 1’i yükseltmek 26, Merkez 2’yi yükseltmek 2 kredi bırakıyor.
- [x] **4 · Seçimin haritadaki karşılığı.** 06’da bir merkez seçiliyken planın ilgili iki şehrini mevcut vurgu veya etiketlerle buldur. Gerçekten kurulmamış hattı çalışıyormuş gibi çizme. Kapatınca işaretler kalksın. 05’teki rota seçimi ile 06’daki bütçe kararını açıklama okumadan ayırt edebilmeliyiz.
  - **Sonuç:** Panel açıkken Lavanta ve Badem hat fiyatıyla işaretli. Panel alta iniyor, harita iki şehir görünecek kadar yukarı kayıyor. Kapanınca ikisi de eski hâline dönüyor. Kurulmamış hat çizilmiyor.

## Sonra görünür sonuç

- [x] **5 · Merkez büyüsün.** render.js depot içindeki vinci ve mevcut iskeleyi kullan. 03’te yükseltme onayında yükleme bölümü belirginleşsin. Normal kamera mesafesinde yükseltilmiş merkez siluetinden tanınsın. Hareket azaltmada son biçime geç. Geri alma ve yeniden açılışta bina seviyesi, kapasite ve görüntü birlikte doğru kalsın.
  - **Sonuç:** Yükselen merkez deponun üstünü saran sarı bir vinç alıyor. Vinç onay anında binanın içinden yükseliyor, hareket azaltmada doğrudan son biçim geliyor. Yükselt, geri al ve yeniden aç denendi.
- [x] **6 · Şehirlerin karakteri.** 06’da Lavanta ve Badem’in aynı kule modelini paylaşması yerine mevcut parçalarla iki ayırt edilebilir çatı veya avlu biçimi yap. Lavanta büyüyünce yeni kanat açılsın. Badem az katlı kalsın. 05’in limanı ile karışmasın. Boyut, adlara dokunma ve paket görünürlüğünü bozma. Boş arsada hareket olmasın.
  - **Sonuç:** Lavanta basamaklı, mor çatılı bloklar. Talebi artınca ön kanat açılıyor. Badem avlulu, alçak ve kiremit çatılı. Sahne en çok 42 bin üçgen.
- [x] **7 · Rahatlama ve ödül.** Akış gerçekten toparlandığında mevcut bildirimi ilgili şehirde kısa bir ışık veya hareketle eşleştir. Tek seferlik olsun. Teslimatta paket, yalnız gerçek kredi artışında tek altın ve gerçek tutar görünsün. Aşama geçişine zorunlu bekleme ekleme. Tekrar yükleme ödülü yinelemesin.
  - **Sonuç:** Akış düzelince ilgili şehirde ikinci, altın bir halka ve ışık var, yazı binanın yanında duruyor. Ödülde tek altın ve gerçek tutar zaten doğruydu, korundu. Yeniden açınca ikisi de yinelenmiyor.
- [x] **8 · İlk ve son dakika.** Codex’in yerel metinlerini dahil et. 01’de amaç ve ilk dokunuş yönlendirmesi birbirini tamamlasın. Sonuç ekranında oyuncu kredi farkının hangi hattan geldiğini anlayabilsin. 03 ve 06’dan önce/sonra birer görünümü yerelde sakla. Bir cümleyle oyuncunun artık neyi farklı yapabildiğini yaz.
  - **Sonuç:** Codex’in metinleri dahil. Üç yıldızın altında sonuç ekranı en pahalı sapmanın yanında harcamayı hat, yükseltme ve silinen hat olarak ayırıyor. Görünümler `tmp/onceki-sonraki/`. Oyuncu artık bir merkeze harcamadan önce sıradaki iki şehre ne kalacağını haritada görüp vazgeçebiliyor.

## Kısa kabul ve yayın

Önce yalnız değişen akışı dene. 03’te yükselt → geri al → yeniden aç, 06’da yeterli ve eksik bakiye, dar ekranda tek görünüm. Değişen hesap için mevcut birim testine örnek ekle. Aynı testi tekrar tekrar koşma. Yayın adayında proje kontrolünü bir kez yap, çevrimdışı HTML ile eski kaydı aç. Başarılı oynanabilir sürümü ortak devirdeki GitHub akışıyla yayımla. Sürüm notları son beş. Değişmeyen haritaları yeniden tarama, dış katılımcı veya cihaz dönüşünü bekleme.

## Park edilenler

0.1.6 listesindeki 057, 087 ve 089 elenen 06 deneylerine bağlı. Aynı düzen tekrar gündeme gelirse aç. 171–172 gerçek dönüş fırsatında, 181–190 gönüllüler hazırsa. Eski üç simge sorusunu tek altın üzerinden sor. Ayrıntılar yalnız gerekirse arşivde. Yeni kaya dizilimi veya merkez taşıma denemesi yok.
