import {
  createCity,
  navy,
  white,
  amber,
  brick,
  glass,
  lamp,
} from "./cities.js";
import { createFeedback } from "./feedback.js";
import {
  DodecahedronGeometry,
  Float32BufferAttribute,
  ReplaceStencilOp,
  RingGeometry,
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  MeshStandardMaterial,
  IncrementStencilOp,
  EqualStencilFunc,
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
  hubsLeft,
  kindOf,
  nights,
  opensAt,
  opensNext,
  rateOf,
  passed,
  sails,
  sources,
  validateCommand,
  node as nodeOf,
} from "./game.js";
import { partOf } from "./levels.js";
import { rules } from "./config.js";
import { reachOf } from "./endless.js";
import { ashore, boats, harbour, surface } from "./ferry.js";
import { createWater } from "./water.js";
import { createTraffic, ease, exitTable, shutter } from "./parcels.js";
import { fedBy, growsTo, narrows, shifting, upstream } from "./guide.js";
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
// Every side of a roof has its own light.
function flatSided(shape) {
  const flat = shape.toNonIndexed();
  flat.computeVertexNormals();
  return flat;
}
// What every map is drawn with. It outlives a change of level, so the next map
// needs no new shaders and the last picture stays until the new one is drawn.
export function createPainter(canvas) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    stencil: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  return {
    canvas,
    renderer,
    solid: new MeshStandardMaterial({ roughness: 0.78 }),
    flat: new MeshBasicMaterial(),
    // What stands on the board once more, pressed flat along the light. Every spot is
    // darkened once, however many boxes lie over it, and only where there is ground.
    dim: new MeshBasicMaterial({
      color: navy,
      transparent: true,
      depthWrite: false,
      stencilWrite: true,
      stencilFunc: EqualStencilFunc,
      stencilRef: 1,
      stencilZPass: IncrementStencilOp,
    }),
    ground: new MeshStandardMaterial({
      roughness: 0.78,
      stencilWrite: true,
      stencilRef: 1,
      stencilZPass: ReplaceStencilOp,
    }),
    shapes: [
      visibleSides(new RoundedBoxGeometry(1, 1, 1, 1, 0.105)),
      new BoxGeometry(),
      new CylinderGeometry(0.5, 0.5, 1, 12),
      new CylinderGeometry(0.055, 0.5, 1, 9),
      new DodecahedronGeometry(0.5),
      new RingGeometry(0.423, 0.5, 32).rotateX(-Math.PI / 2),
      visibleSides(new BoxGeometry().toNonIndexed()),
      // A gable roof, a hip roof and a dome, each one cell wide and high.
      flatSided(
        new CylinderGeometry(0.577, 0.577, 1, 3)
          .rotateX(-Math.PI / 2)
          .scale(1, 1.155, 1)
          .translate(0, -0.167, 0),
      ),
      flatSided(new CylinderGeometry(0, 0.707, 1, 4).rotateY(Math.PI / 4)),
      new DodecahedronGeometry(0.5, 1),
    ],
  };
}
export function createView(
  { canvas, renderer, solid, flat, dim, ground, shapes },
  s,
  onTap,
) {
  const scene = new Scene(),
    camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const size = s.level.size,
    mid = (size - 1) / 2;
  camera.position.set(mid + 15, 25, mid + 15);
  camera.lookAt(mid, 0, mid);
  const sun = new DirectionalLight(0xfff2d4, 2.6);
  sun.position.set(-4, 9, 5);
  const dome = new HemisphereLight(0xfffaff, 0xb5c6fb, 1.75);
  scene.add(sun, dome);
  const dusk = nights.includes(s.level.id);
  let shadeAt;
  function lighting(dt, reduce) {
    const night = s.stage ? 1 : 0.62,
      target = 1 - (s.level.stages[s.stage].light ?? 1 - night);
    if (shadeAt === target) return false;
    const step = dt / 1150;
    shadeAt =
      reduce || shadeAt == null
        ? target
        : shadeAt +
          Math.sign(target - shadeAt) *
            Math.min(step, Math.abs(target - shadeAt));
    sun.color.set(0xfff2d4).lerp(color.set(0x93b6ff), shadeAt);
    dome.color.set(0xfffaff).lerp(color.set(0x9db0dc), shadeAt);
    dome.groundColor.set(0xb5c6fb).lerp(color.set(0x5a5f8f), shadeAt);
    pools.material.opacity = shadeAt * 0.34;
    sun.intensity = 2.6 - shadeAt * 1.5;
    dome.intensity = 1.75 - shadeAt * 0.45;
    dim.opacity = 0.24 - shadeAt * 0.08;
    document.body.style.setProperty("--dusk", String(shadeAt));
    document.body.classList.toggle("after-dark", shadeAt > 0.42);
    return true;
  }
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
    color.set(tint);
    if (
      dusk &&
      (tint === lamp ||
        tint === 0xffe950 ||
        tint === 0xffe27a ||
        tint === 0xffbb00)
    ) {
      color.r *= 2.7;
      color.g *= 1.95;
    }
    mesh.setColorAt(mesh.count++, color);
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
  }
  // Room for the scenery and for everything that stands on the closed cells.
  const closedCells = s.level.obstacles.length,
    land = batch(0, 1100 + 2 * closedCells, ground),
    // Plain tiles without a gap, so the ground stays behind what is built on it. Water
    // takes a few more of them for its depth and its banks.
    floor = batch(
      6,
      size * size + 9 * (closedCells + (s.level.ferry?.cells.length ?? 0) + 8),
      ground,
    ),
    detail = batch(6, 1200 + closedCells),
    round = batch(2, 400),
    pine = batch(3, 280 + 2 * closedCells),
    crown = batch(4, 240 + 2 * closedCells);
  // The shadow of a batch uses its places, so it follows every movement by itself.
  dim.opacity = 0.24;
  function cast(mesh) {
    const flatOne = new InstancedMesh(mesh.geometry, dim, 1);
    flatOne.instanceMatrix = mesh.instanceMatrix;
    Object.defineProperty(flatOne, "count", { get: () => mesh.count });
    flatOne.frustumCulled = flatOne.matrixAutoUpdate = false;
    flatOne.matrix.set(1, 0.4, 0, 0, 0, 0, 0, 0.066, 0, -0.5, 1, 0, 0, 0, 0, 1);
    scene.add(flatOne);
  }
  for (const mesh of [round, pine, crown]) cast(mesh);
  const mint = 0x19ceb4;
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
  const palette = landscapes[region || s.level.id] ??
      s.level.land ?? [0xa2dc5a, 0x94d34d, 0xc9ee7b, 0x75ae45, "#7adcea"],
    [light, dark, accent, shadowTint, sky, landmark] = palette,
    water = createWater(s, {
      add,
      floor,
      crown,
      glints: batch(6, 120, flat),
      tones: palette,
      dusk,
    });
  document.body.style.setProperty("--sky", sky);
  document.body.classList.toggle("shift", dusk);
  document.body.classList.remove("after-dark");
  document.body.style.removeProperty("--dusk");
  const snow = landmark === "snow",
    coast = landmark === "beacon";
  const [rim, base] = snow
    ? [0x95c6de, 0x467aa4]
    : coast
      ? [0x30c7df, 0x127cb8]
      : [0x25b798, 0x276680];
  // Under water the ground goes deeper, or it would close the lake again.
  const bed = water.lake.length ? 0.2 : 0;
  add(land, mid, -0.54 - bed, mid, size - 0.04, 0.66, size - 0.04, base);
  add(land, mid, -0.35 - bed, mid, size - 0.03, 0.47, size - 0.03, rim);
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
    (s.level.land
      ? [coast ? [sea, all, 1.8] : [[0x7fbf45, 0xe6c65c, 0x4f9a4c], all]]
      : []);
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
          // Where the water of the map meets the sea there is no beach between them.
          const mouth =
            tints === sea &&
            water.wet(
              side % 2 ? i : side ? size - 1 : 0,
              side % 2 ? (side < 2 ? 0 : size - 1) : i,
            );
          add(
            coast && !cliff ? floor : land,
            x,
            -0.4 - drop * layer,
            z,
            w,
            0.12 + drop * 1.5,
            d,
            mouth && !layer ? sea[1] : tint,
          );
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
  const sand = new Set(narrows(s).map(String)),
    closed = new Set(s.level.obstacles.map(String));
  // A gap between closed cells is where the lines of a level compete for the way.
  if (s.level.land)
    for (let x = 1; x < size - 1; x++)
      for (let z = 1; z < size - 1; z++)
        if (
          !closed.has([x, z].join()) &&
          [
            [1, 0],
            [0, 1],
          ].some(
            ([u, v]) =>
              closed.has([x - u, z - v].join()) &&
              closed.has([x + u, z + v].join()),
          )
        )
          sand.add([x, z].join());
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
          floor.count,
          sand.has(x + "," + z)
            ? "pass"
            : tint === accent
              ? "patch"
              : z < 7
                ? "inland"
                : "coast",
          (x + z) % 2,
        ]);
      if (water.wet(x, z)) water.cell(x, z);
      else add(floor, x, -0.16, z, 1, 0.32, 1, tint);
      if (random() < 0.32) {
        for (let j = 0; j < 3; j++) {
          const [u, v] = [x - 0.33 + j * 0.09, z + 0.24 + random() * 0.1];
          if (!water.wet(x, z))
            add(detail, u, 0.006, v, 0.065, 0.01, 0.065, accent);
        }
      }
    }
  fx.end();
  // Trees and rocks stand on the ledge, leaving the entire routing grid free.
  // On the near edges they keep away from buildings, which they would hide.
  // Nothing grows where the water runs out.
  const brim = (v) => Math.min(size - 1, Math.max(0, Math.round(v))),
    open = (x, z) =>
      !water.wet(brim(x), brim(z)) &&
      ((x < size - 1 && z < size - 1) ||
        s.nodes.every((n) => Math.hypot(n.x - x, n.y - z) >= 2.1));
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
  // Small overlapping pools of lamplight share one draw call on night maps.
  const pools = dusk
      ? batch(
          2,
          3 * rocks.length + 5 * s.level.nodes.length + 16,
          new MeshBasicMaterial({
            transparent: true,
            depthWrite: false,
            opacity: 0,
          }),
        )
      : null,
    // The same light along a line.
    beams = pools && batch(6, 160, pools.material);
  for (const [i, [x, z]] of rocks.entries()) {
    if (landmark === "lamps") {
      fx.group("rock" + i, "tree", x, z, 1.2);
      add(detail, x, 0.5, z, 0.09, 1.1, 0.09, navy);
      add(round, x, 1.12, z, 0.36, 0.3, 0.36, 0xffe950);
      if (pools) {
        add(detail, x, 1.08, z, 0.4, 0.25, 0.4, lamp);
        for (const w of [0.65, 1.04, 1.55])
          add(pools, x, 0.105, z, w, 0.01, w, 0xffc752);
      }
      add(pine, x, 1.36, z, 0.46, 0.2, 0.46, navy);
      fx.end();
      continue;
    }
    fx.group("rock" + i, "rock", x, z, 0.43);
    add(crown, x, 0.1, z, 0.67, 0.62, 0.61, 0xa6a694, 0.35);
    add(crown, x + 0.2, 0.12, z + 0.24, 0.37, 0.36, 0.36, 0xe2dbc0);
    fx.end();
  }
  if (s.level.ferry) harbour(s, add, { detail, round });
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
    // Keep the shoreline inside the same blocked cells as the route finder.
    if (s.levelId === "rewire") {
      const length = s.level.obstacles.length;
      const bank = i === 0 || i === length - 1;
      fx.group("block" + i, "rock", x, z, 0.18);
      if (!bank) {
        // The islands of the sea of Marmara, low enough to see the cells behind.
        add(round, x, -0.1, z, 0.8, 0.18, 0.56, 0xf8d79a);
        add(crown, x - 0.13, 0.08, z, 0.42, 0.36, 0.36, 0x5ba563);
        add(crown, x + 0.19, 0.04, z + 0.03, 0.3, 0.24, 0.28, 0x7cbf6b);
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
    if (i < s.level.water) {
      fx.group("block" + i, "rock", x, z, 0.18);
      if (i % 14 === 7 && !s.level.ferry) {
        const y = surface + 0.05;
        add(detail, x, y, z, 0.66, 0.16, 0.28, i % 4 ? 0xe44332 : 0xffb234);
        add(detail, x, y + 0.09, z, 0.74, 0.05, 0.34, white);
        add(pine, x, y + 0.41, z, 0.5, 0.58, 0.1, white);
      }
      fx.end();
      continue;
    }
    if (s.levelId === "far-point" && z > 6 && z < 10) {
      // The lake fills exactly its nine blocked cells, so its shore is the edge of
      // the first free one. A boat and reeds, and nothing a line could stand on.
      fx.group("block" + i, "rock", x, z, 0.18);
      if (x === 8 && z === 8) {
        const y = surface + 0.06;
        add(detail, x, y, z, 0.7, 0.16, 0.28, 0xe44332);
        add(detail, x, y + 0.09, z, 0.78, 0.05, 0.34, white);
        add(detail, x, y + 0.43, z, 0.05, 0.7, 0.05, 0x975026);
        add(pine, x + 0.05, y + 0.45, z, 0.5, 0.56, 0.1, white);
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
            surface + 0.05,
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
            surface + 0.2,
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
    if (s.levelId === "far-point" || s.level.peaks) {
      // The high ridge stays behind the pass. Low foothills keep both exits visible.
      // A range rises towards its back row, so its front never hides a free cell.
      const icy = s.level.peaks === "snow",
        near = (u, v) => closed.has(x + u + "," + (z + v)),
        front = near(1, 0) || near(0, 1),
        lone = !front && !near(-1, 0) && !near(0, -1),
        height =
          (s.level.peaks
            ? lone
              ? 0.5
              : near(0, 1) || (near(1, 0) && near(1, 1))
                ? 1.24
                : 0.74
            : z < 7
              ? 1.18
              : 0.5) +
          ((i * 7) % 4) * 0.14;
      fx.group("block" + i, "rock", x, z, height);
      add(crown, x, 0.19, z, 1.14, 0.68, 1.1, icy ? 0x5d7f68 : 0x827a77, i);
      add(
        pine,
        x,
        height / 2,
        z,
        1.07,
        height,
        1.08,
        icy ? (i % 2 ? 0x76879b : 0x8a9aab) : i % 2 ? 0xa38878 : 0xb89b82,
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
  const lamps = pools?.count;
  const blocks = batch(0, 1200),
    parts = batch(6, 3000),
    gables = batch(7, 200),
    hips = batch(8, 200),
    domes = batch(9, 120),
    drums = batch(2, 60),
    belt = batch(6, 2400),
    cargo = batch(0, 2048),
    glow = batch(1, 700, flat);
  // After dark a lit window shines by itself.
  const lights = batch(6, 1200, flat),
    house = [blocks, parts, lights, gables, hips, domes, drums];
  for (const mesh of [blocks, gables, hips, domes, drums, cargo]) cast(mesh);
  // The cells come out while a line or a building is being placed.
  const grid = batch(
    6,
    2 * size + 2,
    new MeshBasicMaterial({
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    }),
  );
  for (let i = 0; i <= size; i++) {
    add(grid, i - 0.5, 0, mid, 0.05, 0.03, size, white);
    add(grid, mid, 0, i - 0.5, size, 0.03, 0.05, white);
  }
  const city = createCity(s, lit);
  // Lights are on while cubes arrive or are left in store.
  // One short turn does not put them out, only a line that really brings nothing.
  const litAt = new Map();
  function lit(n) {
    if (n.stock > 0 || s.edges.some((e) => e.to === n.id && e.flow > 0)) {
      litAt.set(n.id, s.tick);
      return true;
    }
    const since = s.tick - litAt.get(n.id);
    return since >= 0 && since < 4 && s.edges.some((e) => e.to === n.id);
  }
  // After dark the windows of a factory are lit while it makes something.
  const atWork = (n) => dusk && shadeAt > 0.42 && n.rate > 0 && n.stock < n.cap;
  // And a building that has no part in the traffic goes dark as a whole.
  const asleep = (n) =>
    dusk &&
    shadeAt > 0.42 &&
    n.active &&
    (n.type === "C"
      ? !lit(n)
      : !s.edges.some((e) => e.from === n.id) ||
        (n.type === "H" && hubState(n) === "closed"));
  // The lines that carry something glow on the ground, so the way of the packages is
  // clear without any name or panel. The first cell in front of a door is the brightest.
  const glowing = (e) => dusk && shadeAt > 0.42 && (e.flow > 0 || !!e.shipment);
  function routeLights() {
    beams.count = 0;
    for (const e of s.edges.filter(glowing)) {
      const turns = e.path.filter((_, i) => {
        const [a, b] = [e.path[i - 1], e.path[i + 1]];
        return !a || !b || (a[0] !== b[0] && a[1] !== b[1]);
      });
      for (let i = 1; i < turns.length; i++) {
        const [[x, z], [u, v]] = [turns[i - 1], turns[i]];
        for (const w of [0.78, 1.05])
          add(
            beams,
            (x + u) / 2,
            0.1,
            (z + v) / 2,
            Math.abs(u - x) + w,
            0.01,
            Math.abs(v - z) + w,
            0xffc752,
          );
      }
      const [x, z] = e.path[1];
      for (const w of [0.9, 1.35])
        add(pools, x, 0.105, z, w, 0.01, w, 0xffe08a);
    }
  }
  // Everything a building shows that a tick can change.
  const looks = () =>
    s.nodes
      .map((n) =>
        n.type === "H"
          ? hubState(n)
          : (n.demand || n.rate) +
            ":" +
            Number(n.demand > 0 ? lit(n) : atWork(n)) +
            Number(asleep(n)),
      )
      .join("") +
    s.edges.map((e) => Number(glowing(e))) +
    Number(!!s.gate) +
    (s.level.passes ?? []).map((m) => Number(crossed(m)));
  // Whether a line runs through this narrow way.
  const crossed = (mouths) =>
    s.edges.some((e) => e.path.some((p) => String(p) === String(mouths[0])));
  // A stone arch at both mouths of the mountain gate. Shut it has a barrier and dark
  // lamps. Paid for, the barriers stand upright and the lamps are lit.
  function portal({ cells }) {
    const [[x, a]] = cells,
      b = cells.at(-1)[1],
      open = !!s.gate,
      stone = 0xd9cdb8;
    fx.group("gate", "rock", x, (a + b) / 2, 1.5);
    for (const [z, out] of [
      [a - 0.42, -1],
      [b + 0.42, 1],
    ]) {
      for (const side of [-1, 1]) {
        add(blocks, x + side * 0.5, 0.72, z, 0.26, 1.44, 0.36, stone);
        add(blocks, x + side * 0.5, 0.14, z, 0.36, 0.28, 0.46, 0xa79a86);
        add(
          parts,
          x + side * 0.5,
          0.98,
          z + out * 0.2,
          0.17,
          0.26,
          0.1,
          open ? lamp : 0x55606b,
        );
      }
      add(blocks, x, 1.52, z, 1.32, 0.28, 0.42, stone);
      add(blocks, x, 1.72, z, 1.44, 0.14, 0.52, 0xd9573a);
      add(blocks, x, 1.86, z, 0.96, 0.14, 0.36, 0xd9573a);
      if (open)
        for (let k = 0; k < 4; k++)
          add(
            parts,
            x - 0.33,
            0.36 + 0.19 * k,
            z + out * 0.1,
            0.08,
            0.19,
            0.08,
            k % 2 ? white : 0xe0442c,
          );
      else {
        for (let k = 0; k < 5; k++)
          add(
            parts,
            x - 0.32 + 0.16 * k,
            0.46,
            z + out * 0.12,
            0.16,
            0.13,
            0.08,
            k % 2 ? white : 0xe0442c,
          );
        add(parts, x, 0.52, z - out * 0.06, 0.74, 0.96, 0.05, 0x3c4650);
      }
    }
  }
  // Two posts at both mouths of a narrow way. Their lamps are lit while a line uses it.
  function posts(mouths) {
    const on = crossed(mouths);
    for (const [k, [x, z]] of mouths.entries())
      for (const side of [-0.5, 0.5]) {
        const at = x + (k ? 0.4 : -0.4);
        fx.group("pass" + x + "," + z, "rock", at, z, 0.9);
        add(blocks, at, 0.38, z + side, 0.2, 0.76, 0.2, 0xd9cdb8);
        add(blocks, at, 0.8, z + side, 0.32, 0.12, 0.32, 0xd9573a);
        add(parts, at, 0.94, z + side, 0.17, 0.18, 0.17, on ? lamp : 0x55606b);
        fx.end();
      }
  }
  // How many halls stand on the roof of a common factory, by what it can make.
  const halls = (rate) => [3, 5, 9].filter((least) => rate >= least).length;
  // Every region builds in its own way. The walls stay amber and the chimneys and the
  // silo keep their places, so a factory is one anywhere.
  const style = s.level.endless ? 0 : partOf(s.levelId);
  const roofs = [
    // A saw-tooth roof with a row of glass on every step.
    ({ gable, side }, roof, panes) => {
      for (const dx of [-0.36, 0, 0.36]) {
        gable(0.86, 0.37, 0.28, 1.12, roof, dx, 0);
        side(0.82, 0.14, 0.1, 0.03, panes, dx, 0.565);
      }
    },
    // A barn: one steep roof, its loft full of hay, and beams over the white front.
    ({ box, gable, side }, roof, panes) => {
      box(0.8, 0.92, 0.2, 1.04, 0xe2793a);
      gable(1.14, 1.06, 0.52, 1.16, roof, 0, 0);
      gable(1.12, 0.84, 0.42, 1.18, white, 0, 0);
      side(1.02, 0.22, 0.2, 0.05, panes, 0, 0.58);
    },
    // A hall at the quay under a round roof, with a crane that reaches over it.
    ({ box, hip, side }, roof, panes) => {
      box(0.82, 0.96, 0.24, 1.02, white);
      hip(1.1, 1.14, 0.36, 1.18, roof, 0, 0);
      side(0.82, 0.6, 0.14, 0.04, panes, 0, 0.52);
      side(0.82, 0.04, 0.14, 0.6, panes, 0.49, 0);
      box(1.3, 0.1, 1.3, 0.1, navy, 0.3, -0.44);
      box(1.9, 0.12, 0.1, 1.15, amber, 0.3, -0.02);
      box(1.68, 0.04, 0.4, 0.04, navy, 0.3, 0.42);
    },
    // Steel and glass on two floors.
    ({ box, side }, roof, panes) => {
      box(0.76, 1.14, 0.1, 1.14, 0x46618a);
      box(1, 0.86, 0.42, 0.72, 0xe9eef5, 0.1, -0.18);
      box(1.24, 0.94, 0.09, 0.8, roof, 0.1, -0.18);
      side(1.02, 0.72, 0.2, 0.03, panes, 0.1, 0.19);
      side(1.02, 0.03, 0.2, 0.58, panes, 0.54, -0.18);
      for (const dx of [-0.34, -0.04])
        box(0.83, 0.2, 0.07, 0.24, panes, dx, 0.4);
    },
  ];
  function factory(cell, tone, rate, panes = glass) {
    const { box, side, drum } = cell,
      roof = tone?.roof ?? [0xffc321, 0xf7b52c, 0x2f86d0, 0xffc321][style],
      open = halls(rate),
      // The steel hall is a floor higher, and so is what opens on it.
      up = style > 2 ? 0.29 : 0;
    box(0.5, 1.09, 0.44, 1.09, tone?.wall ?? amber);
    roofs[style](cell, roof, panes);
    for (const [dz, h] of [
      [-0.3, 0.98],
      [0.12, 0.72],
    ]) {
      drum(0.86 + h / 2, 0.27, h, 0.27, up ? 0xe9eef5 : brick, -0.4, dz);
      drum(0.72 + h, 0.33, 0.12, 0.33, white, -0.4, dz);
      drum(0.88 + h, 0.2, 0.04, 0.2, navy, -0.4, dz);
    }
    // Production has halls, the store has the silo beside them.
    for (const [floor, dx, dz, w, d] of [
      [0.98, 0.2, -0.32, 0.64, 0.42],
      [0.98, -0.13, 0.36, 0.5, 0.36],
      [1.42, 0.2, -0.32, 0.5, 0.34],
    ].slice(0, open)) {
      const y = floor + up;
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
  // A long low hall under a red roof, with its packages in the open on a ramp. goods()
  // fills the ramp.
  function storehouse({ box, side, ridge }) {
    box(0.46, 1.09, 0.34, 0.62, 0xf6d2a2, 0, -0.22);
    ridge(0.85, 1.2, 0.44, 0.76, 0xe5552f, 0, -0.22);
    box(1.04, 0.5, 0.09, 0.14, white, 0, -0.22);
    for (const dx of [-0.3, 0, 0.3]) side(0.45, 0.2, 0.26, 0.03, navy, dx, 0.1);
    box(0.34, 1.09, 0.1, 0.44, 0x8796a8, 0, 0.33);
  }
  // A terminal is a covered platform along the front of its city.
  function platform({ box }) {
    box(0.3, 1.3, 0.14, 0.36, navy, 0, 0.66);
    for (const dx of [-0.54, 0, 0.54])
      box(0.56, 0.09, 0.5, 0.09, white, dx, 0.78);
    box(0.84, 1.36, 0.11, 0.42, 0xff7a3c, 0, 0.66);
    box(0.91, 1.36, 0.05, 0.1, white, 0, 0.66);
  }
  // The research centre: a bright hall, a violet roof, its mast and a lit board.
  // What it studies stands on its roof: two arrows part for the shortage, a stack of
  // packages for the next wave.
  function lab({ box, side, drum, ball }, n) {
    box(0.5, 1.06, 0.46, 1.06, 0xe9eef5);
    box(0.78, 1.16, 0.12, 1.16, 0x6b2fd6);
    drum(0.94, 0.66, 0.22, 0.66, glass, -0.2, -0.2);
    ball(1.05, 0.62, 0.66, 0.62, 0xb48cff, -0.2, -0.2);
    if (n?.mode === "wave")
      for (const [dx, y] of [
        [-0.34, 0.95],
        [-0.1, 0.95],
        [-0.22, 1.16],
      ])
        box(y, 0.21, 0.2, 0.21, 0xffbb00, dx, 0.34);
    else
      for (const sign of [-1, 1])
        for (const turn of [-1, 1])
          box(
            0.88,
            0.26,
            0.07,
            0.09,
            sign < 0 ? mint : 0xff7a3c,
            -0.22 + sign * 0.16,
            0.34 + turn * 0.07,
            0,
            (sign * turn * Math.PI) / 4,
          );
    box(1.5, 0.08, 1.4, 0.08, navy, 0.36, 0.3);
    for (const [y, w] of [
      [1.75, 0.5],
      [2.05, 0.34],
    ])
      box(y, w, 0.07, 0.07, white, 0.36, 0.3);
    box(2.25, 0.2, 0.2, 0.2, 0xff7a3c, 0.36, 0.3);
    side(0.52, 0.74, 0.24, 0.04, lamp, 0, 0.54);
  }
  // What a hub was given: racks above the store, or an open bay at every way out.
  function fitting({ box, side }, n) {
    if (n.part === "rack") {
      for (const dx of [-0.46, 0.46])
        for (const dz of [-0.46, 0.46])
          box(1.55, 0.1, 1.5, 0.1, 0x2d5fd0, dx, dz);
      for (const y of [1.62, 2.26]) box(y, 1.06, 0.09, 1.06, 0x5f93ff);
    } else if (n.part)
      for (const { from, path } of s.edges) {
        if (from !== n.id) continue;
        const dx = path[1][0] - n.x,
          dz = path[1][1] - n.y;
        side(
          0.3,
          dx ? 0.36 : 0.8,
          0.12,
          dx ? 0.8 : 0.36,
          amber,
          dx * 0.72,
          dz * 0.72,
        );
        for (const q of [-0.42, 0.42])
          side(
            0.62,
            dx ? 0.3 : 0.1,
            0.62,
            dx ? 0.1 : 0.3,
            navy,
            dx * 0.72 + (dx ? 0 : q),
            dz * 0.72 + (dx ? q : 0),
          );
        side(
          0.98,
          dx ? 0.44 : 1.02,
          0.14,
          dx ? 1.02 : 0.44,
          0xff7a3c,
          dx * 0.74,
          dz * 0.74,
        );
      }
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
  // Buildings reach a little over their own cell, so they are read from afar, and
  // never as far as the line in the next one. A city grows with what it asks for.
  // What it has built stays when a quieter stage asks for less.
  const BIG = 1.22,
    grown = (n) =>
      s.level.endless
        ? n.demand
        : Math.max(
            n.demand,
            ...s.level.stages
              .slice(0, s.stage)
              .map((a) => a.demand?.[n.id] ?? 0),
          ),
    sizeOf = (n) =>
      n.type === "C" ? [1.12, 1.3, 1.4][Math.min(grown(n), 3) - 1] : BIG;
  // The two helpers draw relative to the middle of a cell.
  const shaped =
    (mesh, x, z, k, turn = 0) =>
    (y, w, h, d, tint, dx, dz) => {
      peak = Math.max(peak, k * (y + h / 2));
      if (y - h / 2 > low) return;
      const [u, v] = turn ? [d, w] : [w, d];
      add(
        mesh,
        x + k * dx,
        k * y,
        z + k * dz,
        k * u,
        k * h,
        k * v,
        fade(tint),
        turn,
      );
    };
  const at = (x, z, k = BIG) => ({
    gable: shaped(gables, x, z, k),
    ridge: shaped(gables, x, z, k, Math.PI / 2),
    hip: shaped(hips, x, z, k),
    ball: shaped(domes, x, z, k),
    drum: shaped(drums, x, z, k),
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
        tint === lamp && dusk && shadeAt > 0.42 && !gloomy ? lights : parts,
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
    pale || gloomy
      ? [16, 8, 0].reduce(
          (sum, bit) =>
            sum +
            (Math.round(
              ((tint >> bit) & 255) * (pale ? 0.35 : 0.5) + (pale ? 160 : 8),
            ) <<
              bit),
          0,
        )
      : tint;
  let pale = false,
    gloomy = false,
    built = [],
    seen,
    peak = 0;
  // How high each building really stands, for the name above it.
  const tops = new Map();
  function buildings() {
    seen = looks();
    for (const mesh of house) mesh.count = 0;
    if (pools) pools.count = lamps;
    for (const id of built) if (!s.nodes.some((n) => n.id === id)) fx.drop(id);
    built = s.nodes.filter((n) => n.built).map((n) => n.id);
    if (pools) routeLights();
    for (const n of s.nodes) {
      gloomy = asleep(n);
      // The light on the ground never belongs to the previous animated building.
      fx.end();
      // The light of its windows on the ground, while it works or is served.
      if (pools && n.active && (n.type === "C" ? lit(n) : atWork(n)))
        for (const w of [1.7, 2.1, 2.5])
          add(pools, n.x, 0.105, n.y, w, 0.01, w, 0xffc752);
      const { x, y: z, type: t } = n,
        cell = at(x, z, sizeOf(n)),
        { box, side } = cell;
      fx.group(
        n.id,
        n.active
          ? { P: "factory", H: "hub", C: "city", R: "hub" }[t]
          : "locked",
        x,
        z,
        n.active ? 1.9 : 0.2,
      );
      peak = 0;
      if (!n.active) {
        tops.delete(n.id);
        // What opens next week stands there in pale colours, so its shape already
        // tells a factory from a city.
        // In the campaign everything that is still to open can be planned for.
        if (!s.level.endless || (s.choosing && opensNext(s, n))) {
          const next =
              s.level.stages[opensAt(s, n) - 1] ?? s.level.stages.at(-1),
            tone = s.level.endless ? tones[n.kind ?? 0] : null;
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
          else face(0.42, t === "C" ? 0.62 : 0.48, 0.34, navy, 0.56);
          face(0.66, 0.66, 0.07, t === "P" ? brick : mint, 0.59);
        } else if (t === "P" && s.level.timed) {
          // One lamp for each cube a turn, dark where the machine rests.
          const all = Math.max(...s.level.stages.map((a) => rateOf(a, n)));
          for (let i = 0; i < all; i++)
            face(
              0.5,
              0.13,
              0.2,
              i < n.rate ? lamp : 0x3a4656,
              0.56,
              (i - (all - 1) / 2) * 0.22,
            );
        } else if (t !== "C") face(0.48, 0.66, 0.13, glass, 0.55);
      }
      if (t === "P" && s.levelId === "tight-network")
        (wings(n, s.level.stages.length - 1) ? plant : workshop)(cell, n);
      else if (t === "P") factory(cell, tone, n.rate, atWork(n) ? lamp : glass);
      else if (n.store) storehouse(cell);
      else if (t === "R") lab(cell, n);
      else if (t === "H") {
        depot(cell, mint, n.upgraded, white, hubState(n));
        fitting(cell, n);
      } else {
        low = hides(n) ? 1.1 : Infinity;
        city(cell, { ...n, demand: grown(n) }, tone, s.level.landmarks?.[n.id]);
        low = Infinity;
        if (n.relay) platform(cell);
      }
      tops.set(n.id, peak);
    }
    gloomy = false;
    if (s.level.gate) portal(s.level.gate);
    fx.end();
    s.level.passes?.forEach(posts);
  }
  // A city that got less in one of the last turns shows a nest for every cube it
  // asks for, filled as far as cubes came. It goes once all of them come.
  const lately = new Map(),
    // How many turns a city that was served before has gone short since, and where
    // the end of it was already shown in this stage.
    sore = new Map(),
    healed = new Set();
  let counted = -1;
  function lacking() {
    if (counted === s.tick) return;
    // Another game or an undone tick starts anew.
    if (s.tick < counted)
      for (const list of [lately, sore, healed]) list.clear();
    counted = s.tick;
    for (const { id, demand, unmet } of s.nodes) {
      if (!demand) continue;
      const list = [...(lately.get(id) ?? []), unmet].slice(-5),
        key = id + s.stage;
      lately.set(id, list);
      if (list.some(Boolean)) {
        if (litAt.has(id)) sore.set(id, (sore.get(id) ?? 0) + 1);
        continue;
      }
      // Answered once, when all of it has come for five turns again.
      if (sore.get(id) > 7 && !healed.has(key)) {
        healed.add(key);
        fx.play(id, "relief");
      }
      sore.delete(id);
    }
  }
  const short = (n) =>
      !n.stock && !s.edges.some((e) => e.to === n.id)
        ? n.demand
        : Math.max(0, ...(lately.get(n.id) ?? [])),
    nests = (n) =>
      s.level.endless || (s.completed && passed(s)) || !n.demand ? 0 : short(n);
  // One loading bay for every package a city asks for in a turn, on both sides that are
  // seen. As many are open and lit as really get one, the others stay shut.
  function docks(n, time, reduce) {
    const got = lit(n) || litAt.has(n.id) ? n.demand - short(n) : 0,
      open = fill(n, got, time, reduce, bays),
      each = 0.7 / Math.max(2, n.demand);
    for (const d of [
      [1, 0],
      [0, 1],
    ])
      for (let i = 0; i < n.demand; i++)
        shutter(
          (...box) => add(cargo, ...box),
          [n.x, n.y],
          d,
          sizeOf(n),
          Math.min(1, Math.max(0, open - i)),
          (i - (n.demand - 1) / 2) * each,
          each - 0.07,
        );
  }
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
  function orders(time, reduce) {
    lacking();
    for (const n of s.nodes) {
      if (n.active && n.demand) docks(n, time, reduce);
      if (s.level.endless) continue;
      const empty = nests(n);
      for (let i = 0; empty && i < n.demand; i++) {
        const [x, y, z] = nest(n, i, n.demand);
        // A place that stays empty is red, so it is seen from afar.
        add(
          cargo,
          x,
          y,
          z,
          0.62,
          0.12,
          0.62,
          i < n.demand - empty ? navy : 0xe2371f,
        );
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
  // Ease the visible stock only. A restock in a single turn fills one shelf at a time.
  const stockLevels = new WeakMap(),
    bays = new WeakMap(),
    traffic = createTraffic(s);
  function fill(n, total, time, reduce, levels = stockLevels) {
    const before = levels.get(n);
    if (!before || reduce || !s.speed || time < before.start) {
      levels.set(n, { from: total, to: total, start: time });
      return total;
    }
    const value =
      before.from +
      (before.to - before.from) *
        ease(Math.min(1, (time - before.start) / 180));
    if (before.to !== total)
      levels.set(n, { from: value, to: total, start: time });
    return value;
  }
  // Moving goods share one batch with the cubes on the lines: what a hub has in
  // store, and the smoke of a factory that has room to produce.
  function goods(time, reduce) {
    for (const n of s.nodes) {
      const cube = s.level.endless ? tones[kindOf(s, n) ?? 0].cube : 0xffbb00;
      if (n.store) {
        // Two rows on the ramp, as many as the depot is full.
        const full = Math.min(1, n.stock / n.cap),
          load = fill(n, Math.ceil(10 * full), time, reduce);
        // The places of the front row stay marked, so an empty depot looks empty.
        for (let i = Math.ceil(load); i < 5; i++)
          add(
            cargo,
            n.x - 0.42 + 0.21 * i,
            0.4,
            n.y + 0.36,
            0.17,
            0.03,
            0.22,
            navy,
          );
        for (let i = 0; i < load; i++)
          add(
            cargo,
            n.x - 0.42 + 0.21 * (i % 5),
            0.4 + 0.21 * Math.floor(i / 5) + 0.1 * Math.min(1, load - i),
            n.y + 0.36,
            0.19,
            0.2 * Math.min(1, load - i),
            0.24,
            cube,
          );
      } else if (n.type === "H") {
        const shown = fill(
          n,
          Math.ceil((8 * (n.stock - ashore(s, n))) / n.cap),
          time,
          reduce,
        );
        // At night, and in a port, the windows tell from afar how full the store is.
        // They turn red when nothing more fits in.
        if (s.level.land?.at(-1) === "lamps" || s.level.ferry)
          for (let i = 0; i < 5; i++)
            for (const across of [0, 1])
              add(
                cargo,
                n.x + (across ? 0.24 * (i - 2) : 0.72),
                0.62,
                n.y + (across ? 0.72 : 0.24 * (i - 2)),
                across ? 0.17 : 0.05,
                0.24,
                across ? 0.05 : 0.17,
                5 * n.stock <= i * n.cap
                  ? 0x2b4763
                  : n.stock === n.cap
                    ? 0xff7043
                    : 0xffe27a,
              );
        for (let i = 0; i < shown; i++)
          add(
            cargo,
            n.x + (i & 1 ? 0.27 : -0.27),
            1.11 + 0.4 * (i >> 2) - 0.195 * (1 - Math.min(1, shown - i)),
            n.y + (i & 2 ? 0.27 : -0.27),
            0.42,
            0.39 * Math.min(1, shown - i),
            0.42,
            cube,
          );
      } else if (n.type === "P" && n.active && n.stock > ashore(s, n)) {
        const h = (1.54 * (n.stock - ashore(s, n))) / n.cap;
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
        // More smoke where more is made.
        for (let i = 0; i < Math.min(3, n.rate); i++) {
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
  // The need that moves from one city to another, as arrows through the air. They run
  // while the game does and stand still with it or without movement.
  function wind(time, reduce) {
    const pair = shifting(s);
    if (!pair) return;
    const [a, b] = pair,
      [dx, dz] = [b.x - a.x, b.y - a.y],
      turn = -Math.atan2(dz, dx),
      all = Math.max(4, Math.round(Math.hypot(dx, dz) / 2)),
      step = reduce || !s.speed ? 0 : (time * 0.0012) % 1,
      head = (f, size, tint) => {
        const [x, z] = [a.x + dx * f, a.y + dz * f],
          y = 1.1 + 1.3 * Math.sin(Math.PI * f);
        for (const k of [-1, 1])
          for (const [rim, low, hue] of [
            [0.14, 0.14, navy],
            [0, 0, tint],
          ])
            add(
              cargo,
              x - 0.3 * size * Math.cos(turn) - 0.3 * k * size * Math.sin(turn),
              y - low,
              z + 0.3 * size * Math.sin(turn) - 0.3 * k * size * Math.cos(turn),
              size + rim,
              0.16,
              0.3 * size + rim,
              hue,
              turn - (k * Math.PI) / 4,
            );
      };
    for (let i = 0; i < all; i++) {
      const f = 0.12 + (0.4 * (i + step)) / all;
      head(f, 0.45 + 0.35 * f, white);
    }
    head(0.62, 1.2, 0xffce21);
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
      // No road on the water, only the boat.
      if (!preview && (sails(s.level, [[x, z]]) || sails(s.level, [[u, v]])))
        continue;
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
  const node = (id) => nodeOf(s, id);
  const origin = (e) => sources(s, node(e.from))[0]?.type;
  const kindOfEdge = (e) => kindOf(s, node(e.from)) ?? 0;
  let needsFrame = true;
  let framed = s.stage;
  // A line shown as if it were gone. Only the picture changes.
  let faded = [],
    // A line shown as wide as it could be.
    wider,
    // The lines whose first parcel leaves before the first turn, see firstWay().
    ahead,
    // The lines that bring a city its cubes, while the player follows them.
    traced = null,
    // The buildings one factory feeds, while the player looks at it.
    fed;
  // The line that is being widened, and how much of it is done.
  let growing = null,
    // The bridges of a line that was just built come up once.
    rising = null;
  const special = {
    "tight-network": "p1",
    "two-metros": "p3",
    "one-port": "p3",
  }[s.levelId];
  // Lit rails, so a line is easy to follow on the dark ground of level 26.
  const night = s.level.land?.at(-1) === "lamps" ? 0x7ff0e2 : undefined;
  function lines() {
    belt.count = 0;
    findBridges();
    for (const e of s.edges) {
      const tint = s.level.endless ? tones[kindOfEdge(e)].wall : night,
        half = growing?.id === e.id;
      // Level 4 asks which factory feeds whom, so the lines of the first one are
      // orange like its roof and have ties across.
      // So are those of the factory that is moved in level 25, and of the one behind the
      // mountains in 28, next to what comes over the port.
      const first =
        !!special &&
        [node(e.from), ...upstream(s, e.from)].some((n) => n.id === special);
      network(
        e.path,
        false,
        true,
        (e.wide || wider === e.id) && !half,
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
    // A junction is a plate in the road, with an arrow on every arm that leaves it.
    for (const { id, x, y } of s.joints) {
      plate(belt, x, y);
      for (const { from, path } of s.edges)
        if (from === id && path.length > 2)
          arrow(belt, path[1], path[2], white, 0.72);
    }
  }
  function plate(mesh, x, z, tint = white) {
    for (const turn of [0, Math.PI / 4]) {
      add(mesh, x, 0.2, z, 0.72, 0.08, 0.72, navy, turn);
      add(mesh, x, 0.22, z, 0.5, 0.08, 0.5, tint, turn);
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
    grid.visible = !!preview && !preview.flow;
    glow.count = 0;
    if (preview?.path?.length) traced = null;
    faded = [preview?.fade ?? []].flat();
    wider = preview?.wider;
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
      const { x, y } = node(preview.raise);
      pale = true;
      gantry(at(x, y));
      pale = false;
    }
    // The same for a part that a hub of a timed level has room for.
    if (preview?.fit) {
      const n = node(preview.fit.id);
      pale = true;
      fitting(at(n.x, n.y), { ...n, part: preview.fit.part });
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
      (({ store: storehouse, relay: platform, lab })[preview.thing] ?? depot)(
        at(x, z),
        0x9cf0e2,
        false,
        0xffffff,
      );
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
      // The stretch that is there already, and its narrowest piece in another colour.
      const { lines: used = [], tight, joints = [] } = preview.shared ?? {};
      for (const e of used) {
        underline(e.path, e === tight ? 0xff7a3c : 0x00cfba);
        arrows(e.path, true);
      }
      for (const [x, z] of joints) plate(glow, x, z, amber);
      for (const [x, z] of preview.forks ?? []) {
        add(glow, x, 0.22, z, 0.56, 0.08, 0.56, navy, Math.PI / 4);
        add(glow, x, 0.24, z, 0.36, 0.08, 0.36, amber, Math.PI / 4);
      }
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
    // At the place the map opens with: as near as its buildings and lines allow.
    home = true,
    // The nearest zoom, and where the middle of the board stands without a pan.
    closest = 2.2,
    middle = [0, 0],
    unit;
  // Empty corners of the board may lie outside the screen, no building and no line does.
  function nearest(whole, span, room) {
    const xs = [],
      ys = [];
    for (const [x, z, y] of [
      ...s.nodes.flatMap((n) => [
        [n.x, n.y, 0],
        [n.x, n.y, 2.4],
      ]),
      ...s.edges.flatMap((e) => e.path),
    ]) {
      point.set(x, y ?? 0, z).applyMatrix4(camera.matrixWorldInverse);
      xs.push(point.x);
      ys.push(point.y);
    }
    const [left, right, low, high] = [xs, ys].flatMap((v) => [
      Math.min(...v),
      Math.max(...v),
    ]);
    zoom = Math.min(
      1.6,
      Math.max(
        1,
        Math.min((span - 70) / (right - left), (room - 70) / (high - low)) /
          whole,
      ),
    );
    const near = zoom > 1.02;
    panX = near ? (-(left + right) / 2) * whole * zoom : 0;
    panY = near ? ((low + high) / 2) * whole * zoom : 0;
  }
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
    const whole = Math.min(span / (shown * 1.49), room / (shown * 1.2 + 1));
    // A cell can come as near on every map as it does on the smallest one of 12 cells.
    closest = (2.2 * Math.min(width, height)) / (12 * 1.49) / whole;
    // Where hubs are still to be placed every free cell counts, so the board stays
    // whole.
    if (home && !s.level.endless)
      if (hubsLeft(s) > 0) {
        zoom = 1;
        panX = panY = 0;
      } else nearest(whole, span, room);
    zoom = Math.min(closest, Math.max(0.8, zoom));
    unit = whole * (planning ? 1 : zoom);
    const w = width / unit / 2,
      h = height / unit / 2;
    // Every corner of the board can come to the middle of the screen, never the
    // sky alone.
    const over =
      Math.abs(panX) / Math.max(width * 0.38, shown * 0.7 * unit) +
      Math.abs(panY) / Math.max(free * 0.38, shown * 0.54 * unit);
    if (over > 1) {
      panX /= over;
      panY /= over;
    }
    middle = [width / 2, height / 2 + shift];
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
  const ray = new Raycaster(),
    plane = new Plane(new Vector3(0, 1, 0), 0),
    point = new Vector3();
  // A phone may take the picture away while the game is in the background.
  canvas.addEventListener("webglcontextrestored", resize);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  observer.observe(canvas.parentElement);
  resize();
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
  function draw(time, dt, reduce, live, before) {
    ahead = before;
    const changingLight = dusk && lighting(dt, reduce);
    if (flash && (flash.left -= dt) <= 0) {
      flash = null;
      rebuild(shown);
    }
    if (
      !fx.frame(dt, reduce) &&
      !changingLight &&
      !needsFrame &&
      !s.speed &&
      !live &&
      !growing &&
      !rising
    )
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
    water.shine(time, reduce, dusk ? shadeAt : 0);
    // The end of the way answers when the first parcel of a new decision arrives.
    for (const id of traffic.step(time, reduce, faded, ahead)) fx.play(id);
    goods(time, reduce);
    orders(time, reduce);
    wind(time, reduce);
    for (const e of s.edges) {
      const mine = traced?.has(e.id);
      // Standing cubes and an empty line only tell the direction.
      if (mine && !reduce && (!s.speed || !e.flow))
        for (let i = 1; i < e.path.length - 1; i += 2)
          arrow(cargo, e.path[i], e.path[i + 1], white, 0.75);
      if (faded.includes(e.id)) continue;
      const length = e.path.length - 1,
        from = node(e.from),
        w = (e.wide ? 0.27 : 0.34) * (mine ? 1.3 : traced ? 0.7 : 1),
        // What comes straight from a factory has a light band, what a hub or a depot
        // sent on has one in its own colour, what leaves a city an orange one.
        band = { P: 0xfff1a2, C: 0xff7a3c }[origin(e)] ?? 0x00b8a6,
        place = (t) => {
          const i = Math.min(length - 1, Math.floor(Math.max(0, t))),
            [a, b] = [e.path[i], e.path[i + 1]];
          return [0, 1].map((k) => a[k] + (b[k] - a[k]) * (t - i));
        };
      for (const { t, lane, side, up, size: amount, hot } of traffic.places(
        e,
        time,
        reduce,
      )) {
        if (amount < 0.01 || under(e, t)) continue;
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
        // Those that still wait on the pier.
        x += side ?? 0;
        const size = w * amount * (hot ? 1.25 : 1),
          y = 0.38 + (up ?? 0) + rise(e, t) - (w - size) / 2;
        // The first one after a new choice stands on a light plate.
        if (hot)
          add(cargo, x, 0.235 + rise(e, t), z, 0.62, 0.05, 0.62, 0xffffff);
        add(
          cargo,
          x,
          y,
          z,
          size,
          size,
          size,
          s.level.endless ? tones[kindOfEdge(e)].cube : 0xffbb00,
        );
        if (!s.level.endless && amount > 0.05)
          add(
            cargo,
            x,
            y + size * 0.5,
            z,
            size * 0.28,
            size * 0.05,
            size * 0.91,
            band,
          );
      }
      const put = (...box) => add(cargo, ...box),
        [gx, gz] = e.path.at(-1),
        [hx, hz] = e.path.at(-2);
      if (from.type !== "J")
        exitTable(
          put,
          e,
          traffic.door(e, time),
          traffic.lead(e, time),
          // A bridge that begins at once, and the open bay of a second door, stand there.
          !from.part && !rise(e, 1),
          from.type === "P" ? 0xe4622c : 0x00a894,
        );
      if (node(e.to).type === "H" && hx + hz > gx + gz)
        shutter(
          put,
          [gx, gz],
          [hx - gx, hz - gz],
          BIG,
          traffic.door(e, time, true).open,
        );
    }
    if (s.level.ferry)
      boats(s, add, cargo, s.carry / rules.tickMs, reduce, traffic.under);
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
          floor.setColorAt(
            i,
            kind === "pass"
              ? color.set(odd ? 0xf6dca4 : 0xeccf8f)
              : kind === "patch"
                ? between(from.patch, to.patch)
                : between(from[kind][odd], to[kind][odd]),
          );
        for (const [i, k] of leaves)
          crown.setColorAt(i, between(from.trees[k], to.trees[k]));
        floor.instanceColor.needsUpdate =
          crown.instanceColor.needsUpdate = true;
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
    tap: (p, n, loc, edge) => onTap(fx.tap(p, n, loc, edge, unit)),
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
    // Zooms towards the fingers: what lies under them stays there.
    move(dx, dy, scale = 1, at = middle) {
      const to = Math.min(closest, Math.max(0.8, zoom * scale)),
        k = to / zoom;
      home = false;
      panX = (at[0] - middle[0]) * (1 - k) + panX * k + dx;
      panY = (at[1] - middle[1]) * (1 - k) + panY * k + dy;
      zoom = to;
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
      home = false;
      panX += width / 2 - u;
      panY += box.top + box.height / 2 - v;
      resize();
    },
    // The player's own zoom and place, to come back to after a look elsewhere.
    place: () => ({ zoom, panX, panY, home }),
    back(to) {
      ({ zoom, panX, panY, home } = to);
      resize();
    },
    // Back to where the map opened. The button leads on to the whole board from there.
    fit(whole) {
      home = !whole || !home;
      zoom = 1;
      panX = panY = 0;
      resize();
    },
    dispose() {
      observer.disconnect();
      canvas.removeEventListener("webglcontextrestored", resize);
      renderer.setAnimationLoop(null);
      clearInterval(turning);
      pools?.material.dispose();
      for (const m of batches) m.dispose();
    },
  };
}
