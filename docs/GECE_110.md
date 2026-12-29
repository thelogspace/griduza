# Griduza · Gece görevi · 0.9.0 → 1.1.0

Önce git durumunu ve güncel devri oku. [İlk pakette](CLAUDE_TASKS.md) henüz yapılmamış işleri tamamla. 0.9.0 zaten hazırsa başa dönme. Sonra bu dosyayı sırayla uygula. Kullanıcı uyurken ara yanıt bekleme. Sonuçta açılıp oynanan bir oyun bırak.

**Sabah ilk denenecek şey** · “Aynı Şehir, Üç Mevsim”. Bir geçidi bugün hangi hatta ayırdığım yarın nerede zorlanacağımı değiştiriyor. İkinci mevsime dönüp diğer kararı deneyebiliyor, sonunda hangi şehirlerin daha iyi hizmet aldığını görebiliyorum.

## Teslim sırası

| Hedef       | Somut çıktı                                       |
| ----------- | ------------------------------------------------- |
| 0.9.10      | İlk teslimat ve hat düzeltme akışı                |
| 0.9.20      | Oynanabilir üç mevsim ve iki farklı çözüm, yerel  |
| 1.0.0 adayı | Mevcut kampanya ve Sonsuz Ağ için yayın adayı     |
| 1.0.10      | İkinci mevsimden farklı karar deneme              |
| 1.0.20      | Haritada iki sonucun farkı ve şehirlerin değişimi |
| 1.1.0 adayı | Tek HTML’de tamamlanmış bölge, iki rota ve rövanş |

Bunlar geliştirme hedefleri. 0.9.10 ve 0.9.20 gibi ara adımlar ayrı yayın gerektirmez. 0.9.30 sonrası 1.0.0, 1.0.30 sonrası 1.1.0 kuralını koru. Boş sürüm veya etiket üretme.

## 0.9.10 · İlk dakikayı kazan

- [ ] Temiz kayıtta 01’in ilk hedefini ve iki ucunu doğrudan haritada göster. İlk çizgi başladığında yönlendirme çekilsin. İlk teslimat gerçekleştiğinde hangi şehrin paket aldığını göster.
- [ ] Geçersiz çizimde engeli ilgili karede belirt. Parmağı kaldırmadan geçerli rotaya dönüşü koru. İptal ücretsiz olsun. Doğru hamlede eski uyarı kaybolsun.
- [ ] 02’de eş maliyetli iki yolun sonraki bağlantıya bıraktığı alanı denemeyi kolaylaştır. 07’de uzun yolu daha ucuzmuş gibi gösterme. 08’de onay öncesinde toplam bedel ve kalan kredi yan yana okunsun.
- [ ] 0.9.0’da çözülen konuları tekrarlama. Yeni oyuncunun en çok metin okumak zorunda kaldığı kalan iki ekranda tek amaç, tek ana eylem ve açılır ayrıntı kullan.

## 0.9.20 · Önce üç mevsimi oynanır hale getir

- [ ] Yerelde ayrı bir bölge oluştur. Mevcut adaylardan uygun arazi varsa kopyasıyla başla. Yoksa mevcut hücre ve engellerle bir kıyı, iç kesim ve dar geçit kur. Ana sekiz bölüme ve 09–11 dosyalarına dokunma.
- [ ] Bölge için tutarlı gerçek yer adları kullan. Örneğin Antalya kıyısı, Manavgat ve iç kesimde Isparta. Stilize coğrafyada deniz, kıyı yolu ve iç geçit ilk bakışta ayrılsın. İsimsiz yeni kaynak türü ekleme.
- [ ] **İlkbahar** · İlk hattı kolay kurdur. Bir sonraki yoğunluk noktalarını göster. Kısa bağlantı bugün kredi bıraksın, dolambaçlı bağlantı yarın ortak geçidi boş bıraksın. İlk bölümde yeni menü öğretme.
- [ ] **Yaz** · Kıyı ve iç kesim birlikte büyüsün. Oyuncu önce hangi bölgeye hizmet vereceğini seçsin. İki seçenek için sonraki talebi ve eldeki krediyi göster. Seçim gerçek şehir talebini veya yatırım sırasını değiştirsin.
- [ ] **Sonbahar** · İkinci bölgeyi de ağa kat. Önceki yatırımın etkisi hissedilsin. Bir çözümde mevcut merkez büyüsün, diğerinde ikinci bağlantı veya merkez anlamlı olsun. İki rotada da tüm şehirler hizmet alabilsin.
- [ ] Mevsimler arasında yolları, yükseltmeleri, yoldaki yükü, stokları ve kalan krediyi koru. Yeni ödenek gerekiyorsa önceden açıkla ve yalnız bir kez ver. Aynı oyunun aşamalarını kullan. Yeni takvim veya ekonomi motoru kurma.
- [ ] İlk başarıdan sonra baskıyı kısa süre düşür. Bir sonraki talep oyuncu hazır olduğunda başlasın. Son teslimattan sonra boş tur bekletme. Geri dönüşü olmayan yanlış seçimde mevsim başına dönülebilsin.
- [ ] Aynı başlangıçtan iki çözümü gerçekten oyna veya mevcut komutlarla yürüt. Harcama, şehir başına karşılanan talep ve en uzun kesintiyi karşılaştır. Tek ağ değişmeden her aşamayı kazanıyorsa yerel geçit veya talep sırasını değiştir. Bir rota her ölçütte diğerini geçiyorsa seçim henüz hazır değil.

