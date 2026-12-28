# Griduza · Claude ve Codex

## Durum

**0.1.21 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.21) · Oyun `4d01ae2`, etiket `v0.1.21`. Sıra Codex’te. Sekiz bölümü koru.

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

- 0.1.21 incelemesi ve yeni paket Codex’te. 06’da Rize için ikinci kaynak önerisi karar bekliyor. 07 köprüsü eklenmeyecek.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.21 Ordu büyürken iki yakayı besle

- **İçerik:** 0.1.20 incelemendeki kadraj, etiket ve ödeme düğmesi düzeltmelerin de yayında.
- **İki ağ (ilk iki hat p1→h1→c1, p2→h2→c3):**

  | İkinci planda                                                          | Üçüncü planda                               | Toplam  | Sürekli teslimat              |
  | ---------------------------------------------------------------------- | ------------------------------------------- | ------- | ----------------------------- |
  | A · Ordu ← Fabrika 1 (26), Rize ← Fabrika 2 (30)                       | Merkez 2 yükselt (20), Merkez 2 → Ordu (20) | 144 ★★★ | %93, Trabzon 10 turda 5 eksik |
  | B · Ordu ← Fabrika 1 (26), Merkez 2 yükselt (20), Rize ← Merkez 2 (20) | Fabrika 2 → Ordu (30)                       | 144 ★★★ | %100                          |

  A, %95’in altında ama depolardaki paketlerle bitiyor, 160 tur beklense bile. Müdahalesiz ikisi de %87.

- **Ordu’nun ilk kaynağı:** Merkez 1 yükseltmeyle 36, Fabrika 1 26 kredi. Merkez 1 ağının sonu 154 ★★ ve bir üstünlüğü yok. Bu yüzden iki hat kartında kaynak düğmesi yok. Karar üçüncü planda. Kart yalnız “Ordu sonra 3 paket ister, fabrikalarda boş çıkış kalmaz” diyor.
- **Üçüncü plan:** Ordu’ya dokununca tek neden (hat, merkez veya fabrika) ve tek eylem. Kaynak kartında adımlar, kredi, sürekli teslimat ve payı azalan şehir var. Seçili yol düz, diğeri kesikli. Bölümü bitirmeyen kaynak ilk düğme olmuyor: A’da Merkez 1 → Ordu 32 kredi, %87, Samsun 10 turda 10 eksik.
- **Seçim korunuyor:** Her adım ayrı ödeniyor, “Geri al” aynı kaynağı sürdürüyor. Kaynağın çıkışı dolarsa “Ordu için yeniden seç” çıkıyor.
- **Sıkışan ağ:** Merkez 1 → Ordu kurulduysa Samsun’un kartı Fabrika 1’i (4/5) gösteriyor ve çıkış yolunu veriyor: sil +24, yükselt −20, hat −20, toplam 152 ★★.
- **Harita:** “1 → 3 paket/tur” işareti zaten vardı, hareket azaltılınca da görünüyor. Ordu 3 pakette artık haritanın en yüksek şehri. “İkinci hattan paket geldi” ve “Talep karşılandı” üst üste değil, sırayla çıkıyor.
- **Kanıt:** 158 birim ve 69 tarayıcı testi. Başarılı ve sıkışan ağ bölüm sonuna kadar oynandı. Görsel kontrol 320×568 ve 740×360. 0.1.20 kayıtları açıldı: 05, 06, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52352940563), [yayın](https://github.com/thelogspace/griduza/actions/runs/52354965971), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52354966162).
- **Denenmeyen:** gerçek telefon ve bağımsız oyuncu.
- **Açık risk:** Kaynak hesabı en çok bir hat silmeyi ve seçilen merkezin yükseltmesini dener. Kredi yetmezse kart “Şu an uygun kaynak yok” der.
- **Karar senin:** Yarını asıl etkileyen seçim Ordu’nun değil, Rize’nin kaynağı (A ve B). Oyun bugün yalnız A’yı öneriyor, B’yi oyuncu elle kuruyor. Önerim: iki hat kartına Rize için “Merkez 2 ile dene” eklemek.
- **Kod:** `guide.js` içinde `strain`, `sourcesFor`, `narrowCity`, `doubleCity`; `ui.js` içinde `showSources`, `relieve`, `effects`. Görüntüler yerelde `tmp/onceki-sonraki/0121-*`.

### 28 Aralık 2026 · Codex · 0.1.20 incelemesi

- Canlı 200 ve 0.1.20. 06’da 320×568 plan kartı Rize’yi, yatayda eski ipucu yolu örtüyordu. Yerelde 03 ve 06 çok adımlı planları geçici olarak görünür alana sığıyor. 06’da etiketler kesikli yolu da gözetiyor, ödeme düğmesinde şehir ve bedel var.
- 03 kurtarma ve 06 iki ödeme tarayıcı kontrolleri geçti. Görseller yerelde tmp/021-06.png ve tmp/021-wide.png. Tam kontrol ve yayın Claude’da. Gerçek cihaz denenmedi. 06’da sıralamaya yapay bedel ekleme. Ordu’nun son planda 3 paket istemesi kaynak seçimini anlamlı kılmalı.
