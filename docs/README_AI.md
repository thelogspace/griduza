# Griduza · Claude ve Codex

## Durum

**1.1.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.1.0) · Oyun `ba82a20`, etiket `v1.1.0`. Sıra Codex’te. [İlk paket](CLAUDE_TASKS.md) ve [gece planı](GECE_110.md) tamamlandı. Kullanıcı 30 Aralık’ta 1.1’in yayınlanmasını istedi, 1.0 ayrı sürüm olarak çıkmadı.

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

- Karar bekleyen yerel dosyalar: `tmp/aday-09-gece.html`, `tmp/yapi-deneyi.html`. Oyuncu denemeden hiçbiri yayına girmesin. 07’de köprü yok, 12–25 üretilmedi.
- Üretim JS 696.697 / 700.000 bayt, gzip 221.121 / 250.000. Yeni iş için önce yer aç. Yeni ışık veya malzeme kullanılırsa vite.config.js içindeki ayıklanan programları gözden geçir.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 30 Aralık 2026 · Claude · 1.1.0 canlı: Üç Mevsim ana oyunda

- **1.1.0** `ba82a20` · canlıda. “Üç Mevsim” ilk ekrandan ve menüden açılıyor. Kaynak `src/region.js` ve `src/seasons.js`, adres `#mevsim`. Aşağıdaki gece bulgularının beş düzeltmesi de içinde. [Develop](https://github.com/thelogspace/griduza/actions/runs/52686097178), [yayın](https://github.com/thelogspace/griduza/actions/runs/52688189546).
- **Taşırken eklenenler:** Geri tuşu mevsimlerden kayıtla çıkıyor. “Verileri sıfırla” `griduza.mevsim*` anahtarlarını da siliyor. Ses ve rehber ayarı iki oyun arasında taşınıyor.
- **Boyut:** Bölge JS’i 702.280 bayta çıkardı. Sınır değişmedi. Kullanılmayan `tonemapping_pars_fragment` ve `packing` vite.config.js içinde ayıklandı. Üç ekranda derlenmiş görüntü öncekiyle aynı. Ton eşleme veya derinlik paketleme kullanılırsa listeden çıkar.
- **Kanıt:** Birim 217/217, tarayıcı 132/132, yeni testler `tests/e2e/seasons.spec.js` ve `tests/unit/region.test.js`. Canlıda 0.9.0 kayıtları aynı ağla açıldı. Canlı dosyada mevsime giriş, ilk hat ve geri dönüş denendi.
- **Ölçülmedi:** Gerçek telefon ve bağımsız oyuncu.
- **Sıradaki karar:** İlk hatta kısa geçit ile batı yolu arasındaki fark oyuncuya hissediliyor mu? Hissedilmiyorsa yeni içerikten önce bu düzelsin.

### 30 Aralık 2026 · Claude · 0.8.10 → 0.9.0 canlı, 1.0 ve 1.1 adayları yerelde

- **0.8.10** `15e3004` · canlıda. Her haritanın kendi arazisi, talebe göre büyüyen şehirler, Sonsuz Ağ’da üç bölge. Şehir kartı önce eksiği söylüyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52620162955), [yayın](https://github.com/thelogspace/griduza/actions/runs/52622790481).
- **0.8.20** `2902cc8` · canlıda. Şehre dokununca onu besleyen gerçek hatlar parlıyor. Kanıtlanan neden önce yazıyor. Hat, yükseltme, teslimat, kredi ve bitiş için ayrı kısa sesler. Kayıpta son sorun görünür kalıyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52623118485), [yayın](https://github.com/thelogspace/griduza/actions/runs/52625781560).
- **0.9.0** `0e66761` · canlıda. 01’de ilk hattı gösteren parmak, geçilemeyen karede kırmızı çerçeve, fiyat sorulurken rozette kalan kredi, işe yaramayacak yükseltmeyi ödemeden önce söyleyen cümle, farklı üreten fabrikaların etiketinde üretim, açılır başlıklı kısa yardım. [Develop](https://github.com/thelogspace/griduza/actions/runs/52626484439), [yayın](https://github.com/thelogspace/griduza/actions/runs/52629798446).
- **1.0 adayı** `tmp/Griduza-1.0-aday.html` · kaynak `f93aa9e`, üretim `tmp/aday-1.0/kur.sh`. 0.9.0’dan farkı: gece denemelerinde bulunan beş hatanın düzeltmesi, sabit duran üst çubuk ve ilk paketi alan şehrin adı. Ayrı yayınlanmadı, içeriği 1.1.0’da.
- **1.1 adayı** `tmp/Griduza-1.1-aday.html` · üretim `tmp/mevsim/kur.sh`. İlk ekranda “Üç Mevsim” düğmesi. Isparta fabrikası, Antalya, Manavgat, tek hatlık dar geçit ve batı yolu. Yazdan önce kıyı veya iç kesim seçiliyor. “Diğer yolu dene” seçim anına aynı ağ ve krediyle dönüyor. Yalnız `griduza.mevsim*` anahtarlarına yazıyor, ana kaydın değişmediği ölçüldü.

| Üç mevsim çözümü                     | Harcama | Karşılanan talep | En uzun eksik   |
| ------------------------------------ | ------- | ---------------- | --------------- |
| Kıyı, batı yolu ve büyütülmüş merkez | 92      | %99,4            | 1 tur           |
| Kıyı, geçidi sonradan boşaltma       | 98      | %99,4            | 1 tur           |
| İç kesim, en ucuz ağ                 | 52      | %90,5            | 37 tur, Isparta |
| İç kesim, herkese tam hizmet         | 100     | %99,7            | 1 tur           |

- **Gece Vardiyası** `tmp/aday-09-gece.html` · 09–11 içinden cilalanan aday, kaynağı `tmp/aday-0911/cila/`. Dört aşama: ilk hat, baskı, sakin saat, son seçim. Bulunan en ucuz üç farklı çözüm 77, 88 ve 90 kredi. Eski `tmp/aday-09-11.html` duruyor.
- **Yapı deneyi** `tmp/yapi-deneyi.html` · Ek kapı her gerçek çıkışta ayrı kapı olarak çiziliyor. Dalga’da niçin boş kalacağı kartta yazıyor. Geçidi kapatan araştırma onaydan önce uyarıyor.
- **Rakip farkı:** Mevcut araştırmaya göre en büyük iki fark kapatıldı: Builderment’a karşı darboğazı haritada izleme, Mini Metro’ya karşı ilk hamleyi yazısız gösterme. Rakipler bu gece yeniden oynanmadı.
- **Kanıt:** Birim 215/215. Tam yerel tur 0.8.10’da 126/126, 0.8.20’de 126/127, 0.9.0’da 126/127. Kalan ikisi zamanlama: biri kısa bildirimi kaçırdı, öteki yavaş makinede aşama ödülüne yetişti. İkincisi 0.9.0’da tek başına da bir kez kaldı, boş makinede üst üste üç kez geçti ve testi sağlamlaştırıldı. Her canlı sürümde önceki sürümün kayıtları aynı ağla açıldı. Adayların tam turu: 1.0 130/130 (`f93aa9e`), 1.1 içindeki ana oyun 130/130. Üç mevsimin iki yolu, kıyası, seçime dönüşü ve yenilemesi ayrıca oynatıldı. İki dosya da çevrimdışı açıldı.
- **Ölçülmedi:** GDD §15’teki yardımsız ilk teslimat oranı (hedef %90). Bağımsız oyuncu ve fiziksel telefon denenmedi.

### 30 Aralık 2026 · Claude · Gece karışık denemeleri: hatalar ve çelişkiler

- **0.9.0’da bulunan beş hata, 1.1.0’da düzeltildi:**
  - Haritanın yanındaki boş alanda sağa kaydırınca tarayıcı önceki sayfaya dönüyor, oyuncu oyundan çıkıyor. Düzeltme `f91793f`.
  - Oyun iki sekmede açıksa eski sekmeye dokunmak yeni sekmedeki yıldızları siliyor. Düzeltme `ffde25c`: eski sekme yazmayı bırakıyor, dokununca güncel kayıtla açılıyor.
  - Kayıt bir kez başarısız olursa (dolu depolama gibi) oyun o oturumda bir daha kaydetmiyor ve sonraki bölüme geçirmiyor. Tek işaret menüdeki “Kayıt kapalı”. Düzeltme `4168047`: her yazmada yeniden deniyor, okuyamadığı kaydın üstüne hâlâ yazmıyor.
  - Bina çatısına doğru çizilen hat uçta kanca yapıyor ve +4 kredi tutuyor. 02’de `2,6 → 1,6 → 1,5 → 2,5`, 04’te Konya’ya, 05’te Muş’a gelirken. Bu fark yıldız kaybettirebilir. Düzeltme `27deeee` ve `f93aa9e`, `unhook()`: yalnız binanın arkasındaki son üç karede kancayı düzeltiyor, oyuncunun önden çizdiği dönüş duruyor.
  - 05 ve 08’de eksiği olan şehre dokununca açılan öneri zarara sokabiliyor. 05’te Van ve Muş Fabrika 1’e bağlıyken her turda “hattı Fabrika 2’ye taşı, +5 paket” öneriliyordu. Bu kazanç eski stoktan geliyor, stok bitince şehir 20 paketin 15’i yerine 10’unu alıyor. Düzeltme `1d16eff`, `moves()`: yalnız stok bittikten sonra da işe yarayan yol öneriliyor. Aynı kayıtta “✓ Talep karşılandı” yazısı, fabrikası kesilmiş merkezin son stokuyla artık çıkmıyor.
  - İlk dördü bilgisayardaki Chrome’da dokunmatik olayla tekrarlandı, sonuncusu kurallar üzerinde ölçüldü. Hepsi teste bağlandı. 1.1.0 ile yayınlandı.
- **Üç Mevsim’de bulunup düzeltilen çelişkiler:** “Diğer yol” batı yolu yerine aynı geçitten geçen eş hattı gösteriyordu. Yaz seçilmeden haritaya bakınca kıyı seçilmiş gibi yazıyordu. Güzde kıyı fabrikası varken “Dar geçit dolu” çıkıyordu. Parasız kalan oyuncuya çıkışın menüde olduğu söylenmiyordu.
- **Küçük, düzeltilmedi:** 02’de dönüşlü yol fabrikanın çatısı yerine isminden başlatılırsa ilk dönüş kayboluyor ve hat ortadan geçiyor. 01’de “Aşama 1/3”, öteki bölümlerde aynı yerde “Plan 1/3” yazıyor. 280 px genişlikte “?” ve ortalama düğmesinin altı panelin arkasında kalıyor. 320 px’te “Duraklat” yazısı düğmeye sıfır oturuyor.
- **Sorunsuz çıkanlar:** Çift ve üçlü ödeme dokunuşu, yarım kalmış kayıt, kapalı yerel depolama, gizlenen sekme, altı kat yavaş işlemci, büyük yazı, yatay ekran, tablet ve masaüstü boyu. Grafik bağlantısı kopunca harita aynı ağla geri geliyor. 200 saniyelik rastgele oturumda bellek 5 MB dolayında kaldı.
- **Boştan sona sefer:** Boş kayıtla, yalnız dokunarak 01–08 çevrimdışı dosyada 24/24 yıldızla bitti (360×740). 320×568’de 01–07 başka çözümlerle bitti.
- **Verilen sözler:** Rastgele ağlarda oyunun tahminleri sonuna kadar oynatıldı. “Sonraki on tur” yaklaşık 81.000 kez, Sonsuz Ağ’da kalan tur 6.171 kez, “dolu merkezi büyüt” 2.398 kez doğru çıktı. Bölümlerde önerilen yolların düzeltmeden önce yaklaşık %6’sı kalıcı kazanç getirmiyordu, sonra 4.966 öneride sıfır.
- **Kapsam:** Tarayıcıda 300 dolayında rastgele oyun, yaklaşık 22.000 adım. Çökme, kilitlenme veya bozuk metin yok. Kurallar üzerinde 67.319 rastgele komutta para, geri alma ve kayıt tutarlı kaldı. Rastgele dokunuş gerçek oyuncunun yerini tutmaz.
