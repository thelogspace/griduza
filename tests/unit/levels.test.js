import { describe, expect, it } from "vitest";
import { makeEndless } from "../../src/endless.js";
import {
  advance,
  alternative,
  applyCommand,
  around,
  createState,
  diagnosis,
  nextTurns,
  recovered,
  route,
  shortage,
  starLimit,
  starsFor,
  started,
  through,
  tick,
  trial,
  trialLine,
  validateCommand,
  trialUpgrade,
} from "../../src/game.js";
import {
  budget,
  draftSum,
  hubLine,
  withHub,
  cutOff,
  directLines,
  lastExit,
  blockade,
  rescue,
  openPair,
  pairPlan,
  pairViaHub,
  sourcesFor,
  moves,
  directOrHub,
  hubBill,
  nearEnds,
  planText,
  playPlan,
  shortLater,
  strain,
  explain,
  makesNext,
  narrowNext,
  strained,
  refusal,
  spare,
  supplied,
  swing,
  compareLines,
  compareNext,
  linePlan,
  lineText,
  detour,
  gate,
  afterHub,
  narrows,
  reach,
  twoPlans,
  twoWays,
  redraw,
  nextLines,
  pricesAfter,
  reroute,
  supplier,
} from "../../src/guide.js";
import { guidance } from "../../src/hints.js";
import { verdict, mastery, longWay, spending } from "../../src/review.js";
import { levelNumber, levels as order, nextLevel } from "../../src/levels.js";
import { rules } from "../../src/config.js";
import { openSave } from "../../src/save.js";
import { useOldMaps } from "../fixtures/oldmaps.js";
useOldMaps(order);

const files = import.meta.glob("../../src/levels/*.json", {
  eager: true,
  import: "default",
});
const levels = Object.fromEntries(
  Object.values(files).map((level) => [level.id, level]),
);

// Each solution lists the commands issued at the start of every stage.
// Lines: "from to x,y ..." with corner points only. "+h1" upgrades a hub, "-h1 c4" deletes a line,
// "@13,2" places a hub. Placed hubs are b1, b2 in that order.
const solutions = {
  intro: {
    upgrade: [["p h", "h c1"], ["h c2 5,8", "+h"], []],
    direct: [["p h", "h c1"], ["p c2 2,8"], []],
  },
  "short-path": {
    fork: [["p1 h1 2,3", "h1 c1"], ["p1 h2 2,9", "h2 c2"], ["h2 c3 6,7 10,7"]],
    bypass: [["p1 c1 2,2 11,2"], ["p1 h2 2,9", "h2 c2"], ["h2 c3 6,7 10,7"]],
  },
  "double-demand": {
    upgrade: [["p1 h1", "h1 c1 5,3"], ["h1 c2 5,9", "+h1"], ["p1 c3 1,11"]],
    split: [["p1 h1", "h1 c1 5,3"], ["p1 c2 1,12 10,12"], ["h1 c3", "+h1"]],
    factory: [["p1 h1", "p1 c1 1,3"], ["h1 c2 6,6 6,9"], ["h1 c3", "+h1"]],
  },
  "tight-network": {
    transfer: [
      ["p1 h1", "h1 c1 5,2", "p1 c2 1,5", "p2 h2", "h2 c3"],
      ["-p1 c2", "p2 c2 1,5"],
      ["h2 c4", "+h2"],
    ],
    shared: [
      ["p1 h1", "h1 c1 5,2", "h1 c2 5,5", "p2 h2", "h2 c3"],
      ["-h1 c2", "h2 c2 5,6 11,6", "+h2"],
      ["p2 c4 1,13"],
    ],
  },
  "far-point": {
    direct: [
      ["p1 h1", "h1 c1", "p2 c3 1,11"],
      ["p1 c2 1,4 13,4"],
      ["p2 c2 13,10"],
    ],
    upgrade: [
      ["p1 h1", "h1 c1", "p2 c3 1,11"],
      ["h1 c2 7,4 13,4", "+h1"],
      ["p2 c2 13,10"],
    ],
    // Round the lake and the stones, so the narrow shore stays free.
    around: [
      ["p1 h1", "h1 c1", "p2 c3 1,14 13,14"],
      ["p1 c2 1,4 13,4"],
      ["p2 c2 0,10 0,15 15,15 15,8"],
    ],
  },
  balanced: {
    direct: [
      ["p1 h1", "h1 c1", "p2 h2", "h2 c3"],
      ["p1 c2 1,6", "h2 c4 6,14", "+h2"],
      ["p2 c2 1,8 11,8"],
    ],
    upgrade: [
      ["p1 h1", "h1 c1", "p2 h2", "h2 c3"],
      ["h1 c2 6,6", "h2 c4 6,14", "+h1", "+h2"],
      ["p2 c2 1,8 11,8"],
    ],
    // No upgrade at all: both factories also feed a city themselves.
    lean: [
      ["p1 h1", "h1 c1", "p2 c3 1,12 13,12"],
      ["p1 c2 1,4 11,4", "p2 h2", "h2 c4 12,11 12,10 14,10 14,14"],
      ["h2 c2 6,10 11,10"],
    ],
  },
  rewire: {
    direct: [
      ["-h1 c4", "p2 h2", "h2 c3", "p2 c4 1,16 14,16"],
      ["p1 c2 1,7"],
      ["h2 c4 6,15", "+h2"],
    ],
    near: [
      ["-h1 c4", "p2 h2", "h2 c3", "p2 c4 1,15"],
      ["p1 c2 1,4 14,4"],
      ["h2 c4 6,13 14,13", "+h2"],
    ],
    upgrade: [
      ["-h1 c4", "p2 h2", "h2 c3", "h2 c4 6,15"],
      ["h1 c2 6,7", "+h1", "+h2"],
      ["p2 c4 1,16 14,16"],
    ],
  },
  master: {
    near: [
      ["@10,2", "@9,9", "p1 b1", "b1 c1", "p2 b2", "b2 c3", "p3 c5"],
      ["b1 c2 10,5", "b2 c4 9,12", "+b1", "+b2"],
      ["p1 c6 1,5", "p2 c7 18,12"],
    ],
    early: [
      ["@8,2", "@10,9", "p1 b1", "b1 c1", "p2 b2", "b2 c3", "p3 c5"],
      ["b1 c2 8,5", "b2 c4 10,12", "+b1", "+b2"],
      ["p1 c6 1,5", "p2 c7 18,12"],
    ],
    // The second hub feeds the south east, a factory reaches Roma itself.
    east: [
      ["@11,3", "@13,12", "p2 c3", "p1 b1 10,2 10,3", "b1 c1", "p3 c5"],
      ["b2 c4", "p2 b2 18,11 13,11", "b1 c2", "+b1"],
      ["p1 c6 1,3 5,3", "b2 c7", "+b2"],
    ],
    // The first hub feeds the middle, a factory reaches Paris itself.
    west: [
      ["@5,4", "@9,9", "p2 b2", "p1 c1", "b2 c3", "p3 c5"],
      ["b2 c4 9,12", "b1 c2 6,4 6,5", "p1 b1 1,4", "+b2"],
      ["b1 c6", "p2 c7 18,12", "+b1"],
    ],
  },
};
// The cheaper route of each level must be worth three stars.
const best = {
  intro: 34,
  "short-path": 62,
  "double-demand": 78,
  "tight-network": 102,
  "far-point": 112,
  balanced: 136,
  rewire: 134,
  master: 144,
};

function command(s, line) {
  if (line[0] === "+") return { type: "UPGRADE_HUB", id: line.slice(1) };
  if (line[0] === "@") {
    const [x, y] = line.slice(1).split(",").map(Number);
    return { type: "PLACE_HUB", x, y };
  }
  if (line[0] === "-") {
    const [from, to] = line.slice(1).split(" ");
    const { id } = s.edges.find((e) => e.from === from && e.to === to);
    return { type: "DELETE_EDGE", id };
  }
  const [from, to, ...corners] = line.split(" ");
  const at = (id) => {
    const n = s.nodes.find((n) => n.id === id);
    return [n.x, n.y];
  };
  const path = [at(from)];
  for (const goal of [...corners.map((c) => c.split(",").map(Number)), at(to)])
    while (String(path.at(-1)) !== String(goal)) {
      const [x, y] = path.at(-1);
      if (x !== goal[0] && y !== goal[1]) throw Error("Diagonal: " + line);
      path.push([x + Math.sign(goal[0] - x), y + Math.sign(goal[1] - y)]);
    }
  return { type: "BUILD_EDGE", from, to, path };
}
function memory() {
  const data = new Map();
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
  };
}
function reload(s) {
  const storage = memory();
  // Open every earlier level so that this one can be selected.
  for (const { id } of order.slice(0, levelNumber(s.levelId) - 1)) {
    const save = openSave(null, storage);
    save.best = { stars: 1, spent: 1 };
    expect(save.select(nextLevel(id).id, save.state)).toBe(true);
  }
  const active = openSave(null, storage);
  expect(active.state.levelId).toBe(s.levelId);
  expect(active.write(s)).toBe(true);
  const saved = openSave(null, storage);
  expect(saved.status).toBe("loaded");
  return saved.state;
}
function play(level, stages) {
  let s = createState(level);
  let stock = 0;
  for (const [i, lines] of stages.entries()) {
    expect(s.stage).toBe(i);
    for (const line of lines)
      expect(applyCommand(s, command(s, line)), line).toMatchObject({
        ok: true,
      });
    // Reload from disk so that every level also proves its save format.
    s = reload(s);
    s.speed = 1;
    const limit = s.tick + 500;
    while (!s.notice && !s.completed && s.tick < limit) {
      const { produced, delivered } = tick(s);
      stock += produced - delivered;
      expect(s.nodes.reduce((sum, n) => sum + n.stock, 0)).toBe(stock);
      expect(s.nodes.every((n) => n.stock >= 0 && n.stock <= n.cap)).toBe(true);
      expect(s.credits).toBeGreaterThanOrEqual(0);
    }
    if (i < stages.length - 1) {
      expect(s.notice, "stage " + (i + 1) + " stalled").toBeGreaterThan(0);
      while (s.stage === i) advance(s, Math.min(100, s.notice));
    }
  }
  return s;
}

