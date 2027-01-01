// One player from the first level to the last one: every level is opened by the one
// before it, built with the usual credits and finished by the turns of the game.
import { describe, expect, it } from "vitest";
import {
  advance,
  alternative,
  applyCommand,
  createState,
  paid,
  passed,
  route,
  sails,
  starsFor,
  tick,
  validateCommand,
} from "../../src/game.js";
import { completesCampaign, doors, levels } from "../../src/levels.js";
import { openSave } from "../../src/save.js";
import { vow, vowIn } from "../../src/vow.js";
import third from "./region3.json";
import fourth from "./region4.json";
const at = (s, id) => {
    const { x, y } = s.nodes.find((n) => n.id === id);
    return [x, y];
  },
  // Straight from corner to corner, or nothing if two of them are not in a row.
  draw = (points) => {
    const path = [points[0]];
    for (const [x, y] of points.slice(1))
      while (String(path.at(-1)) !== String([x, y])) {
        const [u, v] = path.at(-1);
        if (u !== x && v !== y) return null;
        path.push([u + Math.sign(x - u), v + Math.sign(y - v)]);
      }
    return path;
  },
  build = (from, to, path) => ({ type: "BUILD_EDGE", from, to, path }),
  edge = (s, a, b) => s.edges.find((e) => e.from === a && e.to === b),
  short = (a, b) => (s) => build(a, b, route(s, a, b)),
  depot = (x, y) => () => ({ type: "PLACE_HUB", store: true, x, y }),
  on = (a, b) => (s) => {
    const cells = edge(s, a, b).path.slice(1, -1);
    return depot(...cells[cells.length >> 1])();
  },
  door = () => ({ type: "FIT_HUB", id: "h1", part: "door" }),
  ferry = (to, boat) => (s) => {
    const first = route(s, "p1", to);
    return build(
      "p1",
      to,
      sails(s.level, first) === boat ? first : alternative(s, "p1", to, first),
    );
  };
// Steps at the start of each stage. "a b 2,3" is a line with its corners, "a > b" the
// shortest one, "+h" an upgrade, "-a b" a deleted line and "@5,4" a new hub.
const plans = {
  intro: [["p h", "h c1"], ["p c2 2,8"]],
  "short-path": [
    ["p1 h1 2,3", "h1 c1 6,1 11,1"],
    ["p1 h2 2,9", "h2 c2"],
    ["h2 c3 6,5 10,5"],
  ],
  "double-demand": [["p1 h1", "p1 c1 1,0 10,0"], ["h1 c2 5,9"], ["h1 c3"]],
  "tight-network": [
    ["p1 h1", "h1 c1 5,2", "p2 c2 1,5", "p2 h2", "h2 c3"],
    [],
    ["h2 c4", "+h2"],
  ],
  "far-point": [
    ["h1 > c1", "p2 > c3", "p1 > h1"],
    ["h1 > c2", "p1 > c1"],
    ["-p1 h1", "p2 > h1"],
  ],
  balanced: [
    ["h1 > c1", "h2 > c3", "p1 > h1", "p2 > h2"],
    ["p2 > c2", "h2 > c4"],
    ["+h2"],
  ],
  rewire: [
    ["-h1 c4", "p2 h2", "h2 c3", "p2 c4 1,15"],
    ["p1 c2 1,4 14,4"],
    ["h2 c4 6,13 14,13", "+h2"],
  ],
  master: [
    ["@10,2", "@9,9", "p1 b1", "b1 c1", "p2 b2", "b2 c3", "p3 c5"],
    ["b1 c2 10,5", "b2 c4 9,12", "+b1", "+b2"],
    ["p1 c6 1,5", "p2 c7 18,12"],
  ],
  harvest: [[depot(9, 5)]],
  plain: [[depot(12, 3)], [], [], [short("h1", "c2"), door]],
  "first-wave": [[short("p1", "c2"), on("p1", "c2")]],
  "night-shift": [[short("p2", "h1")], [door]],
  ford: [["p1 > h1", "h1 > c1"], ["h1 > c2"], ["p2 > c3", "+h1"]],
  "second-chance": [["p1 > c1"], ["p1 > c2"], ["p2 > c3"]],
  "turning-season": [[on("p1", "c1"), on("p2", "h1")]],
  "two-gates": [[], [short("h1", "c2"), door], [short("p2", "c3")]],
  "first-ferry": [[ferry("c1", false), ferry("c2", true)]],
};
function command(s, step) {
  if (typeof step === "function") return step(s);
  const [first] = step,
    rest = step.slice(1);
  if (first === "+") return { type: "UPGRADE_HUB", id: rest };
  if (first === "@") {
    const [x, y] = rest.split(",").map(Number);
    return { type: "PLACE_HUB", x, y };
  }
  if (first === "-")
    return { type: "DELETE_EDGE", id: edge(s, ...rest.split(" ")).id };
  const [from, to, ...corners] = step.split(" ");
  if (to === ">") return short(from, corners[0])(s);
  const points = corners.map((c) => c.split(",").map(Number));
  return build(from, to, draw([at(s, from), ...points, at(s, to)]));
}
const kinds = {
  line: (s, a, b, bends) => build(a, b, draw([at(s, a), ...bends, at(s, b)])),
  cut: (s, a, b) => ({ type: "DELETE_EDGE", id: edge(s, a, b).id }),
  move: (s, a, b, to, bends) => ({
    ...kinds.line(s, a, to, bends),
    type: "REROUTE_EDGE",
    id: edge(s, a, b).id,
  }),
  first: (s, a, b) => ({ type: "PUT_FIRST", id: edge(s, a, b).id }),
  widen: (s, a, b) => ({ type: "WIDEN_LINE", id: edge(s, a, b).id }),
  depot: (_, x, y) => depot(x, y)(),
  fit: (_, id, part) => ({ type: "FIT_HUB", id, part }),
  up: (_, id) => ({ type: "UPGRADE_HUB", id }),
};
// The cheapest known network of a later level that is worth three stars.
const best = ({ id, pass }) =>
  Object.values({ ...third, ...fourth }[id])
    .filter(({ got, stars }) => stars === 3 && (got === true || got >= pass))
    .sort((a, b) => a.spent - b.spent)[0].steps;
