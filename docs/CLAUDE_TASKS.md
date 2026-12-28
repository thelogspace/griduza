# Claude · 0.1.9 tamamlandı · Sonsuz Ağ’da bir hafta daha

Oyuncu bekleyen şehri fark etsin, doğru hattı bulsun, harcadığı kredinin sonucunu görsün. Bu paketin önceliği 1–4. Aynı oynanabilir ağda geliştir. 5–8 için aynı akışı sürdür. Yeni bina, para birimi, zorluk katsayısı veya kayıt alanı ekleme. Mevcut panel ve harita işaretlerini kullan. Her hedef altında bir cümle sonuç yeter.

## Önce şehirdeki sorunu çöz

- [x] **1 · İlk bakışta yön bul.** Sonsuz Ağ’da ilk ihtiyaç anında şehre dokununca onu besleyebilecek aynı türdeki kaynağı ve şehri birlikte vurgula. Yalnız renge dayanmayan ortak paket işareti kullan. Uygun fabrika çıkışı yoksa geçersiz hat önerme. Gelecek bina ile çalışan binayı ad, siluet ve hareket bakımından ayır. Yeni eğitim penceresi açma.
      **Sonuç:** İlk ihtiyaçta şehir ve besleyebilecek fabrika aynı büyük küp veya topla işaretleniyor. Şehre dokununca geçerli en uygun yol, bedeli ve “Hat kur” geliyor. Boş çıkış yoksa hat önerilmiyor. Kapalı bina düz karede soluk adla, hareketsiz duruyor.
- [x] **2 · Bekleyen şehirden soruna git.** Mevcut bekleme göstergesine dokununca son turlarda gelen paket ve talep aynı birimde görünsün. Bağlantı yoksa çizime, yetersiz hat varsa o hattın incelemesine geç. Nedeni belli değilse yalnız gözlenen açığı yaz. endWeek içinde bekleme tam veya kısmi açlıkta farklı hızlanıyor ve toparlanınca düşüyor. Tahmini süreyi kesin geri sayım gibi sunma.
      **Sonuç:** Panelde “Son 10 turda 20 paket geldi, 30 paket istedi” yazıyor. Hat yoksa çizime, dar hat varsa o hatta geçiliyor. Süre “≈50 sn” diye yuvarlanıyor, bekleme düşerken etiket yeşile dönüyor.
- [x] **3 · Genişletmenin değerini göster.** inspectLine içinde WIDEN_LINE ücretinin yanında kapasite değişimini ve gerçek teslimat farkını ayır. Mevcut kısa simülasyonu kopya üzerinde kullanabiliyorsan aynı başlangıçtan genişletmeli ve genişletmesiz karşılaştır. Hafta seçimi veya kayıp anında dur. Yeni simülasyon yazma. Üretim sınırlıysa yatırımın teslimatı artıracağı sözünü verme. Yeni hesap yalnız panel açılınca çalışsın.
      **Sonuç:** Kapasite ile teslimat farkı ayrı satırda. Deneme iki kopyada yan yana 30 tur sürüyor, son 10 tur sayılıyor, hafta sonunda veya kayıpta duruyor. Üretim yetmiyorsa bunu yazıyor ve genişletmeyi öne çıkarmıyor.
- [x] **4 · Yatırım haritada görülsün.** Genişleyen hattı normal yakınlıkta çift şerit veya belirgin farklı bir yüzeyle ayırt et. Yalnız değişen bölümde kısa yapım hareketi kullan. Gerçekten taşınan paketler ile kapasiteyi karıştırma. Şehrin beklemesi düşmeye başladığında mevcut toparlanma efektini bir kez kullan. Hareket azaltmada son biçim görünür kalsın.
      **Sonuç:** Geniş hat ayırıcılı çift şerit, kaynaktan hedefe doğru döşeniyor. İkinci şerit ancak gerçekten fazla paket taşınınca doluyor. Toparlanma efekti bekleme belirgin düşünce bir kez çıkıyor.

