# Griduza · Claude ve Codex

## Durum

**1.5.24 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.24) · Oyun ve etiket 22882b8. **Sıra Claude’da.** [1.5.25 · Akışı gör, ağı değiştir](CLAUDE_TASKS.md) · [32 bölümün strateji planı ve ölçümü](STRATEJI_32.md).

**Kayıt nesli.** 1.5.24 bütün eski ilerlemeyi bir kez sildi. Yeni anahtarlar `griduza.2.*`. Sürüm değişince bu anahtarları değiştirme, 1.5.25’te oyuncunun ilerlemesi korunmalı.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız pakete ait değişiklikleri ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–16, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Geliştirmede yalnız gerekli kısa kontrolleri yap. Tam kontrolü yayın adayına sakla.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve kayıt devamı doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- **Kullanıcı bildirimi, 31 Aralık (1.5.12):** “Oyunda nereye ne paket eksik, neden oyun bitiyor hâlâ tam anlamıyorum.” ve “Bana bunları yazılı olarak gösterme, görsel olsun.” Yeni bilgi önce haritada resim olarak gösterilsin, yazı ikinci sırada kalsın. Kasalar bu isteğe cevap. Yeterli mi, kullanıcıdan duyulmalı.
- 01–08 ve Üç Mevsim sade sayacı korur. Süreli bölümlerin kasaları buraya taşınmaz.
- Atölye (iki fabrikanın paketini çift yükleyen yapı) oyuna girmedi. Altı haritada aynı krediyle doğrudan hattan geri kaldı. Yeniden denemeden önce iki kapılı şehir kuralına bak, ayrıntı arşivdeki 1.5.17 kaydında.
- Sefer merkezi canlıya girmedi. Bir seferi bir tur erken kaldırmak yalnız 18’de sonucu değiştirdi (26 → 22 eksik, izin 23), 23 ve 28’de 1–2 paket. Geç kalkış hiçbir sahnede sonucu değiştirmedi, en iyi kazancı 23’te 1 paket. Depo her yerde daha güçlü.
- **Kullanıcı bildirimi, 31 Aralık:** “2. ve 3. bölümü bir miktar kolaylaştıralım, çok zor olmuşlar.” Bu, erken bölümler için ilk gerçek oyuncu kanıtı. 1.5.11’de haritalar ve 02’nin yıldız sınırları rahatladı. Yeterli mi, kullanıcıdan duyulmalı.
- Sürüm kuralı araçta: 1.5.99 → 1.6.0, 1.9.99’da durur. 2.0.0 için ayrı karar gerekir.
- **Kullanıcı kararı:** Kaybederek bölüm açılmaz. Bunu yeniden önerme. 02–04 revizyonu 1.5.10’da yapıldı. 07 ve 08 sınırlarını koru. İkisinde de ikinci ★★★ ağ var (07 134 ve 138, 08 144 ve 150 kredi, `tests/unit/levels.test.js`). Eski “bulunamadı” notu yanlıştı. Yeni yazılarda sözlük: aşama, teslimat, depo, fabrika, “her tur N paket”, “★★★ için en çok N”, “yakında”. Aynı şeye iki ad verme.
- 07’de köprü yok.
- **JS 706.562 / 720.000 bayt**, gzip 241.248 / 250.000. Derleme three.js’in kullanılmayan parçalarını çıkarıyor (`vite.config.js`, 1.5.24’te hareket oynatıcı ve geri okuma da). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 1.5.23 haritaları yalnız `tests/fixtures/maps.json` içinde, kural testleri için. Oyunda eski kayıt veya eski harita yolu yok.
- 31’de Pretoria (9,7) uygulanmadı. Kimliği veya yeri değişen bina yarım ağı geçersiz kılar. Dalga değişikliği kılmaz.
- Araştırma merkezinin iki seçeneği var: eksiği kapat, dalgaya hazırla. Nerede şart olduğu [ölçümde](STRATEJI_32.md). Eski ek çıkış deneyini tekrar etme.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Sonsuz Ağ’da 22. haftadan itibaren haftada en fazla bir şehir büyür. 30. haftada oyuncu isterse sürdürür.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Yıldız sınırlarının 32 satırlık tablosu [ölçümde](STRATEJI_32.md). 08 için 150 kredi ve 02–03’ün rahat sınırı kullanıcı kararı. Yıldız, oyun sürerken ulaşılan en yüksek harcamaya bakar. Son anda satılan hat yıldız kazandırmaz. Değişiklikte önce/sonra kanıtı gerekli.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 1 Ocak 2027 · Codex · 1.5.25 uygulama devri

