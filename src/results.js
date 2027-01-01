import { element } from "./dom.js";
import { rules } from "./config.js";
import { counted, weeks } from "./endless.js";
import { silhouette } from "./journey.js";
import { levels } from "./levels.js";
import { broken, crates, paid, starLimit } from "./game.js";
import { gain, longWay, mastery, spending } from "./review.js";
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
  if (stars < 3) {
    const gap = paid(s) - starLimit(s.level, stars + 1);
    result.append(
      element(
        "div",
        (stars === 1 ? "İkinci" : "Üçüncü") +
          " yıldız için " +
          gap +
          " kredi daha az harca.",
        "goal",
      ),
    );
  }
  const details = element("details");
  details.append(element("summary", "Ayrıntılar"));
  // The first time through, a level of the first region says what it was about.
  const won = outcome.first && gain(s);
  if (won) result.append(element("div", won, "goal"));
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
    (!won && !own && (challenge.met || stars === 3) ? result : details).append(
      note,
    );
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