it("gives the long line of level 7 back without a refund after an undo", () => {
  const s = createState(levels.rewire);
  s.speed = 0;
  const line = s.edges.find((e) => e.to === "c4"),
    before = structuredClone(s.edges),
    { credits } = s,
    rest = { ...s, edges: s.edges.filter((e) => e !== line) },
    path = route(rest, "p2", "c4");
  const c = { type: "REROUTE_EDGE", id: line.id, from: "p2", path };
  expect(applyCommand(s, c).ok).toBe(true);
  expect(s.credits).toBe(credits - (path.length - 1) * 2);
  expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
  expect(s.edges).toEqual(before);
  expect(s.credits).toBe(credits);
  // It is the given line again, so selling it brings nothing.
  expect(
    Math.abs(validateCommand(s, { type: "DELETE_EDGE", id: line.id }).cost),
  ).toBe(0);
});
it("measures both ways into a hub of level 8 and never crosses the two lines", () => {
  const s = createState(levels.master),
    [one, two] = [0, 1].map((side) => hubLine(s, [4, 9], "c3", "p1", side)),
    ahead = (line) => line.ahead.find((l) => l.id === "c6").cost;
  expect([one.cost, two.cost]).toEqual([28, 28]);
  expect([ahead(one), ahead(two)]).toEqual([30, 10]);
  for (const line of [one, two]) {
    const taken = [...line.entry.path, ...line.exit.path.slice(1)].map(String);
    expect(new Set(taken).size).toBe(taken.length);
    expect(line.other.length).toBeGreaterThan(0);
    expect(line.other.some((q) => taken.includes(String(q)))).toBe(false);
  }
});
it("lets a picked cell of level 6 move the price of the later line both ways", () => {
  const s = play(levels.balanced, [["p1 h1", "h1 c1", "p2 h2", "h2 c3"]]);
  while (s.notice) advance(s, 100);
  s.speed = 0;
  const from = "p1",
    to = "c2",
    way = (cell) => ({
      type: "BUILD_EDGE",
      from,
      to,
      path: cell ? through(s, from, to, cell) : route(s, from, to),
    }),
    auto = way(),
    // The same price today, and the first two cells of the way down to Ordu.
    same = way([1, 6]),
    dear = way([0, 5]);
  expect(same.path.length).toBe(auto.path.length);
  expect(dear.path.length).toBeGreaterThan(auto.path.length);
  const [picked, plain] = compareLines(s, [same, auto]);
  expect(picked).toMatchObject({ id: "c2", second: true, cost: 16 });
  expect(plain).toMatchObject({ id: "c2", second: true, cost: 20 });
  for (const c of [same, dear])
    expect(applyCommand(structuredClone(s), c).ok).toBe(true);
});
it("leads a paid line of level 2 through a picked cell in one step", () => {
  const s = play(levels["short-path"], [["p1 h1 2,3", "h1 c1"]]);
  while (s.notice) advance(s, 100);
  s.speed = 0;
  for (const [from, to] of [
    ["p1", "h2"],
    ["h2", "c2"],
  ]) {
    const path = route(s, from, to);
    expect(applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok).toBe(
      true,
    );
  }
  const edge = s.edges.at(-1),
    { credits } = s,
    before = structuredClone(s.edges);
  // No other way is offered here, so only the player can find this one.
  expect(detour(s, edge)).toBeUndefined();
  const way = detour(s, edge, [6, 10]);
  expect(way).toMatchObject({ cost: 14, refund: 7, net: 7 });
  expect(way.later).toMatchObject({ id: "c3", was: 26, cost: 14 });
  // The cells it has now are no change, and a closed cell has no way.
  expect(detour(s, edge, edge.path[2])).toBeUndefined();
  expect(detour(s, edge, [6, 6])).toBeUndefined();
  expect(applyCommand(s, way.command).ok).toBe(true);
  expect(s.credits).toBe(credits - 7);
  expect(reload(s).edges.at(-1).path).toEqual(way.path);
  expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
  expect(s.credits).toBe(credits);
  expect(s.edges).toEqual(before);
});
it("keeps the selected city in the placement hint", () => {
  const s = createState(levels.master);
  expect(guidance(s, "hub", { aim: "c1" }, true).text).toContain("Paris");
});
it("covers every level file", () => {
  // The timed levels are played in timed.test.js.
  expect(Object.keys(levels).sort()).toEqual(order.map((l) => l.id).sort());
  expect(order.filter((l) => !l.timed).map((l) => l.id)).toEqual(
    Object.keys(solutions),
  );
  expect(order.length).toBeGreaterThanOrEqual(6);
});
it("keeps campaign labels and landmarks with the right map", () => {
  for (const level of order) {
    expect(level.place?.trim()).toBeTruthy();
    const cities = level.nodes.filter((n) => n.type === "C").map((n) => n.id);
    for (const id of Object.keys(level.landmarks ?? {}))
      expect(cities).toContain(id);
  }
});
describe.each(Object.keys(solutions))("%s", (id) => {
  it.each(Object.keys(solutions[id]))("can be finished: %s", (name) => {
    const s = play(levels[id], solutions[id][name]);
    expect(s.completed).toBe(true);
    const goals = {
      "short-path": "bypass",
      "double-demand": "factory",
      "tight-network": "shared",
      // Every one of these leads to Samsun through a hub.
      balanced: "none",
      "far-point": "around",
      master: "west",
    };
    if (goals[id]) expect(mastery(s).met).toBe(name === goals[id]);
    else expect(mastery(s)).toBeUndefined();
    expect(s.ratio).toBeGreaterThanOrEqual(0.95);
    expect(s.grant).toBe(120);
  });
  it("earns three stars on the cheapest known route", () => {
    const spent = Object.values(solutions[id]).map(
      (stages) => play(levels[id], stages).spent,
    );
    expect(Math.min(...spent)).toBe(best[id]);
    expect(best[id]).toBeLessThanOrEqual(starLimit(levels[id], 3));
  });
});
it("explains a city that is short of production", () => {
  const s = createState(levels["tight-network"]);
  for (const line of ["p1 h1", "h1 c1 5,2", "p2 h2", "h2 c3", "h2 c2 5,5"])
    expect(applyCommand(s, command(s, line)).ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 30; i++) tick(s);
  expect(s.bottleneck).toBe(true);
  expect(shortage(s)).toMatchObject({
    cause: { id: "p2" },
    gives: 1,
    needs: 2,
  });
  // The other producer is only marked after a long wait, and never without the guide.
  const title = "Fabrika 2 üretimi yetmiyor · 1/2";
  const hint = (enabled, idle) => guidance(s, "build", {}, enabled, idle);
  expect(hint(true)).toMatchObject({ title, next: null, after: "p1" });
  expect(hint(true, true)).toMatchObject({ title, next: "p1" });
  expect(hint(false, true)).toMatchObject({ title, next: null });
  expect(applyCommand(s, command(s, "h1 c2 5,4 11,4")).ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 30; i++) tick(s);
  expect(s.bottleneck).toBe(false);
  expect(shortage(s)).toBeUndefined();
});
it("starts with free lines that refund nothing and block the way", () => {
  const s = createState(levels.rewire);
  expect(s.edges).toHaveLength(3);
  expect([s.credits, s.spent, started(s)]).toEqual([120, 0, false]);
  expect(applyCommand(s, command(s, "p2 h2")).ok).toBe(true);
  const straight = command(s, "h2 c3");
  expect(applyCommand(s, straight).reasonKey).toBe("blocked");
  // The way around the old line works, but costs more than deleting it.
  expect(route(s, "h2", "c3").length).toBeGreaterThan(straight.path.length + 8);
  expect(applyCommand(s, command(s, "-h1 c4")).cost).toBeCloseTo(0);
  expect(s.credits).toBe(110);
  expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
  expect(s.edges).toHaveLength(4);
  applyCommand(s, command(s, "-h1 c4"));
  expect(reload(s).edges).toHaveLength(3);
  expect(applyCommand(s, straight).ok).toBe(true);
  // Building the same line again is not free.
  const old = levels.rewire.edges[0];
  applyCommand(s, command(s, "-p1 h1"));
  expect(applyCommand(s, { ...old, type: "BUILD_EDGE" }).cost).toBe(10);
  expect(reload(s).spent).toBe(36);
});
it("lets the player place, remove and restore a limited number of hubs", () => {
  const s = createState(levels.master);
  const place = (x, y) => applyCommand(s, { type: "PLACE_HUB", x, y });
  expect(place(1, 2).reasonKey).toBe("cell");
  expect(place(8, 6).reasonKey).toBe("cell");
  expect(place(20, 6).reasonKey).toBe("cell");
  expect(place(10, 2)).toMatchObject({ ok: true, cost: 0 });
  expect(started(s)).toBe(true);
  expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
  expect(started(s)).toBe(false);
  place(10, 2);
  place(13, 9);
  expect(place(5, 5).reasonKey).toBe("hubs");
  applyCommand(s, command(s, "p1 b1"));
  const remove = (id) => applyCommand(s, { type: "REMOVE_HUB", id });
  expect(remove("b1").reasonKey).toBe("linked");
  expect(remove("c1").reasonKey).toBe("hub");
  applyCommand(s, { type: "UPGRADE_HUB", id: "b2" });
  const { credits } = s;
  expect(remove("b2").cost).toBe(-15);
  expect(s.credits).toBe(credits + 15);
  place(6, 9);
  const saved = reload(s);
  expect(saved.nodes.filter((n) => n.built)).toMatchObject([
    { id: "b1", x: 10, y: 2 },
    { id: "b2", x: 6, y: 9 },
  ]);
  expect(
    applyCommand(createState(levels.balanced), {
      type: "PLACE_HUB",
      x: 3,
      y: 3,
    }).ok,
  ).toBe(false);
});
it("runs producers at their own rate and rejects a missing one", () => {
  const level = structuredClone(levels["tight-network"]);
  const rates = createState(level).nodes.map((n) => n.rate);
  expect(rates).toEqual([2, 1, 0, 0, 0, 0, 0, 0]);
  delete level.stages[1].rate.p2;
  expect(() => createState(level)).toThrow();
});

it.each(["far-point", "balanced"])(
  "%s needs a second city line in the final stage",
  (id) => {
    const [first, second, last] = solutions[id].direct;
    const s = play(levels[id], [first, second]);
    while (s.notice) advance(s, Math.min(100, s.notice));
    for (let i = 0; i < 100; i++) tick(s);
    expect(s.completed).toBe(false);
    expect(s.bottleneck).toBe(true);
    expect(shortage(s)).toMatchObject({
      cause: { id: "c2" },
      gives: 2,
      needs: 3,
    });
    const { text } = explain(s, diagnosis(s));
    expect(text).toContain("ikinci hat");
    // Widening exists only in the endless mode.
    expect(text).not.toContain("genişlet");
    expect(applyCommand(s, command(s, last[0])).ok).toBe(true);
    s.speed = 1;
    for (let i = 0; i < 100; i++) tick(s);
    expect(s.bottleneck).toBe(false);
    expect(s.completed).toBe(true);
  },
);

it.each(Object.keys(solutions).slice(1))(
  "%s requires another decision after each reference setup",
  (id) => {
    const route = Object.values(solutions[id])[0];
    for (const count of [1, 2]) {
      const s = play(levels[id], route.slice(0, count));
      while (s.notice) advance(s, Math.min(100, s.notice));
      for (let i = 0; i < 500; i++) tick(s);
      expect(s.completed || !!s.notice).toBe(false);
    }
  },
);
it("identifies stranded supply after a second producer joins Konya", () => {
  const s = play(levels["tight-network"], [
    solutions["tight-network"].shared[0],
  ]);
  while (s.notice) advance(s, Math.min(100, s.notice));
  for (const line of ["h2 c2 5,6 11,6", "+h2"])
    expect(applyCommand(s, command(s, line)).ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 100; i++) tick(s);
  expect(shortage(s)).toMatchObject({ shared: { id: "c2" } });
});

it("tries one line for ten ticks without touching the game", () => {
  const s = createState(levels["double-demand"]);
  const line = (from, to) => ({
    type: "BUILD_EDGE",
    from,
    to,
    path: route(s, from, to),
  });
  for (const [from, to] of [
    ["p1", "h1"],
    ["h1", "c1"],
  ])
    applyCommand(s, line(from, to));
  s.speed = 1;
  while (!s.notice) tick(s);
  while (s.notice) advance(s, 100);
  s.speed = 1;
  for (let i = 0; i < 20; i++) tick(s);
  const before = structuredClone(s),
    helps = line("p1", "c2"),
    shares = line("h1", "c2"),
    delivered = (result) => result.cities.map((c) => c.delivered);
  expect(delivered(trial(s, 1))).toEqual([20, 0]);
  expect(delivered(trialLine(s, helps, 1))).toEqual([20, 10]);
  // A line that feeds one city can take cubes from another.
  expect(delivered(trialLine(s, shares, 1))).toEqual([18, 10]);
  expect(trialLine(s, helps, 1)).toEqual(trialLine(s, helps, 1));
  // Two lines of the same length deliver the same.
  const path = alternative(s, "p1", "c2", helps.path);
  expect(String(path)).not.toBe(String(helps.path));
  expect(trialLine(s, { ...helps, path }, 1)).toEqual(trialLine(s, helps, 1));
  expect(trialLine({ ...s, credits: 5 }, helps, 1)).toBeUndefined();
  expect(s).toEqual(before);
  // The same ten ticks in a real copy.
  const real = structuredClone(s);
  applyCommand(real, shares);
  real.speed = 1;
  const got = { c1: 0, c2: 0 };
  for (let i = 0; i < 10; i++) {
    tick(real);
    for (const n of real.nodes) if (n.demand) got[n.id] += n.demand - n.unmet;
  }
  expect(Object.values(got)).toEqual([18, 10]);
});
it("tries a deletion for ten ticks and matches the real sale", () => {
  const delivered = (result) => result.cities.map((c) => c.delivered);
  const run = (id, lines, ticks) => {
    const s = createState(levels[id]);
    for (const line of lines)
      expect(applyCommand(s, command(s, line)).ok).toBe(true);
    s.speed = 1;
    for (let i = 0; i < ticks; i++) tick(s);
    s.speed = 0;
    return s;
  };
  const start = solutions.balanced.direct[0];
  for (const [s, line, refund, was, then] of [
    // The line that comes with level 7 is worth nothing, but İstanbul lives on it.
    [run("rewire", [], 20), "-h1 c4", 0, [10, 0, 10], [10, 0, 0]],
    [run("balanced", start, 20), "-h1 c1", 10, [10, 10], [9, 10]],
    // The hub and the city still hold enough for these ten ticks.
    [run("balanced", start, 20), "-p1 h1", 7, [10, 10], [10, 10]],
  ]) {
    const before = structuredClone(s),
      sale = command(s, line);
    expect(delivered(trial(s, 0))).toEqual(was);
    for (let i = 0; i < 3; i++)
      expect(delivered(trialLine(s, sale, 0))).toEqual(then);
    expect(s).toEqual(before);
    const real = structuredClone(s),
      got = then.map(() => 0);
    expect(-applyCommand(real, sale).cost).toBeCloseTo(refund);
    expect(real.credits).toBe(before.credits + refund);
    real.speed = 1;
    const play = () => {
      for (let i = 0; i < 10; i++) {
        tick(real);
        real.nodes
          .filter((n) => n.demand)
          .forEach((n, i) => (got[i] += n.demand - n.unmet));
      }
    };
    play();
    expect(got).toEqual(then);
    if (line === "-p1 h1") {
      // The stock runs out later, which the short trial cannot show.
      play();
      play();
      expect(got[0]).toBeLessThan(30);
    }
    // A line that is gone, or a finished level, has nothing to try.
    expect(trialLine(real, sale, 0)).toBeUndefined();
    expect(trialLine({ ...s, completed: true }, sale, 0)).toBeUndefined();
  }
});
it("previews the next ten ticks without touching the network or undo", () => {
  const s = createState(levels["short-path"]);
  for (const line of solutions["short-path"].fork[0])
    expect(applyCommand(s, command(s, line)).ok).toBe(true);
  const before = structuredClone(s);
  expect(trial(s, 0)).toEqual({
    cities: [{ id: "c1", delivered: 9, need: 10 }],
    percent: 90,
  });
  expect(trial(s, 1).cities).toEqual([
    { id: "c1", delivered: 18, need: 20 },
    { id: "c2", delivered: 0, need: 10 },
  ]);
  expect(s).toEqual(before);
  expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
  expect(s.edges).toHaveLength(1);
});
it("previews the actual stage change with retained stocks and routing order", () => {
  const s = play(levels["balanced"], solutions.balanced.direct.slice(0, 2));
  const before = structuredClone(s);
  const result = trial(s, 2);
  expect(s).toEqual(before);
  while (s.notice) advance(s, Math.min(100, s.notice));
  for (let i = 0; i < 10; i++) tick(s);
  expect(result.percent).toBe(Math.floor(s.ratio * 100));
  expect(result.cities.reduce((sum, c) => sum + c.delivered, 0)).toBe(
    s.stageDelivered,
  );
});

