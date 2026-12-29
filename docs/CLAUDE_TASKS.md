# Griduza · 0.7.10 → 0.8.0 · İnşaat ve yatırım

Sıra Claude’da. Önce `git status -sb` ve `docs/README_AI.md`. Kök develop üzerinden ilerle. Codex’in 0.7.0 sonrası düzeltmelerini ilk yayına dahil et. Kullanıcının yerel düzenlemelerini koru. Bu dosya tek etkin görev listesi. 0.2.4–0.2.25 listesi Git geçmişinde d61074e kaydında kapandı.

| Sürüm  | Oyuncunun yeni kararı                             | Durum |
| ------ | ------------------------------------------------- | ----- |
| 0.7.10 | Neyi, nereye kuracağım?                           | Açık  |
| 0.7.20 | Bugün stok mu ayırayım, dağıtımı mı büyüteyim?    | Açık  |
| 0.8.0  | Aynı bölgeyi başka bir yatırımla nasıl yönetirim? | Açık  |

## Teslim disiplini

- Üç aşamayı sırayla tamamla. Her yayında yalnız o satırı güncelle ve sıradakine geç. 0.8.0’da dur. Önce oyuncunun yapacağı yeni eylemi bitir. Metin, test, sayaç veya efekt tek başına sürüm sayılmaz.
- Test ve yayın yalnız tablodaki üç noktada. Ara çalışmaları yerelde birleştir. Tekrarlanan kontrolleri kaldır, zorunlu CI’ı koru. Görevleri tek tek raporlama. Bir engel varsa bağımsız işleri tamamla, açık kısmı devirde belirt.
- Canlı oyun tek HTML ve Pages. İlk JS 681.822 bayt. Sınırlar 700.000 ve gzip 250.000 bayt. Yalnız gerekli seçenekleri üret. Yeni bağımlılık, bina editörü, teknoloji ağacı, para birimi, hesap, sunucu veya APK yok.
- Mevcut 01–08 düzeni, yıldız sınırları, 08’de 150 kredi, mevcut fiyatlar, Sonsuz Ağ 30 hafta, v1/v2 büyüme ve kayıtlar korunur. 07’ye köprü ekleme. 09–11 ve tren bu pakette kampanyaya taşınmaz.
- Yeni depo ve araştırma kararlarını **aynı oynanabilir yerel HTML** içinde geliştir. Gerçek oyun komutlarını ve mevcut geometriyi kullan. İlk sürümden itibaren açılabilir olsun. Ana oyunun kaydını okuma veya değiştirme. Gerçek oyuncu kanıtı olmadan deneysel ekonomiyi ana kampanyaya bağlama. Canlı teslimler aşağıda ayrıca tanımlı.

## 0.7.10 · İnşa et, konumunu seç, maliyeti gör

**Canlı hedef** — 08’de iki merkezi, Sonsuz Ağ’da merkezi veya köprü kullanacak hattı doğrudan seçebiliyorum. Boş kareye yanlış dokunduğumda param gitmiyor.

