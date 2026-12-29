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

- `src/main.js` tarayıcı yaşam döngüsünü, zamanı ve komutları yönetir.
- `src/game.js` tek oyun durumu üzerinde çalışır. DOM ve Three.js bağımlılığı yoktur. Ekonomi `src/config.js`, senaryolar `src/levels/*.json` içindedir. Senaryo `edges` alanıyla hazır hatlarla başlayabilir, `hubs` alanıyla oyuncuya merkez kurma hakkı verebilir. Sonsuz Ağ haritasını `src/endless.js` üretir. `src/levels.js` oynama sırasını belirler. Bir seviye bitince sıradaki açılır.
- `src/input.js` işaretçi hareketlerini işler. `src/render.js` kamera, hücre seçimi ve çizimden sorumludur. `src/ui.js` ve `src/style.css` bilgi alanlarını ve pencereleri yönetir.
- `assets/branding` vektörler, `backup/branding` özgün PNG dosyaları içindir. Marka dosyalarının yalnızca yazı logosu ve amblem sürüme girer.
- `src/guide.js` sıradaki eylemi seçer. `src/save.js` kayıt sürümünü, veriyi ve yedeği denetler. Tüm seviyeler tek kayıtta durur: İlk Hat eski sürümler ve Android kabuğu için kökte, diğerleri `levels` altındadır. Seviye değişince `active` yazılır ve sayfa yeniden yüklenir. `scripts/offline.js` tek HTML üretir.
- `tests/unit` kuralları, `tests/e2e` tarayıcıyı sınar. `scripts/budget.js` üretim boyutunu denetler.
- `src/journey.js` bölüm yolculuğunu, `src/maps.js` Sonsuz Ağ haritalarını ve önceki oyunla kıyaslamayı, `src/results.js` sonuç ekranlarını yönetir. Dağıtım tek HTML ve GitHub Pages üzerinden yapılır.

İlk açılış → İlk Hat → Bağla → Darboğaz → Genişlet → Sonuç → Sonraki seviye veya tekrar oyna. Oyun sırasında dış servis, reklam ve hesap bağlantısı yoktur.

- `src/feedback.js` dokunma ve teslimat efektlerini sahne süresiyle oynatır. Duraklatma sırasında kısa efektler tamamlanır. Simülasyon durumuna yazmaz.
- `src/about.js` şirket verisini `.logspace/brand.json` üzerinden, sürümü `package.json` üzerinden alır. `src/releases.json` sürüm notlarını içerir. `scripts/version.js` sürüm geçişini hesaplar.

- `public/` ana ekran simgelerini ve `manifest.webmanifest` dosyasını içerir. Logonun altındaki yazı `package.json` sürümüdür.
- `docs/README_AI.md` güncel devirdir. `docs/CLAUDE_TASKS.md` etkin görevleri, `docs/README_AI_OLD.md` gerektiğinde aranacak geçmişi içerir. `.github/workflows/pages.yml` oyunu bu depodan yayınlamak için hazırdır.
