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

## 1.5.27 · İkinci yarısı olan yedi bölüm

Simülasyon sonuçları. İnsan oyuncu süresi değildir. Her ağ gerçek komutlarla baştan sona oynatıldı (`tests/unit/waves.json`, `rescues.json`, `former.json`). Yıldız sınırları, krediler ve bina yerleri aynı. Yalnız 18’de kıyıda bir kare açıldı (14,3).

| Bölüm                 | 1× süre      | En ucuz ★★★, son hamleden sonra kalan | İki farklı ★★★ (kredi / eksik)                        | İzin | Yalnız ilk turla | 1.5.26’nın kısa yolu           | Uyarıdan sonra dönüş |
| --------------------- | ------------ | ------------------------------------- | ----------------------------------------------------- | ---: | ---------------- | ------------------------------ | -------------------- |
| 18 Son Vapur          | 90 → 152 sn  | 90 → 116 sn, geç depoyla 34           | Van’a depo 92 / 69 · kıyıda kavşak ve depo 90 / 3     |  100 | kaybeder         | Erciş sonra açılıyor, kurulmaz | 92                   |
| 23 Aktarma Limanı     | 98 → 126 sn  | 80 → 48 sn                            | liman kavşağı 96 / 36 · güney kıyısı 100 / 66         |   76 | kaybeder         | 84 kaybeder, 102 kazanır       | 96                   |
| 24 Boğaz              | 124 → 148 sn | 42 sn                                 | geniş köprü kolu 83 / 0 · köprüden kavşak 67 / 164    |  180 | kaybeder         | altı ağın hepsi kaybeder       | 83                   |
| 27 Paylaşılan Fabrika | 124 → 158 sn | 96 → 78 sn, düz hatta 44              | kavşak 76 / 101 · düz hat 84 / 60 · terminal 88 / 137 |  175 | kaybeder         | üç ağ da kazanır               | 84                   |
| 29 Yön Değişimi       | 144 → 164 sn | 122 → 44 sn                           | üç kez yön değiştir 85 / 0 · sabit kavşak 88 / 0      |  220 | kaybeder         | 72 kaybeder, 88 kazanır        | 85                   |
| 30 Çifte Yoğunluk     | 144 → 164 sn | 96 → 42 sn                            | taşı ve genişlet 73 / 224 · iki kez genişlet 82 / 122 |  227 | kaybeder         | dört ağın hepsi kaybeder       | 100                  |
| 32 Büyük Ağ           | 192 → 230 sn | 170 → 46 sn                           | dört ek hamle 94 / 204 · taşı ve iki çıkış 106 / 112  |  369 | kaybeder         | 84 kaybeder, 96–108 kazanır    | 106                  |

“Uyarıdan sonra dönüş”, tek hatla başlayıp yarım kasada uyarılan oyuncunun o andan kazandığı toplam harcama.

- **18.** Erciş ilk seferden sonra açılıyor. Van’ın iki ayrı yoğunluğu arasında toparlanma boşluğu var. Depo 590. turda bile kurtarıyor. Depo olmadan (62 kredi) 754. turda kaybediliyor. İlk tasarımda uyarıdan sonra dönüş yoktu, yoğunluk ikiye bölününce geldi.
- **24 ve 30.** Son bölümde bir fabrika duruyor (Anadolu, Buffalo). Bunu yazarken ortaya çıkan hata: bir kez açılan fabrika üretimi sıfıra inince hiç açılmamış sayılıyor, oyun o aşamada kaydedilemiyordu. Artık açık kalıyor (`save.test.js`).
- **27.** Eski üç ağ hâlâ ★★★. Hiçbiri yalnız ilk turla kazanmıyor, düz hatta 570. turdaki son hamle de gerekli. Kasıtlı bırakıldı.
- **32.** 110, 410, 730 ve 920. turdaki hamlelerin her biri çıkarılınca 94 kredilik ağ kaybediyor.

**Bilinen bütün ★★★ ağlar.** Yukarıdaki tabloda en ucuz ağ var, tek başına yanıltır. Burada 22 süreli bölümün 100 kayıtlı ★★★ ağı birlikte. Kalan, son komuttan bölüm sonuna 1× hızda geçen süre. Parantezde ağ ve kredisi.

