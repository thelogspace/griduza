// "Şehir Sözü". On a map that was finished before, the player may promise one city every
// package it asks for, for no more than some credits. The game itself does not change. Only
// the chosen city is kept, as s.vow. How the promise stands is read from the run each time.
import { paid, passed, sums } from "./game.js";
import { element } from "./dom.js";
const vows = {
  bosphorus: { limit: 106, to: { c1: "Beşiktaş’a", c2: "Üsküdar’a" } },
  "two-metros": { limit: 68, to: { c1: "Tokyo’ya", c2: "Yokohama’ya" } },
  "double-peak": { limit: 88, to: { c1: "Toronto’ya", c2: "Chicago’ya" } },
  "grand-network": { limit: 96, to: { c1: "İstanbul’a", c2: "Bursa’ya" } },
};
// A game that was begun before the last change of its map keeps the promise it was given,
// with the same limit. An older shape never had one.
export const vowsOf = ({ id, version, now }) =>
  now && version !== now.version - 1 ? undefined : vows[id];
// The city as it was chosen, or nothing when this map has no such choice.
export const vowIn = (level, id) =>
  Object.keys(vowsOf(level)?.to ?? {}).find((k) => k === id);
export function vow(s) {
  const id = s.trial ? undefined : vowIn(s.level, s.vow);
  if (!id) return;
  const { limit, to } = vowsOf(s.level),
    { need = 0, got = 0 } = sums(s)[id] ?? {},
    lack = need - got,
    // Lines that were sold again still count, as they do for the stars.
    over = Math.max(0, paid(s) - limit),
    lost = lack > 0 || over > 0,
    other = Object.keys(to).find((k) => k !== id);
  return {
    id,
    limit,
    lost,
    short: lack > 0,
    met: s.completed && passed(s) && !lost,
    other: { id: other, to: to[other] },
    goal: to[id] + " eksiksiz teslim et · En çok " + limit + " kredi",
    now: lack
      ? to[id] + " " + lack + " paket eksik gitti"
      : over
        ? "Sınırı " + over + " kredi aştın"
        : s.completed
          ? to[id] + " sözünü tuttun"
          : s.tick
            ? to[id] + " hiç eksik gitmedi"
            : "",
  };
}
// Whole with a tick, or split: the shape tells it, not the colour.
export const shield = (v) =>
  element("span", null, "shield" + (v?.lost ? " split" : ""));
export function vowLine(v) {
  const box = element("div", null, "oath" + (v.lost ? " lost" : ""));
  box.append(shield(v), element("span", v.now || v.goal));
  return box;
}
const city = (to) => to.split("’")[0];
// The choice on the card of a finished level. It is closed at first and asks for nothing:
// whoever starts without opening it plays as always. "" is no promise.
export function vowChoice(level, picked, choose) {
  const { limit, to } = vowsOf(level),
    box = element("details", null, "vows"),
    row = element("div"),
    note = element("small"),
    head = element("summary"),
    show = () => {
      head.replaceChildren(
        shield(),
        "Şehir Sözü" + (picked ? " · " + city(to[picked]) : ""),
      );
      for (const btn of row.children)
        btn.ariaPressed = String(btn.value === picked);
      note.textContent = picked
        ? to[picked] +
          " eksiksiz teslim et · En\u00a0çok\u00a0" +
          limit +
          "\u00a0kredi"
        : "Bir şehir seç. Ona hiç eksik paket gönderme.";
    };
  for (const [id, text] of [...Object.entries(to), ["", "Sözsüz"]]) {
    const btn = element("button", id ? city(text) : text);
    btn.value = id;
    btn.onclick = () => {
      choose((picked = id));
      show();
    };
    row.append(btn);
  }
  note.setAttribute("role", "status");
  box.append(head, row, note);
  show();
  return box;
}
