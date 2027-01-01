import { expect, it } from "vitest";
import {
  alternative,
  applyCommand,
  bridgesLeft,
  createState,
  hubsLeft,
  kindOf,
  node,
  offers,
  route,
  shortage,
  tick,
  trialWiden,
  validateCommand,
} from "../../src/game.js";
import { counted, lengthen, makeEndless } from "../../src/endless.js";
import {
  feeder,
  giftBoth,
  giftOpens,
  giftPlan,
  lossCause,
  lossScene,
  lossReason,
  mostUrgent,
  needs,
  shortNow,
  upcoming,
  waiting,
  chain,
  directOrHub,
  hubLine,
  feedFrom,
  feedPlan,
} from "../../src/guide.js";
import { guidance } from "../../src/hints.js";
import { openSave } from "../../src/save.js";
import { clues, known, outline, race } from "../../src/maps.js";
import { rules } from "../../src/config.js";
import { command, turn } from "./maps.js";
import runs from "./endless-runs.json";
const seeds = Array.from({ length: 60 }, (_, i) => 1 + i * 7919);
const build = (s, from, to) =>
  applyCommand(s, { type: "BUILD_EDGE", from, to, path: route(s, from, to) });
function memory() {
  const data = new Map();
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    size: () => [...data.values()].reduce((sum, v) => sum + v.length, 0),
  };
}
function reload(s, storage = memory()) {
  const known = openSave(storage).state.levelId === "endless";
  for (const id of known
    ? []
    : ["short-path", "double-demand", "tight-network", "endless"]) {
    const step = openSave(storage);
    step.best = { stars: 1, spent: 1 };
    expect(step.select(id, step.state)).toBe(true);
  }
  const active = openSave(storage);
  expect(active.state.levelId).toBe("endless");
  expect(active.write(s)).toBe(true);
  const saved = openSave(storage);
  expect(saved.status).toBe("loaded");
  return saved.state;
}
it("rejects a future week before expanding a damaged save", () => {
  const storage = memory(),
    key = "griduza.2.kampanya";
  openSave(storage).write(createState(makeEndless(5)));
  const data = JSON.parse(storage.getItem(key));
  data.levels.endless.state.stage = 50000;
  storage.setItem(key, JSON.stringify(data));
  expect(openSave(storage).status).toBe("broken");
});
it("keeps the run without a usable total and rejects a zero map seed", () => {
  const storage = memory(),
    key = "griduza.2.kampanya";
  expect(openSave(storage).write(createState(makeEndless(5)))).toBe(true);
  const data = JSON.parse(storage.getItem(key)),
    run = data.levels.endless;
  run.best = { stars: 0, spent: 0 };
  storage.setItem(key, JSON.stringify(data));
  const loaded = openSave(storage);
  expect(loaded.stateOf("endless").seed).toBe(5);
  expect(loaded.bestOf("endless")).toBeNull();
  run.state.seed = 0;
  storage.setItem(key, JSON.stringify(data));
  expect(openSave(storage).status).toBe("broken");
});
// A small fixed board: two colours whose straight lines cross.
const board = () =>
  createState({
    ...makeEndless(5),
    size: 12,
    obstacles: [],
    nodes: [
      { id: "p1", type: "P", x: 1, y: 5, kind: 0 },
      { id: "c1", type: "C", x: 10, y: 5, kind: 0, name: "A" },
      { id: "p2", type: "P", x: 5, y: 1, kind: 1 },
      { id: "c2", type: "C", x: 5, y: 10, kind: 1, name: "B" },
    ],
    stages: Array.from({ length: 3 }, () => ({
      rate: { p1: 3, p2: 3 },
      demand: { c1: 3, c2: 1 },
      target: 1,
      min: 1,
    })),
  });

