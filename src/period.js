// The last starts of a timed level's periods, to take one decision again after a loss.
// They are real copies from this session, taken before the first step of their period.
import { missed, playOut, rateOf, route, sums, passed } from "./game.js";
import { element } from "./dom.js";
import { course } from "./crates.js";
export const copy = ({ level, ...state }) => ({
  ...structuredClone({ ...state, undo: null, speed: 0 }),
  level,
});
const total = (list, of) => list.reduce((v, x) => v + of(x), 0),
  got = (s) => total(Object.values(sums(s)), (c) => c.got);
// Whether the target could still be met from here if nothing ever stood in the way.
export function open(s) {
  let need = total(Object.values(sums(s)), (c) => c.need),
    came = got(s),
    ready = total(s.nodes, (n) => n.stock);
  for (const a of s.level.stages.slice(s.stage)) {
    const wish = total(Object.values(a.demand), (v) => v),
      made = total(s.nodes, (n) => (n.type === "P" ? rateOf(a, n) : 0));
    for (let i = 0; i < a.ticks; i++) {
      const gone = Math.min(wish, (ready += made));
      ready -= gone;
      came += gone;
      need += wish;
    }
  }
  return Math.floor((100 * came) / need) >= s.level.pass;
}
// Two starts are kept, and none that could not be won any more.
export const keep = (starts, s) =>
  open(s) ? [...starts, copy(s)].slice(-2) : starts;
// Whether any single step from here brings more than going on as it is.
function worth(s) {
  const now = got(playOut(s)),
    ends = (type) => s.nodes.filter((n) => n.type !== type);
  return [
    ...s.edges.flatMap(({ id, path }) => {
      const [x, y] = path[path.length >> 1];
      return [
        { type: "WIDEN_LINE", id },
        { type: "PUT_FIRST", id },
        { type: "PLACE_HUB", store: true, x, y },
      ];
    }),
    ...ends("P").map(({ id }) => ({ type: "FIT_HUB", id, part: "door" })),
    ...ends("C").flatMap(({ id: from }) =>
      ends("P").map(({ id: to }) => ({
        type: "BUILD_EDGE",
        from,
        to,
        path: from === to ? null : route(s, from, to),
      })),
    ),
  ].some((c) => {
    if ("path" in c && !c.path) return false;
    const run = playOut(s, [c]);
    return run && got(run) > now;
  });
}
// The period to prepare the largest gap in, or the one the gap was in.
export const startFor = (starts, gap) =>
  [gap.stage - 1, gap.stage]
    .map((stage) => starts.find((s) => s.stage === stage))
    .find((s) => s && worth(s));
// Both runs as they went: how far each came and the crates it had left.
export function periodResult(s, real, name) {
  const body = element("div", null, "scene"),
    further = s.tick - real.tick,
    less = missed(real) - missed(s),
    lack = (run, id) => {
      const { need, got } = sums(run)[id];
      return need - got;
    };
  for (const [words, run] of [
    ["Önceki", real],
    ["Deneme", s],
  ])
    body.append(element("small", words), course(run));
  // Over the same number of turns the cities can be set side by side as well.
  const cities = element("div", null, "swing");
  for (const id of further ? [] : Object.keys(sums(s))) {
    const [then, now] = [lack(real, id), lack(s, id)];
    if (then === now) continue;
    const row = element("p", name(id) + " ");
    row.append(
      element("b", String(then)),
      " → ",
      element("b", String(now), now < then ? "less" : ""),
    );
    cities.append(row);
  }
  if (cities.children.length)
    cities.prepend(element("small", "Eksik kalan paket"));
  body.append(cities, element("p", "Kaydın değişmedi.", "aside"));
  return {
    title:
      passed(s) && !passed(real)
        ? "Bu ağ bayrağa ulaştı"
        : further
          ? further > 0
            ? "Bu kez daha uzağa gittin"
            : "Bu kez daha erken bitti"
          : less > 0
            ? "Bu kez daha az paket eksik"
            : less
              ? "Bu kez daha çok paket eksik"
              : "Sonuç değişmedi",
    body,
  };
}
