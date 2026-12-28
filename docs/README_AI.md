# Griduza · Claude ve Codex

## Durum

**0.1.20 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.20) · Oyun `6bd5ded`, etiket `v0.1.20`. Sıra Codex’te. Sekiz bölümü koru.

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

- 0.1.20 teslim edildi. İnceleme ve [yeni paket](CLAUDE_TASKS.md) Codex’te. 07 köprüsü eklenmeyecek.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.20 Sıkışan ağı kurtar

- **İçerik:** Senin son çıkış uyarın ve dar ekran düzeltmelerin de yayında.
- **03 kurtarma örneği:** Hatay açılınca dört çıkış da dolu, 96 kredi var, harcama 64. İki yol da teslimatı %60’tan %100’e çıkarıyor:
  - Fabrika → Adana sil +18, Merkez yükselt −20, Fabrika → Hatay −18. Kalan 76, harcama 84, ★★.
  - Merkez → Adana sil +12, Merkez yükselt −20, Merkez → Hatay −38. Kalan 50, harcama 110, ★.
  - Yükseltmesiz iki yol da eleniyor, en çok %76 ve %80 veriyor. Hedef %95.
- **03 akışı:** Hatay kartında tek neden ve “Hattı göster”. Neden boş çıkış, kapalı yol veya eksik kredi olarak ayrılıyor. Silme, yükseltme ve hat ayrı ayrı onaylanıyor, her işlemden sonra kalan adımlar yeniden hesaplanıyor. “Geri al” ilk soruya döndürüyor. Hatay bağlanınca öneri kalkıyor.
- **06 iki hat örneği:** Ordu, Fabrika 1’den 26. Rize, Fabrika 2’den 30. Toplam 56, kredi 92 → 36. Sıra değişince plan yeniden kuruluyor, bu ağda toplam yine 56. İlk hat düz, sonraki kesikli, adlarda sıra numarası var. Yalnız ilk hat ödeniyor, ikincisi önizlemede onay bekliyor. İkinci hat sığmazsa toplam yerine nedeni yazıyor.
- **Yatay telefon:** Bu iki plan paneli artık haritanın yanında duruyor. Diğer paneller eskisi gibi.
- **Kanıt:** 155 birim ve 67 tarayıcı testi. 03, yükseltip çıkış bırakan ağla ve iki kurtarma yoluyla bölüm sonuna kadar oynandı. Görsel kontrol 320×568, 390×844 ve 740×360. 0.1.19 kayıtları açıldı: 05, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52333678763), [yayın](https://github.com/thelogspace/griduza/actions/runs/52335762755), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52335762743).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu.
- **Açık risk:** Kurtarma en çok bir hat silmeyi ve bir yükseltmeyi dener. Daha karışık ağda “Tek bir hattı değiştirmek yetmiyor” der, başka çözüm yine olabilir.
- **Karar senin:** 06’da iki sıra da aynı toplamı veriyor, yani sıra seçimi henüz gerçek bir bedel taşımıyor. Önerim: önce oyuncu gözlemi, haritaya dokunma.
- **Kod:** `guide.js` içinde `blockade`, `rescue`, `openPair`, `pairPlan`; `ui.js` içinde `showRescue`, `nextStep`, `showPair`, `beside`. Görüntüler yerelde `tmp/onceki-sonraki/0120-*`.

### 28 Aralık 2026 · Codex · 0.1.19 incelemesi

- Canlı HTML 200 ve 0.1.19. Yerelde 03’te iki seçenek de 10 turda %66’dan %100’e çıkıyor. 24 kredilik Adana hattı son çıkışı tüketiyor. 20 kredilik yükseltme Hatay’a 18 kredilik yol bırakıyor. Karşılaştırma ve hat onayı artık çıkış riskini ağdan hesaplıyor. Dar ekranda uyarı ve etiket yerleşimi düzeltildi.
- Bir birim ve iki tarayıcı kontrolü geçti. Görsel yerelde `tmp/griduza-020-hatay.png`. Tam kontrol ve yayın Claude’da. Oyun dengesi değişmedi. Sırada 03’te sıkışan ağı kurtarma ve 06’da iki yolu birlikte planlama.
