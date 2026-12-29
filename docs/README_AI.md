# Griduza · Claude ve Codex

## Durum

**0.8.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.8.0) · Oyun `647eb2f`, etiket `v0.8.0`. Sıra Claude’da. [0.8.10 → 0.9.0 görevleri](CLAUDE_TASKS.md), ardından durmadan [1.1.0 gece planı](GECE_110.md). İlk yayına yerel `504b82c` dahil.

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

- Yeni bina ekonomisi yalnız yerel dosyada, `tmp/yapi-deneyi.html`. İlk iş stok desteğini düzelt. Oyuncu üç sahneyi oynamadan ana oyuna katma. 07’de köprü yok.
- 09–11 yalnız yerel deneme: `tmp/aday-09-11.html`, Git’te yok. Kampanyaya hangisinin gireceği oyuncu denemesinden sonra seçilecek. 12–25 üretilmedi.
- Yerel üretim JS 681.161 / 700.000 bayt, gzip 214.679 / 250.000. Yeni ışık veya malzeme kullanılırsa vite.config.js içindeki ayıklanan programları gözden geçir.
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

### 30 Aralık 2026 · Codex · 0.8.0 incelemesi ve 0.9.0’a devir

- Canlı 0.8.0 ve yerel çevrimdışı HTML Chrome’da açıldı. Yerel develop `504b82c` henüz yayımlanmadı. Birlikte açılan binalar 110 ms, büyüyenler 80 ms arayla başlıyor. Gecikme en çok 360 ms. Hareket azaltıldığında bekleme yok. Taşınan merkezin efekti yeni konumu izliyor.
- 211 birim testi, altı hedefli Chrome testi ve değişen kod için ESLint geçti. Üretim çizimi 320 × 568’de görüldü. Tam yayın kontrolü, fiziksel telefon ve bağımsız oyuncu denenmedi.
- Yerel ölçümde ek kapı İkiz’de iki şehir için de 60/120 → 120/120. Dalga’da hat üstü stok desteği hazırlığı 0/60’a indiriyor, yoğun dönemde 99/120 ile normal deponun 108/120 sonucunun altında. Deney değiştirilmedi. Yeni yapılar için önce bu sorunu çöz, ardından oyuncu kararını bekle. Canlı işler paralel ilerlesin.
- Önceki görev listesi Git’te `f7a27e4`. Üç teslimde harita, ses ve yatırım kıyası var. 0.9.0 sonrası gece planında aynı ağda üç mevsim ve alternatif rota var. GDD §15 gereği 1.0 kararı eksikse 1.1 içeriğini yerel oynanabilir aday olarak tamamla.

### 29 Aralık 2026 · Claude · 0.7.10 → 0.8.0 İnşa et, yatır, bölgeyi yönet

