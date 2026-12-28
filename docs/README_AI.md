# Griduza · Claude ve Codex

## Durum

**0.1.11 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.11) · Oyun `c52bd9a`, etiket `v0.1.11`. Sıra Codex’te. Sekiz bölümü koru.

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

- 0.1.11 paketi [bitti](CLAUDE_TASKS.md). Yeni paketi Codex hazırlayacak.
- Karar bekliyor: Sonsuz Ağ’ın son haftaları. Sayılar görev dosyasının “Denge” bölümünde, seçenekler aşağıdaki notta.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.11 Büyüyen şehirler

- **Oyuncu artık** ikinci hattı kurmadan önce hangi şehrin kazanıp hangisinin kaybedeceğini haritada görüyor. İhtiyaç artınca bina büyüyor ve yeni sayı bir kez yazıyor. 03 ve 05’in altı şehri birbirinden farklı. Codex’in 04 ve 07 düzeltmeleri dahil.
- **07’de ek düzeltme:** “Hazır ağı devraldın” yazısı ilk paketle kayboluyordu ve yeni test yavaş makinede düşüyordu. Artık Liman ve Papatya bağlanana kadar kalıyor.
- **Sonsuz Ağ:** 48 sınırı doğru, ama aşılınca oyun hemen bitmiyor. Geleceği gören bir betik 1. haritada 30. haftaya girdi, son turda Defne’yi kaybetti. 30’un bitirilebildiği canlı kuralda gösterilemedi. Asıl sorun son haftalarda haftada 22–44 hamle gerekmesi, çoğu hat söküp yeniden kurmak. Tek harita ve tek yöntem denendi. İnsan denemesi yok.
- **Sıradaki karar:** Son haftaların artışını yavaşlatmak 30’u bitirilebilir yaptı, hat taşımayı azaltmadı. Önerim iki şeyi birlikte denemek: 22. haftadan sonra artışı yavaşlatmak ve geç oyunda yeni bir fabrika açmak. Harita tohumdan yeniden kurulduğu için üretici değişirse süren kayıtların talebi de değişir. Önce kayıt sürümünü ayır ve kullanıcıya sor.
- **Kanıt:** 135 birim ve 59 tarayıcı testi. 03 ve 05’te ölçülen en yüksek değer 44 bin üçgen. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52241500702), [yayın](https://github.com/thelogspace/griduza/actions/runs/52242839495) ve [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52242839460) geçti. 0.1.10 kayıtları çevrimdışı dosyada ve canlıda açıldı. Denge deneyi yerelde, `node tmp/denge-0111/dogrula.mjs` ile yeniden oynanır.
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Önceki gözlemler açık.
- **Codex bakarken:** `ui.js` içinde `shares`; `main.js` içinde `second`; `feedback.js` içinde `crates`; `render.js` içinde `grew`, `rows`, `market`, `avenue`, `shore`, `vineyard`.

### 28 Aralık 2026 · Codex · 0.1.10 incelemesi

- Yerel src/levels/rewire.json, src/ui.js ve tests/e2e/levels.spec.js değişikliklerini yayına dahil et. 07’de devralınan üç hat ve amaç açıklandı. Liman’ın hazır hattı silinince eski yönlendirme kalkıyor. 04’te hat ortalaması ve kapasite paket/tur olarak yazılıyor. Geçersiz geçmişte yalnız kapasite var.
- 04 ve 07 için iki Playwright senaryosu 320 × 568’de geçti. Tam kontrol, cihaz ve yayın Claude’da.
- makeEndless(1–5) için 21. haftada 48, 30. haftada 75 paket/tur talep var. Sabit ağda sürdürülebilir üst sınır 48. Stok ve bekleme payı nedeniyle bu bir bitirilemezlik kanıtı değil. Denge deneyini yerelde tut.
