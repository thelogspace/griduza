import { describe, expect, it } from "vitest";
import {
  applyCommand,
  begin,
  createState,
  route,
  tick,
} from "../../src/game.js";
import { published as levels } from "./maps.js";
import { createTraffic, firstWay, rhythm } from "../../src/parcels.js";
import { afloat, boats, tripOf } from "../../src/ferry.js";
import { rules } from "../../src/config.js";
const start = (id) => createState(levels.find((l) => l.id === id));
function build(s, from, to) {
  const c = { type: "BUILD_EDGE", from, to, path: route(s, from, to) };
  expect(applyCommand(s, c).ok).toBe(true);
  return s.edges.at(-1);
}
function turn(s) {
  s.speed = 1;
  s.notice = null;
  tick(s);
}
// Runs game and picture for `ms`, one picture every `dt`. Calls back after each one.
function film(s, traffic, ms, dt, each = () => {}, from = 0) {
  for (let time = from + dt; time <= from + ms; time += dt) {
    s.carry += dt;
    while (s.carry >= rules.tickMs) {
      s.carry -= rules.tickMs;
      turn(s);
    }
    traffic.step(time, false);
    each(time);
  }
}
describe("parcels on the lines", () => {
  it("leave at the same times however fast the pictures come", () => {
    const leaving = (dt) => {
      const s = start("double-demand"),
        e = build(s, "p1", "h1"),
        traffic = createTraffic(s),
        out = [];
      let near = 9;
      film(s, traffic, 6000, dt, (time) => {
        const t = Math.min(9, ...traffic.places(e, time).map((p) => p.t));
        if (t < near) out.push(time - t / rhythm(s, e).pace);
        near = t;
      });
      return out.slice(1).map((at, i) => at - out[i]);
    };
    const s = start("double-demand"),
      { spacing, pace } = rhythm(s, build(s, "p1", "h1"));
    for (const dt of [1000 / 120, 1000 / 60, 1000 / 30, 50])
      for (const gap of leaving(dt).slice(1))
        expect(gap).toBeCloseTo(spacing / pace, 3);
  });
  it("keep their lane and their way when the line carries less", () => {
    const s = start("double-demand"),
      e = build(s, "p1", "h1"),
      traffic = createTraffic(s);
    e.wide = true;
    e.cap = 4;
    e.flow = 4;
    traffic.step(10, false);
    traffic.step(400, false);
    expect(traffic.places(e, 400).map((p) => p.lane)).toContain(-1);
    // Less flow, then none: what is on its way arrives, and nothing new leaves.
    e.flow = 1;
    traffic.step(420, false);
    expect(traffic.places(e, 420).map((p) => p.lane)).toContain(-1);
    e.flow = 0;
    let last = 1;
    for (let time = 440; time < 4000; time += 20) {
      traffic.step(time, false);
      const now = traffic.places(e, time).length;
      expect(now).toBeLessThanOrEqual(last + 1);
      last = now;
    }
    expect(last).toBe(0);
    expect(traffic.door(e, 4000).open).toBe(0);
  });
  it("vanish with their line, and stay on the others after a step back", () => {
    const s = start("double-demand");
    build(s, "p1", "h1");
    const traffic = createTraffic(s);
    film(s, traffic, 1000, 20);
    build(s, "h1", "c1");
    traffic.step(1000, false);
    const before = traffic.places(s.edges[0], 1000);
    expect(before.length).toBeGreaterThan(0);
    applyCommand(s, { type: "UNDO" });
    traffic.step(1000, false);
    expect(traffic.places(s.edges[0], 1000)).toEqual(before);
    const [gone] = s.edges.splice(0, 1);
    traffic.step(1010, false);
    expect(traffic.places(gone, 1010)).toEqual([]);
  });
  it("raises the sign of the exit that goes first and marks its next parcel", () => {
    const s = start("first-wave");
    const e = s.edges[0],
      traffic = createTraffic(s);
    film(s, traffic, 1500, 20);
    expect(traffic.lead(e, 1500)).toBe(0);
    e.first = true;
    let hot = 0;
    film(
      s,
      traffic,
      1500,
      20,
      (time) => {
        const marked = traffic.places(e, time).filter((p) => p.hot);
        expect(marked.length).toBeLessThanOrEqual(1);
        hot += marked.length;
      },
      1500,
    );
    expect(hot).toBeGreaterThan(0);
    expect(traffic.lead(e, 3000)).toBe(1);
  });
  it("sends the very first box on its way before the turn that counts it", () => {
    const s = start("intro");
    build(s, "p", "h");
    build(s, "h", "c1");
    for (const e of s.edges) e.flow = 1;
    const chain = s.edges,
      { ahead, there } = firstWay(s, 500),
      ride = (e) => (e.path.length - 1) / rhythm(s, e).pace,
      [a, b] = ["p", "h"].map((id) => chain.find((e) => e.from === id));
    // The hub passes the box on when it has come in, and the city gets it after that.
    expect(ahead.get(a.id)).toBe(500);
    expect(ahead.get(b.id)).toBeCloseTo(500 + ride(a));
    expect(there).toBeCloseTo(500 + ride(a) + ride(b));
    // The picture agrees: the marked box is at the end when the turn may count it.
    for (const e of s.edges) e.flow = 0;
    const traffic = createTraffic(s),
      came = [];
    for (let time = 500; time <= there + 400; time += 20)
      for (const id of traffic.step(time, false, [], ahead))
        came.push([id, time]);
    expect(came.map(([id]) => id)).toEqual(["h", "c1"]);
    expect(Math.abs(came[1][1] - there)).toBeLessThan(350);
    // Without a first box to show nothing leaves.
    expect(traffic.places(a, 99999)).toEqual([]);
  });
  it("never waits for a box that is not on its way, however late the city is joined", () => {
    for (let late = 0; late < 30; late++) {
      const s = start("intro");
      build(s, "p", "h");
      // The hub is full after a few turns, then nothing comes in from the factory.
      for (let i = 0; i < late; i++) turn(s);
      build(s, "h", "c1");
      for (let i = 0; i < 4 && !s.total; i++) turn(s);
      expect(s.total).toBeGreaterThan(0);
      expect(firstWay(s, 500).there).toBeLessThan(500 + 4000);
    }
    // Without any line in use there is nothing to wait for either.
    expect(firstWay(start("intro"), 500).there).toBe(500);
  });
  it("marks the first parcel after a paid step and tells when it arrives", () => {
    const s = start("first-wave"),
      e = s.edges[0],
      traffic = createTraffic(s),
      count = (from) => {
        let hot = 0,
          came = [];
        for (let time = from + 20; time <= from + 6000; time += 20) {
          s.speed = 1;
          e.flow = 1;
          came.push(...traffic.step(time, false));
          hot = Math.max(
            hot,
            traffic.places(e, time).filter((p) => p.hot).length,
          );
        }
        return [hot, came];
      };
    // Nothing was decided, so nothing stands out.
    expect(count(0)).toEqual([0, []]);
    e.wide = true;
    e.cap = 4;
    expect(count(6000)).toEqual([1, [e.to]]);
    // A step back takes the lane away without a word.
    delete e.wide;
    expect(count(12000)).toEqual([0, []]);
    s.nodes.find((n) => n.id === e.from).part = "door";
    expect(count(18000)).toEqual([1, [e.to]]);
    // The same line to another place.
    e.path = [...e.path, [0, 0]];
    expect(count(24000)).toEqual([1, [e.to]]);
  });
  it("shows nothing beyond the water before the boat has landed", () => {
    for (const id of ["first-ferry", "last-ferry"]) {
      const s = start(id),
        [p] = s.nodes.filter((n) => n.type === "P"),
        wet = (e) =>
          e.path.findLastIndex((q) =>
            s.level.ferry.cells.some((c) => String(c) === String(q)),
          );
      for (const { id: to } of s.nodes.filter((n) => n.type === "C")) {
        const path = route(s, p.id, to);
        applyCommand(s, { type: "BUILD_EDGE", from: p.id, to, path });
      }
      const boats = s.edges.filter((e) => wet(e) > 0),
        traffic = createTraffic(s);
      expect(boats.length).toBeGreaterThan(0);
      let landed = 0;
      // What each boat has brought over so far, trip by trip.
      const brought = new Map(boats.map((e) => [e, new Map()]));
      film(s, traffic, 12000, 20, (time) => {
        for (const e of boats) {
          const over = traffic
              .places(e, time)
              .filter((q) => q.t > wet(e) - 0.01),
            { full, phase, arrive, every } = tripOf(s, e),
            trips = brought.get(e);
          landed += over.length;
          if (phase > arrive) trips.set(Math.floor(s.tick / every), full);
          // A box of the trip before may still roll when the next boat sails.
          expect(over.length).toBeLessThanOrEqual(
            [...trips.values()].slice(-2).reduce((v, n) => v + n, 0),
          );
          // What still rolls to the pier is part of what waits there.
          expect(traffic.under(e)).toBeLessThanOrEqual(
            Math.max(tripOf(s, e).waits, 0),
          );
        }
      });
      expect(landed).toBeGreaterThan(0);
      expect(afloat(s, boats[0])(0)).toBeDefined();
    }
  });
  it.each([false, true])(
    "updates priority with a stopped animation clock (reduced %s)",
    (reduce) => {
      const s = start("first-wave"),
        traffic = createTraffic(s);
      s.speed = reduce ? 1 : 0;
      const e = s.edges[0];
      traffic.step(200, reduce);
      for (const first of [true, false]) {
        e.first = first;
        traffic.step(200, reduce);
        expect(traffic.lead(e, 200)).toBe(Number(first));
        traffic.step(200, false);
        expect(traffic.lead(e, 200)).toBe(Number(first));
      }
    },
  );
  it("hands every deck box to the road exactly once, even across a stage", () => {
    const s = start("first-ferry"),
      e = ["c1", "c2"]
        .map((id) => build(s, "p1", id))
        .find((e) =>
          e.path.some((p) =>
            s.level.ferry.cells.some((q) => String(q) === String(p)),
          ),
        );
    s.edges = [e];
    for (let i = 0; i < 5; i++) turn(s);
    const full = tripOf(s, e).full;
    expect(full).toBeGreaterThan(0);
    begin(s);
    expect(tripOf(s, e).full).toBe(full);
    const traffic = createTraffic(s);
    s.nodes.find((n) => n.id === e.from).stock = 0;
    for (const count of [1, 4, 8]) {
      e.shipment = count;
      for (let ms = 0; ms <= 700; ms += 5) {
        s.tick = 5 + Math.floor(ms / 200);
        s.carry = ms % 200;
        traffic.step(ms, false);
        let boxes = 0;
        boats(
          s,
          (...args) => {
            if (args.at(-1) === 0xffbb00) boxes++;
          },
          null,
          s.carry / 200,
          false,
        );
        const road = traffic.places(e, ms).length;
        expect(boxes + road, count + " boxes at " + ms + "ms").toBe(count);
        if (ms === 700) expect(road).toBe(count);
      }
    }
  });
  it("keeps an empty ferry route clear when motion is reduced", () => {
    const s = start("first-ferry"),
      traffic = createTraffic(s);
    const line = ["c1", "c2"]
      .map((id) => build(s, "p1", id))
      .find((e) =>
        e.path.some((p) =>
          s.level.ferry.cells.some((q) => String(q) === String(p)),
        ),
      );
    s.tick = 1;
    traffic.step(0, true);
    expect(tripOf(s, line)).toMatchObject({ waits: 0, full: 0 });
    expect(traffic.places(line, 0, true)).toEqual([]);
    s.nodes.find((n) => n.id === line.from).stock = 2;
    expect(traffic.places(line, 0, true).length).toBeGreaterThan(0);
  });
  it("changes nothing in the game", () => {
    const plain = start("rush-hour"),
      seen = start("rush-hour");
    for (const s of [plain, seen]) build(s, "p1", "c1");
    const traffic = createTraffic(seen);
    for (let i = 1; i < 60; i++) {
      turn(plain);
      turn(seen);
      traffic.step(i * 200, i % 7 === 0);
      for (const e of seen.edges) {
        traffic.places(e, i * 200, i % 7 === 0);
        traffic.door(e, i * 200);
      }
    }
    expect({ ...seen, level: 0 }).toEqual({ ...plain, level: 0 });
  });
});