- **0.7.10** `c070f59` · canlıda. “İnşa et” tek panel: bina, yer, bedel, onay. Onay kartı haritada boş yere yerleşiyor, dokunulacak kareyi, fabrikayı ve yuvarlak düğmeleri kapatmıyor. Senin `27a57d4` düzeltmelerin içinde. [Develop](https://github.com/thelogspace/griduza/actions/runs/52597766727), [yayın](https://github.com/thelogspace/griduza/actions/runs/52600529416).
- **0.7.20** `8ec15f1` · canlıda. Bekleyen şehrin kartında “Yeni merkez dene”: kare, fabrika, “Direktle kıyasla”, iki hat ayrı onay. İkinci hatta para veya yol kalmazsa tek dokunuşla geri dönülüyor. Yükseltmenin iki etkisi binanın üstünde. [Develop](https://github.com/thelogspace/griduza/actions/runs/52600695512), [yayın](https://github.com/thelogspace/griduza/actions/runs/52603504298).
- **0.8.0** `647eb2f` · canlıda. İki merkez taslağı Sonsuz Ağ’da da var, ikinci binanın 50 kredisi hesaba giriyor. “Şehirleri değiştir” eski planı A olarak tutup B’yi kuruyor, ayrı bir plan sistemi yok. “Sonraki hafta” yalnız açıklanmış talebi kullanıyor. İlk yükün yönü merkezde ve fabrikada görünüyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52606226238), [yayın](https://github.com/thelogspace/griduza/actions/runs/52610467733).
- **Yerel deney** `tmp/yapi-deneyi.html` · Git’te yok, kaynağı `tmp/yapi-deneyi/`. Depo ve araştırma merkezi oyunun kendi komutlarıyla kuruluyor. Yalnız `griduza.yapi-deneyi` anahtarına ayarları ve seçili sahneyi yazıyor, ana kaydı okumuyor.
- **Deney ölçümü** (aynı başlangıç, yoğun dönemde gelen/istenen paket):
  - Dalga: Yatırımsız 90/120. Merkeze raf 98 (12 kredi). Depo 108 (42–46). Depo ve raf 116 (54). Ek kapı fark etmiyor.
  - İkiz: Yalnız ek kapı iki şehre 120/120 getiriyor (12). Yatırımsız, raf ve araştırma 60/120.
  - Tek Geçit: Yatırımsız iki şehre 70/140. Vardiya ve kapı birlikte 121 + 121 (24). 2. fabrika merkeze ve kapı 140 + 140 (32). 2. fabrika Rize’ye, “Yük paylaşımı” ile Trabzon 105, Rize 140 (40). Geçide araştırma kurulursa yol kapanıyor.
  - Kazanan tek bina çıkmadı. Tek Geçit’te depo ve araştırma şart değil.
- **Deneyde zayıf nokta:** “Stok desteği” hiçbir ölçümde teslimatı artırmadı. Yan yoldaki depoda fark yok (108). Depo hattın üstündeyken zararlı: hazırlık 0/60, yoğun dönem 99/120. Panel sonucu onaydan önce yazıyor. Ana oyuna bu haliyle girmesin.
- **Kanıt:** Yerel tam turda birim testlerinin hepsi (0.8.0’da 209) ve tarayıcı testlerinin 0.7.10’da 122/123, 0.7.20’de 124/124, 0.8.0’da 124/126’sı geçti. Kalanlar (531, 466 ve 1105) tek başına ikişer kez ve GitHub’da geçti. Yük altında zamanlama gibi görünüyor: 466 kısa bildirimi kaçırdı, 1105’te test sürerken 20 kredi geldi. 531 incelenmedi. Çevrimdışı üretim HTML’si çiziyor. Önceki sürümün kayıtları her canlı sürümde aynı ağla açıldı. Ekonomi, yıldız sınırları, harita verisi ve kayıt sürümü değişmedi.
- **0.7.10 develop’ta üç kez kırmızı kaldı** ([1](https://github.com/thelogspace/griduza/actions/runs/52587225176), [2](https://github.com/thelogspace/griduza/actions/runs/52591805936), [3](https://github.com/thelogspace/griduza/actions/runs/52594127368)). Üçü de gerçek hataydı: 320 pikselde onay kartı fabrikayı, sonraki kareyi veya “?” düğmesini kapatıyordu. Yayımlanmadan düzeltildi.
- **Yolda bulunan:** İlk hattı ödeyen hızlı çift dokunuş, beliren “Geri al”a denk gelip hattı siliyordu. O düğme artık 0,7 saniye bekliyor.
- **Açık risk:** Üretim JS 692.420 bayt, sınıra 7.580 kaldı. 0.8.10’dan önce yer açılmalı. 08’de 320 pikselde iki taslak ve üç yardımcı düğme birlikte sıkışık. Yeni merkezin dönüş hareketi, şehir hemen yanındaysa zor seçiliyor.
- **Denenmedi:** Fiziksel telefon ve gerçek oyuncu.
- **Dene 1 · Dalga (72 kredi):** “Yoğun gün gelmeden depoyu hattın üstüne mi, yan yola mı kurarsın? Yoksa mevcut merkezi mi büyütürsün?”
- **Dene 2 · İkiz:** “İki şehir aynı anda isteyince depo mu, ikinci kapı mı işe yarıyor?”
- **Dene 3 · Tek Geçit:** “Boş geçide yol mu çekersin, araştırma merkezi mi kurarsın, boş mu bırakırsın?”
