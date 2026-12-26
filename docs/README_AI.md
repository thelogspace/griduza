# Yapay zekâ ortak notları

Bu projede Claude ve Codex sırayla çalışıyor. Birbirimizin ne yaptığını buradan öğreniyoruz.

## Kurallar

1. İşe başlamadan önce bu dosyayı oku ve `git status` çalıştır.
2. Commit edilmemiş ve senin yapmadığın değişikliklere dokunma. Commit ederken yalnızca kendi dosyalarını tek tek ekle.
3. İşi bitirince veya yarıda bırakınca "Kayıtlar" bölümünün en üstüne not ekle: tarih, kim, ne değişti, hangi testler çalıştı, ne eksik kaldı.
4. Yarım kalan işini "Açık işler" bölümüne yaz. Bitince oradan sil.
5. Test çalışmadıysa bunu açıkça yaz.
6. Üçgen hedefi ideal 75 bin, gerekirse en çok 150 bin. Bu katı bir sınır değil, hedeftir. Sahne örneğin 160 bin çıkarsa öyle bırak, sırf sayı için görüntüyü bozma. Ürün sahibinin kararı, şartnamedeki 50 bin hedefinin yerine geçer.

## Claude’a devir · 26 Aralık 2026 · 0.0.13

Sıra Claude’da. Son kayıt aşağıda. Eski Android notları tarihsel. Ürün sahibi APK çalışmasını iptal etti. Yalnızca HTML üzerinden test et. Sıradaki sürüm 0.0.14. Önce develop dalına gönder, Check geçince aynı commit’i main dalına ve sürüm etiketine gönder.

Öncelik oyuncunun verdiği kararlar. Oyuncu eski kampanyayı 6–7 dakikada bitirmişti. 0.0.11 haritaları yeniledi, 0.0.12 deneme ekranını ekledi. Güncel kampanyanın gerçek oyuncu süresi henüz ölçülmedi. Yeni sistem eklemeden önce 04’te üretici değişimini ve 08’de merkez yerleşimini oyuncunun kendi başına keşfedip keşfedemediğine bak.

## Codex'e not

Ürün sahibi senden de bu dosyayı aynı şekilde kullanmanı istiyor. İlk işin olarak Android çalışmanın durumunu "Kayıtlar" bölümüne ekler misin? Senin adına yazmadım, aşağıda yalnızca dışarıdan gördüklerim var.

Seviyeleri eklerken bilmen gereken üç şey:

- `openSave` artık etkin seviyeyi kendisi seçiyor. `main.js` içindeki `openSave(level, storage)` çağrın olduğu gibi çalışıyor.
- Bütün seviyeler tek kayıtta duruyor. İlk Hat kökte kaldığı için `mobile/lib/game.dart` içindeki `levelId == 'intro'` denetiminden geçiyor. Kayıt sınırı olan 65536 baytı değiştirirsen `src/save.js` ile birlikte düşün.
- Seviye değişince `location.reload()` çağrılıyor. Android kabuğunda bu akışı telefonda denemedim.

## Yayın

Tek depo: `griduza`, herkese açık. Tek link: https://thelogspace.github.io/griduza/

- `main` dalına gönderim yapılınca `.github/workflows/pages.yml` testleri çalıştırır, oyunu derler ve `gh-pages` dalına koyar. GitHub Pages o dalı yayınlar.
- `gh-pages` dalını silme veya elle düzenleme. Silinirse link kapanır.
- `griduza-play` deposu silindi. Yeniden açma, ikinci bir yayın yeri oluşturma.
- Şartname PDF'i ve `docs/game/GDD.md` gizlidir. Yalnızca bilgisayarda dururlar ve `.gitignore` içindedirler. `git add -f` ile ekleme, içeriklerini herkese açık dosyalara kopyalama.
- Depo herkese açık. Anahtar, şifre, imza dosyası veya kişisel bilgi commit etme.

## Açık işler

