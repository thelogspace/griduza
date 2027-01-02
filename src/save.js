import {
  addHub,
  addLab,
  shelve,
  opened,
  capOf,
  rackOf,
  sums,
  vacant,
  passed,
  hubsLeft,
  isActive,
  node,
  createState,
  rateOf,
  sails,
  started,
  starsFor,
  validateCommand,
  widening,
} from "./game.js";
import { rules } from "./config.js";
import { doors, levels } from "./levels.js";
import { fund, here, region } from "./region.js";
import {
  counted,
  lengthen,
  makeEndless,
  randomSeed,
  weeks,
} from "./endless.js";
import { vowIn } from "./vow.js";
import { keys, spareOf } from "./storage.js";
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
  goodSeed(x?.seed) && x.version === 1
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
    x.week <= weeks &&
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
const lastOf = (s) => ({ ...mapOf(s), ...counted(s), weeks: s.weeks });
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
  check(
    Array.isArray(s.drawn) &&
      s.drawn.length === tally.length &&
      s.drawn.every(integer),
  );
  check(
    (s.completed ? ended : stageTicks < ticks) &&
      s.tick === all(level.stages.slice(0, stage), "ticks") + stageTicks &&
      s.total === all(Object.values(sums(s)), "got"),
  );
}
// Validate one level's state and return a paused copy of it.
function decodeState(level, saved) {
  const s = { ...saved };
  check(
    s.schema === 1 &&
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
  // The weeks after the thirtieth are made again from the seed.
  if (level.endless) check(s.stage <= Math.floor(s.tick / rules.weekTicks));
  if (
    level.endless &&
    (s.stage >= weeks || (s.choosing && s.stage > weeks - 2))
  )
    lengthen(level, s.stage);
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
        s.stage === (level.endless ? weeks : level.stages.length) - 1),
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
  board.stage = s.stage;
  board.credits = s.grant + s.earned;
  board.gifts = s.gifts;
  board.gate = !!s.gate;
  check(Array.isArray(s.nodes) && s.nodes.length >= board.nodes.length);
  for (const n of s.nodes.slice(board.nodes.length)) {
    check(board.nodes.every((other) => other.id !== n.id));
    if (n.type === "R") {
      check(n.id === "lab" && ["need", "wave"].includes(n.mode));
      check(validateCommand(board, { ...n, type: "PLACE_LAB" }).ok);
      addLab(board, n);
      continue;
    }
    check(n.built === true && /^b[1-9]\d?$/.test(n.id));
    // A depot stands where a line was. Those lines are not on the board yet.
    check(
      n.store
        ? opened(board, "store") &&
            n.store === true &&
            vacant(board, [n.x, n.y])
        : validateCommand(board, { ...n, type: "PLACE_HUB" }).ok,
    );
    check(!n.paid || level.endless);
    addHub(board, n, n.id);
  }
  check(hubsLeft(board) >= 0);
  shelve(board);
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
    if (n.type === "R") cost += rules.lab.price;
    if (saved.relay !== undefined) {
      check(saved.relay === true && opened(board, "relay") && n.type === "C");
      n.relay = true;
      cost += rules.relay.price;
    }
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
    n.active = isActive(board, n);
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
        saved.stock <= (n.store ? 2 * rules.store.cap : saved.cap) &&
        integer(saved.rr),
    );
  }
  check(Array.isArray(s.joints) && s.joints.length <= 40);
  for (const { id, type, x, y, rr, ahead, active } of s.joints) {
    check(
      /^j[1-9]\d?$/.test(id) &&
        type === "J" &&
        active === true &&
        opened(board, "joints") &&
        vacant(board, [x, y]) &&
        integer(rr) &&
        [undefined, 0, 1, 2].includes(ahead) &&
        board.joints.every((other) => other.id !== id),
    );
    board.joints.push({ id, type, x, y, rr, active });
  }
  check(Array.isArray(s.edges) && s.edges.length <= 90);
  let id = 0;
  for (const edge of s.edges) {
    const result = validateCommand(board, { ...edge, type: "BUILD_EDGE" });
    // A depot cuts a ready line in two, and both parts stay free.
    const lane = edge.wide ? widening(edge) : 0,
      free = ready.some((e) =>
        edge.cost === lane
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
            s.edges.filter((e) => e.first && e.from === edge.from).length ===
              1)) &&
        integer(edge.id) &&
        edge.id > id &&
        edge.id < s.nextId,
    );
    id = edge.id;
    cost += edge.cost;
    board.edges.push(edge);
  }
  // What a line carries is known only now that all of them lie.
  for (const e of s.edges)
    check(
      e.cap === capOf(board, e.path, node(board, e.to)) * (e.wide ? 2 : 1) &&
        integer(e.flow) &&
        e.flow <= e.cap,
    );
  for (const j of board.joints)
    check(["from", "to"].every((k) => s.edges.some((e) => e[k] === j.id)));
  check(cost <= s.spent);
  const totals = readWeeks(
    s.weeks,
    Math.min(weeks, s.stage + Number(s.choosing || (s.completed && !s.lost))),
    s.total,
  );
  // Only a week that is counted from its first turn can be compared later.
  const got = level.endless && !s.stageTicks ? {} : undefined;
  return {
    ...s,
    gate: board.gate,
    weeks: totals,
    got,
    trial: undefined,
    // The promised city, only if this map really offers it.
    vow: vowIn(level, s.vow),
    level,
    speed: 0,
    undo: null,
  };
}
function decodeBest(best, level) {
  if (!best) return null;
  check(integer(best.spent) && integer(best.stars) && best.stars <= 3);
  // The limit of the last map went up in 1.5.26. What was stored before is a real win
  // with its real price, so it counts by the new limit too. Stars never go down.
  return level.id === "grand-network"
    ? { ...best, stars: Math.max(best.stars, starsFor(level, best.spent)) }
    : best;
}
// Endless maps are not stored. Their seed builds the same map again.
const find = (id, seed, way) =>
  id === "seasons" && here()
    ? region(way)
    : id === "endless"
      ? makeEndless(seed ?? randomSeed())
      : levels.find((l) => l.id === id);
