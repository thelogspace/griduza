import { describe, expect, it } from "vitest";
import {
  advance,
  applyCommand,
  createState,
  route,
  shortage,
  started,
  tick,
  trial,
} from "../../src/game.js";
import { guidance } from "../../src/guide.js";
import { levelNumber, levels as order, nextLevel } from "../../src/levels.js";
import { openSave } from "../../src/save.js";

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
      ["p2 c2 1,8"],
    ],
    upgrade: [
      ["p1 h1", "h1 c1", "p2 c3 1,11"],
      ["h1 c2 7,4 13,4", "+h1"],
      ["p2 c2 1,8"],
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
  },
  rewire: {
    direct: [
      ["-h1 c4", "p2 h2", "h2 c3", "p2 c4 1,16 14,16"],
      ["p1 c2 1,7"],
      ["h2 c4 6,15", "+h2"],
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
  },
};
// The cheaper route of each level must be worth three stars.
const best = {
  intro: 34,
  "short-path": 62,
  "double-demand": 78,
  "tight-network": 102,
  "far-point": 112,
  balanced: 144,
  rewire: 138,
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

it("covers every level file", () => {
  expect(Object.keys(levels).sort()).toEqual(Object.keys(solutions).sort());
  expect(order.map((l) => l.id)).toEqual(Object.keys(solutions));
  expect(order.length).toBeGreaterThanOrEqual(6);
});
describe.each(Object.keys(solutions))("%s", (id) => {
  it.each(Object.keys(solutions[id]))("can be finished: %s", (name) => {
    const s = play(levels[id], solutions[id][name]);
    expect(s.completed).toBe(true);
    expect(s.ratio).toBeGreaterThanOrEqual(0.95);
    expect(s.grant).toBe(120);
  });
  it("earns three stars on the cheapest known route", () => {
    const spent = Object.values(solutions[id]).map(
      (stages) => play(levels[id], stages).spent,
    );
    expect(Math.min(...spent)).toBe(best[id]);
    expect(best[id]).toBeLessThanOrEqual(levels[id].goldBudget - 10);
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
  const hint = guidance(s, "build", {}, true);
  expect(hint).toMatchObject({
    title: "Üretici 2 yetmiyor · 1/2 küp",
    next: "p1",
  });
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
    expect(guidance(s, "build", {}, true).text).toContain("ikinci hat");
    expect(applyCommand(s, command(s, last[0])).ok).toBe(true);
    s.speed = 1;
    for (let i = 0; i < 100; i++) tick(s);
    expect(s.bottleneck).toBe(false);
    expect(s.completed).toBe(true);
  },
);

it.each(order.slice(1).map((l) => l.id))(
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
it("identifies stranded supply after a second producer joins Zeytin", () => {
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
  expect(hint.title).toBe("Üretici 1 yetmiyor · 2/3 küp");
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
    title: "Merkez dolu · 2/3 küp",
    next: "h1",
    upgrade: true,
  });
});