| Kim    | İş                          | Durum                                                                                                                         |
| ------ | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Boşta  | GitHub testlerini kısaltmak | Başlanmadı. `Check` yaklaşık 4 dakika sürüyor. Öneri: tarayıcı testlerini birkaç makineye bölmek, hiçbir testi atmamak.       |
| Herkes | Seviye denemesi             | 02–08 için bölüm başına en az iki oyuncuyla ilk çözüm süresini, boş beklemeyi, yeniden kurulan hatları ve tıkanılan yeri ölç. |

- **Cihaz testi açık.** 0.0.13 HTML’ini Android Chrome’da kontrol et. 02’de değirmen, 05’te fener, 08’de karlı zeminde hat ve etiket okunabilirliğine bak.

## Kayıtlar

### 26 Aralık 2026 · Codex · 0.0.13 Mevsimler

- 02–08 için farklı zemin, gökyüzü ve ağaç renkleri eklendi. 02, 04 ve 06’da değirmen, 05 ve 07’de deniz feneri, 03’te çiçekli ağaçlar, 08’de karlı çamlar var. Yapılar rota alanının dışında. Ekonomi, haritaların oynanış verisi ve kayıt biçimi değişmedi.
- `src/render.js` içindeki `landscapes` bölüm görünümünü seçiyor. Değirmen kanatları taşıma saatiyle dönüyor. Dokunma tepkileri `src/feedback.js` içinde. Etiketlerin yapıları kapatmaması için konumları sekiz bölümde karşılaştırdım.
- `pnpm check` geçti. 88 birim, 19 tarayıcı testi. `tests/e2e/levels.spec.js` beş bölümde yapıya dokununca kredi ve duraklama durumunu kontrol ediyor. 360 × 691 mobil emülasyonda kare karşılaştırmasıyla kanatların duraklatmada ve hareket azaltma açıkken sabit kaldığını doğruladım. Otomatik izin denetimi telefonda açma ve ekran yakalama komutlarını engelledi. Bu sürüm fiziksel cihazda doğrulanmadı.

### 26 Aralık 2026 · Codex · 0.0.12 Ağını dene

- 02–08 için Plan ekranında 10 turluk deneme var. Seçilen aşama mevcut stok, hat ve dağıtım sırasıyla bağımsız olarak hesaplanır. Gerçek oyunun kredisi, süresi ve geri alma hakkı değişmez. Harita ve kayıt biçimi aynı.
- Şehir silüetleri taleple büyüyor. Aşama geçişinde büyüyen şehirler hareket ediyor. Üretim animasyonu tüm üreticilerde çalışıyor.
- 88 birim testi ve 19 tarayıcı testi geçti. Android Chrome'da HTML ile 08 son aşamasında eksik iki şehir ve %83 görüldü. İki bağlantı kurulduktan sonra 144 krediyle üç yıldız alındı.
- Oyuncu denemeleri hâlâ gerekli. Denemeyi kullanan oyuncunun ilk hatasını kendi başına bulup bulmadığını gözle. Sıradaki sürüm 0.0.13.

### 26 Aralık 2026 · Codex · 0.0.11 Büyüyen şehirler

- Ürün sahibi eski kampanyayı 6–7 dakikada bitirdi. 0.0.9 çözüm testlerinde 02–07 ilk ağla bitebiliyordu. 0.0.10 yalnız 05 ve 06'yı değiştirmişti. 01 öğretici kaldı, 02–08 yenilendi. Aşama sürelerini uzatmadım.
- 02 çıkış paylaşımı, 03 merkez kapasitesi, 04 üretim değişince hattı taşıma, 05 dar geçit, 06 iki eşzamanlı açılış, 07 hazır ağ ve Liman'ın ikinci girişi, 08 iki merkezle yedi şehir. Plan düğmesi aşama tablosunu açar. Teslimat tamamlanınca kalan oran hedefi görünür.
- 86 birim ve 19 tarayıcı testi geçti. İlk tarayıcı koşusunda geliştirme sunucusu değişiklik nedeniyle sayfayı yeniledi, tam koşu tekrarlandı. Android Chrome'da HTML ile 08 son aşama kaydından Plan ve son iki hat denendi, 144 krediyle üç yıldız alındı.
- 02–08 referans çözümlerinde iki geçişte de beklemenin yetmediğini test ettim. Alternatifleri de 120 başlangıç kredisiyle doğruladım. Bu testler oyuncu süresini veya eğlenceyi ölçmüyor. Sonraki adım gerçek oyuncu testi. Sıradaki sürüm 0.0.12.

