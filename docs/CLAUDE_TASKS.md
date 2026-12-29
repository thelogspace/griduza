# Claude · Griduza 0.2.4–0.2.25 · Harita üzerinde karar ver

**Seri tamamlandı. Canlı sürüm 0.4.0. Sıra Codex’te. Maddeler tek tek işaretlenmedi, sonuç ve yapılmayanlar aşağıdaki tabloda.** Aşağısı serinin ilk talimatıdır. Kullanıcı bu seriyi arka arkaya istiyor. İlk açık satırdan çalış. Her başarılı yayından sonra “devam” beklemeden sonraki pakete geç. 0.2.25 doğrulandığında dur, sırayı Codex’e bırak. Geçici gece listesi kapandı. Bu dosya tek etkin iş listesi.

## Çalışma düzeni

1. `git status -sb` ve [güncel devir](README_AI.md) ile başla. Paket, etiket ve canlı sürümü karşılaştır. İlk turda Codex’in src/input.js, src/ui.js ve tests/e2e/levels.spec.js değişikliklerini koru ve 0.2.4’e dahil et. docs/TEST.md ve devir belgeleri bu seriye ait. AGENTS.md ile CLAUDE.md içindeki yerel değişiklikleri ayrı tut. Başkasının dosyalarını geri alma.
2. Yalnız açık sürümü ve ilgili GDD §13–15 ile şartname Ek A/B maddelerini oku. Başlıkları `rg -n "^### 0[.]2[.]" docs/CLAUDE_TASKS.md` ile bul. Sıralama hedef, boş sürüm çıkarma talimatı değildir. Zaten çalışan bir özelliği tekrar yazma. Önce ölç, o başlıktaki eksik kararı veya görünür sonucu tamamla. Gerçek bir engelde bağımsız işleri sürdür.
3. Bir paket bir oyuncu kararı etrafında tamamlanır. Örnek sayıları kodlama. Geçerli rota, kredi ve hakları mevcut komutlardan al. Her eylem için ayrı pencere, altyapı veya bağımlılık ekleme. Teknik temizlik yalnız teslim edilen özelliğin ihtiyacı kadar olsun.
4. Sekiz bölüm, mevcut harita verisi ve ekonomi korunur. Yıldız, gelir, üretim, büyüme sıklığı, bekleme eşiği, kayıt sürümü veya hazır bina konumunu değiştirme. 07’de köprü yok. Ustalık oturumluk. 01–07’de hazır yerleşim, 08 ve Sonsuz Ağ’da oyuncu merkezi. Yeni bölüm, ücretli sistem, teknoloji ağacı, sunucu veya APK bu seriye dahil değil.
5. İşaretler renkten bağımsız anlaşılır olsun. Tek dokunuş ve sürükleme birbirini bozmasın. Harita incelemesi, geçici kopya, iptal ve geri alma birbirinden ayrıdır. Hareket azaltma ve kapalı ses tercihlerine uy. Tek bir görsel başarı efekti gerçek olaydan doğsun.
6. Geliştirmede kısa, riskli yolu kapsayan kontrol yeterli. Her maddeye ayrı test ekleme. Uygun örnekleri mevcut testlere koy. Aynı anda en çok iki veya üç tarayıcı oyunu. Gecikmeyi daha uzun sabit beklemelerle gizleme. Hata varsa önce en küçük tekrarını bul. Cihaz kullanılmıyorsa yalnız HTML testi yapabilirsin. Gerçek oyuncu veya telefon ölçülmediyse belirt.
7. 700 KB ilk JS ve 250 KB gzip bütçelerini koru. Gereksiz kopya, kullanılmayan varlık veya yinelenen kodu azalt. Bütçeyi, otomatik kontrolü ve oyun kurallarını aşmak için eşikleri gevşetme. Tek HTML ve Pages aynı oynanışı taşısın.
8. Yayın adayı hazır olduğunda son beş oyun içi notu, sürüm numarasını ve çevrimdışı HTML’yi doğrula. Tam `pnpm check` yayın adayı başına bir kez. Sorun olursa düzelt, ilgili denetimi tekrar çalıştır. Başarılı develop kontrolü, aynı oyun commit’iyle main ve etiket, GitHub Pages, canlı sürüm ve ilgili eski kayıt doğrulaması. `gh-pages` elle düzenlenmez. GDD, şartname, tmp ve özel dosyalar depoya girmez.
9. Her başarılı paketin satırını güncelle. Oyun commit’i, en kısa kanıt ve önemli açık iş yeterli. Devirde son iki kayıt, eskiler arşivde. Bu listeyi 0.2.25 bitmeden arşivleme veya tek sürümlük dosyayla değiştirme. Ara devirlerde sıra Claude’da. Yayın engelliyse üstüne başka etiket basma. Kotada veya kesintide son doğrulanmış noktayı bırak. Kaldığın yerden devam ederken gerçek Git durumunu esas al.

## İlerleme

