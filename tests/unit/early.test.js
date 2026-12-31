import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  advance,
  applyCommand,
  createState,
  paid,
  route,
  starsFor,
  tick,
} from "../../src/game.js";
import { levels } from "../../src/levels.js";
import { earned, priced } from "../../src/review.js";
import { openSave } from "../../src/save.js";
import { former, shorten, unfold } from "../../src/short.js";
import { old } from "../fixtures/oldmaps.js";
// Levels 2 to 4 since 1.5.10. The lines of every stage, with corner points only.
const level = (id) => levels.find((l) => l.id === id);
function act(s, words) {
  s.speed = 0;
  const at = (id) => {
    const n = s.nodes.find((n) => n.id === id);
    return [n.x, n.y];
  };
  for (const w of words) {
    let c;
    const [from, to, ...corners] = w.replace(/^[-+]/, "").split(" ");
    if (w[0] === "+") c = { type: "UPGRADE_HUB", id: from };
    else if (w[0] === "-")
      c = {
        type: "DELETE_EDGE",
        id: s.edges.find((e) => e.from === from && e.to === to).id,
      };
    else {
      const path = corners.length ? [at(from)] : route(s, from, to);
      for (const goal of corners.length
        ? [...corners.map((p) => p.split(",").map(Number)), at(to)]
        : [])
        while (String(path.at(-1)) !== String(goal)) {
          const [x, y] = path.at(-1);
          path.push([x + Math.sign(goal[0] - x), y + Math.sign(goal[1] - y)]);
        }
      c = { type: "BUILD_EDGE", from, to, path };
    }
    expect(applyCommand(s, c), w).toMatchObject({ ok: true });
  }
}
function run(s, turns = 200) {
  for (let i = 0; i < turns && !s.notice && !s.completed; i++) {
    s.speed = 1;
    tick(s);
  }
  return !!s.notice || s.completed;
}
function next(s) {
  const { stage } = s;
  while (s.stage === stage) {
    s.speed = 1;
    advance(s, Math.min(100, s.notice));
  }
}
function play(id, stages, start = createState(level(id))) {
  const s = start;
  for (const [i, words] of stages.entries()) {
    act(s, words);
    expect(run(s), id + " " + (i + 1)).toBe(true);
    if (!s.completed) next(s);
  }
  return s;
}
const south = ["p1 h2 2,9", "h2 c2"],
  aydin = "h2 c3 6,5 10,5";
