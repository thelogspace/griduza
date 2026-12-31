# Griduza · Claude’a devir · 1.5.0 · Aynı haritada yeni kararlar

Başlangıç 1.4.29 canlı, Codex düzeltmeleri develop üzerinde. Önce [güncel devir](README_AI.md), `git status -sb` ve yalnız ilgili grup. Gece 1420 paketi kapandı. Yeniden çalıştırma. Ara etiket yok. Sıradaki gerçek yayın 1.5.0. A–E’yi sırayla uygula. Gönüllü beklerken bağımsız işleri sürdür.

**Amaç** 32 bölümü bitiren oyuncuya, yeni bir menü öğrenmeden bildiği haritada farklı bir ağ kurma nedeni vermek. İlk oynayışta da daha az yanlış karar ve daha rahat harita kontrolü. Sabah raporları insan deneyi değildir.

## A · Önce yanlış sonuç ve ilerleme kaybı

- [ ] `tmp/gece-1420/yildiz-kontrol.csv` ve `tests/unit/campaign.test.js` güncel referans. Eski `bolumler.csv` içindeki 11, 16, 18, 22, 25, 26, 27, 32 eşikleri eski. 28’de 114 kredilik ağa ek olarak 82 kredi %96 çözümü var. 29’da net 75, yıldız harcaması 77. Tabloları karşılaştırırken son net krediyle yıldız hesaplama. Eski sonuç raporunu tarihsel kanıt olarak koru, bütün yeni çıktılara commit ekle.
- [ ] 01’de otomatik devam ipucunu, süreli bölümde teslimat oranını gösteren çubuğu ve açılış başlığının logo alanını kullanmasını koru. 320 × 568’de ve yatayda uzunca bir yer adıyla kredi, menü ve harita üst üste geliyor mu bak. Yalnız gerçekten taşan durumu düzelt.
- [ ] Kayıp → oyunu kapat → tekrar aç akışını 18 ve 28’de yeniden üret. Önce kayıp verisi hangi noktada atılıyor incele. Kayıt güvenliyse aynı sonuç kartına ve son ağa geri dönülebilsin. Eski bir kaybı sahte bir dönem başlangıcına dönüştürme. Deneme anlık kopyası yoksa “Buradan dene” çıkmasın. Dönüşte tekrar kazanç, yıldız veya kilit açma yok.
- [ ] Kayıp kaydını korumak mevcut yarım oyun veya başka modun ilerlemesini bozuyorsa eski veriyi zorla dönüştürme. Kayıt sürümü yükseltmeden güvenli çözümü seç. Devam et, baştan oyna, ana menü, geri, ikinci sekme ve çevrimdışı HTML ile kontrol et.
- [ ] Logoya beş dokunuş yalnız erişim verir. Başarı, 96 yıldız, kilit davranışı ve “Kampanya tamamlandı” ifadesi gerçek bitirişleri kullansın. Doğrudan 32’yi açıp yalnız onu bitiren oyuncuyu özellikle dene. Eksik bölümler varsa 32’nin bitişiyle kampanya tamamlanmasını ayır. Codex’in tamamlanma düzeltmesini koru. Kalan son bölüm 04 ise finali o bölümde tarayıcıdan doğrula. Yeni toplam kaydetme.

## B · Oynanabilir yenilik · İkinci çözüm

