import { timedTip } from "../../src/timed.js";
import { expect, it } from "vitest";
import {
  alternative,
  applyCommand,
  createState,
  nextTrip,
  playOut,
  route,
  sails,
  share,
  starsFor,
  tick,
  validateCommand,
} from "../../src/game.js";
import {
  boatNow,
  boatOffer,
  boats,
  bridges,
  landing,
  lanes,
  ready,
} from "../../src/ferry.js";
import { cause, gaps } from "../../src/loss.js";
import { openSave } from "../../src/save.js";
import { published as levels } from "./maps.js";
const level = levels.find((l) => l.id === "first-ferry"),
  store = (data = {}) => ({
    getItem: (k) => data[k] ?? null,
    setItem: (k, v) => (data[k] = v),
  });
function line(s, to, boat) {
  const first = route(s, "p1", to),
    path =
      sails(s.level, first) === boat ? first : alternative(s, "p1", to, first);
  expect(sails(s.level, path)).toBe(boat);
  expect(applyCommand(s, { type: "BUILD_EDGE", from: "p1", to, path }).ok).toBe(
    true,
  );
  return s.edges.at(-1);
}
const run = (s, turns) => {
  for (let i = 0; i < turns; i++) {
    s.speed = 1;
    tick(s);
  }
};
it("sails only on its own turns, with what is ready and never more than its load", () => {
  const s = createState(level),
    e = line(s, "c1", true),
    { every, load } = level.ferry;
  s.whole = true;
  expect(boatOffer(s)).toContain("İlki " + every + " tur sonra");
  for (let t = 1; t <= 30; t++) {
    const before = s.nodes.find((n) => n.id === "p1").stock,
      soon = nextTrip(s);
    run(s, 1);
    if (t % every) expect(e.flow).toBe(0);
    else {
      expect(soon).toBe(1);
      expect(e.flow).toBeGreaterThan(0);
      expect(e.flow).toBeLessThanOrEqual(Math.min(load, before + 3));
    }
  }
  expect(boatNow(s, e)).toContain(ready(s, e) + "/" + load);
});
it("brings nothing on an empty trip", () => {
  const s = createState(level),
    e = line(s, "c1", true);
  for (const n of s.nodes) n.rate = 0;
  run(s, 10);
  expect(e.flow + s.total).toBe(0);
});
// Every level before this one is finished, as in the save of a player.
function reach(id, data) {
  let save = openSave(level, store(data));
  while (save.state.levelId !== id) {
    save.best = { stars: 2, spent: 60 };
    const next =
      levels[levels.findIndex((l) => l.id === save.state.levelId) + 1];
    expect(save.select(next.id, save.state)).toBe(true);
    save = openSave(level, store(data));
  }
  return save;
}
it("keeps the timetable through pause, save and forecast", () => {
  const data = {},
    save = reach(level.id, data),
    s = save.state;
  line(s, "c1", true);
  run(s, 7);
  s.speed = 0;
  tick(s);
  expect(nextTrip(s)).toBe(3);
  expect(save.write(s)).toBe(true);
  const again = openSave(level, store(data)).state;
  expect(again.tick).toBe(7);
  expect(nextTrip(again)).toBe(3);
  expect(share(playOut(again))).toBe(share(playOut(s)));
  // A boat with another load than the rule allows is no save of this level.
  s.edges[0].cap = 20;
  expect(save.write(s)).toBe(false);
});
it("crosses the water at a pier or on the bridge, nowhere else", () => {
  expect(lanes(level)).toHaveLength(2);
  expect(bridges(level).map(([x]) => x)).toEqual([8, 8, 8]);
  const s = createState(level),
    straight = (x) => [
      [7, 3],
      ...Array.from({ length: Math.abs(x - 7) }, (_, i) => [
        7 + Math.sign(x - 7) * (i + 1),
        3,
      ]),
      ...Array.from({ length: 10 }, (_, i) => [x, 4 + i]),
      ...Array.from({ length: Math.abs(12 - x) }, (_, i) => [
        x + Math.sign(12 - x) * (i + 1),
        13,
      ]),
    ],
    ok = (x) =>
      validateCommand(s, {
        type: "BUILD_EDGE",
        from: "p1",
        to: "c2",
        path: straight(x),
      });
  expect(ok(8).ok).toBe(true);
  expect(ok(12).ok).toBe(true);
  expect(ok(11).reasonKey).toBe("blocked");
  // One line has the bridge, so the next one has to sail.
  line(s, "c1", false);
  expect(sails(level, route(s, "p1", "c2"))).toBe(true);
  // A depot stands on land, not in the way of the boat.
  line(s, "c2", true);
  expect(
    validateCommand(s, { type: "PLACE_HUB", store: true, x: 12, y: 8 })
      .reasonKey,
  ).toBe("line");
});
it("asks which shore gets the bridge in level 17", () => {
  const blamed = [],
    ends = (first, more = [], late) => {
      const s = createState(level);
      line(s, "c1", first !== "c1");
      line(s, "c2", first !== "c2");
      for (const c of more) expect(applyCommand(s, c).ok).toBe(true);
      if (late) {
        run(s, late);
        const { id } = s.edges.find((e) => e.to === "c1");
        applyCommand(s, { type: "DELETE_EDGE", id });
        line(s, "c1", false);
      }
      const end = playOut(s);
      if (share(end) < level.pass) blamed.push(cause(end, gaps(end)[0]));
      return [
        end.spent,
        share(end),
        share(end) >= level.pass && starsFor(level, end.spent),
      ];
    };
  const depot = { type: "PLACE_HUB", store: true, x: 3, y: 11 };
  expect(ends("c1")).toEqual([66, 97, 3]);
  expect(ends("c2")).toEqual([58, 90, false]);
  expect(ends("c2", [depot])).toEqual([88, 94, 2]);
  expect(ends("none")).toEqual([58, 80, false]);
  // Two boats at first, and the bridge once the first city has grown.
  expect(ends("none", [], 45)).toEqual([69, 95, 3]);
  // Both losses go short in the city that waits for the boat, not in the other one.
  expect(blamed.map(({ kind, nodes }) => [kind, ...nodes])).toEqual([
    ["boat", "c1"],
    ["boat", "c1"],
  ]);
});

