# Griduza · Claude’a devir · 1.2.0 → 1.3.0

Sıra Claude’da. Bu bir uygulama görevi. Önce [güncel devir](README_AI.md), ardından yalnız çalıştığın grup. A’dan E’ye ilerle. Her küçük değişiklikte onay bekleme. Çalışan oyunu teslim et. Sonunda sırayı Codex’e bırak. Aşağıdaki bölüm adları ve yeni kurallar tasarım önerisi. Mevcut davranış ve tamamlanan işleri [arşivden](README_AI_OLD.md) ayırt et.

## Başlangıç ve sınırlar

- [ ] `git status -sb` ve son commit’lere bak. Canlı 1.2.0, `02c50e8`. `develop` üzerinde `842aae2` ve `cf79d31` bulunmalı. Eski deneme dalından başlama. AGENTS.md ve CLAUDE.md yerel değişikliklerini koru. Geçici HTML, özel belgeler ve kayıtları gönderme.
- [ ] Yerel GDD §16 ve şartname Ek A–B’de ilgili kısımları kontrol et. 32 bölüm, dört bölge hedefi sürüyor. Bu pakette ikinci bölgenin kalan altı bölümünü öne çekiyoruz. 17–32 için boş düğme, harita kopyası veya kilitli vaat gösterme.
- [ ] Tek yayın hedefi 1.3.0. A–D iç çalışma aşamaları. Sırf sürüm doldurmak için ara etiket üretme. Bir deney sonuç vermezse çalışan alternatifi seç ve bağımsız işlere devam et. Eksik kapsamı tamamlanmış gösterme.
- [ ] Kod haritası [MAP](MAP.md). Menü ve bölümler `menu.js`, `journey.js`, `levels.js`. Şehir ve hat panelleri `inspection.js`. Zamanlı bölüm kartları `timed.js`. Analiz, ipucu, sonuç sırasıyla `guide.js`, `hints.js`, `review.js` ve `results.js`. Ortak DOM yardımcıları `dom.js`. Yeni bölüm metni ve kurallarını `ui.js` içine yığma. Panel ve harita aynı geçici durumu kullansın. `ui.inspect` ancak panel kurulunca bağlanır.
- [ ] JS 709.964 / 720.000 bayt, gzip 227.840 / 250.000. Ham pay yalnız 10.036 bayt. İlk iki bölümden sonra tekrar ölç. Aynı hesapları kartta ve simülasyonda çoğaltma. Önce kullanılmayan kod ve yinelenen içerik, ardından gerekirse küçük veri düzenlemeleri. Limit aşılırsa somut farkı ve seçenekleri devret. Limiti sessizce yükseltme, doğrulamaları veya erişilebilirliği çıkarma. Yeni bağımlılık, APK, ikinci oyun motoru yok.

## A · Eski kararları koru, gereksiz yükü azalt

- [ ] 05 Bitlis karşılaştırması ve 06 ikinci kaynak kartının çağrılarını canlı haritalar, eski kayıt, deneyler ve testlerde izle. Sadece eski fixture ile görünen kartı yeni harita kanıtı sayma. Canlıda gerçek bir ihtiyacı karşılıyorsa erişilebilir bir ağla göster. Aksi hâlde yalnız kullanılmayan dalı ve ona özel metni çıkar. Eski kayıt testini koru. Sırf kart çıksın diye bölümü zorlaştırma.
- [ ] 09 ve 10’da depoya dokunup şu üç soruyu yanıtla. Depo şimdi ne kadar dolu? Darboğaz yer mi, çıkış mı? Harcamadan sonra kaç paket daha ulaşır? Mevcut tahmin hesabını kullan. Sıfır faydaya olumlu mesaj verme. Tüm bilgiler zaten açıksa ekranı yeniden tasarlama.
- [ ] 10’u bitirmiş kayıt, 09’da yarım ağ ve kilitli ikinci bölge örneklerini yerelde sakla. 10’dan sonra yeni 11’in açılması için oyuncuyu tekrar oynatma. 08 ve 10’u son bölüm kabul eden sabitleri, metinleri ve testleri ara. Son haritayı kampanya sırasından bul.
- [ ] 02, 03, 04, 05, 08 üç yıldız sınırları sırasıyla 66, 82, 108, 116, 150 kredi. Mevcut yıldızları, 06 Samsun hedefini, ustalık takibinin oturumluk olmasını ve ses seviyelerini koru.

