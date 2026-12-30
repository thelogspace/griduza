import { it, expect } from "vitest";
import {
  createState,
  applyCommand,
  tick,
  route,
  advance,
  unhook,
} from "../../src/game.js";
import level from "../../src/levels/intro.json";
function build(s, from, to, path = route(s, from, to)) {
  return applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok;
}
function start() {
  const s = createState(level);
  expect(build(s, "p", "h")).toBe(true);
  expect(build(s, "h", "c1")).toBe(true);
  expect(s.credits).toBe(106);
  expect(s.speed).toBe(0);
  s.speed = 1;
  return s;
}
it("snapshot before dispatch, then consume", () => {
  const s = start();
  for (const [h, c, total] of [
    [2, 0, 0],
    [2, 1, 1],
    [2, 2, 2],
  ]) {
    tick(s);
    expect([s.nodes[1].stock, s.nodes[2].stock, s.total]).toEqual([
      h,
      c,
      total,
    ]);
  }
  s.nodes[2].stock = 10;
  tick(s);
  expect(s.nodes[2].stock).toBe(9);
});
it("caps time, pauses and runs at 5 or 10 Hz", () => {
  const s = start();
  for (const speed of [0, 1, 2]) {
    s.speed = speed;
    const before = s.tick;
    for (let i = 0; i < 10; i++) advance(s, 5000);
    expect(s.tick - before).toBe(5 * speed);
  }
});
it("atomic validation and undo", () => {
  const s = start();
  tick(s);
  s.speed = 0;
  const before = structuredClone(s);
  expect(build(s, "p", "c1")).toBe(true);
  applyCommand(s, { type: "UNDO" });
  expect(s).toEqual(before);
  for (const [a, b, path] of [
    ["h", "p"],
    ["h", "c2"],
    ["p", "h"],
    [
      "p",
      "c1",
      [
        [2, 5],
        [9, 5],
      ],
    ],
    ["p", "c1", Array.from({ length: 8 }, (_, i) => [2 + i, 5])],
  ]) {
    expect(build(s, a, b, path)).toBe(false);
    expect(s).toEqual(before);
  }
  s.credits = 1;
  expect(build(s, "p", "c1")).toBe(false);
  expect(s.credits).toBe(1);
});
it("conserves every cube over 1000 ticks and replays deterministically", () => {
  function run() {
    const s = start();
    let stock = 0;
    for (let i = 0; i < 1000; i++) {
      const { produced, delivered } = tick(s);
      stock += produced - delivered;
      expect(s.nodes.reduce((a, n) => a + n.stock, 0)).toBe(stock);
      for (const n of s.nodes)
        expect(
          Number.isInteger(n.stock) && n.stock >= 0 && n.stock <= n.cap,
        ).toBe(true);
    }
    return s;
  }
  expect(run()).toEqual(run());
});
it.each(["h", "p"])("finishes via %s without bonus", (from) => {
  const s = start();
  for (let i = 0; i < 150; i++) advance(s, 100);
  expect(s.stage).toBe(1);
  expect(s.credits).toBe(126);
  expect(build(s, from, "c2")).toBe(true);
  if (from === "h")
    expect(applyCommand(s, { type: "UPGRADE_HUB", id: "h" }).ok).toBe(true);
  s.speed = 2;
  for (let i = 0; i < 350; i++) advance(s, 100);
  expect(s.completed).toBe(true);
  expect(s.spent).toBeLessThanOrEqual(55);
  expect(s.credits + s.spent).toBe(160);
});
it("round robin cursor balances eligible consumers", () => {
  const s = createState(level);
  s.nodes[3].active = true;
  s.nodes[3].demand = 1;
  s.nodes[0].rate = 1;
  expect(build(s, "p", "c1")).toBe(true);
  expect(build(s, "p", "c2")).toBe(true);
  s.speed = 1;
  const totals = [0, 0];
  for (let i = 0; i < 100; i++) {
    tick(s);
    s.edges.forEach((e, j) => (totals[j] += e.flow));
    expect(Math.abs(totals[0] - totals[1])).toBeLessThanOrEqual(1);
  }
  expect(totals).toEqual([50, 50]);
});
it("deletion refunds only 75%, can undo once and never changes stock", () => {
  const s = start();
  tick(s);
  s.speed = 0;
  const old = structuredClone(s);
  applyCommand(s, { type: "DELETE_EDGE", id: 1 });
  expect(s.credits).toBe(110);
  expect(s.nodes).toEqual(old.nodes);
  applyCommand(s, { type: "UNDO" });
  expect(s).toEqual(old);
  expect(applyCommand(s, { type: "UNDO" }).ok).toBe(false);
});
it("stage reward once, countdown uses active real time even at double speed", () => {
  const s = start();
  while (!s.notice && s.tick < 60) tick(s);
  expect(s.notice).toBe(5000);
  expect(s.credits).toBe(126);
  s.speed = 0;
  advance(s, 100);
  expect(s.notice).toBe(5000);
  s.speed = 2;
  for (let i = 0; i < 49; i++) advance(s, 100);
  expect(s.stage).toBe(0);
  advance(s, 100);
  expect(s.stage).toBe(1);
  expect(s.stageDelivered).toBe(0);
  expect(s.credits).toBe(126);
});
it("rejects overlapping levels, skips obstacles and reserves future cities", () => {
  const bad = structuredClone(level);
  bad.obstacles = [[9, 8]];
  expect(() => createState(bad)).toThrow();
  bad.obstacles = [[4, 5]];
  const s = createState(bad);
  expect(route(s, "p", "h")).toHaveLength(6);
  expect(
    build(s, "p", "h", [
      [2, 5],
      [3, 5],
      [4, 5],
      [5, 5],
    ]),
  ).toBe(false);
  expect(
    build(s, "p", "c1", [
      [2, 5],
      [2, 6],
      [2, 7],
      [2, 8],
      [3, 8],
      [4, 8],
      [5, 8],
      [6, 8],
      [7, 8],
      [8, 8],
      [9, 8],
      [9, 7],
      [9, 6],
      [9, 5],
    ]),
  ).toBe(false);
});

it("warns after three constrained ticks and clears after two healthy ticks", () => {
  const s = start();
  for (let i = 0; i < 150; i++) advance(s, 100);
  build(s, "h", "c2");
  s.speed = 1;
  while (!s.pressure && s.tick < 150) tick(s);
  tick(s);
  expect(s.bottleneck).toBe(false);
  tick(s);
  expect(s.bottleneck).toBe(true);
  applyCommand(s, { type: "UPGRADE_HUB", id: "h" });
  s.speed = 1;
  tick(s);
  expect(s.bottleneck).toBe(true);
  tick(s);
  expect(s.bottleneck).toBe(false);
});
it("takes the hook out of a drawn line at its last building only", () => {
  const way = (text) => text.split(" ").map((q) => q.split(",").map(Number));
  expect(unhook(way("7,5 8,5 9,5 9,4 10,4 11,4 11,5"))).toEqual(
    way("7,5 8,5 9,5 10,5 11,5"),
  );
  // A bend of the player and a wider way round stay as they are drawn.
  for (const kept of [
    "9,5 9,4 10,4 11,4 11,3",
    "5,5 5,4 6,4 7,4 8,4 9,4 9,5",
    "4,8 4,9 4,10 5,10 6,10 6,9",
  ])
    expect(unhook(way(kept))).toEqual(way(kept));
});