// The second stage with the network of the first one, left running for a while.
function stuck(id, stages, extra = []) {
  const s = play(levels[id], stages);
  while (s.notice) advance(s, Math.min(100, s.notice));
  for (const line of extra)
    expect(applyCommand(s, command(s, line)).ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 70; i++) tick(s);
  expect(s.bottleneck).toBe(true);
  return s;
}
function upgraded(s) {
  const copy = structuredClone(s);
  expect(applyCommand(copy, command(copy, "+h1")).cost).toBe(20);
  return copy;
}
it("does not suggest upgrading a hub that already sends all it gets", () => {
  const s = stuck("tight-network", [solutions["tight-network"].shared[0]]);
  expect(trial(s, 1).percent).toBe(80);
  expect(trial(upgraded(s), 1).percent).toBe(80);
  expect(shortage(s)).toMatchObject({
    cause: { id: "p1" },
    gives: 2,
    needs: 3,
  });
  const hint = guidance(s, "build", {}, true);
  expect(hint.title).toBe("Fabrika 1 üretimi yetmiyor · 2/3");
  expect(hint.upgrade).toBeUndefined();
  // The player may still upgrade. The guide only stops recommending it.
  expect(s.credits).toBeGreaterThanOrEqual(20);
});
it("still suggests upgrading a hub that receives more than it can send", () => {
  const { upgrade } = solutions["double-demand"];
  const s = stuck("double-demand", [upgrade[0]], [upgrade[1][0]]);
  const before = trial(s, 1).percent;
  expect(before).toBeLessThan(90);
  expect(trial(upgraded(s), 1).percent).toBeGreaterThan(before);
  expect(shortage(s).cause.id).toBe("h1");
  expect(guidance(s, "build", {}, true)).toMatchObject({
    title: "Merkez dağıtımı yetmiyor · 2/3",
    next: "h1",
    upgrade: "h1",
  });
});
it("solves level 4 only after the doubled line is gone", () => {
  const s = stuck("tight-network", [solutions["tight-network"].shared[0]]);
  const second = { type: "BUILD_EDGE", from: "p2", to: "c2" };
  second.path = route(s, "p2", "c2");
  expect(applyCommand(s, second).ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 100; i++) tick(s);
  expect([s.stage, s.ratio, s.notice]).toEqual([1, 0.8, 0]);
  expect(diagnosis(s)).toMatchObject({
    cause: { id: "c1" },
    shared: { id: "c2" },
  });
  const { title, text } = explain(s, diagnosis(s));
  expect(title).toBe("Ankara için 1 paket eksik");
  expect(text).toContain("Konya iki hattan");
  applyCommand(s, command(s, "-h1 c2"));
  // The edit makes the old diagnosis out of date. Undo brings it back.
  expect(diagnosis(s)).toBeUndefined();
  const undone = structuredClone(s);
  applyCommand(undone, { type: "UNDO" });
  expect(diagnosis(undone).shared.id).toBe("c2");
  s.speed = 1;
  for (let i = 0; i < 100 && !s.notice; i++) tick(s);
  expect(
    s.notice,
    "stage " + s.stage + ", ratio " + s.ratio + ", sent " + s.stageDelivered,
  ).toBeGreaterThan(0);
  expect(trial(s, 1).percent).toBe(100);
});
it("shows the line limit first when a shortage of production exists too", () => {
  const [first, second] = solutions["far-point"].direct;
  const s = stuck("far-point", [first, second]);
  const unmet = () => s.nodes.filter((n) => n.unmet > 0).map((n) => n.id);
  expect(unmet()).toEqual(["c2"]);
  expect(shortage(s).cause.id).toBe("c2");
  s.nodes.find((n) => n.id === "p2").rate = 1;
  for (let i = 0; i < 40; i++) tick(s);
  expect(unmet()).toEqual(["c2", "c3"]);
  expect(shortage(s).cause.id).toBe("c2");
  // Without cubes to fill the line, production is the honest answer.
  for (const n of s.nodes) if (n.type === "P") n.rate = 1;
  for (let i = 0; i < 40; i++) tick(s);
  expect(shortage(s).cause.type).toBe("P");
});
it("keeps the diagnosis while paused and compares an upgrade for free", () => {
  const { upgrade } = solutions["double-demand"];
  const s = stuck("double-demand", [upgrade[0]], [upgrade[1][0]]);
  const running = guidance(s, "build", {}, true);
  s.speed = 0;
  expect(guidance(s, "build", {}, true)).toEqual(running);
  s.speed = 2;
  const before = structuredClone(s);
  expect(trial(s, 1).percent).toBe(66);
  expect(trialUpgrade(s, "h1", 1).percent).toBe(100);
  expect(s).toEqual(before);
  const tight = stuck("tight-network", [solutions["tight-network"].shared[0]]);
  expect(trialUpgrade(tight, "h1", 1).percent).toBe(80);
  // The guide marks nothing when it is off, but the reason stays readable.
  expect(guidance(s, "build", {}, false)).toMatchObject({
    title: running.title,
    next: null,
  });
});
it("does not blame a doubled line when a hub gets no cubes", () => {
  const s = play(levels["short-path"], [solutions["short-path"].fork[0]]);
  while (s.notice) advance(s, Math.min(100, s.notice));
  for (const line of ["-h1 c1", "h1 c2", "p1 c2 1,9", "h2 c1"]) {
    const [from, to] = line.split(" ");
    const result = applyCommand(
      s,
      line[0] === "-"
        ? command(s, line)
        : { type: "BUILD_EDGE", from, to, path: route(s, from, to) },
    );
    expect(result.ok, line + " " + result.reasonKey).toBe(true);
  }
  s.speed = 1;
  for (let i = 0; i < 70; i++) tick(s);
  expect(shortage(s)?.shared).toBeUndefined();
  expect(guidance(s, "build", {}, true).title).toBe("Merkez 2 paket almıyor");
});
it("keeps the last undo when a command is refused", () => {
  const s = createState(levels["short-path"]);
  applyCommand(s, command(s, "p1 h1 2,3"));
  const before = structuredClone(s);
  const { path } = command(s, "p1 h2 2,9");
  const bad = [
    [{ ...command(s, "p1 h1 2,3") }, "duplicate"],
    [{ type: "BUILD_EDGE", from: "p1", to: "h2", path: path.slice(1) }, "path"],
    [{ type: "BUILD_EDGE", from: "c1", to: "h2", path }, "direction"],
  ];
  for (const [c, reasonKey] of bad)
    expect(applyCommand(s, c)).toMatchObject({ ok: false, reasonKey });
  s.credits = 1;
  expect(applyCommand(s, { type: "UPGRADE_HUB", id: "h1" }).reasonKey).toBe(
    "funds",
  );
  s.credits = before.credits;
  expect(s).toEqual(before);
  expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
});

