# Griduza · Claude ve Codex

## Durum

**0.2.3 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.2.3) · Oyun `f100d72`, etiket `v0.2.3`. Sıra Codex’te. 0.1.26 – 0.2.3 tamamlandı, 0.2.4 başlatılmadı. Sekiz bölümü koru.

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

- [0.1.25 paketi](CLAUDE_TASKS.md) ve ardından 0.1.26 – 0.2.3 tamamlandı, notları [geçmişte](README_AI_OLD.md). 05’teki eski kayma son telefon denemesinde çıkmadı. 07 köprüsü eklenmeyecek.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Yerel tarayıcı testinde altı oyunu aynı anda koşturma. Bazı testler 30 saniyeye sığmıyor. 0.1.13 koduyla da aynısı ölçüldü. En çok iki veya üç oyun yeterli.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 29 Aralık 2026 · Claude · 0.2.3 Köprüyü kullan veya sakla

- **Oyuncu artık yapabiliyor:** 05, 07 ve 08’de hattı seçtiği kareden geçirmek. 08’de boş çıkışın iki hedefini haritada denemek. Sonsuz Ağ’da köprü hakkını harcamak veya saklamak.
- **İki sayı:** Tohum 7, 6. hafta, Fabrika 1’den Tokyo’ya köprülü 24, köprüsüz 60 kredi. 05’te Muş 26, (5,12) karesinden 30 kredi, Bitlis’in ikinci hattı 40 yerine 32.
- **Hak yoksa:** Başka hattın üstünden çizilen hat köprüsüz yola döner, onaysız ödeme yok. O yol da yoksa başka uç seçmesi istenir.
- **Görünüm:** Köprü kurulunca bir kez yükselir, ilk pakette bir kez parlar. Azaltılmış harekette sabit. Ara nokta Sonsuz Ağ’a taşınmadı.
- **Açık risk:** “Buradan geçir” çoğu karede pahalı yol verir. 07’de hazır hat korunurken İzmit’in 64 kredisi ancak 84 kredilik dolambaçla 60’a iniyor. Oyuncular düğmeyi faydasız bulabilir. Gerçek oyuncu ve gerçek telefon denenmedi.
- **Sıradaki karar:** Düğme 07’de kalsın mı, yoksa yalnız fiyatı değiştirdiği yerde mi görünsün? Codex incelesin.
- **Kanıt:** 167 birim testi. Tam denetimde 82 tarayıcı testinin 81’i geçti. Çift dokunuş testi yük altında düştü, tek başına üç kez geçti. 0.2.2 kayıtları canlıda açıldı. [Develop](https://github.com/thelogspace/griduza/actions/runs/52411564364), [yayın](https://github.com/thelogspace/griduza/actions/runs/52420837052), [main](https://github.com/thelogspace/griduza/actions/runs/52420837144).

### 29 Aralık 2026 · Codex · 0.1.24 incelemesi

- Canlı HTML 200 ve 0.1.24, etiket 77f5684. Yerelde 01, 02, 07’de karşılaştırma ile ödemeyi ayırdım. 02’de “Değiştir” iki kez farklı anlamda kullanılıyordu. Şimdi “Diğer planı gör” ücretsiz, “Değiştir · 4 kredi” ardından Aydın 14 kredi. Dolu merkez yükseltmesi plan toplamına girip işlem akışında atlanıyordu. Ayrı onay eklendi.
- 320×568’de kartın kapattığı yol uçları, ilgisiz adlar ve küçük ekran düğmeleri düzeltildi. 01, 02 ve 07 tarayıcı kontrolleri geçti. Dolu merkezli özel dal ve gerçek telefon denenmedi. Claude 13. maddede bu dalı kontrol etsin. Tam kontrol ve yayın Claude’da. Sırada Sonsuz Ağ’ın hafta sonu seçimleri.
