import { expect, it, onTestFinished } from "vitest";
import {
  advance,
  applyCommand,
  createState,
  paid,
  passed,
  playOut,
  route,
  share,
  starLimit,
  starsFor,
  sums,
  tick,
  validateCommand,
  widening,
} from "../../src/game.js";
import { openSave } from "../../src/save.js";
import { levels as today } from "../../src/levels.js";
import { published as levels, usePublished } from "./maps.js";
import waves from "./waves.json";
import { mastery, missed, nearStar, nextGoal } from "../../src/review.js";
import { cause, gaps, reason, tightest } from "../../src/loss.js";
import {
  decisive,
  effect,
  firstHelp,
  heldBy,
  passing,
  standing,
  totals,
} from "../../src/timed.js";
import { copy, keep, startFor } from "../../src/period.js";
import { needed, shifting, toNumber } from "../../src/guide.js";
import { ashore, ready as waits } from "../../src/ferry.js";
import third from "./region3.json";
import fourth from "./region4.json";
const networks = { ...third, ...fourth };
const store = (data = {}) => ({
    getItem: (k) => data[k] ?? null,
    setItem: (k, v) => (data[k] = v),
  }),
  map = (id) => levels.find((l) => l.id === id),
  end = (s, id) => s.nodes.find((n) => n.id === id),
  edge = (s, a, b) => s.edges.find((e) => e.from === a && e.to === b);
// Every cell of a line, from its ends and its bends.
function cells(s, a, b, bends) {
  const at = (id) => [end(s, id).x, end(s, id).y],
    path = [at(a)];
  for (const [x, y] of [...bends, at(b)])
    while (String(path.at(-1)) !== String([x, y])) {
      const [u, v] = path.at(-1);
      path.push([u + Math.sign(x - u), v + Math.sign(y - v)]);
    }
  return path;
}
const command = (s, [, kind, a, b, bends]) =>
  ({
    line: () => ({
      type: "BUILD_EDGE",
      from: a,
      to: b,
      path: cells(s, a, b, bends),
    }),
    cut: () => ({ type: "DELETE_EDGE", id: edge(s, a, b).id }),
    first: () => ({ type: "PUT_FIRST", id: edge(s, a, b).id }),
    widen: () => ({ type: "WIDEN_LINE", id: edge(s, a, b).id }),
    depot: () => ({ type: "PLACE_HUB", store: true, x: a, y: b }),
    fit: () => ({ type: "FIT_HUB", id: a, part: b }),
    up: () => ({ type: "UPGRADE_HUB", id: a }),
  })[kind]();
// A step waits for its turn, or for its stage where nothing runs out of time.
function play(level, steps) {
  const s = createState(level);
  // Every network is held against the whole level, also the ones that lose early.
  s.whole = true;
  for (const step of steps) {
    while (level.timed ? s.tick < step[0] : s.stage < step[0]) {
      s.speed = 1;
      if (level.timed) tick(s);
      else advance(s, 200);
    }
    s.speed = 0;
    expect(applyCommand(s, command(s, step)).ok, step.join(" ")).toBe(true);
  }
  if (level.timed) return playOut(s);
  for (let i = 0; i < 2000 && !s.completed; i++) {
    s.speed = 1;
    advance(s, 200);
  }
  return s;
}
for (const [id, plans] of Object.entries(networks))
  it(id + " is decided by the network and by its moment", () => {
    const level = map(id),
      wins = [];
    for (const [name, { steps, spent, got, stars }] of Object.entries(plans)) {
      const s = play(level, steps);
      expect(s.spent, name).toBe(spent);
      expect(level.timed ? share(s) : !!s.completed, name).toBe(got);
      if (level.timed ? got >= level.pass : got) {
        expect(starsFor(level, paid(s)), name).toBe(stars);
        wins.push(stars);
      }
    }
    // Three stars, and a dearer way that ends the level as well.
    expect(wins).toContain(3);
    expect(wins.length).toBeGreaterThan(1);
    if (level.timed) expect(wins.length).toBeLessThan(steps(plans));
  });
