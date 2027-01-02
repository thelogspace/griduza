// What goes missing, shown instead of told. A timed level has ten crates to lose: they
// break one after the other, each because of one city, and the tenth ends the level.
import { allowed, broken, crates, node, passed, sails, sums } from "./game.js";
import { element, get } from "./dom.js";
import { tightest } from "./loss.js";
const lists = new WeakMap();
// The city behind every broken crate, in the order in which they broke.
export function whose(s) {
  let list = lists.get(s.tally);
  if (!list) lists.set(s.tally, (list = []));
  const count = broken(s),
    each = (allowed(s) + 1) / crates,
    all = Object.entries(sums(s)),
    rest = ([id, c]) =>
      (c.need - c.got) / each - list.filter((k) => k === id).length;
  while (list.length < count)
    list.push(all.reduce((a, b) => (rest(b) > rest(a) ? b : a))[0]);
  return list;
}
export const brokenAt = (s, id) => whose(s).filter((k) => k === id).length;
const shapes = {
  line: "M2 6h6l3 4h2l3-4h6M2 18h6l3-4h2l3 4h6M4 12h2M18 12h2",
  exit: "M4 21V5l10-3v19zM4 21h10M17 12h5M19 9l3 3-3 3M10.5 12v1",
  made: "M3 21V11l6 4v-4l6 4V4h5v17zM7 18h2M13 18h2",
  boat: "M3 14h18l-3 6H6zM7 14V9h7v5M10 9V5",
  none: "M2 12h4M18 12h4M8.5 8l7 8M15.5 8l-7 8",
  late: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l4 2",
  depot: "M3 11l9-6 9 6v9H3zM7 20v-6h10v6",
  wide: "M3 7h18M3 17h18M8 12h8M13 9l3 3-3 3",
  second: "M3 7h18M3 17h18M18 4l3 3-3 3M18 14l3 3-3 3",
  door: "M4 21V5l9-3v19zM17 12h5M19.5 9.5v5",
  rack: "M4 3v18M20 3v18M4 9h16M4 16h16",
  move: "M3 18h6c6 0 5-11 11-11M16 3l4 4-4 4",
  add: "M3 19h6c6 0 4-9 8-9M17 3v10M12 8h10",
  joint: "M3 12h8l9-6M11 12l9 6",
  relay: "M5 21V10l7-6 7 6v11zM9 21v-6h6v6M1 14h3M20 14h3",
  lab: "M8 3h8M10 3v6L5 20h14L14 9V3M8 15h8",
  first: "M3 7h9M3 17h18M17 13l4 4-4 4M18 9V3l-2 1.5",
};
export function icon(kind) {
  const box = element("span", null, "why " + kind);
  box.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
    shapes[kind] +
    '"/></svg>';
  return box;
}
// A row of crates: the first ones are there, the others are broken.
export function row(full, all, className = "") {
  const box = element("span", null, "crates " + className);
  for (let i = 0; i < all; i++)
    box.append(element("u", null, i < full ? "" : "lost"));
  return box;
}
// The way to the cup: every stage as long as it lasts, darker where the cities ask
// for more.
export function timeline({ stages }) {
  const wish = (a) => Object.values(a.demand).reduce((v, n) => v + n, 0),
    most = Math.max(...stages.map(wish)),
    all = stages.reduce((v, a) => v + a.ticks, 0);
  let at = 0;
  const parts = stages.map((a, i) => {
    const from = (100 * at) / all,
      to = (100 * (at += a.ticks)) / all,
      tint =
        "color-mix(in srgb, #2b86d9 " +
        Math.round(100 * (wish(a) / most) ** 2) +
        "%, #d3e6f5)";
    return (
      (i ? "#fffaf0 " + from + "% calc(" + from + "% + 3px)," : "") +
      tint +
      " " +
      (i ? "calc(" + from + "% + 3px)" : "0") +
      " " +
      to +
      "%"
    );
  });
  return "linear-gradient(90deg," + parts.join() + ")";
}
// How far a run came: its way to the cup and the crates it had left there.
// A mark stands where the first packages were missing.
export function course(s, began) {
  const box = element("div", null, "course"),
    bar = element("div", null, "meter"),
    gone = element("div"),
    won = passed(s),
    left = crates - broken(s);
  bar.style.background = timeline(s.level);
  gone.style.width = progress(s) + "%";
  gone.className = won ? "" : "ended";
  bar.append(gone);
  if (began !== undefined) {
    const mark = element("i");
    mark.style.left =
      progress({
        level: s.level,
        tick: s.level.stages.slice(0, began).reduce((v, a) => v + a.ticks, 0),
      }) + "%";
    bar.append(mark);
  }
  box.append(bar, row(left, crates));
  return box;
}
export const progress = ({ level: { stages }, tick }) =>
  Math.min(100, (100 * tick) / stages.reduce((v, a) => v + a.ticks, 0));
