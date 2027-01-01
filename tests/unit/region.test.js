import { describe, expect, it } from "vitest";
import {
  advance,
  alternative,
  applyCommand,
  begin,
  createState,
  route,
} from "../../src/game.js";
import { fund, region } from "../../src/region.js";
import { levels } from "../../src/levels.js";
import { command as known } from "./maps.js";
// "p1 c1" draws the shortest way and "p1 c1 west" the other one. A road is told by one
// of its cells, and every other step as in maps.js.
function command(s, step) {
  const [from, to, west] = step.split(" ");
  if (!/^([pchj]\d|\d+,\d+)$/.test(from))
    return known(s, [0, ...step.split(" ").map((w) => (isNaN(w) ? w : +w))]);
  const short = route(s, from, to);
  return {
    type: "BUILD_EDGE",
    from,
    to,
    path: west ? alternative(s, from, to, short) : short,
  };
}
// Every season is played with what is built in it.
function play(way, [spring, ...rest]) {
  const s = createState(region()),
    build = (list) => {
      for (const step of list)
        expect(applyCommand(s, command(s, step)), step).toMatchObject({
          ok: true,
        });
      s.speed = 1;
      for (let i = 0; i < 9000 && !s.notice && !s.completed; i++)
        advance(s, 100);
    };
  build(spring);
  for (const list of rest) {
    expect(s.notice, "stage " + s.stage).toBeGreaterThan(0);
    if (!s.stage) {
      s.way = way;
      s.level = region(way);
      s.credits += fund;
    }
    Object.assign(s, { notice: 0, stage: s.stage + 1, speed: 0 });
    begin(s);
    build(list);
  }
  return s;
}
describe.each([
  // Both cities share the road from the factory, or a bigger hub feeds both of them.
  [
    "coast",
    "a road that forks",
    ["p1 h1", "p1 c1 west"],
    ["6,3 c2"],
    ["7,3 c3", "h1 8,2"],
    72,
  ],
  [
    "coast",
    "a bigger hub",
    ["p1 h1", "up h1", "p1 c1 west"],
    ["h1 c2"],
    ["h1 c3"],
    92,
  ],
  // The pass is taken in spring, and the road behind it forks to both cities.
  [
    "coast",
    "the pass taken too early",
    ["p1 c1", "p1 h1"],
    ["6,8 c2", "depot 6 11"],
    ["8,2 c3"],
    82,
  ],
  [
    "inland",
    "a second road to Isparta",
    ["p1 h1", "p1 c1"],
    ["h1 c3", "7,3 c3"],
    ["p2 c2"],
    64,
  ],
  [
    "inland",
    "two sources for Antalya",
    ["p1 h1", "h1 c1"],
    ["h1 c3", "p1 c3"],
    ["p2 c2", "p2 c1"],
    96,
  ],
  // Both lines of the factory are in use. The new one sends the rest over the pass.
  [
    "inland",
    "a line from the coast after two direct ones",
    ["p1 c1 west"],
    ["p1 c3"],
    ["p2 c2", "p2 c3"],
    110,
  ],
  [
    "inland",
    "an upgrade that nobody needed",
    ["p1 h1", "p1 c1"],
    ["up h1", "h1 c3", "7,3 c3"],
    ["p2 c2"],
    84,
  ],
])("%s with %s", (way, _, spring, summer, autumn, spent) => {
  it("is won", () => {
    const s = play(way, [spring, summer, autumn]);
    expect([s.completed, s.spent]).toEqual([true, spent]);
    expect(s.credits).toBeGreaterThanOrEqual(0);
  });
});
it("asks for something new in each season", () => {
  for (const way of ["coast", "inland"]) {
    const [, summer, autumn] = region(way).stages;
    expect(autumn.demand).not.toEqual(summer.demand);
  }
  // Isparta wants three packages, and one line brings two.
  const s = play("inland", [["p1 c1"], ["p1 c3"], ["p2 c2"]]);
  expect(s.completed).toBe(false);
});
it("keeps the region out of the campaign", () => {
  expect(levels.some((l) => l.hold)).toBe(false);
});