- [ ] 01–07’de yalnız hat varsa düğme “Hat çiz” olarak kalsın. 08 ve Sonsuz Ağ’da “İnşa et” mevcut eylemleri açsın. Var olan çizme, boş kare ve binadan sürükleme kısayolları bir dokunuş daha gerektirmesin.
- [ ] İkonlu küçük seçim paneli oluştur. Hat, dağıtım merkezi ve geçiş hakkı bulunan yerde köprülü hat. Her seçenek için adı, en önemli işlevi ve gerçek bedeli veya hakkı göster. Köprü seçimi yol çizimine yönlendirsin. Boş zemine tek başına köprü satma.
- [ ] Seçilen merkezin yarı saydam modeli boş kareyi izlesin. Haritada parmak altını açmak için modeli gerektiğinde yukarı kaydır. Yerleştirmeden önce başka kareye dokunmak serbest. Yalnız onay gerçek işlem yapsın. Kapatma ve vazgeçme aynı hesap durumuna dönsün.
- [ ] Onay ve çarpı merkezin yanında, ekran kenarında yön değiştiren kısa kartta dursun. Yasal yerde “Kur · 50 kredi” veya “Kur · 1 hak”, altında kalan bakiye ya da hakkı göster. Değeri validateCommand ve mevcut kurallardan al. Ödeme yapmadan kasa animasyonu başlatma.
- [ ] Geçersiz konumda ilk geçerli taslağı koru. Yol, engel, gelecekte açılacak bina, hak veya para eksikliğini tek nedenle anlat. Engeli kısa bir dokunma tepkisiyle işaretle. Uygun olmayan karede eski geçerli konum yanlışlıkla onaylanmasın.
- [ ] Köprü seçilince birbirini kesen iki hattı göster. Ücretsiz alternatif yol mevcutsa gerçek yol uzunluğunu ve korunan hakkı kıyasla. Önizleme köprü harcamasın. Yalnız geçerli hattın onayı hakkı kullansın.
- [ ] 08’de A/B planı, iki taslak, giriş değiştirme ve gerçek kurulum aynı karttan çalışsın. İlk merkez kurulunca ikincinin güncel fiyatı ve alanı korunsun. 320 px genişlikte isim, onay, çarpı ve ilerideki şehrin etiketi birbirinin dokunma alanını çalmasın.
- [ ] İnşaatı gerçek onaydan sonra kısa temel, iskele ve açılan çatı aşamalarıyla canlandır. İnşa sırasında simülasyon beklemesin. Geri alınmış yapı sonradan ışıldamasın. Hareket azaltıldığında tamamlanmış görünüm doğrudan gelsin.
- [ ] **Yerel oynanabilir teslim** — `tmp/yapi-deneyi.html` içinde yeni “Aktarma deposu” seçilsin, boş kareye yerleşsin, gerçek bir giriş ve çıkış hattıyla paket alsın ve göndersin. Ayrı çatı, yükleme rampası, doluluğa göre görünen sandıklar kullan. Sadece düğme veya maket kabul edilmez.

**Kabul** — 08’de bir hakla merkez kur, ikinciyi iptal et. Sonsuz Ağ’da köprü hakkını koruyan rotayı seç. Yerel depoya ilk gerçek paket girsin, stoku ve kasayı doğrula.

## 0.7.20 · Depo, üretim ve dağıtım gerçekten ayrı kararlar

**Canlı hedef** — Sorunlu şehirden yola çıkarak önerilen müdahaleyi gerçek arazide kendim yerleştirip etkisini görebiliyorum.

