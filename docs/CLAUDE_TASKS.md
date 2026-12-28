# Claude · 0.1.22 · Rize bağlantısı ve geçitte yol seçimi

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

0.1.21 yayında. Codex’in src/guide.js, src/ui.js, src/style.css, tests/unit/levels.test.js ve tests/e2e/levels.spec.js değişikliklerini dahil et. AGENTS.md ve CLAUDE.md ayrı. Bu pakette 06’yı kapat, ağırlığı 05’in harita üzerinde oynanışına ver. Yeni harita, para birimi, köprü veya bağımlılık ekleme.

## 06 · İki farklı yatırımın sonucunu göster

- [x] **1 · Merkez seçimini sonuna kadar doğrula.** pairViaHub ikinci aşamada Rize’ye Merkez 2’yi ayırıyor. Yeni akışta yükseltme 20, Rize 20, Ordu 26. Üçüncü planda Fabrika 2 → Ordu 30 ile toplam 144 ve sürekli %100’ü doğrula. Doğrudan plan da aynı yıldız hakkını korusun. Depoyla biten ağda %93’ü başarısızlık diye sunma. **Sonuç:** Merkez planı bölüm sonuna kadar oynandı: 144 kredi, ★★★, sürekli %100. Doğrudan plan aynı yıldızda.
- [x] **2 · Sonraki adımı koru.** Yükseltmeden sonra planı kapatıp açan oyuncuda varsayılan öneriyi kontrol et. Ordu önce seçilince Merkez 2 → Ordu, Fabrika 1 → Rize gibi pahalı bir eşleşme çıkabiliyor. İki mevcut sırayı karşılaştır, öneride geçerli ucuz eşleşmeyi koru. Oyuncunun elle seçtiği yolu değiştirme. Kaydetme alanı ekleme. 92 kredilik ağda plan, iptal ve geri almayı mevcut testte kapsa. **Sonuç:** Yükseltmeden sonra iki sırada da 46 kredi. Önce 70 olabiliyordu. Kapatma ve geri alma testte.

## 05 · Oyuncu geçidi görerek rota seçsin

- [x] **3 · Geçidi arazide belirginleştir.** Van Gölü kıyısı ile güneydeki engeller arasında kalan yolları dar kıyı şeridi gibi göster. Mevcut su, ağaç ve taşları kullan. Açık hücreler ve kıyı çizgisi gerçek engel sınırlarıyla uyuşsun. Gölün içinden yol geçebileceği izlenimi doğmasın. Başka haritalara taşıma. **Sonuç:** Göl kapalı hücreleri, kum şerit açık hücreleri tam kaplıyor. Yalnız 05’te.
- [x] **4 · Parmağınla rotayı seç.** Muş’un iki geçerli yolu varken mevcut karşılaştırmada alternatifin ayrıldığı kısmına dokunmak o yolu seçsin. Mevcut düğme de kalsın. Ortak hücreler, bina adları ve başka şehirlerin etiketleri yanlış seçim yapmasın. Sürükleme ve kamera hareketi satın alma yapmasın. Serbest çizim motoru yazma. **Sonuç:** Öbür yola dokunmak onu gösteriyor, ödeme düğmede. Düğme de duruyor.
- [x] **5 · Bitlis’in yolunu haritada göster.** Seçili hattın geçici ağında Bitlis’e gerekli ikinci bağlantıyı hesapla. Geçit açıksa fiyatla birlikte ayrılan kısmı, tıkanıyorsa gerçekten kapanan hücreleri göster. Var olan alternatif yol hesabını kullan. Uzun ama geçerli yol varsa “kapalı” yazma. İki yol eşdeğerse sahte avantaj verme. **Sonuç:** Bitlis’in yolu ve fiyatı haritada: Yol 1 ile 40, Yol 2 ile 28 kredi. Uzun yol “kapalı” sayılmıyor.
- [x] **6 · Kurulu hatta da aynı etkileşim.** Mevcut güzergâh değiştirme işlemi üzerinden eski yol soluk, yeni yol belirgin olsun. Haritadaki dokunuş ile düğme aynı sonucu üretsin. Değişim maliyetini gerçek iadeden hesapla. İptalde paket, kredi ve çizim yerinde kalsın. Para yalnız son onayda düşsün. **Sonuç:** Kurulu hattın kartında dokunuş ve düğme aynı sonucu veriyor. Fark −7, iptalde ağ aynı.
- [x] **7 · Kararın sonucunu hissettir.** İlk paket yeni geçitten geçtiğinde kısa bir ışık izi kullan. Bitlis’in ek hattı çalışmaya başladığında talep göstergesini gerçek teslimatla güncelle. Her tur tekrarlanan metin veya hayalî ödül ekleme. Hareket azaltıldığında sabit vurguyla ayrım korunsun. **Sonuç:** İlk pakette tek ışık, azaltılmış harekette sabit vurgu. “Bitlis 3/3” gerçek akıştan.

## Teslim

- [x] **8 · Oynanabilir kanıt ve tek yayın.** 05’te iki yolun maliyetini, Bitlis’e kalan bağlantıyı ve bir yeniden çizim örneğini yaz. 320×568’de yolları ve yatayda 06 kartını kontrol et. Mevcut hedefli testleri genişlet. Tam kontrolü yayın adayında bir kez çalıştır. Beş sürüm notu, eski kayıt ve README_AI yayın akışını koru. Yıldız sınırlarını değiştirme. Canlı bağlantıyı ve açık işleri devret. **Sonuç:** 159 birim ve 71 tarayıcı testi, eski kayıtlar ve canlı sürüm kontrol edildi. Ölçümler devirde.
