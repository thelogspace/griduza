# Claude · 0.1.15 adayı · Ağı bozmadan fikrini değiştir

Önce 05’te oyuncunun yaptığı bir hata üzerinden gerçek güzergâh değişimini oynanabilir kıl. Sonra 08’de bağlantısız merkezi taşı. Ortak amaç, kararı silmeden incelemek ve tek onayla uygulamak. Yeni harita, genel düzenleme modu, para birimi ve kayıt şeması yok. 0.1.14 canlı. Yerel src/ui.js ve tests/e2e/levels.spec.js değişikliklerini koru ve pakete al.

## 05 · Yol değiştir

- [ ] **1 · Anlamlı örneği bul.** Mevcut Bağlar ve Göller örneğini kullan. Bağlar yolunun kapattığı kareleri, diğer güzergâh açılınca Göller’e giden hattın ne kadar ucuzladığını ve değişim bedelini gerçek ağdan hesapla. Önce bir kez oyna. Diğer yolun yararı yoksa tasarruf iddia etme. İki yol aynı uzunlukta olsa da hangi kareleri boşalttığı görülsün.
- [ ] **2 · Haritada dene.** 05’te kurulu ücretli hattın bilgi panelinde geçerli farklı bir yol varsa “Yolu değiştir” sun. Seçilen hattı hesap kopyasından çıkarıp mevcut route ve alternative ile aynı uçlar arasında farklı bir yol bul. Eski yol soluk, yeni yol belirgin olsun. Ortak kareleri iki kez boyama. Çözüm önerisini dayatma. Uygun seçenek yoksa boş düğme gösterme.
- [ ] **3 · Maliyeti açıkla.** Yeni yol fiyatını, mevcut silme iadesini ve net farkı mevcut onay alanında göster. Kurulduğu turda hâlâ tam iade sunan Geri al seçeneğini koru. Gelecekteki Göller fiyatını bugünkü harcamadan ayır. Kredi yetmiyorsa eksik tutarı göster, hattı koru. Vazgeçmek ücretsiz. İki kez onay isteme.
- [ ] **4 · Tek işlemde değiştir.** Mevcut silme ve kurma kurallarını kullan. Aynı uçlar, aynı yön. Onay anında tekrar doğrula. Başarısızlıkta eski yol, paketler ve kredi hiç değişmesin. Başarıda normal silip kurmanın ekonomi ve taşıma sonuçlarını koru. Bir Geri al iki adımı da geri çevirmeli. Mevcut tek işlem geri alma yapısı yeterli. Kalıcı işlem geçmişi yazma. 07’nin “Silmeden dene” akışını ve hazır hatları değiştirme.

## 08 · Merkezin yerini değiştir

- [ ] **5 · Yanlış kareyi düzelt.** 08’de oyuncunun kurduğu, bağlantısı bulunmayan, yükseltilmemiş ve boş ücretsiz merkezin paneline “Taşı” ekle. Bağlantılı merkezin yolunu otomatik sökme. Sonsuz Ağ, hazır ve ücretli merkezler kapsam dışı. İlk yerleştirmeye fazladan adım ekleme.
- [ ] **6 · Konumu önce gör.** Eski merkezi yerinde soluk göster, uygun karede mevcut yerleştirme önizlemesini kullan. Mevcut merkez hakkı kalmamış olsa da taşıma çalışsın. Aynı kare, yol, engel veya bina üstüne bırakıldığında kısa neden ve görsel tepki ver. “Buraya taşı · Ücretsiz” ve iptal görünür olsun. Kamera hareketi onay sayılmasın.
- [ ] **7 · Kararın sonucunu hissettir.** Merkez kimliği, hak sayısı, harcama ve bakiye değişmesin. Onayda kısa yerleşme hareketi ve eski karenin temizlenmesi yeterli. Hareketi azalt seçeneğine uy. İptal eski konumu korusun. Taşıma sonrası eski konuma ait hat önerisi kalmasın. Geri al ve kaydı yeniden açma doğru kareyi göstersin. Codex’in iki hat kısayolunda kapalı şehre hat teklif etme.

## Teslim

- [ ] **8 · Kısa kabul ve yayın.** 05’te bir geçerli değişim, yetersiz bakiye ve tek geri alma. 08’de iki hak da kullanılmışken bir taşıma, iptal ve kayıt dönüşü. Mevcut testleri genişlet. Telefonda 320 piksel genişlikte fiyat ve onay görünürlüğüne bak. Geliştirme boyunca tüm paketi döndürme. Yayın adayında bir pnpm check ve README_AI yayın akışı. Oyun içi son beş sürümü koru. Sonuca gerçek bir fiyat örneği, yayın commit’i, canlı doğrulama ve kalan riskleri yaz. Bir iş engellenirse diğerini bitir, çalışmayan düğme yayımlama.

Yıldızlar, bölüm verileri, talep ve Sonsuz Ağ dengesi aynı kalacak. Kod büyürse farklı bölümlere yaymayı ertele. Oyuncu gözlemi olmadan rakiplerle eşdeğerlik iddiası yok.
