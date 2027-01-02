import { element } from "./dom.js";
import { rules } from "./config.js";
import { counted, weeks } from "./endless.js";
import { silhouette } from "./journey.js";
import { levels } from "./levels.js";
import { broken, crates, paid, starLimit, sums } from "./game.js";
import { shape } from "./about.js";
import { chosen, gain, longWay, mastery, spending } from "./review.js";
import { vow, vowLine } from "./vow.js";
import { lossCause, lossReason, nodeName } from "./guide.js";

// Each number carries its unit or its span, so it needs no second line below.
export function figures(items) {
  const row = element("dl", "", "figures");
  for (const [label, value, unit] of items) {
    const cell = element("div"),
      title = element("dt", label);
    if (unit) title.append(element("small", unit));
    cell.append(title, element("dd", value.toLocaleString("tr-TR")));
    row.append(cell);
  }
  return row;
}

// Keep the first visit about the route. A replay adds one target to beat.
// A result that cannot be stored is never announced as a record.
function news({ record, closed, less }) {
  if (closed)
    return [element("div", "Kayıt kapalı, bu sonuç saklanmayacak.", "unsaved")];
  const text =
    "Yeni rekor!" + (less > 0 ? " " + less + " kredi daha az harcadın." : "");
  return record ? [element("div", text, "record")] : [];
}

// The last map shows its three cities around the same small hub the first map began with.
// A city has its lights on when its packages came.
const roofs = {
  c1: '<path fill="#fff6e9" d="M14 40V26h40v14z"/><path fill="#00b8a5" d="M20 26a14 12 0 0 1 28 0z"/><path fill="#fff6e9" d="M8 40V12l3-7 3 7v28zM54 40V12l3-7 3 7v28z"/>',
  c2: '<path fill="#7ccf6a" d="M0 40L24 6l14 18 8-9 20 25z"/><path fill="#fff" d="M24 6l6 8-6 4-6-3z"/><path fill="#fff6e9" d="M16 40V27h16v13zM36 40V31h14v9z"/><path fill="#ef6a4c" d="M14 28l10-7 10 7zM34 32l9-6 9 6z"/>',
  c3: '<path fill="#fff6e9" d="M6 40V25h22v15z"/><path fill="#ef6a4c" d="M4 26l13-8 13 8z"/><path fill="#ffb700" d="M44 40V8h4v6h16v4H48v22z"/><path fill="#205479" d="M34 40l3-8h22l-4 8z"/>',
};
function panorama(s) {
  const all = sums(s),
    spots = { c3: [6, 30], c1: [118, 4], c2: [228, 30] },
    city = ([id, [x, y]]) => {
      const { got, need } = all[id],
        on = got >= 0.9 * need;
      return `<path stroke="#142a4b" stroke-width="5" stroke-linecap="round" d="M150 84L${x + 33} ${y + 44}"/><g transform="translate(${x} ${y})" opacity="${on ? 1 : 0.5}">${roofs[id]}${on ? '<path fill="#ffdb46" d="M20 33h4v4h-4zM40 33h4v4h-4z"/>' : ""}<text x="33" y="55" stroke="#d6f3fb" stroke-width="4" paint-order="stroke">${nodeName(s, id)}</text></g>`;
    };
  return `<svg class="cities" viewBox="0 0 300 112" role="img" aria-label="Üç şehir aynı ağda"><g font-size="13" text-anchor="middle" fill="#142a4b">${Object.entries(spots).map(city).join("")}</g>${shape("H").replace("<svg", '<svg x="128" y="66" width="44" height="44"')}</svg>`;
}

