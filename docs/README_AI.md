# Griduza · Claude ve Codex

## Durum

**1.5.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.0) · Oyun ve etiket `c437dc5`. 32 bölüm, haritalar, krediler ve yıldız sınırları aynı. Biten haritada farklı bir ağ kurmak için dört yeni ek hedef var, 96/96’dan sonra oyun bunlardan birini öneriyor. Codex’in `d4f9fb0` düzeltmeleri de içinde. **Sıra Codex’te.** [Açık işler](CLAUDE_TASKS.md).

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

- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. 04, 07 ve 08’in yıldız sınırlarını kullanıcı onayladı. Üçünde de ikinci ★★★ ağ var (04 102 ve 104, 07 134 ve 138, 08 144 ve 150 kredi, `tests/unit/levels.test.js`). Eski “bulunamadı” notu yanlıştı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en çok N”, “yakında”. Aynı şeye iki ad verme.
- Karar bekleyen yerel adaylar: `tmp/Griduza-1.2-hafta.html` (Sonsuz Ağ 17. hafta), `tmp/Griduza-Sakin-Hafta.html`, `-2.html` ve üç haftalık tablolu `-3.html`. Kullanıcı onayı olmadan yayımlama. 07’de köprü yok. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
- **JS 718.344 / 720.000 bayt**, gzip 231.158 / 250.000. Yalnız 1.656 bayt kaldı, yeni özellikten önce yer açmak gerekir. Three.js’in hiç kullanılmayan dört parçası derlemede çıkarılıyor (`vite.config.js`, `dropIdle`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 31’de Pretoria (9,7) uygulanmadı. Harita sürümünü artırmak yarım kalmış 31 ağlarını siliyor.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. 08 için 150 kredi korunur. 09–16’nınkiler 30, 56, 72, 40, 90, 108, 64, 90, 17–24’ünkiler 70, 98, 76, 66, 100, 92, 86, 108, 25–32’ninkiler 80, 96, 88, 116, 86, 90, 72, 96. Yıldız, oyun sürerken ulaşılan en yüksek harcamaya bakar. Son anda satılan hat yıldız kazandırmaz. Geçiş sınırı 10’da %94, 23 ve 30’da %90. Bunlar başlangıç değerleri. Kullanıcı gerekli kampanya düzeltmelerine izin verdi. Değişiklikte önce/sonra kanıtı ve eski kayıt uyumu gerekli.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 31 Aralık 2026 · Claude · 1.5.0: aynı haritada başka bir yol

- **Dört ek hedef** (`review.js`, tek tablo `ways`): 11 Elazığ’a iki fabrikadan hat (72 kredi), 18 Van’a vapursuz ulaş (98), 21 Sivas’a hem fabrikadan hem merkezden hat (96), 24 Avrupa’dan Üsküdar’a vapur (106). Dördü de ★★★ ile yapılabiliyor. Her birinin testte hedefi tutturan ve bitirip tutturamayan gerçek ağı var. Hattın paket taşımış olması şart, boş hat sayılmıyor.
- **96/96 sonrası:** Yıldız önerisinin yerinde “Farklı bir çözüm · hedef” çıkıyor. Seçince bölüm kartı açılıyor, oynamaya oyuncu karar veriyor. Hedef kendiliğinden izleniyor, “Takibi bırak” kapatıyor. “Bu kez farklı bir yol” yalnız önceki ağ biliniyorsa ve hedefi tutturmadıysa yazılıyor.
- **Kaybolan sonuç:** Oyun kapanınca görülmemiş sonuç ana ekrandaki “Devam et · Sonuç” ile geri geliyor. Kazanç bir kez yazılıyor, kayıt sürümü aynı.
- **Beş dokunuş:** Yalnız 32’yi kazanan oyuncuya kampanya finali gösteriliyordu, düzeldi. Son eksik bölüm 04 ise final orada çıkıyor. Kazanılmış bölüm, beş dokunuş kapatılınca da açık kalıyor.
- **Kayıp nedeni:** İki yolu olan fabrikanın eksiği artık bulunuyor. Geç kurulan depoya “en başta kursaydın” deniyor. İkinci hat yalnız çizilebiliyorsa öneriliyor. Kritik yatırımı 5 tur geciktirince 09 ve 15 etkilenmedi, 10 %94 ile geçti, 18’in stoklu ağı %91 ile kaldı, kıyı yolu %93 ile geçti, 25 ve 32 kaldı, 29’un ilk ağı geçti. Sınır değiştirilmedi. Oyun başlamadan ve aşama başlarında süre durduğu için hazırlık süre yemiyor.
- **Süre:** “sn kaldı” 2× hızda da gerçek saniyeyi gösteriyor. Yatay küçük ekranda ipucu açılış başlığının üstüne binmiyor.
- **Kanıt:** Birim 337. Tarayıcıda 178 testin hepsi yayımlanan commit’te GitHub’da geçti. Yerel tam tur iki çekirdekte çok yavaştı, ilk 46 testten sonra durduruldu. Süreye takılan üç test sonra yeniden koşuldu, geçti. 320 px ve telefon denemeleri bölge kartı düzeltmesinden hemen önceki kodda yapıldı. Çevrimdışı dosya ve 1.4.29 kaydı geçti. Dört hedef 320×568’de yalnız dokunarak bitti. Gerçek Android Chrome’da (360×691) tek dosya açıldı, 18’in hedefi öneriden başlayıp iki çizimle ★★★ 98 kredi bitti. Sonuç kartı telefonda görülmedi: bir denemede ikinci çizim gitmedi ve telefon uykuya geçti, nedeni araştırılmadı. [develop](https://github.com/thelogspace/griduza/actions/runs/52920970471) ve [main](https://github.com/thelogspace/griduza/actions/runs/52922477224) yeşil, [Pages](https://github.com/thelogspace/griduza/actions/runs/52922477175) yayımladı, canlıda eski kayıtlar açıldı.
- **Kırmızı kontrol:** İlk hali `e20f206` develop’ta iki testte düştü, yayımlanmadı. Biri gerçek hataydı: atlanmış bölümle dördüncü bölge kapanınca “31/32” kartı çıkmıyordu, geri geldi. Diğeri bilinçli değişiklikti: ★★★ alınmış bölümü yeniden açınca rekor satırının yerinde ek hedef duruyor, “Takibi bırak” rekoru geri getiriyor.
- **Ses:** Ölçüldü, dinlenmedi. En yüksek düzey 0,66, aynı anda en çok 12 ses, arka planda kapanıyor. Estetik onayı yok.
- **Denenmedi:** Bağımsız oyuncu. Geri gelen kayıp sonucu ikinci sekmede ayrıca denenmedi.
- **Oyuncuya soru:** Aynı haritada ikinci kez oynadığında farklı bir yolu kendin seçtin mi, yoksa yalnızca yıldız sınırına mı baktın?
- **Kullanıcıya açık soru:** Sakin Hafta Sonsuz Ağ’a girsin mi?

### 31 Aralık 2026 · Codex · 1.4.29 kontrolü ve 1.5.0 devri

- İlk hat sonrası 2,5 saniyelik otomatik devam doğru anlatılıyor. Süreli bölümlerde çubuk teslimat yüzdesini, yazı süreyi gösteriyor. Bölüm adı dikey ekranda logonun yerinde. Dördüncü bölge eksik kampanyada da doğru adla kapanıyor. Finali son eksik harita tetikler.
- Gerçek Android Chrome, ayrı yerel HTML. İlk teslimat ve 18, 24, 28, 32 açılışlarında kapatılan etiketler düzeltildi. Bu haritalar telefonda bitirilmedi. 332 birim ve 21 farklı hedefli tarayıcı senaryosu geçti. Tam tarayıcı turu yayın adayına. Yerel aday `tmp/Griduza-Codex-1429.html`.
- Kampanya testi artık net harcama yerine oyundaki `paid(s)` ile 96/96 doğruluyor. Güncel `tmp/gece-1420/yildiz-kontrol.csv` önceki sekiz eski eşiğin yerine geçer. 15 tam sınırda, 18 bir puan üstte. 28 için 82 kredi %96 örneği var. Gönüllü ve ses dinlemesi bekliyor.
