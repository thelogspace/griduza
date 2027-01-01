import { expect, it } from "vitest";
import {
  advance,
  applyCommand,
  createState,
  fair,
  route,
  starsFor,
  tick,
} from "../../src/game.js";
import { changeFeed, cutPlans, nextFeeds, pairPlan } from "../../src/guide.js";
import { firstTry, gain, mastery, tries } from "../../src/review.js";
import { completesCampaign, keyTo, levels } from "../../src/levels.js";
import { openSave } from "../../src/save.js";
import { useOldMaps } from "../fixtures/oldmaps.js";
useOldMaps(levels);
const key = "griduza.2.kampanya";
function memory() {
  const data = new Map();
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    removeItem: (k) => data.delete(k),
  };
}
function connect(s, from, to) {
  const path = route(s, from, to);
  expect(applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok).toBe(true);
}
function finishIntro(storage) {
  const save = openSave(storage);
  connect(save.state, "p", "h");
  save.best = { stars: 3, spent: 34 };
  expect(save.write(save.state)).toBe(true);
  return save;
}
it("opens levels one by one", () => {
  const storage = memory(),
    save = openSave(storage);
  expect(levels.map((l) => save.unlocked(l.id))).toEqual([
    true,
    ...Array(levels.length - 1).fill(false),
  ]);
  expect(save.select("short-path", save.state)).toBe(false);
  expect(save.select("missing", save.state)).toBe(false);
  save.best = { stars: 1, spent: 70 };
  expect(save.unlocked("short-path")).toBe(true);
  expect(save.unlocked("double-demand")).toBe(false);
});
it("lets the way fork after level 3 and as soon as level 11 is open", () => {
  const storage = memory(),
    best = { stars: 1, spent: 90 },
    open = (save) =>
      [...levels.map((l) => l.id), "endless"]
        .filter(save.unlocked)
        .map((id) => levels.findIndex((l) => l.id === id) + 1),
    // Only a won level is written down, the others are looked at from a new page.
    after = (...won) => {
      const save = openSave(storage),
        raw = JSON.parse(storage.getItem(key));
      raw.levels = Object.fromEntries(
        [1, ...won].map((n) => [levels[n - 1].id, { state: null, best }]),
      );
      storage.setItem(key, JSON.stringify(raw));
      expect(save.status).not.toBe("broken");
      return openSave(storage);
    };
  const first = openSave(storage);
  first.write(first.state);
  expect(open(after())).toEqual([1, 2]);
  expect(open(after(2))).toEqual([1, 2, 3]);
  // Level 3 opens 4, 9 and the endless mode, and nothing between them.
  expect(open(after(2, 3))).toEqual([1, 2, 3, 4, 9, 0]);
  expect(open(after(2, 3, 9))).toEqual([1, 2, 3, 4, 9, 10, 0]);
  expect(open(after(2, 3, 9, 10))).toEqual([1, 2, 3, 4, 9, 10, 11, 17, 0]);
  // Whoever finished 11 or 16 before keeps the third region.
  expect(open(after(2, 3, 11))).toEqual([1, 2, 3, 4, 9, 11, 12, 17, 0]);
  expect(after(2, 3, 16).unlocked("first-ferry")).toBe(true);
  // 19 opens nothing but 20.
  expect(after(2, 3, 9, 10, 17, 18, 19).unlocked("two-metros")).toBe(false);
  // The skipped levels have no record, and one of them can be the last.
  const skipped = after(2, 3, 9);
  expect(skipped.bestOf("far-point")).toBe(null);
  const all = levels.map((_, i) => i + 1).slice(1);
  expect(
    completesCampaign("far-point", after(...all.filter((n) => n !== 5))),
  ).toBe(true);
  expect(
    completesCampaign("grand-network", after(...all.filter((n) => n !== 5))),
  ).toBe(false);
  expect(keyTo("harvest")).toBe("3. bölümü bitir");
  expect(keyTo("first-ferry")).toBe("11. bölüm açılınca");
  expect(keyTo("two-metros")).toBe("24. bölümü bitir");
});
it("does not open a region for a level that was lost", () => {
  const storage = memory(),
    save = finishIntro(storage);
  save.select("short-path", save.state);
  const second = openSave(storage);
  second.best = { stars: 1, spent: 90 };
  second.select("double-demand", second.state);
  const third = openSave(storage);
  for (let i = 0; i < 300; i++) {
    third.state.speed = 1;
    tick(third.state);
  }
  third.write(third.state);
  expect(openSave(storage).unlocked("harvest")).toBe(false);
  expect(openSave(storage).select("harvest", third.state)).toBe(false);
});
it("opens every level for a try and locks them again without a star", () => {
  const storage = memory();
  const save = openSave(storage);
  expect(save.openAll()).toBe(true);
  expect(levels.every((l) => save.unlocked(l.id))).toBe(true);
  expect(save.select("grand-network", save.state)).toBe(true);
  const last = openSave(storage);
  expect([last.state.levelId, last.unlocked("ford")]).toEqual([
    "grand-network",
    true,
  ]);
  expect(levels.some((l) => last.bestOf(l.id))).toBe(false);
  expect(last.openAll()).toBe(false);
  // The game that is open stays, the way to the others is closed again.
  const locked = openSave(storage);
  expect([locked.state.levelId, locked.unlocked("ford")]).toEqual([
    "grand-network",
    false,
  ]);
});
it("keeps every level's network and record apart", () => {
  const storage = memory();
  const intro = finishIntro(storage);
  expect(intro.select("short-path", intro.state)).toBe(true);
  // The page can still fire a late save while it unloads.
  expect(intro.write(intro.state)).toBe(true);
  const second = openSave(storage);
  expect(second.state.levelId).toBe("short-path");
  expect(second.state.credits).toBe(120);
  expect(second.best).toBe(null);
  connect(second.state, "p1", "h1");
  second.state.speed = 1;
  tick(second.state);
  expect(second.select("intro", second.state)).toBe(true);
  const back = openSave(storage);
  expect(back.state.levelId).toBe("intro");
  expect(back.state.edges).toHaveLength(1);
  expect(back.best).toEqual({ stars: 3, spent: 34 });
  expect(back.started("short-path")).toBe(true);
  back.select("short-path", back.state);
  expect(openSave(storage).state.tick).toBe(1);
});
it("starts a finished level afresh and keeps its record", () => {
  const storage = memory();
  const save = finishIntro(storage);
  Object.assign(save.state, {
    stage: 2,
    credits: 154,
    earned: 40,
    completed: true,
  });
  Object.assign(save.state.nodes[0], { rate: 4 });
  Object.assign(save.state.nodes[2], { demand: 2 });
  Object.assign(save.state.nodes[3], { demand: 2, active: true });
  expect(save.select("short-path", save.state)).toBe(true);
  const second = openSave(storage);
  expect(second.select("intro", second.state)).toBe(true);
  const replay = openSave(storage);
  expect(replay.state).toEqual(createState(levels[0]));
  expect(replay.best).toEqual({ stars: 3, spent: 34 });
});
it("drops only the unfinished game when a map is redrawn", () => {
  const storage = memory();
  const save = finishIntro(storage);
  save.select("short-path", save.state);
  const second = openSave(storage);
  second.best = { stars: 2, spent: 58 };
  second.write(second.state);
  const old = JSON.parse(storage.getItem(key));
  Object.assign(old.levels["short-path"].state, { levelVersion: 1, tick: 9 });
  storage.setItem(key, JSON.stringify(old));
  const next = openSave(storage);
  expect(next.status).toBe("loaded");
  expect(next.state).toEqual(createState(levels[1]));
  expect(next.best).toEqual({ stars: 2, spent: 58 });
  expect(next.bestOf("intro")).toEqual({ stars: 3, spent: 34 });
});
it("rejects damaged level data and protects unknown levels", () => {
  const storage = memory();
  const save = finishIntro(storage);
  save.select("short-path", save.state);
  const good = storage.getItem(key);
  const bad = JSON.parse(good);
  bad.levels["short-path"].state = { ...createState(levels[1]), credits: 999 };
  storage.setItem(key, JSON.stringify(bad));
  expect(openSave(storage).status).toBe("backup");
  const future = JSON.parse(good);
  future.active = "level-99";
  storage.setItem(key, JSON.stringify(future));
  const loaded = openSave(storage);
  expect(loaded.status).toBe("future");
  expect(loaded.write(loaded.state)).toBe(false);
});
it("erases levels, records and settings at once", () => {
  const storage = memory();
  const save = finishIntro(storage);
  save.settings.sound = false;
  save.select("short-path", save.state);
  const second = openSave(storage);
  connect(second.state, "p1", "h1");
  second.write(second.state);
  expect(second.eraseAll()).toBe(true);
  // The page can still fire a late save while it unloads.
  second.write(second.state);
  const fresh = openSave(storage);
  expect(fresh.state).toEqual(createState(levels[0]));
  expect(fresh.best).toBe(null);
  expect(fresh.unlocked("short-path")).toBe(false);
  expect(fresh.started("short-path")).toBe(false);
  expect(fresh.settings.sound).toBe(true);
  // The backup must not bring the old progress back.
  storage.setItem(key, "broken");
  expect(openSave(storage).best).toBe(null);
});
it("compares both sources of the next city of level 3 without changing the game", () => {
  const s = createState(levels[2]);
  connect(s, "p1", "h1");
  connect(s, "h1", "c1");
  const before = structuredClone(s),
    [factory, hub] = nextFeeds(s);
  expect(s).toEqual(before);
  expect([factory.from, hub.from]).toEqual(["p1", "h1"]);
  expect(factory.cities.every((c) => c.delivered === c.need)).toBe(true);
  // The hub can send two, so the city that grows goes short.
  expect(hub.cities.find((c) => c.id === "c1").delivered).toBeLessThan(20);
  expect(hub.later.map((c) => c.id)).toContain("c1");
  expect(nextFeeds(createState(levels[1]))).toEqual([]);
});
it("tells the first gain from the lines that really stand", () => {
  const s = createState(levels[0]);
  connect(s, "p", "h");
  connect(s, "h", "c1");
  expect(gain(s)).toContain("Tek merkez");
  s.nodes.find((n) => n.id === "c2").active = true;
  connect(s, "p", "c2");
  expect(gain(s)).toContain("Tekirdağ paketini doğrudan fabrikadan");
  expect(gain(createState(levels[4]))).toBeUndefined();
});
it("keeps a finished network only when it is to be looked at", () => {
  const storage = memory(),
    save = finishIntro(storage),
    s = save.state;
  connect(s, "h", "c1");
  for (let i = 0; i < 3000 && !s.completed; i++) {
    s.speed = 1;
    if (s.notice) {
      while (s.notice) advance(s, 100);
      if (s.stage === 1) connect(s, "p", "c2");
    } else tick(s);
  }
  expect(s.completed).toBe(true);
  expect(save.select("short-path", save.state)).toBe(true);
  const look = openSave(storage);
  expect(look.stateOf("intro")?.completed).toBe(true);
  // If switching fails after the current level was saved, the completed
  // network must still be available in memory as well as on disk.
  const blocked = openSave({
    ...storage,
    setItem(k, value) {
      if (k === key && JSON.parse(value).active === "intro")
        throw Error("Storage full");
      storage.setItem(k, value);
    },
  });
  expect(blocked.select("intro", blocked.state)).toBe(false);
  expect(blocked.stateOf("intro")).toEqual(look.stateOf("intro"));
  expect(openSave(storage).stateOf("intro")).toEqual(look.stateOf("intro"));
  expect(look.select("intro", look.state, true)).toBe(true);
  expect(openSave(storage).state.completed).toBe(true);
});
const got = (net, id) => {
  const { delivered, need } = net.cities.find((c) => c.id === id);
  return delivered + "/" + need;
};
it("measures two networks from the same empty start", () => {
  const s = createState(levels[3]);
  for (const [a, b] of [
    ["p1", "h1"],
    ["h1", "c1"],
    ["h1", "c2"],
    ["p2", "h2"],
    ["h2", "c3"],
  ])
    connect(s, a, b);
  const full = structuredClone(s);
  for (const n of full.nodes) n.stock = n.cap;
  const before = structuredClone(full);
  // Cubes left in the stores change nothing, and the game itself stays as it is.
  expect(fair(full).cities).toEqual(fair(s).cities);
  expect(full).toEqual(before);
  // A finished network can be measured too, without opening it again.
  const done = { ...structuredClone(s), completed: true };
  expect(fair(done).cities).toEqual(fair(s).cities);
  expect(done.completed).toBe(true);
  expect(fair(s, [{ type: "DELETE_EDGE", id: 99 }])).toBeUndefined();
});
it("shows what the source of Konya does to the other cities", () => {
  const s = createState(levels[3]);
  for (const [a, b] of [
    ["p1", "h1"],
    ["h1", "c1"],
    ["p2", "h2"],
    ["h2", "c3"],
  ])
    connect(s, a, b);
  const konya = s.nodes.find((n) => n.id === "c2"),
    at = (stage, from) =>
      changeFeed(s, konya, stage).find((c) => c.from === from);
  // Today the first factory can, later only the one that grows.
  expect(got(at(0, "p1"), "c3")).toBe("10/10");
  expect(got(at(0, "p2"), "c3")).toBe("5/10");
  expect(got(at(1, "p1"), "c1")).toBe("10/20");
  expect(got(at(1, "p2"), "c1")).toBe("20/20");
  // Making and sending are two numbers.
  expect(at(1, "p1").makers).toEqual([
    { id: "p1", made: 20, sent: 20 },
    { id: "p2", made: 30, sent: 20 },
  ]);
  expect(at(1, "h2").steps.at(-1).cost).toBeGreaterThan(0);
});
it("counts the second city of level 6 again for a picked source", () => {
  const s = createState(levels[5]);
  for (const [a, b] of [
    ["p1", "h1"],
    ["h1", "c1"],
    ["p2", "h2"],
    ["h2", "c3"],
  ])
    connect(s, a, b);
  s.stage = 1;
  for (const n of s.nodes) if (n.type === "C") n.active = true;
  s.nodes.find((n) => n.id === "c2").demand = 1;
  s.nodes.find((n) => n.id === "c4").demand = 1;
  const sum = (first, from) => {
    const { lines, total } = pairPlan(s, first, from);
    return [...lines.map((l) => l.from + l.id + " " + l.cost), total];
  };
  expect(sum("c2", "p1")).toEqual(["p1c2 26", "p2c4 30", 56]);
  expect(sum("c4", "p2")).toEqual(["p2c4 30", "p1c2 26", 56]);
  expect(sum("c2", "p2")).toEqual(["p2c2 30", "p1c4 50", 80]);
});
it("cuts or keeps the ready line of level 7 without inventing a refund", () => {
  const s = createState(levels[6]);
  connect(s, "p2", "h2");
  const line = s.edges.find((e) => e.to === "c4"),
    before = structuredClone(s),
    { waits, plans } = cutPlans(s, line);
  expect(waits.id).toBe("c3");
  expect(plans.map((p) => p.gets.delivered)).toEqual([10, 0]);
  // Only the new line is paid. The ready one gives nothing back.
  expect(plans.map((p) => p.cost)).toEqual(plans.map((p) => p.line.cost));
  expect(plans[1].cost).toBeLessThan(plans[0].cost);
  expect(plans.map((p) => p.later.id)).toEqual(["c2", "c2"]);
  expect(s).toEqual(before);
});
// Plays the stages one after the other with the shortest lines, "+h1" upgrades.
function finish(level, stages) {
  const s = createState(levels[level]);
  for (const list of stages) {
    for (const l of list)
      if (l[0] === "+")
        applyCommand(s, { type: "UPGRADE_HUB", id: l.slice(1) });
      else connect(s, ...l.split(" "));
    s.speed = 1;
    for (let i = 0; i < 1500 && !s.notice && !s.completed; i++) tick(s);
    while (s.notice) advance(s, 100);
  }
  expect(s.completed).toBe(true);
  return s;
}
const split = () =>
  finish(2, [["p1 h1", "h1 c1"], ["p1 c2"], ["h1 c3", "+h1"]]);
