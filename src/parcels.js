// What moves between the buildings: parcels on the lines, the doors they pass and the
// rollers that carry them out. Everything here follows from the flow of the last turn.
// It is only a picture and never changes the game.
import { node, sails } from "./game.js";
import { afloat, beat, belt, landing, pile, tripOf } from "./ferry.js";
import { lamp, navy, white } from "./cities.js";
export const ease = (t) => t * t * (3 - 2 * t);
// Cells for each millisecond on the way to a pier.
const shore = 0.004;
const clamp = (t) => Math.min(1, Math.max(0, t));
// A door is up while a parcel stands in it, a little before and a little after.
const passing = (t) => ease(clamp((t - 0.45) / 0.2) * clamp((1.5 - t) / 0.3));
// When the first parcel of each line leaves and when the first one is at a city, both
// from now: a building that only passes them on waits for the box to come in.
export function firstWay(s, from) {
  const type = (id) => node(s, id).type,
    used = s.edges.filter((e) => e.flow),
    ahead = new Map(),
    leave = (e, seen = []) => {
      if (type(e.from) === "P" || seen.includes(e)) return 0;
      const into = used.filter((o) => o.to === e.from);
      // A full building sends what is already inside, so nobody waits for a box.
      if (!into.length) return 0;
      return Math.min(...into.map((o) => leave(o, [...seen, e]) + ride(o)));
    },
    ride = (e) => (e.path.length - 1) / rhythm(s, e).pace;
  let there = Infinity;
  for (const e of used) {
    const at = leave(e);
    ahead.set(e.id, from + at);
    if (type(e.to) === "C") there = Math.min(there, from + at + ride(e));
  }
  // The game stands still until then, so without a box on its way it goes on.
  return { ahead, there: there === Infinity ? from : there };
}
// Parcels leave at even steps. A short line has fewer of them and is not run faster.
// Roads that meet all run alike, so a parcel goes on behind the junction as it came.
export function rhythm(s, { from, to, path }) {
  const length = path.length - 1;
  if ([from, to].some((id) => node(s, id).type === "J"))
    return {
      capacity: Math.max(1, Math.round(length / 2.4)),
      spacing: 2.4,
      pace: 0.005,
    };
  const capacity = Math.min(4, Math.ceil(length / 1.4));
  return {
    capacity,
    spacing: length / capacity,
    pace: Math.max(0.003, length / 1800),
  };
}
export function createTraffic(s) {
  const trips = new Map();
  let was = 0,
    turn = -1;
  // One entry for each line. A step back copies the game, but the lines that it
  // leaves as they were keep their parcels.
  // What was paid for to send more over this line.
  const grown = (e) =>
    Number(!!e.wide) + Number(node(s, e.from).part === "door");
  function tripFor(e) {
    let trip = trips.get(e.id);
    if (
      !trip ||
      (trip.path !== e.path && String(trip.path) !== String(e.path))
    ) {
      trip = {
        list: [],
        next: -Infinity,
        first: !!e.first,
        grown: grown(e),
        turned: -Infinity,
        // Only a line that went elsewhere before has another path now.
        hot: !!trip,
      };
      trips.set(e.id, trip);
    }
    trip.path = e.path;
    return trip;
  }
  // Moves the picture on to this time. `hidden` lines are shown as if they were gone.
  // Tells which marked parcels have just arrived. `ahead` holds the lines whose very
  // first parcel is on its way before the first turn, each with its time to leave.
  function step(time, reduce, hidden = [], ahead) {
    const came = [];
    if (s.tick < turn || time < was) trips.clear();
    turn = s.tick;
    for (const id of trips.keys())
      if (hidden.includes(id) || !s.edges.some((e) => e.id === id))
        trips.delete(id);
    for (const e of s.edges) {
      if (hidden.includes(e.id)) continue;
      const trip = tripFor(e),
        { list } = trip,
        length = e.path.length - 1,
        { spacing, pace } = rhythm(s, e);
      if (trip.first !== !!e.first) {
        trip.first = !!e.first;
        trip.turned = time;
        trip.hot = trip.first;
      }
      // The first parcel after a paid step carries it as well.
      if (grown(e) > trip.grown) trip.hot = true;
      trip.grown = grown(e);
      // Paused and reduced-motion views have no clock to finish a sign change.
      if (!s.speed || reduce) trip.turned = -Infinity;
      if (reduce) {
        trip.waits = undefined;
        trip.hot = false;
        trip.next = -Infinity;
        list.length = 0;
        trip.out = undefined;
        continue;
      }
      if (sails(s.level, e.path)) {
        toPier(e, trip, time);
        fromPier(e, trip, time);
        continue;
      }
      const on = node(s, e.to).type === "J";
      while (
        list.length &&
        (time - list[0].at) * pace >= length + (on ? 0 : 0.35)
      ) {
        const box = list.shift();
        if (on) hand(e, { ...box, at: box.at + length / pace });
        else if (box.hot) came.push(e.to);
      }
      // Behind a junction only what comes over the road goes on.
      if (node(s, e.from).type === "J") continue;
      // No new parcel without real flow. One that is late because of a slow picture
      // still leaves at its own time, so the steps stay even at any frame rate.
      const begin = time - 0.5 / pace;
      if (ahead && !trip.list.length && time >= ahead.get(e.id))
        trip.hot = true;
      if (!(e.flow || time >= ahead?.get(e.id)) || trip.next > begin) continue;
      const at = trip.next > was - 0.5 / pace ? trip.next : begin;
      // It keeps the lanes it left with, however much the line carries later.
      list.push({
        at,
        lanes: !e.wide ? [0] : 2 * e.flow > e.cap ? [-1, 1] : [1],
        hot: trip.hot,
      });
      trip.hot = false;
      trip.next = at + spacing / pace;
    }
    was = time;
    return came;
  }
  // The very parcel goes on along the arm whose share is due. A road that is full of
  // others lets it in behind the last one.
  const shares = new Map();
  function hand(e, box) {
    const arms = s.edges.filter((o) => o.from === e.to && o.flow),
      all = arms.reduce((v, o) => v + o.flow, 0);
    let next;
    for (const o of arms) {
      shares.set(o.id, (shares.get(o.id) ?? 0) + o.flow / all);
      if (!next || shares.get(o.id) > shares.get(next.id)) next = o;
    }
    if (!next) return;
    shares.set(next.id, shares.get(next.id) - 1);
    const trip = tripFor(next),
      at = Math.max(box.at, (trip.list.at(-1)?.at ?? -Infinity) + 200);
    trip.list.push({ ...box, at, lanes: next.wide ? box.lanes : [0] });
  }
  // What is made for the boat in a turn rolls to the pier together, as one parcel.
  function toPier(e, trip, time) {
    const leg = e.path.findIndex((p) => sails(s.level, [p])) - 1,
      { waits } = tripOf(s, e),
      more = waits - (trip.waits ?? waits);
    trip.waits = waits;
    if (leg < 1 || more < 0) trip.list.length = 0;
    if (leg > 0 && more > 0)
      trip.list.push({ at: time - 0.5 / shore, count: more });
    while (trip.list.length && (time - trip.list[0].at) * shore >= leg)
      trip.list.shift();
  }
  // Where the parcels of this line are now: the place on its path, the lane, the size.
  function places(e, time, reduce) {
    const length = e.path.length - 1,
      { capacity, spacing, pace } = rhythm(s, e),
      // At a junction a parcel neither appears nor goes away.
      [starts, stops] = [e.from, e.to].map((id) => node(s, id).type !== "J"),
      trip = trips.get(e.id);
    if (!trip) return [];
    const boat = sails(s.level, e.path);
    if (reduce) {
      const dry = boat && afloat(s, e);
      if (boat ? !s.tick : !e.flow) return [];
      const lanes = !e.wide ? [0] : 2 * e.flow > e.cap ? [-1, 1] : [1];
      return Array.from({ length: capacity }, (_, j) =>
        lanes.map((lane) => ({
          t: (time * 0.003 + (j + (lane < 0 ? 0.5 : 0)) * spacing) % length,
          lane,
          size: 1,
        })),
      )
        .flat()
        .filter(({ t }) => !dry || dry(t));
    }
    if (boat) {
      const out = trip.list.map(({ at }) => {
        const t = (time - at) * shore;
        return { t, lane: 0, size: ease(clamp(t / 0.85)) };
      });
      return [...out, ...ashore(e, time)];
    }
    return trip.list
      .flatMap(({ at, lanes, hot }) =>
        lanes.map((lane) => {
          const t = (time - at) * pace - (lane < 0 ? 0.35 : 0);
          return {
            t,
            lane,
            hot,
            size: ease(
              clamp(
                Math.min(
                  starts ? t / 0.85 : 1,
                  stops ? (length - t) / 0.72 : 1,
                ),
              ),
            ),
          };
        }),
      )
      .filter(({ t }) => t >= 0 && t < length);
  }
  const inland = (e) =>
    e.path.length - 2 - e.path.findLastIndex((p) => sails(s.level, [p]));
  // Every box joins the pile on the frame its hop ends and leaves it when the belt has
  // room behind the one before. A long way may still be full when the next boat lands.
  function fromPier(e, trip, time) {
    const { full, phase } = tripOf(s, e),
      leg = inland(e),
      out = (trip.out ??= { list: [], count: 0, last: -Infinity });
    let count = 0;
    while (count < full && landing(count, full) <= phase) count++;
    if (count < out.count) out.count = 0;
    for (; leg > 0 && out.count < count; out.count++) {
      out.last = Math.max(time, out.last + beat(leg));
      out.list.push({ at: out.last, k: out.count });
    }
    while (out.list.length && (time - out.list[0].at) * belt(leg) >= leg)
      out.list.shift();
  }
  function ashore(e, time) {
    const leg = inland(e),
      start = e.path.length - 1 - leg;
    return (trips.get(e.id)?.out?.list ?? []).map(({ at, k }) => {
      const d = (time - at) * belt(leg),
        [side, up] = d < 0 ? pile(k, (at - time) / beat(leg)) : [0, 0];
      return {
        t: start + Math.max(0, d),
        lane: 0,
        side,
        up,
        size: (0.7 + 0.3 * clamp(d * 3)) * ease(clamp((leg - d) / 0.72)),
      };
    });
  }
  // How far the door at the start or at the end of a line is up, and how far its
  // rollers have turned.
  function door(e, time, end) {
    const { list = [] } = trips.get(e.id) ?? {},
      length = e.path.length - 1,
      pace = sails(s.level, e.path) ? shore : rhythm(s, e).pace;
    let open = 0,
      roll = 0;
    if (end && sails(s.level, e.path))
      for (const { t } of ashore(e, time))
        open = Math.max(open, passing(length - t));
    else
      for (const { at } of list) {
        const t = (time - at) * pace,
          by = passing(end ? length - t : t);
        if (by <= open) continue;
        open = by;
        roll = t * 7;
      }
    return { open, roll: roll % (Math.PI / 2) };
  }
  return {
    step,
    places,
    door,
    // Still on the way to the pier, so not to be counted there as well.
    under: (e) =>
      (trips.get(e.id)?.list ?? []).reduce((v, p) => v + p.count, 0),
    // How far the sign over an exit that goes first has come up.
    lead(e, time) {
      const { first, turned } = trips.get(e.id) ?? {};
      if (turned === undefined) return Number(!!e.first);
      const t = ease(clamp((time - turned) / 320));
      return first ? t : 1 - t;
    },
  };
}
// The short table in front of an exit, the shutter in its gate and, over the exit that
// goes first, a raised beam. `add` draws one box.
export function exitTable(add, e, { open, roll }, lead, table, hue) {
  const [[a, b], [u, v]] = e.path,
    [dx, dz] = [u - a, v - b],
    turn = dx ? 0 : Math.PI / 2,
    at = (d, side = 0) => [a + d * dx + side * dz, b + d * dz + side * dx],
    box = (d, side, y, w, h, across, tint, spin = 0, aside = 0) => {
      const [x, z] = at(d, side);
      add(x, y, z, w, h, across, tint, turn + aside, spin);
    };
  if (table) {
    for (const side of [-0.3, 0.3])
      box(0.93, side, 0.26, 0.42, 0.18, 0.09, 0xffa411);
    for (const d of [0.83, 1.03])
      box(d, 0, 0.21, 0.11, 0.11, 0.46, white, roll);
  }
  if (lead > 0.02) {
    const h = 0.86 * lead;
    for (const side of [-0.38, 0.38])
      box(0.93, side, h / 2, 0.12, h, 0.12, 0xe4622c);
    box(0.93, 0, h, 0.18, 0.15, 0.94, 0xffde35);
  }
  if (dx + dz > 0) shutter(add, [a, b], [dx, dz], 1.22, open);
  else if (table && e.path.length > 3) canopy(box, hue, dx ? 1 : -1);
}
// A way out on a side that is turned away is hidden by its own building. A small roof
// over the belt behind it takes the place of the gate, with an arrow on top.
function canopy(box, hue, way) {
  const d = 1.34;
  for (const side of [-0.36, 0.36]) box(d, side, 0.42, 0.42, 0.84, 0.1, white);
  box(d, 0, 0.9, 0.56, 0.12, 0.96, hue);
  for (const k of [-1, 1])
    box(
      d + 0.05,
      0.11 * k,
      0.98,
      0.34,
      0.06,
      0.1,
      white,
      0,
      (k * way * Math.PI) / 4,
    );
}
// A gate on one of the two sides the camera sees. The shutter goes up into its frame.
export function shutter(
  add,
  [x, z],
  [dx, dz],
  size,
  open,
  along = 0,
  w = 0.48,
) {
  const face = (y, h, wide, tint, out) =>
    add(
      x + size * (dx * out + dz * along),
      size * y,
      z + size * (dz * out + dx * along),
      size * (dx ? 0.03 : wide),
      size * h,
      size * (dx ? wide : 0.03),
      tint,
    );
  if (open > 0.04) face(0.42, 0.34, w, lamp, 0.6);
  const h = 0.34 * (1 - open);
  if (h > 0.02) {
    face(0.59 - h / 2, h, w, 0x8fa3b5, 0.615);
    face(0.6 - h, 0.035, w, navy, 0.627);
  }
}
