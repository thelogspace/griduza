import { rules as r } from "./config.js";
import { lengthen, weeks } from "./endless.js";
export const cell = (n) => [n.x, n.y];
// Junctions stand apart from the buildings: they are a piece of road, they hold nothing
// and have no name. A line may end at one like at a building.
export const node = (s, id) =>
  s.nodes.find((n) => n.id === id) ??
  s.joints.find((n) => n.id === id) ??
  spot(id);
// A stage rate is one number for every producer, or a map keyed by producer id.
export const rateOf = (stage, n) =>
  n.type !== "P"
    ? 0
    : typeof stage.rate === "number"
      ? stage.rate
      : stage.rate?.[n.id];
const builtHubs = (s) =>
  s.nodes.filter((n) => n.built && n.type === "H" && !n.store);
export const hubsLeft = (s) =>
  (s.level.hubs ?? 0) +
  s.gifts.hub -
  builtHubs(s).filter((n) => !n.paid).length;
// Inner cells of a line. Its two ends are buildings.
const inner = (e) => e.path.slice(1, -1).map(String);
export const bridgesLeft = (s) => {
  const cells = s.edges.flatMap(inner);
  return (
    (s.level.bridges ?? 0) +
    s.gifts.bridge -
    (cells.length - new Set(cells).size)
  );
};
// Cells where a line runs straight and carries no bridge yet, with its axis.
function crossings(s) {
  const found = new Map();
  if (bridgesLeft(s) <= 0) return found;
  for (const { path } of s.edges)
    for (let i = 1; i < path.length - 1; i++) {
      const [a, p, b] = [path[i - 1], String(path[i]), path[i + 1]];
      const axis = a[0] === b[0] ? "y" : a[1] === b[1] ? "x" : null;
      found.set(p, found.has(p) ? null : axis);
    }
  return found;
}
// A producer and a city have a colour. A hub and a junction take that of their network.
const coloured = (n) => ["P", "C"].includes(n.type);
export function kindOf(s, n) {
  const own = coloured(n) ? n : network(s, n).find(coloured);
  return own && (own.kind ?? 0);
}
const works = (a, n) => a.demand[n.id] > 0 || rateOf(a, n) > 0;
// A building that has opened stays open, also while it rests and makes or asks nothing.
export const isActive = ({ level, stage }, n) =>
  ["H", "R"].includes(n.type) ||
  level.stages.slice(0, stage + 1).some((a) => works(a, n));
// True for a building that opens at the start of the next stage.
export function opensNext(s, n) {
  const next = s.level.stages[s.stage + 1];
  return !n.active && !!next && works(next, n);
}
// The stage, counted from one, in which a closed building first opens.
export const opensAt = (s, n) =>
  1 + s.level.stages.findIndex((a, i) => i > s.stage && works(a, n));
// A line that crosses water at a pier goes by boat. The boat takes what is ready, up to
// its load, and only on its own turns. Nothing waits in the boat between two trips.
// The maps on which the light changes with the stage.
export const nights = ["night-shift", "night-hub"];
// Asked many times in every turn, so the water of a map is looked up and not searched.
const seas = new WeakMap(),
  wet = ([x, y]) => 100 * y + x;
export function sails({ ferry }, path) {
  if (!ferry) return false;
  if (!seas.has(ferry)) seas.set(ferry, new Set(ferry.cells.map(wet)));
  return path.some((p) => seas.get(ferry).has(wet(p)));
}
export const capOf = (s, path, to) =>
  sails(s.level, path)
    ? s.level.ferry.load
    : ends(s, to).some((n) => n.type === "H")
      ? r.trunk
      : r.branch;
// Turns from now to the next trip, at least one.
export const nextTrip = (s) => {
  const { every } = s.level.ferry;
  return every - (s.tick % every);
};
const inside = (s, p) =>
  Array.isArray(p) &&
  p.length === 2 &&
  p.every((x) => Number.isInteger(x) && x >= 0 && x < s.level.size);
const same = (a, b) => String(a) === String(b);
const dirs = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];
// What a map has to build: always, never, or from one of its stages on,
// counted from one.
export const opened = ({ level, stage }, what) => {
  const from = level[what] ?? (what === "store" && level.timed);
  return from > 1 ? stage + 1 >= from : !!from;
};
// A cell with nothing on it.
export const vacant = (s, p) => inside(s, p) && !blocked(s).has(String(p));
// The line a depot can be put into. Its way stays, the depot stands in the middle.
export const under = (s, { x, y }) =>
  !sails(s.level, [[x, y]]) &&
  s.edges.find(
    (e) =>
      inner(e).includes(x + "," + y) &&
      ![e.from, e.to].some((id) => node(s, id).store),
  );
// "x,y" stands for a place on a road, where a building has its name. It looks like the
// junction that a line would make there.
const spot = (id) => {
  const [x, y] = String(id).split(",").map(Number);
  return Number.isInteger(y)
    ? { id, type: "J", x, y, active: true }
    : undefined;
};
const joint = (s, p) => s.joints.find((n) => same(cell(n), p));
// The line that a junction can be put into: a single one on plain ground. Boats, bridges
// and the gate let nobody in.
export const cuttable = (s, p) => {
  const [line, more] = s.edges.filter((e) => inner(e).includes(String(p)));
  return line &&
    !more &&
    opened(s, "joints") &&
    !sails(s.level, line.path) &&
    !s.level.gate?.cells.some((q) => same(p, q))
    ? line
    : undefined;
};
// Where a new line may begin or end on the road.
export const forks = (s, p) => joint(s, p) ?? cuttable(s, p);
const outs = (s, id) => s.edges.filter((e) => e.from === id),
  ins = (s, id) => s.edges.filter((e) => e.to === id);
// The buildings behind a junction, and those before it. A building is its own.
export const ends = (s, n) =>
  n.type === "J" ? onward(s, n).flatMap((e) => ends(s, node(s, e.to))) : [n];
export const sources = (s, n) =>
  n.type === "J"
    ? onward(s, n, "to").flatMap((e) => sources(s, node(s, e.from)))
    : [n];
// The pieces of road that leave a junction, or that come in. At a place without one it
// is the line that runs through.
export const onward = (s, { id, x, y }, side = "from") => {
  const here = joint(s, [x, y])?.id ?? id;
  return here.includes(",")
    ? s.edges.filter((e) => inner(e).includes(here))
    : s.edges.filter((e) => e[side] === here);
};
// The buildings that the lines out of this one lead to, and those its lines come from.
export const behind = (s, id) => [
  ...new Set(outs(s, id).flatMap((e) => ends(s, node(s, e.to)))),
];
export const before = (s, id) => [
  ...new Set(ins(s, id).flatMap((e) => sources(s, node(s, e.from)))),
];
// A line may begin here.
export const sends = (n) => ["P", "H", "J"].includes(n.type) || !!n.relay;
// Whether anything that leaves one place can come to the other.
const reaches = (s, a, b) =>
  a === b || outs(s, a).some((e) => reaches(s, e.to, b));
