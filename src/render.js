import { createFeedback } from "./feedback.js";
import {
  DodecahedronGeometry,
  Float32BufferAttribute,
  RingGeometry,
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  MeshStandardMaterial,
  MeshBasicMaterial,
  InstancedMesh,
  Color,
  Object3D,
  Vector3,
  Raycaster,
  Plane,
  HemisphereLight,
  DirectionalLight,
  CylinderGeometry,
  BoxGeometry,
} from "three";
import {
  bridgeCells,
  kindOf,
  opensNext,
  rateOf,
  validateCommand,
} from "./game.js";
import { reachOf } from "./endless.js";
import { fedBy, growsTo, narrows, upstream } from "./guide.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
// Leave out the sides of a box that the fixed camera never sees: the bottom, and
// everything that faces away on all three axes. Boxes are scaled but never turned.
function visibleSides(box) {
  const { position } = box.attributes,
    [a, b, c] = [new Vector3(), new Vector3(), new Vector3()],
    keep = [];
  for (let i = 0; i < position.count; i += 3) {
    a.fromBufferAttribute(position, i);
    b.fromBufferAttribute(position, i + 1).sub(a);
    c.fromBufferAttribute(position, i + 2).sub(a);
    const { x, y, z } = b.cross(c).normalize();
    if (y > -0.2 && Math.max(x, y, z) > 1e-4) keep.push(i, i + 1, i + 2);
  }
  for (const [name, { array, itemSize }] of Object.entries(box.attributes))
    box.setAttribute(
      name,
      new Float32BufferAttribute(
        keep.flatMap((i) => [...array.slice(i * itemSize, (i + 1) * itemSize)]),
        itemSize,
      ),
    );
  box.clearGroups();
  return box;
}
// What every map is drawn with. It outlives a change of level, so the next map
// needs no new shaders and the last picture stays until the new one is drawn.
export function createPainter(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  return {
    canvas,
    renderer,
    solid: new MeshStandardMaterial({ roughness: 0.78 }),
    flat: new MeshBasicMaterial(),
    shapes: [
      visibleSides(new RoundedBoxGeometry(1, 1, 1, 1, 0.105)),
      new BoxGeometry(),
      new CylinderGeometry(0.5, 0.5, 1, 12),
      new CylinderGeometry(0.055, 0.5, 1, 9),
      new DodecahedronGeometry(0.5),
      new RingGeometry(0.423, 0.5, 32).rotateX(-Math.PI / 2),
      visibleSides(new BoxGeometry().toNonIndexed()),
    ],
  };
}
export function createView({ canvas, renderer, solid, flat, shapes }, s) {
  const scene = new Scene(),
    camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const size = s.level.size,
    mid = (size - 1) / 2;
  camera.position.set(mid + 15, 25, mid + 15);
  camera.lookAt(mid, 0, mid);
  const sun = new DirectionalLight(0xfff2d4, 2.1);
  sun.position.set(-4, 9, 5);
  scene.add(sun, new HemisphereLight(0xfffaff, 0xb5c6fb, 2.1));
  const dummy = new Object3D(),
    color = new Color(),
    batches = [];
  function batch(shape, count, material = solid) {
    const mesh = new InstancedMesh(shapes[shape], material, count);
    mesh.count = 0;
    mesh.frustumCulled = false;
    scene.add(mesh);
    batches.push(mesh);
    return mesh;
  }
  const fx = createFeedback(batch, add, project);
  function add(mesh, x, y, z, w, h, d, tint, angle = 0, roll = 0) {
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.set(0, angle, roll);
    dummy.updateMatrix();
    fx.capture(mesh, mesh.count, dummy.matrix);
    mesh.setMatrixAt(mesh.count, dummy.matrix);
    mesh.setColorAt(mesh.count++, color.set(tint));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
  }
  const land = batch(0, 1100),
    detail = batch(6, 1200),
    round = batch(2, 400),
    pine = batch(3, 280),
    crown = batch(4, 240);
  const mint = 0x19ceb4,
    navy = 0x183457,
    white = 0xfff9da,
    amber = 0xffa411;
  const tones = [
    { wall: amber, roof: 0xffc321, cube: 0xffde35 },
    { wall: 0x7a45e0, roof: 0xa678ff, cube: 0xc9a8ff },
  ];
  // Tints of the seasons: inland, coast, one lighter patch, trees and sky.
  const seasons = s.level.hold && [
      {
        inland: [0xaade7c, 0x9cd26d],
        coast: [0x92dd90, 0x83d183],
        patch: 0xf8cfe0,
        trees: [0xbb4672, 0xff8ab2, 0xffb6ce, 0xffdfec],
        sky: "#8fdcf0",
      },
      {
        inland: [0xecd57c, 0xdfc76e],
        coast: [0xbfe07a, 0xb0d36c],
        patch: 0xfff0a8,
        trees: [0x19793b, 0x369f32, 0x77c832, 0xabdf32],
        sky: "#62c8f5",
      },
      {
        inland: [0xe0a35f, 0xd39452],
        coast: [0xd2c272, 0xc5b465],
        patch: 0xf7c777,
        trees: [0xb2361c, 0xe86419, 0xff9129, 0xffd03e],
        sky: "#f3b58c",
      },
    ],
    tiles = [],
    leaves = [];
  // The seed of an endless map also decides what kind of country it is.
  const region = s.level.endless
    ? ["coast", "mesa", "range"][s.level.seed % 3]
    : "";
  // The two tile tones keep free cells legible across all landscapes.
  const landscapes = {
    mesa: [0xe0d58a, 0xd3c77b, 0xf0e8ad, 0xa99a55, "#ffd49a"],
    coast: [0x8fdc8c, 0x7ecf80, 0xbcee9c, 0x4c9a72, "#7ecff6"],
    "short-path": [0x86da91, 0x74cd88, 0xb7ec9a, 0x398a75, "#7ecff6", "mill"],
    "double-demand": [
      0xb4df88,
      0xa4d27c,
      0xfad6be,
      0x86ab5c,
      "#f9adc6",
      "blossom",
    ],
    "tight-network": [
      0xeec46c,
      0xe2b75f,
      0xffe19a,
      0xc5823e,
      "#ffbc78",
      "mill",
    ],
    "far-point": [0x74d8b7, 0x66cbaa, 0xb1e6bd, 0x267e77, "#69c5f3", "beacon"],
    balanced: [0xbdb2e5, 0xafa2d8, 0xe5d1ff, 0x8055af, "#b8acfa", "mill"],
    rewire: [0xe5a677, 0xd9976d, 0xffc687, 0xc25736, "#f69982", "beacon"],
    master: [0xd6edf8, 0xc2dfef, 0xffffff, 0x55849f, "#88b4eb", "snow"],
  };
  const [light, dark, accent, shadowTint, sky, landmark] = landscapes[
    region || s.level.id
  ] ?? [0xa2dc5a, 0x94d34d, 0xc9ee7b, 0x75ae45, "#7adcea"];
  document.body.style.setProperty("--sky", sky);
  const snow = landmark === "snow",
    coast = landmark === "beacon";
  const [rim, base] = snow
    ? [0x95c6de, 0x467aa4]
    : coast
      ? [0x30c7df, 0x127cb8]
      : [0x25b798, 0x276680];
  add(land, mid, -0.54, mid, size - 0.04, 0.66, size - 0.04, base);
  add(land, mid, -0.35, mid, size - 0.03, 0.47, size - 0.03, rim);
  // What lies around the grid gives every map its own outline. It has no cells and
  // stays below the board or behind it, so it never looks buildable. Sides: 0 and 1
  // are the far ones on the left and right, 2 and 3 the near ones right and left.
  const sea = [0xf8d79a, 0x5fd6e2, 0x1f9fcb],
    all = [0, 1, 2, 3];
  // Tints from the board outwards, the sides, how far it reaches and the drop.
  // Water starts behind a narrow beach, rock goes down in even steps.
  const shelves =
    {
      // The plain of Thrace goes on: meadow, ripe wheat and a hedge.
      intro: [[[0x7fbf45, 0xe6c65c, 0x4f9a4c], all]],
      // The Aegean in the west with deep bays, olive terraces in the east.
      "short-path": [
        [[0xf8e2ae, 0x6fe0e6, 0x2aa7d8], [0, 3], 2.4],
        [[0x9ccf6a, 0x6fae57, 0x4d8d52], [1, 2], 1, 0.16],
      ],
      // Orchards towards the mountains and in the west, the warm sea in the south.
      "double-demand": [
        [[0x8fc463, 0x6ba452], [0, 1], 1.5],
        [[0xfbe3b0, 0x7fe3e0, 0x35b3d6], [2], 2],
        [[0x6ba452, 0xf4b13c, 0x7db555], [3]],
      ],
      // The edge of a high plateau: bands of rock, one below the other.
      "tight-network": [
        [[0xf0cf94, 0xd99a5b, 0xb9683e, 0x8f4a35], all, 0.9, 0.34],
      ],
      "far-point": [[[0xf6d590, 0x8fe6ee], all]],
      // Tea steps down to the front, the Black Sea behind.
      balanced: [
        [[0x74c06a, 0x4c9c5a, 0x357a50, 0x2b6247], [2, 3], 0.8, 0.26],
        [[0xb9c6cc, 0x4f9fc0, 0x2b7299], [0, 1], 1.8],
      ],
      // A beach, then the sea of Marmara in two depths.
      rewire: [[sea, all]],
      // The gulf of Antalya in front, the Taurus foothills everywhere else.
      seasons: [
        [[0x8fc463, 0x6ba452, 0x4d8d52], [0, 1, 2], 1.1, 0.16],
        [[0xfbe3b0, 0x7fe3e0, 0x35b3d6], [3], 2.6],
      ],
      // A frozen fjord.
      master: [[[0xf4fbff, 0x9fd6ec, 0x4f9fc6], all, 1.6]],
    }[s.level.id] ??
    {
      coast: [[sea, all, 1.8]],
      mesa: [[[0xc9b06a, 0xb07a45, 0x8a5636], all, 0.9, 0.3]],
      range: [[[0x7fbf45, 0x5fa04b, 0x47804a], all, 1.1, 0.16]],
    }[region] ??
    [];
  for (const [tints, sides, wide = 1, drop = 0.12] of shelves)
    for (const side of sides)
      for (let i = 0; i < size; i++) {
        const cliff = drop > 0.2,
          near = cliff ? 1 : Math.min(i, size - 1 - i, 3) / 3,
          deep =
            near *
              (0.55 +
                0.28 * Math.sin(i * 0.9 + side * 2.1 + size) +
                0.12 * Math.sin(i * 2.3 + side)) +
            0.12;
        for (const [layer, tint] of tints.entries()) {
          const reach =
              wide > 1.5 && !layer
                ? 0.16 + 0.42 * deep
                : wide * deep + layer * (cliff ? 0.3 : 0.42),
            out = side < 2 ? -0.5 - reach / 2 : size - 0.5 + reach / 2,
            // A cliff closes the near corner as well.
            more = cliff && side === 2 && i === size - 1 ? reach : 0,
            along = i + more / 2,
            [x, z] = side % 2 ? [along, out] : [out, along],
            [w, d] = side % 2 ? [1 + more, reach] : [reach, 1 + more];
          add(land, x, -0.4 - drop * layer, z, w, 0.12 + drop * 1.5, d, tint);
        }
      }
  // A row of mountains behind the board. Nothing on the grid stands behind it.
  function range(side, from, to, high, rock, cap) {
    for (let i = from, k = 0; i <= to; i += 1.15, k++) {
      const h = high * (0.72 + 0.28 * Math.sin(k * 2.1 + side)),
        out = -1.75 - 0.5 * (k % 2),
        [x, z] = side ? [i, out] : [out, i];
      fx.group("range" + side + k, "rock", x, z, h);
      add(pine, x, h / 2 - 0.55, z, 2.3, h + 0.2, 2.1, rock[k % 2], k);
      if (cap) add(pine, x, h * 0.86 - 0.42, z, 0.98, h * 0.42, 0.9, cap, k);
      fx.end();
    }
  }
  const id = s.level.id,
    far = size - 2.5;
  if (id === "double-demand")
    range(0, 1, far, 2.6, [0x7f8f9e, 0x93a2ad], 0xffffff);
  if (id === "master") {
    range(0, 1, far, 3, [0x5f7ea2, 0x7492b3], 0xffffff);
    range(1, 1, size * 0.42, 2.3, [0x7492b3, 0x5f7ea2], 0xffffff);
    // Floes that broke off the ice.
    for (let i = 0; i < 9; i++) {
      const along = 1.5 + ((i * 2.37) % (size - 3)),
        out = size + 1.3 + 0.35 * (i % 3),
        [x, z] = i % 2 ? [along, out] : [out, along];
      add(land, x, -0.5, z, 0.8 - 0.1 * (i % 4), 0.16, 0.62, 0xf4fbff, i);
    }
  }
  if (region === "range")
    range(s.level.seed % 2, 1, far, 2.4, [0x5f8f63, 0x74a373], 0xf6fbff);
  if (id === "tight-network" || region === "mesa")
    // Two balloons over the far edge of the plateau.
    for (const [i, [x, y, z, w]] of [
      [size * 0.2, 2.9, -2.2, 1.5],
      [-2.1, 2.3, size * 0.42, 1.15],
    ].entries()) {
      fx.group("balloon" + i, "tree", x, z, y);
      const tint = i ? 0x7a45e0 : 0xe44332;
      add(crown, x, y, z, w, w, w, tint, i);
      add(crown, x, y + w * 0.1, z, w * 0.9, w * 0.96, w * 0.9, tint, i + 0.6);
      add(round, x, y - w * 0.05, z, w, w * 0.2, w, i ? 0xffc321 : 0xfff1cd);
      add(round, x, y - w * 0.42, z, w * 0.62, w * 0.2, w * 0.62, tint);
      add(round, x, y - w * 0.56, z, w * 0.34, w * 0.14, w * 0.34, tint);
      add(detail, x, y - w * 0.86, z, w * 0.22, w * 0.2, w * 0.22, 0x8a5a33);
      fx.end();
    }
  if (seasons) range(1, 1, far, 2.7, [0x7f8f9e, 0x93a2ad], 0xffffff);
  if (seasons) {
    // A gate over the pass, so the one free cell between the mountains is seen.
    fx.group("gate", "rock", 6, 6, 1.5);
    for (const x of [5.52, 6.48])
      add(detail, x, 0.6, 6.5, 0.09, 1.2, 0.09, 0x8a5a33);
    add(detail, 6, 1.22, 6.5, 1.2, 0.3, 0.1, 0x2f7d58);
    add(detail, 6, 1.22, 6.56, 1.06, 0.08, 0.04, white);
    fx.end();
  }
  if (seasons)
    for (const [i, u] of [0.22, 0.52, 0.78].entries()) {
      const [bx, bz] = [size * u, size + 1.7 + 0.5 * (i % 2)];
      fx.group("sail" + i, "tree", bx, bz, 1.2);
      add(
        detail,
        bx,
        -0.42,
        bz,
        1,
        0.22,
        0.4,
        [0xe44332, 0x2f7fe0, 0xffc321][i],
      );
      add(detail, bx, -0.3, bz, 1.1, 0.07, 0.48, white);
      add(pine, bx, 0.24, bz, 0.72, 1, 0.12, white);
      fx.end();
    }
  if (id === "short-path" || region === "coast") {
    // Two small islands and a sail in the bay.
    const [ix, iz] = [-2.7, size * 0.4];
    fx.group("isle", "rock", ix, iz, 0.7);
    add(round, ix, -0.52, iz, 1.7, 0.14, 1.9, 0xf8e2ae);
    add(crown, ix, -0.3, iz + 0.1, 1.1, 0.7, 1.2, 0x6fae57);
    add(land, ix - 0.1, 0.1, iz + 0.1, 0.34, 0.3, 0.34, white);
    add(land, ix - 0.1, 0.28, iz + 0.1, 0.4, 0.1, 0.4, 0x2f7fe0);
    fx.end();
    const [bx, bz] = [size * 0.4, size + 1.9];
    fx.group("sail", "tree", bx, bz, 1.2);
    add(detail, bx, -0.42, bz, 1, 0.22, 0.4, 0xe44332);
    add(detail, bx, -0.3, bz, 1.1, 0.07, 0.48, white);
    add(pine, bx, 0.24, bz, 0.72, 1, 0.12, white);
    fx.end();
  }
  // Every level gets its own ground pattern and scenery, the same on each visit.
  let seed = [...s.level.id].reduce(
    (h, c) => (h * 31 + c.charCodeAt(0)) % 2147483647,
    48,
  );
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sand = new Set(narrows(s).map(String));
  // The one narrow pass and the road along the western edge.
  if (seasons)
    for (const x of [0, 6]) for (const z of [5, 6, 7, 8]) sand.add(x + "," + z);
  // Level 6: a stony pass at both ends of the ridge.
  if (s.levelId === "balanced")
    for (const z of [6, 7, 8]) for (const x of [6, 11]) sand.add(x + "," + z);
  // Level 8: the open ends of its two ridges.
  if (s.levelId === "master")
    for (const p of ["5,6", "13,6", "8,13", "16,13"]) sand.add(p);
  for (let x = 0; x < size; x++)
    for (let z = 0; z < size; z++) {
      const patch = Math.sin(x * 0.7) + Math.cos(z * 0.9) + random() * 0.35;
      // Level 4: a pale dry plateau in the north, warm fields in the south.
      const plateau = s.levelId === "tight-network" && z < 7,
        tint = plateau
          ? (x + z) % 2
            ? 0xf8e8c8
            : 0xeed9b0
          : sand.has(x + "," + z)
            ? (x + z) % 2
              ? 0xf6d590
              : 0xecc67c
            : patch > 1.78
              ? accent
              : (x + z) % 2
                ? light
                : dark;
      fx.group("tile" + x + "," + z, "tile", x, z);
      if (seasons)
        tiles.push([
          land.count,
          sand.has(x + "," + z)
            ? "pass"
            : tint === accent
              ? "patch"
              : z < 7
                ? "inland"
                : "coast",
          (x + z) % 2,
        ]);
      add(land, x, -0.16, z, 0.988, 0.32, 0.988, tint);
      if (random() < 0.32) {
        for (let j = 0; j < 3; j++)
          add(
            detail,
            x - 0.33 + j * 0.09,
            0.006,
            z + 0.24 + random() * 0.1,
            0.065,
            0.01,
            0.065,
            accent,
          );
      }
    }
  fx.end();
  const shade = batch(2, 40);
  function shadow(x, z, w) {
    add(shade, x + 0.08, 0.018, z - 0.05, w, 0.022, w * 0.85, shadowTint);
  }
  // Trees and rocks stand on the ledge, leaving the entire routing grid free.
  // On the near edges they keep away from buildings, which they would hide.
  const open = (x, z) =>
    (x < size - 1 && z < size - 1) ||
    s.nodes.every((n) => Math.hypot(n.x - x, n.y - z) >= 2.1);
  const mill = landmark === "mill",
    lx = Math.round(size * 0.53),
    lz = -1.65;
  if (mill || coast) {
    fx.group("landmark", "landmark", lx, lz, 2.6);
    const tier = (y, w, h, tint) => add(round, lx, y, lz, w, h, w, tint);
    tier(-0.26, 2.42, 0.48, base);
    tier(-0.04, 2.28, 0.19, rim);
    tier(0.07, 2.12, 0.14, coast ? 0xf4d18c : light);
    for (let i = 0; i < 3; i++)
      add(detail, lx, 0.04, -0.58 - i * 0.16, 0.64, 0.1, 0.14, 0xb67443);
    tier(0.84, 1.06, 1.5, white);
    const red = 0xe44332;
    if (coast) {
      tier(0.78, 1.08, 0.37, red);
      tier(1.56, 1.28, 0.16, navy);
      tier(1.87, 0.76, 0.5, 0xffe950);
      tier(2.14, 1.03, 0.12, navy);
    } else {
      tier(1.52, 1.18, 0.15, 0x994629);
      add(
        detail,
        lx + 0.39,
        0.48,
        lz + 0.39,
        0.35,
        0.64,
        0.08,
        navy,
        Math.PI / 4,
      );
    }
    add(
      pine,
      lx,
      coast ? 2.43 : 1.93,
      lz,
      coast ? 1.15 : 1.52,
      coast ? 0.54 : 0.82,
      coast ? 1.15 : 1.52,
      red,
    );
    fx.end();
  }
  if (s.level.id === "far-point") {
    // A sailing boat on its own patch of water, off the board like the light.
    const [x, z] = [size + 1.15, size * 0.36];
    fx.group("boat", "tree", x, z, 1.4);
    add(round, x, -0.5, z, 2, 0.12, 2, 0x8fe6ee);
    add(round, x, -0.43, z, 1.7, 0.1, 1.7, 0x35bfe0);
    add(detail, x, -0.25, z, 0.42, 0.26, 1.05, 0xe44332);
    add(detail, x, -0.1, z, 0.5, 0.07, 1.16, white);
    add(detail, x, 0.45, z, 0.06, 1.1, 0.06, 0x975026);
    add(pine, x, 0.5, z + 0.05, 0.12, 0.9, 0.8, white);
    fx.end();
  }
  if (s.level.id === "rewire") {
    // A jetty with a boat and one small island. All of it is outside the grid.
    const edge = size - 0.5,
      z = Math.round(size * 0.56);
    fx.group("jetty", "landmark", edge + 0.7, z, 0.4);
    for (let i = 0; i < 5; i++) {
      add(detail, edge + 0.2 + i * 0.36, -0.12, z, 0.3, 0.09, 0.62, 0xb67443);
      if (i % 2 === 0)
        for (const side of [-0.27, 0.27])
          add(
            detail,
            edge + 0.2 + i * 0.36,
            -0.26,
            z + side,
            0.1,
            0.5,
            0.1,
            0x7d4a2b,
          );
    }
    fx.end();
    const bx = edge + 1.5,
      bz = z - 1.05;
    fx.group("boat", "tree", bx, bz, 1.2);
    add(detail, bx, -0.4, bz, 1, 0.24, 0.4, 0xe44332);
    add(detail, bx, -0.26, bz, 1.1, 0.07, 0.48, white);
    add(detail, bx, 0.2, bz, 0.06, 1, 0.06, 0x975026);
    add(pine, bx + 0.05, 0.26, bz, 0.72, 0.8, 0.12, white);
    fx.end();
    const [ix, iz] = [size * 0.3, size + 1.15];
    fx.group("island", "rock", ix, iz, 0.8);
    add(round, ix, -0.6, iz, 3, 0.12, 2.1, 0x1f9fcb);
    add(round, ix, -0.53, iz, 2.5, 0.12, 1.65, 0x5fd6e2);
    add(round, ix, -0.44, iz, 1.9, 0.16, 1.15, 0xf8d79a);
    add(crown, ix - 0.25, -0.2, iz, 0.95, 0.6, 0.72, 0x5ba563);
    add(crown, ix + 0.4, -0.26, iz + 0.05, 0.62, 0.42, 0.52, 0x7cbf6b);
    add(pine, ix - 0.2, 0.28, iz, 0.4, 0.7, 0.4, 0x2f7d58);
    fx.end();
  }
  // Trees leave room for what stands on the shore.
  const keepClear =
    s.level.id === "rewire"
      ? [
          [size - 0.5, Math.round(size * 0.56)],
          [size * 0.3, size - 0.5],
        ]
      : [];
  const spots = [];
  for (let tries = 0; spots.length < 12 && tries < 300; tries++) {
    const side = Math.floor(random() * 4),
      along = 0.3 + random() * (size - 1.9),
      out = side < 2 ? -0.51 : size - 0.52;
    const [x, z] = side % 2 ? [along, out] : [out, along];
    if ((mill || coast) && Math.hypot(x - lx, z - lz) < 2.35) continue;
    if (keepClear.some(([u, v]) => Math.hypot(x - u, z - v) < 1.8)) continue;
    if (open(x, z) && spots.every(([u, v]) => Math.hypot(u - x, v - z) >= 1.9))
      spots.push([x, z, side % 2]);
  }
  const rocks = spots.splice(0, 4),
    firs = 0.2 + random() * 0.6,
    groves = [];
  for (const [i, [x, z, along]] of spots.entries()) {
    const h = 0.95 + random() * 0.35;
    groves.push([x, z, h]);
    const [u, v] = along ? [x + 0.9, z] : [x, z + 0.9];
    if (i % 2 && open(u, v)) groves.push([u, v, h * 0.66]);
  }
  for (const [i, [x, z, h]] of groves.entries()) {
    const fir =
      (!seasons && snow) ||
      (random() < firs &&
        !seasons &&
        landmark !== "blossom" &&
        s.level.id !== "rewire");
    add(round, x, -0.13, z, 1.04, 0.34, 1.04, snow ? dark : 0x68aa3c);
    add(round, x, 0.044, z, 0.92, 0.035, 0.85, snow ? light : 0x488b3b);
    for (let j = 0; j < 4; j++) {
      const a = j * 1.7 + i;
      add(
        crown,
        x + 0.39 * Math.cos(a),
        0.11,
        z + 0.39 * Math.sin(a),
        0.24,
        0.19,
        0.23,
        j % 2 ? 0x9bdd33 : 0x58bc45,
        a,
      );
      if (j % 2)
        add(
          crown,
          x + 0.38 * Math.cos(a),
          0.21,
          z + 0.4 * Math.sin(a),
          0.12,
          0.1,
          0.12,
          i % 2 ? 0xffb234 : 0xfffad0,
        );
    }
    fx.group("tree" + i, "tree", x, z, h * 1.82);
    add(round, x, 0.38 * h, z, 0.22 * h, 0.78 * h, 0.22 * h, 0x975026);
    add(round, x, 0.15, z, 0.29 * h, 0.21, 0.29 * h, 0x764327);
    if (fir) {
      const colors = [0x086e46, 0x119545, 0x43bd42, 0x9bdb3c];
      for (let j = 0; j < 4; j++) {
        const w = (1.07 - 0.17 * j) * h;
        add(
          pine,
          x,
          (0.67 + j * 0.305) * h,
          z,
          w,
          (0.82 - j * 0.04) * h,
          w,
          snow && j % 2 ? 0xf6fdff : colors[j],
          i + j * 0.4,
        );
      }
    } else {
      const palette =
        landmark === "blossom"
          ? [0xbb4672, 0xff8ab2, 0xffb6ce, 0xffdfec]
          : s.level.id === "rewire" || s.level.id === "tight-network"
            ? [0xb2361c, 0xe86419, 0xff9129, 0xffd03e]
            : s.level.id === "balanced"
              ? [0x5935a1, 0x8750cc, 0xaf72e7, 0xe9b7ff]
              : i % 2
                ? [0x19793b, 0x369f32, 0x77c832, 0xabdf32]
                : [0x08765d, 0x10a367, 0x56c950, 0x9be446];
      const leaf = crown.count;
      add(crown, x, 0.83 * h, z, 1.11 * h, 0.99 * h, 1.02 * h, palette[0], i);
      for (let j = 0; j < 5; j++) {
        const a = j * 1.257 + i;
        add(
          crown,
          x + 0.3 * h * Math.cos(a),
          (1.04 + 0.1 * (j % 2)) * h,
          z + 0.28 * h * Math.sin(a),
          0.73 * h,
          0.8 * h,
          0.73 * h,
          palette[1 + (j % 2)],
          a,
        );
      }
      add(
        crown,
        x - 0.07 * h,
        1.42 * h,
        z + 0.025 * h,
        0.95 * h,
        0.86 * h,
        0.93 * h,
        palette[3],
        i,
      );
      if (seasons)
        for (let j = leaf; j < crown.count; j++)
          leaves.push([
            j,
            j === leaf
              ? 0
              : j === crown.count - 1
                ? 3
                : 1 + ((j - leaf - 1) % 2),
          ]);
    }
    fx.end();
  }
  for (const [i, [x, z]] of rocks.entries()) {
    fx.group("rock" + i, "rock", x, z, 0.43);
    add(crown, x, 0.1, z, 0.67, 0.62, 0.61, 0xa6a694, 0.35);
    add(crown, x + 0.2, 0.12, z + 0.24, 0.37, 0.36, 0.36, 0xe2dbc0);
    fx.end();
  }
  for (const [i, [x, z]] of s.level.obstacles.entries()) {
    if (seasons) {
      // The Taurus between the coast and the inland, low enough to see past.
      const h = (z === 6 ? 1.25 : 0.8) + 0.14 * ((i * 5) % 4);
      fx.group("block" + i, "rock", x, z, h);
      add(crown, x, 0.12, z, 1.08, 0.5, 1.04, 0x5b8f5a, i);
      add(pine, x, h / 2, z, 1.12, h, 1.1, i % 2 ? 0x8b8f93 : 0x9aa0a3, i);
      if (z === 6) add(pine, x, h * 0.86, z, 0.5, h * 0.4, 0.48, 0xffffff, i);
      fx.end();
      continue;
    }
    if (s.levelId === "short-path") {
      // One green ridge that parts the plain: two terraces with garden beds and a
      // small mill at its far end. It fills its own cells and stays low, so the
      // free ones behind it are seen.
      const { length } = s.level.obstacles;
      if (!i) {
        const center = x + (length - 1) / 2;
        add(land, center, 0.09, z, length - 0.04, 0.2, 0.95, 0x9c7a45);
        add(land, center, 0.2, z, length - 0.1, 0.05, 0.89, 0x4fae3f);
        add(land, center, 0.32, z - 0.17, length - 0.34, 0.24, 0.5, 0xb08a50);
        add(land, center, 0.45, z - 0.17, length - 0.4, 0.05, 0.44, 0x6fc43a);
      }
      fx.group("block" + i, "rock", x, z, 0.5);
      // The beds on the lower terrace, in the colours of the gardens of İzmir.
      add(detail, x, 0.25, z + 0.27, 0.8, 0.06, 0.2, 0x8a5a33);
      for (const [k, dx] of [-0.28, 0, 0.28].entries())
        add(
          detail,
          x + dx,
          0.33,
          z + 0.27,
          0.17,
          0.13,
          0.15,
          [0x3fae4f, 0xffc321, 0xff5c7a][(k + i) % 3],
        );
      if (i === length - 1) {
        add(round, x, 0.68, z - 0.17, 0.36, 0.5, 0.36, white);
        add(pine, x, 1.04, z - 0.17, 0.52, 0.3, 0.52, 0xe44332);
        for (const turn of [-1, 1])
          add(
            detail,
            x + 0.2,
            0.9,
            z + 0.03,
            0.66,
            0.09,
            0.03,
            white,
            Math.PI / 4,
            (turn * Math.PI) / 4,
          );
      } else {
        add(crown, x - 0.2, 0.56, z - 0.17, 0.36, 0.3, 0.34, 0x369f32);
        add(crown, x + 0.22, 0.52, z - 0.17, 0.28, 0.22, 0.28, 0x77c832);
      }
      fx.end();
      continue;
    }
    // Keep the shoreline inside the same blocked cells as the route finder.
    if (s.levelId === "rewire") {
      const length = s.level.obstacles.length;
      if (!i) {
        const center = x + (length - 1) / 2;
        add(land, center, 0.01, z, length, 0.08, 0.99, 0x53dbdc);
        add(round, center, 0.05, z, length - 0.09, 0.04, 0.91, 0x168fce);
      }
      const bank = i === 0 || i === length - 1;
      fx.group("block" + i, "rock", x, z, 0.18);
      add(
        detail,
        x - 0.11,
        0.085,
        z + (i % 2 ? -0.14 : 0.14),
        0.26,
        0.02,
        0.046,
        0xb4ffff,
        0.78,
      );
      if (!bank) {
        // The islands of the sea of Marmara, low enough to see the cells behind.
        add(round, x, 0.09, z, 0.8, 0.08, 0.56, 0xf8d79a);
        add(crown, x - 0.13, 0.19, z, 0.42, 0.36, 0.36, 0x5ba563);
        add(crown, x + 0.19, 0.15, z + 0.03, 0.3, 0.24, 0.28, 0x7cbf6b);
      }
      if (bank) {
        const side = i ? 1 : -1;
        add(crown, x + side * 0.3, 0.1, z - 0.23, 0.4, 0.33, 0.46, 0xffdd9c);
        for (let k = 0; k < 3; k++)
          add(
            detail,
            x + side * 0.36,
            0.2,
            z + k * 0.08,
            0.055,
            0.48 - k * 0.1,
            0.05,
            0x538946,
            0,
            (k - 1) * 0.32,
          );
      }
      fx.end();
      continue;
    }
    if (s.levelId === "far-point" && z > 6 && z < 10) {
      // The lake fills exactly its nine blocked cells, so its shore is the edge of
      // the first free one. A boat and reeds, and nothing a line could stand on.
      if (x === 8 && z === 8) {
        // A beach along the border cells, so the closed ground ends in one line.
        add(land, x, 0.01, z, 2.98, 0.08, 2.98, 0xf6d590);
        add(land, x, 0.03, z, 2.74, 0.08, 2.74, 0x8fe6ee);
        add(land, x, 0.05, z, 2.5, 0.08, 2.5, 0x35bfe0);
        add(land, x, 0.07, z, 2, 0.08, 2, 0x168fce);
      }
      fx.group("block" + i, "rock", x, z, 0.18);
      add(
        detail,
        x + (i % 2 ? 0.2 : -0.16),
        0.1,
        z + (i % 3 ? 0.18 : -0.2),
        0.34,
        0.02,
        0.05,
        0xb4ffff,
        0.78,
      );
      if (x === 8 && z === 8) {
        add(detail, x, 0.17, z, 0.7, 0.16, 0.28, 0xe44332);
        add(detail, x, 0.26, z, 0.78, 0.05, 0.34, white);
        add(detail, x, 0.6, z, 0.05, 0.7, 0.05, 0x975026);
        add(pine, x + 0.05, 0.62, z, 0.5, 0.56, 0.1, white);
      } else if (x === 7 && z !== 8)
        // Stones at one end of the shore, reeds at the other.
        for (const [dx, dz, size] of [
          [-0.2, 0.3, 0.3],
          [0.06, 0.34, 0.2],
          [-0.26, 0.06, 0.18],
        ])
          add(
            crown,
            x + dx,
            0.14,
            z + (z - 8) * dz,
            size,
            size * 0.7,
            size,
            0xb7b0a4,
            dx,
          );
      else if (x === 9 && z !== 8)
        for (let k = 0; k < 3; k++)
          add(
            detail,
            x + (x - 8) * (0.2 + 0.09 * k),
            0.24,
            z + (z - 8) * (0.36 - 0.1 * k),
            0.055,
            0.46 - k * 0.09,
            0.05,
            0x538946,
            0,
            (k - 1) * 0.3,
          );
      fx.end();
      continue;
    }
    add(land, x, 0.03, z, 0.98, 0.1, 0.98, shadowTint);
    if (s.levelId === "tight-network") {
      // The rock chimneys of the plateau, each under its dark cap.
      fx.group("block" + i, "rock", x, z, 0.8);
      for (const [dx, dz, h] of [
        [-0.16, -0.14, [0.95, 1.3, 0.8][i % 3]],
        [0.24, 0.2, [0.7, 0.55, 0.9][i % 3]],
      ]) {
        add(
          pine,
          x + dx,
          h / 2,
          z + dz,
          0.72 * h,
          h * 1.25,
          0.72 * h,
          0xf3dcb4,
        );
        add(
          round,
          x + dx,
          0.22 * h,
          z + dz,
          0.6 * h,
          0.44 * h,
          0.6 * h,
          0xdfb987,
        );
        add(
          crown,
          x + dx,
          0.94 * h,
          z + dz,
          0.4 * h,
          0.26 * h,
          0.4 * h,
          0x8a4a2c,
          i,
        );
      }
      fx.end();
      continue;
    }
    if (snow) {
      // High mountains with snow in the north, low hills in the south. Both stand
      // on a dark foot, and the peaks sink towards the cities behind them.
      const high = z < 10,
        h = high
          ? [0.9, 1.3, 1.5, 1.25, 1, 0.72, 0.6][i]
          : 0.55 + 0.12 * (i % 3);
      fx.group("block" + i, "rock", x, z, h);
      add(crown, x, 0.1, z, 1.06, 0.46, 1.04, 0x46617d, i);
      add(
        pine,
        x - 0.03,
        h / 2,
        z - 0.05,
        1.04,
        h * 1.1,
        1,
        high ? 0x6b83a3 : 0x5f8a80,
        i,
      );
      add(pine, x - 0.03, h * 0.9, z - 0.05, 0.74, h * 0.62, 0.72, 0xf6fbff, i);
      add(crown, x + 0.26, 0.16, z + 0.3, 0.34, 0.26, 0.3, 0x9fb4c8, i);
      fx.end();
      continue;
    }
    if (s.levelId === "balanced") {
      // One mountain ridge above the Black Sea, higher at the back, with terraced
      // tea gardens at its foot.
      const h = [1.5, 1.25, 1, 0.75][i];
      fx.group("block" + i, "rock", x, z, h);
      add(crown, x, 0.1, z, 1.04, 0.5, 1.02, 0x3c7f58, i);
      add(pine, x - 0.04, h / 2, z - 0.06, 1.02, h, 0.96, 0x57647a, i);
      add(pine, x - 0.04, h * 0.84, z - 0.06, 0.46, h * 0.44, 0.44, white, i);
      for (const [k, tint] of [0x58bc45, 0x9bdd33].entries())
        add(
          detail,
          x,
          0.13 + 0.11 * k,
          z + 0.4 - 0.1 * k,
          0.86 - 0.16 * k,
          0.1,
          0.13,
          tint,
        );
      fx.end();
      continue;
    }
    if (s.levelId === "far-point") {
      // The high ridge stays behind the pass. Low foothills keep both exits visible.
      const height = (z < 7 ? 1.18 : 0.5) + (i % 4) * 0.14;
      fx.group("block" + i, "rock", x, z, height);
      add(crown, x, 0.19, z, 1.14, 0.68, 1.1, 0x827a77, i);
      add(
        pine,
        x,
        height / 2,
        z,
        1.07,
        height,
        1.08,
        i % 2 ? 0xa38878 : 0xb89b82,
        i,
      );
      if (height > 1)
        add(pine, x, height * 0.93, z, 0.49, height * 0.42, 0.5, 0xfff8ec, i);
      fx.end();
      continue;
    }
    fx.group("block" + i, "rock", x, z, 0.8);
    add(
      crown,
      x - 0.08,
      0.32,
      z - 0.06,
      0.92,
      1.02,
      0.86,
      snow ? 0x607e9b : 0x9b9c92,
      i * 1.3,
    );
    add(
      crown,
      x + 0.24,
      0.2,
      z + 0.25,
      0.5,
      0.52,
      0.48,
      snow ? 0xf7fcff : 0xd9d2bb,
      i,
    );
    if (snow)
      add(crown, x - 0.08, 0.72, z - 0.06, 0.75, 0.31, 0.69, 0xffffff, i * 1.3);
    fx.end();
  }
  const blocks = batch(0, 640),
    parts = batch(6, 960),
    belt = batch(6, 2400),
    cargo = batch(0, 720),
    glow = batch(1, 700, flat);
  const brick = 0xc46315,
    glass = 0x205479,
    lamp = 0xffe06b,
    lime = 0x80d414;
  // Two cities have a landmark of their own. Neither stands in front of a line.
  const special = {
    "short-path": { c1: "garden", c2: "hillside", c3: "plaza" },
    "double-demand": { c2: "rows", c3: "market" },
    "far-point": { c1: "avenue", c2: "shore", c3: "vineyard" },
    balanced: { c2: "terrace", c4: "courtyard" },
    rewire: { c4: "harbour" },
    master: { c1: "spire" },
  }[s.level.id];
  // Lights are on while cubes arrive or are left in store.
  // One short turn does not put them out, only a line that really brings nothing.
  const litAt = new Map();
  function lit(n) {
    const lines = s.edges.filter((e) => e.to === n.id);
    if (n.stock > 0 || lines.some((e) => e.flow > 0)) {
      litAt.set(n.id, s.tick);
      return true;
    }
    const since = s.tick - litAt.get(n.id);
    return lines.length > 0 && since >= 0 && since < 4;
  }
  // Everything a building shows that a tick can change.
  const looks = () =>
    s.nodes
      .map((n) =>
        n.type === "H"
          ? hubState(n)
          : (n.demand || n.rate) + ":" + Number(n.demand > 0 && lit(n)),
      )
      .join("");
  // How many halls stand on the roof of a common factory, by what it can make.
  const halls = (rate) => [3, 5, 9].filter((least) => rate >= least).length;
  function factory({ box, side }, tone, rate) {
    const roof = tone?.roof ?? 0xffc321,
      open = halls(rate);
    box(0.5, 1.09, 0.44, 1.09, tone?.wall ?? amber);
    // A saw-tooth roof with a row of glass on every step.
    for (const dx of [-0.36, 0, 0.36]) {
      box(0.79, 0.35, 0.16, 1.12, roof, dx);
      box(0.92, 0.17, 0.16, 1.12, roof, dx - 0.09);
      side(0.89, 0.02, 0.09, 0.94, glass, dx, 0);
    }
    for (const [dz, h] of [
      [-0.3, 0.98],
      [0.12, 0.72],
    ]) {
      box(0.86 + h / 2, 0.25, h, 0.25, brick, -0.4, dz);
      box(0.72 + h, 0.29, 0.12, 0.29, white, -0.4, dz);
      box(0.88 + h, 0.19, 0.04, 0.19, navy, -0.4, dz);
    }
    // Production has halls, the store has the silo beside them.
    for (const [y, dx, dz, w, d] of [
      [0.98, 0.2, -0.32, 0.64, 0.42],
      [0.98, -0.13, 0.36, 0.5, 0.36],
      [1.42, 0.2, -0.32, 0.5, 0.34],
    ].slice(0, open)) {
      box(y + 0.17, w, 0.36, d, white, dx, dz);
      box(y + 0.38, w + 0.07, 0.09, d + 0.07, roof, dx, dz);
      side(y + 0.18, w - 0.12, 0.15, 0.03, lamp, dx, dz + d / 2);
      side(y + 0.18, 0.03, 0.15, d - 0.12, lamp, dx + w / 2, dz);
    }
    silo({ box });
  }
  // The empty silo at the front corner. goods() fills it with the stock.
  function silo({ box }) {
    box(0.92, 0.35, 1.3, 0.35, navy, 0.42, 0.42);
    box(1.6, 0.41, 0.09, 0.41, white, 0.42, 0.42);
  }
  // In the level that tells its two factories apart every new stage rate opens a
  // wing. Elsewhere the halls above follow what the factory can make.
  const wings = (n, stage = shown?.stage ?? s.stage) =>
    s.levelId === "tight-network" && n.type === "P"
      ? new Set(s.level.stages.slice(0, stage + 1).map((a) => rateOf(a, n)))
          .size - 1
      : n.type === "P"
        ? halls(rateOf(s.level.stages[stage], n))
        : 0;
  // True when this building really got bigger with the stage that just began.
  const grew = (n, stage) =>
    n.type === "C"
      ? s.level.stages[stage].demand[n.id] > 0 &&
        n.demand > s.level.stages[stage].demand[n.id]
      : rateOf(s.level.stages[stage], n) > 0 && wings(n) > wings(n, stage);
  // A factory that never grows: a wooden workshop under one gable roof. Chimney
  // and silo stand where goods() expects them.
  function workshop({ box, side }) {
    box(0.42, 1.09, 0.26, 1.09, 0xb67443);
    box(0.74, 0.74, 0.44, 0.8, 0xffe2b0, -0.14, -0.12);
    for (const sign of [-1, 1])
      box(
        1.07,
        0.56,
        0.12,
        0.98,
        0xe4622c,
        -0.14 + sign * 0.2,
        -0.12,
        -sign * 0.6,
      );
    side(0.72, 0.3, 0.38, 0.04, brick, -0.14, 0.3);
    side(0.72, 0.04, 0.2, 0.42, glass, 0.24, -0.14);
    box(1.3, 0.22, 1, 0.22, brick, -0.4, -0.3);
    box(1.82, 0.28, 0.1, 0.28, white, -0.4, -0.3);
    // Planks and a crate in the yard, no machines.
    for (const i of [0, 1, 2])
      box(0.6 + 0.08 * i, 0.5, 0.07, 0.12, 0xe0a55e, -0.24, 0.45);
    silo({ box });
  }
  // One that grows with the stages: steel halls, and marked ground where the next
  // wing will stand.
  function plant({ box, side }, n) {
    const open = wings(n),
      all = wings(n, s.level.stages.length - 1),
      hall = (dx, dz, w, d, h, roof) => {
        box(0.5 + h / 2, w, h, d, 0xe9eef5, dx, dz);
        box(0.54 + h, w + 0.07, 0.1, d + 0.07, roof, dx, dz);
        side(0.62 + h / 2, w - 0.12, 0.14, 0.03, lamp, dx, dz + d / 2);
        side(0.62 + h / 2, 0.03, 0.14, d - 0.12, lamp, dx + w / 2, dz);
      };
    box(0.42, 1.12, 0.28, 1.12, 0x46618a);
    hall(-0.27, -0.27, 0.54, 0.54, 0.62, amber);
    box(1.52, 0.2, 0.7, 0.2, 0x46618a, -0.4, -0.3);
    box(1.84, 0.26, 0.1, 0.26, amber, -0.4, -0.3);
    const places = [
      // A tall hall with a second stack.
      [0.3, -0.29, 0.44, 0.48, 0.98],
      // A long low hall in front with vents on the roof.
      [-0.24, 0.33, 0.6, 0.38, 0.4],
    ];
    for (const [i, [dx, dz, w, d, h]] of places.slice(0, all).entries()) {
      if (i >= open) {
        box(0.57, w, 0.03, d, amber, dx, dz);
        box(0.58, w - 0.12, 0.04, d - 0.12, 0x46618a, dx, dz);
        continue;
      }
      hall(dx, dz, w, d, h, 0xffc321);
      if (i)
        for (const v of [-0.18, 0.02, 0.2])
          box(1.05, 0.11, 0.16, 0.2, white, dx + v, dz);
      else {
        box(1.85, 0.17, 0.62, 0.17, 0x46618a, dx, dz);
        box(2.18, 0.23, 0.1, 0.23, amber, dx, dz);
      }
    }
    silo({ box });
  }
  // An open depot. The cubes in store lie on its roof, see goods().
  // Its state comes from the lines alone: a lid while none leads in, the open store
  // after that, and a lit front edge once cubes really come in and go on.
  function depot({ box }, wall, upgraded, trim = white, state = "closed") {
    box(0.48, 1.09, 0.4, 1.09, wall);
    box(0.7, 1.16, 0.1, 1.16, navy);
    for (const d of [-0.53, 0.53]) {
      box(0.79, 0.1, 0.2, 1.16, trim, d, 0);
      box(0.79, 1.16, 0.2, 0.1, trim, 0, d);
    }
    if (state === "closed") {
      box(0.8, 0.98, 0.14, 0.98, 0xdfe7ec);
      for (const d of [-0.24, 0.24]) box(0.88, 0.94, 0.05, 0.12, wall, 0, d);
    }
    if (state === "works") {
      box(0.93, 0.1, 0.09, 1.2, lamp, 0.55, 0);
      box(0.93, 1.2, 0.09, 0.1, lamp, 0, 0.55);
    }
    if (upgraded) gantry({ box });
  }
  const hubState = (n) => {
    const into = s.edges.filter((e) => e.to === n.id);
    if (!into.length) return n.stock ? "open" : "closed";
    return s.edges.some((e) => e.from === n.id) &&
      (n.stock > 0 || into.some((e) => e.flow > 0))
      ? "works"
      : "open";
  };
  // The part an upgrade adds. Over the store, clear of the cubes and as wide as
  // the building, so the hub is told by its outline.
  function gantry({ box }) {
    box(0.57, 1.18, 0.12, 1.18, amber);
    for (const dx of [-0.52, 0.52]) {
      for (const dz of [-0.52, 0.52]) box(1.42, 0.13, 1.3, 0.13, amber, dx, dz);
      box(2.1, 0.17, 0.16, 1.22, 0xffc321, dx);
    }
    box(2.22, 1.3, 0.13, 0.2, navy, 0, 0.12);
    box(2.16, 0.36, 0.24, 0.34, white, 0.2, 0.12);
    box(1.93, 0.06, 0.24, 0.06, navy, 0.2, 0.12);
  }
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
      main = (full ? 7 : 3) + Number(!!spire),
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
      block(0.29, 0.24, 5);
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
    block(-0.31, -0.31, 0.46, 0.46, grown ? 8 : 3);
    block(0.24, -0.31, 0.58, 0.46, grown ? 5 : 1);
    if (grown) {
      block(-0.31, 0.26, 0.46, 0.6, 3);
      block(0.28, 0.26, 0.42, 0.4, 1);
    } else
      for (const dz of [0.06, 0.26, 0.46])
        box(0.62, 0.98, 0.14, 0.11, 0xa678ff, 0, dz);
  }
  // A house with a gable roof. The ridge runs from back to front.
  function gable({ box, side }, dx, dz, w, h, roof, windows) {
    box(0.55 + h / 2, w, h, w, white, dx, dz);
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
  function city(cell, n, tone, extra) {
    if (extra === "rows") return rows(cell, n);
    if (extra === "market") return market(cell, n);
    if (extra === "avenue") return avenue(cell, n);
    if (extra === "shore") return shore(cell, n);
    if (extra === "vineyard") return vineyard(cell, n);
    if (extra === "garden") return garden(cell, n);
    if (extra === "hillside") return hillside(cell, n);
    if (extra === "plaza") return plaza(cell, n);
    if (extra === "terrace") return terrace(cell, n);
    if (extra === "courtyard") return courtyard(cell, n);
    if (s.levelId === "intro")
      return n.id === "c1" ? cottage(cell, n) : hall(cell, n);
    if (s.levelId === "double-demand") return apartments(cell, n);
    if (s.levelId === "tight-network") return workers(cell, n);
    if (s.levelId === "rewire") return stones(cell, n, extra === "harbour");
    if (s.levelId === "master") return skyline(cell, n, extra === "spire");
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
  // Buildings reach a little over their own cell, so they are read from afar, and
  // never as far as the line in the next one. A city grows with what it asks for.
  const BIG = 1.22,
    sizeOf = (n) =>
      n.type === "C" ? (n.demand > 2 ? 1.32 : n.demand > 1 ? BIG : 1.06) : BIG;
  // The two helpers draw relative to the middle of a cell.
  const at = (x, z, k = BIG) => ({
    box: (y, w, h, d, tint, dx = 0, dz = 0, roll = 0, turn = 0) => {
      peak = Math.max(peak, k * (y + h / 2));
      if (y - h / 2 > low) return;
      const top = Math.min(y + h / 2, low + 0.2);
      add(
        blocks,
        x + k * dx,
        (k * (y - h / 2 + top)) / 2,
        z + k * dz,
        k * w,
        k * (top - y + h / 2),
        k * d,
        fade(tint),
        turn,
        roll,
      );
    },
    side: (y, w, h, d, tint, dx, dz) =>
      y > low ||
      add(
        parts,
        x + k * dx,
        k * y,
        z + k * dz,
        k * w,
        k * h,
        k * d,
        fade(tint),
      ),
  });
  // A tall city in front of the cell a hub is being tried on. Only what stands in
  // the way is left out, and only as long as the hub is looked at.
  const hides = ({ x, y, type, id }) => {
    const [u, v] = shown?.hub ?? [x, y],
      [dx, dz] = [x - u, y - v];
    return (
      type === "C" &&
      Math.min(dx, dz) >= 0 &&
      Math.abs(dx - dz) <= 1 &&
      dx + dz > 0 &&
      0.5 * (dx + dz) < (tops.get(id) ?? 0) - 0.9
    );
  };
  let low = Infinity;
  // Most of the way to white, for a building that is not there yet.
  const fade = (tint) =>
    pale
      ? [16, 8, 0].reduce(
          (sum, bit) =>
            sum + (Math.round(((tint >> bit) & 255) * 0.35 + 160) << bit),
          0,
        )
      : tint;
  let pale = false,
    built = [],
    seen,
    peak = 0;
  // How high each building really stands, for the name above it.
  const tops = new Map();
  function buildings() {
    seen = looks();
    blocks.count = parts.count = shade.count = 0;
    for (const id of built) if (!s.nodes.some((n) => n.id === id)) fx.drop(id);
    built = s.nodes.filter((n) => n.built).map((n) => n.id);
    for (const n of s.nodes) {
      // Ground shadows never belong to the previous animated building.
      fx.end();
      if (n.active) shadow(n.x, n.y, 1.4 * sizeOf(n));
      const { x, y: z, type: t } = n,
        cell = at(x, z, sizeOf(n)),
        { box, side } = cell;
      fx.group(
        n.id,
        n.active ? { P: "factory", H: "hub", C: "city" }[t] : "locked",
        x,
        z,
        n.active ? 1.9 : 0.2,
      );
      peak = 0;
      if (!n.active) {
        tops.delete(n.id);
        // What opens next week stands there in pale colours, so its shape already
        // tells a factory from a city.
        if (s.choosing && opensNext(s, n)) {
          const next = s.level.stages[s.stage + 1],
            tone = tones[n.kind ?? 0];
          pale = true;
          if (t === "P") factory(cell, tone, rateOf(next, n));
          else city(cell, { ...n, demand: next.demand[n.id] }, tone);
          pale = false;
          tops.set(n.id, peak);
          continue;
        }
        add(blocks, x, 0.055, z, 0.96, 0.11, 0.96, 0x809990);
        add(parts, x, 0.12, z, 0.58, 0.02, 0.58, 0xbad0b5);
        continue;
      }
      // It is about to stand somewhere else.
      if (n.id === away) {
        depot(cell, 0xd8cec6, false, 0xeee7e0);
        continue;
      }
      // Endless mode colours both ends of a delivery alike.
      const tone = s.level.endless ? tones[kindOf(s, n)] : null;
      box(0.11, 1.21, 0.18, 1.21, navy);
      box(0.24, 1.17, 0.1, 1.17, white);
      // A gate on each side that a line uses, a row of windows on the others.
      const gates = s.edges
        .filter((e) => e.from === n.id || e.to === n.id)
        .map((e) => String(e.from === n.id ? e.path[1] : e.path.at(-2)));
      for (const [dx, dz] of [
        [1, 0],
        [0, 1],
      ]) {
        const face = (y, w, h, tint, out, along = 0) =>
          side(
            y,
            dx ? 0.04 : w,
            h,
            dx ? w : 0.04,
            tint,
            dx * out + dz * along,
            dz * out + dx * along,
          );
        if (gates.includes(x + dx + "," + (z + dz))) {
          face(0.44, 0.62, 0.38, white, 0.55);
          // An upgraded hub loads through two doors.
          if (n.upgraded)
            for (const along of [-0.14, 0.14])
              face(0.42, 0.22, 0.34, lamp, 0.575, along);
          // The gate of a city stands open and lit while cubes come, and has a
          // shutter down while its line brings none.
          else if (t !== "C") face(0.42, 0.48, 0.34, navy, 0.575);
          else if (lit(n)) {
            face(0.42, 0.48, 0.34, lamp, 0.575);
            face(0.36, 0.2, 0.22, navy, 0.59);
          } else {
            face(0.42, 0.48, 0.34, 0x8fa3b5, 0.575);
            for (const y of [0.34, 0.44, 0.54]) face(y, 0.48, 0.03, navy, 0.59);
          }
          face(0.66, 0.66, 0.07, t === "P" ? brick : mint, 0.59);
        } else if (t !== "C") face(0.48, 0.66, 0.13, glass, 0.55);
        else face(0.42, 0.7, 0.12, glass, 0.55);
      }
      if (t === "P" && s.levelId === "tight-network")
        (wings(n, s.level.stages.length - 1) ? plant : workshop)(cell, n);
      else if (t === "P") factory(cell, tone, n.rate);
      else if (t === "H") depot(cell, mint, n.upgraded, white, hubState(n));
      else {
        low = hides(n) ? 1.1 : Infinity;
        city(cell, n, tone, special?.[n.id]);
        low = Infinity;
      }
      tops.set(n.id, peak);
    }
    fx.end();
  }
  // A city that got less in one of the last turns shows a nest for every cube it
  // asks for, filled as far as cubes came. It goes once all of them come.
  const lately = new Map();
  let counted = -1;
  function lacking() {
    if (counted === s.tick) return;
    // Another game or an undone tick starts anew.
    if (s.tick < counted) lately.clear();
    counted = s.tick;
    for (const n of s.nodes)
      if (n.demand)
        lately.set(n.id, [...(lately.get(n.id) ?? []), n.unmet].slice(-5));
  }
  const nests = (n) =>
    s.level.endless || s.completed || !n.demand
      ? 0
      : !n.stock && !s.edges.some((e) => e.to === n.id)
        ? n.demand
        : Math.max(0, ...(lately.get(n.id) ?? []));
  const ready = (n) =>
    n.type === "P" &&
    n.active &&
    !s.level.endless &&
    !s.completed &&
    !s.edges.some((e) => e.from === n.id);
  // Side by side on the screen, above the roof.
  function nest(n, i, count) {
    const off = 0.42 * (i - (count - 1) / 2);
    return [n.x + off, (tops.get(n.id) ?? 1.6) + 0.6, n.y - off];
  }
  function orders() {
    if (s.level.endless) return;
    lacking();
    for (const n of s.nodes) {
      const empty = nests(n);
      for (let i = 0; empty && i < n.demand; i++) {
        const [x, y, z] = nest(n, i, n.demand);
        add(cargo, x, y, z, 0.62, 0.12, 0.62, navy);
        if (i < n.demand - empty)
          add(cargo, x, y + 0.24, z, 0.42, 0.36, 0.42, 0xffbb00);
        else add(cargo, x, y + 0.04, z, 0.42, 0.1, 0.42, white);
      }
      // What a factory has ready while no line takes it away.
      if (ready(n)) {
        const [x, y, z] = nest(n, 0, 1);
        add(cargo, x, y, z, 0.5, 0.46, 0.5, 0xffbb00);
      }
    }
  }
  // Moving goods share one batch with the cubes on the lines: what a hub has in
  // store, and the smoke of a factory that has room to produce.
  function goods(time, reduce) {
    for (const n of s.nodes) {
      const cube = s.level.endless ? tones[kindOf(s, n) ?? 0].cube : 0xffbb00;
      if (n.type === "H") {
        const shown = Math.ceil((8 * n.stock) / n.cap);
        for (let i = 0; i < shown; i++)
          add(
            cargo,
            n.x + (i & 1 ? 0.27 : -0.27),
            1.11 + 0.4 * (i >> 2),
            n.y + (i & 2 ? 0.27 : -0.27),
            0.42,
            0.39,
            0.42,
            cube,
          );
      } else if (n.type === "P" && n.active && n.stock) {
        const h = (1.54 * n.stock) / n.cap;
        // Two crossed boxes show on both faces inside the dark frame.
        for (const [w, d] of [
          [0.46, 0.26],
          [0.26, 0.46],
        ])
          add(cargo, n.x + 0.51, 0.35 + h / 2, n.y + 0.51, w, h, d, 0xffe06b);
      }
      if (
        n.type === "P" &&
        n.active &&
        s.speed &&
        !s.notice &&
        !reduce &&
        n.stock < n.cap
      )
        for (let i = 0; i < 3; i++) {
          const k = (time * 0.0006 + i / 3) % 1,
            w = (0.12 + 0.2 * k) * (1 - k ** 4);
          add(
            cargo,
            n.x - 0.49 + 0.22 * k,
            2.38 + 0.75 * k,
            n.y - 0.37 - 0.1 * k,
            w,
            w,
            w,
            0xf4f7f2,
          );
        }
    }
  }
  // Inner cells where a newer line passes over an older one.
  let bridges = new Map();
  function findBridges() {
    bridges = new Map();
    const used = new Set();
    for (const e of s.edges)
      for (const p of e.path.slice(1, -1).map(String))
        if (used.has(p)) bridges.set(p, e.id);
        else used.add(p);
  }
  // A raised deck with a ramp at each end. The lower line stays open below it.
  function deck({ path, wide }, over, rail = white, up = 1) {
    for (let i = 1; i < path.length - 1; i++) {
      if (!over(path[i])) continue;
      const [x, z] = path[i],
        along = path[i - 1][0] !== x,
        w = wide ? 0.86 : 0.66,
        turn = along ? 0 : Math.PI / 2;
      const slab = (y, h, width, col) => {
        add(belt, x, y, z, 0.84, h, width, col, turn);
        for (const side of [-1, 1]) {
          if (over(path[i + side])) continue;
          // Which way the ramp points on the map, whatever way the line runs.
          const [u, v] = path[i + side],
            dir = along ? u - x : z - v;
          add(
            belt,
            x + 0.7 * (u - x),
            y - 0.2,
            z + 0.7 * (v - z),
            0.72,
            h,
            width,
            col,
            turn,
            -dir * 0.59,
          );
        }
      };
      slab(0.6 * up, 0.1, w, rail);
      slab(0.6 * up + 0.03, 0.1, w - 0.22, navy);
    }
  }
  // How high cubes ride here: up the ramp, over the deck and down again.
  function rise(e, t) {
    const i = Math.round(t),
      d = Math.min(
        ...[i - 1, i, i + 1].map((j) =>
          bridges.get(String(e.path[j])) === e.id ? Math.abs(t - j) : 1,
        ),
      );
    return 0.48 * Math.min(1, Math.max(0, (1 - d) / 0.6));
  }
  // True while a cube is below the deck of a newer line.
  function under(e, t) {
    const i = Math.round(t),
      on = bridges.get(String(e.path[i]));
    return on !== undefined && on !== e.id && i > 0 && Math.abs(t - i) < 0.34;
  }
  function network(
    path,
    preview = false,
    ok = true,
    wide = false,
    tint = 0x186483,
    pale = false,
    band = mint,
  ) {
    for (let i = 1; i < path.length; i++) {
      const [x, z] = path[i - 1],
        [u, v] = path[i];
      const dx = u - x,
        dz = v - z;
      if (preview) {
        for (let j = 0; j < 4; j++)
          add(
            glow,
            x + (j * dx) / 4,
            0.24,
            z + (j * dz) / 4,
            dx ? 0.17 : 0.3,
            0.08,
            dz ? 0.17 : 0.3,
            // White dashes would be lost on snow.
            ok ? (snow ? 0x007f8c : 0xffffff) : 0xeb492e,
          );
      } else {
        // A wide line shows two lanes with a light divider between them.
        for (const [w, h, col] of [
          [wide ? 0.88 : 0.55, 0.12, pale ? 0xb9a8a0 : navy],
          [wide ? 0.72 : 0.36, 0.155, pale ? 0xd8cec6 : band],
          [wide ? 0.6 : 0.18, 0.18, pale ? 0xc8bbb3 : tint],
          ...(wide ? [[0.14, 0.2, white]] : []),
        ]) {
          add(
            belt,
            x + dx / 2,
            h / 2 + 0.02,
            z + dz / 2,
            Math.abs(dx) + w,
            h,
            Math.abs(dz) + w,
            col,
          );
        }
      }
    }
  }
  // Where the cubes will leave and arrive, as an arrow on the first and last cell.
  // The two exits of a building: a cube in the socket where a line leaves, or would
  // leave with this preview, and an empty socket for each exit that is left.
  let sockets, ports;
  function exits(n, path, fade) {
    const { size, obstacles } = s.level,
      side = ([x, z]) => [Math.sign(x - n.x), Math.sign(z - n.y)].join(),
      edges = s.edges.filter((e) => ![fade].flat().includes(e.id)),
      used = edges.filter((e) => e.from === n.id).map((e) => side(e.path[1])),
      taken = edges
        .filter((e) => e.to === n.id)
        .map((e) => side(e.path.at(-2)));
    if (path?.[1]) used.push(side(path[1]));
    const free = [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ].filter(([dx, dz]) => {
      const x = n.x + dx,
        z = n.y + dz;
      return (
        Math.min(x, z) >= 0 &&
        Math.max(x, z) < size &&
        ![...used, ...taken].includes([dx, dz].join()) &&
        !s.nodes.some((o) => o.x === x && o.y === z) &&
        !obstacles.some((o) => o[0] === x && o[1] === z)
      );
    });
    for (const [i, d] of [
      ...used,
      ...free.map(String).slice(0, Math.max(0, 2 - used.length)),
    ].entries()) {
      const [dx, dz] = d.split(","),
        x = n.x + 0.98 * dx,
        z = n.y + 0.98 * dz;
      add(glow, x, 0.32, z, 0.5, 0.1, 0.5, navy);
      if (i < used.length) add(glow, x, 0.46, z, 0.32, 0.3, 0.32, 0xffbb00);
      else add(glow, x, 0.36, z, 0.32, 0.08, 0.32, 0xffffff);
      // For a finger: the line behind a filled socket, nothing behind an empty one.
      ports.push({
        at: [x, z],
        edge: edges.find((e) => e.from === n.id && side(e.path[1]) === d),
      });
    }
    sockets +=
      (sockets && ", ") +
      [n.id, used.length, Math.max(0, 2 - used.length)].join(" ");
  }
  // On a standing line that is looked at they go all the way.
  function arrows(path, all) {
    const spots = all
      ? path.map((_, i) => i).filter((i) => i % 3 === 1)
      : [1, path.length - 2];
    for (const i of new Set(spots))
      if (i > 0 && path[i + 1])
        arrow(glow, path[i], path[i + 1], all ? 0xffffff : navy);
  }
  function arrow(mesh, [a, b], [u, v], tint, size = 1) {
    const [dx, dz] = [u - a, v - b];
    for (const side of [-1, 1])
      add(
        mesh,
        a - 0.05 * dx + side * 0.17 * size * dz,
        0.34,
        b - 0.05 * dz + side * 0.17 * size * dx,
        0.62 * size,
        0.08,
        0.18 * size,
        tint,
        Math.atan2(-dz, dx) + side * (dx ? 0.785 : -0.785),
      );
  }
  // Where a line of level 5 enters the narrow shore and where it leaves: planks on
  // posts under it and one arrow, from whichever side it comes.
  function jetties(mesh, path) {
    const shore = narrows(s).map(String),
      inside = path.flatMap((p, i) => (shore.includes(String(p)) ? [i] : []));
    for (const i of new Set([inside[0], inside.at(-1)])) {
      if (!path[i]?.length || !path[i + 1]) continue;
      const [x, z] = path[i],
        [u, v] = path[i + 1],
        across = v === z;
      for (const k of [-0.34, 0, 0.34])
        add(
          mesh,
          x + (across ? k : 0),
          0.09,
          z + (across ? 0 : k),
          across ? 0.24 : 0.98,
          0.1,
          across ? 0.98 : 0.24,
          0x9a5b2c,
        );
      for (const k of [-0.42, 0.42])
        add(
          mesh,
          x + (across ? 0.34 : k),
          0.24,
          z + (across ? k : 0.34),
          0.13,
          0.42,
          0.13,
          0x6e3d1b,
        );
      arrow(mesh, [x, z], [u, v], mesh === belt ? white : navy, 0.8);
    }
  }
  // The line offered now, drawn through while a later one is dashed beside it.
  function solidLine(path) {
    for (let i = 1; i < path.length; i++) {
      const [x, z] = path[i - 1],
        [u, v] = path[i];
      add(
        glow,
        (x + u) / 2,
        0.24,
        (z + v) / 2,
        Math.abs(u - x) + 0.26,
        0.08,
        Math.abs(v - z) + 0.26,
        snow ? 0x007f8c : 0xffffff,
      );
    }
  }
  // A line that may follow, to a city that can still be closed.
  function trace(path, tint = 0x6b2fd6) {
    for (let i = 1; i < path.length; i++) {
      const [x, z] = path[i - 1],
        [u, v] = path[i];
      for (const t of [0.25, 0.75])
        add(
          glow,
          x + t * (u - x),
          0.2,
          z + t * (v - z),
          u === x ? 0.2 : 0.3,
          0.1,
          v === z ? 0.2 : 0.3,
          tint,
        );
    }
    const [x, z] = path.at(-1);
    if (s.nodes.some((n) => !n.active && n.x === x && n.y === z)) {
      add(glow, x, 0.03, z, 1.5, 0.08, 1.5, 0x6b2fd6);
      add(glow, x, 0.05, z, 1.24, 0.08, 1.24, 0xffffff);
    }
  }
  const node = (id) => s.nodes.find((n) => n.id === id);
  const kindOfEdge = (e) => kindOf(s, node(e.from)) ?? 0;
  let needsFrame = true;
  let framed = s.stage;
  // A line shown as if it were gone. Only the picture changes.
  let faded = [],
    // The lines that bring a city its cubes, while the player follows them.
    traced = null,
    // The buildings one factory feeds, while the player looks at it.
    fed;
  // The line that is being widened, and how much of it is done.
  let growing = null,
    // The bridges of a line that was just built come up once.
    rising = null;
  function lines() {
    belt.count = 0;
    findBridges();
    for (const e of s.edges) {
      const tint = s.level.endless ? tones[kindOfEdge(e)].wall : undefined,
        half = growing?.id === e.id;
      // Level 4 asks which factory feeds whom, so the lines of the first one are
      // orange like its roof and have ties across.
      const first =
        s.levelId === "tight-network" &&
        upstream(s, e.from).some((n) => n.id === "p1");
      network(
        e.path,
        false,
        true,
        e.wide && !half,
        first ? 0xe4622c : tint,
        faded.includes(e.id) ||
          (fed && !fed.has(node(e.from))) ||
          (traced && !traced.has(e.id)),
      );
      jetties(belt, e.path);
      // The given lines of level 7 have ties across, nobody paid for them. A line
      // the player tied again shows the way its cubes go.
      if (s.levelId === "rewire")
        for (let i = 1; i < e.path.length - 1; i++) {
          const [a, b] = [e.path[i], e.path[i + 1]],
            across = a[1] === b[1];
          if (!e.cost)
            add(
              belt,
              a[0],
              0.19,
              a[1],
              across ? 0.12 : 0.5,
              0.06,
              across ? 0.5 : 0.12,
              white,
            );
          else if (i % 2) arrow(belt, a, b, white, 0.7);
        }
      if (first)
        for (let i = 1; i < e.path.length; i++) {
          const [x, z] = e.path[i - 1],
            [u, v] = e.path[i];
          add(
            belt,
            (x + u) / 2,
            0.19,
            (z + v) / 2,
            u === x ? 0.42 : 0.1,
            0.06,
            v === z ? 0.42 : 0.1,
            white,
          );
        }
      if (half)
        network(
          e.path.slice(0, 1 + Math.ceil(growing.t * (e.path.length - 1))),
          false,
          true,
          true,
          tint,
        );
      deck(
        e,
        (p) => bridges.get(String(p)) === e.id,
        white,
        rising?.id === e.id
          ? 0.3 + 0.7 * Math.sin((rising.t * Math.PI) / 2)
          : 1,
      );
    }
  }
  // What is drawn over the board now, and a change that was just confirmed.
  let shown, flash;
  function rebuild(preview) {
    needsFrame = true;
    shown = preview;
    if (framed !== s.stage) {
      framed = s.stage;
      resize();
    }
    buildings();
    glow.count = 0;
    if (preview?.path?.length) traced = null;
    faded = [preview?.fade ?? []].flat();
    fed =
      !s.level.endless &&
      preview?.exits &&
      node(preview.exits).type === "P" &&
      s.nodes.filter((n) => n.type === "P" && n.active).length > 1 &&
      s.edges.some((e) => e.from === preview.exits)
        ? fedBy(s, preview.exits)
        : null;
    lines();
    // Between two weeks the map shows where the next one brings something.
    if (s.choosing)
      for (const n of s.nodes)
        if (opensNext(s, n) || growsTo(s, n)) {
          add(glow, n.x, 0.03, n.y, 1.9, 0.08, 1.9, amber);
          add(glow, n.x, 0.05, n.y, 1.7, 0.08, 1.7, 0xffffff);
        }
    const near =
      preview &&
      s.nodes.find((n) =>
        preview.path?.length
          ? String([n.x, n.y]) === String(preview.path[0])
          : n.id === preview.exits,
      );
    sockets = "";
    ports = [];
    if (near && near.type !== "C") exits(near, preview.path, preview.fade);
    // Where a line from here may end: every building the rules accept, so neither
    // the hub nor the city looks like the only way. A path is all that is missing.
    if (preview?.ends)
      for (const { id, x, y } of s.nodes)
        if (
          validateCommand(s, {
            type: "BUILD_EDGE",
            from: preview.exits,
            to: id,
            path: [],
          }).reasonKey === "path"
        ) {
          add(glow, x, 0.03, y, 1.9, 0.08, 1.9, amber);
          add(glow, x, 0.05, y, 1.66, 0.08, 1.66, 0xffffff);
        }
    // The other factory of a plan for two lines.
    for (const n of (preview?.also ?? []).map(node))
      if (n !== near)
        exits(
          n,
          String(preview.later?.[0]) === String([n.x, n.y])
            ? preview.later
            : null,
        );
    // What an upgrade would add to this hub, in pale colours on its roof.
    if (preview?.raise) {
      const { x, y } = s.nodes.find((n) => n.id === preview.raise);
      pale = true;
      gantry(at(x, y));
      pale = false;
    }
    const after = preview ?? flash;
    frames(after?.free);
    // The closed cell under the finger, until the line leaves it again.
    if (preview?.bad) {
      const [x, z] = preview.bad;
      add(glow, x, 0.05, z, 1.2, 0.1, 1.2, 0xeb492e);
    }
    if (after?.hub) {
      const [x, z] = after.hub;
      // Around a hub that stands the rim has to be wider to be seen.
      const rim = preview ? 1.6 : 1.9;
      add(glow, x, 0.03, z, rim, 0.08, rim, amber);
      add(glow, x, 0.05, z, rim - 0.14, 0.08, rim - 0.14, 0xffffff);
    }
    if (preview?.hub) {
      // Not built yet: the same shape in pale colours on a marked cell.
      const [x, z] = preview.hub;
      depot(at(x, z), 0x9cf0e2, false, 0xffffff);
      if (preview.entry) network(preview.entry, true);
      if (preview.path) network(preview.path, true);
      if (preview.later) trace(preview.later);
      dots(preview.other);
      sketch(preview.second);
    } else if (preview) {
      sketch(preview.second);
      if (preview.solid && preview.ok) solidLine(preview.path);
      else network(preview.path, true, preview.ok);
      // The other line of two cities that change places.
      if (preview.twin) {
        solidLine(preview.twin);
        arrows(preview.twin);
      }
      if (preview.ok) arrows(preview.path);
      jetties(glow, preview.path);
      if (preview.flow) arrows(preview.flow, true);
      if (preview.later) trace(preview.later);
      for (const [x, z] of preview.split ?? [])
        add(glow, x, 0.04, z, 0.84, 0.08, 0.84, 0xcdb8ff);
      const over = new Set(bridgeCells(s, preview.path).map(String));
      // The standing line that stays below is told apart as a whole.
      for (const e of over.size ? s.edges : [])
        if (e.path.slice(1, -1).some((p) => over.has(String(p))))
          underline(e.path, 0xffffff);
      deck(preview, (p) => over.has(String(p)), preview.ok ? amber : 0xeb492e);
      underline(preview.own);
      // The picked cell: a pin that stands on the line.
      if (preview.via) {
        const [x, z] = preview.via;
        add(glow, x, 0.07, z, 0.94, 0.08, 0.94, navy);
        add(glow, x, 0.8, z, 0.12, 1.1, 0.12, navy);
        add(glow, x, 1.45, z, 0.52, 0.52, 0.52, navy, Math.PI / 4);
        add(glow, x, 1.47, z, 0.36, 0.54, 0.36, 0xffffff, Math.PI / 4);
      }
      // The cell the line keeps off: a flat cross, so it is never taken for the pin.
      if (preview.spare)
        for (const [size, tint] of [
          [0.34, navy],
          [0.18, 0xffffff],
        ])
          for (const turn of [-1, 1])
            add(
              glow,
              preview.spare[0],
              0.2 - size / 4,
              preview.spare[1],
              1.24,
              0.08,
              size,
              tint,
              (turn * Math.PI) / 4,
            );
      dots(preview.other);
      gates(preview.gate, preview.shut);
    } else underline(flash?.own ?? watched?.());
  }
  // The other one of two drafted hubs: paler than the one that is looked at.
  function sketch(second) {
    if (!second) return;
    const [x, z] = second.cell;
    depot(at(x, z), 0xd3dae8, false, 0xffffff);
    if (second.line)
      for (const { path } of [second.line.entry, second.line.exit])
        trace(path, 0x5f7390);
  }
  // The cells of the pass that decide about the later line, in its colour: crossed
  // out while this way takes them, one frame around them while it leaves them free.
  function gates(cells = [], shut) {
    if (!shut) {
      const inside = new Set(cells.map(String));
      for (const [x, z] of cells)
        for (const [dx, dz] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ])
          if (!inside.has([x + dx, z + dz].join()))
            add(
              glow,
              x + 0.46 * dx,
              0.1,
              z + 0.46 * dz,
              dx ? 0.12 : 1,
              0.08,
              dz ? 0.12 : 1,
              0x6b2fd6,
            );
      return;
    }
    for (const [x, z] of cells)
      for (const turn of [-1, 1])
        add(glow, x, 0.11, z, 1.16, 0.08, 0.13, 0x6b2fd6, (turn * Math.PI) / 4);
  }
  // A cell that takes no hub: a hollow red frame with a cross, where a place that
  // can be used is a filled one. It goes with the next picture.
  function cross([x, z]) {
    needsFrame = true;
    for (const d of [-0.62, 0.62]) {
      add(glow, x, 0.12, z + d, 1.4, 0.1, 0.16, 0xeb492e);
      add(glow, x + d, 0.12, z, 0.16, 0.1, 1.4, 0xeb492e);
    }
    for (const [size, tint] of [
      [0.36, 0xffffff],
      [0.2, 0xeb492e],
    ])
      for (const turn of [-1, 1])
        add(
          glow,
          x,
          size === 0.2 ? 0.5 : 0.46,
          z,
          size === 0.2 ? 1.1 : 1.24,
          0.08,
          size,
          tint,
          (turn * Math.PI) / 4,
        );
  }
  // Cells that become empty: a hollow frame, so they differ from the filled ones
  // of the new place without any colour.
  function frames(cells = []) {
    const tint = snow ? 0x007f8c : 0xffffff;
    for (const [x, z] of cells)
      for (const d of [-0.4, 0.4]) {
        add(glow, x, 0.07, z + d, 0.92, 0.08, 0.12, tint);
        add(glow, x + d, 0.07, z, 0.12, 0.08, 0.92, tint);
      }
  }
  // Cells the player asked to keep in sight while nothing else is shown.
  let watched, away;
  // Where the other offered line runs apart, for a finger that wants it.
  function dots(cells = []) {
    for (const [x, z] of cells) {
      add(glow, x, 0.1, z, 0.42, 0.06, 0.42, 0x263952);
      add(glow, x, 0.14, z, 0.26, 0.06, 0.26, 0xffffff);
    }
  }
  function underline(cells = [], tint) {
    for (const [x, z] of cells)
      // Amber would be lost on the sand of level 4.
      add(
        glow,
        x,
        0.05,
        z,
        0.9,
        0.08,
        0.9,
        tint ?? (s.levelId === "tight-network" ? 0xffffff : amber),
      );
  }
  let width,
    height,
    zoom = 1,
    panX = 0,
    panY = 0,
    raised = 0,
    planRight = 0,
    planBottom = 0,
    unit;
  function resize() {
    needsFrame = true;
    width = Math.max(1, canvas.clientWidth);
    height = Math.max(1, canvas.clientHeight);
    // The canvas fills the screen. The board is framed inside the free middle part.
    const { top, height: free } = canvas.parentElement.getBoundingClientRect();
    canvas.parentElement.style.setProperty("--top", top + "px");
    canvas.parentElement.style.setProperty(
      "--bottom",
      height - top - free + "px",
    );
    const planning = planRight || planBottom,
      room = planBottom ? Math.max(1, planBottom - top) : free,
      span = planRight || width,
      shift = top + room / 2 - height / 2 - raised;
    // The endless map starts close and opens up week by week.
    const shown = s.level.endless
      ? Math.min(size, 2 * reachOf(s.stage + 1) + 3)
      : size;
    unit =
      Math.min(span / (shown * 1.49), room / (shown * 1.2 + 1)) *
      (planning ? 1 : zoom);
    const w = width / unit / 2,
      h = height / unit / 2;
    panX = Math.max(-width * 0.38, Math.min(width * 0.38, panX));
    panY = Math.max(-free * 0.38, Math.min(free * 0.38, panY));
    const x = planning ? (span - width) / 2 : panX,
      y = planning ? 0 : panY;
    camera.left = -w - x / unit;
    camera.right = w - x / unit;
    camera.top = h + (y + shift) / unit;
    camera.bottom = -h + (y + shift) / unit;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    if (
      canvas.width !== Math.floor(width * renderer.getPixelRatio()) ||
      canvas.height !== Math.floor(height * renderer.getPixelRatio())
    )
      renderer.setSize(width, height, false);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  observer.observe(canvas.parentElement);
  resize();
  const ray = new Raycaster(),
    plane = new Plane(new Vector3(0, 1, 0), 0),
    point = new Vector3();
  function project(x, z, y = 0) {
    point.set(x, y, z).project(camera);
    return [((point.x + 1) * width) / 2, ((1 - point.y) * height) / 2];
  }
  function pick(x, y) {
    ray.setFromCamera(
      { x: (x * 2) / width - 1, y: 1 - (y * 2) / height },
      camera,
    );
    ray.ray.intersectPlane(plane, point);
    return [Math.round(point.x), Math.round(point.z)];
  }
  // Face the camera. The shared cargo clock stops on pause and reduced motion.
  const rotor = mill ? batch(1, 5) : null;
  function draw(time, dt, reduce) {
    if (flash && (flash.left -= dt) <= 0) {
      flash = null;
      rebuild(shown);
    }
    if (!fx.frame(dt, reduce) && !needsFrame && !s.speed && !growing && !rising)
      return;
    needsFrame = false;
    if (growing) {
      growing.t += dt / 800;
      if (reduce || growing.t >= 1 || !s.edges.some((e) => e.id === growing.id))
        growing = null;
      lines();
    }
    if (rising) {
      rising.t += dt / 500;
      if (reduce || rising.t >= 1) rising = null;
      lines();
    }
    if (rotor) {
      rotor.count = 0;
      const x = lx + 0.5,
        z = lz + 0.5;
      add(rotor, x, 1.6, z, 0.28, 0.28, 0.28, navy);
      for (let i = 0; i < 4; i++) {
        const a = time * 0.0012 + Math.PI / 4 + (i * Math.PI) / 2;
        const offset = 0.43 * Math.cos(a);
        add(
          rotor,
          x + offset,
          1.6 + 0.61 * Math.sin(a),
          z - offset,
          1.06,
          0.24,
          0.09,
          white,
          Math.PI / 4,
          a,
        );
      }
    }
    if (seen !== looks()) buildings();
    cargo.count = 0;
    goods(time, reduce);
    orders();
    for (const e of s.edges) {
      const mine = traced?.has(e.id);
      // Standing cubes and an empty line only tell the direction.
      if (mine && !reduce && (!s.speed || !e.flow))
        for (let i = 1; i < e.path.length - 1; i += 2)
          arrow(cargo, e.path[i], e.path[i + 1], white, 0.75);
      if (!e.flow || faded.includes(e.id)) continue;
      const length = e.path.length - 1,
        // The second lane stays empty until more is really carried.
        lanes = !e.wide ? [0] : 2 * e.flow > e.cap ? [-1, 1] : [1],
        count = Math.min(4, Math.ceil(length / 1.4)),
        w = (e.wide ? 0.27 : 0.34) * (mine ? 1.3 : traced ? 0.7 : 1),
        place = (t) => {
          const i = Math.min(length - 1, Math.floor(Math.max(0, t))),
            [a, b] = [e.path[i], e.path[i + 1]];
          return [0, 1].map((k) => a[k] + (b[k] - a[k]) * (t - i));
        };
      for (let j = 0; j < count; j++)
        for (const lane of lanes) {
          const t =
            (time * 0.003 + ((j + (lane < 0 ? 0.5 : 0)) * length) / count) %
            length;
          if (under(e, t)) continue;
          let [x, z] = place(t);
          // Without movement a small arrow says which way the cubes go.
          if (reduce && lane >= 0) {
            const i = Math.min(length - 1, Math.floor(t) + 1);
            arrow(cargo, e.path[i], e.path[i + 1], white, 0.6);
          }
          if (lane) {
            // Beside the middle, and round a corner without a jump.
            const [a, b] = [place(t - 0.25), place(t + 0.25)];
            x -= lane * 0.4 * (b[1] - a[1]);
            z += lane * 0.4 * (b[0] - a[0]);
          }
          add(
            cargo,
            x,
            0.38 + rise(e, t),
            z,
            w,
            w,
            w,
            s.level.endless ? tones[kindOfEdge(e)].cube : 0xffbb00,
          );
        }
    }
    if (growing) {
      // The builder at the end of the finished part.
      const { path } = s.edges.find((e) => e.id === growing.id) ?? {},
        [x, z] = path[Math.ceil(growing.t * (path.length - 1))];
      add(cargo, x, 0.42, z, 0.95, 0.42, 0.95, 0xffc321);
    }
    renderer.render(scene, camera);
  }
  rebuild();
  // The board takes the colours of a season, step by step or at once.
  const mix = color.clone();
  let turning = 0;
  function season(stage, now) {
    const to = seasons[stage],
      from = seasons[Math.max(0, stage - 1)],
      paint = (t) => {
        const between = (a, b) => color.set(a).lerp(mix.set(b), t);
        for (const [i, kind, odd] of tiles)
          land.setColorAt(
            i,
            kind === "pass"
              ? color.set(odd ? 0xf6dca4 : 0xeccf8f)
              : kind === "patch"
                ? between(from.patch, to.patch)
                : between(from[kind][odd], to[kind][odd]),
          );
        for (const [i, k] of leaves)
          crown.setColorAt(i, between(from.trees[k], to.trees[k]));
        land.instanceColor.needsUpdate = crown.instanceColor.needsUpdate = true;
        needsFrame = true;
      };
    clearInterval(turning);
    document.body.style.setProperty("--sky", to.sky);
    if (now || document.body.classList.contains("reduced")) return paint(1);
    let t = 0;
    turning = setInterval(() => {
      paint((t = Math.min(1, t + 0.07)));
      if (t === 1) clearInterval(turning);
    }, 60);
    for (let i = 0; i < 3; i++)
      fx.play("sail" + i, undefined, undefined, 180 * i);
  }
  if (seasons) season(s.stage + Number(!!s.notice), true);
  return {
    season,
    pick,
    project,
    grew,
    top: (n) => tops.get(n.id) ?? 0,
    // What stands above a roof now, so the name goes higher.
    above: (n) => (nests(n) || ready(n) ? 0.95 : 0),
    scale: () => unit,
    draw,
    rebuild,
    loop: (f) => renderer.setAnimationLoop(f),
    ports: () => ports ?? [],
    stats: () => ({
      ...renderer.info.render,
      ...fx.stats(),
      exits: sockets,
      traced: traced?.size ?? 0,
    }),
    tap: (p, n, loc, edge) => fx.tap(p, n, loc, edge, unit),
    play: fx.play,
    trace(ids) {
      if (!ids && !traced) return;
      traced = ids ? new Set(ids) : null;
      rebuild(ids ? null : shown);
    },
    watch: (cells) => (watched = cells),
    // The hub that is being moved is pale until it stands again.
    away(id) {
      away = id;
      rebuild();
    },
    // The same marks as in the preview stay for a moment after confirming.
    flash: (change) => (flash = change && { ...change, left: 2200 }),
    reset() {
      growing = rising = null;
      fx.reset();
    },
    // Shows the second lane being laid along this line.
    widen(id) {
      growing = { id, t: 0 };
    },
    raise(id) {
      rising = { id, t: 0 };
    },
    move(dx, dy, scale = 1) {
      panX += dx;
      panY += dy;
      zoom = Math.min(2.2, Math.max(0.8, zoom * scale));
      resize();
    },
    // Fit a multi-step plan without changing the player's zoom or pan.
    framePlan(right = 0, bottom = 0) {
      if (planRight === right && planBottom === bottom) return false;
      planRight = right;
      planBottom = bottom;
      resize();
      return true;
    },
    // Moves the board up for a panel below it, apart from the player's own view.
    cross,
    lift(px) {
      raised = px;
      resize();
    },
    // Brings a place to the middle of the board and keeps the player's zoom.
    show([x, z]) {
      const [u, v] = project(x, z),
        box = canvas.parentElement.getBoundingClientRect();
      panX += width / 2 - u;
      panY += box.top + box.height / 2 - v;
      resize();
    },
    // The player's own zoom and place, to come back to after a look elsewhere.
    place: () => ({ zoom, panX, panY }),
    back(to) {
      ({ zoom, panX, panY } = to);
      resize();
    },
    fit() {
      zoom = 1;
      panX = panY = 0;
      resize();
    },
    dispose() {
      observer.disconnect();
      renderer.setAnimationLoop(null);
      clearInterval(turning);
      for (const m of batches) m.dispose();
    },
  };
}
