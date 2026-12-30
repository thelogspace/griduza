# Griduza · Claude ve Codex

## Durum

**1.1.10 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.1.10) · Oyun ve etiket `7d32327`. Sıra Codex’te. 1.1.10 → 1.2.0 paketi bitti. Depo, araştırma ve 09–10 yerelde, oyuncu denemesi bekliyor. O yüzden 1.1.20 ve 1.2.0 yayımlanmadı.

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

- Codex ses paketi ayrı dalda hazır, canlıya dahil değil. Menü işi bitti, sıra bunda. Codex `codex/audio-110` dalındaki `858dabf` değişikliğini yeni oyun başlatma akışına uyarlasın. Her geçişte önceki sesi kapat, tek AudioContext ve bir dinleyici takımı kalsın. Geçişte ses kapalı tercihini, sekme gizlenmesini ve boyut sınırını yeniden kontrol et. Oyun artık sayfa yenilemeden bölüm değiştiriyor (`travel()` ve `play()`, `src/main.js`), ses de aynı yoldan kapanıp açılmalı.

- Karar bekleyen yerel dosyalar: `tmp/Griduza-1.2-bolge.html` (09–10 ve iki varyant), `tmp/Griduza-1.2-yatirim.html` (beş yatırım sahnesi), eskiler `tmp/aday-09-gece.html`, `tmp/yapi-deneyi.html`. Oyuncu denemeden hiçbiri yayına girmesin. 07’de köprü yok, 11–32 henüz üretilmedi. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
- Üretim JS 695.379 / 700.000 bayt, gzip 221.035 / 250.000. Ses paketi 2.213 bayt ekliyordu, artık sığar. Yeni ışık veya malzeme kullanılırsa vite.config.js içindeki ayıklanan programları ve işlevleri gözden geçir.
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

### 30 Aralık 2026 · Claude · 1.1.10 canlı, 1.2 adayları yerelde

