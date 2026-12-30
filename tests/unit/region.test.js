import { it, expect } from "vitest";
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
// Every season is played with the lines that are drawn in it.
function play(way, [spring, ...rest]) {
  const s = createState(region());
  const build = (list) => {
    for (const [from, to, west] of list) {
      const short = from && route(s, from, to),
        path = west ? alternative(s, from, to, short) : short,
        c = from
          ? { type: "BUILD_EDGE", from, to, path }
          : { type: "UPGRADE_HUB", id: to };
      expect(applyCommand(s, c).ok).toBe(true);
    }
    s.speed = 1;
    for (let i = 0; i < 9000 && !s.notice && !s.completed; i++) advance(s, 100);
  };
  build(spring);
  for (const list of rest) {
    expect(s.notice).toBeGreaterThan(0);
    const first = !s.stage;
    if (first) {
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
it("lets both summers end, each with its own network", () => {
  const west = ["p1", "c1", true];
  const coast = play("coast", [
    [west],
    [
      ["p1", "h1"],
      ["h1", "c2"],
    ],
    [
      ["h1", "c3"],
      [null, "h1"],
    ],
  ]);
  expect([coast.completed, coast.spent]).toEqual([true, 92]);
  const inland = play("inland", [
    [["p1", "c1"]],
    [["p1", "c3"]],
    [["p2", "c2"]],
  ]);
  expect([inland.completed, inland.spent]).toEqual([true, 52]);
});
it("keeps the region out of the eight levels", () => {
  expect(levels).toHaveLength(8);
  expect(levels.some((l) => l.hold)).toBe(false);
});