// Finish a level by tapping only. "?" takes the other offered line where there is one.
function tapThrough(id, stages) {
  const s = createState(levels[id]);
  for (const lines of stages) {
    for (const line of lines) {
      const [from, to] = line.replace(/^[?]/, "").split(" ");
      const first = to && route(s, from, to);
      const path = line[0] === "?" ? alternative(s, from, to, first) : first;
      expect(path?.length !== 0, line).toBe(true);
      const c = to ? { type: "BUILD_EDGE", from, to, path } : command(s, line);
      expect(applyCommand(s, c), line).toMatchObject({ ok: true });
    }
    s.speed = 1;
    for (let n = 0; n < 500 && !s.notice && !s.completed; n++) tick(s);
    while (s.notice) advance(s, Math.min(100, s.notice));
  }
  expect(s.completed).toBe(true);
  return [s.spent, starsFor(s.level, s.spent)];
}
it("makes the choice between two equal lines matter later", () => {
  const second = ["p1 h1", "h1 c1"];
  expect(
    tapThrough("short-path", [second, ["p1 h2", "h2 c2"], ["h2 c3"]]),
  ).toEqual([74, 1]);
  expect(
    tapThrough("short-path", [second, ["?p1 h2", "h2 c2"], ["h2 c3"]]),
  ).toEqual([62, 3]);
  expect(
    tapThrough("far-point", [[...second, "p2 c3"], ["p1 c2"], ["p2 c2"]]),
  ).toEqual([124, 2]);
  expect(
    tapThrough("far-point", [[...second, "?p2 c3"], ["p1 c2"], ["p2 c2"]]),
  ).toEqual([112, 3]);
});
it("lets a player of level 5 repair the line that closed the pass", () => {
  const s = play(levels["far-point"], [
    ["p1 h1", "h1 c1", "p2 c3 13,10"],
    ["p1 c2 1,4 13,4"],
  ]);
  while (s.notice) advance(s, Math.min(100, s.notice));
  for (const line of ["-p2 c3", "p2 c3 1,11", "p2 c2 13,10"])
    expect(applyCommand(s, command(s, line)), line).toMatchObject({ ok: true });
  s.speed = 1;
  for (let i = 0; i < 200 && !s.completed; i++) tick(s);
  expect([s.completed, s.spent]).toEqual([true, 119]);
});
it("offers a second line only when it is valid, different and equally priced", () => {
  const s = createState(levels["short-path"]);
  const other = (from, to) => alternative(s, from, to, route(s, from, to));
  // Both searches find the same straight line.
  expect(other("h1", "c1")).toBeUndefined();
  for (const line of ["p1 h1 2,3", "h1 c1"]) applyCommand(s, command(s, line));
  // A city that is still closed, and a line in the wrong direction.
  expect(other("h2", "c2")).toBeUndefined();
  expect(other("h2", "p1")).toBeUndefined();
  s.stage = 1;
  for (const n of s.nodes) if (n.id === "c2") n.active = true;
  s.undo = null;
  const before = structuredClone(s);
  const first = route(s, "p1", "h2"),
    second = other("p1", "h2");
  expect(second).toHaveLength(first.length);
  expect(second).not.toEqual(first);
  expect([second[0], second.at(-1)]).toEqual([first[0], first.at(-1)]);
  expect(other("p1", "h2")).toEqual(second);
  // Looking changes nothing, and building keeps the other line's own cells.
  expect(s).toEqual(before);
  const build = { type: "BUILD_EDGE", from: "p1", to: "h2", path: second };
  expect(applyCommand(s, build).cost).toBe(14);
  expect(s.edges.at(-1).path).toEqual(second);
  applyCommand(s, { type: "UNDO" });
  expect(s).toEqual(before);
  s.credits = 13;
  expect(other("p1", "h2")).toBeUndefined();
});
it("finds no second line in a closed or single passage", () => {
  const level = structuredClone(levels["short-path"]);
  // One corridor from the producer to the second hub.
  for (let y = 0; y < 14; y++)
    for (let x = 0; x < 14; x++)
      if (
        !level.nodes.some((n) => n.x === x && n.y === y) &&
        !level.obstacles.some((o) => o[0] === x && o[1] === y) &&
        !(x === 2 && y > 6 && y < 10) &&
        !(y === 9 && x > 2 && x < 6)
      )
        level.obstacles.push([x, y]);
  const s = createState(level);
  const only = route(s, "p1", "h2");
  expect(only).toHaveLength(8);
  expect(alternative(s, "p1", "h2", only)).toBeUndefined();
  expect(route(s, "p1", "h1")).toEqual([]);
  expect(alternative(s, "p1", "h1", [])).toBeUndefined();
});
it("shows the stars a line would leave, without calling it final", () => {
  const s = createState(levels["short-path"]);
  s.spent = 48;
  expect(budget(s)).toBe("Harcanan 48 kredi · ★★★ için 18 kredi pay var");
  expect(budget(s, 18)).toBe("Kurarsan toplam 66 kredi · ★★★ için tam sınırda");
  expect(budget(s, 20)).toBe(
    "Kurarsan toplam 68 kredi · ★★ · ★★★ için 2 kredi fazla",
  );
  expect(budget(s, 26)).toBe(
    "Kurarsan toplam 74 kredi · ★ · ★★ için 2 kredi fazla",
  );
  // A refund brings the third star back within reach.
  Object.assign(s, createState(levels["short-path"]));
  for (const line of ["p1 h1 2,3", "h1 c1"]) applyCommand(s, command(s, line));
  s.spent += 46;
  s.credits += 46;
  expect(starsFor(s.level, s.spent)).toBe(2);
  applyCommand(s, command(s, "-h1 c1"));
  expect([s.spent, starsFor(s.level, s.spent)]).toEqual([63, 3]);
});
it("keeps an outdated diagnosis hidden after a reload or a partial undo", () => {
  const { upgrade } = solutions["double-demand"];
  const s = stuck("double-demand", [upgrade[0]], [upgrade[1][0]]);
  expect(diagnosis(reload(s)).cause.id).toBe("h1");
  const build = command(s, "p1 c2 1,12 10,12");
  expect(applyCommand(s, build).ok).toBe(true);
  expect(diagnosis(s)).toBeUndefined();
  expect(diagnosis(reload(s))).toBeUndefined();
  expect(applyCommand(s, command(s, "-h1 c2")).ok).toBe(true);
  applyCommand(s, { type: "UNDO" });
  expect(diagnosis(s)).toBeUndefined();
  s.speed = 1;
  tick(s);
  expect(s.edited).toBe(false);
});
it("compares an upgrade even while a doubled line is blamed", () => {
  // Removing a line and upgrading the hub both help here, so neither is certain.
  const { upgrade } = solutions["double-demand"];
  const s = stuck(
    "double-demand",
    [upgrade[0]],
    [upgrade[1][0], "p1 c2 1,12 10,12"],
  );
  expect(diagnosis(s).shared.id).toBe("c2");
  expect(explain(s, diagnosis(s)).text).toContain("olabilir");
  expect([trial(s, 1).percent, trialUpgrade(s, "h1", 1).percent]).toEqual([
    66, 100,
  ]);
});
it("offers a straight line beside an upgrade only when it could be built", () => {
  const { upgrade } = solutions["double-demand"];
  const s = stuck("double-demand", [upgrade[0]], [upgrade[1][0]]);
  const hub = s.nodes.find((n) => n.id === "h1"),
    before = structuredClone(s),
    [way, ...others] = directLines(s, hub);
  expect(others).toEqual([]);
  expect(way.line.path).toEqual(route(s, "p1", way.id));
  expect(lastExit(s, way.line)?.id).toBe("c3");
  expect(
    lastExit({ ...s, edges: s.edges.slice(0, -1) }, way.line),
  ).toBeUndefined();
  expect(lastExit({ ...s, stage: 2 }, way.line)).toBeUndefined();
  expect(nextLines(s, way.line)).toMatchObject([{ id: "c3", cost: null }]);
  expect(nextLines(s, { type: "UPGRADE_HUB", id: hub.id })).toMatchObject([
    { id: "c3", cost: 18 },
  ]);
  // Both investments are tried from the same network over the same stage.
  expect([
    trial(s, 1).percent,
    trialUpgrade(s, "h1", 1).percent,
    trialLine(s, way.line, 1).percent,
  ]).toEqual([66, 100, 100]);
  expect(s).toEqual(before);
  expect(directLines({ ...s, credits: way.cost - 1 }, hub)).toEqual([]);
  // The estimate is the line that gets built, and then nobody is short of it.
  expect(applyCommand(s, way.line).ok).toBe(true);
  expect(before.credits - s.credits).toBe(way.cost);
  expect(directLines(s, hub)).toEqual([]);
});
it("tries the moves that would help a short city from one and the same game", () => {
  // The network a player gets by tapping: every line takes its shortest way.
  const s = createState(levels["double-demand"]),
    tap = (from, to) =>
      expect(
        applyCommand(s, {
          type: "BUILD_EDGE",
          from,
          to,
          path: route(s, from, to),
        }).ok,
      ).toBe(true);
  tap("p1", "h1");
  tap("h1", "c1");
  s.speed = 1;
  while (!s.stage || s.notice) advance(s, 100);
  tap("h1", "c2");
  for (let i = 0; i < 25; i++) tick(s);
  const adana = s.nodes.find((n) => n.id === "c1"),
    before = structuredClone(s),
    found = moves(s, adana);
  // One cube in ten turns is a real difference, also where the percentage hides it.
  // The bigger hub costs more and keeps the last exit for Hatay.
  expect(found.map((m) => [m.kind, m.node, m.gain, m.later])).toEqual([
    ["raise", "h1", 1, []],
    ["swap", "p1", 1, [{ id: "c3", linked: false, lack: 10 }]],
  ]);
  expect(found[0].credits).toBe(s.credits - 20);
  expect(found[1].credits).toBeGreaterThan(found[0].credits);
  expect(s).toEqual(before);
  // Each one is exactly what the same commands do in the real game.
  for (const { steps, changes, credits } of found) {
    const run = structuredClone(s),
      now = trial(s, 1);
    for (const { cost, ...c } of steps)
      expect(applyCommand(run, c)).toMatchObject({ ok: true, cost });
    expect(run.credits).toBe(credits);
    expect(
      trial(run, 1).cities.flatMap((c, i) =>
        c.delivered === now.cities[i].delivered
          ? []
          : [{ id: c.id, change: c.delivered - now.cities[i].delivered }],
      ),
    ).toEqual(changes);
  }
  // Nothing is offered that cannot be paid, or that brings the city nothing.
  expect(moves({ ...s, credits: 11 }, adana).map((m) => m.kind)).toEqual([]);
  applyCommand(s, found[0].steps[0]);
  for (let i = 0; i < 20; i++) tick(s);
  expect(moves(s, adana)).toEqual([]);
  expect(shortLater({ ...s, stage: 2 })).toEqual([]);
});
it("weighs one plain line against a hub from the same start", () => {
  const s = createState(levels.master),
    before = structuredClone(s),
    cell = [10, 2],
    line = hubLine(s, cell, "c1", "p1"),
    { ways, next } = directOrHub(s, cell, line),
    [direct, over] = ways;
  expect(s).toEqual(before);
  // The same as paying for it in the real game, hub, way in and way out.
  expect(over.parts).toEqual([0, line.entry.cost, line.exit.cost]);
  expect(over.cost).toBe(line.cost);
  expect(direct.cost).toBe(
    validateCommand(s, {
      type: "BUILD_EDGE",
      from: "p1",
      to: "c1",
      path: route(s, "p1", "c1"),
    }).cost,
  );
  // A hub makes nothing. It only leaves one more way out.
  expect(over.made).toBe(direct.made);
  expect(over.sent).toBeLessThanOrEqual(over.made);
  expect([direct.exits, over.exits]).toEqual([1, 2]);
  expect(over.got).toBeLessThanOrEqual(over.need);
  expect(s.nodes.find((n) => n.id === next).active).toBe(false);
});
it("counts the free hubs first and the price of every other one", () => {
  const s = createState(levels.master);
  expect([1, 2, 3].map((n) => hubBill(s, n))).toEqual([0, 0, rules.hubPrice]);
  // The first draft takes its price from what the second one can use.
  const e = createState(makeEndless(7));
  Object.assign(e, {
    credits: rules.hubPrice + 10,
    gifts: { hub: 0, bridge: 0 },
  });
  const free = hubBill(e, 2);
  e.level = { ...e.level, hubs: 0 };
  const cells = [];
  for (let x = 2; x < e.level.size; x++)
    for (let y = 2; y < e.level.size; y++)
      if (validateCommand(e, { type: "PLACE_HUB", x, y }).ok)
        cells.push([x, y]);
  const [first, second] = [cells[0], cells.at(-1)],
    after = withHub(e, first),
    place = ([x, y]) => validateCommand(after, { type: "PLACE_HUB", x, y });
  expect(free).toBeLessThanOrEqual(hubBill(e, 2));
  if (hubBill(e, 2) === 2 * rules.hubPrice) {
    expect(after.credits).toBe(10);
    expect(place(second).reasonKey).toBe("funds");
  }
  // Never the same cell, and never a city of another colour.
  expect(place(first).ok).toBe(false);
  const ends = nearEnds(e, first);
  if (ends) {
    const kind = (id) => e.nodes.find((n) => n.id === id).kind;
    expect(kind(ends.city)).toBe(kind(ends.factory));
  }
});
it("plays two plans of hubs from one board without touching it", () => {
  const s = createState(levels.master),
    before = structuredClone(s),
    draft = (cell, city, factory, on = s) => ({
      cell,
      line: hubLine(on, cell, city, factory),
    }),
    one = draft([10, 2], "c1", "p1"),
    after = withHub(s, one.cell, one.line),
    a = [one, draft([9, 9], "c3", "p2", after)],
    b = [one, draft([9, 12], "c5", "p2", after)],
    [roma, prag] = [a, b].map((plan) => playPlan(s, plan)),
    got = (plan, id) => plan.cities.find((c) => c.id === id).delivered;
  expect(roma).toMatchObject({ total: 40, left: 80 });
  expect(prag.total).toBe(one.line.cost + b[1].line.cost);
  expect(prag.left).toBe(120 - prag.total);
  // The cheaper plan serves Roma, the other one Prag. Neither is made up.
  expect([got(roma, "c3") > 0, got(roma, "c5")]).toEqual([true, 0]);
  expect([got(prag, "c3"), got(prag, "c5") > 0]).toEqual([0, true]);
  const sum = (plan) => plan.next.lines.reduce((v, l) => v + l.cost, 0);
  expect(sum(prag)).toBeLessThan(sum(roma));
  expect(planText(s, [roma, prag], 1, false)).toMatch(
    /^A 40 · B \d+ kredi · B ile \d+ kalır\n10 turda Prag \+\d+, Roma −\d+ paket\.$/,
  );
  expect(planText(s, [roma, roma], 1, false)).toContain("aynı paketi verir");
  expect(planText(s, [roma, undefined], 0, false)).toBe(
    "B planına bu hâliyle yol kalmıyor.",
  );
  // Paying it step by step in the real game costs the same.
  const run = structuredClone(s);
  for (const { cell, line } of b) {
    applyCommand(run, { type: "PLACE_HUB", x: cell[0], y: cell[1] });
    const { id } = run.nodes.at(-1);
    for (const [from, to, path] of [
      [line.factory, id, line.entry.path],
      [id, line.city, line.exit.path],
    ])
      expect(applyCommand(run, { type: "BUILD_EDGE", from, to, path }).ok).toBe(
        true,
      );
  }
  expect(run.credits).toBe(prag.left);
  expect(s).toEqual(before);
  // The last stage has nothing after it.
  expect(playPlan({ ...s, stage: 2 }, []).next).toBeUndefined();
  // During the countdown the preview already uses the final stage.
  const countdown = { ...s, stage: 1, notice: 5000 };
  const final = [a, b].map((plan) => playPlan(countdown, plan));
  expect(final[0].next).toBeUndefined();
  expect(planText(countdown, final, 0, true)).toBe(
    planText(countdown, final, 0, false),
  );
});
// Both exits of the factory and of the hub are taken when Hatay opens.
const jammed = () => {
  const s = createState(levels["double-demand"]),
    go = (stage) => {
      s.speed = 1;
      for (let i = 0; i < 9000 && s.stage < stage; i++) advance(s, 100);
      expect(s.stage).toBe(stage);
    };
  for (const line of ["p1 h1", "h1 c1"]) link(s, line);
  go(1);
  for (const line of ["h1 c2", "p1 c1"]) link(s, line);
  go(2);
  s.speed = 0;
  return s;
};
it("tells a full network from missing credits and a shut way", () => {
  const s = jammed(),
    city = s.nodes.find((n) => n.id === "c3");
  expect(blockade(s, city)).toEqual({ key: "ports" });
  const free = { ...s, edges: s.edges.filter((e) => e.from !== "p1") };
  free.edges.push(s.edges.find((e) => e.to === "h1"));
  expect(blockade(free, city)).toBeUndefined();
  expect(blockade({ ...free, credits: 10 }, city)).toEqual({
    key: "funds",
    lack: 8,
  });
  const around = [
    [4, 11],
    [6, 11],
    [5, 10],
    [5, 12],
  ];
  const obstacles = [...s.level.obstacles, ...around];
  const shut = { ...free, level: { ...s.level, obstacles } };
  expect(blockade(shut, city)).toEqual({ key: "path" });
});
it("finds payable ways out of a full network and finishes with both", () => {
  const start = jammed(),
    city = start.nodes.find((n) => n.id === "c3"),
    before = structuredClone(start),
    ways = rescue(start, city);
  expect(start).toEqual(before);
  expect(
    ways.map((w) => [
      w.cut.from + w.cut.to,
      w.steps.map((c) => c.cost),
      w.credits,
      w.spent,
    ]),
  ).toEqual([
    ["p1c1", [-18, 20, 18], 76, 84],
    ["h1c1", [-12, 20, 38], 50, 110],
  ]);
  // A way whose last step cannot be paid is not offered.
  expect(rescue({ ...start, credits: 45 }, city)).toHaveLength(1);
  expect(rescue({ ...start, credits: 10 }, city)).toEqual([]);
  for (const way of ways) {
    const s = structuredClone(start);
    for (const [i, step] of way.steps.entries()) {
      // After every step the rest of the same way is what is left to do.
      expect(rescue(s, city)[0].steps.length).toBe(3 - i);
      expect(applyCommand(s, step).cost).toBe(step.cost);
    }
    expect([s.credits, s.spent]).toEqual([way.credits, way.spent]);
    expect(rescue(s, city)).toEqual([]);
    s.speed = 1;
    for (let i = 0; i < 9000 && !s.completed; i++) advance(s, 100);
    expect(s.completed).toBe(true);
  }
});
it("finishes level 3 with an upgrade that leaves an exit for Hatay", () => {
  const { upgrade } = solutions["double-demand"];
  const s = stuck("double-demand", [upgrade[0]], [upgrade[1][0]]);
  expect(applyCommand(s, { type: "UPGRADE_HUB", id: "h1" }).ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 9000 && s.stage < 2; i++) advance(s, 100);
  const city = s.nodes.find((n) => n.id === "c3");
  expect(blockade(s, city)).toBeUndefined();
  link(s, "p1 c3");
  s.speed = 1;
  for (let i = 0; i < 9000 && !s.completed; i++) advance(s, 100);
  expect(s.completed).toBe(true);
});
it("plans two lines in either order without using a cell or exit twice", () => {
  const s = createState(levels.balanced);
  for (const line of ["p1 h1", "h1 c1", "p2 h2", "h2 c3"]) link(s, line);
  expect(openPair(s)).toEqual([]);
  s.speed = 1;
  for (let i = 0; i < 9000 && s.stage < 1; i++) advance(s, 100);
  s.speed = 0;
  expect(openPair(s).map((n) => n.id)).toEqual(["c2", "c4"]);
  for (const first of ["c2", "c4"]) {
    const run = structuredClone(s),
      plan = pairPlan(run, first);
    expect(run).toEqual(s);
    expect(plan.lines[0].id).toBe(first);
    expect([plan.total, plan.left]).toEqual([56, 36]);
    const via = pairViaHub(run, plan);
    expect(via).toMatchObject({
      total: 66,
      left: 26,
      cost: 20,
      from: "p2",
      city: "c4",
      command: { id: "h2" },
    });
    expect(via.lines[0].id).toBe("c4");
    expect(pairViaHub({ ...run, credits: 65 }, plan)).toBeUndefined();
    expect(run).toEqual(s);
    // Once the hub is paid, the plan opened again keeps the cheap pair.
    const wide = structuredClone(s);
    expect(applyCommand(wide, via.command).ok).toBe(true);
    const again = pairPlan(wide, first);
    expect(again.lines[0].id).toBe(first);
    expect([again.total, again.left]).toEqual([46, 26]);
    expect(again.lines.map((l) => l.from + l.id).sort()).toEqual([
      "h2c4",
      "p1c2",
    ]);
    for (const { from, id: to, path, cost } of plan.lines) {
      const built = applyCommand(run, { type: "BUILD_EDGE", from, to, path });
      expect(built).toMatchObject({ ok: true, cost });
    }
    expect(run.credits).toBe(plan.left);
    expect(openPair(run)).toEqual([]);
  }
  // With one exit left the second line gets no invented price.
  const last = structuredClone(s);
  for (const [from, to] of [
    ["p1", "c3"],
    ["h1", "c3"],
    ["h2", "c1"],
  ])
    last.edges.push({ id: from + to, from, to, path: [], cap: 2, cost: 0 });
  const plan = pairPlan(last, "c4");
  expect(plan).toMatchObject({ bare: { id: "c2" }, why: "ports" });
  expect(plan.lines[0]).toMatchObject({ id: "c4", from: "p2", cost: 30 });
  expect(plan.total).toBeUndefined();
});
// Level 6 at the start of its last stage, with both new cities on a factory.
function grownOrdu(second = ["p1 c2", "p2 c4"]) {
  const s = createState(levels.balanced);
  for (const lines of [["p1 h1", "h1 c1", "p2 h2", "h2 c3"], second]) {
    const { stage } = s;
    for (const line of lines)
      line[0] === "+" ? applyCommand(s, command(s, line)) : link(s, line);
    s.speed = 1;
    for (let i = 0; i < 9000 && s.stage === stage; i++) advance(s, 100);
  }
  s.speed = 0;
  return s;
}
it("names the limit of the grown city while its store still hides it", () => {
  const s = grownOrdu(),
    city = (id) => s.nodes.find((n) => n.id === id);
  expect(city("c2")).toMatchObject({ demand: 3, unmet: 0 });
  expect(strain(s, city("c2"))).toMatchObject({
    cause: { id: "c2" },
    gives: 2,
    needs: 3,
  });
  expect(strain(s, city("c1"))).toBeUndefined();
  const before = structuredClone(s),
    [good, poor] = sourcesFor(s, city("c2"));
  expect(s).toEqual(before);
  // The upgraded hub leads to the end, but only with the cubes in store.
  expect(good).toMatchObject({
    from: "h2",
    ends: true,
    percent: 93,
    credits: 16,
    spent: 144,
  });
  expect(good.steps.map((c) => c.cost)).toEqual([20, 20]);
  // The cheaper one takes from a neighbour and never gets there.
  expect(poor).toMatchObject({ from: "h1", ends: false, percent: 87 });
  expect(poor.changes).toMatchObject([
    { id: "c1", change: -10 },
    { id: "c2", change: 10 },
  ]);
  for (const c of good.steps) expect(applyCommand(s, c).ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 300 && !s.completed; i++) tick(s);
  expect([s.completed, s.spent]).toEqual([true, 144]);
});
it("keeps up all cities when the factory still has its exit", () => {
  const s = grownOrdu(["+h2", "p1 c2", "h2 c4"]),
    [best] = sourcesFor(
      s,
      s.nodes.find((n) => n.id === "c2"),
    );
  expect(best).toMatchObject({
    from: "p2",
    ends: true,
    percent: 100,
    spent: 144,
  });
  expect(best.steps).toHaveLength(1);
  // The other way to the end costs the same, so both keep the three stars.
  expect(applyCommand(s, best.steps[0])).toMatchObject({ ok: true, cost: 30 });
  s.speed = 1;
  for (let i = 0; i < 300 && !s.completed; i++) tick(s);
  expect([s.completed, s.spent, starsFor(s.level, 144)]).toEqual([
    true,
    144,
    3,
  ]);
});
it("draws the narrow shore of level 5 only where a line can go", () => {
  const s = createState(levels["far-point"]),
    shore = narrows(s),
    closed = s.level.obstacles.map(String);
  expect(shore).toHaveLength(10);
  for (const [x, y] of shore) {
    expect(closed).not.toContain(String([x, y]));
    expect(s.nodes.some((n) => n.x === x && n.y === y)).toBe(false);
  }
  // Between the lake and the stones exactly these two rows are open.
  for (const x of [7, 8, 9])
    for (const y of [9, 12]) expect(closed).toContain(String([x, y]));
  for (const level of order)
    if (level.id !== "far-point")
      expect(narrows(createState(level))).toEqual([]);
});
it("leads out of level 6 after the wrong source", () => {
  const s = grownOrdu(),
    city = (id) => s.nodes.find((n) => n.id === id);
  link(s, "h1 c2");
  s.speed = 1;
  for (let i = 0; i < 40; i++) tick(s);
  expect(strain(s, city("c1"))).toMatchObject({
    cause: { id: "p1" },
    gives: 4,
    needs: 5,
  });
  const [way] = sourcesFor(s, city("c2"));
  expect(way.steps.map((c) => c.type)).toEqual([
    "DELETE_EDGE",
    "UPGRADE_HUB",
    "BUILD_EDGE",
  ]);
  expect(way).toMatchObject({ from: "h2", ends: true, credits: 8 });
  for (const c of way.steps) expect(applyCommand(s, c).ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 300 && !s.completed; i++) tick(s);
  expect(s.completed).toBe(true);
  expect(sourcesFor(s, city("c2"))).toEqual([]);
});
it("does not take deliveries from stock for a recovery", () => {
  const { upgrade } = solutions["double-demand"];
  const s = stuck("double-demand", [upgrade[0]], [upgrade[1][0]]);
  for (const n of s.nodes) if (n.type === "C") n.stock = n.cap;
  s.speed = 1;
  for (let i = 0; i < 5; i++) tick(s);
  expect(s.history.slice(-5).every((h) => h.delivered === h.demand)).toBe(true);
  expect(recovered(s)).toBe(false);
  const fixed = stuck("double-demand", [upgrade[0]], [upgrade[1][0]]);
  applyCommand(fixed, command(fixed, "+h1"));
  fixed.speed = 1;
  for (let i = 0; i < 5; i++) tick(fixed);
  expect(recovered(fixed)).toBe(true);
});