- [ ] Önce 18 Son Vapur’da küçük örnek. Normal bitirişten sonra mevcut ustalık kartında “Van’a vapur kullanmadan ulaş” gibi, ilk çözümden gerçekten farklı bir hedef seç. `region3.json` ağlarıyla şartın mümkün olduğunu doğrula. Birinci ağ kıyı yoluysa ve bunu zaten başardıysa tamamlanmış hedefi yeni diye önerme.
- [ ] Oyuncu kararı ilk dokunuşta anlaşılmalı. Haritada ilgili şehir ve geçit işaretlensin. İstenirse mevcut hedef takibi kapatılabilsin. Çözümü adım adım verme. Ustalığa girmek ve vazgeçmek asıl yıldız hedefine zarar vermesin.
- [ ] Aynı mevcut sistemle en fazla dört iyi hedef. 11’de tek dar geçidi başka şehre ayırma, 18’de kıyı rotası, 21’de ana hattı genişletmeden iki kol, 24’te farklı yakaya vapur. Önce JSON ve bilinen ağlardan her biri için uygulanabilir koşulu belirle. Geçerli iki farklı ağ yoksa olan haritayı seç. Numaraya göre ekran kodu ekleme.
- [ ] Her hedefe bir başaran ve bir normal bitirip o hedefi karşılamayan gerçek çözüm. Boş hat, bağlantısız bina veya yalnız kurulmuş ama yük taşımayan merkez başarı sayılmasın. Geçmişte ne yaptığını saklayan günlük kurma. Son ağdan kanıtlanabilir koşullar kullan.
- [ ] 96/96’da yıldız önerisi kayboluyor. Aynı boşlukta, kayıtlı son ağdan doğrulanabilen bir farklı çözüm öner. Yarım oyunu ezme, zorla bölüm başlatma, yeni panel açma. Bir kere dokununca seçili bölüm ve hedef görülsün. Oynama onayını oyuncu versin. Doğrulanabilir öneri kalmadığında sırf dolsun diye tekrarlama.
- [ ] Tekrar ekranında somut fark göster. Örneğin “Bu kez kıyı yolunu kullandın” yalnız eski ağ gerçekten biliniyorsa yazılsın. Normal yıldız, önceki rekor, farklı strateji ve ustalık birbirine karışmasın. Yeni para, mağaza, rozet tablosu, günlük seri veya çevrimiçi hesap yok.

## C · Zorluk ve oyunda kalma

- [ ] **15 ve 18 önce.** 15’te 60 krediyle %95/%95, 18’de 92 krediyle %94/%93. İkinci ağları ve kritik yatırımı 5 tur geciktirmeyi tekrar ölç. 18’de 98 kredilik alternatifin 320 px’te parmakla uygulanabilirliğini kontrol et. Oyuncuyu başarısız yapan bilgi eksikse önce ipucunu veya yatırım kartını düzelt.
- [ ] **09 ve 10.** Depo için erken karar gerekiyor mu, ilk stok eksiği anlaşılabiliyor mu? 09’da bilinen ağ üç yıldız sınırına tam oturuyor. Başarısız denemeyi masraf hesabıyla açıklayabil. Kredi sınırını yükseltmeyi ilk çözüm sayma.
- [ ] **04, 07, 08.** İkinci üç yıldız çözümü için birer farklı karar dene. Sınırlı aramada bulunmayan çözüme “yok” deme. 08’de 150 kredi ile doğrulanmış alternatifler tarihsel harita sürümünden mi geliyor, güncel komutlarla ölç. 06 Samsun ve mevcut 08 sınırı korunsun.
- [ ] **25, 29 ve 32.** Aynı hattı taşıma kalıbına karşı farklı çözüm önerisinin oynanışa etkisini kontrol et. 29 kuzey hattını uzatma deneyi reddedilmişti. 31’de Pretoria’yı taşımak eski yarım ağı geçersiz kılıyor. Bu değişiklikleri tekrarlama.
- [ ] Her gerçek sorun için önce/sonra kanıtı ve oynanabilir düzeltme. Geçiş yüzdesi, yatırım veya yıldız sınırı değişecekse tek değişkenle kıyasla. O bölümün geçerli alternatiflerini ve eski kaydını koru. Oyunu uzatmak için bekleme süresini artırma.
- [ ] Süreli bölümün “sn kaldı” bilgisi hız 1× ve 2× iken hangi zamanı gösteriyor doğrula. Kalan gerçek saniye ile oyun turu karışıyorsa anlamını düzelt. Duraklatmada süre sabit kalsın. Dönem değişiminde talep, süre ve çubuğun anlattığı değerler çelişmesin.

