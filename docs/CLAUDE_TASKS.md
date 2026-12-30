# Griduza · Claude’a devir · 1.4.10 · Kaybı anla, başka bir ağ dene

Canlı 1.4.0, dört bölge ve 32 bölüm. Önce [güncel devir](README_AI.md), `git status -sb` ve çalışacağın grup. Develop dalındaki kayıt düzeltmesini koru. A–D tek oynanabilir paket, E ayrı yerel deney, F tek teslim. Ara etiket üretme. Bağımsız oyuncu veya cihaz beklerken diğer işleri sürdür. Yeni bölüm açma.

**Başarı ölçütü** — 28’de oyuncu boşa gidecek bir genişletmeyi önceden fark edebilsin. 29’da 25’ten farklı bir stratejiyi denemek için sebebi olsun. 32’den sonra eksik yıldızına veya bir ustalık hedefine birkaç dokunuşta dönebilsin.

## A · Bir kayıptan sonra tek yararlı hamle

- [ ] İlk olarak `src/timed.js` içindeki `shortfall` ile `src/results.js` bağlantısını incele. Şu an ağın herhangi bir yerinde vapur varsa “Arada depo ya da yol gerekir” yazılabiliyor. Eksik şehri vapur beslemiyorsa veya doğrudan sebep gösterilemiyorsa bu öneriyi verme. Bir vapurun varlığı tek başına yetersizlik kanıtı değil.
- [ ] İlk örnek 28 Tek Liman. `tests/unit/region4.json` içinde yalnız geniş hat 116 krediyle %60, yalnız kapı %90, Parma–Milano ve kapı 114 krediyle %99. Mevcut kayıtlarla üç ağı oynat. Sırf bölüm numarasına bakıp “kapıyı aç” yazma. Yük var mı, çıkış dolmuş mu, sonraki hat boş mu kontrol et.
- [ ] Kaybedince önce “Hedef %… · Karşıladığın %…” ve en fazla açık veren şehirle dönem göster. Eşitlikte tutarlı seçim yap. Ayrıntı açılırsa diğer şehir ve dönemler görülsün. İlk görünümde her dönemi alt alta sıralama.
- [ ] Mevcut veriden güvenilir biçimde çıkarılabiliyorsa eylem öner. Örnek “Cenova’da yük bekliyor. Liman çıkışına bak.” Veri yalnızca geçmişte kaç paket eksildiğini söylüyorsa sonuçla yetin. Son turdaki ağı geçmiş dönemlerin nedeni diye sunma. Tüm oyun kaydını tutan yeni bir sistem kurma.
- [ ] **Haritada gör** eylemi sonuçtan doğrudan ilgili şehre ya da yapıya götürsün. Mevcut inceleme ve kamera araçlarını kullan. Duraklatılmış son ağda şehir ve onu besleyen hat seçilsin. Geri aynı sonuç kartına dönsün. İnceleme yatırım yapmasın, ilerleme yazmasın, ödül tekrarlamasın. “Yeniden dene” bir dokunuşta kalsın.
- [ ] 17’de eksik şehir ile vapurun hedefi farklı, 28’de boşuna genişletme, 30’da geç depo ve 32’de birden fazla eksik şehir örneklerini karşılaştır. İpucunun yanlış yapıya yönlendirmediğini doğrula. Yeni sonuç için ayrı menü veya zorunlu ileri ekranı ekleme.

## B · Ödemeden önce kararın etkisi

- [ ] 21, 22, 24 ve 28’de dolu hat seçimini incele. Yalnız kapasite artışı teslimatı iyileştiriyormuş gibi görünmesin. Şimdiki değer, tahmin edilen fark, bedel ve onay aynı kartta görünsün. Aynı sayıyı kart, açıklama ve düğmede üç kere tekrarlama.
- [ ] `brings`, `trialPay`, `trialWiden` ve mevcut simülasyonları kullan. “10 turda” ve “bölüm sonuna kadar” farklı ölçüler. İkisini aynı zaman aralığına getirmeden kıyaslama. Önizleme simülasyonunda başka inşaat varsayma. Seçili ağ değiştiğinde eski tahmini bırakma.
- [ ] Özellikle 28’de genişletmenin faydası sıfırsa “Bu hat şu an daha fazla paket ulaştırmıyor” gibi kısa bir gerekçe ve doğrulanmışsa limana geçiş sun. İleride işe yarayabilecek yatırımı kapatma. Kredi yetersizliği, yararsızlık ve vapurun genişletilememesi ayrı durumlar.
- [ ] 25 ve 29’da hat silme öncesi mevcut net kaybı koru. Oyuncunun eline dönen kredi ve yeni hattın bedeli karışmasın. Bağlantısız kalacak şehir gerçekten varsa yalnız o şehir vurgulansın. İptal ve geri al iki kez para yazmasın.
- [ ] **Görsel geri bildirim.** Kapı seçilince çıkış yönünü, raf seçilince depodaki boş yeri, genişletmede değişecek hattı göster. Önizlemede kısa vurgu, ödemeden sonra mevcut inşaat efekti. Yatırım kazanç değildir, sahte altın yağmuru yok. Gerçek kazançta sayı ve sayaç aynı değişimi bir kez göstersin. Hareket azaltmada vurgu sabit.
- [ ] Birden çok şehir birlikte büyürken 60–100 ms görsel aralık dene. Oyun turu, talep ve dokunma hedefleri aynı anda güncellensin. Dar ekranda kart seçili yapıyı, net etkiyi veya onayı kapatmasın. Kapalı yapının animasyonu oynamasın. Var olan düzgün davranışı yeniden yazma.