// The crates over the bar. A new broken one comes from the city that went short.
export function createCrates(s, view, still) {
  const box = get("crates");
  let seen, count;
  return () => {
    const list = whose(s);
    if (box.children.length !== crates) {
      box.textContent = "";
      for (let i = 0; i < crates; i++) box.append(element("u"));
    }
    // Another game shows its own at once.
    if (seen !== s.tally) count = list.length;
    seen = s.tally;
    [...box.children].forEach((el, i) =>
      el.classList.toggle("lost", i >= crates - list.length),
    );
    const words = crates - list.length + " kasa kaldı";
    if (box.ariaLabel !== words) box.ariaLabel = words;
    for (; count < list.length; count++)
      if (!still()) fly(list[count], box.children[crates - 1 - count]);
  };
  function fly(id, to) {
    const n = node(s, id),
      board = get("markers").getBoundingClientRect(),
      [x, y] = view.project(n.x, n.y, 1.8),
      end = to.getBoundingClientRect(),
      el = element("u", null, "flying");
    document.body.append(el);
    const half = 13,
      a = [board.left + x - half, board.top + y - half],
      b = [end.left + end.width / 2 - half, end.top + end.height / 2 - half],
      move = ([u, v], size) =>
        "translate(" + u + "px," + v + "px) scale(" + size + ")";
    to.classList.add("coming");
    el.animate(
      [
        { transform: move(a, 0.6), opacity: 0 },
        { transform: move([a[0], a[1] - 16], 1.25), opacity: 1, offset: 0.25 },
        { transform: move([a[0], a[1] - 16], 1.25), offset: 0.45 },
        { transform: move(b, end.width / 26) },
      ],
      { duration: 900, easing: "ease-in-out" },
    ).onfinish = () => {
      el.remove();
      to.classList.remove("coming");
    };
  }
}
// The line that goes first out of its building carries a 1 where it begins. A card can
// show another order than the one that holds now.
export function firstSigns(s, view, box, tried, taken) {
  const used = s.edges.filter((e) =>
      e.from === tried?.from ? e.id === tried.id : e.first,
    ),
    signs = [...box.querySelectorAll(".prior")];
  for (const [i, { path }] of used.entries()) {
    const el = signs[i] ?? element("span", "1", "prior"),
      [u, v] = view.project(...path[Math.min(2, path.length - 2)], 0.5);
    if (!signs[i]) box.append(el);
    taken.push([u, v, 13]);
    el.style.transform =
      "translate(" +
      Math.round(u) +
      "px," +
      Math.round(v) +
      "px) translate(-50%,-50%)";
  }
  for (const el of signs.slice(used.length)) el.remove();
}
// The place that holds a city back, while it goes short: the city with the most
// missing packages of the last turns. It stays for a moment, so it can be looked at.
export function createCulprit(s) {
  const late = new Map();
  let tick = -1,
    held;
  return () => {
    if (tick !== s.tick) {
      if (s.tick < tick) {
        late.clear();
        held = null;
      }
      tick = s.tick;
      let most = 0,
        city;
      for (const n of s.nodes) {
        if (!n.demand) continue;
        const list = [...(late.get(n.id) ?? []), n.unmet].slice(-5),
          lack = list.reduce((a, b) => a + b, 0);
        late.set(n.id, list);
        // One short turn alone is no trouble yet. A boat brings its load at once.
        if (lack > most && list.filter(Boolean).length > 1)
          [most, city] = [lack, n];
      }
      if (city) held = { id: city.id, until: s.tick + 3 };
      else if (held?.until <= s.tick) held = null;
    }
    if (!held || !node(s, held.id)?.demand) return;
    const link = tightest(s, { id: held.id, stage: s.stage });
    return link && { ...link, id: held.id, cell: placeOf(s, link) };
  };
}
// Where the sign of a reason stands: on the line, on the water or at the building.
export function placeOf(s, { kind, lines, nodes }) {
  const [e] = lines;
  if (["line", "boat"].includes(kind) && e) {
    const wet = e.path.filter((p) => sails(s.level, [p])),
      way = wet.length ? wet : e.path;
    return way[way.length >> 1];
  }
  const n = node(s, nodes[0] ?? e?.to);
  return n && [n.x, n.y];
}