| Sürüm  | Oynanabilir teslim                        | Durum ve kanıt                                                                                                        |
| ------ | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 0.2.4  | Seçtiğim yol kaybolmasın                  | Seçilen yol ağ planı ve 10 tur denemesinden sonra duruyor · `718a179`                                                 |
| 0.2.5  | Parmağın izini doğru takip et             | Düz kaydırma kendi uzunluğundaki düz yolu alıyor, isimden ve binadan aynı hat · `89d75c2`                             |
| 0.2.6  | Onaydan önce kıvrımı düzelt               | Seçilen kare iğneyle duruyor ve sürüklenebiliyor · `84cdcd5`                                                          |
| 0.2.7  | Kurulu hattın yönünü düzelt               | Kurulu hat seçilen kareden geçiriliyor, ücret önceden yazıyor · `63b49df`                                             |
| 0.2.8  | Trakya’da ilk teslimatın yönü             | Hattın bitebileceği her bina işaretli · `f54b95b`                                                                     |
| 0.2.9  | Ege’de yarınki koridoru izle              | Sonraki hattın nerede ve ne kadar değiştiği haritada · `618a080`                                                      |
| 0.2.10 | Akdeniz’de son çıkışın değeri             | Boş çıkış hatta devam ettiriyor, dolu çıkış hattını açıyor · `d65fad6`                                                |
| 0.2.11 | İç Anadolu’da şehre gelen yükü takip et   | Paket getirmeyen hat söyleniyor, tek kaynağa bakılabiliyor · `40d61ed`                                                |
| 0.2.12 | Doğu Anadolu’da gölün çevresini oku       | Kalem kapalı zeminde duruyor, yolun devamı gösteriliyor · `e42bbaa`                                                   |
| 0.2.13 | Karadeniz’de sırtın iki ucunu tart        | 06’da da hattın karesi seçiliyor · `80eb13d`                                                                          |
| 0.2.14 | Marmara’da hazır hattı çalışırken incele  | Seçilen hattın nereye gittiği görünüyor. Deniz giriş ve çıkış işareti yapılmadı · `68e027a`                           |
| 0.2.15 | Avrupa’da boş çıkış için iki gelecek      | Boş çıkışın seçilen şehri ve merkezin yeri korunuyor · `e368be8`                                                      |
| 0.2.16 | Yerleşimden önce giriş ve çıkışı seç      | Merkez kurulmadan giriş yönü seçiliyor · `785320a`                                                                    |
| 0.2.17 | Hat kurmadan önce bir kısa deneme         | Çizilen hattın ne getireceği tek dokunuşta · `9edbb7a`                                                                |
| 0.2.18 | Ücretin karşılığı haritada kalsın         | Geri almanın ne iade ettiği yazıyor. Tek adım geri · `6d051ab`                                                        |
| 0.2.19 | Tıkanan şehri kurtar                      | Eksik üreten fabrikadan en çok eksiği olan şehre · `cade3c6`                                                          |
| 0.2.20 | Gelecek haftanın iki ihtiyacını tart      | Ödül iki şehrin gelecek ihtiyacına göre tartılıyor · `582fcea`                                                        |
| 0.2.21 | Köprü nereye değer?                       | Köprünün altındaki ve üstündeki hat ayrılıyor. Saklama tahmini yazılmadı, 54 durumun 1’inde fark ediyordu · `92c59b2` |
| 0.2.22 | Son haftalarda kritik şehri bul           | Ekran dışındaki en acil şehre tek dokunuş · `d3c3629`                                                                 |
| 0.2.23 | Bu kez başka yoldan bitir                 | 05 ve 08’e isteğe bağlı hedef. 05’inki 156 kredi, bir yıldız · `d00f72f`                                              |
| 0.2.24 | Sonuçtan yeni denemeye                    | Sonuçtan ağa bakılıyor, 08’den Sonsuz Ağ açılıyor · `297c2a3`                                                         |
| 0.2.25 | Bağlantıyı gör, değiştir ve sonucunu izle | Son seçim hatırlanıyor, JS yaklaşık 50 KB küçüldü · `eaad8fd`                                                         |

## A · Hattı kendi elinle şekillendir

### 0.2.4 · Seçtiğim yol kaybolmasın

- [ ] Codex’in yerel düzeltmelerini incele ve bu pakete dahil et. 05’te “Buradan geçir” açıkken ağ planı ve 10 tur denemesi üzerinden hatta dön. Son kare, yol, tahmini bedel ve etkin mod geri gelmeli.
- [ ] 05’te Fabrika 2 → Muş otomatik 26, Bitlis için ikinci hat 40. (5,12) üzerinden 30 ve 32. Bugün ödenecek 30 ile iki hattın 62 kredilik tahminini ayır. 66 → 62 farkı yalnız aynı hedef ve aşama için geçerli. İki hattın toplamını bütün ağın fiyatı gibi yazma.
- [ ] Rota ortasındaki başka bir kareye dokunulduğunda seçili hat oradan geçiyorsa yönünü değiştirme. Kapalı karede önceki geçerli yol hâlâ seçili olmalı. Hedef adını yanlışlıkla satın alma düğmesine dönüştürme.
- [ ] Ödül ekranının altından beliren onay kısa süre devre dışı. Bir dokunuşla ödül, ayrı bir onayla hat. Hızlı çift dokunuşu ve düğmenin yeniden açılmasını koru. Sabit bir bekleme ekleme.
- [ ] 07’de ara nokta erişilebilir kalsın. Hazır İstanbul hattı korunurken 84 kredilik bir dolambaç İzmit’i yalnız 4 kredi ucuzlatıyorsa bunu avantaj olarak önermemeli. Fiyat değişmiyorsa “Aynı ücret” yeterli.
- [ ] JS bütçesini ölç. 0.2.3 sonrası yerel yapı yaklaşık 690 KB. Yeni koddan önce yinelenen hesap ve metinleri tespit et. Yalnız aynı işi yapan parçaları birleştir. Limitleri veya bütçe testlerini yükseltme.

**Kabul** — Oyuncu seçili yolu kaybetmeden deneme yapıyor. Köprü ödülü hattı kendiliğinden satın almıyor. Mevcut beş ilgili tarayıcı örneğini yeniden yazma.

### 0.2.5 · Parmağın izini doğru takip et

