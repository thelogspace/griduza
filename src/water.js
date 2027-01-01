// Water lies lower than the land around it. It only draws: which cells are closed and where
// a boat goes is told by the level, and a tap is still measured on the height of the land.
import { Color } from "three";
import { bridges, surface } from "./ferry.js";
// The side a cell shows to the fixed camera is the one that looks to the right or the front.
const around = [
  [-1, 0],
  [0, -1],
  [1, 0],
  [0, 1],
];
export function createWater(s, { add, floor, crown, glints, tones, dusk }) {
  const { level } = s,
    { size } = level,
    lake = [
      ...level.obstacles.slice(0, level.water ?? 0),
      ...(level.ferry?.cells ?? []),
      ...bridges(level),
    ];
  if (level.id === "rewire") lake.push(...level.obstacles);
  if (level.id === "far-point")
    lake.push(...level.obstacles.filter(([, z]) => z > 6 && z < 10));
  const cells = new Set(lake.map(([x, z]) => x + "," + z)),
    wet = (x, z) => cells.has(x + "," + z),
    inside = (v) => v >= 0 && v < size,
    // A strait runs over the edge of the map into the sea, a lake keeps to itself.
    open = lake.some(([x, z]) => !inside(x - 1) || !inside(z - 1)),
    blend = (tint, other, k) =>
      new Color(tint).lerp(new Color(other), k).getHex(),
    // Every country has its own water: a little of its sky lies in it.
    sky = tones[4],
    shallow = dusk ? 0x4f9cc4 : blend(0x7ae6e2, sky, 0.18),
    body = dusk ? 0x1f7fb5 : blend(open ? 0x22acd8 : 0x35bfe0, sky, 0.06),
    deep = dusk ? 0x1a6ea4 : blend(body, 0x1287c4, open ? 0.42 : 0.3),
    earth = dusk ? 0x6a5f78 : 0xa8713f,
    foam = dusk ? 0x86bcd6 : 0xd2faf6;
  function cell(x, z) {
    const [w, n, e, f] = around.map(([u, v]) => {
        const at = [x + u, z + v];
        return wet(...at) || !at.every(inside);
      }),
      // How far a tone goes: up to the next water, or not quite to the land.
      fill = (gap, y, tint, [l, b, r, t]) => {
        const a = l ? 0.5 : 0.5 - gap,
          c = r ? 0.5 : 0.5 - gap * 0.6,
          p = b ? 0.5 : 0.5 - gap,
          q = t ? 0.5 : 0.5 - gap * 0.6;
        add(
          floor,
          x + (c - a) / 2,
          y - 0.04,
          z + (q - p) / 2,
          a + c,
          0.08,
          p + q,
          tint,
        );
      };
    add(floor, x, surface - 0.06, z, 1, 0.12, 1, shallow);
    fill(0.2, surface + 0.006, body, [w, n, e, f]);
    // The middle of a wide water is the deepest.
    const wide = around.map(
      ([u, v]) =>
        wet(x + u, z + v) &&
        around.every(
          ([a, b]) =>
            wet(x + u + a, z + v + b) ||
            !inside(x + u + a) ||
            !inside(z + v + b),
        ),
    );
    if (w && n && e && f) fill(0.34, surface + 0.012, deep, wide);
    // Where the land cuts into the corner the shallow goes round it.
    for (const [u, v] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ])
      if (
        wet(x + u, z) &&
        wet(x, z + v) &&
        !wet(x + u, z + v) &&
        inside(x + u) &&
        inside(z + v)
      ) {
        const r = u + v < 0 ? 0.2 : 0.14;
        add(
          floor,
          x + u * (0.5 - r / 2),
          surface - 0.02,
          z + v * (0.5 - r / 2),
          r,
          0.07,
          r,
          shallow,
        );
      }
    // The bank: grass above, a face of earth below it and a thin line of foam.
    for (const [i, dry] of [!w, !n].entries()) {
      if (!dry) continue;
      const put = (out, y, thick, h, tint) =>
        i
          ? add(floor, x, y, z - 0.5 + out, 1, h, thick, tint)
          : add(floor, x - 0.5 + out, y, z, thick, h, 1, tint);
      put(0.02, -0.14, 0.06, 0.19, earth);
      put(0.075, surface - 0.02, 0.06, 0.07, foam);
      if ((x * 5 + z * 3) % 7 === 2) {
        const k = ((x + z) % 3) * 0.22 - 0.2;
        add(
          crown,
          x + (i ? k : -0.38),
          surface + 0.02,
          z + (i ? -0.38 : k),
          0.24,
          0.2,
          0.22,
          dusk ? 0x7f86a6 : 0xb7b0a4,
          x + z,
        );
      }
    }
  }
  // A few places take turns to shine: each grows, drifts a little and fades. They keep to
  // the middle of the water, so nothing that carries parcels is covered.
  const busy = new Set((level.ferry?.cells ?? []).map(String)),
    calm = lake.filter(
      ([x, z]) =>
        !busy.has(x + "," + z) &&
        wet(x - 1, z) &&
        wet(x, z - 1) &&
        (x * 7 + z * 11) % 5 < 2,
    ),
    shines = (calm.length ? calm : lake).slice(0, 36),
    // The way the water runs: along its longer side.
    span = (k) =>
      Math.max(...lake.map((c) => c[k])) - Math.min(...lake.map((c) => c[k])),
    across = lake.length && span(0) >= span(1);
  // The moon stands on the right. Its light breaks on the water straight below it, where
  // the map has most of it.
  const below = (c) => lake.filter(([x, z]) => Math.abs(x - z - c) < 2.5),
    moonlit = !dusk
      ? []
      : Array.from({ length: size >> 1 }, (_, i) => below(i + 1)).reduce(
          (a, b) => (b.length > a.length ? b : a),
        );
  function shine(time, reduce, night) {
    glints.count = 0;
    for (const [i, [x, z]] of moonlit.slice(0, 40).entries()) {
      const k = 0.7 + (reduce ? 0 : 0.3 * Math.sin(time / 900 + i * 2.4));
      add(
        glints,
        x + 0.16 * ((i % 3) - 1),
        surface + 0.02,
        z + 0.16 * (((i * 2) % 3) - 1),
        (0.3 + 0.2 * (i % 3)) * k * night,
        0.012,
        0.09 * night,
        0xd8e6f4,
        Math.PI / 4,
      );
    }
    for (const [i, [x, z]] of shines.entries()) {
      const beat = 5200 + 900 * (i % 4),
        t = reduce
          ? i % 3
            ? 1
            : 0.5
          : ((time + i * 1733) % beat) / (open ? 2100 : 2900);
      if (t >= 1) continue;
      const k = Math.sin(Math.PI * t),
        go = (open ? 0.5 : 0.16) * (t - 0.5),
        long = (open ? 0.46 : 0.32) * k;
      for (const [off, part] of [
        [-0.07, 1],
        [0.09, 0.55],
      ])
        add(
          glints,
          x + (across ? go - off : off),
          surface + 0.02,
          z + (across ? off : go - off),
          across ? long * part : 0.075 * k,
          0.012,
          across ? 0.075 * k : long * part,
          dusk ? 0x8fbfe6 : 0xbdf3f6,
        );
    }
  }
  return { lake, wet, cell, shine };
}
