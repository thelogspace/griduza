// Water that is crossed by boat: the short sentences, the piers and the boats. The rule
// itself is in game.js, the timetable in the level.
import { nextTrip, node, sails } from "./game.js";
const key = String;
// The stretches of open water between two piers.
export function lanes({ ferry }) {
  const list = [];
  for (const p of ferry?.cells ?? []) {
    const lane = list.at(-1),
      [x, y] = lane?.at(-1) ?? [];
    if (Math.abs(x - p[0]) + Math.abs(y - p[1]) === 1) lane.push(p);
    else list.push([p]);
  }
  return list;
}
// Free cells with water on both sides. On a map with boats that is a bridge.
export function bridges({ ferry, obstacles, water }) {
  if (!ferry) return [];
  const wet = new Set([...obstacles.slice(0, water), ...ferry.cells].map(key)),
    shut = new Set([...obstacles, ...ferry.cells].map(key)),
    found = [];
  for (const k of wet) {
    const [x, y] = k.split(",").map(Number);
    for (const [u, v] of [
      [1, 0],
      [0, 1],
    ])
      if (
        !shut.has(key([x + u, y + v])) &&
        wet.has(key([x + 2 * u, y + 2 * v]))
      )
        // The way over it runs across the line between the two waters.
        found.push([x + u, y + v, !u]);
  }
  return found;
}
export const timetable = ({ ferry: { every, load } }) =>
  every + " turda bir kalkar, en çok " + load + " paket taşır";
export const boatOffer = (s) =>
  "Vapur " + timetable(s.level) + ". İlki " + nextTrip(s) + " tur sonra.";
// What stands ready for the next trip. It waits in the building the line comes from.
export const ready = (s, e) =>
  Math.min(s.level.ferry.load, node(s, e.from).stock);
export const boatNow = (s, e) =>
  "Sonraki vapur " +
  nextTrip(s) +
  " tur sonra. " +
  ready(s, e) +
  "/" +
  s.level.ferry.load +
  " paket bekliyor";
