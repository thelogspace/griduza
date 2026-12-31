# Griduza 1.5.17 · Şehir Sözü

**Paket yayında, sıra Codex’te.** Sonuçlar [devir notunda](README_AI.md). Yeni paketi Codex hazırlar.

- Tamam: Şehir Sözü (24, 25, 32), haritadaki işaret ve tek gerekçe, sayaç tiki, oklar, akış kontrolü.
- Durduruldu: atölye. Avantaj görülmedi, HTML hazırlanmadı.
- Açık: 26’nın son aşaması gerçek telefonda (telefon bağlı değildi), ses dinlemesi.

Aşağısı paketin özgün metni.

1.5.16 temelinden yaklaşık üç saatlik tek paket. Önce oynanabilir değişiklik, sonra hedefli kontroller. Süreyi doldurmak için bekleme. Başarılı işleri tek sürümde yayımla. Yerel deneyleri ve kullanıcının AGENTS.md ile CLAUDE.md değişikliklerini dışarıda tut. Yeni bağımlılık, APK, sunucu, günlük takvim veya yeni para birimi ekleme. Sonraki sürümü otomatik başlatma.

**Oyuncu açısından başarı** — Aynı haritayı yeniden açtığımda farklı bir karar verebiliyorum. Hangi şehri koruduğumu, nerede paket eksildiğini ve neyi değiştirirsem toparlayabileceğimi haritada görüyorum. Özel hedefi kaçırırsam normal bölümüm devam ediyor.

## 0–15 dk · Oynayarak başla

