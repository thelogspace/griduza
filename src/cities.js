export const navy = 0x183457,
  white = 0xfff9da,
  amber = 0xffa411;
export const brick = 0xc46315,
  glass = 0x205479,
  lamp = 0xffe06b,
  lime = 0x80d414;
// City models share the same primitive batches as the rest of the board.
export function createCity(s, lit) {
  // One open door with a ramp for every package that a city of level 1 asks for.
  function doors({ box, side }, places, open) {
    for (const [dx, dz] of places) {
      side(0.76, 0.22, 0.4, 0.05, navy, dx, dz);
      side(0.74, 0.15, 0.31, 0.07, open ? lamp : 0x46618a, dx, dz);
      box(0.59, 0.27, 0.06, 0.24, white, dx, dz + 0.13);
    }
  }
  // The second city of level 1: a long low hall under one blue roof, with a round
  // store beside it. A growing demand adds a wing, never a floor, so its outline
  // stays apart from the tall red house.
  function hall({ box, side }, n) {
    const open = lit(n),
      full = n.demand > 1,
      windows = open ? lamp : glass;
    box(0.43, 1.15, 0.26, 1.15, 0xf6d590);
    box(0.78, 1.04, 0.44, 0.5, white, 0, -0.22);
    for (const sign of [-1, 1])
      box(
        1.08,
        0.36,
        0.1,
        1.12,
        sign < 0 ? 0x3f86e0 : 0x62a8f5,
        0,
        -0.22 - sign * 0.14,
        -sign * 0.5,
        Math.PI / 2,
      );
    for (const dx of [0.08, 0.36])
      side(0.84, 0.16, 0.2, 0.03, windows, dx, 0.04);
    side(0.84, 0.03, 0.2, 0.26, windows, 0.53, -0.22);
    if (full) {
      box(0.94, 0.46, 0.76, 0.46, 0xffe9c9, 0.28, 0.24);
      box(1.36, 0.54, 0.1, 0.54, 0x3f86e0, 0.28, 0.24);
      box(1.46, 0.3, 0.12, 0.3, 0x62a8f5, 0.28, 0.24);
      side(1.15, 0.2, 0.18, 0.03, windows, 0.28, 0.475);
      side(1.15, 0.03, 0.18, 0.2, windows, 0.515, 0.24);
    } else box(0.62, 0.42, 0.12, 0.3, 0x3fae4f, 0.3, 0.3);
    doors(
      { box, side },
      full
        ? [
            [-0.3, 0.04],
            [0.28, 0.48],
          ]
        : [[-0.3, 0.04]],
      open,
    );
  }
  // The first delivery lights the porch for the rest of this run.
  function cottage({ box, side }, n) {
    const litPorch = lit(n) || s.total > 0;
    box(0.43, 1.15, 0.26, 1.15, lime);
    box(0.84, 0.82, 0.57, 0.77, white, -0.08, -0.1);
    const extraFloor = n.demand > 1 ? 0.46 : 0;
    if (extraFloor) {
      box(1.12 + extraFloor / 2, 0.82, extraFloor, 0.77, 0xffe9c9, -0.08, -0.1);
      box(1.12, 0.9, 0.07, 0.85, white, -0.08, -0.1);
      for (const dx of [-0.31, 0.15])
        side(1.34, 0.18, 0.22, 0.035, litPorch ? lamp : glass, dx, 0.295);
      side(1.34, 0.04, 0.22, 0.38, litPorch ? lamp : glass, 0.34, -0.1);
    }
    for (const sign of [-1, 1])
      box(
        1.25 + extraFloor,
        0.68,
        0.14,
        0.96,
        sign < 0 ? 0xff784c : 0xf35335,
        -0.08 + sign * 0.23,
        -0.1,
        -sign * 0.62,
      );
    box(1.38 + extraFloor, 0.15, 0.51, 0.15, brick, 0.14, -0.32);
    box(1.64 + extraFloor, 0.19, 0.06, 0.19, white, 0.14, -0.32);
    side(0.9, 0.04, 0.24, 0.38, litPorch ? lamp : glass, 0.34, -0.1);
    if (extraFloor)
      doors(
        { box, side },
        [
          [-0.3, 0.3],
          [0.14, 0.3],
        ],
        litPorch,
      );
    else {
      doors({ box, side }, [[-0.08, 0.3]], litPorch);
      for (const dx of [-0.36, 0.2])
        side(0.88, 0.13, 0.23, 0.035, litPorch ? lamp : glass, dx, 0.295);
    }
    box(0.76, 0.26, 0.4, 0.28, 0x18834c, 0.41, 0.32);
    if (litPorch) {
      // Lamplight on the lawn, so the change reads from far away.
      box(0.57, 1.02, 0.03, 0.36, 0xfff19a, -0.02, 0.36);
      box(0.98, 0.21, 0.12, 0.21, 0xffdb35, 0.41, 0.32);
      box(0.72, 0.08, 0.32, 0.08, navy, -0.47, 0.44);
      box(0.96, 0.19, 0.2, 0.19, lamp, -0.47, 0.44);
    }
  }
  function apartments({ box, side }, n) {
    const windows = lit(n) ? lamp : glass;
    const grown = n.demand > 1;
    box(0.43, 1.14, 0.28, 1.14, lime);
    for (const [dx, dz, floors] of [
      [-0.18, -0.2, grown ? 4 : 2],
      [0.29, 0.23, grown ? 2 : 1],
    ]) {
      for (let i = 0; i < floors; i++) {
        const y = 0.76 + i * 0.36;
        box(y, 0.66, 0.36, 0.59, 0xffc8a2, dx, dz);
        side(y, 0.48, 0.18, 0.035, windows, dx, dz + 0.3);
        side(y, 0.035, 0.18, 0.42, windows, dx + 0.33, dz);
        box(
          y + 0.17,
          0.73,
          0.07,
          0.67,
          i === floors - 1 ? lime : white,
          dx,
          dz,
        );
      }
    }
    // A frame on the roof marks the next expansion.
    if (s.level.stages[s.stage + 1]?.demand[n.id] > n.demand) {
      for (const x of [-0.43, 0.07])
        box(1.49, 0.065, 0.39, 0.075, navy, x, -0.2);
      box(1.7, 0.66, 0.09, 0.13, amber, -0.18, -0.2);
    }
    box(0.7, 0.25, 0.34, 0.25, 0x18834c, -0.37, 0.37);
  }
  // One slim tower in a park, or two over a busier block. The spire marks one
  // district from far away, on whatever tower its demand has reached.
  function skyline({ box, side }, n, spire) {
    const full = n.demand > 1,
      light = lit(n),
      main = (full ? 7 : 3) + 2 * Number(n.demand > 3) + Number(!!spire),
      block = (dx, dz, count) => {
        const h = count * 0.28;
        box(0.6 + h / 2, 0.52, h, 0.49, glass, dx, dz);
        for (let i = 0; i < count; i++) {
          const y = 0.74 + i * 0.28,
            tint = light && i % 3 !== 1 ? lamp : 0x43c8eb;
          side(y, 0.41, 0.15, 0.035, tint, dx, dz + 0.25);
          side(y, 0.035, 0.15, 0.38, light ? tint : 0x2891cf, dx + 0.26, dz);
        }
        box(0.62 + h, 0.57, 0.09, 0.54, white, dx, dz);
        box(0.73 + h, 0.38, 0.16, 0.36, lime, dx, dz);
      };
    box(0.44, 1.14, 0.31, 1.14, lime);
    block(-0.23, -0.23, main);
    if (full) {
      block(0.29, 0.24, n.demand > 3 ? 7 : 5);
      block(-0.28, 0.31, 2);
    } else {
      // Open ground where the second tower will stand.
      box(0.61, 0.5, 0.04, 0.5, 0xf4fbff, 0.28, 0.24);
      box(0.76, 0.24, 0.3, 0.24, 0x1f8f55, 0.36, 0.32);
      box(0.72, 0.18, 0.22, 0.18, 0x3fae4f, 0.12, 0.36);
    }
    if (spire) box(1.06 + main * 0.28, 0.065, 0.55, 0.065, white, -0.23, -0.23);
  }
  // Tall stepped blocks with violet roofs and rows of lavender. A growing demand
  // brings two blocks in front, and a tower well above the cities of two cubes.
  function terrace({ box, side }, n) {
    const windows = lit(n) ? lamp : glass,
      grown = n.demand > 1,
      block = (dx, dz, w, d, floors) => {
        const h = 0.3 * floors;
        box(0.56 + h / 2, w, h, d, white, dx, dz);
        box(0.6 + h, w + 0.09, 0.1, d + 0.09, 0x7a45e0, dx, dz);
        for (let i = 0; i < floors; i++) {
          const y = 0.72 + 0.3 * i;
          side(y, w - 0.16, 0.14, 0.03, windows, dx, dz + d / 2);
          side(y, 0.03, 0.14, d - 0.16, windows, dx + w / 2, dz);
        }
      };
    box(0.42, 1.14, 0.28, 1.14, lime);
    block(-0.31, -0.31, 0.46, 0.46, grown ? 6 + n.demand : 3);
    block(0.24, -0.31, 0.58, 0.46, grown ? 5 : 1);
    if (grown) {
      block(-0.31, 0.26, 0.46, 0.6, 3);
      block(0.28, 0.26, 0.42, 0.4, 1);
    } else
      for (const dz of [0.06, 0.26, 0.46])
        box(0.62, 0.98, 0.14, 0.11, 0xa678ff, 0, dz);
  }
  // A house with a gable roof. The ridge runs from back to front.
  function gable({ box, side }, dx, dz, w, h, roof, windows, wall = white) {
    box(0.55 + h / 2, w, h, w, wall, dx, dz);
    for (const sign of [-1, 1])
      box(
        0.6 + h + w * 0.16,
        w * 0.72,
        0.09,
        w + 0.1,
        roof,
        dx + sign * w * 0.27,
        dz,
        -sign * 0.62,
      );
    side(0.56 + h / 2, w * 0.4, h * 0.45, 0.03, windows, dx, dz + w / 2);
    side(0.56 + h / 2, 0.03, h * 0.45, w * 0.5, windows, dx + w / 2, dz);
  }
  // Cottages between hedges and vegetable beds, low and wide.
  function garden(cell, n) {
    const { box } = cell,
      windows = lit(n) ? lamp : glass;
    box(0.42, 1.16, 0.28, 1.16, 0x6fc43a);
    const full = n.demand > 1;
    gable(cell, -0.3, -0.3, 0.42, full ? 0.72 : 0.26, 0xf35335, windows);
    gable(cell, 0.3, -0.28, 0.36, full ? 0.46 : 0.2, 0xff8a3c, windows);
    if (full) gable(cell, -0.32, 0.28, 0.36, 0.24, 0xff8a3c, windows);
    else box(0.63, 0.4, 0.14, 0.34, 0x3fae4f, -0.32, 0.28);
    for (const [i, dz] of [0.12, 0.29, 0.46].entries()) {
      box(0.58, 0.56, 0.05, 0.12, 0x8a5a33, 0.22, dz);
      for (const dx of [0.02, 0.21, 0.4])
        box(0.65, 0.12, 0.12, 0.1, [0xffc321, 0xff5c7a, 0xffffff][i], dx, dz);
    }
    box(0.72, 0.09, 0.32, 0.09, brick, 0, -0.42);
    box(1, 0.3, 0.32, 0.3, 0x1f8f55, 0, -0.42);
  }
  // Blue roofs on stone steps that climb to the back.
  function hillside(cell, n) {
    const { box, side } = cell,
      windows = lit(n) ? lamp : glass,
      house = (y, dx, dz, w) => {
        box(y + 0.14, w, 0.28, 0.27, white, dx, dz);
        box(y + 0.31, w + 0.07, 0.08, 0.33, 0x2f7fe0, dx, dz);
        side(y + 0.15, w - 0.12, 0.12, 0.03, windows, dx, dz + 0.135);
        side(y + 0.15, 0.03, 0.12, 0.15, windows, dx + w / 2, dz);
      };
    box(0.42, 1.14, 0.28, 1.14, 0xc9a27a);
    box(0.68, 1.1, 0.28, 0.74, 0xd9b48c, 0, -0.18);
    box(0.95, 1.06, 0.3, 0.38, 0xe8c9a4, 0, -0.35);
    for (const dx of [-0.29, 0.27]) {
      if (dx < 0 || n.demand > 1) house(1.1, dx, -0.35, 0.4);
      house(0.82, -dx * 0.9, 0.02, 0.36);
    }
    if (n.demand > 1) house(1.46, -0.29, -0.35, 0.3);
    house(0.56, 0.28, 0.38, 0.38);
    // The stair up the hill.
    for (const i of [0, 1, 2, 3])
      box(0.6 + 0.07 * i, 0.2, 0.08, 0.1, white, -0.24, 0.5 - 0.09 * i);
  }
  // A paved square with stalls and one slim clock tower.
  function plaza({ box, side }, n) {
    const on = lit(n);
    box(0.42, 1.14, 0.28, 1.14, 0xf6d590);
    box(0.57, 0.98, 0.04, 0.98, 0xfff1cd);
    for (const [dx, dz, w, d] of [
      [0.2, -0.42, 0.62, 0.22],
      [-0.42, 0.2, 0.22, 0.62],
    ]) {
      box(0.74, w, 0.34, d, white, dx, dz);
      box(0.94, w + 0.07, 0.08, d + 0.07, 0x00a99a, dx, dz);
      if (w > d)
        side(0.72, w - 0.12, 0.2, 0.03, on ? lamp : glass, dx, dz + d / 2);
      else side(0.72, 0.03, 0.2, d - 0.12, on ? lamp : glass, dx + w / 2, dz);
    }
    box(1, 0.26, 0.88, 0.26, 0xffe9c9, -0.36, -0.36);
    side(1.24, 0.17, 0.17, 0.03, on ? lamp : white, -0.36, -0.22);
    side(1.24, 0.03, 0.17, 0.17, on ? lamp : white, -0.22, -0.36);
    box(1.48, 0.34, 0.1, 0.34, 0x00a99a, -0.36, -0.36);
    box(1.6, 0.16, 0.16, 0.16, 0xffc321, -0.36, -0.36);
    // The fountain and two striped stalls.
    box(0.64, 0.34, 0.12, 0.34, 0x8fb7cc, 0.02, 0.02);
    box(0.7, 0.24, 0.05, 0.24, 0x43c8eb, 0.02, 0.02);
    for (const [dx, dz, tint] of [
      [0.36, 0.06, 0xff5c7a],
      [0.1, 0.4, 0xffa411],
      [0.4, 0.4, 0x7a45e0],
    ]) {
      box(0.7, 0.2, 0.2, 0.2, brick, dx, dz);
      box(0.86, 0.29, 0.09, 0.29, tint, dx, dz);
    }
  }
  // Low houses around a yard with an almond tree in bloom. It never gets tall.
  function courtyard({ box, side }, n) {
    const windows = lit(n) ? lamp : glass,
      wing = (dx, dz, w, d) => {
        box(0.7, w, 0.3, d, 0xffe9c9, dx, dz);
        box(0.89, w + 0.1, 0.1, d + 0.1, 0xf35335, dx, dz);
        box(0.97, w - 0.06, 0.09, d - 0.06, 0xff784c, dx, dz);
      };
    box(0.42, 1.14, 0.28, 1.14, lime);
    wing(0, -0.36, 1.04, 0.32);
    wing(-0.36, 0.14, 0.32, 0.72);
    side(0.7, 0.66, 0.13, 0.03, windows, 0.14, -0.2);
    side(0.7, 0.03, 0.13, 0.5, windows, -0.2, 0.16);
    box(0.58, 0.68, 0.05, 0.68, 0xf6d590, 0.18, 0.16);
    box(0.78, 0.09, 0.4, 0.09, brick, 0.2, 0.18);
    box(1.08, 0.46, 0.3, 0.46, 0xffb6ce, 0.2, 0.18);
    box(1.27, 0.28, 0.16, 0.28, 0xffdfec, 0.2, 0.18);
  }
  // Narrow row houses round an open yard with two poplars. A growing demand
  // closes the third side.
  function rows({ box, side }, n) {
    const windows = lit(n) ? lamp : glass,
      house = (dx, dz, h, wall, roof, along) => {
        const [w, d] = along ? [0.31, 0.38] : [0.38, 0.31];
        box(0.56 + h / 2, w, h, d, wall, dx, dz);
        box(0.6 + h, w + 0.05, 0.09, d + 0.05, roof, dx, dz);
        box(0.69 + h, w * 0.72, 0.1, d * 0.72, roof, dx, dz);
        for (const y of h > 0.5 ? [0.76, 1.02] : [0.76]) {
          side(y, w - 0.14, 0.13, 0.03, windows, dx, dz + d / 2);
          side(y, 0.03, 0.13, d - 0.14, windows, dx + w / 2, dz);
        }
      };
    box(0.42, 1.14, 0.28, 1.14, 0xd8c29a);
    box(0.57, 0.62, 0.03, 0.62, 0x7ccf52, 0.2, 0.2);
    const up = n.demand > 1 ? 0.24 : 0;
    house(-0.37, -0.36, 0.5 + up, 0xffe9c9, 0xc8452f, true);
    house(-0.04, -0.36, 0.32 + up, 0xff9d6c, 0xe4622c, true);
    house(0.29, -0.36, 0.44 + up, 0xffe9c9, 0xc8452f, true);
    if (up) {
      house(-0.36, 0, 0.5, 0xff9d6c, 0xe4622c);
      house(-0.36, 0.34, 0.64, 0xffe9c9, 0xc8452f);
    } else box(0.63, 0.2, 0.14, 0.62, 0x3fae4f, -0.4, 0.18);
    for (const [dx, dz, h] of [
      [0.4, 0.02, 1],
      [0.06, 0.4, 0.8],
    ]) {
      box(0.62, 0.07, 0.2, 0.07, brick, dx, dz);
      box(0.68 + h / 2, 0.19, h, 0.19, 0x1f8f55, dx, dz);
      box(0.72 + h, 0.11, 0.16, 0.11, 0x5cc85c, dx, dz);
    }
  }
  // One wide striped roof over open stalls. The lowest building of its level.
  function market({ box }, n) {
    const on = lit(n);
    box(0.42, 1.14, 0.28, 1.14, 0xf6d590);
    box(0.68, 0.86, 0.24, 0.34, 0xb67443, -0.04, -0.12);
    if (on) box(0.88, 0.8, 0.12, 0.28, lamp, -0.04, -0.12);
    for (const dx of [-0.48, 0.42])
      for (const dz of [-0.42, 0.24]) box(0.8, 0.07, 0.5, 0.07, white, dx, dz);
    for (const i of [0, 1, 2, 3, 4])
      for (const sign of [-1, 1])
        box(
          1.13,
          0.5,
          0.08,
          0.216,
          i % 2 ? white : 0x00a99a,
          -0.46 + 0.216 * i,
          -0.09 - sign * 0.22,
          -sign * 0.36,
          Math.PI / 2,
        );
    for (const [dx, tint] of [
      [-0.38, 0xffc321],
      [-0.08, 0xff5c7a],
      [0.22, 0x8bdd40],
    ]) {
      box(0.64, 0.24, 0.16, 0.18, brick, dx, 0.44);
      box(0.75, 0.2, 0.08, 0.14, tint, dx, 0.44);
    }
  }
  // Town houses with steep gables on both sides of a street, under a big tree.
  function avenue(cell, n) {
    const { box } = cell,
      windows = lit(n) ? lamp : glass,
      full = n.demand > 1;
    box(0.42, 1.14, 0.28, 1.14, 0xe8d6b0);
    box(0.57, 0.24, 0.03, 1.12, 0xfff1cd, 0.02, 0);
    gable(cell, -0.32, -0.34, 0.4, full ? 0.86 : 0.56, 0xe4622c, windows);
    gable(cell, -0.32, 0.12, 0.36, 0.42, 0xf28b30, windows);
    gable(cell, 0.36, -0.34, 0.36, 0.5, 0xf28b30, windows);
    if (full) gable(cell, 0.36, 0.1, 0.34, 0.3, 0xe4622c, windows);
    box(0.72, 0.09, 0.34, 0.09, brick, 0.34, 0.43);
    box(0.98, 0.36, 0.3, 0.32, 0x4fae3f, 0.34, 0.43);
    box(1.2, 0.22, 0.18, 0.2, 0xb9e05a, 0.34, 0.43);
  }
  // Low cabins on posts over a lake. Every step of the demand adds more of them.
  // No boats or cranes: nothing here can be traded with or tapped.
  function shore({ box, side }, n) {
    const windows = lit(n) ? lamp : glass,
      cabin = (dx, dz, h, roof) => {
        for (const x of [-0.12, 0.12])
          box(0.63, 0.05, 0.14, 0.05, brick, dx + x, dz + 0.11);
        box(0.7, 0.4, 0.05, 0.38, 0xc98a4b, dx, dz);
        box(0.72 + h / 2, 0.32, h, 0.3, white, dx, dz);
        side(0.75 + h / 2, 0.18, 0.13, 0.03, windows, dx, dz + 0.155);
        side(0.75 + h / 2, 0.03, 0.13, 0.16, windows, dx + 0.165, dz);
        for (const sign of [-1, 1])
          box(
            0.77 + h,
            0.24,
            0.07,
            0.4,
            roof,
            dx + sign * 0.09,
            dz,
            -sign * 0.5,
          );
      };
    box(0.42, 1.14, 0.28, 1.14, 0xf6d590);
    box(0.57, 1.02, 0.04, 1.02, 0x35bfe0);
    // The jetty through the middle, and reeds at the edge.
    box(0.66, 0.12, 0.05, 1.04, 0xc98a4b, 0.02, 0.02);
    for (const [dx, dz] of [
      [0.46, 0.45],
      [0.38, 0.49],
      [-0.47, 0.47],
    ])
      box(0.72, 0.05, 0.28, 0.05, 0x3fae4f, dx, dz);
    cabin(-0.29, -0.3, 0.3, 0x2f7fe0);
    if (n.demand > 1) cabin(0.32, -0.3, 0.72, 0x1f5fc4);
    if (n.demand > 2) {
      cabin(-0.29, 0.2, 0.5, 0x1f5fc4);
      cabin(0.32, 0.18, 0.26, 0x2f7fe0);
    } else box(0.61, 0.16, 0.04, 0.12, 0x6fd06b, -0.28, 0.2);
  }
  // A long stone house above rows of vines that step down to the front.
  function vineyard(cell, n) {
    const { box, side } = cell,
      windows = lit(n) ? lamp : glass,
      full = n.demand > 1;
    box(0.42, 1.14, 0.28, 1.14, 0xc9a27a);
    box(0.66, 1.1, 0.24, 0.5, 0xd9b48c, 0, -0.3);
    box(1, full ? 1.0 : 0.64, 0.42, 0.34, 0xf3e3c0, full ? 0 : -0.18, -0.34);
    for (const sign of [-1, 1])
      box(
        1.27,
        0.27,
        0.08,
        full ? 1.08 : 0.72,
        0xa83e52,
        full ? 0 : -0.18,
        -0.34 - sign * 0.11,
        -sign * 0.5,
        Math.PI / 2,
      );
    for (const dx of full ? [-0.34, 0, 0.34] : [-0.36, -0.02])
      side(1, 0.15, 0.17, 0.03, windows, dx, -0.165);
    if (full) {
      side(1, 0.03, 0.17, 0.16, windows, 0.505, -0.34);
      // The tower of the press house.
      box(1.3, 0.32, 1, 0.36, 0xf3e3c0, -0.36, -0.36);
      side(1.55, 0.14, 0.18, 0.03, windows, -0.36, -0.17);
      side(1.55, 0.03, 0.18, 0.14, windows, -0.19, -0.36);
      box(1.84, 0.42, 0.1, 0.46, 0xa83e52, -0.36, -0.36);
      box(1.94, 0.24, 0.12, 0.26, 0xa83e52, -0.36, -0.36);
    }
    for (const [i, dz] of [0.06, 0.27, 0.47].entries()) {
      box(0.6, 1.02, 0.08, 0.05, 0x8a5a33, 0, dz);
      for (const dx of [-0.4, -0.13, 0.14, 0.41]) {
        box(0.71, 0.2, 0.17, 0.13, 0x4fae3f, dx, dz);
        if ((i + (dx > 0)) % 2)
          box(0.7, 0.08, 0.1, 0.15, 0x7a45e0, dx + 0.03, dz + 0.02);
      }
    }
  }
  // Brick rows of the factory workers under slate roofs. A growing demand brings
  // a second floor, a wing and the water tower.
  function workers({ box, side }, n) {
    const windows = lit(n) ? lamp : glass,
      full = n.demand > 1,
      row = (dx, dz, length, floors, along) => {
        const h = 0.3 * floors + 0.04,
          [w, d] = along ? [length, 0.38] : [0.38, length];
        box(0.56 + h / 2, w, h, d, 0xc2553a, dx, dz);
        for (const sign of [-1, 1])
          box(
            0.64 + h,
            0.28,
            0.07,
            length + 0.08,
            0x46618a,
            dx - (along ? 0 : sign * 0.11),
            dz - (along ? sign * 0.11 : 0),
            (along ? -1 : 1) * sign * 0.5,
            along ? Math.PI / 2 : 0,
          );
        for (let i = 0; i < floors; i++)
          for (const v of [-0.3, 0, 0.3])
            if (Math.abs(v) < length / 2 - 0.05) {
              const y = 0.72 + 0.3 * i;
              if (along) side(y, 0.14, 0.15, 0.03, windows, dx + v, dz + d / 2);
              else side(y, 0.03, 0.15, 0.14, windows, dx + w / 2, dz + v);
            }
        // One chimney for every second house.
        for (const v of [-0.27, 0.27])
          if (Math.abs(v) < length / 2)
            box(
              0.78 + h,
              0.1,
              0.24,
              0.1,
              0x8f3a28,
              dx + (along ? v : 0),
              dz + (along ? 0 : v),
            );
      };
    box(0.42, 1.14, 0.28, 1.14, 0x9c8468);
    box(0.57, 1, 0.03, 1, 0xdcc392);
    row(0, -0.34, 1.04, full ? 2 : 1, true);
    if (full) {
      row(-0.34, 0.22, 0.62, 1, false);
      for (const dx of [0.2, 0.44])
        for (const dz of [0.18, 0.42])
          box(0.84, 0.05, 0.56, 0.05, 0x46618a, dx, dz);
      box(1.26, 0.38, 0.32, 0.38, 0xe9eef5, 0.32, 0.3);
      box(1.45, 0.42, 0.08, 0.42, 0x46618a, 0.32, 0.3);
    } else {
      // Kitchen gardens, where the wing will stand.
      for (const dz of [0.12, 0.3, 0.48])
        box(0.62, 0.34, 0.1, 0.1, 0x3fae4f, -0.32, dz);
      box(0.68, 0.24, 0.22, 0.24, brick, 0.3, 0.3);
    }
  }
  // Pale stone houses stacked on the rock of a narrow pass, with flat blue roofs.
  // Every step of the demand adds another storey. The crane of the harbour stands
  // in front and hides none of them.
  function stones({ box, side }, n, harbour) {
    const windows = lit(n) ? lamp : glass,
      level = Math.min(3, n.demand),
      house = (dx, dz, w, h, y = 0.56) => {
        box(y + h / 2, w, h, w, 0xffefd2, dx, dz);
        box(y + h + 0.03, w + 0.07, 0.07, w + 0.07, 0x2b6cc4, dx, dz);
        side(y + h / 2, w * 0.45, 0.15, 0.03, windows, dx, dz + w / 2);
        side(y + h / 2, 0.03, 0.15, w * 0.45, windows, dx + w / 2, dz);
      };
    box(0.42, 1.14, 0.28, 1.14, 0xa8744e);
    house(-0.27, -0.27, 0.5, 0.36);
    house(-0.3, 0.3, 0.36, 0.24);
    if (level > 1) {
      house(-0.29, -0.29, 0.42, 0.4, 0.99);
      house(0.3, -0.3, 0.42, 0.62);
    } else box(0.62, 0.42, 0.12, 0.36, 0xc9956b, 0.3, -0.3);
    if (level > 2) {
      house(-0.31, -0.31, 0.32, 0.36, 1.46);
      house(0.3, -0.31, 0.32, 0.32, 1.25);
      house(-0.31, 0.29, 0.3, 0.3, 0.87);
    }
    if (harbour) {
      // Containers under a gantry crane.
      box(0.65, 0.44, 0.16, 0.2, 0xe44332, 0.27, 0.16);
      box(0.65, 0.44, 0.16, 0.2, 0x1f7fd0, 0.27, 0.4);
      box(0.81, 0.44, 0.16, 0.2, amber, 0.27, 0.28);
      for (const dx of [0.02, 0.52])
        box(0.92, 0.07, 0.72, 0.07, navy, dx, 0.32);
      box(1.3, 0.74, 0.1, 0.12, 0xe44332, 0.27, 0.32);
    } else {
      // The well and an awning in the yard.
      box(0.64, 0.24, 0.16, 0.24, 0xc9956b, 0.3, 0.32);
      box(0.73, 0.16, 0.03, 0.16, 0x43c8eb, 0.3, 0.32);
      box(0.78, 0.3, 0.06, 0.2, amber, 0.3, 0.02);
    }
  }
  // Red roofs one above the other beside glass blocks. Every step of the demand adds
  // a roof, the glass comes with the second one.
  function pagoda({ box, side }, n) {
    const windows = lit(n) ? lamp : glass,
      level = Math.min(4, n.demand);
    box(0.42, 1.14, 0.28, 1.14, 0x9ad27a);
    box(0.57, 0.62, 0.05, 0.62, 0xe8d5b0, -0.2, -0.2);
    for (let i = 0; i <= level; i++) {
      const y = 0.6 + 0.36 * i,
        w = 0.5 - 0.05 * i;
      box(y + 0.13, w, 0.26, w, white, -0.2, -0.2);
      side(y + 0.13, w * 0.5, 0.13, 0.03, windows, -0.2, -0.2 + w / 2);
      side(y + 0.13, 0.03, 0.13, w * 0.5, windows, -0.2 + w / 2, -0.2);
      box(y + 0.3, w + 0.24, 0.07, w + 0.24, 0xd63a33, -0.2, -0.2);
      box(y + 0.35, w + 0.06, 0.06, w + 0.06, 0xf0604a, -0.2, -0.2);
    }
    box(1.12 + 0.36 * level, 0.05, 0.4, 0.05, amber, -0.2, -0.2);
    if (level > 1)
      for (const [dx, dz, h] of [
        [0.36, -0.36, 0.3 + 0.24 * level],
        [-0.34, 0.38, 0.1 + 0.16 * level],
      ]) {
        box(0.56 + h / 2, 0.32, h, 0.3, 0x2f7fb8, dx, dz);
        for (let y = 0.74; y < 0.5 + h; y += 0.24) {
          side(y, 0.24, 0.1, 0.03, windows, dx, dz + 0.15);
          side(y, 0.03, 0.1, 0.22, windows, dx + 0.16, dz);
        }
        box(0.59 + h, 0.36, 0.06, 0.34, white, dx, dz);
      }
    // The cherry tree of the yard.
    box(0.68, 0.07, 0.24, 0.07, brick, 0.34, 0.3);
    box(0.88, 0.34, 0.22, 0.34, 0xff9fc0, 0.34, 0.3);
    box(1.03, 0.2, 0.12, 0.2, 0xffc6da, 0.32, 0.28);
  }
  // Houses under round roofs. The demand raises the great hall, then brings a second
  // one and a tower on each side. The palace is the same town in rose and ivory.
  function domes({ box, side }, n, palace) {
    const windows = lit(n) ? lamp : glass,
      level = Math.min(4, n.demand),
      wall = palace ? 0xf4936f : 0xf3dcae,
      cap = palace ? 0xfff1dc : 0x16a59c,
      hall = (dx, dz, w, h) => {
        const y = 0.58 + h;
        box(0.56 + h / 2, w, h, w, wall, dx, dz);
        box(y, w + 0.07, 0.07, w + 0.07, white, dx, dz);
        for (let f = 0.74; f < y - 0.08; f += 0.3) {
          side(f, w * 0.55, 0.16, 0.03, windows, dx, dz + w / 2);
          side(f, 0.03, 0.16, w * 0.55, windows, dx + w / 2, dz);
        }
        box(y + w * 0.2, w * 0.84, w * 0.34, w * 0.84, cap, dx, dz);
        box(y + w * 0.46, w * 0.62, w * 0.2, w * 0.62, cap, dx, dz);
        box(y + w * 0.62, w * 0.3, w * 0.14, w * 0.3, cap, dx, dz);
        box(y + w * 0.8, 0.045, w * 0.34, 0.045, amber, dx, dz);
      },
      tower = (dx, dz, h) => {
        box(0.56 + h / 2, 0.15, h, 0.15, wall, dx, dz);
        box(0.58 + h, 0.24, 0.06, 0.24, white, dx, dz);
        box(0.68 + h, 0.13, 0.16, 0.13, cap, dx, dz);
      };
    box(0.42, 1.14, 0.28, 1.14, palace ? 0xd9764f : 0xcfae72);
    box(0.57, 0.98, 0.03, 0.98, palace ? 0xffd9a8 : 0xe9d09a);
    hall(-0.22, -0.22, 0.52, 0.06 + 0.3 * level);
    if (level > 1) {
      hall(0.34, -0.3, 0.32, 0.14 + 0.12 * level);
      tower(-0.4, 0.38, 0.5 + 0.22 * level);
    }
    if (level > 2) {
      hall(-0.06, 0.36, 0.28, 0.26);
      tower(0.42, 0.06, 0.4 + 0.2 * level);
    }
    // Water or a palm where nothing stands yet.
    box(0.61, 0.3, 0.05, 0.3, 0x43c8eb, 0.34, 0.36);
    if (level < 3) {
      box(0.78, 0.06, 0.44, 0.06, brick, 0.1, 0.24);
      box(1.02, 0.38, 0.07, 0.12, 0x1f8f55, 0.1, 0.24);
      box(1.03, 0.12, 0.07, 0.38, 0x3fae4f, 0.1, 0.24);
    }
  }
  // Painted wooden houses on a quay. More of them stand close together when the
  // demand grows, and those behind get another storey.
  function cabins(cell, n) {
    const { box } = cell,
      windows = lit(n) ? lamp : glass,
      up = n.demand > 1 ? 0.34 : 0,
      house = (dx, dz, w, h, wall) =>
        gable(cell, dx, dz, w, h, 0x3d4f63, windows, wall);
    box(0.42, 1.14, 0.28, 1.14, 0x8a6a4c);
    box(0.57, 1.04, 0.03, 1.04, 0xc79a6a);
    house(-0.32, -0.32, 0.42, 0.42 + up, 0xd8463a);
    house(0.24, -0.32, 0.38, 0.32 + up, 0xf2b43c);
    if (up) {
      house(-0.34, 0.24, 0.36, 0.44, 0x2f8fc4);
      house(0.16, 0.18, 0.32, 0.32, 0xf7f3e6);
    } else {
      box(0.66, 0.3, 0.16, 0.24, 0x3fae4f, -0.32, 0.24);
      box(0.79, 0.16, 0.12, 0.14, 0x5cc85c, -0.32, 0.24);
    }
    // Barrels and a crate wait on the planks.
    box(0.66, 0.15, 0.18, 0.15, brick, 0.42, 0.4);
    box(0.64, 0.14, 0.14, 0.14, amber, 0.24, 0.44);
  }
  const models = {
    pagoda,
    domes,
    palace: (cell, n) => domes(cell, n, true),
    cabins,
    cottage,
    hall,
    apartments,
    workers,
    stones,
    skyline,
    harbour: (cell, n) => stones(cell, n, true),
    spire: (cell, n) => skyline(cell, n, true),
    rows,
    market,
    avenue,
    shore,
    vineyard,
    garden,
    hillside,
    plaza,
    terrace,
    courtyard,
  };
  function city(cell, n, tone, extra) {
    const model = models[extra ?? s.level.architecture];
    if (model) return model(cell, n);
    const { box, side } = cell;
    const roof = tone?.roof ?? 0xabef21,
      height = n.demand,
      on = lit(n);
    box(0.42, 1.09, 0.28, 1.09, tone?.wall ?? lime);
    box(0.58, 1.13, 0.07, 1.13, roof);
    // Demand adds floors and blocks. The tallest one stands behind the others.
    const towers = [
      [-0.27, -0.27, height === 1 ? 2 : height + 2],
      [0.27, -0.27, height > 1 ? height + 1 : 1],
      [-0.27, 0.27, height > 2 ? Math.min(height, 5) : 1],
      ...(height >= 5 ? [[0.27, 0.27, height - 3]] : []),
    ];
    for (const [i, [dx, dz, floors]] of towers.entries()) {
      const h = 0.23 * floors + 0.05;
      box(0.6 + h / 2, 0.44, h, 0.44, i % 2 ? 0xffe9c9 : white, dx, dz);
      box(0.63 + h, 0.49, 0.08, 0.49, roof, dx, dz);
      if (i === 0 && height >= 5) {
        box(0.79 + h, 0.3, 0.24, 0.3, glass, dx, dz);
        box(0.94 + h, 0.32, 0.06, 0.32, roof, dx, dz);
        if (height >= 7) box(1.17 + h, 0.05, 0.4, 0.05, white, dx, dz);
      }
      for (let f = 0; f < floors; f++) {
        // A few dark rooms keep the lit front from looking flat.
        const tint = on && (f + i) % 3 !== 2 ? lamp : glass,
          y = 0.75 + 0.23 * f;
        side(y, 0.3, 0.11, 0.02, tint, dx, dz + 0.222);
        side(y, 0.02, 0.11, 0.3, tint, dx + 0.222, dz);
      }
    }
    // The small park of a quiet neighbourhood. A metropolis has built over it.
    if (height >= 5) return;
    box(0.66, 0.4, 0.09, 0.4, 0x3fae4f, 0.27, 0.27);
    box(0.78, 0.2, 0.2, 0.2, 0x1f8f55, 0.2, 0.2);
    box(0.74, 0.13, 0.13, 0.13, 0x5cc85c, 0.36, 0.36);
  }
  return city;
}
