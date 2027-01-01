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

## 1.5.24 ölçümü · 32 bölüm

Her ağ gerçek komutlarla baştan sona oynatıldı (`tests/unit/waves.json`, `rescues.json`, `shifts.json`, `levels.test.js`, `campaign.test.js`). Sayılar bulunan çözümlerdir, daha ucuzunun olmadığı iddia edilmez. “İlk sorun” ilk büyüyen şehir. “Toparlanma”, tek hatla başlayıp yarım kasada duran oyuncunun kazandığı ağ. Zorluk oyuncuyla ölçülmedi.

| Bölüm                 | ★★★ / ★★ eski | yeni      | Kazanan ağ, kredi        | Farklı ikinci yol                 | İlk sorun                            | Toparlanma                           | Gerekçe                                                   |
| --------------------- | ------------- | --------- | ------------------------ | --------------------------------- | ------------------------------------ | ------------------------------------ | --------------------------------------------------------- |
| 01 İlk Hat            | 55 / 65       | aynı      | düz hat 34               | yükseltme 48                      | “Sıkışma”, Edirne 1→2                | süre yok, geri al veya sat           | Ayar yok. Öğretici.                                       |
| 02 Kısa Yol           | 90 / 104      | aynı      | iki merkez 74            | kaynak korunarak 62 (eski harita) | “Sıkışma”, İzmir 1→2                 | süre yok, geri al veya sat           | Kullanıcının istediği rahat sınır korundu.                |
| 03 Çift Talep         | 78 / 96       | aynı      | iki kaynak 68            | merkez yükseltme 78               | “Sıkışma”, Adana 1→2                 | süre yok, geri al veya sat           | Kullanıcının istediği rahat sınır korundu.                |
| 04 Sıkışan Ağ         | 100 / 112     | aynı      | aktarma ve yükseltme 98  | ortak merkez 102 (★★)             | “Sıkışma”, Ankara 1→2                | süre yok, geri al veya sat           | Ayar yok. Kavşaksız öğretim.                              |
| 05 Uzak Nokta         | 116 / 125     | aynı      | göl kıyısı 111           | yükseltme 120 (★★)                | “Sıkışma”, Van 1→2                   | süre yok, geri al veya sat           | Ayar yok.                                                 |
| 06 Dengeli Dağıtım    | 144 / 154     | aynı      | bölünmüş akış 126        | yükseltme 154 (★★)                | “Sıkışma”, Samsun 1→2                | süre yok, geri al veya sat           | Kavşak serbest, sınır aynı. Samsun hedefi korundu.        |
| 07 Yeniden Bağla      | 138 / 148     | aynı      | doğrudan 134             | kavşak 114                        | “Sıkışma”, Bursa 1→2                 | süre yok, geri al veya sat           | İki ayrı ★★★ var, sınır korundu.                          |
| 08 Ağ Ustası          | 150 / 154     | aynı      | yakın merkezler 144      | geç yatırım 150                   | “Sıkışma”, Paris 1→2                 | süre yok, geri al veya sat           | 150 kredi kararı korundu.                                 |
| 09 Hasat Ambarı       | 30 / 42       | aynı      | kavşak + ek raf 26       | depo 30                           | “Panayır”, Konya 1→2                 | 98. turda durur, 54 krediyle döner   | Kavşak ve raf depodan ucuz, depo daha az eksik veriyor.   |
| 10 İki Dalga          | 56 / 62       | 46 / 58   | kavşak + ek raf 24       | düz hat 34                        | “Kurak hafta”, Aksaray 1→2           | 128. turda durur, 58 krediyle döner  | Kavşak maliyeti düşürdü, sınır izledi.                    |
| 11 Önce Hangisi?      | 72 / 80       | 56 / 70   | düz hat 32               | kavşak + geniş 36                 | “Malatya büyür”, Malatya 1→2         | 96. turda durur, 49 krediyle döner   | Kavşak maliyeti düşürdü, sınır izledi.                    |
| 12 Gece Vardiyası     | 40 / 62       | aynı      | kavşak 34                | ek kapı 40                        | “Şanlıurfa vardiyası”, Şanlıurfa 1→2 | 86. turda durur, 84 krediyle döner   | Üç kavşaklı gece ağı eski sınırda kaldı.                  |
| 13 Dar Geçit          | 90 / 105      | aynı      | ana yol ve yükseltme 78  | ikinci kaynak 89                  | “Karşı kıyı”, Çan 0→1                | süre yok, geri al veya sat           | İki ★★★ var, mola bölümü kaldı.                           |
| 14 İkinci Şans        | 108 / 125     | 116 / 130 | kavşak 94                | kavşak + ek raf 102               | “Fabrika bakımda”, Osmaniye 1→2      | 117. turda durur, 130 krediyle döner | Süreli oldu. Kavşak ana çözüm, hak ve sınır yükseldi.     |
| 15 Mevsim Geçişi      | 64 / 82       | 60 / 78   | ek kapı 36               | kavşak 40                         | “Yaz”, Burdur 1→3                    | 114. turda durur, 26 krediyle döner  | Dal ve terminal seçeneği geldi.                           |
| 16 Büyük Sevkiyat     | 90 / 110      | 84 / 104  | düz hat 58               | kavşak + ek raf 66                | “Muğla yolu”, Denizli 1→2            | 96. turda durur, 104 krediyle döner  | Geçit artık dallanıyor.                                   |
| 17 İlk Sefer          | 70 / 96       | 78 / 106  | kavşak + depo 70         | kavşak 74                         | “Karamürsel büyür”, Karamürsel 1→2   | 109. turda durur, 109 krediyle döner | Terminal iskeleden ikinci şehre yolluyor, sınır yükseldi. |
| 18 Son Vapur          | 98 / 108      | aynı      | düz hat 62               | terminal 76                       | “Van yoğunluğu”, Van 1→2             | 42. turda durur, 130 krediyle döner  | Geçiş bir puan indi, yıldız aynı.                         |
| 19 Dağ Yolu           | 84 / 96       | aynı      | geçitsiz 82              | önce çevre 82                     | “Yayla günleri”, Gümüşhane 1→2       | süre yok, geri al veya sat           | Geçit açmadan iki ★★★ rota var.                           |
| 20 Geçit Hakkı        | 80 / 98       | 96 / 108  | düz hat 80               | terminal 94                       | “Doğu vadisi”, Artvin 1→4            | 51. turda durur, 110 krediyle döner  | Tek fiyatlı ★★★ sorunu çözüldü, üç yol var.               |
| 21 Ana Damar          | 100 / 118     | 80 / 96   | kavşak + geniş 52        | kavşak + araştırma 80             | “İki şehir birden”, Sivas 1→2        | 83. turda durur, 76 krediyle döner   | Süreli oldu. Ana yol, kavşak ve araştırma.                |
| 22 Yük Saati          | 92 / 108      | 94 / 108  | kavşak + depo + geniş 82 | araştırma şart 94                 | “Yük saati”, Turgutlu 1→3            | 94. turda durur, 124 krediyle döner  | Araştırma aynı ağda kaybı kazanca çeviriyor.              |
| 23 Aktarma Limanı     | 86 / 104      | 104 / 116 | düz hat 84               | kavşak 102                        | “İlk yoğunluk”, Kırıkhan 1→2         | 113. turda durur, 106 krediyle döner | Tek fiyatlı ★★★ sorunu çözüldü.                           |
| 24 Boğaz              | 108 / 168     | 100 / 140 | düz hat 74               | kavşak + geniş 79                 | “Anadolu yoğunluğu”, Üsküdar 1→4     | 84. turda durur, 123 krediyle döner  | Sınır gerçek ağlara indi, söz tutan ağ yine ★★★.          |
| 25 İki Metropol       | 80 / 98       | aynı      | düz hat 72               | kavşak 76                         | “Tokyo uyanır”, Tokyo 1→3            | 59. turda durur, 102 krediyle döner  | Sınır aynı, söz payı 68’den 76’ya çıktı.                  |
| 26 Gece Merkezi       | 96 / 104      | aynı      | düz hat 76               | kavşak 86                         | “Gece”, Kahire 1→2                   | 58. turda durur, 135 krediyle döner  | Sınır aynı. Araştırma şart olan ★★★ ağ var.               |
| 27 Paylaşılan Fabrika | 88 / 100      | aynı      | kavşak 76                | düz hat 84                        | “Yaz”, Rosendal 1→2                  | 79. turda durur, 121 krediyle döner  | Kavşak en ucuz yol oldu, sınır aynı.                      |
| 28 Tek Liman          | 116 / 132     | 112 / 130 | ek raf 100               | araştırma 110                     | “Fuar haftası”, Milano 1→3           | 109. turda durur, 168 krediyle döner | Araştırma ve kavşak 110 ile ★★★.                          |
| 29 Yön Değişimi       | 86 / 98       | 88 / 98   | düz hat 72               | geniş 84                          | “Muson”, Haydarabad 1→4              | 92. turda durur, 135 krediyle döner  | Kavşak 88 ile ★★★ olsun diye iki kredi açıldı.            |
| 30 Çifte Yoğunluk     | 90 / 106      | 88 / 106  | geniş 68                 | kavşak + geniş 72                 | “Toronto yoğunluğu”, Toronto 1→3     | 117. turda durur, 140 krediyle döner | Genişletme hâlâ en ucuz, sınır iki indi.                  |
| 31 Son Hazırlık       | 72 / 114      | 86 / 114  | geniş 64                 | düz hat 70                        | “Pretoria büyür”, Pretoria 1→2       | 82. turda durur, 147 krediyle döner  | Kavşaklı ağ da ★★★ alsın diye sınır yükseldi.             |
| 32 Büyük Ağ           | 96 / 130      | 100 / 130 | düz hat 84               | şehir sözü ağı 96                 | “Bandırma açılır”, İstanbul 1→2      | 132. turda durur, 196 krediyle döner | İki şehir sözü ve düz ağ ★★★. Ayrıca yeni vardiya.        |