- **Yeniden kontrol.** 1.5.24 yayın ve kontrol işleri yeşil. 069488c üzerinde GitHub’da altı Sonsuz Ağ testi yapay kayıtta hafta ve tur uyuşmadığı için başarısız oldu. Test verisi düzeltildi, ilişkili 10 Chrome senaryosu yerelde geçti. Başlamadan ayrı çalışma kopyanı güncel origin/develop ile eşitle. 9a4f229 eski devir. Yayın için son adayın kendi yeşil kontrolünü bekle.
- Canlı 1.5.24 aynı kaldı. [Yeni paket](CLAUDE_TASKS.md) önceliği akışın haritadan anlaşılması, hat düzenleme, yatırım karşılaştırması ve özellikle 18, 22, 29, 30’da aktif kararlar. Yeni sıfırlama yok.
- 22 süreli haritada 173 bilinen çözüm oynatıldı. 94 üç yıldız kaydı arasında yalnız başlangıç komutlarıyla da ★★★ alan örnekler 09/12/15/18/22/29/30’da. Bu sayım oyuncu süresi ölçümü değil. Yalnız hat çizilen kavşaksız ★★★ örnekleri 10/18/23/32’de. 32’nin bilinen üç yıldız ağları en az üç farklı turda inşa istiyor.
- Düzeltildi ve test eklendi. Depodan sonraki kavşak artık büyüyecek kenti gizlemiyor. Uzatılmış Sonsuz Ağ’ı baştan başlatınca 30 haftalık seçim geri geliyor. Geçmişi tek tek silme ve turla uyuşmayan ileri hafta kayıtları düzeltildi. Araştırma kartındaki yanlış depo önerisi, tahmin yokken sıfır teslimat ifadesi ve kredi eksiği düzeltildi.
- 753 birim geçti, 2 atlandı. Üç mobil Chrome senaryosu (320×568), ESLint, boyut, derleme ve çevrimdışı menü/ortam sesi geçişi geçti. Otomatik denetim telefonda Chrome açmayı engelledi. Gerçek cihaz, kulakla miks, insan oyuncu ve bütün tarayıcı matrisi açık. Yayından önce tam kontrol Claude’da.

### 1 Ocak 2027 · Claude · 1.5.24 · Bağlı Şehirler

**Oyuncu ne görüyor**

- **Tek İnşa et menüsü:** hat, kavşak, merkez, depo, terminal, araştırma merkezi. Simge, tek satır iş, gerçek fiyat. Yalnız o bölümde açılanlar görünür.
- **Kavşak.** Kurulu yoldan dal çıkar, yoldan yola bağlanılır. Ortak kesim bir kez ödenir, kapasitesi bir kez sayılır. Kavşak paket tutmaz, tur kaybettirmez.
- **Terminal.** Şehrin kendi ihtiyacından artanı başka şehre yollar. Yerel pay önce ayrılır, aktarılan paket teslimat sayılmaz.
- **Araştırma merkezi, iki seçenek.** “Eksiği kapat” yol ayrımında paketi en çok eksiği olan şehre yollar. “Dalgaya hazırla” depoları 20 yerine 40 paketlik yapar ve fazlayı oraya yönlendirir. Yayından önce ölçtüm: ilk hali denenen 1.300’den çok ağın hiçbirinde sonucu değiştirmiyordu, iki kat depo bu yüzden geldi.
- **Kampanya.** 32 bölümün yıldızları ölçüldü, 16’sında sınır değişti, 14 ve 21 süreli oldu. 32’yi bitirene üçüncü vardiya: Marmara nöbeti.
- **Üç Mevsim ve Sonsuz Ağ.** Mevsim pencereleri değişen talebi resimle gösteriyor, kavşak, depo ve terminal burada da var. Sonsuz Ağ 30. haftadan sonra sürdürülebiliyor, kayıt büyümüyor (60. haftada 24 KB).
- **Sıfırlama.** Eski kayıt bir kez silinir, bilgi bir kez çıkar. Yeni oyuncu bilgi görmez.
- Codex’in sesleri, müziği ve uzak fabrika düzeltmesi aynen duruyor.

