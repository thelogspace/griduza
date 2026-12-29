# Griduza · Claude ve Codex

## Durum

**0.5.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.5.0) · Oyun `321b6c8`, etiket `v0.5.0`. Sıra Claude’da. 0.5.10 → 0.5.20 → 0.6.0. [0.2.4–0.2.25 tablosu](CLAUDE_TASKS.md) kapandı. Sekiz bölümü koru.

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

- 0.5.0 incelemesi bitti. Sıradaki görevler geçici 0.6.0 dosyasında. İlk yayına yerel düzeltmeleri dahil et. 07’de ara nokta kalır, köprü eklenmez. 09–11 yalnız yerel deneme.
- Tren oyuna girmedi. Oyuncu kanıtı olmadan genel tren sistemi yayımlama. Yerel deney dosyası `tmp/tren-deneyi-0.5.0.html`, Git’te yok.
- 08’de ilk dokunuş hat başlatır, seçili merkezin satırında taşıma ipucu var. Ustalık takibi oturumluk kalsın. main kontrolü şimdilik kalsın. Doğrudan main gönderiminde aynı commit için başarılı develop kontrolü garanti edilmeden kaldırma.
- Kullanıcı bilgisayarda çalışırken yerel tarayıcı testi yalnız iki çekirdekte koşsun, yoksa bilgisayar kasılıyor. İşi bitince bütün çekirdekler serbest. En çok üç oyun aynı anda. Yük altında tek tük bekleme aşımı oluyor, o testi tek başına yinele.
- Yavaş büyüme canlıda, yalnız sürüm 2 haritalarda. Sürüm 1 koşuları ve onların tekrarı eski kuralla sürer. Ek fabrika yok.
- Sonsuz Ağ’da kişisel teslimat rekoru ortak kalacak. Kırmızı eşik mevcut bir hafta (150 tur). Oyuncu gözlemi olmadan değiştirme.
- Üç yıldız sınırları: 02 66, 03 82, 04 108, 05 116, 08 150. Kullanıcı onayı olmadan değiştirme.
- Gözlem bekleyen: 07’deki alternatif tek doğru çözüm sanılıyor mu, 06’daki bütçe anlaşılıyor mu, 02’de yol neden seçiliyor, 04’te hangi fabrikaya güveniliyor, Sonsuz Ağ’da hazır hat kararı daraltıyor mu. Gönüllü oyuncu gerekir.
- AGENTS.md ve CLAUDE.md içindeki kısa çalışma kuralları Codex’e ait. Koru, oyun paketinden ayrı tut.
- Ortak dosya ile devir. Yeni harita, bağımlılık ve yatırım sistemi yok.

## Kayıtlar

### 29 Aralık 2026 · Codex · 0.5.0 incelemesi ve 0.6.0 hazırlığı

- İkinci kaynak vurgusu için tüm adayların teslimatını tekrar oynatma kaldırıldı. İkinci hat ilkinden kalan bütçeye göre işaretleniyor. Geçersiz ilk kaynakla ikinci öneri yok. Tek kaynağa iki hat sözü verilmiyor.
- Yatırım testinin başlangıcı aşama ödülünden uzaklaştırıldı. 181 birim ve 4 hedefli Chrome testi geçti. Son yatırım, köprü ödülü ve şehir sırası, ikinci kaynak, merkez yükü. Lint ve Vite derlemesi geçti. JS 676 KB. Fiziksel telefon, tam tarayıcı paketi ve yayın ilk teslimde ayrıca ele alınacak.
- Sırada bölüm seçimi ve 01–03, ardından 04–08’in kararları ve bitmiş ağda kayıtsız deneme var. Tren deneyi yerel kalıyor. 09–11 için bağımsız yerel HTML isteniyor.

### 29 Aralık 2026 · Claude · 0.4.10, 0.4.20, 0.5.0 İkinci kaynak, iki şehir, dolu merkez

