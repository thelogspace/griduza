// The calm week of a new endless map: one city asks for one package less, once. Its
// first and the week after ask for the same amount, so nothing else changes for it.
import { fair } from "./game.js";
import { rules } from "./config.js";
import { nodeName } from "./guide.js";
// The city and whether its week is still to come. The window between two weeks
// already speaks of the next one.
export function calmNow(s) {
  const at = s.stage + Number(!!s.choosing),
    id = !s.completed && s.level.stages[at]?.calm;
  return id ? { id, at, later: !!s.choosing } : null;
}
// A line of this city that no city would miss during that week. Played with empty
// stores, so what is on hand does not promise too much.
export function spareLine(s, { id, at }) {
  const lines = s.edges.filter((e) => e.to === id);
  if (lines.length < 2) return;
  const got = (commands) =>
      fair({ ...s, choosing: false }, commands, at)?.cities.map(
        (c) => c.delivered,
      ),
    all = got([]);
  return lines
    .toSorted((a, b) => b.cost - a.cost)
    .find((e) =>
      got([{ type: "DELETE_EDGE", id: e.id }])?.every((v, i) => v >= all[i]),
    );
}
export const calmText = (s, { id, later }) =>
  nodeName(s, id) +
  (later
    ? " gelecek hafta daha az paket isteyecek. Sonra eski yoğunluğuna dönecek."
    : " bu hafta daha az paket istiyor. Gelecek hafta eski yoğunluğuna dönecek.");
// The numbers, on the card of the city only.
export function calmDetail(s, calm) {
  const { stages } = s.level,
    asks = (week) => stages[week].demand[calm.id],
    line = spareLine(s, calm);
  return (
    "Önce " +
    asks(calm.at - 1) +
    ", " +
    (calm.later ? "gelecek hafta " : "bu hafta ") +
    asks(calm.at) +
    ", sonra yine " +
    asks(calm.at + 1) +
    " paket." +
    (line
      ? " " +
        nodeName(s, line.from) +
        " hattı " +
        (calm.later ? "o" : "bu") +
        " hafta gerekmez. Silersen " +
        Math.floor(line.cost * rules.refund) +
        " kredi gelir, yeniden kurmak " +
        line.cost +
        " kredi."
      : "")
  );
}
