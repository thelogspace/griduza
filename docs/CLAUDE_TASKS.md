# Griduza · Claude’a üç saatlik paket · 1.5.10

Canlı başlangıç 1.5.0 (`c437dc5`). Bu dosya önceki planların yerini alır. Kullanıcının yeni talebi 02–04’ü zorlaştırmak, ekrandaki yazı ve sayı yükünü azaltmak, rakiplerden ders almak ve Sakin Hafta kararını uygulamak. **Codex kararı: Sakin Hafta onaylandı.** Yalnız yeni Sonsuz Ağ oyunlarında. Eski 17. hafta genişleme deneyi bu onayın dışında.

**Teslim hedefi** oyuncu ilk bakışta hangi şehrin neden beklediğini görsün, çözümü kendi seçsin ve kararının etkisini haritada izlesin. İlk dört bölüm öğretim, sonraki haritalar ve Sonsuz Ağ aynı görsel dili kullansın. İnsandan tekrar onay bekleme. Kanıtlı eksikleri kendin düzelt. Bir işi bitirince diğerine geç. Gereksiz bekleme veya test kotası yok.

## Saat planı · 180 dakika

| Geçen süre | İş                          | Çıkış ölçütü                                |
| ---------- | --------------------------- | ------------------------------------------- |
| 0–6 dk     | Başlangıç ve eski kayıt     | Ölçüm sahnelerini kaydet                    |
| 6–28 dk    | Haritadan anlatım           | Ortak görsel dil ve kısa ipuçları           |
| 28–65 dk   | 02–04 yeniden tasarım       | Üç ayrı karar ve alternatif ağlar           |
| 65–88 dk   | Sakin Hafta                 | Yeni oyun ve eski kayıt ayrımı              |
| 88–113 dk  | Yatırımın etkisini göster   | Dokun, nedeni gör, yatırım yap, sonucu izle |
| 113–140 dk | Bölge senaryoları           | 12, 18, 30 ve 32’de oynanabilir değişim     |
| 140–150 dk | Mobil akış ve geri bildirim | Yoğun sahnede okunabilirlik                 |
| 150–180 dk | Doğrulama ve tek yayın      | 32 bölüm, kayıt, aday, rapor                |

Süreler iş bütçesidir. Hızlı bitirirsen kalan zamanı en zor kararları ve dokunmayı iyileştirmeye ayır. CI süresini garanti etme. Tam tarayıcı turu uzayacaksa adayı erken dondur, kontroller sürerken belgeleri hazırla. Üç saat dolduğunda doğrulanmamış adayı canlıya zorlama. Devam eden kontrol bağlantısını ve sonraki adımı bırak. Kesintide `tmp/uc-saat-1510/durum.md` dosyasına son güvenli noktayı yaz.

## A · 0–6 dk · Başlangıç

- [ ] `git status -sb`, [güncel devir](README_AI.md), [kod haritası](MAP.md), ilgili yerel GDD ve şartname başlıkları. AGENTS.md ve CLAUDE.md yerel değişikliklerini koru. Gece 1420 dosyasını yeniden uygulama.
- [ ] 1.5.0’da 02 ilk yol, 03 Mersin açılışı, 04 Konya büyümesi ve 28 liman sıkışması için öncesi görüntüsü al. İlk ekranda aynı anda kaç yönlendirme, sayı grubu ve yanıp sönen hedef olduğu, önizlemede kaç yeri okumak gerektiği kaydedilsin. Geliştirme sırasında aynı ekran ve aşamayı kıyasla.
- [ ] Eski sürümden 02–04’te yarım ağ, yıldızlı bitiriş, görülmemiş kayıp, 96/96 ve Sonsuz Ağ v1/v2 koşusu ile tekrarı için ayrı test kayıtları ayır. Kişisel kayıtları kullanma.
- [ ] JS 718.344 / 720.000, gzip 231.158 / 250.000 bayt. İlk iş tekrarlanan yardım metinleri ve aynı davranışı yapan panel dallarını ölç. Yeni kısa metinler eskilerin yerine geçsin. Yerel deneyden yalnız üretimde gereken parçayı taşı. Bütçe çok darsa iki seçeneği tart: kaynakta yinelenenleri birleştirme, üretim derlemesinde mevcut içerik verisinin daha kısa temsili. Ölçmeden altyapı yazma. Üçüncü taraf kütüphaneleri daha fazla kesme, yeni bağımlılık ve sessiz limit artışı yok.

