import { expect, it } from "vitest";
import { applyCommand, createState, route, tick } from "../../src/game.js";
import { makeEndless } from "../../src/endless.js";
import { calmDetail, calmNow, calmText, spareLine } from "../../src/calm.js";
import { levelOf } from "../../src/maps.js";
import { openSave } from "../../src/save.js";
import { rules } from "../../src/config.js";
const at = (seed, week, version) => {
  const s = createState(makeEndless(seed, version));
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
  for (const seed of [1, 2, 5, 77, 1000, 8919]) {
    const old = makeEndless(seed, 2),
      map = makeEndless(seed),
      { calm } = map.stages[9];
    expect(map.version).toBe(3);
    expect(map.nodes).toEqual(old.nodes);
    expect(map.obstacles).toEqual(old.obstacles);
    expect(calm).toBeTruthy();
    for (const [week, stage] of map.stages.entries()) {
      expect(stage.rate).toEqual(old.stages[week].rate);
      const less = week === 9 ? { [calm]: old.stages[9].demand[calm] - 1 } : {};
      expect(stage.demand).toEqual({ ...old.stages[week].demand, ...less });
      if (week !== 9) expect(stage.calm).toBeUndefined();
    }
    // What the sentence promises: the same before and after, and never nothing.
    const [a, b, c] = map.stages.slice(8, 11).map((x) => x.demand[calm]);
    expect([b + 1, b + 1]).toEqual([a, c]);
    expect(b).toBeGreaterThan(0);
  }
});
it("leaves a map without a fitting city as it was", () => {
  for (const seed of [3, 42]) {
    const { stages } = makeEndless(seed);
    expect(stages).toEqual(makeEndless(seed, 2).stages);
    expect(calmNow(at(seed, 9))).toBeNull();
  }
});
it("plays kept maps with the rules they were kept with", () => {
  for (const version of [1, 2, 3])
    expect(levelOf({ seed: 8919, version })).toEqual(
      makeEndless(8919, version),
    );
  for (const version of [1, 2])
    expect(makeEndless(8919, version).stages[9].calm).toBeUndefined();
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
    const step = openSave(null, storage);
    step.best = { stars: 1, spent: 1 };
    expect(step.select(id, step.state)).toBe(true);
  }
  expect(openSave(null, storage).write(s)).toBe(true);
  const saved = openSave(null, storage);
  expect(saved.status).toBe("loaded");
  return saved.state;
}
it("asks for the same after every reload around the calm week", () => {
  for (const [version, middle] of [
    [2, 3],
    [3, 2],
  ])
    for (const week of [8, 9, 10, 21, 29]) {
      let s = at(8919, week, version);
      const { demand } = s.nodes.find((n) => n.id === "c3");
      if (week < 11) expect(demand).toBe(week === 9 ? middle : 3);
      for (let i = 0; i < 3; i++) s = reload(s);
      expect(s.level).toEqual(makeEndless(8919, version));
      expect(s.nodes.find((n) => n.id === "c3").demand).toBe(demand);
    }
});
it("tells of it one week ahead, during it, and then no more", () => {
  const before = at(8919, 8);
  expect(calmNow(before)).toBeNull();
  before.choosing = true;
  expect(calmText(before, calmNow(before))).toBe(
    "Dubai gelecek hafta daha az paket isteyecek. Sonra eski yoğunluğuna dönecek.",
  );
  const during = at(8919, 9);
  expect(calmText(during, calmNow(during))).toBe(
    "Dubai bu hafta daha az paket istiyor. Gelecek hafta eski yoğunluğuna dönecek.",
  );
  expect(calmDetail(during, calmNow(during))).toBe(
    "Önce 3, bu hafta 2, sonra yine 3 paket.",
  );
  during.choosing = true;
  expect(calmNow(during)).toBeNull();
});
it("only calls a line spare when no city would go short without it", () => {
  let found = 0;
  for (const seed of [8919, 1000, 5, 77]) {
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
