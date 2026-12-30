import { describe, expect, it } from "vitest";
import {
  advance,
  applyCommand,
  createState,
  diagnosis,
  route,
  starsFor,
  tick,
} from "../../src/game.js";
import { explain } from "../../src/guide.js";
import { mastery } from "../../src/review.js";
import { levels } from "../../src/levels.js";
import { useOldMaps } from "../fixtures/oldmaps.js";
const level = (id) => levels.find((l) => l.id === id);
// "p1 c1" draws the shortest line, "-p1 c1" sells it, "+h1" upgrades a hub.
function act(s, word) {
  const [from, to] = word.replace("-", "").split(" "),
    path = (corners) => {
      const cells = [];
      for (const [x, y] of corners) {
        const last = cells.at(-1) ?? [x, y];
        if (!cells.length) cells.push(last);
        while (String(cells.at(-1)) !== String([x, y])) {
          const [a, b] = cells.at(-1);
          cells.push([a + Math.sign(x - a), b + Math.sign(y - b)]);
        }
      }
      return cells;
    },
    at = (id) => {
      const { x, y } = s.nodes.find((n) => n.id === id);
      return [x, y];
    },
    corners = word
      .split(" ")
      .slice(2)
      .map((c) => c.split(",").map(Number)),
    command =
      word[0] === "+"
        ? { type: "UPGRADE_HUB", id: word.slice(1) }
        : word[0] === "-"
          ? {
              type: "DELETE_EDGE",
              id: s.edges.find((e) => e.from === from && e.to === to).id,
            }
          : {
              type: "BUILD_EDGE",
              from,
              to,
              path: corners.length
                ? path([at(from), ...corners, at(to)])
                : route(s, from, to),
            };
  expect(applyCommand(s, command), word).toMatchObject({ ok: true });
}
function play(id, stages) {
  const s = createState(level(id));
  for (const words of stages) {
    for (const word of words) act(s, word);
    s.speed = 1;
    for (let i = 0; i < 400 && !s.notice && !s.completed; i++) tick(s);
    while (s.notice) advance(s, 100);
  }
  return s;
}
const five = ["h1 c1", "p2 c3", "p1 h1"],
  six = ["h1 c1", "h2 c3", "p1 h1", "p2 h2"];
describe("levels 5 and 6 ask for more than a bigger hub", () => {
  it.each([
    ["far-point", [five, ["h1 c2", "p1 c1"], ["-p1 h1", "p2 h1"]], 111, 3],
    ["far-point", [five, ["h1 c2", "p1 c1"], ["p2 c2", "-h1 c2"]], 114, 3],
    [
      "far-point",
      [five, ["h1 c2", "+h1"], ["p1 c1", "-p1 h1", "p2 h1"]],
      131,
      1,
    ],
    ["balanced", [six, ["p2 c2", "h2 c4"], ["+h2"]], 126, 3],
    [
      "balanced",
      [six, ["p2 c2", "h2 c4"], ["p1 c1", "-h1 c1", "-p1 h1", "+h2"]],
      137,
      3,
    ],
    ["balanced", [six, ["p2 c2", "h2 c4"], ["+h1", "+h2"]], 146, 2],
  ])("%s %j costs %i for %i stars", (id, stages, spent, stars) => {
    const s = play(id, stages);
    expect([s.completed, s.spent]).toEqual([true, spent]);
    expect(starsFor(s.level, s.spent)).toBe(stars);
  });
  it.each([
    ["far-point", [five, ["h1 c2", "+h1"], ["p1 c1"]]],
    ["balanced", [six, ["h1 c2", "h2 c4", "+h1"], ["+h2"]]],
  ])("%s stops the old recipe without a new source", (id, stages) => {
    expect(play(id, stages).completed).toBe(false);
  });
  it("keeps both optional goals within reach", () => {
    const around = play("far-point", [
      ["h1 c1", "p1 h1", "p2 c3 1,14 13,14"],
      ["h1 c2", "p1 c1"],
      ["-h1 c2", "p2 c2 0,10 0,15 15,15 15,8"],
    ]);
    expect([around.completed, mastery(around).met]).toEqual([true, true]);
    const own = play("balanced", [
      six,
      ["p2 c2", "h2 c4"],
      ["p1 c1", "-h1 c1", "-p1 h1", "+h2"],
    ]);
    expect([own.completed, mastery(own).met]).toEqual([true, true]);
  });
});
describe("levels 13 and 14 leave the pass to the player", () => {
  const trunk = ["p1 h1", "h1 c1"];
  it.each([
    // A bigger hub and the second pass, or both passes and no upgrade at all.
    ["ford", [trunk, ["h1 c2"], ["p2 c3", "+h1"]], 78, 3],
    ["ford", [trunk, ["h1 c2"], ["p2 c1", "-h1 c1", "h1 c3"]], 89, 3],
    ["ford", [["p2 c1"], ["p1 h1", "h1 c2"], ["h1 c3", "+h1"]], 114, 1],
    // The first cheap line stays, or it goes and shares its pass through a hub.
    ["second-chance", [["p1 c1"], ["p1 c2"], ["p2 c3"]], 102, 3],
    [
      "second-chance",
      [["p1 c1"], ["-p1 c1", "p1 h1", "h1 c1", "h1 c2", "+h1"], ["p2 c3"]],
      106,
      3,
    ],
    ["second-chance", [trunk, ["h1 c2", "+h1"], ["p2 c3"]], 98, 3],
  ])("%s %j costs %i for %i stars", (id, stages, spent, stars) => {
    const s = play(id, stages);
    expect([s.completed, s.spent]).toEqual([true, spent]);
    expect(starsFor(s.level, s.spent)).toBe(stars);
  });
  it.each([
    ["ford", [trunk, ["h1 c2"], ["p2 c3"]]],
    ["second-chance", [["p1 c1"], [], []]],
  ])("%s asks for one more decision than %j", (id, stages) => {
    expect(play(id, stages).completed).toBe(false);
  });
});
it("names a reason for a network that is short only every other turn", () => {
  const s = play("far-point", [five, ["h1 c2", "p1 c1"], []]);
  expect(s.completed).toBe(false);
  let good = 0;
  for (let i = 0; i < 10; i++) {
    good += s.history.at(-1).delivered === s.history.at(-1).demand;
    expect(explain(s, diagnosis(s)).title).toContain("Fabrika 1");
    tick(s);
  }
  expect(good).toBeGreaterThan(0);
  // A command takes the old reason away at once.
  act(s, "-p1 h1");
  expect(diagnosis(s)).toBeUndefined();
});
it("leaves the maps of the game alone when a test uses the old ones", () => {
  expect([level("far-point").version, level("balanced").version]).toEqual([
    5, 4,
  ]);
  const copy = structuredClone(levels);
  useOldMaps(copy);
  expect(copy[4].version).toBe(4);
  expect(level("far-point").version).toBe(5);
});
