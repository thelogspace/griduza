# 1.5.19 · Hattı taşı, yükü izle

**Sıra Claude’da.** 1.5.18 üzerine tek uygulanabilir paket, yaklaşık üç saat. Yerel deney kodu hazır. İlk iş, çalışan prototipi gerçek oyun akışına güvenle bağlamak. Tasarım soruları için yalnız ilgili GDD ve şartname başlıklarını aç. AGENTS.md ve CLAUDE.md kullanıcı düzenlemelerine dokunma. HTML ve Pages. Yeni bağımlılık, genel animasyon sistemi, APK, yeni kayıt biçimi veya yeni para birimi yok.

## Oyuncu incelemesi · 1 Ocak 2027

Codex 320 × 568 dokunmatik Chrome’da 18, 25, 26 ve 32’nin kayıtlı ağlarını açtı. İlk Sefer’de sekiz koliyi yükleme, seyir, boşaltma ve dönüşte yakın planda inceledi. Bunlar insan oyuncuyla yapılan kullanılabilirlik çalışması değil. Rakip karşılaştırması üretici açıklamalarına dayanıyor.

| Örnek                                                                                                                  | Griduza’nın güçlü yanı                                  | Geride kaldığımız nokta ve karar                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| [Mini Motorways](https://dinopoloclub.com/games/mini-motorways/) · büyüyen kentte ağı yeniden düzenleme                | Talep değişimini önceden görmek ve Şehir Sözü           | İleri bölümlerde bir hattı başka şehre yönlendirmek için silip yeniden kurmak gerekiyor. Tek işlemde önizle, vazgeç veya taşı.          |
| [Package Inc.](https://play.google.com/store/apps/details?id=com.infinitygames.packageinc) · kapasite ve teslimat hızı | Kapı, raf, geniş hat, vapur ve depolama arasında tercih | Hat dolu değilken genişletme fiyatı, işe yaramayacağı bilgisinden daha görünür. Yatırımın işe yarayıp yaramadığını onaydan önce göster. |
| [Railbound](https://store.steampowered.com/app/1967510/Railbound/) · rotaları değiştirerek çözme                       | Tek doğru yerine bütçeye uyan farklı çözümler           | Bir rotayı değiştirdiğimde eski ve yeni sonucu izlemek zor. Eski güzergâhı silmeden deneme, iptal ve tek geri alma önemli.              |

**Oyuncu için ana riskler.** Kırmızı 1 geçmişte kırılmış kasa, “Şehirler paketlerini alıyor” şu anki durum. Ayrım haritada anlaşılmıyor. Van kartında bir şehir için dört dönem ve vapur sayıları aynı anda görünüyor. Tokyo’da kaynakların üstünü “Devamı” örtüyor. Kahire’de stok 7/10 ve giriş ortalaması 1,8 iken kırmızı 1 hâlâ duruyor. 32’de Gebze etiketi ve henüz açılmayan Bandırma harita alanı için yarışıyor. 26’da ay, gelecek aşama metninin altında. Yeni sayı veya ikinci uyarı eklemek son çare.

## 0–15 dk · Çalışan denemeyi devral

1. `tmp/Griduza-Hatti-Tasi.html` dosyasını aç. Başlangıç düğmesi sonrası 25’te Kawasaki–Tokyo çizgisine dokun. Hattı taşı, onayla, geri al. 86 → 82 → 86 kredi. Deneme kayıtları bellekte, otomatik başlama ve örnek ağ yalnız bu dosyada. Ana oyuna taşıma.
2. `git apply --check tmp/transfer19.patch` ve farkı incele. Uygunsa yamayı çalışma alanına al. Bu dosya 4cb725e üzerine yalnız game.js, inspection.js, parcels.js ve style.css değişikliklerini içeriyor. Tamamı yayıma hazır sayılmaz. Çakışırsa elle uyarla. Dosyalar yoksa aşağıdaki sözleşmeden ilerle.
3. `tmp/codex1518/tests/unit/switch.test.js` karşılaştırma deneyi. Kopya kampanya yardımcılarını teste taşıma, mevcut campaign.test.js içindeki finish akışını kullan. `tmp/codex1518/tests/e2e/move.spec.js` dokunma örneği. Deneme main.js, timed.js ve Playwright ayarlarını kesinlikle kopyalama.
4. Başlangıç JS 715.699 / 720.000, gzip 237.359 / 250.000. Önce mevcut araçla ölç. Ortak kodu paylaş. Limit büyütme. 1.5.17’nin altı söz çözümünü ve 1.5.18’in vapur düzeltmesini koru.

## 15–65 dk · Hattı tek hamlede taşı

- Hâlihazırdaki REROUTE_EDGE komutunu kullan. 02, 05 ve 07’nin kuralları aynen kalsın. Süreli bölümde aktif bir şehirden diğerine, aynı kaynaktan, ücretli ve genişletilmemiş hatla sınırlı tut. Sabit, ücretsiz, kapalı, tamamlanan, türü uyumsuz veya çıkışı dolu ağlarda açık bırakma. Sonsuz Ağ ve Üç Mevsim kapsam dışı.
- Önizleme sırasında eski hattı yalnız rota aramasından çıkar. Geçersiz hedef, engel, kapalı liman, aynı hedef, dolu kapı, eksik kredi, bozuk yol ve komutla iki ucu birden değiştirme hiçbir şeyi değiştirmesin. Denemedeki geçersiz veya eksik kimlik ve yol durumlarını özellikle incele.
- Maliyet, gerçekten silip yeniden çizmekle aynı. İadeyi, yeni hat ücretini, varsa geçidin ilk açılışını ve net bakiyeyi mevcut komutlardan hesapla. Geçit ücretini hat değerine ekleyip satışta geri ödeme. Eski öncelik, yük veya rota izi yeni şehre taşınmasın. Hattı aynı kaynaktan yeniden çizmenin davranışını koru.
- Yalnız bir uygun şehirde doğrudan önizleme. Birden çok şehirde oyuncu seçsin. Önceki çizgi soluk, yeni yol belirgin. “Tokyo → Yokohama” tek başına iki şehir arasında yol kurulacak gibi okunuyor. Başlıkta “Kawasaki → Yokohama”, altında “Tokyo hattının yerini alır” gibi kısa bir ifade kullan. İkinci hattı varsa “Tokyo artık paket alamaz” deme.
- Şehir ve çizgi kartı içinde önce kazanç veya ödünleşim, sonra onay. Kontrol ekrana sığmıyorsa ikinci zorunlu pencere açma. Faydasız genişletmenin önüne anlamlı taşımayı al, her durumda taşımayı varsayılan öneri yapma. Elle çizim aynen kalsın.
- Onay bir komut, iptal sıfır komut, Geri al bir komut. Geri al kredi, kapı, önceki öncelik ve yolu geri getirsin. Duraklatma, çıkış, yeniden yükleme, deneme, söz ve yıldız hesabını denetle. Tam ekranı yenileme.
- Karşılaştırma verisi 17 kesip çizme çifti içeriyor. Birinde kaynak değişiyor, biri süreli değil. Kalan 12 ağda iki oyun geç hamleye ulaşmadan kaybediyor. Ulaşılabilen 13 taşımada 8 başarılı ve 4 başarısız ağın sonuçları, kredi, harcama zirvesi ve şehir teslimatları aynı kaldı. Başarısız olanları da koru. Özellikle 25 taşı 24/48, 29 iki kez taşı, 32 iki kez taşı, 20 geçit ücretini karşılaştır. Yıldız veya talep sınırını değiştirme.

## 65–100 dk · Görsel süreklilik ve zamanlama

- 1.5.18’de kalkıştaki yük gerçek seferden okunuyor. Aşama geçişinde geçmiş silinse de gemi yükü korunuyor. 1, 4, 8 paket güverteden yola bire bir geçiyor. Eski dört paket üst sınırını geri getirme.
- Kısa iskele yolunda sekiz koli sarı şerit gibi birleşiyor. Yama boşaltma aralığına göre hız ve boyutu sınırlıyor. `tmp/voyage90.png`, `voyage300.png`, `voyage470.png`, `voyage615.png`, `voyage710.png`, `voyage900.png` deneyin altı anı. Tek koli doğal hızda kalsın. En kısa kara parçasında görünmez boyuta düşme, gerekirse iki sıraya ayır. Köşede kesişmeyi incele.
- 17, 18, 24 ve 32’de iki kıyı yönünü, tek kaynaktan iki gemiyi ve kıyıya bitişik kapıyı karşılaştır. Kaynağın stokunu iki ayrı sefere vaat etme. İskeleden binaya sıfır kare varsa koli kapıya ulaşıp içeride kaybolsun. Kamyon, gemi ve sayaç aynı olayı iki kez ödüllendirmesin.
- Yükleme, yolculuk, indirme, boş dönüş, bekleme tek oyun saatine bağlı. Görsel gecikme yalnız ardışık kolilerin kalkışında. Hızı 1× ve 2× değiştir, kalkışta duraklat, aşamaya geç, kaydı aç. İkinci sayaç veya setTimeout zinciri kurma. Hareket azaltmada sabit bilgi doğru kalsın.
- Şehirde tüketim ile kapıdaki son koli arasındaki ilişkiyi izle. Yeni rota seçilince eski hat görünmez olurken desteksiz havada paket kalmasın. Bir anda kutlama yapan şehirlerin 70 ms farkını koru. Değişen stok yokken ödül veya stok animasyonu üretme.

## 100–135 dk · Oyuncunun bakacağı yeri sadeleştir

1. `tmp/card-two-metros.png` ile `tmp/card19-two-metros.png` karşılaştır. Tam genişlikteki “Devamı” perdesini kaldıran deneme ilk satırı kurtarıyor, ikinci satır hâlâ kesilebiliyor. Önce gereksiz tekrarları azalt. İçerik kayıyor olsa da ana karar tam görünsün. Kenar oku dokunmayı kapatmasın, kaydırma bitince kalksın. Ana eylemler en az mevcut dokunma alanını korusun.
2. `tmp/card-last-ferry.png` ve `tmp/card-night-hub.png` örneklerinde birincil bilgi “Şimdi yetiyor mu?” olsun. Akış ortalamaysa “ortalama” de veya kartta doğrudan mevcut durumu göster. Dört aşamayı tek satıra yığmak yerine şimdi ve sıradakini öne al. Tüm tahminler mevcut aşama planından erişilsin.
3. Kırmızı sayının anlamı toplam kasa kaybı. Küçük çarpı örneği yamada. Kayıp sayısını üstteki kırık koli işaretine bağla. Bugünkü darboğaz ile geçmiş kasa hasarını ayrı biçimlerle göster. Durum düzeldiğinde alarmı söndür, eski kaybı sıfırlama. Ekran okuyucuya şehrin adını ve kaybını bir kez söyle. Yeni bildirim kutusu ekleme.
4. Gece 26’da ayı bilgilendirme yazısının dışına taşı veya arkadaki parlaklığını kıs. 30’da gündüzü bozma. 32’de Gebze ve Bandırma etiketlerinin çizgileri kapatmadığını küçük ekranda kontrol et. Uzun isimde gerekirse kaynak etiketinden hedefi yalnız seçiliyken göster. Şehir adının üzerinden geçen çizgiyi tutma.
5. 25’te “Hattı genişlet · 16 kredi” belirgin ama ek teslimatın sıfır olduğu bilgi kartın altında kalıyor. Mevcut tahmini kullan. “Şimdi ek paket getirmez” kararın yanında görünsün. Gelecek talebe hazırlanan oyuncunun bilinçli yatırımını kilitleme. Gerçek artış varsa aynı yerde miktarı ve dönemi göster.
6. Çıkış ve tekrar denemede ana hedef, yıldız ve Şehir Sözü tek bir yenilgi gibi görünmesin. Oyuncu son hamlesinden sonra neyin iyileştiğini veya kötüleştiğini aynı sahnede görsün. Yeterli geri bildirim zaten varsa ikinci animasyon üretme.

## 135–155 dk · Bölümler ve tekrar oynama

- 20’de geçidin maliyeti, 25’te zamanlama, 29’da iki yön değişimi, 32’de farklı şehirlerin korunması ayrı kararlar olarak anlaşılsın. Yeni mekaniği öğretmek için yalnız 25’te, ilk uygun hat seçilince mevcut ipucunu kullan. Doğru turu söyleme veya taşıma işlemini otomatikleştirme.
- 24, 25 ve 32’nin sözlerini koru. 29 ve 30’da aynı veya yakın maliyetle zıt şehirleri koruyan iki geçerli ağ var mı mevcut örneklerden ölç. Yalnız karşılıklı ödünleşim kanıtlanır ve iki yön de oynanırsa aynı veri tablosuna ekle. Hiç yoksa zorla yeni hedef üretme. Yıldız eşiklerine ve kilitlere dokunma.
- Önceki atölye deneyi altı haritada daha pahalı ve zayıf kaldı. Tren, atölye ve sefer merkezi bu sürüme girmiyor. Yeni sistem uğruna bu çalışmaları tekrar etme. Ses tasarımı Codex’te. Ses dinlenebiliyorsa aynı anda çalan olayları ve saati not et.

## 155–180 dk · Teslim

- Kısa kontrolleri değişen alanda yap. 320 × 568 dikey, 844 × 390 yatay, masaüstü ve hareket azaltma. 26’nın sonunu test telefonu bağlı ve boşsa HTML ile bitir. Takılı değilse benzetimi belirt. Kişisel kullanıma müdahale etme.
- Söz veren eski kaydı, seyir anındaki eski kaydı ve taşıma sonrası oyunu doğrula. Geçersiz hamlelerin yan etkisizliği, geri alma ve tekrar yükleme için odaklı test ekle. Aynı tam paketi gereksiz döndürme. Süre daralırsa yeni sözleri çıkar. Doğruluk ve mobil kullanılabilirlik önce gelir.
- Yalnız yayın adayı için tam kontrol, son beş sürüm, çevrimdışı HTML, develop başarılı olduğunda aynı commit ile main ve etiket. Ana oyunda deneme ağı, özel açılış, test kodu veya tmp dosyası kalmasın. Canlı sürümü, ilk teslimatı ve eski kaydı doğrula. Yayımlanamayan işlere neden yaz.
- Devirde değişiklik, ölçüm ve açık riski bir kez yaz. Önceki 1.5.17 görevleri Git geçmişinde. Kullanıcıya “Hattı taşırken hangi şehrin desteği kaybedeceği belli oldu mu?” diye sor. Sıra Codex’e geçsin.
