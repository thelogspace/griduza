// Roads that meet, terminals and the research centre, on small maps of their own.
import { describe, expect, it, onTestFinished } from "vitest";
import {
  applyCommand,
  createState,
  forks,
  labOf,
  node,
  route,
  sums,
  tick,
  validateCommand,
} from "../../src/game.js";
import { rules } from "../../src/config.js";
import { receivers } from "../../src/guide.js";
import { levels } from "../../src/levels.js";
import { openSave } from "../../src/save.js";
const P = (id, x, y, more) => ({ id, type: "P", x, y, ...more }),
  C = (id, x, y, more) => ({ id, type: "C", x, y, ...more }),
  H = (id, x, y, more) => ({ id, type: "H", x, y, ...more });
// A timed level that nobody can lose, so only the network is looked at.
function map(nodes, demand, rate, more) {
  return {
    id: "harvest",
    version: 7,
    name: "Deneme",
    size: 14,
    timed: true,
    pass: 0,
    grant: 300,
    starBudget: 100,
    goldBudget: 200,
    obstacles: [],
    joints: true,
    relay: true,
    lab: true,
    wide: true,
    nodes,
    stages: [{ ticks: 500, demand, rate }],
    ...more,
  };
}
const line = (s, from, to, path = route(s, from, to)) => ({
    type: "BUILD_EDGE",
    from,
    to,
    path,
  }),
  build = (s, ...a) => applyCommand(s, line(s, ...a)),
  done = (s, ...a) => expect(build(s, ...a)).toMatchObject({ ok: true }),
  why = (s, ...a) => build(s, ...a).reasonKey,
  // Nothing comes from nowhere and nothing gets lost: what lay there, and what was
  // made, is what lies there now and what was used.
  run = (s, turns, look) => {
    for (let i = 0; i < turns; i++) {
      const stock = () => s.nodes.reduce((v, n) => v + n.stock, 0),
        was = stock();
      s.speed = 1;
      const { produced, delivered } = tick(s);
      expect(was + produced).toBe(stock() + delivered);
      for (const e of s.edges) expect(e.flow).toBeLessThanOrEqual(e.cap);
      look?.(s);
    }
    s.speed = 0;
  },
  got = (s) => Object.entries(sums(s)).map(([id, c]) => [id, c.got]),
  flow = (s, from, to) =>
    s.edges.find((e) => e.from === from && e.to === to).flow;
// One road along y = 6, and two cities that want to hang on it.
const fork = (more) =>
  createState(
    map(
      [P("p1", 1, 6), C("c1", 11, 6), C("c2", 6, 10), C("c3", 8, 2)],
      { c1: 1, c2: 1, c3: 1 },
      { p1: 4 },
      more,
    ),
  );
