import { describe, expect, it } from "vitest";
import { applyCommand, createState, route, tick } from "../../src/game.js";
import { levels } from "../../src/levels.js";
import { createTraffic, rhythm } from "../../src/parcels.js";
import { afloat, tripOf } from "../../src/ferry.js";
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
        if (t < near) out.push(time - t / rhythm(e.path.length - 1).pace);
        near = t;
      });
      return out.slice(1).map((at, i) => at - out[i]);
    };
    const { spacing, pace } = rhythm(4);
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
      film(s, traffic, 12000, 20, (time) => {
        for (const e of boats) {
          const over = traffic
              .places(e, time)
              .filter((q) => q.t > wet(e) - 0.01),
            { full, phase, arrive } = tripOf(s, e);
          landed += over.length;
          if (over.length) {
            expect(full).toBeGreaterThan(0);
            expect(phase).toBeGreaterThan(arrive);
          }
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
