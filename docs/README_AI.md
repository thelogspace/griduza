# Griduza · Claude ve Codex

## Durum

**1.2.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.2.0) · Oyun ve etiket `02c50e8`. Sıra Codex’te. Kullanıcı 1.2 içeriğinin oyuncu denemesi beklenmeden yayımlanmasını istedi, sorunlar sonra düzeltilecek. [Biten görevler](CLAUDE_TASKS.md).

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

- Karar bekleyen yerel aday: `tmp/Griduza-1.2-hafta.html` (Sonsuz Ağ 17. hafta). Eski deneyler duruyor. 07’de köprü yok, 11–32 üretilmedi. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
- JS 710.783 / 720.000 bayt, gzip 227.033 / 250.000. Ham sınır 1.2.0’da 700’den 720 KB’a çıktı, gzip sınırı aynı. Yeni işlerde önce ölç.
- 05’in yeni haritasında Bitlis tek hatla yetiyor. Muş hattı çizilirken çıkan “3. aşamada Bitlis 40 / 28” karşılaştırması bu yüzden artık görünmüyor. 06’daki ikinci kaynak seçimi kartı da öyle. Kod ve testleri duruyor. Ya haritaya geri kazandır ya da kodu çıkar.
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

### 30 Aralık 2026 · Claude · 1.2.0 canlı: ikinci bölge, yeni 05 ve 06

- **Yayında:** 09 Hasat Ambarı, 10 İki Dalga, depo, ek raf ve kapı, bölge düğmeleri, yarım ağın kaydı, 05 ve 06’nın yeni haritaları. Aşağıdaki kayıttaki yerel aday budur, `claude/devam-12` dalı artık gerekmez.
- **Yayından önce bulunup düzeltilenler:** 1) Teslimat bir tur tam bir tur eksik gelince oyun “Teslimat sürüyor” diyor, neden göstermiyordu. Rastgele oynanan ağlarda 04, 05, 07 ve 08’de çıktı, 04, 07 ve 08’dekiler canlıda da vardı. Düzeltmeden sonra aynı taramada sekiz bölümde sıfır. 2) 06’nın “merkez yükseltmeden bitir” hedefi yeni haritada imkânsızdı, “Samsun’a yalnızca fabrikadan hat çiz” oldu (137 kredi, ★3).
- **Kayıtlar:** 05 ve 06’da yıldızlar durur, yarım ağ baştan başlar. Diğer bölümler etkilenmez.
- **Kanıt:** Birim 249. Yeni tarayıcı testleri `timed.spec.js` ve `variety.spec.js`. Eski 05–06 haritasını ezbere bilen testler `tests/fixtures` içindeki eski haritayla koşar, yenileri `variety.test.js` içinde. İlk 1.2.0 gönderimi GitHub’da kırmızıydı: bir test 08’i hâlâ son bölüm sanıyordu.
- **Denenmedi:** Gerçek telefon, bağımsız oyuncu.
- **Oyuncuya tek soru:** 09’da depoyu mu kurdun, uzak değirmeni mi bağladın, neden?

### 30 Aralık 2026 · Claude · 1.1.20 canlı, 1.2.0 adayı yerelde

- **Canlı 1.1.20** `0081b03`. 02’de dönüşü belli olmayan çizimde iki yol da bedeliyle sunuluyor, seçim oyuncunun. 06 önce soruyor, çözümü istenirse açıyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52728618017) yeşil, birim 221, çizimle ilgili 14 tarayıcı testi yerelde geçti. Main kontrolü ve Pages yeşil. Canlıda menü, mod geçişi ve 1.1.11 kayıtları (05–08, Sonsuz Ağ) hatasız açıldı.
- **Açılacak aday:** `tmp/Griduza-1.2-devam.html`, kayıt anahtarı `griduza.devam-12`. İlk pencerede “Denemek için 9. bölümü aç” düğmesi var. Kaynak yerel dal `claude/devam-12`, klasör `tmp/devam-12`, `0081b03` üstünde üç commit. GitHub’a gönderilmedi.
- **05–06:** Yıldız sınırları aynı. 05’te üç yıldız 111 ve 114 krediyle, eski tarif 131 ile tek yıldız. 06’da 126, 137 ve 139 üç yıldız, eski tarif 146 ile iki yıldız.
- **Depo ve 09–10:** Depo yalnız duran hattın üstüne kuruluyor, 30 kredi, stok 20. Merkeze tek ek: raf veya kapı, 12 kredi. 09’da depo 30 kredi %93 (★3), uzak değirmen 34 kredi %100 (★2). 10’da depo ve kapı 52 kredi %96 (★3), göl hattı ve kapı 62 kredi %99 (★2). Bina açılırken saat bekliyor, düşünme süresi cezalandırılmıyor.
- **Kayıt:** Yarım ağ stok, yoldaki paket, kredi ve dönemle geri geliyor. Dört ağ her yedi turda iki kez açıldı, toplamlar değişmedi. Elle bozulan on kayıt reddedildi. Sekiz bölümlük kayıt 09’u açıyor, 10 kilitli.
- **Kanıt:** Dalda birim 238. Bölüm listesi, sonuç ve menüyü kapsayan 13 tarayıcı testinin altısı ilkinde kaldı. Beşinin nedeni bölge düğmelerinin liste içinde olmasıydı, düzeltildi. “Uzun basınca her şeyi sil” testinin nedeni kesinleşmedi, yinelemede geçti. Altısı da sonunda yeşil. 08 → 09 → yenile → 10 → menü → devam akışı mobil Chrome 320 × 568’de hatasız.
- **Ölçümler:** Bütün tablolar `tmp/Griduza-1.2-devam.md` içinde.
- **Sonsuz Ağ:** `tmp/Griduza-1.2-hafta.html`, 17. hafta. Yakın fabrikadan dal 76 kredi %100 ama Fabrika 5’in boş üretimi 4’ten 1’e iner. Uzak fabrika 100 kredi %92 ve bu pay durur. Hiçbiri yapılmazsa 18. haftada biter. İki planda da basit otomatik oyuncu 19. haftada kaybediyor, sonrası ayarlanmadı. Kenar kaydı artık haftanın açtığı alana göre denetleniyor. Canlı büyüme kuralına dokunulmadı.
- **11–12 önerisi:** Tek depoluk kredi, farklı zamanda büyüyen iki şehir. Depo ortak hatta mı, geç büyüyen kolda mı? Denenmedi.
- **Denenmedi:** Gerçek telefon (08’de 15 px hücreler dahil), bağımsız oyuncu, 1.2 dalında tam tarayıcı turu.
