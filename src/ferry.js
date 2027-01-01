// Water that is crossed by boat: the short sentences, the piers and the boats. The rule
// itself is in game.js, the timetable in the level.
import { nextTrip, node, sails } from "./game.js";
import { rules } from "./config.js";
const key = String;
// How high the water stands. The land is at zero, so piers and bridges keep its height.
export const surface = -0.2;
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
// The quay at every end of a lane: a platform on the water beside the boat, where the eye
// sees it first, with a crane at the shore. Places are told as steps along the boat
// towards the land and across it. Nothing can ever be built there.
const quays = new WeakMap();
function quay({ obstacles, water, ferry }, end) {
  let all = quays.get(ferry);
  if (!all) {
    quays.set(ferry, (all = new Map()));
    const free = new Set(obstacles.slice(0, water).map(key));
    for (const lane of lanes({ ferry }))
      for (const [[x, z], [u, v] = []] of [
        [lane[0], lane[1]],
        [lane.at(-1), lane.at(-2)],
      ]) {
        const d = [x - u, z - v],
          n = d[0] ? [0, 1] : [1, 0],
          side = [1, -1].find((k) =>
            free.delete(key([x + k * n[0], z + k * n[1]])),
          );
        if (!side || u === undefined) continue;
        all.set(key([x, z]), {
          at: (along, out) => [
            x + along * d[0] + side * out * n[0],
            z + along * d[1] + side * out * n[1],
          ],
          size: (along, out) => (d[0] ? [along, out] : [out, along]),
        });
      }
  }
  return all.get(key(end));
}
// Eight places in two rows, the ninth package stands on the first.
const berth = (dock, k) => {
  const [x, z] = dock.at(0.36 - 0.24 * (k % 4), k & 4 ? 1.02 : 0.74);
  return [x, 0.31 + 0.25 * (k >> 3), z];
};
const mast = [0.52, 1.28],
  crest = 1.5;
export const timetable = ({ ferry: { every, load } }) =>
  every + " turda bir kalkar, en fazla " + load + " paket taşır";
export const boatOffer = (s) =>
  "Vapur " + timetable(s.level) + ". İlki " + nextTrip(s) + " tur sonra.";
// How much of its store a building has out on its piers. It is drawn there and not twice.
export const ashore = (s, n) =>
  !s.level.ferry
    ? 0
    : s.edges
        .filter((e) => e.from === n.id && sails(s.level, e.path))
        .reduce((v, e) => v + ready(s, e), 0);
// What stands ready for the next trip. It waits in the building the line comes from.
// Two boats of one building load in turns, so no package is promised to both.
export function ready(s, e) {
  const { load } = s.level.ferry,
    { stock } = node(s, e.from),
    all = s.edges.filter((o) => o.from === e.from && sails(s.level, o.path)),
    mine = all.find((o) => o.first) ?? all[0],
    half = mine.first ? Math.ceil((2 * stock) / 3) : Math.ceil(stock / 2),
    own = Math.min(load, all[1] ? Math.max(half, stock - load) : stock);
  return e === mine ? own : Math.min(load, stock - own);
}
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
          add(round, a, 0.13, b, 0.14, 0.72, 0.14, 0x6e3d1b);
          add(round, a, 0.5, b, 0.2, 0.1, 0.2, 0xffffff);
        }
      }
  // The quays: a stone platform, a marked place for every package, and the mast.
  for (const lane of lanes(s.level))
    for (const end of [lane[0], lane.at(-1)]) {
      const dock = quay(s.level, end);
      if (!dock) continue;
      const put = (along, out, y, w, h, d, tint) => {
        const [x, z] = dock.at(along, out),
          [a, b] = dock.size(w, d);
        add(detail, x, y, z, a, h, b, tint);
      };
      put(0, 0.96, -0.05, 1.12, 0.34, 0.84, 0x8796a8);
      put(0, 0.96, 0.14, 1.04, 0.05, 0.76, 0xe9eef2);
      put(0, 0.56, 0.16, 1.04, 0.05, 0.07, 0xffb52e);
      for (let k = 0; k < 8; k++) {
        const [x, , z] = berth(dock, k);
        add(detail, x, 0.17, z, 0.2, 0.03, 0.2, 0x7d93a6);
      }
      put(...mast, 0.3, 0.26, 0.3, 0.26, 0x183457);
      put(...mast, 0.85, 0.13, 1.3, 0.13, 0xffb52e);
      put(...mast, crest, 0.24, 0.2, 0.24, 0x183457);
    }
  // Buoys show the way of the boat where nothing can be built.
  for (const lane of lanes(s.level))
    for (const [i, [x, z]] of lane.entries()) {
      const [a, b] = lane[i + 1] ?? lane[i - 1] ?? [x, z + 1],
        across = b === z && a !== x;
      for (const k of [-0.42, 0.42]) {
        const [u, v] = [x + (across ? 0.5 : k), z + (across ? k : 0.5)];
        if (i < lane.length - 1)
          add(
            round,
            u,
            surface + 0.07,
            v,
            0.13,
            0.18,
            0.13,
            k < 0 ? 0xe44332 : 0x2fae5f,
          );
      }
    }
  for (const [x, z, across] of bridges(s.level)) {
    // The deck lies on two stone heads, and the water runs through below it.
    const beam = (along, out, y, w, h, d, tint) =>
      add(
        detail,
        x + (across ? along : out),
        y,
        z + (across ? out : along),
        across ? w : d,
        h,
        across ? d : w,
        tint,
      );
    beam(0, 0, 0.03, 1.04, 0.12, 0.9, 0xe9eef2);
    beam(0, 0, -0.05, 1, 0.05, 0.84, 0x8796a8);
    for (const k of [-0.42, 0.42]) beam(k, 0, -0.12, 0.2, 0.18, 0.84, 0xa9a294);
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
  const count = s.history.at(-1 - ago)?.flows[e.id] ?? e.shipment;
  return Number.isInteger(count) && count > 0 && count <= s.level.ferry.load
    ? count
    : 0;
};
// One trip: load, cross, unload, return empty. Shares of the timetable.
const depart = 0.18,
  legs = [0.46, 0.69, 0.98],
  ease = (t) => t * t * (3 - 2 * t);