- [ ] Fabrika adından çizime başlarken ilk kareyi binanın gerçek bağlantı noktasına sabitle. Etiketin zeminden yüksekliği fazladan dönüş üretmesin. Aynı hareketi çatıdan ve isimden başlatarak kıyasla.
- [ ] Parmağın bina üzerine kayması ile yalnız yazının üzerinden geçmesini ayır. Ara şehrin etiketi üzerinden geçen düz hat hedef değiştirmesin. Dokunarak isimle seçim devam etsin.
- [ ] Düşük kare hızında atlanan hücreleri mevcut çizim mantığıyla tamamla. Hızlı bir kaydırma ile yavaş çizim arasındaki farkı yalnız gerçekten farklı bir dönüş varsa koru.
- [ ] Geri sürükleyince son kıvrımı kaldır. Döngüyü kes, daha önce geçilen karenin ücretini iki kez alma. Çizgi otomatik olarak başka bir hazır hatta birleşmesin.
- [ ] İkinci parmak girince ödeme olmasın. Ekran kenarına çıkıp geri dönme, pointercancel ve yön değiştirmede asılı başlangıç işareti bırakma.
- [ ] 0.1.26’da fabrika adına dokunarak başlayan deneme binadan başlayacak şekilde değiştirilmişti. İki başlangıcı da aynı kısa örnekte kapsa. Oyuncunun bilerek çizdiği uzun yolu zorla kısaltma.

**Kabul** — Aynı düz hareket iki başlangıçta aynı ücretle bitiyor. Kasıtlı dönüşler korunuyor. Fazla dönüşte fiyat düşmüyor ve ücret alınmıyor.

### 0.2.6 · Onaydan önce kıvrımı düzelt

- [ ] 05’te tek ara nokta işaretini hareket ettirilebilir kıl. Yeni bir mod açmadan, işareti tutup başka geçerli kareye götürmek mevcut “Buradan geçir” seçimine denk gelsin.
- [ ] Haritayı boş yerden sürükleme ile işareti sürüklemeyi ayır. Yalnız işaretin üzerinde başlayan hareket rotayı etkilesin. Alternatif olarak kareye tek dokunuş yine çalışsın.
- [ ] Aynı hücrede kaldıkça rota arama. Son geçerli yolu hafif, yeni adayı belirgin göster. Bırakmak yalnız önizlemeyi günceller. Ücret yalnız onayla düşer.
- [ ] Suya, dolu yola veya dışarı bırakılırsa son geçerli işarete geri dön. Doğru fiyatı koru. Geri dönmek için oyuncudan iki ucu tekrar seçmesini isteme.
- [ ] “Otomatik yol” işareti temizlesin. Ağ planı, hedef değişikliği, yeni başlangıç ve çıkışta geçici konumun ömrü tutarlı olsun. Kayda yeni bir alan koyma.
- [ ] 05’te gerçek fayda ve çizim rahatlığı varsa aynı tek işareti 07 ve 08’e mevcut giriş kodu üzerinden taşı. İşarete basmayı kolaylaştırmak için komşu bina veya onay alanını kapatma.

**Kabul** — Oyuncu 05’te 30 ve 38 kredilik iki konum arasında baştan çizmeden gidip gelebiliyor. Hatalı bırakma ücretsiz, onay tek işlem.

### 0.2.7 · Kurulu hattın yönünü düzelt

- [ ] 05 ve 02’de zaten ücretli bir hattı yeniden çizme izni var. Seçili hat için mevcut “Diğer yol”un yanında, geçerli ise tek ara nokta ile kendi alternatifini deneme olanağı ver.
- [ ] Hesapta yalnız eski hattın ara hücrelerini geçici olarak boşalt. Aynı iki uç, gerçek sınırlar, başka hatlar ve bütün bina kareleri korunmalı. Hazır hatlar veya izin verilmeyen bölümler bu özelliği almamalı.
- [ ] Yeni yol eskiyle aynıysa ücretli onay sunma. Farklıysa iade, yeni hat bedeli ve net harcama ayrı anlaşılmalı. Negatif net ücret kredi iadesidir. “−−” veya “+−” yazma.
- [ ] REROUTE_EDGE komutunun mevcut atomik davranışını kullan. Geçici kopyadaki denemeyi gerçek silme ve inşa komutlarıyla taklit edip iki geri alma adımı yaratma.
- [ ] Etkilenen gelecek şehirde bağlantı ucuzluyor mu, pahalılaşıyor mu, ortadan mı kalkıyor göster. Seçili yol ve sonradan yapılacak hat aynı anda ödenmez.
- [ ] Yalnız 05’teki 26 maliyet / 19 iade örneğini ve 02’deki Aydın senaryosunu kontrol et. Geçerli özel yol, yeniden yükleme ve tek geri alma ile doğrulansın.

**Kabul** — Oyuncu kurulu ücretli hattı yıkmadan kendi geçtiği kareyle değiştirebiliyor. Mevcut ağ, görüntü ve kayıt aynı yolu gösteriyor.

## B · Coğrafya gerçek kararı anlatsın

### 0.2.8 · Trakya’da ilk teslimatın yönü

- [ ] 01’de açık arazinin dış siluetini ova, ağaç kümeleri ve yol kenarı ayrıntılarıyla yumuşat. Oynanabilir alanın sınırını kaldırma. Mevcut karelere dekor yüzünden yasak izlenimi verme.
- [ ] Edirne’nin ilk aktif kapısını fabrikadan ve merkezden seçilebilir şekilde ayır. Hazır ürün, bekleyen talep ve teslim edilen ürünün işaretleri aynı görünmesin.
- [ ] İlk paketi mevcut akıştan takip et. Önce merkez sonra şehir aşamasının karıştığı durumda geçerli uçları işaretle. Oyuncu doğrudan yol kurduysa merkez zorunluymuş gibi uyarma.
- [ ] Tekirdağ açıldığında mavi çatılı şehir ile Edirne’nin gelişmiş görünümünü aynı ekranda koru. İki rota denendiğinde yalnız ilgili bina isimleri haritayı paylaşsın.
- [ ] İki şehrin talebi de karşılandığında ortam kısa süre sakinleşsin. Yeni uyarı çıkana kadar başarılı hattın üstünde kalıcı metin bırakma. Hızlı oyun ve hareket azaltmada işleyiş değişmesin.
- [ ] Tekrar oynayan kullanıcıya zorunlu tanıtım ekleme. Rehbersiz başlangıçta yanlış dokunmanın ardından doğru binayı bulmak hâlâ mümkün olsun.

