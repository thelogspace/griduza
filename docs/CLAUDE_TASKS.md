# Claude · 0.1.13 tamamlandı · Sıradaki hamle oyuncuda

Bu paketin ilk işi Codex’in onaylı Sonsuz Ağ değişikliğini güvenle yayımlamak. Kampanyada 04 ve 05’te karar anlarını güçlendir. Sabit bekleme, yeni bina sınıfı, rozet, yeni para veya kayıt alanı ekleme. Bir hedefe bir kısa sonuç yeter.

## Sonsuz Ağ · Daha az tekrar, daha açık karar

- [x] **1 · Eski koşuyu koru.** Yerel src/endless.js, src/save.js, src/ui.js ve iki test dosyasını pakete dahil et. Kullanıcı yalnız yeni oyunlarda 22. haftadan itibaren haftada bir şehir büyümesini onayladı. Mevcut levelVersion 1 kaydı eski haftalarla sürer. Aynı haritayı tekrar denemek aynı düzeni ve kuralları, yeni harita sürüm 2’yi kullanır. Ek fabrika yok. Eski gerçek kayıtla devam etme ve yeni harita açmayı tek akışta kontrol et. Önceki denge betiklerini tekrar çalıştırma.
      **Sonuç:** Codex’in beş dosyası dahil. 0.1.12 kaydı aynı taleple sürüyor, aynı harita sürüm 1’de, yeni harita sürüm 2’de açılıyor.
- [x] **2 · Haftayı doğru oku.** Codex’in süre ve toplam paket göstergesini dar ekranda beş basamaklı toplamla kontrol et. Süre 2× hızda ve duraklamada doğru kalsın. Son hafta gelir yerine “Son hafta” yazsın. Ödül ekranı ile kazanılmış kredi karışmasın. Gerekirse yalnız metni kısalt.
      **Sonuç:** 320 genişlikte “18 sn kaldı · 98.831 paket” sığıyor. 2× hızda ve duraklayınca süre doğru. Gelecek gelir “Hafta sonu +”, ödenmiş gelir “alındı”, son hafta “Son hafta” yazıyor.
- [x] **3 · Hangi şehir önce?** Çok sayıda şehir eksik aldığında her etiketi kırmızıya boyamak yerine mevcut n.wait ve patienceOf üzerinden en yakın kayıp tehlikesini öne al. Kısmi eksik ile hiç paket gelmemesini ayır. Erken uyarı sakin ve farklı bir işaret, kritik durum belirgin kalsın. Acil şehirler gizlenmesin. Beklemesi azalanı “kurtarıldı” diye ilan etme. Yeni alarm motoru veya sürekli titreşim yok.
      **Sonuç:** Kırmızı yalnız kayba bir haftadan az kalınca. Erken eksik kesik çizgili sakin etiket, gelen ve istenen paketi yazıyor. En acil şehir beyaz çerçeveli. Azalan bekleme “✓” yerine “↗”.
- [x] **4 · Uyarıdan müdahaleye.** En önemli şehir ile alt yönlendirmenin aynı sorunu işaret etmesini sağla. Kullanıcı başka bir hatta çalışırken seçimini veya kamerayı değiştirme. Gerekince mevcut şehir incelemesine tek dokunuşla geçilsin. Çıkış yoksa yeni bir merkezin tek başına paket sağlayacağını ima etme. Başarılı teslimatın ardından öncelik kendiliğinden güncellensin.
      **Sonuç:** Alt yazı, çerçeve ve “İncele” aynı şehri gösteriyor. Hat çizilirken değişmiyor. Çıkış yoksa merkezin paket üretmediği yazıyor. Paket gelince sıra kendiliğinden sonraki şehre geçiyor.

## Kampanya · Aynı ağı tekrar kurmaya değer bir neden

- [x] **5 · 04’te üretim değişimini önceden göster.** Birinci aşamanın sonunda hazır ağ çalışırken gelecek aşamadaki üretim farkını iki fabrika üzerinde karşılaştır. Mevcut aşama geçişini kullan. 2 → 2 ve 1 → 3 değerlerini veriden al. Değişmeyen binaya büyüme efekti oynatma. Kullanıcı Zeytin’in kaynağını kendi seçsin. Planı açmadan da sorunu fark edebilsin.
      **Sonuç:** Aşama biterken Fabrika 1 “2→2”, Fabrika 2 “1→3” yazıyor. Mevcut ağ yetmeyecekse bu söyleniyor ve Zeytin’i kimin besleyeceği soruluyor. Değişmeyen fabrikada efekt yok.
- [x] **6 · 05’te talep artışını sezdir.** Göller’in talebi 3’e çıkmadan hemen önce mevcut hat kapasitesini gelecekteki taleple karşılaştır. Tek hat gerçekten yetersizse bunu yerinde göster. İkinci hat hazırsa gereksiz talimat verme. İki kaynağın teslimata etkisini mevcut önizlemede koru. Oyuncu doğru çıkışı kendi bulsun. Yeni zorunlu pencere veya uzun bekleme ekleme.
      **Sonuç:** Göller’de tek hat varsa “1→3 · hat 2” ve nedeni yazıyor, ikinci hat hazırsa yalnız yeni talep. Yeni pencere veya bekleme yok, kazanan ve kaybeden önizlemesi aynı.
- [x] **7 · Kendi rekorunu geç.** Tamamlanmış bir bölüme tekrar girerken mevcut en iyi harcamayı ve ancak anlamlıysa sıradaki yıldız sınırını başlangıçta göster. Üç yıldızlı oyunda daha ucuz ağ bulunacağını garanti etme. Sonuçta önceki en iyi oyunla aynı yıldızda kazanılan gerçek kredi farkını kısa biçimde belirt. Eski rekor, eşit sonuç ve daha kötü denemede yanlış kutlama olmasın. Kredi farkı bakiyeye ödeme gibi görünmesin.
      **Sonuç:** Bölüm başında en iyi sonuç ve varsa sıradaki yıldız sınırı. Sonuçta aynı yıldız, yeni yıldız, eşit ve daha kötü ayrı yazılıyor. Fark hep “daha az harcadın”.
- [x] **8 · Kararların gerçekten farklı olduğunu göster.** 04’te iki fabrika, 05’te tek hat ve ikinci hat karar anından birer küçük ekran görüntüsü al. Farkı iki cümleyle tarif et. Hazır rota ipucunun kararı ele verdiği yerde ilk metni soruya çevir, ayrıntılı yardımı oyuncu istediğinde sun. 01’in rehberini koru. Süreyi hedef sayısını şişirerek uzatma.
      **Sonuç:** 04’te Fabrika 1’de kalmak Yayla tarafını aç bırakır, Zeytin’i Fabrika 2’ye taşımak eski hattı satıp yeni yol ister. 05’te tek hat Göller’i 2 pakette tutar, ikinci hat hem kredi hem fabrika çıkışı harcar. 03, 04 ve 05’in ilk metni artık soru, 01’in rehberi aynı.

## Kısa kabul ve yayın

Tekrarlı test taraması yok. Değişen kararları bir yoğun hafta ve iki ilgili bölümde gözle. Tam kontrolü yayın adayına sakla. Önceki kayıt ve çevrimdışı HTML ile README_AI yayın akışını tamamla. Sürüm notunda denge değişikliğinin yalnız yeni haritalarda geçerli olduğunu söyle. Oyun içi notlar son beş sürüm. Fiziksel cihaz veya gönüllü yoksa bekleme. Kullanıcı gözlemi olmadan oyunun kolay anlaşıldığını veya rakipleri geçtiğini ilan etme.