// Until the end, or only up to a turn.
function finish(s, network, until = Infinity) {
  const plan = plans[s.levelId],
    steps = plan
      ? []
      : (network ?? best(s.level)).filter(([at]) => !s.tick || at >= s.tick),
    give = (c) => {
      s.speed = 0;
      expect(applyCommand(s, c).ok, s.levelId + JSON.stringify(c)).toBe(true);
    };
  let begun = -1;
  for (let i = 0; i < 3000 && !s.completed && s.tick < until; i++) {
    if (plan && begun !== s.stage && !s.notice)
      for (const step of plan[(begun = s.stage)] ?? []) give(command(s, step));
    while (
      steps.length &&
      (s.level.timed ? s.tick : s.stage) >= steps[0][0] &&
      !s.notice
    ) {
      const [, kind, ...args] = steps.shift();
      give(kinds[kind](s, ...args));
    }
    s.speed = 1;
    if (s.notice) advance(s, 100);
    else tick(s);
  }
}
it("earns 96 stars in one save from the first level to the last", () => {
  const data = {},
    storage = {
      getItem: (k) => data[k] ?? null,
      setItem: (k, v) => (data[k] = v),
    };
  for (const [i, level] of levels.entries()) {
    const save = openSave(null, storage),
      s = save.state;
    expect(s.levelId).toBe(level.id);
    expect(s.credits).toBe(createState(level).credits);
    finish(s);
    expect([level.id, s.completed && passed(s)]).toEqual([level.id, true]);
    const spent = paid(s),
      stars = starsFor(level, spent);
    expect([level.id, stars]).toEqual([level.id, 3]);
    // The next one is closed until this result is kept.
    const next = levels[i + 1];
    // The two regions that open early are open by now.
    if (next) expect(save.unlocked(next.id)).toBe(next.id in doors);
    save.best = { stars, spent };
    expect(next ? save.select(next.id, s) : save.write(s)).toBe(true);
  }
  const end = openSave(null, storage);
  expect(end.status).toBe("loaded");
  expect(levels.reduce((v, l) => v + end.bestOf(l.id).stars, 0)).toBe(96);
}, 30000);

it("can complete the campaign on an earlier map when it is the last missing win", () => {
  const missing = levels[3].id,
    save = { bestOf: (id) => id !== missing };
  expect(completesCampaign(levels.at(-1).id, save)).toBe(false);
  expect(completesCampaign(missing, save)).toBe(true);
  expect(completesCampaign("endless", save)).toBe(false);
});

