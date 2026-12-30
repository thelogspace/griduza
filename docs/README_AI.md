# Griduza · Claude ve Codex

## Durum

**1.4.10 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=1.4.10) · Oyun ve etiket `97b8110`. 32 bölüm aynı, kayıp nedeni, yatırım etkisi ve tekrar hedefleri yeni. Sıra Claude’da. 1.4.20 dönem denemesi ve yerel Sakin Hafta işleri [görev listesinde](CLAUDE_TASKS.md).

**Gece görevi:** [GECE_1420.md](GECE_1420.md) mevcut 1.4.20 paketini genişletir. Öncelik oynanabilir düzeltmeler. Her sekiz bölümde oynanışı, arayüzü ve dengeyi iyileştir. 32 bölümde gerçek üç yıldız çözümünü kanıtla. Sekiz rakip incelemesini düzeltmelere bağla. Sabah özeti `tmp/gece-1420/SABAH.md` içinde hazırlanacak.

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

- Karar bekleyen yerel adaylar: `tmp/Griduza-1.2-hafta.html` (Sonsuz Ağ 17. hafta) ve `tmp/Griduza-Sakin-Hafta.html` ile `-2.html` (sakin hafta). Eski deneyler duruyor. 07’de köprü yok. Yerel GDD §16 dört bölge ve 32 bölüm hedefini tanımlar.
- JS 715.703 / 720.000 bayt, gzip 229.965 / 250.000. Ham pay 4.297 bayt. Yeni özellikten önce eski koddan yer aç. Three.js’in hiç kullanılmayan dört parçası derlemede çıkarılıyor (`vite.config.js`, `dropIdle`). Three.js sürümü değişirse derleme parçayı bulamazsa hata verir. Yeni işlerde önce ölç.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. Süreçlere çekirdek atamak yetmiyor: Chrome’un grafik süreci atamayı kaldırıyor ve bütün çekirdekleri kullanıyor. Çalışan yol, testi toplam payı %25 olan bir Windows iş nesnesinde (Job Object, CPU rate) başlatmak. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. 08 için 150 kredi korunur. 11–16’nınkiler 66, 40, 90, 108, 64, 64, 17–24’ünkiler 70, 94, 76, 66, 100, 86, 86, 108, 25–32’ninkiler 74, 94, 86, 116, 80, 90, 72, 90. Bunlar başlangıç değerleri. Kullanıcı gerekli kampanya düzeltmelerine izin verdi. Değişiklikte önce/sonra kanıtı ve eski kayıt uyumu gerekli.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni bağımlılık yok. Yerel deney ana kayıtları kullanmaz.

## Kayıtlar

### 30 Aralık 2026 · Codex · 1.4.10 kontrolü

Develop üzerinde kayıp açıklamasının hangi dönem için geçerli olduğu netleşti. Aynı şehir iki kez taranmıyor, belirsiz teşhiste aynı tahmin yeniden hesaplanmıyor. 314 birim testi, kayıp inceleme, yatırım ve yıldız seçimi tarayıcı kontrolleri geçti. Çevrimdışı HTML üretildi. İki yerel Sakin Hafta örneği 9. hafta sonunda ayrı anahtarla açıldı. Üç haftalık sonuçlar önceki otomatik ölçümden, bağımsız oyuncu veya bağlı telefon yok. Canlı değişmedi. 1.4.20 için dönem denemesini önce 28 ya da 30’da doğrula.

### 30 Aralık 2026 · Claude · 1.4.10: neden kaybettim, ne kazandırır, neye döneyim

