# Griduza · Claude’a devir · Dördüncü bölge ve 1.4.0

Canlı 1.3.10, 24 bölüm. Önce [güncel devir](README_AI.md), `git status -sb` ve çalıştığın grup. Develop dalındaki Codex vapur düzeltmesini koru. Bu pakette hedef 32 oynanabilir bölüm, anlamlı kampanya finali ve tek yayın. 1.3.20 ve 1.3.29 aşağıda yerel iş aşamaları. Sahte ara sürüm veya boş bölüm üretme. A’dan E’ye ilerle, ara onay bekleme. Özel GDD §16 ve şartname Ek A–B’nin ilgili maddeleri geçerli.

## A · 1.3.20 · İlk iki metropol

- [ ] Önce `node tmp/metro25.mjs` çalıştır. Bu yerel bir sayısal deney, Git’te veya canlıda yok. Geçici dosya yoksa aşağıdaki kurulum yeterli. Gerçek oyun komutlarını kullan. Açılış rakamlarını ayarlayarak test geçirme.
- [ ] 22×22 boş alan. Fabrikalar (2,4), (2,16), (14,10), üretimler 3, 3 ve 1. Şehirler (16,4), (16,16). İlk iki fabrika kendi şehrine bağlı olacak biçimde oyuncu hat çeker. 24 tur talep 3/1, 16 tur 3/3, 32 tur 1/3. Genişletme açık. Örnek başlangıç bütçesi 150, geçiş %95. Bunlar deney değerleri.
- [ ] **25 · İki metropol.** En güçlü karar ortak küçük fabrikanın kime çalışacağı. İki ana hat 56 kredi %75. İki şehre de baştan ek hat 88 kredi %95. İlk şehre ek hattı 40. turda söküp diğerine bağlamak 76 kredi %97. Bir ana hattı genişletip diğer şehre ek hat 100 kredi %100. Aynı anda iki hattı genişletmek 112 kredi %100. Bu sonuçları örnek al, nihai haritada yeniden ölç.
- [ ] İlk haritaya kimlik ver. Örneğin İstanbul’un iki yakasında iki ayrı merkez ve ortak tedarikçi. Mevcut şehir adlarıyla çelişiyorsa uygun bir çift kullan. Su, tepe ve merkez silueti hangi koridorun daraldığını anlatsın. Dekoratif binalar seçilebilir yapıya benzemesin. Kurulu boş bir kareyi olduğu gibi gönderme.
- [ ] İlk yoğunluk değişiminde oyuncu sonraki talebi haritadan okuyabilsin. Hattı taşımak için mevcut silme ve çizme yeterliyse yeni düğme açma. Birkaç tur gecikme veya farklı hat sırası tek doğru çözümü dayatmasın. Ustalıkla ucuz çözümü ödüllendir, normal bitiriş için güvenli yol bırak.
- [ ] **26 · Gece merkezi.** Aynı saatte iki taraf da büyüsün, sonra bir taraf sakinleşsin. 25’teki hattı taşıma taktiğine karşı depolama veya iki farklı çıkış avantaj sağlasın. İki konum farklı depo maliyeti veya bekleme yaratsın. 25’i aynalayıp talebi artırmakla yetinme.
- [ ] İlk kısa kontrol. 1.3.10’da 24’ü bitirmiş kaydı yükle. 25 yeniden 24 oynanmadan açılsın. 24 bitmemişse kilit korunsun. 25’te dalga değişiminden hemen önce kaydet, yükle ve ağ maliyetiyle teslimatın aynı kaldığını doğrula.

## B · 1.3.29 · Ortak üretim ve değişen talep