const steps = (plans) => Object.keys(plans).length;
it("gives no star back for a line sold just before the end", () => {
  const level = map("two-metros"),
    // A net for two stars that is dear only because it is wide.
    s = createState(level),
    { steps } = networks["two-metros"]["geniş Yokohama + ek"];
  for (const step of steps) applyCommand(s, command(s, step));
  const most = s.spent,
    end = level.stages.reduce((n, a) => n + a.ticks, 0);
  s.speed = 1;
  while (s.tick < end - 2) tick(s);
  for (const e of [...s.edges])
    applyCommand(s, { type: "DELETE_EDGE", id: e.id });
  s.speed = 1;
  playOut(s);
  expect(passed(s)).toBe(true);
  expect(s.spent).toBeLessThan(most / 2);
  expect(paid(s)).toBe(most);
  expect(starsFor(level, paid(s))).toBeLessThan(3);
});
it("lets a player change a line before the clock starts without a price in stars", () => {
  const s = createState(map("two-metros"));
  expect(
    applyCommand(s, command(s, [0, "line", "p3", "c1", [[15, 10]]])).ok,
  ).toBe(true);
  applyCommand(s, { type: "DELETE_EDGE", id: s.edges.at(-1).id });
  expect(paid(s)).toBe(s.spent);
});
it("keeps two nets of a different kind at three stars in the last two regions", () => {
  // The same lines moved at another moment are one kind, moved or kept are two.
  const kinds = ({ steps }) =>
    [...new Set(steps.map(([, ...what]) => what.join()))].sort().join(" ");
  for (const [id, plans] of Object.entries(networks)) {
    const level = map(id),
      good = Object.values(plans).filter(
        (p) => p.stars === 3 && (level.timed ? p.got >= level.pass : p.got),
      );
    expect(new Set(good.map((p) => kinds(p))).size, id).toBeGreaterThan(1);
  }
});
it("widens a line for its length, also one that came with the map", () => {
  const s = createState(map("bosphorus")),
    free = s.edges[0];
  expect(free.cost).toBe(0);
  const price = 2 * (free.path.length - 1);
  expect(widening(free)).toBe(price);
  expect(validateCommand(s, { type: "WIDEN_LINE", id: free.id }).cost).toBe(
    price,
  );
});
it("keeps both parts of a wide line wide when a depot is put on it, also after a reload", () => {
  onTestFinished(usePublished());
  const level = map("bosphorus"),
    s = createState(level),
    [free] = s.edges,
    [x, y] =
      free.path
        .slice(2, -2)
        .find(([x, y], i, all) => i && i < all.length - 1 && x > 0 && y > 0) ??
      free.path[2];
  expect(applyCommand(s, { type: "WIDEN_LINE", id: free.id }).ok).toBe(true);
  expect(applyCommand(s, { type: "PLACE_HUB", store: true, x, y }).ok).toBe(
    true,
  );
  expect(s.edges.map((e) => e.wide)).toEqual([true, true]);
  const data = store(),
    before = { ...s, level: undefined };
  let save = openSave(data);
  for (let i = 0; levels[i].id !== level.id; i++) {
    save.best = { stars: 1, spent: 100 };
    expect(save.select(levels[i + 1].id, save.state)).toBeTruthy();
    save = openSave(data);
  }
  expect(save.write({ ...save.state, ...before, level })).toBe(true);
  const again = openSave(data).state;
  expect(again.edges.map((e) => [e.wide, e.cap])).toEqual(
    s.edges.map((e) => [e.wide, e.cap]),
  );
  expect(again.credits).toBe(s.credits);
});
it("keeps level 17 open for a player who had finished the last level of 1.3.0", () => {
  const data = store();
  let save = openSave(data);
  for (let i = 0; levels[i].id !== "two-gates"; i++) {
    save.best = { stars: 1, spent: 100 };
    save.select(levels[i + 1].id, save.state);
    save = openSave(data);
  }
  save.best = { stars: 1, spent: 100 };
  save.write({ ...save.state });
  save = openSave(data);
  expect(save.unlocked("first-ferry")).toBe(true);
  expect(save.unlocked("last-ferry")).toBe(false);
});
it("opens level 25 once level 24 is finished, and keeps it closed before", () => {
  const data = store();
  let save = openSave(data);
  for (let i = 0; levels[i].id !== "bosphorus"; i++) {
    save.best = { stars: 1, spent: 100 };
    save.select(levels[i + 1].id, save.state);
    save = openSave(data);
  }
  expect(save.unlocked("two-metros")).toBe(false);
  save.best = { stars: 1, spent: 100 };
  save.write({ ...save.state });
  save = openSave(data);
  expect(save.unlocked("two-metros")).toBe(true);
  expect(save.unlocked("night-hub")).toBe(false);
  expect(save.bestOf("bosphorus")).toEqual({ stars: 1, spent: 100 });
});
it("goes on the same way when level 25 is reloaded just before its demand changes", () => {
  onTestFinished(usePublished());
  const level = map("two-metros"),
    data = store(),
    { steps } = networks["two-metros"]["taşı 48"],
    change = level.stages[0].ticks;
  let save = openSave(data);
  for (let i = 0; levels[i].id !== level.id; i++) {
    save.best = { stars: 1, spent: 100 };
    save.select(levels[i + 1].id, save.state);
    save = openSave(data);
  }
  const s = createState(level);
  for (const step of steps.filter(([t]) => !t))
    expect(applyCommand(s, command(s, step)).ok).toBe(true);
  while (s.tick < change - 1) {
    s.speed = 1;
    tick(s);
  }
  expect(s.stage).toBe(0);
  expect(save.write({ ...save.state, ...s, level })).toBe(true);
  const again = openSave(data).state,
    [one, two] = [s, again].map((run) => playOut(run));
  expect(again.spent).toBe(s.spent);
  expect([two.total, share(two), two.spent]).toEqual([
    one.total,
    share(one),
    one.spent,
  ]);
});
it("asks for the boat as the other solution of the last level", () => {
  const last = networks["grand-network"],
    met = (name) => mastery(play(map("grand-network"), last[name].steps)).met;
  expect(met("vapur + geniş Bursa")).toBe(true);
  expect(met("iki kez taşı")).toBe(false);
});
it("blames the link that was really too narrow", () => {
  const found = (id, name) => {
    const s = play(map(id), networks[id][name].steps),
      [gap] = gaps(s),
      why = cause(s, gap);
    return [
      gap.id,
      gap.got + "/" + gap.need,
      why?.kind,
      why?.nodes.join(),
      reason(s, gap, why),
    ];
  };
  // A wider line behind a port that sends two is no help, and the boat is not to blame.
  expect(found("one-port", "geniş")).toEqual([
    "c1",
    "30/90",
    "exit",
    "h1",
    "Cenova Limanı her tur en fazla 2 paket gönderiyor. 4 gerekiyordu. Ek kapı kurmayı dene.",
  ]);
  // With the door the line is next, and the boat still has nothing to do with it.
  expect(found("one-port", "kapı").slice(2, 4)).toEqual(["line", "c1"]);
  // A depot that came too late is told from a depot that is missing.
  const [, , ...late] = found("double-peak", "iki depo geç");
  expect(late.slice(0, 2)).toEqual(["late", "b2"]);
  expect(late[2]).toContain("en başta kursaydın teslimat %94");
  expect(found("last-ferry", "17'nin ağı").slice(2, 4)).toEqual(["boat", "c1"]);
  // Several cities went short: only the largest gap leads.
  const last = play(map("grand-network"), fourth["grand-network"].yalın.steps),
    sizes = gaps(last).map(({ got, need }) => need - got);
  expect(gaps(last).length).toBeGreaterThan(2);
  expect(sizes).toEqual([...sizes].sort((a, b) => b - a));
  expect(found("grand-network", "yalın").slice(2, 4)).toEqual(["line", "c1"]);
  // The stage with the largest gap had enough on paper: the one before it was short.
  expect(found("night-hub", "kapı").slice(2)).toEqual([
    "made",
    "p1",
    "Gize fabrikası her tur 2 paket üretti, 4 gerekiyordu. Önceden depo kur ya da başka fabrikadan hat çiz.",
  ]);
  // A factory next door brings no more than it makes, however wide its line is.
  const near = play(
    map("night-hub"),
    networks["night-hub"]["25 gibi taşı"].steps,
  );
  expect(tightest(near, { id: "c2", stage: 1 })).toMatchObject({
    kind: "made",
    nodes: ["p1"],
  });
  // Nothing goes into the port, so the sign stands there and not at the city.
  const dry = playOut(ready("harbour", ["h1", "c1"]));
  expect(cause(dry, gaps(dry)[0])).toMatchObject({
    kind: "none",
    nodes: ["h1"],
  });
  expect(reason(dry, gaps(dry)[0], cause(dry, gaps(dry)[0]))).toMatch(
    /binasına hat çizmedin\.$/,
  );
});
it("says before paying what a wider line brings", () => {
  const level = map("one-port"),
    s = createState(level);
  for (const step of fourth["one-port"].geniş.steps.slice(0, 4))
    applyCommand(s, command(s, step));
  const e = edge(s, "h1", "c1"),
    wide = { type: "WIDEN_LINE", id: e.id };
  expect(effect(s, wide)).toMatchObject({ more: 0 });
  // The door is offered for what it brings on its own, and only while it is free.
  const { hub, more } = heldBy(s, e),
    door = { type: "FIT_HUB", id: "h1", part: "door" };
  expect(hub.id).toBe("h1");
  expect(more).toBe(playOut(s, [door]).total - playOut(s).total);
  // The answer does not hide behind an empty purse.
  s.credits = 0;
  expect(effect(s, wide)).toMatchObject({ more: 0 });
  s.credits = 100;
  applyCommand(s, door);
  expect(heldBy(s, e)).toBeUndefined();
  expect(effect(s, wide).more).toBeGreaterThan(0);
});
it("asks for what a store really gave, and Van by boat for the gap between trips", () => {
  const storage = (id, name, steps) => {
    const s = play(map(id), steps);
    expect([name, passed(s)]).toEqual([name, true]);
    return mastery(s);
  };
  // A store on the way feeds the fair. The far mill wins as well, without one.
  const far = createState(map("harvest"));
  far.whole = true;
  const near = structuredClone({ ...far, level: undefined });
  near.level = far.level;
  applyCommand(far, {
    type: "BUILD_EDGE",
    from: "p2",
    to: "c1",
    path: route(far, "p2", "c1"),
  });
  applyCommand(near, { type: "PLACE_HUB", store: true, x: 9, y: 5 });
  const [a, b] = [playOut(far), playOut(near)];
  expect([passed(a), mastery(a).met]).toEqual([true, false]);
  expect([passed(b), mastery(b).met]).toEqual([true, true]);
  expect(mastery(b).now).toBe("Panayır: depodan 48/40 paket");
  // Nothing is made up for a game that began before this was counted.
  delete b.drawn;
  expect(mastery(b).met).toBe(false);
  const van = third["last-ferry"];
  expect(storage("last-ferry", "stok", van.stok.steps).met).toBe(true);
  // The land way keeps the goal it always had.
  const land = storage(
    "last-ferry",
    "kıyı yolu Van",
    van["kıyı yolu Van"].steps,
  );
  expect([land.met, land.goal]).toEqual([
    true,
    "Van’a vapur kullanmadan ulaş.",
  ]);
});
it("asks for another way through four levels of the last region", () => {
  const goals = {
    "two-metros": ["ikisine ek", "geniş Yokohama + ek"],
    "one-port": ["iki geçit, limansız", "Parma Milano + kapı"],
    monsoon: ["kuzey + geniş güney", "iki kez taşı"],
    "last-prep": ["merkez + kapı + bir geniş", "iki depo"],
  };
  for (const [id, [does, not]] of Object.entries(goals)) {
    const met = (name) => {
      const s = play(map(id), networks[id][name].steps);
      expect(share(s), name).toBeGreaterThanOrEqual(s.level.pass);
      return mastery(s).met;
    };
    expect([id, met(does), met(not)]).toEqual([id, true, false]);
  }
  // A line that has carried nothing yet does not count.
  const s = createState(map("one-port"));
  const own = fourth["one-port"]["iki geçit, limansız"].steps;
  applyCommand(
    s,
    command(
      s,
      own.find(([, , from]) => from === "p1"),
    ),
  );
  expect(mastery(s)).toMatchObject({
    met: false,
    now: "Korsika fabrikası → Torino hattı henüz paket taşımadı",
  });
});
it("finds the missing star that is the fewest credits away", () => {
  const saved = {},
    stop = ({ id }) =>
      saved[id] ?? { done: false, open: false, best: undefined },
    put = (id, over, more) =>
      (saved[id] = {
        done: true,
        open: true,
        stars: 2,
        best: { stars: 2, spent: starLimit(map(id), 3) + over },
        ...more,
      });
  expect(nearStar(levels, stop)).toBeUndefined();
  put("grand-network", 9);
  put("monsoon", 4);
  put("last-prep", 4);
  expect(nearStar(levels, stop)).toMatchObject({
    level: { id: "monsoon" },
    number: 29,
    less: 4,
  });
  // A run that is still open, a record without its price, and three stars.
  put("monsoon", 4, { done: false });
  put("last-prep", 4, { best: { stars: 2 } });
  expect(nearStar(levels, stop).level.id).toBe("grand-network");
  put("grand-network", 0, { stars: 3 });
  expect(nearStar(levels, stop)).toBeUndefined();
});
// A lost run as it is really played, with the starts of its periods kept on the way.
function lose(id, name) {
  const s = createState(map(id)),
    steps = networks[id][name].steps,
    go = (run, from, each) => {
      const left = steps.filter(([t]) => t >= from);
      while (!run.completed) {
        while (left[0]?.[0] === run.tick) {
          run.speed = 0;
          const c = command(run, left.shift());
          expect(applyCommand(run, c).ok).toBe(true);
        }
        const { stage } = run;
        run.speed = 1;
        tick(run);
        if (stage !== run.stage) each?.(run);
      }
      return run;
    };
  let starts = [];
  go(s, 0, (run) => (starts = keep(starts, run)));
  return { s, starts, start: startFor(starts, gaps(s)[0]), go };
}
it.each([
  // Built before the period, moved in it, and a depot that came too late.
  ["one-port", "geniş", 1],
  ["two-metros", "taşı 56", 1],
  ["double-peak", "iki depo geç", 2],
  ["bosphorus", "ikinci+depo geç", 2],
])("%s goes on from a period exactly as it was: %s", (id, name, stage) => {
  const { s, start, go } = lose(id, name);
  expect(start).toMatchObject({ stage, speed: 0, undo: null });
  const before = structuredClone(start),
    again = go(copy(start), start.tick);
  for (const key of ["tally", "total", "spent", "credits", "nodes", "edges"])
    expect(again[key]).toEqual(s[key]);
  // The kept start is never used up, so a second try begins clean.
  expect(start).toEqual(before);
});
it("lets one other decision in a lost period reach the target", () => {
  const { start } = lose("one-port", "kapı"),
    run = copy(start);
  run.speed = 0;
  const path = cells(run, "p3", "c1", [[15, 2]]),
    build = { type: "BUILD_EDGE", from: "p3", to: "c1", path };
  expect(applyCommand(run, build).ok).toBe(true);
  expect(share(playOut(run))).toBeGreaterThanOrEqual(run.level.pass);
});
it("keeps one start for every period and offers none without a use", () => {
  for (const [id, plans] of Object.entries(networks)) {
    if (!map(id).timed) continue;
    for (const [name, { got }] of Object.entries(plans)) {
      if (got >= map(id).pass) continue;
      const { starts } = lose(id, name);
      expect(new Set(starts.map((s) => s.stage)).size).toBe(starts.length);
      expect(starts.every((s) => s.stage > 0)).toBe(true);
    }
  }
  // On level 18 the depot has to fill before the second period, so no step after that
  // brings anything. Nothing is promised there.
  expect(lose("last-ferry", "17'nin ağı").start).toBeUndefined();
  // Too far behind to be caught up with from any period.
  expect(lose("two-metros", "iki hat").starts).toEqual([]);
});
it("takes back every step of a pause, one after another, at the full price", () => {
  const s = createState(map("one-port")),
    seen = [];
  for (const step of networks["one-port"]["geniş + kapı"].steps) {
    seen.push(structuredClone({ ...s, undo: null }));
    expect(applyCommand(s, command(s, step)).ok).toBe(true);
  }
  // A sale in the same pause comes back as well.
  seen.push(structuredClone({ ...s, undo: null }));
  applyCommand(s, { type: "DELETE_EDGE", id: edge(s, "h1", "c1").id });
  while (s.undo) {
    applyCommand(s, { type: "UNDO" });
    expect({ ...s, undo: null }).toEqual(seen.pop());
  }
  expect(seen).toEqual([]);
  expect([s.credits, s.spent]).toEqual([170, 0]);
  // Once the clock runs, what was built before stays built.
  for (const step of networks["one-port"].geniş.steps.slice(0, 3))
    applyCommand(s, command(s, step));
  s.speed = 1;
  tick(s);
  s.speed = 0;
  expect(validateCommand(s, { type: "UNDO" }).ok).toBe(false);
});
const ready = (id, ...lines) => {
  const s = createState(map(id));
  for (const [from, to] of lines)
    expect(
      applyCommand(s, {
        type: "BUILD_EDGE",
        from,
        to,
        path: route(s, from, to),
      }).ok,
    ).toBe(true);
  return s;
};
it("asks for another way through four earlier levels", () => {
  const goals = {
    "main-artery": ["two branches", "widened"],
    bosphorus: ["vapur doğu+ikinci", "ikinci+depo"],
  };
  for (const [id, names] of Object.entries(goals)) {
    const [does, not] = names.map((name) =>
      play(map(id), networks[id][name].steps),
    );
    // Both are worth three stars, so the goal is a choice and no better result.
    for (const s of [does, not])
      expect([id, passed(s), starsFor(s.level, paid(s))]).toEqual([
        id,
        true,
        3,
      ]);
    expect([id, mastery(does).met, mastery(not).met]).toEqual([
      id,
      true,
      false,
    ]);
    expect([missed(does), missed(not)]).toEqual([false, true]);
  }
  const two = playOut(ready("first-wave", ["p1", "c2"], ["p2", "c2"]));
  expect([share(two), paid(two), mastery(two).met]).toEqual([99, 72, true]);
  const one = ready("first-wave", ["p1", "c2"]),
    [x, y] = one.edges.at(-1).path[8];
  applyCommand(one, { type: "PLACE_HUB", store: true, x, y });
  const stored = playOut(one);
  expect([passed(stored), mastery(stored).met]).toEqual([true, false]);
  // The depot belongs to the line it stands on, the other factory is missing.
  expect(mastery(stored).now).toBe("Kayısı fabrikası → Elazığ hattı yok");
  // Lines alone are no network: nothing has been carried, nothing is connected.
  expect(
    mastery(ready("first-wave", ["p1", "c2"], ["p2", "c2"])),
  ).toMatchObject({
    met: false,
    now: "Fırat fabrikası → Elazığ hattı henüz paket taşımadı",
  });
  expect(mastery(createState(map("last-ferry")))).toMatchObject({
    met: false,
    now: "Van hattı yok",
  });
  // A loss, however it was built, is never held against its goal.
  expect(
    missed(play(map("last-ferry"), third["last-ferry"]["17'nin ağı"].steps)),
  ).toBe(false);
});
it("offers a goal only where the last network shows that it is open", () => {
  const saved = {},
    stop = ({ id }) => saved[id] ?? { done: true, open: true, stars: 3 },
    put = (id, name, more) =>
      (saved[id] = {
        done: true,
        open: true,
        stars: 3,
        state: play(map(id), networks[id][name].steps),
        ...more,
      });
  // Every star is there but no network is known.
  expect(nextGoal(levels, stop)).toBe(-1);
  put("bosphorus", "ikinci+depo");
  // By boat with a gap that is too long, on the waves of today.
  put("last-ferry", "stok geç", {
    state: play(
      today.find((l) => l.id === "last-ferry"),
      waves["last-ferry"]["depo"].steps,
    ),
  });
  expect(levels[nextGoal(levels, stop)].id).toBe("last-ferry");
  put("last-ferry", "kıyı yolu Van");
  expect(levels[nextGoal(levels, stop)].id).toBe("bosphorus");
  put("bosphorus", "ikinci+depo", { done: false });
  expect(nextGoal(levels, stop)).toBe(-1);
});
it("advises after a loss only what can still be done", () => {
  const why = (s) => {
    const [gap] = gaps(s);
    return reason(s, gap, cause(s, gap));
  };
  // Both exits of the only factory are taken.
  const boat = play(map("last-ferry"), third["last-ferry"]["17'nin ağı"].steps);
  expect(why(boat)).toContain("Karşı kıyıya depo kur ya da karadan git.");
  const late = play(map("last-ferry"), third["last-ferry"]["stok geç"].steps);
  expect(why(late)).toContain("Depoyu en başta kursaydın");
  // A second line from the same factory brings nothing more, and that is said.
  expect(why(playOut(ready("harvest", ["p1", "c1"])))).toContain(
    "Değirmen her tur 1 paket üretti, 2 gerekiyordu.",
  );
});
it("counts the seconds a stage really lasts at both speeds", () => {
  const s = createState(map("last-ferry"));
  expect(standing(s)).toBe(
    "6 sn kaldı · Toplam 0 paket eksik kaldı. En fazla 23 paket eksik kalabilir.",
  );
  expect(standing(s, 2)).toMatch(/^3 sn kaldı/);
  s.whole = true;
  s.speed = 1;
  for (let i = 0; i < 20; i++) tick(s);
  expect(standing(s, 1)).toMatch(/^2 sn kaldı/);
  expect(standing(s, 2)).toMatch(/^1 sn kaldı/);
});
it("keeps a level that was won open without the five taps", () => {
  const data = store(),
    save = openSave(data);
  save.openAll();
  expect(save.select("last-ferry", save.state)).toBe(true);
  const own = openSave(data);
  own.best = { stars: 1, spent: 200 };
  own.write(own.state);
  own.openAll();
  expect(["first-ferry", "last-ferry"].map(own.unlocked)).toEqual([
    false,
    true,
  ]);
});
it("shows before paying what a step really changes, whether it helps, is in vain or moves a load", () => {
  const at = (id, name, until, done = []) => {
      const s = createState(map(id)),
        list = [...networks[id][name].steps, ...done];
      s.whole = true;
      const build = () => {
        while (list.length && list[0][0] <= s.tick)
          expect(applyCommand(s, command(s, list.shift())).ok).toBe(true);
      };
      for (build(); s.tick < until; build()) {
        s.speed = 1;
        tick(s);
      }
      return s;
    },
    // Two real games from the same turn, one with the step and one without.
    end = (s, ...list) => {
      const run = structuredClone({ ...s, level: undefined });
      run.level = s.level;
      for (const c of list) expect(applyCommand(run, c).ok).toBe(true);
      while (!run.completed) {
        run.speed = 1;
        tick(run);
      }
      return sums(run);
    },
    real = (s, c) => {
      const [now, then] = [end(s), end(s, c)];
      return Object.fromEntries(
        Object.keys(then)
          .map((id) => [id, then[id].got - (now[id]?.got ?? 0)])
          .filter(([, more]) => more),
      );
    },
    shown = (s, c) => Object.fromEntries(effect(s, c).by);
  // The port sends all it can, so a wider road is in vain and a door is not.
  const port = at("one-port", "geniş", 6, []),
    door = { type: "FIT_HUB", id: "h1", part: "door" },
    wide = { type: "WIDEN_LINE", id: edge(port, "h1", "c2").id };
  expect(shown(port, door)).toEqual(real(port, door));
  expect(effect(port, door).more).toBeGreaterThan(0);
  expect(shown(port, wide)).toEqual({});
  expect(real(port, wide)).toEqual({});
  expect(effect(port, wide).text).toBe("Bölüm sonuna kadar teslimat değişmez.");
  // A factory that goes over to the other city takes from the first one.
  const metros = at("two-metros", "taşı 24", 20),
    line = edge(metros, "p3", "c1"),
    move = {
      type: "REROUTE_EDGE",
      id: line.id,
      to: "c2",
      path: route({ ...metros, edges: [] }, "p3", "c2"),
    },
    before = JSON.stringify(metros),
    { by } = effect(metros, move);
  expect(shown(metros, move)).toEqual(real(metros, move));
  expect(by.get("c1")).toBeLessThan(0);
  expect(by.get("c2")).toBeGreaterThan(0);
  // Looking changes nothing. A step back after it gives all of it back.
  expect(JSON.stringify(metros)).toBe(before);
  const { credits } = metros,
    lines = JSON.stringify(metros.edges);
  applyCommand(metros, move);
  expect(metros.credits).not.toBe(credits);
  applyCommand(metros, { type: "UNDO" });
  expect(metros.credits).toBe(credits);
  expect(JSON.stringify(metros.edges)).toBe(lines);
  // The board shows the two that matter: always the one that loses as well.
  expect([
    ...decisive(
      new Map([
        ["c1", 30],
        ["c2", 20],
        ["c3", -4],
      ]),
    ).keys(),
  ]).toEqual(["c1", "c3"]);
  expect([
    ...decisive(
      new Map([
        ["c1", 3],
        ["c2", 20],
      ]),
    ).keys(),
  ]).toEqual(["c2", "c1"]);
  expect(decisive(new Map()).size).toBe(0);
});
it("points at the one step that helps a short city, and at none without a use", () => {
  const stand = (id, name, turn) => {
      const s = createState(map(id));
      s.whole = true;
      const left = [...networks[id][name].steps];
      while (s.tick < turn || !s.tick) {
        s.speed = 0;
        while (left[0]?.[0] <= s.tick)
          applyCommand(s, command(s, left.shift()));
        s.speed = 1;
        tick(s);
      }
      s.speed = 0;
      return s;
    },
    port = stand("one-port", "geniş", 33),
    was = JSON.stringify(port),
    help = firstHelp(port, "c1");
  expect(help.command).toEqual({ type: "FIT_HUB", id: "h1", part: "door" });
  // It promises what its card does, and looking changes nothing.
  expect(help.more).toBe(effect(port, help.command).more);
  expect(JSON.stringify(port)).toBe(was);
  expect(firstHelp(stand("two-metros", "iki hat", 8), "c1").command.type).toBe(
    "WIDEN_LINE",
  );
  expect(
    firstHelp(stand("monsoon", "bir kez taşı", 68), "c1").command,
  ).toMatchObject({ type: "REROUTE_EDGE", to: "c1" });
  expect(firstHelp(stand("one-port", "kapı", 44), "c1").command).toMatchObject({
    type: "BUILD_EDGE",
    from: "p3",
  });
  // Nothing that cannot be paid, and nothing for a net that wins as it stands.
  port.credits = 0;
  expect(firstHelp(port, "c1")?.command.type).not.toBe("FIT_HUB");
  const won = stand("grand-network", "iki kez taşı", 92);
  expect(firstHelp(won, "c2")).toBeUndefined();
  // Too few boats for good are no wait for the next one.
  expect(passing(stand("harbour", "liman tek başına", 79), "c1")).toBe(false);
  expect(passing(stand("two-metros", "iki hat", 8), "c1")).toBe(false);
});
it("shows both ways that the need goes in Yön Değişimi, and only near the moment", () => {
  const s = createState(map("monsoon")),
    seen = {};
  s.whole = true;
  while (!s.completed) {
    seen[s.tick] = shifting(s)
      ?.map((n) => n.id)
      .join(">");
    s.speed = 1;
    tick(s);
  }
  const at = (...turns) => turns.map((t) => seen[t]);
  expect(at(0, 14, 31, 44, 61, 89)).toEqual(Array(6).fill(undefined));
  // It stands a while before the change and until the next stage begins to run.
  expect(at(15, 29, 30)).toEqual(Array(3).fill("c1>c2"));
  expect(at(45, 59, 60)).toEqual(Array(3).fill("c2>c1"));
});
it("counts what waits on a quay once, out of the store it still belongs to", () => {
  const s = play(map("last-ferry"), []),
    n = s.nodes.find((n) => n.type === "P"),
    lines = s.edges.filter((e) => e.from === n.id);
  expect(lines).toEqual([]);
  expect(ashore(s, n)).toBe(0);
  const port = createState(map("one-port"));
  for (const step of networks["one-port"].geniş.steps.slice(0, 1))
    applyCommand(port, command(port, step));
  const [boat] = port.edges,
    mill = port.nodes.find((n) => n.id === "p1");
  for (let i = 0; i < 4; i++) {
    port.speed = 1;
    tick(port);
  }
  expect(mill.stock).toBeGreaterThan(0);
  expect(ashore(port, mill)).toBe(waits(port, boat));
  expect(ashore(port, mill)).toBeLessThanOrEqual(mill.stock);
});
it("asks the shared mill of level 27 who goes first, or for a depot", () => {
  // The cheapest lines alone are a little short. A free choice brings three stars, the
  // wrong one does not, and the help on the map names the right one.
  const level = map("shared-factory"),
    lines = networks["shared-factory"]["vapur ve kara"].steps,
    got = (...more) => share(play(level, [...lines, ...more]));
  expect(got()).toBeLessThan(level.pass);
  for (const turn of [0, 20, 45])
    expect(got([turn, "first", "p2", "c3"])).toBeGreaterThanOrEqual(level.pass);
  expect(got([0, "first", "p2", "c2"])).toBeLessThan(level.pass);
  const s = createState(level);
  for (const step of lines) applyCommand(s, command(s, step));
  const wrong = effect(s, {
    type: "PUT_FIRST",
    id: edge(s, "p2", "c2").id,
  });
  // The card shows who pays for it before it is chosen.
  expect(wrong.by.get("c3")).toBeLessThan(0);
  s.whole = true;
  while (s.tick < 50) {
    s.speed = 1;
    tick(s);
  }
  s.speed = 0;
  expect(firstHelp(s, "c3").command).toEqual({
    type: "PUT_FIRST",
    id: edge(s, "p2", "c3").id,
  });
});

it("keeps what went missing apart from what may go missing", () => {
  // Two levels, two limits: no number is part of the sentence itself.
  const told = ["last-ferry", "rush-hour"].map((id) => {
    const s = playOut(createState(map(id))),
      [lack, limit] = totals(s).match(/\d+/g).map(Number);
    expect(passed(s)).toBe(false);
    expect(lack).toBeGreaterThan(limit);
    return totals(s).replace(/\d+/g, "N");
  });
  expect(new Set(told)).toEqual(
    new Set([
      "Toplam N paket eksik kaldı. En fazla N paket eksik kalabilirdi.",
    ]),
  );
});
it("gives numbers the ending they are read with", () => {
  expect([0, 1, 2, 3, 6, 9, 10, 20, 24, 100].map(toNumber)).toEqual([
    "0’a",
    "1’e",
    "2’ye",
    "3’e",
    "6’ya",
    "9’a",
    "10’a",
    "20’ye",
    "24’e",
    "100’e",
  ]);
  expect([1, 12].map(needed)).toEqual([
    "1 kredi daha gerekiyor.",
    "12 kredi daha gerekiyor.",
  ]);
});