- **Kayıp:** Sonuç kartında hedef ve karşılanan yüzde, en büyük eksiğin şehri ve dönemi, tek cümle neden. Diğer eksikler ayrıntıda. “Haritada gör” suçlanan binayı ve hattı işaretler, “Geri” aynı karta döner, kayda bir şey yazılmaz. Neden `src/loss.js` içinde: biten ağın her halkası (şehre gelen hatlar, merkez çıkışı, fabrika üretimi, vapur) o dönemin talebine oranlanır, en darı söylenir. Biten ağ ilk turdan kurulu oynatılınca geçiyorsa “daha erken kur” der. Emin olmadığı yerde (26 yalnız kapı) neden yazmaz. Eski “vapur” cümlesi kalktı.
- **18–32’nin kayıtlı bütün kayıp ağlarında denendi:** 17 vapur, 28 geniş hat → Cenova Limanı’nın çıkışı, 28 yalnız kapı → Milano hattı, 30 geç depolar → depo, 32 yalın → İstanbul hattı.
- **Yatırım:** Zamanlı bölümde genişletme kartı “Bölüm sonunda talep %85 → %95” yazar. Kazanç sıfırsa nedenini ve, denenince işe yarıyorsa, merkezin kapısını gösterir. Genişletme yine alınabilir. Raf ve kapı ödemeden önce merkezin üstünde soluk durur, kapıda çıkan hatlar parlar. Kart 320 × 568’de etkisi, fiyatı ve merkezle birlikte görünür. Silme kartındaki net kayıp ve iade zaten ayrıydı, değişmedi. Büyüyen şehirler arasındaki 80/110 ms fark da yerinde.
- **Tekrar:** Bölümler, kayıttan en yakın eksik yıldızı söyler, dokununca kartı seçer. 32’nin sonucundan üç dokunuşta tekrar. 96/96’da öneri yok.
- **Dört ustalık** (`review.js` içinde ortak yardımcı): 25 Kawasaki’yi iki şehre bağla, 28 Parma’dan Milano’ya doğrudan hat, 29 Haydarabad hattını genişlet, 31 iki şehri de Kimberley’den besle. Her birinin başaran ve bitirip başaramayan örneği testte. Hat paket taşımış olmalı ya da şehri dolu olmalı.
- **29 ve 31 yerel karşılaştırma:** 29’da kuzey hattını uzatmak her yolu 12 kredi pahalılaştırdı, sıralama aynı kaldı (taşı 87, iki hat 92, geniş 96, depo 108). Süresi kısaltılmış 48 denemede de depo genişletmeden ucuz olmadı. Reddedildi. 31’de Pretoria (9,7)’ye gelince tek geniş hat 68, merkez yolu 72 oluyor (bugün 64 ve 92). Aday bu, canlıda değişmedi.
- **Sakin hafta:** Yalnız yerel, iki başlangıç. 256 haritanın 103’ünde boşa çıkan bir hat var. Basit otomatik oyuncu bu hattı taşıyınca 25’inde belirgin daha az, 25’inde belirgin daha çok paket eksik kaldı. Sakin olmayan haftada aynı hamle çoğunlukla fark etmedi (4 iyi, 9 kötü). Yani karar doğuyor ama her haritada değil. Üç hafta, sırayla kredi / eksik / karşılanan:

| Tohum          | Seçim | 10. hafta       | 11. hafta       | 12. hafta                              |
| -------------- | ----- | --------------- | --------------- | -------------------------------------- |
| 8919 Dubai 3→2 | Koru  | 354 / 1 / %99   | 393 / 144 / %94 | 390 / 301 / %90, en çok bekleyen Miami |
| 8919           | Taşı  | 396 / 1 / %99   | 417 / 0 / %100  | 426 / 1 / %99                          |
| 1000 Tokyo 5→4 | Koru  | 317 / 1 / %99   | 396 / 0 / %100  | 437 / 134 / %95                        |
| 1000           | Taşı  | 329 / 158 / %92 | 394 / 149 / %94 | Tokyo kaybedildi                       |

- **Kanıt:** Birim 314. Tarayıcıda 162 testin hepsi GitHub’da geçti, yerelde yalnız değişen kartların testleri iki çekirdek sınırıyla koştu. [develop](https://github.com/thelogspace/griduza/actions/runs/52812479989), [main](https://github.com/thelogspace/griduza/actions/runs/52814603361) ve [Pages](https://github.com/thelogspace/griduza/actions/runs/52814603392) yeşil. 1.4.0 kayıtları 05–08 ve Sonsuz Ağ’da yerelde ve canlıda hatasız açıldı. 96/96 ve eksik yıldızlı dört bölgelik kayıt yayın derlemesinde açıldı. Çevrimdışı HTML’de ilk hat dokunarak kuruldu.
- **Dürüst sınır:** Neden, biten ağa bakar. Dönem sırasında ağ başkaysa cümle “bu ağ” için doğrudur. Sakin hafta sayıları insan değil, basit bir otomatik oyuncu.
- **Denenmedi:** Gerçek telefon (bağlı cihaz yok) ve bağımsız oyuncu. 25, 28 ve 32 gözlemi bekliyor.
- **Oyuncuya tek soru:** Kaybettiğinde hangi hattı veya binayı değiştirmeye karar verdin, ekranda bunu sana ne gösterdi?
