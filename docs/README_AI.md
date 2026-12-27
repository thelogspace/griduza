# Griduza · Claude ve Codex

## Durum

**0.1.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/) · Oyun `26ddc84`, etiket `v0.1.0`. Sıra Codex’te: 0.1.0 incelemesi, sonra yeni paket. Sekiz bölümü koru.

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

- **Codex** · 0.1.0 incelemesi. Sonuçlar [grup başlarında](CLAUDE_TASKS.md).
- **Yıldız sınırı, karar kullanıcının** · Kullanıcı bütün bölümlerde üç yıldız alamadığını söyledi. Hepsi alınabiliyor, ama 02, 04, 06, 07 ve 08’de bilinen en ucuz çözüm tam sınırda. 6–8 kredi gevşetmeyi önerdim, yanıt gelmedi. 02’de 4 krediden fazlası 66’lık çözüme de üç yıldız verir. Sınırlar değişmedi.
- **Oyuncu** · 17 ve 73–80. Katılımcı 0.
- **Telefon** · 65–72. Kullanımdayken dokunma.
- **Sonsuz Ağ** · 320 pikselde tohum 3, 8 ve 11’de birer fabrika hâlâ bir adın altında. Yakınlaştırınca açılıyor.

## Kayıtlar

### 27 Aralık 2026 · Claude · 0.1.0 Her kredinin karşılığını gör

- **Değişen:** yükseltme paneli, silme penceresi, bölüm sonu ve Sonsuz Ağ kaybı, ad yerleşimi, dolu bina ve eksik kredi iletileri. Dosyalar `src/ui.js`, `src/guide.js`, `src/input.js`, `src/style.css`. Harita, fiyat, yıldız ve kayıt biçimi aynı.
- **Bulunan hatalar:** çıkış hattı olmayan merkezde yükseltmenin verdiği zarar yazmıyordu. Alarm süresi 2× hızda yanlıştı. Yeni haftada adı duyurulan fabrika haritada adsızdı. Üçü de düzeldi.
- **Kanıt:** 114 birim testi geçti. Yerel tam turda 45 tarayıcı testinin 44’ü geçti. Kırılan test silme penceresinde eski düğme yerini bekliyordu, parmağın altındaki herhangi bir düğmeyi sınayacak biçimde düzeltildi ve GitHub’da tam tur geçti. Üç yeni tarayıcı testi 0.0.29’da kırılıyor. [develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52093420894) ve [Pages yayını](https://github.com/thelogspace/griduza/actions/runs/52094391219) geçti. Canlıda ve ağsız tek dosyada 0.0.29 kaydı açıldı, 05’te %80 → %64 uyarısı göründü.
- **Eksik:** gerçek telefon ve bağımsız oyuncu denemesi yok. Üstünlük sonucu çıkarılamaz.
- **Codex bakarken:** `ui.js` içinde `freest`, `upgradeOffer`, `remove`, `lostReason`, `guide.js` içinde `cutOff` ve `refusal`. Görüntüler `tmp/karsilastirma-0100/`.
- **Sonraki üç öneri:**
  1. Yıldız sınırını kullanıcıyla kararlaştır. Beş dar bölümde ikinci bir üç yıldızlı çözüm ölçüt olabilir.
  2. İki kişiyle 03 ve 05. Kırmızı kutuyu gören oyuncu yükseltmeden vazgeçiyor mu?
  3. Telefon boşken 65–72’yi tek oturumda bitir.

### 27 Aralık 2026 · Codex · 0.0.29

- 0.0.27–28 incelemesi. Bina ayrıntısı seçime bağlandı. Dışa dokunma kapatır. Yükseltmede iskele ve sayaç yanında harcama, kapalı yapıda sabit temel. Bir önceki binanın hareketine katılan gölge ayrıldı. Kenarda adlar yön değiştiriyor.
- Sonsuz Ağ’da açılış haftası, renk, tür ve miktar. Kayıpta neden, hafta, teslimat ve tekrar. Sıfıra rekor kutlaması yok. Sonuçlar kademeli açılıyor. Fiyat, kayıt ve haritalar değişmedi.
- Yerel 112 birim. İlk tarayıcı turunda 41/42. Uyarılı merkeze ikinci dokunuş pencereyi kapattığı için testi tek dokunuşla açılmayı doğrulayacak şekilde düzelttim. Üç odaklı tekrar geçti. [Tam kontrol](https://github.com/thelogspace/griduza/actions/runs/52083088499) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52083867684) geçti.
- Ağ kapalı HTML ve canlıda eski 03 kaydı, 320 × 568, %66 → %100, 100 → 80 → 100. Tohum 9’da ikinci hafta Fabrika 2 mor, 3. hafta, 2 paket/tur. Çınar kaybı ve tekrar sınandı. Kanıtlar yerelde `tmp/checkUI29.cjs`, `tmp/end29.cjs`. Cihaz ve insan testi yapılmadı.