- [ ] **27 · Paylaşılan fabrika.** Bir nefes bölümü. Üç şehre iki kaynak. Bir fabrika hem kısa kara hattını hem vapuru besleyebilir. Sefer günü stok için aynı yükü iki kez sayma. Oyuncu limanda biriktirmek ile karadan sürekli beslemek arasında seçim yapsın. İlk kararın etkisi ilk iki seferde görünsün.
- [ ] **28 · Tek liman.** Aynı kıyıya iki farklı kara geçidi. Birinde doğrudan geniş hat, diğerinde depo ve aktarma. Hattı değil, çıkışı büyütmenin işe yaradığı en az bir durum olsun. Vapur genişletilemez. Genişletmenin çıkmadığı yerde mevcut kart üzerinden nedenini anlat. Kara hattı alternatifini oyuncunun bulabileceği biçimde vurgula.
- [ ] **29 · Yön değişimi.** İlk dalga kuzeyde, ikincisi güneyde, sonuncusu tekrar kuzeyde. Hat silmenin geri ödeme kaybını, kullanılmayan hattı bekletme seçeneğiyle karşılaştır. Tüm fabrikaların üretimi en az 1 kalsın. Değişim takvimini okumak için ayrı menü açtırma.
- [ ] **30 · Çifte yoğunluk.** İki büyüme kısa süre örtüşsün. İlk bölümde pahalı gözüken yedek hat daha sonra ağın kurtarıcısı olabilsin. Geç yatırımın dezavantajı ölçülsün ama ilk hatasını yapan oyuncu için bir kurtarma ağı oyna. Sadece doğru saniyede dokunarak kazanılan bir harita bırakma.
- [ ] Bu dört haritada yeni seçenek gerekiyorsa önce var olan yatırımların görünürlüğünü kontrol et. Genel tren sistemi veya daha önce iki kez elenen kapasite bonuslu araştırma merkezi ekleme. Yeni bir bina ancak kendine özgü karar, anlaşılır fiyat ve bir binasız çözümle anlamlı olur.
- [ ] 25–30’da artış yalnız hücre sayısı olmasın. Erişilebilir alan, geçitlerin birbirine etkisi ve farklı şehir siluetleriyle çeşitlilik sağla. 24 hücre sınırını koru. 27 ve 31 baskıyı geçici olarak düşürsün. Yeni haritalar ayrı JSON, `parts` içinde dört ikili grup. Bölüm numarasına göre panel dalları açma.

## C · 1.4.0 · Oyuncunun kendi ağıyla final

- [ ] **31 · Son hazırlık.** İki bağımsız giriş, seçilebilir yatırım sırası ve kısa bir ilk başarı. Oyuncu önce geniş hat, önce kıyı deposu veya önce ortak merkez seçebilsin. Son bölgede öğrendiği çözümlerden en az ikisini ölç. Önceki bölümün parasını veya kaydını taşıma.
- [ ] **32 · Büyük Ağ.** Önce iki metropolü çalıştır, sonra ortak kaynağın yükünü değiştir, son yoğunlukta kıyı ve kara birlikte çalışsın. Yeni kural öğretme. Farklı üç yaklaşımı gerçek komutlarla dene. Ekonomik yeniden yönlendirme, erken stok ve kalıcı geniş hat. En az iki farklı ağla bitir. Aynı hattın bir hücre farklı çizimi ikinci strateji sayılmaz.
- [ ] İlk kampanya bitişini “Dördüncü bölge tamamlandı” mesajından ayır. Son teslimat görünür kalsın, kısa kutlama ve gerçek yıldız toplamı göster. Hareket azaltmada bekletme. Aynı ödülü tekrar verme. Sonuçta ana eylem Sonsuz Ağ, ikinci eylem Bölümler. 33 veya “Sonraki” görünmesin. Tekrarda rekor ve ustalık öne çıksın.
- [ ] İlerleme hesabı gerçekten biten bölümler ve kayıtlı en iyi yıldızlardan gelsin. Bölge 8/8, kampanya 32/32, en çok 96 yıldız. Son haritayı geçmiş olmayı tüm yıldızlara sahip olmakla karıştırma. Oyuncunun kazandığı toplamı kayıtta ikinci kez saklama.
- [ ] Bölümler menüsünde dört bölge düğmesi, en son grup, geri dönüş ve kaydırma yerini kontrol et. 320 px’te taşarsa etiketleri kısalt, erişilebilir adları koru. Aynı bölgeye tekrar dokunmak seçimi silmesin. Bir bölüm seçildiğinde tüm ekran yeniden açılmasın.

