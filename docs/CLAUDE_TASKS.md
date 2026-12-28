# Claude · 0.1.11 tamamlandı · Son haftalar ve büyüyen şehirler

Önce Sonsuz Ağ’ın son haftalarında oyuncunun neyi değiştirebildiğini belirle. 1–3 kısa bir denge incelemesi. Sonuç ne olursa olsun 4–8 ile oynanabilir görsel paketi bitir. Hedef başına bir satır sonuç yeter.

## Sonsuz Ağ · Oyuncu bir hafta daha dayanabilir mi?

- [x] **1 · Darboğazı doğrula.** makeEndless(1) ile başla. Altı fabrika, fabrika başına iki çıkış ve bir çıkıştan şehirlere sürdürülebilir en çok dört paket var. Doğrudan geniş hat 4, geniş ana hat 8 taşıyabilse bile yükseltilmiş merkez toplam 4 dağıtıyor. Dolayısıyla durağan ağda üst sınır 48. Renk başına talep ile kapasiteyi 16, 21, 25 ve 30. haftalarda tek küçük tabloda göster. Üretim ile taşınabilen miktarı ayır. Toplamın yetmesi her şehrin beslenebildiğini göstermez.
      **Sonuç:** Codex’in 48 sınırı doğru. Tablo alttaki “Denge” bölümünde. Talep taşınabileni morda 21. haftada, sarıda 22–25. haftalar arasında geçiyor. 1. haritada sınıra gelince kasada 150–500 kredi vardı: eksik olan para değil fabrika çıkışı.
- [x] **2 · Bir gerçek oyun örneği ara.** Mevcut test yardımcılarıyla tek sabit haritada başlangıçtan ilerle. Hat, yükseltme, köprü ve ödül seçimleri geçerli komutlarla yapılsın. Kredi, stok, bekleme, hafta veya talep elle değiştirilmesin. 30’a girmek ve 30’u bitirmek ayrı sonuçlar. Başarısızsan ulaştığın haftayı, ilk kaybedilen şehri ve denenmiş bir düzeltmeyi yaz. Tek denemeden imkânsızlık çıkarma. Sınırsız tarama veya otomatik oyuncu altyapısı kurma.
      **Sonuç:** Canlı kurallarla, yalnız geçerli komutlarla başlangıçtan oynandı. **30. haftaya girildi, bitirilemedi:** son turda Defne kaybedildi. İlk deneme 17. haftada Kavak’ı kaybetti. Köprü ödülü ve iki adımlı yeniden bağlama ile 23–24. haftaya, bir şehre iki çıkış ayırma hamlesiyle 30’a çıktı. Hamleleri seçen betik gelecek 200 turun talebini görüyordu. Bir insanın bunu yapabileceğini göstermez.
- [x] **3 · Gerilimi koruyan tek deney.** Geç oyunda ağ tasarımının etkisi kayboluyorsa yalnız yerel kopyada son haftaların talep artışını yavaşlat. Aynı haritada aynı başlangıç ağıyla karşılaştır. Bekleme kuralları, ödül ve hat fiyatları aynı kalsın. Oyuncunun hangi kararıyla kaybı önlediğini göster. Canlı üretici, eski kayıtlar ve ekonomi değişmesin. Karar gerekiyorsa sayılarla devret.
      **Sonuç:** Yerel kopyada 22. haftadan sonra haftada bir şehir büyüdü (canlıda üç). Aynı ağ, aynı fiyat ve bekleme kuralıyla 30. hafta **bitti**. İki kopyada da 21. haftadan sonra ağa dokunulmazsa Zeytin 23. haftada kayboluyor. Canlı üretici değişmedi, karar aşağıda.

## 03 · Defne büyürken

- [x] **4 · Üç mahalle, üç siluet.** double-demand içindeki gerçek ad ve talep değerlerini kullan. Defne’nin apartman ve iskele hareketini koru. Diğer iki mahalleyi avlulu sıra evler ve geniş çatılı küçük bir çarşı gibi farklı yükseklik ve taban biçimleriyle ayır. Renk tek fark olmasın. Önce mevcut render parçalarını kullan.
      **Sonuç:** Defne’nin apartmanları kaldı. Kavak avlulu sıra evler ve iki kavak ağacı, Söğüt geniş çizgili çatılı alçak çarşı.
- [x] **5 · İhtiyacın arttığı an.** Defne’nin gerçek talep artışını ek katla ve kısa bir “1 → 2 paket/tur” benzeri veri kaynaklı işaretle eşleştir. Oyuncu merkezi yükseltme veya ikinci hat kararına mevcut panelden ulaşsın. Zaten yeterli akış varsa uyarı verme. Geri dönüşte, kaydı açınca veya bekleyen arsada inşaat yinelenmesin.
      **Sonuç:** Aşama değişince bina iskeleyle yükseliyor, yanında “1 → 2 paket/tur” bir kez çıkıyor. Sayılar bölüm verisinden. Yeniden açınca veya kapalı arsada yinelenmiyor. Eksik gerçekten başlayınca Defne’nin panelinden merkeze veya ikinci hatta geçiliyor.