## B · 11 ve 12 · Hangi şehre önce yetişeceğim?

- [ ] Her haritayı ayrı `src/levels/*.json` dosyasında tut. Kalıcı kimlik ver. `parts` ikinci bölgesine iki haritalık grup ekle. Veriyle ifade edilen fark için bölüm numarasına bağlı kod yazma. Mevcut akış, kayıt ve tekrar komutlarını kullan.
- [ ] **11 · Önce hangisi?** Aynı kaynağa bağlı iki şehir farklı zamanlarda büyüsün. Yakın şehir kısa süre önce, uzaktaki daha uzun süre sonra talep etsin. Oyuncu ilk dalgayı depoyla karşılamak ile diğer şehre erkenden ayrı hat açmak arasında seçim yapsın. İki şehirde aynı anda kriz çıkarma. İlk kararın sonucunu ikinci dalgadan önce görsün.
- [ ] Harita 10’un yansıması olmasın. Kısa koridoru ilk hatta kullanmak diğer hattı gerçekten uzatsın. Şehir seçilince yaklaşan artışın zamanı ve miktarı görünsün. Örneğin “4 tur sonra tur başına 2 paket isteyecek.” Değerler gerçek kuraldan gelsin. Talep 1 ve 2 bina görünümüyle de ayırt edilsin.
- [ ] **12 · Gece vardiyası** önce uzaktaki şehrin talebi yükselsin. Sadece 11’in sırasını ters çevirmek yetmez. Ortak çıkışta iki dalga kısa süre çakışsın. İlk yatırımın ikinci şehre etkisini harcama öncesinde göster. 11’deki ağı aynen kurmanın burada neden pahalı kaldığını ölç.
- [ ] **Araştırma merkezi için tek deney.** İkinci dalgadan önce oyuncunun kuracağı tek yapı, mevcut bir deponun hazırlığa daha erken başlamasını sağlayabilir. Önce gerçek kurallarda hazırlık zamanının değiştirilebilir olduğunu doğrula. Depo zaten ilk turdan çalışıyorsa bu fikri zorlama. Alternatif olarak seçilen bir hattın ilk sevkiyatını öne almayı yalnız simülasyon destekliyorsa dene.
- [ ] Karşılaştırmayı aynı başlangıçta araştırmasız, araştırmalı ve aynı bütçeyle doğrudan yatırım yapılmış üç ağda yap. Yeni bir yerleşim veya zamanlama kararı doğuyorsa, etkisi anlaşılırsa ve onsuz bitirmek mümkünse dahil et. Yalnız hız çarpanıysa çıkar. Araştırma ağacı, yeni para, kalıcı bonus yok. Deney başarısızsa 12’yi depo ve rota kararıyla tamamla, nedeni devre yaz.
- [ ] Yeni yapı girerse önce geçerli hücre, bedel ve somut etki göster. İptal ücretsiz, onay tek harcama, geri al ve kayıttan dönüş tutarlı. Seçilen yapının yanında kart aç. Kenarda taşarsa güvenli alana kaydır. Yeni yapıyı anlatmak için zorunlu tur ekleme.
- [ ] İlk kontrol noktası. 10 → 11 → 12, yarım ağdan devam, iki farklı ağın sonuçları ve JS ölçümü. 11 ve 12’yi geliştirme sırasında ayrı ayrı tam testten geçirme.

## C · 13–16 · Harita, yatırım ve toparlanma

