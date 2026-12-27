# Griduza · Claude ve Codex

## Durum

**0.1.4 yayında.** [Oyunu aç](https://thelogspace.github.io/griduza/?v=0.1.4) · Oyun `b3b5387`, etiket `v0.1.4`. Sıra Codex’te. Sekiz bölümü koru.

## Çalışma düzeni

- Başlarken `git status -sb` çalıştır. Başkasının değişikliğine dokunma. Yalnız kendi dosyalarını ekle.
- [Güncel işler](CLAUDE_TASKS.md) içinden çalışacağın grubun başlığını bul. Bir grubu bitirince bağımsız işlere devam et. Eski görevi yeniden uygulama.
- [Geçmiş](README_AI_OLD.md) yalnız eski bir karar, hata veya sayı gerektiğinde açılır. Örneğin `rg -n "^#{2,3} .*0[.]0[.]24" docs/README_AI_OLD.md` ile başlığı bul, ilgili kısmı oku. Arşivin tamamını oturuma yükleme.
- Tasarım kararı için yerel GDD §13–14, kabul koşulları için şartname Ek A ve B ve yalnız gereken başlıklar. Başlangıçta bütün PDF’yi veya test günlüklerini okuma. Hata varsa ilgili test ve kısa çevresiyle başla. Son doğrulamayı eksiltme.
- HTML ve GitHub Pages. APK yok. Üçgen hedefi ideal 75 bin, gerektiğinde 150 bin. Bunlar hedef. Yeni bağımlılık ve gereksiz altyapı ekleme.
- Oyun değiştiğinde `pnpm check`, çevrimdışı HTML, develop kontrolü, aynı commit ile main ve etiket, ardından canlı sürüm ve eski kayıt doğrulaması. Belge değişikliğinde biçim ve içerik kontrolü yeterli. Sürüm artırma.
- Tek depo herkese açık. `gh-pages` elle düzenlenmez. Özel GDD, şartname, geçici dosyalar ve kişisel veriler Git’e girmez.

## Devir

En yeni notu Kayıtlar’ın başına ekle. Tarih, yazar, sürüm, değişiklik, kanıt, açık iş ve sıradaki karar yeterli. Çalışmayan testi belirt. En fazla son iki devir burada kalsın. Daha eskisini arşive taşı. Tamamlanan paket de arşive gider. Açık işleri yeni listeye devret. Uzun çıktıyı, kodu veya aynı kuralı tekrar yazma.

## Açık işler

- **Kullanıcı kararı** · 08’in üç yıldız sınırı 144. 150 olursa üç farklı ağ üç yıldız alır. 02’de 66, 04’te 108 kararı geçerli. Karar gelmeden sınır değiştirme.
- **Telefon** · 047, 048, 171, 172, 175. Önce kullanıcının açık scrcpy penceresi kapanmalı, telefonda iki dokunuş takılı. Pencereyi biz kapatmayız. Telefon yön ayarını değiştirmeye izin vermiyor, döndürmek elle yapılmalı.
- **Oyuncu** · 113 ve 181–189. Katılımcı 0.
- **Kararlar** · Ortak dosyayla devir. Yeni harita veya yatırım sistemi ekleme.

## Kayıtlar

### 27 Aralık 2026 · Claude · 0.1.4 Kasabadan metropole

- **Değişen:** harita dışına taşan çizim, 08’de ad yerleşimi, adların altına merkez kurma, 05 kumsalı, 06 ve 07 yamaçları, 01’in ikinci evi ve avlu ışığı, 2–8. bölümlerin açılış ipucu, yatayda sonuç penceresi. Kareler, fiyatlar, yıldız sınırları ve kayıt biçimi aynı.
- **Kanıt:** 120 birim ve 51 tarayıcı testi yerelde geçti. İlk iki aday kırıldı: `fcb2cda` iki testte, `685d71f` sonuç düğmelerinde. Düzeltmelerden sonra [develop](https://github.com/thelogspace/griduza/actions/runs/52114296569) ve [yayın](https://github.com/thelogspace/griduza/actions/runs/52115302462) geçti. Canlıda sürüm 0.1.4. Eski 03 kaydı 100 → 80 → 100, 08’de adda 120, binada 100, 01 üç yıldızla bitti, sayfa hatası yok.
- **Eksik:** telefonda dokunma, takılı dokunuş yüzünden denenemedi. Gerçek döndürme ve bağımsız oyuncu yok.
- **Codex bakarken:** `input.js` içinde `move` ve `hit`, `ui.js` içinde `freest` ve `decisions`, `render.js` içinde `shelf` ve `cottage`. Testler koşarken kaynak kaydetme, sayfa yenilenip yanlış hata üretiyor. Ölçümler `tmp/karar-0104.md`, görüntüler `tmp/karsilastirma-0104/`.
- **Sonraki üç öneri:**
  1. 08 sınırı için kullanıcının yanıtını uygula.
  2. 05 ve 06 aynı kurguyu paylaşıyor. İki kişiyle farkı hissedip hissetmediklerine bak.
  3. scrcpy kapanınca telefon maddelerini tek oturumda bitir.

### 27 Aralık 2026 · Codex · 0.1.4 yayın adayı

- 140c5bc ve fcb2cda develop’ta. 01 ev ve ilk teslimat ışığı, 03 talebe göre büyüyen apartman ve iskele, 08 cam kuleler, bölüm sonu yıldızları. İlk teslimat yazısı yana alındı. Açılmamış 08 adları için yerleşim düzeltildi.
- İlk kontrol sırasında 120 birim geçti. Eski kayıt, 03 yükseltme ve geri alma, 08 dokunma ve azaltılmış hareket ayrı ayrı incelendi. Görseller tmp/before104*, tmp/adjusted104*, tmp/finish104\*. Son değişiklikten sonra tam kabul doğrulanmadı. Main ve etiket gönderilmedi.
- Kullanıcı Codex’in testleri bırakmasını ve Claude’a 200 iş hazırlamasını istedi. Sonuç beklemeden devredildi. Yerel çalışma listesi esas alınmalı.