describe("a line that goes to another city in one step", () => {
  const networks = { ...third, ...fourth },
    level = (id) => levels.find((l) => l.id === id),
    // A sale followed by a line out of the same building becomes one step.
    moving = (steps) =>
      steps.flatMap(([at, kind, a, b, ...rest], i) => {
        const next = steps[i + 1],
          was = steps[i - 1];
        if (kind === "cut" && next?.[1] === "line" && next[2] === a)
          return [[at, "move", a, b, next[3], next[4]]];
        return was?.[1] === "cut" && kind === "line" && was[2] === a
          ? []
          : [[at, kind, a, b, ...rest]];
      });
  it("ends every known network the way a sale and a new line do", () => {
    const seen = [];
    for (const l of levels.filter((l) => l.timed))
      for (const [name, { steps }] of Object.entries(networks[l.id] ?? {})) {
        const short = moving(steps);
        if (short.length === steps.length) continue;
        const [a, b] = [steps, short].map((list) => {
          const s = createState(l);
          finish(s, list);
          return s;
        });
        for (const k of ["edges", "nodes", "credits", "spent", "gate", "tick"])
          expect([name, k, b[k]]).toEqual([name, k, a[k]]);
        expect([b.tally, paid(b)]).toEqual([a.tally, paid(a)]);
        seen.push(passed(a));
      }
    // Lost networks end the same way too.
    expect(seen).toContain(true);
    expect(seen).toContain(false);
    expect(seen.length).toBeGreaterThan(10);
  });
  const ready = (credits) => {
    const s = createState(level("two-metros"));
    finish(s, networks["two-metros"]["taşı 24"].steps, 20);
    s.speed = 0;
    s.credits = credits ?? s.credits;
    return s;
  };
  it("changes nothing where it is not allowed", () => {
    const s = ready(),
      c = {
        type: "REROUTE_EDGE",
        id: edge(s, "p3", "c1").id,
        to: "c2",
        path: route(s, "p3", "c2"),
      };
    expect(validateCommand(s, c)).toMatchObject({ ok: true, cost: 4 });
    const never = (state, command) => {
      const before = structuredClone(state);
      expect(applyCommand(state, command).ok).toBe(false);
      expect(state).toEqual(before);
    };
    for (const wrong of [
      { id: undefined },
      { id: 99 },
      { to: "c1" },
      { to: "p1" },
      { to: "c9" },
      { from: "p2" },
      { path: undefined },
      { path: [] },
      { path: [null, null] },
      { path: c.path.slice(1) },
      { path: [c.path[0], c.path.at(-1)] },
      { path: c.path.toReversed() },
    ])
      never(s, { ...c, ...wrong });
    // The price stands against what the sale gives back.
    never(ready(3), c);
    const wide = ready();
    wide.edges = wide.edges.map((e) => ({ ...e, wide: true }));
    never(wide, c);
    const free = ready();
    free.edges = free.edges.map((e) => ({ ...e, cost: 0 }));
    never(free, c);
    const shut = ready();
    shut.nodes = shut.nodes.map((n) =>
      n.id === "c2" ? { ...n, active: false } : n,
    );
    never(shut, c);
    const full = ready();
    full.edges = [
      ...full.edges,
      { ...full.edges[0], id: 50, from: "p1", to: "c2" },
      { ...full.edges[0], id: 51, from: "p2", to: "c2" },
    ];
    never(full, c);
    never(Object.assign(ready(), { completed: true }), c);
    // The first level that sells a line in one step keeps its own rule.
    const early = createState(level("short-path"));
    applyCommand(early, short("p1", "h1")(early));
    never(early, { type: "REROUTE_EDGE", id: 1, to: "h2", path: [] });
  });
  it("pays the gate of a shut pass once and gives it back with the undo", () => {
    const s = createState(level("right-of-way")),
      [from, to] = ["p1", "c2"];
    applyCommand(s, {
      type: "BUILD_EDGE",
      from,
      to: "c1",
      path: route(s, from, "c1"),
    });
    const [e] = s.edges,
      { credits } = s,
      path = draw([at(s, from), [9, 3], [9, 9], [14, 9], at(s, to)]),
      c = { type: "REROUTE_EDGE", id: e.id, to, path },
      way = { type: "BUILD_EDGE", from, to, path },
      sold = -validateCommand(s, { type: "DELETE_EDGE", id: e.id }).cost,
      plan = validateCommand(s, c);
    expect(plan).toMatchObject({ ok: true, toll: s.level.gate.price });
    expect(applyCommand(s, c).ok).toBe(true);
    expect(s.gate).toBe(true);
    expect(s.credits).toBe(credits - plan.cost);
    // The same as the sale and the new line in two steps.
    applyCommand(s, { type: "UNDO" });
    expect([!!s.gate, s.credits, s.edges[0].to]).toEqual([
      false,
      credits,
      "c1",
    ]);
    applyCommand(s, { type: "DELETE_EDGE", id: e.id });
    expect(s.credits).toBe(credits + sold);
    expect(applyCommand(s, way).ok).toBe(true);
    expect(s.credits).toBe(credits - plan.cost);
  });
  it("comes back whole with one step", () => {
    const s = ready(),
      line = s.edges.find((e) => e.from === "p3");
    // The mark of the line that went first does not go to the new city.
    s.edges = s.edges.map((e) => (e === line ? { ...e, first: true } : e));
    const { edges, nodes, credits, spent, gate } = structuredClone(s),
      path = route(s, "p3", "c2");
    applyCommand(s, { type: "REROUTE_EDGE", id: line.id, to: "c2", path });
    expect(s.edges.at(-1)).toMatchObject({ from: "p3", to: "c2", flow: 0 });
    expect(s.edges.some((e) => e.first || e.id === line.id)).toBe(false);
    expect(s.credits).toBe(credits - 4);
    expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
    expect(s).toMatchObject({ edges, nodes, credits, spent });
    expect(s.gate).toBe(gate);
  });
});