export function levelResult(s, stars, outcome) {
  const result = document.createDocumentFragment();
  const rating = element("div", "", "rating");
  rating.setAttribute("role", "img");
  rating.setAttribute("aria-label", stars + " yıldız kazandın");
  for (let i = 0; i < 3; i++)
    // Only a star that was not there before comes in by itself.
    rating.append(
      element(
        "span",
        "★",
        i >= stars ? "empty" : i < outcome.had ? "earned" : "earned new",
      ),
    );
  result.append(
    rating,
    ...news(outcome),
    figures([
      ["Paket", s.total, "adet"],
      s.level.timed
        ? ["Kalan kasa", crates - broken(s) + "/" + crates, "kırılmadan"]
        : ["Teslimat", "%" + Math.floor(100 * s.ratio), "son 10 tur"],
      ["Harcama", paid(s), "kredi"],
    ]),
  );
  const own = vow(s);
  if (own) {
    const line = vowLine(own),
      btn = element("button", own.other.to + " söz ver");
    btn.onclick = () => outcome.swear(own.other.id);
    line.append(btn);
    result.append(line);
  }
  // Another region that this win has opened: its first map, and the way there.
  if (outcome.gate) {
    const { id, go } = outcome.gate,
      level = levels.find((l) => l.id === id),
      btn = element("button", null, "opened");
    btn.innerHTML = silhouette(level);
    btn.append(
      element(
        "span",
        outcome.opens
          .map((k) => levels.find((l) => l.id === k)?.name ?? "Sonsuz Ağ")
          .join(" ve ") + " açıldı",
      ),
    );
    btn.onclick = go;
    result.append(btn);
  }
  // At the very end the eight stops come first, elsewhere the numbers do.
  const way = outcome.tour && outcome.tour();
  if (way) {
    if (way.matches(".whole")) rating.after(way);
    else result.append(way);
  }
  if (s.levelId === "grand-network")
    rating.insertAdjacentHTML("afterend", panorama(s));
  // What it was about and the way this player chose for it, beside the network itself.
  const told = element(
    "div",
    [gain(s), chosen(s)].filter(Boolean).join("\n"),
    "goal",
  );
  if ((way && way.matches(".whole")) || s.levelId === "grand-network")
    result.append(told);
  else {
    const net = element("div", null, "net");
    net.innerHTML = silhouette(s.level, s);
    net.append(told);
    rating.after(net);
  }
  if (stars < 3) {
    const gap = paid(s) - starLimit(s.level, stars + 1);
    result.append(
      element(
        "div",
        "★".repeat(stars + 1) + " için " + gap + " kredi daha az harca.",
        "goal",
      ),
    );
  }
  const details = element("details");
  details.append(element("summary", "Ayrıntılar"));
  if (outcome.move) result.append(element("div", outcome.move, "goal move"));
  const challenge = mastery(s);
  if (challenge) {
    const note = element(
      "div",
      challenge.met
        ? (outcome.anew ? "✓ Bu kez farklı bir yol: " : "✓ Ek hedef · ") +
            challenge.success
        : "Ek hedef · " + challenge.goal,
      challenge.met ? "mastery met" : "mastery",
    );
    (!outcome.first && !own && (challenge.met || stars === 3)
      ? result
      : details
    ).append(note);
  }
  details.append(
    element(
      "div",
      [
        outcome.text,
        spending(s),
        outcome.last,
        stars < 3 && longWay(s),
        "Süre · " + Math.ceil(s.elapsed / 1000) + " sn",
      ]
        .filter(Boolean)
        .join("\n"),
    ),
  );
  result.append(details);
  return result;
}

