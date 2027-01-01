import { expect, it } from "vitest";
import {
  advance,
  allowed,
  applyCommand,
  broken,
  crates,
  createState,
  failed,
  missed,
  passed,
  playOut,
  route,
  share,
  starsFor,
  sums,
  tick,
} from "../../src/game.js";
import { published as levels } from "./maps.js";
import { openSave } from "../../src/save.js";
import { brings, coming, timedTip } from "../../src/timed.js";
const level = (id) => levels.find((l) => l.id === id),
  line = (from, to) => (s) => ({
    type: "BUILD_EDGE",
    from,
    to,
    path: route(s, from, to),
  }),
  depot = (x, y) => () => ({ type: "PLACE_HUB", store: true, x, y }),
  // A depot in the middle of the line between two buildings.
  on = (from, to) => (s) => {
    const { path } = s.edges.find((e) => e.from === from && e.to === to),
      cells = path.slice(1, -1),
      [x, y] = cells[cells.length >> 1];
    return depot(x, y)();
  },
  fit = (part) => () => ({ type: "FIT_HUB", id: "h1", part }),
  storage = (raw = {}) => ({
    raw,
    getItem: (k) => raw[k] ?? null,
    setItem: (k, v) => (raw[k] = v),
    removeItem: (k) => delete raw[k],
  });
