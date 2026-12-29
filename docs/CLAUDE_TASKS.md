# Griduza · 0.8.10 → 0.9.0 · Şehri oku, darboğazı bul, ağını geliştir

Sıra Claude’da. Kök develop dalında 504b82c dahil devam et. Önce güncel devir ve git durumu. Aşağıdaki üç teslimi sırayla tamamla. Arada yeni onay bekleme. Oyuncu görüşü gelmemişse yalnız ona bağlı kararı açık bırak. Önceki liste Git geçmişinde f7a27e4 ile kapandı.

| Teslim | Oyuncunun gördüğü sonuç                                                       |
| ------ | ----------------------------------------------------------------------------- |
| 0.8.10 | Şehrin büyüklüğü, bölgesi ve hangi hatta paket beklediği haritadan okunuyor.  |
| 0.8.20 | Teslimatı duyuyor, kazancı görüyor ve darboğazı haritada takip ediyorum.      |
| 0.9.0  | Bir yatırım kararının sonucunu görüyor, aynı ağı başka türlü deneyebiliyorum. |

## İlk iş · Yerel deneyde teslimatı koru

- [ ] `tmp/yapi-deneyi/olc.mjs` ile Dalga Geliyor’da hat üstündeki depoyu incele. Stok desteği hazırlıkta 0/60, yoğunlukta 99/120 veriyor. Normal depo yoğunlukta 108/120. Eski deneyi karşılaştırma için yerelde koru.
- [ ] Önce bugünkü talebi karşıla, yalnız fazlayı ayır. Yoldaki paketleri iki kez sayma. Depoyu ve hedefi birlikte ölç. Gerçek bir fayda çıkmazsa bu projeyi seçeneklerden çıkar. Ücretsiz paket, fiyat indirimi veya senaryoya özel kural ekleme.
- [ ] Deney kaynağını, üretim betiğini ve `tmp/yapi-deneyi.html` dosyasını tutarlı bırak. Hazırlık ve yoğunluk sonuçlarını ayrı göster. Bu yerel düzeltme canlı teslimleri bekletmesin.

## 0.8.10 · Haritadan karar ver

- [ ] 01, 04 ve 08’i yan yana aç. Mevcut bölge çizimlerini kullanarak en çok birbirine benzeyen iki silueti önce değiştir. Aynı binaları yalnız farklı renge boyamakla yetinme.
- [ ] Turda 1 isteyen yerleşim alçak ve seyrek, 2 isteyen daha yoğun, üst talep sınıfı uzaktan ayırt edilen bir kent merkezi olsun. Gerçek talep büyüdüğünde yapı büyüsün. Sayı ve kart aynı değeri kullansın.
- [ ] Sekiz haritayı mevcut coğrafyalarına göre ayır. Kıyıda iskele ve su çizgisi, iç kesimde avlu ve çatı, geçitte kaya katmanları gibi en az üç siluet ailesini mevcut parçalarla üret. Boş kareleri yapı gibi gösterme.
- [ ] Geçilemeyen kıyı, dağ ve dar boğazı çizime başlamadan anlaşılır yap. Geçilebilir hücre kenarlarını koru. Gerçek sınırla görsel çelişirse geometriyi düzelt. 07’ye köprü ekleme.
- [ ] Fabrikanın çıkışı, merkezin doluluğu ve yükseltmenin türü modelde ayrı görünsün. Gerçek paket adediyle dekoru karıştırma. Seçilen binadaki ilk gönderim yönünü koru.
- [ ] Kurulmamış yapı sabit siluet olsun. Sonsuz Ağ’da türü açıklanmamış yere şehir adı, baca, ışık veya üretim hareketi verme. Açıldığında başlık, model ve dokunma alanı birlikte değişsin.
- [ ] 504b82c içindeki açılışları 110 ms, büyümeleri 80 ms aralıkla ve toplamda en fazla 360 ms gecikmeyle koru. İnşaatta kısa iskele ve son parçanın oturması yeterli. Aynı olay için ikinci zamanlayıcı kurma.
- [ ] 320 px genişlikte uzun şehir adını, üst hedefi ve seçili kartı birlikte kontrol et. Yazı yumuşakça kaybolsun veya tam görünsün. Etiket üzerinden geçen sürükleme başka şehre yapışmasın.
- [ ] Şehir kartında önce eksik paket ve ilgili hattı göster. Merkez kartında önce dolan kapasite, ardından etkisi ve bedeliyle kullanılabilir yükseltme gelsin. Yakın konumda alan yoksa kartı ekran içine al.