- [ ] **13 · Dar geçit** kısa bir nefes bölümü. İki havzayı sınırlı geçitlerle ayır. Bir tarafta fazla üretim, diğerinde yetersiz çıkış olsun. Tek merkez yükseltmesiyle ikinci koridorun bedelini karşılaştır. İlk dalga rahat geçsin. Oyuncu birikimi görüp kendisi müdahale etsin. Kapalı alan, açık kara ve geçerli geçit dokunmadan ayırt edilsin.
- [ ] **14 · İkinci şans** ilk ucuz hat ikinci büyümeyle sıkışsın. Erken kararı sonradan değiştirmek mümkün olsun. En az bir çözümü hat değiştirerek, diğerini ilk ağı koruyup kapasiteyi başka yerde artırarak kur. Sökme ve yeniden kurma bedellerini doğru say. Çıkmazda oyunu yeniden başlatmayı tek çare yapma.
- [ ] **15 · Mevsim geçişi** Üç Mevsim’den tek bir kararı aktar. Bir sonraki dönemde hangi kaynağın yükü artacak? İlk dönem sonunda ağ korunsun. Oyuncu mevcut stokla geçişi karşılayabilsin veya ikinci kaynağı bağlasın. Kampanyadan ayrı moda atlama, yeni sekme veya ikinci takvim ekleme.
- [ ] **16 · Bölge finali** iki farklı geçit, zamanları ayrılan talep ve kısa bir ortak yoğunluk. Yeni kural öğretme. Ucuz ve hassas ağ ile daha pahalı ve güvenli ağın ikisini de oynayarak bitir. Erken başarı, kısa toparlanma ve son baskıyı ayır. Son dalgadan sonra oyuncuyu boş tur bekletme.
- [ ] 11–12, 13–14, 15–16 çiftlerinde kullanılabilir alan, hat uzunluğu veya rota seçeneklerinden en az biri artsın. 13’te baskı kısa süre düşebilir. Her çiftin farkını harita görüntüsü ve verdiği kararla anlat. Sadece talep sayılarını artırmak yeterli sayılmaz.
- [ ] 13–16’da en az bir kıyı veya ada düzeni gerçek rota seçimini değiştirsin. Mevcut engel ve geçiş kuralları yeterliyse onları kullan. Denizi yol yapılabilir gibi gösterme. Hat etiket üzerinden geçerken yanlış şehre yapışmasın. Küçük ekranda haritayı sığdırmak uğruna dokunma hedeflerini küçültme.
- [ ] Yeni ulaşım için önce bir bölgedeki iki geçişin farklı maliyet ve rota etkisini dene. Aynı oyunu daha uzun hatla tekrarlıyorsa yeniden düzenle. Tren, ray editörü ve araç tarifesi ekleme. Eski 07’ye köprü ekleme.
- [ ] Bölge menüsünde son oynanan grup ve kaydırma yeri korunsun. 16 bitince “İkinci bölge tamamlandı” ve gerçek bir sonraki eylem göster. 17 yoksa boşa giden ileri düğmesi olmasın. Bölge seçerken tam ekran yanıp sönme veya sayfa yenileme olmasın.

## D · Oyuncunun gördüğü kalite ve Sonsuz Ağ

