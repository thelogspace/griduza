// A timed level: its cards and its short sentences. Every number comes from the rules
// themselves, played on a copy.
import { rules } from "./config.js";
import { element } from "./dom.js";
import {
  node,
  output,
  playOut,
  rateOf,
  passed,
  sails,
  share,
  sums,
  validateCommand,
} from "./game.js";
import { boatNow } from "./ferry.js";
import { nodeName } from "./guide.js";
// The quick way to a line. Level 2 leaves it out: its second road needs two taps.
export const swipe = "Fabrikadan şehre sürükle.";
export const partNames = { rack: "Ek raf", door: "Ek kapı" };
const until = (s) =>
  s.trial?.free ? "Sonraki 20 turda" : "Bölüm sonuna kadar";
const uses = {
  rack: "+" + rules.part.rack + " paket yeri",
  door: "her tur +" + rules.part.door + " paket",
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
      : idle[command.type]
        ? idle[command.type] + " fazladan paket getirmez."
        : until(s) + " hiçbir şehre fazladan paket gitmez.",
  };
}
// What is in vain, where a step would bring nothing.
const idle = {
  WIDEN_LINE: "Genişletmek şu an",
  FIT_HUB: "Şu an",
  PLACE_HUB: "Burada depo şu an",
};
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
    until(s) +
    " " +
    changed
      .map((id) => {
        const more = b[id].got - (a[id]?.got ?? 0);
        return nodeName(s, id) + " " + (more > 0 ? "+" : "−") + Math.abs(more);
      })
      .join(", ") +
    " paket."
  );
}
// What this building asks for or makes, now and after every change, each with its
// turns from now.
export function coming(s, n) {
  const { stages } = s.level,
    list = [];
  let turns = -s.stageTicks;
  stages.forEach((a, i) => {
    const each = n.type === "P" ? rateOf(a, n) : a.demand[n.id];
    if (i >= s.stage && list.at(-1)?.[1] !== each)
      list.push([i > s.stage ? turns : 0, each]);
    if (i >= s.stage) turns += a.ticks;
  });
  return list;
}
// Why a second door stays shut: the lines out carry no more than the hub sends now.
function idleDoor(s, n) {
  const exits = outOf(s, n.id),
    room = sum(exits, "cap");
  return exits.length && room <= output(n)
    ? "Çıkan hat her tur yalnız " +
        room +
        " paket taşıyor. Ek kapı işe yaramaz."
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
        .join(", ")
        .replace(/, ([^,]*)$/, " ve $1"),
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
// The last five real seconds of a timed level.
export const lastCall = (s, speed) =>
  !!s.level.timed &&
  !s.completed &&
  !s.trial?.free &&
  s.stage === s.level.stages.length - 1 &&
  s.stageTicks > 0 &&
  (s.level.stages[s.stage].ticks - s.stageTicks) * rules.tickMs - s.carry <=
    5000 * speed;
// Where the network as it stands leads to. Counted again after a change and every
// five turns, because it plays the rest of the level.
let guess = {};
function heading(s) {
  const key = [
    s.levelId,
    s.nextId,
    s.spent,
    s.edges.length,
    s.stage,
    Math.floor(s.tick / 5),
  ].join();
  if (guess.key !== key) {
    const end = playOut(s);
    guess = { key, share: share(end), ok: passed(end) };
  }
  return guess;
}
// How much longer this stage lasts, and how much of all wishes has been met.
// Real seconds: at double speed a stage is over in half the time.
export const secondsLeft = (s, ticks, speed) =>
  Math.ceil(
    ((ticks - s.stageTicks) * rules.tickMs - s.carry) / (1000 * speed),
  ) + " sn kaldı";
export const standing = (s, delivered = share(s), speed = 1) =>
  [
    !s.completed && secondsLeft(s, s.level.stages[s.stage].ticks, speed),
    s.tick && "Teslimat %" + delivered,
  ]
    .filter(Boolean)
    .join(" · ");
// One true sentence about the network, at the building it is about.
export function timedTip(s, idle) {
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
        "Her tur " +
        (n.rate || n.demand) +
        " paket " +
        (n.type === "P" ? "üretiyor" : "istiyor") +
        (s.stage === stages.length - 1
          ? ". Son aşama: süre bitince toplam %" + s.level.pass + " aranır."
          : ". Oyun durdu, hat çizebilirsin."),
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
        text: swipe,
        next: s.nodes.find((n) => n.rate).id,
      };
    if (bare)
      return {
        title: name(bare.id) + " hat bekliyor",
        text: "Bir fabrikaya ya da bu şehre dokun.",
        next: bare.id,
      };
    // The first level with a clock says what is new about it.
    if (s.levelId === "harvest" && !s.spent)
      return {
        title: "Bu bölüm süreli",
        text:
          "Süre bitince istenen paketlerin en az %" +
          s.level.pass +
          " kadarı ulaşmış olmalı.",
        next: (hub ?? city).id,
      };
    return {
      title: "Hazırsan Başlat’a dokun",
      text:
        spare > 0 && room
          ? "Fazla paketler " + (hub ? "merkezde" : "depoda") + " birikecek."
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
      title: name(wait.id) + " eksik paket alıyor",
      text: boat
        ? rare(wait)
          ? "Vapur bu şehre yetmiyor." + (idle ? " Bir hat daha çiz." : "")
          : "Vapur bekleniyor. " + boatNow(s, boat) + "."
        : full
          ? name(full.id) +
            " daha çok paket gönderemiyor." +
            (!idle || full.store || full.part ? "" : " Ek kapı kurabilirsin.")
          : from.length
            ? s.level.wide && sum(into, "flow") >= sum(into, "cap")
              ? "Hattı dolu." +
                (idle
                  ? (into.some((e) => !e.wide) ? " Genişlet ya da i" : " İ") +
                    "kinci hat çiz."
                  : "")
              : "Fabrikasından az paket geliyor." +
                (idle &&
                s.nodes.some(
                  (n) =>
                    n.rate && !from.includes(n) && outOf(s, n.id).length < 2,
                )
                  ? " Başka fabrikadan hat çiz."
                  : "")
            : "Bu şehre hat çiz.",
      next: wait.id,
    };
  }
  // The clock stands still at the start of a period, so the words must not say that
  // it runs.
  if (!s.stageTicks && s.stage > 0) {
    const was = stages[s.stage - 1],
      last = s.stage === stages.length - 1,
      more = s.nodes.filter(
        (n) => n.type === "C" && n.demand > was.demand[n.id],
      ),
      slow = s.nodes.filter(
        (n) => n.type === "P" && n.active && n.rate < rateOf(was, n),
      ),
      [one] = more;
    return {
      title: (last ? "Son aşama" : "Yeni aşama") + " · Oyun durdu",
      text: [
        more.length > 1
          ? "Artık her tur " +
            more.map((n) => name(n.id) + " " + n.demand).join(", ") +
            " paket istiyor."
          : one
            ? name(one.id) + " artık her tur " + one.demand + " paket istiyor."
            : slow.length
              ? ""
              : "Şehirler daha az paket istiyor.",
        slow.length
          ? slow.map((n) => name(n.id)).join(" ve ") + " yavaşladı."
          : last
            ? ""
            : "Hazırsan Başlat’a dokun.",
        last && "Süre bitince toplam %" + s.level.pass + " aranır.",
      ]
        .filter(Boolean)
        .join(" "),
      next: more[0]?.id,
    };
  }
  // The last seconds before a stage that asks for more belong to getting ready for it.
  const after = stages[s.stage + 1],
    grows =
      after &&
      stages[s.stage].ticks - s.stageTicks <= 12 &&
      s.nodes.filter(
        (n) => n.type === "C" && n.active && after.demand[n.id] > n.demand,
      );
  if (grows?.length && s.speed)
    return {
      title:
        "Az sonra " +
        grows
          .map((n) => name(n.id) + " " + n.demand + "→" + after.demand[n.id])
          .join(", "),
      text:
        (grows[1] ? "Bu şehirler" : "Bu şehir") +
        " daha çok paket isteyecek. Duraklatıp şimdi hazırlanabilirsin.",
      next: grows[0].id,
    };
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
  // Every city is served now, but what was missed before still counts.
  if (s.speed && !s.trial?.free && !passed(s)) {
    const end = heading(s);
    return {
      title: "Şimdi yetişiyor · önceki açık kaldı",
      text: end.ok
        ? "Böyle giderse açık kapanır. Sonuç %" + end.share + " olur."
        : "Ağ böyle kalırsa sonuç %" +
          end.share +
          ", hedef %" +
          s.level.pass +
          ".",
    };
  }
  return {
    title: "Şehirler paketlerini alıyor",
    text: s.trial?.free
      ? "Serbest deneme. Ağını istediğin gibi değiştir."
      : hub
        ? "Saklanan paket: " +
          s.nodes
            .filter((n) => n.type === "H")
            .map((n) => name(n.id) + " " + n.stock + "/" + n.cap)
            .join(" · ")
        : !s.speed
          ? "Hazırsan Başlat’a dokun."
          : stages[s.stage + 1]
            ? "Sıradaki aşamaya hazırlanmak için Duraklat’a dokunabilirsin."
            : share(s) >= s.level.pass
              ? "Böyle giderse hedefe ulaşacaksın."
              : "Teslimat henüz hedefin altında.",
  };
}
// What these lines carry in a turn, over the last turns since each was built. One
// turn alone says little where several lines share.
const usual = (s, lines) =>
  (
    Math.round(
      lines.reduce((v, { id }) => {
        const seen = s.history.flatMap(({ flows }) => flows?.[id] ?? []);
        return v + (10 * seen.reduce((a, n) => a + n, 0)) / (seen.length || 1);
      }, 0),
    ) / 10
  ).toLocaleString("tr");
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
  // What it does now comes first, then what changes and when.
  const city = n.type === "C",
    lines = city ? into : out;
  if (n.type !== "H" && n.active && !s.completed)
    say(
      "Her tur " +
        (city ? n.demand + " paket istiyor" : n.rate + " paket üretiyor") +
        (!lines.length
          ? ", hattı yok."
          : !s.tick || lines.some((e) => sails(s.level, e.path))
            ? "."
            : ", " + usual(s, lines) + (city ? " geliyor." : " gönderiyor.")),
    );
  // Then what changes and when. A building that never changes needs no table.
  const plan = n.type === "H" || s.completed ? [] : coming(s, n);
  if (plan.length > 1) {
    const table = element("div", "", "stages");
    for (const [turns, each] of plan) {
      const column = element("span", turns ? turns + " tur sonra " : "Şimdi ");
      column.append(element("b", each || "yok"));
      table.append(column);
    }
    box.append(table);
  }
  const fits = n.type === "H" && !n.store && !n.part && !s.completed;
  if (n.type === "H" && !fits)
    say("Her tur en çok " + output(n) + " paket gönderir.");
  // The choice needs the room. The lines stand on the board above it.
  say(
    (fits
      ? "Her tur " + output(n) + " paket gönderir. Deposunda "
      : "Deposunda ") +
      n.stock +
      "/" +
      n.cap +
      " paket var.",
  );
  if (!fits && !s.completed && ways.firstChild) box.append(ways);
  if (n.part) say(partNames[n.part] + " kurulu: " + uses[n.part] + ".");
  if (!fits) return { box };
  const pick = element("div", "", "pick"),
    c = (part) => ({ type: "FIT_HUB", id: n.id, part }),
    lack = rules.part.price - s.credits;
  for (const key of ["rack", "door"]) {
    const b = element("button");
    // Both results stand side by side, so nobody has to go back and forth.
    const { more } = effect(s, c(key));
    b.append(
      element("b", partNames[key]),
      element("small", uses[key]),
      element("small", more > 0 ? "Şehirlere +" + more : "Fark etmez", "more"),
    );
    b.ariaPressed = String(key === part);
    b.onclick = () => act(null, key);
    pick.append(b);
  }
  box.append(pick);
  say((part === "door" && idleDoor(s, n)) || brings(s, c(part)), "aim");
  say(
    "Yalnız birini kurabilirsin." +
      (lack > 0
        ? " " + lack + " kredi eksik."
        : " Kurarsan " + -lack + " kredin kalır."),
  );
  return {
    box,
    action: [
      "Kur · " + rules.part.price + " kredi",
      () => act(c(part)),
      !validateCommand(s, c(part)).ok,
    ],
  };
}
