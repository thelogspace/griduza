# Claude · 0.1.12 adayı · Haritaya bakarak talebi oku

GDD §14 “Görünüm oyun durumunu anlatır” geçerli. Oyuncu sayı etiketlerini okumadan bir ve iki paket isteyen şehirleri ayırt edebilsin. Bir yerin işlevi değiştiğinde silueti de değişsin. Yeni seviye değişkeni, kayıt alanı veya bina kataloğu ekleme. Önce 1–5 ile oynanabilir paketi tamamla. 6–8 yerel denge çalışması. Her hedef için tek kısa sonuç yeter.

## Şehrin ihtiyacı uzaktan görünsün

- [x] **1 · Talep basamaklarını gör.** Codex’in src/render.js ve src/ui.js değişikliklerini koru. 01’de ilk evin tek ve çift katlı hâlini, Sonsuz Ağ’da aynı kamera ve renkle 1, 2, 3, 5, 7, 8 talebi karşılaştır. Yalnız yerel görüntü al. İlk bakışta fark edilmeyen geçişi güçlendir. Renk değişikliği tek başına yetmez. Yüksek talep için geçici görsel örnek kullanırsan bunu oynanabilirlik kanıtı sayma.
      **Sonuç:** 01 ve Sonsuz Ağ’da Codex’in katları korundu, 1, 2, 3, 5, 7, 8 aynı kamerada ayrılıyor. Zayıf kalan 02 Çınar, 03 Kavak ve 05 Bağlar’a kat veya kule eklendi, tek paketlik Ada ve Pınar küçüldü.
- [x] **2 · 08’in kulelerini ayır.** skyline içinde şu an talep 1’den 2’ye çıkınca yalnız birer kat ekleniyor. Bir paketlik semti daha alçak ve seyrek yap. İki pakette belirgin bir ikinci kule açılsın. Özel sivri kule yön bulma işlevini korusun ama düşük talebi yüksek gibi göstermesin. Etiket yüksekliğini yeni çatıyla eşleştir. Merkez yerleştirirken komşu boş kareyi kapatma.
      **Sonuç:** Tek pakette bir alçak kule ve park, iki pakette iki kule ve alçak blok. Sivri uç Safran’da kaldı ama kulesi talebe göre. Ad yüksekliği çizilen çatıdan okunuyor, merkez yerleştirirken arkadaki boş kare seçilebiliyor.
- [x] **3 · 04 ve 07’ye kimlik ver.** 04’te fabrika çevresindeki işçi mahallesi, 07’de dar geçitteki yerleşim aynı genel kulelerden ayırt edilsin. Mevcut çatı ve avlu parçalarını kullan. Özellikle Zeytin ile Papatya’nın büyüdüğü anda ikinci kanat veya belirgin kat farkı olsun. Liman’ın vinci çalışırken iki ve üç paketlik gövde farkı kaybolmasın. Hazır rotalar görünür kalsın.
      **Sonuç:** 04 tuğla sıra evler, ikinci pakette ikinci kat, kanat ve su deposu. 07 üst üste taş evler, her pakette bir kat. Liman’ın vinci önde, iki ve üç paketlik gövde arkasında ayrı okunuyor.
- [x] **4 · Fabrika ve merkez de doğru bilgi versin.** 04’ün üretim kanatlarını ve merkez vincini koru. Sonsuz Ağ’da fabrikanın üretim kapasitesi arttığında sabit alanda ek bir üretim bölümü görünür olsun. Silodaki stok kapasiteden ayrı okunsun. Renk ve paket türü eşleşmesi bozulmasın. Üretimi artmayan fabrikayı daha güçlü gösterme.
      **Sonuç:** Üretim 3, 5 ve 9’a varınca çatıda birer salon açılıyor. Silo ve renkler aynı. Üretimi artmayan fabrika değişmiyor.
- [x] **5 · Küçük ekranda kullanılabilirlik.** Yoğun Sonsuz Ağ’da 320 × 568 görünümünde kısa ve uzun komşuları karşılaştır. En yüksek binada etiket, çatı, hat seçimi ve komşu dokunma alanını kontrol et. Blok ve pencere sayıları mevcut çizim kapasitesine sığsın. Sorun varsa önce tekrarlanan pencere detayını sadeleştir. Kayıttan açılışta büyüme animasyonunu tekrarlama. Hareket azaltıldığında kalıcı mimari farkı koru.
      **Sonuç:** En dolu durumda parça sınırının %73’ü kullanılıyor, pencere azaltmak gerekmedi. Adlar komşuları daha az örtüyor, kulenin üst katı şehri seçiyor. Kayıttan açılışta animasyon yok, azaltılmış harekette mimari aynı.

## Sonsuz Ağ · Hatları sürekli taşıma sorununu çöz, yalnız yerelde

