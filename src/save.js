import {
  addHub,
  capOf,
  rackOf,
  sums,
  vacant,
  passed,
  hubsLeft,
  isActive,
  createState,
  rateOf,
  sails,
  started,
  validateCommand,
  widening,
} from "./game.js";
import { rules } from "./config.js";
import { doors, levels } from "./levels.js";
import { fund, here, lastKey, region, runsKey, saveKey } from "./region.js";
import { makeEndless, randomSeed } from "./endless.js";
import { former } from "./short.js";
import { vowIn } from "./vow.js";
import { shiftKey } from "./shift.js";
// Which of the two games is saved, set again each time a save is opened.
// Opens every level for trying them. Not part of the save, so no star comes from it.
const openKey = "griduza.open";
let first, key, backup;
export const volumeDefaults = { effects: 80, ambience: 40, music: 45 };
const defaults = { guide: true, sound: true, reduced: false };
const integer = (x) => Number.isSafeInteger(x) && x >= 0;
// An endless map is its seed and the rules it grows by, nothing else.
export const mapOf = (s) => ({ seed: s.seed, version: s.levelVersion });
export const sameMap = (a, b) =>
  !!a && !!b && a.seed === b.seed && a.version === b.version;
const goodSeed = (x) => integer(x) && x > 0 && x < 2147483647;
// What a player keeps beside the game must never cost the game itself, so
// anything that does not read is left out.
const readMap = (x) =>
  goodSeed(x?.seed) && [1, 2, 3].includes(x.version)
    ? { seed: x.seed, version: x.version }
    : undefined;
// Totals only grow, and every finished week has one.
const readWeeks = (list, length, total) =>
  Array.isArray(list) &&
  list.length === length &&
  [...list, total].every((v, i) => integer(v) && v >= (list[i - 1] ?? 0))
    ? list
    : undefined;