// A line in two parts with something between them. Each keeps what was paid for its own
// cells, its width and its order. The first one also keeps its name.
function cut(s, line, p, id) {
  const { to, path, wide, cost } = line,
    k = path.findIndex((q) => same(q, p)),
    free = cost === (wide ? widening(line) : 0),
    part = (e) => ({
      ...e,
      cost: (free ? 0 : widening(e)) + (wide ? widening(e) : 0),
    }),
    rest = { ...line };
  delete rest.first;
  return [
    ...s.edges.map((e) =>
      e === line ? part({ ...line, to: id, path: path.slice(0, k + 1) }) : e,
    ),
    part({ ...rest, id: s.nextId, from: id, to, path: path.slice(k) }),
  ];
}
// What a line carries follows from where it leads, also behind a junction.
function measure(s) {
  s.edges = s.edges.map((e) => {
    const cap = capOf(s, e.path, node(s, e.to)) * (e.wide ? 2 : 1);
    return cap === e.cap ? e : { ...e, cap, flow: Math.min(cap, e.flow) };
  });
}
// The same line between real ends: a place on a road becomes a junction there. This is
// done on a copy, so a line that is refused leaves nothing behind.
function joined(s, c) {
  const run = { ...s },
    line = { ...c };
  for (const end of ["from", "to"]) {
    if (!String(c[end]).includes(",")) continue;
    const p = cell(spot(c[end])),
      there = joint(run, p),
      road = !there && cuttable(run, p);
    if (!there && !road) return;
    line[end] = there?.id;
    if (there) continue;
    let i = 1;
    while (node(run, "j" + i)) i++;
    line[end] = "j" + i;
    const [x, y] = p;
    run.edges = cut(run, road, p, line[end]);
    run.nextId++;
    run.joints = [
      ...run.joints,
      { id: line[end], type: "J", x, y, rr: 0, active: true },
    ];
  }
  return { run, line };
}
// What is sold with a line: every piece of road that then comes from nowhere or leads
// nowhere.
export function sold(s, line) {
  const gone = new Set([line]);
  for (const e of gone)
    for (const { id } of [e.from, e.to].map((id) => node(s, id))) {
      const [into, out] = [ins(s, id), outs(s, id)].map((list) =>
        list.filter((o) => !gone.has(o)),
      );
      if (s.joints.some((j) => j.id === id) && !(into.length && out.length))
        for (const o of [...into, ...out]) gone.add(o);
    }
  return [...gone];
}
// A junction that only one road goes through is taken out again.
function heal(s) {
  for (const { id } of s.joints) {
    const [a, more] = ins(s, id),
      [b, other] = outs(s, id);
    if (more || other || (a && b && !a.wide !== !b.wide)) continue;
    s.joints = s.joints.filter((j) => j.id !== id);
    if (a && b)
      s.edges = s.edges.flatMap((e) =>
        e === b
          ? []
          : e === a
            ? {
                ...a,
                to: b.to,
                path: [...a.path, ...b.path.slice(1)],
                cost: a.cost + b.cost,
              }
            : e,
      );
  }
  measure(s);
}
// A gate in the mountains stays shut until a line is paid for that goes through it. It
// is then open for the whole game, even without that line.
export const shut = (s) => (s.level.gate && !s.gate ? s.level.gate.cells : []);
export const opens = (s, path) =>
  shut(s).some((p) => path.some((q) => same(p, q)));
function blocked(s) {
  return new Set(
    [
      ...s.level.obstacles,
      ...shut(s),
      ...s.nodes.map(cell),
      ...s.joints.map(cell),
      ...s.edges.flatMap((e) => e.path.slice(1, -1)),
    ].map(String),
  );
}
export function createState(level, grant = level.grant ?? r.grant) {
  const nodes = level.nodes.map((n) => ({
    ...n,
    stock: 0,
    cap: r.storage[n.type],
    rr: 0,
    active: true,
  }));
  const s = {
    schema: 1,
    level,
    levelId: level.id,
    levelVersion: level.version,
    seed: level.seed,
    grant,
    credits: grant,
    spent: 0,
    peak: 0,
    stage: 0,
    tick: 0,
    speed: 0,
    total: 0,
    elapsed: 0,
    carry: 0,
    nodes,
    edges: [],
    joints: [],
    nextId: 1,
    undo: null,
    gate: false,
    // The network changed after the last tick.
    edited: false,
    completed: false,
    notice: 0,
    gifts: { hub: 0, bridge: 0 },
    earned: 0,
    stageTicks: 0,
    choosing: false,
    lost: null,
    // What had been delivered by the end of every finished week.
    weeks: level.endless ? [] : undefined,
    // Set only while a lost week is tried again: the turn of the real loss, and what
    // the cities had by then. Neither this nor the count below is ever stored.
    trial: undefined,
    got: undefined,
    log: level.hold ? {} : undefined,
    // A timed level: what every city asked for and got in each of its periods.
    tally: level.timed ? level.stages.map(() => ({})) : undefined,
    drawn: level.timed ? level.stages.map(() => 0) : undefined,
  };
  if (
    !Number.isInteger(level.size) ||
    level.size < 1 ||
    level.size > 24 ||
    !Number.isInteger(grant) ||
    grant < 0 ||
    new Set(nodes.map((n) => n.id)).size !== nodes.length ||
    blocked(s).size !==
      nodes.length + level.obstacles.length + shut(s).length ||
    !level.obstacles.every((p) => inside(s, p)) ||
    !nodes.every((n) => inside(s, cell(n)) && n.id && n.cap > 0) ||
    !level.stages.length ||
    !level.stages.every(
      (a) =>
        [
          ...nodes.filter((n) => n.type === "P").map((n) => rateOf(a, n)),
          ...(level.timed ? [a.ticks] : [a.target, a.min]),
        ].every(
          (v) =>
            Number.isInteger(v) &&
            v >= (level.endless || level.hold || level.timed ? 0 : 1),
        ) &&
        (level.timed || a.min <= 100) &&
        nodes.every(
          (n) =>
            n.type !== "C" ||
            (Number.isInteger(a.demand[n.id]) && a.demand[n.id] >= 0),
        ),
    )
  )
    throw Error("Geçersiz seviye");
  begin(s);
  // A level can start with lines. They cost nothing, so deleting them refunds nothing.
  for (const line of level.edges ?? []) {
    if (!validateCommand(s, { ...line, type: "BUILD_EDGE" }).ok)
      throw Error("Geçersiz seviye");
    addEdge(s, line, 0);
  }
  return s;
}
// A second lane costs what the way itself costs, also on a line that came for free.
export const widening = (e) => (e.path.length - 1) * r.step;
// Whether a player paid for the ground of this line. Some lines are given by the map.
export const priced = (e) => e.cost > (e.wide ? widening(e) : 0);
// What another way asks for: only the cells that change are paid and given back.
export function change(e, path) {
  const [old, now] = [e.path, path].map((p) => p.map(String)),
    step = r.step * (e.wide ? 2 : 1),
    fresh = priced(e) ? now.filter((p) => !old.includes(p)) : now.slice(1),
    gone = priced(e) ? old.filter((p) => !now.includes(p)) : [];
  return {
    build: fresh.length * step,
    refund: Math.floor(gone.length * step * r.refund),
  };
}
// The other lines that leave the same building.
export const siblings = (s, { id, from }) =>
  s.edges.filter((e) => e.from === from && e.id !== id);
const widened = (e) => ({
  ...e,
  wide: true,
  cap: e.cap * 2,
  cost: e.cost + widening(e),
});
function addEdge(s, { from, to, path }, cost) {
  s.edges = [
    ...s.edges,
    {
      id: s.nextId++,
      from,
      to,
      path: structuredClone(path),
      cost,
      flow: 0,
      cap: capOf(s, path, node(s, to)),
    },
  ];
}
// Hubs the player places are free, but a level allows only a few.
export function addHub(s, { x, y, paid, store }, id) {
  const hub = { id, type: "H", x, y, built: true, paid: !!paid, active: true },
    cap = store ? r.store.cap : r.storage.H;
  if (store) hub.store = true;
  s.nodes = [
    ...s.nodes,
    { ...hub, stock: 0, cap, rr: 0, rate: 0, demand: 0, wait: 0 },
  ];
}
export function addLab(s, { x, y, mode = "need" }) {
  const lab = { id: "lab", type: "R", x, y, built: true, active: true, mode },
    still = { stock: 0, cap: 1, rr: 0, rate: 0, demand: 0, wait: 0 };
  s.nodes = [...s.nodes, { ...lab, ...still }];
}
// True once the player has changed or run the level.
export const started = (s) =>
  !!(
    s.tick ||
    s.spent ||
    builtHubs(s).length ||
    s.edges.length !== (s.level.edges?.length ?? 0)
  );