// Every purchase at the start of its period.
function play(id, plan, each = () => {}) {
  let s = createState(level(id)),
    ready = -1;
  s.whole = true;
  while (!s.completed) {
    if (ready !== s.stage)
      for (const c of plan[(ready = s.stage)] ?? [])
        expect(applyCommand(s, c(s))).toMatchObject({ ok: true });
    s.speed = 1;
    tick(s);
    s = each(s) ?? s;
  }
  return s;
}
const networks = [
  ["harvest", "a depot", { 0: [depot(9, 5)] }, 93, 30, 3],
  ["harvest", "the far mill", { 0: [line("p2", "c1")] }, 100, 34, 2],
  [
    "plain",
    "a depot, then a door",
    { 0: [depot(12, 3)], 3: [line("h1", "c2"), fit("door")] },
    96,
    52,
    3,
  ],
  [
    "plain",
    "the lake line, then a door",
    { 1: [line("p2", "c1")], 3: [line("h1", "c2"), fit("door")] },
    99,
    62,
    2,
  ],
  [
    "plain",
    "an early rack, then a line of its own",
    { 0: [fit("rack")], 3: [line("p1", "c2")] },
    94,
    30,
    3,
  ],
  [
    "first-wave",
    "a depot for the far city",
    { 0: [line("p1", "c2"), on("p1", "c2")] },
    93,
    62,
    3,
  ],
  [
    "first-wave",
    "two lines to the far city",
    { 0: [line("p1", "c2"), line("p2", "c2")] },
    99,
    72,
    3,
  ],
  [
    "night-shift",
    "both factories at one hub",
    { 0: [line("p2", "h1")], 1: [fit("door")] },
    99,
    34,
    3,
  ],
  [
    "night-shift",
    "a line for each city",
    { 0: [line("p1", "c1"), line("p2", "c2")] },
    100,
    62,
    2,
  ],
  [
    "turning-season",
    "a depot on both sides",
    { 0: [on("p1", "c1"), on("p2", "h1")] },
    95,
    60,
    3,
  ],
  [
    "turning-season",
    "the hill factory, then a depot",
    { 0: [line("p2", "c1")], 1: [on("p2", "h1")] },
    97,
    78,
    2,
  ],
  [
    "two-gates",
    "one hub and the coast road",
    { 1: [line("h1", "c2"), fit("door")], 2: [line("p2", "c3")] },
    94,
    60,
    3,
  ],
  [
    "two-gates",
    "the coast road for the other city",
    { 1: [line("p2", "c2")], 2: [line("h1", "c3")], 3: [fit("door")] },
    95,
    88,
    3,
  ],
  [
    "two-gates",
    "a depot before the last wave",
    {
      0: [on("p1", "h1")],
      1: [line("h1", "c2"), fit("door")],
      2: [line("p2", "c3")],
    },
    98,
    90,
    3,
  ],
];
it.each(networks)(
  "%s is finished with %s",
  (id, _, plan, part, cost, stars) => {
    const s = play(id, plan);
    expect([share(s), s.spent, starsFor(s.level, s.spent)]).toEqual([
      part,
      cost,
      stars,
    ]);
    expect(passed(s)).toBe(true);
  },
);
it.each([
  ["harvest", {}],
  ["harvest", { 0: [fit("rack")] }],
  ["plain", { 3: [line("h1", "c2"), fit("door")] }],
  ["plain", { 0: [depot(12, 3)], 3: [line("h1", "c2")] }],
  // The near city is loud first, but the depot belongs to the far one.
  ["first-wave", { 0: [line("p1", "c2")], 1: [on("p1", "c1")] }],
  // What was enough one level before is not enough here.
  ["night-shift", { 0: [line("p1", "c1"), on("p1", "c1")] }],
  ["night-shift", { 0: [fit("door")] }],
  ["turning-season", { 0: [on("p2", "h1")] }],
  [
    "two-gates",
    { 0: [on("p1", "h1")], 1: [line("h1", "c2")], 2: [line("p2", "c3")] },
  ],
])("%s needs more than %j", (id, plan) => {
  expect(passed(play(id, plan))).toBe(false);
});
it("has a next step on a map without a hub, at every turn", () => {
  const { nodes } = level("first-wave");
  expect(nodes.some((n) => n.type === "H")).toBe(false);
  expect(timedTip(createState(level("first-wave"))).next).toBe("c2");
  play("first-wave", { 0: [line("p1", "c2")] }, (s) => {
    expect(timedTip(s).text).toBeTruthy();
  });
});
it("says that the clock stands still when a city has grown", () => {
  const s = createState(level("first-wave"));
  for (const cmd of [line("p1", "c2"), line("p2", "c2")])
    applyCommand(s, cmd(s));
  s.speed = 1;
  while (!s.stage) tick(s);
  expect(timedTip(s)).toMatchObject({ title: "Yeni aşama · Oyun durdu" });
  expect(timedTip(s).text).toMatch(/^Malatya artık her tur 2 paket istiyor\./);
  s.speed = 1;
  tick(s);
  expect(timedTip(s).title).not.toBe("Yeni aşama · Oyun durdu");
});
it("tells the turn and the size of the next change from the rules", () => {
  const s = createState(level("first-wave")),
    at = (id) => s.nodes.find((n) => n.id === id);
  expect(coming(s, at("c1")).slice(0, 2)).toEqual([
    [0, 1],
    [40, 2],
  ]);
  s.speed = 1;
  s.whole = true;
  for (let i = 0; i < 25; i++) tick(s);
  expect(coming(s, at("c1"))[1]).toEqual([15, 2]);
  const dry = createState(level("turning-season"));
  expect(coming(dry, dry.nodes[0])[1]).toEqual([40, 1]);
  const final = createState(level("two-gates")),
    c3 = final.nodes.find((n) => n.id === "c3");
  expect(coming(final, c3).slice(0, 2)).toEqual([
    [0, 0],
    [70, 1],
  ]);
});
const key = "griduza.intro";
// A finished campaign of eight levels, and `id` halfway as the open one.
function stored(id, state) {
  const box = storage(),
    save = openSave(null, box);
  save.write(save.state);
  const raw = JSON.parse(box.raw[key]),
    best = { stars: 2, spent: 60 };
  raw.best = best;
  raw.levels = Object.fromEntries(
    levels.slice(1, 8).map((l) => [l.id, { state: null, best }]),
  );
  if (state) {
    raw.active = id;
    raw.levels[id] = { state: { ...state, level: undefined }, best: null };
  }
  box.raw[key] = JSON.stringify(raw);
  return box;
}
it.each(networks)("%s goes on from a save with %s", (id, _, plan) => {
  // Opened anew after every seventh turn. Nothing may be paid or delivered twice.
  const again = play(id, plan, (s) => {
      if (s.tick % 7 && !s.completed) return;
      const box = stored(id, s);
      for (let i = 0; i < 2; i++) {
        const save = openSave(null, box);
        expect(save.status).toBe("loaded");
        expect(save.write(save.state)).toBe(true);
      }
      const { state } = openSave(null, box);
      expect([state.nodes, state.edges, state.stage, state.elapsed]).toEqual([
        s.nodes,
        s.edges,
        s.stage,
        s.elapsed,
      ]);
      return state;
    }),
    once = play(id, plan);
  for (const k of ["total", "spent", "credits", "earned", "tick", "tally"])
    expect(again[k]).toEqual(once[k]);
});
it("refuses a half network that was paid or delivered twice", () => {
  const s = createState(level("plain"));
  applyCommand(s, depot(12, 3)());
  applyCommand(s, fit("rack")());
  s.speed = 1;
  for (let i = 0; i < 60; i++) tick(s);
  const { status, state } = openSave(null, stored("plain", s));
  expect([status, state.levelId]).toEqual(["loaded", "plain"]);
  const at = (o, id) => o.nodes.find((n) => n.id === id);
  for (const change of [
    (o) => (o.total += 5),
    (o) => (o.credits += 20),
    (o) => (o.earned += 20),
    (o) => (o.tick += 1),
    (o) => (o.tally[0].c1.got += 1),
    (o) => (at(o, "b1").stock = 99),
    (o) => (at(o, "h1").part = "door"),
    (o) => delete at(o, "h1").part,
    (o) => (at(o, "b1").store = undefined),
    (o) => (o.edges.at(-1).cost = 8),
  ]) {
    const broken = structuredClone(s);
    change(broken);
    expect(openSave(null, stored("plain", broken)).status).toBe("broken");
  }
});
it("opens level 9 for a save that knows eight levels", () => {
  const box = stored(),
    save = openSave(null, box);
  expect([save.unlocked("harvest"), save.unlocked("plain")]).toEqual([
    true,
    false,
  ]);
  expect(save.select("harvest", save.state)).toBe(true);
  expect(openSave(null, box).state.levelId).toBe("harvest");
});
it("takes a depot back with its way, its load and its price", () => {
  const s = createState(level("harvest"));
  s.speed = 1;
  for (let i = 0; i < 12; i++) tick(s);
  const { edges, nodes, credits, spent } = structuredClone(s);
  expect(applyCommand(s, depot(9, 5)())).toEqual({ ok: true, cost: 30 });
  expect(s.edges.map((e) => [e.from, e.to, e.cost])).toEqual([
    ["p1", "h1", 0],
    ["h1", "b1", 0],
    ["b1", "c1", 0],
  ]);
  expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
  expect(s).toMatchObject({ edges, nodes, credits, spent });
  // Only on a line, and not into the lines of another depot.
  expect(applyCommand(s, depot(9, 7)()).reasonKey).toBe("line");
  applyCommand(s, depot(9, 5)());
  expect(applyCommand(s, depot(8, 5)()).reasonKey).toBe("line");
});
it("waits at the start of every new stage", () => {
  const s = createState(level("plain")),
    seen = [];
  s.whole = true;
  while (!s.completed) {
    s.speed = 1;
    while (s.speed) advance(s, 100);
    seen.push([s.stage, s.stageTicks]);
  }
  expect(seen.slice(0, -1)).toEqual(
    s.level.stages.slice(1).map((_, i) => [i + 1, 0]),
  );
});
it.each(levels.filter((l) => l.timed))(
  "ends $id at the turn it can not be won any more, and never before",
  (map) => {
    const s = createState(map),
      all = createState(map);
    all.whole = true;
    while (!s.completed) {
      s.speed = all.speed = 1;
      tick(s);
      tick(all);
      expect(passed(s)).toBe(!s.completed);
      expect(broken(s) === crates).toBe(s.completed);
      expect(missed(s)).toBe(missed(all));
    }
    expect(missed(s)).toBeGreaterThan(allowed(s));
    expect(failed(s)).toBe(true);
    while (!all.completed) {
      all.speed = 1;
      tick(all);
    }
    expect(share(all)).toBeLessThan(map.pass);
    // The allowance is the old target, counted from the other side.
    const need = map.stages.reduce(
      (v, a) =>
        v + a.ticks * Object.values(a.demand).reduce((x, y) => x + y, 0),
      0,
    );
    expect(Math.floor((100 * (need - allowed(s))) / need)).toBe(map.pass);
    expect(Math.floor((100 * (need - allowed(s) - 1)) / need)).toBeLessThan(
      map.pass,
    );
  },
);
it("stops once when half of the crates are gone, and never for a look ahead", () => {
  const s = createState(level("first-ferry")),
    stops = [];
  while (!s.completed) {
    s.speed = 1;
    while (s.speed) advance(s, 100);
    if (!s.completed) stops.push(broken(s) >= crates / 2);
  }
  expect(stops).toEqual([true]);
  expect(playOut(createState(s.level)).tick).toBe(
    s.level.stages.reduce((v, a) => v + a.ticks, 0),
  );
});
it("sends first where the player says, without starving the other city", () => {
  const start = () => {
      const s = createState(level("first-wave"));
      s.whole = true;
      applyCommand(s, line("p1", "c2")(s));
      return s;
    },
    first = (s, to) =>
      applyCommand(s, {
        type: "PUT_FIRST",
        id: s.edges.find((e) => e.from === "p1" && e.to === to).id,
      }),
    lack = (s) =>
      Object.fromEntries(
        Object.entries(sums(playOut(s))).map(([id, c]) => [id, c.need - c.got]),
      ),
    even = start(),
    price = even.credits,
    was = lack(even);
  // The same lines and the same credits: one order wins the level, two lose it.
  expect(passed(playOut(even))).toBe(false);
  expect(first(even, "c2")).toEqual({ ok: true, cost: 0 });
  expect(even.credits).toBe(price);
  expect(passed(playOut(even))).toBe(true);
  expect(lack(even).c2).toBeLessThan(was.c2);
  expect(lack(even).c1).toBeGreaterThan(was.c1);
  expect(brings(start(), { type: "PUT_FIRST", id: even.edges.at(-1).id })).toBe(
    "Bölüm sonuna kadar Malatya\u00a0−8, Elazığ\u00a0+17 paket.",
  );
  // Another choice takes its place, the same one again ends it, undo goes back.
  first(even, "c1");
  expect(even.edges.filter((e) => e.first).map((e) => e.to)).toEqual(["c1"]);
  expect(passed(playOut(even))).toBe(false);
  first(even, "c1");
  expect(even.edges.some((e) => "first" in e)).toBe(false);
  expect(lack(even)).toEqual(was);
  applyCommand(even, { type: "UNDO" });
  expect(even.edges.filter((e) => e.first)).toHaveLength(1);
  // It stays with the line in a save, and goes with it when the line is sold.
  const { id } = even.edges.find((e) => e.first);
  for (let i = 0; i < 9; i++) {
    even.speed = 1;
    tick(even);
  }
  even.speed = 0;
  const back = openSave(null, stored("first-wave", even));
  expect(back.status).toBe("loaded");
  expect(lack({ ...back.state, whole: true })).toEqual(lack(even));
  applyCommand(even, { type: "DELETE_EDGE", id });
  expect(even.edges.some((e) => e.first)).toBe(false);
  // Only where a building has two lines, and only in a timed level.
  expect(first(even, "c2").ok).toBe(false);
  const wrong = structuredClone(back.state);
  wrong.edges.forEach((e) => (e.first = true));
  expect(openSave(null, stored("first-wave", wrong)).status).toBe("broken");
});
it("promises for a depot what it really brings", () => {
  const s = createState(level("harvest")),
    more =
      play("harvest", { 0: [depot(9, 5)] }).total - play("harvest", {}).total;
  expect(brings(s, depot(9, 5)())).toBe(
    "Bölüm sonuna kadar Konya\u00a0+" + more + " paket.",
  );
});