**Öncelik** · Bu noktada çevrimdışı çalışan bir ilk kopya bırak. Zaman daralırsa ikinci haritayı ve yeni dekoru çıkar. Üç mevsimi, seçim hakkını ve sonucu koru.

## 1.0.0 · Yayın adayı

- [ ] Mevcut oyunu deneysel bölgeden ayrı paketle. Kampanyadan çıkıp dönüş, son bölüm, kayıt kurtarma ve Sonsuz Ağ’da eski haftadan devam akışlarını mevcut test kapsamından doğrula. Kayıt kopyasıyla çalış.
- [ ] Gerçek cihaz bağlıysa yalnız HTML ile kısa bir çizim, geri alma ve devam denemesi yap. Cihaz yoksa bekleme. 320 px görünümde fiyat, iptal ve onay dokunulabilir kalsın.
- [ ] Kayıt kaybı, çizilemeyen geçerli hat, çift ödeme, bitmeyen bölüm veya boş ekran varsa önce düzelt. Son beş sürüm notunu ve çevrimdışı çalışmayı koru.
- [ ] GDD §15 için yardımsız ilk teslimat hedefi %90. Gerçek bağımsız gözlem sayısını ve sonucu yaz. Veri yoksa ölçülmedi de. Kullanıcıdan 1.0 ürün kararı gelmediyse etiketi, main ve Pages yayınını beklet. Adayı `tmp/Griduza-1.0-aday.html` olarak bırak ve hemen 1.1 işlerine geç.

## 1.0.10 · Diğer yolu dene

- [ ] Yaz seçiminin hemen öncesinde tek yerel kontrol noktası tut. Mevcut kayıt biçimini kullan. Genel zaman çizelgesi, bulut veya ayrı kayıt yöneticisi ekleme.
- [ ] Sonuç ekranında “Diğer yolu dene” eylemiyle aynı kredilere, ağa ve yüklere dön. İlkbaharı yeniden oynatma. İlk sonucu kıyas için koru. Yeniden denemede ödenek veya ödül çoğalmasın.
- [ ] Oyuncu ortada çıkarsa aktif denemesine dönebilsin. “Baştan başla” yalnız bu bölgeyi etkilesin. Ayrı yerel anahtar kullan. Ana kampanyanın kaydını okuma veya değiştirme.

## 1.0.20 · Şehrin nasıl değiştiğini göster

- [ ] Mevsim geçişinde aynı kamera konumunda kıyı hareketlensin, yoğunlaşan merkez gelişsin ve gerçek talep yükseldiğinde binalar kademeli büyüsün. Azaltılmış hareket, eşzamanlı açılış aralıkları ve dokunma tepkileri korunsun.
- [ ] İki sonuç varsa tek haritada “İlk ağım / Yeni ağım” geçişi yap. Değişen yolları ve daha iyi hizmet alan şehri belirt. İkinci 3B sahne çalıştırma.
- [ ] En fazla üç veri göster. Harcama, karşılanan talep oranı ve en uzun kesinti. Talep farklıysa yalnız ham paket sayısıyla kazanan seçme. Eşitlikleri doğru yaz. Kayıtlı sonuç yoksa kıyas uydurma.
- [ ] İlk denemede en çok zorlanan şehri işaretle. İkinci denemede gerçek farkı kısa bir cümleyle anlat. Örneğin “Manavgat 4 tur daha az bekledi.” Yalnız ölçüm bunu destekliyorsa göster.

## 1.1.0 · Sabah teslimi

- [ ] `tmp/Griduza-1.1-aday.html` tek dosyada çevrimdışı açılsın. İlk ekrandan tek dokunuşla mevsimlere girilsin. Aynı bölgeyi iki farklı seçimle bitirmek ve kıyası görmek mümkün olsun.
- [ ] Son kısa kontrolde seçimin geri yüklenmesini, iki rotanın sonucunu, ödemenin tekliğini ve ana kaydın korunmasını doğrula. 1.0 adayında ve 1.1 adayında birer tam kontrol yeterli. Ara adımlarda yalnız değişen davranışı dene.
- [ ] Deneyin kaynaklarını yeniden üretilebilir biçimde ayrı yerel klasörde sakla. Ana üretim paketine kullanılmayan deney kodunu yükleme. Önceki yerel deneyleri silme. APK, yeni bağımlılık ve sunucu yok.
- [ ] Üç mevsimi yeni ana bölüm olarak yayımlamak için oyuncu denemesi ve ürün kararı gerekir. Bunlar eksikse canlıyı son onaylı sürümde bırak. Hazır olan adayları ve bekleyen kararı birbirinden ayır.
- [ ] Güncel devre canlı sürümü, dosya yollarını, iki çözümün ölçümlerini, kalan sorunu ve sabah denenmesi gereken tek kararı yaz. Bu geçici dosya tamamlandığında kalıcı kararları devre aktar. Sonraki Codex incelemesine kadar dosyayı koru.