**Kabul** — İlk ağ kurulurken kaynak ve alıcılar isim okumadan ayırt edilebilir. Başlatma ve geri alma süresi korunur. Yardımsız başarı oranı oyuncu gözlemi olmadan raporlanmaz.

### 0.2.9 · Ege’de yarınki koridoru izle

- [ ] 02’de tek kritik kare vurgusunu, ihtiyaç olduğunda gelecekteki hattın yalnız farklılaşan bölümüne genişlet. İki otomatik güzergâhın tamamını üst üste boyama.
- [ ] Aydın önizlemesinde hangi yolu hangi bedelin takip ettiğini küçük bir işaretle bağla. İlk bakışta tüm çözümü açıklama. İlgili alternatif açılınca 14 ve 26 kredi farkı görülsün.
- [ ] Kullanıcı ikinci yolu seçtiğinde kamera sabit kalsın. İlk ve ikinci rota aynı kareyi paylaşıyorsa o kare seçim değiştirmesin.
- [ ] Üçüncü aşamada gerçekten kullanılmış koridoru kısa süre vurgula. Sonraki yol oyuncunun başka kararından dolayı değiştiyse eski tasarrufu gerçekleşmiş gibi gösterme.
- [ ] Değirmen ve tarhların gölgesini dört kapalı karede tut. Manisa bağlantısı ile Aydın etiketini ayır. Kısık hareket ayarında koridor yine fark edilsin.
- [ ] Doğrudan İzmir çözümünde de dene. Ustalık hedefi alternatif çözümü başarısız saymasın. Sadece üç yıldız için gereken sınırı göster.

**Kabul** — Bugünkü iki 14 kredilik yolun neden farklı olduğu yalnız yollar değiştirilerek anlaşılabiliyor. Aydın için gerçek hat açılınca önceki tahmin güncel fiyatın üzerine binmiyor.

### 0.2.10 · Akdeniz’de son çıkışın değeri

- [ ] 03’te seçili fabrika ve merkezin boş çıkış işaretini etkileşimli hâle getir. Dokunmak o binadan hat başlatmaya denk gelsin. İki kapının ayrı özel hak olduğu izlenimini verme.
- [ ] Yeni hat hedefi üzerinde son çıkış doluyorsa açılacak Hatay ile ilişkiyi göster. Başka beslenen merkezde uygun bir yol varsa yanlış kesin uyarı üretme.
- [ ] Mevcut yükseltme ile doğrudan hat karşılaştırmasında, daha sonra açılacak şehir için kalan yolun bedelini bir kez yaz. Aynı onay adımına iki işlem sığdırma.
- [ ] Çıkış dolduğunda oyuncunun seçtiği dolu kapıdan ilgili hatta ulaşmasını sağla. Ücretli yıkım için mevcut ayrı onayı koru.
- [ ] İskele ve genişleyen yükleme alanı doğrudan yükseltme gerçekleşince değişsin. Önizleme, geri alma ve kayıt yüklemesinde kapasite ile görsel uyumlu kalsın.
- [ ] Hatay için iki farklı kurtarma yolundan birinin bugün ucuz ama başka şehir için yetersiz kaldığı bir örnek varsa onu önerme. Sadece doğrulanmış yolu vurgula.

**Kabul** — Çıkışa dokunarak hat başlatılabiliyor. Çıkışı kapatan oyuncu kurtarma ekranına doğrudan ulaşabiliyor. 82 kredi sınırı aynı.

### 0.2.11 · İç Anadolu’da şehre gelen yükü takip et

- [ ] Mevcut fabrikadan şehre izlemeyi ters yönde kullanılabilir yap. Konya seçildiğinde yalnız o şehre gerçekten veri taşıyan bağlantılar ve besleyen fabrikalar ayırt edilsin.
- [ ] Hat bağlı ama paket gelmiyorsa bunu fiziksel bağlantı varlığından ayır. Örnekleme için mevcut tur verisini kullan. Yeni geçmiş kayıt deposu kurma.
- [ ] İki kaynağı olan şehirde kaynaklardan birine dokunarak yalnız o kolu incele. Tekrar dokunma veya vazgeçme normal görünüme dönsün.
- [ ] Fabrika üretim sınırı, merkezin dağıtım sınırı ve son hattın taşıma kapasitesi arasından ilk gerçek nedeni vurgula. Bir başkasını yükseltmek sorunu çözmüyorsa yönlendirme yapma.
- [ ] Konya kaynağı değiştiğinde kazanan ile kaybedeni aynı birimle ifade et. Toplam değişmese bile Niğde’nin kaybını gizleme. Yüzde farkını paket sayısı gibi yazma.
- [ ] Kaynak seçimini değiştirmeden haritayı kapat, yeniden aç. Önceki incelemenin renkleri ve işaretleri başka şehirde kalmasın.

**Kabul** — Oyuncu Konya’dan başlayarak tıkanan binaya ulaşabiliyor. Mevcut fabrika seçimi, elle çizim ve dokunma önceliği bozulmuyor.

### 0.2.12 · Doğu Anadolu’da gölün çevresini oku