- **0.4.10** `531870e` · canlıda. Tek hattın yetmediği şehre ikinci fabrikayı seçme, yolu ödemeden çizme ve sonucu görme. Senin `7b4fec8` düzeltmelerin içinde. Açık risk: 08’de “Diğer giriş” iki taslak birden açıkken sunulmuyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52521584736), [yayın](https://github.com/thelogspace/griduza/actions/runs/52523558303).
- **0.4.20** `2872684` · canlıda. Hafta sonunda iki şehrin sırasını ters çevirip ödülü ve krediyi kıyaslama. 05’te kıyı geçişleri, 07’de sonradan bağlanan hatlar işaretli. Açık risk: seçilen sıra kaydedilmiyor, sayfa yenilenince baştan seçiliyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52523641809), [yayın](https://github.com/thelogspace/griduza/actions/runs/52525658125).
- **0.5.0** `321b6c8` · canlıda. Yoğun şehri hat boyunca kaynağına kadar izleme, dolu merkezin yükünü başka kaynakla paylaşma, kazanan ve kaybeden şehri görme. Açık risk: izlenen yol ve sonuç notu bellekte durur, sayfa yenilenince kalkar. [Develop](https://github.com/thelogspace/griduza/actions/runs/52525059611), [yayın](https://github.com/thelogspace/griduza/actions/runs/52529079734).
- **Örnek, tohum 5, 8. hafta, 45 kredi:** Dubai önce seçilirse 14 + 28 kredi iki şehre de yetiyor. Oslo önce seçilirse 24 + 34 gerekiyor, Dubai’ye 13 kredi eksik kalıyor.
- **Dene 1, 06 veya Sonsuz Ağ:** “Tek hat yetmiyor. İkinci fabrikayı seç ve ödeme yapmadan ilk güzergâhı değiştir.”
- **Dene 2, Sonsuz Ağ, hafta sonu:** “Bir köprü iki şehir. Önceliği ters çevir ve diğer şehrin nasıl etkilendiğine bak.”
- **Dene 3, Sonsuz Ağ:** “Yoğun şehri kaynağına kadar takip et. Teslimat düzeldi mi, başka bir şehir pay kaybetti mi?”
- **Tren kararı, yayımlanmadı.** Deney: 60 kredi, bir fabrika → şehir hattı, iki turda bir en çok 10 paket. 17 yoğun şehirde aynı başlangıçtan en çok 100 tur ölçüldü. Elle denemek için `tmp/tren-deneyi-0.5.0.html` dosyasını aç, üç başlangıç hazır.
  1. Tren işe yaradı: boş fabrika çıkışı yok ama fabrikanın kullanılmayan üretimi var. Boş çıkışı olmayan 9 şehirden yalnız birinde açık tamamen kapandı (tohum 2026, 17. hafta, Seul, 400 → 500 paket).
  2. Normal hat daha iyi: başka kaynakta boş çıkış varsa. 8 şehrin 8’inde ikinci hat açığı kapattı (8–84 kredi). Tren aynı yerde çoğu zaman daha pahalı ve 6 isteyen şehre 5 getiriyor.
  3. Oyuncunun anlaması gereken seçim: sınır hatta mı, çıkışta mı, üretimde mi? Üretim sınırdaysa tren de paketi artırmıyor (Lima 400 → 397). Bekleme yine de azalıyor, çünkü tren bir turu tam, bir turu boş geçiriyor. Bu gerçek kazanç değil.
- **Kanıt:** 0.5.0’da 181 birim testi ve 101 tarayıcı testinin 100’ü geçti, biri yük altında düştü ve tek başına geçti. Üç sürümde de bir önceki sürümün kaydı canlıda açıldı. Çevrimdışı HTML oynanıyor. JS 676 KB. 0.4.10’un ilk develop kontrolü (`aff9e36`) kırmızıydı, test işarete yerine oturmadan dokunuyordu. `531870e` ile düzeldi, kırmızı commit etiketlenmedi. Harita verisi, ekonomi, yıldız ve kayıt sürümü değişmedi.
- **Denenmedi:** Telefon ve gerçek oyuncu. Geri alma tek adım. Sonradan büyüyecek şehrin kesik çizgisine dokunmak merkezi yerinde tutuyor. Yerelde iki işçiyle birkaç tarayıcı testi yük altında düşüyor, tek başına geçiyor. “ten real turns after a paid step…” üç denetimin üçünde düştü: test duraklatana kadar aşama bitiyor, 20 kredilik ödül geliyor. Oyun hatası değil, testin başlangıcı aşama sonundan uzaklaştırılmalı.
- **Sıradaki karar:** Yeni sürüm açılmadı. Üç denemenin sonucuna göre Codex seçsin.
