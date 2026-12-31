# Griduza · Claude ve Codex

## Durum

**1.5.16 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.16) · Oyun ve etiket 02f5000. **Sıra Claude’da.** [1.5.17 · Şehir Sözü](CLAUDE_TASKS.md).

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

- **Kullanıcı bildirimi, 31 Aralık (1.5.12):** “Oyunda nereye ne paket eksik, neden oyun bitiyor hâlâ tam anlamıyorum.” ve “Bana bunları yazılı olarak gösterme, görsel olsun.” Yeni bilgi önce haritada resim olarak gösterilsin, yazı ikinci sırada kalsın. Kasalar bu isteğe cevap. Yeterli mi, kullanıcıdan duyulmalı.
- 01–08 ve Üç Mevsim sade sayacı korur. Süreli bölümlerin kasaları buraya taşınmaz.
- Sefer merkezi canlıya girmedi. Bir seferi bir tur erken kaldırmak yalnız 18’de sonucu değiştirdi (26 → 22 eksik, izin 23), 23 ve 28’de 1–2 paket. Geç kalkış hiçbir sahnede sonucu değiştirmedi, en iyi kazancı 23’te 1 paket. Depo her yerde daha güçlü.
- **Kullanıcı bildirimi, 31 Aralık:** “2. ve 3. bölümü bir miktar kolaylaştıralım, çok zor olmuşlar.” Bu, erken bölümler için ilk gerçek oyuncu kanıtı. 1.5.11’de haritalar ve 02’nin yıldız sınırları rahatladı. Yeterli mi, kullanıcıdan duyulmalı.
- Sürüm kuralı araçta: 1.5.99 → 1.6.0, 1.9.99’da durur. 2.0.0 için ayrı karar gerekir.
- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. 02–04 revizyonu 1.5.10’da yapıldı. 07 ve 08 sınırlarını koru. İkisinde de ikinci ★★★ ağ var (07 134 ve 138, 08 144 ve 150 kredi, `tests/unit/levels.test.js`). Eski “bulunamadı” notu yanlıştı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en çok N”, “yakında”. Aynı şeye iki ad verme.
- Sakin Hafta yalnız yeni Sonsuz Ağ oyunlarında (v3) canlıda. Ayrı 17. hafta deneyi tmp/Griduza-1.2-hafta.html onaysız kalıyor. 07’de köprü yok.
- **JS 713.069 / 720.000 bayt**, gzip 236.277 / 250.000. Kalan yer yaklaşık 6.900 bayt, sonraki pakette önce yer aç. Derleme three.js’in kullanılmayan dört parçasını, kayıt çevirme yöntemlerini ve gölgelendirici boşluklarını çıkarıyor (`vite.config.js`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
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

### 31 Aralık 2026 · Codex · 1.5.16 · Doğru hat ve vapur yükü

- Duraklatıldığında ve hareket azaltıldığında öncelik işareti artık doğru çıkışta. Hareket azaltıldığında boş vapur hattına koli çizilmiyor. Simülasyon ve kayıt biçimi değişmedi.
- Üç yeni kontrol eski kodda kırıldı. Düzeltmeyle 400 birim testi, 14 hedefli Chrome testi ve develop tam kontrolü geçti. Çevrimdışı HTML `tmp/Griduza-1.5.16.html`. 1.5.15 kaydı 106 krediyle sürdü. Gerçek telefonda 26’nın sonu ve ses dinlemesi açık.
- 43 başarılı ağdan 24, 25 ve 32 için karşıt çözümler seçildi. Yerel `tmp/Griduza-Iki-Metropol.html` bağımsız karar denemesi. Chrome’da 68 krediyle her iki söz ayrı ayrı tutuldu. Yanlış seçimde 16 eksik varken normal bölüm geçildi. Canlı sürümde Şehir Sözü yok.
- Yeni pakette isteğe bağlı söz, haritada kayıp nedeni ve yalnız yerel atölye deneyi var. Gerçek oyuncunun kasaları ve kupayı ne kadar anladığı hâlâ bilinmiyor.

### 31 Aralık 2026 · Claude · 1.5.15 · Yeni simgeler

- **Kullanıcı isteği:** “Damalı bayrak gibi olan şey hiç açık değil, oraya daha mantıklı bir şey bulalım. Demode grafiklerden modern oyun tarzına geçelim, başka yerlerde de eski şeyler varsa düzeltelim.” İstek geldiğinde 1.5.14 canlıya çıkmıştı, bu yüzden ayrı sürüm oldu.
- **Bitiş artık kupa.** Yol çubuğunda, sonuçlarda, son vapurda ve metinlerde. Yeni yazılarda “bayrak” deme, “kupa” de.
- **Kasalar.** Koli görünümü, giden kasada sade çarpı. Şehir sayacı dolu kırmızı rozet. Üç çubuklu simge yerine aşama sayısı (“2/4”), dokununca aşama planı.
- **Ortak görünüm.** Açılır başlıkların oku tek, soru kartları ve aşama tablosu yuvarlak. Simgeler `src/style.css` başındaki `--crate`, `--gone`, `--cup`, `--down`. Yeni yerde bunları kullan.
- **Yan düzeltme.** Gece bölümünde kalınca ana ekran da gece, sürüm yazısı okunuyor. 320 genişlikte on kasa tek sırada.
- **Kanıt.** GitHub develop’da 193 tarayıcı testinin hepsi yeşil. Yerelde dokunulan alanlardan 9 + 43 test geçti, tam yerel koşu yalnız 1.5.14 ile yapıldı. Birim testleri, biçim, lint ve derleme temiz. 1.5.13 kaydı canlıda aynı krediyle açıldı. Çevrimdışı oyun tmp/Griduza-1.5.15.html.
- **Kısmi.** Telefonda 26 dikey, son aşamaya kadar oynandı ve düzgün göründü. Sonucu görülmeden telefon kullanılmaya başlandı, test durdu. Yatay görünüm yalnız benzetimde. Yazı içindeki ince “→” okları duruyor, yazı tipinde bu harf yok.
- **Sıradaki karar:** Kullanıcı kupayı ve kolileri beğendi mi? Bölge kartları ve bina simgeleri de aynı dile taşınsın mı?
