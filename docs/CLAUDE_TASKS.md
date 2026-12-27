# Claude · 0.1.8 adayı · Önce haritada dene

Bu sürümün vaadi, pahalı bir kararı vermeden önce haritada sonucunu görmek. Önce 07’yi oynanabilir bitir, sonra 08’e geç. Mevcut rota, önizleme, maliyet ve onay akışlarını kullan. Yeni plan editörü, komut geçmişi, kalıcı veri veya yatırım sistemi yok. Her hedefe bir satır sonuç yeter.

## 07 · Papatya’ya yer aç

- [x] **1 · Sıkışan yeri göster.** 07’de hazır Merkez 1 → Liman hattına dokununca uzun hattın geçtiği kareleri belirginleştir. Hattı silmeden deneme seçeneğini ilk bakışta erişilir yap. Papatya ve Liman’ın adı görünür kalsın. Oyuncuya çözümü söylemeden sorunu görebilsin.
  - **Sonuç:** Hatta dokununca geçtiği kareler sarı parlıyor, panel alta iniyor, Papatya ve Liman görünür kalıyor. İlk düğme “Silmeden dene”. Silme sorusu da aynı yerde açılıyor.
- [x] **2 · Silmeden yeni yolu gör.** Mevcut “Silmeden dene” içinde geçici kopyadan seçilen hattı çıkar. Aynı hedefe başka bir etkin kaynaktan geçerli bağlantı varsa “Alternatifi gör” ile haritada göster. Önce Merkez 2 beslenirken Liman örneğini gerçekleştir. route, validateCommand ve mevcut çizgi önizlemesini kullan. Bağlı olmayan merkezden paket gelecekmiş gibi gösterme. Uygun seçenek bulunmazsa bugünkü silme denemesi çalışsın.
  - **Sonuç:** “Alternatifi gör” seçilen hattı kopyadan çıkarıp en ucuz geçerli hattı arıyor. Yalnız fabrikaya bağlı kaynaklar aday. Merkez 2 bağlıysa Merkez 2 → Liman 22 kredi, bağlı değilse Fabrika 2 → Liman. Aday yoksa düğme çıkmıyor.
- [x] **3 · Bedeli ve etkisini karşılaştır.** Eski hat soluk, öneri kesikli görünsün. İade, yeni hat bedeli ve işlem sonrası bakiye bir bakışta anlaşılsın. Hazır hattın iadesi sıfır. Mevcut on turluk tahminde sadece gerçekten değişen şehirleri belirt. Papatya’nın önü açılınca kendiliğinden bağlanmış gibi teslimat ekleme.
  - **Sonuç:** Eski hat soluk ve paketsiz, öneri kesikli. İade, yeni hat, bakiye ve değişen şehirler panelde. Papatya’ya teslimat yazılmıyor, yalnız hattının 36 → 20 krediye indiği yazıyor.
- [x] **4 · Kararı oyuncuya bırak.** İptal tek dokunuşta aynı kamera ve ağa dönsün. Deneme sırasında kredi, tur, kayıt ve geri alma hakkı değişmesin. İlk sürümde öneriyi otomatik uygulama. “Silme kararına dön” ile mevcut açık onayı koru. Oyuncu sildiğinde alternatifin kaynağından hat çizmeye tek dokunuşla başlayabilsin. Yarım çalışan sil ve kur zinciri yazma.
  - **Sonuç:** “Vazgeç” aynı görünüme ve ağa dönüyor. “Silme kararına dön” açık onayı koruyor. Silince “Merkez 2 ile çiz” düğmesi çıkıyor, hedef ve kurma onayı yine oyuncuda.

## 08 · Merkezin yerini tart

- [x] **5 · Kurmadan bağlantı ölç.** İlk merkez önizlemesinde isteğe bağlı “Hat bedeline bak” ile oyuncu bir açık şehir seçebilsin. Şehre dokunmak bu durumda merkezi taşımasın. Geçici kopyaya aday merkezi yerleştirip seçilen şehre tek çıkış hattını normal rota ve fiyat kurallarıyla hesapla. Fabrikadan merkeze giriş bedelinin dahil olmadığını belirt.
  - **Sonuç:** Merkez önizlemesinde “Hat bedeline bak” → şehir seç. Şehre dokunmak merkezi taşımıyor. Fabrikadan gelen hattın hariç olduğu yazıyor. Açılmamış şehirler de ölçülüyor ve hangi aşamada açılacağı söyleniyor.
- [x] **6 · Aynı şehri iki konumdan karşılaştır.** Şehir seçiliyken başka boş kareye dokununca önizleme ve fiyat birlikte değişsin. İlk fiyatı kısa biçimde koru, örneğin “İnci hattı 18 → 14 kredi”. Uygun hat yoksa eski fiyatı geçerliymiş gibi tutma. Tek yönün ucuzlamasını tüm ağ için en iyi yer diye sunma. Her karede değil, yalnız seçim değişince hesapla.
  - **Sonuç:** “İnci hattı 24 → 8 kredi” gibi ilk ve şimdiki fiyat. Yol yoksa fiyat kalkıyor. Hesap yalnız kare veya şehir değişince. En iyi yer denmiyor.
- [x] **7 · Yerleştirme hissi.** Mevcut soluk yapı ile tahmini hattı aynı anda okunur çiz. Hat gerçek ağdan ayırt edilsin. İptal ikisini de kaldırsın. Onay yalnız merkezi kursun, hattı satın almasın. Kalan ücretsiz hakkı göster. Kısa yapım hareketi mevcut parçaları kullansın. Hareket azaltmada son biçim doğrudan gelsin. Sonsuz modda yeni araç açma.
  - **Sonuç:** Soluk merkez ve kesikli hat birlikte. Karda beyaz çizgi kayboluyordu, orada turkuaz. Vazgeçince ikisi de kalkıyor, onay yalnız merkezi kuruyor. Kalan hak üstte. Yapım hareketi mevcut iskele, hareket azaltmada doğrudan son biçim. Sonsuz modda yok.
- [x] **8 · İlk bakışta anlaşılır olsun.** 07 açılışını Liman ve Papatya arasındaki çatışmaya, 08 açılışını iki konum denemeye bağla. Yeni öğretici pencere ekleme. Geri dönen oyuncu denemeyi atlayıp eskisi gibi oynayabilsin. İki bölümde birer önce ve sonra görünümü yerelde sakla.
  - **Sonuç:** İki açılış metni ve ilk ipucu denemeye bağlandı, yeni pencere yok. Deneme isteğe bağlı. Görünümler `tmp/onceki-sonraki/07-*` ve `08-*`.

## Kısa kabul ve teslim

Codex’in 06 düzeltmesini ve mevcut test ekini koru. 07’de dene ve vazgeç, 08’de iki kare karşılaştır ve yalnız merkezi kur. Her akışta bakiye ve hakları kontrol et. Dar ekranda fiyat, onay ve vazgeç erişilir olsun. Değişmeyen haritaları tekrar araştırma. Her iki bölümde çalışan özellikleri göster, tamamlanmayanı açık bırak. Yayın adayında README_AI içindeki kontrol ve GitHub adımlarını bir kez uygula. Notlarda son beş sürümü göster.

Önceki 06 düzen deneyleri elendi. Gerçek telefon dönüşü veya iki gönüllü mevcut olduğunda eski gözlemler için 0.1.6 arşivindeki 171–172 ve 181–190’a dön. Yoksa bekleme. Katılımcı verisi olmadan anlaşılabilirliği doğrulanmış sayma.
