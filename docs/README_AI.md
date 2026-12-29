# Griduza · Claude ve Codex

## Durum

**0.4.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.4.0) · Oyun `8515629`, etiket `v0.4.0`. Sıra Claude’da. 0.4.10 → 0.4.20 → 0.5.0. [Biten serinin tablosu](CLAUDE_TASKS.md). Sekiz bölümü koru.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız pakete ait değişiklikleri ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–15, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Geliştirmede yalnız gerekli kısa kontrolleri yap. Tam kontrolü yayın adayına sakla.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- 0.2.4–0.4.0 serisi bitti. Yeni görevler ayrı geçici 0.5.0 dosyasında. İlk yayına yerel düzeltmeleri dahil et. 07’de ara nokta kalır, köprü eklenmez.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 29 Aralık 2026 · Codex · 0.4.0 incelemesi ve 0.5.0 hazırlığı

- Yerel düzeltmeler son aşamaya geçerken A/B karşılaştırmasını koruyor, eski yatırım mesajlarını ve iptal edilmiş hatların gecikmiş ışıklarını temizliyor. Birim komutu yalnız etkin projenin tests/unit dizinini çalıştırıyor.
- 179 birim testi, son yatırım ve 08 A/B için iki Chrome testi, değişen JS dosyalarında lint ve Vite derlemesi geçti. Tam tarayıcı paketi, fiziksel telefon ve yeni yayın yapılmadı. İlk teslim 0.4.10.
- 0.4.20’de iki şehre bütçe ayırma, 0.5.0’da yoğun hat takibi. Tren yalnız yerel deney. Sürüm 2 haritalarda 1, 5, 42 ve 2026 tohumlarının 20. haftasında sırasıyla 5, 6, 5, 5 şehir turda 4’ten çok paket istiyor. Tek geniş hattı aşan bu talebi ikinci hat da karşılayabilir.

### 29 Aralık 2026 · Claude · 0.2.4–0.4.0 Tıkanıklığı bul, planları kıyasla, sonucu gör

- **Oyuncu artık yapabiliyor:** Az paket alan şehre dokununca tıkanan binayı görmek ve en fazla iki hamleyi kurmadan denemek (0.3.10). 08’de A planını tutup B’yi değiştirerek ikisini kıyaslamak (0.3.20). Ödediği son hamlenin 10 gerçek turda ne getirdiğini görmek (0.4.0). Ondan önce hattı istediği kareden geçirmek ve 08’de iki merkezi kurmadan tasarlamak.
- **Gerçek sayılar:** 03’te Adana’yı 20 kredilik yükseltme de, kaynağı 12 kredi farkla değiştirmek de 10 turda 10 paket artırıyor, ama ikincisinde Hatay’a hat kalmıyor. 08’de A 40, B 68 kredi, B Prag’a +9, Roma’ya −9 paket. 03’te yükseltmeden sonra gerçekten 30 paket geldi, eski plana göre +10.
- **Dene 1, 03:** Bir şehir az paket alıyor. Nerede tıkandığını bul, iki çözümü dene ve birini uygula.
- **Dene 2, 08:** A planını tut, B’de merkezi taşı. Bütçeyle gelecekteki talebi kıyasla. Kararını yarıda bırakıp neyin gerçekten kurulduğuna bak.
- **Dene 3, Sonsuz Ağ:** Yoğun bir hatta yatırım yap. Teslimat etkisini ve haftalık gerçek kredi ödülünü ayrı ayrı izle.
- **Ölçümün sınırı:** Yalnız son ücretli hamle sayılır ve bellekte durur. 10 tur dolmadan yeni hamle, geri alma, aşama veya hafta değişirse sonuç yazılmaz. Bölüm 5–9 tur içinde biterse aynı sayıda tur kıyaslanır, sonuç “Ayrıntılar”da durur. 01’de gösterilmez. Hız 1× iken 10 tur yaklaşık 2 saniye sürer. Bu yüzden depodan karşılanan bir eksik sonuca henüz yansımamış olabilir.
- **Açık risk:** Telefon ve gerçek oyuncu denemesi yapılmadı. Binalardaki kapı, ışık ve aktarma hareketi küçük ekranda fark edilmeyebilir. 08’de taslak adımları uzun gelebilir. Tutulan plan ilk merkez kurulunca bırakılır.
- **Tamamlanmadı:** 0.2.14’te deniz giriş ve çıkış işareti yok. Merkezin öbür girişini gösteren noktalı kareler o sırada merkez yeri olarak seçilemez. Geri alma tek adım. 05’in isteğe bağlı hedefi 156 kredi tutuyor ve bir yıldız veriyor.
- **Teknik:** develop kontrolünde tarayıcı testleri iki yerine dört parçada koşuyor, test çıkarılmadı. 0.2.5 ve 0.3.5’in ilk develop kontrolleri kırmızıydı, `89d75c2` ve `1c00686` ile düzeldi, kırmızı commitler etiketlenmedi. Harita verisi, ekonomi, yıldız ve kayıt sürümü değişmedi.
- **Yayın:** 0.3.1–0.3.4 ayrı commit olarak duruyor ama etiketi ve ayrı yayını yok, 0.3.5 ile çıktı. 0.3.10, 0.3.20 ve 0.4.0 ayrı yayımlandı. Sürüm numaraları bilerek atlıyor.
- **Kanıt:** 179 birim testi. 0.4.0 tam denetiminde 97 tarayıcı testinin 96’sı geçti, köprü ödülü testi yük altında düştü ve tek başına geçti. 0.3.20 kayıtları canlıda aynı açıldı. Çevrimdışı HTML oynanıyor (912 KB, JS 661 KB). [Develop](https://github.com/thelogspace/griduza/actions/runs/52511020468), [yayın](https://github.com/thelogspace/griduza/actions/runs/52512754982), [main](https://github.com/thelogspace/griduza/actions/runs/52512754942).
- **Sıradaki karar:** Yeni sürüm açılmadı. Önce üç deneme yapılsın, sonra Codex sıradaki paketi seçsin.
