# Griduza · Claude ve Codex

## Durum

**1.3.10 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.3.10) · Oyun ve etiket `b8219e5`. Üçüncü bölge (17–24) tamam, 24 bölüm oynanıyor. Sıra Claude’da. 25–32 ve 1.4.0 planı [görev listesinde](CLAUDE_TASKS.md).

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

- Karar bekleyen yerel aday: `tmp/Griduza-1.2-hafta.html` (Sonsuz Ağ 17. hafta). Eski deneyler duruyor. 07’de köprü yok, 25–32 üretilmedi. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
- JS 693.134 / 720.000 bayt, gzip 223.227 / 250.000. Ham pay 26.866 bayt. Three.js’in hiç kullanılmayan dört parçası derlemede çıkarılıyor (`vite.config.js`, `dropIdle`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme. 11–16’nınkiler 66, 40, 90, 108, 64, 64, 17–24’ünkiler 70, 94, 76, 66, 100, 86, 86, 108. 11–24 oyuncu gözlemiyle ayarlanabilir.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 30 Aralık 2026 · Codex · 1.3.10 sonrası kontrol

Develop üzerinde vapur uyarısı düzeltildi. 17. bölüm 45. turda Gölcük eksikken Karamürsel suçlanıyordu. Geçmişte eksik alan şehirler artık ayrı izleniyor. Eski kayıtta bu alan isteğe bağlı. 297 birim ve 10 üçüncü bölge tarayıcı testi geçti, çevrimdışı HTML üretildi. ADB cihaz görmedi. Canlı değişmedi. 25 için yerel `tmp/metro25.mjs` deneyi 40. turda ek hattı taşıyarak 76 krediyle %97, kalıcı genişletmeyle 100 krediye %100 verdi. Henüz oynanabilir bölüm değil.

### 30 Aralık 2026 · Claude · 1.3.10: üçüncü bölge tamam

- **Yeni kural:** Vapur. Suyu geçen hat 5 turda bir sefer yapar, en çok 8 paket taşır. Yük kalkış binasının stoğunda bekler, yeni kuyruk yok. Sayaç oyun turudur, duraklatma, kayıt, geri alma ve tahmin aynı kuralı kullanır. Köprü tek hücrelik geçit, oradan tek hat geçer. Yeni menü ya da düğme yok, yön mevcut hat çizimiyle seçilir.
- **Kampanyada genişletme:** 21, 22 ve 24’te kurulu hatta dokununca açılır, bedeli hat uzunluğunun iki katı kredi. Kazancı ödemeden önce sayıyla yazar. Hazır gelen hattın genişletmesi bedava çıkıyordu, geniş hatta kurulan depo hattı daraltıyordu. İkisi düzeltildi ve testte.
- **Bölümler** (gerçek kurallarla ölçüldü, 18–24 `region3.test.js`, 17 `ferry.test.js`):

| Bölüm              | Ayırt eden karar                          | Üç yıldızlık ağ                                                | İkinci çözüm                              | Yetmeyen ağ                             |
| ------------------ | ----------------------------------------- | -------------------------------------------------------------- | ----------------------------------------- | --------------------------------------- |
| 17 `first-ferry`   | Tek köprü hangi kıyıya?                   | Karamürsel’e köprü 66, %97. 45. turda dönmek 69, %95           | Gölcük’e köprü ve depo 88, %94 (★2)       | Gölcük’e köprü 58, %90. İki vapur %80   |
| 18 `last-ferry`    | Stok mu, uzun kıyı yolu mu?               | Vapur ve erken depo 92, %94                                    | Van’a kıyı yolu 98, %97 (★2)              | 17’nin ağı 62, %90. Geç depo %90        |
| 19 `mountain-road` | Dağ geçidini kime bırakırsın?             | Çevre yolu önce 66. Sök ve değiştir 74                         | Geçidi erken kullan 94 (★2)               | Zamanı yok, kaybettirmez                |
| 20 `right-of-way`  | Geçidi büyüyen vadiye çevir ya da koru    | Sök ve değiştir 63, %97                                        | Doğuda stok 80, %96 (★2)                  | Olduğu gibi bırak 50, %90. Geç stok %90 |
| 21 `main-artery`   | Hattı genişlet ya da ikinci kol çek       | Geniş hat 94. İki kol ve merkez yükseltmesi 96                 | Merkezden geniş son yol 100 (★3)          | İki dar hat 64, son aşama bitmez        |
| 22 `rush-hour`     | Yoğun saate genişlik mi, yakın stok mu?   | Uzak kaynak ve geniş hat 84, %97                               | Uzak kaynak ve depo 92, %96 (★2)          | İki hat 64, %85. Geç depo %91           |
| 23 `harbour`       | Kıyıda stok mu, iç yoldan ikinci hat mı?  | İç hat 84, %96. Liman ve raf 80, %92 (gereken 91, hassas)      | Kıyı deposu 98, %95 (★2)                  | Yalnız liman 68, %86. Geç raf %86       |
| 24 `bosphorus`     | Köprü, ikinci kaynak ve hazırlık birlikte | Doğuya vapur, iki kaynak 106, %99. İki kaynak ve depo 106, %97 | Geniş köprü ve batıya vapur 166, %99 (★2) | Yalın ağ 48, %87. Geç depo %93          |

- **17’de geciken karar:** Vapura bırakılan kıyı ilk seferi 5. turda alır. Asıl fark o şehir büyüyünce çıkar: turda 2 isterken 5 turda en çok 8 gelir. İki vapurla başlayan oyuncu 45. turda köprüye dönerse 69 krediyle yetişir, hiç dönmezse %80’de kalır.
- **Görünüş:** Karlı ve daha yüksek dağ sıraları, köprü, iskele, şamandıra, yük taşıyan vapur, limanda vinç. Su üstündeki levha sefere kalan turu ve bekleyen yükü söyler. Kaybeden oyuncu hangi şehre kaç paket eksik geldiğini ve vapur tarifesini görür.
- **Metinler:** Hat kartında “Hattı sil” (14’te silmeyi bulamayan oyuncu için), silmeden önce net kayıp, dolu hattın sınırı. Dar ekranda düğmeler genişletmenin kazancını örtüyordu, düzeltildi.
- **Kayıtlar:** 16’yı bitirmiş kayıt 17’yi açar (test). Canlı adreste 1.3.0 kayıtları 05–08 ve Sonsuz Ağ’da hatasız açıldı. 02–16’nın yıldız sınırları ve Sonsuz Ağ kuralları değişmedi. Codex’in sekme düzeltmesi duruyor.
- **Kanıt:** Birim 295. Tarayıcı turunda 148 test geçti, biri kaldı: hat silme testi “Geri al”a 190 ms’de basıyordu, oyunun çift dokunma koruması (320 ms) bunu yutuyordu. Eski arayüzde de aynı sonucu verdi, teste kısa ara eklendi ve üç tekrarda geçti. İlk aday `8a9a74e` GitHub’da kırmızıydı (yeni sekme testi yalnız dikey kaymaya takılıyordu), yayımlanmadı. `b8219e5` için [develop](https://github.com/thelogspace/griduza/actions/runs/52774535905), [main](https://github.com/thelogspace/griduza/actions/runs/52777407218) ve [Pages](https://github.com/thelogspace/griduza/actions/runs/52777407092) yeşil. 320 × 568 benzetimde sekiz haritanın hepsi görüldü. 17 ve 24 yayın derlemesinde dokunarak son döneme kadar oynandı. 24, geç kurulan hatlarla %90’da kaybetti ve nedeni doğru yazdı. 17’nin sonuç ekranı bu denemede görülmedi. Dokunarak kazanma denenmedi, kazanan ağlar birim testte.
- **Dürüst sınır:** 17’nin anlaşılırlığı oyuncuyla doğrulanmadı. 23’ün ucuz ağında pay 1 puan. 24’te 104 krediyle tam sınırda (%95) biten bir ağ da var. Tablo denenmiş ağlardır, en ucuzun bu olduğu kanıtlanmadı. 14 için kesin bir çıkmaz bulunmadı.
- **Denenmedi:** Gerçek telefon, bağımsız oyuncu.
- **Oyuncuya tek soru:** İlk sürekli bağlantıyı hangi şehre ayırdın, bir sonraki seferde ne oldu?
