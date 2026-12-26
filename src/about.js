import { version } from "../package.json";
import brand from "../.logspace/brand.json";
import releases from "./releases.json";

export { version };
export const versionLabel = "v" + version;
function element(tag, text) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  return el;
}
export const helpText =
  "Sarı üreticiden turkuaz merkeze, oradan yeşil şehre hat kur.\n\nBaşlangıca ve hedefe dokun, bedeli kontrol edip Hat kur’a bas. İstersen sürükle.\n\nBaşlat’a dokun. Şehirler büyüdükçe yeni hat kur veya merkezi yükselt. Kırmızı etiket sorunun nerede olduğunu gösterir.\n\nSonsuz Ağ’da renkler eşleşmeli. Bir hatta dokunup genişletebilir, boş kareye merkez kurabilirsin. Bir şehir çok beklerse oyun biter.\n\nDaha az kredi harcayarak daha çok yıldız kazan.";
export function welcomeContent() {
  const body = element("div"),
    flow = element("div");
  flow.className = "flow";
  for (const name of ["Üretici", "Merkez", "Şehir"])
    flow.append(element("span", name));
  body.append(
    flow,
    "Üretici küp yapar, şehirler küp ister. Aralarına hat kur ve küpleri şehirlere ulaştır.\n\nNe kadar az kredi harcarsan o kadar çok yıldız kazanırsın.",
  );
  return body;
}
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
    element(
      "p",
      "Hatlarını kur, şehirleri besle ve en az krediyle en verimli ağı oluştur.",
    ),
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
  for (const release of releases) {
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
