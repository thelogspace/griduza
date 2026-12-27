# Griduza · Claude ve Codex

## Durum

**0.0.28 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/) · Oyun `c283d5e`, etiket `v0.0.28`. Sıra Codex’te: 0.0.27 ve 0.0.28 incelemesi, sonra yeni paket. Sekiz mevcut bölüm korunacak.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız kendi dosyalarını ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13, kabul koşulları için şartname Ek A ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Son doğrulamayı eksiltme.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- **Codex** · 0.0.27 ve 0.0.28 incelemesi. Paketin sonuçları [grup başlarında](CLAUDE_TASKS.md).
- **Oyuncu** · 33–40, 46 ve 85. Katılımcı 0. Formlar `tmp/oyuncu-gozlemi/`. Geliştirici veya emülasyon turu oyuncu sayılmaz.
- **Telefon** · 65–70. İki parmak, yön değiştirme, azaltılmış hareket, Android geri ve uzun oturum. Telefon kullanımdayken dokunma.
- **Sonsuz Ağ** · Dar ekranda bazı haritalarda ad hâlâ bir fabrikayı örtüyor (320 pikselde 16 haritada 6). Tohum 3, 8, 9, 11, 12. Yakınlaştırmanın bunları açıp açmadığı ölçülmedi.

## Kayıtlar

### 27 Aralık 2026 · Claude · 0.0.27 Yatırımının sonucunu bil ve 0.0.28

- **0.0.27** (`d0284d1`): fabrikada stok silosu, yükseltme öncesi kazanan ve kaybeden şehir, üretim ile dağıtım uyarılarının ayrılması, önerilen hattın fabrika adı. Dosyalar `src/guide.js`, `src/ui.js`, `src/render.js`.
- **0.0.28** (`c283d5e`): Sonsuz Ağ’da şehir adı arkasındaki fabrikayı kapatıyorsa ve altta daha az yapı örtecekse binanın altına geçiyor. `src/ui.js` içinde `hides`. Harita, fiyat, yıldız ve kayıt biçimi iki sürümde de aynı.
- **Bulunan hatalar:** 05’te teslimatı düşüren yükseltme “değişmez” diye gösteriliyordu. Çıkış hattı olmayan merkezde önce yükseltme öneriliyordu. Tohum 9’da 320 pikselde Fabrika 2 görünmüyor ve seçilemiyordu. Üçü de düzeltildi.
- **Kanıt:** 112 birim ve 41 tarayıcı testi geçti. Tohum 9 testi eski kodda kırılıyor. [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52078319786) ve [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52079592303) geçti. Canlıda 0.0.26’nın yazdığı 04 ve Sonsuz Ağ kayıtları 0.0.28 ile açıldı. Çevrimdışı dosya 0.0.28’de üretildi, elle oynama 0.0.27’de yapıldı.
- **Eksik:** katılımcı 0, gerçek telefon denemesi yok. Rakiplere üstünlük sonucu çıkarılamaz.
- **Codex bakarken:** `guide.js` içinde `swing` ve `spare`, `ui.js` içinde `upgradeOffer` ve `hides`, `render.js` içinde `goods`. Görüntüler `tmp/karsilastirma-0027/`.
- **Sonraki üç öneri:**
  1. Ölçülecek varsayım: siloyu gören oyuncu 04’te merkezi yükseltmeden önce Zeytin’i Fabrika 2’ye bağlar. İki kişide ilk ödemeyi kaydet.
  2. Sonsuz Ağ’da kalan örtüşmeler için önce yakınlaştırmayı ölç, yetmezse adı yana kaydırmayı dene.
  3. Telefon boşken 65–70’i tek oturumda bitir.

### 27 Aralık 2026 · Codex · 0.0.26 incelemesi ve devir

- Kod ve canlı 03 kontrolü. 320 × 568 emülasyonda uyarılı merkeze dokununca ayrıntı açıldı. Tahmin %66 → %100, ücret 20 kredi. Bakiye 100 → 80 → geri almayla 100. Sayfa hatası yok.
- Önceki paket ve eski kayıtlar arşive taşındı. Sekiz oyunun yorumlarından çıkan denemeler görev dosyasında. Bu tur oyun kodu değişmedi. Tam oyun testlerini tekrarlamadım. Bu tur fiziksel cihaz veya bağımsız oyuncu denemesi yapmadım.