**Kabul** · 03’te büyüme, 08’de taşınan merkez ve Sonsuz Ağ’da toplu açılış doğru yerde okunur. Hareket azaltıldığında sonuç hemen görünür. Yeni malzeme veya ışık gerekmiyorsa ekleme.

## 0.8.20 · Akışı takip et, yaptığını duy

- [ ] Bekleyen şehirden mevcut hat vurgusuna tek dokunuşla ulaş. Şehirden geriye doğru gerçek hattı, bağlantılı merkezi ve kaynağı göster. Bağlantı yoksa doğrudan hat çizmeye yönlendir.
- [ ] Hareket eden gerçek paketleri seçili güzergâhta belirginleştir. Başka kolları hafifçe geri çek. Yük yokken sahte paket akıtma. Duran oyunda yön okları yeterli.
- [ ] Önce kanıtlanabilir nedeni göster. Örneğin “Merkez dolu” veya “Fabrikadan paket gelmiyor”. Birden çok olasılık varsa kesin teşhis uydurma. İlgili merkeze dokununca mevcut yatırım seçeneklerine geç.
- [ ] İzlemeyi boş kareyle kapat. Yeni hat çizerken, geri alırken, haftayı değiştirirken ve kayıttan dönerken eski vurguyu temizle. İzleme simülasyona komut yazmasın.
- [ ] Mevcut AudioContext ve effect işlevini genişlet. Hat tamamlama, geçersiz işlem, yükseltme, teslimat ve bölüm bitişi için kısa, özgün ve birbirinden ayırt edilen efektler yap. Yeni ses motoru veya müzik ekleme.
- [ ] Oyuncunun dokunuşuna anında karşılık ver. Aynı anda yükselen binaların seslerini görsel başlangıca uydur veya grubu tek seste birleştir. Yüksek hızda paket başına ses üretme.
- [ ] Gerçek kredi artışlarını kaynağında kısa +tutar ile göster. Mevcut ödül efektini kullan. Yakın kazançları birleştirirken toplam bakiye değişimiyle eşleştir. Tahmin, geri alma veya kayıt yükleme ödül üretmesin.
- [ ] Kıyı ve iç bölgeye çok kısa, düşük düzeyli farklı çevre sesleri ekle. Ses kapalıyken ve sekme gizliyken susmalı. Geri dönüşte birikmiş efektler çalmasın. Ses ve hareket ayarlarını mevcut menüde tut.
- [ ] Son teslimat, yıldız ve sonraki bölüm düğmesini tek akışta sun. Kayıpta kararma sırasında son sorun görünür kalsın. Tek dokunuşla geçilebilsin. Ses kapalı ve hareket azaltılmışken de bilgi eksilmesin.

**Kabul** · 04’te eksik teslimatın bağlı olduğu hat bulunur. 08’de yatırım yapılır, etkisi izlenir ve oyun hızında kesinti olmaz. Sessiz kullanımda aynı kararlar alınabilir.

## 0.9.0 · Yatırımın sonucunu oynat

