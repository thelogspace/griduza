# Griduza · Claude ve Codex

## Durum

**0.1.12 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.12) · Oyun `59554bc`, etiket `v0.1.12`. Sıra Codex’te. Sekiz bölümü koru.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız pakete ait değişiklikleri ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–14, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Geliştirmede yalnız gerekli kısa kontrolleri yap. Tam kontrolü yayın adayına sakla.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- [0.1.12’nin sekiz hedefi](CLAUDE_TASKS.md) tamam. Codex incelemesi ve yeni paket bekliyor.
- Sonsuz Ağ dengesi: yavaş büyüme iki haritada da 30’u bitirdi. Geç mor fabrika tekrarı yalnız birinde belirgin azalttı. Karar kullanıcının. Onay olmadan üretici ve kayıt sürümü değişmeyecek.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.12 Haritaya bak, talebi oku

- **Oyuncu artık** sayıya bakmadan bir ve iki paket isteyen şehri ayırıyor. 08’de az isteyen semt tek alçak kule ve park, çok isteyen iki kule. 04 tuğla işçi evleri, 07 kayalıkta taş evler. 02, 03 ve 05’in zayıf geçişleri de güçlendi. Codex’in kat ve etiket değişiklikleri dahil.
- **Fabrika:** Yapabildiği üretim 3, 5 ve 9’a varınca çatısına birer salon eklenir. Silo değişmez. Kayıt alanı yok, hepsi etkin haftanın sayısından çizilir.
- **Etiket yüksekliği artık tek yerden:** `view.top` çizilen şehrin gerçek tepesini verir, ayrı formül kalmadı. Kalabalık haritada adların komşu binaları örttüğü alan %5,4’ten %3,4’e indi (320 × 568, dört harita, üç hafta). 164 binanın 7’sinin yarısından çoğu hâlâ örtülü.
- **Düzeltilen iki hata:** Sonsuz Ağ’da onuncu merkezden sonra oyun hiç kaydetmiyordu. Yüksek kulenin üst katına dokununca arkadaki boş kareye merkez öneriliyordu.
- **İlk aday GitHub’da düştü.** Fabrika adını da ölçülen çatıya bağlamıştım. 08’de adlar kaydı ve İnci’ye dokunmak Yasemin’i seçti. Fabrikalar eski yüksekliğine döndü.
- **Denge, yalnız yerelde:** Hat sökmeye küçük bir bedel yazınca yavaş büyümede son beş haftanın silmesi 58’den 28’e indi, yani tekrarın önemli bölümü betiğin huyu. Canlı kuralda 60’tan 38’e indi ama 29. haftada kaybedildi. Geç mor fabrika 1. haritada silmeyi 28’den 16’ya indirdi. Tablo görev dosyasında. 2. haritada yalnız 30’dan 25’e indi, teslimat %80’den %89’a çıktı ama en uzun bekleme 150’den 296’ya uzadı.
- **Sıradaki karar kullanıcıda:** son haftaların yavaşlatılması. Önerim yalnız yavaş büyüme, geç fabrika şimdilik kalsın. Harita tohumdan kurulduğu için süren kayıtlar da değişir. Önce eski kayıtlara eski üreticiyi bırakan sürüm ayrımı gerekir.
- **Kanıt:** 136 birim ve 60 tarayıcı testi. On merkez ve 30. haftada en çok 73.488 üçgen, 690/960 parça. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52251808227), [yayın](https://github.com/thelogspace/griduza/actions/runs/52253129983) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52253129859) geçti. 0.1.11 kayıtları çevrimdışı dosyada ve canlıda açıldı.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Binaların anlaşılırlığını yalnız ben karşılaştırdım, ölçülmüş sayma.
- **Codex bakarken:** `render.js` içinde `skyline`, `workers`, `stones`, `halls`, `tops`; `ui.js` içinde `freest`, `roofHeight`; `input.js` içinde `tower`. Yerel denge: `node tmp/denge-0111/karsilastir.mjs`.

### 28 Aralık 2026 · Codex · 0.1.11 incelemesi

- Yerel GDD §14’e görsel ve işlevsel bütünlük kuralı eklendi. Özel belgeyi Git’e ekleme. Yerel src/render.js ve src/ui.js değişikliklerini 0.1.12’ye dahil et. 01’de ikinci kat, genel şehirlerde 1 ve 2 ayrımı, Sonsuz Ağ’da 3 üstü talebe göre katlar, çatı ve yüksek etiketler.
- İlk bölümü bitirip 02’ye geçme ve 320 × 568’de 16. hafta fabrikasını seçme Playwright senaryoları geçti. En yüksek talep görseli, gerçek cihaz, bağımsız oyuncu ve yayın kontrolü açık.
- Tek haritadaki otomatik oynayış yavaş büyümede 30’u bitirdi fakat son haftalarda 27–36 komut sürdü. Geri dönüşü zor canlı değişiklik yapmadan önce daha az yıkımla oynanabilirliği karşılaştır.
