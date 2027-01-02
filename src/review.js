import { rules } from "./config.js";
import {
  starLimit,
  paid,
  alternative,
  applyCommand,
  around,
  behind,
  fair,
  node,
  passed,
  route,
  sails,
  sums,
  validateCommand,
} from "./game.js";
import { narrows, nodeName, supplied } from "./guide.js";
// The star that is missing by the fewest credits, among finished levels as they stand
// in the save. A run that is still open, a locked level or a record without its price
// is no answer. Equal ones keep the order of the levels.
export const nearStar = (levels, stop) =>
  levels
    .map((level, i) => {
      const { done, open, best, stars } = stop(level);
      return {
        level,
        number: i + 1,
        less:
          done && open && stars < 3 && Number.isFinite(best.spent)
            ? best.spent - starLimit(level, stars + 1)
            : 0,
      };
    })
    .filter(({ less }) => less > 0)
    .sort((a, b) => a.less - b.less)[0];
// Another way to win a level: the lines it has to end with. A depot on the way belongs
// to its line. Each of them must really bring packages: it carried some in the last
// turns, or the place it leads to has no room left. With `only` no other line may
// come into that city.
const ways = {
  "first-wave": {
    goal: "Elazığ’a iki fabrikadan da hat çiz.",
    success: "Elazığ’a iki fabrikadan paket gönderdin.",
    lines: [
      { from: "p1", to: "c2" },
      { from: "p2", to: "c2" },
    ],
  },
  "last-ferry": {
    goal: "Van’a vapur kullanmadan ulaş.",
    success: "Van’a vapur kullanmadan ulaştın.",
    lines: [{ to: "c1", boat: false, only: true }],
  },
  "main-artery": {
    goal: "Sivas’a hem fabrikadan hem merkezden hat çiz.",
    success: "Sivas’a iki koldan paket gönderdin.",
    lines: [
      { from: "p1", to: "c1" },
      { from: "h1", to: "c1" },
    ],
  },
  bosphorus: {
    goal: "Avrupa’dan Üsküdar’a vapurla paket gönder.",
    success: "Üsküdar’a vapurla paket gönderdin.",
    lines: [{ from: "p1", to: "c2", boat: true }],
  },
  // The land way is the cheaper one here, so the boat is the other solution.
  "grand-network": {
    goal: "Bandırma’ya yalnızca vapurla ulaş.",
    success: "Bandırma’ya yalnızca vapurla ulaştın.",
    lines: [{ to: "c3", boat: true, only: true }],
  },
  "two-metros": {
    goal: "Kawasaki’yi hem Tokyo’ya hem Yokohama’ya bağla.",
    success: "Kawasaki iki şehre birden paket gönderdi.",
    lines: [
      { from: "p3", to: "c1" },
      { from: "p3", to: "c2" },
    ],
  },
  "one-port": {
    goal: "Korsika’dan Torino’ya vapurla doğrudan hat çiz.",
    success: "Korsika, Torino’ya doğrudan paket gönderdi.",
    lines: [{ from: "p1", to: "c2", boat: true }],
  },
  monsoon: {
    goal: "Haydarabad’a giden bir hattı genişlet.",
    success: "Haydarabad’a geniş bir hatla paket gönderdin.",
    lines: [{ to: "c2", wide: true }],
  },
  "two-gates": {
    goal: "Fethiye’ye Ova fabrikasından hat çiz.",
    success: "Fethiye’ye Ova fabrikasından paket gönderdin.",
    lines: [{ from: "p1", to: "c3" }],
  },
  "last-prep": {
    goal: "Pretoria’ya da George’a da Kimberley’den hat çiz.",
    success: "Kimberley iki şehre birden paket gönderdi.",
    lines: [
      { from: "h1", to: "c1" },
      { from: "h1", to: "c2" },
    ],
  },
};
// Every way into a building, from the last real building before it.
const waysInto = (s, id) =>
  s.edges
    .filter((e) => e.to === id)
    .flatMap((e) =>
      node(s, e.from).store
        ? waysInto(s, e.from).map((w) => ({ ...w, legs: [...w.legs, e] }))
        : { from: e.from, legs: [e] },
    );
