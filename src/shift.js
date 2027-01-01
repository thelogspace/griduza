// A long shift. A longer run on a map that was finished before: the same buildings, lines
// and prices with waves of its own. It is a try beside the campaign, see again() in ui.js,
// so neither the record, the stars nor the half finished network of the map change. Only
// how well it went is kept, under a key of its own.
import { element } from "./dom.js";
import { broken, crates, paid } from "./game.js";
import { icon, row as boxes } from "./crates.js";
export const shiftKey = "griduza.vardiya";
export const shiftOf = ({ shift, ...level }) =>
  shift && { ...level, ...shift, old: undefined, now: undefined };
// The investments that carry a shift home are named by its map, so nothing is shown that
// cannot be built there. Each one really does, see shift.test.js.
const names = {
  door: "Ek kapı",
  depot: "Depo",
  rack: "Ek raf",
  wide: "Geniş hat",
};
const own = (level) => level.shift ?? level;
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(shiftKey)) ?? {};
  } catch {
    return {};
  }
};
// Other waves, another result: an old one is no longer compared, but what won stays won.
export function shiftBest(level) {
  const { left, won, edition = 1 } = read()[level.id] ?? {},
    { ways, edition: now = 1 } = own(level);
  return left >= 0 && left <= crates && Array.isArray(won)
    ? {
        left: edition === now ? left : null,
        won: ways.filter((k) => won.includes(k)),
      }
    : null;
}
// What stands on the board now, in words that can be compared between two waves.
export const snapshot = (s) => [
  ...s.edges.map((e) => e.from + ">" + e.to),
  ...s.edges.filter((e) => e.wide).map(() => "wide"),
  ...s.nodes.flatMap((n) => (n.store ? ["depot"] : (n.part ?? []))),
];
// Keeps a win and tells what was there before it.
export function keepShift(s) {
  const before = shiftBest(s.level),
    now = snapshot(s),
    { ways, edition } = s.level;
  try {
    localStorage.setItem(
      shiftKey,
      JSON.stringify({
        ...read(),
        [s.levelId]: {
          edition,
          left: Math.max(crates - broken(s), before?.left ?? 0),
          won: [
            ...new Set([
              ...(before?.won ?? []),
              ...ways.filter((k) => now.includes(k)),
            ]),
          ],
        },
      }),
    );
  } catch {
    // Then it lasts as long as this window.
  }
  return before;
}
const count = (list, k) => list.filter((v) => v === k).length;
// The cities a building sends to. A depot on the way belongs to its line.
const cities = (net, from) =>
  net
    .filter((l) => l.startsWith(from + ">"))
    .map((l) => l.slice(from.length + 1))
    .flatMap((to) => (to[0] === "b" ? cities(net, to) : to))
    .filter((to) => to[0] === "c");