export function begin(s) {
  s.history = [];
  s.pressure = 0;
  s.clearTicks = 0;
  s.bottleneck = false;
  for (const e of s.edges) e.flow = 0;
  s.stageDelivered = 0;
  s.stageTicks = 0;
  s.ratio = null;
  // What every city got since the week began.
  if (s.level.endless) s.got = {};
  if (s.level.endless && s.stage >= weeks) lengthen(s.level, s.stage);
  const a = s.level.stages[s.stage];
  for (const n of s.nodes) {
    n.rate = rateOf(a, n);
    n.demand = a.demand[n.id] ?? 0;
    n.active = isActive(s, n);
    n.unmet = 0;
    n.wait ??= 0;
  }
}
// Try the player's layout with the selected stage rates and the stock on hand.
// A fresh ten-tick window keeps old delivery counts out of the comparison. With
// some ticks before it, the stock on hand no longer hides a flow that is too thin.
export function trial(s, stage, before = 0) {
  const run = structuredClone(s);
  run.stage = stage;
  run.speed = 1;
  run.notice = 0;
  begin(run);
  // Reaching the target must not end this copy.
  if (before) run.stageDelivered = -Infinity;
  for (let i = 0; i < before; i++) tick(run);
  const cities = run.nodes.filter((n) => n.demand > 0);
  const results = cities.map((n) => ({
    id: n.id,
    delivered: 0,
    need: n.demand * 10,
  }));
  for (let i = 0; i < 10; i++) {
    tick(run);
    cities.forEach((n, index) => {
      results[index].delivered += n.demand - n.unmet;
    });
  }
  return { cities: results, percent: Math.floor(100 * run.ratio) };
}
// Two networks side by side need the same start. The commands are laid on a copy with
// empty stores and no history, played until it settles, and then ten turns are
// counted: what every city gets and what every factory could make and really sends.
export function fair(s, commands = [], stage = s.stage + Number(!!s.notice)) {
  const run = structuredClone(s),
    steps = [];
  Object.assign(run, { stage, notice: 0, completed: false, credits: Infinity });
  begin(run);
  for (const c of commands) {
    const { ok, cost } = applyCommand(run, c);
    if (!ok) return;
    steps.push({ ...c, cost });
  }
  for (const n of run.nodes) n.stock = n.wait = n.rr = 0;
  for (const n of run.joints) n.rr = 0;
  begin(run);
  run.stageDelivered = -Infinity;
  run.speed = 1;
  for (let i = 0; i < 40; i++) tick(run);
  const count = (list, of) =>
      Object.fromEntries(list.map((n) => [n.id, { id: n.id, ...of(n) }])),
    cities = count(
      run.nodes.filter((n) => n.demand > 0),
      (n) => ({ delivered: 0, need: n.demand * 10 }),
    ),
    makers = count(
      run.nodes.filter((n) => n.rate > 0),
      (n) => ({ sent: 0, made: n.rate * 10 }),
    );
  for (let i = 0; i < 10; i++) {
    tick(run);
    for (const n of run.nodes)
      if (cities[n.id]) cities[n.id].delivered += n.demand - n.unmet;
    for (const e of run.edges)
      if (makers[e.from]) makers[e.from].sent += e.flow;
  }
  return {
    run,
    steps,
    cost: steps.reduce((sum, c) => sum + c.cost, 0),
    cities: Object.values(cities),
    makers: Object.values(makers),
  };
}
// The same try with one hub upgraded first. Spends nothing.
export function trialUpgrade(s, id, stage) {
  const run = structuredClone(s);
  upgrade(node(run, id));
  return trial(run, stage);
}
// The same try with lines built or deleted first. The real game gets no command.
export function trialLine(s, commands, stage) {
  const run = structuredClone(s);
  if ([commands].flat().every((c) => applyCommand(run, c).ok))
    return trial(run, stage);
}
// What every city would have got after each of the next ten turns while nobody
// touches the game. Shorter where the stage, the week or the game ends before that.
export function nextTurns(s) {
  if (s.notice || s.choosing || s.completed) return;
  const run = structuredClone(s),
    turns = [{}];
  while (turns.length < 11 && !run.notice && !run.choosing && !run.completed) {
    run.speed = 1;
    tick(run);
    const got = { ...turns.at(-1) };
    for (const n of run.nodes)
      if (n.demand) got[n.id] = (got[n.id] ?? 0) + n.demand - n.unmet;
    turns.push(got);
  }
  return turns;
}
// What a wider line or a bigger hub would deliver, on two copies that start alike and run side by
// side. Both stop where the week or the game would end. Only the last ten ticks
// count, because cubes in store hide what the factories can really keep up.
export const trialWiden = (s, id) => trialPay(s, { type: "WIDEN_LINE", id });
export function trialPay(s, command) {
  const runs = [false, true].map((paid) => {
    const run = structuredClone(s);
    run.credits = Infinity;
    if (paid) for (const c of [command].flat()) applyCommand(run, c);
    run.speed = 1;
    return { run, log: [] };
  });
  for (let i = 0; i < 30; i++) {
    if (runs.some(({ run }) => run.completed || run.choosing)) break;
    for (const { run, log } of runs) {
      tick(run);
      log.push(run.nodes.map((n) => n.demand - n.unmet));
    }
  }
  const [now, then] = runs.map(({ run, log }) => ({
    cities: run.nodes.flatMap((n, i) =>
      n.demand > 0
        ? [
            {
              id: n.id,
              delivered: log.slice(-10).reduce((v, l) => v + l[i], 0),
            },
          ]
        : [],
    ),
  }));
  const ticks = Math.min(10, runs[0].log.length);
  return { ticks, fullSample: ticks === 10, now, then };
}
function upgrade(hub) {
  hub.cap += r.upgradeCap;
  hub.upgraded = true;
}
// The shortest line, with bridges only where they save a real detour.
export function route(s, from, to, eager) {
  const plain = search(s, from, to, new Map()),
    cross = crossings(s);
  if (!cross.size || !bridgesLeft(s)) return plain;
  const over = search(s, from, to, cross);
  // Who asked for a bridge gets it wherever it saves a cell.
  const save = eager ? 2 : 6;
  return !plain.length || over.length + save <= plain.length ? over : plain;
}
// A second line for the campaign: same price, other cells. The same search from
// the other end finds it. Nothing when there is no such line. The endless map has
// bridges instead: there the other line is the one that needs none.
export function alternative(s, from, to, first) {
  if (s.levelId === "intro") return;
  // The two ways over the mountains: the short pass and the road in the west.
  const gap = s.levelId === "seasons" && first.find((p) => p[1] === 6)?.[0];
  if (gap === 0 || gap === 6) {
    const { level } = s,
      shut = { ...level, obstacles: [...level.obstacles, [gap, 6]] },
      round = search({ ...s, level: shut }, from, to, new Map());
    return round.length &&
      validateCommand(s, { type: "BUILD_EDGE", from, to, path: round }).ok
      ? round
      : undefined;
  }
  if (s.level.endless) {
    if (!bridgeCells(s, first).length) return;
    const plain = search(s, from, to, new Map());
    return plain.length ? plain : undefined;
  }
  // On a map with boats the other way is the road, or the boat instead of the road.
  if (s.level.ferry) {
    const { cells } = s.level.ferry;
    if (!sails(s.level, first))
      return cells
        .map((p) => through(s, from, to, p))
        .filter(Boolean)
        .sort((a, b) => a.length - b.length)[0];
    const level = { ...s.level, obstacles: [...s.level.obstacles, ...cells] },
      road = search({ ...s, level }, from, to, new Map());
    if (road.length) return road;
  }
  // Before a shut gate the other way is the one that opens it.
  const short = shut(s).length ? gated(s, from, to) : [];
  if (short.length && !opens(s, first)) return short;
  const path = search(s, to, from, new Map()).reverse();
  if (
    path.length === first.length &&
    String(path) !== String(first) &&
    validateCommand(s, { type: "BUILD_EDGE", from, to, path }).ok
  )
    return path;
}
// The way that pays for the gate, or nothing where it leads elsewhere.
export function gated(s, from, to) {
  const path = search({ ...s, gate: true }, from, to, new Map());
  return opens(s, path) &&
    validateCommand(
      { ...s, credits: Infinity },
      { type: "BUILD_EDGE", from, to, path },
    ).ok
    ? path
    : [];
}
// A line through one cell that the player picked: two searches that join there. The
// first half closes its cells for the second one, so both orders are tried. The
// whole line has to pass the usual check. Nothing here does not prove that no such
// line exists.
export function through(s, from, to, [x, y]) {
  if (opens(s, [[x, y]])) s = { ...s, gate: true };
  const here = String([x, y]);
  if (
    s.nodes.some((n) => String(cell(n)) === here) ||
    s.level.obstacles.some((p) => String(p) === here) ||
    s.edges.some((e) => e.path.some((p) => String(p) === here))
  )
    return;
  const nodes = [...s.nodes, { id: "via", x, y }],
    halves = (a, b, path = []) => {
      const run = { ...s, nodes, edges: [...s.edges, { path }] };
      return [
        search(run, a, b, new Map()),
        search(run, b, a, new Map()).reverse(),
      ].filter((p) => p.length);
    },
    found = [];
  for (const [a, b] of [
    [from, to],
    [to, from],
  ])
    for (const one of halves(a, "via"))
      for (const two of halves("via", b, one)) {
        const path = [...one, ...two.slice(1)];
        if (a === to) path.reverse();
        const c = { type: "BUILD_EDGE", from, to, path };
        if (validateCommand({ ...s, credits: Infinity }, c).ok)
          found.push(path);
      }
  return found.sort((a, b) => a.length - b.length)[0];
}
// The way without one of its cells, which stays free for a later line. Only this one
// search leaves the cell out. The map, the save and the next line know nothing of it.
export function around(s, from, to, cell) {
  const level = { ...s.level, obstacles: [...s.level.obstacles, cell] };
  return route({ ...s, level }, from, to);
}
// A finger aims at the roof of a building, and that covers the ground behind it. A
// drawn line then goes round the last cells. The straight way takes their place. A
// bend in front of the building is in plain sight, so the player meant it.
export function unhook(path) {
  const [x, y] = path.at(-1),
    k = path.findIndex(([u, v], i) => {
      const far = Math.abs(u - x) + Math.abs(v - y);
      return (
        far <= 3 &&
        path.length - 1 - i > far &&
        ((v === y && path.slice(i).every((q) => q[1] <= y)) ||
          (u === x && path.slice(i).every((q) => q[0] <= x)))
      );
    });
  if (k < 0) return path;
  const out = path.slice(0, k + 1);
  while (String(out.at(-1)) !== String([x, y])) {
    const [u, v] = out.at(-1);
    out.push([u + Math.sign(x - u), v + Math.sign(y - v)]);
  }
  return out;
}
// Cells where this line would pass over one that stands already.
export function bridgeCells(s, path) {
  const used = new Set(s.edges.flatMap(inner));
  return path.slice(1, -1).filter((p) => used.has(String(p)));
}
function search(s, from, to, cross) {
  const [a, b] = [from, to].map((id) => node(s, id));
  if (!a || !b || a === b) return [];
  // Cells are plain numbers here. The search runs many times for one offer.
  const { size } = s.level,
    at = (p) => p[1] * size + p[0],
    out = (path) => path.map((v) => [v % size, Math.floor(v / size)]),
    wall = new Set(s.level.obstacles.map(at)),
    over = new Map(),
    end = at(cell(b)),
    left = bridgesLeft(s),
    q = [{ path: [at(cell(a))], dir: -1, turns: 0, bridges: 0 }],
    seen = [];
  for (const n of [...s.nodes, ...s.joints]) wall.add(at(cell(n)));
  for (const p of shut(s)) wall.add(at(p));
  for (const e of s.edges) for (const p of e.path.slice(1, -1)) wall.add(at(p));
  for (const [p, axis] of cross) over.set(at(p.split(",").map(Number)), axis);
  for (let i = 0; i < q.length; i++) {
    const { path, dir, turns, bridges } = q[i],
      last = path.at(-1),
      x = last % size,
      y = Math.floor(last / size),
      straight = path.length > 1 && over.get(last);
    for (let d = 0; d < 4; d++) {
      const [dx, dy] = dirs[d],
        t = turns + Number(dir !== -1 && dir !== d);
      if (t > r.maxTurns || (straight && d !== dir)) continue;
      if (x + dx < 0 || x + dx >= size || y + dy < 0 || y + dy >= size)
        continue;
      const p = last + dx + dy * size;
      if (p === end) return out([...path, p]);
      const axis = over.get(p),
        bridge = !!axis && axis !== (dx ? "x" : "y") && bridges < left,
        key = 4 * p + d;
      if ((wall.has(p) && !bridge) || seen[key] <= t || path.includes(p))
        continue;
      seen[key] = t;
      q.push({
        path: [...path, p],
        dir: d,
        turns: t,
        bridges: bridges + Number(bridge),
      });
    }
  }
  return [];
}
// The most that can be spent for two or three stars. A level can set its own
// limit for the third star without moving the second.
export const starLimit = (level, stars) =>
  stars < 3 ? level.goldBudget : (level.starBudget ?? level.goldBudget - 10);