function byWay(s, { goal, success, lines }) {
  const fed = supplied(s),
    // A line into a full place rests, it is not unfinished.
    full = ({ stock, demand, cap }) => stock + (demand || 0) >= cap,
    rests = (e) =>
      !s.history.some((h) => h.flows[e.id] > 0) &&
      !(fed.has(e.from) && full(node(s, e.to))),
    found = lines.map(({ from, to, wide, boat, only }) => {
      const near = waysInto(s, to).filter((w) => !from || w.from === from),
        fits = ({ legs }) =>
          (!wide || legs.some((e) => e.wide)) &&
          (boat === undefined ||
            legs.some((e) => sails(s.level, e.path)) === boat),
        good = only && !near.every(fits) ? [] : near.filter(fits),
        way = good.find(({ legs }) => !legs.some(rests)) ?? good[0];
      return {
        way,
        to,
        from,
        now: !near.length
          ? "yok"
          : !way
            ? wide
              ? "henüz geniş değil"
              : boat
                ? "karadan gidiyor"
                : "vapurla gidiyor"
            : way.legs.some(rests)
              ? "henüz paket taşımadı"
              : "",
      };
    }),
    miss = found.find(({ now }) => now);
  return {
    goal,
    success,
    met: !miss,
    now: miss
      ? (miss.from ? nodeName(s, miss.from) + " → " : "") +
        nodeName(s, miss.to) +
        " hattı " +
        miss.now
      : "Hazır, paket taşıyor",
    nodes: lines.flatMap(({ from, to }) => [from, to]).filter(Boolean),
    cells: found.flatMap(({ way }) =>
      (way?.legs ?? []).flatMap((e) => e.path.slice(1, -1)),
    ),
  };
}
const boatOnly = {
  goal: "Van’ı yalnız vapurla besle. Van yoğunluğunda en fazla 12 tur eksik kalsın.",
  success: "Van’ı iki sefer arasında depodan besledin.",
  lines: [{ to: "c1", boat: true, only: true }],
};
// How many packages have to come out of the stores in a stage. The rule counts what
// arrived beyond what the factories made in the same turn, so a store that was put
// down at the last moment has nothing to give.
const stores = {
  harvest: {
    goal: "Hasadı sakla: Panayırda 40 paketi depodan gönder.",
    success: "Panayırı sakladığın hasatla geçirdin.",
    need: { 1: 40 },
  },
};
function byStore(s, { goal, success, need }) {
  const list = Object.entries(need).map(([i, n]) => [i, s.drawn?.[i] ?? 0, n]),
    miss = list.find(([, out, n]) => out < n),
    [i, out, n] = miss ?? list.at(-1);
  return {
    goal,
    success,
    met: !miss,
    now: s.level.stages[i].name + ": depodan " + out + "/" + n + " paket",
    nodes: s.nodes.filter((o) => o.type === "H").map((o) => o.id),
    cells: [],
  };
}
// Optional replay goals depend only on the network at the finish. Before that,
// `now` says how it stands, with the buildings and the cells it is about.
export function mastery(s) {
  if (s.levelId === "far-point") {
    const shore = narrows(s).map(String),
      used = s.edges.filter((e) =>
        e.path.some((p) => shore.includes(String(p))),
      );
    return {
      goal: "Göl kıyısındaki dar geçitten hat geçirmeden bitir.",
      success: "Göl kıyısındaki geçidi boş bırakarak bitirdin.",
      met: !used.length,
      now: used.length
        ? "Geçitten " +
          nodeName(s, used[0].from) +
          " → " +
          nodeName(s, used[0].to) +
          " hattı geçiyor"
        : "Geçit boş",
      nodes: used.length ? [used[0].from, used[0].to] : [],
      cells: used.length
        ? used[0].path.filter((p) => shore.includes(String(p)))
        : [],
    };
  }
  if (stores[s.levelId]) return byStore(s, stores[s.levelId]);
  // Whoever feeds Van by boat gets the question of that way: to bridge the gap
  // between two trips. The land way keeps its own.
  if (
    s.levelId === "last-ferry" &&
    waysInto(s, "c1").some((w) => w.legs.some((e) => sails(s.level, e.path)))
  ) {
    const way = byWay(s, boatOnly),
      // The first stage in which the city asks for more than the boat brings.
      busy = s.level.stages.findIndex((a) => a.demand.c1 > 1),
      short = s.tally[busy].c1?.short ?? 0,
      met = way.met && s.stage > busy && short <= 12;
    // A finished boat network that missed it is offered the other way, which is also
    // what the empty map asks for on the next try.
    if (met || !s.completed)
      return {
        ...way,
        met,
        now: way.met ? "Van yoğunluğunda " + short + " tur eksik" : way.now,
      };
  }
  if (ways[s.levelId]) return byWay(s, ways[s.levelId]);
  // One city that may only be fed by a factory, or only by a hub.
  const [city, to] =
    {
      "short-path": ["c1", "İzmir’e"],
      "double-demand": ["c1", "Adana’ya"],
      "tight-network": ["c2", "Konya’ya"],
      balanced: ["c1", "Samsun’a"],
      master: ["c1", "Paris’e"],
    }[s.levelId] ?? [];
  if (city) {
    const direct = s.levelId !== "tight-network",
      lines = s.edges.filter((e) => e.to === city),
      fed = supplied(s),
      type = direct ? "P" : "H",
      suits = (e) => s.nodes.some((n) => n.id === e.from && n.type === type),
      other = lines.find((e) => !suits(e)),
      dry = lines.find((e) => !fed.has(e.from));
    return {
      goal:
        to + " yalnızca " + (direct ? "fabrikadan" : "merkezden") + " hat çiz.",
      success:
        to +
        " yalnızca " +
        (direct ? "fabrikadan" : "merkezden") +
        " hat çizdin.",
      met: lines.length > 0 && !other && !dry,
      now: !lines.length
        ? nodeName(s, city) + " henüz bağlı değil"
        : other
          ? to + (direct ? " merkezden" : " fabrikadan") + " hat geliyor"
          : dry
            ? nodeName(s, dry.from) + " paket almıyor"
            : nodeName(s, city) +
              (direct ? " fabrikaya" : " merkeze") +
              " bağlı",
      nodes: [city, ...lines.map((e) => e.from)],
      cells: lines.filter(suits).flatMap((e) => e.path.slice(1, -1)),
    };
  }
}
// The finished network that is known, and that did not take the other way.
export const missed = (s) =>
  !!s?.completed && passed(s) && mastery(s)?.met === false;
