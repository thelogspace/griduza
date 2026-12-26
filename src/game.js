import { rules as r } from "./config.js";
export const cell = (n) => [n.x, n.y];
export const node = (s, id) => s.nodes.find((n) => n.id === id);
// A stage rate is one number for every producer, or a map keyed by producer id.
export const rateOf = (stage, n) =>
  n.type !== "P"
    ? 0
    : typeof stage.rate === "number"
      ? stage.rate
      : stage.rate?.[n.id];
const builtHubs = (s) => s.nodes.filter((n) => n.built);
export const hubsLeft = (s) => (s.level.hubs ?? 0) - builtHubs(s).length;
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
function blocked(s) {
  return new Set(
    [
      ...s.level.obstacles,
      ...s.nodes.map(cell),
      ...s.edges.flatMap((e) => e.path.slice(1, -1)),
    ].map(String),
  );
}
export function createState(level, grant = r.grant) {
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
    grant,
    credits: grant,
    spent: 0,
    stage: 0,
    tick: 0,
    speed: 0,
    total: 0,
    elapsed: 0,
    carry: 0,
    nodes,
    edges: [],
    nextId: 1,
    undo: null,
    completed: false,
    notice: 0,
  };
  if (
    !Number.isInteger(level.size) ||
    level.size < 1 ||
    level.size > 24 ||
    !Number.isInteger(grant) ||
    grant < 0 ||
    new Set(nodes.map((n) => n.id)).size !== nodes.length ||
    blocked(s).size !== nodes.length + level.obstacles.length ||
    !level.obstacles.every((p) => inside(s, p)) ||
    !nodes.every((n) => inside(s, cell(n)) && n.id && n.cap > 0) ||
    !level.stages.length ||
    !level.stages.every(
      (a) =>
        [
          ...nodes.filter((n) => n.type === "P").map((n) => rateOf(a, n)),
          a.target,
          a.min,
        ].every((v) => Number.isInteger(v) && v > 0) &&
        a.min <= 100 &&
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
      cap: node(s, to).type === "H" ? r.trunk : r.branch,
    },
  ];
}
// Hubs the player places are free, but a level allows only a few.
export function addHub(s, { x, y }, id) {
  const hub = { id, type: "H", x, y, built: true, active: true };
  s.nodes = [
    ...s.nodes,
    { ...hub, stock: 0, cap: r.storage.H, rr: 0, rate: 0, demand: 0 },
  ];
}
// True once the player has changed or run the level.
export const started = (s) =>
  !!(
    s.tick ||
    s.spent ||
    builtHubs(s).length ||
    s.edges.length !== (s.level.edges?.length ?? 0)
  );
