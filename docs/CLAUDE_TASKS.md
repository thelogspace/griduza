# Griduza · Claude’a devir · 1.3.10 · Büyük Ağlar

Önce [güncel devir](README_AI.md) ve `git status -sb`. Canlı 1.3.0, başlangıç dalı develop. Öncelik 17–18’de anlaşılır bir ulaşım kararı. Önce yerelde bir harita yap, sonra diğerlerine geç. 17–24 tek bir bölge. Aşağıdaki kapsam öneridir, henüz oyunda yok. Her ara adımda yayın ve onay bekleme.

## A · Önce oynanabilir 17

- [ ] Codex’in yerel `tmp/strait.mjs` dosyasını `node tmp/strait.mjs` ile çalıştır. Dosya Git’te yoksa örnek şu. 15×15, x=7 su şeridinde y=3 ve 11 açık. Her sırada x=3 fabrika, x=11 şehir. İki üretim de 2. İlk 20 tur talepler 2 ve 1, sonraki 20 tur 1 ve 2. Normal hat 2 paket/tur. Deneyde bir hat sadece her dördüncü turda en çok 8 taşıyor. Gerçek tick ile üst hatta feribot 114/120, alt hatta 117/120, ikisi de sürekli 120/120. Geçişleri hazır veren bu sayısal örnek oyuncuya sunulacak harita değil.
- [ ] **17 · İlk sefer.** Oyuncu iki kıyıdan hangisine kesintisiz bağlantı ayıracağını seçsin. Öteki geçişi zamanlı feribot karşılasın. Örneğin tek köprü hakkı ve iki iskele. İki sürekli hat sınırsızca yapılabiliyorsa deneyi kazanmış sayma. Haritanın tamamını otomatik kurma. Mevcut hat çizimiyle yön seçilebilsin. Yeni ulaşım menüsü açma.
- [ ] Zamanlama toplam talebin yanında görünür bir fark doğursun. Başlangıçta rastgele kaçan birkaç paket tek fark olarak kalırsa ikinci dalgayı, depo konumunu veya geçiş yerini değiştir. Bir dalgada işe yarayan karar diğerinde yük oluştursun. İki çözüm de anlaşılır ve toparlanabilir olsun. Eşiği 96 yapıp önceki sonucu zorla ayırma.
- [ ] İskeleyi kıyı ve kara yolundan ayır. Seçim sırasında örneğin “4 turda bir · en çok 8 paket”, çalışırken “Sonraki sefer 2 tur sonra” ve doluluk. Rakamları gerçek kurallardan üret. Dolmasını bekleyen yükü tıkanıklık gibi gösterme. Hareket azaltmada sayılar ve kısa vurgu yeterli.
- [ ] Kredi bedelini, ilk seferi ve bağlanacak şehri onay öncesi göster. İptal ücretsiz. Bir dokunuş tek eylem. İskele dışındaki sudan ve çapraz köşe boşluklarından kestirme oluşmasın. Hat etiketi sürüklemeyi ele geçirmesin.
- [ ] Sefer sayacını simülasyon turuna bağla. Duraklatma, hız, kayıt, geri alma, ücret önizlemesi, tahmin ve gerçek teslimat aynı kuralla çalışsın. Boş sefer sahte kazanç üretmesin. Yeni bekleme kuyruğu yerine mümkünse mevcut çıkış stoğunu kullan. Kapasiteyi kayıt içinde geçici olarak sıfırlayan deney kodunu üretime kopyalama.
- [ ] 17’de iki ağ ve bir gecikmiş karar oyna. Maliyet, ilk kaçırılan teslimat, sonraki dalganın etkisi ve sonuç farkını yaz. Bağımsız oyuncu yoksa anlaşılabilirliği doğruladım deme. Deney fark yaratmazsa tarifeyi yerelde tut. Aynı coğrafyada tek köprü hakkı ile uzun kıyı hattını karşılaştıran sürümü kullan. Diğer işleri sürdür.

