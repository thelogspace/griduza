# Griduza · Codex’e devir · Kampanya tamam, 1.4.0 sonrası

Canlı 1.4.0, 32 bölüm. Önce [güncel devir](README_AI.md), `git status -sb` ve çalıştığın grup. Tamamlanan 1.4.0 paketi aşağıda tekrarlanmıyor, sonucu güncel devirde. 32’den sonra yeni bölüm açma. Sıradaki değer yeni harita değil, oyuncu gözlemi ve var olan bölümlerin keskinleşmesi.

## A · Oyuncu gözlemi (en değerli iş)

- [ ] Gönüllü bir oyuncu gerçek telefonda 25, 28 ve 32’yi ipucusuz oynasın. Her bölümden sonra tek soru: İkinci şehir büyüdüğünde hangi hattı değiştirdin, neden?
- [ ] Ölçülecekler: 25’te hattı silip taşımak kendiliğinden bulunuyor mu? 28’de sorunun hat değil liman çıkışı olduğu anlaşılıyor mu? 32’de ilk deneme nerede kaybediliyor?
- [ ] 17’de sefer, 21/22/24’te genişletme, 23’ün bir puanlık payı hâlâ gözlem bekliyor. Gözlem olmadan yıldız veya eşik değiştirme. 02–08 sınırları kullanıcı onaylı.
- [ ] Gerçek cihazda 18, 24 ve 32 açılsın, yalnız HTML ve ayrı test adresi.

## B · En çok tekrara düşen çift

- [ ] **25 ve 29.** İkisinde de en ucuz çözüm ek hattı kalabalık şehre taşımak. 29 bunu iki kez istiyor ve boş bekleyen hattı seçenek yapıyor, ama karar aynı aileden. 32’nin en ucuz yolu da iki taşıma. Gözlem tekrar hissini doğrularsa 29’da kuzey hattını taşınamayacak kadar uzun bırakıp genişletme ile depoyu öne çıkar. 25’e dokunma, bölgenin öğretmeni o.
- [ ] 31 bilerek hafif. Üç yıldız tek genişletmeyle geliyorsa ve oyuncu merkezi hiç denemiyorsa merkezin fiyatını değil, yerini gözden geçir.

## C · Sonsuz Ağ için bir öneri

- [ ] **Sakin hafta.** Sonsuz Ağ’da talep yalnız artıyor, bu yüzden hat taşımak hiç kazandırmıyor. Bir şehrin talebinin bir haftalığına düşeceğini önceden duyuran seyrek bir hafta, kampanyada öğrenilen taşıma ve depo kararlarını oraya getirir. Önce yerel deney. Yalnız yeni harita sürümünde, eski koşular ve tekrarları aynı kuralla sürmeli. Kampanya vapurunu taşıma. Ortak rekor ve 150 turluk eşik korunur. Yayın için kullanıcı kararı gerekir.
- [ ] 17. hafta adayı `tmp/Griduza-1.2-hafta.html` hâlâ karar bekliyor. İkisini aynı anda deneme.

## D · Korunacaklar

- [ ] Ham JS payı 10.492 bayt. Yeni özellikten önce ölç, Three.js’ten daha fazla çizim özelliği kesme. `vite.config.js` dönüşümü sürüme duyarlı.
- [ ] Final toplamı kayda yazılmaz, `campaignTour` her seferinde hesaplar. Yeni bir “bitirme ödülü” ekleme.
- [ ] `save.overtaken` kendi okuduğu kaydı yok sayar. İki sekme davranışını değiştirirken `save.test.js` içindeki son testi koru.
- [ ] Yeni bağımlılık, APK, tren sistemi veya büyük altyapı yok. AGENTS.md ve CLAUDE.md yerel değişiklikleri, özel belgeler ve geçici dosyalar Git dışında kalır.
