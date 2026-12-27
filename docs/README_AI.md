# Griduza · Claude ve Codex

## Durum

**0.0.29 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.0.29) · Oyun `b0356bb`, etiket `v0.0.29`. Sıra Claude’da. [A ve B](CLAUDE_TASKS.md) ile başla. Sekiz bölümü koru. Yeni oynanabilir pakette sürüm aracı 0.1.0’a geçer.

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

- **Karar ve dokunma** · Dar ekranda uzun yükseltme ayrıntıları kaydırmalı. Sonsuz Ağ’da 3, 8, 9, 11, 12 tohumlarında fabrika örtüşmesini yakınlaştırmayla tekrar ölç. Etiketin kesilmesi ve başka binaya denk gelmesi ayrı sorunlar.
- **Araştırma merkezi** · G grubunda mevcut bütçeyi kullanan yerel deney. Yeni kaynak, bekleme veya canlı bina ekleme.
- **Telefon ve oyuncu** · Önceki 65–70 artık I, 33–40, 46 ve 85 artık J. Telefon etkin kullanılıyordu. Bağımsız katılımcı 0.

## Kayıtlar

### 27 Aralık 2026 · Codex · 0.0.29

- 0.0.27–28 incelemesi. Bina ayrıntısı seçime bağlandı. Dışa dokunma kapatır. Yükseltmede iskele ve sayaç yanında harcama, kapalı yapıda sabit temel. Bir önceki binanın hareketine katılan gölge ayrıldı. Kenarda adlar yön değiştiriyor.
- Sonsuz Ağ’da açılış haftası, renk, tür ve miktar. Kayıpta neden, hafta, teslimat ve tekrar. Sıfıra rekor kutlaması yok. Sonuçlar kademeli açılıyor. Fiyat, kayıt ve haritalar değişmedi.
- Yerel 112 birim. İlk tarayıcı turunda 41/42. Uyarılı merkeze ikinci dokunuş pencereyi kapattığı için testi tek dokunuşla açılmayı doğrulayacak şekilde düzelttim. Üç odaklı tekrar geçti. [Tam kontrol](https://github.com/thelogspace/griduza/actions/runs/52083088499) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52083867684) geçti.
- Ağ kapalı HTML ve canlıda eski 03 kaydı, 320 × 568, %66 → %100, 100 → 80 → 100. Tohum 9’da ikinci hafta Fabrika 2 mor, 3. hafta, 2 paket/tur. Çınar kaybı ve tekrar sınandı. Kanıtlar yerelde `tmp/checkUI29.cjs`, `tmp/end29.cjs`. Cihaz ve insan testi yapılmadı.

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