## B · Üçüncü bölgeyi dört çift halinde kur

- [ ] Her haritaya ayrı JSON ve kalıcı kimlik ver. `src/levels.js` içindeki `parts` sırasına üçüncü bölgeyi ekle. Yalnız hazır bölümleri göster. Yeni seviye numaralarını `ui.js` veya `inspection.js` içinde koşul olarak kullanma. GDD §16 ve şartname Ek A–B’nin ilgili maddelerine uy.
- [ ] **18 · Son vapur.** İkinci kıyı ilk seferden sonra büyüsün. Stok biriktirmek veya kıyıdaki sürekli hattı değiştirmek mümkün olsun. 17’nin iyi ağını aynen tekrar etmenin sonucunu ölç. Kaybeden oyuncu kaçırdığı seferi ve nedenini görebilsin.
- [ ] **19 · Dağ yolu.** Nefes bölümü. Tek dağ geçidi ve uzun açık çevre yolu. Geçidi erken kullanmak ileride başka şehrin yolunu uzatsın. Yeni düğme öğretme. Zirve ile açık yamaç küçük ekranda ayırt edilsin.
- [ ] **20 · Geçit hakkı.** İki vadide farklı zamanlarda büyüme. Kısa yolu yüksek hacimli hatta ayırmak ile ilk şehri hemen rahatlatmak yarışsın. Hat söküp yeniden kurmanın gerçek net bedelini göster.
- [ ] **21 · Ana damar.** Aynı koridorda bir yüksek hacimli hat ile iki bağımsız kolu karşılaştır. Mevcut hat genişletme ve merkez çıkışını kullan. Darboğazın hatta mı merkezde mi olduğu dokununca anlaşılmalı.
- [ ] **22 · Yük saati.** Kısa süreli yoğunluk kapasite yatırımını cazip kılsın. Diğer geçerli çözüm yükü erken dağıtsın. Birikme ve toparlanma görünsün. Durmadan yatırım gerektiren tek çözüm bırakma.
- [ ] **23 · Aktarma limanı.** Kıyıda kısa bir rahatlama, sonra iki şehre ayrılan yük. Liman ancak ayrı bir işlevi varsa yeni yapı olsun. Aksi halde mevcut merkezin kıyı görünümünü kullan. İç bölgeye giden hatla kıyı stoğu arasındaki kararı oynat.
- [ ] **24 · Boğaz.** Yeni kural yok. Önce geçiş, sonra yüksek hacim, sonunda kısa iki yönlü baskı. Ucuz ve hassas ağ ile daha pahalı güvenli ağı ayrı ayrı bitir. İlk bitişte “Üçüncü bölge tamamlandı”, tekrarında skor ve anlamlı sonraki eylem. 25 hazır olmadan ileri düğmesi yok.
- [ ] Harita sınırı mevcut doğrulamada 24 hücre. 22’den 24’e çıkmak zorunlu değil. Yol yapılabilir alan ve anlamlı rota sayısıyla büyüt. İlk çifte öğretim, sonraki üç çifte farklı coğrafya ve karar ver. Aynı düzeni döndürüp çoğaltma. Üretimi sıfıra indirme. Şehir, kıyı ve fabrika adları coğrafyayla uyumlu olsun.
- [ ] Araştırma merkezi için daha önce elenen iki kapasite eklentisini yineleme. Genel tren, araştırma ağacı, yeni para ve yeni bağımlılık ekleme. 25–32 sonraki paket.

## C · Eski oyuna dönüş ve kalite

