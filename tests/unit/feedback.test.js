import { it, expect } from "vitest";
import { Matrix4 } from "three";
import { createFeedback } from "../../src/feedback.js";
function setup() {
  const fx = createFeedback(
    () => ({ count: 0 }),
    (mesh) => {
      mesh.count++;
    },
    (x, z) => [x, z],
  );
  const pose = new Matrix4();
  const mesh = {
    instanceMatrix: {},
    setMatrixAt: (_, matrix) => pose.copy(matrix),
  };
  const base = new Matrix4().makeTranslation(2, 1, 5);
  fx.group("test", "tree", 2, 5, 1.8);
  fx.capture(mesh, 0, base);
  fx.end();
  return { fx, base, pose };
}
it("staggers construction without delaying taps, reset or reduced motion", () => {
  const { fx, pose, base } = setup();
  const second = new Matrix4();
  fx.group("next", "city", 3, 4);
  fx.capture(
    { instanceMatrix: {}, setMatrixAt: (_, m) => second.copy(m) },
    0,
    base,
  );
  fx.end();
  fx.play("test", "raise");
  fx.play("next", "raise", undefined, 110);
  fx.frame(200, false);
  fx.frame(16, false);
  expect(pose.elements[5]).toBeGreaterThan(second.elements[5]);
  fx.play("next", "raise", undefined, 110);
  fx.play("next", "city");
  fx.frame(16, false);
  expect(second.equals(base)).toBe(true);
  fx.play("next", "raise", undefined, 110);
  fx.frame(140, true);
  fx.frame(16, true);
  expect(fx.stats().active).toBe(0);
  fx.play("next", "raise", undefined, 110);
  fx.reset();
  expect(fx.stats().active).toBe(0);
});
it("moves the feedback anchor with a relocated hub", () => {
  const { fx } = setup();
  fx.group("test", "hub", 9, 6);
  fx.end();
  expect(fx.stats().spots.test).toEqual([9, 6]);
});
it.each([
  "tree",
  "rock",
  "city",
  "hub",
  "factory",
  "tile",
  "upgrade",
  "raise",
  "delivery",
  "produce",
  "transfer",
  "invalid",
])("restores %s transform without simulation ticks", (kind) => {
  const { fx, pose, base } = setup();
  fx.play("test", kind);
  fx.frame(32, false);
  fx.frame(16, false);
  expect(pose.equals(base)).toBe(false);
  for (let i = 0; i < 64; i++) fx.frame(16, false);
  expect(pose.equals(base)).toBe(true);
  expect(fx.stats().active).toBe(0);
  expect(fx.frame(16, false)).toBe(false);
});
it("stays still in reduced mode and caps simultaneous touches", () => {
  const { fx, base, pose } = setup();
  fx.play("test");
  fx.frame(70, true);
  fx.frame(70, true);
  expect(pose.equals(base)).toBe(true);
  for (let i = 0; i < 32; i++) {
    fx.group("tile" + i, "tile", i, 0);
    fx.end();
    fx.play("tile" + i);
  }
  expect(fx.stats().active).toBe(12);
  fx.reset();
  expect(fx.stats().active).toBe(0);
});
