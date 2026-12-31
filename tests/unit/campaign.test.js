// One player from the first level to the last one: every level is opened by the one
// before it, built with the usual credits and finished by the turns of the game.
import { expect, it } from "vitest";
import {
  advance,
  alternative,
  applyCommand,
  createState,
  paid,
  passed,
  route,
  sails,
  starsFor,
  tick,
} from "../../src/game.js";
import { completesCampaign, doors, levels } from "../../src/levels.js";
import { openSave } from "../../src/save.js";
import third from "./region3.json";
import fourth from "./region4.json";
const at = (s, id) => {
    const { x, y } = s.nodes.find((n) => n.id === id);
    return [x, y];
  },
  // Straight from corner to corner, or nothing if two of them are not in a row.
  draw = (points) => {
    const path = [points[0]];
    for (const [x, y] of points.slice(1))
      while (String(path.at(-1)) !== String([x, y])) {
        const [u, v] = path.at(-1);
        if (u !== x && v !== y) return null;
        path.push([u + Math.sign(x - u), v + Math.sign(y - v)]);
      }
    return path;
  },
  build = (from, to, path) => ({ type: "BUILD_EDGE", from, to, path }),
  edge = (s, a, b) => s.edges.find((e) => e.from === a && e.to === b),
  short = (a, b) => (s) => build(a, b, route(s, a, b)),
  depot = (x, y) => () => ({ type: "PLACE_HUB", store: true, x, y }),
  on = (a, b) => (s) => {
    const cells = edge(s, a, b).path.slice(1, -1);
    return depot(...cells[cells.length >> 1])();
  },
  door = () => ({ type: "FIT_HUB", id: "h1", part: "door" }),
  ferry = (to, boat) => (s) => {
    const first = route(s, "p1", to);
    return build(
      "p1",
      to,
      sails(s.level, first) === boat ? first : alternative(s, "p1", to, first),
    );
  };
// Steps at the start of each stage. "a b 2,3" is a line with its corners, "a > b" the
// shortest one, "+h" an upgrade, "-a b" a deleted line and "@5,4" a new hub.
const plans = {
  intro: [["p h", "h c1"], ["p c2 2,8"]],
  "short-path": [
    ["p1 h1 2,3", "h1 c1 6,1 11,1"],
    ["p1 h2 2,9", "h2 c2"],
    ["h2 c3 6,5 10,5"],
  ],
  "double-demand": [["p1 h1", "p1 c1 1,0 10,0"], ["h1 c2 5,9"], ["h1 c3"]],
  "tight-network": [
    ["p1 h1", "h1 c1 5,2", "p2 c2 1,5", "p2 h2", "h2 c3"],
    [],
    ["h2 c4", "+h2"],
  ],
  "far-point": [
    ["h1 > c1", "p2 > c3", "p1 > h1"],
    ["h1 > c2", "p1 > c1"],
    ["-p1 h1", "p2 > h1"],
  ],
  balanced: [
    ["h1 > c1", "h2 > c3", "p1 > h1", "p2 > h2"],
    ["p2 > c2", "h2 > c4"],
    ["+h2"],
  ],
  rewire: [
    ["-h1 c4", "p2 h2", "h2 c3", "p2 c4 1,15"],
    ["p1 c2 1,4 14,4"],
    ["h2 c4 6,13 14,13", "+h2"],
  ],
  master: [
    ["@10,2", "@9,9", "p1 b1", "b1 c1", "p2 b2", "b2 c3", "p3 c5"],
    ["b1 c2 10,5", "b2 c4 9,12", "+b1", "+b2"],
    ["p1 c6 1,5", "p2 c7 18,12"],
  ],
  harvest: [[depot(9, 5)]],
  plain: [[depot(12, 3)], [], [], [short("h1", "c2"), door]],
  "first-wave": [[short("p1", "c2"), on("p1", "c2")]],
  "night-shift": [[short("p2", "h1")], [door]],
  ford: [["p1 > h1", "h1 > c1"], ["h1 > c2"], ["p2 > c3", "+h1"]],
  "second-chance": [["p1 > c1"], ["p1 > c2"], ["p2 > c3"]],
  "turning-season": [[on("p1", "c1"), on("p2", "h1")]],
  "two-gates": [[], [short("h1", "c2"), door], [short("p2", "c3")]],
  "first-ferry": [[ferry("c1", false), ferry("c2", true)]],
};
function command(s, step) {
  if (typeof step === "function") return step(s);
  const [first] = step,
    rest = step.slice(1);
  if (first === "+") return { type: "UPGRADE_HUB", id: rest };
  if (first === "@") {
    const [x, y] = rest.split(",").map(Number);
    return { type: "PLACE_HUB", x, y };
  }
  if (first === "-")
    return { type: "DELETE_EDGE", id: edge(s, ...rest.split(" ")).id };
  const [from, to, ...corners] = step.split(" ");
  if (to === ">") return short(from, corners[0])(s);
  const points = corners.map((c) => c.split(",").map(Number));
  return build(from, to, draw([at(s, from), ...points, at(s, to)]));
}
const kinds = {
  line: (s, a, b, bends) => build(a, b, draw([at(s, a), ...bends, at(s, b)])),
  cut: (s, a, b) => ({ type: "DELETE_EDGE", id: edge(s, a, b).id }),
  widen: (s, a, b) => ({ type: "WIDEN_LINE", id: edge(s, a, b).id }),
  depot: (_, x, y) => depot(x, y)(),
  fit: (_, id, part) => ({ type: "FIT_HUB", id, part }),
  up: (_, id) => ({ type: "UPGRADE_HUB", id }),
};
// The cheapest known network of a later level that is worth three stars.
const best = ({ id, pass }) =>
  Object.values({ ...third, ...fourth }[id])
    .filter(({ got, stars }) => stars === 3 && (got === true || got >= pass))
    .sort((a, b) => a.spent - b.spent)[0].steps;
