import { silhouette } from "./journey.js";
import { rateOf } from "./game.js";
import { makeEndless } from "./endless.js";
import { mapOf, sameMap } from "./save.js";
// Endless maps the player can come back to. A map is only its seed and its rules, so
// everything here is read from the same level the game would build.
export const levelOf = ({ seed, version }) =>
  makeEndless(seed, version === 1 ? 1 : undefined);
export const codeOf = (map) => map.seed.toString(36).toUpperCase();
// The three maps worth a place, each of them once: the running game, the last
// finished one and the one that was kept.
export function known(run, last, keep) {
  const list = [];
  const add = (kind, map, more) => {
    if (map && !list.some((o) => sameMap(o.map, map)))
      list.push({ kind, map, kept: sameMap(map, keep), ...more });
  };
  if (run && !run.completed)
    add(
      "run",
      { seed: run.seed, version: run.levelVersion },
      { state: run, week: run.stage + 1 },
    );
  add("last", last, last);
  add("keep", keep, { week: 1 });
  return list;
}
// Only what the player has seen there: the ground and the buildings that were open
// in the week that is known. What comes later stays a surprise.
export function outline({ map, state, week = 1 }) {
  const level = levelOf(map),
    stage = level.stages[week - 1],
    nodes = state
      ? state.nodes.filter((n) => n.active)
      : level.nodes.filter(
          (n) => stage.demand[n.id] > 0 || rateOf(stage, n) > 0,
        );
  return silhouette(
    { ...level, hubs: 0 },
    { nodes, edges: state ? state.edges : [] },
  );
}
// This run next to the finished one before it, on the same map only and over weeks
// that both really finished. Past the end of that run its last week is all we know.
export function race(s, last) {
  const { weeks } = s,
    old = last?.weeks;
  if (!old || !weeks?.length || !sameMap(mapOf(s), last)) return;
  const at = weeks.length;
  if (at > old.length) return at === last.week ? { passed: at } : undefined;
  const gaps = weeks.map((v, i) => v - old[i]);
  return { week: at, now: weeks[at - 1], was: old[at - 1], gaps };
}
// Right and down on the screen, as the board is seen.
const seen = (x, y) => [x - y, x + y];
const ends = ["doğu", "batı", "güney", "kuzey"];
const at = ["da", "da", "de", "de"];
// Two marks of the land, so a map is known by its look and not by a number.
export function clues(map) {
  const { obstacles, nodes, size } = levelOf(map),
    sides = [0, 0, 0, 0];
  for (const p of obstacles) {
    const [u, v] = seen(...p);
    if (u) sides[u > 0 ? 0 : 1]++;
    if (v !== size - 1) sides[v > size - 1 ? 2 : 3]++;
  }
  const most = Math.max(...sides),
    side = sides.indexOf(most),
    [maker, city] = ["p1", "c1"].map((id) => nodes.find((n) => n.id === id)),
    [u, v] = seen(city.x - maker.x, city.y - maker.y),
    way = Math.abs(u) > Math.abs(v) ? (u > 0 ? 0 : 1) : v > 0 ? 2 : 3;
  return [
    3 * most >= 2 * obstacles.length
      ? "Kayaların çoğu " + ends[side] + at[side]
      : "Kayalar haritaya dağılmış",
    city.name +
      ", ilk fabrikanın " +
      ["doğusunda", "batısında", "güneyinde", "kuzeyinde"][way],
  ];
}
