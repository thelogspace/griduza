# Griduza · 1.5.20 incelemesi ve 1.5.21 sonrası kararlar

1 Ocak 2027 · Codex · [1.5.22 iş paketi](CLAUDE_TASKS.md)

## Yönetici özeti

Harita artık oyuncuyu karşılıyor. En ciddi tasarım açığı son bölgede. Yeni özellikler var ama birkaç ucuz hat çizip ağı kendi hâline bırakmak genellikle yetiyor. Yeni bir bina kataloğundan önce oyuncunun **hangi şehri ne zaman destekleyeceğine** karar vermesini sağlayalım. Bunu küçük ekranda yazı okumadan takip edebilmesi aynı sürümün şartı.

## Teslim kontrolü

- [1.5.20 Check](https://github.com/thelogspace/griduza/actions/runs/53057199314) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/53057199378) başarılı. İlk bölümdeki gecikmeli hat hatası için ardından [1.5.21 Check](https://github.com/thelogspace/griduza/actions/runs/53060337271) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/53060337251) başarılı. Canlıda a5a644e, yerel 6980c24 ile aradaki fark yalnız üç devir belgesi.
- Canlı 1.5.21’i yeni Chrome oturumunda 360 × 800 dokunmatik görünümde açtım. Fabrika–merkez hattından sonra 5,6 saniye bekleyip Edirne’yi bağladım. 1/40 ve 106 kredi görüldü. Yatay görünüme geçtim. İlk kare, ilk teslimat ve yatay görünüm yerelde `tmp/codex-live21-{0,1,3}.png`. İlk sahnede yapılar belirgin. Merkez dolduğunda oyuncunun sıradaki hedefi ilk bakışta anlayıp anlamadığı insanla sınanmalı.
- [Belge gönderiminin kontrolü](https://github.com/thelogspace/griduza/actions/runs/53060681331) kırmızı. 06’da ikinci dokunma gerçek 500 ms korumadan sonra ulaşırsa ücretli düğmeye basılabiliyor. CI hatası zamanlamayla uyumlu, kayıt gerçek aralığı ölçmemiş. Testi tarayıcı saatiyle 120 ms aralığa sabitledim. Kartın açık ve kredinin aynı kaldığı, ardından bilinçli yükseltmeyle bölümün bittiği yerelde doğrulandı. Üretim koduna dokunulmadı. Kartı hızla kapatıp bir başkasını açınca ilk zamanlayıcının sonraki kartı erken etkinleştirme riskini ayrıca incele.
- Otomasyon raporu proje dışında kalmıştı. Bu dosya, yerel ek görevler ve güncel sürüm üzerinden yeniden yapılan incelemedir. Claude’un ölçümleri ile yeniden çalıştırılan kontroller aşağıda ayrıdır.

## Önceki işlerin karşılığı

| Alan                       | Durum                                                                                                            | Açık risk                                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1.5.19 hat taşıma ve vapur | Taşıma, iptal ve iskele akışı mevcut                                                                             | Kısa yolda yoğun sevkiyat ve 2× geçişi gerçek telefonda izlenmeli                                                                        |
| Yakın kamera ve gündüz     | İlk bölümde belirgin yapı, sade zemin, işleyen kapı, teslimat mesajı görüldü                                     | 32’de yakın kadrajın sakladığı hedefler                                                                                                  |
| Yatırım provası            | Mevcut kartta taşıma, öncelik, genişletme ve merkez seçenekleri var. Önceki devirde üç karşılaştırma doğrulanmış | Tahminin bölüm sonuna ait olduğu ve etkisiz yatırımın neden etkisiz kaldığı anlaşılmalı                                                  |
| Görsel uyarı ve Türkçe     | Adlar kısalmış, başlangıçta eylem açık                                                                           | Kayıp öncesinde doğru müdahale çoğu zaman kartta kalıyor. 29’un iki zirvesi ayrılmamış                                                   |
| Sonuç ve tekrar            | Kaybedince haritaya dönüş var. Şehir Sözü 24, 25, 30, 32’de                                                      | Ağını geliştirmenin tatmin edici bir orta vadeli hedefi eksik                                                                            |
| Ses ve performans          | JS 684.395 / 720.000, gzip 230.680 / 250.000 önceki teslim ölçümü                                                | Bu incelemede dinleme, fiziksel Android, uzun süreli kare hızı ve yeni oyuncu görüşmesi yok. Ses puanı veya memnuniyet yüzdesi verilmedi |

## Dengeyi yeniden ölçme

Claude’un 668.981 simülasyonluk yerel çalışmasında bölüm akışı 1× hızda 14–42 saniye, toplam yaklaşık 14 dakika. Bunlar çözüm düşünme, çizim, hata ve tekrar dahil oyuncu süreleri değil. Önceki rapor yerelde `tmp/1520/rapor/index.html`. Tek şema bulunması başka bir çözüm bulunamayacağını kanıtlamaz.

1.5.21 motorunda 32 haritayı basit kuralla yeniden koştum. Açılan şehre en ucuz geçerli hattı çiz, aşamada ilk üç turdan sonra eksik sürerse aynı şehre 12 turdan sık olmayacak şekilde yeni ucuz hat dene. Bina kurma, yükseltme, hat taşıma yok. Bu sezgisel bir karşılaştırma, gerçek acemi oyuncu yerine geçmez.

| Bölüm                 | Sonuç | Harcama | Karar                                                      |
| --------------------- | ----- | ------: | ---------------------------------------------------------- |
| 25 İki Metropol       | Kayıp |      80 | Zamanlamayı öğretmek için doğru aday                       |
| 26 Gece Merkezi       | Kayıp |      92 | Depo ve kapı farkını görünür yap                           |
| 27 Paylaşılan Fabrika | ★★★   |      84 | Ortak üretimi gerçekten paylaşma ihtiyacı zayıf            |
| 28 Tek Liman          | ★★★   |      98 | Son aşama iki yöntemi ayırt etmiyor                        |
| 29 Yön Değişimi       | ★★    |      92 | İki destek anını göster                                    |
| 30 Çifte Yoğunluk     | Kayıp |      84 | Mevcut nefes ve zorluk dengesini referans al               |
| 31 Son Hazırlık       | ★★    |     104 | Finalden önce nefes alanı kalsın                           |
| 32 Büyük Ağ           | ★★★   |      96 | Şehir sözlerini koruyarak isteğe bağlı ustalık finali ekle |

### Yerel veri deneyi · yayımlanmadı

Geçici kopyada tek aşamada tek üretim veya talep değerini bir birim değiştirdim. Gerçek komutlarla bilinen ağları karşılaştırdım. Oranlar motorun karşılama yüzdesi. Araçlar yerelde `tmp/run21.mjs`, `tmp/curve21.mjs`, `tmp/verify21.mjs` ve `tmp/bursa21.mjs`.

- **28 en güçlü aday.** Son aşamada Milano 2 yerine 3 paket isterse basit strateji %93 ile %94 sınırının altında. “Parma Milano + kapı” %99, “iki geçit, limansız” %96 ve ikisi de ★★★. Harita, bütçe ve yıldız sınırına dokunmadan karar farklılaşıyor. Önce eski kayıt ve aşama anlatımını denetle.
- **27’yi şimdilik koru.** İkinci aşamada Jondal 1 yerine 2 isterse basit çözüm %89, kıyı deposu %92. Örnek kümesinde yalnız bir ★★★ kaldı. İkinci gerçek çözüm bulunmadan genel zorluğu artırma.
- **32’de ters etki.** Finalde Balıkesir 4 yerine 3 üretirse basit ağ %94’e geriliyor. İki ★★★ çözümü duruyor ama “ikisine Gebze, kara” Bursa’ya 3 paket eksik veriyor. Sadece yıldız testi bunu kaçırır. Bu ayarı reddettim. Mevcut söz ve yıldız kanıtını koru.

## Rakiplerden alınacak ürün kararları

Önceki mağaza görüntüsü incelemesi ve geliştirici açıklamaları temel alındı. Rakiplerle aynı cihazda süre veya tercih testi yapılmadı.

- [Mini Metro](https://store.steampowered.com/app/287980/) ve [Mini Motorways](https://dinopoloclub.com/games/mini-motorways/) ağın kendisini ön plana çıkarıyor. Griduza’da kritik darboğaza kadar hat ve akış konuşsun. Yalnız gereken müdahale ön plana gelsin.
- [Package Inc.](https://play.google.com/store/apps/details?id=com.infinitygames.packageinc) kapasite ve hız yatırımlarını öne çıkarıyor. Griduza’nın avantaj adayı, yatırımı iki şehirde aynı anda sonuçlarıyla göstermek. Bu sistem hazır, şimdi oyuncuya ne zaman kullanacağını anlatmak gerekiyor.
- [Railbound](https://store.steampowered.com/app/1967510/) az parçayla farklı sonuçlar üretiyor. 28’in iki ayrı ağını ve finalde gerçek alternatifleri korumak daha fazla bina eklemekten önce geliyor.
- [Train Valley 2](https://store.steampowered.com/app/602320/) ve [Builderment](https://store.steampowered.com/app/2414110/) harita ile üretim akışını birleştiriyor. Limanın yoğunluğu, depodaki rezerv ve destek hattının yönü doğrudan modelde okunmalı.

Sonraki karar ölçütü oyuncunun yalnız daha uzun beklemesi değil, daha fazla anlamlı karar verebilmesi. [1.5.22 görevleri](CLAUDE_TASKS.md) bu nedenle kampanya dengesi, yeni oynanabilir vardiya, görsel üretim ve müdahale kolaylığını birlikte ele alıyor.
