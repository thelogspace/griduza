// Levels 2, 3 and 4 as they were before 1.5.10, 5 and 6 as before 1.2.1. Many tests measure the help and the
// rules on these maps by heart. The maps of today have variety.test.js and
// early.test.js.
import two from "./short-path-3.json" with { type: "json" };
import three from "./double-demand-2.json" with { type: "json" };
import four from "./tight-network-2.json" with { type: "json" };
import five from "./far-point-4.json" with { type: "json" };
import six from "./balanced-3.json" with { type: "json" };
export const old = [two, three, four, five, six];
export function useOldMaps(levels) {
  for (const map of old) {
    const level = levels.find((l) => l.id === map.id);
    for (const key of Object.keys(level)) delete level[key];
    Object.assign(level, structuredClone(map));
  }
}
