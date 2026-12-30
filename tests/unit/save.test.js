import { it, expect } from "vitest";
import level from "../../src/levels/intro.json";
import { createState, applyCommand, route, tick } from "../../src/game.js";
import { openSave } from "../../src/save.js";
function memory() {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
}
function sample() {
  const s = createState(level);
  applyCommand(s, {
    type: "BUILD_EDGE",
    from: "p",
    to: "h",
    path: route(s, "p", "h"),
  });
  tick(s);
  return s;
}
it("restores stock, cursor and settings paused without offline progress", () => {
  const storage = memory(),
    save = openSave(level, storage),
    s = sample();
  save.settings.guide = false;
  expect(save.write(s)).toBe(true);
  const loaded = openSave(level, storage);
  expect(loaded.settings.guide).toBe(false);
  expect(loaded.state).toEqual({ ...s, speed: 0 });
});
it("keeps a valid backup and rejects damaged data", () => {
  const storage = memory(),
    save = openSave(level, storage),
    s = sample();
  save.write(s);
  tick(s);
  save.write(s);
  const bad = JSON.parse(storage.getItem("griduza.intro"));
  bad.state.nodes[0].stock = -1;
  storage.setItem("griduza.intro", JSON.stringify(bad));
  const loaded = openSave(level, storage);
  expect(loaded.status).toBe("backup");
  expect(loaded.state.tick).toBe(1);
  expect(loaded.write(loaded.state)).toBe(true);
  storage.setItem("griduza.intro", "{");
  expect(openSave(level, storage).state.tick).toBe(1);
});
it("takes an upgrade back completely and still saves the game", () => {
  const save = openSave(level, memory()),
    s = sample(),
    before = structuredClone(s.nodes);
  applyCommand(s, { type: "UPGRADE_HUB", id: "h" });
  applyCommand(s, { type: "UNDO" });
  expect(s.nodes).toEqual(before);
  expect(save.write(s)).toBe(true);
  expect(applyCommand(s, { type: "UPGRADE_HUB", id: "h" }).ok).toBe(true);
});
it("does not overwrite future or unreadable saves", () => {
  for (const raw of ['{"schemaVersion":2}', "{"]) {
    const storage = memory();
    storage.setItem("griduza.intro", raw);
    const save = openSave(level, storage);
    expect(save.write(sample())).toBe(false);
    expect(storage.getItem("griduza.intro")).toBe(raw);
  }
});
it("continues without storage access", () => {
  const save = openSave(level, {
    getItem() {
      throw Error();
    },
  });
  expect(save.status).toBe("unavailable");
  expect(save.write(sample())).toBe(false);
});
it("tries again after a write that failed, but never over a save it could not read", () => {
  const storage = memory(),
    { getItem, setItem } = storage,
    fail = () => {
      throw Error("full");
    };
  const save = openSave(level, storage),
    s = sample();
  storage.setItem = fail;
  expect(save.write(s)).toBe(false);
  expect(save.status).toBe("unavailable");
  storage.setItem = setItem;
  expect(save.write(s)).toBe(true);
  expect(save.status).toBe("saved");
  const raw = getItem("griduza.intro");
  storage.getItem = fail;
  const blind = openSave(level, storage);
  storage.getItem = getItem;
  expect(blind.write(createState(level))).toBe(false);
  expect(getItem("griduza.intro")).toBe(raw);
});
it("restores the intro at reward, upgrade and completion without duplicate grants", async () => {
  const { advance } = await import("../../src/game.js");
  const storage = memory(),
    save = openSave(level, storage);
  let s = sample();
  function connect(to) {
    expect(
      applyCommand(s, {
        type: "BUILD_EDGE",
        from: "h",
        to,
        path: route(s, "h", to),
      }).ok,
    ).toBe(true);
  }
  function restore() {
    expect(save.write(s)).toBe(true);
    s = openSave(level, storage).state;
  }
  connect("c1");
  s.speed = 2;
  for (let i = 0; i < 50; i++) advance(s, 100);
  expect(s.notice).toBeGreaterThan(0);
  restore();
  expect(s.credits).toBe(126);
  s.speed = 2;
  for (let i = 0; i < 51; i++) advance(s, 100);
  connect("c2");
  applyCommand(s, { type: "UPGRADE_HUB", id: "h" });
  restore();
  expect(s.nodes[1].cap).toBe(20);
  s.speed = 2;
  for (let i = 0; i < 200; i++) advance(s, 100);
  restore();
  expect(s.completed).toBe(true);
  expect(s.credits).toBe(112);
});
it("knows late news about its own save from a newer one of another tab", () => {
  const storage = memory(),
    before = openSave(level, storage),
    s = sample();
  // The page before this one saves on its way out, then this one opens.
  before.write(s);
  const key = "griduza.intro",
    late = { key, oldValue: null, newValue: storage.getItem(key) },
    save = openSave(level, storage);
  expect(save.overtaken(late)).toBe(false);
  tick(save.state);
  expect(save.write(save.state)).toBe(true);
  expect(save.overtaken(late)).toBe(false);
  // Another tab really goes on with the game.
  const other = openSave(level, storage),
    oldValue = storage.getItem(key);
  // A loaded game stands still, so it has to run before there is anything new.
  other.state.speed = 1;
  tick(other.state);
  expect(other.state.tick).toBeGreaterThan(save.state.tick);
  other.write(other.state);
  const newValue = storage.getItem(key);
  expect(save.overtaken({ key, oldValue, newValue })).toBe(true);
  // From then on this tab writes nothing over it.
  save.write(s);
  expect(storage.getItem(key)).toBe(newValue);
});

it("protects the newer tab if storage becomes unreadable during notification", () => {
  const storage = memory(),
    save = openSave(level, storage),
    key = "griduza.intro";
  expect(save.write(sample())).toBe(true);
  const mine = storage.getItem(key),
    read = storage.getItem;
  storage.getItem = () => {
    throw new Error("Storage blocked");
  };
  expect(save.overtaken({ key, oldValue: null, newValue: mine })).toBe(false);
  expect(save.overtaken({ key, oldValue: mine, newValue: null })).toBe(true);
  storage.getItem = read;
  storage.setItem(key, null);
  save.write(sample());
  expect(read(key)).toBeNull();
});