function readLast(x) {
  const map = readMap(x);
  return map &&
    integer(x.total) &&
    x.week > 0 &&
    x.week <= 30 &&
    integer(x.week)
    ? {
        ...map,
        week: x.week,
        total: x.total,
        weeks:
          readWeeks(x.weeks, x.week - 1, x.total) ??
          readWeeks(x.weeks, x.week, x.total),
      }
    : undefined;
}
const lastOf = (s) => ({
  ...mapOf(s),
  week: s.stage + 1,
  total: s.total,
  weeks: s.weeks,
});
function check(ok) {
  if (!ok) throw Error("Geçersiz kayıt");
}
const cells = (e) => " " + e.path.join(" ") + " ";
// The periods of a timed level add up to its turns and to every package it delivered.
function checkPeriods(level, s) {
  const { tally, stage, stageTicks } = s,
    { ticks } = level.stages[stage],
    // A lost level may end in the middle of a stage.
    ended = passed({ ...s, level })
      ? stage === level.stages.length - 1 && stageTicks === ticks
      : stageTicks <= ticks,
    all = (list, k) => list.reduce((v, c) => v + c[k], 0);
  check(
    Array.isArray(tally) &&
      tally.length === level.stages.length &&
      tally.every((period, i) =>
        Object.entries(period).every(
          ([id, { got, need, short }]) =>
            [got, need, short].every(integer) &&
            got <= need &&
            need ===
              level.stages[i].demand[id] *
                (i < stage
                  ? level.stages[i].ticks
                  : i > stage
                    ? 0
                    : stageTicks),
        ),
      ),
  );
  // Kept since 1.5.12. A game from before has none, and none is made up.
  check(
    s.drawn === undefined ||
      (Array.isArray(s.drawn) &&
        s.drawn.length === tally.length &&
        s.drawn.every(integer)),
  );
  check(
    (s.completed ? ended : stageTicks < ticks) &&
      s.tick === all(level.stages.slice(0, stage), "ticks") + stageTicks &&
      s.total === all(Object.values(sums(s)), "got"),
  );
}
// Validate one level's state and return a paused copy of it.
function decodeState(level, saved) {
  // Saves made before endless mode lack its fields.
  const s = {
    earned: level.timed
      ? 0
      : (saved.stage + Number(!!saved.notice)) * rules.reward,
    gifts: { hub: 0, bridge: 0 },
    stageTicks: 0,
    choosing: false,
    lost: null,
    edited: false,
    peak: 0,
    ...saved,
    nodes: saved.nodes.map((n) => ({ wait: 0, ...n })),
  };
  check(
    s?.schema === 1 &&
      s.levelId === level.id &&
      s.levelVersion === level.version,
  );
  check(
    [
      s.tick,
      s.stage,
      s.total,
      s.spent,
      s.peak,
      s.credits,
      s.stageDelivered,
      s.nextId,
      s.pressure,
      s.clearTicks,
      s.earned,
      s.stageTicks,
      s.gifts.hub,
      s.gifts.bridge,
    ].every(integer),
  );
  const stage = level.stages[s.stage];
  check(
    stage &&
      s.total >= s.stageDelivered &&
      s.nextId >= 1 &&
      s.grant === (level.grant ?? rules.grant),
  );
  check(
    typeof s.edited === "boolean" &&
      typeof s.completed === "boolean" &&
      typeof s.bottleneck === "boolean" &&
      (!s.completed ||
        s.lost ||
        level.timed ||
        s.stage === level.stages.length - 1),
  );
  check(
    [s.notice, s.elapsed, s.carry].every((x) => Number.isFinite(x) && x >= 0) &&
      s.notice <= rules.noticeMs &&
      (!s.notice || level.stages[s.stage + 1]) &&
      s.carry < rules.tickMs,
  );
  check(typeof s.choosing === "boolean");
  check(!s.gate || (s.gate === true && level.gate));
  check(
    level.endless
      ? s.stageTicks <= rules.weekTicks
      : !s.choosing &&
          !s.lost &&
          !s.gifts.hub &&
          !s.gifts.bridge &&
          s.earned ===
            (level.timed ? 0 : s.stage + Number(!!s.notice)) * rules.reward +
              (level.hold && s.stage ? fund : 0) &&
          (!level.hold || !s.stage === !s.way),
  );
  check(s.credits + s.spent === s.grant + s.earned);
  if (level.timed) checkPeriods(level, s);
  check(
    Array.isArray(s.history) &&
      s.history.length <= 10 &&
      s.history.every(
        (h) =>
          integer(h.delivered) &&
          integer(h.demand) &&
          h.delivered <= h.demand &&
          h.flows &&
          Object.values(h.flows).every(integer),
      ),
  );
  check(
    s.ratio === null ||
      (Number.isFinite(s.ratio) && s.ratio >= 0 && s.ratio <= 1),
  );
  const board = createState(level),
    ready = board.edges;
  board.edges = [];
  board.credits = s.grant + s.earned;
  board.gifts = s.gifts;
  board.gate = !!s.gate;
  check(Array.isArray(s.nodes) && s.nodes.length >= board.nodes.length);
  for (const n of s.nodes.slice(board.nodes.length)) {
    check(n.built === true && /^b[1-9]\d?$/.test(n.id));
    check(board.nodes.every((other) => other.id !== n.id));
    // A depot stands where a line was. Those lines are not on the board yet.
    check(
      n.store
        ? level.timed && n.store === true && vacant(board, [n.x, n.y])
        : validateCommand(board, { ...n, type: "PLACE_HUB" }).ok,
    );
    check(!n.paid || level.endless);
    addHub(board, n, n.id);
  }
  check(hubsLeft(board) >= 0);
  let cost = s.gate ? level.gate.price : 0;
  for (const [i, n] of board.nodes.entries()) {
    const saved = s.nodes[i],
      demand = stage.demand[n.id] ?? 0;
    check(
      saved.id === n.id &&
        saved.type === n.type &&
        saved.x === n.x &&
        saved.y === n.y,
    );
    check(!saved.upgraded || (n.type === "H" && saved.upgraded === true));
    if (saved.upgraded) cost += rules.upgrade;
    if (saved.paid) cost += rules.hubPrice;
    if (n.store) cost += rules.store.price;
    if (saved.part !== undefined) {
      check(
        validateCommand(
          { ...board, credits: Infinity },
          { type: "FIT_HUB", id: n.id, part: saved.part },
        ).ok,
      );
      cost += rules.part.price;
    }
    n.rate = rateOf(stage, n);
    n.demand = demand;
    n.active = isActive(n);
    check(
      saved.active === n.active &&
        saved.demand === demand &&
        saved.rate === rateOf(stage, n),
    );
    check(
      saved.cap ===
        n.cap + (saved.upgraded ? rules.upgradeCap : 0) + rackOf(saved) &&
        integer(saved.stock) &&
        integer(saved.wait) &&
        [undefined, 0, 1, 2].includes(saved.ahead) &&
        saved.stock <= saved.cap &&
        integer(saved.rr),
    );
  }
  check(Array.isArray(s.edges) && s.edges.length <= 60);
  let id = 0;
  for (const edge of s.edges) {
    const result = validateCommand(board, { ...edge, type: "BUILD_EDGE" });
    // A depot cuts a ready line in two, and both parts stay free.
    const lane = edge.wide ? widening(edge) : 0,
      free = ready.some((e) =>
        level.timed && edge.cost === lane
          ? cells(e).includes(cells(edge))
          : e.id === edge.id && String(e.path) === String(edge.path),
      );
    check(
      result.ok &&
        (!edge.wide ||
          level.endless ||
          (level.wide && !sails(level, edge.path))) &&
        edge.cost === (free ? 0 : result.cost) + lane &&
        // One line of each building may go first, in the timed levels.
        (edge.first === undefined ||
          (edge.first === true &&
            level.timed &&
            s.edges.filter((e) => e.first && e.from === edge.from).length ===
              1)) &&
        integer(edge.id) &&
        edge.id > id &&
        edge.id < s.nextId,
    );
    check(
      edge.cap ===
        capOf(
          board,
          edge.path,
          board.nodes.find((n) => n.id === edge.to),
        ) *
          (edge.wide ? 2 : 1) &&
        integer(edge.flow) &&
        edge.flow <= edge.cap,
    );
    id = edge.id;
    cost += edge.cost;
    board.edges.push(edge);
  }
  check(cost <= s.spent);
  const weeks = readWeeks(
    s.weeks,
    s.stage + Number(s.choosing || (s.completed && !s.lost)),
    s.total,
  );
  // Only a week that is counted from its first turn can be compared later.
  const got = level.endless && !s.stageTicks ? {} : undefined;
  return {
    ...s,
    gate: board.gate,
    weeks,
    got,
    trial: undefined,
    // The promised city, only if this map really offers it.
    vow: vowIn(level, s.vow),
    level,
    speed: 0,
    undo: null,
  };
}
function decodeBest(best) {
  if (!best) return null;
  check(integer(best.spent) && integer(best.stars) && best.stars <= 3);
  return best;
}
// Endless maps are not stored. Their seed builds the same map again.
const find = (id, seed, version, way) =>
  id === "seasons" && here()
    ? region(way)
    : id === "endless"
      ? makeEndless(
          seed ?? randomSeed(),
          [1, 2].includes(version) ? version : undefined,
        )
      : begun(
          levels.find((l) => l.id === id),
          version,
        );
