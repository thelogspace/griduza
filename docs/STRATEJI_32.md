# Griduza · 32 bölümde strateji ve süre planı

1 Ocak 2027 · Codex · Tasarım ve uygulama önerisi. 1.5.22 tesliminden sonra ele alınacak. Mevcut sürümün koduna, yayın akışına veya kayıtlarına müdahale etmez. Dört bölge ve sekizer bölüm korunur. Aşağıdaki sekiz öğrenme basamağı için yeni menü yapılmaz.

## Neden oyun birkaç saniyede bitiyor?

1.5.22 adayı c37a31d üzerinde oyun motoruyla iki ayrı süreye baktım. Tam akış bütün aşamaların tur toplamı. Zayıf başlangıçta aktif fabrikadan aktif şehre en ucuz tek geçerli doğrudan hattı kurdum. Başka komut vermedim. Yarı kayıpta otomatik duruşu hemen devam ettirdim. Bunlar 1× simülasyon süreleridir. Oyuncunun düşünme süresini içermez. 2× hızda yarıya inerler.

| Bölüm | İlk otomatik uyarı | Tek hatla kayıp | Tam akış |
| ----- | -----------------: | --------------: | -------: |
| 18    |             1,6 sn |            4 sn |    23 sn |
| 24    |             8,4 sn |         10,6 sn |    22 sn |
| 25    |             0,8 sn |          1,6 sn |  14,4 sn |
| 26    |             1,4 sn |          2,6 sn |    18 sn |
| 27    |             2,2 sn |          4,4 sn |    20 sn |
| 28    |               2 sn |          3,8 sn |    17 sn |
| 29    |             1,4 sn |          2,6 sn |    18 sn |
| 30    |             4,4 sn |            6 sn |    18 sn |
| 31    |             2,4 sn |          4,6 sn |    15 sn |
| 32    |               2 sn |            4 sn |    23 sn |

Örneğin 25’te Kawasaki–Tokyo hattıyla başlandığında ikinci şehir bekliyor. Oyuncu uyarıyı görüp doğrudan Başlat’a dokunursa 4 tur sonra kaybediyor. 32’de Gebze–İstanbul hattında aynı sorun var. Öte yandan tüm şehirlere en ucuz bağlantıyı deneyen basit strateji 32’yi 96 krediyle üç yıldız bitiriyor. Sorun hem yanlış başlangıca çok az fırsat verilmesi hem de yeterli ilk ağdan sonra yeni karar gerekmemesi.

## Tasarım sözleşmesi

- Her 3–5 bölümde tek ana beceri ekle. Tanıştır, farklı bağlamda kullandır, önceki beceriyle birleştir. Sonraki blokta bu beceri oyuncuda kalsın. Başlangıçta bütün düğmeleri gösterme.
- **Karar** iki işe yarar seçenek arasındaki ödünleşimdir. Düz hattın her karesi, zorunlu onay, aynı hatayı düzeltme, otomatik duruş ve tekrarlanan bilgi karar sayılmaz. İyi öngörülmüş ağ bir dalgayı müdahalesiz atlatabilsin.
- Bölümün ilk üçte birinde ilk yatırım işe yarasın. Ortada birikim veya kapasite baskısı gelsin. Son üçte birde yatırımın sonucunu görüp yön değiştirme ya da mevcut ağla devam etme fırsatı doğsun. Her dalgayı kriz yapma.
- Uzama, ilk çözümün ardından yeni teslimat noktası, rota seçimi, talep kayması ve yeniden yatırım getirsin. Aynı tahsilatı defalarca bekletme. Küresel 200 ms turu, 2× seçeneğini ve duraklatmayı koru. Süre kilidi, mecburi tıklama ve sebepsiz arıza ekleme.
- **İki ayrı ölçü** tut. Akış, 1× hızdaki gerçek oyun turudur. Oturum, ilk anlamlı dokunuştan sonuca kadar planlama dahil, arka planda kalma ve uzun boş bekleme hariç tek başarılı denemedir. Aşağıdaki değerler tasarım hedefi. İnsanla ölçülmeden süre vaadi verme.
- Her blok boyunca genel eğri yükselir. 08, 16, 24, 32 zirve. 09, 17, 25 önceki finalden daha rahat açılır. 31 kısa bir hazırlık alanıdır. Her bölümün bir önceki bölümden zor olması gerekmez.