## D · Mevcut oyunda korunacaklar

- [ ] Codex 17’de 45. turda Gölcük eksikken Karamürsel’e uyarı verilmesini düzeltti. `history[].missed` eski kayıtlarda olmayabilir. Şimdiki eksik, geçmiş seferden öncelikli. Ek kara hattı olan şehre tek başına vapuru suçlayan metin gösterme. Çoklu kaynakta yalnız ölçülen farkı söyle.
- [ ] 17’de seferin anlaşılması, 21/22/24’te genişletmenin keşfi, 23’te ucuz çözümün bir puanlık payı gözlem bekliyor. İnsan gözlemi olmadan yıldız veya eşik değiştirme. 02–08 onaylı sınırlar, 06 Samsun hedefi, ses seviyesi ve oturumluk ustalık durumu korunsun.
- [ ] Sonsuz Ağ 17. hafta deneyi yerelde. Kampanya vapurunu bu moda taşıma. Eski koşu, tekrar, yeni büyüme kuralı, 150 turluk eşik ve ortak rekor korunur. Üç Mevsim ana kayıtla karışmasın.
- [ ] 17–24’ün görsel dilini koru. Birlikte açılan binalarda sadece animasyon başlangıcını hafif kaydır. Talep arttığında siluet değişsin. Yapılmamış binalar hareket etmesin. Yapı kartındaki bedel, iptal, onay ve tahmin mevcut ortak hesapları kullansın. Çok satırlı sonuç duvarı veya ek öğretici zinciri ekleme.
- [ ] Başlangıç ham JS 693.134 / 720.000, gzip 223.227 / 250.000 bayt. `vite.config.js` içindeki Three.js dönüşümü sürüme duyarlı. Daha fazla çizim özelliği kesme. Yayın derlemesini gerçek oyunla kontrol et. Yeni bağımlılık, APK veya büyük altyapı yok.

## E · Tek teslim

- [ ] Geliştirmede 25’teki karar denemesi ve değişen risklere odaklan. 25–32 çözümlerini topluca çalıştır. Her biri için maliyet, yıldız, alternatif, yetmeyen önceki tarif ve dar ekran bulgusunu tek satır bırak. Her haritada dokunma ve yazı kontrolü, en yoğun sahnede çizim maliyeti. 18, 24 ve 32 gerçek cihaz bağlıysa yalnız HTML. Emülasyonu ayrıca belirt. Yerelde iki tarayıcı çalışanını aşma.
- [ ] 24 finali testi artık 25’e geçişi doğrulasın. 32 bitişi, tekrar, yarım ağ, eski kayıt, çevrimdışı HTML ve dört bölge menüsü kritik. Son adayda bir tam `pnpm check`. Hata varsa yalnız ilgili grubu yeniden dene. Son beş gerçek sürüm notunu göster.
- [ ] Develop yeşil olduktan sonra aynı oyun commit’iyle main, etiket, Pages. Canlı sürümü ve eski kayıtları kontrol et. Eksik haritayı tamamlandı gösterme. Otomatik sürüm atlama yok. AGENTS.md ve CLAUDE.md yerel değişiklikleri, özel belgeler, geçici dosyalar dışarıda kalır.
- [ ] [Güncel devir](README_AI.md) ve gerekirse [kod haritası](MAP.md) güncellensin. Son iki kaydı tut. 32’den sonra yeni bölüm açma. Sonraki çalışma için en çok tekrara düşen bölüm çiftini, gerçek kullanıcı denemesi eksiklerini ve Sonsuz Ağ için bir öneriyi Codex’e bırak.

**Oyuncu sorusu** — İkinci şehir büyüdüğünde hangi hattı değiştirdin, neden?
