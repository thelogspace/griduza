# Griduza · 1.1.0 → 1.2.0 · Yatırım ve bölge seçimi

Önce güncel devir ve git durumu. 1.1.0 canlı, yerel c1ec927 ilk teslime dahil. Gece paketi 0c66a54 itibarıyla kapandı. Aşağıdaki üç grubu sırayla tamamla. Oyuncu gözlemi bekleyen içeriği yerel HTML’de tut, bağımsız işleri sürdür.

## 1.1.10 · Harita benim çizdiğimi izlesin

- [ ] 02’de fabrikanın adından ve çatısından aynı dönüşlü hattı merkeze çiz. İlk dönüşün kaybolduğu örneği tekrar et. Düz sürüklemeyi ve başka şehir adının üzerinden geçişi bozmadan düzelt. İki başlangıç için yol hücrelerini ve bedeli aynı testte karşılaştır.
- [ ] 280 px’te yardım ve ortalama düğmeleri, 320 px’te Duraklat yazısı örtülmesin. Plan düğmesi ve aşama sayacı farklı anlam taşıyorsa kısa ve tutarlı ad ver. İlk bölümde yardım metniyle eşleştir.
- [ ] Üç Mevsim’de ilk hattın iki önizlemesinde bedel, kalacak kredi ve geçidin durumu birlikte okunsun. Yeni pencere ekleme. İlkbaharda hangi yazın seçileceğini varsayma. Bir kararın maliyeti sonraki mevsimde değişiyorsa geriye dönük yanlış tasarruf sözü verme.
- [ ] Sekiz bölümün her birinde oyuncunun ilk zor kararını ve kolayca tekrarlanabilen çözümü belirle. En çok birbirine benzeyen iki bölüm için farklı çözüm gerektiren yerel birer varyant üret. Ana haritaları ve yıldız sınırlarını koru.
- [ ] Üretim boyutunu ölç. Mevcut 696.697 baytın üstüne yalnız 3.303 bayt kalmıştı. Önce yinelenen veya kullanılmayan kodu kaldır. Shader kesintilerini körlemesine artırma. Sınırı büyütme.

## 1.1.20 · Bir depo gerçekten nerede işe yarıyor?

- [ ] Yerelde `tmp/yapi-deneyi.html` ve `tmp/aday-09-gece.html` özgün dosyalarını koru. Deneyi ayrı klasörde güncel kaynakla çalıştır. Eski deneyden oyun motorunun tamamını geri taşıma.
- [ ] Dalga’da normal depo, depo ve raf, yalnız raf ve yatırım yapmama seçeneklerini aynı başlangıçla karşılaştır. Beklenen yoğun dönem teslimatları sırasıyla 108, 116, 98 ve 90 / 120. Yeni sonuç farklıysa nedenini bul.
- [ ] Gece Vardiyası’nda önce yük biriktirme, sonra yoğunluk, dinlenme ve son seçim oynansın. Depo ile ikinci çıkış birbirinden farklı sorun çözsün. Çözümü ekranda verme.
- [ ] Üçüncü depo kullanımında iki şehrin farklı zamanda büyümesini kullan. Oyuncu hangi hatta stok tutacağına karar versin. Depo zorunlu olmasın. İkiz Şehirler’de ek kapının üstün olduğu karşı örneği koru.
- [ ] İnşaatta uygun kare, etki, bedel, kalan kredi ve çarpı/onay aynı akışta olsun. Depo gerçek yüke göre dolsun. İptal, geri alma ve yeniden yükleme kredi veya paket çoğaltmasın.
- [ ] Araştırma merkezinde mevcut Yük paylaşımı kararını üç ayrı darboğazda sına. En uzun bekleme, toplam teslimat ve harcamayı göster. Başka bir yükseltmeyle aynı sonucu veriyorsa bağımsız binayı zorla yayına sokma. Kaldırılmış stok desteğini geri getirme.
- [ ] Tek çevrimdışı dosya bırak. `tmp/Griduza-1.2-yatirim.html` içinde doğrudan sahne seçilebilsin. Ana kayıt anahtarını kullanma. Oyuncu değerlendirmesi eksikse bulguları otomatik ölçüm olarak etiketle.

## 1.2.0 · İlk bölgeyi tamamla, ikinciyi oynat

- [ ] Yerel GDD §16 geçerli. Dört bölge × sekiz bölüm hedefi var. Mevcut kimlikleri ve kayıtları koru. 09’dan önce 32 boş veya kilitli kart gösterme. Tek bölge varsa mevcut listeyi koru.
- [ ] Yerel adayda 09–10 için ilk bölgeden ikinciye geçişi oynat. Liste son oynanan bölgeyi açsın. Devam et doğrudan oyuna götürsün. 08 bitişi, 09 kilidi, geri dönüş ve eski sekiz bölümlük kayıtla erişimi kontrol et.
- [ ] 09’da hazırlık kararını öğret. 10’da daha geniş alan ve iki farklı talep dalgasıyla bağımsız uygulat. 11–12’de aynı soruyu tekrar etmemek için hangi yatırımın farklı sonuç verdiğini ölç. Yeterli oyuncu kanıtı yoksa adayları kampanyaya katma.
- [ ] İlerideki Sonsuz Ağ için mevcut iki haritanın açık hücre sayısını, görünür alanını ve yoğun hafta performansını ölç. Ayrı örnekte bir kenarı açıp geri dönüş, yakınlaştırma, dokunma ve kayıt davranışını incele. 3–4 kat alan hedefi 1.3–1.4 çalışması. Canlı v1/v2 kurallarına dokunma.
- [ ] 01–10 için kısa kalite tablosu bırak. Her satırda ana karar, ölçülen geçerli çözüm ve maliyet, farklı yaklaşım, yıldız, küçük ekran ve denenmemiş kısım yer alsın. Her bölümün eğlenceli olduğu sonucunu otomatik testten çıkarma.
- [ ] Kalıcı iyileştirmeleri ve kullanıcı kararı bekleyen içerikleri ayır. Deneysel bölgeyi `tmp/Griduza-1.2-bolge.html` olarak bırak. Canlıya uygun yeterli içerik yoksa sürüm doldurma. Yerel adayları açıp doğrula.

## Teslim

Her grupta ilgili kısa kontrolleri kullan. Tam kontrol yalnız gerçek yayın adayında bir kez. Başarısız senaryoyu tek başına yinele. Eski kayıtlar, çevrimdışı WebGL, küçük ekran, bedel ve iptal öncelikli. Yayında güncel devirdeki GitHub akışını uygula. En fazla son beş sürüm notu. APK yok.

Sonraki hedefler 1.3 büyük harita ve ulaşım, 1.3.10 ilk sekiz bölümün kalite kararı, 1.3.20 ikinci bölge, 1.3.29 üçüncü bölge, 1.4.0 dördüncü bölge ve genişleyen Sonsuz Ağ. 1.2 sonunda ölçümleri, açılacak dosyaları ve oyuncuya sorulacak en önemli tek soruyu devret.