- [ ] 05’in gerçek kapalı göl hücrelerinden tek bir kıyı silueti oluştur. İç sınır çizgileri suyu dokuz ayrı kutu gibi göstermesin. Dış kıyının basamakları doğru hücrelerde kalmalı.
- [ ] Kıyının karşılıklı iki ucunu ayırt edilebilir kıl. Kıyı taşları ve mevcut tekne yola taşmasın. Sınırın tam nereden geçtiği yol çiziminde daha belirgin olsun.
- [ ] Bir parmakla göle girildiğinde en son geçerli kara karesini ve geçilebilir komşuyu göster. Engel atlayarak yol üretme. Mevcut kaydırma hareketi kalmalı.
- [ ] Kıyı bandındaki yol işaretleri üst üste geliyorsa ana çizgiyi öne al. Seçili kare başka bir seçenekle çakıştığında fiyat etiketine bakmadan hangisinin seçili olduğu anlaşılsın.
- [ ] İlk başarılı kıyı teslimatında tek bir kısa hareket göster. Bitlis’in ikinci hattı için bu yolun açtığı yer fiilen kullanılmışsa o hücrede vurgu yap.
- [ ] 320 piksel genişlikte 10. ve 11. satırdan birer seçim yap. Oyuncunun yaklaştırıp geri aldığı kamerayı yeniden sıfırlama.

**Kabul** — Suya çizilemediği anlaşılır. Otomatik, diğer yol ve özel kare olmak üzere üç gerçek yol küçük ekranda seçilebilir. Bitlis’in sonraki fiyatı yol değiştirilince yenilenir.

### 0.2.13 · Karadeniz’de sırtın iki ucunu tart

- [ ] Mevcut sırtın her iki ucunda açık geçişi seçili yol için incele. İki geçerli güzergâh varsa seçenek sun. Geçersiz veya aynı yere çıkan güzergâhı ikinci seçenek gibi gösterme.
- [ ] 06’ya tek ara nokta seçimini yalnız yeni bir fiziksel tercih sağlıyorsa taşı. Bir örnekte farklı güzergâhın Rize’ye, Ordu’ya veya ikinci bir bağlantıya gerçekten etkisini göster.
- [ ] İlk hattın yolu değiştirilince ikinci hattı geçici ağ üzerinde yeniden hesapla. İlk planın fiyatı veya seçilen fabrikası yeni ağla çelişiyorsa eski onay geçersiz olsun.
- [ ] Rize’yi merkezden besleyen 66 kredilik planı ve doğrudan 56 kredilik planı koru. Ordu büyüdüğünde toplamların eşitlenebildiğini sonraki görünümde açıkla. Önden çözümü söyleme.
- [ ] İki yamaçta çatı ve basamak yönünü kullanarak yerleşimleri ayır. Yüksek binalar yolun dağa yaklaştığı kareyi örtmesin.
- [ ] Geçiş tercihleri hiçbir gerçek avantaj üretmiyorsa gereksiz düğmeyi çıkar. O durumda iki plan arasında fiyat yerine açık kalan fiziksel çıkışı ve kalan kapasiteyi karşılaştırılabilir hâle getir.

**Kabul** — Ordu’nun ilerideki ek hattı bir başka şehirden paket eksiltiyorsa görülebiliyor. Eşdeğer yol seçimine yapay maliyet eklenmiyor.

### 0.2.14 · Marmara’da hazır hattı çalışırken incele

- [ ] Mevcut hazır İstanbul hattı ile sonradan kurulan Yalova hattını seçili durumda ayırt ettir. Hazır hat soluk diye boş veya silinmiş görünmesin.
- [ ] Uzun hazır hattın üstünde “Nereye gidiyor?” işlevini mevcut seçimle birleştir. Kaynak ve hedefe doğru yön hareketi yalnız seçili hat için çalışsın.
- [ ] Kaynağı koru ve değiştir seçeneklerinde kısa ve uzun yolun bugünkü toplamını, sonraki İzmit bağlantısını ve iflas ettirecek eksik krediyi ayrı tut. Bir sonraki aşama tahmini harcama değildir.
- [ ] Bir çizimi tekrar planladığında seçilen ara noktanın koridoru etkileyip etkilemediğini göster. Hiçbir sonraki fark çıkmıyorsa yalnız bugünkü farkı yaz. “Daha iyi yol” diye etiketleme.
- [ ] Deniz tarafında dolanan bir hattın kıyıya girdiği ve çıktığı kareyi belirginleştir. Mevcut kıyı şekli, iskele ve tekne kullanılsın. Köprü seçeneği ve köprü işareti hiçbir koşulda çıkmasın.
- [ ] İstanbul’un teslimatı kesilmeden hat değiştirmeyi dene. Bir kez vazgeç, bir kez uygula ve geri al. Her dönüşte aynı hazır hat yeniden iadesiz olmalı.

**Kabul** — 36 ve 42 kredilik başlangıç tercihlerinin neden farklı olduğu okunabiliyor. Oyuncu 40 kredilik özel Yalova yolunu seçerse eski toplam kalmıyor.

### 0.2.15 · Avrupa’da boş çıkış için iki gelecek

- [ ] 08’de Berlin ve Viyana hedef düğmesi zaten var. Yeni iş, hedefi önizlerken seçili merkezin tek boş çıkışının kime ayrılacağını iki hareketle karşılaştırmak.
- [ ] Gelecek yolun yalnız ayrı ve görünür kesitine dokunmak ikinci hedefi önizleyebilsin. Boş kareye merkez taşıma ile çakışırsa işareti hedef etiketine koy. Belirsiz dokunmada merkez taşınmasın. Erişilebilir düğme kalsın.
- [ ] Her iki aday konumda aynı hedef seçili kalsın. Konum değiştirince kendiliğinden son şehre dönme. Eski hedef geçersiz olursa nedenini açıkla.
- [ ] Henüz aktif olmayan şehre gerçek hat satma. “Gelecek bağlantı” ile bugünkü iki hat maliyetini ayır. Burada fiyat hesaplamak çıkışı rezerve etmez.
- [ ] İlk hat elle değişince ikinci hattın fiyatını ve kalan kullanım hakkını güncelle. Kaynak ve hedefi yeniden seçmek önceki denemeye ait hayalet yolu kapatsın.
- [ ] Paris için (10,2) ve (8,2) konumlarında 20 kredi aynı kalırken Berlin 8/12 ve Viyana 16/12. Roma için Londra ve Madrid arasında geçişi kısa yan ekran kontrolünde dene.

