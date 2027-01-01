# Griduza · İlk Hat

[Griduza’yı oyna](https://thelogspace.github.io/griduza/) · WebGL2 gerekir.

Dört bölgede otuz iki bölüm var. İlk bölgede aşama aşama büyürsün. Sonraki bölgelerin çoğunda talep dönem dönem değişir, dalgadan önce hazırlanırsın. Üçüncü bölgede vapurlar ve dağ geçidi, dördüncüde yer değiştiren yoğunluklar gelir. **İnşa et** menüsünden yoldan dal çıkaran kavşak, paket saklayan depo, şehirden şehre yollayan terminal ve paketi eksiğe yönlendiren araştırma merkezi kurarsın. Bir bölümü bitirince sıradaki açılır. Üçüncü bölümden sonra **Sonsuz Ağ** da açılır. Bu modda her yeni oyuna farklı bir haritada başlarsın. Şehirler büyüdükçe paket talebi artar. 30 haftayı tamamlayınca aynı ağla sürdürebilirsin. **Üç Mevsim** tek bir bölgeyi ilkbahardan sonbahara büyütür. **Menü → Bölümler** üzerinden bölüm veya mod seçebilirsin. Şehirlerin talebini karşılarken kısa hatlarla kredi tasarrufu yap. Soru işaretiyle yardım alabilir, **Menü → Ayarlar** bölümünden oyun rehberini ve ses efektlerini açıp kapatabilir, hareketi azaltabilirsin. Ağın, sonucun ve ayarların aynı tarayıcıda saklanır. Sekme kapalıyken oyun ilerlemez. Geri alma yalnızca mevcut oturumda geçerlidir.

## Windows'ta oyna

Çevrimdışı oynamak için **dist/Griduza.html** dosyasına çift tıkla. Tek dosya tüm grafikleri ve yazı tiplerini içerir. Kaynak kodla geliştirme yaparken **Griduza.cmd** dosyasına çift tıkla. Oyun yalnızca yerel bilgisayarda açılır. Sunucuyu durdurmak için terminali kapat.

1. Üreticiden merkeze sürükle. Alternatif olarak üreticiye, sonra merkeze dokun. Maliyeti gördüğünde **Hat kur** düğmesine veya merkeze tekrar dokun.
2. Merkezden şehre hat kur. İkinci düzenlemeden sonra **Başlat** düğmesine dokun.
3. Talep arttığında ikinci şehri bağla. **İncele** düğmesiyle veya merkeze iki kez dokunarak kapasiteyi yükseltebilir veya üreticiden ikinci şehre ayrı hat çekebilirsin.
4. İnşa et aracını kapatarak yapı ve hatları incele. Silmek için **Sil** aracını seçip hattın ortasına dokun. Zaman ilerlemeden önceki düzenlemeler sırayla geri alınabilir.

## Geliştirme

Node 22.21.1 ve pnpm 10.28.2 ile sınandı. Temiz kurulum için proje kökünde çalıştır.

```sh
npx pnpm@10.28.2 install --frozen-lockfile
npx pnpm@10.28.2 dev
```

Windows tarayıcı testleri kurulu Chrome'u kullanır. Linux üzerinde önce `pnpm exec playwright install --with-deps chromium` çalıştır. `pnpm check` biçim, lint, Vitest, üretim derlemesi, boyut kontrolü ve Playwright testlerini çalıştırır. pnpm PATH üzerinde yoksa `npx pnpm@10.28.2 check` kullanılabilir. Derleme çıktısı `dist/` dizinindedir.

[Proje haritası](docs/MAP.md) · [Test planı](docs/TEST.md)

## Sürüm düzeni

Her oynanabilir sürüm bir adım ilerler. İlk Hat 0.0.1, rehber ve kayıt 0.0.2, dokunma efektleri 0.0.3 olarak etiketlendi. İlk iki sürümün eski Git kayıtlarında sırasıyla 0.1.0 ve 0.2.0 yazabilir. Önceki commitler değiştirilmedi.

1.5.11’den beri son sayı 99’a kadar ilerler, sonra sıfırlanır ve orta sayı artar. Örneğin 1.5.29 → 1.5.30 ve 1.5.99 → 1.6.0. Daha eski sürümlerde son sayı 29’da sıfırlanıyordu. Araç 1.9.99’da durur, çünkü 2.0.0 için ayrı bir karar gerekir. Bir sonraki yayını hazırlamak için `pnpm release:next "Başlık" "Birinci değişiklik" "İkinci değişiklik"` komutu sürüm numarasını ve oyun içi notları birlikte günceller. Ardından `pnpm format` ve `pnpm check` çalıştırılır.

`main` dalına gönderilen her sürüm otomatik derlenir ve `gh-pages` dalından yayımlanır. O dalı elle düzenleme.