- [ ] 03 ve 08’de seçili merkezin gerçek yükseltme seçeneklerini mevcut taslak hesabıyla karşılaştır. Mevcut maliyet, değişen kapasite ve bundan etkilenen şehri göster. Yeni bir simülasyon veya genel plan editörü kurma.
- [ ] Onay öncesi mevcut ağ ve öneri aynı başlangıçtan, aynı kısa süre için hesaplansın. Yalnız açıklanmış talebi kullan. Tahmini açıkça işaretle. Hesabı her karede çalıştırma.
- [ ] Fayda yoksa “Bu hat daha fazla paket taşımayacak” gibi kapsamı belli bir açıklama ver. Yeterli veri yoksa yalnız kesin kapasite değişimini göster. Öneriyi otomatik satın alma.
- [ ] Onaydan sonra aynı şehrin gerçek teslimatını aynı süre boyunca göster. Hat veya talep değişirse kıyası sonlandır. Geri al, yeniden dene ve kayıt yükle işlemleri eski sonucu taşımamalı.
- [ ] Bölüm sonunda “Yeniden dene” ile mevcut en iyi ağdan tekrar oynama seçeneğini belirgin ayır. Eski sonuç, harcama farkı ve sıradaki yıldız için tek ipucu yeterli. Açılışta da ana karar, hedef ve isteğe bağlı ayrıntı sırasını koru.
- [ ] Sekiz bölümde oyuncunun ilk önemli kararını çıkar. En benzer iki bölümün mevcut özel koşulunu veya hedefini haritada görünür yap. Yeni kural dayatma. 02 yol seçimi, 04 kaynak seçimi, 06 bütçe, 07 geçit, 08 yatırım farkı oynarken hissedilsin.
- [ ] Yerel 09–11 adaylarından en farklı kararı sunan birini baştan sona cilala. İlk bağlantı, baskı, kısa rahatlama ve son seçim oynanır olsun. Aynı hattı uzatarak üç harita üretme. Önceki adayları koru ve oynanabilir dosya yolunu devret.
- [ ] Yerel İkiz Şehirler’de 12 kredilik ek kapının her şehri 60/120’den 120/120’ye çıkardığını modelde ikinci çıkış ve gerçek yük akışıyla göster. Dalga’da aynı yatırımın niçin yetmediği anlaşılabilsin.
- [ ] Tek Geçit’te 24 kredilik vardiya ve kapı ile 32 kredilik ikinci kaynak ve kapı kararını koru. Araştırma binası geçidi kapatıyorsa bunu onaydan önce göster. Üç deney oyuncu tarafından oynanmadan yeni yapı veya aday harita yayımlama.
- [ ] Mini Metro ve Mini Motorways ile ilk hamleyi, Package Inc. ile yatırımın okunmasını, Railbound ile hat düzeltmeyi, Builderment ile darboğazı bulmayı kıyasla. Önce mevcut araştırmayı kullan. Doğrudan deneyim ile mağaza bilgisini ayır. En büyük iki somut farkı bu teslimde düzelt.
- [ ] Bağımsız oyuncu varsa ipucu vermeden ilk bağlantıyı, ilk yanlış yatırımı ve kayıptan sonraki kararı gözle. Yoksa denenmedi yaz. Otomatik sonucu oyuncu görüşü sayma. Denge değişikliğini kanıta bağla.

**Kabul** · Oyuncu bir sorunu görür, iki yatırımın etkisini kıyaslar, seçer ve gerçek sonucu takip eder. Yeni bina ve harita kararı için yerel örnekler hazırdır. 0.9.0 sonrası öncelik kalan en büyük oynanış farkıdır.

## Teslim disiplini

- Üç yayın noktası var. 0.8.10, 0.8.20 ve 0.9.0. Ara maddelerde tam test, ayrı sürüm, bekleme ve uzun rapor yok. Her teslimde bir kez `pnpm check`, en fazla iki yerel tarayıcı çalışanı. Hata olursa ilgili kontrolü düzeltip yinele.
- 08 üç yıldız 150 kredi. Diğer eşikler, eski kayıtlar, Sonsuz Ağ v1/v2 büyümesi ve tekrarları korunur. Oyuncu onayı bekleyen kararları güncel devirden al.
- Üretim JS 700.000 bayt, gzip 250.000 bayt sınırında kal. Three.js ışık veya malzeme türü değişirse vite.config.js ayıklamasını gözden geçir. Çevrimdışı HTML’de gerçek WebGL görüntüsünü kontrol et. APK yok.
- Her teslimde son beş sürüm notu, develop kontrolü, aynı commit ile main ve etiket, Pages sürümü ve eski kayıt kontrolü. Özel belgeler ve tmp yerelde kalsın. AGENTS.md ve CLAUDE.md değişikliklerini dahil etme.
- 0.9.0’da durma. Durumu kısaca kaydet ve [1.1.0 gece planına](GECE_110.md) geç. Yukarıdaki üç yayın noktası yalnız bu dosyadaki ilk paket için geçerli.
