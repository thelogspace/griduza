import {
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
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export function createView(canvas, s) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene(),
    camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const size = s.level.size,
    mid = (size - 1) / 2;
  camera.position.set(mid + 15, 25, mid + 15);
  camera.lookAt(mid, 0, mid);
  const sun = new DirectionalLight(0xfff2d4, 2.1);
  sun.position.set(-4, 9, 5);
  scene.add(sun, new HemisphereLight(0xfffaff, 0xb5c6fb, 2.1));
  const solid = new MeshStandardMaterial({ roughness: 0.78 }),
    flat = new MeshBasicMaterial();
  const shapes = [
    new RoundedBoxGeometry(1, 1, 1, 1, 0.105),
    new BoxGeometry(),
    new CylinderGeometry(0.5, 0.5, 1, 12),
    new CylinderGeometry(0.07, 0.5, 1, 8),
  ];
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
  function add(mesh, x, y, z, w, h, d, tint, angle = 0) {
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.y = angle;
    dummy.updateMatrix();
    mesh.setMatrixAt(mesh.count, dummy.matrix);
    mesh.setColorAt(mesh.count++, color.set(tint));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
  }
  const land = batch(0, 700),
    detail = batch(1, 1200),
    round = batch(2, 400),
    pine = batch(3, 200);
  const mint = 0x19ceb4,
    navy = 0x183457,
    white = 0xfff9da,
    amber = 0xffa411;
  add(land, mid, -0.54, mid, size - 0.04, 0.66, size - 0.04, 0x276680);
  add(land, mid, -0.35, mid, size - 0.03, 0.47, size - 0.03, 0x25b798);
  let seed = 48;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let x = 0; x < size; x++)
    for (let z = 0; z < size; z++) {
      const i = random();
      const tint =
        i < 0.11
          ? 0x78e3bd
          : i < 0.16
            ? 0xffd361
            : i < 0.32
              ? 0xace973
              : (x + z) % 2
                ? 0xa2dc5a
                : 0x94d34d;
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
            0xc9ee7b,
          );
      }
    }
  function shadow(x, z, w) {
    add(round, x + 0.08, 0.018, z - 0.05, w, 0.022, w * 0.85, 0x75ae45);
  }
  // Scenery lives on the outer ledge, outside all playable cells.
  for (const [x, z, h] of [
    [-0.54, 2, 1.1],
    [-0.53, 2.65, 0.7],
    [1, -0.51, 0.8],
    [7, -0.5, 1.4],
    [7.7, -0.51, 0.9],
    [9.7, 11.49, 1],
    [10.3, 11.49, 0.64],
    [3.4, 11.48, 0.95],
    [11.47, 3.4, 1.1],
    [11.47, 4, 0.72],
  ]) {
    add(round, x, -0.13, z, 0.78, 0.32, 0.78, 0x73b535);
    add(round, x, 0.15, z, 0.17, 0.45, 0.17, 0x875124);
    add(pine, x, 0.45 * h + 0.13, z, 0.74 * h, 0.75 * h, 0.74 * h, 0x138044);
    add(pine, x, 0.78 * h + 0.12, z, 0.6 * h, 0.78 * h, 0.6 * h, 0x39b449);
  }
  for (const [x, z] of [
    [-0.49, 7],
    [5, -0.49],
    [11.47, 8],
    [6, 11.46],
  ]) {
    add(land, x, 0.02, z, 0.48, 0.42, 0.47, 0xb8b5a2, 0.35);
    add(land, x + 0.19, 0.02, z + 0.22, 0.27, 0.23, 0.26, 0xefe1bf);
  }
  const blocks = batch(0, 160),
    parts = batch(1, 240),
    caps = batch(2, 60),
    belt = batch(1, 850),
    cargo = batch(0, 100),
    glow = batch(1, 700, flat);
  function buildings() {
    blocks.count = parts.count = caps.count = 0;
    for (const n of s.nodes) {
      const { x, y: z, type: t } = n;
      if (!n.active) {
        add(blocks, x, 0.055, z, 0.96, 0.11, 0.96, 0x809990);
        add(parts, x, 0.12, z, 0.58, 0.02, 0.58, 0xbad0b5);
        continue;
      }
      const c = t === "P" ? amber : t === "H" ? mint : 0x80d414;
      const box = (y, w, h, d, col, dx = 0, dz = 0) =>
        add(blocks, x + dx, y, z + dz, w, h, d, col);
      box(0.14, 1.21, 0.24, 1.21, navy);
      box(0.28, 1.17, 0.16, 1.17, white);
      box(0.56, 1.09, 0.56, 1.09, c);
      for (const side of [0, 1]) {
        const face = (h, w, col, off) =>
          add(
            parts,
            x + (side ? off : 0),
            0.52,
            z + (side ? 0 : off),
            side ? 0.04 : w,
            h,
            side ? w : 0.04,
            col,
          );
        face(0.39, 0.56, white, 0.545);
        face(0.32, 0.44, navy, 0.57);
        face(0.07, 0.31, mint, 0.6);
      }
      if (t === "P") {
        box(0.89, 1.16, 0.19, 1.16, 0xffc321);
        for (const [dx, dz, h] of [
          [-0.29, -0.24, 0.72],
          [0.13, -0.24, 0.46],
        ]) {
          box(1 + h / 2, 0.3, h, 0.3, 0xc46315, dx, dz);
          box(1 + h, 0.35, 0.13, 0.35, white, dx, dz);
          box(1.08 + h, 0.23, 0.04, 0.23, navy, dx, dz);
        }
        box(1.14, 0.36, 0.34, 0.36, 0xffde35, 0.2, 0.22);
      } else if (t === "H") {
        box(0.92, 1.16, 0.22, 1.16, mint);
        add(caps, x, 1.09, z, 0.8, 0.16, 0.8, navy);
        add(caps, x, 1.2, z, 0.66, 0.12, 0.66, white);
        box(1.35, 0.42, 0.24, 0.42, mint);
        if (n.upgraded) box(1.56, 0.33, 0.2, 0.33, amber);
      } else {
        box(0.87, 1.15, 0.18, 1.15, 0xabef21);
        for (const [dx, dz, h] of [
          [-0.23, -0.2, 0.9],
          [0.21, -0.2, 0.55],
          [-0.23, 0.21, 0.42],
          [0.21, 0.21, 0.28],
        ]) {
          box(0.94 + h / 2, 0.37, h, 0.37, white, dx, dz);
          box(0.96 + h, 0.38, 0.09, 0.38, 0xc7fa4a, dx, dz);
        }
      }
    }
  }
  for (const n of s.nodes) shadow(n.x, n.y, 1.65);
  function network(path, preview = false, ok = true) {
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
            0.16,
            0.06,
            0.16,
            ok ? 0xffffff : 0xeb492e,
          );
      } else {
        for (const [w, h, col] of [
          [0.55, 0.12, navy],
          [0.36, 0.155, mint],
          [0.18, 0.18, 0x186483],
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
  let needsFrame = true;
  function rebuild(preview) {
    needsFrame = true;
    buildings();
    belt.count = glow.count = 0;
    for (const e of s.edges) network(e.path);
    if (preview) network(preview.path, true, preview.ok);
  }
  let width,
    height,
    zoom = 1,
    panX = 0,
    panY = 0,
    unit;
  function resize() {
    needsFrame = true;
    width = Math.max(1, canvas.clientWidth);
    height = Math.max(1, canvas.clientHeight);
    unit = Math.min(width / (size * 1.49), height / (size * 1.2 + 1)) * zoom;
    const w = width / unit / 2,
      h = height / unit / 2;
    panX = Math.max(-width * 0.38, Math.min(width * 0.38, panX));
    panY = Math.max(-height * 0.38, Math.min(height * 0.38, panY));
    camera.left = -w - panX / unit;
    camera.right = w - panX / unit;
    camera.top = h + panY / unit;
    camera.bottom = -h + panY / unit;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    if (
      canvas.width !== Math.floor(width * renderer.getPixelRatio()) ||
      canvas.height !== Math.floor(height * renderer.getPixelRatio())
    )
      renderer.setSize(width, height, false);
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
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
  function draw(time) {
    if (!needsFrame && !s.speed) return;
    needsFrame = false;
    cargo.count = 0;
    for (const e of s.edges) {
      if (!e.flow) continue;
      const length = e.path.length - 1,
        count = Math.ceil(length / 1.4);
      for (let j = 0; j < count; j++) {
        const t = (time * 0.003 + (j * length) / count) % length,
          i = Math.floor(t),
          a = e.path[i],
          b = e.path[i + 1];
        add(
          cargo,
          a[0] + (b[0] - a[0]) * (t - i),
          0.38,
          a[1] + (b[1] - a[1]) * (t - i),
          0.34,
          0.34,
          0.34,
          0xffbb00,
        );
      }
    }
    renderer.render(scene, camera);
  }
  rebuild();
  return {
    pick,
    project,
    draw,
    rebuild,
    loop: (f) => renderer.setAnimationLoop(f),
    stats: () => ({ ...renderer.info.render }),
    move(dx, dy, scale = 1) {
      panX += dx;
      panY += dy;
      zoom = Math.min(2.2, Math.max(0.8, zoom * scale));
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
      for (const m of batches) m.dispose();
      for (const res of [...shapes, solid, flat, renderer]) res.dispose();
    },
  };
}
