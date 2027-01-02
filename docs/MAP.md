# Griduza proje haritası

```mermaid
flowchart LR
  I[input.js] --> M[main.js]
  U[ui.js] --> M
  M --> G[game.js]
  C[config.js] --> G
  L[levels/*.json] --> K[levels.js]
  K --> V[save.js]
  V --> M
  G --> S[Oyun durumu]
  S --> U
  S --> R[render.js]
  R --> T[Three.js WebGL2]
```

- `src/main.js` tarayıcı yaşam döngüsünü, zamanı ve komutları yönetir. `play()` tek bir oyunu kurar ve onu kapatan işlevi döndürür. `travel()` açık oyunu kaydedip kapatır, yenisini aynı sayfada açar. Tuval, çizici ve ses sayfa boyunca tektir, dinleyiciler her oyunla birlikte kapanır.
- `src/game.js` tek oyun durumu üzerinde çalışır. DOM ve Three.js bağımlılığı yoktur. Ekonomi `src/config.js`, senaryolar `src/levels/*.json` içindedir. Kavşaklar binalardan ayrı, `s.joints` içinde durur, paket tutmaz ve paket aynı tur içinden geçer. Terminal bir şehrin `relay` işaretidir, araştırma merkezi `lab` kimlikli tek binadır. `mode` ya `need` (önce en çok eksiği olan şehre) ya `wave` olur (`shelve` her depoyu iki kat yapar). Haritadaki `joints`, `store`, `relay` ve `lab` o yapının hangi aşamada açıldığını söyler, `opened` okur. Senaryo `edges` alanıyla hazır hatlarla başlayabilir, `hubs` alanıyla oyuncuya merkez kurma hakkı verebilir. Sonsuz Ağ haritasını `src/endless.js` üretir. `src/levels.js` oynama sırasını belirler. Bir seviye bitince sıradaki açılır.
- `src/input.js` işaretçi hareketlerini işler. `src/render.js` kamera, hücre seçimi ve çizimden sorumludur. `src/ui.js` ve `src/style.css` bilgi alanlarını ve pencereleri yönetir. `src/inspection.js` şehir, merkez ve hat panellerini, yükseltme tekliflerini ve rota karşılaştırmalarını yönetir. Harita işaretleriyle ortak durum her oyun için `createUI` içinde oluşturulur.
- `assets/branding` vektörler, `backup/branding` özgün PNG dosyaları içindir. Marka dosyalarının yalnızca yazı logosu ve amblem sürüme girer.
- `src/guide.js` ağın durumunu analiz eder. `src/menu.js` ana ekranı, bölüm seçimini ve ayarları yönetir. `src/hints.js` anlık ipucunu seçer. `src/review.js` bölüm sonucunu değerlendirir. Ek hedefler oradaki `ways` tablosundadır, `nextGoal` sıradaki farklı çözümü bulur. Görülmemiş sonucu `src/menu.js` içindeki `unseen` tanır. `src/dom.js` ortak arayüz öğelerini oluşturur. `src/save.js` kayıt sürümünü, veriyi ve yedeği denetler. Bütün kayıt adları `src/storage.js` içindedir (`griduza.2.*`). 1.5.24 öncesinin kayıtları ilk açılışta bir kez silinir (`renew`), ana ekran bunu bir kez söyler. Bu adları sürümle değiştirme. Tüm seviyeler ve Üç Mevsim aynı biçimde, `levels` altında durur. Açılan kayıt gerçek kurallarla yeniden denetlenir. Seviye değişince `active` yazılır, eski kayıt kapanır ve sayfa yenilenmeden yeni seviye açılır. Sayfa yalnız verileri sıfırlarken veya başka sekme aynı kaydı değiştirdiğinde yenilenir. `scripts/offline.js` tek HTML üretir.
- `tests/unit` kuralları, `tests/e2e` tarayıcıyı sınar. `scripts/budget.js` üretim boyutunu denetler.
- `src/timed.js` zamanlı bölümün kartlarını, ipuçlarını ve bir yatırımın bölüm sonuna etkisini, `src/loss.js` kaybın nedenini, `src/crates.js` on kasayı, yol çubuğunu, sorun simgelerini ve öncelik işaretini, `src/period.js` kaybedilen dönemin başlangıç kopyalarını, deneme sonucunu ve en değerli hamleyi (`bestMove`), `src/parcels.js` hattaki paketlerin çıkışını, şeridini, tablayı ve perdeyi, `src/ferry.js` vapur tarifesinin metinlerini, iskele, köprü ve vapur çizimini (kuralın kendisi `src/game.js` içindeki `sails` ve `capOf`), `src/journey.js` kampanya listesini ve finaldeki toplamı, `src/seasons.js` ile `src/region.js` ayrı kayıtlı Üç Mevsim’i (`#mevsim`), `src/maps.js` Sonsuz Ağ haritalarını ve önceki oyunla kıyaslamayı, `src/results.js` sonuç ekranlarını yönetir. Dağıtım tek HTML ve GitHub Pages üzerinden yapılır.