| Bölüm | 1× süre | ★★★ ağ | En az kalan                 | En çok kalan                  |
| ----- | ------- | ------ | --------------------------- | ----------------------------- |
| 9     | 48 sn   | 2      | 8 sn (kavşak + ek raf, 26)  | 48 sn (depo, 30)              |
| 10    | 62 sn   | 7      | 10 sn (kavşak + ek raf, 24) | 26 sn (ek raf, 30)            |
| 11    | 66 sn   | 6      | 14 sn (kavşak + geniş, 36)  | 40 sn (kavşak + depo, 46)     |
| 12    | 70 sn   | 3      | 8 sn (kavşak, 34)           | 20 sn (ek kapı, 40)           |
| 14    | 68 sn   | 4      | 16 sn (kavşak, 94)          | 16 sn (kavşak + depo, 112)    |
| 15    | 86 sn   | 8      | 18 sn (kavşak + depo, 50)   | 68 sn (düz hat, 48)           |
| 16    | 80 sn   | 6      | 16 sn (kavşak + depo, 74)   | 36 sn (kavşak, 54)            |
| 17    | 84 sn   | 2      | 14 sn (kavşak + depo, 70)   | 14 sn (kavşak, 74)            |
| 18    | 152 sn  | 5      | 34 sn (depo geç, 92)        | 136 sn (hedef 1, 90)          |
| 20    | 85 sn   | 3      | 20 sn (kavşak, 91)          | 54 sn (terminal, 94)          |
| 21    | 68 sn   | 5      | 12 sn (kavşak + geniş, 52)  | 26 sn (kavşak + ek raf, 68)   |
| 22    | 100 sn  | 3      | 18 sn (araştırma şart, 94)  | 56 sn (ikinci kol, 91)        |
| 23    | 126 sn  | 2      | 48 sn (kavşak, 96)          | 80 sn (güney kıyısı, 100)     |
| 24    | 148 sn  | 6      | 30 sn (kavşak, 67)          | 42 sn (depo + kavşak, 97)     |
| 25    | 106 sn  | 5      | 12 sn (söz c2, 73)          | 48 sn (kavşak, 76)            |
| 26    | 116 sn  | 7      | 18 sn (düz hat, 74)         | 74 sn (ek kapı, 96)           |
| 27    | 158 sn  | 3      | 44 sn (düz hat, 84)         | 78 sn (kavşak, 76)            |
| 28    | 122 sn  | 4      | 20 sn (kavşak, 110)         | 56 sn (araştırma, 110)        |
| 29    | 164 sn  | 2      | 44 sn (düz hat, 85)         | 144 sn (kavşak, 88)           |
| 30    | 164 sn  | 5      | 42 sn (taşı + geniş, 73)    | 42 sn (araştırma + geniş, 85) |
| 31    | 114 sn  | 4      | 22 sn (geniş, 64)           | 50 sn (düz hat, 70)           |
| 32    | 230 sn  | 8      | 20 sn (söz c1, 94)          | 184 sn (geniş, 100)           |

18’de “hedef 1” (90), 29’da sabit kavşak (88) ve 32’de geniş hat (100) hâlâ uzun süre komutsuz izleniyor: 136, 144 ve 184 saniye. Bu üç haritada hamle isteyen ★★★ ağlar da var (34, 44 ve 20 saniye) ama iyi plan yapan oyuncu uzun bekleyebilir. Dalga bu sürümde bunun için yeniden değiştirilmedi. 2× hız yarıya indirir.

**Değişmeyenler.** 12 ve 15’te daha uzun ve değişken dalgalar denedim. Ya bilinen bütün ★★★ ağlar kaybetti ya hiçbir şey değişmedi. 15’te uyarıdan sonra 26 krediyle ★★★, 12’de 84 krediyle ★ dönüş zaten var. 22’nin 88 ve 91 çözümleri korundu. 22, 25, 26, 28 ve 31’in dalgası aynı, son zorunlu hamleleri 230–510. turda. 26’da depo ile araştırma birlikte 134, yalnız araştırma 92 kredi. 28’de 100, 110 ve 112 kredilik üç yol, 160’lık yoldan verimli.

