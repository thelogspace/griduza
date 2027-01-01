import { Matrix4, Vector3 } from "three";

// Capture original instance transforms once. Every pose is relative to the rest pose.
export function createFeedback(batch, add, project) {
  const groups = new Map(),
    active = new Map(),
    scenery = [];
  const sparks = batch(1, 128),
    rings = batch(5, 16);
  const transform = new Matrix4(),
    move = new Matrix4(),
    posed = new Matrix4();
  const size = new Vector3();
  let owner = null,
    lastEffect = null,
    moving = false;
  function group(id, kind, x, z, height = 0) {
    if (!groups.has(id)) {
      const g = { id, kind, x, z, height, parts: [], age: 0, span: 0 };
      groups.set(id, g);
      if (kind === "tree" || kind === "rock" || kind === "landmark")
        scenery.push(g);
    }
    owner = groups.get(id);
    // A moved hub keeps its id, but its effects follow the new footprint.
    owner.x = x;
    owner.z = z;
    owner.parts.length = 0;
    owner.kind = kind;
    owner.height = height;
  }
  function capture(mesh, index, matrix) {
    if (owner) owner.parts.push({ mesh, index, base: matrix.clone() });
  }
  function end() {
    owner = null;
  }
  function sceneryAt(p, unit) {
    let nearest,
      score = Infinity;
    for (const g of scenery) {
      const [x, y] = project(g.x, g.z, g.height * 0.54);
      const d = Math.hypot(
        p[0] - x,
        (p[1] - y) / (g.kind === "tree" ? 1.25 : 1),
      );
      if (
        d < score &&
        d <
          Math.max(
            11,
            unit *
              (g.kind === "landmark" ? 0.9 : g.kind === "tree" ? 0.53 : 0.37),
          )
      ) {
        score = d;
        nearest = g;
      }
    }
    return nearest;
  }
  // Forget a building that was removed, together with its running effect.
  function drop(id) {
    groups.delete(id);
    active.delete(id);
  }
  function restore(g) {
    for (const part of g.parts) {
      part.mesh.setMatrixAt(part.index, part.base);
      part.mesh.instanceMatrix.needsUpdate = true;
    }
  }
  const spans = {
    tree: 720,
    landmark: 440,
    rock: 280,
    city: 350,
    hub: 320,
    factory: 320,
    tile: 235,
    locked: 220,
    invalid: 120,
    upgrade: 960,
    raise: 980,
    grow: 1400,
    relief: 760,
    delivery: 180,
    transfer: 260,
    unload: 1100,
    load: 900,
    turn: 980,
    produce: 100,
    connect: 150,
    edge: 245,
    glow: 620,
  };
  // The direction is only for cubes that come in from one side.
  function play(id, kind, from, delay = 0) {
    const g = groups.get(id);
    if (!g) return;
    kind ??= g.kind;
    if (
      ["produce", "delivery", "transfer"].includes(kind) &&
      (active.has(id) || active.size >= 12)
    )
      return;
    if (!active.has(id) && active.size >= 12) {
      const first = active.values().next().value;
      restore(first);
      active.delete(first.id);
    }
    g.effect = kind;
    g.from = from;
    g.age = -delay;
    g.span = spans[kind];
    active.set(id, g);
    lastEffect = kind;
  }
  function tap(p, n, loc, edge, unit) {
    const g = n
      ? groups.get(n.id)
      : (sceneryAt(p, unit) ?? groups.get("tile" + loc));
    if (!g) return;
    const kind = edge && !n && g.kind === "tile" ? "edge" : g.kind;
    play(g.id, kind);
    return kind;
  }
  function particles(g, t, count, tint, leaf = false) {
    for (let i = 0; i < count && sparks.count < 128; i++) {
      const a = i * 2.4,
        r = (0.25 + t) * (0.8 + (i % 3) * 0.23),
        k = (leaf ? 0.22 : 0.15) * (1 - t * t);
      const y =
        g.height * 0.74 +
        0.28 +
        (leaf ? 1.6 : 2.4) * t -
        (leaf ? 2.8 : 1.85) * t * t;
      add(
        sparks,
        g.x + Math.cos(a) * r,
        Math.max(0.04, y),
        g.z + Math.sin(a) * r,
        k,
        leaf ? k * 0.26 : k,
        k * 0.64,
        i % 3 ? tint : 0xfff39f,
        a + 6 * t,
      );
    }
  }
  // Four cubes hop from the end of the line into the building.
  function crates(g, t) {
    const [dx, dz] = g.from;
    for (let i = 0; i < 4 && sparks.count < 128; i++) {
      const k = (t - 0.17 * i) / 0.48;
      if (k <= 0 || k >= 1) continue;
      const out = 1.3 - 1.05 * k,
        w = 0.34 * Math.min(1, 5 * (1 - k));
      add(
        sparks,
        g.x + dx * out,
        0.45 + 0.95 * k + 1.5 * k * (1 - k),
        g.z + dz * out,
        w,
        w,
        w,
        0xffbb00,
        2.4 * k,
      );
    }
  }
  // The other way: cubes leave the building towards the line that takes them. A new
  // hub gets its first ones on one side and sends them out on the other.
  function ship(g, t, [dx, dz]) {
    for (let i = 0; i < 3 && sparks.count < 128; i++) {
      const k = (t - 0.2 * i) / 0.5;
      if (k <= 0 || k >= 1) continue;
      const w = 0.36 * Math.min(1, 5 * k);
      add(
        sparks,
        g.x + dx * (0.2 + 1.25 * k),
        1.4 - 0.95 * k + 1.4 * k * (1 - k),
        g.z + dz * (0.2 + 1.25 * k),
        w,
        w,
        w,
        0xffbb00,
        2.4 * k,
      );
    }
  }
  // Assemble two platforms, then lower them as the finished hub settles.
  function scaffold(g, t, high = 1.95) {
    if (sparks.count > 116) return;
    const h = high * Math.min(1, t * 4, (1 - t) * 4);
    for (const dx of [-0.84, 0.84])
      for (const dz of [-0.84, 0.84])
        add(sparks, g.x + dx, h / 2, g.z + dz, 0.085, h, 0.085, 0x263952);
    for (const y of [h * 0.48, h])
      for (const sign of [-1, 1]) {
        add(sparks, g.x, y, g.z + sign * 0.84, 1.84, 0.09, 0.13, 0xffaf17);
        add(sparks, g.x + sign * 0.84, y, g.z, 0.13, 0.09, 1.84, 0xffda57);
      }
  }
  // A new hub: its base first, then the frame around the rising walls, at last the
  // two halves of its roof slide apart.
  function site(g, t) {
    if (sparks.count > 108) return;
    if (t < 0.72) {
      const k = Math.min(1, t * 6);
      add(sparks, g.x, 0.12, g.z, 1.8 * k, 0.16, 1.8 * k, 0x8b98a8);
      scaffold(g, t / 0.72);
    }
    if (t < 0.5) return;
    const k = Math.max(0, (t - 0.68) / 0.32);
    for (const sign of [-1, 1])
      add(
        sparks,
        g.x + sign * (0.36 + 0.7 * k),
        1.16 + 0.12 * k,
        g.z,
        0.7 * (1 - 0.75 * k),
        0.12,
        1.36 * (1 - 0.3 * k),
        0xffaf17,
      );
  }
  function frame(dt, reduce) {
    if (!active.size && !rings.count && !sparks.count) return false;
    rings.count = sparks.count = 0;
    moving = false;
    for (const g of active.values()) {
      const kind = g.effect;
      if (reduce && g.age < 0) g.age = 0;
      const waiting = g.age < 0;
      const t = waiting ? 0 : g.age / (reduce ? 135 : g.span);
      g.age += dt;
      if (t >= 1) {
        restore(g);
        active.delete(g.id);
        continue;
      }
      const wave = Math.sin(Math.PI * t);
      // Only light runs over the line. The ground under it does not move.
      if (kind === "glow") {
        moving = true;
        const k = 0.95 * wave,
          // Over a bridge the light runs on its deck.
          y = g.from ?? 0;
        add(sparks, g.x, 0.36 + y, g.z, k, 0.05, k, 0xfff39f);
        add(sparks, g.x, 0.42 + y, g.z, k * 0.5, 0.06, k * 0.5, 0xffffff);
        continue;
      }
      const spring = Math.sin(t * 2 * Math.PI) * (1 - t);
      const tree = kind === "tree",
        tile = kind === "tile",
        blocked = kind === "locked" || kind === "invalid";
      const tint = blocked
        ? 0xff664e
        : tree
          ? 0xb9ff64
          : tile
            ? 0xfff6ce
            : ["city", "grow", "relief", "delivery", "unload"].includes(kind)
              ? 0xc2ff49
              : ["factory", "upgrade", "raise"].includes(kind)
                ? 0xffc321
                : 0x25fff0;
      if (reduce) {
        restore(g);
        add(rings, g.x, 0.34, g.z, 1.5, 1, 1.5, tint);
        continue;
      }
      moving = true;
      const angle = tree
        ? 0.27 * Math.sin(5 * Math.PI * t) * (1 - t) ** 2
        : kind === "rock"
          ? 0.22 * spring
          : 0;
      const rise = Math.min(1, Math.max(0.06, (t - 0.16) / 0.46));
      const yScale =
        kind === "raise"
          ? rise
          : kind === "grow"
            ? 1
            : tree
              ? 1 + 0.08 * spring
              : tile || kind === "landmark"
                ? 1
                : 1 +
                  (kind === "upgrade"
                    ? 0.3
                    : [
                          "produce",
                          "delivery",
                          "unload",
                          "load",
                          "turn",
                          "transfer",
                        ].includes(kind)
                      ? 0.055
                      : 0.16) *
                    spring;
      const wide = kind === "raise" ? 1 : 1 - (yScale - 1) * 0.4;
      const lift = tile
        ? -0.09 * wave
        : kind === "rock"
          ? 0.23 * wave
          : kind === "city" || kind === "relief"
            ? 0.22 * wave
            : kind === "hub"
              ? 0.12 * wave
              : 0;
      const shake = blocked ? 0.1 * Math.sin(4 * Math.PI * t) : 0;
      transform.makeTranslation(g.x + shake, lift, g.z);
      transform.multiply(move.makeRotationZ(angle));
      transform.multiply(move.makeScale(wide, yScale, wide));
      transform.multiply(move.makeTranslation(-g.x, 0, -g.z));
      const top =
        kind === "grow" &&
        Math.max(...g.parts.map(({ base }) => base.elements[13]));
      for (const part of g.parts) {
        posed.multiplyMatrices(transform, part.base);
        // A city grows floor by floor. What is higher comes later, from above.
        if (top) {
          const k = Math.min(
            1,
            Math.max(0, (1.3 * t - (0.9 * part.base.elements[13]) / top) * 5),
          );
          posed.scale(size.setScalar(k));
          posed.elements[13] += 0.6 * (1 - k);
        }
        // What a new hub carries above its roof rises out of the building.
        if (kind === "upgrade" && part.base.elements[13] > 1)
          posed.elements[13] -= 1.3 * Math.max(0, 1 - t / 0.7) ** 2;
        part.mesh.setMatrixAt(part.index, posed);
        part.mesh.instanceMatrix.needsUpdate = true;
      }
      if (waiting) continue;
      if (!["produce", "delivery", "transfer"].includes(kind)) {
        const radius = (tile ? 0.24 : 1) + t * (tile ? 0.96 : 1.1);
        add(
          rings,
          g.x,
          kind === "edge" ? 0.28 : 0.055,
          g.z,
          radius,
          1,
          radius,
          tint,
        );
        // A second, golden ring sets the end of a shortage apart from a tap.
        if (kind === "relief" && t > 0.3)
          add(rings, g.x, 0.06, g.z, 3.2 * t, 1, 3.2 * t, 0xffe344);
      }
      if (kind === "raise") site(g, t);
      else if (kind === "upgrade" && t < 0.8) scaffold(g, t / 0.8);
      else if (top && t < 0.8) scaffold(g, t / 0.8, 0.7 * top);
      else if (kind === "unload") crates(g, t);
      else if (kind === "load") ship(g, t, g.from);
      else if (kind === "turn") {
        if (t < 0.55) crates(g, t / 0.55);
        else ship(g, (t - 0.45) / 0.55, g.from[2]);
      } else if (tree) particles(g, t, 6, 0x8bdd40, true);
      else if (tile || blocked) {
        const k = 0.54 * Math.max(0.1, wave);
        for (const angle of [-0.785, 0.785])
          add(
            sparks,
            g.x,
            0.11 + 0.15 * wave,
            g.z,
            k,
            0.065,
            0.09,
            blocked ? 0xff704c : 0x49647a,
            angle,
          );
      } else if (
        kind === "landmark" ||
        kind === "factory" ||
        kind === "city" ||
        kind === "relief" ||
        kind === "grow" ||
        kind === "hub" ||
        kind === "upgrade" ||
        kind === "connect" ||
        kind === "edge"
      ) {
        if (kind === "upgrade" || top) particles(g, (t - 0.8) * 5, 10, tint);
        else particles(g, t, kind === "relief" ? 12 : 5, tint);
      } else if (kind === "transfer") {
        // A cube passes over the depot, while a city keeps the one it gets.
        const w = 0.2 * wave;
        add(
          sparks,
          g.x + 0.8 * (t - 0.5),
          1.85,
          g.z - 0.8 * (t - 0.5),
          w,
          w,
          w,
          0x25fff0,
        );
      }
    }
    return true;
  }
  function reset() {
    for (const g of active.values()) restore(g);
    active.clear();
    sparks.count = rings.count = 0;
    moving = false;
  }
  function stats() {
    const spots = {};
    for (const g of groups.values())
      spots[g.id] = project(g.x, g.z, g.height * 0.54);
    return { spots, lastEffect, moving, active: active.size };
  }
  return { group, drop, capture, end, frame, tap, play, reset, stats };
}
