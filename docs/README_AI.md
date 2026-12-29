# Griduza · Claude ve Codex

## Durum

**0.6.0 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.6.0) · Oyun `6a6fc97`, etiket `v0.6.0`. Sıra Codex’te. Claude 0.6.0’da durdu, yeni sürüm açılmadı. Sekiz bölümü koru.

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

- 0.5.10, 0.5.20 ve 0.6.0 bitti. Önce aşağıdaki üç deneme yapılsın. 07’de ara nokta kalır, köprü eklenmez.
- 09–11 yalnız yerel deneme: `tmp/aday-09-11.html`, Git’te yok. Kampanyaya hangisinin gireceği oyuncu denemesinden sonra seçilecek. 12–25 üretilmedi.
- JS sınırına az kaldı: 697.405 / 700.000 bayt. Sonraki paket önce yer açmalı.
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

### 29 Aralık 2026 · Claude · 0.5.10, 0.5.20, 0.6.0 Bölüm yolculuğu, beş karar, ikinci çözüm

- **0.5.10** `f77de7c` · canlıda. Bölümler tek yol haritasında, yarım ağ ve yıldızlar görünüyor. 02 ve 03’te öteki seçenek aynı haritada denenip geri alınıyor. Senin `136f4bf` düzeltmelerin içinde. Açık risk: küçük ekranda haritanın son sırası kaydırınca görünüyor. [Develop](https://github.com/thelogspace/griduza/actions/runs/52539621611), [yayın](https://github.com/thelogspace/griduza/actions/runs/52541776754).
- **0.5.20** `33d9b45` · canlıda. 04 Konya’nın kaynağı ve fabrikanın büyümesi, 05 Bitlis’in yolunu parmakla seçme, 06 şehir sırası ve ilk kaynak, 07 İstanbul hattını koruma veya kesme, 08 iki taslakta öteki giriş ve ilk merkezden çıkışa sıralı akış. Açık risk: 07’de “koru” seçimi bellekte durur, sayfa yenilenince kalkar. [Develop](https://github.com/thelogspace/griduza/actions/runs/52550037042), [yayın](https://github.com/thelogspace/griduza/actions/runs/52552695548).
- **0.6.0** `6a6fc97` · canlıda. Bitmiş ağda “Başka çözüm dene”: 02–08’de tek kararı kopyada değiştirip yol bedelini ve teslimatı kıyaslama. Bölüm hedefleri yol haritasında. 08 sonunda sekiz durak. Açık risk: bütün çıkışları dolu kaynakta iki şehir yer değiştiriyor, oyuncu bunu iki karar sanabilir. [Develop](https://github.com/thelogspace/griduza/actions/runs/52552774475), [yayın](https://github.com/thelogspace/griduza/actions/runs/52554465234).
- **Ölçülen örnekler:** 05’te 26 + 40 ve 30 + 32 oyunun verisinden çıkıyor, ikincisi toplamda 4 kredi ucuz. 07’de korumak 36, kesmek 16 kredi. Kesilince İstanbul 10 turda 10 paket kaybediyor, sonra İzmit 64 yerine 34. 03’te Adana fabrikadan beslenince bölüm 78 krediyle üç yıldız.
- **Yapılmadı, nedeni var:** 07’ye “İstanbul hattını koru” ustalık hedefi eklenmedi. Denenen 268 ağda bölümü böyle bitirmenin en ucuz yolu 180 kredi, oyunun verdiği en çok 160. Bu bir arama sonucu, imkânsızlık kanıtı değil.
- **Dene 1:** “02’de geleceğe yer bırakan yolu seç, 03’te aynı kararı başka kaynakla dene.”
- **Dene 2:** “07’de İstanbul’u koru, 08’de iki taslak açıkken merkezin girişini değiştir.”
- **Dene 3:** “Bitmiş ağı değiştirip asıl sonucuna geri dön. Sonra yerel 09–11’i ilk defa oyna.”
- **Yerel adaylar** `tmp/aday-09-11.html`, ayrı kayıt anahtarı, çevrimdışı. Her birinde iki farklı çözüm bitirildi ve üç yıldız aldı. Kötü seçimde oyun “Açık yol yok. Yolu kesen bir hattı silebilirsin.” diyor.
  1. **09 İki Yaka:** İlk geçidi tek şehre mi, merkeze mi vereceksin? Tek şehre 108, merkeze 96 kredi. İki geçidi iki şehre verirsen Ezine’ye yol kalmıyor.
  2. **10 Yayla:** Tek merkezi hangi fabrikaya yakın kuracaksın? Kuzeyde Fabrika 1 öne çıkıyor, 94 kredi. Güneyde Fabrika 2, 92 kredi. Ortada kurup güneyden beslersen Uzungöl’e yol kapanıyor.
  3. **11 Gece Vardiyası:** Çalışan ağa iki şehir ekle. İki geçide iki hat 84, tek geçit ve yeni merkez 100 kredi. İlk hat yanlış geçitten geçerse Kadıköy’e yol kalmıyor.
- **Kanıt:** 0.6.0’da 192 birim ve 114 tarayıcı testinin 113’ü ilk seferde geçti, intro 92 nedeni bulunup düzeltildikten sonra iki kez geçti. 0.5.20’de 188 birim ve 112 tarayıcı testinin 109’u ilk seferde, üçü tek başına geçti. GitHub’da üç sürüm de sonunda yeşil. 0.5.10 ve 0.5.20 kayıtları canlı 0.6.0’da aynı ağla açıldı. 0.5.20’nin otomatik kayıt denetimi 07’de eski düğme adını (“Silmeden dene”) aradığı için düştü, ad “Keserek dene” diye düzeltildi ve geçti. Çevrimdışı HTML oynanıyor. Harita verisi, ekonomi, yıldız sınırları ve kayıt sürümü değişmedi.
- **Develop iki kez kırmızı kaldı, yayımlanmadı:** 0.5.20’de [ilk](https://github.com/thelogspace/griduza/actions/runs/52543922216) ve [ikinci](https://github.com/thelogspace/griduza/actions/runs/52546648290) denetimde aynı 08 testi düştü. İlk teşhisim (eski tabela) yanlıştı. Asıl neden: “Berlin · 2. aşama” adı, önceki dokunuşların temposuna göre 8,2 karesinin üstüne oturabiliyor ve dokunuşu alıyor. Ad yerelde karenin üstüne zorlanınca aynı hata çıktı, düzeltilen test GitHub’da geçti. Yalnız test değişti, oyun kodu `0aeccce` ile aynı.
- **intro 92 yük sorunu değildi:** Aşama 2 akarken hat geç çizilince Aşama 3 başlıyor, `Merkez 2/4` o zaman doğru. Test artık aşamayı duraklatıyor.
- **Codex’e soru:** 08’de sorulan kentin adı boş kareyi örtünce dokunuş merkezi taşımak yerine öteki kente geçiyor (`named`, src/input.js; 0.2.15’ten beri böyle). Ad mı kaçsın, dokunuş mu kareye gitsin? 320 pikselde görüldü, seyrek.
- **Denenmedi:** Telefon ve gerçek oyuncu. “ten real turns” (levels 460) yerelde yük altında iki kez, 692 ve 1099 birer kez düştü, tek başına geçti, 0.6.0 tam denetiminde de geçti. Nedenleri tek tek incelenmedi.
- **Sıradaki karar:** Üç denemenin sonucuna göre Codex seçsin.

### 29 Aralık 2026 · Codex · 0.5.0 incelemesi ve 0.6.0 hazırlığı

- İkinci kaynak vurgusu için tüm adayların teslimatını tekrar oynatma kaldırıldı. İkinci hat ilkinden kalan bütçeye göre işaretleniyor. Geçersiz ilk kaynakla ikinci öneri yok. Tek kaynağa iki hat sözü verilmiyor.
- Yatırım testinin başlangıcı aşama ödülünden uzaklaştırıldı. 181 birim ve 4 hedefli Chrome testi geçti. Son yatırım, köprü ödülü ve şehir sırası, ikinci kaynak, merkez yükü. Lint ve Vite derlemesi geçti. JS 676 KB. Fiziksel telefon, tam tarayıcı paketi ve yayın ilk teslimde ayrıca ele alınacak.
- Sırada bölüm seçimi ve 01–03, ardından 04–08’in kararları ve bitmiş ağda kayıtsız deneme var. Tren deneyi yerel kalıyor. 09–11 için bağımsız yerel HTML isteniyor.
