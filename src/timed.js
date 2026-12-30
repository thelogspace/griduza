// A timed level: its cards and its short sentences. Every number comes from the rules
// themselves, played on a copy.
import { rules } from "./config.js";
import {
  node,
  output,
  playOut,
  rateOf,
  sails,
  share,
  sums,
  validateCommand,
} from "./game.js";
import { boatNow, timetable } from "./ferry.js";
import { nodeName } from "./guide.js";
export const partNames = { rack: "Ek raf", door: "Ek kapı" };
const uses = {
  rack: "+" + rules.part.rack + " stok",
  door: "turda +" + rules.part.door + " paket",
};
const outOf = (s, id) => s.edges.filter((e) => e.from === id);
const sum = (list, k) => list.reduce((v, e) => v + e[k], 0);
// What one purchase changes from now to the end: the same turns, the same cities.
export function brings(s, command) {
  const then = playOut(s, [command]);
  if (!then) return "";
  const [a, b] = [sums(playOut(s)), sums(then)],
    changed = Object.keys(b).filter((id) => b[id].got !== (a[id]?.got ?? 0));
  if (!changed.length)
    return "Bu ağda sonuna kadar hiçbir şehre fazladan paket gitmez.";
  return (
    "Sonuna kadar " +
    changed
      .map((id) => {
        const more = b[id].got - (a[id]?.got ?? 0);
        return (
          nodeName(s, id) +
          " " +
          (more > 0 ? "+" : "−") +
          Math.abs(more) +
          " paket"
        );
      })
      .join(", ") +
    "."
  );
}
// When and how this building changes next, in turns from now.
export function coming(s, n) {
  const { stages } = s.level,
    amount = (a) => (n.type === "P" ? rateOf(a, n) : a.demand[n.id]),
    now = amount(stages[s.stage]);
  let turns = stages[s.stage].ticks - s.stageTicks;
  for (const a of stages.slice(s.stage + 1)) {
    const next = amount(a);
    if (next !== now)
      return (
        turns +
        " tur sonra " +
        (!next
          ? "duracak."
          : (now ? "" : n.type === "P" ? "çalışacak, " : "açılacak, ") +
            "tur başına " +
            next +
            " paket " +
            (n.type === "P" ? "üretecek." : "isteyecek."))
      );
    turns += a.ticks;
  }
  return "";
}
// What holds this hub back until the end: its room, its way out or neither. Each
// part is tried on a copy, so the answer never promises more than it brings.
function tight(s, n) {
  // What is missing is the reason here, not the credits of this moment.
  const rich = { ...s, credits: Infinity },
    got = (commands) =>
      sum(Object.values(sums(playOut(rich, commands))), "got"),
    now = got([]),
    [rack, door] = ["rack", "door"].map(
      (part) => got([{ type: "FIT_HUB", id: n.id, part }]) - now,
    );
  return rack <= 0 && door <= 0
    ? "Dar nokta burası değil."
    : "Dar nokta: " + (door > rack ? "çıkış." : "depo yeri.");
}
// Why a second door stays shut: the lines out carry no more than the hub sends now.
function idleDoor(s, n) {
  const exits = outOf(s, n.id),
    room = sum(exits, "cap");
  return exits.length && room <= output(n)
    ? "Çıkan hat turda " + room + " paket taşıyor. Ek kapı boş kalır."
    : "";
}
// What the next period changes, short enough for one line on a small phone.
export function ahead(s) {
  const { stages } = s.level,
    now = stages[s.stage],
    next = stages[s.stage + 1];
  if (!next) return "Son dönem.";
  const amount = (a, n) => (n.type === "P" ? rateOf(a, n) : a.demand[n.id]);
  return (
    "Sonra " +
    next.name +
    ": " +
    s.nodes
      .filter((n) => n.type !== "H" && amount(now, n) !== amount(next, n))
      .map(
        (n) => nodeName(s, n.id) + " " + amount(now, n) + "→" + amount(next, n),
      )
      .join(", ")
  );
}
// How much longer this period lasts, and how much of all wishes has been met.
export const standing = (s) =>
  (s.completed
    ? ""
    : Math.ceil(
        ((s.level.stages[s.stage].ticks - s.stageTicks) * rules.tickMs) / 1000,
      ) + " sn · ") +
  (s.tick ? "talep %" + share(s) + " · " : "") +
  "gereken %" +
  s.level.pass;
