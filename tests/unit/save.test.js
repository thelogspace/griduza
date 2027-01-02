import { it, expect } from "vitest";
import level from "../../src/levels/intro.json";
import {
  applyCommand,
  createState,
  missed,
  paid,
  passed,
  route,
  tick,
} from "../../src/game.js";
import { levels } from "../../src/levels.js";
import { begun, openSave } from "../../src/save.js";
import { play } from "./maps.js";
import former from "./former.json";
import waves from "./waves.json";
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
    save = openSave(storage),
    s = sample();
  save.settings.guide = false;
  expect(save.write(s)).toBe(true);
  const loaded = openSave(storage);
  expect(loaded.settings.guide).toBe(false);
  expect(loaded.state).toEqual({ ...s, speed: 0 });
});
it("keeps a valid backup and rejects damaged data", () => {
  const storage = memory(),
    save = openSave(storage),
    s = sample();
  save.write(s);
  tick(s);
  save.write(s);
  const bad = JSON.parse(storage.getItem("griduza.2.kampanya"));
  bad.levels.intro.state.nodes[0].stock = -1;
  storage.setItem("griduza.2.kampanya", JSON.stringify(bad));
  const loaded = openSave(storage);
  expect(loaded.status).toBe("backup");
  expect(loaded.state.tick).toBe(1);
  expect(loaded.write(loaded.state)).toBe(true);
  storage.setItem("griduza.2.kampanya", "{");
  expect(openSave(storage).state.tick).toBe(1);
});
it("takes an upgrade back completely and still saves the game", () => {
  const save = openSave(memory()),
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
    storage.setItem("griduza.2.kampanya", raw);
    const save = openSave(storage);
    expect(save.write(sample())).toBe(false);
    expect(storage.getItem("griduza.2.kampanya")).toBe(raw);
  }
});
it("continues without storage access", () => {
  const save = openSave({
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
  const save = openSave(storage),
    s = sample();
  storage.setItem = fail;
  expect(save.write(s)).toBe(false);
  expect(save.status).toBe("unavailable");
  storage.setItem = setItem;
  expect(save.write(s)).toBe(true);
  expect(save.status).toBe("saved");
  const raw = getItem("griduza.2.kampanya");
  storage.getItem = fail;
  const blind = openSave(storage);
  storage.getItem = getItem;
  expect(blind.write(createState(level))).toBe(false);
  expect(getItem("griduza.2.kampanya")).toBe(raw);
});
it("restores the intro at reward, upgrade and completion without duplicate grants", async () => {
  const { advance } = await import("../../src/game.js");
  const storage = memory(),
    save = openSave(storage);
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
    s = openSave(storage).state;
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
    before = openSave(storage),
    s = sample();
  // The page before this one saves on its way out, then this one opens.
  before.write(s);
  const key = "griduza.2.kampanya",
    late = { key, oldValue: null, newValue: storage.getItem(key) },
    save = openSave(storage);
  expect(save.overtaken(late)).toBe(false);
  tick(save.state);
  expect(save.write(save.state)).toBe(true);
  expect(save.overtaken(late)).toBe(false);
  // Another tab really goes on with the game.
  const other = openSave(storage),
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
    save = openSave(storage),
    key = "griduza.2.kampanya";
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
// The waves of some maps changed in 1.5.25. These networks and what they came to were
// measured with 1.5.24.
it.each(
  Object.entries(former).flatMap(([id, list]) =>
    [list].flat().map((old) => [id, old]),
  ),
)(
  "a game of an older version on %s goes on with its own waves",
  (id, { version, steps, paid: price, miss }) => {
    const storage = memory(),
      save = openSave(storage),
      today = levels.find((l) => l.id === id),
      half = today.stages.reduce((v, a) => v + a.ticks, 0) >> 1,
      // A game on this map as the older version stored it.
      begin = () => {
        save.openAll();
        save.select(id, save.state);
        openSave(storage).write(createState(begun(today, version)));
      };
    expect(today.version).toBeGreaterThan(version);
    begin();
    let s = openSave(storage).state;
    expect(s.levelVersion).toBe(version);
    // Stored again half way, and not touched by the page that opens next.
    play(s, steps, half);
    expect(openSave(storage).write(s)).toBe(true);
    s = openSave(storage).state;
    expect([s.tick, s.levelVersion]).toEqual([half, version]);
    play(s, steps);
    expect([passed(s), paid(s), missed(s)]).toEqual([true, price, miss]);
    // A new start has the waves of today.
    applyCommand(s, { type: "RESET_LEVEL" });
    expect([s.levelVersion, s.level]).toEqual([today.version, today]);
  },
);

it.each(["bosphorus", "double-peak"])(
  "a game on %s is kept while one of its factories rests",
  (id) => {
    const storage = memory(),
      save = openSave(storage),
      map = levels.find((l) => l.id === id),
      [{ steps }] = Object.values(waves[id]),
      rest = map.stages.findLastIndex((a) => a.rate.p2 === 0),
      from = map.stages.slice(0, rest).reduce((v, a) => v + a.ticks, 0);
    save.openAll();
    save.select(id, save.state);
    const s = play(createState(map), steps, from + 5);
    expect(s.nodes.find((n) => n.id === "p2")).toMatchObject({
      rate: 0,
      active: true,
    });
    expect(openSave(storage).write(s)).toBe(true);
    expect(openSave(storage).state.tick).toBe(from + 5);
  },
);