## D · Ses, grafik ve oyuncu gözlemi

- [ ] 01 ilk teslimat, 08 yatırım, 17 sefer, 28 darboğaz, 32 final. Önce gerçek ses çıkışını dinleyebiliyorsan dinle. Tekrar sayısı, aynı anda çalan efektler, ani yüksek ses, döngü, arka plana alma ve ses kapatma davranışı kontrol edilsin. Dinleyemediysen sesin estetiğini onaylama. Ses tasarımındaki kapsamlı değişiklikleri Codex’e bırak. Kullanıcının kısık ambiyans tercihini koru.
- [ ] Yoğun haritada seçilen hat ile diğer hatların ayrımını kontrol et. Bir uyarıya dokununca ilgili bina ve hat belirgin, geri kalan çevre okunabilir kalsın. Şehir adları, eksik paket kutuları ve vapur levhaları yer değiştirdiğinde aynı hedefe dokunmak mümkün olsun. Hareket azaltmada para ve geri bildirim kaybolmasın.
- [ ] Gönüllü hazırsa 01, 18 ve 28’de ipucu vermeden izle. İlk hat, ikinci denemede değiştirdiği hamle, hangi kartı okuyamadığı. Hazır değilse bunu eksik olarak bırak. Otomatik 24 dk 15 sn, hazır çözümlerle ve yükleme dahil tarayıcı zamanı. İnsan kampanya süresi ya da bağlılık ölçüsü değil.
- [ ] Sakin Hafta 3 ve 17. hafta ayrı yerel adaylardır. Kullanıcı tercihi gelmeden canlıya taşıma. Yayımlanmış gibi gösterme. Yeni tren, araştırma ağacı ve 33. bölüm bu paket dışında.

## E · Bütçe, teslim ve sonraki karar

- [ ] Codex adayı 716.379 / 720.000 JS, 230.267 / 250.000 gzip. Ham pay 3.621 bayt. Önce tekrar kullanılan kuralları ve metinleri paylaş. Gerekirse yeni hedef sayısını azalt. Kayıt koruması, hareket azaltma veya çizim özelliklerini kesme. Üçüncü taraf kütüphaneden daha fazla parça çıkarma. Yeni bağımlılık ve APK yok.
- [ ] İki kontrol noktası yeterli. 18 örneğinde işlev ve paket boyutu. Son adayda tek tam `pnpm check`, 32 gerçek bitirişle tek kayıtta 96/96, eski 1.4.29 kaydı, çevrimdışı açılış, 320 px dokunma ve mümkünse bağlı telefonda HTML. Riskli düzeltmelerde ilgili testi ayrıca çalıştır. Yerel tarayıcıda en çok iki çalışan.
- [ ] 1.4.29’dan sonra sürüm 1.5.0. Son beş gerçek sürüm notu, develop kontrolü yeşil, aynı oyun commit’i main ve etiket, Pages ve eski kayıt doğrulaması. Codex’in başlık, otomatik devam ve teslimat çubuğu düzeltmelerini oyuncu dilinde notlara ekle. AGENTS.md ve CLAUDE.md yerel değişiklikleri, özel belgeler, geçici dosyalar ve kayıtları Git’e katma.
- [ ] [Güncel devir](README_AI.md) ve gerekiyorsa [kod haritası](MAP.md). Başaran alternatif ağları, düzeltme kanıtlarını, açık oyuncu sorusunu ve sürümü yaz. Eski kayıtlar arşive. Sıra Codex’e dönsün.

**Oyuncuya soru** — Aynı haritada ikinci kez oynadığında farklı bir yolu kendin seçtin mi, yoksa yalnızca yıldız sınırına mı baktın?
