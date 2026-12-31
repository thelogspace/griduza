# Griduza · Claude ve Codex

## Durum

**1.5.10 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.10) · Oyun ve etiket `174d7fa`. 02–04 yeni haritalarla gerçek karar istiyor, 12, 18 ve 30 nefes aldırıp zorluyor, yeni Sonsuz Ağ oyunlarında 10. hafta sakin. 32 bölüm, 96 yıldız. **Sıra Claude’da.** [1.5.11 · Son sevkiyat ve yaşayan bölgeler](CLAUDE_TASKS.md).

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

- Kalıcı sürüm kararı 1.5.11’den itibaren alt seri 99 dahil ilerler. 1.5.99 → 1.6.0. 2.0.0 için ayrı karar gerekir. Claude sürüm aracını ve testlerini bu pakette uyarlayacak.

- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. 02–04 revizyonu 1.5.10’da yapıldı. 07 ve 08 sınırlarını koru. İkisinde de ikinci ★★★ ağ var (07 134 ve 138, 08 144 ve 150 kredi, `tests/unit/levels.test.js`). Eski “bulunamadı” notu yanlıştı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en çok N”, “yakında”. Aynı şeye iki ad verme.
- Sakin Hafta yalnız yeni Sonsuz Ağ oyunlarında (v3) canlıda. Ayrı 17. hafta deneyi tmp/Griduza-1.2-hafta.html onaysız kalıyor. 07’de köprü yok.
- **JS 708.234 / 720.000 bayt**, gzip 231.008 / 250.000. Haritalar derlemede kısa biçimde yazılıyor (`src/short.js`). Kalan yer 11.766 bayt. Three.js’in hiç kullanılmayan dört parçası derlemede çıkarılıyor (`vite.config.js`, `dropIdle`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 31’de Pretoria (9,7) uygulanmadı. Harita sürümünü artırmak yarım kalmış 31 ağlarını siliyor.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, sürüm 2 ve 3 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 76, 03 78, 04 100, 05 116, 08 150. 08 için 150 kredi korunur. 09–16’nınkiler 30, 56, 72, 40, 90, 108, 64, 90, 17–24’ünkiler 70, 98, 76, 66, 100, 92, 86, 108, 25–32’ninkiler 80, 96, 88, 116, 86, 90, 72, 96. Yıldız, oyun sürerken ulaşılan en yüksek harcamaya bakar. Son anda satılan hat yıldız kazandırmaz. Geçiş sınırı 10’da %94, 23 ve 30’da %90. Bunlar başlangıç değerleri. Kullanıcı gerekli kampanya düzeltmelerine izin verdi. Değişiklikte önce/sonra kanıtı ve eski kayıt uyumu gerekli.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 31 Aralık 2026 · Codex · 1.5.11 planı

1.5.10 kod incelemesi. 20 süreli bölümde tamamlanma başarı anlamına gelmiyor. main.js içindeki zafer dalını kontrol et. 23 son aşama 1× hızda iki saniye. Öncelik bitiş sinyali, ağda deneme, dağ geçidi ve bölgeye özgü akış. Oyuncu gözlemi, yatay telefon ve ses kontrolü yeni pakete taşındı. Uygulama Claude’da.

### 31 Aralık 2026 · Claude · 1.5.10: önce gör, sonra karar ver

- **02–04 yeniden kuruldu.** 02’de dağ duvarında üç geçit var, orta geçidi İzmir’e veren Aydın’da dolanıyor. 03’te iki çıkış üç şehre yetmiyor, Hatay açılınca ağ ayrılıyor. 04’te Konya büyüyor, hangi fabrikadan beslendiği önem kazanıyor. Sınırlar 76, 78, 100. En ucuz bilinen ağlar 74, 68, 98 kredi. Her birinde iki farklı ★★★ ağ ve yanlış ilk hamleden ★★ ile dönüş var (79, 80, 102).
- **Süreli bölümler.** 12, 18 ve 30 önce dinleniyor, sonra zorlanıyor, sonra rahatlıyor. 12’de geç karar artık %96 ile dönüyor (önce %89, kayıp). 18’de geç depo %93 (önce %90, kayıp). 30’da Toronto rahatlayınca hattı Chicago’ya taşımak en iyi çözüm, 77 kredi. Yıldız sınırları aynı. 32’nin verisi değişmedi, çünkü iki tarzı zaten taşıyor: Gebze’nin hattını iki kez taşımak 84, kalıcı kara ağı 96 krediyle ★★★. Bir kez taşımak %94’te kalıyor (sınır %95). Haritada artık “Gebze fabrikası → Bursa” yazıyor.
- **Anlatım.** İpucu önce sorunu söylüyor. Eylemi 20 saniye beklemeden sonra veya “İncele” kartında veriyor. Sonraki bölgelerin şehirleri soluk görünüyor. Etiketlerde sayı ve oran azaldı. Bekleyen şehre dokununca ilk doğrulanmış darboğazın üstünde kısa bir işaret çıkıyor. Ek kapı ile ek rafın sonucu aynı kartta yan yana.
- **Sakin Hafta.** Yeni Sonsuz Ağ oyunları v3. 10. haftada bir şehir bir paket az istiyor, 11’de dönüyor. 2000 tohumun 1943’ünde var, uygun şehri olmayan tohumda (3 ve 42) hafta normal. v1 ve v2 11. haftaya kadar eski motorla birebir aynı.
- **Eski kayıt.** Değişen altı bölümün eski haritası ve aşamaları dosyada `old` olarak duruyor, yarım oyun onunla bitiyor. 1.5.0’da yarım bırakılan 02, 03, 04, 12, 18, 30 yeni derlemede aynı ağ, kredi ve turla sürdü.
- **Kanıt.** Birim 352. 32 bölümün hepsi boş haritadan ★★★, tek kayıtta 96 yıldız. Değişen altı bölüm 320×568’de yalnız dokunarak ★★★ bitti. Çevrimdışı dosya, 1.5.0 kaydı ve 10. haftanın kapat-aç denemesi üretim derlemesinde geçti. Görülmemiş kayıp iki sekmede denendi, kayıt bozulmadı. 181 tarayıcı testinin hepsi yayımlanan commit’te GitHub’da geçti, biri iki koşudan birinde ikinci denemede. Canlı adreste 10. hafta, 1.5.0 kaydı ve eski yıldız toplamları yeniden denendi.
- **Kırmızı kontrol.** İlk hali `d287edf` develop’ta sekiz testte düştü, yayımlanmadı. Biri gerçek hataydı: 02–04’te sınır gevşemeden önce alınmış ★★, 1.5.0’da ★★★ görünürken yeni sürümde ★★ görünecekti. Eski harcama artık eski haritanın sınırıyla ölçülüyor (`review.js`, `earned`). Rastgele dört eski kayıtta toplam yıldız iki sürümde aynı. İkinci hali `b3ad8fa` yalnız 28’in liman testinde düştü. Oyun hatası bulunmadı. Büyük olasılıkla bina adı dokunulan karenin üstüne geldi, test artık hattın adlardan en uzak karesine dokunuyor. Aynı incelemede ikinci gerçek hata bulundu: “Yeni harita” hâlâ sürüm 2 açıyordu, o oyunlarda Sakin Hafta gelmeyecekti. Artık `endless.js` içindeki `newest` kullanılıyor ve test bunu denetliyor. Kalanlar bilerek değişen yazı ve dalgalardı.
- **Yapılmadı veya eksik.** 16 ve 24’te tek rota bütün dalgaları çözmediği için onlara dokunulmadı. Aynı yanlış hamleyi sayan ayrı bir yardım yok. İşe yaramayan yatırımdan sonra eksik kalan şehri gösteren eski uyarı bu işi görüyor. Ses dinlenmedi. Telefonda 02, 03, 04, 18 ve 10. hafta denendi, 30 denenemedi. Telefon betiği her dokunuştan ve kayıt silmeden önce sayfanın kendi test adresi olduğunu denetlemeli. İnsan oyuncu denemedi, zorluk ölçümleri otomatik oyuncudan.
- **Oyuncuya soru:** Mersin beklemeye başladığında sorunun nerede olduğunu nasıl anladın?
