// Another way for a line that stands, and the steps that can be taken back.
import { describe, expect, it } from "vitest";
import {
  applyCommand,
  createState,
  paid,
  route,
  sails,
  starsFor,
  tick,
  validateCommand,
  widening,
} from "../../src/game.js";
import { detour } from "../../src/guide.js";
import { levels } from "../../src/levels.js";
import { makeEndless } from "../../src/endless.js";
import { openSave } from "../../src/save.js";
import { play } from "./maps.js";
import waves from "./waves.json";
const level = (id) => levels.find((l) => l.id === id),
  net = (id, name, until) =>
    Object.assign(play(createState(level(id)), waves[id][name].steps, until), {
      speed: 0,
    });
// The game as it stands, without the steps behind it.
const copy = (s) => structuredClone({ ...s, undo: null });
// The first way through a cell beside the middle of the line that differs from it.
function other(s, e, fits = () => true) {
  const [x, y] = e.path[e.path.length >> 1];
  for (let far = 1; far < 5; far++)
    for (const [u, v] of [
      [far, 0],
      [0, far],
      [-far, 0],
      [0, -far],
    ]) {
      const way = detour(s, e, [x + u, y + v]);
      if (way && fits(way)) return way;
    }
}
// What a player finds after the page was closed.
function reload(s) {
  const data = {},
    storage = {
      getItem: (k) => data[k] ?? null,
      setItem: (k, v) => (data[k] = v),
      removeItem: (k) => delete data[k],
    };
  for (const { id } of levels) {
    const save = openSave(storage);
    if (save.state.levelId === s.levelId) break;
    save.best = { stars: 1, spent: 1 };
    const next = levels[levels.findIndex((l) => l.id === id) + 1];
    expect(save.select(next.id, save.state)).toBe(true);
  }
  expect(openSave(storage).write(s)).toBe(true);
  const save = openSave(storage);
  expect(save.status).toBe("loaded");
  return save.state;
}
describe("another way for a line", () => {
  it("rejects an edit after its line is gone without changing the board", () => {
    const s = createState(level("night-shift")),
      before = copy(s);
    expect(
      applyCommand(s, { type: "REROUTE_EDGE", id: s.nextId }),
    ).toMatchObject({ ok: false, reasonKey: "edge" });
    expect(copy(s)).toEqual(before);
  });
  it("is open on every map, and pays only for the cells that change", () => {
    let tried = 0;
    for (const l of levels) {
      const s = createState(l);
      s.credits = 500;
      const from = s.nodes.find((n) => n.rate),
        to = s.nodes.find(
          (n) =>
            n.active &&
            n !== from &&
            validateCommand(s, {
              type: "BUILD_EDGE",
              from: from.id,
              to: n.id,
              path: route(s, from.id, n.id),
            }).ok,
        );
      if (!to) continue;
      const path = route(s, from.id, to.id);
      applyCommand(s, { type: "BUILD_EDGE", from: from.id, to: to.id, path });
      const e = s.edges.at(-1),
        way = other(s, e, (way) => !way.toll);
      if (!way) continue;
      tried++;
      const { credits, spent } = s,
        kept = way.path.filter((p) => path.map(String).includes(String(p)));
      expect(way.cost).toBe(2 * (way.path.length - kept.length));
      expect(way.refund).toBe(Math.floor(1.5 * (path.length - kept.length)));
      expect(applyCommand(s, way.command).ok).toBe(true);
      expect(s.edges.at(-1)).toMatchObject({
        id: e.id,
        from: e.from,
        to: e.to,
        path: way.path,
        cost: 2 * (way.path.length - 1),
      });
      expect([s.credits, s.spent]).toEqual([
        credits - way.net,
        spent + way.net,
      ]);
      // Going back costs as well, and the same way again is no step at all.
      const now = structuredClone(s);
      expect(
        applyCommand(s, { type: "REROUTE_EDGE", id: e.id, path: way.path }).ok,
      ).toBe(false);
      expect(s).toEqual(now);
    }
    expect(tried).toBeGreaterThan(25);
  });
  it("keeps the width, the turn and the place of the line", () => {
    const s = net("bosphorus", "geniş + kavşak", 60);
    s.credits = 200;
    const e = s.edges.find((o) => o.cost && !sails(s.level, o.path));
    if (!e.wide) applyCommand(s, { type: "WIDEN_LINE", id: e.id });
    const mate = s.edges.find((o) => o.from === e.from && o.id !== e.id);
    if (mate && !s.edges.find((o) => o.id === e.id).first)
      applyCommand(s, { type: "PUT_FIRST", id: e.id });
    const wide = s.edges.find((o) => o.id === e.id),
      at = s.edges.indexOf(wide),
      way = other(s, wide);
    expect(wide.wide).toBe(true);
    // Both lanes of a cell are paid and given back.
    expect(way.cost % 4).toBe(0);
    expect(applyCommand(s, way.command).ok).toBe(true);
    const now = s.edges[at];
    expect(now).toMatchObject({ id: wide.id, wide: true, cap: wide.cap });
    expect(now.first).toBe(wide.first);
    expect(now.cost).toBe(2 * widening(now));
  });
  it("leaves a line alone that the map gave, and says so", () => {
    const s = createState(level("rewire")),
      [e] = s.edges;
    expect(detour(s, e)).toBeUndefined();
    expect(
      validateCommand(s, { type: "REROUTE_EDGE", id: e.id, path: e.path }),
    ).toMatchObject({ ok: false, reasonKey: "ready" });
  });
  it("is kept by a save, also across a later line and behind a junction", () => {
    let kept = 0;
    for (const id of ["right-of-way", "harbour", "two-metros"]) {
      const s = net(id, Object.keys(waves[id])[0], 90);
      for (const e of s.edges) {
        const way = other(s, e, (way) => way.net <= s.credits);
        if (!way) continue;
        const run = copy(s);
        expect(applyCommand(run, way.command).ok).toBe(true);
        expect(reload(run).edges).toEqual(run.edges);
        kept++;
      }
    }
    expect(kept).toBeGreaterThan(4);
  }, 20_000);
  it("never lowers what the stars count", () => {
    const s = net("two-metros", "düz hat", 60),
      peak = paid(s);
    s.credits = 200;
    const e = s.edges.find((o) => o.cost),
      way = other(s, e);
    applyCommand(s, way.command);
    expect(paid(s)).toBeGreaterThanOrEqual(peak);
    expect(starsFor(s.level, paid(s))).toBeLessThanOrEqual(
      starsFor(s.level, peak),
    );
  });
});
// A small generator of its own, so a failure can be played again.
const dice = (seed) => () =>
  (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
describe("steps that are taken back", () => {
  const worlds = [
    ["an endless map", () => makeEndless(25)],
    ["a timed map", () => level("shared-factory")],
    ["a map with a boat", () => level("bosphorus")],
  ];
  it.each(worlds)("one after another on %s", (_, make) => {
    for (let seed = 1; seed <= 3; seed++) {
      const roll = dice(seed),
        any = (list) => list[Math.floor(roll() * list.length)],
        s = createState(make());
      s.credits = s.grant = 400;
      const seen = [];
      for (let i = 0; i < 160 && seen.length < 14; i++) {
        const e = any(s.edges),
          open = s.nodes.filter((n) => n.active),
          [a, b] = [any(open), any(open)],
          cell = [0, 0].map(() => Math.floor(roll() * s.level.size)),
          way = e && roll() < 0.4 && detour(s, e, cell),
          c = any(
            [
              { type: "BUILD_EDGE", from: a.id, to: b.id },
              { type: "PLACE_HUB", x: cell[0], y: cell[1] },
              { type: "PLACE_HUB", store: true, x: cell[0], y: cell[1] },
              { type: "ADD_RELAY", id: b.id },
              e && { type: "DELETE_EDGE", id: e.id },
              e && { type: "WIDEN_LINE", id: e.id },
              e && { type: "PUT_FIRST", id: e.id },
              way && way.command,
            ].filter(Boolean),
          );
        if (c.type === "BUILD_EDGE") c.path = route(s, c.from, c.to);
        const was = copy(s);
        if (applyCommand(s, c).ok) seen.push(was);
      }
      expect(seen.length).toBeGreaterThan(8);
      for (const was of seen.reverse()) {
        expect(applyCommand(s, { type: "UNDO" }).ok).toBe(true);
        expect({ ...s, undo: null, edited: 0 }).toEqual({ ...was, edited: 0 });
      }
      expect(s.undo).toBeNull();
    }
  });
  it("end when the clock has run, and money that came in stays", () => {
    const s = createState(level("shared-factory"));
    for (const to of ["c1", "c2"]) {
      const from = s.nodes.find((n) => n.rate).id,
        path = route(s, from, to);
      if (path.length) applyCommand(s, { type: "BUILD_EDGE", from, to, path });
    }
    expect(s.undo).not.toBeNull();
    s.speed = 1;
    tick(s);
    s.speed = 0;
    expect(s.undo).toBeNull();
    expect(applyCommand(s, { type: "UNDO" }).ok).toBe(false);
  });
});