it("does not count one city's surplus as another city's recovery", () => {
  const { upgrade } = solutions["double-demand"];
  const s = stuck("double-demand", [upgrade[0]], [upgrade[1][0]]);
  expect(applyCommand(s, command(s, "p1 c2 1,12 10,12")).ok).toBe(true);
  const first = s.nodes.find((n) => n.id === "c1");
  const second = s.nodes.find((n) => n.id === "c2");
  first.stock = 6;
  second.stock = 0;
  s.speed = 1;
  for (let i = 0; i < 5; i++) tick(s);
  expect(s.history.slice(-5).every((h) => h.delivered === h.demand)).toBe(true);
  expect(first.stock).toBeLessThan(6);
  expect(first.stock + second.stock).toBeGreaterThanOrEqual(6);
  expect(recovered(s)).toBe(false);
});
it("announces the next stage from the level data", () => {
  const s = createState(levels["double-demand"]);
  s.notice = 5000;
  s.speed = 1;
  expect(guidance(s, "build", {}, true)).toMatchObject({
    title: "Aşama tamam · Ödül +20 kredi",
    text: "Gelecek aşamada tur başına Adana 2, Mersin 1 paket isteyecek. 5 sn",
  });
});
const link = (s, line) => {
  const [from, to] = line.split(" "),
    path = route(s, from, to);
  expect(applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok).toBe(true);
};
it("names the city that loses when an upgrade makes things worse", () => {
  const s = createState(levels["far-point"]);
  for (const line of ["p1 h1", "p1 c1"]) link(s, line);
  s.stage = 1;
  const change = swing(s, trial(s, 1), trialUpgrade(s, "h1", 1));
  expect(change.total).toBeLessThan(0);
  expect(change.text).toBe("Van 1 paket az alır.");
  // A loss that another city makes up for is still told.
  const cities = (a, b) => ({
    cities: [
      { id: "c1", delivered: a },
      { id: "c3", delivered: b },
    ],
  });
  expect(swing(s, cities(5, 5), cities(8, 2))).toEqual({
    total: 0,
    text: "Van 3 paket fazla, Muş 3 paket az alır.",
  });
  // If fewer packages arrive in all, the city that pays comes first.
  expect(swing(s, cities(5, 5), cities(6, 1)).text).toBe(
    "Muş 4 paket az, Van 1 paket fazla alır.",
  );
});
it("forecasts exactly what the next ten ticks deliver", () => {
  const s = createState(levels["double-demand"]);
  for (const line of ["p1 h1", "h1 c1"]) link(s, line);
  s.speed = 1;
  for (let i = 0; i < 12; i++) tick(s);
  const { cities } = trial(s, 0),
    total = s.total;
  for (let i = 0; i < 10; i++) tick(s);
  expect(s.total - total).toBe(cities.reduce((v, c) => v + c.delivered, 0));
});
it("offers a line only from a factory that has an exit and a place to go", () => {
  const s = createState(levels["double-demand"]);
  for (const n of s.nodes) n.active = true;
  for (const line of ["p1 h1", "h1 c1", "h1 c2"]) link(s, line);
  const hub = s.nodes.find((n) => n.id === "h1"),
    short = { cause: hub, gives: 2, needs: 3 };
  expect(spare(s, short).id).toBe("p1");
  expect(explain(s, short).text).toContain("fabrikadan yeni hat");
  link(s, "p1 c3");
  expect(spare(s, short)).toBeUndefined();
  expect(explain(s, short).text).toBe(
    "Merkezi yükselt. Boşta uygun fabrika yok.",
  );
});
it("names the cities a deletion would leave without a factory", () => {
  const s = createState(levels["short-path"]);
  s.nodes.forEach((n) => (n.active = true));
  for (const line of ["p1 h1 2,3", "h1 c1", "p1 h2 2,9", "h2 c2"])
    expect(applyCommand(s, command(s, line)).ok).toBe(true);
  const cities = (from, to) =>
    cutOff(
      s,
      s.edges.find((e) => e.from === from && e.to === to),
    ).map((n) => n.id);
  expect(cities("p1", "h1")).toEqual(["c1"]);
  expect(cities("h2", "c2")).toEqual(["c2"]);
  expect([...supplied(s)].sort()).toEqual(["c1", "c2", "h1", "h2", "p1"]);
});
it("says which building has no room and how many credits are missing", () => {
  const s = createState(levels["double-demand"]);
  s.nodes.forEach((n) => (n.active = true));
  for (const line of ["p1 h1", "p1 c2 1,12 10,12"])
    applyCommand(s, command(s, line));
  const at = (id) => s.nodes.find((n) => n.id === id);
  const say = (from, to, path, reasonKey) =>
    guidance(
      s,
      "build",
      {
        source: at(from),
        target: at(to),
        command: { from, to, path },
        result: { ok: false, reasonKey },
      },
      true,
    ).text;
  expect(say("p1", "c1", [], "ports")).toContain("Fabrika iki hat çıkarıyor");
  s.credits = 5;
  const path = route(s, "h1", "c1");
  expect(say("h1", "c1", path, "funds")).toContain(
    2 * (path.length - 1) + " kredi gerekiyor",
  );
});
it("gives levels 2, 3, 4, 5 and 8 more room for the third star only", () => {
  const limits = Object.fromEntries(
    order.map((l) => [l.id, [starLimit(l, 3), starLimit(l, 2)]]),
  );
  expect(limits).toEqual({
    intro: [55, 65],
    "short-path": [66, 72],
    "double-demand": [82, 90],
    "tight-network": [108, 112],
    "far-point": [116, 125],
    balanced: [144, 154],
    rewire: [138, 148],
    master: [150, 154],
    harvest: [30, 42],
    plain: [52, 62],
  });
  expect(starsFor(levels["short-path"], 66)).toBe(3);
  expect(starsFor(levels["short-path"], 74)).toBe(1);
  // Three different pairs of hubs earn three stars in the last level.
  const { near, east, west } = solutions.master;
  expect(
    [near, east, west].map((stages) => play(levels.master, stages).spent),
  ).toEqual([144, 150, 150]);
  expect([150, 151].map((v) => starsFor(levels.master, v))).toEqual([3, 2]);
  // Two different networks now earn three stars here.
  for (const stages of Object.values(solutions["tight-network"]))
    expect(
      starsFor(
        levels["tight-network"],
        play(levels["tight-network"], stages).spent,
      ),
    ).toBe(3);
});
it("prices the next line of two equal offers without building anything", () => {
  const s = createState(levels["short-path"]);
  for (const line of ["p1 h1 2,3", "h1 c1"]) applyCommand(s, command(s, line));
  s.speed = 1;
  while (!s.notice) tick(s);
  while (s.notice) advance(s, 100);
  s.speed = 0;
  const first = route(s, "p1", "h2"),
    offer = [first, alternative(s, "p1", "h2", first)].map((path) => ({
      type: "BUILD_EDGE",
      from: "p1",
      to: "h2",
      path,
    })),
    before = JSON.stringify(s);
  expect(compareNext(s, offer)).toEqual([
    "Bu yolla 3. aşamada Aydın hattı 26 kredi.",
    "Bu yolla 3. aşamada Aydın hattı 14 kredi.",
  ]);
  expect(JSON.stringify(s)).toBe(before);
  // The price is the one the game really asks later.
  for (const [c, cost] of [
    [offer[0], 26],
    [offer[1], 14],
  ]) {
    const real = structuredClone(s);
    applyCommand(real, c);
    real.nodes.forEach((n) => (n.active = true));
    applyCommand(real, command(real, "h2 c2"));
    const path = route(real, "h2", "c3");
    expect(applyCommand(real, { ...c, from: "h2", to: "c3", path }).cost).toBe(
      cost,
    );
  }
  // A full source offers nothing.
  expect(nextLines(s, { ...offer[0], from: "c2" })).toEqual([]);
});
it("tells what the first line of level 5 leaves for the second one", () => {
  const offer = (lines) => {
    const s = createState(levels["far-point"]);
    for (const line of lines) applyCommand(s, command(s, line));
    const first = route(s, "p2", "c3");
    return compareNext(
      s,
      [first, alternative(s, "p2", "c3", first)].map((path) => ({
        type: "BUILD_EDGE",
        from: "p2",
        to: "c3",
        path,
      })),
    );
  };
  expect(offer(["p1 h1", "h1 c1"])).toEqual([
    "Bu yolla 3. aşamada Bitlis için ikinci hat 40 kredi.",
    "Bu yolla 3. aşamada Bitlis için ikinci hat 28 kredi.",
  ]);
  // Too much is still open for a guess about the last stage.
  expect(offer([])).toEqual([]);
});
it("only prices lines this plan can build and never calls a city unreachable", () => {
  const next = (level, lines, last) => {
    const s = createState(level),
      direct = (line) => {
        const [from, to] = line.split(" ");
        return { type: "BUILD_EDGE", from, to, path: route(s, from, to) };
      };
    for (const line of lines)
      expect(applyCommand(s, direct(line)).ok).toBe(true);
    const list = nextLines(s, direct(last));
    // The estimate leaves the live network alone.
    expect(s.nodes.map((n) => n.active)).toEqual(
      createState(level).nodes.map((n) => n.active),
    );
    return list.map((l) => lineText(s, l));
  };
  // Every exit is taken, though the map itself is open.
  expect(
    next(levels["tight-network"], ["p1 c1", "p1 c2", "p2 c1"], "p2 c2"),
  ).toEqual(["Niğde için hat bulunamadı"]);
  // The stronger source is walled in, so the other one is tried as well.
  expect(next(levels["tight-network"], ["p1 c2", "p2 c2"], "p1 h1")).toEqual([
    "Ankara 14 kredi",
    "Niğde 24 kredi",
  ]);
  // A hub without a line in delivers nothing yet.
  expect(next(levels["short-path"], ["p1 h2"], "h1 c1")[0]).toBe(
    "Merkez 1 14 kredi",
  );
});
it("says when a closed city opens instead of blaming the direction", () => {
  const s = createState(levels["short-path"]);
  const c = { type: "BUILD_EDGE", from: "p1", to: "c3", path: [] };
  expect(refusal(s, c, "direction")).toBe(
    "Aydın henüz açılmadı. 3. aşamada bağlayabilirsin.",
  );
  expect(refusal(s, { type: "UNDO" }, "undo")).toBe("Bu işlem yapılamıyor.");
});
it("names the long line of a finished network, never a straight one", () => {
  const s = createState(levels["short-path"]);
  s.nodes.forEach((n) => (n.active = true));
  applyCommand(s, command(s, "p1 h2 2,9"));
  expect(longWay(s)).toBe("");
  applyCommand(s, command(s, "h2 c3 6,11 12,11 12,6"));
  const ada = s.edges.at(-1),
    direct = route({ ...s, edges: s.edges.slice(0, -1) }, "h2", "c3");
  expect(longWay(s)).toBe(
    "Tekrar oynarsan Merkez 2 → Aydın hattını, diğer hatlar aynıyken " +
      (ada.cost - 2 * (direct.length - 1)) +
      " kredi daha ucuza kurabilirsin.",
  );
});
it("names no shorter way that the other lines leave no room for", () => {
  const s = createState(levels["far-point"]);
  link(s, "p2 c3");
  // A long way round, although a straight one is free on an empty map.
  applyCommand(s, command(s, "p1 h1 1,1 7,1"));
  const [first, round] = s.edges,
    empty = route({ ...s, edges: [] }, "p1", "h1");
  expect(round.cost).toBeGreaterThan(2 * (empty.length - 1));
  s.level = structuredClone(s.level);
  const used = [first, round].flatMap((e) => e.path).map(String);
  for (let x = 0; x < s.level.size; x++)
    for (let y = 0; y < s.level.size; y++)
      if (!used.includes(x + "," + y)) s.level.obstacles.push([x, y]);
  // Finished, with no credits left: still only the ways that really exist.
  Object.assign(s, { completed: true, credits: 0 });
  expect(longWay(s)).toBe("");
});
it("adds up the next lines of one stage, with its reward, only when all are priced", () => {
  const upgrade = (id) => ({ type: "UPGRADE_HUB", id }),
    draw = (run, line) => {
      const [from, to] = line.split(" ");
      applyCommand(run, {
        type: "BUILD_EDGE",
        from,
        to,
        path: route(run, from, to),
      });
    },
    s = createState(levels.balanced);
  for (const l of ["p1 h1", "h1 c1", "p2 h2", "h2 c3"]) draw(s, l);
  // 72 - 20 + 20 for the stage - 16 - 30.
  const plan = linePlan(s, upgrade("h1"));
  expect(plan.lines.map((l) => lineText(s, l))).toEqual([
    "Ordu 16 kredi",
    "Rize 30 kredi",
  ]);
  expect(plan.text).toBe("+20 ödülle bu iki hattan sonra 26 kredi kalır.");
  const poor = { ...structuredClone(s), credits: 40 };
  expect(linePlan(poor, upgrade("h1")).text).toBe(
    "+20 ödüle rağmen bu iki hat için 6 kredi eksik.",
  );
  // The reward of a finished stage is in the balance already.
  const paid = { ...structuredClone(s), credits: 60, notice: 5000 };
  expect(linePlan(paid, upgrade("h1")).text).toBe(
    "Bu iki hat için 6 kredi eksik.",
  );
  // A waiting city is sent to a supplied hub with a free exit first.
  const city = s.nodes.find((n) => n.id === "c2");
  expect(supplier(s, city).id).toBe("h1");
  expect(spending(s)).toBe("");
  applyCommand(s, upgrade("h1"));
  expect(spending(s)).toBe("Hatlar 48 · yükseltme 20 kredi");
  // One line without a price leaves nothing to add up.
  const full = createState(levels["tight-network"]);
  full.nodes.forEach((n) => (n.active = true));
  for (const l of ["p1 c1", "p1 c2", "p2 c1"]) draw(full, l);
  const unknown = linePlan(full, {
    type: "BUILD_EDGE",
    from: "p2",
    to: "c2",
    path: route(full, "p2", "c2"),
  });
  expect(unknown.lines.length).toBeGreaterThan(0);
  expect(unknown.left).toBe(null);
  expect(unknown.text).toBe("");
});
it("shows another way for a line without selling it", () => {
  const s = createState(levels.rewire),
    long = s.edges.find((e) => e.from === "h1" && e.to === "c4");
  // Merkez 2 has no line in, so only the factory can send something.
  expect(reroute(s, long).line.from).toBe("p2");
  expect(applyCommand(s, command(s, "p2 h2")).ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 5; i++) tick(s);
  s.speed = 0;
  const before = structuredClone(s),
    { sale, line, cost, refund } = reroute(s, long);
  expect([line.from, line.to, cost, refund]).toEqual(["h2", "c4", 22, 0]);
  // Yalova is closer afterwards, but it gets no cubes without its own line.
  expect(
    pricesAfter(s, [sale, line]).map((l) => [l.id, l.was, l.cost]),
  ).toEqual([["c3", 36, 20]]);
  const papatya = trialLine(s, [sale, line], 0).cities.find(
    (c) => c.id === "c3",
  );
  expect(papatya.delivered).toBe(0);
  expect(s).toEqual(before);
  // The same two commands in the real game cost what was shown.
  applyCommand(s, sale);
  applyCommand(s, line);
  expect(s.credits).toBe(before.credits + refund - cost);
  expect(reroute({ ...before, credits: 5 }, long)).toBeUndefined();
});
it("draws the very line behind the price of the next city", () => {
  const s = createState(levels["short-path"]);
  for (const line of ["p1 h1 2,3", "h1 c1"]) applyCommand(s, command(s, line));
  const first = route(s, "p1", "h2"),
    offer = [first, alternative(s, "p1", "h2", first)].map((path) => ({
      type: "BUILD_EDGE",
      from: "p1",
      to: "h2",
      path,
    })),
    lines = compareLines(s, offer);
  expect(lines.map((l) => l.cost).sort()).toEqual([14, 26]);
  for (const { id, cost, path, stage } of lines) {
    expect([id, stage]).toEqual(["c3", 2]);
    expect(2 * (path.length - 1)).toBe(cost);
    expect(path.at(-1)).toEqual([10, 6]);
  }
  expect(String(lines[0].path)).not.toBe(String(lines[1].path));
});
it("tries another factory first when a city should change its source", () => {
  const s = createState(levels["tight-network"]);
  for (const line of solutions["tight-network"].shared[0])
    applyCommand(s, command(s, line));
  const cut = s.edges.find((e) => e.to === "c2"),
    before = structuredClone(s);
  // The hub of the second factory, although the first one could draw a new line.
  expect(reroute(s, cut).line).toMatchObject({ from: "h2", to: "c2" });
  expect(s).toEqual(before);
});
it("tells a second line that takes cubes from another city from one that does not", () => {
  const { direct } = solutions["far-point"];
  const s = stuck("far-point", direct.slice(0, 2)),
    before = structuredClone(s);
  const second = (from) => {
    const line = {
        type: "BUILD_EDGE",
        from,
        to: "c2",
        path: route(s, from, "c2"),
      },
      now = trial(s, 2);
    return [
      validateCommand(s, line).cost,
      swing(s, now, trialLine(s, line, 2)).text,
    ];
  };
  // The hub shares what it has. The factory still has cubes to spare.
  expect(second("h1")).toEqual([
    30,
    "Bitlis 10 paket fazla, Van 2 paket az alır.",
  ]);
  expect(second("p2")).toEqual([28, "Bitlis 10 paket fazla alır."]);
  expect(s).toEqual(before);
});
it("measures one line from a hub that is not built", () => {
  const s = createState(levels.master),
    before = structuredClone(s),
    far = hubLine(s, [13, 9], "c6");
  expect(far.cost).toBe(24);
  expect(hubLine(s, [6, 8], "c6").cost).toBe(8);
  // No hub on a rock, and no price without a way.
  expect(hubLine(s, [6, 6], "c6")).toBeUndefined();
  expect(s).toEqual(before);
  applyCommand(s, { type: "PLACE_HUB", x: 11, y: 9 });
  const shown = hubLine(before, [11, 9], "c3");
  expect(route(s, "b1", "c3")).toEqual(shown.path);
});
it("prices the next city from the place of a hub", () => {
  const s = createState(levels.master),
    before = structuredClone(s),
    at = (cell) => hubLine(s, cell, "c3", "p2"),
    [a, b] = [at([13, 9]), at([10, 10])];
  expect(s).toEqual(before);
  // Counted after both measured lines, exactly as they would be built.
  applyCommand(s, { type: "PLACE_HUB", x: 10, y: 10 });
  for (const [from, to, line] of [
    ["p2", "b1", b.entry],
    ["b1", "c3", b.exit],
  ])
    applyCommand(s, { type: "BUILD_EDGE", from, to, path: line.path });
  s.nodes.find((n) => n.id === "c2").active = true;
  const berlin = (line) => line.ahead.find((l) => l.id === "c2");
  expect(berlin(b)).toMatchObject({
    stage: 1,
    cost: 2 * (route(s, "b1", "c2").length - 1),
  });
  const first = a,
    says = (line, moved, credits = 120) =>
      afterHub({ ...before, credits }, { line, first, moved });
  expect(says(a, false)).toMatch(
    /^İki hattan sonra 100 kredin kalır\.\nBoş çıkış: Berlin 12 veya /,
  );
  // No way and no credits are two different answers.
  const shut = { ...b, ahead: [{ ...berlin(b), cost: null, path: null }] };
  expect(says(shut, false)).toContain("Berlin (bu planda yol yok).");
  // The reward of this stage is counted only until it has been paid.
  expect(
    afterHub(
      { ...before, credits: 25, notice: 1 },
      { line: { ...b, ahead: [berlin(b)] }, moved: false },
    ),
  ).toBe("İki hattan sonra 1 kredin kalır.\nBoş çıkış: Berlin 20 (19 eksik).");
  expect(says(b, true, 20)).toContain("İki hat için 4 kredi eksik.");
  // Nothing opens after the last stage.
  const last = structuredClone(before);
  last.stage = 2;
  for (const n of last.nodes) n.active = true;
  expect(hubLine(last, [13, 9], "c3").ahead).toEqual([]);
});
it("shows what two places at one price leave for the last cities", () => {
  const s = createState(levels.master),
    before = structuredClone(s),
    says = (factory, city, cells) => {
      const [first, line] = cells.map((c) => hubLine(s, c, city, factory));
      expect(line.cost).toBe(first.cost);
      return [
        reach(line, first).map((l) => [l.id, l.stage, l.was, l.cost]),
        afterHub(s, { line, first, moved: true }),
      ];
    };
  // One place is nearer to the next city, the other to one of the last two.
  const [north, text] = says("p1", "c1", [
    [10, 2],
    [8, 2],
  ]);
  expect(north).toEqual([
    ["c2", 1, 8, 12],
    ["c6", 2, 16, 12],
  ]);
  expect(text).toContain("Boş çıkış: Berlin 8 → 12 veya Viyana 16 → 12 kredi.");
  expect(
    says("p2", "c3", [
      [9, 9],
      [10, 9],
    ])[0],
  ).toEqual([
    ["c4", 1, 8, 10],
    ["c7", 2, 16, 14],
  ]);
  expect(s).toEqual(before);
  // The same place twice shows no difference.
  const same = hubLine(s, [9, 9], "c3", "p2");
  for (const l of reach(same, same)) expect(l.was).toBe(l.cost);
});
it("compares keeping the long line with changing its source", () => {
  const s = createState(levels.rewire);
  link(s, "p2 h2");
  const before = structuredClone(s),
    edge = s.edges.find((e) => e.to === "c4"),
    { city, plans, gets, later, refund } = twoPlans(s, edge),
    [keep, change] = plans;
  expect(s).toEqual(before);
  expect([city, refund, gets]).toEqual(["c3", 0, null]);
  // The hub's line is paid already and counts in neither of them.
  expect(keep.steps.map((c) => [c.from, c.to, c.cost])).toEqual([
    ["h2", "c3", 36],
  ]);
  expect(change.steps.map((c) => [c.from, c.to, c.cost])).toEqual([
    ["h2", "c4", 22],
    ["h2", "c3", 20],
  ]);
  expect([keep.total, change.total]).toEqual([36, 42]);
  // What the six credits buy: a much nearer line to the next city.
  expect(later).toMatchObject([
    { id: "c2", stage: 1, cost: 64 },
    { id: "c2", stage: 1, cost: 34 },
  ]);
  for (const plan of plans) {
    const run = structuredClone(s);
    for (const c of plan.steps)
      expect(applyCommand(run, c)).toMatchObject({ ok: true, cost: c.cost });
    expect(run.credits).toBe(plan.left);
    run.speed = 1;
    for (let i = 0; i < 20; i++) tick(run);
    expect(run.edges.at(-1).flow).toBeGreaterThan(0);
  }
  // A cell picked for one plan changes its line and total. The other one stays.
  const led = twoPlans(s, edge, [null, { cell: [10, 10] }]).plans;
  expect(led.map((p) => p.total)).toEqual([36, 46]);
  expect(led[1].steps[1].path.map(String)).toContain("10,10");
  const free = twoPlans(s, edge, [null, { cell: [8, 11], free: true }]).plans;
  expect(free[1].steps[1].path.map(String)).not.toContain("8,11");
  expect(twoPlans(s, edge, [{ cell: [6, 12] }])).toBeUndefined();
  // Too few credits are told, and a plan is never cut short for them.
  expect(
    twoPlans({ ...s, credits: 30 }, edge).plans.map((p) => p.left),
  ).toEqual([-6, -12]);
  // An empty hub is no source, and nothing is left to compare without a city.
  const fresh = createState(levels.rewire);
  for (const p of twoPlans(fresh, fresh.edges[2]).plans)
    for (const c of p.steps) expect(c.from).toBe("p2");
  link(s, "h2 c3");
  expect(twoPlans(s, edge)).toBeUndefined();
});
it("counts the way into a hub before the way out of it", () => {
  const free = createState(levels.master);
  // Every pair of ends that is offered can really be built in that order.
  for (const cell of [
    [13, 9],
    [6, 8],
    [10, 10],
    [2, 9],
  ])
    for (const from of ["p1", "p2", "p3"])
      for (const to of ["c1", "c3", "c5"]) {
        const s = structuredClone(free),
          line = hubLine(s, cell, to, from);
        expect(s).toEqual(free);
        expect(line.cost).toBe(line.entry.cost + line.exit.cost);
        applyCommand(s, { type: "PLACE_HUB", x: cell[0], y: cell[1] });
        for (const [a, b, { path, cost }] of [
          [from, "b1", line.entry],
          ["b1", to, line.exit],
        ])
          expect(
            applyCommand(s, { type: "BUILD_EDGE", from: a, to: b, path }),
          ).toMatchObject({ ok: true, cost });
      }
  // A factory without a free exit gives no price, not half of one.
  free.edges = ["x", "y"].map((id) => ({ id, from: "p1", to: id, path: [] }));
  expect(hubLine(free, [6, 8], "c3", "p1")).toBeUndefined();
});
it("moves a line to its other way in one step that one undo takes back", () => {
  let s = createState(levels["far-point"]);
  for (const line of ["p1 h1", "h1 c1", "p2 c3"]) link(s, line);
  s.speed = 1;
  for (let i = 0; i < 20; i++) tick(s);
  const edge = s.edges.at(-1),
    before = structuredClone(s),
    way = detour(s, edge);
  expect(s).toEqual(before);
  // Paid today, and apart from it what Bitlis asks in the last stage.
  expect(way).toMatchObject({ cost: 26, refund: 19, net: 7 });
  expect(way.later).toMatchObject({
    id: "c2",
    second: true,
    stage: 2,
    was: 40,
    cost: 28,
    total: -5,
  });
  // Left and taken cells never overlap, and both ends belong to neither.
  const was = edge.path.map(String);
  expect(way.own.some((p) => was.includes(String(p)))).toBe(false);
  expect([...way.own, ...way.free].map(String)).not.toContain(was[0]);
  expect(way.free.length).toBe(
    edge.path.length - way.path.length + way.own.length,
  );
  // Selling and building by hand ends in the same game.
  const hand = structuredClone(s);
  applyCommand(hand, { type: "DELETE_EDGE", id: edge.id });
  const { from, to } = edge;
  applyCommand(hand, { type: "BUILD_EDGE", from, to, path: way.path });
  expect(applyCommand(s, way.command)).toMatchObject({ ok: true, cost: 7 });
  expect({ ...s, undo: null }).toEqual({ ...hand, undo: null });
  expect(reload(s).edges).toEqual(s.edges);
  // The way back is offered from the new line, at the same difference.
  const back = detour(s, s.edges.at(-1));
  expect(back.net).toBe(7);
  // Bitlis pays more then, so both steps together cost more, not less.
  expect(back.later.total).toBe(7 + 40 - 28);
  expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
  expect({ ...s, speed: 1 }).toEqual({ ...before, undo: null });
  // Refused without a change: too few credits, the same way, a line given free.
  s.credits = 6;
  const poor = structuredClone(s);
  expect(applyCommand(s, way.command).reasonKey).toBe("funds");
  expect(applyCommand(s, { ...way.command, path: edge.path }).reasonKey).toBe(
    "path",
  );
  expect(s).toEqual(poor);
  s = createState(levels.rewire);
  expect(detour(s, s.edges[0])).toBeUndefined();
  expect(
    applyCommand(s, { type: "REROUTE_EDGE", id: s.edges[0].id, path: [] })
      .reasonKey,
  ).toBe("edge");
  const other = createState(levels["double-demand"]);
  link(other, "p1 h1");
  expect(
    applyCommand(other, {
      type: "REROUTE_EDGE",
      id: other.edges[0].id,
      path: [],
    }).reasonKey,
  ).toBe("edge");
});
it("prices both ways to feed the second city of level 1", () => {
  const start = (lines) => {
      const s = createState(levels.intro);
      for (const line of lines) link(s, line);
      s.speed = 1;
      while (!s.notice) tick(s);
      while (s.notice) advance(s, 100);
      s.speed = 0;
      return s;
    },
    city = (s) => s.nodes.find((n) => n.id === "c2"),
    ways = (s) =>
      twoWays(s, city(s)).map((w) => [w.from.id, w.cost, w.upgrade, w.why]);
  const s = start(["p h", "h c1"]),
    before = structuredClone(s);
  expect(ways(s)).toEqual([
    ["h", 14, 20, undefined],
    ["p", 20, 0, undefined],
  ]);
  expect(s).toEqual(before);
  // Both networks supply every city in the last two stages.
  for (const [w, up] of twoWays(s, city(s)).map((w) => [w, w.upgrade])) {
    const run = structuredClone(s);
    applyCommand(run, w.line);
    if (up) applyCommand(run, { type: "UPGRADE_HUB", id: "h" });
    expect([1, 2].map((stage) => trial(run, stage).percent)).toEqual([
      100, 100,
    ]);
    expect(run.spent).toBe(14 + w.total);
  }
  // An upgraded hub is not charged twice, and a dry one is no source.
  applyCommand(s, { type: "UPGRADE_HUB", id: "h" });
  expect(ways(s)[0]).toEqual(["h", 14, 0, undefined]);
  expect(ways(start(["p c1"]))).toEqual([
    ["h", undefined, undefined, "dry"],
    ["p", 20, 0, undefined],
  ]);
  link(s, "h c2");
  expect(ways(s)).toEqual([]);
});
it("counts keeping and drawing an earlier line of level 2 again", () => {
  const fresh = (own, second) => {
      const s = createState(levels["short-path"]);
      for (const lines of [
        ["p1 h1 2,3", "h1 c1"],
        [own, second ?? "h2 c2"],
      ]) {
        for (const line of lines) applyCommand(s, command(s, line));
        s.speed = 1;
        while (!s.notice) tick(s);
        while (s.notice) advance(s, 100);
        s.speed = 0;
      }
      return s;
    },
    city = (s) => s.nodes.find((n) => n.id === "c3");
  const s = fresh("p1 h2 4,6 4,7 6,7"),
    before = structuredClone(s),
    { plans, refund, edge } = redraw(s, city(s));
  expect(s).toEqual(before);
  expect([edge.to, refund]).toEqual(["h2", 10]);
  expect(plans.map((p) => p.steps.map((c) => c.cost))).toEqual([[26], [4, 14]]);
  expect(plans.map((p) => p.total)).toEqual([26, 18]);
  // The lines of İzmir and Manisa stay where they are, and both plans are real.
  for (const { steps, total } of plans) {
    const run = structuredClone(s);
    for (const c of steps) expect(applyCommand(run, c).ok).toBe(true);
    expect(s.credits - run.credits).toBe(total);
    expect(run.edges.filter((e) => e.to.startsWith("c")).slice(0, 2)).toEqual(
      s.edges.filter((e) => e.to.startsWith("c")),
    );
    expect(starsFor(s.level, run.spent)).toBe(total === 18 ? 3 : 1);
  }
  // One undo brings the old way back, and a saved game keeps the new one.
  const run = structuredClone(s);
  applyCommand(run, plans[1].steps[0]);
  expect(reload(run).edges).toEqual(run.edges);
  applyCommand(run, { type: "UNDO" });
  expect(run).toEqual({ ...before, undo: null });
  // Nothing dearer is offered to a player who left the way free.
  const free = fresh("p1 h2 2,9");
  expect(redraw(free, city(free))).toBeUndefined();
  // A line that cannot be moved and takes the other way is named as the reason.
  const barred = structuredClone(s),
    wall = (id, to, path) =>
      barred.edges.push({ id, from: "h1", to, path, cost: 0, cap: 2, flow: 0 });
  wall(98, "c1", [
    [6, 3],
    [4, 9],
    [5, 9],
    [6, 10],
    [6, 11],
    [11, 3],
  ]);
  expect(redraw(barred, city(barred))).toMatchObject({
    why: "cross",
    edge: { to: "h2" },
    wall: { id: 98 },
  });
  // Every cell around the city is taken, so no line of the player can help.
  wall(99, "c1", [
    [6, 3],
    [9, 6],
    [11, 6],
    [10, 5],
    [10, 7],
    [11, 3],
  ]);
  expect(redraw(barred, city(barred))).toEqual({ why: "none" });
  // Too few credits are told by the plan itself.
  s.credits = 10;
  expect(redraw(s, city(s)).plans.map((p) => p.left)).toEqual([-16, -8]);
});
it("finds the cells of the pass that decide about the later line", () => {
  const s = createState(levels["far-point"]);
  for (const line of ["p1 h1", "h1 c1"]) link(s, line);
  const first = route(s, "p2", "c3"),
    ways = [first, alternative(s, "p2", "c3", first)].map((path) => ({
      type: "BUILD_EDGE",
      from: "p2",
      to: "c3",
      path,
    })),
    lines = compareLines(s, ways),
    cells = gate(s, ways, lines).map(String);
  // Between the rocks only, not the whole way that both would share.
  expect(cells).toEqual(["6,10", "7,10", "8,10", "9,10", "10,10"]);
  const [dear, cheap] = lines.map((l) => l.cost);
  expect([dear, cheap]).toEqual([40, 28]);
  // The order of the two ways does not matter, and equal ways show nothing.
  expect(
    gate(s, [...ways].reverse(), [...lines].reverse()).map(String),
  ).toEqual(cells);
  expect(gate(s, ways, [lines[0], lines[0]])).toEqual([]);
  // The same cells when the standing line is moved, and moved back.
  applyCommand(s, ways[0]);
  const open = detour(s, s.edges.at(-1));
  expect([open.gate.map(String), open.shut]).toEqual([cells, false]);
  applyCommand(s, open.command);
  const back = detour(s, s.edges.at(-1));
  expect([back.gate.map(String), back.shut]).toEqual([cells, true]);
});
it("gives a city of level 7 another source in one step", () => {
  const s = createState(levels.rewire),
    old = s.edges.find((e) => e.to === "c4"),
    { line, cost } = reroute(s, old),
    change = {
      type: "REROUTE_EDGE",
      id: old.id,
      from: line.from,
      path: line.path,
    },
    before = structuredClone(s),
    hand = structuredClone(s);
  applyCommand(hand, { type: "DELETE_EDGE", id: old.id });
  applyCommand(hand, line);
  expect(applyCommand(s, change)).toMatchObject({ ok: true, cost });
  // Selling and building by hand ends in the same game, in two steps.
  expect({ ...s, undo: null }).toEqual({ ...hand, undo: null });
  expect(reload(s).edges).toEqual(s.edges);
  applyCommand(s, { type: "UNDO" });
  expect(s).toEqual({ ...before, undo: null });
  // Nothing changes without the credits, for the same source or for a hub.
  s.credits = cost - 1;
  const poor = structuredClone(s),
    trunk = s.edges.find((e) => e.to === "h1");
  expect(applyCommand(s, change).reasonKey).toBe("funds");
  expect(applyCommand(s, { ...change, from: old.from }).reasonKey).toBe("edge");
  expect(applyCommand(s, { ...change, path: [] }).reasonKey).toBe("path");
  expect(applyCommand(s, { ...change, id: trunk.id }).reasonKey).toBe("edge");
  expect(s).toEqual(poor);
  // Level 5 keeps both ends of its line.
  const five = createState(levels["far-point"]);
  link(five, "p2 c3");
  expect(
    applyCommand(five, {
      type: "REROUTE_EDGE",
      id: five.edges[0].id,
      from: "p1",
      path: route({ ...five, edges: [] }, "p1", "c3"),
    }).reasonKey,
  ).toBe("edge");
});
it("moves an empty hub for nothing, also when no hub is left", () => {
  const s = createState(levels.master),
    move = (id, x, y) => applyCommand(s, { type: "MOVE_HUB", id, x, y });
  for (const [x, y] of [
    [10, 2],
    [13, 9],
  ])
    applyCommand(s, { type: "PLACE_HUB", x, y });
  const before = structuredClone(s);
  // Its own cell, a rock and a building.
  for (const [x, y] of [
    [13, 9],
    [6, 6],
    [8, 9],
  ])
    expect(move("b2", x, y).reasonKey).toBe("cell");
  expect(s).toEqual(before);
  expect(move("b2", 9, 9)).toMatchObject({ ok: true, cost: 0 });
  expect(s.nodes.at(-1)).toEqual({ ...before.nodes.at(-1), x: 9, y: 9 });
  expect([s.credits, s.spent]).toEqual([before.credits, before.spent]);
  expect(reload(s).nodes.at(-1)).toMatchObject({ id: "b2", x: 9, y: 9 });
  applyCommand(s, { type: "UNDO" });
  expect(s.nodes).toEqual(before.nodes);
  link(s, "p1 b1");
  expect(move("b1", 9, 9).reasonKey).toBe("linked");
  applyCommand(s, { type: "UPGRADE_HUB", id: "b2" });
  expect(move("b2", 9, 9).reasonKey).toBe("hub");
  expect(move("c1", 9, 9).reasonKey).toBe("hub");
});
it("says how an optional goal stands before the level ends", () => {
  const s = createState(levels["tight-network"]);
  expect(mastery(s)).toMatchObject({ met: false, nodes: ["c2"], cells: [] });
  link(s, "h1 c2");
  expect(mastery(s).now).toBe("Merkez 1 paket almıyor");
  link(s, "p1 h1");
  expect(mastery(s)).toMatchObject({ met: true, nodes: ["c2", "h1"] });
  link(s, "p2 c2");
  expect(mastery(s).now).toBe("Konya’ya fabrikadan hat geliyor");
});
it("shows what the next stage does to the network that stands now", () => {
  const four = createState(levels["tight-network"]);
  for (const line of ["p1 h1", "h1 c1", "h1 c2", "p2 c3"]) link(four, line);
  expect([...makesNext(four)]).toEqual([
    ["p1", 2],
    ["p2", 3],
  ]);
  expect(strained(four)).toEqual({ id: "p1", rate: 2, asked: 3 });
  // With Konya on the other side nothing is too much for the first factory.
  applyCommand(four, {
    type: "DELETE_EDGE",
    id: four.edges.find((e) => e.to === "c2").id,
  });
  link(four, "p2 c2");
  expect(strained(four)).toBeUndefined();
  const five = createState(levels["far-point"]);
  expect(makesNext(five).size).toBe(0);
  five.stage = 1;
  for (const n of five.nodes) {
    n.active = true;
    n.demand = five.level.stages[1].demand[n.id] ?? 0;
  }
  const lake = five.nodes.find((n) => n.id === "c2");
  expect(narrowNext(five, lake)).toBe(0);
  link(five, "p1 c2");
  expect(narrowNext(five, lake)).toBe(2);
  // A second line that is ready needs no word.
  link(five, "h1 c2");
  expect(narrowNext(five, lake)).toBe(0);
});
it("compares a result only with a real best one", () => {
  const best = { stars: 2, spent: 90 };
  expect(verdict(null, { stars: 1, spent: 99 })).toContain("ilk kez");
  expect(verdict(best, { stars: 2, spent: 84 })).toBe(
    "Önceki en iyi sonucundan 6 kredi daha az harcadın.",
  );
  expect(verdict(best, { stars: 3, spent: 80 })).toContain("★★ → ★★★");
  expect(verdict(best, best)).toBe("En iyi sonucun da 90 kredi.");
  expect(verdict(best, { stars: 1, spent: 101 })).toBe(
    "En iyi sonucun 90 kredi. Bu kez 11 kredi fazla harcadın.",
  );
});

