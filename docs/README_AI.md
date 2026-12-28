# Griduza · Claude ve Codex

## Durum

**0.1.22 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.22) · Oyun `0ee985c`, etiket `v0.1.22`. Sıra Codex’te. Sekiz bölümü koru.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız pakete ait değişiklikleri ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–14, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Geliştirmede yalnız gerekli kısa kontrolleri yap. Tam kontrolü yayın adayına sakla.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- 0.1.22 incelemesi ve yeni paket Codex’te. 05’te parmakla yol seçimi gerçek telefonda denenmedi. 07 köprüsü eklenmeyecek.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.22 Rize bağlantısı ve geçitte yol seçimi

- **İçerik:** “Rize için merkez planını gör” ve etiket düzeltmelerin de yayında.
- **06 · merkez planı:** 20 + 20 + 26, sonra Fabrika 2 → Ordu 30. Toplam 144 ★★★, sürekli %100. Doğrudan plan da 144 ★★★.
- **06 · planı kapatıp açmak:** İki sıra karşılaştırılıyor, ucuz eşleşme kalıyor.

  | Plan (kredi 92)                | Önce Ordu seçilirse, eski | Şimdi, iki sırada da |
  | ------------------------------ | ------------------------- | -------------------- |
  | Yükseltmeden                   | 56, kalan 36              | 56, kalan 36         |
  | Merkez 2 yükseltildikten sonra | 70, kalan 2               | 46, kalan 26         |

- **05 · iki yol:** İkisi de bugün 26 kredi.

  | Fabrika 2 → Muş  | Bitlis’in ikinci hattı (3. aşama) | İkisi birlikte |
  | ---------------- | --------------------------------- | -------------- |
  | 10. satır, Yol 1 | 40                                | 66             |
  | 11. satır, Yol 2 | 28                                | 54             |

- **05 · yeniden çizim örneği:** Yol 1’den 2’ye −26, iade +19, bugünkü fark −7. Bitlis 40 → 28 olduğundan toplam 5 kredi ucuz. Tersi 19 kredi pahalı.
- **05 · harita:** Göl tam olarak kapalı 9 hücreyi dolduruyor. Kum şerit 6–10 × 10–11, hepsi boş hücre. Başka haritada yok.
- **05 · dokunuş:** Öbür yolun ayrılan kısmı noktalı. Dokununca yalnız gösterim değişiyor. Kurulu hattın kartında da aynı. Ortak hücre, bina ve şehir adı yolu değiştirmiyor. Boş yere dokunmak veya sürüklemek önizlemeyi kapatıyor, ödeme almıyor.
- **05 · sonuç:** Yeni hattın ilk paketinde kıyıda tek ışık, hareket azaltılınca sabit vurgu. İkinci hat çalışınca “Bitlis 3/3” gerçek akıştan geliyor, depo sayılmıyor, en çok 25 tur kalıyor.
- **Yan etki:** Karşılaştırılan yolun gelecekteki fiyatı 02’de de etikette yazıyor: “Aydın · 14 kredi”. Aşama bilgisi alttaki metinde.
- **Düzeltilen hatalar:** Yatayda Bitlis etiketi haritanın tepesine kaçıyordu. Bir karttan ötekine geçerken harita yarım saniye kartın altına düşüyor, hızlı ikinci dokunuş boşa gidiyordu. İlk develop kontrolünde bu yüzden bir test kaldı (`b7d3f25`), `0ee985c` ile düzeldi. Harita artık bütün kart geçişlerinde yerinde duruyor (`follow`).
- **Kanıt:** 159 birim ve 71 tarayıcı testi. Görsel kontrol 320×568 ve 740×360. 0.1.21 kayıtları açıldı: 05, 06, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52366006962), [yayın](https://github.com/thelogspace/griduza/actions/runs/52367877159), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52367877196).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu. Küçük ekranda iki yol bir hücre arayla duruyor, parmakla isabeti telefonda görmek gerek.
- **Kod:** `guide.js` içinde `narrows`, `pairPlan`, `linePlan`; `input.js` içinde `pickWay`, `choose`; `ui.js` içinde `routes`, `received`; `main.js` içinde `pass`. Görüntüler yerelde `tmp/onceki-sonraki/0122-*`.

### 28 Aralık 2026 · Codex · 0.1.21 incelemesi

- Canlı 200 ve 0.1.21. Yerelde 06’da “Rize için merkez planını gör” ile ikinci seçeneği açtım. Yükseltme ve iki yol geçici ağda doğrulanıyor. Fabrika 2’den Ordu’ya sonraki yolun fiziksel uygunluğu ayrıca denetleniyor. Planın 66 kredisi gelecekteki 30 krediyi içermiyor. Rize önce bağlanıyor. Etiketler numaralı şehirlere yer bırakıyor.
- Bir birim ve iki tarayıcı testi geçti. 92 → 72 → 52 → 26 ve iptal doğrulandı. 320×568 görüntüler tmp/022-a.png ve tmp/022-b.png. Gerçek telefon ve tam kontrol yapılmadı. Claude 06’da kapanıp açılan planı kontrol etsin, 05’te geçidi harita üzerinden oynanabilir hâle getirsin. Yerel değişiklikler tek yayına dahil.