describe("a promise to one city", () => {
  const level = (id) => levels.find((l) => l.id === id),
    networks = { ...third, ...fourth },
    run = (id, network, city) => {
      const s = createState(level(id));
      s.vow = city;
      finish(s, networks[id][network].steps);
      expect([network, s.completed && passed(s)]).toEqual([network, true]);
      return s;
    };
  it.each([
    ["bosphorus", "vapur doğu+ikinci", "ikinci+depo"],
    ["two-metros", "taşı 48", "taşı 24"],
    ["double-peak", "Toronto önce", "yedek taşınır"],
    ["grand-network", "iki kez taşı", "ikisine Gebze, kara"],
  ])("asks for another network in %s", (id, first, second) => {
    const kept = (network, city) => vow(run(id, network, city)).met;
    expect(kept(first, "c1")).toBe(true);
    expect(kept(first, "c2")).toBe(false);
    expect(kept(second, "c2")).toBe(true);
    expect(kept(second, "c1")).toBe(false);
  });
  it("counts the credits when both cities got everything", () => {
    const plain = run("two-metros", "geniş Yokohama + ek");
    expect(vow(plain)).toBeUndefined();
    for (const city of ["c1", "c2"]) {
      const s = run("two-metros", "geniş Yokohama + ek", city);
      expect(vow(s)).toMatchObject({ short: false, lost: true, met: false });
      expect(vow(s).now).toBe("Sınırı 20 kredi aştın");
      // The level itself does not know about it.
      expect([s.total, s.spent]).toEqual([plain.total, plain.spent]);
    }
  });
  it("stays lost after a sale, but not after an undo", () => {
    const s = createState(level("two-metros"));
    s.vow = "c1";
    for (const [, kind, ...args] of networks["two-metros"][
      "geniş Yokohama + ek"
    ].steps)
      expect(applyCommand(s, kinds[kind](s, ...args)).ok).toBe(true);
    expect(vow(s).lost).toBe(true);
    const sold = structuredClone(s);
    expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
    expect(vow(s).lost).toBe(paid(s) > 68);
    sold.speed = 1;
    tick(sold);
    sold.speed = 0;
    while (sold.edges.some((e) => e.cost))
      applyCommand(sold, {
        type: "DELETE_EDGE",
        id: sold.edges.find((e) => e.cost).id,
      });
    expect(sold.spent).toBeLessThan(68);
    expect(vow(sold).lost).toBe(true);
    // Another try keeps the city and starts clean. A stage tried again has none.
    applyCommand(sold, { type: "RESET_LEVEL" });
    expect(vow(sold)).toMatchObject({ id: "c1", lost: false });
    sold.trial = { free: true };
    expect(vow(sold)).toBeUndefined();
  });
  it("comes back from a save in the middle of a run", () => {
    const data = { "griduza.open": "1" },
      storage = {
        getItem: (k) => data[k] ?? null,
        setItem: (k, v) => (data[k] = v),
      },
      load = () => openSave(null, storage).state,
      save = openSave(null, storage);
    expect(save.select("two-metros", save.state)).toBe(true);
    const { steps } = networks["two-metros"]["taşı 24"],
      s = load();
    s.vow = "c1";
    finish(s, steps, 40);
    const half = vow(s);
    expect(half.short).toBe(true);
    expect(openSave(null, storage).write(s)).toBe(true);
    const next = load();
    expect(vow(next)).toEqual(half);
    finish(next, steps);
    expect(vow(next).now).toBe("Tokyo’ya 16 paket eksik gitti");
    // Unknown cities are dropped, and a save from before has none.
    for (const wrong of ["c3", "toString", 7, null, undefined]) {
      expect(openSave(null, storage).write({ ...s, vow: wrong })).toBe(true);
      expect(load().vow).toBeUndefined();
    }
    expect(vowIn(level("intro"), "c1")).toBeUndefined();
    expect(vowIn({ ...level("two-metros"), now: {} }, "c1")).toBeUndefined();
  });
});
