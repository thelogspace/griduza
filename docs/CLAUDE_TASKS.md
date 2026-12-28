# Claude · 0.1.20 adayı · Ağı kurtar ve iki hattı birlikte planla

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

0.1.19 canlı. Codex’in yerel src/guide.js, src/ui.js, src/style.css, tests/unit/levels.test.js ve tests/e2e/levels.spec.js değişikliklerini dahil et. AGENTS.md ve CLAUDE.md ayrı. Öncelik iki oynanabilir karar. Yeni harita, kayıt alanı, para birimi veya genel amaçlı ağ çözücüsü ekleme.

## 03 · Hatay açıldığında oyuncu ağı toparlayabilsin

- [x] **1 · Gerçek sıkışmayı ayırt et.** p1→h1 (8), h1→c1 (16), h1→c2 (16) ardından p1→Adana (24) kur. Hatay açılınca tüm çıkışlar dolu. Boş çıkış, yetersiz kredi ve kapalı güzergâh nedenlerini ayır. Hatay zaten bağlıysa öneriyi kaldır. **Sonuç:** Boş çıkış, kapalı yol ve eksik kredi ayrı söyleniyor. Hatay bağlanınca öneri kalkıyor.
- [x] **2 · Değiştirilebilecek hattı göster.** Hatay bilgi kartında tek kısa neden ve “Hattı göster” eylemi sun. Mevcut hat vurgusunu kullan. Örnekte doğrudan Adana hattını kaldırıp merkezi yükseltmeyi ve fabrikadan Hatay’a bağlanmayı değerlendir. Alternatif olarak merkezden Adana’ya giden hattı kaldırıp doğrudan hattı korumayı dene. Sabit şehir adı veya koordinatla karar verme. **Sonuç:** Hatay kartında tek neden ve “Hattı göster”. İki kurtarma yolu da ağdan hesaplanıyor.
- [x] **3 · Bedeli ve sonucu önce göster.** Mevcut kurallarla kaldırma, gerekiyorsa yükseltme ve yeni hattı geçici ağda sırayla doğrula. İade ile yıldız harcamasını karıştırma. Bir ara adım bile ödenemiyorsa uygulanabilir diye sunma. Başka şehri bağlantısız bırakan veya talebi karşılamayan öneriyi ele. Uygun yol yoksa kısa nedeni yeterli. **Sonuç:** Üç adım, kredi, yıldız ve teslimat silmeden önce görünüyor. Ödenemeyen veya hedefe yetmeyen yol sunulmuyor.
- [x] **4 · Kontrol oyuncuda kalsın.** Öneri mevcut düzenleme ve onay akışına götürsün. Otomatik yıkım veya toplu ödeme yok. İptal hiçbir şeyi değiştirmesin. Her gerçek işlemden sonra öneriyi yeniden hesapla. Hem yükseltmeyle boş çıkış bırakan ağı hem sıkışıp kurtarılan ağı bölüm sonuna kadar birer kez doğrula. **Sonuç:** Her adım ayrı onay istiyor ve yeniden hesaplanıyor. Üç ağ da bölüm sonuna kadar doğrulandı.

## 06 · Ordu ve Rize için birlikte bütçe ayır

- [x] **5 · İki yolu aynı haritada göster.** Mevcut nextLines ve linePlan hesabından ilerle. İki şehre de hat gerektiğinde oyuncu ilk şehri seçebilsin. İlk yol belirgin, sonraki kesikli olsun. Şehir adı ve sıra işaretiyle ayırt et. Harita etiketleri çizimi yakalamasın. Önizleme kendiliğinden harcama yapmasın. **Sonuç:** İlk hat düz, sonraki kesikli, adlarda sıra numarası. İlk şehri oyuncu seçiyor.
- [x] **6 · İkinci yolun gerçekten kaldığını doğrula.** Seçilen ilk yolu geçici olarak ekleyip ikinci yolun güzergâhını, çıkışlarını ve bedelini tekrar hesapla. Sırayı değiştirince planı yenile. Ortak son çıkışı iki kez sayma. Birlikte kurulamazsa hayalî toplam yerine nedeni göster. Gerekirse mevcut tek hat akışını koru. **Sonuç:** İkinci hat, ilki kurulmuş kopyada ölçülüyor. Sığmazsa toplam yerine nedeni yazıyor.
- [x] **7 · Oyuncu hangi bedeli onayladığını bilsin.** Kartta ilk hat, ikisi için toplam ve kalan veya eksik kredi açık olsun. Onay düğmesinde yalnız şimdi ödenecek tutar görünsün. İlk ödeme sonrasında kalan şehre geç, ikinci onayı bekle. Elle farklı hat çizilince, kapatınca ve bölümden çıkınca eski hayalet yollar temizlensin. Dar ekranda metin ve eylemler çakışmasın. **Sonuç:** Toplam ve kalan kredi kartta, düğmede yalnız şimdi ödenecek tutar. İkinci hat onay bekliyor.

## Teslim

- [x] **8 · Kanıt ve tek yayın.** Mevcut testlere 03 kurtarma ve 06 sıra değiştirme, iptal ve tek ödeme kontrollerini ekle. Geliştirmede ilgili kontroller yeterli. 320×568’de iki kararın da okunurluğuna bak. Dengeyi, yıldızları ve eski kayıtları koru. Son beş sürüm notunu güncelle. README_AI yayın akışını uygula, canlı bağlantıyı ve iki örnek sonucu devre yaz. 07 köprüsünü açma. **Sonuç:** Örnekler devirde. Testler ve yayın tamam.
