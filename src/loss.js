// Why a timed level ended without enough packages. The game keeps what every city got
// in every period, not how the network looked then. So the network that stands at the
// end is held against what that period asked for, and every sentence says it that way.
import {
  begin,
  createState,
  node,
  output,
  playOut,
  rateOf,
  sails,
  share,
  sources,
  sums,
} from "./game.js";
import { nodeName, supplier, upstream } from "./guide.js";
// Every city that went short in a period, the largest gap first. Equal ones keep the
// order of the periods.
export const gaps = (s) =>
  s.tally
    .flatMap((period, stage) =>
      Object.entries(period).map(([id, { got, need }]) => ({
        id,
        stage,
        got,
        need,
      })),
    )
    .filter(({ got, need }) => got < need)
    .sort((a, b) => b.need - b.got - (a.need - a.got));
// What a line has room for in one turn. A boat brings its load once in a while.
const perTurn = (s, e) =>
  sails(s.level, e.path) ? s.level.ferry.load / s.level.ferry.every : e.cap;
// The same level with the network of the end standing from the first turn.
export function early(s) {
  const run = createState(s.level, s.grant);
  run.nodes = s.nodes.map((n) => ({
    ...n,
    stock: 0,
    rr: 0,
    wait: 0,
    ahead: 0,
  }));
  run.edges = s.edges.map((e) => ({ ...e, flow: 0 }));
  run.joints = s.joints.map((n) => ({ ...n, rr: 0 }));
  begin(run);
  return playOut(run);
}
const sum = (list, of) => list.reduce((v, x) => v + of(x), 0);
// The tightest link between the factories and this city, measured by what that period
// asked for: the lines into a building, the way out of a hub or what is made at all.
export function tightest(s, { id, stage }) {
  const period = s.level.stages[stage],
    into = (n) => s.edges.filter((e) => e.to === n.id),
    outOf = (n) => s.edges.filter((e) => e.from === n.id),
    from = (e) => node(s, e.from),
    // A line brings no more than its factory makes, however wide it is.
    gives = (e) =>
      sum(sources(s, from(e)), (n) =>
        n.type === "P" ? rateOf(period, n) : 99,
      ),
    brings = (e) => Math.min(perTurn(s, e), gives(e)),
    // What has to come out of these buildings together. Other ways into the same place
    // take their part first.
    asked = (group) =>
      sum([...new Set(group.flatMap(outOf).map((e) => node(s, e.to)))], (to) =>
        Math.max(
          0,
          needs(to) -
            sum(
              into(to).filter((e) => !group.includes(from(e))),
              brings,
            ),
        ),
      ),
    needs = (n) => (n.type === "C" ? period.demand[n.id] : asked([n])),
    city = node(s, id),
    links = [];
  // Without any factory behind it the way is cut where nothing goes in.
  if (!upstream(s, id).some((n) => n.type === "P"))
    return {
      kind: "none",
      nodes: [(upstream(s, id).find((n) => !into(n).length) ?? city).id],
      lines: [],
    };
  for (const n of upstream(s, id)) {
    const lines = into(n),
      makers = lines.map(from).filter((m) => m.type === "P");
    if (n.type === "H")
      links.push({
        kind: "exit",
        can: output(n),
        need: needs(n),
        nodes: [n.id],
        lines: outOf(n),
      });
    const thin = lines.filter((e) => perTurn(s, e) < gives(e));
    if (thin.length)
      links.push({
        kind: thin.some((e) => sails(s.level, e.path)) ? "boat" : "line",
        can: sum(lines, brings),
        need: needs(n),
        nodes: [n.id],
        lines: thin,
      });
    if (makers.length)
      links.push({
        kind: "made",
        can: sum(makers, (m) => rateOf(period, m)),
        need: asked(makers),
        nodes: makers.map((m) => m.id),
        lines: lines.filter((e) => makers.includes(from(e))),
      });
  }
  // Two ways from the same factories each look as if the other one could do the rest.
  const makers = upstream(s, id).filter((n) => n.type === "P"),
    towns = s.nodes.filter(
      (n) =>
        n.type === "C" && upstream(s, n.id).some((m) => makers.includes(m)),
    );
  links.unshift({
    kind: "made",
    can: sum(makers, (m) => rateOf(period, m)),
    // What a factory of its own brings there is not counted against these.
    need: towns.every((n) =>
      upstream(s, n.id).every((m) => m.type !== "P" || makers.includes(m)),
    )
      ? sum(towns, needs)
      : 0,
    nodes: makers.map((m) => m.id),
    lines: s.edges.filter((e) => makers.includes(from(e))),
  });
  // Of equally tight ones the one closer to the factories holds the others back.
  return links
    .reverse()
    .filter((l) => l.can < l.need)
    .sort((a, b) => a.can / a.need - b.can / b.need)[0];
}
// The one thing to look at after a loss, or nothing if it cannot be shown.
export function cause(s, gap) {
  // Where this stage had enough on paper, another short one of the same city tells why.
  const link = [gap, ...gaps(s).filter((g) => g.id === gap.id)]
      .map((g) => tightest(s, g))
      .find(Boolean),
    then = link?.kind !== "none" && early(s),
    { got, need } = (then && then.tally[gap.stage][gap.id]) || {};
  return then && (share(then) >= s.level.pass || got >= need)
    ? {
        kind: "late",
        can: share(then),
        // A depot on the way is what the player added last, so it is shown first.
        nodes: upstream(s, gap.id)
          .filter((n) => n.store)
          .map((n) => n.id)
          .slice(0, 1),
        lines: s.edges.filter((e) => e.to === gap.id),
      }
    : link;
}
export function reason(s, gap, tight) {
  if (!tight) return "";
  const { kind, can, need, nodes } = tight,
    who = nodes.map((id) => nodeName(s, id)).join(" ve "),
    // Only what can still be done is advised: every exit may be taken.
    second = nodes[0] && supplier(s, node(s, nodes[0])),
    { ferry } = s.level;
  return {
    none: () =>
      who +
      (node(s, nodes[0]).type === "C" ? " şehrine" : " binasına") +
      " hat çizmedin.",
    late: () =>
      can < s.level.pass
        ? "Hatları daha erken kursaydın " +
          nodeName(s, gap.id) +
          " bu aşamada bütün paketlerini alırdı."
        : "Geç kaldın. " +
          (nodes.length ? "Depoyu" : "Bu hatları") +
          " en başta kursaydın teslimat %" +
          can +
          " olurdu.",
    exit: () =>
      who +
      " her tur en fazla " +
      can +
      " paket gönderiyor. " +
      need +
      " gerekiyordu. " +
      (node(s, nodes[0]).part
        ? "Bir şehre fabrikadan hat çiz."
        : "Ek kapı kurmayı dene."),
    made: () =>
      who +
      " her tur " +
      can +
      " paket üretti, " +
      need +
      " gerekiyordu. Önceden depo kur ya da başka fabrikadan hat çiz.",
    line: () =>
      (node(s, nodes[0]).store
        ? "Depoya"
        : node(s, nodes[0]).type === "J"
          ? "Ortak yola"
          : who + (node(s, nodes[0]).type === "C" ? " şehrine" : " binasına")) +
      " giden " +
      (s.edges.filter((e) => e.to === nodes[0]).length > 1 ? "hatlar" : "hat") +
      " her tur en fazla " +
      can +
      " paket taşıyor. " +
      need +
      " gerekiyordu. " +
      (s.level.wide
        ? "Genişlet" + (second ? " ya da ikinci hat çiz." : ".")
        : second
          ? "İkinci hat çiz."
          : ""),
    boat: () =>
      "Vapur " +
      ferry.every +
      " turda en fazla " +
      ferry.load +
      " paket getiriyor. " +
      // What comes by land takes its part first.
      Math.round(ferry.every * (need - can) + ferry.load) +
      " gerekiyordu. " +
      (second
        ? "Bir hat daha çiz."
        : "Karşı kıyıya depo kur ya da karadan git."),
  }[kind]();
}
// The city that lost the most crates, in the stage in which it went short the most.
export function worst(s) {
  const lack = ({ need, got }) => need - got,
    [id] = Object.entries(sums(s)).reduce((a, b) =>
      lack(b[1]) > lack(a[1]) ? b : a,
    );
  return gaps(s).find((g) => g.id === id);
}
