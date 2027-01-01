export const navy = 0x183457,
  white = 0xfff9da,
  amber = 0xffa411;
export const brick = 0xc46315,
  glass = 0x205479,
  lamp = 0xffe06b,
  lime = 0x80d414;
const leaf = 0x3fae4f,
  pineGreen = 0x1f8f55,
  sand = 0xf6d590,
  cream = 0xffe9c9,
  steel = 0x46618a,
  red = 0xf35335,
  orange = 0xff8a3c,
  blue = 0x2f7fe0;
const floor = 0.24;
// Where the buildings of a city stand, by the packages it asks for in a turn: one
// house, a block of flats, a neighbourhood, a business district, a high-rise and a
// metropolis. The tallest one stands at the back and hides none of the others.
// Place, width, depth and floors.
const plans = [
  [
    [-0.16, -0.14, 0.62, 0.58, 1],
    [0.37, -0.35, 0.28, 0.3, 0.6],
  ],
  [
    [-0.25, -0.25, 0.56, 0.52, 3],
    [0.32, -0.28, 0.4, 0.44, 1],
    [-0.3, 0.31, 0.42, 0.38, 1],
  ],
  [
    [-0.27, -0.27, 0.54, 0.52, 5],
    [0.3, -0.28, 0.44, 0.48, 3],
    [-0.29, 0.3, 0.46, 0.42, 2],
  ],
  [
    [-0.27, -0.27, 0.56, 0.54, 8],
    [0.31, -0.28, 0.46, 0.5, 6],
    [-0.28, 0.32, 0.5, 0.42, 4],
  ],
  [
    [-0.27, -0.27, 0.54, 0.52, 11],
    [0.31, -0.28, 0.46, 0.48, 8],
    [-0.28, 0.31, 0.48, 0.42, 5],
    [0.32, 0.32, 0.38, 0.36, 2],
  ],
  [
    [-0.27, -0.27, 0.56, 0.54, 14],
    [0.31, -0.28, 0.48, 0.5, 10],
    [-0.28, 0.32, 0.5, 0.44, 7],
    [0.33, 0.33, 0.4, 0.38, 4],
  ],
];
// What a place builds with: the ground, two walls, two roofs, the shape of the roof
// and what lies in the yard.
const styles = {
  cottage: [lime, [white, cream], [red, 0xff784c], "gable", "garden"],
  hall: [sand, [cream, white], [0x3f86e0, 0x62a8f5], "ridge", "silo"],
  garden: [0x6fc43a, [white, cream], [red, orange], "gable", "beds"],
  hillside: [0xc9a27a, [white, 0xe8c9a4], [blue, 0x1f5fc4], "steep", "stairs"],
  plaza: [0xfff1cd, [white, cream], [0x00a99a, 0x19ceb4], "flat", "fountain"],
  apartments: [lime, [0xffc8a2, 0xffe0b8], [lime, white], "flat", "trees"],
  rows: [0xd8c29a, [cream, 0xff9d6c], [0xc8452f, 0xe4622c], "hip", "poplars"],
  market: [sand, [white, cream], [0x00a99a, white], "flat", "stalls"],
  workers: [0xdcc392, [0xc2553a, 0xd8704e], [steel, 0x5c7aa6], "gable", "tank"],
  avenue: [0xe8d6b0, [white, cream], [0xe4622c, 0xf28b30], "steep", "trees"],
  shore: [0x35bfe0, [white, 0xe9f4ff], [blue, 0x1f5fc4], "gable", "jetty"],
  vineyard: [0xc9a27a, [0xf3e3c0, white], [0xa83e52, 0xc2566a], "hip", "vines"],
  terrace: [lime, [white, 0xf1e6ff], [0x7a45e0, 0xa678ff], "flat", "lavender"],
  courtyard: [sand, [0xffe2b0, 0xf3cf94], [red, 0xff784c], "hip", "almond"],
  stones: [0xa8744e, [0xffefd2, cream], [0x2b6cc4, blue], "flat", "well"],
  harbour: [0x8a94a4, [0xffefd2, cream], [0x2b6cc4, red], "flat", "crane"],
  skyline: [lime, [0x2f7fb8, 0x205479], [white, lime], "glass", "trees"],
  spire: [lime, [0x2f7fb8, 0x205479], [white, lime], "glass", "needle"],
  pagoda: [0x9ad27a, [white, cream], [0xd63a33, 0xf0604a], "pagoda", "almond"],
  domes: [0xe9d09a, [0xf3dcae, white], [0x16a59c, 0x19ceb4], "dome", "palm"],
  palace: [0xffd9a8, [0xf4936f, 0xffb08c], [white, cream], "dome", "pool"],
  cabins: [
    0xc79a6a,
    [0xd8463a, 0xf2b43c, 0x2f8fc4],
    [0x3d4f63, 0x4f6478],
    "steep",
    "barrels",
  ],
};
// City models share the same primitive batches as the rest of the board.
export function createCity(s, lit) {
  // The endless map builds like the country it lies in.
  const country = ["plaza", "domes", "avenue"][(s.level.seed ?? 0) % 3];
  const tree = ({ box, ball }, dx, dz, h = 0.3, tint = pineGreen) => {
    box(0.56 + h / 4, 0.06, h / 2, 0.06, brick, dx, dz);
    ball(0.56 + h * 0.85, h * 0.8, h, h * 0.8, tint, dx, dz);
  };
  const yards = {
    garden(cell, on) {
      cell.box(0.58, 0.14, 0.04, 0.42, cream, -0.1, 0.36);
      tree(cell, 0.36, 0.3, 0.42);
      // Lamplight on the lawn, so the change reads from far away.
      if (on) {
        cell.box(0.72, 0.06, 0.32, 0.06, navy, 0.12, 0.44);
        cell.box(0.94, 0.16, 0.16, 0.16, lamp, 0.12, 0.44);
      }
    },
    silo({ box, drum, hip }) {
      drum(0.78, 0.34, 0.46, 0.34, white, 0.32, 0.3);
      hip(1.1, 0.34, 0.2, 0.34, blue, 0.32, 0.3);
      box(0.61, 0.5, 0.1, 0.12, leaf, -0.2, 0.46);
    },
    beds({ box }) {
      for (const [i, dz] of [0.14, 0.3, 0.46].entries()) {
        box(0.58, 0.5, 0.05, 0.12, 0x8a5a33, 0.27, dz);
        for (const dx of [0.1, 0.27, 0.44])
          box(0.65, 0.12, 0.12, 0.1, [0xffc321, 0xff5c7a, white][i], dx, dz);
      }
    },
    stairs(cell) {
      for (const i of [0, 1, 2, 3])
        cell.box(0.6 + 0.07 * i, 0.22, 0.08, 0.1, white, 0.2, 0.5 - 0.1 * i);
      tree(cell, 0.44, 0.38, 0.34, 0x2f7d58);
    },
    fountain({ drum, box }) {
      drum(0.62, 0.42, 0.12, 0.42, 0x8fb7cc, 0.28, 0.28);
      drum(0.68, 0.32, 0.05, 0.32, 0x43c8eb, 0.28, 0.28);
      box(0.78, 0.07, 0.28, 0.07, white, 0.28, 0.28);
    },
    trees(cell) {
      tree(cell, 0.36, 0.2, 0.4);
      tree(cell, 0.18, 0.42, 0.3, leaf);
    },
    poplars({ box }) {
      for (const [dx, dz, h] of [
        [0.42, 0.12, 0.7],
        [0.3, 0.32, 0.56],
        [0.14, 0.46, 0.44],
      ]) {
        box(0.66 + h / 2, 0.15, h, 0.15, pineGreen, dx, dz);
        box(0.7 + h, 0.09, 0.12, 0.09, 0x5cc85c, dx, dz);
      }
    },
    stalls({ box, ridge }, on) {
      box(0.68, 0.46, 0.2, 0.24, on ? lamp : 0xb67443, 0.28, 0.22);
      for (const i of [0, 1, 2, 3])
        ridge(
          0.9,
          0.14,
          0.16,
          0.42,
          i % 2 ? white : 0x00a99a,
          0.07 + 0.14 * i,
          0.24,
        );
      box(0.63, 0.18, 0.14, 0.14, 0xffc321, 0.1, 0.46);
      box(0.63, 0.18, 0.14, 0.14, 0xff5c7a, 0.36, 0.46);
    },
    tank({ box, drum, hip }) {
      for (const dx of [0.2, 0.44])
        for (const dz of [0.2, 0.44]) box(0.8, 0.05, 0.48, 0.05, steel, dx, dz);
      drum(1.16, 0.38, 0.3, 0.38, 0xe9eef5, 0.32, 0.32);
      hip(1.4, 0.4, 0.18, 0.4, steel, 0.32, 0.32);
    },
    jetty({ box }) {
      for (const i of [0, 1, 2])
        box(0.6, 0.12, 0.06, 0.5, 0xc98a4b, 0.1 + 0.15 * i, 0.26);
      box(0.66, 0.3, 0.12, 0.14, 0xe44332, 0.3, 0.45);
      box(0.86, 0.05, 0.36, 0.05, brick, 0.3, 0.45);
      box(0.9, 0.16, 0.22, 0.03, white, 0.36, 0.45);
    },
    vines({ box }) {
      for (const dz of [0.14, 0.3, 0.46])
        for (const dx of [0.1, 0.27, 0.44]) {
          box(0.66, 0.15, 0.2, 0.1, 0x4fae3f, dx, dz);
          box(0.66, 0.07, 0.1, 0.12, 0x7a45e0, dx + 0.03, dz);
        }
    },
    lavender({ box }) {
      for (const dz of [0.12, 0.26, 0.4])
        box(0.63, 0.46, 0.14, 0.09, 0xa678ff, 0.28, dz);
    },
    almond(cell) {
      tree(cell, 0.28, 0.28, 0.5, 0xffb6ce);
      cell.ball(1.2, 0.24, 0.2, 0.24, 0xffdfec, 0.24, 0.24);
    },
    well({ box, drum, hip }) {
      drum(0.64, 0.26, 0.16, 0.26, 0xc9956b, 0.28, 0.28);
      for (const dx of [0.16, 0.4]) box(0.76, 0.05, 0.4, 0.05, brick, dx, 0.28);
      hip(1.02, 0.36, 0.16, 0.34, amber, 0.28, 0.28);
    },
    crane({ box }) {
      box(0.65, 0.4, 0.16, 0.18, 0xe44332, 0.28, 0.18);
      box(0.65, 0.4, 0.16, 0.18, 0x1f7fd0, 0.28, 0.42);
      box(0.81, 0.4, 0.16, 0.18, amber, 0.28, 0.3);
      for (const dx of [0.04, 0.52]) box(0.96, 0.07, 0.8, 0.07, navy, dx, 0.3);
      box(1.38, 0.76, 0.1, 0.12, 0xe44332, 0.28, 0.3);
      box(1.2, 0.03, 0.28, 0.03, navy, 0.28, 0.3);
    },
    needle({ box, hip }) {
      for (const [y, w, h] of [
        [0.74, 0.42, 0.34],
        [1.2, 0.26, 0.6],
        [1.8, 0.14, 0.64],
      ])
        hip(y + h / 4, w, h * 1.5, w, 0xd98a3d, 0.3, 0.3);
      box(1.02, 0.34, 0.06, 0.34, 0xb56a24, 0.3, 0.3);
      box(2.3, 0.04, 0.4, 0.04, white, 0.3, 0.3);
    },
    palm({ box }) {
      box(0.61, 0.34, 0.05, 0.3, 0x43c8eb, 0.34, 0.38);
      for (const [dx, dz, h] of [
        [0.14, 0.26, 0.5],
        [0.44, 0.14, 0.36],
      ]) {
        box(0.56 + h / 2, 0.06, h, 0.06, brick, dx, dz);
        box(0.58 + h, 0.34, 0.07, 0.1, pineGreen, dx, dz);
        box(0.6 + h, 0.1, 0.07, 0.34, leaf, dx, dz);
      }
    },
    pool({ box, ball }) {
      box(0.6, 0.18, 0.05, 0.5, 0x43c8eb, 0.28, 0.28);
      for (const dx of [0.1, 0.46])
        for (const dz of [0.12, 0.3, 0.48])
          ball(0.68, 0.14, 0.2, 0.14, pineGreen, dx, dz);
    },
    barrels({ box, drum }) {
      for (const [dx, dz] of [
        [0.16, 0.44],
        [0.34, 0.46],
      ])
        drum(0.67, 0.16, 0.2, 0.16, brick, dx, dz);
      box(0.65, 0.22, 0.16, 0.2, amber, 0.38, 0.22);
    },
  };
  // One building. The floors are told apart by their windows, a few dark rooms keep the
  // lit front from looking flat, and a house of one floor has a door.
  function building(cell, place, i, style, on, top) {
    const { box, side } = cell,
      [dx, dz, w, d, floors] = place,
      [, walls, roofs, shape] = style,
      h = floor * floors + 0.08,
      y = 0.56 + h,
      modern = shape === "glass",
      wall = walls[i % walls.length],
      roof = roofs[i % 2];
    box(0.56 + h / 2, w, h, d, wall, dx, dz);
    for (let f = 0; f < floors; f++) {
      const v = 0.72 + floor * f,
        glow = on && (f + i) % 3 !== 2 ? lamp : modern ? 0x43c8eb : glass;
      if (modern) {
        side(v, w - 0.08, 0.15, 0.03, glow, dx, dz + d / 2);
        side(v, 0.03, 0.15, d - 0.08, glow, dx + w / 2, dz);
        box(v + 0.11, w + 0.05, 0.04, d + 0.05, white, dx, dz);
      } else if (shape === "dome") {
        // Tall windows under a round arch, one for two floors.
        if (f % 2 && f < floors - 1) continue;
        const tall = Math.min(2, floors - f) * 0.13;
        for (const k of [-0.25, 0, 0.25]) {
          side(
            v + tall - 0.1,
            w * 0.14,
            tall * 1.5,
            0.03,
            glow,
            dx + k * w,
            dz + d / 2,
          );
          side(
            v + tall - 0.1,
            0.03,
            tall * 1.5,
            d * 0.14,
            glow,
            dx + w / 2,
            dz + k * d,
          );
        }
      } else {
        for (const k of [-0.23, 0.23]) {
          if (floors === 1 && k > 0) continue;
          side(v, w * 0.27, 0.13, 0.03, glow, dx + k * w, dz + d / 2);
          side(v, 0.03, 0.13, d * 0.27, glow, dx + w / 2, dz + k * d);
        }
        // Balconies by the sea, shutters in the old quarters.
        if (shape === "flat" && f) {
          side(v - 0.1, w * 0.78, 0.05, 0.09, white, dx, dz + d / 2 + 0.03);
          side(v - 0.1, 0.09, 0.05, d * 0.78, white, dx + w / 2 + 0.03, dz);
        }
        if (shape === "hip" && floors > 1)
          side(v, 0.06, 0.15, 0.04, roof, dx, dz + d / 2);
      }
    }
    // The timber floor of a mountain house.
    if (shape === "steep" && floors > 1)
      box(y - 0.05, w + 0.06, 0.08, d + 0.06, 0x8a5a33, dx, dz);
    if (floors === 1)
      side(0.68, w * 0.24, 0.24, 0.05, brick, dx + 0.2 * w, dz + d / 2);
    // Shops under an awning at the foot of the taller ones.
    if (floors > 2 && !modern)
      side(0.87, w + 0.06, 0.05, 0.1, roof, dx, dz + d / 2);
    const low = Math.min(w, d);
    if (shape === "gable" || shape === "steep" || shape === "ridge") {
      const rise = low * (shape === "steep" ? 0.95 : 0.6);
      cell[shape === "ridge" ? "ridge" : "gable"](
        y + rise / 2,
        w + 0.1,
        rise,
        d + 0.1,
        roof,
        dx,
        dz,
      );
      if (floors < 4)
        box(y + rise * 0.6, 0.09, rise * 0.9, 0.09, white, dx - w / 4, dz);
    } else if (shape === "hip") {
      box(y, w + 0.1, 0.06, d + 0.1, white, dx, dz);
      cell.hip(y + 0.15, w + 0.1, 0.28, d + 0.1, roof, dx, dz);
    } else if (shape === "dome") {
      box(y, w + 0.07, 0.07, d + 0.07, white, dx, dz);
      if (floors > 1)
        cell.ball(y + 0.06, w * 0.86, low * 1.05, d * 0.86, roof, dx, dz);
      if (!i) box(y + low * 0.72, 0.045, 0.3, 0.045, amber, dx, dz);
    } else if (shape === "pagoda") {
      // A roof over every second floor, and a steeper one on top.
      for (let f = i ? floors : 2; f <= floors; f += 2)
        cell.hip(0.64 + floor * f, w + 0.24, 0.16, d + 0.24, roofs[0], dx, dz);
      cell.hip(y + 0.14, w + 0.2, 0.3, d + 0.2, roof, dx, dz);
      if (!i) box(y + 0.38, 0.05, 0.3, 0.05, amber, dx, dz);
    } else {
      // A flat roof with a coloured edge, and a hut or a garden on it.
      box(y + 0.02, w + 0.08, 0.1, d + 0.08, roof, dx, dz);
      box(y + 0.12, w * 0.5, 0.14, d * 0.46, modern ? lime : white, dx, dz);
    }
    if (top) {
      // The narrower head of a high-rise, and the mast of a metropolis.
      const up = y + { gable: 0.26, steep: 0.4, ridge: 0.26, dome: 0.5 }[shape];
      if (!up) box(y + 0.3, w * 0.66, 0.4, d * 0.66, wall, dx, dz);
      if (!up) box(y + 0.52, w * 0.72, 0.07, d * 0.72, roof, dx, dz);
      if (top > 1) {
        box((up || y + 0.5) + 0.34, 0.06, 0.64, 0.06, white, dx, dz);
        box((up || y + 0.5) + 0.68, 0.11, 0.11, 0.11, red, dx, dz);
      }
    }
  }
  function city(cell, n, tone, extra) {
    const name = s.level.endless ? country : (extra ?? s.level.architecture),
      own = styles[name] ?? styles.apartments,
      // In the endless mode a city wears the colour of the packages it takes.
      style = tone
        ? [tone.wall, own[1], [tone.roof, tone.wall], own[3], own[4]]
        : own,
      tier = Math.min(6, Math.max(1, n.demand)),
      on = lit(n),
      { box } = cell;
    box(0.42, 1.14, 0.28, 1.14, style[0]);
    // A neighbourhood has streets and a parked car.
    if (tier > 2) {
      box(0.57, 0.1, 0.02, 1.14, steel, 0.02, 0);
      box(0.57, 1.14, 0.02, 0.1, steel, 0, 0.02);
      box(0.62, 0.08, 0.08, 0.15, [amber, red, white][tier % 3], 0.02, 0.44);
    }
    for (const [i, place] of plans[tier - 1].entries())
      building(
        cell,
        // A metropolis goes on growing.
        i
          ? place
          : [...place.slice(0, 4), place[4] + Math.max(0, n.demand - 6)],
        i,
        style,
        on,
        i ? 0 : Math.max(0, tier - 4),
      );
    if (tier < 5) yards[style[4]](cell, on);
  }
  return city;
}