// What the stars count: the most that stood in the network at one time while the clock
// ran. A line sold just before the end was still needed, so its refund brings no star.
export const paid = (s, cost = 0) => Math.max(s.peak ?? 0, s.spent + cost);
export const starsFor = (level, spent) =>
  [3, 2].find((stars) => spent <= starLimit(level, stars)) ?? 1;
// How many lines may leave a building, and how many may come in.
export const doors = (n) => (n.store ? 1 : n.type === "J" ? 3 : 2);
// One research centre on a map, for one question at a time. Getting ready for a rise
// needs a depot and a rise that is still to come.
export const labOf = (s) => s.nodes.find((n) => n.type === "R");
export const rising = (s, n) =>
  s.level.stages.some((a, i) => i > s.stage && a.demand[n.id] > n.demand);
export const rises = (s) => s.nodes.some((n) => rising(s, n));
export const studies = (s) => [
  "need",
  ...(s.nodes.some((n) => n.store) && rises(s) ? ["wave"] : []),
];
const invalid = (reasonKey) => ({ ok: false, reasonKey, cost: 0 });
const valid = (cost) => ({ ok: true, cost });
export function validateCommand(s, c) {
  if (c.type === "RESET_LEVEL") return valid(0);
  // The thirtieth week is the end of the game or, for whoever wants, only its middle.
  if (c.type === "GO_ON")
    return s.level.endless && s.completed && !s.lost && !s.trial
      ? valid(0)
      : invalid("finished");
  if (s.completed) return invalid("finished");
  if (c.type === "CHOOSE_GIFT")
    return offers(s).includes(c.gift) ? valid(0) : invalid("command");
  if (s.choosing) return invalid("command");
  if (c.type === "SET_SPEED")
    return [0, 1, 2].includes(c.speed) ? valid(0) : invalid("speed");
  if (c.type === "UNDO") return s.undo && !s.speed ? valid(0) : invalid("undo");
  if (c.type === "DELETE_EDGE") {
    const e = s.edges.find((e) => e.id === c.id);
    return e
      ? valid(
          -Math.floor(sold(s, e).reduce((v, o) => v + o.cost, 0) * r.refund),
        )
      : invalid("edge");
  }
  if (c.type === "UPGRADE_HUB") {
    const n = node(s, c.id);
    if (n?.type !== "H" || n.upgraded || s.level.timed) return invalid("hub");
    return s.credits >= r.upgrade ? valid(r.upgrade) : invalid("funds");
  }
  if (c.type === "PLACE_HUB" && c.store) {
    if (!opened(s, "store") || !under(s, c)) return invalid("line");
    return r.store.price <= s.credits ? valid(r.store.price) : invalid("funds");
  }
  if (c.type === "FIT_HUB") {
    const n = node(s, c.id);
    if (
      !s.level.timed ||
      n?.type !== "H" ||
      n.store ||
      n.part ||
      !["rack", "door"].includes(c.part)
    )
      return invalid("hub");
    return r.part.price <= s.credits ? valid(r.part.price) : invalid("funds");
  }
  if (c.type === "PLACE_HUB") {
    // Endless mode sells more hubs once the free ones are used.
    const price = hubsLeft(s) > 0 ? 0 : r.hubPrice;
    if (price && !s.level.endless) return invalid("hubs");
    if (!inside(s, [c.x, c.y]) || blocked(s).has(c.x + "," + c.y))
      return invalid("cell");
    return price <= s.credits ? valid(price) : invalid("funds");
  }
  if (c.type === "REMOVE_HUB") {
    const n = node(s, c.id);
    if (!n?.built) return invalid("hub");
    if (s.edges.some((e) => e.from === n.id || e.to === n.id))
      return invalid("linked");
    const worth =
      (n.upgraded ? r.upgrade : 0) +
      (n.paid ? r.hubPrice : 0) +
      (n.store ? r.store.price : 0) +
      (n.type === "R" ? r.lab.price : 0);
    return valid(worth ? -Math.floor(worth * r.refund) : 0);
  }
  if (c.type === "PLACE_LAB") {
    if (!opened(s, "lab") || labOf(s)) return invalid("lab");
    if (!vacant(s, [c.x, c.y])) return invalid("cell");
    return r.lab.price <= s.credits ? valid(r.lab.price) : invalid("funds");
  }
  if (c.type === "SET_LAB") {
    const lab = labOf(s);
    if (!lab || lab.mode === c.mode || !studies(s).includes(c.mode))
      return invalid("lab");
    return r.lab.swap <= s.credits ? valid(r.lab.swap) : invalid("funds");
  }
  // A terminal stands on a city that is open. What leaves through it goes to cities.
  if (c.type === "ADD_RELAY") {
    const n = node(s, c.id);
    if (!opened(s, "relay") || n?.type !== "C" || !n.active || n.relay)
      return invalid("relay");
    return r.relay.price <= s.credits ? valid(r.relay.price) : invalid("funds");
  }
  if (c.type === "REMOVE_RELAY") {
    if (!node(s, c.id)?.relay) return invalid("relay");
    return outs(s, c.id).length
      ? invalid("linked")
      : valid(-Math.floor(r.relay.price * r.refund));
  }
  // Only an empty hub that was free and has no lines goes to another cell.
  if (c.type === "MOVE_HUB") {
    const n = node(s, c.id);
    if (
      n?.type !== "R" &&
      (s.levelId !== "master" || !n?.built || n.paid || n.upgraded || n.stock)
    )
      return invalid("hub");
    if (s.edges.some((e) => e.from === n.id || e.to === n.id))
      return invalid("linked");
    return inside(s, [c.x, c.y]) && !blocked(s).has(c.x + "," + c.y)
      ? valid(0)
      : invalid("cell");
  }
  // Selling a line and building it again in one step: along another way, to another
  // city in the timed levels, from another source to the same city in level 7.
  if (c.type === "REROUTE_EDGE") {
    const e = s.edges.find((e) => e.id === c.id);
    if (!e) return invalid("edge");
    const from = c.from ?? e.from,
      to = c.to ?? e.to,
      again = from === e.from && to === e.to,
      switchCity =
        s.level.timed &&
        e.cost &&
        from === e.from &&
        to !== e.to &&
        node(s, e.to)?.type === "C" &&
        node(s, to)?.type === "C",
      allowed =
        switchCity ||
        (s.levelId === "rewire" &&
          to === e.to &&
          from !== e.from &&
          node(s, e.to).type === "C");
    if (again && !priced(e)) return invalid("ready");
    if (!again && (!allowed || e.wide)) return invalid("edge");
    if (String(e.path) === String(c.path)) return invalid("path");
    const built = validateCommand(
      { ...s, edges: s.edges.filter((o) => o !== e), credits: Infinity },
      { type: "BUILD_EDGE", from, to, path: c.path },
    );
    if (!built.ok) return built;
    if (e.wide && sails(s.level, c.path)) return invalid("narrow");
    const { build, refund } = change(e, c.path),
      cost = build + (built.toll ?? 0) - refund;
    return cost > s.credits
      ? invalid("funds")
      : { ...built, cost, build, refund };
  }
  // Which of the lines out of one building goes first. It costs nothing.
  if (c.type === "PUT_FIRST") {
    const e = s.edges.find((e) => e.id === c.id);
    return e && s.level.timed && siblings(s, e).length
      ? valid(0)
      : invalid("edge");
  }
  if (c.type === "WIDEN_LINE") {
    const e = s.edges.find((e) => e.id === c.id);
    if (
      !e ||
      e.wide ||
      !(s.level.endless || s.level.wide) ||
      sails(s.level, e.path)
    )
      return invalid("edge");
    return widening(e) <= s.credits ? valid(widening(e)) : invalid("funds");
  }
  if (c.type !== "BUILD_EDGE") return invalid("command");
  if ([c.from, c.to].some((id) => String(id).includes(","))) {
    const fork = joined(s, c);
    return fork
      ? validateCommand(fork.run, { ...c, ...fork.line })
      : invalid("fork");
  }
  const { from, to, path } = c,
    a = node(s, from),
    b = node(s, to);
  if (!a?.active || !b?.active || a === b) return invalid("direction");
  if (reaches(s, to, from)) return invalid("loop");
  // Behind a junction every source and every end has to fit. A depot also takes from a
  // hub or gives to one, and a city with a terminal gives to other cities.
  for (const x of sources(s, a))
    for (const y of ends(s, b))
      if (
        !(
          ["PH", "PC", "HC"].includes(x.type + y.type) ||
          (x.type + y.type === "HH" && (x.store || y.store)) ||
          (x.relay && y.type === "C")
        )
      )
        return invalid(
          x.type + y.type === "CC" && !x.relay ? "relay" : "direction",
        );
  const forked = a.type === "J" || b.type === "J";
  if (forked && sails(s.level, path ?? [])) return invalid("boat");
  const kinds = [kindOf(s, a), kindOf(s, b)];
  if (!kinds.includes(undefined) && kinds[0] !== kinds[1])
    return invalid("kind");
  if (s.edges.some((e) => e.from === from && e.to === to))
    return invalid("duplicate");
  if (
    s.edges.filter((e) => e.from === from).length >= doors(a) ||
    s.edges.filter((e) => e.to === to).length >= doors(b)
  )
    return invalid("ports");
  if (
    !Array.isArray(path) ||
    path.length < 2 ||
    !same(path[0], cell(a)) ||
    !same(path.at(-1), cell(b))
  )
    return invalid("path");
  const pays = opens(s, path),
    wall = blocked(pays ? { ...s, gate: true } : s),
    cross = crossings(s),
    left = bridgesLeft(s);
  let last,
    bridges = 0,
    turns = 0;
  for (const [i, p] of path.entries()) {
    if (!inside(s, p)) return invalid("path");
    if (i && i < path.length - 1 && wall.has(String(p))) {
      // Only straight across another line, and only with a bridge to spare.
      const [a, b] = [path[i - 1], path[i + 1]];
      const axis = a[0] === b[0] ? "y" : a[1] === b[1] ? "x" : null;
      const over = cross.get(String(p));
      if (!axis || !over || over === axis) return invalid("blocked");
      if (++bridges > left) return invalid("bridges");
      cross.delete(String(p));
    }
    wall.add(String(p));
    if (!i) continue;
    const dx = p[0] - path[i - 1][0],
      dy = p[1] - path[i - 1][1];
    if (Math.abs(dx) + Math.abs(dy) !== 1) return invalid("path");
    const dir = dx + 2 * dy;
    if (last && dir !== last && ++turns > r.maxTurns) return invalid("turns");
    last = dir;
  }
  const toll = pays ? s.level.gate.price : 0,
    cost = (path.length - 1) * r.step + toll;
  if (cost > s.credits) return invalid("funds");
  return {
    ...valid(cost),
    ...(bridges && { bridges }),
    ...(toll && { toll }),
  };
}
// Credits are offered every week: they buy a depot, a terminal or a wider line. Beside
// them stands the one right that this network can use now and that is worth more: a
// bridge where it opens or shortens a way, or a hub where a factory is down to its last exit.
export function offers(s) {
  if (!s.choosing) return [];
  const wants = s.nodes.filter(
      (n) => n.type === "C" && (n.wait > 0 || opensNext(s, n)),
    ),
    last = (n) =>
      n.type === "P" && s.edges.filter((e) => e.from === n.id).length === 1;
  return [
    ...(bridgesLeft(s) < 1 && wants.some((n) => bridgeHelps(s, n))
      ? ["bridge"]
      : hubsLeft(s) < 1 && wants.length && s.nodes.some(last)
        ? ["hub"]
        : []),
    "credits",
  ];
}
// Whether one more bridge leads to this city where nothing did, or saves six credits.
function bridgeHelps(s, city) {
  const more = { ...s, gifts: { ...s.gifts, bridge: s.gifts.bridge + 1 } };
  return s.nodes
    .filter((n) => n.type === "P" && n.active && kindOf(s, n) === city.kind)
    .some((n) => {
      const plain = search(s, n.id, city.id, new Map()),
        over = search(more, n.id, city.id, crossings(more));
      return over.length && (!plain.length || over.length + 3 <= plain.length);
    });
}
export const weekIncome = (s) =>
  r.weekIncome + Math.floor(s.stageDelivered / r.cubesPerCredit);
