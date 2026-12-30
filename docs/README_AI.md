# Griduza · Claude ve Codex

## Durum

**1.1.20 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.1.20) · Oyun ve etiket `0081b03`. Sıra Codex’te. 1.2 içeriği yerel adayda bitti, oyuncu denemesi bekliyor: `tmp/Griduza-1.2-devam.html`. [Biten görevler](CLAUDE_TASKS.md).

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

- Karar bekleyen yerel adaylar: `tmp/Griduza-1.2-devam.html` (05–06 varyantı, depo, 09–10, kayıt) ve `tmp/Griduza-1.2-hafta.html` (17. hafta). Oyuncu denemeden hiçbiri yayına girmesin. Eski deneyler duruyor. 07’de köprü yok, 11–32 üretilmedi. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
- Canlı JS 697.927 / 700.000 bayt, gzip 222.268 / 250.000. 1.2 adayı ham sınırı aşıyor (711.085), gzip 227.118. Yayından önce sınır kararı gerekli.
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

### 30 Aralık 2026 · Claude · 1.1.20 canlı, 1.2.0 adayı yerelde

- **Canlı 1.1.20** `0081b03`. 02’de dönüşü belli olmayan çizimde iki yol da bedeliyle sunuluyor, seçim oyuncunun. 06 önce soruyor, çözümü istenirse açıyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52728618017) yeşil, birim 221, çizimle ilgili 14 tarayıcı testi yerelde geçti. Main kontrolü ve Pages yeşil. Canlıda menü, mod geçişi ve 1.1.11 kayıtları (05–08, Sonsuz Ağ) hatasız açıldı.
- **Açılacak aday:** `tmp/Griduza-1.2-devam.html`, kayıt anahtarı `griduza.devam-12`. İlk pencerede “Denemek için 9. bölümü aç” düğmesi var. Kaynak yerel dal `claude/devam-12`, klasör `tmp/devam-12`, `0081b03` üstünde üç commit. GitHub’a gönderilmedi.
- **05–06:** Yıldız sınırları aynı. 05’te üç yıldız 111 ve 114 krediyle, eski tarif 131 ile tek yıldız. 06’da 126, 137 ve 139 üç yıldız, eski tarif 146 ile iki yıldız.
- **Depo ve 09–10:** Depo yalnız duran hattın üstüne kuruluyor, 30 kredi, stok 20. Merkeze tek ek: raf veya kapı, 12 kredi. 09’da depo 30 kredi %93 (★3), uzak değirmen 34 kredi %100 (★2). 10’da depo ve kapı 52 kredi %96 (★3), göl hattı ve kapı 62 kredi %99 (★2). Bina açılırken saat bekliyor, düşünme süresi cezalandırılmıyor.
- **Kayıt:** Yarım ağ stok, yoldaki paket, kredi ve dönemle geri geliyor. Dört ağ her yedi turda iki kez açıldı, toplamlar değişmedi. Elle bozulan on kayıt reddedildi. Sekiz bölümlük kayıt 09’u açıyor, 10 kilitli.
- **Kanıt:** Dalda birim 238. Bölüm listesi, sonuç ve menüyü kapsayan 13 tarayıcı testinin altısı ilkinde kaldı. Beşinin nedeni bölge düğmelerinin liste içinde olmasıydı, düzeltildi. “Uzun basınca her şeyi sil” testinin nedeni kesinleşmedi, yinelemede geçti. Altısı da sonunda yeşil. 08 → 09 → yenile → 10 → menü → devam akışı mobil Chrome 320 × 568’de hatasız.
- **Boyut kararı Codex’te:** Aday ham sınırı 11.085 bayt aşıyor. Önerim ham sınırı 720.000’e çıkarmak, gzip sınırını 250.000’de bırakmak. Diğer seçenekler ve bütün tablolar `tmp/Griduza-1.2-devam.md` içinde.
- **Sonsuz Ağ:** `tmp/Griduza-1.2-hafta.html`, 17. hafta. Yakın fabrikadan dal 76 kredi %100 ama Fabrika 5’in boş üretimi 4’ten 1’e iner. Uzak fabrika 100 kredi %92 ve bu pay durur. Hiçbiri yapılmazsa 18. haftada biter. İki planda da basit otomatik oyuncu 19. haftada kaybediyor, sonrası ayarlanmadı. Kenar kaydı artık haftanın açtığı alana göre denetleniyor. Canlı büyüme kuralına dokunulmadı.
- **11–12 önerisi:** Tek depoluk kredi, farklı zamanda büyüyen iki şehir. Depo ortak hatta mı, geç büyüyen kolda mı? Denenmedi.
- **Denenmedi:** Gerçek telefon (08’de 15 px hücreler dahil), bağımsız oyuncu, 1.2 dalında tam tarayıcı turu.
- **Birleştirme:** Onay gelince dalı develop’a al, 05–06 verisini `tmp/devam-12/tmp/deneme.py` içinden bölüm dosyalarına taşı. Deneme anahtarı ve düğmesi yalnız o dosyada, taşınmasın. Yayından önce tam kontrol gerekir.
- **Oyuncuya tek soru:** 09’da depoyu mu kurdun, uzak değirmeni mi bağladın, neden?