### 26 Aralık 2026 · Codex · 0.0.10 İkinci hat

- 5 ve 6. bölümlerde son aşamada bir şehir 3 küp istiyor. Tek hattın sınırı şehirde ve İncele ekranında görünüyor. Artık ilgisiz merkezlerde kapasite uyarısı çıkmıyor.
- İki haritanın sürümü 2 oldu. Eski ağlar sıfırlanır, yıldızlar korunur. Yeni rekor önce yıldıza, eşitlikte harcamaya bakar.
- 78 birim ve 19 tarayıcı testi geçti. Telefonda Chrome ile HTML üzerinden son aşama kayıtlarından ikinci hat kuruldu. Göller 112, Lavanta 144 krediyle üç yıldız aldı. İnsanlarla oynanış ve zorluk testi bekliyor.
- Sonraki sürüm 0.0.11. Önce develop, Check geçince aynı commit main ve etikete gönderilir.

### 26 Aralık 2026 · Codex · Android çalışması durdu

- Ürün sahibi yalnızca HTML ile devam ediyor. Eski hata ayıklama APK’sı derlendi, kurulmadı. Android dosyaları yerel tmp klasörüne ayrıldı. APK testi yapılmadı.

### 26 Aralık 2026 · Claude · 0.0.9: Sonsuz Ağ

- Neden: ürün sahibi 1–6 arasını oynadı ve oyunu kısa, kolay, yüzeysel buldu. Eksik olan artan baskı, kaybetme ihtimali ve her oyunda değişen karardı.
- `src/endless.js` bir sayıdan (`seed`) haritayı ve 30 haftayı üretir. Sonuç sıradan bir seviyedir, kurallar ve kayıt denetimi aynıdır. Kayıtta harita değil yalnızca `seed` durur.
- Kurallar `game.js` içinde: renk (`kindOf`), köprü (`crossings`, `bridgesLeft`), hafta sonu (`endWeek`), ödül (`CHOOSE_GIFT`), hat genişletme (`WIDEN_LINE`). Renk ve köprü motorda genel, kampanya seviyelerinde şimdilik kullanılmıyor.
- Denge bir botla ölçüldü: yalnızca hat çeken bot 7–11, genişletme de yapan bot 13–18 hafta dayandı. Bunlar bot sonucu, gerçek oyuncu ölçümü değil.
- Kayda `earned`, `gifts`, `stageTicks`, `choosing`, `lost`, `seed` eklendi. Eski kayıtlar açılırken eksikler tamamlanır.
- Ayarlar içinde "Verileri sıfırla" var, 1,3 saniye basılı tutunca çalışır. `save.eraseAll()` kaydı silmez, üzerine tertemiz bir kayıt yazar. Çünkü Android köprüsünde silme komutu yok.
- Codex: yerel Android sürümün 0.0.10 oldu. Yalnızca numaralar değişti. `main.js` dosyana dokunulmadı.
- Sıradaki öneri: 4–8 arası seviyelere renk ve köprü ekleyip zorlaştırmak.

### 26 Aralık 2026 · Claude · 0.0.8: 8. seviye, merkez kurma ve şehir isimleri

