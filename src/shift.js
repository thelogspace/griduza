// "Uzun vardiya". A longer run on a map that was finished before: the same buildings, lines
// and prices with waves of its own. It is a try beside the campaign, see again() in ui.js,
// so neither the record, the stars nor the half finished network of the map change. Only
// how well it went is kept, under a key of its own.
import { element } from "./dom.js";
import { broken, crates, paid } from "./game.js";
import { icon, row as boxes } from "./crates.js";
export const shiftKey = "griduza.vardiya";
export const shiftOf = ({ shift, ...level }) =>
  shift && { ...level, ...shift, old: undefined, now: undefined };
// The investments that carry a shift home. Each one really does, see shift.test.js.
const ways = { door: "Ek kapı", depot: "Depo", rack: "Ek raf" };
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(shiftKey)) ?? {};
  } catch {
    return {};
  }
};
export function shiftBest(id) {
  const { left, won } = read()[id] ?? {};
  return left >= 0 && left <= crates && Array.isArray(won)
    ? { left, won: Object.keys(ways).filter((k) => won.includes(k)) }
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
  const before = shiftBest(s.levelId),
    now = snapshot(s);
  try {
    localStorage.setItem(
      shiftKey,
      JSON.stringify({
        ...read(),
        [s.levelId]: {
          left: Math.max(crates - broken(s), before?.left ?? 0),
          won: [
            ...new Set([
              ...(before?.won ?? []),
              ...Object.keys(ways).filter((k) => now.includes(k)),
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
const cities = (net, from) =>
  net.filter((l) => l.startsWith(from + ">c")).map((l) => l.slice(3));
// What was done in which wave: investments, and the lines that went to another city.
export function decisions(nets, name) {
  const steps = [];
  nets.forEach((net, i) => {
    const was = nets[i - 1];
    for (const k of ["door", "rack", "depot", "wide"])
      if (count(net, k) > (was ? count(was, k) : 0)) steps.push([i, k]);
    for (const from of was ? ["p1", "p2", "p3", "h1"] : []) {
      const [then, now] = [cities(was, from), cities(net, from)],
        to = now.find((c) => !then.includes(c)),
        gone = then.find((c) => !now.includes(c));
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
// The row of investments, those that have won already with a tick.
export function shiftWays(won) {
  const row = element("div", null, "invests");
  for (const [k, text] of Object.entries(ways)) {
    const box = icon(k);
    box.classList.toggle("won", won.includes(k));
    box.append(element("small", text));
    row.append(box);
  }
  row.role = "img";
  row.ariaLabel =
    "Kazandıran yatırımlar: " +
    Object.entries(ways)
      .map(([k, text]) => text + (won.includes(k) ? " kazandı" : ""))
      .join(", ");
  return row;
}
// The waves side by side: what was decided in each and what every city went without.
export function shiftResult(s, before, name) {
  const body = element("div", null, "scene"),
    table = element("table", null, "waves"),
    steps = decisions(s.trial.nets, name),
    head = table.insertRow();
  head.append(element("th"));
  s.level.stages.forEach((a, i) => {
    const th = element("th");
    for (const [, k] of steps.filter(([at]) => at === i)) th.append(icon(k));
    th.append(element("small", i + 1 + "."));
    th.title = a.name;
    head.append(th);
  });
  for (const n of s.nodes.filter((n) => n.type === "C")) {
    const row = table.insertRow();
    row.append(element("th", name(n.id)));
    for (const period of s.tally) {
      const { got, need } = period[n.id] ?? { got: 0, need: 0 },
        cell = row.insertCell();
      cell.textContent = !need ? "" : got === need ? "✓" : "−" + (need - got);
      cell.style.setProperty("--got", (need ? (100 * got) / need : 0) + "%");
      cell.className = !need || got === need ? "" : "short";
    }
  }
  const last = Object.values(s.tally.at(-1)),
    sum = (k) => last.reduce((v, c) => v + c[k], 0),
    left = crates - broken(s),
    told = steps.flatMap(([, , text]) => text ?? []);
  const rest = boxes(left, crates);
  rest.role = "img";
  rest.ariaLabel = left + " kasa kaldı";
  body.append(
    rest,
    table,
    element(
      "small",
      (told.length ? told.join(", ") + "\n" : "") +
        "Son dalgada " +
        sum("got") +
        "/" +
        sum("need") +
        " paket ulaştı\n" +
        paid(s) +
        " kredi harcadın" +
        (before
          ? "\n" +
            (left > before.left
              ? "Yeni en iyin! Önceki " + before.left + " kasaydı"
              : "En iyin " + before.left + " kasa")
          : ""),
      "told",
    ),
    shiftWays(shiftBest(s.levelId)?.won ?? []),
  );
  return body;
}
// On the card of a finished level. It asks for nothing and stands beside the promise.
export function shiftEntry(level, go) {
  const box = element("div", null, "vows longer"),
    btn = element("button"),
    best = shiftBest(level.id),
    text = element("span");
  text.append(
    element("b", "Uzun vardiya"),
    element(
      "small",
      best
        ? "En iyin " +
            best.left +
            " kasa · " +
            best.won.length +
            "/" +
            Object.keys(ways).length +
            " yatırımla kazandın"
        : level.shift.stages.length + " dalga. Kredini nereye yatırırsın?",
    ),
  );
  btn.append(icon("boat"), text);
  btn.onclick = go;
  box.append(btn);
  return box;
}
