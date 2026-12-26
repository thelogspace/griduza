# Griduza proje haritası

```mermaid
flowchart LR
  I[input.js] --> M[main.js]
  U[ui.js] --> M
  M --> G[game.js]
  C[config.js] --> G
  L[levels/intro.json] --> M
  G --> S[Oyun durumu]
  S --> U
  S --> R[render.js]
  R --> T[Three.js WebGL2]
```

- `src/main.js` tarayıcı yaşam döngüsünü, zamanı ve komutları yönetir.
- `src/game.js` tek oyun durumu üzerinde çalışır. DOM ve Three.js bağımlılığı yoktur. Ekonomi `src/config.js`, ilk senaryo `src/levels/intro.json` içindedir.
- `src/input.js` işaretçi hareketlerini işler. `src/render.js` kamera, hücre seçimi ve çizimden sorumludur. `src/ui.js` ve `src/style.css` bilgi alanlarını ve pencereleri yönetir.
- `assets/branding` vektörler, `backup/branding` özgün PNG dosyaları içindir. Marka dosyalarının yalnızca yazı logosu ve amblem sürüme girer.
- `src/guide.js` sıradaki eylemi seçer. `src/save.js` kayıt sürümünü, veriyi ve yedeği denetler. `scripts/offline.js` tek HTML üretir.
- `tests/unit` kuralları, `tests/e2e` tarayıcıyı sınar. `scripts/budget.js` üretim boyutunu denetler.
- LogSpace Skills sürümü ve kaynak dizinleri `.logspace` altındadır. Ana şartname gereği kökte Vanilla JS kullanıldı. Flutter kabuğu W3 kapsamındadır.

İlk açılış → İlk Hat → Bağla → Darboğaz → Genişlet → Sonuç → Tekrar oyna. Oyun sırasında dış servis, reklam ve hesap bağlantısı yoktur.

- `src/feedback.js` dokunma ve teslimat efektlerini sahne süresiyle oynatır. Duraklatma sırasında kısa efektler tamamlanır. Simülasyon durumuna yazmaz.
- `src/about.js` şirket verisini `.logspace/brand.json` üzerinden, sürümü `package.json` üzerinden alır. `src/releases.json` sürüm notlarını içerir. `scripts/version.js` sürüm geçişini hesaplar.