// Planks on posts from the shore to the boat, and the towers of a bridge.
export function harbour(s, add, { detail, round }) {
  const all = [...s.level.obstacles, ...(s.level.ferry?.cells ?? [])].map(key);
  // A hub that belongs to the map stands by the water: a crane says what it is.
  for (const { type, x, y } of s.level.nodes)
    if (type === "H") {
      add(detail, x - 0.4, 0.95, y - 0.4, 0.15, 1.9, 0.15, 0xffb52e);
      add(detail, x - 0.75, 1.9, y - 0.4, 1.5, 0.14, 0.16, 0xffb52e);
      add(detail, x - 0.4, 1.72, y - 0.4, 0.3, 0.26, 0.3, 0x183457);
      add(detail, x - 1.35, 1.55, y - 0.4, 0.04, 0.6, 0.04, 0x183457);
      add(detail, x - 1.35, 1.16, y - 0.4, 0.34, 0.26, 0.26, 0xe44332);
    }
  for (const lane of lanes(s.level))
    for (const [x, z] of [lane[0], lane.at(-1)])
      for (const [u, v] of [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
      ]) {
        if (all.includes(key([x + u, z + v]))) continue;
        add(
          detail,
          x + 0.42 * u,
          0.09,
          z + 0.42 * v,
          0.86,
          0.1,
          0.86,
          0x9a5b2c,
        );
        for (const k of [-0.27, 0, 0.27])
          add(
            detail,
            x + 0.42 * u + k * v,
            0.15,
            z + 0.42 * v + k * u,
            u ? 0.84 : 0.2,
            0.03,
            v ? 0.84 : 0.2,
            0xc98a4b,
          );
        for (const k of [-0.4, 0.4]) {
          const [a, b] = [x + 0.1 * u + k * v, z + 0.1 * v + k * u];
          add(round, a, 0.24, b, 0.14, 0.5, 0.14, 0x6e3d1b);
          add(round, a, 0.5, b, 0.2, 0.1, 0.2, 0xffffff);
        }
      }
  // Buoys show the way of the boat where nothing can be built.
  for (const lane of lanes(s.level))
    for (const [i, [x, z]] of lane.entries()) {
      const [a, b] = lane[i + 1] ?? lane[i - 1] ?? [x, z + 1],
        across = b === z && a !== x;
      for (const k of [-0.42, 0.42]) {
        const [u, v] = [x + (across ? 0.5 : k), z + (across ? k : 0.5)];
        if (i < lane.length - 1)
          add(round, u, 0.12, v, 0.13, 0.16, 0.13, k < 0 ? 0xe44332 : 0x2fae5f);
      }
    }
  for (const [x, z, across] of bridges(s.level)) {
    add(
      detail,
      x,
      0.05,
      z,
      across ? 1.04 : 0.86,
      0.08,
      across ? 0.86 : 1.04,
      0xe9eef2,
    );
    for (const k of [-0.42, 0.42]) {
      const [u, v] = across ? [0, k] : [k, 0];
      add(
        detail,
        x + u,
        0.3,
        z + v,
        across ? 1 : 0.06,
        0.05,
        across ? 0.06 : 1,
        0xffffff,
      );
      add(detail, x + u, 0.36, z + v, 0.12, 0.7, 0.12, 0xe44332);
    }
  }
}
const load = (s, e) => {
  // The boat still carries what it took on its last turn.
  const ago = s.tick % s.level.ferry.every;
  return s.history.at(-1 - ago)?.flows[e.id] ?? 0;
};
// Every boat on its way, or at its pier while no line uses it. The time is the turn of
// the game, so a boat stands still with the pause and never runs ahead of the rule.
export function boats(s, add, mesh, part, reduce) {
  const { every } = s.level.ferry;
  for (const lane of lanes(s.level)) {
    const e = s.edges.find((e) => sails({ ferry: { cells: lane } }, e.path)),
      way = e && key(e.path.find((p) => lane.some((q) => key(p) === key(q)))),
      cells = way && way !== key(lane[0]) ? [...lane].reverse() : lane,
      full = e ? load(s, e) : 0,
      phase = (s.tick % every) + (reduce ? 0 : part),
      half = every / 2,
      // Over with the load in the first half, back empty in the second.
      t =
        !e || !s.tick || (reduce && phase)
          ? 0
          : phase < half
            ? phase / half
            : 2 - phase / half,
      at = (reduce && full ? 1 : t * t * (3 - 2 * t)) * (cells.length - 1),
      i = Math.min(cells.length - 2, Math.floor(at)),
      [a, b] =
        cells.length > 1 ? [cells[i], cells[i + 1]] : [cells[0], cells[0]],
      x = a[0] + (b[0] - a[0]) * (at - i || 0),
      z = a[1] + (b[1] - a[1]) * (at - i || 0),
      along = a[1] === b[1],
      box = (l, y, o, w, h, d, tint) =>
        add(
          mesh,
          x + (along ? l : o),
          y,
          z + (along ? o : l),
          along ? w : d,
          h,
          along ? d : w,
          tint,
        );
    box(0, 0.2, 0, 1.2, 0.3, 0.6, 0xe44332);
    box(0, 0.38, 0, 1.28, 0.07, 0.68, 0xffffff);
    box(-0.4, 0.58, 0, 0.3, 0.38, 0.5, 0xffffff);
    box(-0.4, 0.64, 0, 0.32, 0.12, 0.52, 0x2f7fe0);
    box(-0.4, 0.9, 0, 0.15, 0.28, 0.15, 0x183457);
    const cubes = phase < half ? Math.ceil(full / 2) : 0;
    for (let k = 0; k < cubes; k++)
      box(
        -0.04 + 0.3 * (k >> 1),
        0.44,
        k % 2 ? 0.16 : -0.16,
        0.26,
        0.26,
        0.26,
        0xffbb00,
      );
    if (!e) continue;
    // What waits for the next trip stands on the pier.
    const from = e.path[e.path.findIndex((p) => key(p) === key(cells[0])) - 1];
    if (from)
      for (let k = 0; k < Math.ceil(ready(s, e) / 2); k++)
        add(
          mesh,
          from[0] + (k % 2 ? 0.17 : -0.17),
          0.32 + 0.3 * (k >> 1),
          from[1] + 0.02,
          0.27,
          0.27,
          0.27,
          0xffbb00,
        );
  }
}
// Where a cube may be on this line now: up to the pier, and beyond it only after the
// boat has landed.
export function afloat(s, e) {
  const wet = e.path.map((p) => sails(s.level, [p])),
    first = wet.indexOf(true),
    last = wet.lastIndexOf(true),
    landed = s.tick % s.level.ferry.every >= s.level.ferry.every / 2 - 1;
  return (t) => t < first - 1 || (t > last + 0.6 && landed && load(s, e) > 0);
}
// No other boat leaves before the end after this one.
const last = ({ level, stage, stageTicks }, left) => {
  const rest =
    level.stages.slice(stage).reduce((v, a) => v + a.ticks, 0) - stageTicks;
  return level.timed && left <= rest && left + level.ferry.every > rest;
};
// The sign over the water. While the game runs it says how full the last boat was, and
// a bar fills up to the next one. A turn is too short to read its number then. It never
// takes a tap.
export function boatSigns(s, view, box, blamed) {
  const used = s.edges.filter((e) => sails(s.level, e.path)),
    signs = [...box.querySelectorAll(".trip:not(.toll)")],
    taken = [];
  for (const [i, e] of used.entries()) {
    let el = signs[i];
    if (!el) {
      el = document.createElement("span");
      el.className = "trip";
      box.append(el);
    }
    const left = nextTrip(s),
      cells = e.path.filter((p) => sails(s.level, [p])),
      [x, y] = cells[cells.length >> 1],
      [u, v] = view.project(x, y, 1.5),
      { every } = s.level.ferry,
      text =
        (last(s, left)
          ? "Son vapur · " + (s.speed ? load(s, e) : ready(s, e))
          : s.speed
            ? "Vapur " + load(s, e)
            : left + " tur sonra · " + ready(s, e)) +
        "/" +
        s.level.ferry.load;
    el.classList.toggle("short", !!blamed?.includes(e));
    if (el.textContent !== text) el.textContent = text;
    el.style.setProperty("--t", (100 * (every - left + 1)) / every + "%");
    el.style.transform =
      "translate(" +
      Math.round(u) +
      "px," +
      Math.round(v) +
      "px) translate(-50%,-100%)";
    taken.push([u, v - el.offsetHeight / 2, el.offsetWidth / 2]);
  }
  for (const el of signs.slice(used.length)) el.remove();
  return taken;
}
