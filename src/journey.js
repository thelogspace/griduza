import { element } from "./dom.js";
import { mapsOf, partOf, parts } from "./levels.js";
// How many of the closed cells are water. They come first in the list.
const water = (level) =>
  level.water ?? (["far-point", "rewire"].includes(level.id) ? 99 : 0);
// A level seen from above, drawn from its own data and, where one is saved, from the
// lines that really stand there. Nothing is made up for a level without a network.
export function silhouette(level, state) {
  const { size: n, obstacles, hubs } = level,
    at = ([x, y]) => [x - y, (x + y) / 2],
    unit = n / 11,
    tile = ([x, y], r = 1) => {
      const [u, v] = at([x, y]);
      return `M${u} ${v - r / 2}l${r} ${r / 2}l${-r} ${r / 2}l${-r} ${-r / 2}z`;
    },
    closed = (from, to) =>
      obstacles
        .slice(from, to)
        .concat(from ? [] : (level.ferry?.cells ?? []))
        .map((p) => tile(p))
        .join(""),
    lines = (state ?? level).edges ?? [],
    nodes = (state ?? level).nodes,
    spots = (type, color, r) =>
      `<path fill="${color}" d="${nodes
        .filter((p) => p.type === type)
        .map((p) => tile([p.x - 0.3, p.y - 0.3], r * unit))
        .join("")}"/>`,
    // Places the player still has to choose stand beside the map, not on it.
    free = hubs && !nodes.some((p) => p.built) ? [-1, 1] : [];
  return `<svg viewBox="${-n - 1} -1.5 ${2 * n + 2} ${n + 3}" aria-hidden="true"><path fill="#4b9a55" d="M0 .5L${n} ${n / 2 + 0.5}L0 ${n + 0.5}L${-n} ${n / 2 + 0.5}z"/><path fill="#8fd64f" d="M0-.5L${n} ${n / 2 - 0.5}L0 ${n - 0.5}L${-n} ${n / 2 - 0.5}z"/><path fill="#36b5e6" d="${closed(0, water(level))}"/><path fill="#a98a5c" d="${closed(water(level))}"/><g fill="none" stroke-linejoin="round"><path stroke="#183457" stroke-width="${unit}" d="${lines.map((e) => "M" + e.path.map(at).join("L")).join("")}"/><path stroke="#fff3c4" stroke-width="${unit / 2}" d="${lines.map((e) => "M" + e.path.map(at).join("L")).join("")}"/></g>${spots("C", "#fff", 1.1)}${spots("H", "#00a996", 1.5)}${spots("P", "#ff9c00", 1.5)}${free
    .map(
      (side) =>
        `<path fill="#d9fff5" stroke="#00a996" stroke-dasharray="1.6 1" stroke-width=".7" d="M${side * n * 0.72} ${n * 0.02}l3 1.5l-3 1.5l-3-1.5z"/>`,
    )
    .join("")}</svg>`;
}
// A short row of stops with their real best stars: the region a level has just moved
// on, or the whole part once its last level is over.
export function tour(id, stop, pick) {
  const part = parts[partOf(id)],
    row = part.find(({ maps }) => maps.some((l) => l.id === id)),
    whole = id === mapsOf(part).at(-1).id,
    own = whole ? mapsOf(part) : row.maps,
    box = element("div"),
    title = element("b"),
    stars = (l) => stop(l).stars ?? 0;
  box.className = "tour" + (whole ? " whole" : "");
  title.textContent = whole
    ? own.length +
      " durak · " +
      own.reduce((n, l) => n + stars(l), 0) +
      "/" +
      3 * own.length +
      " ★"
    : row.title +
      " · " +
      own.filter((l) => stop(l).best).length +
      "/" +
      own.length;
  box.append(title);
  for (const level of own) {
    const { best, shut, state } = stop(level),
      btn = element("button"),
      note = element("small");
    note.textContent = best
      ? "★".repeat(stars(level)) + "☆".repeat(3 - stars(level))
      : shut
        ? "Kilitli"
        : "Yeni";
    btn.ariaLabel = level.name + " · " + note.textContent;
    btn.className = (best ? "past" : "") + (level.id === id ? " here" : "");
    btn.innerHTML = silhouette(level, state);
    btn.append(note);
    btn.disabled = shut;
    btn.onclick = () => pick(level.id);
    box.append(btn);
  }
  return box;
}
// The whole campaign, once, behind its very last delivery. Every number is counted
// from the finished levels, so none of it is stored. A region leads to its own maps.
export function campaignTour(stop, show) {
  const box = element("div", "", "tour whole finale"),
    count = (maps) => {
      const past = maps.map((l) => stop(l)).filter((l) => l.best);
      return [
        past.length + "/" + maps.length,
        past.reduce((n, l) => n + l.stars, 0) + "/" + 3 * maps.length + " ★",
      ];
    },
    [levels, stars] = count(parts.flatMap(mapsOf));
  box.append(element("b", levels + " bölüm · " + stars));
  for (const [n, part] of parts.entries()) {
    const btn = element("button", n + 1 + ". bölge");
    btn.append(...count(mapsOf(part)).map((text) => element("small", text)));
    btn.onclick = () => show(n);
    box.append(btn);
  }
  return box;
}
// `stop` tells how a level stands: its state word, the lines under its name, whether
// it can be picked and its saved network. `go` shows another part of the way.
export function journey(stop, pick, at, go) {
  const route = element("div");
  // Groups of two stand in rows of two, so every heading is above its own maps.
  const pairs = parts[at].every(({ maps }) => maps.length === 2);
  route.className = "levels" + (pairs ? " pairs" : "");
  const button = (name, notes, style, number) => {
    const btn = element("button"),
      title = element("b");
    btn.className = style;
    title.textContent = name;
    btn.append(title);
    if (number) {
      const badge = element("span", number);
      btn.prepend(badge);
    }
    for (const text of notes.filter(Boolean)) {
      const note = element("small", text);
      btn.append(note);
    }
    route.append(btn);
    return btn;
  };
  const tabs = element("div");
  tabs.className = "parts";
  for (const n of parts.keys()) {
    const tab = element("button", n + 1 + ". bölge");
    tab.ariaPressed = String(n === at);
    if (n !== at) tab.onclick = () => go(n);
    tabs.append(tab);
  }
  const before = parts.slice(0, at).flatMap(mapsOf).length;
  let i = 0;
  for (const { title, maps } of parts[at]) {
    const head = element("div");
    head.className = "area";
    head.textContent =
      title +
      " · " +
      maps.filter((l) => stop(l).best).length +
      "/" +
      maps.length;
    route.append(head);
    for (const level of maps) {
      const { kind, notes, shut, state, best, fresh } = stop(level);
      const btn = button(
        level.name,
        notes,
        kind +
          " to" +
          (pairs ? (i % 2 ? "x" : 0) : i % 6) +
          (best ? " past" : "") +
          (fresh ? " fresh" : ""),
        before + ++i,
      );
      btn.insertAdjacentHTML("afterbegin", silhouette(level, state));
      btn.dataset.id = level.id;
      btn.disabled = shut;
      btn.onclick = () => pick(level.id);
    }
  }
  const box = element("div");
  box.append(tabs, route);
  return box;
}