## Ardından sonraki haftayı planla

- [x] **5 · Köprü hakkının bedeli.** Bir geçiş kullanan güzergâhta köprünün yerini ve onay sonrası kalan hakkı haritada göster. Köprüsüz geçerli yol da varsa mevcut rota hesabının ürettiği gerçek fiyat farkını ver. İki yol aynıysa seçenek çoğaltma. Onay öncesinde hiçbir hak tüketme. Kesişen paketler yanlış hatta atlıyor gibi görünmesin.
      **Sonuç:** Köprünün yeri ve kalan hak haritada yazıyor. “Diğer yol” köprüsüz yolu gerçek fiyatıyla gösteriyor. Köprü yükseldi, alttaki paket altından geçiyor.
- [x] **6 · Haftalık ödülden önce haritayı oku.** chooseGift ve forecast verileriyle gelecek haftanın açılacak binalarını veya büyüyecek şehrini haritada işaretle. Mevcut iki ödülü ve seçim sırasını koru. Oyuncu seçim yapmadan ihtiyaçları görebilsin. Dar ekranda panel hedefleri kapatırsa tek dokunuşla haritaya bakıp aynı seçime dönebilsin. Oyun bu sırada ilerlemesin.
      **Sonuç:** Açılacak ve büyüyecek yerler haritada sarı işaretli. “Önce haritaya bak” ile bakılıyor, “Ödülünü seç” aynı seçime dönüyor. Bu sırada inşaat ve oynat kapalı.
- [x] **7 · Gelir ve ödülü ayır.** Hafta kapanırken weekIncome zaten bakiyeye ekleniyor. Kazanılan tutarı tek altın ve gerçek miktarla göster. Seçim düğmelerinde yalnız ek avantajı belirt. Merkez veya köprü hakkı seçilirse ilgili sayaç değişsin. Seçim ekranında yeniden açılış aynı haftanın gelirini veya kutlamasını ikinci kez üretmesin.
      **Sonuç:** Gelir tek altın ve gerçek tutarla, ödül penceresinden önce gösteriliyor. Seçilen hak sayacında görünüyor. Yeniden açılışta gelir ve kutlama tekrarlanmıyor.
- [x] **8 · İkinci deneme için ipucu.** Kayıpta hangi şehirde neyin aksadığını yalnız eldeki verilerle açıkla. Tek bir somut öneri ver. “Aynı haritayı dene” aynı başlangıç düzenini korusun. Son hafta başarıyla tamamlanırsa kayıp dili kullanma. Yeni rekoru ve önceki dereceyi aynı ölçüyle karşılaştır.
      **Sonuç:** Kayıpta gözlenen açık ve tek öneri var. İlk düğme aynı haritayı deniyor. Rekor yalnız toplam paketle karşılaştırılıyor.

## Kısa kabul ve teslim

Codex’in 07 yerel değişikliklerini koru. 320 × 568’de alternatif güzergâhın üstüne gelen adlar için önce mevcut freest yerleşimini kullanmayı değerlendir. İki şehir ve düğmeler görünür kalmalı. Ayrı etiket sistemi ekleme.

Sonsuz Ağ’da sabit bir örnekte bekleyen şehir → hat inceleme → genişletme → toparlanmayı göster. İkinci örnekte sınırlayıcı üretim iken gereksiz genişletme önerilmediğini gözle. Hafta ödülünde yeniden açmayı aynı akışa dahil et. Bir önce ve sonra görünümü yerelde yeterli. Tekrarlı harita taraması yapma. Yayın adayında README_AI içindeki doğrulama ve GitHub adımlarını uygula. Son beş sürüm notunu koru.

Gerçek cihaz uygunsa yalnız HTML. 07’deki alternatifin tek doğru çözüm sanılıp sanılmadığı ve 06’daki bütçenin anlaşılırlığı gönüllüler hazırsa gözlenir. Oyuncu yoksa sonucu açık bırak. Eski 06 harita deneylerini tekrarlama.
