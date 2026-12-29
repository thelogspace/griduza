import { levels } from "./levels.js";
// The eight levels as one route in three regions, and how each of them looks.
const regions = ["Öğrenme", "Büyüme", "Yeniden tasarım"];
const lakes = ["far-point", "rewire"];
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
    lines = (state ?? level).edges ?? [],
    nodes = (state ?? level).nodes,
    spots = (type, color, r) =>
      `<path fill="${color}" d="${nodes
        .filter((p) => p.type === type)
        .map((p) => tile([p.x - 0.3, p.y - 0.3], r * unit))
        .join("")}"/>`,
    // Places the player still has to choose stand beside the map, not on it.
    free = hubs && !nodes.some((p) => p.built) ? [-1, 1] : [];
  return `<svg viewBox="${-n - 1} -1.5 ${2 * n + 2} ${n + 3}" aria-hidden="true"><path fill="#4b9a55" d="M0 .5L${n} ${n / 2 + 0.5}L0 ${n + 0.5}L${-n} ${n / 2 + 0.5}z"/><path fill="#8fd64f" d="M0-.5L${n} ${n / 2 - 0.5}L0 ${n - 0.5}L${-n} ${n / 2 - 0.5}z"/><path fill="${lakes.includes(level.id) ? "#36b5e6" : "#a98a5c"}" d="${obstacles.map((p) => tile(p)).join("")}"/><g fill="none" stroke-linejoin="round"><path stroke="#183457" stroke-width="${unit}" d="${lines.map((e) => "M" + e.path.map(at).join("L")).join("")}"/><path stroke="#fff3c4" stroke-width="${unit / 2}" d="${lines.map((e) => "M" + e.path.map(at).join("L")).join("")}"/></g>${spots("C", "#fff", 1.1)}${spots("H", "#00a996", 1.5)}${spots("P", "#ff9c00", 1.5)}${free
    .map(
      (side) =>
        `<path fill="#d9fff5" stroke="#00a996" stroke-dasharray="1.6 1" stroke-width=".7" d="M${side * n * 0.72} ${n * 0.02}l3 1.5l-3 1.5l-3-1.5z"/>`,
    )
    .join("")}</svg>`;
}
// A short row of stops with their real best stars: the region a level has just moved
// on, or the whole way once the last level is over.
export function tour(id, stop, pick) {
  const at = levels.findIndex((l) => l.id === id),
    row = Math.floor(at / 3),
    whole = at === levels.length - 1,
    own = whole ? levels : levels.slice(3 * row, 3 * row + 3),
    box = document.createElement("div"),
    title = document.createElement("b"),
    stars = (l) => stop(l).stars ?? 0;
  box.className = "tour" + (whole ? " whole" : "");
  title.textContent = whole
    ? "Sekiz durak · " + own.reduce((n, l) => n + stars(l), 0) + "/24 ★"
    : regions[row] +
      " · " +
      own.filter((l) => stop(l).best).length +
      "/" +
      own.length;
  box.append(title);
  for (const level of own) {
    const { best, shut, state } = stop(level),
      btn = document.createElement("button"),
      note = document.createElement("small");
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
// `stop` tells how a level stands: its state word, the lines under its name, whether
// it can be picked and its saved network. `last` is the endless map.
export function journey(stop, last, pick) {
  const route = document.createElement("div");
  route.className = "levels";
  const button = (name, notes, style, number) => {
    const btn = document.createElement("button"),
      title = document.createElement("b");
    btn.className = style;
    title.textContent = name;
    btn.append(title);
    if (number) {
      const badge = document.createElement("span");
      badge.textContent = number;
      btn.prepend(badge);
    }
    for (const text of notes.filter(Boolean)) {
      const note = document.createElement("small");
      note.textContent = text;
      btn.append(note);
    }
    route.append(btn);
    return btn;
  };
  for (const [i, level] of levels.entries()) {
    const row = Math.floor(i / 3),
      own = levels.slice(3 * row, 3 * row + 3),
      { kind, notes, shut, state, best, fresh } = stop(level);
    if (i % 3 === 0) {
      const head = document.createElement("div");
      head.className = "area";
      head.textContent =
        regions[row] +
        " · " +
        own.filter((l) => stop(l).best).length +
        "/" +
        own.length;
      route.append(head);
    }
    const btn = button(
      level.name,
      notes,
      kind + " to" + (i % 6) + (best ? " past" : "") + (fresh ? " fresh" : ""),
      i + 1,
    );
    btn.insertAdjacentHTML("afterbegin", silhouette(level, state));
    btn.disabled = shut;
    btn.onclick = () => pick(level.id);
  }
  const btn = button("Sonsuz Ağ", last.notes, "endless");
  btn.insertAdjacentHTML(
    "afterbegin",
    '<svg viewBox="0 0 48 24" aria-hidden="true"><path fill="none" stroke="#19ceb4" stroke-width="5" d="M24 12C16 0 6 3 6 12s10 12 18 0 18-9 18 0-10 12-18 0z"/></svg>',
  );
  btn.disabled = last.shut;
  btn.onclick = () => pick("endless");
  // Other maps are a second question. The stop itself goes on with the game.
  if (last.maps) button("Haritalar", [], "maps-open").onclick = last.maps;
  return route;
}