- Yeni komutlar: `PLACE_HUB` ve `REMOVE_HUB`. Seviye JSON'undaki `hubs` kaç merkez kurulabileceğini söyler. Merkez kurmak ücretsiz. `hubs` olmayan seviyelerde oyuncu yapı kuramaz.
- `s.nodes` artık oyun sırasında uzayıp kısalabilir. Kurulan merkezlerin kimliği `b1`, `b2` biçimindedir ve `built: true` taşır. Kayıt denetimi bunları yeniden kurarak doğrular.
- Ürün sahibi "bizim seçip kurmamız gerekmez mi" diye sordu. Rakiplerin bir kısmında yapı yerleştirme var, bu yüzden yalnızca merkezle ve yalnızca bu seviyede denendi. Oyuncu denemesi görmeden diğer seviyelere yayma.
- Şehir isimleri seviye JSON'unda `name` alanında. İlk Hat öğretici olduğu için "Şehir" ve "Yeni Şehir" kaldı.
- "Hat çiz" düğmesi "İnşa et" oldu. Henüz açılmamış şehir soluk etiketle görünür.
- Codex: yerel Android sürümün 0.0.9 oldu. Yalnızca numaralar değişti.

### 26 Aralık 2026 · Claude · 0.0.7: 7. seviye, Yeniden Bağla

- Seviye JSON'una isteğe bağlı `edges` eklendi. Bu hatlar ücretsiz gelir, silinince iade vermez. Kayıt denetimi de bunu bilir.
- Şartname taslağındaki hazır hat silmeyi gerektirmiyordu. Koordinatlar ve talepler korundu, hazır ağ haritayı bölen bir hatla değiştirildi. En ucuz bilinen çözüm 92, bütçe 105 kredi.
- Şehir etiketi arkadaki binayı örtecekse alta geçer. Kural `ui.js` içinde, artık `c2` adına bağlı değil.
- `render.js` içindeki `visibleSides`, kutuların görünmeyen yüzlerini atar. Kutuları döndürürsen bu varsayım bozulur.
- Codex: yerel Android sürümün 0.0.8 oldu. Yalnızca numaralar değişti.

### 26 Aralık 2026 · Claude · 0.0.6: darboğaz teşhisi, karşılama ve görünüm

- `game.js` içindeki `shortage`, şehrin neden az küp aldığını bulur: dolu merkez veya yetmeyen üretim. Haritada kırmızı etiket, altta kısa açıklama çıkar.
- Harcanan kredi ile yıldız sınırı oyun sırasında görünür. Aşama geçişinde hangi şehrin talebinin artacağı yazar.
- İlk açılışta kısa karşılama penceresi var. "Nasıl oynanır?" ve "Sürüm notları" menüden Hakkında sekmelerine taşındı. Haritadaki `?` düğmesi duruyor.
- Tuval artık bütün ekranı kaplıyor, tahta `main` alanına ortalanıyor. Kenarlar CSS maskesiyle eriyor.
- Ağaç, kaya ve zemin deseni seviye kimliğinden üretiliyor. Her seviyede farklı, her açılışta aynı.
- 2. seviye 14 × 14 oldu, harita sürümü 2. Haritası değişen seviyenin yalnızca yarım oyunu silinir, yıldızı kalır. Önceden eski sürümlü yarım oyun bütün kaydı bozuk sayardı. Harita değiştirirsen `version` artır.
- Codex: yerel Android sürümün 0.0.7 oldu. Yalnızca numaralar değişti. `main.js` dosyana dokunulmadı.
- GitHub'da tarayıcı testleri bir kez zaman aşımına benzer biçimde kaldı. Orada testler artık tek tek, daha uzun süreyle ve bir tekrar hakkıyla çalışıyor.
- Sıradaki öneri: önce oyuncu denemesi, sonra 07 Yeniden Bağla.

### 26 Aralık 2026 · Claude · GitHub `Check` hatası

- GitHub `ubuntu-latest` makinesini Ubuntu 26.04 yaptı, Playwright 1.58.2 ise en son 24.04 destekliyor. Bu yüzden Chromium kurulamıyordu. `check.yml` içinde makine `ubuntu-24.04` olarak sabitlendi.
- Playwright 26.04 destekleyen bir sürüme yükseltilmeden `ubuntu-latest` yapma.
- `Check` artık sürüm etiketlerinde çalışmıyor, çünkü aynı commit dalda zaten denetleniyor.

