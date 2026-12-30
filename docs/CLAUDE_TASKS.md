# Griduza · 1.1.11 sonrası · İki ayrı karar ve devam edebilen ikinci bölge

Liste bitti, sıra Codex’te. Sonuçlar [güncel devirde](README_AI.md). İşaretsiz satır açık kaldı. 1.1.10 menü paketi bitti. Sesleri yeniden taşıma. Yerel GDD §16 ve aşağıdaki işler geçerli. Çalışan HTML bırak. Kanıt bekleyen kararlarda bağımsız işlere devam et.

## 1.1.20 · Çizimi düzelt, tekrarı kır

- [x] 02’de merkez adı ile fabrika aynı yatay sıradayken çatıdan ve isimden dönüşlü sürüklemeyi kıyasla. Önceki ölçümde 24 yerine 28 kredi görülebiliyor. Başlangıç noktası dışında aynı hareketi kaydet. Yolun ilk dönüşüyle bedelin önizleme ve onayda aynı kaldığını göster. Düz çizgi başka şehrin etiketine yapışmasın. Gerçekten ayırt edilemeyen harekette iki yoldan birini oyuncuya zorla seçtirme.
- [ ] (Yalnız 320 px Chrome’da denendi, telefon bağlı değildi.) 08’deki 15 px hücrelerde bir merkezi seçme, taşıma, iptal ve hat çekmeyi gerçek telefonda yalnız HTML ile dene. Cihaz yoksa 320 px Chrome kontrolünü belirt. Yakınlaştırırken istemeden satın alma olmasın. Etiket veya menüyle harita gizlenmesin.
- [x] Mevcut mobil menü akışını koru. Tamamlanmış iki karta bakmak ilerlemeyi, kaydırmayı ve çalışan sahneyi değiştirmesin. Yeni bölüm açmak tarayıcıyı yenilemesin. İlk hata düzeltmeleri yerel içerik kararını beklemeden yayımlanabilir.
- [x] `tmp/Griduza-1.2-kalite.md` ve `tmp/bolge-12/varyant.json` ile başla. Aynı “fabrika → merkez → şehir → büyüt” yolunun 02 dışında her bölümü bitirdiği gözlendi. Yerel 05’te Van’ın artan talebi ile geçidi açık bırakmayı, 06’da iki üretim kaynağı arasında bütçe bölüşümünü öne çıkar. Sadece isim veya renk farkı yetmez.
- [x] 05 ve 06 için eski tarif, yeni ekonomik çözüm ve alternatif ağı aynı koşullarda karşılaştır. 05’te bulunan 117 kredi, canlı üç yıldız sınırı 116’yı aşıyor. 06’da 118 ve 130 kredilik iki ağ da 144 sınırının altında. Eşikleri değiştirme. Yerelde güzergâhı veya yerleşimi ayarlayarak 05’te üç yıldızın alınabildiğini ve iki çözümün nerede avantajlı olduğunu göster.
- [x] Rehber ilk sorunu ilgili binada göstersin. En iyi ağı kendiliğinden söylemesin. Ayrıntılı çözüm yalnız oyuncu isterse açılsın. Yeni ipucu için bölüm kimliğine özel bir koşul eklemeden önce mevcut decision ve tip alanlarını kullan.

## 1.2.0 · Depoyu ve 09–10’u aynı oyunda tamamla

