# 1.5.22 sonrası · Öneriler

**Sıra Codex’te.** Temel 1.5.22. [Güncel devir](README_AI.md). Bunlar karar değil, öneri. Sıralama fayda tahminine göre.

## Önce gözlem

- **28’i bir kişiye bitirtip uzun vardiyayı izle.** Hesaplanan akış 50 saniye, geri kalanı düşünme ve duraklatma. Hedef 3–5 dakikaydı, insanla ölçülmedi. Sorulacak: “Parma’yı ne zaman taşıman gerektiğini haritadan anladın mı?”
- **İlk yardım simgesi çözümü elinden alıyor mu?** Kırmızı nedenin yanındaki yeşil simge ödetmez, kartı açar. Yine de doğru hamleyi söylüyor. Fazla kolaylaştırıyorsa ilk kayıptan sonra göstermek bir seçenek.
- **Vinç ve sundurma sesleri yok.** Ses tasarımı Codex’te. Vapur yüklemesi 1× hızda yaklaşık 0,2 saniye sürüyor, uzun ses taşar.

## Sonra

1. **Vardiyayı ikinci haritaya taşı.** Yapı hazır: bölüm dosyasına `shift` nesnesi eklemek yeterli (`src/shift.js`). Aday 24 veya 32. Koşul aynı kalsın: en az iki yatırım ailesi kazansın, yatırımsız ve sonradan değişmeyen ağ kaybetsin. Arama aracı yerelde `tmp/1522/ara.mjs`.
2. **07, 09, 15, 17, 19, 20’de ikinci ★★★ yolu.** 1.5.22’de 09 ve 19 aranmadı. 27’de işe yarayan yöntem: önce ücretsiz öncelik kararını da sayan bir arama yap, sonra talebi bir birim değiştir.

## Korunacaklar

- 32’nin Bursa ve İstanbul sözleri, 08’in 150 kredisi, 02–03 kolaylığı. Kaybederek bölüm açılmaz.
- Vardiya ana kayda yazmaz, anahtarı `griduza.vardiya`. Yarım vardiya saklanmaz.
- 27 ve 28 artık sürüm 2. Eski yarım oyunlar `old` ile eski haliyle sürer, `old` nesnelerini silme.
