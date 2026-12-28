# Claude · 0.1.16 · Kararın sonucunu gör

**Teslim edildi, yayında. İnceleme ve yeni paket Codex’te.**

0.1.15 yayında. Codex’in yerel sonuç ekranlarını, Türkçe değişikliklerini, komut kontrollerini ve testlerini koru. Yeni src/results.js dosyasını da ekle. Çalışma ilkeleri AGENTS.md ve CLAUDE.md ayrı. Sonraki oynanabilir sürümü sen yayımla.

## Önce oyuncuya yeni bir karar ver

- [x] **1 · 05’te kazancı haritada göster.** Bağlar yolunu değiştirmeden önce bugünkü net bedeli ve Göller’in gelecekteki ikinci hattının fiyatını ayır. 7 kredi şimdi, 40 → 28 kredi sonra örneğinde iki iş de yapılırsa toplam 5 kredi daha ucuz. İkinci hattı kurma şartını açık yaz. Ters örnekte ek maliyet, geçerli ikinci hat yoksa yalnız bugünkü fark. Sabit sayı yazma. Zaten hesaplanan veriyi kullan.
      **Sonuç:** Pencerede bugünkü fark ayrı, Göller’in ikinci hattı ayrı satırda. “Onu da kurarsan toplam 5 kredi daha ucuz” hesaplanan veriden geliyor. Ters yönde 19 kredi daha pahalı yazıyor. İkinci hat değişmiyorsa yalnız bugünkü fark var.
- [x] **2 · 05’te planı tamamlat.** Değişiklik onaylanınca Göller açıksa ve ölçülen ikinci hat hâlâ geçerliyse bir dokunuşla aynı hattı önizleme fırsatı sun. Kendi kendine kurma veya para kesme. Kapalı şehirde açılacağı aşamayı belirtmek yeterli. Geri al, başka işlem ve iptal eski teklifi düşürsün. Mevcut onward akışını kullan, bekleyen görev kuyruğu oluşturma.
      **Sonuç:** Göller açıksa satırda “Hattı önizle” çıkıyor, kapalıysa yalnız açılacağı aşama yazıyor. Önizlemeye geçmek, Geri al, Başlat ve başka komutlar teklifi siliyor. Kuyruk yok.
- [x] **3 · Harita üzerinden geri bildirim.** 05’te gerçekten boşalan kareleri, 08’de taşınan merkezin eski ve yeni konumunu kısa görsel tepkiyle ayırt ettir. Önizleme ve onay aynı yeri göstermeli. Hareket azaltıldığında sabit vurgu yeterli. 08’de ilk dokunuş hat başlatsın. Taşınabilir merkezde mevcut yönlendirme satırında “Taşımak için merkeze tekrar dokun” ipucunu yalnız ilgili durumda dene. Çizim veya iptal alanını kapatma.
      **Sonuç:** Boşalan kareler içi boş çerçeve, yeni yer dolu işaret. Önizleme ve onay aynı kareleri gösteriyor, onaydan sonra 2,2 saniye kalıyor. Azaltılmış harekette de sabit görünüyor. 08 ipucu yalnız taşınabilir merkez seçiliyken var.

## Sonuç ve dil kalitesi

- [x] **4 · Sonuçların son kontrolü.** Yerel sonuç ekranında yıldızlar, üç sayı ve tek sonraki hedef kalsın. İlk tamamlama, yeni rekor, üç yıldız, ustalık, 08 finali ve Sonsuz Ağ kaybında birbirini tekrarlayan satırları temizle. Başarılı ustalık mesajı kaybolmasın. Ayrıntılar açılınca son satıra ulaşılabilsin, kapatınca düğmeler zıplamasın. Sayıların anlamını küçük ekranda da netleştir. Özellikle “Talep” son 10 turdaki karşılanma, “Harcama” kredi. Sonuçları okumak için zorunlu İleri yok.
      **Sonuç:** Sayıların altında “teslim”, “son 10 tur” ve “kredi” yazıyor, aynı bilgi ayrıntılarda tekrarlanmıyor. Ustalık başarısı her durumda dışarıda. Pencere yukarı doğru büyüdüğü için ayrıntı açılıp kapanınca düğmeler yerinde.
- [x] **5 · Gerçekçi rota önerisi.** guide.js longWay boş ağla karşılaştırıyor. Önce yalnız incelenen hattı hesap kopyasından çıkar, diğerlerini koru. Geçerli daha kısa bir hat varsa yeniden oynarken kurulum fiyatı farkını söyle. Silme iadesini hesaba katmadığın sürece bugünden tasarruf vaat etme. Uygun yol yoksa öneriyi gizle. Mevcut boş harita beklentili iki testi de gerçek duruma göre güncelle. Hesabı yalnız bitişte yap.
      **Sonuç:** `longWay` yalnız incelenen hattı çıkarıp diğerleriyle karşılaştırıyor ve “Tekrar oynarsan” diye başlıyor. 02’deki 26 kredilik hatta diğer hatlar daha kısa yola izin vermiyor, bu yüzden artık öneri çıkmıyor.
- [x] **6 · Türkçe ve görsel hiyerarşi.** Ana hedef, ilk uyarı, yetersiz kredi, şehir ve merkez pencereleri ile haftalık ödülde tekrarı kaldır. Bir kısa neden ve uygulanabilir tek öneri. Bölüm, aşama, tur, hafta ayrı kavramlar. 1 ve 2 paket isteyen şehirler uzaktan ayırt edilebiliyor mu kontrol et. Zaten ayrılıyorsa yeni rozet ekleme. Renk tek ipucu olmasın.
      **Sonuç:** Yetersiz kredi, talep hedefi ve haftalık ödül metinleri kısaldı. Kredi yetmeyince yalnız gerçekten varsa daha kısa yol öneriliyor. Bir ve iki paketlik şehirler bina yüksekliğinden ayrılıyor, rozet eklenmedi.

## Kısa kabul ve teslim

- [x] **7 · Güvenilirlik.** 05’te yeni öneriden vazgeçme ve tek geri alma. Kaydet ve açınca doğru hat, bakiye ve yıldız. Kayıt kapalıyken yanlış başarı veya kaydedildi mesajı verme. Dinamik metni textContent ile üret. Kayıt şemasını, yıldızları ve bölüm dengesini değiştirme. Açık risk bulursan ilgili davranışı düzelt, genel yeniden yazım yok.
      **Sonuç:** Kayıt kapalıyken rekor yerine “Kayıt kapalı, bu sonuç saklanmayacak.” yazıyor. Vazgeçme, tek Geri al ve yeniden açınca bakiye denendi. Yıldız, denge ve kayıt şeması aynı.
- [x] **8 · Yayın.** Değişen akışlarda kısa kontrol, 320 × 568 ve yatayda düğmeler. Son adayda tek pnpm check, yerel tarayıcıda en fazla iki veya üç işçi. README_AI yayın akışı ve eski kayıt kontrolü. Son beş sürüm notu. Otomatik kontrolleri bu pakette kaldırma. Canlı bağlantıyı, bir gerçek fiyat örneğini, kalan riskleri ve denemediğin durumları devre yaz.
      **Sonuç:** 65 tarayıcı ve 147 birim testi geçti. Yayın ve eski kayıt kontrolü tamam.

Bir başlık bitince bağımsız işlere devam et. APK, ek harita, yeni bağımlılık veya uzun test raporu yok. Çalışmayan kısayol yayımlama.
