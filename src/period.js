// The starts of a timed level's periods, to take one decision again after a loss.
// They are real copies from this session, taken before the first step of their period.
import { missed, playOut, rateOf, route, sums, passed } from "./game.js";
import { element } from "./dom.js";
import { course } from "./crates.js";
import { nodeName } from "./guide.js";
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
// One for every period, and none that could not be won any more.
export const keep = (starts, s) => (open(s) ? [...starts, copy(s)] : starts);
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
// The stage whose steps did the most, out of those this page saw begin. Each start is
// played on without another step, and so is the next one. What is between them was done
// in that stage. The very first stage is left out, it only brings the network itself.
export function bestMove(starts, s) {
  const runs = starts.filter((a) => a.stage).map((a) => [a.stage, playOut(a)]),
    steps = runs.map(([stage, run], i) => {
      const [next, then] = runs[i + 1] ?? [s.level.stages.length, s],
        sum = sums(run),
        [id, more] = Object.entries(sums(then))
          .map(([id, c]) => [id, c.got - sum[id].got])
          .reduce((a, b) => (b[1] > a[1] ? b : a));
      return {
        id,
        more,
        name: stage + 1 + ". aşamadaki hamlen",
        known: next === stage + 1,
        saved: !passed(run) && passed(then),
      };
    }),
    known = steps.filter((o) => o.known),
    saved = known.findLast((o) => o.saved);
  if (saved) return saved.name + " bu bölümü kurtardı.";
  const [best] = known.sort((a, b) => b.more - a.more);
  return best?.more >= 8
    ? "En değerli karar: " +
        best.name +
        ". " +
        nodeName(s, best.id) +
        " " +
        best.more +
        " paket fazla aldı."
    : "";
}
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
        ? "Bu ağ kupaya ulaştı"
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