- Yerelde varsa `tmp/Griduza-Iki-Metropol.html` dosyasını aç. 25’in mevcut motoruyla oluşturulan bu bağımsız denemede Tokyo’yu seç, Kawasaki hattını önce hemen, ikinci koşuda 48. turda taşı. Yokohama için tersini dene. Önceden çizilmiş hatlar ve otomatik taşıma yalnız karşılaştırma için. Bu arayüzü veya sabit rotaları oyuna kopyalama.
- [Mini Motorways’in değişen görevleri](https://dinopoloclub.com/2023/05/04/buckle-up-for-new-daily-challenges-with-the-extra-for-experts-update/) aynı ağda yeni karar kurmaya örnek. Griduza’da oyuncu hangi şehre öncelik vereceğini kendisi seçsin. Gerçek saate bağlı görev ve kaçırma baskısı yok.
- `src/review.js` içindeki isteğe bağlı hat hedeflerini, bölüm başlangıcı ve sonuç kartını incele. Var olan bileşenleri kullan. Etkin söz varken aynı yere ikinci yan hedef yığma. Eski hedefin geçmişini silme.
- JS sınırı 720.000 bayt, başlangıç 713.069. Önce ölç. Tekrarlanan sunum kodunu gerekirse sadeleştir. Sınırı yükseltme, sıkıştırma için okunurluğu bozma.

## 15–65 dk · Gerçek bir tekrar oynama kararı

1. Önce 25’te uygula. Bölümü daha önce geçmiş oyuncu başlangıç kartında kapalı bir “Şehir Sözü” satırını açabilsin. Normal başlatma aynı dokunuş sayısında kalsın. İlk oynayışta bu seçenek görünmesin.
2. Açılınca iki şehir ve vazgeçme seçeneği. Örnek kısa hedef “Tokyo’ya eksiksiz teslim et · En çok 68 kredi”. Seçim bir koşuya ait. İki şehri aynı anda seçtirme. Ek öğretici, yeni menü veya zorunlu onay yok.
3. Oyuncu her hattı kendi çizsin, istediğinde taşısın. Denemedeki 24 ve 48. turları tetikleyici olarak yazma. İsterse bambaşka bir rota kursun.
4. Başarı için normal bölüm geçilmeli, seçilen şehrin tüm etkin aşamalarındaki karşılanmamış talep toplamı sıfır olmalı ve `paid(s)` sınırı aşmamalı. Gerçek şehir kimliğini ve mevcut `s.tally` verisini kullan. Son aşamaya veya yalnız son on tura bakma. Henüz açılmamış şehirde talep uydurma.
5. Söz, yıldız ve ana hedef birbirinden bağımsız. Söz kaybı can götürmez, süreyi kesmez, ağı değiştirmez, bölümü açmaz. Fazla harcama sonradan satışla geri alınamaz. Geri al, tekrar dene, kaldığın yerden devam et ve bölüm değiştir durumlarını ayır. Yeniden başlatmada seçimi görünür biçimde koru veya tekrar sor. Eski kayıtta seçim yok. Geçersiz kimliği at. Yalnız seçimi sakla, sonucu tekrar hesapla. Ağ sürümlerini değiştirme.
6. Aynı işleyişi 24 ve 32’ye küçük bir veri tablosuyla taşı. Özel senaryo motoru kurma. Bölüm kilitleri, ana bütçe, yıldız eşiği, 02–03 kolaylığı ve 08’deki 150 kredi korunacak.

| Bölüm              | Seçenekler         | Söz sınırı | Birinci şehri koruyan ağ | İkinci şehri koruyan ağ    |
| ------------------ | ------------------ | ---------: | ------------------------ | -------------------------- |
| 24 · bosphorus     | Beşiktaş / Üsküdar |        106 | vapur doğu+ikinci · 0/4  | ikinci+depo · 13/0         |
| 25 · two-metros    | Tokyo / Yokohama   |         68 | taşı 48 · 0/16           | taşı 24 · 16/0             |
| 32 · grand-network | İstanbul / Bursa   |         96 | iki kez taşı · 0/25      | ikisine Gebze, kara · 14/0 |

Sayılar 1.5.16’daki başarılı ağlarda bu iki şehirde biriken eksikler. `tests/unit/region3.json` ve `region4.json` kayıtlarını kampanya testinin gerçek komutlarıyla çalıştır. Her çiftte doğru söz geçsin, karşı seçim kalsın. 25’te “geniş Yokohama + ek” iki şehri de eksiksiz besliyor ama 88 kredi. Bu, bütçe testidir. Bunlar olası çözümler, tek çözüm iddiası yok.

## 65–100 dk · Haritada sorunu ve etkisini göster

- Seçilen şehrin isim rozetinde küçük, biçimiyle ayrılan bir işaret kullan. Gece, küçültülmüş görünüm ve renk algısı farkları için kenarlığı belirgin olsun. İsimlerin ve simgelerin üzerinden hat çekilebilsin. Yeni işaret dokunmayı yakalamasın.
- İlk gerçek eksikte yalnız ilgili kapı ve işaret bir kez tepki versin. Harcama aşılmışsa bütçe simgesi tepki versin. Kalıcı durum sessiz kalsın. Sonraki teslimat doğru görünmeli, kaybedilmiş sözü canlandırmamalı. Şehre dokununca gerekiyorsa tek gerekçe göster. Boş yere sürekli alarm verme.
- Sonuçta mevcut yıldızların yanında tek satırla “Tokyo’ya sözünü tuttun”, “Tokyo’ya 3 paket eksik gitti” veya “Sınırı 4 kredi aştın” gibi doğru bir neden göster. Normal bölüm başarısızsa önce ana neden. İki hedefi kaçırınca iki ayrı pencere açma. Diğer şehri denemek için aynı karttan geri dönülebilsin.
- 01–08 ve Üç Mevsim’de sade sayaç kalsın. Paket hedefi dolduğunda henüz gereken istikrar sağlanmadıysa tamamlanan kısma tik koy, kalan ölçüyü ön plana al. Zaten açıksa tekrar bilgi ekleme. Süreli bölümlerin kasa kuralını taşımıyoruz.
- 1.5.15 kupa ve koli çizimlerini aynı anlamı taşıyan eski simgelerle tutarlı yap. İnce metin oklarının fontta eksik olduğu yerleri düzelt. Yeni ikon ailesi üretme. 320 px’de taşma, seçili şehirde yazı kesilmesi ve harita kayması olmasın.

## 100–125 dk · Üretimden kapıya kadar okunabilirlik

- 24’te vapurla karadan gelen paketleri, 25’te hattın değiştiği anı, 32’de iki yönlü şehir yükünü izle. Hattı taşıdıktan sonra eski çıkışta hayalet koli kalıyor mu, yeni çıkış anlaşılıyor mu? Önce görüntüyle doğrula. Yalnız gözlenen kusuru düzelt. Duraklatma ve hareket azaltmada 1.5.16 düzeltmelerini koru.
- Birden fazla şehir aynı anda tepki veriyorsa yalnız görsel başlangıçları 50–90 ms ayır. Mantıksal teslimatı, sayaçları ve ses zamanını kaydırma. Hareket azaltmada doğrudan son kare. Aynı turda on ayrı ödül yazısı çıkmasın.
- Gündüz 30 ile gece 12 ve 26’yı karşılaştır. Çimler, su, kenar boşlukları, arka plan, etiket ve geçişte ani parlama varsa kaynağında düzelt. Gerçek test telefonu boşsa 26’nın son aşamasını dikey ve yatay bitir. Kullanılıyorsa dokunma, benzetimi açıkça belirt.
- Ses tasarımı Codex’te. Yeni ses veya müzik ekleme. Varsa teslimat sesinin aynı anda yığıldığı örneği tur ve sahneyle kaydet. Dinlemediysen bunu devirde belirt.

## 125–153 dk · İkinci mekanik, yerel atölye deneyi

[Builderment](https://store.steampowered.com/app/2414110/) üretimle nakliyeyi bir araya getiriyor. Griduza’da bunun değeri iki kaynağı nerede buluşturacağına karar vermek. Önce yerelde dene. Ana oyuna menü, tarif sistemi, araştırma ağacı veya kayıt alanı ekleme.

1. İki aktif fabrikası olan üç mevcut harita seç. Bir dar geçit, bir uzun rota ve bir açık arazi kullan. Mevcut küçük merkez modeline yan yana iki giriş yuvası ver. Biri dolduğunda hangi kaynağın beklendiği şekilden anlaşılsın.
2. Birer farklı fabrikadan gelen iki gerçek paket birlikte yüklenirse tek seferlik kapasitede çift olarak taşınsın. Hedefte tam iki paket sayılsın. Tek kalan paket mevcut normal hatla tek gidebilsin. Girdi yokken çıktı yok. Birden çok atölyeden geçirerek çarpan üretilemesin. Kaynak takibi genel motor değişikliği istiyorsa yalnız doğrudan fabrika girişli tek yerel sahneyle sınırla.
3. Aynı krediyle doğrudan hat, depo ve atölyeyi karşılaştır. Atölyenin fiyatını mevcut merkeze göre bir kez belirle, harita bazında ayarlama. Tek kaynaktan gelen yoğun talepte depo güçlü kalmalı. Dar boğazda iki kaynağı birleştirmek farklı bir güzergâh seçtiriyor mu? Bekleyen, yolda olan, teslim edilen ve kaybolan paketlerin hesabını karşılaştır.
4. Yerel HTML’yi mümkünse `tmp/Griduza-Atolye.html` olarak bırak. En az bir anlamlı avantaj ve bir dezavantaj görülmediyse nedenini yazıp dur. Deneyi, test verisini veya kapalı kodunu yayımlama. Hazır değilse tamamlandı deme. Öncelik Şehir Sözü. Önceki tren ve sefer merkezi deneylerini tekrarlama.

## 153–180 dk · Son kontrol ve teslim

- Dokunulan işlerde kısa testler. Eski kayıttan açma, söz seçmeden tamamlama, sözlü koşuyu ortasında yükleme, şehir değiştirme, aşama geçişi, sonradan hat satma, normal yenilgi ve normal galibiyetle birlikte söz kaybı. Yalnız gerçek hataları düzelt. Haritalara göre hileli geçiş veya test için oyun kapısı ekleme.
- 320 × 640 dikey, 844 × 390 yatay ve masaüstünde seçim ve sonuç. Bir kez isim üzerinden kesintisiz hat çek. Klavye odağı ve ekran okuyucu adı olsun. Canlı bildirim her tur yenilenmesin. Telefonda insan gözlemini otomasyonla karıştırma.
- Kodu sade tut. Aynı amaçla yazılan yeni ve eski yardımcıları birleştir. Yerel prototip ana pakete girmeyecek. Boyut, kayıt veya ana oynanış bozulduysa ikincil süsü bırak, sınırı ve testi gevşetme.
- Tek yayın adayı, oyun içinde son beş sürüm. README_AI çalışma düzenini izle. Tam kontrolü yalnız adayda yap, develop yeşil olmadan main ve etiket yok. Süre yaklaşınca CI’ı erken başlat. Doğrulamayı yarıda kesme. Canlı ilk teslimatı ve eski kaydı doğrula.
- Devirde üç haritanın karşıt çözümlerini, oyuncunun yeni kararını, gerçekten düzelen görsel kusurları, deneyi ve henüz ölçülemeyenleri ayrı yaz. Kullanıcıya tek soru bırak — “Hangi şehrin neden eksik kaldığını haritadan anlayabildin mi?” Sıra Codex’e geçsin.