**Kabul** — İki konum arasında ileri geri geçişte aynı hedef izlenebiliyor. 0.2.2’de kesikli yola dokunmanın istemeden merkez taşıması riski artık yok.

## C · Oyuncu kendi ağını değiştirebilsin

### 0.2.16 · Yerleşimden önce giriş ve çıkışı seç

- [ ] 08’de bir merkezi onaylamadan önce mevcut fabrika ve şehir seçimine iki hattın geçtiği yönleri gösteren küçük önizleme ekle. Mevcut “Yeniden seç” yolunu kullan.
- [ ] Giriş hattının iki yasal güzergâhı varsa birini haritada seçtir. Seçili girişin hücreleri kopyada ayrıldıktan sonra çıkışı hesapla. İki yolu aynı boş hücreden geçirme.
- [ ] Çıkış kapanıyorsa konumu değiştirmeden giriş güzergâhını geri aldır. İki çözüm de yoksa yakın bir kareye taşımayı teklif et. Otomatik en iyi yer arayıcısı yazma.
- [ ] Kullanıcı onay verince yalnız merkez kurulur. Seçilen giriş hattı önizlemeye gelir. Hat kurulunca çıkış yolu geçerli ise sıradaki önizleme açılsın. Her biri ayrı ödenir.
- [ ] Bir aşamada iptal edilirse önceki ödemelerden hangilerinin kaldığını gerçek ağ göstersin. Kurulu fakat boş merkezi ücretsiz taşıma çalışmaya devam etsin.
- [ ] Etkileşim uygulanabilir bir fark üretmezse fiyat seçimini çoğaltma. Çakışan giriş ve çıkışı tek ekranda çözebilen en kısa akışı tut.

**Kabul** — Oyuncunun onaydan önce seçtiği giriş, kurulum sonrasında farklı bir otomatik yolla değiştirilmiyor. İki merkez hakkı iki ayrı eylemle harcanıyor.

### 0.2.17 · Hat kurmadan önce bir kısa deneme

- [ ] Mevcut “Ağ planı → Bu hatla dene” akışını 03 ve 05’te kritik karşılaştırmalardan erişilebilir kıl. Aynı komut için ikinci simülasyon motoru oluşturma.
- [ ] Neler değişecek sorusunu tek bir harita üzerinde cevapla. Önce ve sonra görünümünde en fazla iki etkilenen şehirle başla. Gerekiyorsa kalanları isteğe bağlı ayrıntıda tut.
- [ ] Mevcut 10 turluk deneme ile uzun süreli akışı karıştırma. Depo açığı gizliyorsa “İlk 10 tur” ifadesi kullan. Ek süreyi gerçek oyunda bekletme.
- [ ] Kaynak ve şehir seçimini, rotayı, ara noktayı ve kamera konumunu denemeden dönüşte koru. Oyuncunun seçmediği ikinci bir işlemi sonuç ekranından uygulama.
- [ ] Deneme sırasında gerçek sayaç, başarı, sesli ödül veya işlem kaydı üretme. Geri döndüğünde duraklama durumu ilk açılıştakiyle aynı olsun.
- [ ] Kaybın olmadığı bir ağda boş olumsuz satırlar gösterme. Yetersiz kredili yolu gerçek çözüm diye işaretleme.

**Kabul** — Oyuncu tek hat için önce sonucu görüp sonra kendi onayıyla satın alıyor. Denemeden önceki ve sonraki kaydedilmiş ağ özdeş.

### 0.2.18 · Ücretin karşılığı haritada kalsın

- [ ] Oyuncu bir hattı seçtiğinde ilk bakışta yalnız hat bedeli, mevcut taşıma ve hedef anlaşılsın. Yıkım iadesini ancak silme veya yeniden çizme gündemdeyken öne çıkar.
- [ ] Onaylanan yeni hatta gerçek net bedeli kısa süre yolun uygun bir ucunda göster. Geri alındığında aynı işlemi tam geri ödeme olarak, silindiğinde kurala bağlı kısmi iade olarak belirt.
- [ ] Ödeme sırasında para göstergesinin değişimini tek noktada tut. Aynı olayda ekran üstünde, yol üzerinde ve kart içinde üç uçuş başlatma. Artı kredi ile harcanan kredi biçimle de ayrılsın.
- [ ] 07 hazır hat, 05 kısmi iade, 08 ücretsiz merkez ve haftalık kredi ödülü için dört farklı davranışın aynı muhasebe kaynaklarını kullandığını kontrol et.
- [ ] 2× hızda bir sonraki onay, devam eden süs animasyonunun bitmesini beklemesin. Yanlışlıkla ikinci işlem yaratma. Azaltılmış harekette son değer anında okunabilsin.
- [ ] Paket teslimatı başına gelir olmayan bölümlerde hayalî altın üretme. Gerçek artış yoksa yalnız teslimat sayacını hareket ettir.

**Kabul** — 05’te 26 kredilik hattı silmekle hemen geri almak farklı tutarlar gösteriyor. Karşılaştırma, kayıt yükleme ve boş dokunma asla kredi efekti üretmiyor.

### 0.2.19 · Tıkanan şehri kurtar