it("measures two drafted hubs one after the other on a copy", () => {
  const s = createState(levels.master),
    before = structuredClone(s),
    [a, b] = [
      [10, 2],
      [9, 9],
    ],
    measure = (first, second) => {
      const line = hubLine(withHub(s, second), first, "c1", "p1");
      return [line, hubLine(withHub(s, first, line), second, "c3", "p2")];
    };
  expect(nearEnds(withHub(s, b), a)).toEqual({ city: "c1", factory: "p1" });
  expect(nearEnds(withHub(s, a), b, { city: "c1", factory: "p1" })).toEqual({
    city: "c3",
    factory: "p2",
  });
  const lines = measure(a, b);
  expect(lines.map((l) => l.cost)).toEqual([20, 20]);
  expect(draftSum(s, lines)).toBe(
    "Merkezler ücretsiz · Hatlar 20 + 20 = 40 kredi\n" +
      "İkisini de kurarsan 80 kredin kalır.",
  );
  // Another place for the first one can shut the second one in.
  const moved = measure([4, 10], b);
  expect(moved[0].cost).toBe(60);
  expect(moved[1]).toBeUndefined();
  expect(draftSum(s, moved, 2)).toContain("2. taslağa yol kalmıyor");
  expect(s).toEqual(before);
  // What was measured is what it costs when both are really built.
  for (const [cell, line] of [
    [a, lines[0]],
    [b, lines[1]],
  ]) {
    applyCommand(s, { type: "PLACE_HUB", x: cell[0], y: cell[1] });
    const { id } = s.nodes.at(-1);
    for (const [from, to, { path, cost }] of [
      [line.factory, id, line.entry],
      [id, line.city, line.exit],
    ])
      expect(
        applyCommand(s, { type: "BUILD_EDGE", from, to, path }),
      ).toMatchObject({ ok: true, cost });
  }
  expect(s.credits).toBe(80);
});