function earn(s, credits) {
  s.credits += credits;
  s.earned += credits;
}
export function applyCommand(s, c) {
  const result = validateCommand(s, c);
  if (!result.ok) return result;
  const { cost } = result;
  if (c.type === "RESET_LEVEL") {
    // The extra weeks belong to the run, not to a fresh attempt on its seed. So do the
    // waves of an earlier version.
    const level = s.level;
    Object.assign(
      s,
      createState(
        level.endless && level.stages.length > weeks
          ? { ...level, stages: level.stages.slice(0, weeks) }
          : (level.now ?? level),
      ),
    );
  } else if (c.type === "SET_SPEED") s.speed = c.speed;
  else if (c.type === "GO_ON") {
    s.completed = false;
    s.choosing = true;
    earn(s, weekIncome(s));
    lengthen(s.level, s.stage);
  } else if (c.type === "CHOOSE_GIFT") {
    if (c.gift === "credits") earn(s, r.gifts.credits);
    else s.gifts[c.gift] += r.gifts[c.gift];
    s.choosing = false;
    s.stage++;
    begin(s);
  } else if (c.type === "UNDO") {
    const u = s.undo;
    s.edges = u.edges;
    s.nodes = u.nodes;
    s.joints = u.joints;
    s.nextId = u.nextId;
    s.gate = u.gate;
    s.credits += u.cost;
    s.spent -= u.cost;
    if (u.hub) {
      const hub = node(s, u.hub.id);
      // The stored copy has no such mark when the hub was not upgraded before.
      delete hub.upgraded;
      Object.assign(hub, u.hub);
    }
    s.edited = u.edited;
    s.undo = u.back;
  } else {
    const { edges, nodes, joints, nextId, edited } = s,
      // Every step since the clock last ran can be taken back, one after another.
      back = s.undo,
      u = { edges, nodes, joints, nextId, edited, gate: s.gate, cost, back };
    s.undo = u;
    s.edited = true;
    reasons.delete(s);
    s.speed = 0;
    s.credits -= cost;
    s.spent += cost;
    if (c.type === "BUILD_EDGE") {
      if ([c.from, c.to].some((id) => String(id).includes(","))) {
        const { run, line } = joined(s, c);
        c = line;
        Object.assign(s, {
          edges: run.edges,
          joints: run.joints,
          nextId: run.nextId,
        });
      }
      const hub = [node(s, c.from), node(s, c.to)].find((n) => n.type === "H");
      if (hub && s.level.endless && kindOf(s, hub) === undefined) {
        // An unconnected hub may hold cubes of its former colour.
        u.hub = { ...hub };
        hub.stock = 0;
      }
      // The gate is not a part of the line, so selling the line pays nothing for it.
      if (result.toll) s.gate = true;
      addEdge(s, c, cost - (result.toll ?? 0));
      measure(s);
      // Only the tutorial starts by itself after the first line.
      if (s.levelId === "intro" && s.nextId === 2 && s.tick === 0) s.speed = 1;
    } else if (c.type === "DELETE_EDGE") {
      const gone = sold(
        s,
        s.edges.find((e) => e.id === c.id),
      );
      s.edges = s.edges.filter((e) => !gone.includes(e));
      heal(s);
    } else if (c.type === "REROUTE_EDGE") {
      if (result.toll) s.gate = true;
      const old = s.edges.find((e) => e.id === c.id),
        { from = old.from, to = old.to, path } = c,
        cost = (path.length - 1) * r.step;
      if (from === old.from && to === old.to) {
        // It stays the same line, with its width and its turn.
        const way = structuredClone(path),
          cap = capOf(s, path, node(s, to)),
          next = { ...old, path: way, cost, cap, flow: 0 };
        s.edges = s.edges.map((e) =>
          e !== old ? e : old.wide ? widened(next) : next,
        );
      } else {
        s.edges = s.edges.filter((e) => e !== old);
        addEdge(s, { from, to, path }, cost);
        heal(s);
      }
    } else if (c.type === "MOVE_HUB")
      s.nodes = s.nodes.map((n) =>
        n.id === c.id ? { ...n, x: c.x, y: c.y } : n,
      );
    else if (c.type === "PLACE_HUB") {
      let i = 1;
      while (node(s, "b" + i)) i++;
      const id = "b" + i,
        line = c.store && under(s, c);
      addHub(s, { ...c, paid: cost > 0 && !c.store }, id);
      if (line) {
        s.edges = cut(s, line, [c.x, c.y], id);
        s.nextId++;
        measure(s);
      }
    } else if (c.type === "PLACE_LAB") addLab(s, c);
    else if (["SET_LAB", "ADD_RELAY", "REMOVE_RELAY"].includes(c.type))
      s.nodes = s.nodes.map(({ relay, ...n }) => {
        const other = relay ? { ...n, relay } : n;
        if (c.type === "SET_LAB")
          return n.type === "R" ? { ...other, mode: c.mode } : other;
        if (n.id !== c.id) return other;
        return c.type === "ADD_RELAY" ? { ...n, relay: true } : n;
      });
    else if (c.type === "FIT_HUB")
      s.nodes = s.nodes.map((n) =>
        n.id === c.id ? { ...n, part: c.part, cap: n.cap + rackOf(c) } : n,
      );
    else if (c.type === "WIDEN_LINE")
      s.edges = s.edges.map((e) => (e.id === c.id ? widened(e) : e));
    else if (c.type === "PUT_FIRST") {
      const { from, first } = s.edges.find((e) => e.id === c.id);
      for (const list of ["nodes", "joints"])
        s[list] = s[list].map(({ ahead, ...n }) =>
          n.id === from || ahead === undefined ? n : { ...n, ahead },
        );
      s.edges = s.edges.map((e) => {
        if (e.from !== from) return e;
        const rest = { ...e, first: true };
        if (e.id !== c.id || first) delete rest.first;
        return rest;
      });
    } else if (c.type === "REMOVE_HUB")
      s.nodes = s.nodes.filter((n) => n.id !== c.id);
    else {
      const h = node(s, c.id);
      u.hub = { ...h };
      upgrade(h);
    }
    shelve(s);
  }
  return result;
}
// While the research centre gets ready for a wave, every depot holds twice as much.
// What is over that after another choice stays until a line takes it.
export const shelves = (s) => r.store.cap * (labOf(s)?.mode === "wave" ? 2 : 1);
export function shelve(s) {
  const cap = shelves(s);
  s.nodes = s.nodes.map((n) => (n.store && n.cap !== cap ? { ...n, cap } : n));
}
// What the fitting of a hub adds to its store.
export const rackOf = ({ part }) => (part === "rack" ? r.part.rack : 0);
export const output = (n) =>
  n.store
    ? r.store.out
    : n.type === "H"
      ? r.hubOut * (n.upgraded ? 2 : 1) + (n.part === "door" ? r.part.door : 0)
      : n.type === "C"
        ? n.relay
          ? Math.min(r.relay.out, Math.max(0, n.stock - n.demand))
          : 0
        : n.rate;