## 05 · Kıyıdaki paylaşım

- [x] **6 · Kıyı yerleşimleri.** Ihlamur, Göller ve Bağlar’ı birbirinden ayır. Göller’de talep arttıkça genişleyen bir kıyı mahallesi, diğerlerinde farklı çatı ve sokak düzenleri kullan. Var olan kıyı ve vinçle tutarlı kal. Liman ticareti, su yolu veya tıklanabilir yeni bina izlenimi verme. Dar geçidi ve hatları açık bırak.
      **Sonuç:** Ihlamur dik çatılı sokak ve büyük ağaç, Bağlar taş ev ve asma sıraları, Göller su üstünde kabinler. Göller 1 → 3 talebinde bir kabinden dörde çıkıyor. Tekne, vinç ve ticaret yok.
- [x] **7 · İkinci hattın gerçek bedeli.** Göller’e ikinci hattı denerken mevcut trialLine ve swing ile kazanan ve varsa daha az paket alan şehri aynı anda haritada vurgula. Yalnız gerçekten etkilenen şehirlerde ve yalnız geçerli önizlemede göster. 28 ve 40 kredi örnekleri rota bedeli, teslimat farkı ayrı bilgi. Herkese yetiyorsa yapay bir kayıp gösterme. Vazgeçince ağ, bütçe ve işaretler başlangıç hâline dönsün.
      **Sonuç:** İkinci hat önizlenirken adlarda “Göller ▲+10” ve “Ihlamur ▼−2” yazıyor. 3. aşamada merkezden gelen hat 30 kredi ve Ihlamur’dan alıyor, fabrikadan gelen 28 veya 40 kredi ve kimseden almıyor. Fark yoksa işaret yok, vazgeçince siliniyor. Sekiz bölümde de çalışır, Sonsuz Ağ’da yok.
- [x] **8 · Sonucu hissettir.** İkinci kaynaktan gerçekten paket geldiğinde Göller’de kısa bir boşaltma hareketi kullan. Depo geçici olarak açığı gizliyorsa sorunun kalıcı çözüldüğünü söyleme. Hareket azaltmada sabit görünüm yeterli. 03 ve 05’in normal oyun ölçeğinde birer önce ve sonra görüntüsünü yerelde tut.
      **Sonuç:** İlk paket gerçekten geldiğinde dört paket binaya atlıyor ve “İkinci hattan paket geldi” yazıyor. Sorunun çözüldüğünü söylemiyor. Hareket azaltmada yalnız yazı var. Görüntüler `tmp/onceki-sonraki/03-siluet.png` ve `05-siluet.png`.

## Kabul ve devir

Codex’in 04 ve 07 yerel değişikliklerini dahil et. 03’te büyüme, 05’te ikinci hat ve vazgeçme için kısa kontroller yap. Tam kontrolü yayın adayına sakla. README_AI yayın akışını uygula, son beş notu koru. Gerçek cihaz veya gönüllü hazır değilse bekleme. Görev 1–3 sonuçlarını geliştirme notuna yaz, varsayımları oyuncuya sürüm notu diye sunma. Yeni harita, yıldız eşiği, kayıt alanı veya bağımlılık ekleme.

## Denge · 1. harita, paket/tur

| Hafta | Sarı talep | Sarı üretim | Sarı taşınabilir | Mor talep | Mor üretim | Mor taşınabilir |
| ----- | ---------- | ----------- | ---------------- | --------- | ---------- | --------------- |
| 16    | 14         | 17          | 17               | 19        | 22         | 22              |
| 21    | 22         | 26          | 24               | 26        | 30         | 24              |
| 25    | 27         | 32          | 24               | 33        | 38         | 24              |
| 30    | 38         | 44          | 24               | 37        | 43         | 24              |

- **48 neden kesin kayıp değil:** Tam doyan şehrin beklemesi turda 4 azalıyor, eksik alanınki 1, hiç almayanınki 2 artıyor. Şehirler sırayla doyurulursa ağ talebin altında kalsa da dayanıyor.
- **Bedeli:** Canlı kuralda son beş haftada haftada 22–44 komut gerekti, teslimat %61’e indi. Oyun ağ kurmaktan hat taşımaya dönüyor.
- **Hangi karar kurtardı:** 21. haftada Zeytin’e tek dar hat gidiyordu. Yanındaki fabrikanın Defne hattı satıldı, iki çıkışı da genişletilip Zeytin’e verildi. Zeytin 23. haftayı geçti. Oradan sonra dokunulmazsa sıra 24. haftada Defne’ye geliyor.
- **Yavaş kopya:** 30. haftada toplam talep 57 (canlıda 75), en uzun bekleme 50 tur, teslimat %78. Hat taşıma azalmadı, haftada 27–36 komut sürdü. Yavaşlatmak kaybı önlüyor, tek başına hat taşımayı çözmüyor.