| Bölümler | Yeni ana beceri                      | Karar sayısı | 1× akış hedefi | İlk başarılı oturum hedefi |
| -------- | ------------------------------------ | -----------: | -------------- | -------------------------- |
| 01–05    | Uygulamalı eğitim                    |          1–3 | 25–50 sn       | 45 sn–2 dk                 |
| 06–08    | Sınırlı krediyi nereye yatırırım?    |          3–4 | 45–75 sn       | 2–3 dk                     |
| 09–12    | Gelecek dalga için stok              |          3–5 | 60–100 sn      | 2–4 dk                     |
| 13–16    | Geçidi bugün kullanmak veya saklamak |          4–6 | 80–125 sn      | 3–5 dk                     |
| 17–20    | Toplu sevkiyat ve kesintisiz akış    |          4–6 | 90–150 sn      | 3–6 dk                     |
| 21–24    | Hattı, kapıyı veya depoyu büyütme    |          5–7 | 120–180 sn     | 4–7 dk                     |
| 25–28    | Şehirler arasında destek taşıma      |          6–8 | 130–210 sn     | 5–8 dk                     |
| 29–32    | Birbirine bağlı bölgesel zirveler    |         7–10 | 180–300 sn     | 6–10 dk                    |

İlk beşte hedef yeni oyuncuyu hazırlamak. 01’de hızlı öğrenen oyuncunun erken bitirmesi sorun değil. 31’de 120–180 saniye akış yeterli. 32’de ilk başarılı oturum için 8–12 dakika ve 240–300 saniye akış denenir. İlk prototipler bu süreleri destekleyecek ilginç kararlar üretmiyorsa önce karar dizisini düzelt.

## 32 ayrı bölüm vaadi

Her satır uygulanacak tasarım hedefidir. Mevcut motorun desteklemediği bir seçenek varsa önce uygun haritada sınanır. Özellikle 01–08 ile 13–14’ün hedef ve istikrar mantığı korunur. Her haritayı aynı süreli moda dönüştürme.

### 01–05 · Elinden tut, sonra bırak

| Bölüm         | Oyuncuya yaptır                                                                         | Öğrendiğini nasıl gösterir?                                                            |
| ------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 01 İlk Hat    | Fabrikaya dokun, merkeze bağla, merkezden Edirne’ye gönder. İlk paketin tamamını izlet. | İkinci bağlantıda önceki hareketi kendi tekrarlar. Beklerse çıkış kapısı işaret verir. |
| 02 Kısa Yol   | İki yolun maliyetini çizim sırasında gör, birini önizle ve vazgeç.                      | İkinci şehir için alan bırakarak bağlar. İki yol da normal geçişi mümkün kılar.        |
| 03 Çift Talep | Bir ve iki paket isteyen şehirleri siluetten ayır.                                      | Daha çok talep edene ikinci beslemeyi kendi seçer. Gecikmiş hamle kurtarılabilir.      |
| 04 Sıkışan Ağ | İlk darboğazda oyunu sakinleştir. Şehre dokununca kaynağa kadar sorunu göster.          | Eksikliği üretim veya hat kaynaklı diye ayırıp bir çözüm dener.                        |
| 05 Uzak Nokta | Uzak şehir ile göl çevresindeki iki yaklaşımı birlikte değerlendir.                     | Yardım kendiliğinden açılmadan bir yolu kurup gerektiğinde geri alır.                  |

01’de bir seferde tek işaret. 02–03’te yalnız takılınca ikinci ipucu. 04’te teşhis öğretimi. 05’te yardım isteğe bağlı. Tekrar oynayan oyuncuya zorunlu öğretim yok. 03 sonrası açılan 09 ve Sonsuz Ağ kapıları korunur. 04–05’i atlayan biri 09’da eksik temel beceriyi ilk gerektiğinde tek kısa ipucuyla öğrenebilir.

### 06–08 · Ekonomi

- **06 Dengeli Dağıtım.** Dolu merkezi yükseltmek ile akışı ikinci merkeze bölmek. Satın alırken gerçek kazanımı, iptalde kalan parayı göster.
- **07 Yeniden Bağla.** İlk rotanın bir bölümünü korumak veya bağlantıyı değiştirip yeni şehir için bütçe açmak. İade ve net harcamayı aynı önizlemede göster.
- **08 Ağ Ustası.** Başlangıç ağı, ikinci talep yönü, son yatırım. Oyuncu kendi planını kursun. Bilinen 144 ve 150 kredilik iki üç yıldız yolunu koru.

