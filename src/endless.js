// Builds the endless map from a seed: every building, and what each week brings.
// The result is an ordinary level, so the same rules and save checks apply.
const names =
  "Tokyo Seul Dubai Miami Lima Oslo Kahire Dakar Delhi Pekin Havana Sydney".split(
    " ",
  );
const size = 24,
  middle = (size - 1) / 2;
// The weeks that count for the record. Whoever wants plays on with the same network.
export const weeks = 30;
// What opens in each week. The letter is the building, the number its colour. First one
// colour and a road to share, then the second one, in the tenth week nothing at all.
const opening = [
  "P0 C0",
  "C0",
  "",
  "P1 C1",
  "C1",
  "C0",
  "P0",
  "C1",
  "",
  "",
  "C0",
  "P1",
  "C1",
  "",
  "C0",
  "P0 C1",
  "",
  "P1 C0",
  "",
  "C1",
];
// From this week on the buildings open in the outer ring of the map.
const ring = 15;
// Buildings of a week lie this far from the middle. The camera shows the same area.
export const reachOf = (week) => Math.min(10.5, 5 + week * 0.5);
export function randomSeed() {
  return 1 + Math.floor(Math.random() * 2147483645);
}
const dice = (seed) => {
  let value = seed;
  const random = () => (value = (value * 16807) % 2147483647) / 2147483647;
  random();
  return random;
};
const pick = (random, list) => list[Math.floor(random() * list.length)];
// Producers follow their cities, so that every week can be supplied.
function supply(nodes, { rate, demand }) {
  for (const kind of [0, 1]) {
    const of = (type) =>
        nodes.filter((n) => n.type === type && n.kind === kind),
      need = of("C").reduce((v, n) => v + demand[n.id], 0),
      makers = of("P").filter((n) => rate[n.id]);
    while (
      makers.length &&
      makers.reduce((v, n) => v + rate[n.id], 0) < need * 1.15
    )
      rate[makers.toSorted((a, b) => rate[a.id] - rate[b.id])[0].id]++;
  }
}
export function makeEndless(seed) {
  const random = dice(seed);
  const nodes = [],
    start = {};
  const count = { P: 0, C: 0 };
  for (const [week, plan] of opening.entries())
    for (const [type, kind] of plan.split(" ").filter(Boolean)) {
      const reach = reachOf(week);
      let x,
        y,
        gap = 5;
      do {
        x = Math.round(middle + (random() * 2 - 1) * reach);
        y = Math.round(middle + (random() * 2 - 1) * reach);
        gap -= 0.01;
      } while (
        nodes.some((n) => Math.hypot(n.x - x, n.y - y) < gap) ||
        (week >= ring &&
          Math.max(Math.abs(x - middle), Math.abs(y - middle)) < 7)
      );
      const id = type.toLowerCase() + ++count[type];
      start[id] = week;
      nodes.push({ id, type, x, y, kind: Number(kind) });
      if (type === "C") nodes.at(-1).name = names[count.C - 1];
    }
  const obstacles = [];
  for (let i = 0; i < 60 && obstacles.length < 13; i++) {
    const x = 1 + Math.floor(random() * (size - 3)),
      y = 1 + Math.floor(random() * (size - 2));
    for (const p of [
      [x, y],
      [x + 1, y],
    ])
      if (
        nodes.every((n) => Math.hypot(n.x - p[0], n.y - p[1]) >= 2) &&
        !obstacles.some((o) => String(o) === String(p))
      )
        obstacles.push(p);
  }
  const demand = {},
    rate = {},
    stages = [];
  let waiting = [];
  for (let week = 0; week < weeks; week++) {
    for (const n of nodes) {
      const open = start[n.id] <= week;
      if (n.type === "C") demand[n.id] = open ? demand[n.id] || 1 : 0;
      else rate[n.id] = open ? rate[n.id] || 2 : 0;
    }
    // The tenth week brings nothing. Later more cities want to grow than a player can
    // follow, so from week 22 on they wait for their turn, and after week 24 every
    // second week is there to build for the next one.
    const late = week > 23 && week % 2;
    const many =
      week < 2 || week === 9 || late ? 0 : week < 15 || week > 18 ? 1 : 2;
    for (let i = 0; i < many; i++) {
      const grown = nodes.filter(
        (n) =>
          n.type === "C" &&
          start[n.id] < week &&
          demand[n.id] + waiting.filter((id) => id === n.id).length < 6,
      );
      if (grown.length) waiting.push(pick(random, grown).id);
    }
    if (week < 21) {
      for (const id of waiting) demand[id]++;
      waiting = [];
    } else if (waiting.length && !late) demand[waiting.shift()]++;
    const stage = {
      rate: { ...rate },
      demand: { ...demand },
      target: 1,
      min: 1,
    };
    supply(nodes, stage);
    Object.assign(rate, stage.rate);
    stages.push(stage);
  }
  // The tenth week is calm for the busiest city. The week after it is as before.
  const { demand: calm } = stages[9],
    [city] = Object.keys(calm)
      .filter((id) => calm[id] >= 2 && stages[10].demand[id] === calm[id])
      .sort((a, b) => calm[b] - calm[a]);
  if (city) {
    calm[city]--;
    stages[9].calm = city;
  }
  return {
    id: "endless",
    version: 1,
    endless: true,
    seed,
    name: "Sonsuz Ağ",
    size,
    grant: 60,
    hubs: 1,
    bridges: 1,
    // The week in which each thing can be built for the first time.
    joints: 2,
    store: 7,
    relay: 7,
    lab: 11,
    obstacles,
    nodes,
    stages,
  };
}
// What counts for the record: the first thirty weeks, however long it went on.
export const counted = (s) => ({
  week: Math.min(weeks, s.stage + 1),
  total: s.weeks?.[weeks - 1] ?? s.total,
});
// The weeks after the thirtieth come from the seed and their own number alone. Nothing
// opens and nothing grows for good: two cities ask for more for one week, two for less,
// and every fifth week is calm. Only the weeks around the running one are kept.
export function lengthen(level, week) {
  const { stages, nodes, seed } = level,
    base = stages[weeks - 1];
  // Reopening a late week must not walk all the weeks since the milestone.
  stages.length = weeks;
  for (let at = Math.max(weeks, week - 1); at <= week + 2; at++) {
    const random = dice(1 + ((seed + at * 48271) % 2147483646)),
      stage = { ...base, rate: { ...base.rate }, demand: { ...base.demand } },
      shift = (by, room) => {
        const list = nodes.filter((n) => n.type === "C" && room(n.id));
        if (list.length) stage.demand[pick(random, list).id] += by;
      };
    for (let i = 0; i < 2; i++) {
      shift(-1, (id) => stage.demand[id] > 1);
      if ((at + 1) % 5)
        shift(1, (id) => stage.demand[id] < Math.min(7, base.demand[id] + 2));
    }
    supply(nodes, stage);
    stages[at] = stage;
  }
}