// Something else to do on a map with three stars, only where its last network shows
// that it was not done there.
export const nextGoal = (levels, stop) =>
  levels.findIndex((level) => {
    const { done, open, stars, state } = stop(level);
    return done && open && stars === 3 && missed(state);
  });
// One decision of a finished network, taken the other way on a copy: a city gets
// another source or another way, a hub gets another way in. Which of them is what
// the level was about. Both networks start from empty stores and run as long as each
// other, so the finished game lends no cubes. The best of each kind, two at most.
const choices = {
  "short-path": ["C", "way", "source"],
  "double-demand": ["C", "source"],
  "tight-network": ["C", "source"],
  "far-point": ["C", "way", "source"],
  balanced: ["C", "source"],
  rewire: ["C", "source", "way"],
  master: ["H", "way", "source"],
};
// Where to begin: the city or the hub the level turned on, else the first that can.
const starts = {
  "short-path": "c1",
  "double-demand": "c1",
  "tight-network": "c2",
  "far-point": "c3",
  balanced: "c2",
  rewire: "c4",
};
export const firstTry = (s) =>
  [...s.nodes]
    .sort(
      (a, b) =>
        Number(b.id === starts[s.levelId]) - Number(a.id === starts[s.levelId]),
    )
    .find((n) => tries(s, n).length);