**Süre hedefi.** 32 için tasarım hedefi 4–5 dakikaydı, 1× akış 3 dakika 50 saniye. Daha uzatmak yeni karar getirmedi, yalnız bekletti.

**Depoya parça deneyi, yayımlanmadı.** Ek raf (+8 yer) bilinen 52 depolu ağın 25’inde eksiği azalttı, çoğunda 8 paket, en çok 24. Hiçbirinde kayıp kazanca veya yıldız değişikliğine dönmedi, üçünde eksik arttı. Ek kapının tek işi ikinci çıkış hattı olurdu. Aynı işi bugün depodan sonra konan ücretsiz kavşak görüyor, depo çıkışı (4) hiçbir ağda sınır değil. Aynı fiyata iki karşı örnek çıkmadı.

**Sonsuz Ağ, para ve tıkanma ayrı ayrı**

| Harita    | 30. hafta | 60. hafta | 98. hafta                       | 100. hafta        |
| --------- | --------: | --------: | ------------------------------- | ----------------- |
| Ova (25)  | 485 kredi |     1.914 | 3.747, Sydney yüzünden kaybeder | ulaşılamadı       |
| Kıyı (30) |       367 |     1.702 | 3.584, eksik yok                | 3.657, 3 eksik    |
| Dağ (35)  |       281 |     1.702 | 3.579, Dubai 299 eksik          | 3.652, toparlandı |

Büyüme 22. haftada duruyor, ağ tamamlanınca haftada yaklaşık 50 kredi birikiyor. Birikim kimseye zarar vermiyor, gelir değişmedi. Ova’daki kaybın parayla ilgisi yok: Sydney 5 paket isterken iki hattı da aynı kavşaktan besleniyor ve en fazla 4 alıyor. O yolu genişletmek (16 kredi) yetmedi, robotun ağına eklenecek tek bir hat da bulunamadı. Dallanmayı daha önce ayırmak gerekiyor.

## 1.5.26 ölçümü · 32 bölüm

Bütün satırlar simülasyon. Gerçek oyuncu ölçümü yok, süre iddiası da yok. Her ağ gerçek komutlarla baştan sona oynatıldı (`tests/unit/waves.json`, `rescues.json`, `shifts.json`, `levels.test.js`, `campaign.test.js`). Sayılar bulunan çözümlerdir, daha ucuzunun olmadığı iddia edilmez.

- **Karar anı**, en ucuz ★★★ ağın komut verdiği farklı tur sayısı. “an” ikinci ağ için aynı sayı. Süresiz bölümlerde “3 an · 7 komut” gibi, komut sayısıyla yazılır.
- **İlk uyarı**, tek hatla başlayan oyuncuda yarım kasada duruş. **Uyarıdan sonra**, o duruştan kazanan ağın kredisi.
- **Yalnız ilk tur**, bilinen ağların sonraki komutları çıkarılınca alınan en iyi sonuç. Baştan hepsini bilip kuran oyuncuyu ölçmez.