it("level 5 leaves a picked cell free for the next line", () => {
  const s = createState(levels["far-point"]),
    build = (from, to, path = route(s, from, to)) =>
      applyCommand(s, { type: "BUILD_EDGE", from, to, path });
  build("p1", "h1");
  build("h1", "c1");
  const before = structuredClone(s),
    path = around(s, "p2", "c3", [2, 10]);
  expect(route(s, "p2", "c3").map(String)).toContain("2,10");
  expect(path.map(String)).not.toContain("2,10");
  expect(s).toEqual(before);
  const { credits } = s;
  expect(build("p2", "c3", path).ok).toBe(true);
  expect(credits - s.credits).toBe(26);
  // Nothing is reserved. The later line to Bitlis may use the cell, and it does.
  const next = route(s, "p2", "c2");
  expect(next.map(String)).toContain("2,10");
  expect(next).toHaveLength(15);
});

it("level 5 joins a line at the cell the player picked", () => {
  const s = createState(levels["far-point"]),
    build = (from, to, path = route(s, from, to)) =>
      applyCommand(s, { type: "BUILD_EDGE", from, to, path });
  build("p1", "h1");
  build("h1", "c1");
  const before = structuredClone(s),
    [auto, cells] = [
      route(s, "p2", "c3"),
      (q) => through(s, "p2", "c3", q)?.map(String),
    ],
    other = alternative(s, "p2", "c3", auto),
    path = through(s, "p2", "c3", [5, 12]);
  // Neither of the two offered lines, one cell of each kind, and no cell twice.
  expect([auto, other].map(String)).not.toContain(String(path));
  expect(cells([5, 12])).toContain("5,12");
  expect(new Set(path.map(String)).size).toBe(path.length);
  expect(path[0]).toEqual([1, 10]);
  expect(path.at(-1)).toEqual([13, 11]);
  // The lake, a building and a standing line have no way through.
  for (const q of [
    [8, 8],
    [13, 8],
    [4, 3],
  ])
    expect(through(s, "p2", "c3", q)).toBeUndefined();
  expect(s).toEqual(before);
  // It costs what its cells cost, also without the credits for it.
  expect(through({ ...s, credits: 0 }, "p2", "c3", [5, 12])).toEqual(path);
  const { credits } = s;
  expect(build("p2", "c3", path).ok).toBe(true);
  expect(credits - s.credits).toBe(30);
});
it("reckons the ten turns without a step exactly as they are played", () => {
  const s = jammed(),
    before = structuredClone(s),
    plan = nextTurns(s),
    got = {};
  expect(s).toEqual(before);
  s.speed = 1;
  for (let i = 0; i < 10; i++) {
    tick(s);
    for (const n of s.nodes)
      if (n.demand) got[n.id] = (got[n.id] ?? 0) + n.demand - n.unmet;
  }
  expect(plan).toHaveLength(11);
  expect(plan[10]).toEqual(got);
  // Between two stages, or once the game is over, there is nothing to compare.
  expect(nextTurns({ ...s, notice: 900 })).toBeUndefined();
  expect(nextTurns({ ...s, completed: true })).toBeUndefined();
});
it("offers no move that only lives on cubes from the stores", () => {
  // The second factory has old cubes for ten turns. After them the city that came
  // over would get less than before.
  const s = createState(levels["far-point"]),
    link = (from, to) => {
      const path = route(s, from, to);
      expect(applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok).toBe(
        true,
      );
    };
  link("p1", "c1");
  link("p1", "c3");
  s.speed = 1;
  while (!s.stage || s.notice) advance(s, 100);
  link("p2", "c2");
  s.speed = 1;
  for (let i = 0; i < 12; i++) {
    tick(s);
    const short = s.nodes.find((n) => n.unmet);
    expect(short).toBeDefined();
    expect(moves(s, short)).toEqual([]);
  }
});
it("does not call a city supplied by a hub that nothing feeds any more", () => {
  const s = createState(levels.intro);
  for (const [from, to] of [
    ["p", "h"],
    ["h", "c1"],
  ])
    applyCommand(s, {
      type: "BUILD_EDGE",
      from,
      to,
      path: route(s, from, to),
    });
  s.speed = 1;
  for (let i = 0; i < 20; i++) tick(s);
  expect(recovered(s)).toBe(true);
  applyCommand(s, { type: "DELETE_EDGE", id: s.edges[0].id });
  s.speed = 1;
  for (let i = 0; i < 5; i++) tick(s);
  expect(s.nodes.every((n) => !n.unmet)).toBe(true);
  expect(recovered(s)).toBe(false);
});
