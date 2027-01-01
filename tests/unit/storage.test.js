import { expect, it } from "vitest";
import { createState } from "../../src/game.js";
import { levels } from "../../src/levels.js";
import { openSave } from "../../src/save.js";
import { keys, renew, renewed } from "../../src/storage.js";
// A profile of 1.5.23: every key the game had, and one of another page.
const former = {
  "griduza.intro": '{"schemaVersion":1}',
  "griduza.intro.backup": '{"schemaVersion":1}',
  "griduza.open": "1",
  "griduza.mevsim": "{}",
  "griduza.mevsim.backup": "{}",
  "griduza.mevsim.yol": "{}",
  "griduza.son": "mevsim",
  "griduza.vardiya": "{}",
};
function box(first = {}) {
  const data = { "another.game": "mine", ...first };
  return {
    data,
    getItem: (k) => data[k] ?? null,
    setItem: (k, v) => void (data[k] = String(v)),
    removeItem: (k) => void delete data[k],
  };
}
const names = ({ data }) => Object.keys(data).sort();
it("takes the former game away once and says so once", () => {
  const storage = box(former);
  renew(storage);
  expect(names(storage)).toEqual(["another.game", "griduza.2.haber"]);
  const save = openSave(storage);
  expect([save.status, save.state]).toEqual(["new", createState(levels[0])]);
  save.best = { stars: 2, spent: 40 };
  expect(save.write(save.state)).toBe(true);
  expect([renewed(storage), renewed(storage)]).toEqual([true, false]);
  // Opened twice more, as after the next update: the new game stays.
  for (let i = 0; i < 2; i++) {
    renew(storage);
    expect(openSave(storage).best).toEqual({ stars: 2, spent: 40 });
    expect(renewed(storage)).toBe(false);
  }
});
it("says nothing to somebody who never played", () => {
  const storage = box();
  renew(storage);
  expect(renewed(storage)).toBe(false);
  expect(names(storage)).toEqual(["another.game"]);
});
it("goes on with a start that was cut short", () => {
  const storage = box(former),
    { removeItem } = storage;
  let left = 3;
  storage.removeItem = (k) => {
    if (!left--) throw Error("closed");
    removeItem(k);
  };
  renew(storage);
  storage.removeItem = removeItem;
  renew(storage);
  expect(names(storage)).toEqual(["another.game", "griduza.2.haber"]);
  expect(renewed(storage)).toBe(true);
});
it("is not disturbed by an old tab that saves once more", () => {
  const storage = box(former);
  renew(storage);
  const save = openSave(storage);
  save.best = { stars: 3, spent: 34 };
  save.write(save.state);
  renewed(storage);
  storage.setItem("griduza.intro", former["griduza.intro"]);
  expect(openSave(storage).best).toEqual({ stars: 3, spent: 34 });
  renew(storage);
  expect(storage.getItem("griduza.intro")).toBeNull();
  expect(renewed(storage)).toBe(false);
});
it("starts without a storage that can be read or written", () => {
  const no = () => {
    throw Error("blocked");
  };
  for (const storage of [
    { getItem: no, setItem: no, removeItem: no },
    { ...box(former), setItem: no },
  ]) {
    expect(() => renew(storage)).not.toThrow();
    expect(renewed(storage)).toBe(false);
  }
});
it("has one name for every key, all of one generation", () => {
  const all = Object.values(keys);
  expect(new Set(all).size).toBe(all.length);
  expect(all.every((k) => k.startsWith("griduza.2."))).toBe(true);
});
