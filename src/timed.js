// A timed level: its cards and its short sentences. Every number comes from the rules
// themselves, played on a copy.
import { rules } from "./config.js";
import { element } from "./dom.js";
import {
  allowed,
  before,
  broken,
  ends,
  gated,
  missed,
  node,
  output,
  passed,
  playOut,
  rateOf,
  rising,
  route,
  sails,
  siblings,
  sums,
  tick,
  validateCommand,
} from "./game.js";
import { boatNow } from "./ferry.js";
import { needed, nodeName } from "./guide.js";
import { partOf } from "./levels.js";
import { row } from "./crates.js";
// The quick way to a line. Level 2 leaves it out: its second road needs two taps.
export const swipe = "Fabrikadan şehre sürükle.";
export const partNames = { rack: "Ek raf", door: "Ek kapı" };
const until = (s) =>
  s.trial?.free
    ? "Sonraki 20 turda"
    : s.trial?.shift
      ? "Vardiya sonuna kadar"
      : "Bölüm sonuna kadar";
// The biggest loss and the biggest gain, or the two that change most. The rest is in
// the words, the board stays readable.
export function decisive(by) {
  const all = [...by].sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])),
    [first] = all,
    other = first && all.find(([, v]) => v * first[1] < 0);
  return new Map([first, other ?? all[1]].filter(Boolean));
}
// Steps that can be compared. Their results stand side by side, so nobody has to go
// back and forth.
export function choices(list, picked) {
  const pick = element("div", "", "pick");
  for (const { key, title, use, more, price, now, go } of list) {
    const b = element("button");
    b.append(
      element("b", title),
      element("small", use ?? price),
      element(
        "small",
        now
          ? "Etkin"
          : more === undefined
            ? price
            : more
              ? (more > 0 ? "+" : "−") + Math.abs(more) + " paket"
              : "Toplam değişmez",
        more < 0 ? "more less" : "more",
      ),
    );
    b.ariaPressed = String(key === picked);
    b.onclick = go;
    pick.append(b);
  }
  return pick;
}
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
    changed = Object.keys(b).filter((id) => b[id].got !== (a[id]?.got ?? 0)),
    by = new Map(changed.map((id) => [id, b[id].got - (a[id]?.got ?? 0)]));
  return {
    more: sum(Object.values(b), "got") - sum(Object.values(a), "got"),
    by,
    text: changed.length
      ? until(s) + " " + swaps(s, by) + " paket."
      : until(s) + " teslimat değişmez.",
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
// The way to another city from the same building, as if the old line were sold.
// Where every free way is closed, the one that pays for the gate.
export const switches = (s, e) =>
  s.nodes.flatMap(({ id: to, type }) => {
    if (type !== "C" || to === e.to) return [];
    const free = { ...s, edges: s.edges.filter((o) => o !== e) },
      way = route(free, e.from, to),
      c = {
        type: "REROUTE_EDGE",
        id: e.id,
        to,
        path: way.length ? way : gated(free, e.from, to),
      };
    return validateCommand(s, c).ok ? [c] : [];
  });
// The one step that brings a short city most until the end, out of those its player
// could take and pay for now. Nothing where none of them really helps, and nothing for
// a network that reaches the cup as it stands: more would only cost it a star.
export function firstHelp(s, city) {
  const steps = [
      ...s.nodes.flatMap(({ id, type, store }) =>
        type !== "H" || store
          ? []
          : Object.keys(partNames).map((part) => ({
              type: "FIT_HUB",
              id,
              part,
            })),
      ),
      ...s.edges.flatMap((e) => [
        ...(s.level.wide ? [{ type: "WIDEN_LINE", id: e.id }] : []),
        ...(siblings(s, e).length ? [{ type: "PUT_FIRST", id: e.id }] : []),
        ...(node(s, e.from).type === "P"
          ? switches(s, e).filter((c) => c.to === city)
          : []),
      ]),
      ...s.nodes
        .filter((n) => n.type !== "C" && !n.store)
        .map(({ id: from }) => ({
          type: "BUILD_EDGE",
          from,
          to: city,
          path: route(s, from, city),
        })),
    ].filter((c) => validateCommand(s, c).ok),
    total = (run) => sum(Object.values(sums(run)), "got"),
    now = playOut(s);
  let best;
  if (passed(now)) return;
  for (const c of steps) {
    const then = playOut(s, [c]),
      more = then ? total(then) - total(now) : 0;
    if (
      more > (best?.more ?? 1) &&
      sums(then)[city].got > (sums(now)[city]?.got ?? 0)
    )
      best = { command: c, more };
  }
  return best;
}
// A gap that closes by itself with the boats already on their way is a wait, no alarm.
export function passing(s, id) {
  if (!s.level.ferry) return false;
  const run = structuredClone(s),
    turns = s.level.ferry.every;
  run.whole = true;
  let lack = 0;
  for (let i = 0; i < 3 * turns && !run.completed; i++) {
    run.speed = 1;
    tick(run);
    if (i >= turns) lack += node(run, id).unmet;
  }
  return !lack;
}
// Only the cities it changes: "Tokyo −13, Yokohama +20".
const swaps = (s, by) =>
  [...by]
    .map(
      ([id, more]) =>
        nodeName(s, id) + "\u00a0" + (more > 0 ? "+" : "−") + Math.abs(more),
    )
    .join(", ");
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
  if (!next) return "Son aşama. Kasalar bitmeden kupaya ulaş.";
  const amount = (a, n) => (n.type === "P" ? rateOf(a, n) : a.demand[n.id]),
    who = (type, test) =>
      s.nodes
        .filter((n) => n.type === type && test(amount(now, n), amount(next, n)))
        .map((n) => nodeName(s, n.id))
        .join(", ")
        .replace(/, ([^,]*)$/, " ve $1");
  // Only what asks for an answer first. The names on the map carry the other changes.
  const opens = who("C", (a, b) => !a && b),
    // "Aydın da", "Erciş de": the last vowel decides.
    too = /[aıou][^aıoueiöü]*$/i.test(opens) ? " da" : " de";
  const [what, does] = [
    [opens, too + " paket isteyecek."],
    [who("C", (a, b) => a && b > a), " daha çok paket isteyecek."],
    [who("P", (a, b) => b < a), " yavaşlayacak."],
    [who("P", (a, b) => !a && b), " çalışmaya başlayacak."],
    [who("P", (a, b) => a && b > a), " hızlanacak."],
    [who("C", (a, b) => b < a), " daha az paket isteyecek."],
    ["Aşama değişiyor", "."],
  ].find(([name]) => name);
  return "Sırada: " + what + does;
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
// How much longer this stage lasts, and how many packages are missing of those that
// may. The bar and the crates show it, these words are for a screen reader.
// Real seconds: at double speed a stage is over in half the time.
export const secondsLeft = (s, ticks, speed) =>
  Math.ceil(
    ((ticks - s.stageTicks) * rules.tickMs - s.carry) / (1000 * speed),
  ) + " sn kaldı";
export const standing = (s, speed = 1) =>
  (s.completed
    ? ""
    : secondsLeft(s, s.level.stages[s.stage].ticks, speed) + " · ") + totals(s);
// Two numbers that are easily mixed up, each with its own verb.
export const totals = (s) =>
  "Toplam " +
  missed(s) +
  " paket eksik kaldı. En fazla " +
  allowed(s) +
  " paket eksik " +
  (s.completed ? "kalabilirdi." : "kalabilir.");
// How far over the limit it went. The two totals wait behind the sentence.
export function overrun(s) {
  const box = element("details", totals(s));
  box.prepend(
    element("summary", "Sınırı " + (missed(s) - allowed(s)) + " paket aştın."),
  );
  // On a small screen the totals would open below the edge of the card.
  box.ontoggle = () => box.scrollIntoView({ block: "center" });
  return box;
}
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
        ". Oyun durdu, hat çizebilirsin.",
      next: n.id,
    };
  }
  if (!s.tick) {
    const city = s.nodes.find((n) => n.type === "C"),
      bare = s.nodes.find(
        (n) => n.demand && !s.edges.some((e) => e.to === n.id),
      );
    // An empty map asks for its first line, a map with lines for a look at them. Who
    // came as far as the coast knows how to draw: the question of the map comes first,
    // and no building is pointed at as if it were the right one.
    if (!s.spent && partOf(s.levelId) > 1)
      return {
        title: "Önce planını kur",
        text: "Şehre dokun, ne zaman daha çok paket isteyeceğini gör.",
      };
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
        text: "Bir şehir paketsiz kalırsa yukarıdaki kasalar kırılır. Kasalar bitmeden kupaya ulaş.",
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
      from = before(s, wait.id),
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
            ? sum(into, "flow") >= sum(into, "cap")
              ? "Bu şehre giden hat dolu." +
                (idle
                  ? (s.level.wide && into.some((e) => !e.wide)
                      ? " Genişlet ya da i"
                      : " İ") + "kinci bir hat çiz."
                  : "")
              : "Bağlı olduğu yer yeterince paket göndermiyor." +
                (idle &&
                s.nodes.some(
                  (n) =>
                    n.rate && !from.includes(n) && outOf(s, n.id).length < 2,
                )
                  ? " Başka bir fabrikadan hat çiz."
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
          : "Hazırsan Başlat’a dokun.",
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
  // A city keeps the mark of its broken crates, so the words speak of this turn only.
  return {
    title: broken(s) ? "Şu an eksik paket yok" : "Şehirler paketlerini alıyor",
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
            : "Kupaya az kaldı.",
  };
}
// What these lines carry in a turn, over the last turns since each was built. One
// turn alone says little where several lines share.
const usual = (s, lines) =>
  Math.round(
    lines.reduce((v, { id }) => {
      const seen = s.history.flatMap(({ flows }) => flows?.[id] ?? []);
      return v + (10 * seen.reduce((a, n) => a + n, 0)) / (seen.length || 1);
    }, 0),
  ) / 10;
// What is wrong at a factory or a hub right now, before anything is offered for it.
// Only what the last turns show, and nothing while the network has just been changed.
function trouble(s, n) {
  const exits = outOf(s, n.id);
  if (!s.tick || s.edited || s.completed || !exits.length) return "";
  const sent = usual(s, exits);
  if (n.stock >= n.cap)
    return n.type === "P"
      ? "Çıkan yol dolu, paketler fabrikada bekliyor."
      : "Raflar dolu, yeni paketler kapıda bekliyor.";
  return n.type === "H" &&
    !n.stock &&
    sent < output(n) &&
    sent < sum(exits, "cap")
    ? "Buraya yeterli paket gelmiyor."
    : "";
}
// Why a choice of the research centre can change nothing in this network, if so.
export function labIdle(s, mode) {
  const from = [...s.nodes, ...s.joints];
  if (mode === "wave")
    return from.some(
      (n) =>
        n.store &&
        outOf(s, n.id).some((e) =>
          ends(s, node(s, e.to)).some((c) => rising(s, c)),
        ),
    )
      ? undefined
      : "Deponun önünde daha çok paket isteyecek şehir yok. Bu seçim bir şey değiştirmez.";
  return from.some((n) => outOf(s, n.id).length > 1)
    ? undefined
    : "Paketlerin ayrıldığı bir yer yok. Bir binadan ikinci hat çıkınca işe yarar.";
}
// The card of one building: its facts and, for a hub, the two things it has room for.
// `act` pays for the choice and goes back to the board.
export function timedCard(s, n, act, part) {
  const box = element("div", "", "timed"),
    say = (text, style) => box.append(element("p", text, style)),
    line = (e, id, sign) =>
      sign +
      " " +
      nodeName(s, id).replace(" fabrikası", "") +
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
          : city || !s.tick || lines.some((e) => sails(s.level, e.path))
            ? "."
            : usual(s, lines) >= n.rate
              ? ", hepsi yola çıkıyor."
              : ", ortalama " +
                usual(s, lines).toLocaleString("tr") +
                " gönderiyor."),
    );
  // Then whether that is enough now and what comes next. The rest stands in the plan
  // of the stages. A factory that never changes needs no table.
  const plan = n.type === "H" || s.completed ? [] : coming(s, n).slice(0, 2);
  const told = plan.length > (city ? 0 : 1),
    held = n.stock + "/" + n.cap;
  if (told) {
    const table = element("div", "", "stages"),
      ran = city && n.active && s.tick && !s.edited;
    for (const [turns, each] of plan) {
      const column = element(
        "span",
        turns
          ? turns + " tur sonra "
          : !ran
            ? "Şimdi "
            : n.unmet
              ? "Bu tur " + n.unmet + " eksik "
              : "Şimdi yetiyor ",
        !turns && ran ? (n.unmet ? "lack" : "met") : "",
      );
      const all = element("b", city && each ? "" : each || "yok");
      if (city && each) {
        all.append(row(turns ? each : each - n.unmet * ran, each));
        all.role = "img";
        all.ariaLabel = each + " paket";
      }
      column.append(all);
      table.append(column);
    }
    const store = element("span", "Depo ");
    store.append(element("b", held));
    table.append(store);
    box.append(table);
  }
  const fits = n.type === "H" && !n.store && !n.part && !s.completed;
  // The choice needs the room. The lines stand on the board above it.
  if (!told)
    say(
      "Depoda " +
        held +
        " paket var." +
        (n.type === "H"
          ? " Her tur en fazla " + output(n) + " paket gönderir."
          : ""),
    );
  const wrong = n.type !== "C" && trouble(s, n);
  if (wrong) say(wrong, "aim held");
  if (!fits && !s.completed && ways.firstChild) box.append(ways);
  // What leaves is what the city itself does not need, and that can be nothing.
  if (n.relay) {
    const spare = output(n);
    say(
      "Terminal önce şehrin " +
        n.demand +
        " paketini ayırır. " +
        (spare
          ? "Şimdi " + spare + " paket yollayabilir."
          : "Fazla paket olmadığı için gönderemiyor."),
    );
  }
  if (n.stock > n.cap)
    say(
      "Raflar küçüldü. " +
        (n.stock - n.cap) +
        " paket çıkana kadar yenisi girmez.",
      "aim",
    );
  if (n.part) say(partNames[n.part] + " kurulu: " + uses[n.part] + ".");
  if (!fits) return { box };
  const c = (part) => ({ type: "FIT_HUB", id: n.id, part }),
    lack = rules.part.price - s.credits,
    all = ["rack", "door"].map((key) => ({
      key,
      title: partNames[key],
      use: uses[key],
      go: () => act(null, key),
      ...effect(s, c(key)),
    })),
    // Nobody is talked into a part that brings nothing. It can still be had.
    vain = all.every(({ more }) => !(more > 0));
  // The one that brings more is looked at first.
  part ??= all[1].more > all[0].more ? "door" : "rack";
  const { by, text } = all.find((o) => o.key === part);
  // A hub that gets too little is helped at the lines into it, not with a part.
  if (wrong && vain && !n.stock)
    box.append(...[...ways.children].slice(0, into.length));
  box.append(choices(all, part));
  if (!(wrong && vain)) say((part === "door" && idleDoor(s, n)) || text, "aim");
  if (!vain || lack > 0)
    say("Yalnız birini kurabilirsin." + (lack > 0 ? " " + needed(lack) : ""));
  return {
    box,
    by,
    part,
    vain,
    action: [
      (vain ? "Yine de kur · " : "Kur · ") + rules.part.price + " kredi",
      () => act(c(part)),
      !validateCommand(s, c(part)).ok,
    ],
  };
}
