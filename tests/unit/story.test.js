import { expect, it } from "vitest";
import { createState, paid, rateOf, sums } from "../../src/game.js";
import { levels } from "../../src/levels.js";
import { bestMove, copy } from "../../src/period.js";
import { nodeName } from "../../src/guide.js";
import { begun } from "../../src/save.js";
import { chosen, gain } from "../../src/review.js";
import { play } from "./maps.js";
import waves from "./waves.json";
const level = (id) => levels.find((l) => l.id === id);
it("gives every level its own reason, question and ending", () => {
  for (const key of ["why", "decision", "end"]) {
    const told = levels.flatMap((l) => l[key] ?? []);
    expect(new Set(told).size, key).toBe(told.length);
  }
  for (const l of levels) {
    expect(l.why, l.id).toMatch(/^.{30,95}[.]$/);
    // A level names only cities and factories it really has.
    if (l.news && l.id !== "intro")
      expect(
        Array.isArray(l.news[1]) || l.nodes.some((n) => n.id === l.news[1]),
        l.id,
      ).toBe(true);
    for (const text of [l.why, l.decision, l.end, l.news?.[0]].filter(Boolean))
      expect(text, l.id).not.toMatch(/['"]|\bkargo|ilaç|yolcu|acil/i);
  }
});
it("tells the end as it was: by boat, by land, or what is still missing", () => {
  const end = (id, name) =>
    gain(play(createState(level(id)), waves[id][name].steps));
  expect(end("last-ferry", "kavşak + depo")).toBe(level("last-ferry").end);
  expect(end("grand-network", "düz hat")).toBe(level("grand-network").end);
  const s = play(
    createState(level("last-ferry")),
    waves["last-ferry"].depo.steps,
  );
  s.tally[3].c2.need += 1000;
  const { got, need } = sums(s).c2;
  expect(gain(s)).toBe(
    `Erciş ${got} paket aldı, ${need - got} paket eksik kaldı.`,
  );
});
// The starts of all stages, as the page keeps them.
function starts(id, steps) {
  const l = level(id);
  let turn = 0;
  return l.stages.map((a) => {
    const s = play(
      createState(l),
      steps.filter(([at]) => at < turn || (!turn && at < 0)),
      turn,
    );
    turn += a.ticks;
    return copy(s);
  });
}
it("finds the stage whose steps saved the level", () => {
  const { steps } = waves["grand-network"]["düz hat"],
    s = play(createState(level("grand-network")), steps);
  expect(paid(s)).toBe(94);
  expect(bestMove(starts("grand-network", steps), s)).toBe(
    "10. aşamadaki hamlen bu bölümü kurtardı.",
  );
  // A page that was opened half way knows too little to say anything.
  expect(bestMove([], s)).toBe("");
});
it("tells a change only in the stage in which it really happens", () => {
  for (const l of levels)
    for (const [no, text] of Object.entries(l.turn ?? {})) {
      const [was, now] = [l.stages[no - 2], l.stages[no - 1]],
        s = createState(l),
        changed = l.nodes.filter((n) =>
          n.type === "P"
            ? rateOf(was, n) !== rateOf(now, n)
            : was.demand[n.id] !== now.demand[n.id],
        ),
        named = l.nodes.filter((n) => text.includes(nodeName(s, n.id)));
      expect(changed.length, l.id + " " + no).toBeGreaterThan(0);
      expect(
        !named.length || named.some((n) => changed.includes(n)),
        l.id + " " + no + ": " + text,
      ).toBe(true);
      expect(text, l.id).toMatch(/^.{15,75}[.?]$/);
    }
  // Another set of waves has no words of its own.
  const old = begun(level("double-peak"), 4);
  expect([old.why, old.turn]).toEqual([undefined, undefined]);
  expect(old.end).not.toContain("Buffalo");
});
it("tells which way the player chose", () => {
  const way = (id, name) =>
    chosen(play(createState(level(id)), waves[id][name].steps));
  expect(
    new Set(Object.keys(waves["last-ferry"]).map((n) => way("last-ferry", n)))
      .size,
  ).toBeGreaterThan(1);
  for (const [id, nets] of Object.entries(waves))
    for (const name of Object.keys(nets))
      if (nets[name].steps)
        expect(way(id, name), id + " " + name).not.toMatch(/undefined|: [.,]/);
});