function finish(s) {
  const plan = plans[s.levelId],
    steps = plan ? [] : [...best(s.level)],
    give = (c) => {
      s.speed = 0;
      expect(applyCommand(s, c).ok, s.levelId + JSON.stringify(c)).toBe(true);
    };
  let begun = -1;
  for (let i = 0; i < 3000 && !s.completed; i++) {
    if (plan && begun !== s.stage && !s.notice)
      for (const step of plan[(begun = s.stage)] ?? []) give(command(s, step));
    while (
      steps.length &&
      (s.level.timed ? s.tick : s.stage) >= steps[0][0] &&
      !s.notice
    ) {
      const [, kind, ...args] = steps.shift();
      give(kinds[kind](s, ...args));
    }
    s.speed = 1;
    if (s.notice) advance(s, 100);
    else tick(s);
  }
}
it("earns 96 stars in one save from the first level to the last", () => {
  const data = {},
    storage = {
      getItem: (k) => data[k] ?? null,
      setItem: (k, v) => (data[k] = v),
    };
  for (const [i, level] of levels.entries()) {
    const save = openSave(null, storage),
      s = save.state;
    expect(s.levelId).toBe(level.id);
    expect(s.credits).toBe(createState(level).credits);
    finish(s);
    expect([level.id, s.completed && passed(s)]).toEqual([level.id, true]);
    const spent = paid(s),
      stars = starsFor(level, spent);
    expect([level.id, stars]).toEqual([level.id, 3]);
    // The next one is closed until this result is kept.
    const next = levels[i + 1];
    // The two regions that open early are open by now.
    if (next) expect(save.unlocked(next.id)).toBe(next.id in doors);
    save.best = { stars, spent };
    expect(next ? save.select(next.id, s) : save.write(s)).toBe(true);
  }
  const end = openSave(null, storage);
  expect(end.status).toBe("loaded");
  expect(levels.reduce((v, l) => v + end.bestOf(l.id).stars, 0)).toBe(96);
}, 30000);

it("can complete the campaign on an earlier map when it is the last missing win", () => {
  const missing = levels[3].id,
    save = { bestOf: (id) => id !== missing };
  expect(completesCampaign(levels.at(-1).id, save)).toBe(false);
  expect(completesCampaign(missing, save)).toBe(true);
  expect(completesCampaign("endless", save)).toBe(false);
});
