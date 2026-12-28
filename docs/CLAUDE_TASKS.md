# Claude · 0.1.10 tamamlandı · Yola yer bırak, üretimi paylaştır

Oyuncu 02’de boş bir karenin gelecekteki değerini, 04’te iki fabrikanın farklı işlevlerini haritada görsün. İki bölümü de aynı sırayla bağlayıp geçme hissini kır. Önce 1–3 ve 5–6 ile oynanabilir kararı kur. Sonra görsel karşılığı tamamla. Her hedefe tek satır sonuç yeter.

## 02 · Aynı ücret, farklı gelecek

- [x] **1 · Sonraki hattı da göster.** Mevcut eş fiyatlı iki yol arasında geçiş yapılırken compareNext’in gerçekten hesapladığı Ada bağlantısını isteğe bağlı önizle. Gelecek hattın kaynağı ve kareleri nextLines’ın seçtiği aynı adaydan gelsin. Teklif değiştiğinde fiyat ve iz birlikte değişsin. Çizginin bir kısmı hesaplanamıyorsa uydurma. Öneri başına hesapla, kare başına arama yapma.
      **Sonuç:** “Diğer yol”a dokununca `nextLines`ın seçtiği hat, kaynağı ve kareleriyle mor kesikli çiziliyor. Fiyat ve iz aynı kayıttan geliyor, öneri başına bir kez hesaplanıyor. Hat bulunamazsa iz çizilmiyor.
- [x] **2 · Oyuncu kendisi kıyaslasın.** Bugün kurulacak hat, gelecekteki olası hat ve henüz açılmamış şehir ayrı görünsün. Birini kesikli, diğerini dolu çiz. Mevcut “Diğer yol” yeterli. Örnek ağda Ada için 14 ve 26 kredi farkı, en az bir farklı kare ve açılacağı aşama anlaşılmalı. Otomatik ucuz seçim, doğru cevap rozeti ve zorunlu öğretici yok.
      **Sonuç:** Bugünkü hat dolu beyaz, sonraki kesikli mor, kapalı şehir kesikli çerçeveli “Ada · 3. aşama”. Yazı 14 ve 26 krediyi veriyor, seçim önerilmiyor.
- [x] **3 · Seçimin karşılığını gör.** Onay yalnız bugünkü hattı kursun. İptal, başka kaynak seçimi ve Plan’dan dönüşte önizleme doğru temizlensin veya geri gelsin. Ada açılınca boş koridorun işe yaradığı gerçek bağlantıda kısa vurgu kullan. Arada ağ değişmişse eski tahmini fiyat ya da tasarruf diye sunma. Kayıt biçimini değiştirme.
      **Sonuç:** Onay yalnız bugünkü hattı kuruyor, iptal izi siliyor, Plan’dan dönüş geri getiriyor. Ada hattı gerçekten boş bırakılan karelerden geçerse “Bıraktığın yol açık” çıkıyor, fiyat iddiası yok. Bu bilgi kaydedilmiyor, sayfa yenilenince unutuluyor.
- [x] **4 · 02’nin silueti.** Çınar’ı alçak bahçeli mahalle, Pınar’ı yamaç evleri, Ada’yı kompakt meydan olarak mevcut render parçalarıyla ayırt et. Bir bakışta adları kapatmadan seçilebilsinler. Aktif olmayan mahalle çalışmasın. Kare, engel ve hit alanları sabit kalsın. Yalnız renk değişikliğini yeterli sayma.
      **Sonuç:** Çınar bahçeli alçak evler, Pınar basamaklı yamaç, Ada saat kuleli meydan. Kare, engel ve dokunma alanı değişmedi.

## 04 · İki fabrikanın farklı işi

- [x] **5 · Fabrikalar uzaktan tanınsın.** Yayla tarafındaki sabit üreticiyi küçük atölye, Kumsal tarafındakini aşama ilerledikçe üretim kanatları devreye giren bir tesis yap. Mevcut stok silosu doluluğu göstermeye devam etsin. Üretim 2 → 2 → 2 ve 1 → 3 → 5 değerlerini bölüm verisinden oku. Hareket azaltmada son biçim doğrudan görünsün.
      **Sonuç:** Fabrika 1 ahşap atölye. Fabrika 2 çelik tesis, 1 → 3 → 5 değerleri bölüm verisinden okunup iki kanat açıyor. Açılmamış kanadın yeri zeminde işaretli, stok silosu aynı.
