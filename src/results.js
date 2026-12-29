import { rules } from "./config.js";
import { starLimit } from "./game.js";
import {
  gain,
  longWay,
  lossCause,
  lossReason,
  mastery,
  nodeName,
  spending,
} from "./guide.js";

function part(tag, text, style) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (style) el.className = style;
  return el;
}

// Each number carries its unit or its span, so it needs no second line below.
export function figures(items) {
  const row = part("dl", "", "figures");
  for (const [label, value, unit] of items) {
    const cell = document.createElement("div"),
      title = part("dt", label);
    if (unit) title.append(part("small", unit));
    cell.append(title, part("dd", value.toLocaleString("tr-TR")));
    row.append(cell);
  }
  return row;
}

// Keep the first visit about the route. A replay adds one target to beat.
export function briefing(s, best, number) {
  const body = document.createDocumentFragment();
  const region = [
    "Trakya",
    "Ege",
    "Akdeniz",
    "İç Anadolu",
    "Doğu Anadolu",
    "Karadeniz",
    "Marmara",
    "Avrupa",
  ][number - 1];
  body.append(
    part("div", region, "region"),
    part("div", s.level.brief, "brief"),
  );
  if (!best) {
    body.append(
      figures([
        ["Başlangıç", s.credits, "kredi"],
        ["İlk hedef", s.level.stages[0].target, "paket"],
        ["★★★", starLimit(s.level, 3), "kredi sınırı"],
      ]),
    );
    return body;
  }
  const { stars, spent } = best;
  const next = stars + 1;
  const record = figures([
    ["En iyi sonuç", "★".repeat(stars) + "☆".repeat(3 - stars)],
    ["Harcama", spent + " kredi"],
  ]);
  record.classList.add("personal");
  body.append(record);
  if (stars < 3) {
    const limit = starLimit(s.level, next);
    const goal = part("div", "", "target-cost");
    goal.append(
      part(
        "strong",
        (next === 2 ? "İkinci" : "Üçüncü") +
          " yıldız için en fazla " +
          limit +
          " kredi",
      ),
      part("span", "Bu kez " + (spent - limit) + " kredi daha az harca."),
    );
    body.append(goal);
  }
  const challenge = mastery(s);
  if (challenge) {
    const extra = part("div", "", "mastery");
    extra.append(part("strong", "İsteğe bağlı hedef"), challenge.goal);
    body.append(extra);
  }
  return body;
}

// A result that cannot be stored is never announced as a record.
function news({ record, closed, less }) {
  if (closed)
    return [part("div", "Kayıt kapalı, bu sonuç saklanmayacak.", "unsaved")];
  const text =
    "Yeni rekor!" + (less > 0 ? " " + less + " kredi daha az harcadın." : "");
  return record ? [part("div", text, "record")] : [];
}

export function levelResult(s, stars, outcome) {
  const result = document.createDocumentFragment();
  const rating = part("div", "", "rating");
  rating.setAttribute("role", "img");
  rating.setAttribute("aria-label", stars + " yıldız kazandın");
  for (let i = 0; i < 3; i++)
    // Only a star that was not there before comes in by itself.
    rating.append(
      part(
        "span",
        "★",
        i >= stars ? "empty" : i < outcome.had ? "earned" : "earned new",
      ),
    );
  result.append(
    rating,
    ...news(outcome),
    figures([
      ["Paket", s.total, "teslim"],
      ["Talep", "%" + Math.floor(100 * s.ratio), "son 10 tur"],
      ["Harcama", s.spent, "kredi"],
    ]),
  );
  // At the very end the eight stops come first, elsewhere the numbers do.
  const way = outcome.tour && outcome.tour();
  if (way) {
    if (way.matches(".whole")) rating.after(way);
    else result.append(way);
  }
  if (stars < 3) {
    const gap = s.spent - starLimit(s.level, stars + 1);
    result.append(
      part(
        "div",
        (stars === 1 ? "İkinci" : "Üçüncü") +
          " yıldız için " +
          gap +
          " kredi daha az harca.",
        "goal",
      ),
    );
  }
  const details = document.createElement("details");
  details.append(part("summary", "Ayrıntılar"));
  // The first time through, a level of the first region says what it was about.
  const won = outcome.first && gain(s);
  if (won) result.append(part("div", won, "goal"));
  const challenge = mastery(s);
  if (challenge) {
    const note = part(
      "div",
      challenge.met
        ? "✓ Ustalık · " + challenge.success
        : "Ustalık hedefi · " + challenge.goal,
      challenge.met ? "mastery met" : "mastery",
    );
    (!won && (challenge.met || stars === 3) ? result : details).append(note);
  }
  details.append(
    part(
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
    return part(
      "div",
      "Geçen denemen " + passed + ". haftada bitmişti, bu hafta onu geçtin.",
      "versus",
    );
  const box = part("details", "", "versus"),
    gap = now - was,
    text = (v) => v.toLocaleString("tr-TR");
  box.append(
    part(
      "summary",
      gap
        ? "Geçen denemenden " +
            text(Math.abs(gap)) +
            " paket " +
            (gap > 0 ? "öndesin." : "geridesin.")
        : "Geçen denemenle aynı sayıda paket.",
    ),
    part(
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
    record = s.total > (best?.total ?? 0);
  result.append(
    ...news({ record, closed }),
    figures([
      ["Hafta", s.stage + 1],
      ["Paket", s.total],
      // Beside a new record the number it beat is the one worth reading.
      ...(best ? [[record ? "Önceki rekor" : "Rekor", best.total]] : []),
    ]),
  );
  if (s.lost) {
    const [reason, ...advice] = lossReason(s).split("\n");
    result.append(part("div", reason), part("div", advice.join("\n"), "goal"));
  }
  if (prev)
    result.append(
      part(
        "div",
        "Bu haritada geçen sefer " +
          prev.week +
          ". hafta, " +
          prev.total.toLocaleString("tr-TR") +
          " paket.",
        "versus",
      ),
    );
  if (!closed) result.append(keep);
  if (last) {
    const details = document.createElement("details");
    details.append(part("summary", "Ayrıntılar"), part("div", last));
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
    tell = (text, style) => body.append(part("div", text, style));
  if (got && real.got) {
    const more = (got[id] ?? 0) - (real.got[id] ?? 0);
    tell(
      "Gerçek ağının durduğu tura kadar " +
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
    tell("Gerçek ağının durduğu tura ulaşmadığı için paketler kıyaslanmadı.");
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