Ana ekran (`src/menu.js` içinde `home`) → Oyna veya Devam et → Bağla → Sıkışma → Genişlet → Sonuç → Sonraki seviye veya tekrar oyna. Ana ekrandan Bölümler, Diğer modlar ve Ayarlar açılır. Hakkında ve sürüm notları Ayarlar içindedir. Oyun sırasında dış servis, reklam ve hesap bağlantısı yoktur.

- `src/short.js` haritaların derlemedeki kısa yazımıdır (bir aşama tek satır: tur, üretim, istek, ad), `vite.config.js` yazar, `src/levels.js` açar. Hikâye bölümün yanında durur: `why` açılış, `news` işaret, `decision` soru, `turn` aşama numarasıyla dönüm cümlesi, `end` sonuç. Seçilen yolu `src/review.js` içindeki `chosen` ağdan okur. 1.5.24’ten sonra bir harita değişirse yeni kayıtların yarım oyununu koruyacak yolu o sürümde ekle. `news` ilk hattan önce haritadaki tek işareti, `serves` bir fabrikanın hangi şehre gittiğini yazdırır.
- `src/calm.js` Sakin Hafta’yı anlatır: hangi şehir, hangi hat boşta, geri kurma bedeli. Haftayı `src/endless.js` seçer. 30. haftadan sonrasını `lengthen` tohumdan üretir, kayda yazılmaz.
- Haritadaki `gate` bir kez ödenip açılan geçidi (`cells`, `price`), `passes` hat geçince yanan direkleri verir. Kural `src/game.js` içindeki `shut`, `opens` ve `gated`. `s.gate` kayda yazılır. `s.trial.free` serbest denemedir, hiç bitmez. Bölüm sonunu bekleyen döngü yazma, `playOut` kullan.
- `src/feedback.js` dokunma ve teslimat efektlerini sahne süresiyle oynatır. Duraklatma sırasında kısa efektler tamamlanır. Simülasyon durumuna yazmaz.
- `src/sound.js` çevre ve etkileşim seslerini Web Audio ile üretir. Bölüm geçişinde ses bağlamı korunur, eski bölümün sesleri ayrılır. Sekme gizlenince veya ses kapatılınca bağlam kapanır.
- `src/cities.js` şehir modellerini çizer. `src/levels/*.json` içindeki `architecture` varsayılan modeli, `landmarks` şehre özgü modeli, `place` bölge adını, `decision` ilk yönlendirmeyi ve `tip` isteğe bağlı ipucunu belirler. Bölüm sırası ve liste başlıkları `src/levels.js` içinde birlikte tanımlıdır. `land` zemin renklerini ve simgesini, `water` ilk kaç engelin su olduğunu, `peaks` dağ görünümünü verir. `peaks: "snow"` karlı ve gri çizer. `ferry` vapur hücrelerini, sefer aralığını ve yükünü, `wide` hat genişletme iznini verir. Yeni bölümü ilgili gruba ekle ve çözümünü bölüm testlerinde doğrula.
- `src/about.js` şirket verisini `.logspace/brand.json` üzerinden, sürümü `package.json` üzerinden alır. `src/releases.json` sürüm notlarını içerir. `scripts/version.js` sürüm geçişini hesaplar.

- `public/` ana ekran simgelerini ve `manifest.webmanifest` dosyasını içerir. Logonun altındaki yazı `package.json` sürümüdür.
- `docs/README_AI.md` güncel devirdir. `docs/CLAUDE_TASKS.md` etkin görevleri, `docs/README_AI_OLD.md` gerektiğinde aranacak geçmişi içerir. `.github/workflows/pages.yml` oyunu bu depodan yayınlamak için hazırdır.
