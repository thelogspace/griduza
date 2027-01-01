import { expect, it } from "vitest";
import { applyCommand, createState, route, tick } from "../../src/game.js";
import { makeEndless } from "../../src/endless.js";
import { calmDetail, calmNow, calmText, spareLine } from "../../src/calm.js";
import { openSave } from "../../src/save.js";
import { rules } from "../../src/config.js";
const at = (seed, week) => {
  const s = createState(makeEndless(seed));
  s.stage = week;
  s.tick = week * rules.weekTicks;
  for (const n of s.nodes) {
    const stage = s.level.stages[week];
    n.rate = stage.rate[n.id] ?? 0;
    n.demand = stage.demand[n.id] ?? 0;
    n.active = n.type === "H" || (n.type === "C" ? n.demand : n.rate) > 0;
  }
  return s;
};
it("calms one city in the tenth week and changes nothing else", () => {
  for (let seed = 1; seed < 400; seed += 7) {
    const { stages } = makeEndless(seed),
      { calm } = stages[9],
      [before, during, after] = stages.slice(8, 11).map((x) => x.demand);
    expect(stages.filter((a) => a.calm)).toEqual([stages[9]]);
    // What the sentence promises: the same before and after, and never nothing.
    expect([before[calm], after[calm]]).toEqual([
      during[calm] + 1,
      during[calm] + 1,
    ]);
    expect(during[calm]).toBeGreaterThan(0);
    // Nothing opens and nothing grows in that week.
    expect({ ...during, [calm]: before[calm] }).toEqual(before);
  }
});
function reload(s) {
  const data = new Map(),
    storage = {
      getItem: (k) => data.get(k) ?? null,
      setItem: (k, v) => data.set(k, v),
    };
  for (const id of [
    "short-path",
    "double-demand",
    "tight-network",
    "endless",
  ]) {
    const step = openSave(storage);
    step.best = { stars: 1, spent: 1 };
    expect(step.select(id, step.state)).toBe(true);
  }
  expect(openSave(storage).write(s)).toBe(true);
  const saved = openSave(storage);
  expect(saved.status).toBe("loaded");
  return saved.state;
}
it("asks for the same after every reload around the calm week", () => {
  for (const week of [8, 9, 10, 21, 29]) {
    let s = at(8919, week);
    const { demand } = s.nodes.find((n) => n.id === "c3");
    for (let i = 0; i < 3; i++) s = reload(s);
    expect(s.level).toEqual(makeEndless(8919));
    expect(s.nodes.find((n) => n.id === "c3").demand).toBe(demand);
  }
});
it("tells of it one week ahead, during it, and then no more", () => {
  const before = at(8919, 8);
  expect(calmNow(before)).toBeNull();
  before.choosing = true;
  expect(calmText(before, calmNow(before))).toBe(
    "Tokyo gelecek hafta daha az paket isteyecek. Sonra eski yoğunluğuna dönecek.",
  );
  const during = at(8919, 9);
  expect(calmText(during, calmNow(during))).toBe(
    "Tokyo bu hafta daha az paket istiyor. Gelecek hafta eski yoğunluğuna dönecek.",
  );
  expect(calmDetail(during, calmNow(during))).toBe(
    "Önce 4, bu hafta 3, sonra yine 4 paket.",
  );
  during.choosing = true;
  expect(calmNow(during)).toBeNull();
});
it("only calls a line spare when no city would go short without it", () => {
  let found = 0;
  for (const seed of [8919, 5, 77, 9]) {
    const s = at(seed, 9),
      calm = calmNow(s),
      city = s.nodes.find((n) => n.id === calm.id);
    s.credits = 9999;
    expect(spareLine(s, calm)).toBeUndefined();
    for (const p of s.nodes.filter(
      (n) => n.type === "P" && n.active && n.kind === city.kind,
    )) {
      const path = route(s, p.id, city.id);
      if (path)
        applyCommand(s, { type: "BUILD_EDGE", from: p.id, to: city.id, path });
    }
    const lines = s.edges.filter((e) => e.to === city.id),
      line = spareLine(s, calm);
    expect(lines.length).toBe(2);
    if (!line) continue;
    found++;
    expect(calmDetail(s, calm)).toContain("yeniden kurmak " + line.cost);
    // Without it the city really gets all it asks for in the calm week.
    applyCommand(s, { type: "DELETE_EDGE", id: line.id });
    s.speed = 1;
    for (let i = 0; i < 40; i++) tick(s);
    expect(city.unmet).toBe(0);
  }
  expect(found).toBeGreaterThan(0);
});