// What the producers could send this hub each tick after their other lines.
const supplyOf = (s, hub) =>
  s.edges
    .filter((e) => e.to === hub.id)
    .reduce((sum, e) => {
      const others = siblings(s, e).reduce((flow, o) => flow + o.flow, 0),
        made = sources(s, node(s, e.from)).reduce((v, n) => v + n.rate, 0);
      return sum + Math.min(e.cap, made - others);
    }, 0);
// The hub whose output limit leaves a connected city short. A hub that sends on
// everything it can get is not the limit, so upgrading it would waste credits.
export const overloadedHub = (s) =>
  s.nodes.find(
    (n) =>
      n.type === "H" &&
      s.edges.some((e) => e.from === n.id && node(s, e.to).unmet > 0) &&
      s.edges
        .filter((e) => e.from === n.id)
        .reduce((sum, e) => sum + e.flow, 0) >= output(n) &&
      supplyOf(s, n) > output(n),
  );
// Every building joined to this one by lines, in either direction.
export function network(s, start) {
  const found = new Set([start]);
  for (const n of found)
    for (const e of s.edges)
      if (e.from === n.id || e.to === n.id)
        found.add(node(s, e.from)).add(node(s, e.to));
  return [...found];
}
const fed = (s, id) =>
  node(s, id).type === "P" || s.edges.some((e) => e.to === id);