function begin(s) {
  s.history = [];
  s.pressure = 0;
  s.clearTicks = 0;
  s.bottleneck = false;
  for (const e of s.edges) e.flow = 0;
  s.stageDelivered = 0;
  s.ratio = null;
  const a = s.level.stages[s.stage];
  for (const n of s.nodes) {
    n.rate = rateOf(a, n);
    n.demand = a.demand[n.id] ?? 0;
    n.active = n.type !== "C" || n.demand > 0;
  }
}
export function route(s, from, to) {
  const a = node(s, from),
    b = node(s, to);
  if (!a || !b || a === b) return [];
  const wall = blocked(s),
    q = [{ path: [cell(a)], dir: -1, turns: 0 }],
    seen = new Map();
  for (let i = 0; i < q.length; i++) {
    const { path, dir, turns } = q[i],
      [x, y] = path.at(-1);
    for (const [d, [dx, dy]] of dirs.entries()) {
      const p = [x + dx, y + dy],
        t = turns + Number(dir !== -1 && dir !== d),
        key = p + ":" + d;
      if (t > r.maxTurns || !inside(s, p)) continue;
      if (same(p, cell(b))) return [...path, p];
      if (
        wall.has(String(p)) ||
        seen.get(key) <= t ||
        path.some((v) => same(v, p))
      )
        continue;
      seen.set(key, t);
      q.push({ path: [...path, p], dir: d, turns: t });
    }
  }
  return [];
}
const invalid = (reasonKey) => ({ ok: false, reasonKey, cost: 0 });
const valid = (cost) => ({ ok: true, cost });
export function validateCommand(s, c) {
  if (c.type === "RESET_LEVEL") return valid(0);
  if (s.completed) return invalid("finished");
  if (c.type === "SET_SPEED")
    return [0, 1, 2].includes(c.speed) ? valid(0) : invalid("speed");
  if (c.type === "UNDO") return s.undo && !s.speed ? valid(0) : invalid("undo");
  if (c.type === "DELETE_EDGE") {
    const e = s.edges.find((e) => e.id === c.id);
    return e ? valid(-Math.floor(e.cost * r.refund)) : invalid("edge");
  }
  if (c.type === "UPGRADE_HUB") {
    const n = node(s, c.id);
    if (n?.type !== "H" || n.upgraded) return invalid("hub");
    return s.credits >= r.upgrade ? valid(r.upgrade) : invalid("funds");
  }
  if (c.type === "PLACE_HUB") {
    if (hubsLeft(s) <= 0) return invalid("hubs");
    const free = inside(s, [c.x, c.y]) && !blocked(s).has(c.x + "," + c.y);
    return free ? valid(0) : invalid("cell");
  }
  if (c.type === "REMOVE_HUB") {
    const n = node(s, c.id);
    if (!n?.built) return invalid("hub");
    if (s.edges.some((e) => e.from === n.id || e.to === n.id))
      return invalid("linked");
    return valid(n.upgraded ? -Math.floor(r.upgrade * r.refund) : 0);
  }
  if (c.type !== "BUILD_EDGE") return invalid("command");
  const { from, to, path } = c,
    a = node(s, from),
    b = node(s, to);
  if (!a?.active || !b?.active || !["PH", "PC", "HC"].includes(a.type + b.type))
    return invalid("direction");
  if (s.edges.some((e) => e.from === from && e.to === to))
    return invalid("duplicate");
  if (
    s.edges.filter((e) => e.from === from).length >= 2 ||
    s.edges.filter((e) => e.to === to).length >= 2
  )
    return invalid("ports");
  if (
    !Array.isArray(path) ||
    path.length < 2 ||
    !same(path[0], cell(a)) ||
    !same(path.at(-1), cell(b))
  )
    return invalid("path");
  const wall = blocked(s);
  let last,
    turns = 0;
  for (const [i, p] of path.entries()) {
    if (!inside(s, p)) return invalid("path");
    if (i && i < path.length - 1 && wall.has(String(p)))
      return invalid("blocked");
    wall.add(String(p));
    if (!i) continue;
    const dx = p[0] - path[i - 1][0],
      dy = p[1] - path[i - 1][1];
    if (Math.abs(dx) + Math.abs(dy) !== 1) return invalid("path");
    const dir = dx + 2 * dy;
    if (last && dir !== last && ++turns > r.maxTurns) return invalid("turns");
    last = dir;
  }
  const cost = (path.length - 1) * r.step;
  return cost <= s.credits ? valid(cost) : invalid("funds");
}
export function applyCommand(s, c) {
  const result = validateCommand(s, c);
  if (!result.ok) return result;
  const { cost } = result;
  if (c.type === "RESET_LEVEL") Object.assign(s, createState(s.level));
  else if (c.type === "SET_SPEED") s.speed = c.speed;
  else if (c.type === "UNDO") {
    const u = s.undo;
    s.edges = u.edges;
    s.nodes = u.nodes;
    s.nextId = u.nextId;
    s.credits += u.cost;
    s.spent -= u.cost;
    if (u.hub) Object.assign(node(s, u.hub.id), u.hub);
    s.undo = null;
  } else {
    const u = { edges: s.edges, nodes: s.nodes, nextId: s.nextId, cost };
    s.undo = u;
    s.speed = 0;
    s.credits -= cost;
    s.spent += cost;
    if (c.type === "BUILD_EDGE") {
      addEdge(s, c, cost);
      // Only the tutorial starts by itself after the first line.
      if (s.levelId === "intro" && s.nextId === 2 && s.tick === 0) s.speed = 1;
    } else if (c.type === "DELETE_EDGE")
      s.edges = s.edges.filter((e) => e.id !== c.id);
    else if (c.type === "PLACE_HUB") {
      let i = 1;
      while (node(s, "b" + i)) i++;
      addHub(s, c, "b" + i);
    } else if (c.type === "REMOVE_HUB")
      s.nodes = s.nodes.filter((n) => n.id !== c.id);
    else {
      const h = node(s, c.id);
      u.hub = { ...h };
      h.cap += 8;
      h.upgraded = true;
    }
  }
  return result;
}
export const output = (n) =>
  n.type === "H" ? r.hubOut * (n.upgraded ? 2 : 1) : n.rate;
