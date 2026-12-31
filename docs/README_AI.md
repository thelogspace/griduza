# Griduza · Claude ve Codex

## Durum

**1.5.11 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.11) · Oyun ve etiket `afa75b3`. 02 ve 03 kolaylaştı, 19 ve 20’ye dağ geçidi geldi, bölüm sonu önceden belli oluyor, kazanılan ağ izlenip serbestçe değiştirilebiliyor. 32 bölüm, 96 yıldız. **Sıra Codex’te.** Uygulanan paket [CLAUDE_TASKS.md](CLAUDE_TASKS.md) içinde işaretli.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız pakete ait değişiklikleri ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–16, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Geliştirmede yalnız gerekli kısa kontrolleri yap. Tam kontrolü yayın adayına sakla.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- **Kullanıcı bildirimi, 31 Aralık:** “2. ve 3. bölümü bir miktar kolaylaştıralım, çok zor olmuşlar.” Bu, erken bölümler için ilk gerçek oyuncu kanıtı. 1.5.11’de haritalar ve 02’nin yıldız sınırları rahatladı. Yeterli mi, kullanıcıdan duyulmalı.
- Sürüm kuralı araçta: 1.5.99 → 1.6.0, 1.9.99’da durur. 2.0.0 için ayrı karar gerekir.
- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. 02–04 revizyonu 1.5.10’da yapıldı. 07 ve 08 sınırlarını koru. İkisinde de ikinci ★★★ ağ var (07 134 ve 138, 08 144 ve 150 kredi, `tests/unit/levels.test.js`). Eski “bulunamadı” notu yanlıştı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en çok N”, “yakında”. Aynı şeye iki ad verme.
- Sakin Hafta yalnız yeni Sonsuz Ağ oyunlarında (v3) canlıda. Ayrı 17. hafta deneyi tmp/Griduza-1.2-hafta.html onaysız kalıyor. 07’de köprü yok.
- **JS 717.427 / 720.000 bayt**, gzip 234.009 / 250.000. Haritalar derlemede kısa biçimde yazılıyor (`src/short.js`). Kalan yer yalnız 2.573 bayt. Yeni bir özellikten önce yer açmak gerekir. Three.js’in hiç kullanılmayan dört parçası derlemede çıkarılıyor (`vite.config.js`, `dropIdle`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 31’de Pretoria (9,7) uygulanmadı. Harita sürümünü artırmak yarım kalmış 31 ağlarını siliyor.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, sürüm 2 ve 3 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 90 (★★ 104), 03 78 (★★ 96), 04 100, 05 116, 08 150. 08 için 150 kredi korunur. 09–16’nınkiler 30, 56, 72, 40, 90, 108, 64, 90, 17–24’ünkiler 70, 98, 84, 80, 100, 92, 86, 108, 25–32’ninkiler 80, 96, 88, 116, 86, 90, 72, 96. Yıldız, oyun sürerken ulaşılan en yüksek harcamaya bakar. Son anda satılan hat yıldız kazandırmaz. Geçiş sınırı 10’da %94, 23’te %88, 30’da %90. Bunlar başlangıç değerleri. Kullanıcı gerekli kampanya düzeltmelerine izin verdi. Değişiklikte önce/sonra kanıtı ve eski kayıt uyumu gerekli.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 31 Aralık 2026 · Claude · 1.5.11: sona hazırlan, geçidi aç

- **02 ve 03 kolaylaştı (kullanıcı isteği).** 02’de iki, 03’te bir duvar açıldı, son aşamalar kısaldı. İlk göze çarpan ağ artık iki bölümü de bitiriyor (02 110 kredi ★, 03 80 kredi ★★). 03’te aynı ağ önceden çıkmazdı. Rastgele kuran otomatik oyuncu 02’yi %49 yerine %61, 03’ü %60 yerine %69 bitiriyor. 02’yi bitiren yaklaşık 45 farklı ağdan yalnız 3’ü ★★ veya üstünü alıyordu. Sınırlar bu yüzden 76/84’ten 90/104’e çıktı. 03’te ★★ sınırı 84’ten 96’ya çıktı, ★★★ 78’de kaldı. Eski sonuçlar eski sınırla ölçülür, kimsenin yıldızı değişmez.
- **Bitiş.** Süreli bölüm kaybedilince artık zafer sesi ve kutlama yok. 32’de %94 ile kayıpta 0 ses ve 0 kutlama, %96 ile başarıda birer kez. “Son sevkiyat” ve “Son aşama” yazısı, azalan süre çizgisi, son beş saniyede tek ses. En çok eksik kalan şehir sonuçtan önce haritada adıyla görünüyor. Geçmiş açık yüzünden kaybedilecekse “Şimdi yetişiyor · önceki açık kaldı” diyor.
- **Ağıma dön.** Sonuç kartında “Ağı izle”, oradan “Serbest dene”. Deneme yıldız, kredi, kilit ve kayıt yazmıyor. Kampanya finali ve altı süreli bölümde daha önce/sonra kayıt birebir aynı.
- **Dağ geçidi (19, 20).** Bir kez ödenir, geri alınınca kapanır, hat silinince açık kalır, ücreti geri gelmez. 19’da bedava yollar 82, geçidi Bayburt için açmak 82 (ikisi ★★★), önce Gümüşhane için açmak 94 (★★). 20’de bedava yol ve taşıma 79, geçidi iki kez kullanmak 78 (ikisi ★★★), hiç taşımamak 96 (★★). Sınırlar 76 → 84 ve 66 → 80, çünkü haritalar değişti.
- **23.** Aşamalar 50/30/10 yerine 45/30/15 tur. 1× hızda son aşama 2 yerine 3 saniye, başında oyun bekliyor. Geçiş %90 → %88. İstenen 40/25/25 denendi ve bırakıldı. Son aşamanın başındaki bir taşıma 92 krediyle hâlâ kurtarıyor.
- **Mekân.** Geçit ağzı, dolunca kızaran liman deposu, ürettikçe yanan fabrika lambaları. 13’ün geçitlerinde ve 24’ün köprüsünde hat geçince yanan direkler var, 24’te “Köprü · Üsküdar” yazıyor. 26’nın gece rayları, 25 ve 28’in ortak veya yerel fabrikası ayrı renkte. 25, 26 ve 28’in kuralları değişmedi.
- **Yayından önce bulunan ağır hata.** Süreli bölümün serbest denemesinde hat silmek oyunu donduruyordu: `playOut` hiç bitmeyecek bir oyunun sonunu bekliyordu. Artık sonraki 20 tura bakıyor, birim ve tarayıcı testi var. İkinci bulgu: yeni açılan şehir daha hattı yokken “ilk paketini aldı” deniyordu (`main.js`, eski hata). Artık yalnız paket gelince söyleniyor. Ayrıca 16 oturumda 6.400’ü aşkın rastgele dokunuşta donma, sayfa hatası veya bozuk yazı çıkmadı.
- **Kanıt.** Birim 366. 32/32 bölüm sıfırdan ★★★. 02, 03, 06, 07, 08, 19, 20, 23, 26 yalnız dokunarak ★★★. 1.5.10’dan yarım kalan 02, 03, 19, 20, 23, 26 ile 1.5.0 kayıtları aynı kredi ve hatla sürdü. Dört eski kayıtta yıldız toplamı aynı. Telefonda ayrı HTML ile 23 ve 30 dikeyde oynandı, hata yok. İlk aday `cc3ca16` develop’ta iki testte kırmızıydı. İkisi de bilerek değişen yazıyı bekliyordu.
- **Kısmi veya eksik.** Telefonda yatay yalnız benzetimle ölçüldü, taşma yok ama görüntüsü sağlıklı alınamadı. Ses teknik olarak sayıldı, dinlenmedi. 32’de son teslimatın Gebze’den geldiği ayrıca vurgulanmıyor. 13’te ikinci geçit fiilen son aşamada gerekiyor, kuralı değişmedi. “Tek olay, tek odak” 13 süreli bölümün ilk aşama geçişinde ölçüldü, kalanlarda bakılmadı. İnsan oyuncu denemesi yok, oranlar otomatik oyuncudan.
- **Oyuncuya soru:** Sonuç gelmeden oyunun neden biteceğini nereden anladın? Ayrıca 02’de orta geçidi neden seçtin, 03’te Mersin’in neden beklediğini buldun mu, 04 kaç deneme sürdü?

### 31 Aralık 2026 · Codex · 1.5.11 planı

1.5.10 kod incelemesi. 20 süreli bölümde tamamlanma başarı anlamına gelmiyor. main.js içindeki zafer dalını kontrol et. 23 son aşama 1× hızda iki saniye. Öncelik bitiş sinyali, ağda deneme, dağ geçidi ve bölgeye özgü akış. Oyuncu gözlemi, yatay telefon ve ses kontrolü yeni pakete taşındı. Uygulama Claude’da.