- [ ] 03, 04 ve 06’daki mevcut sorun saptama işlevlerini incele. Her biri için bir gerçek tıkanma örneği seç. Oyuncunun uyarıya dokununca hangi binaya baktığı açık olsun.
- [ ] Yetersiz gelen hat, dolu çıkış, düşük fabrika üretimi ve yetersiz merkez dağıtımı farklı nedenlerdir. En yakın binayı otomatik suçlama. Yalnız ölçülen nedeni vurgula.
- [ ] Oyuncu isterse bir sonraki müdahaleyi haritada deneyebilsin. Mevcut hat seçimi, yükseltme veya kurtarma adımına bağla. Yeni seçenek yöneticisi kurma.
- [ ] Aynı sorun iki şehirde varsa önce en çok kaybedeni göster. Kullanıcı diğer şehirde inceleme başlatmışsa odağı geri çalma.
- [ ] Gerçek teslimat iyileşince uyarıyı güncelle. Depodan çıkan tek paket henüz kalıcı çözüm değilse “sorun çözüldü” mesajı verme. Yeni eksikliği farklı şehirde saklama.
- [ ] Kurtarma önerisi çalışmıyorsa bedeli düşürme veya kuralları değiştirerek testi geçirme. Öneriyi kaldır, gerçek kısıtı ve mümkün bir sonraki eylemi göster.

**Kabul** — Üç bölümde aynı uyarıya dokunma alışkanlığıyla üç farklı sorun teşhis edilebiliyor. Birincil işlem gösterilen nedenin çözümüne gidiyor.

## D · Sonsuz Ağ’da kıt kaynakla karar ver

### 0.2.20 · Gelecek haftanın iki ihtiyacını tart

- [ ] 0.1.25’teki “Önce haritaya bak” akışını koru. İki veya daha çok şehir değişiyorsa oyuncu birinci şehri seçip ardından ikincisini inceleyebilsin. Seçili ödülü başka şehre bakınca sıfırlama.
- [ ] Her şehir için beklenen ek talebi aynı biçimde ver. Büyüyen ve yeni açılan şehri farklı şekillerle işaretle. Gelecek fabrikanın açılmasını şehir büyümesi gibi anlatma.
- [ ] Aynı hakkın iki şehre birden yetmediği durumda bunu açık et. Birinci örnekte kullanılan çıkış veya köprüyü ikinci hatta ücretsiz tekrar sayma.
- [ ] Sadece bir değişim varsa eski tek dokunuş kalsın. Yeni bir hafta ekranı veya zorunlu sıralama ekleme. Ek bilgi harita seçiminde görünsün.
- [ ] Önizlemeden geri dönünce gerçek seçim, haklar, stoklar ve tur aynı olmalı. Kayıt açılınca rastgele yeni teklifler üretme.
- [ ] Örnekleri mevcut tohumlarla sınırla. Harita 5, sekizinci hafta Dubai yolu köprüyle 14, köprüsüz 34 kredi. Bu sayılar doğrulama içindir.

**Kabul** — Oyuncu aynı iki ödülü iki farklı ihtiyaç üzerinde deneyip birini seçebiliyor. Hangi şehre bakarsa baksın tek ödül alıyor.

### 0.2.21 · Köprü nereye değer?

- [ ] 0.2.3’ün çalışan iki rota seçimine, köprü geçişinin hangi iki hattı birbirinden ayırdığını gösteren kısa bir inceleme ekle. Kesişimi aktarma merkezi gibi çizme.
- [ ] Birden fazla kesişim varsa gereken hakkı gerçek path üzerinden say. Bir hak varken iki geçiş gerektiren çözüm satın alınamasın. Alternatif uygunsa hak harcamadan göster.
- [ ] Köprü kullanma veya saklama yerine göre ilerideki bir şehrin erişimi gerçekten değişiyorsa bunu yalnız bilinen gelecek hafta üzerinden söyle. Belirsiz bir sonraki haftayı garanti etme.
- [ ] Köprü kurulumunun yüksekliği ve gölgesi alttaki yolun ve paket türünün okunmasına izin versin. Dokunmada üstteki veya alttaki hat arasında geçiş yapılabilsin. İkisini birden silme.
- [ ] Önizleme, ödeme, geri alma ve yeniden yüklemede hak sayıları doğrulanmış oyun kurallarına bağlı kalsın. Köprü isteyen yeni bir yol eski bir hakkı ikinci kez kullanamasın.
- [ ] Sonsuz Ağ’a serbest ara nokta bu paketin hedefi değil. Mevcut arama bir geçerli yol veriyorsa iki seçenek varmış gibi ikinci kart yapma.

**Kabul** — Tohum 7’de altıncı hafta Fabrika 1 → Tokyo için 24 ve 60 kredi karşılaştırması çalışıyor. Üst ve alt hattın ayrı paket taşıdığı anlaşılabiliyor.

### 0.2.22 · Son haftalarda kritik şehri bul

- [ ] Mevcut bekleme hesabı ve kayıp sınırını kullan. Ekran dışında kalan en acil şehir için tek dokunuşla odağa dön. Oyuncu yol çiziyorsa kamerayı zorla taşıma.
- [ ] Birden fazla kritik şehirde iki eşit uyarıyı aynı kareye bindirme. Kalan süreye göre sırala. Oyuncunun incelediği şehirde dur, sürekli başka şehre kayma.
- [ ] İlgili şehrin beklediği paket türünü ve onu taşıyan uygun üreticiyi renk ve biçimle ayır. Farklı türe ait hazır hattı çözüm diye sunma.
- [ ] Mevcut genişletme ve ek bağlantı seçeneklerini yalnız gerçekten mümkün olduklarında göster. Para yetmiyorsa eksik tutarı belirt. Yeterli üretim yoksa daha geniş yol sözü verme.
- [ ] İyileşme sırasında azalan beklemeyi doğru göster. İlk gelen tek paket, sayacın tamamını sıfırlamadıysa sahte rahatlama veya kutlama yapma.
- [ ] Bir orta dönem ve bir 22. hafta sonrası kaydı kullan. Haftalarca tekrar simülasyon yapma. Önceki v1 ve v2 ayrımına dokunma.

**Kabul** — Oyuncu kalabalık ağda en acil şehri tek hareketle bulabiliyor ve yanlış üreticiye yönlendirilmiyor. Oyun bitme eşiği eskiyle aynı.

## E · Tekrar oynama, ustalık ve dönem sonu

### 0.2.23 · Bu kez başka yoldan bitir

