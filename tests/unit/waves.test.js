// The waves since 1.5.23. Every network here was found by trying, and is played again
// turn by turn with the rules of the game.
import { describe, expect, it } from "vitest";
import {
  advance,
  createState,
  missed,
  paid,
  passed,
  route,
  starsFor,
  applyCommand,
  playOut,
} from "../../src/game.js";
import { levels } from "../../src/levels.js";
import { mastery } from "../../src/review.js";
import { openSave } from "../../src/save.js";
import { vow, vowsOf } from "../../src/vow.js";
import { play, published } from "./maps.js";
import waves from "./waves.json";
import rescues from "./rescues.json";
const level = (id) => levels.find((l) => l.id === id),
  whole = (id, steps, more) =>
    play(Object.assign(createState(level(id)), { whole: true }, more), steps);
describe.each(Object.keys(waves))("%s", (id) => {
  const nets = Object.entries(waves[id]),
    turns = (l) => l.stages.reduce((n, a) => n + a.ticks, 0);
  it.each(nets)("is won with: %s", (name, { steps, ...known }) => {
    // Without the rest of the level behind the last crate, as a player has it.
    const s = play(createState(level(id)), steps);
    expect([passed(s), paid(s), missed(s)]).toEqual([
      true,
      known.paid,
      known.miss,
    ]);
    expect(starsFor(level(id), paid(s))).toBe(known.stars);
    if (name.startsWith("hedef")) expect(mastery(s).met).toBe(true);
    if (!name.startsWith("söz")) return;
    const city = name.split(" ")[1];
    expect(vow(whole(id, steps, { vow: city })).met).toBe(true);
  });
  it("has three stars for the promises and for more than one budget", () => {
    expect(nets[0][1].stars).toBe(3);
    expect(nets.some(([, n]) => n.stars < 3)).toBe(true);
    expect(nets.filter(([n]) => n.startsWith("söz")).length).toBe(
      Object.keys(vowsOf(level(id))?.to ?? {}).length,
    );
  });
  it("asks for more turns and more stages than before, and for the same stars", () => {
    const was = published.find((l) => l.id === id),
      now = level(id);
    expect(turns(now)).toBeGreaterThan(turns(was) * 1.4);
    expect(now.stages.length).toBeGreaterThan(was.stages.length);
    expect([now.starBudget, now.grant]).toEqual([was.starBudget, was.grant]);
    expect([now.nodes, now.obstacles]).toEqual([was.nodes, was.obstacles]);
  });
  // One line from the nearest factory to the first city is a beginning, not a loss.
  it("leaves time to see the first shortage and to answer it", () => {
    const s = createState(level(id)),
      open = s.nodes.filter((n) => n.active),
      ways = open
        .filter((n) => n.type === "P")
        .flatMap((p) =>
          open
            .filter((c) => c.type === "C")
            .map((c) => ({
              type: "BUILD_EDGE",
              from: p.id,
              to: c.id,
              path: route(s, p.id, c.id),
            })),
        )
        .filter((c) => c.path)
        .sort((a, b) => a.path.length - b.path.length);
    applyCommand(s, ways[0]);
    play(s, []);
    // Before, level 25 was over after 8 turns and level 32 after 20.
    expect(s.tick).toBeGreaterThanOrEqual(75);
    expect(passed(s)).toBe(false);
  });
  // The same beginning, and the game stops with half of its crates. From there real
  // steps with the credits that are left still win, some turns later as well.
  it("can be won from the warning on", () => {
    const { warned, steps, paid: price, miss } = rescues[id],
      later = steps.filter(([at]) => at),
      s = play(createState(level(id)), steps, warned);
    expect([s.warned, s.speed, s.stage < level(id).stages.length - 1]).toEqual([
      true,
      0,
      true,
    ]);
    expect(later[0][0]).toBeGreaterThanOrEqual(warned);
    play(s, later);
    expect([passed(s), paid(s), missed(s)]).toEqual([true, price, miss]);
  });
});
it("keeps a half finished game on the waves it began with", () => {
  for (const was of published.filter((l) => waves[l.id])) {
    const data = { "griduza.open": "1" },
      storage = {
        getItem: (k) => data[k] ?? null,
        setItem: (k, v) => (data[k] = v),
      },
      save = openSave(null, storage);
    expect(save.select(was.id, save.state)).toBe(true);
    const s = createState(was);
    s.speed = 1;
    openSave(null, storage).write(play(s, [], 3));
    const { state } = openSave(null, storage);
    expect([state.levelId, state.levelVersion, state.tick]).toEqual([
      was.id,
      was.version,
      3,
    ]);
    expect(state.level.stages).toEqual(was.stages);
  }
});
it("needs more than the cheapest lines on the last map", () => {
  const ends = ["en ucuz", "üç yıldız"].map((name) => {
    const net = waves["grand-network"][name];
    return net && net.steps.filter(([at]) => at).length;
  });
  // Every known way to three stars moves or adds something later on.
  expect(ends.filter(Boolean).length).toBeGreaterThan(0);
  const still = waves["grand-network"]["üç yıldız"].steps.filter(([at]) => !at);
  expect(passed(playOut(whole("grand-network", still)))).toBe(false);
});
it("stops with half of the crates at both speeds, and in the same turn", () => {
  const stop = (speed) => {
    const s = createState(level("two-metros"));
    applyCommand(s, {
      type: "BUILD_EDGE",
      from: "p3",
      to: "c1",
      path: route(s, "p3", "c1"),
    });
    for (let i = 0; i < 9000 && !s.warned; i++) {
      s.speed = speed;
      // A slow phone draws late. One picture never holds more than a turn.
      advance(s, 400);
    }
    return [s.tick, s.speed, s.completed, missed(s)];
  };
  expect(stop(1)).toEqual(stop(2));
  expect(stop(2).slice(1, 3)).toEqual([0, false]);
});
