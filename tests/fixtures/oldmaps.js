// Levels 5 and 6 as they were before 1.2.1. Many tests measure the help and the
// rules on these two maps by heart. The maps of today have variety.test.js.
import five from "./far-point-4.json" with { type: "json" };
import six from "./balanced-3.json" with { type: "json" };
export const old = [five, six];
export function useOldMaps(levels) {
  for (const map of old) {
    const level = levels.find((l) => l.id === map.id);
    for (const key of Object.keys(level)) delete level[key];
    Object.assign(level, structuredClone(map));
  }
}
