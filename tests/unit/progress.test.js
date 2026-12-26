import { expect, it } from "vitest";
import { applyCommand, createState, route, tick } from "../../src/game.js";
import { levels } from "../../src/levels.js";
import { openSave } from "../../src/save.js";
const key = "griduza.intro";
function memory() {
  const data = new Map();
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
  };
}
function connect(s, from, to) {
  const path = route(s, from, to);
  expect(applyCommand(s, { type: "BUILD_EDGE", from, to, path }).ok).toBe(true);
}
function finishIntro(storage) {
  const save = openSave(null, storage);
  connect(save.state, "p", "h");
  save.best = { stars: 3, spent: 34 };
  expect(save.write(save.state)).toBe(true);
  return save;
}
it("opens levels one by one", () => {
  const storage = memory(),
    save = openSave(null, storage);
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
it("keeps every level's network and record apart", () => {
  const storage = memory();
  const intro = finishIntro(storage);
  expect(intro.select("short-path", intro.state)).toBe(true);
  // The page can still fire a late save while it unloads.
  expect(intro.write(intro.state)).toBe(true);
  const second = openSave(null, storage);
  expect(second.state.levelId).toBe("short-path");
  expect(second.state.credits).toBe(120);
  expect(second.best).toBe(null);
  connect(second.state, "p1", "h1");
  second.state.speed = 1;
  tick(second.state);
  expect(second.select("intro", second.state)).toBe(true);
  const back = openSave(null, storage);
  expect(back.state.levelId).toBe("intro");
  expect(back.state.edges).toHaveLength(1);
  expect(back.best).toEqual({ stars: 3, spent: 34 });
  expect(back.started("short-path")).toBe(true);
  back.select("short-path", back.state);
  expect(openSave(null, storage).state.tick).toBe(1);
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
  const second = openSave(null, storage);
  expect(second.select("intro", second.state)).toBe(true);
  const replay = openSave(null, storage);
  expect(replay.state).toEqual(createState(levels[0]));
  expect(replay.best).toEqual({ stars: 3, spent: 34 });
});
it("reads saves made before level selection", () => {
  const storage = memory();
  finishIntro(storage);
  const old = JSON.parse(storage.getItem(key));
  delete old.active;
  delete old.levels;
  storage.setItem(key, JSON.stringify(old));
  const save = openSave(null, storage);
  expect(save.status).toBe("loaded");
  expect(save.state.levelId).toBe("intro");
  expect(save.unlocked("short-path")).toBe(true);
});
it("drops only the unfinished game when a map is redrawn", () => {
  const storage = memory();
  const save = finishIntro(storage);
  save.select("short-path", save.state);
  const second = openSave(null, storage);
  second.best = { stars: 2, spent: 58 };
  second.write(second.state);
  const old = JSON.parse(storage.getItem(key));
  Object.assign(old.levels["short-path"].state, { levelVersion: 1, tick: 9 });
  storage.setItem(key, JSON.stringify(old));
  const next = openSave(null, storage);
  expect(next.status).toBe("loaded");
  expect(next.state).toEqual(createState(levels[1]));
  expect(next.best).toEqual({ stars: 2, spent: 58 });
  expect(next.bestOf("intro")).toEqual({ stars: 3, spent: 34 });
});
it("stays readable for the Android store on every level", () => {
  const storage = memory();
  const save = finishIntro(storage);
  save.select("short-path", save.state);
  const raw = storage.getItem(key),
    data = JSON.parse(raw);
  expect(data.schemaVersion).toBe(1);
  expect(data.state.levelId).toBe("intro");
  expect(raw.length).toBeLessThan(65536);
});
it("rejects damaged level data and protects unknown levels", () => {
  const storage = memory();
  const save = finishIntro(storage);
  save.select("short-path", save.state);
  const good = storage.getItem(key);
  const bad = JSON.parse(good);
  bad.levels["short-path"].state = { ...createState(levels[1]), credits: 999 };
  storage.setItem(key, JSON.stringify(bad));
  expect(openSave(null, storage).status).toBe("backup");
  const future = JSON.parse(good);
  future.active = "level-99";
  storage.setItem(key, JSON.stringify(future));
  const loaded = openSave(null, storage);
  expect(loaded.status).toBe("future");
  expect(loaded.write(loaded.state)).toBe(false);
});
it("erases levels, records and settings at once", () => {
  const storage = memory();
  const save = finishIntro(storage);
  save.settings.sound = false;
  save.select("short-path", save.state);
  const second = openSave(null, storage);
  connect(second.state, "p1", "h1");
  second.write(second.state);
  expect(second.eraseAll()).toBe(true);
  // The page can still fire a late save while it unloads.
  second.write(second.state);
  const fresh = openSave(null, storage);
  expect(fresh.state).toEqual(createState(levels[0]));
  expect(fresh.best).toBe(null);
  expect(fresh.unlocked("short-path")).toBe(false);
  expect(fresh.started("short-path")).toBe(false);
  expect(fresh.settings.sound).toBe(true);
  // The backup must not bring the old progress back.
  storage.setItem(key, "broken");
  expect(openSave(null, storage).best).toBe(null);
});