it("builds a valid map from every seed and repeats it exactly", () => {
  for (const seed of seeds) {
    const level = makeEndless(seed);
    expect(makeEndless(seed)).toEqual(level);
    const s = createState(level);
    expect(s.nodes.filter((n) => n.active)).toHaveLength(2);
    for (const stage of level.stages)
      for (const kind of [0, 1]) {
        const sum = (type, values) =>
          level.nodes
            .filter((n) => n.type === type && n.kind === kind)
            .reduce((v, n) => v + values[n.id], 0);
        expect(sum("P", stage.rate)).toBeGreaterThanOrEqual(
          sum("C", stage.demand),
        );
      }
  }
});
it("opens the map in steps and lets one city grow at a time at the end", () => {
  for (const seed of seeds) {
    const { stages, nodes, size } = makeEndless(seed),
      total = ({ demand }) => Object.values(demand).reduce((a, b) => a + b),
      opens = (kind) =>
        nodes
          .filter((n) => n.kind === kind)
          .map((n) =>
            stages.findIndex((a) => (a.demand[n.id] ?? a.rate[n.id]) > 0),
          );
    // One colour first, the second one in the fourth week. Everything is open by 20.
    expect([Math.min(...opens(0)), Math.min(...opens(1))]).toEqual([0, 3]);
    expect(Math.max(...opens(0), ...opens(1))).toBe(19);
    for (let i = 21; i < 30; i++) {
      const delta = total(stages[i]) - total(stages[i - 1]);
      // After week 24 every second week is there to build for the next one.
      expect(delta).toBe(i > 23 && i % 2 ? 0 : 1);
    }
    expect(
      Math.max(...stages.flatMap((a) => Object.values(a.demand))),
    ).toBeLessThan(7);
    // What opens late stands in the outer ring, far from the first buildings.
    const late = nodes.filter((n) => stages[14].demand[n.id] === 0);
    expect(late.length).toBeGreaterThan(1);
    for (const n of late)
      expect(
        Math.max(...[n.x, n.y].map((v) => Math.abs(v - (size - 1) / 2))),
      ).toBeGreaterThanOrEqual(7);
  }
});
it("makes the weeks after the thirtieth from the seed and the number alone", () => {
  for (const seed of seeds.slice(0, 20)) {
    const level = makeEndless(seed),
      base = level.stages[29],
      seen = [];
    for (let week = 30; week < 80; week++) {
      lengthen(level, week);
      const stage = level.stages[week];
      // Straight to this week the map is the same.
      const jump = makeEndless(seed);
      lengthen(jump, week);
      expect(jump.stages[week]).toEqual(stage);
      for (const n of level.nodes) {
        if (n.type !== "C") continue;
        expect(stage.demand[n.id]).toBeGreaterThan(0);
        expect(stage.demand[n.id]).toBeLessThanOrEqual(
          Math.min(7, base.demand[n.id] + 2),
        );
      }
      for (const kind of [0, 1]) {
        const sum = (of) =>
          level.nodes
            .filter((n) => n.kind === kind)
            .reduce((v, n) => v + (of[n.id] ?? 0), 0);
        expect(sum(stage.rate)).toBeGreaterThanOrEqual(sum(stage.demand));
      }
      seen.push(JSON.stringify(stage.demand));
    }
    expect(new Set(seen).size).toBeGreaterThan(20);
    // The list does not grow with the weeks.
    expect(Object.keys(level.stages).length).toBeLessThan(36);
  }
});
it("only joins matching colours, also through a hub", () => {
  const s = board();
  expect(build(s, "p1", "c2").reasonKey).toBe("kind");
  applyCommand(s, { type: "PLACE_HUB", x: 3, y: 3 });
  expect(kindOf(s, node(s, "b1"))).toBeUndefined();
  expect(build(s, "p1", "b1").ok).toBe(true);
  expect(kindOf(s, node(s, "b1"))).toBe(0);
  expect(build(s, "b1", "c2").reasonKey).toBe("kind");
});
it("crosses a line with a bridge until none are left", () => {
  const s = board();
  expect(build(s, "p1", "c1").ok).toBe(true);
  const path = Array.from({ length: 10 }, (_, i) => [5, i + 1]);
  const cross = { type: "BUILD_EDGE", from: "p2", to: "c2", path };
  expect(validateCommand(s, cross)).toMatchObject({ ok: true, bridges: 1 });
  expect(route(s, "p2", "c2")).toEqual(path);
  expect(applyCommand(s, cross).ok).toBe(true);
  expect(bridgesLeft(s)).toBe(0);
  applyCommand(s, { type: "UNDO" });
  s.level = { ...s.level, bridges: 0 };
  expect(validateCommand(s, cross).reasonKey).toBe("blocked");
});
it("ends when a city waits too long and pays weekly otherwise", () => {
  const s = board();
  build(s, "p1", "c1");
  s.speed = 1;
  while (!s.choosing && !s.completed) tick(s);
  expect(s.choosing).toBe(true);
  expect(s.credits + s.spent).toBe(s.grant + s.earned);
  expect(applyCommand(s, { type: "SET_SPEED", speed: 1 }).ok).toBe(false);
  const [gift] = offers(s);
  expect(applyCommand(s, { type: "CHOOSE_GIFT", gift }).ok).toBe(true);
  expect(s.stage).toBe(1);
  while (!s.completed) {
    if (s.choosing)
      applyCommand(s, { type: "CHOOSE_GIFT", gift: offers(s)[0] });
    s.speed = 1;
    tick(s);
  }
  expect(s.lost).toBe("c2");
  expect(node(s, "c2").wait).toBe(rules.patience);
});
it("sells a wider line and extra hubs, and refunds part of them", () => {
  const s = board();
  s.credits = 120;
  build(s, "p1", "c1");
  const [{ id, cost }] = s.edges;
  expect(applyCommand(s, { type: "WIDEN_LINE", id }).cost).toBe(cost);
  expect(s.edges[0]).toMatchObject({ cap: 4, cost: 2 * cost });
  expect(applyCommand(s, { type: "WIDEN_LINE", id }).ok).toBe(false);
  s.speed = 1;
  for (let i = 0; i < 20; i++) tick(s);
  expect(node(s, "c1").unmet).toBe(0);
  s.speed = 0;
  expect(applyCommand(s, { type: "PLACE_HUB", x: 2, y: 2 }).cost).toBe(0);
  expect(hubsLeft(s)).toBe(0);
  expect(applyCommand(s, { type: "PLACE_HUB", x: 2, y: 8 }).cost).toBe(50);
  expect(applyCommand(s, { type: "REMOVE_HUB", id: "b2" }).cost).toBe(-37);
});
it("tries a wider line without touching the game and stops with the week", () => {
  const s = board();
  build(s, "p1", "c1");
  const [{ id }] = s.edges,
    before = structuredClone(s),
    got = (t) => t.cities.find((c) => c.id === "c1").delivered;
  const { ticks, fullSample, now, then } = trialWiden(s, id);
  expect(fullSample).toBe(true);
  expect([ticks, got(now), got(then)]).toEqual([10, 20, 30]);
  expect(s).toEqual(before);
  // A full store must not pass for a factory that can keep up.
  node(s, "p1").rate = 2;
  node(s, "p1").stock = 12;
  const short = trialWiden(s, id);
  expect(got(short.then)).toBe(got(short.now));
  s.stageTicks = rules.weekTicks - 4;
  expect(trialWiden(s, id)).toMatchObject({ ticks: 4, fullSample: false });
  node(s, "c2").wait = rules.patience - 4;
  s.stageTicks = 0;
  expect(trialWiden(s, id)).toMatchObject({ ticks: 2, fullSample: false });
});
it("offers the way without a bridge beside the one that needs it", () => {
  const s = board();
  build(s, "p1", "c1");
  const over = route(s, "p2", "c2"),
    plain = alternative(s, "p2", "c2", over);
  const check = (path) =>
    validateCommand(s, { type: "BUILD_EDGE", from: "p2", to: "c2", path });
  expect(check(over)).toMatchObject({ ok: true, bridges: 1 });
  expect(check(plain).ok).toBe(true);
  expect(check(plain).bridges).toBeUndefined();
  expect(alternative(s, "p2", "c2", plain)).toBeUndefined();
});
it("takes a bridge for a short saving only when it was asked for", () => {
  const s = board();
  build(s, "p1", "c1");
  const paths = s.nodes
    .filter((n) => n.type === "P")
    .flatMap((p) =>
      s.nodes
        .filter((n) => n.type === "C")
        .map((c) => [route(s, p.id, c.id), route(s, p.id, c.id, true)]),
    );
  for (const [usual, asked] of paths)
    expect(asked.length).toBeLessThanOrEqual(usual.length);
});
it("leads a waiting city to a valid source of its colour only", () => {
  const s = board();
  expect(feeder(s, "c2").line).toMatchObject({ from: "p2", to: "c2" });
  s.credits = 0;
  expect(feeder(s, "c2").cost).toBe(18);
  node(s, "p2").active = false;
  expect(feeder(s, "c2")).toBeUndefined();
});
it("saves and restores a run in the middle of a week", () => {
  for (const seed of seeds.slice(0, 12)) {
    const s = createState(makeEndless(seed));
    build(s, "p1", "c1");
    applyCommand(s, { type: "WIDEN_LINE", id: 1 });
    const spot = [];
    for (let x = 0; x < 20 && spot.length < 2; x++)
      if (validateCommand(s, { type: "PLACE_HUB", x, y: 0 }).ok)
        spot.push(x) && applyCommand(s, { type: "PLACE_HUB", x, y: 0 });
    s.speed = 1;
    for (let i = 0; i < 400; i++) {
      if (s.choosing)
        applyCommand(s, { type: "CHOOSE_GIFT", gift: offers(s)[1] });
      s.speed = 1;
      tick(s);
    }
    const { level, undo, speed, ...rest } = reload(s);
    expect(level).toEqual(s.level);
    expect([undo, speed]).toEqual([null, 0]);
    expect(rest).toMatchObject({
      stage: s.stage,
      credits: s.credits,
      total: s.total,
      gifts: s.gifts,
      edges: s.edges,
      nodes: s.nodes,
    });
  }
});
it("points a hub without input to a producer of its own colour", () => {
  const s = board();
  applyCommand(s, { type: "PLACE_HUB", x: 5, y: 7 });
  expect(build(s, "b1", "c2").ok).toBe(true);
  const hint = () => guidance(s, "build", {}, true);
  expect(hint()).toMatchObject({ next: "p2" });
  expect(hint().text).toContain("Mor");
  expect(guidance(s, "build", {}, false).next).toBe(null);
  // Closed and fully used producers are not offered, and nothing takes their place.
  const purple = node(s, "p2");
  purple.active = false;
  expect(hint().next).toBeUndefined();
  purple.active = true;
  s.edges.push({ from: "p2", to: "x" }, { from: "p2", to: "y" });
  expect(hint().next).toBeUndefined();
  s.edges.splice(-2);
  expect(build(s, "p2", "b1")).toMatchObject({ ok: true, cost: 12 });
});
it("offers a missing city only a source of its colour", () => {
  const s = board();
  expect(build(s, "p1", "c1").ok).toBe(true);
  expect(guidance(s, "build", {}, true)).toMatchObject({
    title: "B paket bekliyor",
    next: "p2",
  });
  node(s, "p2").active = false;
  expect(guidance(s, "build", {}, true).next).toBeUndefined();
});
it("explains a loss only from the lost city's own network", () => {
  const s = createState(makeEndless(9)),
    all = s.level.stages[15];
  s.stage = 15;
  for (const n of s.nodes) {
    n.rate = (n.type === "P" && all.rate[n.id]) || 0;
    n.demand = all.demand[n.id] ?? 0;
    n.active = n.type === "H" || n.rate > 0 || n.demand > 0;
  }
  s.credits = 500;
  const line = (from, to) =>
    applyCommand(s, { type: "BUILD_EDGE", from, to, path: route(s, from, to) });
  // Tokyo's yellow line is full. Pekin belongs to another, purple network.
  expect(line("p1", "c1").ok && line("p2", "c10").ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 12; i++) tick(s);
  s.lost = "c10";
  expect(shortage(s).cause.id).toBe("c1");
  expect(lossReason(s)).toContain("Pekin");
  expect(lossReason(s)).not.toContain("Gelen hatlar");
  expect(lossReason(s)).not.toContain("Tokyo");
  s.lost = "c1";
  expect(lossReason(s)).toContain("Gelen hatlar her tur en fazla");
  // The picture tells the same: the full line, less than was asked for, a way out.
  const seen = lossScene(s);
  expect(seen).toMatchObject({ kind: "line", nodes: ["c1"] });
  expect(seen.gives).toBeLessThan(seen.needs);
  expect(seen.helps.length).toBeGreaterThan(0);
  expect(lossReason(s).match(/Bir dahaki sefere/g)).toHaveLength(1);
  // With a line deleted, its cubes are unknown, so no sum is claimed.
  s.speed = 0;
  line("p1", "c3");
  applyCommand(s, { type: "DELETE_EDGE", id: s.edges[1].id });
  expect(lossReason(s)).not.toContain("paket geldi");
  s.lost = "c10";
  expect(lossReason(s)).toContain("bir fabrikaya bağlı değildi");
  expect(lossScene(s)).toMatchObject({
    kind: "none",
    nodes: ["c10"],
    gives: 0,
  });
  s.lost = "c1";
  s.history = [];
  expect(lossReason(s)).not.toContain("son 0 turda");
});
it("advises a second line only while a source for it is free", () => {
  const s = board();
  expect(build(s, "p1", "c1").ok).toBe(true);
  expect(build(s, "p2", "c2").ok).toBe(true);
  s.speed = 1;
  for (let i = 0; i < 60; i++) tick(s);
  // The only yellow factory feeds A already.
  const { title, text } = guidance(s, "build", {}, true);
  expect(title).toBe("A az paket alıyor · 2/3");
  expect(text).toBe("Hat dolu. Hattı genişlet.");
});
it("keeps saving after the tenth hub", () => {
  const s = createState(makeEndless(1));
  s.tick = 1;
  s.earned += 2000;
  s.credits += 2000;
  for (let x = 0; x < s.level.size; x++)
    for (let y = 0; y < s.level.size; y++)
      if (s.nodes.filter((n) => n.built).length < 11)
        applyCommand(s, { type: "PLACE_HUB", x, y });
  expect(s.nodes.at(-1).id).toBe("b11");
  expect(reload(s).nodes.filter((n) => n.built)).toHaveLength(11);
});
it("keeps partial deliveries visible when a city needs one package", () => {
  const s = board();
  build(s, "p1", "c1");
  build(s, "p2", "c2");
  const city = node(s, "c1");
  city.demand = 1;
  city.wait = 40;
  s.edited = false;
  s.history = [1, 0, 1, 0, 1].map((flow) => ({
    flows: { [s.edges[0].id]: flow },
  }));
  expect(mostUrgent(s)).toMatchObject({ id: "c1", gives: 0.6 });
  expect(guidance(s, "build", {}, true).title).toContain(
    "az paket alıyor · 0,6/1",
  );
});
it("puts the nearest loss first and tells too little from nothing", () => {
  const s = board();
  expect(build(s, "p1", "c1").ok).toBe(true);
  s.speed = 1;
  const run = (n) => {
    for (let i = 0; i < n; i++) tick(s);
  };
  run(60);
  // A gets two of three, B nothing at all, so B runs out twice as fast.
  expect(waiting(s)).toMatchObject([
    { id: "c2", gives: 0, critical: true },
    { id: "c1", gives: 2, critical: false },
  ]);
  expect(guidance(s, "build", {}, true)).toMatchObject({
    title: "B paket bekliyor",
    look: "c2",
  });
  // The wait counts, not only the pace. The hint and its reason move together.
  node(s, "c1").wait = 390;
  expect(mostUrgent(s).id).toBe("c1");
  expect(guidance(s, "build", {}, true)).toMatchObject({
    title: "A az paket alıyor · 2/3",
    look: "c1",
  });
  expect(shortNow(s).cause.id).toBe("c1");
  // A player who draws a line is not interrupted.
  const source = node(s, "p2");
  expect(guidance(s, "build", { source }, true).title).toContain("seçildi");
  // Linked again, B leaves the list by itself while it still has turns to win back.
  node(s, "c1").wait = 0;
  expect(build(s, "p2", "c2").ok).toBe(true);
  expect(mostUrgent(s)).toBeUndefined();
  s.speed = 1;
  run(8);
  expect(node(s, "c2").wait).toBeGreaterThan(20);
  expect(waiting(s).map((c) => c.id)).not.toContain("c2");
});
// A plain player: the cheapest line for every short city, the first gift each week.
function weeks(seed, count, over) {
  const s = createState({ ...makeEndless(seed), ...over });
  for (let week = 1; ; week++) {
    for (let i = 0; i < 4; i++) {
      const city = s.nodes.find(
          (n) =>
            n.type === "C" &&
            n.active &&
            s.edges
              .filter((e) => e.to === n.id)
              .reduce((sum, e) => sum + e.cap, 0) < n.demand,
        ),
        best = city && feeder(s, city.id);
      if (!best || !applyCommand(s, best.line).ok) break;
    }
    s.speed = 1;
    while (!s.choosing && !s.completed) tick(s);
    if (week === count) return s;
    applyCommand(s, { type: "CHOOSE_GIFT", gift: offers(s)[0] });
  }
}
const bare = { bridges: 0, hubs: 0 };
it("offers credits always and one right only where the network can use it", () => {
  const all = { credits: 0, bridge: 0, hub: 0 };
  for (const [seed, week] of [
    [1, 1],
    [8, 1],
    [21, 6],
    [31, 4],
    [53, 4],
    [1, 3],
  ]) {
    const s = weeks(seed, week, bare),
      list = offers(s);
    expect(list.at(-1)).toBe("credits");
    expect(list.length).toBeLessThan(3);
    for (const gift of list) all[gift]++;
    if (list[0] === "hub")
      expect(
        s.nodes.some(
          (n) =>
            n.type === "P" &&
            s.edges.filter((e) => e.from === n.id).length === 1,
        ),
      ).toBe(true);
    // A right that is still there is not given once more.
    s.gifts = { hub: 1, bridge: 1 };
    expect(offers(s)).toEqual(["credits"]);
  }
  expect(Math.min(...Object.values(all))).toBeGreaterThan(0);
});
it("weighs a bridge for a growing city and leaves the week untouched", () => {
  const s = weeks(53, 4, bare),
    before = JSON.stringify(s),
    main = upcoming(s);
  expect(offers(s)).toEqual(["bridge", "credits"]);
  expect(main.id).toBe("c4");
  const plan = giftPlan(s, "bridge", main.id);
  expect(plan.step).toMatchObject({ from: "p2", to: "c4", cost: 24 });
  expect(plan.bridges).toHaveLength(1);
  expect(plan.text).toContain("24 kredi. Bu hak olmadan 40 kredi.");
  expect(JSON.stringify(s)).toBe(before);
  // The same line is really there once the gift is taken.
  applyCommand(s, { type: "CHOOSE_GIFT", gift: "bridge" });
  const { cost, ...line } = plan.step;
  expect(applyCommand(s, line)).toMatchObject({ ok: true, cost });
  expect(bridgesLeft(s)).toBe(0);
});
it("counts one right for one of two cities only", () => {
  const s = weeks(31, 4, bare),
    before = JSON.stringify(s),
    look = (first, id) =>
      giftBoth(
        s,
        "bridge",
        { id: first, plan: giftPlan(s, "bridge", first) },
        id,
      );
  const [a, b] = needs(s),
    price = (id) => giftPlan(s, "bridge", id).step.cost;
  // Both lines are really laid on one copy, one after the other.
  for (const [one, other] of [
    [a, b],
    [b, a],
  ])
    expect(look(one, other)).toMatchObject({ ok: true, cost: price(other) });
  expect(JSON.stringify(s)).toBe(before);
  // With credits for one line the other one is left behind, and it says by how much.
  s.credits = price(a) + price(b) - 5;
  expect(look(a, b)).toMatchObject({
    ok: false,
    text: expect.stringContaining("5 kredi daha gerekiyor."),
  });
  expect(giftOpens(s, "hub", needs(s))).toEqual([]);
  expect(giftOpens(s, "credits", needs(s)).toSorted()).toEqual(
    [a, b].toSorted(),
  );
});
it("tells when credits do not solve the next week", () => {
  const s = weeks(31, 4),
    { id } = upcoming(s),
    gain = rules.gifts.credits,
    { cost } = giftPlan(s, "credits", id).step,
    text = (credits) => giftPlan({ ...s, credits }, "credits", id).text;
  expect(text(168)).toContain("Kredin zaten yetiyor");
  expect(text(cost - 20)).toContain(
    "Şimdi yetmiyor, ödülle " + (gain - 20) + " kredin kalır.",
  );
  expect(text(cost - gain - 1)).toContain(
    "Ödülle bile 1 kredi daha gerekiyor.",
  );
});
it("measures a free hub with both lines, never on a taken cell", () => {
  const s = weeks(1, 1, bare),
    { id } = upcoming(s),
    free = (x, y) => giftPlan(s, "hub", id, [x, y]),
    cells = Array.from({ length: 24 * 24 }, (_, i) => [i % 24, (i / 24) | 0]),
    [x, y] = cells.find((p) => free(...p).hub?.path),
    { hub, text, left } = free(x, y);
  expect(offers(s)).toEqual(["hub", "credits"]);
  expect(giftPlan(s, "hub", id).text).toContain("boş bir kareye dokun");
  expect(hub.city).toBe(id);
  const price = (path) => 2 * (path.length - 1);
  expect(text).toContain(
    "Merkez ücretsiz. Giriş " +
      price(hub.entry) +
      ", çıkış " +
      price(hub.path) +
      " kredi.",
  );
  expect(left).toBe(s.credits - price(hub.entry) - price(hub.path));
  // The cell of a building that opens much later is taken as well.
  const late = s.nodes.find((n) => n.id === "c9");
  expect(free(late.x, late.y).refused).toBe(true);
});
// An ordinary run: the cheapest line for every short city, then a wider one, and the
// first gift. The city that has just grown still waits for its answer.
const played = (seed, weeks) => {
  const s = createState(makeEndless(seed)),
    room = (n) =>
      s.edges.reduce((sum, e) => sum + (e.to === n.id ? e.cap : 0), 0);
  for (let week = 1; week < weeks; week++) {
    for (let i = 0; i < 6; i++) {
      const city = s.nodes.find(
          (n) => n.type === "C" && n.active && room(n) < n.demand,
        ),
        best = city && feeder(s, city.id);
      if (best && applyCommand(s, best.line).ok) continue;
      const e = city && s.edges.find((e) => e.to === city.id && !e.wide);
      if (!e || !applyCommand(s, { type: "WIDEN_LINE", id: e.id }).ok) break;
    }
    s.speed = 1;
    while (!s.choosing && !s.completed) tick(s);
    applyCommand(s, { type: "CHOOSE_GIFT", gift: offers(s)[0] });
  }
  s.speed = 1;
  for (let i = 0; i < 20; i++) tick(s);
  return s;
};
it("plans one or two lines into a busy city and pays what it showed", () => {
  const s = played(2, 9),
    city = s.nodes.find((n) => n.id === "c2"),
    [wide] = s.edges.filter((e) => e.to === "c2"),
    before = structuredClone(s),
    from = feedFrom(s, city),
    one = feedPlan(s, city, [{ from }]),
    of = (t) => t.cities.find((c) => c.id === "c2").delivered;
  // One wide line brings four, the city asks for five.
  expect([city.demand, wide.cap, city.unmet]).toEqual([5, 4, 1]);
  expect([of(one.now), of(one.then)]).toEqual([40, 50]);
  // A cell of the way can be left free, and the price follows.
  const cell = one.steps[0].path[3],
    led = feedPlan(s, city, [{ from, cell, free: true }]);
  expect(led.steps[0].path.map(String)).not.toContain(String(cell));
  expect(led.total).toBe(2 * (led.steps[0].path.length - 1));
  // Every source that cannot help says why.
  const why = (id) => feedPlan(s, city, [{ from: id }]).why;
  expect(why(wide.from)).toMatch(/zaten paket gönderiyor|ikisi de dolu/);
  expect(why("p2")).toMatch(/başka renkte/);
  expect(feedFrom(s, city, [{ from: "p2" }])).toBeUndefined();
  expect(s).toEqual(before);
  // Without a line both are laid on one copy, and paying one by one costs the same.
  applyCommand(s, { type: "DELETE_EDGE", id: wide.id });
  const first = feedFrom(s, city),
    both = feedPlan(s, city, [
      { from: first },
      { from: feedFrom(s, city, [{ from: first }]) },
    ]);
  expect(new Set(both.steps.map((l) => l.from)).size).toBe(2);
  const { credits } = s;
  for (const { from, to, path } of both.steps)
    expect(applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok).toBe(
      true,
    );
  expect(s.credits).toBe(credits - both.total);
  // What stays when only the first is built is told on its own.
  expect(of(both.alone)).toBeLessThan(of(both.then));
  // Two lines come in, so there is no third.
  expect(feedFrom(s, city)).toBeUndefined();
});
it("follows a city back to its factory over a hub", () => {
  const s = played(5, 6),
    { id, from, to } = s.edges.find((e) => e.to === "c2") ?? s.edges[0];
  expect(chain(s, to).map((e) => e.id)).toEqual([id]);
  const [x, y] = s.edges.find((e) => e.id === id).path.at(-2);
  applyCommand(s, { type: "DELETE_EDGE", id });
  applyCommand(s, { type: "PLACE_HUB", x, y });
  const hub = s.nodes.at(-1).id;
  for (const [a, b] of [
    [from, hub],
    [hub, to],
  ])
    applyCommand(s, {
      type: "BUILD_EDGE",
      from: a,
      to: b,
      path: route(s, a, b),
    });
  expect(chain(s, to).map((e) => e.from)).toEqual([hub, from]);
});