it("does not blame a stocked ferry city for a different city's shortage", () => {
  const s = createState(level);
  line(s, "c1", true);
  run(s, 45);
  expect(s.nodes.find((n) => n.id === "c1").unmet).toBe(0);
  expect(s.nodes.find((n) => n.id === "c2").unmet).toBeGreaterThan(0);
  expect(timedTip(s).next).toBe("c2");
});

it("remembers only the ferry city's own missed deliveries between trips", () => {
  const s = createState(level);
  s.whole = true;
  line(s, "c1", true);
  run(s, 45);
  line(s, "c2", false);
  run(s, 1);
  expect(timedTip(s).title).toBe("Şehirler paketlerini alıyor");
  run(s, 29);
  expect(timedTip(s).text).toContain("Vapur bu şehre yetmiyor");
  expect(timedTip(s).next).toBe("c1");
});

it("never drops, doubles or throws a package between the piers", () => {
  for (const full of [0, 1, 4, 8]) {
    const s = createState(level),
      e = line(s, "c1", true),
      { every } = level.ferry;
    // The trip that has just left with this many packages. Nothing waits for the next.
    s.tick = every;
    e.shipment = full;
    s.nodes.find((n) => n.id === "p1").stock = 0;
    let was;
    const steps = 400;
    for (let i = 0; i < steps; i++) {
      const at = (i / steps) * every,
        cubes = [];
      s.tick = every + Math.floor(at);
      boats(
        s,
        (_, x, y, z, w, h, d, tint) =>
          tint === 0xffbb00 && w === 0.24 && cubes.push([x, y, z]),
        null,
        at % 1,
        false,
      );
      // The belt on the shore takes each one where the crane has put it down.
      const landed = [...Array(full).keys()].filter(
        (k) => landing(k, full) <= i / steps,
      ).length;
      expect(cubes.length, full + " at " + at).toBe(full - landed);
      expect(cubes.flat().every(Number.isFinite)).toBe(true);
      // From one drawn moment to the next, also from the deck to the shore.
      was
        ?.slice(-cubes.length || was.length)
        .forEach((a, k) =>
          expect(
            Math.hypot(...a.map((v, j) => v - (cubes[k]?.[j] ?? v))),
            full + " at " + at,
          ).toBeLessThan(0.25),
        );
      was = cubes;
    }
  }
});