### 09–12 · Stok ve zamanlama

- **09 Hasat Ambarı.** Rahat üretim, sonra önceden duyurulmuş açık. Depodaki paketlerin tek tek azalması rezervin ne işe yaradığını göstersin. İlk dalgada kasa kaybı şart değil.
- **10 İki Dalga.** Biri kısa ve yoğun, diğeri uzun ve daha hafif. İlk zirvede bütün rezervi tüketmenin ikinciye etkisi olsun.
- **11 Önce Hangisi?** İki şehrin ihtiyacı farklı anlarda artsın. Öncelik vermekle ek hat arasında bir tercih sun. Sıradaki artış ilk karar verilmeden görülsün.
- **12 Gece Vardiyası.** Akşam hazırlığı, gece açığı, sabah toparlanması. Işık değişimi ekonomik döneme karşılık gelsin. Karanlıkta yeni bir gizli ceza yok.

### 13–16 · Coğrafya

- **13 Dar Geçit.** Kısa geçidi şimdi kullanmak ile bir sonraki şehre saklamak. İkinci yolun haritada gerçekten görülebilir olduğundan emin ol.
- **14 İkinci Şans.** İlk hattı söküp yeniden bağlama veya geniş çevre yoluna yatırım. Mevcut geri alma araçlarıyla tehlikesiz önizleme.
- **15 Mevsim Geçişi.** Üretim yönü değişmeden önce rezerv biriktir veya ikinci kaynağı hazırla. İki yöntemde de makul maliyetle geçiş ölç.
- **16 Büyük Sevkiyat.** İlk geçit kararı, ikinci tedarik, hazırlık arası ve son sevkiyat. Son etap daha önce açılan geçidin değerini değiştirsin.

### 17–20 · Kara ve su

- **17 İlk Sefer.** Bir şehir için sürekli köprü, diğeri için toplu vapur. İlk normal sefer bekleyişi kayıp gibi gösterilmesin.
- **18 Son Vapur.** Kapanıştan önce son iki sefer görünür. Vapur gelmeden rezerv hazırlama veya kara desteği kurma.
- **19 Dağ Yolu.** Kısa dar koridor ve uzun bağımsız güzergâh. İlk karar sonradan açılacak şehri etkilesin. İkinci üç yıldız çözümü aransın.
- **20 Geçit Hakkı.** Geçide erken yatırım ile parayı saklayıp sonradan destek taşıma. Geçit satılan hattın parçası gibi iade edilmesin.

### 21–24 · Yatırımın getirisi

- **21 Ana Damar.** İlk genişletmenin belirgin sonuç verdiği bir dar hat. Sonrasında aynı yatırımı gereksiz kılan üretim sınırı.
- **22 Yük Saati.** İki ayrı yoğunluk. İkinci zirvenin çözümü ilkinden farklı olsun. Hazırlık sırasında kazanç ve gerçekleşen teslimat ayrışsın.
- **23 Aktarma Limanı.** Vinç ve kuyruk belli olsun. Rafın mı çıkış kapısının mı daha yararlı olduğunu mevcut provayla karşılaştır.
- **24 Boğaz.** İki yakadan birini erken güçlendir, diğerinde geçici desteğe karar ver. Deniz ve kara çözümleri, mevcut iki Şehir Sözü ve bölüm sonu görünümü korunsun.

### 25–28 · Dinamik ağ yönetimi

- **25 İki Metropol.** Düşük baskılı başlangıçta Kawasaki’nin hangi şehre destek olduğunu öğret. İki şehir büyümeden önce rota taşıma provası. Tokyo ve Yokohama sözlerinin ikisi de 68 krediyle sürdürülebilsin. Yeni zamanlama kanıtı olmadan eski tur numaralarını değiştirme.
- **26 Gece Merkezi.** İlk yoğunlukta raf veya kapı yatırımı, gece diğer şehre kayan yük, sonra toparlanma. Aydınlatma faal sevkiyatı takip etsin.
- **27 Paylaşılan Fabrika.** Ortak fabrikanın vermediği paketler diğer şehirde görünür olsun. İkinci bir kara/deniz çözümü korunurken depo anlamlı avantaj versin.
- **28 Tek Liman.** Ana kampanyaya da bir gelişme döngüsü ekle. Normal görev, uzman vardiyasına hazırlasın. İsteğe bağlı uzun vardiya ana bölümden belirgin uzun ve farklı kalsın. Beş mevcut dalgayı aynı sırayla kopyalama. Uzun vardiyada kapı, depo ve rafın farklı avantajları olsun.