// A save that has the endless map open.
function endlessSave(seed, version) {
  const storage = memory();
  for (const id of ["short-path", "double-demand", "tight-network"]) {
    const step = openSave(storage);
    step.best = { stars: 1, spent: 1 };
    expect(step.select(id, step.state)).toBe(true);
  }
  const step = openSave(storage);
  expect(step.select("endless", step.state, false, { seed, version })).toBe(
    true,
  );
  return storage;
}
it("keeps one map beside the game and starts it from nothing", () => {
  const storage = endlessSave(3, 1),
    save = openSave(storage),
    s = save.state;
  expect([s.seed, s.levelVersion, s.tick]).toEqual([3, 1, 0]);
  build(s, "p1", "c1");
  s.speed = 1;
  for (let i = 0; i < 40; i++) tick(s);
  s.speed = 0;
  expect(save.keepMap({ seed: 5, version: 1 }, s)).toBe(true);
  const again = openSave(storage);
  expect(again.keep).toEqual({ seed: 5, version: 1 });
  expect(again.state.total).toBe(s.total);
  expect(again.last).toBeUndefined();
  // The finished run is known by its map, its week and its cubes.
  again.file({ ...again.state, stage: 4, total: 77 });
  expect(again.write(again.state)).toBe(true);
  const next = openSave(storage);
  expect(next.last).toMatchObject({ seed: 3, version: 1, week: 5, total: 77 });
  // The picked map takes the place of the game, with its own rules.
  expect(next.select("endless", next.state, false, next.keep)).toBe(true);
  const fresh = openSave(storage);
  expect(fresh.state.level).toEqual(makeEndless(5));
  expect(fresh.state).toEqual(createState(makeEndless(5)));
  expect([fresh.keep.seed, fresh.last.total]).toEqual([5, 77]);
});
it("keeps the running game when the new map cannot be stored", () => {
  const storage = endlessSave(3, 1),
    save = openSave(storage),
    { setItem } = storage;
  build(save.state, "p1", "c1");
  let left = 2;
  storage.setItem = (...a) => {
    if (left-- <= 0) throw Error("full");
    setItem(...a);
  };
  expect(
    save.select("endless", save.state, false, { seed: 8, version: 1 }),
  ).toBe(false);
  expect(save.stateOf("endless")).toBe(save.state);
  storage.setItem = setItem;
  const { state } = openSave(storage);
  expect([state.seed, state.edges.length]).toEqual([3, 1]);
});
it("plays on when the kept map or the last run does not read", () => {
  for (const bad of [
    { keep: { seed: 0, version: 1 } },
    { keep: { seed: 2147483647, version: 1 } },
    { keep: { seed: 4, version: 4 } },
    { keep: "x", last: 5 },
    { last: { seed: 4, version: 1, week: 31, total: 5 } },
    { last: { seed: 4, version: 1, week: 3, total: -5 } },
  ]) {
    const storage = endlessSave(3, 1),
      data = JSON.parse(storage.getItem("griduza.2.kampanya"));
    Object.assign(data.levels.endless, bad);
    storage.setItem("griduza.2.kampanya", JSON.stringify(data));
    const save = openSave(storage);
    expect([save.status, save.state.seed]).toEqual(["loaded", 3]);
    expect([save.keep, save.last]).toEqual([undefined, undefined]);
  }
});
it("shows every known map once and nothing that has not opened yet", () => {
  const run = createState(makeEndless(3)),
    map = { seed: 3, version: 1 },
    last = { seed: 4, version: 1, week: 6, total: 9 };
  expect(known(run, last, map).map((m) => [m.kind, m.kept])).toEqual([
    ["run", true],
    ["last", false],
  ]);
  expect(known(null, last, last)).toHaveLength(1);
  const dots = (item) => outline(item).match(/fill="#fff" d="([^"]*)"/)[1];
  expect(dots({ map }).split("M")).toHaveLength(2);
  expect(dots({ map, week: 5 }).split("M").length).toBeGreaterThan(2);
  for (const seed of seeds) expect(clues({ seed, version: 1 })).toHaveLength(2);
});
it("keeps one total for every finished week and never invents one", () => {
  const s = weeks(5, 4);
  expect(s.weeks).toHaveLength(4);
  expect(s.weeks.at(-1)).toBe(s.total);
  expect(reload(s).weeks).toEqual(s.weeks);
  // In the middle of the next week nothing is added.
  applyCommand(s, { type: "CHOOSE_GIFT", gift: offers(s)[0] });
  s.speed = 1;
  for (let i = 0; i < 40; i++) tick(s);
  expect(s.weeks).toHaveLength(4);
  // A game from before the list, or with a wrong one, goes on without it.
  for (const list of [undefined, [1], [9, 5, 6, 7], [1, 2, 3, "4"]]) {
    const old = reload({ ...s, weeks: list });
    expect([old.total, old.weeks]).toEqual([s.total, undefined]);
    old.speed = 1;
    while (!old.choosing && !old.completed) tick(old);
    expect(old.weeks).toBeUndefined();
  }
  // A new game on the same map begins an own list.
  const { level } = s;
  applyCommand(s, { type: "RESET_LEVEL" });
  expect([s.weeks, s.level]).toEqual([[], level]);
});
it("restores the thirty-week finish when restarting an extended map", () => {
  const s = createState(makeEndless(25));
  lengthen(s.level, 60);
  applyCommand(s, { type: "RESET_LEVEL" });
  expect(s.level.stages).toHaveLength(30);
  expect(s.level).toEqual(makeEndless(25));
});
it("counts all thirty weeks at the end and none after a loss", () => {
  const s = createState(makeEndless(5));
  Object.assign(s, { stage: 29, stageTicks: 149, speed: 1, total: 400 });
  s.weeks = Array.from({ length: 29 }, (_, i) => i * 10);
  const lost = structuredClone(s);
  lost.nodes.find((n) => n.id === "c1").wait = rules.patience - 1;
  for (const n of lost.nodes) n.demand = n.id === "c1" ? 1 : 0;
  tick(s);
  tick(lost);
  expect([s.completed, s.lost, s.weeks.length, s.choosing]).toEqual([
    true,
    null,
    30,
    false,
  ]);
  expect([lost.lost, lost.weeks.length]).toEqual(["c1", 29]);
});
it("goes on after the thirtieth week with everything in place", () => {
  const s = createState(makeEndless(5));
  build(s, "p1", "c1");
  Object.assign(s, { stage: 29, speed: 1, total: 4000 });
  s.weeks = Array.from({ length: 29 }, (_, i) => i * 10);
  expect(applyCommand(s, { type: "GO_ON" }).ok).toBe(false);
  for (const n of s.nodes) n.demand = n.id === "c1" ? 1 : 0;
  node(s, "c1").wait = 30;
  s.stageTicks = 149;
  tick(s);
  const thirty = s.total,
    { credits, edges } = s;
  expect([s.completed, s.weeks.length, s.choosing]).toEqual([true, 30, false]);
  expect(counted(s)).toEqual({ week: 30, total: thirty });
  // The week is paid once, and the gift comes like after any other week.
  expect(applyCommand(s, { type: "GO_ON" })).toEqual({ ok: true, cost: 0 });
  expect(applyCommand(s, { type: "GO_ON" }).ok).toBe(false);
  expect([s.completed, s.choosing]).toEqual([false, true]);
  const income = s.credits - credits;
  expect(income).toBeGreaterThan(0);
  expect(s.edges).toBe(edges);
  applyCommand(s, { type: "CHOOSE_GIFT", gift: "credits" });
  expect(s.stage).toBe(30);
  expect(s.credits).toBe(credits + income + rules.gifts.credits);
  expect(node(s, "c1").wait).toBeLessThan(31);
  // Later weeks add to the whole, never to the thirty that count.
  for (const n of s.nodes) n.demand = n.id === "c1" ? 1 : 0;
  s.speed = 1;
  while (!s.choosing && !s.completed) tick(s);
  expect(s.weeks).toHaveLength(30);
  expect(s.total).toBeGreaterThan(thirty);
  expect(counted(s)).toEqual({ week: 30, total: thirty });
});
// Whole games on a coast, a plain and a mountain map, played with the player's commands.
it.each(runs)(
  "keeps $name alive to its week and the same after every reload",
  ({ seed, week, steps }) => {
    const go = (stops) => {
      let s = createState(makeEndless(seed));
      const left = [...steps],
        storage = memory();
      // The last step is the last order. What stands then carries the week to its end.
      while (s.stage + 1 < week || (!s.choosing && !s.completed)) {
        while (left[0]?.[0] <= s.tick) {
          const step = left.shift(),
            { ok, error } = applyCommand(s, command(s, step));
          if (!ok) throw new Error(step.join(" ") + ": " + error);
        }
        if (s.tick >= stops[0]) {
          stops.shift();
          s = reload(s, storage);
        }
        s.speed = 1;
        const before = s.tick;
        turn(s);
        if (s.tick === before) break;
      }
      return { ...s, undo: null, speed: 0 };
    };
    const whole = go([]);
    expect([whole.lost, whole.stage + 1]).toEqual([null, week]);
    // In the middle of a week, at its end, around the thirtieth week, late and past the
    // ninetieth.
    expect(go([1000, 1350, 4400, 4501, 5925, 13600])).toEqual(whole);
    const saved = memory();
    reload(whole, saved);
    expect(saved.size()).toBeLessThan(100_000);
  },
  30_000,
);
it("does not go on after a loss", () => {
  const s = createState(makeEndless(5));
  Object.assign(s, { stage: 29, completed: true, lost: "c1" });
  expect(applyCommand(s, { type: "GO_ON" }).ok).toBe(false);
});
it("races only the same map, the same rules and the same finished weeks", () => {
  const s = { seed: 5, levelVersion: 1, weeks: [40, 90, 150] },
    last = {
      seed: 5,
      version: 1,
      week: 5,
      total: 260,
      weeks: [40, 96, 132, 200],
    };
  expect(race(s, last)).toEqual({
    week: 3,
    now: 150,
    was: 132,
    gaps: [0, -6, 18],
  });
  expect(race(s, { ...last, seed: 6 })).toBeUndefined();
  expect(race(s, { ...last, version: 2 })).toBeUndefined();
  expect(race(s, { ...last, weeks: undefined })).toBeUndefined();
  expect(race({ ...s, weeks: undefined }, last)).toBeUndefined();
  expect(race({ ...s, weeks: [] }, last)).toBeUndefined();
  expect(race(s, undefined)).toBeUndefined();
  // It ended in the third week, so later weeks have nothing to stand beside.
  const short = { ...last, week: 3, weeks: [40, 96] };
  expect(race(s, short)).toEqual({ passed: 3 });
  expect(race({ ...s, weeks: [1, 2, 3, 4] }, short)).toBeUndefined();
});
it("tries a week again up to the turn of the loss and stops at its end", () => {
  const s = createState(makeEndless(5));
  build(s, "p1", "c1");
  s.speed = 1;
  while (!s.choosing) tick(s);
  const start = structuredClone(s),
    play = (run, more) => {
      applyCommand(run, { type: "CHOOSE_GIFT", gift: "credits" });
      node(run, "c2").wait = 380;
      if (more) build(run, "p1", "c2");
      run.speed = 1;
      while (!run.completed && !run.choosing) tick(run);
      return run;
    };
  const lost = play(s);
  expect([lost.lost, lost.stageTicks]).toEqual(["c2", 10]);
  expect(lost.got.c2).toBe(0);
  const trial = { at: lost.stageTicks, id: lost.lost },
    same = play({ ...structuredClone(start), trial: { ...trial } });
  expect([same.lost, same.stageTicks]).toEqual(["c2", 10]);
  expect(same.trial.got).toEqual(lost.got);
  // The other decision holds for the week, which then pays nothing and leads nowhere.
  const saved = play({ ...structuredClone(start), trial: { ...trial } }, true);
  expect([saved.lost, saved.stageTicks, saved.stage]).toEqual([null, 150, 1]);
  expect([saved.completed, saved.choosing]).toEqual([true, false]);
  expect(saved.earned).toBe(start.earned + rules.gifts.credits);
  expect(saved.trial.got.c2).toBeGreaterThan(0);
  expect(saved.trial.wait).toBeLessThan(380);
});
it("stores only the finished game while a week is tried again", () => {
  const storage = endlessSave(3, 1),
    save = openSave(storage),
    s = save.state,
    read = () => {
      const data = JSON.parse(storage.getItem("griduza.2.kampanya"));
      return JSON.stringify({ ...data, savedAt: 0 });
    };
  node(s, "c1").wait = rules.patience - 1;
  s.speed = 1;
  while (!s.completed) tick(s);
  save.best = { stars: 0, spent: 0, total: s.total, week: 1 };
  save.file(s);
  save.write(s);
  const real = { ...s },
    before = read();
  expect(before).not.toContain('"got"');
  save.hold(real, s);
  Object.assign(s, createState(s.level), { total: 900, trial: { at: 1 } });
  save.settings.sound = true;
  expect(save.write(s) && save.write()).toBe(true);
  expect(read()).toBe(before);
  // Even keeping the map from there changes nothing else.
  expect(save.keepMap({ seed: 3, version: 1 }, s)).toBe(true);
  expect(openSave(storage).state).toMatchObject({
    completed: true,
    lost: "c1",
    total: real.total,
  });
  expect(save.keepMap(undefined, s)).toBe(true);
  Object.assign(s, real);
  save.hold(null, s);
  expect(save.write(s)).toBe(true);
  expect(read()).toBe(before);
});
it("names one cause for a lost trial and sells no wider line as a way out", () => {
  const s = createState(makeEndless(5));
  s.lost = "c1";
  expect(lossCause(s)).toContain("bir fabrikaya bağlı değildi");
  expect(build(s, "p1", "c1").ok).toBe(true);
  const city = node(s, "c1");
  Object.assign(city, { demand: 3, unmet: 1 });
  Object.assign(node(s, "p1"), { rate: 4 });
  s.edges[0].flow = 2;
  expect(lossCause(s)).toBe("Tokyo için gelen hatlar yetmedi.");
  Object.assign(s.edges[0], { cap: 4, wide: true });
  node(s, "p1").rate = 2;
  expect(lossCause(s)).toBe(
    "Fabrika 1 üretimi yetmedi. Tokyo için başka bir fabrika gerekiyordu.",
  );
  expect(lossCause(s)).not.toMatch(/genişlet|yükselt/i);
});
it("ends a trial of the very last week like any other", () => {
  const s = createState(makeEndless(5));
  Object.assign(s, { stage: 29, stageTicks: 149, speed: 1 });
  s.trial = { at: 60, id: "c1" };
  for (const n of s.nodes) n.demand = 0;
  tick(s);
  expect([s.completed, s.lost, s.choosing]).toEqual([true, null, false]);
});
it("counts a bought hub, and never hides that a plain line is cheaper", () => {
  let compared = 0;
  for (const seed of seeds.slice(0, 12)) {
    const s = createState(makeEndless(seed)),
      city = s.nodes.find((n) => n.active && n.type === "C"),
      maker = s.nodes.find(
        (n) => n.active && n.type === "P" && kindOf(s, n) === kindOf(s, city),
      );
    s.credits = 300;
    // The free hubs are spent on bare cells first.
    const bare = [];
    for (let x = 0; x < s.level.size; x++)
      for (let y = 0; y < s.level.size; y++)
        if (validateCommand(s, { type: "PLACE_HUB", x, y }).ok)
          bare.push([x, y]);
    while (hubsLeft(s) > 0) {
      const [x, y] = bare.pop();
      applyCommand(s, { type: "PLACE_HUB", x, y });
    }
    const cell = bare[bare.length >> 1],
      line = hubLine(s, cell, city.id, maker.id),
      before = structuredClone(s);
    if (!line) continue;
    compared++;
    const [direct, over] = directOrHub(s, cell, line).ways;
    expect(s).toEqual(before);
    expect(over.parts).toEqual([
      rules.hubPrice,
      line.entry.cost,
      line.exit.cost,
    ]);
    expect(direct.cost).toBeLessThan(over.cost);
  }
  expect(compared).toBeGreaterThan(6);
});