// The hub whose output limit leaves a connected city short.
export const overloadedHub = (s) =>
  s.nodes.find(
    (n) =>
      n.type === "H" &&
      s.edges.some((e) => e.from === n.id && node(s, e.to).unmet > 0) &&
      s.edges
        .filter((e) => e.from === n.id)
        .reduce((sum, e) => sum + e.flow, 0) >= output(n),
  );
// Every building joined to this one by lines, in either direction.
function network(s, start) {
  const found = new Set([start]);
  for (const n of found)
    for (const e of s.edges)
      if (e.from === n.id || e.to === n.id)
        found.add(node(s, e.from)).add(node(s, e.to));
  return [...found];
}
// Why a connected city gets less than it asks for: a full hub or too little production.
export function shortage(s) {
  const sum = (list, k) => list.reduce((v, n) => v + n[k], 0);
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
  for (const city of s.nodes.filter((n) => n.unmet > 0)) {
    const joined = network(s, city),
      cause = joined.find((n) => n.type === "P"),
      gives = sum(joined, "rate"),
      needs = sum(joined, "demand");
    if (cause && gives < needs) return { cause, gives, needs, joined };
  }
}
export function tick(s) {
  if (s.completed || !s.speed || s.notice)
    return { state: s, produced: 0, delivered: 0 };
  s.undo = null;
  s.tick++;
  let produced = 0,
    delivered = 0,
    demand = 0;
  const incoming = {},
    events = [];
  for (const n of s.nodes) {
    const made = Math.min(n.rate, n.cap - n.stock);
    n.stock += made;
    produced += made;
    incoming[n.id] = 0;
  }
  for (const e of s.edges) e.flow = 0;
  // Reserve incoming space separately. Outgoing cargo cannot free space until commit.
  const space = Object.fromEntries(s.nodes.map((n) => [n.id, n.cap - n.stock]));
  for (const n of [...s.nodes].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
  )) {
    const edges = s.edges.filter((e) => e.from === n.id);
    let limit = n.type === "H" ? output(n) : n.stock;
    while (limit && n.stock) {
      const eligible = (e) => e.flow < e.cap && incoming[e.to] < space[e.to];
      const e =
        edges.find((e) => e.id > n.rr && eligible(e)) ?? edges.find(eligible);
      if (!e) break;
      n.rr = e.id;
      n.stock--;
      limit--;
      e.flow++;
      incoming[e.to]++;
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

  if (delivered < demand && shortage(s)) {
    s.clearTicks = 0;
    if (++s.pressure >= 3) s.bottleneck = true;
  } else {
    s.pressure = 0;
    if (++s.clearTicks >= 2) s.bottleneck = false;
  }
  s.total += delivered;
  s.stageDelivered += delivered;
  s.history.push({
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
      s.credits += r.reward;
      s.notice = r.noticeMs;
      events.push("reward");
    }
  }
  return { state: s, events, produced, delivered };
}
export function advance(s, ms) {
  if (!s.speed) return;
  let dt = Math.max(0, Math.min(ms, 100));
  s.elapsed += dt;
  if (s.notice) {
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
    tick(s);
  }
}