export const tried = (s, n) => n.type === choices[s.levelId]?.[0];
export function tries(s, place) {
  const [type, ...kinds] = choices[s.levelId] ?? [];
  if (!s.completed || place.type !== type) return [];
  const fed = supplied(s),
    now = fair(s).cities,
    sent = (cities) => cities.reduce((n, c) => n + c.delivered, 0),
    price = (path) => rules.step * (path.length - 1),
    bare = (olds) => {
      const run = structuredClone({
        ...s,
        completed: false,
        credits: Infinity,
      });
      for (const { id } of olds) applyCommand(run, { type: "DELETE_EDGE", id });
      return run;
    },
    found = [],
    // `olds` make room, and each of `ends` gets a line in this order.
    test = (kind, olds, ends, own) => {
      const run = bare(olds),
        steps = olds.map(({ id }) => ({ type: "DELETE_EDGE", id }));
      for (const [from, to] of ends) {
        const line = {
          type: "BUILD_EDGE",
          from,
          to,
          path: own ?? route(run, from, to),
        };
        if (!line.path?.length || !applyCommand(run, line).ok) return;
        steps.push(line);
      }
      const net = fair(s, steps);
      if (!net) return;
      const was = olds.reduce((n, e) => n + price(e.path), 0),
        lines = steps.slice(olds.length),
        cost = lines.reduce((n, l) => n + price(l.path), 0),
        more = sent(net.cities) - sent(now);
      // Another way for the same price that brings the same is only news for a hub.
      if (kind === "way" && cost === was && !more && type === "C") return;
      found.push({ kind, olds, lines, was, cost, now, then: net.cities, more });
    };
  for (const old of s.edges.filter((e) => e.to === place.id)) {
    const { from, to, path } = old;
    if (kinds.includes("way")) {
      const run = bare([old]),
        short = route(run, from, to);
      for (const way of [
        short,
        alternative(run, from, to, short),
        ...path.slice(1, -1).map((cell) => around(run, from, to, cell)),
      ])
        if (way?.length && String(way) !== String(path))
          test("way", [old], [[from, to]], way);
    }
    if (kinds.includes("source"))
      for (const { id, type } of s.nodes) {
        if (type === "C" || [from, to].includes(id) || !fed.has(id)) continue;
        const exits = s.edges.filter((e) => e.from === id);
        if (exits.length < 2) test("source", [old], [[id, to]]);
        // Both exits are taken, so one of its cities changes places with this one.
        else
          for (const e of exits)
            if (node(s, e.to).type === "C" && e.to !== to)
              for (const ends of [
                [
                  [id, to],
                  [from, e.to],
                ],
                [
                  [from, e.to],
                  [id, to],
                ],
              ])
                test("source", [old, e], ends);
      }
  }
  return kinds.flatMap(
    (kind) =>
      found
        .filter((t) => t.kind === kind)
        .sort(
          (a, b) => b.more - a.more || a.cost - a.was - b.cost + b.was,
        )[0] ?? [],
  );
}
// What a level was about, answered by the network that finished it. The first three look
// at its lines, the others say their own sentence. A city that had to wait for more than
// every tenth of its packages is told as it was.
export function gain(s) {
  const { end } = s.level;
  if (end) {
    const [id, { got, need }] = Object.entries(s.level.timed ? sums(s) : {})
      .filter(([, c]) => c.need)
      .sort(([, a], [, b]) => a.got / a.need - b.got / b.need)[0] ?? ["", {}];
    if (got < 0.9 * need)
      return (
        nodeName(s, id) +
        " " +
        got +
        " paket aldı, " +
        (need - got) +
        " paket eksik kaldı."
      );
    // What came over the water is told only when a boat really brought it there.
    return s.levelId === "last-ferry" &&
      s.edges.some(
        (e) =>
          sails(s.level, e.path) &&
          (e.to === "c2" || behind(s, e.to).some((n) => (n.id ?? n) === "c2")),
      )
      ? "Vapurdan gelen paketler Erciş’e ulaştı."
      : end;
  }
  const fed = supplied(s),
    ends = (id) => node(s, id),
    lines = s.edges.filter((e) => fed.has(e.from) && ends(e.to).type === "C"),
    direct = lines.filter((e) => ends(e.from).type === "P"),
    names = (list) =>
      [...new Set(list.map((e) => nodeName(s, e.to)))].join(" ve ");
  if (s.levelId === "intro")
    return direct.length
      ? names(direct) + " paketini doğrudan fabrikadan alıyor."
      : "Tek merkez iki şehre birden paket gönderiyor.";
  if (s.levelId === "short-path") {
    const last = lines.find((e) => e.to === "c3"),
      [a, b] = last ? [ends(last.from), ends(last.to)] : [];
    return last &&
      last.path.length - 1 === Math.abs(a.x - b.x) + Math.abs(a.y - b.y)
      ? "Aydın’ın en kısa yolunu boş bırakmıştın."
      : "Üç şehir de kendi yolunu buldu.";
  }
  if (s.levelId === "double-demand")
    return direct.length
      ? names(direct) + " paketini fabrikadan aldı, merkezde yer kaldı."
      : "Merkezin iki çıkışı bütün şehirlere yetti.";
}
// A finished level against the best result before it. Spending less is a record,
// never a payment, so the credits are always "daha az harcadın".
export function verdict(best, { stars, spent }) {
  if (!best) return "Bu bölümü ilk kez bitirdin!";
  const gap = Math.abs(best.spent - spent),
    row = (n) => "★".repeat(n);
  if (stars > best.stars || (stars === best.stars && spent < best.spent))
    return (
      (stars > best.stars
        ? row(best.stars) + " → " + row(stars) + ", önceki"
        : "Önceki") +
      " en iyi sonucundan " +
      gap +
      " kredi daha az harcadın."
    );
  return (
    (gap ? "Bu deneme · " + spent + " kredi\n" : "") +
    "En iyi sonucun · " +
    best.spent +
    " kredi"
  );
}
// The line with the most to gain from another way through the network that
// really stands, once a level is over. Only the price of building is compared.
export function longWay(s) {
  const [best] = s.edges
    .filter((e) => e.cost)
    .map((e) => {
      const { from, to } = e,
        rest = {
          ...s,
          completed: false,
          credits: Infinity,
          edges: s.edges.filter((o) => o !== e),
        },
        path = route(rest, from, to),
        { ok, cost } = validateCommand(rest, {
          type: "BUILD_EDGE",
          from,
          to,
          path,
        });
      return { e, less: ok ? e.cost - cost : 0 };
    })
    .sort((a, b) => b.less - a.less);
  return best?.less > 0
    ? "Tekrar oynarsan " +
        nodeName(s, best.e.from) +
        " → " +
        nodeName(s, best.e.to) +
        " hattını, diğer hatlar aynıyken " +
        best.less +
        " kredi daha ucuza kurabilirsin."
    : "";
}
// What was paid for something else than the lines that still stand.
export function spending(s) {
  const lines = s.edges.reduce((sum, e) => sum + e.cost, 0),
    upgrades = rules.upgrade * s.nodes.filter((n) => n.upgraded).length,
    depots = rules.store.price * s.nodes.filter((n) => n.store).length,
    parts = rules.part.price * s.nodes.filter((n) => n.part).length,
    lost = s.spent - lines - upgrades - depots - parts,
    back = paid(s) - s.spent;
  return upgrades || lost || depots || parts || back
    ? "Hatlar " +
        lines +
        (depots ? " · depo " + depots : "") +
        (parts ? " · raf ve kapı " + parts : "") +
        (upgrades ? " · yükseltme " + upgrades : "") +
        (lost ? " · silinen hatlar " + lost : "") +
        " kredi" +
        (back ? ". Satıştan " + back + " kredi döndü, yıldıza sayılmaz." : "")
    : "";
}
// The way this player chose, where the map has more than one: by water or by land,
// through the gate or around it, out of one factory or out of several.
export function chosen(s) {
  const fed = supplied(s),
    from = (id, seen = [id]) =>
      s.edges
        .filter((e) => e.to === id && fed.has(e.from) && !seen.includes(e.from))
        .flatMap((e) => {
          const boat = sails(s.level, e.path);
          return node(s, e.from).type === "P"
            ? { boat, id: e.from }
            : from(e.from, [...seen, e.from]).map((w) => ({
                ...w,
                boat: w.boat || boat,
              }));
        }),
    cities = s.nodes
      .filter((n) => n.demand)
      .map(({ id }) => ({ name: nodeName(s, id), ways: from(id) })),
    names = (test) =>
      cities
        .filter(({ ways }) => test(ways))
        .map((c) => c.name)
        .join(", ")
        .replace(/, ([^,]*)$/, " ve $1"),
    sea = (w) => w.boat;
  if (s.level.ferry) {
    const list = [
      [names((ways) => !ways.some(sea)), " karadan"],
      [names((ways) => ways.length && ways.every(sea)), " vapurla"],
      [names((ways) => ways.some(sea) && !ways.every(sea)), " iki yoldan"],
    ].filter(([who]) => who);
    return (
      "Senin yolun: " +
      (cities.some(({ ways }) => ways.some(sea))
        ? list.map((a) => a.join("")).join(", ") + "."
        : "vapuru hiç kullanmadın.")
    );
  }
  if (s.level.gate)
    return s.gate
      ? "Senin yolun: geçidi açıp kısadan gittin."
      : "Senin yolun: geçidi açmadan dağı dolaştın.";
  const many = names((ways) => new Set(ways.map((w) => w.id)).size > 1);
  return many && "Senin yolun: " + many + " birden çok fabrikaya bağlı.";
}
