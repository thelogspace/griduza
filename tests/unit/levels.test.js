import { describe, expect, it } from "vitest";
import { advance, applyCommand, createState, tick } from "../../src/game.js";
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
// Lines: "from to x,y ..." with corner points only. "+h1" upgrades a hub.
const solutions = {
  intro: {
    upgrade: [["p h", "h c1"], ["h c2 5,8", "+h"], []],
    direct: [["p h", "h c1"], ["p c2 2,8"], []],
  },
  "short-path": {
    hubs: [["p1 h1 1,2", "p1 h2 1,8", "h1 c1", "h2 c2"], [], []],
    direct: [["p1 c1 1,1 10,1", "p1 c2 1,9 10,9"], [], []],
  },
  "double-demand": {
    upgrade: [["p1 h1", "h1 c1 5,3", "h1 c2 5,9"], ["+h1"], []],
    direct: [["p1 h1", "h1 c1 5,3", "p1 c2 1,12 10,12"], [], []],
  },
  "tight-network": {
    direct: [["p1 h1", "h1 c1 5,2", "p1 c2 1,5", "p2 h2", "h2 c3"], [], []],
    upgrade: [
      ["p1 h1", "h1 c1 5,2", "h1 c2 5,5", "p2 h2", "h2 c3"],
      ["+h1"],
      [],
    ],
  },
  "far-point": {
    direct: [["p1 h1", "h1 c1", "p1 c2 1,4 13,4", "p2 c3 1,11"], [], []],
    upgrade: [["p1 h1", "h1 c1", "h1 c2 7,4 13,4", "p2 c3 1,11"], ["+h1"], []],
  },
  balanced: {
    direct: [
      ["p1 h1", "h1 c1", "p1 c2 1,6", "p2 h2", "h2 c3", "p2 c4 1,14"],
      [],
      [],
    ],
    upgrade: [
      ["p1 h1", "h1 c1", "h1 c2 6,6", "p2 h2", "h2 c3", "h2 c4 6,14"],
      ["+h1", "+h2"],
      [],
    ],
  },
};
// The cheaper route of each level must be worth three stars.
const best = {
  intro: 34,
  "short-path": 48,
  "double-demand": 60,
  "tight-network": 66,
  "far-point": 84,
  balanced: 108,
};

function command(s, line) {
  if (line[0] === "+") return { type: "UPGRADE_HUB", id: line.slice(1) };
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
    const limit = s.tick + 10000;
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
it("runs producers at their own rate and rejects a missing one", () => {
  const level = structuredClone(levels["tight-network"]);
  const rates = createState(level).nodes.map((n) => n.rate);
  expect(rates).toEqual([2, 1, 0, 0, 0, 0, 0]);
  delete level.stages[1].rate.p2;
  expect(() => createState(level)).toThrow();
});