| Bölüm                 | Karar anı    | İlk uyarı | En ucuz bilinen ★★★     | Farklı ağ                         | Yalnız ilk tur   | Uyarıdan sonra | Not                                                                                               |
| --------------------- | ------------ | --------- | ----------------------- | --------------------------------- | ---------------- | -------------- | ------------------------------------------------------------------------------------------------- |
| 01 İlk Hat            | 2 · 3 komut  | süre yok  | düz hat 34              | yükseltme 48                      | 2. aşamada durur |                |                                                                                                   |
| 02 Kısa Yol           | 3 · 5 komut  | süre yok  | iki merkez 74           | kaynak korunarak 62 (eski harita) | 2. aşamada durur |                |                                                                                                   |
| 03 Çift Talep         | 3 · 4 komut  | süre yok  | iki kaynak 68           | merkez yükseltme 78               | 2. aşamada durur |                |                                                                                                   |
| 04 Sıkışan Ağ         | 2 · 7 komut  | süre yok  | aktarma ve yükseltme 98 | ortak merkez 102 (★★)             | 2. aşamada durur |                |                                                                                                   |
| 05 Uzak Nokta         | 3 · 7 komut  | süre yok  | göl kıyısı 111          | yükseltme 120 (★★)                | 2. aşamada durur |                |                                                                                                   |
| 06 Dengeli Dağıtım    | 3 · 7 komut  | süre yok  | bölünmüş akış 126       | yükseltme 154 (★★)                | 2. aşamada durur |                |                                                                                                   |
| 07 Yeniden Bağla      | 3 · 7 komut  | süre yok  | kavşak 114              | doğrudan 134                      | 2. aşamada durur |                |                                                                                                   |
| 08 Ağ Ustası          | 3 · 13 komut | süre yok  | yakın merkezler 144     | geç yatırım 150                   | 2. aşamada durur |                |                                                                                                   |
| 09 Hasat Ambarı       | 2            | 98. tur   | kavşak + ek raf 26      | depo 30 · 1 an                    | ★★★ 26           | 54             | Nefes bölümü, bilerek bırakıldı                                                                   |
| 10 İki Dalga          | 3            | 128. tur  | kavşak + ek raf 24      | kavşak 26 · 2 an                  | kaybeder         | 58             |                                                                                                   |
| 11 Önce Hangisi?      | 3            | 96. tur   | düz hat 32              | kavşak + geniş 36 · 3 an          | kaybeder         | 44             |                                                                                                   |
| 12 Gece Vardiyası     | 5            | 86. tur   | kavşak 34               | kavşak + ek kapı 36 · 4 an        | ★★★ 34           | 84             | Ustalık ağı: üç kavşak baştan bilinirse yeter                                                     |
| 13 Dar Geçit          | 3 · 5 komut  | süre yok  | ana yol ve yükseltme 78 | ikinci kaynak 89                  | 2. aşamada durur |                |                                                                                                   |
| 14 İkinci Şans        | 5            | 117. tur  | kavşak 94               | kavşak + ek raf 102 · 5 an        | kaybeder         | 130            |                                                                                                   |
| 15 Mevsim Geçişi      | 6            | 114. tur  | kavşak 20               | kavşak + ek raf 23 · 6 an         | ★★★ 32           | 26             | Hazırlık ağı: kavşak ve kapı baştan kurulur                                                       |
| 16 Büyük Sevkiyat     | 3            | 96. tur   | düz hat 54              | kavşak 54 · 5 an                  | kaybeder         | 104            | Kavşak artık düz hatla aynı fiyatta                                                               |
| 17 İlk Sefer          | 5            | 109. tur  | kavşak + depo 70        | kavşak 74 · 5 an                  | kaybeder         | 109            |                                                                                                   |
| 18 Son Vapur          | 2            | 44. tur   | depo 92                 | düz hat 98 · 1 an                 | ★★★ 92           | 130            | Ucuz başlangıç (62) 96 eksikle kaybeder, izin 94. 190. turda depo kurtarır                        |
| 19 Dağ Yolu           | 2 · 2 komut  | süre yok  | geçitsiz 82             | önce çevre 82                     | 3. aşamada durur |                |                                                                                                   |
| 20 Geçit Hakkı        | 3            | 51. tur   | düz hat 80              | kavşak 91 · 5 an                  | ★★ 108           | 110            |                                                                                                   |
| 21 Ana Damar          | 5            | 83. tur   | kavşak + geniş 52       | kavşak + geniş + ek raf 64 · 5 an | kaybeder         | 76             |                                                                                                   |
| 22 Yük Saati          | 3            | 88. tur   | depo + geniş kol 88     | ikinci kol 91 · 2 an              | kaybeder         | 118            | 1.5.26: akşam Turgutlu sakinleşiyor, izin 186’dan 175’e indi. 92’lik kur-bırak ağı artık yetmiyor |
| 23 Aktarma Limanı     | 2            | 113. tur  | düz hat 84              | kavşak 102 · 5 an                 | kaybeder         | 106            |                                                                                                   |
| 24 Boğaz              | 3            | 84. tur   | düz hat 74              | kavşak + geniş 79 · 6 an          | kaybeder         | 122            |                                                                                                   |
| 25 İki Metropol       | 3            | 59. tur   | düz hat 70              | kavşak 76 · 2 an                  | kaybeder         | 102            |                                                                                                   |
| 26 Gece Merkezi       | 3            | 58. tur   | düz hat 74              | kavşak 86 · 4 an                  | kaybeder         | 135            | Depo ile araştırma birlikte 134 (★), eksik 25. Yalnız depoyla 45, yalnız araştırmayla 105         |
| 27 Paylaşılan Fabrika | 6            | 79. tur   | kavşak 76               | düz hat 84 · 4 an                 | kaybeder         | 121            | Terminalin şart olduğu ★★★ ağ 88                                                                  |
| 28 Tek Liman          | 3            | 109. tur  | ek raf 100              | araştırma 110 · 3 an              | kaybeder         | 168            |                                                                                                   |
| 29 Yön Değişimi       | 2            | 92. tur   | düz hat 72              | kavşak 88 · 2 an                  | kaybeder         | 92             | 1.5.25: ikinci musonda üretim azaldı, ilk ağ yetmiyor                                             |
| 30 Çifte Yoğunluk     | 2            | 121. tur  | geniş 86                | kavşak + geniş 88 · 3 an          | kaybeder         | 86             | 1.5.25: ikinci zirve Chicago’da. Geniş hat iki sözü de tutuyor                                    |
| 31 Son Hazırlık       | 2            | 82. tur   | geniş 64                | düz hat 70 · 2 an                 | kaybeder         | 147            | “Dalgaya hazırla” baştan seçilince 112 ile ★★                                                     |
| 32 Büyük Ağ           | 3            | 132. tur  | düz hat 84              | kavşak + geniş 106 · 7 an         | kaybeder         | 196            | 1.5.26: ★★★ sınırı 108. Araştırmalı ağ 108 (★★★) eksiği 235’ten 122’ye indiriyor                  |

