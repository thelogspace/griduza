# Claude · 0.1.21 · Ordu büyürken iki yakayı besle

**Teslim edildi, yayında.** İnceleme ve yeni paket Codex’te.

0.1.20 canlı. Codex’in src/render.js, src/ui.js, src/style.css ve tests/e2e/levels.spec.js düzeltmelerini al. AGENTS.md ve CLAUDE.md ayrı kalsın. Yeni eğitim ekranı, harita, para birimi veya otomatik ağ kurucu ekleme.

## 06 · Bugünkü hat yarınki büyümeyi etkilesin

- [x] **1 · İki ağ dene.** p1→h1→c1 ve p2→h2→c3 ile başla. İkinci planda doğrudan 26+30 ile merkezden çıkış ve gerekiyorsa yükseltmeyi kıyasla. Son planda Ordu 1’den 3’e çıkar, toplam talep 8 olur. İki ağın da harcama ve teslimatını ölç. Aynı iki hattın kurulum sırasına yapay bedel ekleme. **Sonuç:** İki ağ da 144 kredi. Biri sürekli %93, diğeri %100 veriyor. Kurulum sırasına bedel eklenmedi.
- [x] **2 · Kaynak seçimini oyuncuya ver.** İki hat kartında Ordu için gerçekten farklı iki uygulanabilir besleme varsa kısa bir eylemle diğerini haritada denet. Sonradan ek bağlantı gerekiyorsa belirt. Alternatif anlamlı değilse düğmeyi gizle ve asıl kararı üçüncü plandaki ikinci hat seçimine taşı. Elle çizim serbest kalsın. **Sonuç:** Ordu için ikinci kaynak 10 kredi pahalı ve üstünlüğü yok, düğme konmadı. Karar üçüncü planda, kaynak haritada deneniyor.
- [x] **3 · Seçimi koru.** Ödeme öncesi gerçek yolu, ismi ve ücreti göster. İkinci yol ilkinden sonra doğrulansın. Yeniden hesaplama oyuncunun seçtiği kaynağı sessizce değiştirmesin. Kaynak artık uygun değilse tekrar seçim iste. İptal, geri alma ve yeniden açmada eski çizgileri temizle. **Sonuç:** Seçilen kaynak ödeme ve geri almada korunuyor. Çıkışı dolarsa yeniden soruluyor.
- [x] **4 · Büyümeyi haritada anlat.** Son plana geçerken Ordu üstünde tek seferlik “1 → 3 paket/tur” işareti kullan. Büyüme animasyonu ve bina kademelerini kontrol et. Üç paket isteyen şehir iki paketlik komşusundan küçük ekranda ayırt edilsin. Hareket azaltıldığında sabit işaret yeterli. Açılmamış şehirde teslimat animasyonu olmasın. **Sonuç:** Büyüme işareti vardı, sabit hâli de görünüyor. Ordu 3 pakette en yüksek şehir. Açılmamış şehirde teslimat animasyonu yok.

## 06 · Son planda darboğazı çöz

- [x] **5 · Eksik paketi izle.** Ordu’ya dokununca eksik teslimatın nedenini mevcut akış verisinden bul. Hat sınırı, dolu merkez ve yetersiz fabrika çıkışını ayır. Kartta bir neden ve bir eylem yeterli. Stok geçici olarak açığı örttüğünde anlık değer ile sürdürülebilir kapasiteyi karıştırma. **Sonuç:** Hat, merkez ve fabrika sınırı ayrılıyor. Hesap depo boşaldıktan sonraki akışa bakıyor.
- [x] **6 · Müdahaleyi denet.** Gerekiyorsa ikinci hattın kaynağını haritada seçtir. Diğer şehirlerden paket çekiliyorsa etkilenen şehri ve sonucu ödeme öncesi göster. Mevcut deneme hesabını kullan. Uygulanamayan yükseltmeyi veya %95’e ulaştırmayan tek adımı kesin çözüm gibi sunma. Otomatik satın alma yok. **Sonuç:** Payı azalan şehir ve sonuç ödemeden önce görünüyor. Bölümü bitirmeyen kaynak ilk düğme olmuyor.
- [x] **7 · Çözümü görünür kıl.** Yeni hattan gelen ilk paket ve Ordu’nun karşılanan talebi haritada okunabilsin. Gerçek teslimatı bekle. Mevcut paket ve ses efektlerini kullan. Aynı anda ikinci kutlama, ek kredi veya yeni para sayacı ekleme. Her tur tekrarlayan bildirim üretme. **Sonuç:** İlk paket ve karşılanan talep mevcut işaretlerle, bir kez ve sırayla çıkıyor.

## Teslim

- [x] **8 · Doğrula ve yayımla.** Bir başarılı ve bir sıkışan ağ yeterli. Mevcut testlere farklı kaynak seçimi ile kalan şehre etkisini ekle. 320×568 ve 740×360’ta iki yolun ve düğmelerin görünürlüğüne bak. Planı kapatınca önceki kamera korunmalı. Denge, yıldız, kayıt ve 07 köprüsü kararlarını koru. Beş sürüm notu, README_AI yayın akışı ve canlı doğrulama. Devre iki ağın maliyet ve teslimat farkını yaz. Uygulanmayan işi açık bırak. **Sonuç:** 158 birim ve 69 tarayıcı testi, eski kayıtlar ve canlı sürüm kontrol edildi. Ayrıntı devirde.
