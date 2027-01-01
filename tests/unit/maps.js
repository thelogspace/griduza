// The maps of 1.5.22 and 1.5.23. Their networks are known in every detail. What the rules
// do is tested on them, so that other waves in a level do not change what these tests say.
import { applyCommand, tick } from "../../src/game.js";
import maps from "../fixtures/maps.json";
import { levels } from "../../src/levels.js";
export const published = levels.map(({ id }) => maps[id]);
// A save knows only the maps of today. These take their place, until the answer is called.
export function usePublished() {
  const today = structuredClone(levels),
    put = (all) =>
      levels.forEach((level, i) => {
        for (const key of Object.keys(level)) delete level[key];
        Object.assign(level, structuredClone(all[i]));
      });
  put(published);
  return () => put(today);
}
// One step of a known network: [turn, what, where, ...]. A line is told by its bends.
export function command(s, [, kind, ...a]) {
  const node = (id) => s.nodes.find((n) => n.id === id),
    edge = (from, to) => s.edges.find((e) => e.from === from && e.to === to),
    cells = (from, to, bends) => {
      const path = [[node(from).x, node(from).y]];
      for (const [x, y] of [...bends, [node(to).x, node(to).y]])
        while (String(path.at(-1)) !== String([x, y])) {
          const [u, v] = path.at(-1);
          path.push([u + Math.sign(x - u), v + Math.sign(y - v)]);
        }
      return path;
    };
  return {
    line: (from, to, bends) => ({
      type: "BUILD_EDGE",
      from,
      to,
      path: cells(from, to, bends),
    }),
    move: (from, was, to, bends) => ({
      type: "REROUTE_EDGE",
      id: edge(from, was).id,
      to,
      path: cells(from, to, bends),
    }),
    cut: (from, to) => ({ type: "DELETE_EDGE", id: edge(from, to).id }),
    first: (from, to) => ({ type: "PUT_FIRST", id: edge(from, to).id }),
    widen: (from, to) => ({ type: "WIDEN_LINE", id: edge(from, to).id }),
    depot: (x, y) => ({ type: "PLACE_HUB", store: true, x, y }),
    fit: (id, part) => ({ type: "FIT_HUB", id, part }),
  }[kind](...a);
}
// Plays the steps on their turns up to one turn, or to the end. A game that is held
// against the whole level goes on behind the last crate.
export function play(s, steps, until = Infinity) {
  const left = steps.filter(([at]) => at >= s.tick);
  while (!s.completed && s.tick < until) {
    while (left[0]?.[0] <= s.tick) {
      s.speed = 0;
      const step = left.shift(),
        { ok, error } = applyCommand(s, command(s, step));
      if (!ok) throw new Error(step.join(" ") + ": " + error);
    }
    s.speed = 1;
    tick(s);
  }
  return s;
}