- [ ] Mevcut oturumluk ustalık hedeflerini kontrol et. 02’de İzmir’e doğrudan ulaşma, 04’te Konya’yı merkezden besleme ve 06’da yükseltmesiz tamamlama örneklerini koru.
- [ ] 05, 07 ve 08’den en az ikisi için önce iki gerçek çözüm bul. Biri hedefi sağlasın, diğeri bölümü hedef olmadan bitirebilsin. Aynı hamleyi yeniden adlandırarak hedef üretme.
- [ ] 05 için belirli bir koridoru açık tutma, 07 için son ağda farklı bir besleme, 08 için merkez yerleşiminde farklı bir bağlantı önerisini değerlendir. Zaten mevcutsa tekrarlama. Yalnız son ağdan kesin ölçülebilen seçeneği kullan.
- [ ] İlk oyunda çözümü söyleme. Tekrarda hedefi isteğe bağlı göster. Bir dokunuşla takip başlasın ve bırakılabilsin. Yeni kayıt biçimi, kalıcı başarım koleksiyonu veya ek para yok.
- [ ] Yan hedef haritada en fazla ilgili iki yapı veya hücreyi işaretlesin. Ana hedef ve yıldız hesabıyla karışmasın. Ana bölümü kazanan oyuncu yan hedefi kaçırdığı için kaybetmiş gibi görünmesin.
- [ ] Bir hedefin doğrulanmış ikinci çözümü yoksa onu yayınlama. Bunun yerine mevcut bir hedefte oyuncunun hangi hattı değiştirebileceğini netleştir.

**Kabul** — Yeniden oynayan oyuncunun ilk denemesinden farklı bir kararı var. Hedef açıkken ve kapalıyken aynı gerçek ağ aynı yıldızı alıyor.

### 0.2.24 · Sonuçtan yeni denemeye

- [ ] Sonuç kartındaki mevcut yıldızlar, teslimat, harcama ve isteğe bağlı ayrıntılar korunur. İkinci bir uzun özet veya ileri zinciri ekleme.
- [ ] Bir önceki en iyi sonuçla kıyaslamayı yalnız eldeki güvenilir verilerden üret. Yıldız değişmediyse ama daha az kredi harcandıysa farkı göster. Karşılaştırma yoksa ilk başarıyı kutla.
- [ ] Bir sonraki yıldız için gereken gerçek farkı eşiklerden al. Geçmişteki harcamayı düşürecek kanıtlanmış tek bir değişiklik varsa rota veya yükseltme sınıfını göster. Bilinmeyen bir tasarrufa kesin tutar verme.
- [ ] Oyuncu biten ağı incelemek isterse son etkin yol ve darboğazın son durumunu görebilsin. Kapanmış oyunda yeni ödeme, ikinci ödül veya kayıt değişikliği yapma. Mevcut inceleme akışını kullan.
- [ ] Sekizinci bölümün ilk bitişinde açılan Sonsuz Ağ ile tekrar denemeyi anlaşılır şekilde ayır. Daha önce bitirmiş oyuncuya ikinci bir ilk bitiriş kutlaması verme.
- [ ] Sonsuz Ağ kaybında en önce kurtulması gereken şehri ve doğrulanmış nedeni göster. “Aynı harita” aynı tohumu, “Yeni harita” mevcut yeni oyun akışını kullansın. Önceki rekor değişmesin.

**Kabul** — Sonuçtan tekrar, sonraki bölüm veya ağı inceleme yoluna tek anlaşılır seçimle gidilebiliyor. İyi ve kötü sonucu yalnız renkle ayırma.

### 0.2.25 · Bağlantıyı gör, değiştir ve sonucunu izle

- [ ] 01’de öğrenilen bir hareketin 05’te rota değiştirmeye, 08’de yerleşime ve Sonsuz Ağ’da kaynak seçimine nasıl taşındığını incele. Birbirine benzeyen düğmeler farklı parasal sonuç oluşturuyorsa bunları ayır.
- [ ] Dört akışta geri dönüşü tutarlı yap. Haritadan incele, dene, vazgeç ve tekrar dene. İlk ekrana dönmek yerine son geçerli seçim kalsın. “Vazgeç” ile “Geri al” ayrı kalsın.
- [ ] En az bir ağda ilk bakışta ucuz hattın ileride daha pahalı olduğu örneği oyuncu kendisi açabilsin. İki işleme ait tahmin, hemen ödenecek fiyat ve elde kalan kredi birbiriyle çelişmesin.
- [ ] Arazi ve arayüz çakışmalarında önce seçilen iki uç, sonra karşılaştırılan gelecek şehir, sonra diğer isimler görünsün. 320×568 ve kısa yatay ekranda birer karar yeterli. Uygun boş test telefonu varsa yalnız Chrome’da bir gerçek dokunma akışı ekle.
- [ ] Son beş sürüm notunun gerçekten son beş sürüm olduğunu, kırık Türkçe karakter bulunmadığını ve tek HTML’nin çevrimdışıyken oynandığını doğrula. Boyut bütçesi, gerçek cihazda ölçülmemiş performans ve test sonucu ayrı yazılsın.
- [ ] Kampanya ortası, bekleyen ödül ve geç hafta kayıtlarından birer örnek aç. Kontrol sırasında kullanıcı kaydını sıfırlama. Sadece gerçek test kopyaları kullan.
- [ ] Son teslimde çalışır sürüm ve etiketi, üç oyuncu kazanımını, iki örnek fiyatı, açık kalan sorunları ve 0.2.26 için tek önceliği kaydet. Önceki kayıtları tekrar kopyalama. 0.2.26’ya kendiliğinden başlama.

**Kabul** — Bir oyuncu aynı karar üzerinde fiyat görme, deneme, iptal ve onay akışını kayıp yaşamadan tamamlıyor. 0.2.25 canlı doğrulandıktan sonra sıra Codex’te.