// A game that was begun before the waves of its map changed is played to its end with
// the waves it began with. Starting over brings the new ones. An old stage is one word
// for its turns, one for the factories and one for the cities, a digit for each.
export const begun = (level, version) => {
  const was = [level.was ?? []].flat().find((w) => w.version === version),
    digits = (word, type) =>
      Object.fromEntries(
        level.nodes
          .filter((n) => n.type === type)
          .map((n, i) => [n.id, Number(word[i])]),
      );
  return was
    ? {
        ...level,
        ...was,
        // The new words speak about the new waves only.
        why: undefined,
        turn: undefined,
        end: "Bütün şehirler paketini aldı.",
        now: level,
        stages: was.stages.map((line, i) => {
          const [ticks, rate, demand] = line.split(" ");
          return {
            name: i + 1 + ". aşama",
            ticks: Number(ticks),
            rate: digits(rate, "P"),
            demand: digits(demand, "C"),
          };
        }),
      }
    : level;
};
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
  const { active, levels: stored } = data,
    records = {};
  for (const id of new Set([...Object.keys(stored), active])) {
    const { state, best, keep, last } = stored[id] ?? {};
    if (id === "endless" && state) check(goodSeed(state.seed));
    const today = find(id, state?.seed, state?.way);
    if (!today || state?.levelVersion > today.version) return { future: true };
    const level = begun(today, state?.levelVersion);
    // A redrawn map cannot continue an old game. Only that game is dropped.
    const usable = state && state.levelVersion === level.version;
    records[id] = {
      state: usable ? decodeState(level, state) : null,
      // A missing total must not break the journey or discard a playable run.
      best:
        id === "endless" && !integer(best?.total)
          ? null
          : decodeBest(best, today),
      ...(id === "endless" && { keep: readMap(keep), last: readLast(last) }),
    };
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
const encode = (settings, active, records) =>
  JSON.stringify({
    schemaVersion: 1,
    savedAt: new Date().toISOString(),
    settings,
    active,
    levels: Object.fromEntries(
      Object.entries(records).map(([id, { state, ...rest }]) => [
        id,
        { state: state && pack(state), ...rest },
      ]),
    ),
  });
// The settings are those the player had in the other game a moment ago.
export function openSave(storage, brought) {
  const [first] = levels,
    key = here() ? keys.seasons : keys.campaign,
    backup = spareOf(key);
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
    all = !!storage.getItem(keys.open);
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
    // The endless run that was finished last.
    get last() {
      return records.endless?.last;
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
        if (all) storage.setItem(keys.open, 1);
        else storage.removeItem(keys.open);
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
        previous = target.state;
      active = id;
      if (map) target.state = createState(find(id, map.seed));
      // Thirty weeks that were won can go on, until another map takes their place.
      else if (
        !look &&
        previous?.completed &&
        !(previous.level.endless && !previous.lost)
      )
        target.state = null;
      if (!save.write()) {
        active = old;
        target.state = previous;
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
    // afterwards.
    eraseAll() {
      try {
        for (const k of Object.values(keys)) {
          storage.removeItem(k);
          storage.removeItem(spareOf(k));
        }
        check(storage.getItem(key) === null);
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