## B · 6–28 dk · Önce göster, oyuncu takılınca açıkla

Aşağıdaki bağlantılar tasarım referansı. Rakipleri bu turda kurmak veya tekrar uzun araştırma yapmak gerekmiyor. Ekran veya varlık kopyalama. Her çıkarımı somut bir Griduza sahnesinde uygula.

| Referans                                                                                                               | Öğrenilen ilke                                                       | Griduza’daki karşılığı                                                                                |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [Mini Metro geliştirici notu](https://dinopoloclub.com/2018/12/15/singapore-and-tutorial-changes/)                     | Geliştirici anlaşılmayan noktalar için açıklamayı belirginleştirmiş. | Her şeyi silme. İlk hareketi tek kısa cümleyle açıkla, aynı bilgiyi ikinci yerde tekrarlama.          |
| [Mini Motorways geliştirici sayfası](https://dinopoloclub.com/press/mini-motorways/)                                   | Büyüyen şehrin yol ve yatırım ihtiyacı değişiyor.                    | Şehrin büyüyeceğini önce yapıda ve yaklaşan yükte göster. Sonuç haritada görülsün.                    |
| [Railbound geliştirici röportajı](https://gameworldobserver.com/2022/06/03/afterburn-railbound-making-of-interview)    | Oyuncu alanı hazırlıyor ve hareket başlayınca sonucunu görüyor.      | 02’de iki rotanın izini karşılaştır, 03’te darboğazı izle, 04’te yükün hangi kaynaktan çıktığını gör. |
| [Package Inc. mağaza sayfası ve yorumları](https://play.google.com/store/apps/details?id=com.infinitygames.packageinc) | Depolama ve yönlendirme her oyuncu için ilk anda açık olmayabilir.   | Yatırım kartında bedel ve etkisini birlikte göster. Ek açıklama yalnız ihtiyaç halinde açılsın.       |

- [ ] **Bilgi sırası.** Üstte tek hedef, ortada kararın verileceği harita, altta yalnız bir sonraki eylem veya seçili işlemin onayı. Açılışta başlık, aşama, yıldız maliyeti, talep değişimi, hedef açıklaması ve ipucu aynı anda konuşmasın. Bir bilgi için bir ana yer seç.
- [ ] **01.** Fabrika bir paket çıkarsın, bekleyen Edirne kısa ve farklı bir işaretle cevap versin. Mevcut sürükleme ipucu bir kez görünsün. İlk geçerli bağlantıdan sonra paketin vardığını ve hedefin arttığını aynı anda gör. Mecburi öğretici penceresi yok.
- [ ] **02–04.** Bir defada bir değişim vurgula. İleride açılacak şehir hafif siluet, ihtiyacı artan yapı yeni kat veya boş paket yeri, dolan merkezde biriken paket, yetersiz fabrikada boş çıkan hat. Aynı simge her haritada aynı anlama gelsin. Renk tek işaret olmasın. Hareket azaltmada sabit işaret kullan.
- [ ] **Kademeli yardım.** İlk görünüm sorunu tanımlar. Oyuncu yardım isterse veya aynı yanlış hamleyi tekrarlarsa ilgili şehri ya da hattı göster. Üçüncü düzeyde kısa eylem önerisi ver. Var olan ipucu, bekleme ve seçim durumunu kullan. Düşünen oyuncunun karşısına birkaç saniyede bir yeni cümle getirme. Aynı hatayı tekrarlamıyorsa doğru çözümü otomatik söyleme.
- [ ] **Sayıları sadeleştir.** Normal görünümde yapının adı ve gerektiğinde sıkışma işareti. Talep artarken “1→2” değerini yalnız ilgili yerde geçici göster. Sürekli bütün fabrika ve şehirlerin üstüne sayılar döşeme. Tam talep, gelen miktar, depo ve sonraki aşama bilgisi dokununca tek kartta erişilebilir olsun. Hedef, süre, kalan kredi ve işlem maliyeti karar anında okunur kalsın.
- [ ] **Türkçe.** Bir kısa durum ve bir eylem. Örnekler “Aydın yakında açılacak. Geçit kime kalsın?”, “Mersin bekliyor. Paketler merkezde birikiyor.”, “Konya büyüdü. Yük nerede takılıyor?” Yalnız gerçekle örtüşen cümleyi göster. Bir şehir açılmadıysa bekliyor deme. “Çıkışı boş bırak”, “şunu yükselt” ve kesin çözüm güzergâhını ilk cümlede verme.
- [ ] **Etkileşim.** Önizleme, fiyat, onay ve vazgeç tek odakta. Kazanç ve masrafı birbirinden ayır. Gereksiz yüzde ve kredi tekrarı kalksın. Yıldız maliyeti ilk bağlantıyı öğrenirken dikkat dağıtmasın. Hedef takip edilirse, kart açılırsa veya tekrar oynanırsa erişilebilir olsun. Ekranın okunabilirliğini 01, 03, 04, 12, 18, 28, 32 ve Sonsuz Ağ’da denetle.

## C · 28–65 dk · Erken kampanyaya gerçek kararlar

Kullanıcı 02–04’ün fazla kolay olduğunu belirtti ve zorluk revizyonuna izin verdi. Eski 66, 82, 108 kredi ilk kıyas değerleri. Önce **normal bitirişin** istediği kararı değiştir. Yıldız eşiğini kısmak, metni gizlemek veya beklemeyi uzatmak tek başına çözüm değildir. 01’i kolay tut. 05’e geçince belirgin gerileme oluşmasın.

- [ ] **02 Kısa Yol · Şimdi mi, sonra mı?** İzmir’e iki makul rota sun. İlk maliyetler aynı ya da birbirine yakın olsun. Geçidi işgal eden ilk hat, Manisa ve Aydın açıldığında gerçek bir dolambaç ya da yeniden yönlendirme gerektirsin. Aydın’ın geleceği önceden görülsün. İki rotayı aynı anda sayısal tabloyla açıklama. “Diğer yol” ile yalnız değişen parçayı vurgula. İlk seçim hatalıysa sökme ve net iade ile kurtarılabilsin. Önceden düşünerek ucuz bitiren ve sonradan bir karar değiştirerek kazanan ağın farkını ölç.
- [ ] **03 Çift Talep · Neden birikiyor?** Fabrikanın iki çıkışı ve merkez kapasitesi görünür olsun. Adana’dan sonra Mersin ve Hatay aynı kaynağı paylaşsın. Fabrikadan iki doğrudan çizgi çekip beklemek yetmesin. Bir çözüm merkezi doğru anda yükseltsin, diğer çözüm doğrudan ve aktarmalı yükü farklı paylaştırsın. Sonraki talebi ilk ekranda hazır çözüm olarak yazma. Üretim yetmezken yanlışlıkla çıkış yükseltmeyi önermediğini doğrula.
- [ ] **04 Sıkışan Ağ · Kaynağı değiştir.** Ankara, Konya ve Niğde’nin ilk ağı, Kayseri büyüdüğünde iki fabrikanın farklı üretim temposuyla sınansın. Yalnız en yakın fabrikayı seçmek ya da her merkezi yükseltmek otomatik çözüm olmasın. Bir tarafta boş stok, diğerinde birikme görünür hale gelsin. Sağlam ilk planla bitiren ve başta yanlış dağıtıp sonradan düzelten ağları oyna. Eski 102 ve 104 kredilik iki ağın yeni durumda neden çalıştığını ya da değiştiğini yaz.
- [ ] **Ölçüm.** Önce 1.5.0 ağlarını dene. 02 için 62 kredi, 03 için 78, 04 için 102 ve 104 başlangıç noktaları. Önceden otomatik en yakın strateji zaten bazen takılıyordu. Yalnız aynı takılmayı yeniden üretip “zorlaştı” deme. 01’in alışkanlığıyla art arda en görünür işlemleri seçen bir oyuncu artık nerede karar değiştiriyor? Her bölümde önce/sonra somut cevap ver.
- [ ] Her bölümde dört akış. Bilinçli ekonomik ağ, başka bir stratejiyle normal geçiş, ilk görünen kolay yol, yanlış ilk seçimden toparlanma. Komut kaydı, kritik hamle, en yüksek harcama `paid(s)`, bitiriş, yıldız ve en az bir gerçek dokunma sonucu. 04’te iki farklı ★★★ ağ korunması öncelikli. 02 ve 03’te en az bir ★★★ ve iki anlamlı geçiş. Kolay yolu sınırlandırırken tek hücreye veya milisaniyeye bağlı çözüm yaratma.
- [ ] Sorunu önce talep sırası, kaynak dağılımı, koridor veya yatırım bedelinden birini değiştirerek çöz. Birbirinin tekrarı iki aşamayı salt süre uzatmak için ekleme. Sınırlar gerekirse yalnız 02–04’te, yeni çözümlere göre ayarlanabilir. 05–08 yıldız kararları, 06 Samsun ve 08 için 150 kredi aynı kalır. Hedefler için alternatif geçişleri ve sonraki bölüm kilidini koru.
- [ ] **Kayıt uyumu.** Mevcut yıldız, en iyi sonuç, açılan bölüm, yarım ağ ve görülmemiş sonuç silinmeyecek. Öncelik eski ağı geçerli tutan değişiklikte. Eski koşuyla yeni verinin karıştığı, turların yanlış toplandığı veya sürüm artışıyla ağın silindiği aday yayımlanmaz. Güvenle korunamayan harita değişikliği yerine mevcut koordinatlarda stratejik bir alternatif uygula. Uyuşmayan adayı ayrı yerel HTML’de bırak.

## D · 65–88 dk · Sakin Hafta’yı oyuna al

- [ ] Karar kesin. `tmp/Griduza-Sakin-Hafta-3.html` üçüncü prototip, “üçüncü hafta” anlamına gelmez. Yerel `tmp/sakin-hafta` ve son prototipi incele. İlk uygulamayı 9. haftanın sonunda duyur, 10. hafta uygula, 11’de geri döndür. Başlangıç paketinde en fazla bir kez. Ayrı `tmp/Griduza-1.2-hafta.html` ve 17. hafta deneyi canlıya girmeyecek.
- [ ] Yalnız yeni oyunlarda harita sürümü v3. v1 ve v2’nin eski koşuları ile aynı harita tekrarlarında eski kurallar birebir kalsın. `makeEndless` içindeki `version === 2` büyüme koşuluna dikkat. V3, v2’nin 22. haftadan itibaren haftada bir büyümesini miras almalı. Tohum, açılış sırası ve normal üretim çizelgesini değiştirme.
- [ ] Mevcut normal çizelgeden bir haftalık ayrı bir talep değişikliği üret. Mevcut talebi en az iki olan, o hafta yeni büyümeyen bir şehir seç. Bir paket azalt. Uygun şehirde iki hat arasından biri geçici olarak boşa çıkabilmeli. Kaynak ya da kalan hattın kapasitesi yetmiyorsa “bu hattı taşı” deme. Uygun şehir yoksa haftayı normal bırak.
- [ ] Aynı tohumun tekrarında aynı koşul beklenir. Harita verisini oyuncunun geçici ağına göre yeniden üretme. Şehir ve hafta seçimi deterministik kalsın. Oyuncunun gerçek ağı yalnız fırsat işaretini ve hattı çıkarma önizlemesini belirlesin. Tohumda düşüş var ama oyuncu tek hat çekmişse talebi doğru göster, sahte fırsat sunma. 11. hafta normal çizelge geçerli. Yeniden yüklemede talebi ikinci kez azaltma veya geri ekleme.
- [ ] **Tek cümle, tek görsel.** Örneğin “Dubai bu hafta daha az paket istiyor. Gelecek hafta eski yoğunluğuna dönecek.” Yalnız mevcut veriye uyuyorsa kullan. Düşüşü şehirde küçük bir işaretle anlat. Üç haftalık tablo açılışta görünmesin. Ayrıntıya dokununca önce/şimdi/sonra ve hattı yeniden kurma maliyeti görülsün. Oyuncu serbestçe taşır veya korur. Zorunlu karar ekranı yok.
- [ ] Karşılaştırma için 8919 ve 1000. Önceki örneklerde Dubai hattını taşımak iyi, Tokyo hattını korumak iyi sonuç vermişti. 9–12. haftaları aynı başlangıç ve aynı tercihlerle karşılaştır. Dinamik seçim değişirse yeni şehir ve nedenini açıkla. Biri düşüşe uygun olmayan en az üç ek tohum. 9, 10, 11’de kaydet/aç, hafta denemesi, aynı harita tekrarı, 22 ve 30. hafta kontrolü. Ortak rekor ve 150 tur eşiği aynı. Kaydı veya tekrarı bozan adayı yayımlama. Sorun olursa teknik engeli ve ayrı çalışan HTML’i teslim et, yeniden kullanıcı kararı isteme.

## E · 88–113 dk · Yatırımın sonucunu haritada gör

Bu sürümün ayırt edici oyuncu deneyimi. GDD §16 ve önceki gece planındaki oynanış ile kullanım hedeflerini birlikte uygula. Yeni bir menü veya puan sistemi kurma. Önce inspection.js, review.js ve mevcut çizim yollarını kontrol et. Zaten çalışan parçaları birleştir.

- [ ] **İz sürme.** Bekleyen şehre dokununca gerçek akış yönünde onu besleyen hatları belirginleştir. Diğer hatlar okunur kalsın. İlk doğrulanmış darboğazı doğrudan yapıda işaretle. Birden çok kaynağı olan şehirde keyfî bir fabrikayı suçlama. Bağlantı yoksa hayalî rota çizme. Dokunma sona erince veya inşaya geçince vurguyu temizle.
- [ ] **Bedel ve karşılık.** Mevcut yükseltme kartında seçili işlemin fiyatı, kalan kredi ve doğrudan değişen özellik yan yana görünsün. Örneğin ek kapı çıkışı artırır, depo fazlayı saklar. Üretim yetersizse ek kapıyı çözüm diye öne çıkarma. İki olası yatırımda oyuncu aradaki farkı kart değiştirmeden görebilsin. Onaydan önce para veya simülasyon değişmesin.
- [ ] **Sonuç.** Onayla birlikte ek kapı gerçekten açılsın veya raflar belirginleşsin. Mevcut ölçüm penceresinde aynı talep sürüyorsa önceki ve sonraki gerçek teslimatı karşılaştır. Eksik kapanınca kuyruk azalsın, şehir canlansın. Kapanmadıysa başarı efekti verme. Talep değiştiyse veya eşzamanlı başka müdahale varsa yatırımın tek başına kazanç sağladığını yazma. Karşılaştırmayı mevcut kartta tut. Yeni kalıcı istatistik veya ikinci simülasyon kurma.
- [ ] **Akış.** Toplu açılışlarda aynı tip yapıları sabit sırayla yaklaşık 70 ms arayla canlandır, toplam gecikmeyi 300 ms ile sınırla. Ekonomiyi ve dokunmayı geciktirme. Gerçek gelirde tek kısa kredi hareketi kullan, ardışık kazançları birleştir. Azaltılmış harekette sabit durum göster. Geri al, yeniden başlat ve bölüm geçişinde eski efekt kalmasın.
- [ ] **Kabul.** 03’te yanlış yatırım, 12’de doğru yatırım ve 30’da kendiliğinden azalan talebi ayrı ayrı dene. Oyuncunun nereden nereye bakacağını önce/sonra görseliyle göster. Haritadan çizgi çekme, üzerine dokunma ve iptal etme aynı karede çakışmasın.

## F · 113–140 dk · Bölge başına yeni bir karar

Her sahnede önce mevcut başarılı ağı çalıştır. Aşağıdaki tercih zaten varsa aynı görevi metin değiştirerek tekrar sunma. Oyuncunun daha önce yapamadığı hamleyi veya göremediği sonucu gerçekleştir. Mevcut zaman çizelgesi, yapı ve rota araçlarını kullan. 12 ve 18’de birer işlevsel harita iyileştirmesi, 30 ve 32’de iki farklı baskı akışı teslim et.

- [ ] **12 · Gece Vardiyası.** Şanlıurfa ile Gaziantep artışlarını önce ayrı, sonra kısa süre birlikte hissettir. Merkezin doluluğu gece ışıklarında ayırt edilsin. İlk dalgadan sonra ikinciye hazırlanacak bir aralık bırak. Ek kapı ve bağımsız hatla iki geçişi karşılaştır. İki hamle aynı bedel ve sonuçtaysa çıkış yerini veya talep zamanını düzelt.
- [ ] **18 · Son Vapur.** Van kıyısında bekleyen yük ve son kalkışa yaklaşan vapur iskele üstünde anlaşılsın. Seferden hemen önce depo hazırlığı ile kesintisiz kıyı yolu farklı avantaj sağlasın. Kalkışı kaçırınca toparlanma fırsatı bırak. Kıyı yolu her koşulda üstünse kıyıdan dolaşmanın mesafesini düzenle. 17’de ilk kez öğrenilen vapur kuralını değiştirme.
- [ ] **30 · Çifte Yoğunluk.** Toronto ve Chicago’nun çakışan yoğunluğunu kısa bir hazırlık, ortak zirve ve farklı zamanlarda rahatlama şeklinde kur. İlk rahatlayan şehirden diğerine kapasite aktarmayı mümkün kıl. Önceden depolama ile son anda yeniden bağlamayı karşılaştır. Doğru anda müdahale eden oyuncu toparlanabilsin.
- [ ] **32 · Büyük Ağ.** Gebze’nin hangi şehre hizmet ettiğini haritada görünür kıl. Üç talep değişiminin sonuncusunda birinci kararı yeniden değerlendirecek zaman ver. Kalıcı güçlü omurga ile Gebze bağlantısını değiştirerek oynanan ağın ikisini de dene. Son teslimatta çalışan ağı kısa süre görünür bırak, ardından mevcut sonuç kartına geç. Dokunarak geçilebilir olsun. Ödül ve kayıt bir kez işlensin.
- [ ] **Bölge ritmi.** 08→09, 16→17 ve 24→25 geçişlerinde bir sonraki haritadaki yeni fırsatı harita üzerinde tek odakla göster. Yeni zorunlu pencere ekleme. 09, 17 ve 25’i dinlenme ve deneme alanı olarak koru. Geri dönen oyuncuya ilk öğretimi zorla tekrarlatma.
- [ ] **Kanıt.** Her değişen haritada eski ve yeni ağın maliyetini, hangi anda karar gerektiğini, başarısız hamleden dönüşü ve en az bir ★★★ çözümünü raporla. 12/18/30/32 yıldız eşiklerini koru. Eski ilerlemeyi, ek hedefleri, şehir kimliklerini ve kayıtları bozma. Çözümü testte doğrudan durum yazarak üretme. Çalışmayan senaryoda yalnız sorunlu veri değişikliğini geri al, doğrulanmış görsel gelişimi koru ve eksiği belirt.

**Süre yönetimi.** A–G uygulama hedefidir. Ara doğrulamaları değişen mekanikle sınırlı tut. 32 bölüm taramasına son harita verileri hazır olunca başla. Erken bitirirsen 16 ve 24 finallerinde aynı rotanın her dalgayı çözüp çözmediğini kontrol et, varsa en baskın kestirmeyi düzelt ve yeniden doğrula. Süre sıkışırsa önce bu iki ek işi ve dekoratif efektleri bırak. Test süresinden kesme. Raporda oynanış değişikliği, görünürlük düzeltmesi ve gerçekleşmeyen hedefleri ayrı göster.

## G · 140–150 dk · Görsel kalite ve kullanıcı sürtünmesi

- [ ] Oyuncuya önce sorun, sonra eylem, en son sonuç görünsün. Bir merkez dolduğunda yakınındaki gerçek yığılmayı ve çıkışı göster. Sebep fabrikadaysa merkezi suçlama. Başarılı yatırımın etkisi ilk gerçek teslimatta görünür olsun. Gelir yokken altın efekti üretme. Hareket ve sesi gereksiz tekrarlama.
- [ ] 320 × 568 ve 390 × 844’te etiket üzerinden sürükleme, ekrandan taşan fiyat, geri al, aynı anda büyüyen şehirler, yanlış onay, hızlı ikinci dokunuş, yatay ekran ve seçili bölümün yerinde kalması. Bulduğun hatayı uygula, aynı görüntüde tekrar bak. Gerçek telefon bağlıysa yalnız izole test HTML’i ile 02, 03, 04 ve 10. hafta. Telefon yoksa emülasyonu dürüstçe belirt.
- [ ] Görülmemiş kayıp kartının iki sekmede açılması, yeniden başlama, denemeden geri çıkış ve ödülün tek kez yazılması. 32’yi beş dokunuşla ilk açan oyuncu kampanyayı kazanmış sayılmaz. 96/96 ve son eksik harita finali korunur.
- [ ] Yer açmak için metinleri ve karşılaştırmaları sadeleştirirken doğru teşhisi, iptali, hedefi ve kritik bedeli saklama. Otomatik oyuncu ilk hamleyi biliyorsa onun hızını insanın oyunu anladığına kanıt gösterme.

## H · 150–180 dk · Kanıt ve tek yayın

- [ ] İlk kontrol 02–04 örnekleri, ikinci kontrol v3 geçişleri. Son adayda `pnpm check`, 32 bölüm tek kayıtta 96 yıldız, mevcut 1.5.0 kaydı ve internetsiz HTML. Her düzenlemede tam paketi tekrarlama. Yerel tarayıcı en çok iki çalışan. Kırmızı testi önce tek başına doğrula. Beklentileri yeni gerçek davranışa göre güncelle, başarısız işlevi testten çıkarma.
- [ ] Gerçek değişikliklere göre 1.5.10 notlarını yaz. Oyunda yalnız son beş sürüm. Develop yeşil olmadan main ve etiket yok. Aynı oyun commit’i, Pages doğrulaması, eski kayıt ve yeni Sakin Hafta kontrolü. Yerel test anahtarları, geçici araçlar, özel belgeler, AGENTS.md ve CLAUDE.md kullanıcı değişiklikleri Git dışında.
- [ ] `tmp/uc-saat-1510/SONUC.md` tek sayfalık özet. İlk satır oynanabilir sürüm ve bağlantı. 02, 03, 04 için eski/yeni karar, normal geçiş, ★★★ ücreti ve kurtarma yolu. Önce/sonra dört görüntü çifti, azalan yazı ve sayı örneği, iki Sakin Hafta kararı, kayıt kontrolü, JS ve gzip, gerçek cihaz ve açık sorunlar. Çalışan yerel HTML bırak.
- [ ] [Güncel devri](README_AI.md) yenile. Eski kayıtları arşivle. “Sakin Hafta kullanıcı kararı bekliyor” satırını geri ekleme. Sonraki kararı veriye dayandır. Sıra Codex’e dönsün.

**Tek oyuncu sorusu** — Mersin beklemeye başladığında sorunun nerede olduğunu nasıl anladın?
