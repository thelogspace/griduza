import { expect, it } from "vitest";
import {
  alternative,
  applyCommand,
  createState,
  gated,
  opens,
  paid,
  playOut,
  route,
  through,
  tick,
  validateCommand,
} from "../../src/game.js";
import { levels } from "../../src/levels.js";
import { earned } from "../../src/review.js";
import { openSave } from "../../src/save.js";
import { former } from "../../src/short.js";
const level = (id) => levels.find((l) => l.id === id),
  build = (s, to, path) => ({ type: "BUILD_EDGE", from: "p1", to, path });
it.each(["mountain-road", "right-of-way"])(
  "opens the gate of %s once, for its price, and for the whole game",
  (id) => {
    const s = createState(level(id)),
      { cells, price } = s.level.gate,
      free = route(s, "p1", "c1"),
      short = gated(s, "p1", "c1"),
      cost = 2 * (short.length - 1);
    // The free way is offered first. The other one is the gate.
    expect(opens(s, free)).toBe(false);
    expect(opens(s, short)).toBe(true);
    expect(short.length).toBeLessThan(free.length);
    expect(alternative(s, "p1", "c1", free)).toEqual(short);
    expect(through(s, "p1", "c1", cells[0])?.length).toBeGreaterThan(0);
    expect(validateCommand(s, build(s, "c1", short))).toEqual({
      ok: true,
      cost: cost + price,
      toll: price,
    });
    // Without the whole price nothing is opened, and the free way stays.
    const poor = { ...s, credits: cost + price - 1 };
    expect(validateCommand(poor, build(s, "c1", short)).reasonKey).toBe(
      "funds",
    );
    const { credits } = s;
    applyCommand(s, build(s, "c1", short));
    expect(s).toMatchObject({
      gate: true,
      credits: credits - cost - price,
      spent: cost + price,
    });
    expect(paid(s)).toBe(cost + price);
    // One step back takes both back.
    applyCommand(s, { type: "UNDO" });
    expect(s).toMatchObject({ gate: false, credits, spent: 0, edges: [] });
    applyCommand(s, build(s, "c1", short));
    // Selling the line pays for the line only, and the gate stays open.
    const { id: line } = s.edges[0];
    expect(applyCommand(s, { type: "DELETE_EDGE", id: line }).cost).toBe(
      -Math.floor(cost * 0.75),
    );
    expect(s.gate).toBe(true);
    const again = route(s, "p1", "c1");
    expect(again.length).toBe(short.length);
    expect(validateCommand(s, build(s, "c1", again))).toEqual({
      ok: true,
      cost,
    });
    applyCommand(s, build(s, "c1", again));
    // A new game has a shut gate again.
    applyCommand(s, { type: "RESET_LEVEL" });
    expect(s.gate).toBe(false);
  },
);
function memory(raw) {
  const data = new Map(raw ? [["griduza.intro", raw]] : []);
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    raw: () => JSON.parse(data.get("griduza.intro")),
  };
}
// The game as it comes back from the save.
function reload(s, change) {
  const storage = memory(),
    save = openSave(null, storage);
  save.best = { stars: 2, spent: 60 };
  save.write(save.state);
  const raw = storage.raw();
  raw.active = s.levelId;
  raw.levels[s.levelId] = {
    state: { ...s, level: undefined, ...change },
    best: null,
  };
  return openSave(null, memory(JSON.stringify(raw))).state;
}
it("keeps an open gate in the save, also without its line", () => {
  const s = createState(level("mountain-road"));
  applyCommand(s, build(s, "c1", gated(s, "p1", "c1")));
  expect(reload(s)).toMatchObject({ gate: true, spent: 48 });
  applyCommand(s, { type: "DELETE_EDGE", id: 1 });
  s.speed = 1;
  tick(s);
  s.speed = 0;
  expect(reload(s)).toMatchObject({ gate: true, spent: s.spent, tick: 1 });
  // A gate that was never paid for is not believed.
  const fresh = createState(level("mountain-road"));
  expect(reload(fresh, { gate: true }).gate).toBe(false);
});
it("goes on with a game from before the gate, on the map it was begun on", () => {
  for (const id of ["mountain-road", "right-of-way"]) {
    const now = level(id),
      was = former(now, 1),
      s = createState(was);
    expect(was.gate).toBeFalsy();
    // The pass was free then, and it still is in that game.
    const path = route(s, "p1", "c2");
    expect(applyCommand(s, build(s, "c2", path)).ok || id[0] === "m").toBe(
      true,
    );
    if (id[0] === "m") applyCommand(s, build(s, "c1", route(s, "p1", "c1")));
    delete s.gate;
    const back = reload(s);
    expect(back).toMatchObject({ levelVersion: 1, spent: s.spent });
    expect(back.edges).toHaveLength(1);
    expect(back.level.now).toBe(now);
    // Its stars stay as well.
    for (const spent of [was.starBudget, was.goldBudget])
      expect(earned(now, { stars: 1, spent })).toBe(
        spent === was.starBudget ? 3 : 2,
      );
  }
});
it("looks a few turns ahead in a free try, which has no end", () => {
  for (const level of levels.filter((l) => l.timed)) {
    const s = createState(level),
      last = level.stages.length - 1;
    s.stage = last;
    s.stageTicks = level.stages[last].ticks - 20;
    s.trial = { free: true };
    const from = s.tick,
      run = playOut(s);
    expect([level.id, run.completed, run.tick - from]).toEqual([
      level.id,
      true,
      20,
    ]);
    expect(s.trial.free).toBe(true);
  }
});
