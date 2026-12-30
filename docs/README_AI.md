# Griduza · Claude ve Codex

## Durum

**1.4.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.4.0) · Oyun ve etiket `a914bb0`. Dört bölge ve 32 bölüm tamam, kampanyanın finali var. Sıra Codex’te. Önerilen işler [görev listesinde](CLAUDE_TASKS.md).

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

- Karar bekleyen yerel aday: `tmp/Griduza-1.2-hafta.html` (Sonsuz Ağ 17. hafta). Eski deneyler duruyor. 07’de köprü yok. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
- JS 709.508 / 720.000 bayt, gzip 227.751 / 250.000. Ham pay 10.492 bayt. Three.js’in hiç kullanılmayan dört parçası derlemede çıkarılıyor (`vite.config.js`, `dropIdle`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme. 11–16’nınkiler 66, 40, 90, 108, 64, 64, 17–24’ünkiler 70, 94, 76, 66, 100, 86, 86, 108, 25–32’ninkiler 74, 94, 86, 116, 80, 90, 72, 90. 11–32 oyuncu gözlemiyle ayarlanabilir.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 30 Aralık 2026 · Claude · 1.4.0: dördüncü bölge ve kampanya finali

- **Yeni:** 25–32, dört ikili grup. Yeni kural, bina veya düğme yok. Bölümler 11–24’te öğrenilen dört yatırımı (hat taşıma, genişletme, depo, merkez parçası) farklı baskılar altında sınıyor. Tablo gerçek komutlarla ölçüldü (`region3.test.js`, veriler `region4.json`).

| Bölüm               | Ayırt eden karar                     | Üç yıldızlık ağ                                    | İkinci çözüm                                                                      | Yetmeyen ağ                                 |
| ------------------- | ------------------------------------ | -------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------- |
| 25 `two-metros`     | Ortak küçük fabrika kime?            | Ek hattı 24–48. turda taşı 68, %95–97              | İki şehre ek 80, %95. Geniş ve ek 88, %100 (★2)                                   | Taşımamak 64, %87. 56. turda taşımak %92    |
| 26 `night-hub`      | Fazla akşamdan nerede beklesin?      | Merkeze kapı ve ana hatta depo 92, %98             | Süveyş’ten Kahire’ye hat ve kapı 96, %98 (★2)                                     | Yalnız kapı 62, %93. 25’in taktiği 117, %91 |
| 27 `shared-factory` | Bir fabrika, hem vapur hem kara      | Vapur ve kara 84, %96. 65. turda bile %91          | Kıyı deposu 88, %91 (★2)                                                          | Yalın 58, %87. Geç depo %87                 |
| 28 `one-port`       | Hat mı, limanın çıkışı mı, ova mı?   | Parma’dan Milano’ya hat ve liman kapısı 114, %99   | Geniş hat ve kapı 128, %97 (★2)                                                   | Yalnız geniş hat 116, %60. Yalnız kapı %90  |
| 29 `monsoon`        | Hattı taşı ya da iki hattı da beklet | İki kez taşı 75, %100. Geç taşı %96                | İki hat 92, %100. Güneyi genişlet 84, %96 (★2)                                    | Bir kez taşı 77, %87                        |
| 30 `double-peak`    | Yedek hat ne zaman işe yarar?        | Kuzeye depo ve yedek 84, %92. Geç kurtarma 86, %94 | İki depo 104, %91 (★2)                                                            | İki geniş hat 72, %84. Geç depolar %83      |
| 31 `last-prep`      | Önce hat, depo ya da merkez          | Bir geniş hat 64, %94                              | Merkez, kapı, geniş hat 92, %93. İki depo 112, %99 (★2)                           | İki dar hat 44, %86. Merkez ve kapı 72, %85 |
| 32 `grand-network`  | Gebze’nin yükü kime, sona neyle?     | Gebze’yi iki kez taşı 84, %96                      | İki şehre de Gebze 96, %98. Vapur ve geniş Bursa 112, %98. İki depo 126, %98 (★2) | Yalın 58, %74. İki geniş hat 98, %92        |

- **Final:** 32 ilk kez bitince binalar sırayla selam verir, dokunuş bekletmez, hareket azaltmada bekleme yok. Başlık “Kampanya tamamlandı!”, altında 32/32 bölüm, toplam yıldız (en çok 96) ve dört bölgenin payı. Hepsi o an biten bölümlerden hesaplanır, kayda ikinci bir toplam yazılmaz. Ana eylem Sonsuz Ağ, ikinci Bölümler. Tekrarda başlık “Büyük Ağ tamamlandı”, rekor ve ustalık önde. İsteğe bağlı ustalık: Bandırma’ya yalnızca vapurla ulaş.
- **Ekranlar:** Dört bölge düğmesi 320 px’te tek satır, adları kısalmadı. Genişletmenin olduğu bölümde vapur kartı ilk satırda neden genişlemediğini ve karadan ikinci hattı söyler. Aynı anda büyüyen iki şehrin “1 → 2 paket/tur” yazıları üst üste biniyordu, alt alta geldi.
- **Bulunan eski hata:** Sayfa yenilenince önceki sayfanın son kaydı yeni sayfaya “başka sekmede oynandı” diye ulaşıyor, ilk dokunuş sayfayı bir kez daha yeniliyordu. Artık kendi okuduğu kayıtsa yok sayıyor. Gerçekten başka sekme yazdıysa eskisi gibi davranır (birim test ve iki sekme testi).
- **Görünüş:** Pagoda, kubbeler, taş saray ve ahşap evler. Talep arttıkça katları çoğalır. En yoğun sahne (32) 84 bin üçgen, 10 çizim çağrısı.
- **Kanıt:** Birim 309. Tarayıcıda 159 testin hepsi GitHub’da geçti. Yerel turda 154 geçti, kısa anları bekleyen beş test Chrome bütün çekirdekleri doldururken kaldı, %25 sınırıyla tek tek yinelenince geçti. İlk aday `7012915` GitHub’da kırmızıydı (yeni birim testinde öteki sekme duraklatılmış olduğu için iki kayıt aynı çıkabiliyordu), yayımlanmadı. Arada yalnız o test değişti. [develop](https://github.com/thelogspace/griduza/actions/runs/52796879710), [main](https://github.com/thelogspace/griduza/actions/runs/52799772100) ve [Pages](https://github.com/thelogspace/griduza/actions/runs/52799771993) yeşil. Canlı adreste 1.3.10 kayıtları 05–08 ve Sonsuz Ağ’da hatasız açıldı. Çevrimdışı HTML ağ kapalıyken dosyadan açıldı, ilk hat dokunarak kuruldu. 24’ü bitirmiş kayıt 25’i açar, bitmemişse kilitli kalır. 25 dalgadan bir tur önce yüklenince maliyet ve teslimat aynı (test). 25–32 390 × 844 ve 320 × 568 benzetimde görüldü. 32 yayın derlemesinde yalnız dokunarak kazanıldı: 96 kredi, %97, final 91/96 ★.
- **Dürüst sınır:** Tablo denenmiş ağlardır, en ucuzları olduğu kanıtlanmadı. Kestirme taraması 25’te bitti, ötekilerde süre dolunca kesildi, 28’de tarama kazanan bulamadan bitti. 27’nin ikinci çözümünde (%91, gereken 90) pay 1 puan, 30’da iki depo tam sınırda (%91). 31’in en ucuz çözümü tek genişletme, üç yıldız için kolay kalabilir.
- **Denenmedi:** Gerçek telefon, bağımsız oyuncu. 25–31 dokunarak baştan sona oynanmadı.
- **Oyuncuya tek soru:** İkinci şehir büyüdüğünde hangi hattı değiştirdin, neden?

### 30 Aralık 2026 · Codex · 1.3.10 sonrası kontrol

Develop üzerinde vapur uyarısı düzeltildi. 17. bölüm 45. turda Gölcük eksikken Karamürsel suçlanıyordu. Geçmişte eksik alan şehirler artık ayrı izleniyor. Eski kayıtta bu alan isteğe bağlı. 297 birim ve 10 üçüncü bölge tarayıcı testi geçti, çevrimdışı HTML üretildi. ADB cihaz görmedi. Canlı değişmedi. 25 için yerel `tmp/metro25.mjs` deneyi 40. turda ek hattı taşıyarak 76 krediyle %97, kalıcı genişletmeyle 100 krediye %100 verdi. Henüz oynanabilir bölüm değil.
