// A timed level: its cards and its short sentences. Every number comes from the rules
// themselves, played on a copy.
import { rules } from "./config.js";
import { element } from "./dom.js";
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
import { boatNow } from "./ferry.js";
import { nodeName } from "./guide.js";
export const partNames = { rack: "Ek raf", door: "Ek kapı" };
const uses = {
  rack: "+" + rules.part.rack + " paket yeri",
  door: "turda +" + rules.part.door + " paket",
};
const outOf = (s, id) => s.edges.filter((e) => e.from === id);
const sum = (list, k) => list.reduce((v, e) => v + e[k], 0);
// What one purchase changes from now to the end: the same turns, the same cities.
// Its price is a question of its own, so a lack of credits does not hide the answer.
export function effect(s, command) {
  const rich = { ...s, credits: Infinity },
    now = playOut(rich),
    then = playOut(rich, [command]);
  if (!then) return;
  const [a, b] = [sums(now), sums(then)],
    changed = Object.keys(b).filter((id) => b[id].got !== (a[id]?.got ?? 0));
  return {
    more: sum(Object.values(b), "got") - sum(Object.values(a), "got"),
    was: share(now),
    will: share(then),
    text: changed.length
      ? told(s, a, b, changed)
      : "Bölüm sonuna kadar hiçbir şehre fazladan paket gitmez.",
  };
}
export const brings = (s, command) => effect(s, command)?.text ?? "";
// The store behind a line that sends all it can, when a second door is what helps.
export function heldBy(s, e) {
  const hub = node(s, e.from),
    door = { type: "FIT_HUB", id: hub.id, part: "door" };
  if (hub.type !== "H" || hub.store || hub.part) return;
  const { more } = effect(s, door);
  return more > 0 ? { hub, more } : undefined;
}
function told(s, a, b, changed) {
  return (
    "Bölüm sonuna kadar " +
    changed
      .map((id) => {
        const more = b[id].got - (a[id]?.got ?? 0);
        return nodeName(s, id) + " " + (more > 0 ? "+" : "−") + Math.abs(more);
      })
      .join(", ") +
    " paket."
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
            "turda " +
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
    ? "Sorun bu merkezde değil."
    : door > rack
      ? "Az paket gönderebiliyor."
      : "Depo yeri yetmiyor.";
}
// Why a second door stays shut: the lines out carry no more than the hub sends now.
function idleDoor(s, n) {
  const exits = outOf(s, n.id),
    room = sum(exits, "cap");
  return exits.length && room <= output(n)
    ? "Çıkan hat turda yalnız " + room + " paket taşıyor. Ek kapı işe yaramaz."
    : "";
}
// What the next stage changes, in words. The numbers stand on the map, at the
// buildings they are about.
export function ahead(s) {
  const { stages } = s.level,
    now = stages[s.stage],
    next = stages[s.stage + 1];
  if (!next) return "Son aşama. Teslimat en az %" + s.level.pass + " olmalı.";
  const amount = (a, n) => (n.type === "P" ? rateOf(a, n) : a.demand[n.id]),
    who = (type, test) =>
      s.nodes
        .filter((n) => n.type === type && test(amount(now, n), amount(next, n)))
        .map((n) => nodeName(s, n.id))
        .join(" ve "),
    more = who("C", (a, b) => a && b > a),
    less = who("C", (a, b) => b < a);
  return (
    "Sırada: " +
    [
      [who("C", (a, b) => !a && b), " açılacak"],
      [more, less ? " daha çok" : " daha çok paket isteyecek"],
      [less, " daha az paket isteyecek"],
      [who("P", (a, b) => !a && b), " çalışmaya başlayacak"],
      [who("P", (a, b) => a && b > a), " hızlanacak"],
      [who("P", (a, b) => b < a), " yavaşlayacak"],
    ]
      .filter(([name]) => name)
      .map((words) => words.join(""))
      .join(", ") +
    "."
  );
}
// How much longer this stage lasts, and how much of all wishes has been met.
export const standing = (s) =>
  [
    !s.completed &&
      Math.ceil(
        ((s.level.stages[s.stage].ticks - s.stageTicks) * rules.tickMs) / 1000,
      ) + " sn kaldı",
    s.tick && "Teslimat %" + share(s),
  ]
    .filter(Boolean)
    .join(" · ");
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
        ". Oyun durdu, hat çizebilirsin.",
      next: n.id,
    };
  }
  if (!s.tick) {
    const city = s.nodes.find((n) => n.type === "C"),
      bare = s.nodes.find(
        (n) => n.demand && !s.edges.some((e) => e.to === n.id),
      );
    // An empty map asks for its first line, a map with lines for a look at them.
    if (!s.edges.length)
      return {
        title: "İlk hattını çiz",
        text: "Önce fabrikaya, sonra paket bekleyen şehre dokun.",
        next: s.nodes.find((n) => n.rate).id,
      };
    if (bare)
      return {
        title: name(bare.id) + " hat bekliyor",
        text: "Bir fabrikaya ya da bu şehre dokun.",
        next: bare.id,
      };
    return {
      title: "Hazırsan Başlat’a dokun",
      text:
        spare > 0 && room
          ? "Her tur " +
            spare +
            " paket fazla üretiliyor. Merkezde " +
            room +
            " paketlik yer var."
          : "Bir şehre dokunursan ne zaman daha çok paket isteyeceğini görürsün.",
      next: (hub ?? city).id,
    };
  }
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
          ? "Vapur bu şehre yetmiyor. Bir hat daha çiz."
          : "Vapur bekleniyor. " + boatNow(s, boat) + "."
        : full
          ? name(full.id) +
            " turda en çok " +
            output(full) +
            " paket gönderiyor."
          : from.length
            ? s.level.wide && sum(into, "flow") >= sum(into, "cap")
              ? "Hattı turda en çok " +
                sum(into, "cap") +
                " paket taşır. " +
                (into.some((e) => !e.wide) ? "Genişlet ya da i" : "İ") +
                "kinci hat çiz."
              : "Fabrikasından yeterli paket gelmiyor."
            : "Bu şehre hat çiz.",
      next: wait.id,
    };
  }
  // The clock stands still at the start of a period, so the words must not say that
  // it runs.
  if (!s.stageTicks && s.stage > 0) {
    const more = s.nodes.filter(
      (n) => n.type === "C" && n.demand > stages[s.stage - 1].demand[n.id],
    );
    return {
      title: "Yeni aşama · Oyun durdu",
      text:
        (more.length
          ? "Artık turda " +
            more.map((n) => name(n.id) + " " + n.demand).join(", ") +
            " paket istiyor"
          : "Şehirler daha az paket istiyor") + ". Hazırsan Başlat’a dokun.",
      next: more[0]?.id,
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
      text: "Fabrika dolunca durur. Bir depo daha kurabilirsin.",
      next: hub.id,
    };
  return {
    title: "Şehirler paketlerini alıyor",
    text:
      s.nodes
        .filter((n) => n.type === "H")
        .map((n) => name(n.id) + " deposu " + n.stock + "/" + n.cap)
        .join(" · ") || ahead(s),
  };
}
// The card of one building: its facts and, for a hub, the two things it has room for.
// `act` pays for the choice and goes back to the board.
export function timedCard(s, n, act, part = "rack") {
  const box = element("div", "", "timed"),
    say = (text, style) => box.append(element("p", text, style)),
    line = (e, id, sign) =>
      sign +
      " " +
      nodeName(s, id) +
      (sails(s.level, e.path)
        ? " vapuru. " + boatNow(s, e) + "."
        : " " + e.flow + "/" + e.cap),
    into = s.edges.filter((e) => e.to === n.id),
    out = outOf(s, n.id),
    // Each line leads to its own card. Beside a building it is hard to touch.
    ways = element("div", "", "links");
  for (const e of into.concat(out)) {
    const b = element(
      "button",
      into.includes(e) ? line(e, e.from, "←") : line(e, e.to, "→"),
    );
    b.onclick = () => act(null, part, e);
    ways.append(b);
  }
  const next = n.type !== "H" && !s.completed && coming(s, n);
  if (next) say(next, "aim");
  const plan =
    n.type !== "H" &&
    (n.type === "C" ? "Turda istediği: " : "Turda ürettiği: ") +
      s.level.stages
        .map((a, i) => [
          i + 1 + ". aşama",
          n.type === "C" ? a.demand[n.id] : rateOf(a, n),
        ])
        .map((words) => words.join(" "))
        .join(" · ");
  const fits = n.type === "H" && !n.store && !n.part && !s.completed;
  if (n.type === "H" && !fits)
    say("Turda en çok " + output(n) + " paket gönderir.");
  // The choice needs the room. The lines stand on the board above it.
  say(
    (fits ? "Turda " + output(n) + " paket gönderir · depoda " : "Depoda ") +
      n.stock +
      "/" +
      n.cap +
      (fits ? ". " + tight(s, n) : " paket"),
  );
  if (!fits && !s.completed && ways.firstChild) box.append(ways);
  // The whole plan comes last. The next change above is what the player needs.
  if (plan) say(plan);
  if (n.part) say(partNames[n.part] + " kurulu: " + uses[n.part] + ".");
  if (!fits) return { box };
  const pick = element("div", "", "pick"),
    c = { type: "FIT_HUB", id: n.id, part },
    lack = rules.part.price - s.credits;
  for (const key of ["rack", "door"]) {
    const b = element("button");
    b.append(element("b", partNames[key]), element("small", uses[key]));
    b.ariaPressed = String(key === part);
    b.onclick = () => act(null, key);
    pick.append(b);
  }
  box.append(pick);
  say((part === "door" && idleDoor(s, n)) || brings(s, c), "aim");
  say(
    "Yalnız birini kurabilirsin." +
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
