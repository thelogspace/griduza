import { createState, validateCommand } from "./game.js";
import { rules } from "./config.js";
const key = "griduza.intro",
  backup = key + ".backup";
const defaults = { guide: true, sound: true, reduced: false };
const integer = (x) => Number.isSafeInteger(x) && x >= 0;
function check(ok) {
  if (!ok) throw Error("Geçersiz kayıt");
}
function decode(level, raw) {
  const data = JSON.parse(raw);
  if (data?.schemaVersion > 1 || data?.state?.levelVersion > level.version)
    return { future: true };
  const s = data.state;
  check(
    data.schemaVersion === 1 &&
      s.schema === 1 &&
      s.levelId === level.id &&
      s.levelVersion === level.version,
  );
  check(
    Object.keys(defaults).every((k) => typeof data.settings[k] === "boolean"),
  );
  check(
    [
      s.tick,
      s.stage,
      s.total,
      s.spent,
      s.credits,
      s.stageDelivered,
      s.nextId,
      s.pressure,
      s.clearTicks,
    ].every(integer),
  );
  const stage = level.stages[s.stage];
  check(
    stage &&
      s.total >= s.stageDelivered &&
      s.nextId >= 1 &&
      s.grant === rules.grant,
  );
  check(
    typeof s.completed === "boolean" &&
      typeof s.bottleneck === "boolean" &&
      (!s.completed || s.stage === level.stages.length - 1),
  );
  check(
    [s.notice, s.elapsed, s.carry].every((x) => Number.isFinite(x) && x >= 0) &&
      s.notice <= rules.noticeMs &&
      (!s.notice || level.stages[s.stage + 1]) &&
      s.carry < rules.tickMs,
  );
  check(
    s.credits + s.spent ===
      s.grant + (s.stage + Number(!!s.notice)) * rules.reward,
  );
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
  const board = createState(level);
  board.credits = s.grant + (s.stage + Number(!!s.notice)) * rules.reward;
  check(Array.isArray(s.nodes) && s.nodes.length === board.nodes.length);
  let cost = 0;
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
    n.active = n.type !== "C" || demand > 0;
    check(
      saved.active === n.active &&
        saved.demand === demand &&
        saved.rate === (n.type === "P" ? stage.rate : 0),
    );
    check(
      saved.cap === n.cap + (saved.upgraded ? 8 : 0) &&
        integer(saved.stock) &&
        saved.stock <= saved.cap &&
        integer(saved.rr),
    );
  }
  check(Array.isArray(s.edges) && s.edges.length <= 24);
  let id = 0;
  for (const edge of s.edges) {
    const result = validateCommand(board, { ...edge, type: "BUILD_EDGE" });
    check(
      result.ok &&
        result.cost === edge.cost &&
        integer(edge.id) &&
        edge.id > id &&
        edge.id < s.nextId,
    );
    check(
      edge.cap ===
        (board.nodes.find((n) => n.id === edge.to).type === "H"
          ? rules.trunk
          : rules.branch) &&
        integer(edge.flow) &&
        edge.flow <= edge.cap,
    );
    id = edge.id;
    cost += edge.cost;
    board.edges.push(edge);
  }
  check(cost <= s.spent);
  if (data.best)
    check(
      integer(data.best.spent) &&
        integer(data.best.stars) &&
        data.best.stars <= 3,
    );
  return { ...data, state: { ...s, level, speed: 0, undo: null } };
}
export function openSave(level, storage) {
  function read(k) {
    const raw = storage.getItem(k);
    if (raw === null) return {};
    try {
      return { ...decode(level, raw), raw };
    } catch {
      return { broken: true };
    }
  }
  let current,
    status = "new";
  try {
    storage ??= window.localStorage;
    current = read(key);
    if (current.broken || !current.raw) current = read(backup);
    if (current.future) status = "future";
    else if (current.state)
      status = current.raw === storage.getItem(key) ? "loaded" : "backup";
    else if (storage.getItem(key) !== null) status = "broken";
  } catch {
    status = "unavailable";
  }
  const save = {
    status,
    state: current?.state ?? createState(level),
    settings: { ...defaults, ...current?.settings },
    best: current?.best ?? null,
    write(s) {
      if (["broken", "future", "unavailable"].includes(save.status))
        return false;
      try {
        const raw = JSON.stringify({
          schemaVersion: 1,
          savedAt: new Date().toISOString(),
          settings: save.settings,
          best: save.best,
          state: { ...s, level: undefined, speed: 0, undo: null },
        });
        check(!decode(level, raw).future);
        const old = read(key);
        if (old.future) {
          save.status = "future";
          return false;
        }
        if (old.state) storage.setItem(backup, old.raw);
        storage.setItem(key, raw);
        check(storage.getItem(key) === raw);
        save.status = "saved";
        return true;
      } catch {
        save.status = "unavailable";
        return false;
      }
    },
    discardBroken() {
      if (save.status === "broken") save.status = "new";
    },
  };
  return save;
}