const plans = {
  "short-path": {
    hub: [["p1 h1 2,3", "h1 c1 6,1 11,1"], south, [aydin]],
    factory: [["p1 c1 2,1 11,1"], south, [aydin]],
  },
  "double-demand": {
    shared: [["p1 h1", "p1 c1 1,0 10,0"], ["h1 c2 5,9"], ["h1 c3"]],
    raised: [["p1 h1", "h1 c1"], ["p1 c2 1,9"], ["h1 c3", "+h1"]],
  },
  "tight-network": {
    factory: [
      ["p1 h1", "h1 c1", "p2 h2", "h2 c3", "p2 c2 1,5"],
      [],
      ["h2 c4", "+h2"],
    ],
    hub: [
      ["p1 h1", "h1 c1", "p2 h2", "h2 c3", "h2 c2 5,6 11,6"],
      ["+h2"],
      ["p2 c4 1,13"],
    ],
  },
};
// What the first line in sight leads to, and the way back from it.
const slips = {
  "short-path": [
    ["p1 h1 2,3", "h1 c1"],
    south,
    ["-h1 c1", "h1 c1 6,1 11,1", aydin],
  ],
  "double-demand": [
    ["p1 h1", "h1 c1"],
    ["h1 c2", "+h1"],
    ["-h1 c2", "p1 c2 1,9", "h1 c3"],
  ],
  "tight-network": [
    ["p1 h1", "h1 c1", "h1 c2", "p2 h2", "h2 c3"],
    ["-h1 c2", "p2 c2 1,5"],
    ["h2 c4", "+h2"],
  ],
};
describe.each(Object.keys(plans))("%s", (id) => {
  it("has two different networks for three stars", () => {
    const nets = Object.values(plans[id]).map((plan) => {
      const s = play(id, plan);
      expect(s.completed).toBe(true);
      expect(starsFor(level(id), paid(s)), String(paid(s))).toBe(3);
      return s.edges
        .map((e) => e.from + e.to)
        .sort()
        .join();
    });
    expect(new Set(nets).size).toBe(2);
  });
  it("lets the player come back from the first line in sight", () => {
    const s = play(id, slips[id]);
    expect(s.completed).toBe(true);
    // Level 2 is where players learn, so a mended mistake costs no star there.
    expect(starsFor(level(id), paid(s)), String(paid(s))).toBe(
      id === "short-path" ? 3 : 2,
    );
  });
});
it("lets the first line in sight end levels 2 and 3, for fewer stars, but not 4", () => {
  // Nobody is stuck here since 1.5.11: Aydın and Hatay have a second, dearer way.
  for (const [id, last] of [
    ["short-path", "p1 c3"],
    ["double-demand", "p1 c3"],
  ]) {
    const s = play(id, [["p1 h1", "h1 c1"], ["h1 c2", "+h1"], [last]]);
    expect(s.completed, id).toBe(true);
    expect(starsFor(level(id), paid(s)), id + paid(s)).toBeLessThan(3);
  }
  // Level 4: the first factory cannot feed two growing cities, and a bigger hub does
  // not change that.
  const s = createState(level("tight-network"));
  act(s, slips["tight-network"][0]);
  expect(run(s)).toBe(true);
  next(s);
  expect(run(s)).toBe(false);
  act(s, ["+h1"]);
  expect(run(s)).toBe(false);
});
function memory(first) {
  const data = new Map(first ? [["griduza.intro", first]] : []);
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    raw: () => data.get("griduza.intro"),
  };
}
it("goes on with a game begun on the former map and starts anew on the new one", () => {
  for (const map of old.slice(0, 3)) {
    const rest = structuredClone(level(map.id));
    expect(rest.now).toBeUndefined();
    // What stands in the file is the former map, cell by cell.
    const kept = { ...rest, ...former(level(map.id), map.version) };
    for (const k of ["version", "obstacles", "nodes", "stages", "starBudget"])
      expect(kept[k], map.id + k).toEqual(map[k]);
    const s = createState(map),
      storage = memory();
    act(s, ["p1 h1", "h1 c1"]);
    s.speed = 1;
    for (let i = 0; i < 9; i++) tick(s);
    s.speed = 0;
    const first = openSave(null, storage);
    first.best = { stars: 1, spent: 40 };
    first.write(first.state);
    const data = JSON.parse(storage.raw());
    data.active = map.id;
    data.levels[map.id] = {
      state: { ...s, level: undefined },
      best: { stars: 3, spent: 50 },
    };
    const save = openSave(null, memory(JSON.stringify(data)));
    expect(save.status).toBe("loaded");
    expect(save.state).toMatchObject({
      levelVersion: map.version,
      tick: 9,
      total: s.total,
    });
    expect(save.state.level.obstacles).toEqual(map.obstacles);
    expect(save.state.level.now).toBe(level(map.id));
    expect(save.write(save.state)).toBe(true);
    // The stars stay. The price belongs to the map it was paid on.
    expect(save.best).toMatchObject({ stars: 3, spent: 50 });
    expect(priced(level(map.id), save.best)).toBe(false);
    expect(priced(save.state.level, save.best)).toBe(true);
    // A result from before a limit was eased keeps the star it has today.
    for (const spent of [map.starBudget, map.starBudget + 1])
      expect(earned(level(map.id), { stars: 1, spent })).toBe(
        starsFor(map, spent),
      );
    expect(
      earned(level(map.id), {
        stars: 1,
        spent: 50,
        map: level(map.id).version,
      }),
    ).toBe(3);
  }
});
it("knows every former map of a level that was drawn again more than once", () => {
  for (const id of ["short-path", "double-demand"]) {
    const now = level(id),
      [last, first] = [now.old.version, now.old.old.version];
    expect([last, first]).toEqual([now.version - 1, now.version - 2]);
    const s = createState(former(now, last)),
      data = new Map(),
      storage = {
        getItem: (k) => data.get(k) ?? null,
        setItem: (k, v) => data.set(k, v),
      };
    act(s, ["p1 h1"]);
    const save = openSave(null, storage);
    save.best = { stars: 1, spent: 40 };
    save.write(save.state);
    const raw = JSON.parse(data.get("griduza.intro"));
    raw.active = id;
    raw.levels[id] = { state: { ...s, level: undefined }, best: null };
    data.set("griduza.intro", JSON.stringify(raw));
    const { state } = openSave(null, storage);
    expect(state).toMatchObject({ levelVersion: last, spent: s.spent });
    expect(state.level.obstacles).toEqual(now.old.obstacles);
    expect(state.level.now).toBe(now);
    // A result knows the map it was won on. Without one it is from the first.
    for (const map of [now.version, last])
      expect(priced(now, { map })).toBe(map === now.version);
    expect(former(now).version).toBe(first);
  }
});
it("reads every map back from the short form of the build", () => {
  for (const f of readdirSync("src/levels")) {
    const map = JSON.parse(readFileSync("src/levels/" + f, "utf8")),
      short = JSON.parse(JSON.stringify(shorten(map)));
    expect(JSON.stringify(short).length).toBeLessThanOrEqual(
      JSON.stringify(map).length,
    );
    expect(unfold(short), f).toEqual(map);
  }
});