- [ ] 16’yı önceden bitirmiş kayıt 17’yi yeniden oynatmadan açsın. 16’nın eski son bölüm varsayımlarını, 24 finalini, bölge puanlarını ve ana menü devam seçimini kontrol et. 1.3.0’da 11–16 yarım ağlar ve 05–08 yıldızları korunsun. Sonsuz Ağ ve Üç Mevsim’in kayıtlarına dokunma.
- [ ] Codex açık sekmeye tekrar dokununca seçilen bölümün kaybolmasını düzeltti. Bu davranışı ve dört bölgelik başlık desteğini koru. `region2.spec.js` içindeki son bölüm beklentisini 16 → 17 geçişiyle güncelle. Üç sekmenin 320 px’te taşmadığını, kilitli bölgeye gidip dönmeyi ve aynı sekmede kartın korunmasını kontrol et.
- [ ] 14’te hat silmeyi bulamayan oyuncuya seçili hat üzerinde mevcut sökme eylemini göster. Önce eksikliği doğrula. Rastgele denenmiş 71 ağın 30’unda kısa aramada çözüm bulunamadı. Bunu imkânsızlık kanıtı sayma. Somut bir çıkmaz bulursan düzelt. 16’da %93 hedefi ve ucuz ağın %94 sonucu ekranda tutarlı olsun. Eski yıldız sınırlarını değiştirme.
- [ ] Şehir talebi ve bina yoğunluğu tutarlı kalsın. Birlikte başlayan inşaatların yalnız görsel başlangıcını hafifçe kaydır. Yeni özellikte sesleri tekrarlı çalma. Ödül tek kez görünsün. Yeni düz metin duvarı ekleme.
- [ ] Sonsuz Ağ 17. hafta yerel deneyi kampanya 17 ile karışmasın. Eski v1/v2 koşular, haftada bir büyüme, ortak rekor ve 150 turluk kırmızı eşik değişmeyecek.

## D · Boyut ve teslim

- [ ] Başlangıç JS 712.468 / 720.000, gzip 228.382 / 250.000 bayt. Ham pay 7.532 bayt. 17 prototipinde ve son adayda ölç. Kod bütçesini kurtarmak için önce tekrar eden harita verilerini ve işlevleri araştır. Salt dosya bölmek paketi küçültmez. `inspection.js` içindeki `showPlans` 5.594, `supplyOf` 3.638 kaynak baytı. Bunlar derlenmiş tasarruf değil. Erişilebilir paneli ya da doğrulamayı kesme. Limit aşılıyorsa artışın kaynağını ölç, çalışan kapsamı ve kalan engeli devret. Sessiz limit artışı yok.
- [ ] Testleri iki noktada topla. 17’de normal tur, sefer turu, dolu hedef, kaydı yeniden açma ve karar farkı. Yayın adayında bölüm çözümlerini topluca çalıştır, her haritada dar görünüm, en yoğun haritada gerçek dokunma. Telefon bağlıysa yalnız HTML, APK yok. Yerel tarayıcı en fazla iki çalışan. Tam kontrolü yayın adayına sakla.
- [ ] Her bölüm için tek satır kanıt bırak. Kimlik, ayırt edici karar, maliyet, yıldız, alternatif ağ ve dar ekran bulgusu. Yeterli kapsam olmadan bölgeyi tamamlandı diye duyurma. Yerel deney, emülasyon, gerçek telefon ve bağımsız oyuncu ayrımını koru.
- [ ] Hazır pakette son beş sürüm notu, `pnpm check`, tek çevrimdışı HTML, develop kontrolü, aynı oyun commit’i ile main ve etiket, Pages ve eski kayıt doğrulaması. Canlıya çıkmadan sürüm yayımlandı yazma. AGENTS.md ve CLAUDE.md yerel değişikliklerini, özel belgeleri ve tmp dosyalarını gönderme.
- [ ] [Güncel devri](README_AI.md) ve gerekiyorsa [kod haritasını](MAP.md) güncelle. Eski kayıtları arşivle. Tek oyuncu sorusu bırak. Sıra Codex’e dönsün.

**Oyuncu sorusu** — İlk sürekli bağlantıyı hangi şehre ayırdın, bir sonraki seferde ne oldu?