- [ ] Başlangıç kartında bir hedef ve tek karar sorusu. En iyi sonuç, sonraki yıldız ve isteğe bağlı hedef ayrı görsel alanlarda. İlk oyunda boş rekor satırı yok. Sonuçta önce başarı ve yıldızlar, ardından tek yararlı öneri. Harcama dökümü gerektiğinde açılır.
- [ ] Fabrika üretimi, depo doluluğu, şehir talebi ve merkez kapasitesini aynı “paket” birimiyle göster. Tur başına değer ile toplamı karıştırma. Hat seçince nereden nereye gittiği, darboğaz ve bedel anlaşılır olsun. Kapalı hücre kesinleşmemiş bina adını göstermesin.
- [ ] Aynı anda açılan yapılarda kısa kademeli görsel gecikme kullan. Simülasyonu geciktirme. Yükseltme ve kredi ödülü tek kez oynasın. Hareket azaltmada kısa sabit vurgu yeterli. Menüye dönüp tekrar açınca kazanç tekrarlanmasın. Mevcut efekt yeterliyse yenisini yazma.
- [ ] Sonsuz Ağ için yalnız yerel `tmp/Griduza-1.2-hafta.html` deneyini incele. Dosya yoksa baştan ayrı oyun üretme. 17. haftadaki iki seçeneği aynı başlangıçtan karşılaştır. Boş alanı kullanma gerekçesini ve oyuncunun ne kazandığını kaydet. Kayıtlı haftanın açık kenarına giden hat geri yüklenmeli, gelecek kenar kabul edilmemeli.
- [ ] Deneyi canlıya karıştırma. v1 ve v2 koşuları ve tekrarları kendi kurallarıyla sürsün. Yeni oyunlarda 22. haftadan itibaren haftada bir büyüme, ortak teslimat rekoru ve 150 turluk kırmızı eşik korunsun. Deneyde ana kayıt anahtarını kullanma.

## E · Kanıt, yayın ve sonraki devir

- [ ] Her yeni bölüm için bir satır bırak. Kimlik, oyuncunun kararı, başarılı ağ ve maliyeti, yıldız, ikinci çözüm denemesi, önceki bölümden fark ve dar ekran bulgusu. Mevcut testte çözüm varsa yalnız yolunu ver. Somut ölçüm olmayan süre, eğlence ve rakip üstünlüğü iddiası yazma.
- [ ] Mevcut test yardımcılarıyla 11–16’yı topluca oynat. Geçerli bitiriş, erişilebilir üç yıldız, isteğe bağlı hedef, kilit sırası ve yeterli bütçe kontrolü yap. Yeni yıldız sınırlarını ölçülen ağlara göre belirle. Tam puan için tesadüfi tek bir hücreyi zorunlu tutma. Hiçbir bölüm ödeme veya test hilesi gerektirmesin.
- [ ] Her yeni haritada dar dokunmatik görünümde etiket, geçit, panel, iptal ve onayı kontrol et. En yoğun sahnede yakınlaştırma ve kamera erişimini dene. Gerçek telefon bağlıysa son adayın HTML’ini bir kez aç. Emülasyonu fiziksel cihaz kontrolü olarak yazma. Yerelde en fazla iki test çalışanı.
- [ ] Son kontrolde menüden oyuna giriş, 05–06 eski kayıt, 08 sınırı, 10 → 11, yeni yarım ağ, 16 finali ve Sonsuz Ağ devamı. Her düzenlemede tüm paketi koşturma. Yük kaynaklı tekil zaman aşımını tek başına doğrula. Gerçek hatayı zaman aşımı süresini uzatarak kapatma.
- [ ] Yayın adayında bir tam `pnpm check`, bütçe ve çevrimdışı HTML kontrolü. Oyun içi sürüm notlarında son beş gerçek sürüm. Geliştirme dalı yeşil olunca aynı oyun commit’ini main ve etikete taşı. GitHub Pages sürümünü, açılışı ve eski kaydı doğrula. Canlıya çıkmayan işi yerel olarak bildir. Kontrol başarısızsa etiketi veya canlıyı ilerletme.
- [ ] [Güncel devir](README_AI.md) ve gerekiyorsa [kod haritası](MAP.md) güncellensin. Yayın adresi, commit, bölüm tablosu, araştırma kararı, JS ve gzip, açık hatalar, cihaz ve oyuncu gözlemi ayrı yazılsın. Sonraki öncelik 17–24 için tek ayırt edici lojistik kararı. Üçüncü bölgeye otomatik geçme.

**Oyuncuya tek soru** — 12’de ilk kredilerini nereye harcadın ve ikinci şehir büyüdüğünde bu kararın neyi değiştirdi?