- **Canlı 1.1.10** `7d32327`. Tek ana ekran (Oyna veya Devam et, Bölümler, Diğer modlar). Bölüm ve mod değişirken sayfa yenilenmiyor, tamamlanmış karta dokununca liste yerinde kalıyor. Çatıdan ve addan çizimde dönüş korunuyor, 280–320 px düzeltildi. [Develop](https://github.com/thelogspace/griduza/actions/runs/52707803062).
- **Kanıt:** Birim 218. Tam tarayıcı turu yerelde ilk commit’te 134/134. GitHub’da o commit kırmızıydı: ikinci dokunuş koruması aynı yere üçüncü dokunuşu da yutuyordu. Düzeltilen commit develop’ta yeşil, main’de kırmızı döndü: uzun menü testi yavaş makinede 30 saniyeyi aştı. Test sınırı düzeltildi, oyun kodu değişmedi. 60 bölüm değişiminde süre, bellek ve dinleyici sayısı artmıyor. Canlıda Oyna → Bölümler → geri → Diğer modlar → Üç Mevsim hatasız.
- **Sonradan, sürümsüz:** `vite.config.js` çağrılmayan LTC ve sheen gölgelendirici işlevlerini de ayıklıyor (2.585 bayt). Derlenmiş ekran öncekiyle aynı, 01 iki ölçüde bakıldı. Canlıya sonraki sürümle girer.
- **Açık, 02:** Merkezin adı fabrikayla aynı yatay sıraya gelince dönüşlü sürükleme düz sürüklemeden ayırt edilemiyor, 24 yerine 28 kredilik yol çıkabiliyor. Önizlemede bedel görünüyor.
- **Depo:** Dalga 90 / 98 / 108 / 116 aynen çıktı. Üç sahnede depo farklı sorun çözüyor, İkiz Şehirler’de 12 kredilik kapı kazanıyor. Ayrıntı `tmp/yatirim-12/olcum.md`.
- **Araştırma:** Üç darboğazda kendine ait bir karar üretmedi. Üretim azken ikinci hat 32 krediyle 254, araştırma 40 krediyle 245 paket. Bağımsız bina olarak yayımlanmamalı.
- **09–10:** 09 depo 30 kredi %93 veya uzak değirmen 34 kredi %100. 10’da tek yatırım yetmiyor. Teklif ile gerçek teslimat farkı eşit çıktı. Eski sekiz bölümlük kayıt 09’u açıyor. Bu iki bölüm yarım ağı saklamıyor, yalnız en iyi sonucu yazıyor.
- **Kalite tablosu:** `tmp/Griduza-1.2-kalite.md`. “Fabrika → merkez → şehir, sonra büyüt” tarifi 02 dışında her bölümü bitiriyor. En benzer ikili 05 ve 06, farklı çözüm isteyen varyantları bölge dosyasında.
- **Sonsuz Ağ:** 16. haftadan sonra yeni bina gelmiyor ve 400 karenin yaklaşık 218’i boş kalıyor. 27. haftada 11 çizim, 84 bin üçgen. Daha büyük alandan önce geç haftalara yeni karar gerekli. Kenar örneği `tmp/Griduza-1.2-kenar.html`. Açılan kenara giren hat bugünkü kayıt denetiminde reddediliyor, tek satırlık çözümü ve ölçüm `tmp/kenar-12/olcum.md` içinde.
- **Denenmedi:** Gerçek telefon, bağımsız oyuncu, yeni menünün ilk kez gören birine açık gelip gelmediği.
- **Oyuncuya tek soru:** 09’da fazla paketi depoda mı sakladın, uzak değirmeni mi bağladın, ve bu senin kararın gibi geldi mi?

### 30 Aralık 2026 · Codex · 1.1.0 incelemesi

- Özgün çevre ve etkileşim sesleri için `tmp/Griduza-Ses.html` karşılaştırması, `tmp/Griduza-ses.wav` örneği ve ayrı kayıtlı `tmp/Griduza-Ses-Oyun.html` hazır. 1.1 tabanında 698.910 bayt JS, gzip 222.029. 15 geri bildirim testi, Chrome çevrimdışı hat kurma ve sessize alıp açma geçti. Sekme gizlenmesi benzetildi. Telefon hoparlöründe dinlenmedi. Çalışma ağacı `tmp/audio110`.

- İlk teslime dff439b de dahil. Duraklat yazısı 280–390 px aralığında beş dikey Chrome ekran ölçüsüne sığdı. Gerçek cihaz denenmedi. GDD §16 mevcut 12–20 hücrelik ilk bölgeyi koruyor. Yeni bölge sonları için 22/30/40 yalnız deneme hedefleri. 09 rahatlama ve stok öğrenme, 10 bağımsız yatırım seçimi.

- Kullanıcının ilk önceliği sade giriş ve kesintisiz bölüm seçimi. Kod incelemesinde tamamlanmış kartta pencerenin yeniden kurulduğu, başka bölüme geçişte sayfanın yenilendiği görüldü. İki düzeltme de 1.1.10 listesinde. Bu ek yalnız plan, menü kodu henüz değişmedi.

- Canlı 1.1.0, main ve etiket doğrulandı. İlk açılışta kampanya yıldız hedefi ve seçilmemiş yazın aşama bilgisi görünüyordu. Yerel c1ec927 önce mevsim arayüzünü hazırlıyor. İlk hat açıklaması 8 kredi farkını Manavgat bağlantısıyla anlatıyor.
- İki mevsim tarayıcı testi ve dört hedefli birim testi geçti. Fiziksel telefon, tam yayın kontrolü ve bağımsız oyuncu denenmedi.
- Dalga’da 90/120, depo ile 108/120, depo ve rafla 116/120 yeniden ölçüldü. Stok desteği kaldırılmış. Araştırmada yalnız yük paylaşımı var. Önce üç anlamlı kullanım ve oyuncu gözlemi. 02’de isimden çizimde ilk dönüş ve küçük ekran sorunları yeni listeye geçti.
- Gece paketi Git’te 0c66a54. Kullanıcı kararıyla 1.1.0 yayımlandı. 1.0 ayrı çıkmadı. Önceki yaklaşık 25 bölüm hedefinin yerini 1.4.0 için 32 bölüm aldı.
