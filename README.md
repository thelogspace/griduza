# Griduza · İlk Hat

İlk oynanabilir web prototipi. Tarayıcıda WebGL2 gerekir. Bu sürümde ilerleme bellekte tutulur ve sayfa yenilendiğinde sıfırlanır.

## Windows'ta oyna

Çevrimdışı oynamak için **dist/Griduza.html** dosyasına çift tıkla. Tek dosya tüm grafikleri ve yazı tiplerini içerir. Kaynak kodla geliştirme yaparken **Griduza.cmd** dosyasına çift tıkla. Oyun yalnızca yerel bilgisayarda açılır. Sunucuyu durdurmak için terminali kapat.

1. Üreticiden merkeze sürükle. Alternatif olarak üreticiye, sonra merkeze dokun. Maliyeti gördüğünde merkeze tekrar dokunarak onayla.
2. Merkezden şehre hat kur. İkinci düzenlemeden sonra **Başlat** düğmesine dokun.
3. Talep arttığında ikinci şehri bağla. Merkeze iki kez dokunarak kapasiteyi yükseltebilir veya üreticiden ikinci şehre ayrı hat çekebilirsin.
4. Hat çiz aracını kapatarak yapı ve hatları incele. Silmek için **Sil** aracını seçip hattın ortasına dokun. Yalnızca son düzenleme, zaman ilerlemeden önce geri alınabilir.

## Geliştirme

Node 22.21.1 ve pnpm 10.28.2 ile sınandı. Temiz kurulum için proje kökünde çalıştır.

```sh
npx pnpm@10.28.2 install --frozen-lockfile
npx pnpm@10.28.2 dev
```

Windows tarayıcı testleri kurulu Chrome'u kullanır. Linux üzerinde önce `pnpm exec playwright install --with-deps chromium` çalıştır. `pnpm check` biçim, lint, Vitest, üretim derlemesi, boyut kontrolü ve Playwright testlerini çalıştırır. pnpm PATH üzerinde yoksa `npx pnpm@10.28.2 check` kullanılabilir. Derleme çıktısı `dist/` dizinindedir.

[Proje haritası](docs/MAP.md) · [Oyun tasarımı](docs/game/GDD.md) · [Test planı](docs/TEST.md)