## C · İkinci oynayışa değer hedefler

- [ ] **Yakın yıldız.** Bölümler ekranında tamamlanmış ama üç yıldız olmamış bir bölüm için mevcut kayıtla hesaplanan tek bir öneri göster. Örneğin “29 · Yön Değişimi — sonraki yıldız için 4 kredi daha az harca.” Gerçek bölüm ve değerleri kullan. “En kolay” deme. En küçük pozitif fark, eşitlikte bölüm sırası. Yıldız koşulu yalnız maliyet değilse yanlış vaat verme.
- [ ] `src/review.js` içindeki kazanılmış yıldız hesabını ve mevcut eşikleri kullan. Eski kaydın korunmuş yıldızını düşürme. Harcama verisi eksik, kilitli, yarım veya devam eden oyunu ezebilecek bir öneri gösterme. 96/96’da bu satır kaybolsun. Ana ekrana yeni sekme ekleme.
- [ ] Öneriye dokunmak ilgili bölgeyi ve seçili kartı açsın. Oyunu sıfırlamasın. Oyuncu onaylayınca yeniden oynat. Seçimle kaydırma yeri korunmalı, mevcut bölgeye tekrar dokunmak listeyi yenilememeli. 32 bitişinde Sonsuz Ağ ana eylem olarak kalır.
- [ ] **Dört isteğe bağlı ustalık hedefi** için önce gerçek kazanan ağları kullan. Hedefler bitmiş ağdan hesaplanabilmeli. Geçmişte hiç silmedi veya hiç taşımadı gibi mevcut durumdan kanıtlanamayan şart koyma. Mevcut `mastery(s)`, takip vurgusu ve sonuç kartını kullan. Yeni kalıcı rozet, para veya kayıt alanı ekleme.
- [ ] 25’te ortak fabrikayı iki metropole birden bağlı tutarak bitir. `ikisine ek` ağı 80 kredi %95. 29’da güneyi genişleterek bitir. `kuzey + geniş güney` 84 kredi %96. Böylece aynı hat taşıma kararının yanında ikinci bir hedef açılır. Şehirleri gerçek adlarıyla göster. Hedefin ekonomik yıldızla çeliştiği durumda ikisini birden istiyormuş gibi sunma.
- [ ] 28’de Parma’dan Milano’ya doğrudan bağlantı içeren çözümü, 31’de hazır merkezden iki şehri de besleyen `merkez + kapı + bir geniş` çözümünü dene. Haritada hazır bir binanın bulunması ya da ucu boş bir hattın çizilmesi başarı sayılmasın. Güvenilir ölçülemeyen hedefi başka bir kanıtlanmış ağla değiştir.
- [ ] Her hedef için bir başarılı ve bir tamamlanmış ama hedefi karşılamayan örnek göster. İlk oynayışa zorunlu görev ekleme. 32 Bandırma vapur hedefini ve önceki ustalık hedeflerini koru. Yeni yardımcı gerekirse aynı türdeki kontrolleri paylaş, görev motoru yazma.

## D · Tekrar ve zorluk incelemesi

