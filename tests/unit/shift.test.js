import { beforeEach, expect, it, vi } from "vitest";
import {
  allowed,
  applyCommand,
  createState,
  passed,
  route,
  tick,
} from "../../src/game.js";
import { openSave } from "../../src/save.js";
import { former } from "../../src/short.js";
import { levels } from "../../src/levels.js";
import { fallsTo, growsTo } from "../../src/guide.js";
import {
  decisions,
  keepShift,
  shiftBest,
  shiftKey,
  shiftOf,
  snapshot,
} from "../../src/shift.js";
const level = levels.find((l) => l.id === "one-port"),
  run = shiftOf(level),
  data = {};
beforeEach(() => {
  for (const key in data) delete data[key];
  vi.stubGlobal("localStorage", {
    getItem: (k) => data[k] ?? null,
    setItem: (k, v) => (data[k] = v),
  });
});
const edge = (s, from, to) =>
  s.edges.find((e) => e.from === from && e.to === to);
// One word is one decision, on the road the game itself proposes for two taps.
function command(s, word) {
  const [what, from, to] = word.split(" ");
  if (what === "line")
    return { type: "BUILD_EDGE", from, to, path: route(s, from, to) };
  if (what === "depot") {
    const dry = edge(s, from, to)
        .path.slice(1, -1)
        .filter(([, y]) => y < 15 || y > 19),
      [x, y] = dry[dry.length >> 1];
    return { type: "PLACE_HUB", store: true, x, y };
  }
  if (what === "widen") return { type: "WIDEN_LINE", id: edge(s, from, to).id };
  if (what === "move") {
    const old = s.edges.find((e) => e.from === from),
      without = { ...s, edges: s.edges.filter((e) => e !== old) };
    return {
      type: "REROUTE_EDGE",
      id: old.id,
      to,
      path: route(without, from, to),
    };
  }
  return { type: "FIT_HUB", id: "h1", part: what };
}
// Each wave begins with its decisions, and the game stands still while they are made.
function play(waves) {
  const s = createState(run),
    nets = [];
  let at = -1;
  s.whole = true;
  while (!s.completed) {
    if (at !== s.stage) {
      at = s.stage;
      s.speed = 0;
      for (const word of waves[at] ?? [])
        expect(applyCommand(s, command(s, word)), word).toMatchObject({
          ok: true,
        });
      nets[at] = snapshot(s);
    }
    s.speed = 1;
    tick(s);
  }
  return { s, nets };
}
const port = ["line p1 h1", "line p2 h1", "line h1 c1", "line h1 c2"],
  sea = ["line p2 c1", "line p1 c2", "line p3 c2"],
  there = [["move p3 c1"], [], ["move p3 c2"]],
  wins = {
    door: [[...port, "line p3 c1", "door"], [], [], ["move p3 c2"]],
    depot: [[...sea, "depot p1 c2"], ...there],
    rack: [
      ["line p2 c1", "line p1 h1", "line h1 c2", "line p3 c2", "rack"],
      ...there,
    ],
  };
it.each(Object.entries(wins))("is won with the %s", (kind, waves) => {
  const { s, nets } = play(waves);
  expect(passed(s)).toBe(true);
  expect(s.credits).toBeGreaterThanOrEqual(0);
  // The screen names that investment and the line that went to the other city.
  const made = decisions(nets, (id) => id);
  expect(made).toContainEqual([0, kind]);
  expect(made).toContainEqual([3, "move", "p3: c1 → c2"]);
});
it("is not won without an investment or without a later decision", () => {
  const still = (waves) => [waves[0]],
    bare = ([first, ...rest]) => [
      first.filter((w) => !/^(door|rack|depot)/.test(w)),
      ...rest,
    ];
  for (const waves of Object.values(wins))
    for (const s of [play(still(waves)).s, play(bare(waves)).s])
      expect(passed(s)).toBe(false);
  // Nor is a line to each city from the nearest mill, or Parma to both at once.
  for (const waves of [
    [sea],
    [["line p2 c1", "line p1 c2"]],
    [[...sea, "line p3 c1"]],
    [[...port, "line p3 c1", "line p3 c2"]],
  ])
    expect(passed(play(waves).s), waves[0].join()).toBe(false);
});
it("asks for more and for less, and says so a wave ahead", () => {
  const s = createState(run),
    turns = [];
  while (!s.completed) {
    const c = s.nodes.find((n) => n.id === "c1");
    if (!turns[s.stage]) turns[s.stage] = [fallsTo(s, c), growsTo(s, c)];
    s.whole = true;
    s.speed = 1;
    tick(s);
  }
  expect(turns).toEqual([
    [0, 4],
    [2, 0],
    [1, 0],
    [0, 2],
    [0, 0],
  ]);
  // Only so much may be missing in all five waves together.
  expect(allowed(s)).toBe(81);
  expect(run.stages.reduce((n, a) => n + a.ticks, 0)).toBe(250);
});
it("keeps its best beside the record of the level", () => {
  expect(shiftOf(levels[0])).toBeUndefined();
  expect(shiftBest("one-port")).toBeNull();
  const first = play(wins.rack).s,
    second = play(wins.door).s;
  expect(keepShift(first)).toBeNull();
  const before = shiftBest("one-port");
  expect(before.won).toEqual(["rack"]);
  expect(keepShift(second)).toEqual(before);
  expect(shiftBest("one-port").won).toEqual(["door", "rack"]);
  expect(shiftBest("one-port").left).toBeGreaterThanOrEqual(before.left);
  expect(Object.keys(data)).toEqual([shiftKey]);
  // What someone else wrote there is never shown as a record.
  for (const bad of ["{", "null", '{"one-port":{"left":99,"won":["door"]}}']) {
    data[shiftKey] = bad;
    expect(shiftBest("one-port")).toBeNull();
  }
});
it("plays a half finished game of the former map to its end as it was", () => {
  const s = createState(former(level, 1));
  for (const word of port) applyCommand(s, command(s, word));
  openSave(null, localStorage).write(createState(levels[0]));
  const raw = JSON.parse(data["griduza.intro"]);
  raw.active = level.id;
  raw.levels[level.id] = { state: { ...s, level: undefined }, best: null };
  data["griduza.intro"] = JSON.stringify(raw);
  const { state } = openSave(null, localStorage);
  expect(state).toMatchObject({ levelVersion: 1, spent: s.spent });
  expect(state.level.stages).toEqual(level.old.stages);
  expect(level.stages.at(-1).demand.c1).toBe(3);
});