**Değişen dalga** (yıldız sınırı, kredi ve binalar aynı)

| Bölüm        | Önce                   | Sonra      | Etkisi                                                                                                    |
| ------------ | ---------------------- | ---------- | --------------------------------------------------------------------------------------------------------- |
| 22 Yük Saati | Akşam yükü: Turgutlu 2 | Turgutlu 1 | İkinci zirve Salihli’de kalıyor. Depo + geniş kol (88) veya ikinci kol (91) ★★★, tek hamlelik ağ kaybeder |

1.5.25’te değişen 18, 29 ve 30 aynı kaldı.

Eski sürümde yarım kalan oyun kendi dalgasıyla sürer, yeniden başlatınca yenisi gelir. 22’de hem 1.5.24 hem 1.5.25 dalgası saklı (`former.json`, `save.test.js`).

**Kavşak sırası.** Aynı yolu paylaşan kaynaklar artık yalnız kendi aralarında sıra değiştirir. Uzaktaki başka bir kavşak sırayı bozmaz. Dar payla kazanan beş bilinen ağ (15’te üç, 16’da iki) ve üç kıyı ağı bu yüzden kaybetti. Yerlerine aynı türden ağlar bulundu: 15 kavşak 20, ek raf 23, ek kapı 32 · 16 kavşak 54, ek raf 66, terminal 68.

**Yatırımlar nerede gerekiyor?** Aynı ağ bu yapı çıkarılınca kaybediyor: araştırma 22 (94 kredi), 24 (125), 26 (92) ve 32 vardiyası (124). Terminal 15 (62), 17 (106), 20 (108), **27 (88, ★★★)** ve 32 vardiyası (160). “Dalgaya hazırla” 26’da 134 (★) ve 31’de 112 (★★). Merkez kurulurken seçildiği için değişim parası ödenmiyor, bu yüzden 31’de ★’dan ★★’a çıktı. Genel indirim gerekmedi. 30’da genişletmek (86) araştırmadan (98) hâlâ ucuz.

**32’nin sınırı.** ★★★ 100’den 108’e çıktı. 84 (düz ağ), 96 (sözler), 106 (kavşak + geniş) ve 108 (araştırma) ★★★, 110 (terminal) ★★. 107, 108 ve 109 testte. Saklı en iyi sonuç yeni sınırla yeniden hesaplanır, hiçbir yıldız azalmaz.