describe("a junction", () => {
  it("is built with the line, for one price, and taken back in one step", () => {
    const s = fork();
    done(s, "p1", "c1");
    const before = structuredClone(s),
      result = build(s, "6,6", "c2");
    // Only the new piece of road is paid for.
    expect(result).toEqual({ ok: true, cost: 8 });
    expect(s.joints).toMatchObject([{ id: "j1", x: 6, y: 6 }]);
    expect(s.edges.map((e) => [e.from, e.to, e.cost])).toEqual([
      ["p1", "j1", 10],
      ["j1", "c1", 10],
      ["j1", "c2", 8],
    ]);
    applyCommand(s, { type: "UNDO" });
    expect(s.edges).toEqual(before.edges);
    expect(s.joints).toEqual([]);
    expect([s.credits, s.spent, s.nextId]).toEqual([
      before.credits,
      before.spent,
      before.nextId,
    ]);
  });
  it("shares what the road carries, and no branch starves", () => {
    const s = fork();
    done(s, "p1", "c1");
    build(s, "6,6", "c2");
    run(s, 20, () => {
      expect(flow(s, "p1", "j1")).toBe(
        flow(s, "j1", "c1") + flow(s, "j1", "c2"),
      );
    });
    // Two a turn go along the road, one for each city, in the same turn.
    expect(got(s)).toEqual([
      ["c1", 20],
      ["c2", 20],
      ["c3", 0],
    ]);
    // A third branch does not make the road any wider.
    done(s, "j1", "c3");
    for (const n of s.nodes) n.stock = 0;
    const was = Object.fromEntries(got(s));
    run(s, 30);
    const now = got(s).map(([id, v]) => v - was[id]);
    expect(now.reduce((a, b) => a + b)).toBe(60);
    for (const v of now) expect(Math.abs(v - 20)).toBeLessThanOrEqual(1);
  });
  it("lets two roads flow together, and what does not fit waits at its source", () => {
    const s = createState(
      map(
        [P("p1", 1, 6), P("p2", 6, 1), C("c1", 11, 6)],
        { c1: 2 },
        { p1: 2, p2: 2 },
      ),
    );
    done(s, "p1", "c1");
    expect(build(s, "p2", "6,6")).toEqual({ ok: true, cost: 10 });
    const sent = { p1: 0, p2: 0 };
    run(s, 20, () => {
      for (const id in sent) sent[id] += flow(s, id, "j1");
    });
    expect(got(s)).toEqual([["c1", 40]]);
    expect(sent.p1).toBe(sent.p2);
    expect(s.nodes.slice(0, 2).every((n) => n.stock >= n.cap - 2)).toBe(true);
  });
  it("keeps its turns when another road is built elsewhere", () => {
    // Two factories into one narrow road, and a third one that has nothing to do with it.
    const nodes = [
        P("p1", 1, 6),
        P("p2", 6, 1),
        C("c1", 11, 6),
        P("p3", 1, 12),
        C("c2", 11, 12),
        C("c3", 6, 10),
      ],
      demand = { c1: 2, c2: 1, c3: 1 },
      sent = [false, true].map((also) => {
        const s = createState(map(nodes, demand, { p1: 2, p2: 2, p3: 2 }));
        done(s, "p1", "c1");
        done(s, "p2", "6,6");
        if (also) {
          done(s, "p3", "c2");
          done(s, "6,12", "c3");
        }
        const sum = { p1: 0, p2: 0 };
        run(s, 60, () => {
          for (const id in sum) sum[id] += flow(s, id, "j1");
        });
        return sum;
      });
    expect(sent[0].p1).toBe(sent[0].p2);
    expect(sent[1]).toEqual(sent[0]);
  });
  it("joins two roads in one step", () => {
    const s = createState(
      map(
        [P("p1", 1, 3), C("c1", 11, 3), P("p2", 1, 9), C("c2", 11, 9)],
        { c1: 1, c2: 2 },
        { p1: 3, p2: 0 },
      ),
    );
    applyCommand(s, line(s, "p1", "c1"));
    s.nodes.find((n) => n.id === "p2").active = true;
    done(s, "p2", "c2");
    const before = structuredClone(s);
    expect(build(s, "5,3", "5,9")).toEqual({ ok: true, cost: 12 });
    expect(s.joints.map((j) => j.id)).toEqual(["j1", "j2"]);
    expect(s.edges).toHaveLength(5);
    applyCommand(s, { type: "UNDO" });
    expect([s.edges, s.joints]).toEqual([before.edges, []]);
  });
  it("gives back what was paid, and leaves no junction behind", () => {
    const s = fork();
    done(s, "p1", "c1");
    const { credits } = s;
    build(s, "6,6", "c2");
    const branch = s.edges.find((e) => e.to === "c2");
    expect(applyCommand(s, { type: "DELETE_EDGE", id: branch.id }).cost).toBe(
      -6,
    );
    expect(s.credits).toBe(credits - 8 + 6);
    expect([s.edges.length, s.edges[0].cost, s.joints]).toEqual([1, 20, []]);
    expect(s.edges[0].path).toHaveLength(11);
    // Selling the road before a junction sells all that hung on it alone.
    build(s, "6,6", "c2");
    const trunk = s.edges.find((e) => e.from === "p1");
    expect(applyCommand(s, { type: "DELETE_EDGE", id: trunk.id }).cost).toBe(
      -21,
    );
    expect([s.edges, s.joints]).toEqual([[], []]);
  });
  it("keeps width and order on both parts of the road", () => {
    const s = fork();
    done(s, "p1", "c1");
    done(s, "p1", "c3");
    const [road] = s.edges;
    applyCommand(s, { type: "WIDEN_LINE", id: road.id });
    applyCommand(s, { type: "PUT_FIRST", id: road.id });
    const { spent } = s;
    done(s, "6,6", "c2");
    const [a, b] = ["p1", "j1"].map((from) =>
      s.edges.find(
        (e) => e.from === from && ["j1", "c1"].includes(e.to) && e.wide,
      ),
    );
    expect([a.id, a.first, a.cap, a.cost]).toEqual([road.id, true, 4, 20]);
    expect([b.wide, b.first, b.cap, b.cost]).toEqual([true, undefined, 4, 20]);
    expect(s.spent).toBe(spent + 8);
  });
  it("refuses what leads nowhere, and changes nothing by that", () => {
    const s = fork();
    done(s, "p1", "c1");
    const before = structuredClone(s);
    // Back into its own road, either way round.
    const loop = [
      [8, 6],
      [8, 7],
      [7, 7],
      [6, 7],
      [5, 7],
      [4, 7],
      [4, 6],
    ];
    expect(why(s, "8,6", "4,6", loop)).toBe("loop");
    expect(why(s, "4,6", "8,6", loop.toReversed())).toBe("duplicate");
    expect(why(s, "c2", "6,6")).toBe("relay");
    expect(why(s, "p1", "6,6")).toBe("duplicate");
    expect(why(s, "6,6", "6,6")).toBe("direction");
    expect(why(s, "3,9", "c2")).toBe("fork");
    expect(why(s, "6,6", "c1")).toBe("duplicate");
    expect(s).toEqual(before);
  });
  it("keeps the colours apart", () => {
    const s = createState(
      map(
        [
          P("p1", 1, 6, { kind: 0 }),
          C("c1", 11, 6, { kind: 0 }),
          P("p2", 1, 2, { kind: 1 }),
          C("c2", 11, 2, { kind: 1 }),
        ],
        { c1: 1, c2: 1 },
        { p1: 2, p2: 2 },
      ),
    );
    done(s, "p1", "c1");
    expect(why(s, "6,6", "c2")).toBe("kind");
    expect(why(s, "p2", "6,6")).toBe("kind");
  });
  it("is not put into boats, gates, bridges or a map without junctions", () => {
    const s = fork({ joints: false });
    done(s, "p1", "c1");
    expect(forks(s, [6, 6])).toBeUndefined();
    expect(why(s, "6,6", "c2")).toBe("fork");
    const sea = fork({
      ferry: { cells: [[8, 6]], every: 4, load: 6 },
    });
    done(sea, "p1", "c1");
    expect(why(sea, "4,6", "c2")).toBe("fork");
    // Two roads that only cross do not belong together.
    const cross = fork({ bridges: 1, relay: false });
    done(cross, "p1", "c1");
    cross.edges.push({
      ...cross.edges[0],
      id: 9,
      from: "p1",
      to: "c2",
      path: [5, 6, 7].map((y) => [6, y]),
    });
    expect(forks(cross, [6, 6])).toBeUndefined();
    expect(forks(cross, [4, 6])).toBeDefined();
  });
});
describe("a terminal", () => {
  const two = (need = { c1: 2, c2: 1 }) =>
    createState(
      map([P("p1", 1, 6), C("c1", 6, 6), C("c2", 11, 6)], need, { p1: 4 }),
    );
  it("is needed for a line from a city to a city", () => {
    const s = two();
    expect(why(s, "c1", "c2")).toBe("relay");
    expect(applyCommand(s, { type: "ADD_RELAY", id: "c1" })).toEqual({
      ok: true,
      cost: 14,
    });
    done(s, "c1", "c2");
    expect(why(s, "c2", "c1")).toBe("loop");
    expect(validateCommand(s, { type: "REMOVE_RELAY", id: "c1" })).toEqual({
      ok: false,
      reasonKey: "linked",
      cost: 0,
    });
  });
  it("sends only what the city does not need itself", () => {
    const sent = (stock, demand) => {
      const s = two({ c1: demand, c2: 1 });
      applyCommand(s, { type: "ADD_RELAY", id: "c1" });
      build(s, "c1", "c2");
      node(s, "c1").stock = stock;
      run(s, 1);
      return [s.edges[0].flow, node(s, "c1").stock, node(s, "c2").unmet];
    };
    expect(sent(3, 2)).toEqual([1, 0, 0]);
    expect(sent(2, 2)).toEqual([0, 0, 1]);
    expect(sent(9, 2)).toEqual([2, 5, 0]);
  });
  it("does not pass on in the same turn what has only just come", () => {
    const s = two({ c1: 1, c2: 1 });
    done(s, "p1", "c1");
    applyCommand(s, { type: "ADD_RELAY", id: "c1" });
    build(s, "c1", "c2");
    const seen = [];
    run(s, 4, () => seen.push(s.edges.map((e) => e.flow).join()));
    expect(seen).toEqual(["2,0", "2,0", "2,1", "2,1"]);
    // Each package counts once, where it is used.
    expect(got(s)).toEqual([
      ["c1", 4],
      ["c2", 2],
    ]);
  });
  it("gives less as soon as its own city asks for more", () => {
    const s = two({ c1: 1, c2: 1 });
    done(s, "p1", "c1");
    applyCommand(s, { type: "ADD_RELAY", id: "c1" });
    build(s, "c1", "c2");
    run(s, 10);
    node(s, "c1").demand = 2;
    node(s, "c1").stock = 2;
    run(s, 10, () => expect(flow(s, "c1", "c2")).toBe(0));
  });
  it("works for a city at the end of a road as well", () => {
    const s = two({ c1: 1, c2: 1 });
    done(s, "p1", "c1");
    applyCommand(s, { type: "ADD_RELAY", id: "c1" });
    applyCommand(s, { type: "ADD_RELAY", id: "c2" });
    done(s, "c1", "c2");
    expect(why(s, "c2", "3,6")).toBe("loop");
  });
});
describe("where a terminal could send to", () => {
  const nodes = [
      P("p1", 1, 6),
      C("c1", 6, 6),
      C("c2", 11, 6),
      C("c3", 6, 11),
      H("h1", 11, 1),
    ],
    rate = { p1: 4 };
  it("names the cities a line can reach, and apart those that open later", () => {
    const s = createState(
      map(nodes, { c1: 1, c2: 1 }, rate, {
        stages: [
          { ticks: 90, rate, demand: { c1: 1, c2: 1, c3: 0 } },
          { ticks: 90, rate, demand: { c1: 1, c2: 1, c3: 1 } },
        ],
      }),
    );
    done(s, "p1", "c1");
    const before = structuredClone({ ...s, undo: null }),
      { now, later } = receivers(s, node(s, "c1"));
    expect([now, later].map((l) => l.map((n) => n.id))).toEqual([
      ["c2"],
      ["c3"],
    ]);
    expect({ ...s, undo: null }).toEqual(before);
  });
  it("names none where every way is shut", () => {
    const s = createState(
      map(nodes, { c1: 1, c2: 1, c3: 1 }, rate, {
        obstacles: [
          [7, 6],
          [5, 6],
          [6, 5],
          [6, 7],
        ],
      }),
    );
    expect(receivers(s, node(s, "c1"))).toEqual({ now: [], later: [] });
  });
});
describe("the research centre", () => {
  // A hub for a hungry city and for one that is fed already.
  const plant = (lab) => {
    const s = createState(
      map(
        [
          P("p1", 1, 6),
          H("h1", 5, 6),
          C("c1", 11, 3),
          C("c2", 11, 9),
          P("p2", 11, 13),
        ],
        { c1: 2, c2: 1 },
        { p1: 2, p2: 1 },
      ),
    );
    done(s, "p1", "h1");
    done(s, "h1", "c1");
    done(s, "h1", "c2");
    done(s, "p2", "c2");
    if (lab)
      expect(applyCommand(s, { type: "PLACE_LAB", x: 5, y: 2 })).toEqual({
        ok: true,
        cost: rules.lab.price,
      });
    run(s, 60);
    return s;
  };
  it("sends first where the most is missing, without one package more", () => {
    const [before, after] = [false, true].map(plant).map((s) => got(s));
    expect(after[1]).toEqual(["c2", 60]);
    expect(after[0][1]).toBeGreaterThan(before[0][1] + 5);
  });
  it("counts a city once where two branches meet again", () => {
    // The road to c1 splits, and a hub sends the other part there as well. Its need would
    // look twice as large as the same need of c2.
    const s = createState(
      map(
        [P("p1", 1, 6), C("c1", 11, 6), C("c2", 1, 12), H("h1", 8, 9)],
        { c1: 2, c2: 2 },
        { p1: 2 },
      ),
    );
    done(s, "p1", "c1");
    done(s, "5,6", "h1");
    done(s, "h1", "c1");
    done(s, "p1", "c2");
    expect(applyCommand(s, { type: "PLACE_LAB", x: 8, y: 2 }).ok).toBe(true);
    run(s, 80);
    const [a, b] = got(s).map(([, v]) => v);
    expect(Math.abs(a - b)).toBeLessThanOrEqual(2);
  });
  it("leaves the order of the player alone", () => {
    const s = plant(true),
      id = s.edges.find((e) => e.to === "c2").id;
    applyCommand(s, { type: "PUT_FIRST", id });
    expect(s.edges.find((e) => e.id === id).first).toBe(true);
    const sent = { c1: 0, c2: 0 };
    run(s, 12, () => {
      for (const to in sent) sent[to] += flow(s, "h1", to);
    });
    expect(sent.c2).toBeGreaterThan(0);
  });
  it("stands once, moves for nothing and comes back with its price", () => {
    const s = plant(true);
    expect(applyCommand(s, { type: "PLACE_LAB", x: 2, y: 2 }).reasonKey).toBe(
      "lab",
    );
    expect(
      applyCommand(s, { type: "MOVE_HUB", id: "lab", x: 3, y: 3 }),
    ).toEqual({ ok: true, cost: 0 });
    expect([labOf(s).x, labOf(s).y]).toEqual([3, 3]);
    expect(applyCommand(s, { type: "REMOVE_HUB", id: "lab" }).cost).toBe(
      -Math.floor(rules.lab.price * rules.refund),
    );
    expect(labOf(s)).toBeUndefined();
  });
});
describe("getting ready for a wave", () => {
  it("reserves a spare parcel for a rising city past a depot and a junction", () => {
    const rate = { p1: 1 },
      demand = { c1: 1, c2: 1, c3: 1 };
    const s = fork({
      stages: [
        { ticks: 90, rate, demand },
        { ticks: 90, rate, demand: { ...demand, c2: 2 } },
      ],
    });
    done(s, "p1", "c3", [
      [1, 6],
      [1, 5],
      [1, 4],
      [1, 3],
      [1, 2],
      [2, 2],
      [3, 2],
      [4, 2],
      [5, 2],
      [6, 2],
      [7, 2],
      [8, 2],
    ]);
    done(s, "p1", "c1");
    expect(
      applyCommand(s, { type: "PLACE_HUB", store: true, x: 4, y: 6 }).ok,
    ).toBe(true);
    done(s, "6,6", "c2");
    expect(applyCommand(s, { type: "PLACE_LAB", x: 2, y: 1 }).ok).toBe(true);
    expect(applyCommand(s, { type: "SET_LAB", mode: "wave" }).ok).toBe(true);
    for (const id of Object.keys(demand)) node(s, id).stock = 2;
    run(s, 1);
    expect(s.nodes.find((n) => n.store).stock).toBe(1);
  });
  it("doubles the depots, and a full one only empties after another choice", () => {
    const s = createState(
      map(
        [P("p1", 1, 6), C("c1", 11, 6)],
        { c1: 1 },
        { p1: 4 },
        {
          stages: [
            { ticks: 90, rate: { p1: 4 }, demand: { c1: 1 } },
            { ticks: 90, rate: { p1: 4 }, demand: { c1: 2 } },
          ],
        },
      ),
    );
    done(s, "p1", "c1");
    applyCommand(s, { type: "PLACE_HUB", store: true, x: 6, y: 6 });
    applyCommand(s, { type: "PLACE_LAB", x: 5, y: 2 });
    const depot = () => s.nodes.find((n) => n.store),
      { cap } = rules.store;
    expect(depot().cap).toBe(cap);
    expect(applyCommand(s, { type: "SET_LAB", mode: "wave" }).ok).toBe(true);
    expect(depot().cap).toBe(2 * cap);
    run(s, 80);
    expect(depot().stock).toBeGreaterThan(cap);
    applyCommand(s, { type: "SET_LAB", mode: "need" });
    const { stock } = depot();
    expect([depot().cap, stock > cap]).toEqual([cap, true]);
    run(s, 1);
    expect(depot().stock).toBeLessThanOrEqual(stock);
  });
});
describe("a save", () => {
  // The same map under the name of a level, as a save only knows those.
  function put(level) {
    const at = levels.find((l) => l.id === level.id),
      kept = { ...at },
      fill = (now) => {
        for (const k of Object.keys(at)) delete at[k];
        Object.assign(at, now);
      };
    fill(level);
    onTestFinished(() => fill(kept));
  }
  const key = "griduza.2.kampanya";
  function grown() {
    const level = map(
      [
        P("p1", 1, 6),
        C("c1", 11, 6),
        C("c2", 6, 10),
        C("c3", 8, 2),
        P("p2", 12, 12),
      ],
      { c1: 1, c2: 1, c3: 1 },
      { p1: 4, p2: 2 },
      { version: 99 },
    );
    put(level);
    const s = createState(level);
    done(s, "p1", "c1");
    done(s, "5,6", "c2");
    done(s, "p2", "8,6");
    applyCommand(s, { type: "ADD_RELAY", id: "c1" });
    done(s, "c1", "c3");
    applyCommand(s, { type: "PLACE_LAB", x: 2, y: 2 });
    applyCommand(s, { type: "PLACE_HUB", store: true, x: 3, y: 6 });
    applyCommand(s, {
      type: "PUT_FIRST",
      id: s.edges.find((e) => e.from === "j1").id,
    });
    run(s, 13);
    return s;
  }
  function stored(s) {
    const data = { "griduza.2.acik": "1" },
      box = {
        getItem: (k) => data[k] ?? null,
        setItem: (k, v) => void (data[k] = v),
      },
      save = openSave(box);
    save.select("harvest", save.state);
    const text = JSON.parse(data[key]);
    text.active = "harvest";
    text.levels.harvest = { state: { ...s, level: undefined }, best: null };
    data[key] = JSON.stringify(text);
    delete data[key + ".yedek"];
    return openSave(box);
  }
  it("brings the whole network back, and the next ten turns are the same", () => {
    const s = grown(),
      { state, status } = stored(s);
    expect(status).toBe("loaded");
    for (const one of [s, state]) run(one, 10);
    expect([state.nodes, state.edges, state.joints, state.credits]).toEqual([
      s.nodes,
      s.edges,
      s.joints,
      s.credits,
    ]);
    // The price of the next piece of road is the same as well.
    expect(validateCommand(state, line(state, "j1", "c3"))).toEqual(
      validateCommand(s, line(s, "j1", "c3")),
    );
  });
  it("refuses a network that the rules do not know", () => {
    const s = grown(),
      at = (o, id) => node(o, id);
    for (const [name, change] of Object.entries({
      "a strange name": (o) => (o.joints[0].id = "x1"),
      "a name twice": (o) => (o.joints[1].id = o.joints[0].id),
      "a place off the map": (o) => (o.joints[0].x = 40),
      "a junction on a building": (o) => {
        o.joints[0].x = 1;
      },
      "a loose junction": (o) =>
        o.joints.push({ ...o.joints[0], id: "j9", x: 1, y: 1 }),
      "a closed circle": (o) => {
        const e = o.edges.find((e) => e.to === "c2");
        Object.assign(e, { from: "c2", to: e.from, path: e.path.toReversed() });
      },
      "a price below nothing": (o) => (o.edges[0].cost = -4),
      "a line that carries too much": (o) => (o.edges[0].cap = 12),
      "a terminal on a factory": (o) => (at(o, "p1").relay = true),
      "a free terminal": (o) => (at(o, "c2").relay = true),
      "another question": (o) => (at(o, "lab").mode = "gold"),
      "a centre off the map": (o) => (at(o, "lab").x = -1),
      "two centres": (o) => o.nodes.push({ ...at(o, "lab"), x: 9, y: 9 }),
      "a wrong line": (o) => (o.edges.at(-1).to = "c9"),
    })) {
      const broken = structuredClone(s);
      change(broken);
      expect([name, stored(broken).status]).toEqual([name, "broken"]);
    }
    expect(stored(s).status).toBe("loaded");
  });
});