- [ ] 08 ve Sonsuz Ağ’da yeterli hak veya kredi varsa şehir kartından “Yeni merkez dene” aç. Şehri hedef olarak tut. Oyuncu önce merkez karesini, sonra uygun fabrikayı seçsin. Mevcut tek ve çift taslak hesaplarını kullan. Otomatik en iyi çözümü kurma.
- [ ] Aynı kaynaktan direkt hatla merkezli yolu aynı başlangıç ve süre üzerinden kıyasla. Merkezin bedeli, giriş ve çıkış hatları, kalan çıkış ile sonraki şehir için açılan alanı göster. Direkt bağlantı mümkün değilse nedenini söyle. Bir alternatifin faydası yoksa bunu saklama.
- [ ] Mevcut 20 kredilik yükseltmenin gerçek stok ve dağıtım etkisini binada iki ayrı işaretle göster. Birleşik yükseltmeyi iki kere satma. Yalnızca bir şehir hattı dar ise önce genişletme veya ikinci kaynak seçeneğine götür.
- [ ] Üretim düşükse fabrikadan mevcut çıkışları takip edip diğer kaynağı denet. Darboğazı yanlış binaya yıkma. Üretim, sevk, stok ve şehirde tüketim ayrı ölçüler. Kaybeden komşu şehri göster. Her kare hareketinde simülasyon çalıştırma.
- [ ] Yeni merkezden sonra iki hat ayrı ayrı onaylansın. İlk ödeme sonrası ikinci hat olanaksızlaşırsa konumu veya kaynağı değiştirmeyi teklif et. İptal edilmiş taslak, bakiye, ödül ve geri alma kaydını değiştirmesin.
- [ ] **Yerel depo kuralı** — Başlangıç denemesi olarak tek giriş, tek çıkış, en çok 20 stok, turda en çok 4 sevk ve 30 kredi kullan. Dağıtım merkezinin iki çıkış avantajı korunsun. Mevcut hat kapasitesi, yol bedeli, yük rengi ve stok korunumu geçerli. Depo üretim yapmasın.
- [ ] **Yerel yatırım seçimi** — Aynı başlangıç bütçesinde bir merkeze ek raf veya ek yükleme kapısı kur. İlk denemede raf +8 stok, kapı +2 çıkış, her biri 12 kredi. Seçenekler aynı yerde birbirini dışlasın. Birini önizle, diğerine geç, onayla veya vazgeç. Ek kat ve açık kapı farklı siluetler olsun. Bunlar geçici deney sayılarıdır.
- [ ] Üretim için yalnız yerel denemede tek fabrikada ek vardiya seçeneğini karşılaştır. Önce ürün artışını gerçekten taşıyacak çıkış var mı göster. Her binaya kalıcı seviye sistemi ekleme. Artan üretim tek başına altın kazandırmaz.
- [ ] Üç kısa durum kur. Dalga öncesi boş kapasiteyi stoklamak, iki şehrin aynı anda artan talebine yetişmek, yetersiz üretimi fark etmek. İlkinde stoklanacak gerçek üretim fazlası olsun. İkincide iki çıkış gerekli olsun. Üçüncüde raf almak çözüm olmasın.
- [ ] Aynı başlangıçtan müdahalesiz ağla iki yatırımı kıyasla. Önce hazırlık, sonra yoğun dönem, ardından toparlanma. Gerçek teslimat, açık kalan tur ve son stok ölç. Satın alma anında bedava stok yaratma. Yalnız en yüksek toplamı yazıp açıkta kalan şehri gizleme.

**Kabul** — Canlı oyunda şehirden başlayan merkez planı ödemeden taşınır. Yerel oyunda farklı koşullarda farklı yatırım öne çıkar. Bir seçenek her durumda kazanıyorsa önce nedenini düzelt. Sonuç yoksa gerçek sayıları devirde bırak.

## 0.8.0 · Bölgesel ağ ve araştırma merkezi

**Canlı hedef** — Oyuncu sıfırdan kurduğu dağıtım ağını iş başında izler, talep değişmeden önce planını başka bir yerleşimle kıyaslar ve sonucunu görür.