- [x] **6 · Önce tekrarın nedenini bul.** tmp/denge-0111 varsa mevcut komut kaydını kullan. Son beş haftanın zorunlu göründüğü hâlde gereksiz yinelenen silme ve yeniden kurma çiftlerini, gerçekten yeni yatırımlardan ayır. Aynı haritada çalışan hattı korumayı tercih eden basit bir karşılaştırma yap. Betiğin sık değiştirmesini insan oyuncu zorunluluğu olarak raporlama. Yeni çözücü kurma.
      **Sonuç:** Canlı kuralda son beş haftadaki 60 silmenin 30’u aynı bağlantıyı yeniden kurdu, 35’i kurulduktan sonraki bir hafta içinde söküldü. Yeni bağlantı 19. Hat sökmeye küçük bir bedel yazılınca silme 38’e indi ama 29. haftada kaybedildi. Tekrarın bir bölümü betiğin huyu, insan zorunluluğu değil.
- [x] **7 · Tek değişkenli deneme.** Önceki yavaş büyüme adayını temel al. 22. haftadan sonra talebi en fazla sıkışan renge bir geç fabrika eklemeyi yalnız geçici kopyada dene. Gerekirse ikinci renk için ayrı karşılaştırma yap. İlk 21 haftadaki binaları, yolları, gelecekte kullanılabilecek kareleri ve rastgele seçimleri değiştirme. Yeni bina dolu bir yere düşüyorsa o denemeyi geçersiz say. Canlı makeEndless, sürüm ve kayıt okuyucusuna dokunma.
      **Sonuç:** 22. haftada mor renk daha sıkışıktı (çıkış başına 4,67 istek, sarıda 3,83). Mor fabrika yavaş büyümenin üstüne eklendi, ilk 21 hafta aynı kaldı. Sarı deneme geçersiz, yeni bina dolu kareye düştü.
- [x] **8 · Kabul kararını sayı ve oyuncu kararıyla ver.** Aynı yöntemle mevcut, yavaş ve ek fabrikalı adayları karşılaştır. Son beş haftada silme ve kurma çiftleri, en uzun bekleme, teslimat oranı ve 30. haftanın tamamlanmasını yaz. Tekrar belirgin azalmıyorsa adayı ele. İyileşme varsa ikinci bir tohumla kısa çapraz kontrol yap. Oyuncunun yeni anlamlı seçimini ve eski kayıt etkisini devret. Onay olmadan denge değişikliğini yayımlama.
      **Sonuç:** Yavaş büyüme kabul edilebilir aday, geç fabrika kanıtı zayıf, tablo aşağıda. 2. haritada yalnız 30’dan 25’e indi, teslimat %80’den %89’a çıktı ama en uzun bekleme 150’den 296’ya uzadı. Geç fabrikanın getireceği seçim: köşede açılan iki yeni çıkışa hangi uzak şehri taşımalı, hangi çalışan hattı yerinde bırakmalı. Süren kayıtların haritası da değişeceği için yayımlanmadı.

### Son beş hafta

1. haritada hepsi aynı 21 haftalık ağdan başlar. “Koruyan” satırlarda betik hat sökmeye küçük bir bedel yazar.

| Kural                                        | Komut | Silme | Kurma | Yeniden kurulan | Teslimat | En uzun bekleme | Son                     |
| -------------------------------------------- | ----: | ----: | ----: | --------------: | -------: | --------------: | ----------------------- |
| Canlı                                        |   171 |    60 |    59 |              30 |      %65 |             400 | 30’un son turunda kayıp |
| Canlı, koruyan                               |   117 |    38 |    40 |              23 |      %68 |             400 | 29’da kayıp             |
| Yavaş                                        |   155 |    58 |    51 |              32 |      %81 |             100 | 30 bitti                |
| Yavaş, koruyan                               |    74 |    28 |    26 |              13 |      %84 |             300 | 30 bitti                |
| Yavaş ve geç mor fabrika, koruyan            |    44 |    16 |    17 |              10 |      %90 |             245 | 30 bitti                |
| 2. harita: yavaş, koruyan                    |    84 |    30 |    31 |              23 |      %80 |             150 | 30 bitti                |
| 2. harita: yavaş ve geç mor fabrika, koruyan |    73 |    25 |    26 |              15 |      %89 |             296 | 30 bitti                |

Betik geleceği görür ve tek yöntemdir. İnsan denemesi yok. 2. haritada canlı kural denenmedi.

## Teslim

Oynanabilir görsel değişiklikleri deneyden ayrı tut. İlk bölüm ve 16. hafta dar ekran testleri Codex’te geçti. Aynı testleri her ara adımda tekrarlama. Yayın adayında README_AI akışına göre doğrula, tek HTML ve GitHub Pages sürümünü güncelle. Son beş oyun notunu koru. Gönüllü hazırsa iki etiketsiz görünümde hangi şehir daha çok paket istiyor diye sor. Hazır değilse anlaşılırlığı ölçülmüş sayma.