// One true sentence about the network, at the building it is about.
export function timedTip(s) {
  const name = (id) => nodeName(s, id),
    { stages } = s.level,
    made = sum(
      s.nodes.filter((n) => n.type === "P" && outOf(s, n.id).length),
      "rate",
    ),
    spare = made - sum(s.nodes, "demand"),
    hub = s.nodes.find((n) => n.type === "H" && !n.store),
    room = sum(
      s.nodes.filter((n) => n.type === "H"),
      "cap",
    ),
    loose = s.nodes.find(
      (n) =>
        n.store &&
        !(outOf(s, n.id).length && s.edges.some((e) => e.to === n.id)),
    ),
    // A boat that brings too little fills its city for a turn or two. The reason
    // stays for one trip if this city missed a delivery. Current gaps come first.
    boatTo = (n) =>
      s.edges.find((e) => e.to === n.id && sails(s.level, e.path)),
    rare = (n) =>
      boatTo(n) &&
      s.level.ferry.load < s.level.ferry.every * n.demand &&
      s.edges.filter((e) => e.to === n.id).length === 1 &&
      (n.unmet > 0 ||
        s.history
          .slice(-s.level.ferry.every)
          .some((h) => Array.isArray(h.missed) && h.missed.includes(n.id))),
    wait = s.nodes.find((n) => n.unmet > 0) ?? s.nodes.find(rare);
  if (loose)
    return {
      title: "Depo yarım kaldı",
      text: "Depoya bir hat girmeli, bir hat çıkmalı.",
      next: loose.id,
    };
  const opened =
    !s.stageTicks &&
    s.stage > 0 &&
    s.nodes.filter(
      (n) =>
        n.active &&
        n.type !== "H" &&
        !(n.type === "P"
          ? rateOf(stages[s.stage - 1], n)
          : stages[s.stage - 1].demand[n.id]),
    );
  if (opened?.length) {
    const [n] = opened;
    return {
      title: name(n.id) + " açıldı",
      text:
        "Turda " +
        (n.rate || n.demand) +
        " paket " +
        (n.type === "P" ? "üretiyor" : "istiyor") +
        ". Zaman durdu, ağına bak.",
      next: n.id,
    };
  }
  if (!s.tick)
    return {
      title: "Önce ağına bak",
      text: !room
        ? "Bir şehre dokun, ne zaman büyüyeceğini gör."
        : spare > 0
          ? "Şimdi her tur " +
            spare +
            " paket artıyor. Yolda " +
            room +
            " paketlik yer var."
          : "İnşa et’e ya da bir binaya dokun.",
      next: (hub ?? s.nodes.find((n) => n.type === "C")).id,
    };
  if (wait) {
    const into = s.edges.filter((e) => e.to === wait.id),
      from = into.map((e) => node(s, e.from)),
      full = from.find(
        (h) =>
          h.type === "H" &&
          h.stock > 0 &&
          sum(outOf(s, h.id), "flow") >= output(h),
      ),
      boat = boatTo(wait);
    return {
      title:
        name(wait.id) +
        (rare(wait) ? "" : " " + wait.unmet + " paket") +
        " eksik alıyor",
      text: boat
        ? rare(wait)
          ? "Vapur " + timetable(s.level) + ". Bu şehre yetmiyor."
          : "Vapur bekleniyor. " + boatNow(s, boat) + "."
        : full
          ? name(full.id) +
            " turda en çok " +
            output(full) +
            " paket gönderiyor."
          : from.length
            ? s.level.wide && sum(into, "flow") >= sum(into, "cap")
              ? "Hattı dolu: turda en çok " + sum(into, "cap") + " paket."
              : "Yolda yeterli paket yok."
            : "Bu şehre hat çiz.",
      next: wait.id,
    };
  }
  if (
    hub &&
    spare > 0 &&
    s.stage < stages.length - 1 &&
    s.nodes.every((n) => n.type !== "H" || n.stock >= n.cap - 1)
  )
    return {
      title: "Depolar doldu",
      text: "Fabrika da dolunca durur, artan ürün kaybolur.",
      next: hub.id,
    };
  return {
    title: "Şehirler paketlerini alıyor",
    text:
      s.nodes
        .filter((n) => n.type === "H")
        .map((n) => name(n.id) + " " + n.stock + "/" + n.cap)
        .join(" · ") || ahead(s),
  };
}
const el = (tag, text, style) => {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (style) e.className = style;
  return e;
};
// The card of one building: its facts and, for a hub, the two things it has room for.
// `act` pays for the choice and goes back to the board.
export function timedCard(s, n, act, part = "rack") {
  const box = el("div", "", "timed"),
    say = (text, style) => box.append(el("p", text, style)),
    line = (e, id, sign) =>
      sign +
      " " +
      nodeName(s, id) +
      (sails(s.level, e.path)
        ? " vapuru. " + boatNow(s, e) + "."
        : " " + e.flow + "/" + e.cap),
    into = s.edges.filter((e) => e.to === n.id),
    out = outOf(s, n.id),
    ways = [
      ...into.map((e) => line(e, e.from, "←")),
      ...out.map((e) => line(e, e.to, "→")),
    ].join("\n");
  const next = n.type !== "H" && !s.completed && coming(s, n);
  if (next) say(next, "aim");
  const plan =
    n.type !== "H" &&
    (n.type === "C" ? "İstediği: " : "Üretimi: ") +
      s.level.stages
        .map(
          (a) =>
            a.name + " " + (n.type === "C" ? a.demand[n.id] : rateOf(a, n)),
        )
        .join(" · ");
  const fits = n.type === "H" && !n.store && !n.part && !s.completed;
  if (n.type === "H") say("Turda en çok " + output(n) + " paket gönderir.");
  // The choice needs the room. The lines stand on the board above it.
  say(
    "Depoda " +
      n.stock +
      "/" +
      n.cap +
      " paket" +
      (fits ? ". " + tight(s, n) : ways && "\n" + ways),
  );
  // The whole plan comes last. The next change above is what the player needs.
  if (plan) say(plan);
  if (n.part) say(partNames[n.part] + " kurulu: " + uses[n.part] + ".");
  if (!fits) return { box };
  const pick = el("div", "", "pick"),
    c = { type: "FIT_HUB", id: n.id, part },
    lack = rules.part.price - s.credits;
  for (const key of ["rack", "door"]) {
    const b = el("button");
    b.append(el("b", partNames[key]), el("small", uses[key]));
    b.ariaPressed = String(key === part);
    b.onclick = () => act(null, key);
    pick.append(b);
  }
  box.append(pick);
  say((part === "door" && idleDoor(s, n)) || brings(s, c), "aim");
  say(
    "Bir merkeze yalnız biri sığar." +
      (lack > 0 ? " " + lack + " kredi eksik." : ""),
  );
  return {
    box,
    action: [
      "Kur · " + rules.part.price + " kredi",
      () => act(c),
      !validateCommand(s, c).ok,
    ],
  };
}
// The end without enough packages: which city went short in which period.
export function shortfall(s) {
  const box = el("div", "", "timed");
  for (const [i, period] of s.tally.entries())
    for (const [id, { got, need }] of Object.entries(period))
      if (got < need)
        box.append(
          el(
            "p",
            s.level.stages[i].name +
              " · " +
              nodeName(s, id) +
              " " +
              got +
              "/" +
              need +
              " paket aldı",
          ),
        );
  // A boat that came too seldom is the reason the player cannot see on the still board.
  if (s.level.ferry && s.edges.some((e) => sails(s.level, e.path)))
    box.append(
      el(
        "p",
        "Vapur " + timetable(s.level) + ". Arada depo ya da yol gerekir.",
      ),
    );
  return box;
}
