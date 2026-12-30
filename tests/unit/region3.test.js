import { expect, it } from "vitest";
import {
  advance,
  applyCommand,
  createState,
  playOut,
  share,
  starsFor,
  tick,
  validateCommand,
  widening,
} from "../../src/game.js";
import { openSave } from "../../src/save.js";
import { levels } from "../../src/levels.js";
import networks from "./region3.json";
const store = (data = {}) => ({
    getItem: (k) => data[k] ?? null,
    setItem: (k, v) => (data[k] = v),
  }),
  map = (id) => levels.find((l) => l.id === id),
  end = (s, id) => s.nodes.find((n) => n.id === id),
  edge = (s, a, b) => s.edges.find((e) => e.from === a && e.to === b);
// Every cell of a line, from its ends and its bends.
function cells(s, a, b, bends) {
  const at = (id) => [end(s, id).x, end(s, id).y],
    path = [at(a)];
  for (const [x, y] of [...bends, at(b)])
    while (String(path.at(-1)) !== String([x, y])) {
      const [u, v] = path.at(-1);
      path.push([u + Math.sign(x - u), v + Math.sign(y - v)]);
    }
  return path;
}
const command = (s, [, kind, a, b, bends]) =>
  ({
    line: () => ({
      type: "BUILD_EDGE",
      from: a,
      to: b,
      path: cells(s, a, b, bends),
    }),
    cut: () => ({ type: "DELETE_EDGE", id: edge(s, a, b).id }),
    widen: () => ({ type: "WIDEN_LINE", id: edge(s, a, b).id }),
    depot: () => ({ type: "PLACE_HUB", store: true, x: a, y: b }),
    fit: () => ({ type: "FIT_HUB", id: a, part: b }),
    up: () => ({ type: "UPGRADE_HUB", id: a }),
  })[kind]();
// A step waits for its turn, or for its stage where nothing runs out of time.
function play(level, steps) {
  const s = createState(level);
  for (const step of steps) {
    while (level.timed ? s.tick < step[0] : s.stage < step[0]) {
      s.speed = 1;
      if (level.timed) tick(s);
      else advance(s, 200);
    }
    s.speed = 0;
    expect(applyCommand(s, command(s, step)).ok, step.join(" ")).toBe(true);
  }
  if (level.timed) return playOut(s);
  for (let i = 0; i < 2000 && !s.completed; i++) {
    s.speed = 1;
    advance(s, 200);
  }
  return s;
}
for (const [id, plans] of Object.entries(networks))
  it(id + " is decided by the network and by its moment", () => {
    const level = map(id),
      wins = [];
    for (const [name, { steps, spent, got, stars }] of Object.entries(plans)) {
      const s = play(level, steps);
      expect(s.spent, name).toBe(spent);
      expect(level.timed ? share(s) : !!s.completed, name).toBe(got);
      if (level.timed ? got >= level.pass : got) {
        expect(starsFor(level, spent), name).toBe(stars);
        wins.push(stars);
      }
    }
    // Three stars, and a dearer way that ends the level as well.
    expect(wins).toContain(3);
    expect(wins.length).toBeGreaterThan(1);
    if (level.timed) expect(wins.length).toBeLessThan(steps(plans));
  });
const steps = (plans) => Object.keys(plans).length;
it("widens a line for its length, also one that came with the map", () => {
  const s = createState(map("bosphorus")),
    free = s.edges[0];
  expect(free.cost).toBe(0);
  const price = 2 * (free.path.length - 1);
  expect(widening(free)).toBe(price);
  expect(validateCommand(s, { type: "WIDEN_LINE", id: free.id }).cost).toBe(
    price,
  );
});
it("keeps both parts of a wide line wide when a depot is put on it, also after a reload", () => {
  const level = map("bosphorus"),
    s = createState(level),
    [free] = s.edges,
    [x, y] =
      free.path
        .slice(2, -2)
        .find(([x, y], i, all) => i && i < all.length - 1 && x > 0 && y > 0) ??
      free.path[2];
  expect(applyCommand(s, { type: "WIDEN_LINE", id: free.id }).ok).toBe(true);
  expect(applyCommand(s, { type: "PLACE_HUB", store: true, x, y }).ok).toBe(
    true,
  );
  expect(s.edges.map((e) => e.wide)).toEqual([true, true]);
  const data = store(),
    before = { ...s, level: undefined };
  let save = openSave(null, data);
  for (let i = 0; levels[i].id !== level.id; i++) {
    save.best = { stars: 1, spent: 100 };
    expect(save.select(levels[i + 1].id, save.state)).toBeTruthy();
    save = openSave(null, data);
  }
  expect(save.write({ ...save.state, ...before, level })).toBe(true);
  const again = openSave(null, data).state;
  expect(again.edges.map((e) => [e.wide, e.cap])).toEqual(
    s.edges.map((e) => [e.wide, e.cap]),
  );
  expect(again.credits).toBe(s.credits);
});
it("opens level 17 for a player who had finished the last level of 1.3.0", () => {
  const data = store();
  let save = openSave(null, data);
  for (let i = 0; levels[i].id !== "two-gates"; i++) {
    save.best = { stars: 1, spent: 100 };
    save.select(levels[i + 1].id, save.state);
    save = openSave(null, data);
  }
  expect(save.unlocked("first-ferry")).toBe(false);
  save.best = { stars: 1, spent: 100 };
  save.write({ ...save.state });
  save = openSave(null, data);
  expect(save.unlocked("first-ferry")).toBe(true);
  expect(save.unlocked("last-ferry")).toBe(false);
});