- [x] **6 · Zeytin’i kim besleyecek?** Şehir seçiliyken onu besleyen merkez üzerinden asıl fabrikayı ve mevcut akışı kısa süre vurgula. Yeni aşamada üretim ve ihtiyaç ayrışınca hangi tarafın zorlandığını gerçek teslimattan göster. Kaynakta üretim, hatta kapasite, depoda stok var. Bu üç sayıyı tek “hız” göstergesinde birleştirme.
      **Sonuç:** Şehre dokununca hat, merkez ve asıl fabrika vurgulanıyor. Üretim, hat ve depo üç ayrı sayı. Altında iki fabrika tarafının son 10 turda ulaştırdığı ve istenen paket yazıyor. Yalnız Zeytin’de değil, 04’ün bütün şehirlerinde çalışıyor.
- [x] **7 · Dağılımı deneyerek değiştir.** 07’de çalışan silmeden deneme ve alternatif önizleme akışını 04’te Zeytin için ulaşılır kıl. Mevcut rota ile başka geçerli kaynak arasındaki farkı swing sonucunda Yayla ve Kumsal dahil etkilenen şehirlerle göster. Bir şehir kazanırken diğeri kaybediyorsa ikisini de söyle. Geçerli alternatif yoksa kaynak uydurma. Hazır çözüm kurma.
      **Sonuç:** “Başka kaynağı dene” 07’nin önizlemesini açıyor ve önce diğer fabrikayı seçiyor. 2. aşamada “Yayla 10 paket fazla, Kumsal 10 paket az alır” yazıyor. Geçerli kaynak yoksa düğme çıkmıyor.
- [x] **8 · Doğru hamlenin görünür sonucu.** Fabrika 2’nin yeni kanadı aşama değişiminde bir kez açılsın. Zeytin gerçekten düzenli paket aldığında mevcut toparlanma efektini kullan. Kredi kazanılmayan anda altın çıkarma. Son aşamada ağ yeterliyse oyuncu ek uyarı olmadan çalışmasını izleyebilsin. Aynı animasyon yüklemede yeniden başlamasın.
      **Sonuç:** Kanat aşama değişince bir kez iskeleyle kuruluyor, yüklemede tekrarlanmıyor. Zeytin düzelince mevcut toparlanma efekti çalışıyor. Altın yalnız gerçek ödülde.

## Sınırlar ve kısa kabul

Sekiz harita, yerleşim, fiyat, eşik ve kayıtlar korunacak. 04’te ikinci fabrikayı taşıma. Yeni bina sınıfı, genel plan editörü, araştırma sistemi veya bağımlılık yok. Dar ekranda gelecek izi aktif hat seçimini engellerse yalnız basılı tutma veya mevcut Plan görünümünde göster. Harita okunurluğu öncelikli.

Codex’in yerel Sonsuz Ağ düzeltmesini ve birim testi değişikliklerini koru. Hızlı kabul için 02’de iki teklif, iptal ve tek ödeme, 04’te bir kaynak değişimi ve vazgeçme yeterli. Her bölümden normal telefon ölçeğinde bir karar anı görüntüsünü yerelde bırak. Yayın adayında README_AI kontrollerini bir kez tamamla, GitHub Pages ve eski kaydı doğrula. Son beş sürüm notunu koru.

Gönüllü varsa yardım vermeden 02’de neden bu yolu seçtiğini ve 04’te hangi fabrikaya güvendiğini sor. Önceki açık gözlemler 06 bütçesi, 07 alternatifin tek çözüm sanılması ve Sonsuz Ağ’da hazır hat önerisinin karar alanı. Ölçüm yoksa bunu açık yaz. Gönüllü veya cihaz bekleme.
