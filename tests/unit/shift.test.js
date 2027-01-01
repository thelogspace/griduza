import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  allowed,
  applyCommand,
  createState,
  missed,
  paid,
  passed,
  route,
  tick,
} from "../../src/game.js";
import { levels } from "../../src/levels.js";
import { fallsTo, growsTo } from "../../src/guide.js";
import {
  decisions,
  keepShift,
  shiftBest,
  shiftOf,
  snapshot,
} from "../../src/shift.js";
import { keys } from "../../src/storage.js";
import { command, play as run } from "./maps.js";
import nets from "./shifts.json";
// The steps of a network that are one kind of investment.
const fork = (place) => /^j|,/.test(place),
  parts = {
    door: ([, k]) => k === "fit",
    rack: ([, k]) => k === "fit",
    depot: ([, k]) => k === "depot",
    wide: ([, k]) => k === "widen",
    lab: ([, k]) => k === "lab",
    relay: ([, k]) => k === "relay",
    joint: ([, k, from, to]) => k === "line" && (fork(from) || fork(to)),
  };
const map = (id) => levels.find((l) => l.id === id),
  port = map("one-port"),
  data = {};
beforeEach(() => {
  for (const key in data) delete data[key];
  vi.stubGlobal("localStorage", {
    getItem: (k) => data[k] ?? null,
    setItem: (k, v) => (data[k] = v),
  });
});
const spot = (s, id) => [...s.nodes, ...s.joints].some((n) => n.id === id);
// The network as it stood when each wave began to run, as the screen keeps it.
function play(id, steps, sure = true) {
  const s = createState(shiftOf(map(id))),
    left = [...steps],
    waves = [];
  let begun = 0;
  while (!s.completed) {
    s.speed = 0;
    while (left[0]?.[0] <= s.tick) {
      const step = left.shift();
      // Without an investment a later step may have nothing to stand on.
      if (!sure && /^[bj]\d/.test(step[2]) && !spot(s, step[2])) continue;
      const { ok } = applyCommand(s, command(s, step));
      if (sure) expect(ok).toBe(true);
    }
    waves[s.stage] = snapshot(s);
    s.speed = 1;
    tick(s);
    begun++;
  }
  expect(begun).toBe(s.tick);
  return { s, waves };
}
const all = Object.entries(nets).flatMap(([id, ways]) =>
  Object.entries(ways).map(([kind, net]) => [id, kind, net]),
);
describe.each(all)("%s with %s", (id, kind, net) => {
  it("is won, and the screen names what won it", () => {
    const { s, waves } = play(id, net.steps);
    expect([passed(s), paid(s), missed(s)]).toEqual([true, net.paid, net.miss]);
    expect(s.credits).toBeGreaterThanOrEqual(0);
    const made = decisions(waves, (id) => id);
    expect(made.map(([, k]) => k)).toContain(kind);
    expect(made.filter(([, k]) => k === "move").length).toBe(
      net.steps.filter(([, k]) => k === "move").length,
    );
    expect(shiftOf(map(id)).ways).toContain(kind);
  });
  it("is lost without the investment and without the later decisions", () => {
    const bare = net.steps.filter((step) => !parts[kind](step));
    for (const steps of [bare, net.steps.filter(([at]) => !at)])
      expect(passed(play(id, steps, false).s)).toBe(false);
  });
  it("forgives each later decision a few turns", () => {
    for (const late of net.steps.filter(([at]) => at)) {
      const steps = net.steps.map((step) =>
        step === late ? [step[0] + 8, ...step.slice(1)] : step,
      );
      expect([late[0], passed(play(id, steps).s)]).toEqual([late[0], true]);
    }
  }, 30_000);
});
it("has another strength for every investment", () => {
  for (const [id, ways] of Object.entries(nets)) {
    const by = (key) =>
      Object.keys(ways).sort((a, b) => ways[a][key] - ways[b][key])[0];
    // The cheapest way is not the one that loses the fewest packages.
    expect(by("paid"), id).not.toBe(by("miss"));
    expect(Object.keys(ways).sort()).toEqual([...map(id).shift.ways].sort());
  }
});
it("is a longer way than the level itself, and tells each turn a wave ahead", () => {
  for (const id of Object.keys(nets)) {
    const level = map(id),
      shift = shiftOf(level),
      turns = (l) => l.stages.reduce((n, a) => n + a.ticks, 0),
      s = createState(shift),
      told = [];
    expect(turns(shift), id).toBeGreaterThanOrEqual(580);
    s.whole = true;
    while (!s.completed) {
      told[s.stage] ??= s.nodes
        .filter((n) => n.type === "C")
        .map((c) => growsTo(s, c) - fallsTo(s, c));
      run(s, [], s.tick + 1);
    }
    shift.stages.slice(1).forEach(({ demand }, i) =>
      Object.values(demand).forEach((need, c) => {
        const was = Object.values(shift.stages[i].demand)[c];
        // A city that opens is told by its own sign.
        if (was && need !== was)
          expect([id, i, c, Math.abs(told[i][c])]).toEqual([id, i, c, need]);
      }),
    );
  }
  expect(allowed({ level: shiftOf(port) })).toBe(250);
});
it("keeps its best beside the record of the level", () => {
  expect(shiftOf(levels[0])).toBeUndefined();
  expect(shiftBest(port)).toBeNull();
  const { door, rack } = nets["one-port"],
    first = play("one-port", rack.steps).s,
    second = play("one-port", door.steps).s;
  expect(keepShift(first)).toBeNull();
  const before = shiftBest(port);
  expect(before.won).toEqual(["rack"]);
  expect(keepShift(second)).toEqual(before);
  expect(shiftBest(port).won).toEqual(["door", "rack"]);
  expect(shiftBest(port).left).toBeGreaterThanOrEqual(before.left);
  expect(Object.keys(data)).toEqual([keys.shifts]);
  // The other shift has a record of its own.
  expect(shiftBest(map("bosphorus"))).toBeNull();
  keepShift(play("bosphorus", nets.bosphorus.wide.steps).s);
  expect(shiftBest(map("bosphorus")).won).toEqual(["wide"]);
  expect(shiftBest(port).won).toEqual(["door", "rack"]);
  // What someone else wrote there is never shown as a record.
  for (const bad of ["{", "null", '{"one-port":{"left":99,"won":["door"]}}']) {
    data[keys.shifts] = bad;
    expect(shiftBest(port)).toBeNull();
  }
});
it("keeps the better of two results, and everything that won", () => {
  data[keys.shifts] = '{"one-port":{"left":9,"won":["door"]}}';
  const { s } = play("one-port", nets["one-port"].depot.steps);
  keepShift(s);
  const { left, won } = shiftBest(port);
  expect([left, won]).toEqual([9, ["door", "depot"]]);
});
it("follows a line over its depot to the city it feeds", () => {
  const s = createState(shiftOf(map("bosphorus")));
  const before = snapshot(s),
    [x, y] = s.edges[0].path[4];
  applyCommand(s, { type: "PLACE_HUB", store: true, x, y });
  expect(decisions([before, snapshot(s)], (id) => id)).toEqual([[1, "depot"]]);
  applyCommand(s, {
    type: "BUILD_EDGE",
    from: "p1",
    to: "c2",
    path: route(s, "p1", "c2"),
  });
  expect(decisions([before, snapshot(s)], (id) => id)).toContainEqual([
    1,
    "second",
    "p1: +c2",
  ]);
});