- [ ] 25, 29, 32’de ucuz yolun ortak hattı taşımaya dayanmasını incele. 25 öğretici görevini korusun. 29 için yalnız yerelde ikinci aday kur. Kuzey bağlantısını uzatıp depolama ile genişletme arasında gerçek bir tercih oluştur. Orijinalle aynı komutlarla kıyasla. Sırf daha pahalı olduysa reddet.
- [ ] 31 final öncesi nefes bölümü. Tek genişletmeyle bitmesi tek başına hata sayılmaz. Merkez seçeneğini görünür yapan yerleşimi yerelde kıyasla. 23 ve 27’nin hassas ucuz çözümlerini, 30’un sınırdaki depo ağını otomatik zorlaştırma.
- [ ] İnsan gözlemi olmadan mevcut harita geometrisini, yıldız sınırlarını veya geçiş yüzdelerini canlıda değiştirme. Bu paket mevcut kayıtları açabilmeli. 02–08 onaylı sınırlar, 06 Samsun hedefi, 08 ilk dokunuşu ve 150 kredi korunur.
- [ ] Gönüllü varsa 25, 28 ve 32’de önce ipucusuz gözlemle. İlk takıldığı yer, tahmin ettiği neden, seçtiği eylem ve sonuç yeterli. Kişisel veri veya telemetri toplama. Gönüllü yoksa gözlem bekliyor yaz ve diğer işleri sürdür.

## E · Sonsuz Ağ · Sakin hafta, yalnız yerel deney

- [ ] Kampanya işini ayrı commit’te tut. Sakin haftayı izole yerel kopyada, farklı kayıt anahtarı ve `tmp/Griduza-Sakin-Hafta.html` ile teslim et. Deney kodunu, HTML’i ve kayıtları Git’e gönderme. Eski 17. hafta adayını karıştırma. Bu deneyi canlıya almak ayrıca kullanıcı kararı gerektirir.
- [ ] Aynı iki tohumda normal akışı ve bir şehrin bir haftalığına bir paket daha az istediği akışı karşılaştır. Talep sıfırlanmasın. Bir önceki haftanın sonunda düşüşü ve ne zaman geri geleceğini göster. Yeni menü, rastgele ceza veya mecburi anlaşma ekleme.
- [ ] Oyuncu boşalan hattı taşıyabilsin ya da gelecek hafta için koruyabilsin. İki seçimi aynı başlangıçtan oyna. İndirim haftasını ve sonraki iki haftayı karşılaştır. Kredi, eksik paket ve en çok bekleyen şehir farkını yaz. Azalan talep nedeniyle salt teslimat sayısı yanıltıcı olabilir, karşılanan oranı da göster.
- [ ] Yeni yatırım kararı doğmuyorsa deneyi burada bırak. v1/v2 koşuları ve tekrar haritaları, 22. haftadan itibaren yavaşlayan büyüme, ortak rekor ve 150 tur kırmızı eşiği canlıda değişmez. Sonsuz Ağ’a vapur veya kampanya deposu ekleme.

## F · Teslim ve bütçe

- [ ] Başlangıç JS 709.549 / 720.000, gzip 227.763 / 250.000 bayt. Ham pay 10.451 bayt. `timed.js` içindeki öğe yardımcısı ile `dom.js` eşdeğerse paylaş. Aynı tahmini her çizim karesinde tekrar çalıştırma. `inspection.js` panel, `review.js` hedef, `journey.js` bölüm görünümü, `menu.js` geçişlerden sorumlu. `ui.js` içine yeni bölüm dalları yığma.
- [ ] Three.js’ten başka parça kesme. Bütçeyi sessizce artırma. Yeni bağımlılık, APK, hesap sistemi, görev motoru veya genel tren altyapısı yok. AGENTS.md ve CLAUDE.md yerel değişikliklerini, özel belgeleri ve tmp dosyalarını koru.
- [ ] Geliştirirken yalnız değişen alanlara kısa kontrol. Son adayda bir tam `pnpm check`. İki yerel tarayıcı çalışanını aşma. 320 × 568 ekranda sonuç → harita → sonuç ve öneri → kart → tekrar. Telefon bağlıysa ayrı test adresinde 18, 24, 28 ve 32 yalnız HTML. Emülasyon ve gerçek cihazı ayrı bildir.
- [ ] Eski 1.4.0 kaydında yarım oyun, dört bölge, toplam 96 yıldız, sıfır eksik yıldız, eski sekme ve çevrimdışı açılışı kontrol et. Final toplamı kayıttan hesaplanır. `save.overtaken` için geç gelen bildirim, başka sekme ve erişimi kapanan depolama testlerini koru.
- [ ] Tek yayın 1.4.10. Yalnız gerçek son beş sürüm notu, develop yeşil, aynı oyun commit’iyle main ve etiket, Pages ve eski kayıt kontrolü. Yerel deneyi sürüm notuna koyma. Yayın engeli varsa çalışan adayı, tam engeli ve kalan işi belirt.
- [ ] [Güncel devir](README_AI.md) ve değiştiyse [kod haritası](MAP.md). Son iki kayıt, sürüm, commit, kısa kanıt, dört hedef ve Sakin hafta kararı. Sıra Codex’e dönsün.

**Oyuncuya soru** — Kaybettiğinde hangi hattı veya binayı değiştirmeye karar verdin, ekranda bunu sana ne gösterdi?