**Yeni yatırımlar nerede gerekiyor?** Aynı ağ bu yapı çıkarılınca kaybediyor: araştırma merkezi 22 (94 kredi), 24 (125), 26 (92) ve 32 vardiyası (124). Terminal 15 (62), 17 (106), 20 (108) ve 32 vardiyası (160). İkinci seçenek “Dalgaya hazırla” depoları 20 yerine 40 paketlik yapıyor. 26 (138 kredi) ve 31’de (116) aynı ağ araştırmasız da ilk seçenekle de kaybediyor, bununla kazanıyor. İkisi de ★, yani ustalık değil kurtarma yolu. 22’de eksikleri azaltıyor ama sonucu tek başına değiştirmiyor, 21 ve 23’te etkisi yok. 30’da araştırma işe yaramıyor, hat genişletmek daha ucuz (68’e karşı 80). 25, 26 ve 32’de ilk turda kurulup hiç dokunulmayan hiçbir bilinen ağ kazanmıyor.

**Uzun vardiyalar.** 24: depo 126, geniş hat 117 kredi. 28: ek kapı 122, depo 126, ek raf 112. 32: araştırma 124, depo 124, kavşak 134, geniş hat 146, terminal 160.

**Üç Mevsim.** Kıyı 72 (dallanan yol) ve 92 (büyük merkez), iç kesim 64 (ikinci yol) ve 96 (iki kaynak). İlkbaharda geçidi erken kapatan ağ 82, gereksiz yükseltme yapan ağ 84 krediyle yine bitiriyor.

**Sonsuz Ağ.** Sabit tohumlar: ova 25, kıyı 30, dağ 35. Üçü de 41. haftaya, ova ve kıyı 61. haftaya ulaşıyor. Terminalli bir kıyı ağı da 41. haftada yaşıyor. Robot ova ve dağda terminale ihtiyaç duymadı, dağda 14–16. haftada alınan terminal krediyi yiyip 25. haftada kaybettirdi. Kayıt 60. haftada 24 KB, sahne en çok 113 bin üçgen.