it("takes one decision of a finished network the other way on a copy", () => {
  const s = split(),
    before = structuredClone(s),
    adana = s.nodes.find((n) => n.id === "c1");
  expect(firstTry(s).id).toBe("c1");
  const list = tries(s, adana);
  expect(list.length).toBeGreaterThan(0);
  expect(list.length).toBeLessThan(3);
  const [swap] = list;
  // Both exits of the factory are taken, so two cities change places.
  expect(swap.kind).toBe("source");
  expect(swap.olds.map((e) => e.from + e.to)).toEqual(["h1c1", "p1c2"]);
  expect(swap.lines.map((e) => e.from + e.to).sort()).toEqual(["h1c2", "p1c1"]);
  expect(swap.now).toEqual(fair(s).cities);
  expect(swap.then.map((c) => c.need)).toEqual(swap.now.map((c) => c.need));
  // The finished game keeps its credits, its spending, its lines and its end.
  expect(s).toEqual(before);
});
it("offers no other solution where there is nothing to try", () => {
  const first = finish(0, [["p h", "h c1"], ["p c2"], []]);
  expect(firstTry(first)).toBeUndefined();
  const s = split();
  expect(tries({ ...s, completed: false }, s.nodes.at(-1))).toEqual([]);
  // A building that is not what the level was about has no choice either.
  expect(tries(s, s.nodes[0])).toEqual([]);
});
it("reads the goal of level 3 from the network that stands", () => {
  const other = finish(2, [["p1 h1", "p1 c1"], ["h1 c2"], ["h1 c3", "+h1"]]);
  expect(mastery(other).met).toBe(true);
  expect(other.spent).toBeLessThanOrEqual(82);
  expect(mastery(split()).met).toBe(false);
});

it("counts an older win of the last map by its new limit, and never down", () => {
  const level = levels.find((l) => l.id === "grand-network"),
    stored = (best, id = "grand-network") => {
      const storage = memory();
      openSave(storage).write(openSave(storage).state);
      const raw = JSON.parse(storage.getItem(key));
      raw.levels[id] = { state: null, best };
      storage.setItem(key, JSON.stringify(raw));
      return openSave(storage).bestOf(id);
    };
  expect([107, 108, 109, 130, 131].map((n) => starsFor(level, n))).toEqual([
    3, 3, 2, 2, 1,
  ]);
  expect(stored({ stars: 2, spent: 108 })).toEqual({ stars: 3, spent: 108 });
  expect(stored({ stars: 2, spent: 109 })).toEqual({ stars: 2, spent: 109 });
  // What was won under another rule stays, and no other map is counted again.
  expect(stored({ stars: 3, spent: 112 }).stars).toBe(3);
  expect(stored({ stars: 1, spent: 30 }, "intro").stars).toBe(1);
  expect(stored(null)).toBe(null);
});