// A map that was drawn again keeps its old shape for a game that was begun on it.
const begun = (level, version) => {
  const map = version && level && former(level, version);
  return map && map !== level && map.version === version
    ? { ...map, now: level }
    : level;
};
// The first level stays at the root because older saves and the Android store expect it there.
// Every other level lives in "levels", keyed by id.
function decode(raw) {
  const data = JSON.parse(raw);
  if (data?.schemaVersion > 1) return { future: true };
  check(data.schemaVersion === 1);
  check(
    Object.keys(defaults).every((k) => typeof data.settings[k] === "boolean"),
  );
  for (const key of Object.keys(volumeDefaults)) {
    const v = data.settings[key];
    if (!Number.isInteger(v) || v < 0 || v > 100) delete data.settings[key];
  }
  const stored = {
    ...data.levels,
    [first.id]: { state: data.state, best: data.best },
  };
  const active = data.active ?? first.id;
  const records = {};
  for (const id of [...Object.keys(stored), active]) {
    const { state, best } = stored[id] ?? {};
    if (id === "endless" && state) check(goodSeed(state.seed));
    const level = find(id, state?.seed, state?.levelVersion, state?.way);
    if (!level || state?.levelVersion > level.version) return { future: true };
    // A redrawn map cannot continue an old game. Only that game is dropped.
    const usable = state && !(state.levelVersion < level.version);
    records[id] = {
      state: usable ? decodeState(level, state) : null,
      // A missing total must not break the journey or discard a playable run.
      best: id === "endless" && !integer(best?.total) ? null : decodeBest(best),
    };
    if (id === "endless")
      Object.assign(records[id], {
        keep: readMap(stored[id]?.keep),
        last: readLast(stored[id]?.last),
      });
  }
  return { settings: data.settings, active, records };
}
const pack = (s) => ({
  ...s,
  level: undefined,
  got: undefined,
  trial: undefined,
  speed: 0,
  undo: null,
});
function encode(settings, active, records) {
  const { [first.id]: root, ...others } = records;
  return JSON.stringify({
    schemaVersion: 1,
    savedAt: new Date().toISOString(),
    settings,
    best: root?.best ?? null,
    state: pack(root?.state ?? createState(first)),
    active,
    levels: Object.fromEntries(
      Object.entries(others).map(([id, { state, ...rest }]) => [
        id,
        { state: state && pack(state), ...rest },
      ]),
    ),
  });
}
// The first argument is kept for callers that still pass the opening level. The
// settings are those the player had in the other game a moment ago.
export function openSave(_first, storage, brought) {
  [first] = levels;
  key = here() ? saveKey : "griduza.intro";
  backup = key + ".backup";
  function read(k) {
    const raw = storage.getItem(k);
    if (raw === null) return {};
    try {
      return { ...decode(raw), raw };
    } catch {
      return { broken: true };
    }
  }
  let current,
    status = "new",
    closed = false,
    all = false,
    real = null,
    // What this tab read or wrote last.
    mine;
  try {
    storage ??= window.localStorage;
    all = !!storage.getItem(openKey);
    current = read(key);
    mine = current.raw;
    if (current.broken || !current.raw) current = read(backup);
    if (current.future) status = "future";
    else if (current.records)
      status = current.raw === storage.getItem(key) ? "loaded" : "backup";
    else if (storage.getItem(key) !== null) status = "broken";
  } catch {
    status = "unavailable";
  }
  // Without a look at what is stored nothing may be written over it. A single write
  // that failed later is tried again with the next one.
  const unread = status === "unavailable";
  const records = current?.records ?? {};
  let active = current?.active ?? first.id;
  const record = (id) => (records[id] ??= { state: null, best: null });
  const save = {
    status,
    state: record(active).state ?? createState(find(active)),
    settings: {
      ...defaults,
      ...volumeDefaults,
      ...current?.settings,
      ...brought,
    },
    get best() {
      return record(active).best;
    },
    set best(value) {
      record(active).best = value;
    },
    // The one endless map the player keeps. The running game is not touched.
    get keep() {
      return records.endless?.keep;
    },
    keepMap(map, s) {
      const own = record("endless"),
        old = own.keep;
      own.keep = map;
      if (save.write(s)) return true;
      own.keep = old;
      return false;
    },
    // The endless run that was finished last. A save from before knows it only
    // from the finished network itself.
    get last() {
      const own = records.endless;
      return (
        own?.last ?? (own?.state?.completed ? lastOf(own.state) : undefined)
      );
    },
    // The finished game while one of its weeks is tried again. This is the only border
    // between the two: until it is let go, nothing but the finished game is stored.
    hold(state, s) {
      real = state;
      record(s.levelId).state = real ?? s;
    },
    file(s) {
      record("endless").last = lastOf(s);
    },
    bestOf: (id) => records[id]?.best ?? null,
    stateOf: (id) => records[id]?.state ?? null,
    started: (id) => {
      const s = records[id]?.state;
      return !!s && !s.completed && started(s);
    },
    openAll() {
      all = !all;
      try {
        if (all) storage.setItem(openKey, 1);
        else storage.removeItem(openKey);
      } catch {
        // Then it lasts as long as this page.
      }
      return all;
    },
    get tester() {
      return all;
    },
    unlocked(id) {
      if (all) return true;
      const { won, open } = doors[id] ?? {},
        i = levels.findIndex((l) => l.id === id);
      // A level that was really finished stays open, however it was opened.
      return (
        i === 0 ||
        [id, won, levels[i - 1]?.id].some(save.bestOf) ||
        (!!open && save.unlocked(open))
      );
    },
    // Store the current level, then make another one active. This save is over then,
    // and the next game opens one of its own.
    // A finished network is only kept to look at it again. A picked endless map
    // starts from nothing and takes the place of the running game.
    select(id, s, look, map) {
      if (!save.unlocked(id) || !save.write(s)) return false;
      const old = active,
        target = record(id),
        previous = target.state,
        { last } = target;
      active = id;
      if (id === "endless") target.last = save.last;
      if (map) target.state = createState(find(id, map.seed, map.version));
      else if (!look && previous?.completed) target.state = null;
      if (!save.write()) {
        active = old;
        Object.assign(target, { state: previous, last });
        return false;
      }
      closed = true;
      return true;
    },
    close: () => (closed = true),
    write(s) {
      if (closed) return true;
      if (unread || ["broken", "future"].includes(save.status)) return false;
      try {
        if (s) record(s.levelId).state = real ?? s;
        const raw = encode(save.settings, active, records);
        check(!decode(raw).future);
        const old = read(key);
        if (old.future) {
          save.status = "future";
          return false;
        }
        if (old.records) storage.setItem(backup, old.raw);
        storage.setItem(key, raw);
        check(storage.getItem(key) === raw);
        mine = raw;
        save.status = "saved";
        return true;
      } catch {
        save.status = "unavailable";
        return false;
      }
    },
    // Back to the first launch: levels, records and settings. The page must reload
    // afterwards. A fresh save is written because the Android store cannot delete.
    eraseAll() {
      try {
        const raw = encode(defaults, first.id, {});
        storage.setItem(backup, raw);
        storage.setItem(key, raw);
        check(storage.getItem(key) === raw);
        for (const k of [
          saveKey,
          saveKey + ".backup",
          runsKey,
          lastKey,
          openKey,
          shiftKey,
        ])
          storage.removeItem?.(k);
        closed = true;
        return true;
      } catch {
        return false;
      }
    },
    // Another tab has written: this one is behind and must not write any more.
    overtaken(event) {
      if (event.key !== key || event.newValue === event.oldValue) return false;
      // The page before this one saved on its way out, and the word of it comes late.
      // This tab has already read that very save, so nothing newer waits.
      // Storage access can be revoked after the event has been queued.
      let latest = event.newValue;
      try {
        latest = storage.getItem(key);
      } catch {
        // The notification still carries the value written by the other tab.
      }
      if (latest === mine) return false;
      closed = true;
      return true;
    },
    discardBroken() {
      if (save.status === "broken") save.status = "new";
    },
  };
  return save;
}