### 29–32 · Bölgesel ustalık

- **29 Yön Değişimi.** Agra, Haydarabad, tekrar Agra. İki değişimi hareket başlamadan haritada göster. Destek hattını iki kez taşımak ile daha pahalı sabit ağ arasında seçim.
- **30 Çifte Yoğunluk.** İki şehir aynı anda zirveye çıkmadan önce kıt çıkış kapasitesini paylaştır. Toronto ve Chicago sözleri korunur. Tek şehri seçmenin diğer bedeli görünür.
- **31 Son Hazırlık.** Final öncesi daha sakin, serbest planlama. Kıyı ya da karadan büyüyebilme. Her iki strateji için sonucun neden farklı olduğunu gör. Yeni bir kural ekleme.
- **32 Büyük Ağ.** İlk bağlantılardan sonra bitmeyen altı evreli bir final. İlk ağı kur, Bandırma’yı aç, talep yönünü değiştir, toparlan, bölgesel bağlantıyı yeniden değerlendir ve eşzamanlı son sevkiyatı yönet. Aşağıdaki taslak yeni oyunlarda denenir.

## Final prototipi · 32 Büyük Ağ

İlk taslak 1.200 tur, 1× hızda 240 saniye. Kronometre dolsun diye uzatma. Her evreye yalnızca oynanabilir bir tercih oluşuyorsa süre ver. Önceden hazırlanmış iyi ağa zorla müdahale ettirme.

| Evre                 | 1× akış | Haritada değişen                                       | Karar                                                            |
| -------------------- | ------- | ------------------------------------------------------ | ---------------------------------------------------------------- |
| 1 · İlk omurga       | 30 sn   | İstanbul ve Bursa düşük taleple açılır                 | Gebze desteğini nereye ayırmalı?                                 |
| 2 · Üçüncü şehir     | 35 sn   | Bandırma önce siluet, sonra etkin                      | Kıyı yolunu mu, vapuru mu hazırlamalı?                           |
| 3 · İstanbul zirvesi | 40 sn   | Bir yakada talep yükselir, diğerinde depo birikir      | Hat taşıma mı, kalıcı ek kapasite mi?                            |
| 4 · Nefes            | 20 sn   | Düşük talep, sıradaki sevkiyat görünür                 | Rezervi doldur, bütçeyi sakla veya yeni koridoru hazırla         |
| 5 · Bursa zirvesi    | 50 sn   | Talep yön değiştirir, Bandırma çalışmaya devam eder    | Mevcut destek hattını geri almak mı, iki çıkışı paylaştırmak mı? |
| 6 · Marmara finali   | 65 sn   | Önce iki büyük şehir, ardından üçüncü teslimat baskısı | Son yatırımı seç, son sevkiyatı izle, gerçek sonucu gör          |

Dört dakikada yalnızca altı kez Başlat’a basılıyorsa prototip başarısızdır. 5 ve 6’da yeni seçim gerektiren ara değişim olmalı. İki farklı yatırım yoluna yer bırak. Harcama limitini veya talebi körlemesine çarpma. Sınırsız kredi verme. Mevcut 96 kredilik üç yıldız sınırı ile İstanbul ve Bursa sözlerini koru. Uymuyorsa bu taslak önce bağımsız yerel prototipte kalır. Balıkesir üretimini düşürme deneyi Bursa sözünü daha önce bozdu.

## Ani bitişi giderme sırası