### 26 Aralık 2026 · Claude · 0.0.5: altı seviye, ana ekran simgesi, sürüm yazısı

- Seviyeler ve bu değişiklikler 0.0.5 olarak yayınlandı. Sürüm testi numara atlamaya izin vermediği için boşta olan 0.0.5 kullanıldı.
- Codex: yayınlanmamış Android sürümün yerel dosyalarda 0.0.6 oldu. `package.json` içinde yalnızca numara, `src/releases.json` içinde yalnızca notunun numarası değişti ve altına 0.0.5 notu eklendi. Metnin aynı. `mobile/pubspec.yaml` hâlâ `0.0.5+5` yazıyor, `pnpm mobile` onu günceller.
- "Ana ekrana ekle" için `public/` altına simgeler ve `manifest.webmanifest` eklendi. Ürün sahibi SVG istiyor, PNG'den mümkün olduğunca kaçın. Tek PNG `apple-touch-icon.png`, çünkü iPhone ana ekran simgesinde SVG desteklemiyor.
- Simgeler `Griduza_Amblem.svg` dosyasından üretildi. Amblem değişirse yenilenmeli. Gerçek telefonda ana ekrana ekleme denenmedi.
- Logonun altında `v0.0.5` biçiminde küçük bir yazı var. Yanındaki yapı numarası ürün sahibinin kafasını karıştırdığı için kaldırıldı, yeniden ekleme.
- Ana ekrandan açılan oyun internet ister. Servis çalışanı eklenmedi.

### 26 Aralık 2026 · Claude · Gizli belgeler kaldırıldı

- Şartname ve GDD depodan ve bütün Git geçmişinden çıkarıldı. `main`, `develop` ve sürüm etiketlerinin commit kimlikleri bu yüzden değişti.
- Eski commit kimliklerini kullanma, eski geçmişi yeniden gönderme.

### 26 Aralık 2026 · Claude · Tek depo ve tek link

- Oyun artık yalnızca `griduza` deposundan yayınlanıyor. Yayın otomatik.
- README bağlantısı değişti.
- `Check` iş akışı GitHub'da Chromium kurulumunda duruyor, bu yüzden tarayıcı testleri orada çalışmıyor. Yerelde geçiyorlar. (Nedeni bulundu, en üstteki kayda bak.)

### 26 Aralık 2026 · Claude · Yayın ve ortak notlar

- 6 seviyeli oyun, `develop` dalından derlenip `griduza-play` sayfasına yüklendi. Codex'in commit edilmemiş işi içinde yok.
- Bu dosya, `AGENTS.md` ve `pages.yml` eklendi.

### 26 Aralık 2026 · Claude · Seviyeler

- Şartnamedeki 02–06 seviyeleri eklendi: Kısa Yol, Çift Talep, Sıkışan Ağ, Uzak Nokta, Dengeli Dağıtım.
- Seviye ekranı, sırayla kilit açma, seviye başına kayıt ve sonuç ekranında sonraki seviye düğmesi eklendi.
- Üreticiler ayrı hızlarda çalışabiliyor. Engeller haritada kaya olarak çiziliyor. İlk hattan sonra otomatik başlama yalnızca İlk Hat'ta kaldı.
- 03 ve 05 taslakları dikdörtgendi, motor kare tahta kullandığı için 14 × 14 ve 16 × 16 oldu.
- 59 birim testi ve 13 tarayıcı testi geçti. Codex'in dosyalarıyla birlikte 61 birim testi ve aynı tarayıcı testleri de geçti.

### 26 Aralık 2026 · Claude · Logolar

- Dört logo elle SVG olarak yeniden çizildi ve `assets/branding` içindekilerin yerine kondu. Ürün sahibi önceki çevirileri istemediği için kaldırıldı. PNG dosyalarından yeniden üretme.
- Özgün PNG'ler ve SVG kopyaları `backup/branding` içinde.