**Denendi, değişmedi.** 18’de 61 dalga değişikliği ve iki ayrı uzun arama yapıldı. Sertleşen her dalga bütün ★★★ yollarını kapattı. Van’a depo (92) ile iki ayrı hat (98) iki farklı ★★★ olarak kaldı, terminalli ağ 106 (★★). 28’de depo ile araştırmayı birlikte isteyen ağ 160 kredi (★) tutuyor. 31’de hazırlıktan (112) ucuz ve verimli yol zaten var: kavşak + depo 102 (★★).

**Ekspres hat deneyi.** Belirli süre tek hedefe ayrılan gönderim hakkı yerelde denendi.

| Bölüm | Ekspres  | Mevcut öncelik              | Daha iyi olan                |
| ----- | -------- | --------------------------- | ---------------------------- |
| 18    | 81 eksik | 81                          | Depo 92 kredi, 65 eksik      |
| 22    | 186      | 186                         | Depo + geniş kol 66 eksik    |
| 30    | 97       | 97 (iki dokunuş), 103 (bir) | Genişletme 86 kredi, 0 eksik |

Sonuç öncelik değiştirmekle aynı, tek kazancı bir dokunuş. Öneri: kapatılsın. Kodu depoya girmedi.

**Uzun vardiyalar.** 24: depo 120, geniş hat 108 kredi. 28: ek kapı 122, depo 126, ek raf 112. 32: araştırma 124, depo 124, kavşak 134, geniş hat 146, terminal 160.

**Üç Mevsim.** Kıyı 72 (dallanan yol) ve 92 (büyük merkez), iç kesim 64 (ikinci yol) ve 96 (iki kaynak). İlkbaharda geçidi erken kapatan ağ 82, gereksiz yükseltme yapan ağ 84 krediyle yine bitiriyor.

**Sonsuz Ağ.** Sabit tohumlar: ova 25, kıyı 30, dağ 35. Robot kıyı ve dağda 100. haftayı kayıpsız bitirdi, ovada 98. haftada kaybetti. Kıyı ve dağ koşusu altı yerde kayıttan açılarak testte (`endless-runs.json`). 100. haftada 3.600 kredi birikiyor, yani geç oyunda para karar olmaktan çıkıyor.

**Terminal ne zaman yararlı?** Ova ve dağda 7–28. haftalar arasında bir hattın gerçekten gerektiği 23 an bulundu. Her birinde bağımsız hat, kavşak ve terminal aynı anda denenip 250 turluk eksik ölçüldü. Bağımsız hat 10, kavşak 11, terminal 2 kez en iyi. Terminal ovada 16. haftada (80 kredi) ve dağda 20. haftada (28 kredi, tek çare) kazandı. Diğerlerinde aynı paketi daha pahalıya taşıdı. Bu yüzden oyun terminali yalnız fazla paketi olan şehirde öneriyor.

**Çizim yükü** (390×844, 2× piksel, 4 kat yavaşlatılmış işlemci)

| Sahne             | Üçgen 1.5.25 → 1.5.26 | Çizim   | Ortalama kare  | En yavaş %5    |
| ----------------- | --------------------- | ------- | -------------- | -------------- |
| Kıyı, 100. hafta  | 108.914 → 113.398     | 15 → 21 | 11,2 → 12,5 ms | 15,7 → 16,2 ms |
| Dağ, 100. hafta   | 110.660 → 116.438     | 15 → 21 | 11,5 → 12,1 ms | 15,9 → 16,3 ms |
| 32 Büyük Ağ, sonu | 55.508 → 59.766       | 16 → 22 | 7,7 → 7,7 ms   | 8,2 → 8,2 ms   |

Çizim çözünürlüğü 1,5 katta kaldı. 2 kat denendi: ekran kartı olmadan (yazılımla çizim) kare 597 ms’den 670–765 ms’ye çıktı. 1,5 katta yeni şehirlerle 598–600 ms. Görüntü farkı ancak büyütünce seçiliyor.
