import { expect, it } from "vitest";
import { bindInput } from "../../src/input.js";
import { createState } from "../../src/game.js";
import level from "../../src/levels/short-path.json";
// A stand-in for the screen: the same tilted board, one name above every building.
const unit = 18.7,
  mid = (level.size - 1) / 2,
  project = (x, y, high = 0) => [
    195 + (x - y) * 0.707 * unit,
    420 + ((x + y - 2 * mid) * 0.539 - high * 0.647) * unit,
  ],
  pick = (u, v) => {
    const a = (u - 195) / unit / 0.707,
      b = (v - 420) / unit / 0.539 + 2 * mid;
    return [Math.round((a + b) / 2), Math.round((b - a) / 2)];
  };
function draw(byName, corner, to) {
  const s = createState(level),
    on = {},
    none = () => {},
    at = (id) => {
      const { x, y } = s.nodes.find((n) => n.id === id);
      return project(x, y, 0.65);
    },
    name = (id) => {
      const [u, v] = at(id);
      return { left: u - 32, right: u + 32, top: v - 57, bottom: v - 33 };
    };
  let built;
  globalThis.document = {
    getElementById: (id) => ({
      getBoundingClientRect: () => name(id.slice(6)),
      classList: { contains: () => false },
      style: {},
    }),
  };
  const canvas = {
      getBoundingClientRect: () => ({ left: 0, top: 0 }),
      setPointerCapture: none,
      addEventListener: (type, run) => (on[type] = run),
    },
    view = {
      project,
      pick,
      scale: () => unit,
      top: () => 1,
      rebuild: none,
      play: none,
      tap: none,
      ports: () => [],
    },
    ui = Object.assign(
      Object.fromEntries(
        ["guide", "asking", "calm", "signAt", "ghost", "placing"]
          .concat("canPlace", "weighs", "sign", "stray")
          .map((key) => [key, none]),
      ),
      { mode: "build", command: (c) => (built = c.path) },
    );
  Object.assign(ui, bindInput(canvas, s, view, ui));
  const [u, v] = at("p1"),
    way = [
      [u, v - (byName ? 45 : 0)],
      ...(corner ? [project(...corner)] : []),
      at(to),
    ],
    send = (type, [clientX, clientY]) =>
      on[type]({ clientX, clientY, pointerId: 1, button: 0 });
  send("pointerdown", way[0]);
  for (let i = 1; i < way.length; i++)
    for (let k = 1; k <= 20; k++)
      send(
        "pointermove",
        way[i].map((z, j) => way[i - 1][j] + ((z - way[i - 1][j]) * k) / 20),
      );
  send("pointerup", way.at(-1));
  if (built) return built.map(String);
  // Nothing was paid: the ways that are offered instead, each as it would be built.
  const shown = () => {
    ui.hold();
    const { path } = ui.pending();
    ui.restore();
    return path.map(String);
  };
  const first = shown();
  ui.swap();
  return { ways: [first, shown()] };
}
it("a bend costs the same from the name of a factory and from its roof", () => {
  for (const [corner, to] of [
    [[4, 9], "h2"],
    [[3, 9], "h2"],
  ]) {
    const [roof, name] = [false, true].map((high) => draw(high, corner, to));
    expect(roof).toContain(String(corner));
    expect(name).toContain(String(corner));
    expect(name.length).toBe(roof.length);
  }
  // Without a bend both mean the plain line.
  for (const to of ["h1", "h2", "c1"])
    expect(draw(true, null, to)).toEqual(draw(false, null, to));
});
it("a stroke over closed ground or with too many turns shows the open way", () => {
  const plain = draw(false, null, "c1");
  for (const corner of [
    [10, 7],
    [13, 13],
    [6, 0],
  ])
    for (const high of [false, true])
      expect(draw(high, corner, "c1").ways[0]).toEqual(plain);
});
it("a stroke that fits two ways pays for neither and shows both", () => {
  const roof = draw(false, [2, 2], "c1"),
    { ways } = draw(true, [2, 2], "c1"),
    plain = draw(true, null, "c1");
  expect(ways[0]).toEqual(plain);
  expect(ways[1]).toContain("2,2");
  expect(ways[1][1]).toBe(roof[1]);
  expect(ways.map((way) => 2 * (way.length - 1))).toEqual([24, 28]);
  expect(ways[1].length).toBe(roof.length);
});