const sources = (net) => [
  ...new Set(
    net
      .filter((l) => l.includes(">") && l[0] !== "b")
      .map((l) => l.split(">")[0]),
  ),
];
// What was done in which wave: investments, and the lines that went to another city.
export function decisions(nets, name) {
  const steps = [];
  nets.forEach((net, i) => {
    const was = nets[i - 1];
    for (const k of Object.keys(names))
      if (count(net, k) > (was ? count(was, k) : 0)) steps.push([i, k]);
    for (const from of was ? sources(net) : []) {
      const [then, now] = [cities(was, from), cities(net, from)],
        to = now.find((c) => count(now, c) > count(then, c)),
        gone = then.find((c) => count(then, c) > count(now, c));
      if (to)
        steps.push([
          i,
          gone ? "move" : "second",
          name(from).replace(" fabrikası", "") +
            ": " +
            (gone ? name(gone) + " → " : "+") +
            name(to),
        ]);
    }
  });
  return steps;
}
// The row of investments, those that have won already with a tick and a new one with a
// short pop.
function shiftWays({ ways }, won, fresh = []) {
  const row = element("div", null, "invests");
  for (const k of ways) {
    const box = icon(k);
    box.classList.toggle("won", won.includes(k));
    box.classList.toggle("fresh", fresh.includes(k));
    box.append(element("small", names[k]));
    row.append(box);
  }
  row.role = "img";
  row.ariaLabel =
    "Kazandıran yatırımlar: " +
    ways.map((k) => names[k] + (won.includes(k) ? " kazandı" : "")).join(", ");
  return row;
}
// The waves side by side: what was decided in each and what every city went without. A
// wave that is tapped says the same in words.
function waves(s, steps, name) {
  const table = element("table", null, "waves"),
    head = table.insertRow(),
    words = element("small", "Bir dalgaya dokun.", "told"),
    list = s.nodes.filter((n) => n.type === "C"),
    at = (i, { id }) => s.tally[i]?.[id] ?? { got: 0, need: 0 };
  words.setAttribute("role", "status");
  head.append(element("th"));
  s.level.stages.forEach((a, i) => {
    const th = element("th"),
      btn = element("button"),
      mine = steps.filter(([when]) => when === i);
    for (const [, k] of mine) btn.append(icon(k));
    btn.append(element("small", i + 1 + "."));
    btn.ariaLabel = i + 1 + ". dalga, " + a.name;
    btn.onclick = () => {
      for (const b of head.querySelectorAll("button"))
        b.ariaPressed = String(b === btn);
      const short = list
        .map((n) => [n, at(i, n)])
        .filter(([, c]) => c.got < c.need)
        .map(([n, c]) => name(n.id) + " " + (c.need - c.got) + " eksik");
      words.textContent =
        i +
        1 +
        ". " +
        a.name +
        "\n" +
        (mine.map(([, k, text]) => text ?? names[k]).join(", ") ||
          "Ağ aynı kaldı") +
        "\n" +
        (short.join(", ") || "Her paket ulaştı");
    };
    th.append(btn);
    head.append(th);
  });
  for (const n of list) {
    const row = table.insertRow();
    row.append(element("th", name(n.id)));
    s.level.stages.forEach((_, i) => {
      const { got, need } = at(i, n),
        cell = row.insertCell();
      cell.textContent = !need ? "" : got === need ? "✓" : "−" + (need - got);
      cell.style.setProperty("--got", (need ? (100 * got) / need : 0) + "%");
      cell.className = !need || got === need ? "" : "short";
    });
  }
  return [table, words];
}
// A win comes first: what is left and what carried it. Where packages were missing waits
// behind one tap.
export function shiftResult(s, before, name) {
  const body = element("div", null, "scene"),
    steps = decisions(s.trial.nets, name),
    left = crates - broken(s),
    moves = steps.filter(([, k]) => k === "move").length,
    rest = boxes(left, left),
    more = element("details"),
    won = shiftBest(s.level)?.won ?? [];
  rest.role = "img";
  rest.ariaLabel = left + " kasa kaldı";
  more.append(element("summary", "Dalgaları gör"), ...waves(s, steps, name));
  body.append(
    rest,
    element(
      "small",
      left +
        " kasa sağlam kaldı" +
        (before?.left == null
          ? ""
          : left > before.left
            ? "\nYeni en iyin! Önceki " + before.left + " kasaydı"
            : "\nEn iyin " + before.left + " kasa"),
      "told",
    ),
    shiftWays(
      s.level,
      won,
      won.filter((k) => !before?.won.includes(k)),
    ),
    element(
      "small",
      paid(s) +
        " kredi" +
        (moves ? " · " + moves + " kez hat taşıdın" : " · Hat taşımadın"),
      "told",
    ),
    more,
  );
  return body;
}
// On the card of a finished level. It asks for nothing and stands beside the promise.
export function shiftEntry(level, go) {
  const { title, stages, ways } = level.shift,
    box = element("div", null, "vows longer"),
    btn = element("button"),
    best = shiftBest(level),
    text = element("span");
  text.append(
    element("b", title),
    element(
      "small",
      best
        ? (best.left == null
            ? "Yeni dalgalar"
            : "En iyin " + best.left + " kasa") +
            " · " +
            best.won.length +
            "/" +
            ways.length +
            " yatırımla kazandın"
        : stages.length + " dalga. Kredini nereye yatırırsın?",
    ),
  );
  btn.append(icon("boat"), text);
  btn.onclick = go;
  box.append(btn);
  return box;
}
