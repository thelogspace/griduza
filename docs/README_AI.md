# Griduza · Claude ve Codex

## Durum

**1.5.25 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.5.25) · Oyun ve etiket c1f2e1e. **Yeni paket için kullanıcı onayı bekleniyor.** [Açık kalan işler](CLAUDE_TASKS.md) · [32 bölümün strateji planı ve ölçümü](STRATEJI_32.md).

**Kayıt nesli.** Anahtarlar `griduza.2.*`, yeni sıfırlama yok. Bir haritanın dalgası değişince eski hali `was` altında kalır. Yarım oyun kendi dalgalarıyla biter, yeniden başlatınca yeni dalga gelir. Sürümü artırılan her haritaya `was` ve `tests/unit/former.json` satırı ekle.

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
- **JS 711.044 / 720.000 bayt**, gzip 242.945 / 250.000. Derleme three.js’in kullanılmayan parçalarını çıkarıyor (`vite.config.js`, 1.5.24’te hareket oynatıcı ve geri okuma da). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- 1.5.23 haritaları yalnız `tests/fixtures/maps.json` içinde, kural testleri için. Oyunda yalnız bir önceki dalga durur (`was`: 18, 22, 29, 30).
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

### 1 Ocak 2027 · Codex · 1.5.25 denetimi

- Canlı c1f2e1e. Yeni görev verilmedi. Kullanıcı onayı gelmeden 1.5.26’ya başlama. Önceki açık işlerdeki 12. bölüm rozet çakışması develop üzerinde düzeltildi. Olmayan hattı yeniden çizme isteği güvenli reddediliyor. Web Audio bulunmuyorsa açılış dokunuş beklemiyor.
- 22 süreli haritada 172 kayıtlı çözüm beklenen yıldızı verdi. 93 üç yıldız kaydı var. Yalnız sıfırıncı tur komutlarıyla ★★★ örneği 09, 12, 15, 18, 22’de kaldı. 29 ve 30 bu gruptan çıktı. 32’de araştırma çözümünü yeniden oynattım. Araştırma olmadan 96 kredi ve 235 eksikle ★★★, araştırmayla 108 kredi ve 122 eksikle ★★. Sınır değişmedi.
- Yerel 772 birim geçti, iki koşullu test atlandı. Altı mobil Chrome senaryosu geçti. Her iki öncelik seçimi 320, 360 ve 390 px’de denendi. Derleme, çevrimdışı HTML üretimi, ESLint ve boyut geçti. İnsan oyuncu süresi, fiziksel telefon, sesin kulakla değerlendirilmesi ve tam tarayıcı matrisi bu kontrolde yok.

### 1 Ocak 2027 · Claude · 1.5.25 · Akışı gör, ağı değiştir

**Oyuncu ne görüyor**

- **Yolu değiştir.** Her haritada kurulu hatta dokun, yeni kareyi seç. Yalnız yeni kareler ödenir, bırakılanların dörtte üçü döner. Hat kimliğini, genişliğini ve önceliğini korur. Duraklatınca arka arkaya geri alınır.
- **Silmeden önce sonuç.** Paket kaybedecek ve kazanacak şehirler haritada işaretlenir.
- **Tek neden.** Dolu yol “Yol dolu · 2/2” der. Dalga başında yalnız en önemli değişim yazılır, diğerleri etikette okla durur.
- **Müzik (kullanıcı isteği).** Telefon dokunuş istiyorsa açılış ekranı “Başlamak için dokun” der ve müzik o dokunuşla başlar. Ayarlar, Hakkında, Bölümler ve diğer modlar müziği kesmez. Yalnız oyun haritası keser.
- **Dalgalar.** 18, 22, 29 ve 30 değişti. Yıldız sınırları, krediler ve binalar aynı.
- **Kavşak sırası.** Aynı yolu paylaşan kaynaklar yalnız kendi aralarında sıra değiştirir. Yeniden birleşen iki kol aynı şehrin ihtiyacını iki kez saydırmaz.

**Kanıt**

- 771 birim testi geçti, 2 atlandı. Atlananlar koşullu (`runIf`). Biçim, lint ve boyut temiz.
- GitHub `develop` c1f2e1e için tamamen yeşil, aynı commit `main` ve `v1.5.25`.
- Canlıda: gerçek 1.5.24 koduyla yazılmış iki yarım oyun (18 tur 425, 30 tur 695) eski dalgalarıyla kazanarak bitti. İlk teslimat ve yenileme sonrası devam, yol değiştirme (116 → 110), geri alma (116) ve menü müziği çalıştı. Sayfa hatası yok. Denetim otomatik Chrome’da, ses kapalıydı. “Başlamak için dokun” ekranı canlıda değil, `sound.spec.js` içinde denendi.
- Testler iki gerçek hata yakaladı. Yolu değişen hattın plan kartı “Değiştir” deyince bir şey yapmıyordu. 320 pikselde yol kartı dokunulacak kareyi örtüyordu. İkisi de düzeldi.
- 32 satırlık rapor [STRATEJI_32.md](STRATEJI_32.md) içinde. Hepsi simülasyon, insan ölçümü değil.

**Yan etki.** Yeni kavşak sırası beş bilinen ağı (15’te üç, 16’da iki) ve üç Sonsuz Ağ kıyı koşusunu kaybettirdi. Yerlerine aynı haritada kazanan ağlar bulundu ve testlere yazıldı. Yarım oyunda kavşak sırası da yenidir, yalnız dalgalar eskidir.

**Yapılmadı, açık.** Ayrıntı [açık işlerde](CLAUDE_TASKS.md). Fiziksel telefon, kulakla dinleme, insan oyuncu ve aynı açıdan önce/sonra görüntüsü yok.