1. **Teşhis.** Kaybı, normal tamamlamayı ve önceki kayıttan son aşamaya dönüşü ayır. Test kaydına başlangıç turu, hız, uyarı turu, gerçekleşen kayıp, neden olan şehir ve son geçerli müdahaleyi yaz. Kalıcı analitik servisi ekleme.
2. **Hazırlık.** İlk çizim sırasında süreli harita kendiliğinden çalışmasın. Başlat’a basıldığında hiç beslenmeyen etkin bir şehir varsa kısa bir görsel işaret ver. Başlayabilmeyi engelleme. Erken talep baskısını aynı haritanın ilk sakin evresinde azalt. 1× hızda 15–25 saniye içinde ilk anlamlı kararı verdir. İlk çizim hatasını düzeltecek süre sağla.
3. **Erken uyarı.** Mevcut yarım kasa duruşunu koru. Uyarıdan sonra aynı ağla bir sonraki seferden veya birkaç turdan önce kayıp kesin olacaksa tek mevcut duruşu daha erkene çekmeyi dene. Çalışan depoyu, yaklaşan vapuru ve gerçek eksiği ayır. Yeni modal zinciri kurma.
4. **Kurtarılabilirlik.** Önceden belirlenmiş zayıf fakat gerçekçi başlangıçlarda uyarı anından sonra en az bir satın alınabilir düzeltme ile geçişi göster. Yalnızca önceden doğru oynanırsa kazanılabiliyorsa uyarı geçtir. Kasıtlı boş ağ ile stratejik hata ayrı değerlendirilir.
5. **Dalga geçişi.** Yeni ihtiyaç dalga başlamadan belli olsun. 28’de oyuncu başlattıktan sonra yanlış kararı düzeltmek için depo ve rafta yalnız 0,8 saniye var. Birkaç normal tur geç müdahale ile kaybeden rotaları yeniden ölç. Doğru anda duraklamayı keşfetme, ilk geçişin şartı olmasın.
6. **Dürüst bitiş.** Eksiğin izin verilen toplamı aştığı anı gizleme. Kazanılması imkânsız koşuyu uzatma. Son teslimat, kapanış ve sonuç tek sırayla gelsin. Kaybedilirse ilgili şehir ve düzeltme yolu görülsün. Kazanınca kalan rezerv ve başarı önde, eksi tablosu ayrıntıda kalsın.

## Uygulama ve kabul

**Önce küçük pilot.** 01–05’in öğretim akışını bir bütün olarak incele. Sonra 09, 25, 28 ve 32’yi bağımsız dene. Aynı değişikliği 32 haritaya birden uygulama. 25 ve 32’nin ani kayıpları ilk öncelik. Pilot onay ölçütlerini geçerse sırayla 06–16, 17–24 ve son bölgeyi yaygınlaştır. Her pakette oynanış kararı, görülebilir çevresel karşılık ve bir sürtünme düzeltmesi olsun.

- Mevcut aşama, rota, önizleme, telafi duruşu ve deneme araçlarını kullan. Yeni ekonomi, zorunlu araştırma ağacı, zamanlayıcı zinciri veya ek bölüm seçimi gerekmiyor.
- 09, 17 ve 25’e önceki bölgeleri atlayarak da gir. Bilinmeyen hareket yalnız ihtiyaç anında gösterilsin. 01–05’i zorla yeniden oynatma.
- Aşama değiştiğinde toplam izin, stok sınırı, vapur periyodu ve zamanlanmış komutlar yeniden hesaplanır. Sabit stok, uzun zirvede eskisi kadar dayanmaz. Geç gelen şehirleri toplam hedefi ucuzlatan bir avantaja dönüştürme. Kasa toleransı tüm talebe bağlı olduğu için tur uzatmak tek başına dengeli sonuç vermez.
- Değişen her haritada gerçek komutlarla geçerli normal çözüm ve ★★★ çözüm göster. Bölge finallerinde iki stratejik olarak farklı çözüm ara. Basit ucuz hat kuralı ana ağı kurduktan sonra hiçbir ek karar vermeden 32’de ★★★ alıyorsa finali yeniden tasarla. Başarılı ön planlamayı zorunlu tıklamayla cezalandırma.
- 02–03 kolaylığını, açılma kurallarını ve 24/25/30/32 sözlerini koru. 1.5.24’te kullanıcı kararıyla önceki ilerleme ve ayarlar bir kez sıfırlanır. Yeni yıldız sınırlarını mekanikler tamamlandıktan sonra ölç. Yeni neslin kayıtlarını sonraki sürümlerde koru.
- 1× ve 2× kontrolünde aynı turdaki komutlar aynı sonucu versin. Geçişte kasa ve uyarı sırası atlanmasın. 320 × 568’de yaklaşan değişimi, görsel hedefi ve hattı aynı anda izleyebil.
- Yeni oyuncularla mümkünse ilk beş bölümde ne zaman yardıma baktıklarını, son bölgede hangi kararı aldıklarını gözle. Süreyi medyan ve aralıkla raporla. Hedefe yalnız boş beklemeyle ulaşılıyorsa süreyi kısalt. Beklemeden hızlı bitiren ustaya ceza verme.
- **Başarı sorusu** — Oyuncu bölüm sonunda “İlk kurduğum ağ şu nedenle yetmedi, şu kararı değiştirince toparladım” diyebiliyor mu?