// Why a connected city gets less than it asks for: a full line, a full hub or too little production.
export function shortage(s) {
  const sum = (list, k) => list.reduce((v, n) => v + n[k], 0);
  // A hub upgrade cannot increase the capacity of a single city line.
  const waiting = s.nodes.filter((n) => n.unmet > 0);
  for (const city of waiting) {
    const incoming = s.edges.filter((e) => e.to === city.id);
    const gives = sum(incoming, "cap");
    if (gives && gives < city.demand && sum(incoming, "flow") === gives)
      return { cause: city, gives, needs: city.demand };
  }
  // A full shared destination can divert both suppliers from their other cities.
  for (const city of waiting) {
    if (s.level.endless) break;
    if (!s.edges.some((e) => e.to === city.id && fed(s, e.from))) continue;
    const joined = network(s, city);
    const shared = joined.find(
      (n) =>
        n.type === "C" &&
        n.demand <= r.branch &&
        n.stock >= n.cap - n.demand &&
        // A line from a hub without any input brings nothing.
        s.edges.filter((e) => e.to === n.id && fed(s, e.from)).length === 2,
    );
    if (shared && sum(joined, "rate") >= sum(joined, "demand"))
      return {
        cause: city,
        gives: city.demand - city.unmet,
        needs: city.demand,
        shared,
      };
  }
  const hub = overloadedHub(s);
  if (hub) {
    const fed = s.edges.filter((e) => e.from === hub.id);
    return {
      cause: hub,
      gives: output(hub),
      needs: sum(
        fed.map((e) => node(s, e.to)),
        "demand",
      ),
    };
  }
  for (const city of waiting) {
    const joined = network(s, city),
      cause = joined.find((n) => n.type === "P"),
      gives = sum(joined, "rate"),
      needs = sum(joined, "demand");
    if (cause && gives < needs) return { cause, gives, needs, joined };
  }
}
// The same for one city alone, whatever else is short on the map.
export function shortageOf(s, city) {
  const nodes = network(s, city).map((n) =>
    n.type === "C" && n !== city ? { ...n, unmet: 0 } : n,
  );
  return shortage({
    ...s,
    nodes,
    edges: s.edges.filter((e) => nodes.some((n) => n.id === e.from)),
  });
}
// The shortage to show now. After an edit the last tick describes an old network,
// so there is nothing to show until the flow runs again. Undo brings it back.
const reasons = new WeakMap();
export const diagnosis = (s) =>
  s.bottleneck && !s.edited ? (shortage(s) ?? reasons.get(s)) : undefined;