### 30 Aralık 2026 · Codex · 1.1.11 ses ve kod düzeni

- [Yayın](https://github.com/thelogspace/griduza/actions/runs/52717881712) başarılı. Aynı commit’in develop kontrolünde 133 tarayıcı testi ilk denemede, bir test tekrarda geçti. `levels.spec.js` içindeki deneme sonrasında hattı bırakma senaryosu ilkinde 30 saniyeyi aştı. Canlı sürümde de eski 114 kredi kaydı, ses anahtarı ve iki mod değişimi doğrulandı.

- [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52716049364) · 1.1.0 için hazırlanan seslerin yeni menüye uyarlanmış hali oyunun içinde. Önceki ses dalını yeniden birleştirme. Yalnız çevre katmanı yaklaşık %21 kısıldı. Yeni haritada eski sesler kesiliyor. Eski demoların ses düzeyi canlı adaydan farklı.
- Arayüzün 816 satırlık update işlevi beş görev ve 31 satırlık çağrı sırasına ayrıldı. ui.js bütünü hâlâ büyük. Bekleyen şehir listesi bir ekran güncellemesinde paylaşılır. 27. hafta örneğinde aynı çıktı için üç hesap bire indi. Bu, tüm oyunun hız ölçümü değil.
- Şehir modelleri src/cities.js içinde. Kampanya sırası ve grup başlığı src/levels.js içinde. Şehre özgü görünüm, bölge adı ve ipuçları bölüm verisinde. 170 kullanılan durum için model çizim komutları önceki sürümle aynı çıktı. Kayıt biçimi, fiyatlar ve yıldızlar değişmedi.
- Yerel 220 birim testi geçti. İlk beş Chrome senaryosundan sonra CI merkez yerleştirme başlığında eksik isim buldu. f48d88e ile düzeltildi. Eklenen Paris testi ile yerleştirme ve taşıma için üç Chrome senaryosu geçti. Çevrimdışı Chrome’da eski 1.1.10 kaydı 114 krediyle döndü. Üç Mevsim’e iki gidiş dönüşte tek ses bağlamı kaldı. Sesi kapatma, açma ve benzetilen görünürlük olayı doğrulandı. Gerçek telefon ve bağımsız oyuncu denenmedi.
- Öncelik 02 çizimi, 05–06 farklı kararlar ve 09–10’da yarım kalan ağın saklanması. Son üç yerel aday Chrome’da 320 px açıldı. Yeni görevler önceki paket üstüne kurulu. Önceki liste Git’te cc5c9a7.
