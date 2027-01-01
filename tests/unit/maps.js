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
  // A line may begin or end on a road too. Such a place is told as "x,y".
  const at = (id) => {
      const n = [...s.nodes, ...s.joints].find((n) => n.id === id);
      return n ? [n.x, n.y] : id.split(",").map(Number);
    },
    edge = (from, to) => s.edges.find((e) => e.from === from && e.to === to),
    cells = (from, to, bends) => {
      const path = [at(from)];
      for (const [x, y] of [...bends, at(to)])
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
    first: (from, to) => ({ type: "PUT_FIRST", id: edge(from, to)?.id }),
    widen: (from, to) => ({ type: "WIDEN_LINE", id: edge(from, to).id }),
    hub: (x, y) => ({ type: "PLACE_HUB", x, y }),
    gift: (gift) => ({ type: "CHOOSE_GIFT", gift }),
    on: () => ({ type: "GO_ON" }),
    depot: (x, y) => ({ type: "PLACE_HUB", store: true, x, y }),
    up: (id) => ({ type: "UPGRADE_HUB", id }),
    fit: (id, part) => ({ type: "FIT_HUB", id, part }),
    relay: (id) => ({ type: "ADD_RELAY", id }),
    lab: (x, y, mode) => ({ type: "PLACE_LAB", x, y, mode }),
    study: (mode) => ({ type: "SET_LAB", mode }),
  }[kind](...a);
}
// Plays the steps on their turns up to one turn, or to the end. A game that is held
// against the whole level goes on behind the last crate.
// With lose the steps of one investment are left out, and what rests on them fails.
export function play(s, steps, until = Infinity, lose) {
  const left = steps.filter(([at]) => at >= s.tick);
  while (!s.completed && s.tick < until) {
    while (left[0]?.[0] <= s.tick) {
      s.speed = 0;
      const step = left.shift();
      if (step[1] === lose) continue;
      const { ok, error } = applyCommand(s, command(s, step));
      if (!ok && !lose) throw new Error(step.join(" ") + ": " + error);
    }
    s.speed = 1;
    turn(s);
  }
  return s;
}
// One turn, and nothing comes from nowhere or gets lost in it: not in a store, on a
// line or where roads meet.
export function turn(s) {
  const stock = () => s.nodes.reduce((sum, n) => sum + n.stock, 0),
    was = stock(),
    { produced, delivered } = tick(s),
    flow = (key, id) =>
      s.edges.reduce((sum, e) => sum + (e[key] === id ? e.flow : 0), 0);
  if (was + produced !== stock() + delivered)
    throw new Error("turn " + s.tick + ": packages do not add up");
  if (s.edges.some((e) => e.flow > e.cap))
    throw new Error("turn " + s.tick + ": a line carries too much");
  for (const { id } of s.joints)
    if (flow("to", id) !== flow("from", id))
      throw new Error("turn " + s.tick + ": a junction keeps packages");
}
