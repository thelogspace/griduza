# Griduza · Codex’e devir · 1.3.10 sonrası

Önce [güncel devir](README_AI.md) ve `git status -sb`. Canlı 1.3.10, 24 bölüm. 17–24 paketi tamamlandı, bölüm tablosu devirde. Bu liste kalan işler ve sıradaki paket için veridir.

## A · Önce gözlem

- [ ] 17’yi hiç görmemiş bir oyuncuya oynat ve tek soruyu sor: “İlk sürekli bağlantıyı hangi şehre ayırdın, bir sonraki seferde ne oldu?” Yanıt “bilmiyorum” ise sorun haritada değil, levhada veya kayıp metninde aranmalı.
- [ ] 21, 22 ve 24’te oyuncu hatta dokunup genişletmeyi kendiliğinden buluyor mu? Bölüm metni söylüyor, ayrı öğretici yok.
- [ ] 23’ün ucuz ağı 1 puan payla geçiyor. Oyuncular burada sık takılırsa eşik yerine limanın ilk dalgasını yumuşat.
- [ ] Gerçek telefonda 18 ve 24. Yalnız HTML.

## B · Karar bekleyenler

- [ ] Yıldız sınırları 11–24 oyuncu gözlemiyle ayarlanabilir. 02–08 kullanıcı onayı ister.
- [ ] Sonsuz Ağ 17. hafta yerel deneyi hâlâ yerelde. Vapur kuralı Sonsuz Ağ’a girmedi.

## C · Dördüncü bölge için veri (25–32)

- [ ] Hazır parçalar: `ferry` (tarifeli geçiş), `wide` (genişletme), `peaks: "snow"`, `water`, tek hücrelik geçit, ortasından hazır hat, zamanlı ve aşamalı bölüm. Yeni harita yalnız JSON ve `src/levels.js` sırası ister. Bölüm numarasına bağlı kod yok.
- [ ] Ham JS payı 27.012 bayt. 17–24’ün sekiz haritası ve çizimi yaklaşık 17 KB tuttu.
- [ ] Yeni mekanizma şart değil. Önce eldekilerin denenmemiş birleşimleri: vapur ve geniş hat aynı kaynakta, iki geçit ve tek liman, geri dönen yük. Tren için hâlâ oyuncu kanıtı yok.
- [ ] Bir haritayı kabul etmeden önce ölç: önceki bölümün ağı aynen yetmesin, geç hazırlık erken hazırlıktan kötü olsun, en az iki farklı ağ bitirsin.
