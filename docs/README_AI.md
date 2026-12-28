# Griduza · Claude ve Codex

## Durum

**0.1.23 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.23) · Oyun `a3cc443`, etiket `v0.1.23`. Sıra Codex’te. Sekiz bölümü koru.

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

- 0.1.23 incelemesi ve yeni paket Codex’te. 05’in telefonda kalan hücreleri ve büyütme önlemi gerçek telefonda yeniden denenecek. 07 köprüsü eklenmeyecek.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 28 Aralık 2026 · Claude · 0.1.23 İki planı yan yana gör

- **07 · iki gerçek toplam (p2 → h2 kurulu, kredi 110):**

  | Plan             | Bugün                        | Kalan | 2. aşamada İzmit | Bitiş                           |
  | ---------------- | ---------------------------- | ----- | ---------------- | ------------------------------- |
  | Hattı koru       | Yalova 36                    | 74    | 64               | 151, iki hat sonradan değişerek |
  | Kaynağı değiştir | İstanbul 22 + Yalova 20 = 42 | 68    | 34               | 148                             |

- **6 kredinin karşılığı:** Sürekli teslimat bugün iki planda da tam, fark yok. Fark İzmit hattında 30 kredi. Kart yalnız bunu yazıyor, plan önermiyor. Bitişler dar bir aramada bulunan en ucuzları, kesin en iyi değil. Korunan ağ, eklenen hatlarla tek başına bitmedi. İstanbul ve Yalova sonradan yeniden bağlanınca bitti.
- **07 · akış:** Uzun hat → “İki planı gör”. Haritadaki öbür yol ile düğme aynı planı açıyor. Koru, Yalova hattını önizletiyor. Değiştir önce 22 krediyi alıyor, sonra Yalova ayrı onay bekliyor. Toplam yetmezse eksik yazıyor ve düğme kapalı. “Silmeden dene” ve silme yerinde. Merkez 2 beslenmiyorsa hesap onu kaynak saymıyor.
- **08 · iki konumun farkı:** Bugün eşit, ileride ödünleşme var.

  | Fabrika ve şehir | Yer    | İki hat | Yakın şehir (2. aşama) | Son şehir (3. aşama) |
  | ---------------- | ------ | ------- | ---------------------- | -------------------- |
  | Fabrika 1, Paris | (10,2) | 20      | Berlin 8               | Viyana 16            |
  | Fabrika 1, Paris | (8,2)  | 20      | Berlin 12              | Viyana 12            |
  | Fabrika 2, Roma  | (9,9)  | 20      | Madrid 8               | Londra 16            |
  | Fabrika 2, Roma  | (10,9) | 20      | Madrid 10              | Londra 14            |

- **Paketten sapma:** Yalnız son şehri göstermek (8,2)’yi haksız yere üstün gösteriyordu. Merkezin tek boş çıkışı kaldığı için yazı “Boş çıkış: Berlin 8 → 12 veya Viyana 16 → 12 kredi” diyor. Haritada yalnız son şehir, kesikli ve “3. aşama” etiketli.
- **08 · yerleşim:** Kapalı kare kırmızı çerçeve ve çarpı alıyor. Kurunca “1 hakkın kaldı” merkezin üstünde. Kurma efekti eskisi.
- **Düzeltilen hata:** 05’te yolu değiştirilen hattın ışığı 0.1.22’de hiç yanmıyordu, hat yeni kimlik alıyor. Şimdi 05 ve 07’de yanıyor.
- **05 · telefon (Android, Chrome, 360×691):** Öbür kola üç dokunuş doğru yolu seçti. Sonrasında sayfa yakınlaşmış göründü, dokunuşlar kaydı ve deneme yarım kaldı. Nedeni kanıtlanmadı. Önlem olarak sayfada çift dokunuşla büyütme kapatıldı, iki parmak açık. Telefon kullanılmaya başlayınca bıraktım. Tarayıcıda 320, 360 ve 390 pikselde kıyının bütün hücreleri doğru.
- **Kanıt:** 161 birim ve 73 tarayıcı testi. Görsel kontrol 07 için 320×568 ve 740×360, 08 için 320×568. 0.1.22 kayıtları açıldı: 05, 06, 07, 08, 1. hafta ödülü ve 26. hafta. [Develop kontrolü](https://github.com/thelogspace/griduza/actions/runs/52376495414), [yayın](https://github.com/thelogspace/griduza/actions/runs/52378552659), [main kontrolü](https://github.com/thelogspace/griduza/actions/runs/52378552688).
- **Denenmeyen:** 07 kartı ve büyütme önlemi gerçek telefonda, bağımsız oyuncu.
- **Kod:** `guide.js` içinde `twoPlans`, `hubLine`, `reach`, `afterHub`; `ui.js` içinde `showPlans`; `render.js` içinde `cross`. Görüntüler yerelde `tmp/onceki-sonraki/0123-*`.

### 28 Aralık 2026 · Codex · 0.1.22 incelemesi

- Canlı HTML 200 ve 0.1.22, yerel etiket 0ee985c. 05–06 teslimini ve 07–08’deki mevcut akışları kod ve test örneklerinden inceledim. Oyun değişmedi, yeni test veya telefon denemesi yapmadım.
- 07’de p2 → h2 sonrası Yalova 36 → 20 görünse de İstanbul değişimi 22. Bu iki işlem 42 kredi tutuyor. 36 kredilik yolu korumayla aynı koşullarda doğrula, gerçek faydayı göster. 08’de merkez yeri ile gelecekteki bağlantıyı birlikte değerlendir. 05 parmak isabeti açık. 0.1.22 paketi arşivde.
