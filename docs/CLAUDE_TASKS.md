# Claude · 0.1.19 adayı · Sorunu gör, iki çözümü karşılaştır

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

0.1.18 canlı. Codex’in yerel src/results.js, src/ui.js, src/style.css, src/levels içindeki yedi tanıtım ve tests/e2e/levels.spec.js değişikliklerini al. Görseller tmp/griduza-019-\*.png. AGENTS.md ve CLAUDE.md ayrı. Kartları tekrar tasarlama. Yeni davranışı bu ekranların içinde tamamla.

## 03 ve 04 · Aynı sorunu iki yolla çöz

- [x] **1 · 03’te karşılaştırmayı kur.** Adana büyüdüğünde mevcut merkez paneli 20 kredilik yükseltmeyi ve fabrikadan hat çizme seçeneğini sunuyor. İkinci seçeneğin gerçek doğrudan hattını, merkezden beslenen ve eksik paket alan şehirler arasından bul. Sadece geçerli yol varsa maliyetini ve kim için olduğunu göster. Tek geçerli hedef varsa ilk dokunuşta önizlemeyi o şehirde aç. Serbest çizimi koru. **Sonuç:** Merkez panelinde “Yükselt · 20 kredi” ve “Adana hattı · 24 kredi” yan yana. Hat ilk dokunuşta önizlemede açılıyor, serbest çizim duruyor.
- [x] **2 · Etkiyi aynı süreyle ölç.** İki yatırımı aynı ağdan ve aynı 10 tur üzerinden trialUpgrade ve trialLine ile karşılaştır. Fiyat ve karşılanan talep yüzdesi aynı düzende okunsun. Mevcut tur ile sonraki aşamayı karıştırma. Bir şehir eksik alacaksa bunu göster. İki seçim de yararlıysa oyuncu karar versin. İkinci bir açıklama paragrafı ekleme. Hesap yalnız panel açılınca çalışsın. **Sonuç:** İki yatırım aynı ağdan, aynı 10 turda, tek tabloda. Kaybeden şehir varsa yazıyor. Hesap yalnız panel açılınca.
- [x] **3 · Önizlemeyi güvenli tut.** Hat önerisi ilk dokunuşta para kesmez. Vazgeçince eski seçeneklere dönülebilsin. Geri al, yeni ağ, kapalı çıkış ve eksik bakiye durumunda geçersiz fiyat verme. Tahmin için kullanılan rota ile onaylanan rota aynı olmalı. Farklı yol çizildiğinde eski tahmini temizle. Yükseltme doğrudan işlemse fiyatını düğmede göster. **Sonuç:** Ödeme ikinci dokunuşta. Vazgeç eski seçeneklere dönüyor. Yalnız kurulabilen hat öneriliyor, tahmin ile onay aynı rota.
- [x] **4 · 04’te kaynağı haritada anlat.** Konya paneli kaynakları vurguluyor. Mevcut iki fabrika ağının gönderdiği ve ihtiyaç duyulan paketleri küçük, açıkça etiketlenmiş iki satıra indir. Eksik tarafta hangi kaynağın sınırda olduğunu belirt. “Başka kaynağı dene” ile önce ve sonra farkını gör. Simülasyon düzelme göstermiyorsa kazanç işareti verme. 04’e 07’nin ücretli tek adım değiştirme komutunu açma. **Sonuç:** Konya’da iki etiketli satır, eksik tarafta “üretim sınırda”. Kazanç yoksa kutu gri. 07’nin tek adımı 04’te kapalı.

## Bilgi ekranları ve geri bildirim

- [x] **5 · Şehirde bir sonraki adım.** Şehirde gelen paket ile depodan karşılanan talebi ayır. Yalnız gerçek akış biliniyorsa gelen miktarı göster. Depoda biriken paketler nedeniyle gelen miktar talepten yüksek olabilir. Buna yanlış başarı veya kayıp rengi verme. Uyarı kaynağına dokununca ilgili hat ya da merkez vurgulansın. Yeni bir sürekli işaret katmanı ekleme. **Sonuç:** Gelen ile depo ayrı. Fazla gelen paket renk almıyor. “Haritada göster” kaynağı parlatıyor.
- [x] **6 · Fabrika ve hat.** Mevcut üç sayılık kartları koru. Fabrikada üretim sınırı, gerçekleşen çıkış ve depo doluluğu birbirine karışmasın. Giriş ve çıkış ortalamalarının kaç turu kapsadığını kısa bir açıklamayla belirt. Hat kaynağı, varışı ve kapasite sorunu aynı anda anlaşılsın. Sonsuz Ağ’da genişletme önerisi, fiyatı ve beklenen fark küçük telefonda görülebilsin. **Sonuç:** Ortalamanın kaç turu kapsadığı yazıyor. Dolu depoda “üretim durdu”. Genişletme önerisi küçük ekranda önde.
- [x] **7 · Yükseltmenin karşılığı.** Merkez yükselince yeni kat veya yükleme alanı kısa bir kurulum hareketiyle belirsin. Mevcut animasyonda bu zaten okunuyorsa yeniden yazma. Ücret şehir adını kapatmasın. Önceki tahmini başarı diye göstermek yerine akış gerçekten düzeldiğinde mevcut düzelme bildirimini kullan. Hareket azaltıldığında bina son hâliyle hemen görünmeli. **Sonuç:** Mevcut iskele ve kat hareketi yeterli, değiştirilmedi.

## Teslim

- [x] **8 · Hedefli kontrol ve yayın.** 03’te iki yatırımın gerçek fiyat ve etki örneğini devre yaz. 04’teki kaynak satırları, bir fabrika ve bir hat ekranını görsel kontrol et. 320 × 568’de en uzun tanıtım ile yükseltme ve Depo ve bütçe açılımı erişilebilir olsun. Yeni içerik için kısa testler, yayın adayında tam kontrol bir kez. Son beş sürüm, tek HTML, develop → aynı commit main ve etiket, Pages, 0.1.18 kaydı. GDD ve yerel görüntüleri depoya ekleme. **Sonuç:** Örnekler devirde. Testler ve yayın tamam.

07’ye köprü ekleme. Mevcut denemede iki ücretli seçenek de 160 krediye sığmadı. Önceki yıldız, talep ve harita kararları aynı kalacak. Yeni genel panel sistemi, yeni para veya bağımlılık yok. Çalışmayan deney diğer işleri durdurmasın.