// Every city must cover its own demand over the window. Surplus elsewhere
// cannot replace stock drawn from this city's depot.
export function recovered(s) {
  const last = s.history.slice(-5);
  if (s.edited || last.length < 5 || last.some((h) => h.delivered < h.demand))
    return false;
  return s.nodes.every((n) => {
    if (!n.demand) return true;
    // A hub without any input only hands out its last cubes.
    const incoming = s.edges.filter((e) => e.to === n.id && fed(s, e.from));
    let supplied = 0;
    for (const h of last)
      for (const e of incoming) supplied += h.flows[e.id] ?? 0;
    return supplied >= last.length * n.demand;
  });
}
// The buildings that send into the same junctions, one list for each of those roads.
function roads(order, away, there) {
  let all = [];
  const joints = (id, found = new Set()) => {
    for (const { to } of away.get(id))
      if (there.get(to).type === "J" && !found.has(to))
        joints(to, found.add(to));
    return found;
  };
  for (const n of order) {
    const own = joints(n.id);
    if (!own.size) continue;
    const met = all.filter((r) => [...own].some((j) => r.own.has(j)));
    all = all.filter((r) => !met.includes(r));
    all.push({
      own: new Set([...own, ...met.flatMap((r) => [...r.own])]),
      list: order.filter((o) => o === n || met.some((r) => r.list.includes(o))),
    });
  }
  return all.map((r) => r.list);
}
export function tick(s) {
  if (s.completed || !s.speed || s.notice || s.choosing)
    return { state: s, produced: 0, delivered: 0 };
  s.undo = null;
  s.edited = false;
  if (!s.level.endless && !s.level.hold) s.peak = paid(s);
  s.tick++;
  let produced = 0,
    delivered = 0,
    demand = 0;
  const incoming = {},
    events = [];
  for (const n of s.nodes) {
    const made = Math.max(0, Math.min(n.rate, n.cap - n.stock));
    n.stock += made;
    produced += made;
    incoming[n.id] = 0;
  }
  for (const e of s.edges) e.flow = 0;
  const lab = labOf(s),
    exits = (id) => s.edges.filter((e) => e.from === id),
    away = new Map([...s.nodes, ...s.joints].map((n) => [n.id, exits(n.id)])),
    there = new Map([...s.nodes, ...s.joints].map((n) => [n.id, n]));
  const { ferry } = s.level,
    boats = new Set(ferry && s.edges.filter((e) => sails(s.level, e.path))),
    ashore = ferry && s.tick % ferry.every > 0;
  // Reserve incoming space separately. Outgoing cargo cannot free space until commit.
  const space = Object.fromEntries(s.nodes.map((n) => [n.id, n.cap - n.stock]));
  // A package goes through junctions in the same turn, so there has to be room on the
  // whole way.
  const eligible = (e) =>
    e.flow < e.cap &&
    !(ashore && boats.has(e)) &&
    (there.get(e.to).type === "J"
      ? away.get(e.to).some(eligible)
      : incoming[e.to] < space[e.to]);
  // Behind a junction only the branches count that still take something this turn.
  const beyond = (n) =>
    n.type === "J" ? away.get(n.id).filter(eligible) : away.get(n.id);
  // What is still missing behind this line for the coming turn. Where two branches meet
  // again, the place behind them is counted once.
  const lack = (id, seen = new Set()) => {
    const n = there.get(id);
    if (seen.has(id)) return 0;
    seen.add(id);
    if (n.type === "C") return Math.max(0, n.demand - n.stock - incoming[id]);
    const wish = beyond(n).reduce((v, e) => v + lack(e.to, seen), 0);
    return n.type === "J" ? wish : Math.max(0, wish - n.stock - incoming[id]);
  };
  // Room in the depots on the way to a city that will ask for more.
  const wave =
      lab?.mode === "wave" && new Set(s.nodes.filter((n) => rising(s, n))),
    feedsWave = ({ to }) =>
      wave.has(there.get(to)) ||
      (there.get(to).type === "J" && away.get(to).some(feedsWave)),
    room = (id, seen = new Set()) => {
      const n = there.get(id),
        behind = beyond(n);
      if (seen.has(id)) return 0;
      seen.add(id);
      if (n.type === "J")
        return behind.reduce((v, e) => v + room(e.to, seen), 0);
      return n.store && behind.some(feedsWave) ? space[id] - incoming[id] : 0;
    },
    // Today comes first. Only what nobody needs now is laid up for the wave.
    wish = ({ to }) => 100 * lack(to) + (wave ? room(to) : 0);
  // The line that the player put first takes two packages of three while others wait as
  // well, so no city starves. Without one they simply take turns, or the research
  // centre sends to the place that lacks most.
  const send = (n) => {
    const open = away.get(n.id).filter(eligible);
    if (!open.length) return false;
    const ahead = (n.ahead ?? 0) < 2 && open.find((e) => e.first);
    let e = ahead;
    if (!e) {
      const want = lab && open.length > 1 ? open.map(wish) : [0],
        most = Math.max(...want),
        some = most ? open.filter((_, i) => want[i] === most) : open;
      e = some.find((e) => e.id > n.rr) ?? some[0];
    }
    if (ahead) n.ahead = (n.ahead ?? 0) + 1;
    else delete n.ahead;
    n.rr = e.id;
    e.flow++;
    if (there.get(e.to).type === "J") send(there.get(e.to));
    else incoming[e.to]++;
    return true;
  };
  const order = s.nodes.toSorted((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
  );
  // Those that share a road take turns at going first, whatever else is on the map.
  for (const shared of roads(order, away, there))
    shared
      .map((n) => order.indexOf(n))
      .forEach((at, i) => {
        order[at] = shared[(i + s.tick) % shared.length];
      });
  for (const n of order) {
    let limit = n.type === "P" ? n.stock : output(n);
    while (limit > 0 && n.stock && send(n)) {
      n.stock--;
      limit--;
    }
  }
  for (const n of s.nodes) {
    n.stock += incoming[n.id];
    const used = Math.min(n.demand, n.stock);
    n.stock -= used;
    delivered += used;
    demand += n.demand;
    n.unmet = n.demand - used;
  }

  // What every city asked for and got since spring, and its longest gap.
  if (s.log)
    for (const n of s.nodes) {
      if (!n.demand) continue;
      const c = (s.log[n.id] ??= { need: 0, got: 0, gap: 0, worst: 0 });
      c.need += n.demand;
      c.got += n.demand - n.unmet;
      c.gap = n.unmet ? c.gap + 1 : 0;
      c.worst = Math.max(c.worst, c.gap);
    }
  // Cubes can come full one turn and short the next. One good turn between two bad
  // ones neither starts the count again nor takes the reason off the screen.
  const short = delivered < demand && shortage(s);
  if (short) {
    reasons.set(s, short);
    s.clearTicks = 0;
    if (++s.pressure >= 3) s.bottleneck = true;
  } else if (++s.clearTicks >= 2) {
    s.pressure = 0;
    s.bottleneck = false;
  }
  s.total += delivered;
  s.stageDelivered += delivered;
  // A stage resets history, even when a loaded boat is still in transit.
  if (ferry && !ashore) for (const e of boats) e.shipment = e.flow;
  s.history.push({
    ...(ferry &&
      delivered < demand && {
        missed: s.nodes.filter((n) => n.unmet > 0).map((n) => n.id),
      }),
    delivered,
    demand,
    flows: Object.fromEntries(s.edges.map((e) => [e.id, e.flow])),
  });
  if (s.history.length > 10) s.history.shift();
  const sum = (k) => s.history.reduce((a, v) => a + v[k], 0);
  const dem = sum("demand"),
    del = sum("delivered"),
    a = s.level.stages[s.stage];
  s.ratio = dem ? del / dem : null;
  // The won network goes on for as long as the player likes. Nothing is counted.
  if (s.trial?.free) return { state: s, events, produced, delivered };
  if (s.level.endless || s.level.timed) {
    // More arrived than was made: the rest came out of the stores.
    if (s.drawn) s.drawn[s.stage] += Math.max(0, delivered - produced);
    (s.level.timed ? endPeriod : endWeek)(s, events);
    return { state: s, events, produced, delivered };
  }
  if (
    dem &&
    s.history.length === 10 &&
    s.stageDelivered >= a.target &&
    100 * del >= dem * a.min
  ) {
    if (s.stage === s.level.stages.length - 1) {
      s.completed = true;
      s.speed = 0;
      events.push("complete");
    } else {
      earn(s, r.reward);
      s.notice = r.noticeMs;
      events.push("reward");
    }
  }
  return { state: s, events, produced, delivered };
}
// A period ends by the clock. The next one waits for the player, and nothing is paid.
function endPeriod(s, events) {
  const now = s.tally[s.stage];
  for (const n of s.nodes) {
    if (!n.demand) continue;
    const c = (now[n.id] ??= { got: 0, need: 0, short: 0 });
    c.got += n.demand - n.unmet;
    c.need += n.demand;
    c.short += Number(n.unmet > 0);
  }
  s.stageTicks++;
  // Nothing that comes later could make up for what is missing by now, so the level
  // ends here, at the city it is about. A copy that only looks ahead goes on.
  const lost = !s.whole && !passed(s);
  // Half of the crates are gone: the game stops once, with time to help the city.
  if (!lost && !s.whole && !s.warned && 2 * broken(s) >= crates) {
    s.warned = true;
    s.speed = 0;
  }
  if (!lost && s.stageTicks < s.level.stages[s.stage].ticks) return;
  if (lost || s.stage === s.level.stages.length - 1) {
    s.completed = true;
    s.speed = 0;
    events.push("complete");
  } else {
    s.stage++;
    begin(s);
  }
}
// What every city got over all periods so far, and how much of all wishes that is.
export function sums(s) {
  const all = {};
  for (const period of s.tally)
    for (const [id, c] of Object.entries(period)) {
      const sum = (all[id] ??= { got: 0, need: 0, short: 0 });
      for (const k in sum) sum[k] += c[k];
    }
  return all;
}
export function share(s) {
  const all = Object.values(sums(s)),
    of = (k) => all.reduce((v, c) => v + c[k], 0);
  return Math.floor((100 * of("got")) / of("need"));
}
// How many packages may be missing over the whole level. It is the same target the
// other way round: with one more the share of the end can not be reached any more.
const allowances = new WeakMap();
export function allowed({ level }) {
  if (!allowances.has(level))
    allowances.set(
      level,
      Math.floor(
        (level.stages.reduce(
          (v, a) =>
            v + a.ticks * Object.values(a.demand).reduce((x, y) => x + y, 0),
          0,
        ) *
          (100 - level.pass)) /
          100,
      ),
    );
  return allowances.get(level);
}
export const missed = (s) =>
  Object.values(sums(s)).reduce((v, c) => v + c.need - c.got, 0);
export const passed = (s) => !s.level.timed || missed(s) <= allowed(s);
// The allowance as ten crates. All ten are broken exactly when the level is lost.
export const crates = 10;
export const broken = (s, lack = missed(s)) =>
  Math.min(crates, Math.floor((crates * lack) / (allowed(s) + 1)));
// Over, and not won. A timed level ends either way, so "completed" alone says nothing.
export const failed = (s) => !!s.lost || (s.completed && !passed(s));
// The rest of a timed level on a copy, with these commands first.
export function playOut(s, commands = []) {
  // The steps that can be taken back are of no use here, and they can be many.
  const run = structuredClone({ ...s, undo: null });
  run.whole = true;
  // A free try has no end of its own. Its next turns are looked at instead.
  if (run.trial?.free) {
    run.trial = null;
    run.tally = run.tally.map(() => ({}));
  }
  for (const c of commands) if (!applyCommand(run, c).ok) return;
  while (!run.completed) {
    run.speed = 1;
    tick(run);
  }
  return run;
}
// Endless mode has no target. A city that waits too long ends the game.
function endWeek(s, events) {
  for (const n of s.nodes) {
    if (!n.demand) continue;
    if (s.got) s.got[n.id] = (s.got[n.id] ?? 0) + n.demand - n.unmet;
    const change = !n.unmet ? -4 : n.unmet < n.demand ? 1 : 2;
    n.wait = Math.max(0, n.wait + change);
    if (n.wait >= r.patience) s.lost ??= n.id;
  }
  s.stageTicks++;
  if (s.trial?.at === s.stageTicks)
    Object.assign(s.trial, {
      got: { ...s.got },
      wait: node(s, s.trial.id).wait,
    });
  // A trial is this one week. It ends without income, a gift or a week after it.
  const last = s.trial || s.stage === s.level.stages.length - 1;
  // The list ends with the weeks that count for the record.
  if (
    !s.lost &&
    s.stageTicks >= r.weekTicks &&
    s.stage < weeks &&
    s.weeks?.length === s.stage
  )
    s.weeks.push(s.total);
  if (s.lost || (last && s.stageTicks >= r.weekTicks)) {
    s.completed = true;
    s.speed = 0;
    events.push("complete");
  } else if (s.stageTicks >= r.weekTicks) {
    earn(s, weekIncome(s));
    s.choosing = true;
    s.speed = 0;
    events.push("reward");
  }
}
export function advance(s, ms) {
  if (!s.speed) return;
  let dt = Math.max(0, Math.min(ms, 100));
  s.elapsed += dt;
  // A season waits until the player is ready.
  if (s.notice && s.level.hold) s.speed = 0;
  else if (s.notice) {
    const wait = Math.min(dt, s.notice);
    s.notice -= wait;
    dt -= wait;
    if (!s.notice) {
      s.stage++;
      begin(s);
    }
  }
  s.carry += dt * s.speed;
  for (let i = 0; i < 5 && s.carry >= r.tickMs && s.speed && !s.notice; i++) {
    s.carry -= r.tickMs;
    const { stage } = s;
    tick(s);
    // What changes asks for a decision, so the clock waits for it. Copies of the
    // game that look ahead tick by themselves and run on.
    if (s.level.timed && s.stage !== stage) s.speed = 0;
  }
}