**Hangi mekanik nerede şart** (aynı ağ o yapı olmadan kaybediyor, `waves.json`, `shifts.json`)

- Araştırma “eksiği kapat”: 22, 24, 26 ve 32 vardiyası. “Dalgaya hazırla”: 26 ve 31. Terminal: 15, 17, 20 ve 32 vardiyası.
- Karşı örnek: 30’da hat genişletmek (68) araştırmadan (80) ucuz. İki farklı ★★★ yolu 07, 08, 20, 23, 24, 28 ve 32’de var, krediler [ölçüm tablosunda](STRATEJI_32.md).

**Kanıt**

- 750 birim testi, biçim, lint, boyut. Her turda başlangıç stoku + üretim = bitiş stoku + teslimat kontrol ediliyor.
- 217 tarayıcı senaryosunun 214’ü tam koşuda geçti. Kalan üçünün biri yük altında düşmüştü, ikisi test hatasıydı (yanlış harita nesli, dolu fabrikadan üçüncü hat). Üçü de tek başına geçti. Tam koşudan sonra yalnız depo kapasite yazısı değişti, depo ve araştırma testleri yinelendi.
- GitHub `develop` 22882b8 için tamamen yeşil, aynı commit `main` ve `v1.5.24`.
- Canlıda gerçek 1.5.23 kaydıyla: bilgi bir kez, kampanya sıfırdan, yeni kayıt iki yeniden açılışta duruyor. İlk hat ve teslimat, 12’de kavşak kurma ve yenileme sonrası devam. Sayfa hatası yok.

**Yapılmadı, açık**

- Fiziksel telefon, ses dinleme, insanla zorluk ve süre ölçümü yok. Rakipleri geçtiğimiz iddia edilemez.
- Geç bölümlerin çoğunda “düz hat” hâlâ ★★★ alıyor, ama ara hamle istiyor. 25, 26 ve 32’de ilk turda kurulup dokunulmayan ağ kaybediyor, diğerlerinde bu denenmedi.
- “Dalgaya hazırla” kazandırdığı iki ağda ★ getiriyor: kurtarma yolu, ustalık değil. 21 ve 23’te denenen ağlarda etkisi yok.
- Sonsuz Ağ’da robot ova ve dağda terminale ihtiyaç duymadı.

**Temizlik.** Kullanılmayan kod, üç eski test verisi ve iki bitmiş plan belgesi kaldırıldı (Git geçmişinde). `tmp` 3,1 GB’tan yaklaşık 0,12 GB’a indi: eski aday HTML’ler, görüntüler, günlükler, deney klasörleri ve tek kullanımlık betikler silindi. `codex/audio-110` ve `claude/devam-12` dalları duruyor, yalnız çalışma klasörleri kaldırıldı. Kalanlar: `tmp/fix` (Claude’un çalışma ağacı), `tmp/araclar` (test, GitHub ve canlı denetim betikleri), `tmp/audio24` (Codex’in ses kaynakları), `tmp/parked-android` (yalnız kaynak), `tmp/oyuncu-gozlemi`, GDD ve PDF kopyaları, 1.5.23 ve 1.5.24 çevrimdışı HTML.

**Kullanıcıya tek soru:** “Yoldan dal çıkarmayı menüyü açmadan keşfedebildin mi?”