// What the boat of this line carries, what waits for the next one, and how far this trip
// is. The parcels on land follow the same clock.
// Stagger overlapping lifts so even a full load gets a visible arc.
export const landing = (k, n) =>
  legs[0] + 0.1 + ((legs[1] - legs[0] - 0.1) * k) / Math.max(1, n - 1);
// Behind the pier a belt takes the parcels one by one, at the pace of every other line.
// The others wait in a pile. How far they are from their turn says where they stand.
export const belt = (leg) => Math.max(0.004, leg / 1800);
export const beat = (leg) => 0.42 / belt(leg);
export const pile = (k, turns) => [
  (k % 2 ? 0.17 : -0.17) * Math.min(1, turns),
  0.14 * turns,
];
export function tripOf(s, e) {
  const { every } = s.level.ferry;
  return {
    full: load(s, e),
    waits: ready(s, e),
    every,
    phase: ((s.tick % every) + s.carry / rules.tickMs) / every,
    arrive: legs[0],
    empty: legs[1],
  };
}
// When the last package came to a quay, so it can be seen going to its place.
const came = new WeakMap();
// The arm of a quay follows its load from one place to the other. Without one it rests.
function arm(add, mesh, dock, from, to, f) {
  const [x, z] = dock.at(...mast),
    [a, b] = dock.at(...from.map((v, i) => v + (to[i] - v) * f)),
    [dx, dz] = [a - x, b - z],
    far = Math.hypot(dx, dz),
    turn = -Math.atan2(dz, dx),
    low = 1.02 + 0.2 * Math.sin(Math.PI * f);
  add(
    mesh,
    x + 0.3 * dx,
    crest + 0.13,
    z + 0.3 * dz,
    far + 0.5,
    0.1,
    0.12,
    0xffb52e,
    turn,
  );
  add(mesh, a, (crest + low) / 2, b, 0.04, crest - low, 0.04, 0x183457);
  add(mesh, a, low, b, 0.2, 0.12, 0.2, 0xe44332);
}
// Every boat on its way, or at its pier while no line uses it. The time is the turn of
// the game, so a boat stands still with the pause and never runs ahead of the rule.
// Every cube is one package: it hops over the rail when it is loaded or unloaded.
export function boats(s, add, mesh, part, reduce, rolling = () => 0) {
  const { every, load: room } = s.level.ferry;
  for (const lane of lanes(s.level)) {
    const e = s.edges.find((e) => sails({ ferry: { cells: lane } }, e.path)),
      way = e && key(e.path.find((p) => lane.some((q) => key(p) === key(q)))),
      cells = way && way !== key(lane[0]) ? [...lane].reverse() : lane,
      full = e ? load(s, e) : 0,
      waits = e ? ready(s, e) : 0,
      phase = ((s.tick % every) + (reduce ? 0 : part)) / every,
      [there, empty, back] = legs,
      // Without a load it stays at its pier.
      t = !full
        ? 0
        : reduce
          ? Number(!phase)
          : phase < there
            ? ease(Math.max(0, (phase - depart) / (there - depart)))
            : phase < empty
              ? 1
              : phase < back
                ? ease(1 - (phase - empty) / (back - empty))
                : 0,
      at = t * (cells.length - 1),
      i = Math.min(cells.length - 2, Math.floor(at)),
      [a, b] =
        cells.length > 1 ? [cells[i], cells[i + 1]] : [cells[0], cells[0]],
      x = a[0] + (b[0] - a[0]) * (at - i || 0),
      z = a[1] + (b[1] - a[1]) * (at - i || 0),
      along = a[1] === b[1],
      // The hull lies deeper with its load and rocks once when it touches the pier.
      heavy = !full
        ? 0
        : phase < there
          ? full * (reduce ? 1 : ease(Math.min(1, phase / depart)))
          : full * Math.max(0, 1 - (phase - there) / (empty - there)),
      knock = (phase - (phase < empty ? there : back)) / 0.09,
      sunk =
        surface +
        0.03 -
        0.07 * (heavy / room) -
        (reduce || !full || knock < 0 || knock > 1
          ? 0
          : 0.06 * Math.sin(2 * Math.PI * knock) * (1 - knock)),
      box = (l, y, o, w, h, d, tint) =>
        add(
          mesh,
          x + (along ? l : o),
          y + sunk,
          z + (along ? o : l),
          along ? w : d,
          h,
          along ? d : w,
          tint,
        ),
      cube = ([u, v, w]) => add(mesh, u, v, w, 0.24, 0.24, 0.24, 0xffbb00),
      deck = (k) => {
        const l = -0.24 + 0.27 * ((k >> 1) % 4),
          o = k % 2 ? 0.16 : -0.16;
        return [
          x + (along ? l : o),
          0.55 + sunk + 0.26 * (k >> 3),
          z + (along ? o : l),
        ];
      };
    // The arms at both ends of the lane lift what this trip really carries.
    const [home, away] = [cells[0], cells.at(-1)].map((c) => quay(s.level, c)),
      busy = full && !reduce,
      swing = (a, b, c) =>
        !busy || phase < a || phase > c
          ? 0
          : ease(phase < b ? (phase - a) / (b - a) : (c - phase) / (c - b));
    if (home) arm(add, mesh, home, [0, 0.88], [0, 0], swing(0, depart, there));
    if (away) arm(add, mesh, away, [0, 0], [1, 0], swing(there, empty, back));
    // A short wake behind it, only while it really moves. An empty boat hardly has one,
    // and it dies away before the pier.
    const sailing = t > 0.04 && t < 0.96,
      ahead = (phase < empty ? 1 : -1) * Math.sign(b[0] - a[0] + b[1] - a[1]);
    const foam = (phase < empty ? 1 : 0.6) * Math.sin(Math.PI * t) ** 0.5;
    for (let k = 0; !reduce && sailing && k < (phase < empty ? 3 : 1); k++)
      for (const side of [-1, 1])
        add(
          mesh,
          x + (along ? -ahead * (0.85 + 0.24 * k) : side * (0.2 + 0.11 * k)),
          surface + 0.03,
          z + (along ? side * (0.2 + 0.11 * k) : -ahead * (0.85 + 0.24 * k)),
          foam * (along ? 0.22 : 0.09 - 0.02 * k),
          0.02,
          foam * (along ? 0.09 - 0.02 * k : 0.22),
          0xffffff,
        );
    // The bow pushes a small wave to both sides.
    for (const side of !reduce && sailing ? [-1, 1] : [])
      add(
        mesh,
        x + (along ? ahead * 0.76 : side * 0.26),
        surface + 0.04,
        z + (along ? side * 0.26 : ahead * 0.76),
        foam * (along ? 0.08 : 0.26),
        0.03,
        foam * (along ? 0.26 : 0.08),
        0xffffff,
        side * ahead * (along ? 0.5 : -0.5),
      );
    box(0, 0.2, 0, 1.44, 0.3, 0.72, 0xe44332);
    box(0, 0.38, 0, 1.52, 0.07, 0.8, 0xffffff);
    // One marked place for every package that fits.
    for (let k = 0; k < Math.min(8, room); k++) {
      const [u, , w] = deck(k);
      add(mesh, u, 0.42 + sunk, w, 0.22, 0.03, 0.22, 0x8fb6c9);
    }
    box(-0.55, 0.6, 0, 0.28, 0.4, 0.56, 0xffffff);
    box(-0.55, 0.66, 0, 0.3, 0.12, 0.58, 0x2f7fe0);
    box(-0.55, 0.92, 0, 0.15, 0.28, 0.15, 0x183457);
    if (!e) continue;
    const first = e.path.findIndex((p) => key(p) === key(cells[0])),
      pier = (p, k) =>
        home
          ? berth(home, k)
          : p && [
              p[0] + (k % 2 ? 0.17 : -0.17),
              0.32 + 0.28 * ((k >> 1) % 4),
              p[1] + (k >> 3 ? 0.3 : 0.02),
            ],
      from = e.path[first - 1],
      to = e.path[first + cells.length],
      // Where box k comes down on a pier that the last trip has left empty.
      down = (k) => {
        const ms = (landing(k, full) - landing(0, full)) * every * rules.tickMs,
          leg = e.path.length - 1 - first - cells.length,
          [side, up] = leg ? pile(k, Math.max(0, k - ms / beat(leg))) : [0, 0];
        return to && [to[0] + side, 0.33 + up, to[1]];
      },
      hop = (f, start, end) => {
        if (!start || !end)
          return cube(f < 1 ? (start ?? end) : (end ?? start));
        cube(
          start.map(
            (v, j) =>
              v +
              (end[j] - v) * f +
              (j === 1 ? 0.7 * Math.sin(Math.PI * f) : 0),
          ),
        );
      };
    // Only the committed shipment boards. Waiting stock can still take another exit.
    for (let k = 0; k < full; k++) {
      if (reduce) {
        if (!phase) cube(deck(k));
      } else if (phase < depart) {
        const start = ((depart - 0.1) * k) / Math.max(1, full - 1);
        hop(
          Math.min(1, Math.max(0, (phase - start) / 0.1)),
          pier(from, k),
          deck(k),
        );
      } else {
        const left = landing(k, full) - phase;
        if (left > 0) hop(Math.max(0, 1 - left / 0.1), deck(k), down(k));
      }
    }
    const here = waits - rolling(e),
      now = s.tick + (reduce ? 0 : part),
      last = came.get(e);
    if (!last || last.count !== here || last.at > now)
      came.set(e, { count: here, at: last && here > last.count ? now : -9 });
    const walked = reduce ? 1 : Math.min(1, now - came.get(e).at);
    for (let k = 0; k < here; k++)
      if (from)
        hop(k < here - 1 ? 1 : walked, [from[0], 0.38, from[1]], pier(from, k));
  }
}
// Where a cube may be on this line now: up to the pier, and beyond it only after the
// boat has landed.
export function afloat(s, e) {
  const wet = e.path.map((p) => sails(s.level, [p])),
    first = wet.indexOf(true),
    last = wet.lastIndexOf(true),
    landed = s.tick % s.level.ferry.every >= s.level.ferry.every / 2 - 1;
  const waiting = ready(s, e) > 0,
    delivered = landed && load(s, e) > 0;
  return (t) => (waiting && t < first - 1) || (delivered && t > last + 0.6);
}
// No other boat leaves before the end after this one.
const last = ({ level, stage, stageTicks }, left) => {
  const rest =
    level.stages.slice(stage).reduce((v, a) => v + a.ticks, 0) - stageTicks;
  return level.timed && left <= rest && left + level.ferry.every > rest;
};
// The sign over the water: a place for every package the boat takes, filled by those
// that are on board or wait for it, and a bar that fills up to the next trip. The last
// one carries the cup. It never takes a tap.
export function boatSigns(s, view, box, blamed) {
  const used = s.edges.filter((e) => sails(s.level, e.path)),
    signs = [...box.querySelectorAll(".trip:not(.toll)")],
    taken = [];
  for (const [i, e] of used.entries()) {
    let el = signs[i];
    if (!el) {
      el = document.createElement("span");
      el.className = "trip";
      el.role = "img";
      box.append(el);
    }
    const left = nextTrip(s),
      cells = e.path.filter((p) => sails(s.level, [p])),
      [x, y] = cells[cells.length >> 1],
      [u, v] = view.project(x, y, 2.7),
      { every, load: room } = s.level.ferry,
      out = !!load(s, e) && (s.tick % every) / every < legs[1],
      count = out ? load(s, e) : ready(s, e),
      words =
        (last(s, left) ? "Son vapur. " : "") +
        (out ? "Yolda " : left + " tur sonra kalkar, ") +
        count +
        "/" +
        room +
        " paket";
    el.classList.toggle("short", !!blamed?.includes(e));
    el.classList.toggle("final", !!last(s, left));
    if (el.ariaLabel !== words) {
      el.ariaLabel = words;
      while (el.children.length < room) el.append(document.createElement("u"));
      [...el.children].forEach((c, k) =>
        c.classList.toggle("lost", k >= count),
      );
    }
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
