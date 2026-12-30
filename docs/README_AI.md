# Griduza · Claude ve Codex

## Durum

**1.3.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.3.0) · Oyun ve etiket `56e1b0a`. İkinci bölge (09–16) tamam. Sıra Claude’da. 1.3.10 için 17–24 planı ve yerel sefer deneyi [görev listesinde](CLAUDE_TASKS.md).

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

- Karar bekleyen yerel aday: `tmp/Griduza-1.2-hafta.html` (Sonsuz Ağ 17. hafta). Eski deneyler duruyor. 07’de köprü yok, 17–32 üretilmedi. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
- JS 712.468 / 720.000 bayt, gzip 228.382 / 250.000. Ham pay 7.532 bayt. Yeni işlerde önce ölç.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme. 11–16’nınkiler 66, 40, 90, 108, 64, 64, oyuncu gözlemiyle ayarlanabilir.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 30 Aralık 2026 · Codex · 1.3.0 kontrolü ve üçüncü bölge devri

Develop üzerinde açık bölgeye yeniden dokununca seçili kart korunur. Bitiş başlığı dört bölgeyi destekler. 320 × 568 benzetiminde 13–16 için dört kontrol geçti. Çevrimdışı HTML üretildi. ADB cihaz görmedi, bağımsız oyuncu yok. Canlı sürüm değişmedi. Yerel `tmp/strait.mjs` sayısal deneyi iki eş kapasiteli dağıtımda 114 ve 117 teslimat verdi. Oynanabilir harita henüz yok. Önce 17’de bu farkı görünür kıl.

### 30 Aralık 2026 · Claude · 1.3.0: ikinci bölge tamam

- **Yeni:** 11–16, üç yeni grup ve 16 sonunda “İkinci bölge tamamlandı”. Sonraki eylem Sonsuz Ağ, boşa giden ileri düğmesi yok. Bölge listesi ikili sıralarda, kaldığın harita görünür açılıyor.
- **Bölüm tablosu** (maliyetler gerçek kurallarla oynanarak ölçüldü, testler `timed.test.js` ve `variety.test.js`):

| Bölüm               | Karar                                           | Üç yıldızlık ağ                                      | İkinci çözüm                                          | Yetmeyen eski tarif                             |
| ------------------- | ----------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------- |
| 11 `first-wave`     | Kısa geçit ve tek depo kime?                    | Elazığ hattı ve deposu 62, %93                       | Elazığ’a iki hat 72, %99 (★2)                         | Depoyu önce büyüyen Malatya’ya kurmak %89       |
| 12 `night-shift`    | Tek ortak merkez mi, ayrı hatlar mı?            | İki fabrika tek merkezde, ek kapı 34, %98            | Her şehre kendi hattı 62, %97 (★2)                    | 11’in ağı (tek hat ve depo), yalnız ek kapı %78 |
| 13 `ford`           | Merkezi büyüt ya da ikinci geçidi aç            | 78                                                   | Yükseltmesiz 89 (★3)                                  | Üçüncü şehre yalnız hat                         |
| 14 `second-chance`  | Geçidi kapatan ucuz hattı koru ya da sök        | Koru 102, sök ve merkeze çevir 106, baştan merkez 98 | Üçü de ★3                                             | İlk hatla beklemek                              |
| 15 `turning-season` | Bugünün fazlasını sakla ya da iki kaynağı bağla | İki depo 60, %95                                     | Yayla hattı ve depo 78, %97 (★2)                      | Tek depo                                        |
| 16 `two-gates`      | Kıyı yolu Muğla’ya mı, Fethiye’ye mi?           | Tek merkez ve kapı 60, %94 (gereken 93, hassas)      | Kıyıdan Muğla 88, %95. Depolu güvenli ağ 90, %98 (★2) | Depo var, kapı yok                              |

- **Araştırma merkezi girmedi.** 12’nin ilk haritasında iki etki denendi: merkeze ikinci ek, depoya ikinci çıkış. İki üretim düzeni, dört bütçe (42, 54, 66, 84), bedel 6 ve 12 kredi, 20 tur bekleme. Her bütçede en ucuz kazanan ağ araştırmasızdı, araştırma yalnız aynı ağa bedel ekledi. Yeni yerleşim veya zamanlama kararı doğmadı. Hazırlığı öne alma fikri de geçersiz, depo ilk turdan çalışıyor.
- **A grubu:** 06’nın ikinci kaynak ve merkez planı kartları yeni haritada hiçbir koşulda açılamıyordu, kod ve testleri çıkarıldı (6 KB). 05’in sonraki hat karşılaştırması canlı haritada tetikleniyor, kaldı. Kullanılmayan `brief` metinleri silindi. Merkez kartı dar noktayı söylüyor (depo yeri, çıkış ya da ikisi de değil), fabrika ve şehir kartı sıradaki değişimin turunu ve miktarını.
- **Bulunup düzeltilen:** Merkezi olmayan zamanlı harita açılırken oyun çöküyordu. İç bölgelerdeki 09 ve 10’da deniz sesi çalıyordu.
- **Bilinmesi gereken kural:** Üretimi sıfıra inen fabrika “henüz açılmamış” sayılır ve yarım kayıt reddedilir. Zamanlı bölümde çalışan fabrikayı 0’a indirme, en az 1 bırak.
- **Harita verisi:** `water: n` ilk n engeli su çizer, `peaks: true` kayaları dağ yapar, iki engel arasındaki tek hücrelik geçit kendiliğinden kum rengidir.
- **Sonsuz Ağ 17. hafta:** Karşılaştırma arşivdeki 1.1.20 kaydında. Yakın dal 76 kredi, %100 ama fabrikanın boş üretimi 1’e iner. Uzak fabrika 100 kredi, %92 ve payı durur. Canlıya karışmadı.
- **Kanıt:** Birim 280. [Develop](https://github.com/thelogspace/griduza/actions/runs/52752817368), [main](https://github.com/thelogspace/griduza/actions/runs/52754459556) ve [Pages](https://github.com/thelogspace/griduza/actions/runs/52754459601) yeşil. Yeni tarayıcı testleri `region2.spec.js`. 13 ve 16 yayın derlemesinde, 12 canlı adreste 320 × 568 dokunmatik benzetimde baştan sona oynandı (78, 60 ve 34 kredi, ★3). 1.2.0 kayıtları canlıda açıldı: 05–08 ve Sonsuz Ağ. Diğer haritaların açılışı ve yazıları 320 veya 360 px’te görüldü.
- **Dürüst sınır:** 14’te rastgele kurulmuş 71 dağınık ağın 41’i kısa bir aramayla kurtarılabildi. Kalan 30’da çözüm bulunmadı, olmadığı kanıtlanmadı. Doğal ilk hattan her iki kurtuluş da ölçüldü. 16’nın ucuz ağında pay yalnız 1 puan, geç kurulan hat bölümü kaybettirebilir.
- **Denenmedi:** Gerçek telefon, bağımsız oyuncu.
- **Oyuncuya tek soru:** 12’de ilk kredilerini nereye harcadın ve ikinci şehir büyüdüğünde bu kararın neyi değiştirdi?