const signed = (v) => (v > 0 ? "+" : v < 0 ? "−" : "±") + Math.abs(v);
// One line about the run before on this map. A tap opens the two totals and, from
// the third week on, how the difference went. The sign says ahead or behind.
export function comparison({ passed, week, now, was, gaps }) {
  if (passed)
    return element(
      "div",
      "Geçen denemen " + passed + ". haftada bitmişti, bu hafta onu geçtin.",
      "versus",
    );
  const box = element("details", "", "versus"),
    gap = now - was,
    text = (v) => v.toLocaleString("tr-TR");
  box.append(
    element(
      "summary",
      gap
        ? "Geçen denemenden " +
            text(Math.abs(gap)) +
            " paket " +
            (gap > 0 ? "öndesin." : "geridesin.")
        : "Geçen denemenle aynı sayıda paket.",
    ),
    element(
      "div",
      week + ". hafta sonu · Geçen " + text(was) + " · Bu kez " + text(now),
    ),
  );
  if (gaps.length > 2) {
    const top = Math.max(1, ...gaps.map(Math.abs)),
      x = (i) => 8 + (196 * i) / (gaps.length - 1),
      y = (v) => 26 - (20 * v) / top,
      line = gaps.map((v, i) => (i ? "L" : "M") + x(i) + " " + y(v)).join("");
    box.insertAdjacentHTML(
      "beforeend",
      `<svg viewBox="0 0 260 52" role="img" aria-label="Haftalara göre fark: ${gaps.map(signed).join(", ")}"><path d="M8 26H204" stroke="#a89f88" stroke-dasharray="3 4"/><path d="${line}" fill="none" stroke="#142a4b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="204" cy="${y(gap)}" r="4" fill="#142a4b"/><text x="214" y="${y(gap) + 5}">${signed(gap)}</text></svg>`,
    );
  }
  return box;
}

export function endlessResult(s, { best, closed, last, prev }, keep) {
  const result = document.createDocumentFragment(),
    now = counted(s),
    beyond = s.stage >= weeks,
    record = now.total > (best?.total ?? 0);
  result.append(
    ...news({ record, closed }),
    figures([
      ["Hafta", s.stage + 1],
      // The record is made in thirty weeks. What came after stands beside it.
      [beyond ? weeks + " hafta" : "Paket", now.total],
      ...(beyond ? [["Toplam", s.total]] : []),
      // Beside a new record the number it beat is the one worth reading.
      ...(best ? [[record ? "Önceki rekor" : "Rekor", best.total]] : []),
    ]),
  );
  if (prev)
    result.append(
      element(
        "div",
        "Bu haritada geçen sefer " +
          prev.week +
          ". hafta, " +
          prev.total.toLocaleString("tr-TR") +
          " paket.",
        "versus",
      ),
    );
  if (!closed && !s.lost) result.append(keep);
  // The board and the picture say why it ended. The words are for whoever wants them.
  const words = s.lost ? lossReason(s).split("\n") : [];
  if (last) words.push(last);
  if (words.length) {
    const details = element("details");
    details.append(
      element("summary", s.lost ? "Neden bitti?" : "Ayrıntılar"),
      ...words.map((text) => element("div", text)),
    );
    result.append(details);
  }
  return result;
}

// How a trial of the lost week went, next to the real loss. The cities are compared
// at the very turn of that loss, and not at all when the trial never got there.
export function trialResult(s, real) {
  const { at, id, got, wait } = s.trial,
    turns = s.stageTicks - at,
    name = nodeName(s, id),
    body = document.createDocumentFragment(),
    tell = (text, style) => body.append(element("div", text, style));
  if (got && real.got) {
    const more = (got[id] ?? 0) - (real.got[id] ?? 0);
    tell(
      "Asıl oyunun bittiği tura kadar " +
        name +
        (more
          ? " " + Math.abs(more) + " paket daha " + (more > 0 ? "fazla" : "az")
          : " aynı sayıda paket") +
        " aldı." +
        (s.lost
          ? ""
          : " Bekleme süresi %" +
            Math.floor((100 * wait) / rules.patience) +
            " dolmuştu."),
    );
  } else if (turns < 0)
    tell("Asıl oyunun bittiği tura gelmediği için paketler karşılaştırılmadı.");
  if (s.lost)
    tell(
      (s.lost === id
        ? "Yine " + name + " beklediği için durdu. "
        : "Bu kez " + nodeName(s, s.lost) + " beklediği için durdu. ") +
        lossCause(s),
      "goal",
    );
  tell("Gerçek sonucun ve rekorun değişmedi.", "aside");
  return {
    title:
      "Deneme · " +
      (!s.lost
        ? s.stage + 1 + ". haftayı tamamladın"
        : turns > 0
          ? turns + " tur daha dayandın"
          : turns
            ? -turns + " tur erken durdu"
            : "aynı turda durdu"),
    body,
  };
}
