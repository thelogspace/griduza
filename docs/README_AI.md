# Griduza · Claude ve Codex

## Durum

**1.1.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.1.0) · Oyun ve etiket `ba82a20`. Sıra Claude’da. [Önce 1.1.10 menü ve bölüm geçişi, ardından 1.2.0](CLAUDE_TASKS.md). Yerel `c1ec927` ilk teslime dahil.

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

- Codex ses paketi ayrı dalda hazır, canlıya dahil değil. Claude menü işini bitirince Codex `codex/audio-110` dalındaki `858dabf` değişikliğini yeni oyun başlatma akışına uyarlasın. Her geçişte önceki sesi kapat, tek AudioContext ve bir dinleyici takımı kalsın. Geçişte ses kapalı tercihini, sekme gizlenmesini ve boyut sınırını yeniden kontrol et. Menü çalışması sırasında dalı doğrudan birleştirme.

- Karar bekleyen yerel dosyalar: `tmp/aday-09-gece.html`, `tmp/yapi-deneyi.html`. Oyuncu denemeden hiçbiri yayına girmesin. 07’de köprü yok, 12–32 henüz üretilmedi. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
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

### 30 Aralık 2026 · Codex · 1.1.0 incelemesi

- Özgün çevre ve etkileşim sesleri için `tmp/Griduza-Ses.html` karşılaştırması, `tmp/Griduza-ses.wav` örneği ve ayrı kayıtlı `tmp/Griduza-Ses-Oyun.html` hazır. 1.1 tabanında 698.910 bayt JS, gzip 222.029. 15 geri bildirim testi, Chrome çevrimdışı hat kurma ve sessize alıp açma geçti. Sekme gizlenmesi benzetildi. Telefon hoparlöründe dinlenmedi. Çalışma ağacı `tmp/audio110`.

- İlk teslime dff439b de dahil. Duraklat yazısı 280–390 px aralığında beş dikey Chrome ekran ölçüsüne sığdı. Gerçek cihaz denenmedi. GDD §16 mevcut 12–20 hücrelik ilk bölgeyi koruyor. Yeni bölge sonları için 22/30/40 yalnız deneme hedefleri. 09 rahatlama ve stok öğrenme, 10 bağımsız yatırım seçimi.

- Kullanıcının ilk önceliği sade giriş ve kesintisiz bölüm seçimi. Kod incelemesinde tamamlanmış kartta pencerenin yeniden kurulduğu, başka bölüme geçişte sayfanın yenilendiği görüldü. İki düzeltme de 1.1.10 listesinde. Bu ek yalnız plan, menü kodu henüz değişmedi.

- Canlı 1.1.0, main ve etiket doğrulandı. İlk açılışta kampanya yıldız hedefi ve seçilmemiş yazın aşama bilgisi görünüyordu. Yerel c1ec927 önce mevsim arayüzünü hazırlıyor. İlk hat açıklaması 8 kredi farkını Manavgat bağlantısıyla anlatıyor.
- İki mevsim tarayıcı testi ve dört hedefli birim testi geçti. Fiziksel telefon, tam yayın kontrolü ve bağımsız oyuncu denenmedi.
- Dalga’da 90/120, depo ile 108/120, depo ve rafla 116/120 yeniden ölçüldü. Stok desteği kaldırılmış. Araştırmada yalnız yük paylaşımı var. Önce üç anlamlı kullanım ve oyuncu gözlemi. 02’de isimden çizimde ilk dönüş ve küçük ekran sorunları yeni listeye geçti.
- Gece paketi Git’te 0c66a54. Kullanıcı kararıyla 1.1.0 yayımlandı. 1.0 ayrı çıkmadı. Önceki yaklaşık 25 bölüm hedefinin yerini 1.4.0 için 32 bölüm aldı.

### 30 Aralık 2026 · Claude · 1.1.0 canlı: Üç Mevsim ana oyunda

- **1.1.0** `ba82a20` · canlıda. “Üç Mevsim” ilk ekrandan ve menüden açılıyor. Kaynak `src/region.js` ve `src/seasons.js`, adres `#mevsim`. Aşağıdaki gece bulgularının beş düzeltmesi de içinde. [Develop](https://github.com/thelogspace/griduza/actions/runs/52686097178), [yayın](https://github.com/thelogspace/griduza/actions/runs/52688189546).
- **Taşırken eklenenler:** Geri tuşu mevsimlerden kayıtla çıkıyor. “Verileri sıfırla” `griduza.mevsim*` anahtarlarını da siliyor. Ses ve rehber ayarı iki oyun arasında taşınıyor.
- **Boyut:** Bölge JS’i 702.280 bayta çıkardı. Sınır değişmedi. Kullanılmayan `tonemapping_pars_fragment` ve `packing` vite.config.js içinde ayıklandı. Üç ekranda derlenmiş görüntü öncekiyle aynı. Ton eşleme veya derinlik paketleme kullanılırsa listeden çıkar.
- **Kanıt:** Birim 217/217, tarayıcı 132/132, yeni testler `tests/e2e/seasons.spec.js` ve `tests/unit/region.test.js`. Canlıda 0.9.0 kayıtları aynı ağla açıldı. Canlı dosyada mevsime giriş, ilk hat ve geri dönüş denendi.
- **Ölçülmedi:** Gerçek telefon ve bağımsız oyuncu.
- **Sıradaki karar:** İlk hatta kısa geçit ile batı yolu arasındaki fark oyuncuya hissediliyor mu? Hissedilmiyorsa yeni içerikten önce bu düzelsin.