- [ ] 08’deki iki merkez denemesinin kaynak ve hedef seçimini Sonsuz Ağ’da da kullanılabilir hale getir. Tek merkez hakkı varsa ikinci bina bedelini kurallardan ekle. İki merkez aynı kareyi, aynı köprüyü veya son fabrika çıkışını birlikte kullanamasın. Renk uyumsuzluğunda ikinci plan geçersiz sayılsın.
- [ ] Oyuncu aynı iki şehri iki merkez arasında değiştirerek ağın dağılımını karşılaştırsın. İki bağlantıyı kopyada sırayla kur. Her tasarım için toplam bedel, bugün teslim edilen paket ve diğer şehrin kaybını göster. Mevcut A/B davranışını genişlet, ikinci bir plan sistemi yazma.
- [ ] Sonraki hafta görünümünde yalnız açıklanmış talepleri kullan. Gelecek ödül bugünkü kredilere eklenmesin. 30. haftada ileri teklif yok. Gerçek oyundan kayıp haftası denemesine geçince taşınan taslaklar sıfırlansın. Denemede yapılan inşaat gerçek parayı veya rekoru değiştirmesin.
- [ ] Kurulan yapının ilk işe yaradığı anı görünür yap. Üretimde yükleme hareketi, merkezde yön değiştiren yük, şehirde teslimat ve yalnız gerçek gelirde kasaya akan altın. Aynı anda en güçlü tek tepki öne çıksın. Renk dışında biçim ve hareket yönü de anlam taşısın.
- [ ] 05 kıyısı, 06 vadisi, 08 yoğun kent silueti ve Sonsuz Ağ’ın iki yük türünde boş alan, dolu bina ve geçit uzaktan ayrışsın. Süs yolun üstünü veya ismi kapatmasın. Kamera ve yerleştirme çakışmalarını düzelt. Yeni doku paketi ekleme.
- [ ] **Yerel araştırma merkezi** — Aynı deney HTML’sinde tek kez kurulabilen küçük bir yapı yap. Haritada bir kare ve ilk denemede 20 kredi kullansın. Oyuncu o kareyi yol için boş bırakmak, doğrudan hat kurmak veya araştırma yapmak arasında seçim yapabilsin. Yerleştirme öncesi etkiyi açıkla.
- [ ] İki basit proje arasından yalnız biri seçilsin. “Yük paylaşımı” seçili merkezin çıkış önceliğini bekleme süresi yüksek şehre verir. “Stok desteği” seçili deponun sakladığı gerçek yükü oyuncunun seçtiği yoğun döneme ayırır. Üretim yaratma, stok çoğaltma veya iki kez sevk yok. Tek düğme ve bir hedef seçimi yeterli.
- [ ] Seçilen projeyi çatı işareti ve etkilenen bağlantı üstünde göster. Onay öncesi hedef veya proje değişebilir. Devreye alındıktan sonra etkisi gerçek yük akışında görülmeli. Teknoloji ağacı, gerçek zamanlı bekleme, puan veya ek para birimi ekleme.
- [ ] Deneyin üç kısa sahnesini doğrudan seçilebilir yap. Her birinde “Öteki yatırımı dene” aynı başlangıca dönsün. Boş geçit kıtken yeni bina kurmamak da iyi bir çözüm olabilsin. Her durumda kazanan tek bina ortaya çıkarsa kalıcılaştırma.
- [ ] `tmp/yapi-deneyi.html` çevrimdışı tek dosya olsun. Canlıyla aynı kontrolleri kullan. Deney ağını tarayıcıda ana kayda yazma. Kaynak ve ölçümleri ayrı yerel klasörde tut. Kullanıcıya hangi üç kararın denenmesi gerektiğini ve sonuçları kısa devret. 09–11 adaylarının üstüne yazma.

**Kabul** — Canlıda iki şehir için alternatif merkez yerleşimi oynanır. Yeni bina deneyinde oyuncu depoyu ve araştırma merkezini bizzat kurup bir projenin etkisini gerçek akışta görebilir. Oyuncu değerlendirmesi olmadan deneyi ana oyuna katma.

## Üç teslimde kontrol

1. Yalnız 0.7.10, 0.7.20 ve 0.8.0’da ilgili senaryoları mevcut testlere dahil et. Teslim başına bir tam `pnpm check`. Yerelde en fazla iki tarayıcı çalışanı. Hata çıkarsa nedenini düzelt ve gerekli kontrolü yinele. Testi geçmek için koşulu kaldırma.
2. Özellikle 320 px ekran, iki kez dokunma, iptal, tek adım geri alma, ödeme, eski v1/v2 kayıt, kayıp haftasından çıkış ve çevrimdışı WebGL çizimi. Yerel deney ile gerçek kayıt ayrımını aynı turda doğrula. Fiziksel telefon denenmediyse belirt.
3. Başarılı develop kontrolü, aynı commit ile main ve etiket, Pages sürümü, önceki kayıt. Kırmızı adayı yayımlama. Sürüm notlarında son beş gerçek yayın kalsın. Depoya yalnız ilgili kaynaklar girsin. Her başarılı teslimden sonra devam et.
4. Son devirde canlı bağlantı, yerel HTML yolu, en önemli üç karar, ölçülen sonuçlar ve açık riskler yeterli. Sonraki dönem 0.8.10 görsel kalite, 0.8.20 ses ve atmosfer. 0.9 öncesi kampanyaya alınacak adayları oyuncu geri bildirimine göre seç.