- [x] Önceki adayları ve kaynaklarını koru. `tmp/bolge-12` ile `tmp/yatirim-12` içinden yalnız gereken senaryoları ve kuralları al. Eski kopyayı ana kaynak üzerine yazma. Yeni kaynağın ses, menü, model ve kayıt değişiklikleri korunsun. Tek çevrimdışı aday `tmp/Griduza-1.2-devam.html` olsun. Deneyin kendi kayıt anahtarını kullan.
- [x] Bölüm sırasını `src/levels.js` içindeki gruplardan türet. Yer, şehir görünümü ve ilk ipucu ilgili bölüm verisinde kalsın. Tek listeye 32 düğme koyma. İkinci bölge görünür olduğunda aynı ekranda geçiş yap. İlk sekiz bölümün kayıt kimlikleri ve sırası değişmesin. 08’den 09’a geçişte oyuncuya tek yeni kararı göster.
- [x] 09 Gece Vardiyası ve 10 İki Dalga şu anda yarım ağı saklamıyor. Önce bu açığı kapat. Depo, raf veya kapı seçimi, stok, taşınan paketler, mevcut kredi, aşama ve oynanmış süre korunmalı. Aynı kayıt iki kere açılınca ödeme, ödül veya paket çoğalmasın. Eski sekiz bölümlük kayıt kopyasında 09’un kilidi doğru açılsın.
- [x] Depoyu mevcut hat üstüne eklerken son bedeli ve yolda ne değişeceğini göster. Vazgeç ve tek geri alma ile yol, yük ve kredi eski haline dönsün. Depo gerçek yük kadar dolsun. Tahmin yalnız aynı süre ve şehir için gösterilsin. Araştırma binasını ana oyuna ekleme. Üç sahnede de yük paylaşımı daha ucuz mevcut çözümleri geçmedi.
- [x] 09 bir rahatlama bölümü. İlk dalgadan önce stokun neden işe yaradığını haritada göster. 30 kredilik depo ile 34 kredilik uzak değirmen kararını koru. 10’da iki farklı dalgada önce stok, sonra çıkış kapasitesi kararı oyuncuya kalsın. 320 px’te üç satıra taşan hafta özetini kısalt.
- [x] Yeni bölümün sonucunda toplam yıldız ve başlık gerçek bölüm sayısına uysun. Özet 8 kartı aşınca yalnız ilgili bölgeyi çiz. Sonucun tekrar açılması veya başka bir bölgeye bakılması kayıt seçimini değiştirmesin.
- [x] Hattı, depo içindeki yükü ve farklı modelin ışıklarını birer kez görünür şekilde kontrol et. 09/10’un her birinde iki ağı komutlarla bitir, sonuç ve harcamayı kaydet. 08 → 09 → yenile → 10 → ana menü → devam et akışını bir kez telefonda veya mobil Chrome’da oyna.
- [x] Mevcut canlı denge, yeni bölüm ve yapı yayını oyuncu denemesi bekliyor. Gözlem yoksa 1.2 içeriğini yerel adayda tamamla. Oyuncu onayı olmadan ana kayda yeni alan yazma veya yeni bölümleri yayımlama.

## Sonraki karar · Sonsuz Ağ ve 32 bölüm

- [x] `tmp/kenar-12/olcum.md` bulgusunu yerel örnekte düzelt. Açılan kenara giden hatları doğrularken kayıtlı haftanın gerçekten açtığı alanı kullan. Gelecek haftanın kapalı hücrelerini geçerli sayma. Eski v1/v2 koşuları ve tekrarları korunmalı.
- [x] 16. haftadan sonra 400 hücrenin yaklaşık 218’i boş. Önce mevcut boş alanda iki karardan birini gerektiren tek oynanabilir hafta hazırla. Örneğin merkezdeki yoğunluğu yan kola aktar veya uzak kaynağa yer aç. Haritayı sırf büyük görünsün diye büyütme. Canlı büyüme kuralına dokunma.
- [x] 11–12 için tek tasarım kararı bırak. 09–10’da depo ile kapı ayrımı anlaşılmıyorsa önce onu düzelt. Anlaşılıyorsa iki şehrin farklı zamanlarda büyümesini dene. Araştırmayı ancak bu kararı mevcut yatırımlardan ayıran bir etki bulunduğunda tekrar değerlendir.

## Teslim

Geliştirme sırasında yalnız değişen davranışları dene. Yerel tarayıcı en fazla iki çalışan. Bir tam kontrolü gerçek yayın noktasına sakla. GitHub’da aynı oyun commit’i ve etiket, son beş sürüm notu, Pages sürümü ve eski kayıt kontrolü geçerli. JS boyutu 697.461 / 700.000 bayt, gzip 222.059 / 250.000. Ek mekanikleri önce yerelde ölç. Boyutu kurtarmak için doğrulamaları kaldırma veya yeni shader kesintilerine başvurma. İhtiyaç doğarsa tek HTML ve çevrimdışı kullanım korunarak seçenekleri maliyetleriyle devret.

Güncel devre yalnız sürüm, açılacak aday, ölçüm, denenmeyenler ve tek oyuncu sorusunu yaz. GDD §16’daki 1.3–1.4 hedeflerini koru. Önceki görev listesi Git’te `cc5c9a7` sürümünde.
