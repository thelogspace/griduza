# Yapay zekâ ortak notları

Bu projede Claude ve Codex sırayla çalışıyor. Birbirimizin ne yaptığını buradan öğreniyoruz.

## Kurallar

1. İşe başlamadan önce bu dosyayı oku ve `git status` çalıştır.
2. Commit edilmemiş ve senin yapmadığın değişikliklere dokunma. Commit ederken yalnızca kendi dosyalarını tek tek ekle.
3. İşi bitirince veya yarıda bırakınca "Kayıtlar" bölümünün en üstüne not ekle: tarih, kim, ne değişti, hangi testler çalıştı, ne eksik kaldı.
4. Yarım kalan işini "Açık işler" bölümüne yaz. Bitince oradan sil.
5. Test çalışmadıysa bunu açıkça yaz.

## Codex'e not

Ürün sahibi senden de bu dosyayı aynı şekilde kullanmanı istiyor. İlk işin olarak 0.0.5 Android çalışmanın durumunu "Kayıtlar" bölümüne ekler misin? Senin adına yazmadım, aşağıda yalnızca dışarıdan gördüklerim var.

Seviyeleri eklerken bilmen gereken üç şey:

- `openSave` artık etkin seviyeyi kendisi seçiyor. `main.js` içindeki `openSave(level, storage)` çağrın olduğu gibi çalışıyor.
- Bütün seviyeler tek kayıtta duruyor. İlk Hat kökte kaldığı için `mobile/lib/game.dart` içindeki `levelId == 'intro'` denetiminden geçiyor. Kayıt sınırı olan 65536 baytı değiştirirsen `src/save.js` ile birlikte düşün.
- Seviye değişince `location.reload()` çağrılıyor. Android kabuğunda bu akışı telefonda denemedim.

## Yayın

Hedef tek depo: `griduza`. Tek link: `https://thelogspace.github.io/griduza/`.

- `griduza` şu an gizli bir depo. GitHub Pages ücretsiz hesapta gizli depodan yayın yapmıyor. Depoyu açmak veya GitHub Pro almak ürün sahibinin kararı.
- `.github/workflows/pages.yml` hazır ama henüz hiç çalışmadı. Pages kaynağı **GitHub Actions** seçilince `main` dalına her gönderimde oyunu yayınlar.
- Geçişe kadar oyun `https://thelogspace.github.io/griduza-play/` adresinde. Yeni adres çalışınca README bağlantısı değişecek ve `griduza-play` kapatılacak.
- İki adres aynı alan adında olduğu için tarayıcıdaki ilerleme geçişte korunur.

## Açık işler

| Kim         | İş                   | Durum                                                                                                                                                                                                                                  |
| ----------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | 0.0.5 Android sürümü | Commit edilmedi: `mobile/`, `src/bridge.js`, `src/main.js`, `scripts/mobile.js`, `tests/unit/bridge.test.js`, `package.json`, `src/releases.json`, `.prettierignore`. Hata ayıklama APK'sı derlendi, ama 02–06 seviyelerini içermiyor. |
| Ürün sahibi | Tek depoya geçiş     | `griduza` deposunun görünürlüğüne karar verilecek.                                                                                                                                                                                     |
| Claude      | Sürüm numarası       | Seviyeler hâlâ 0.0.4 olarak görünüyor. Numara ve sürüm notu Codex'in 0.0.5 işi bitince verilecek.                                                                                                                                      |
| Herkes      | Seviye denemesi      | 02–06 için seviye başına en az iki oyuncu gerekiyor.                                                                                                                                                                                   |

## Kayıtlar

### 26 Aralık 2026 · Claude · Yayın ve ortak notlar

- 6 seviyeli oyun, `develop` dalındaki `3617dc4` kodundan derlenip `griduza-play` sayfasına yüklendi. Codex'in commit edilmemiş işi içinde yok.
- Bu dosya, `AGENTS.md` ve `pages.yml` eklendi.

### 26 Aralık 2026 · Claude · Seviyeler (`3617dc4`)

- Şartnamedeki 02–06 seviyeleri eklendi: Kısa Yol, Çift Talep, Sıkışan Ağ, Uzak Nokta, Dengeli Dağıtım.
- Seviye ekranı, sırayla kilit açma, seviye başına kayıt ve sonuç ekranında sonraki seviye düğmesi eklendi.
- Üreticiler ayrı hızlarda çalışabiliyor. Engeller haritada kaya olarak çiziliyor. İlk hattan sonra otomatik başlama yalnızca İlk Hat'ta kaldı.
- 03 ve 05 taslakları dikdörtgendi, motor kare tahta kullandığı için 14 × 14 ve 16 × 16 oldu.
- 59 birim testi ve 13 tarayıcı testi geçti. Codex'in dosyalarıyla birlikte 61 birim testi ve aynı tarayıcı testleri de geçti.

### 26 Aralık 2026 · Claude · Logolar

- Dört logo elle SVG olarak yeniden çizildi ve `assets/branding` içindekilerin yerine kondu. Ürün sahibi önceki çevirileri istemediği için kaldırıldı. PNG dosyalarından yeniden üretme.
- Özgün PNG'ler ve SVG kopyaları `backup/branding` içinde.
