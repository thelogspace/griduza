import { element } from "./dom.js";
import { version } from "../package.json";
import brand from "../.logspace/brand.json";
import releases from "./releases.json";

export { version };
export const versionLabel = "v" + version;
// One aim first. The rest opens under a question of its own.
const helpTopics = {
  "Ne yapmam gerekiyor?":
    "Fabrikalar paket üretir, şehirler paket ister. Aralarına hat çiz, paketler şehirlere gitsin.",
  "Bölüm nasıl biter?":
    "Hedef en üstte yazar. “40 paket teslim et” diyorsa o kadar paket ulaştır. “%95 teslimat” diyorsa şehirlerin istediği her 100 paketten en az 95’i yerine ulaşmalı.",
  "Aşama nedir?":
    "Bölümler birkaç aşamadan oluşur. Her aşamada şehirlerin istediği paket değişir. Süreli bölümde yeni aşama başlayınca oyun durur. Ağını düzelt, sonra Başlat’a dokun.",
  "Hat nasıl çizilir?":
    "Önce fabrikaya, sonra şehre dokun. Kartta fiyatı ve hangi şehrin kaç paket daha alacağını görürsün, Hat kur’a basınca kurulur. Daha hızlısı: parmağını fabrikadan şehre sürükle, bırakınca hat kurulur. Beğenmezsen Geri al’a dokun.",
  "Kurduğum hattın yolunu nasıl değiştiririm?":
    "Hatta dokun, Yolu değiştir’i seç, sonra geçmesini istediğin kareye dokun. Yalnız yeni kareleri ödersin, bıraktığın karelerin dörtte üçü geri gelir. Oyun dururken Geri al, son değişikliklerini sırayla geri alır.",
  "Merkez ne işe yarar?":
    "Paketleri toplar, en fazla iki hatla dağıtır. Yükseltince her tur iki kat paket gönderir.",
  "Depo ne işe yarar?":
    "Fazla paketi saklar. Şehir daha çok isteyince saklanan paketler yola çıkar. Kurulu bir hattın üstüne, yoğunluk gelmeden kur.",
  "Kavşak, terminal ve araştırma merkezi ne yapar?":
    "Kavşak kurulu bir yoldan dal çıkarır, dallar yolun taşıdığı paketi paylaşır. Terminal, şehrin kendine yetenden fazla paketini başka şehre yollar. Araştırma merkezi yol ayrımlarında paketi önce eksiği çok olan şehre gönderir ya da depoları dalgaya hazırlar: her depo iki kat saklar.",
  "Etiketlerdeki renk ve sayılar ne demek?":
    "Kırmızı: şehir eksik paket alıyor. “2/4” dört paket istedi, ikisi geldi demek. Sarı: yakında değişecek. “1→2” şimdi 1, sonra 2 paket demek. Nedenini görmek için etikete dokun.",
  "Yıldız nasıl kazanılır?":
    "Ne kadar az kredi harcarsan o kadar çok yıldız alırsın.",
  "Tur nedir?":
    "Oyunun en kısa adımı. Her turda fabrika üretir, hatlar taşır, şehir paketini alır. Saniyede 5 tur geçer.",
  "Sonsuz Ağ’da ne farklı?":
    "Fabrika ile şehrin rengi aynı olmalı. Hatları genişletebilir, boş karelere merkez kurabilirsin. Bir şehir çok uzun beklerse oyun biter.",
};
export function helpContent({ why, tip } = {}) {
  const body = element("div");
  body.className = "about";
  if (why) body.append(element("p", why, "story"));
  body.append(
    element(
      "p",
      tip ?? "Fabrikadan şehre hat çiz, paketleri ulaştır, az kredi harca.",
    ),
  );
  for (const [question, answer] of Object.entries(helpTopics)) {
    const topic = element("details");
    // Only one answer is open at a time.
    topic.name = "help";
    topic.append(element("summary", question), element("p", answer));
    body.append(topic);
  }
  return body;
}
// Small line drawings of the three buildings, in the colours of the board.
const shapes = {
  P: '<path fill="#ffc321" d="M5 42V23l11-8v8l11-8v8l11-8 5 8v19z"/><path fill="#c46315" d="M9 17V5h6v8zM19 14V8h5v5z"/><path fill="#142a4b" d="M20 42V31h9v11z"/>',
  H: '<path fill="#ffb700" d="M11 7h11v13H11zM26 7h11v13H26zM18 1h12v9H18z"/><path fill="#00cfba" d="M5 22h38v20H5z"/><path fill="#fff" d="M3 18h42v6H3z"/><path fill="#142a4b" d="M17 42V30h14v12z"/>',
  C: '<path fill="#fff6e9" d="M8 12h15v30H8zM26 22h14v20H26z"/><path fill="#91d922" d="M6 7h19v6H6zM24 18h18v6H24z"/><path fill="#205479" d="M12 17h7v5h-7zM12 27h7v5h-7zM30 28h6v5h-6z"/><path fill="#5ea40c" d="M4 41h40v4H4z"/>',
};
export const shape = (type) =>
  '<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#142a4b" stroke-width="2" stroke-linejoin="round">' +
  shapes[type] +
  "</g></svg>";
export function aboutContent() {
  const body = element("div");
  body.className = "about";
  const icon = element("img");
  icon.src = document.querySelector('link[rel="icon"]').href;
  icon.alt = "";
  icon.width = 80;
  icon.height = 80;
  body.append(
    icon,
    element("h3", "Griduza · " + version),
    element("p", "Hat çiz, paketleri şehirlere ulaştır, az kredi harca."),
  );
  const links = element("div");
  for (const [label, url] of [
    [brand.domain, brand.website],
    [
      "E-posta",
      "mailto:" +
        brand.email +
        "?subject=" +
        encodeURIComponent("Griduza " + version),
    ],
    ["YouTube", brand.youtube],
    ["Instagram", brand.instagram],
  ]) {
    const a = element("a", label);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    links.append(a);
  }
  body.append(links, element("small", "© 2026 " + brand.company));
  for (const [title, copy] of [
    [
      "Gizlilik · Taslak",
      "Kayıtlar ve ayarlar bu tarayıcıda tutulur. Site verilerini temizlersen ilerlemen silinir. Oyun hesap açmanı istemez. Web sürümü GitHub Pages üzerinde barındırılır.",
    ],
    [
      "Kullanım koşulları · Taslak",
      "Bu sürüm test amaçlıdır. Oyun ve kayıt biçimi geliştirme sırasında değişebilir.",
    ],
    [
      "Açık kaynak lisansları",
      "Three.js · MIT\nNunito · SIL Open Font License 1.1",
    ],
  ]) {
    const details = element("details");
    details.append(element("summary", title), element("p", copy));
    body.append(details);
  }
  return body;
}
export function releaseContent() {
  const body = element("div");
  body.className = "releases";
  for (const release of releases.slice(0, 5)) {
    const row = element("article"),
      heading = element("h3", release.title);
    heading.prepend(element("span", release.version));
    const list = element("ul");
    for (const text of release.items) list.append(element("li", text));
    row.append(heading, list);
    body.append(row);
  }
  return body;
}
