// Builds the endless map from a seed: every building, and what each week brings.
// The result is an ordinary level, so the same rules and save checks apply.
const names =
  "Tokyo Seul Dubai Miami Lima Oslo Kahire Dakar Delhi Pekin Havana Sydney".split(
    " ",
  );
const size = 20,
  weeks = 30;
// What opens in each week. The letter is the building, the number its colour.
const opening = [
  "P0 C0",
  "C0",
  "P1 C1",
  "",
  "C1",
  "P0 C0",
  "",
  "C1",
  "P1",
  "C0",
];
const later = ["P0", "C1", "", "P1 C0", "", "C1"];
// Buildings of a week lie this far from the middle. The camera shows the same area.
export const reachOf = (week) => Math.min(8.5, 5 + week * 0.7);
export function randomSeed() {
  return 1 + Math.floor(Math.random() * 2147483645);
}
// The rules a new map is made by. Older games keep the ones they began with.
export const newest = 3;
export function makeEndless(seed, version = newest) {
  let value = seed;
  const random = () => (value = (value * 16807) % 2147483647) / 2147483647;
  const pick = (list) => list[Math.floor(random() * list.length)];
  random();
  const nodes = [],
    start = {};
  const count = { P: 0, C: 0 };
  for (const [week, plan] of [...opening, ...later].entries())
    for (const [type, kind] of plan.split(" ").filter(Boolean)) {
      const reach = reachOf(week);
      let x,
        y,
        gap = 5;
      do {
        x = Math.round(9.5 + (random() * 2 - 1) * reach);
        y = Math.round(9.5 + (random() * 2 - 1) * reach);
        gap -= 0.01;
      } while (nodes.some((n) => Math.hypot(n.x - x, n.y - y) < gap));
      const id = type.toLowerCase() + ++count[type];
      start[id] = week;
      nodes.push({ id, type, x, y, kind: Number(kind) });
      if (type === "C") nodes.at(-1).name = names[count.C - 1];
    }
  const obstacles = [];
  for (let i = 0; i < 40 && obstacles.length < 9; i++) {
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
    pending = [],
    stages = [];
  let planned = demand;
  for (let week = 0; week < weeks; week++) {
    for (const n of nodes) {
      const open = start[n.id] <= week;
      if (n.type === "C") demand[n.id] = open ? demand[n.id] || 1 : 0;
      else rate[n.id] = open ? rate[n.id] || 2 : 0;
    }
    // Keep the original seeded growth schedule. From week 22, new games
    // spread each week's increases over separate weeks in city order.
    if (version >= 2 && week === 21) planned = { ...demand };
    const changes = [];
    for (
      let i = 0;
      i < (week < 3 ? 0 : week < 8 ? 1 : week < 14 ? 2 : 3);
      i++
    ) {
      const grown = nodes.filter(
        (n) => n.type === "C" && start[n.id] < week && planned[n.id] < 8,
      );
      if (grown.length) {
        const id = pick(grown).id;
        planned[id]++;
        if (planned !== demand) changes.push(id);
      }
    }
    if (changes.length)
      pending.push(
        ...changes.sort((a, b) => Number(a.slice(1)) - Number(b.slice(1))),
      );
    if (pending.length) demand[pending.shift()]++;
    // Producers follow, so that every week can be supplied.
    for (const kind of [0, 1]) {
      const of = (type) =>
        nodes.filter(
          (n) => n.type === type && n.kind === kind && start[n.id] <= week,
        );
      const need = of("C").reduce((v, n) => v + demand[n.id], 0),
        makers = of("P");
      while (
        makers.length &&
        makers.reduce((v, n) => v + rate[n.id], 0) < need * 1.15
      )
        rate[makers.toSorted((a, b) => rate[a.id] - rate[b.id])[0].id]++;
    }
    stages.push({
      rate: { ...rate },
      demand: { ...demand },
      target: 1,
      min: 1,
    });
  }
  // The tenth week of a new map is calm for one city: the busiest one that asks for
  // the same before and after. No random number is drawn, so the map stays the same.
  if (version >= 3) {
    const [a, b, c] = stages.slice(8, 11).map((x) => x.demand),
      [city] = Object.keys(b)
        .filter((id) => b[id] >= 2 && a[id] === b[id] && c[id] === b[id])
        .sort((x, y) => b[y] - b[x]);
    if (city) {
      b[city]--;
      stages[9].calm = city;
    }
  }
  return {
    id: "endless",
    version,
    endless: true,
    seed,
    name: "Sonsuz Ağ",
    size,
    hubs: 1,
    bridges: 1,
    obstacles,
    nodes,
    stages,
  };
}
