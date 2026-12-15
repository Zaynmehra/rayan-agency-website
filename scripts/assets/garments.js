import * as THREE from "three";
import { ParametricGeometry } from "three/addons/geometries/ParametricGeometry.js";

export const Y_TOP = 0.62;

const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const frac = (x) => x - Math.floor(x);

function weaveTexture(scale = 1) {
  if (typeof document === "undefined") return null;
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const img = g.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const wx = Math.sin((x / size) * Math.PI * 64);
      const wy = Math.sin((y / size) * Math.PI * 64);
      const over = ((Math.floor(x / 4) + Math.floor(y / 4)) % 2) ? wx : wy;
      const n = (Math.random() - 0.5) * 0.25;
      const nx = 128 + (wx * 0.5 + n) * 40 * scale;
      const ny = 128 + (wy * 0.5 + over * 0.2 + n) * 40 * scale;
      const i = (y * size + x) * 4;
      img.data[i] = nx;
      img.data[i + 1] = ny;
      img.data[i + 2] = 255;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(28, 36);
  return tex;
}

export function makeMaterials(spec, opts = {}) {
  const shell = new THREE.MeshPhysicalMaterial({
    name: "fabric_shell",
    color: new THREE.Color(spec.color),
    roughness: spec.sheen ?? 0.62,
    metalness: 0,
    sheen: 1,
    sheenRoughness: 0.55,
    sheenColor: new THREE.Color(spec.color).lerp(new THREE.Color("#ffffff"), 0.12),
    clearcoat: (spec.gloss ?? 0.0) * 0.35,
    clearcoatRoughness: 0.6,
    side: THREE.DoubleSide,
  });
  const rib = new THREE.MeshStandardMaterial({
    name: "fabric_rib",
    color: new THREE.Color(spec.trim ?? spec.color).multiplyScalar(0.72),
    roughness: 0.95,
    side: THREE.DoubleSide,
  });
  const lining = new THREE.MeshStandardMaterial({
    name: "fabric_lining",
    color: new THREE.Color(spec.lining ?? "#1a1a1a"),
    roughness: 0.8,
    side: THREE.DoubleSide,
  });
  const metal = new THREE.MeshStandardMaterial({
    name: "metal_zip",
    color: new THREE.Color(spec.hardware ?? "#c9c9c9"),
    metalness: 1,
    roughness: 0.28,
  });
  const fur = new THREE.MeshStandardMaterial({
    name: "fabric_trim",
    color: new THREE.Color(spec.furColor ?? "#d8cfc2"),
    roughness: 1,
  });
  const patch = new THREE.MeshStandardMaterial({
    name: "fabric_patch",
    color: new THREE.Color(spec.patch ?? "#e9e4da"),
    roughness: 0.7,
  });
  const button = new THREE.MeshStandardMaterial({
    name: "button",
    color: new THREE.Color(spec.buttonColor ?? "#efe9dc"),
    roughness: 0.35,
  });
  if (opts.textures) {
    const n = weaveTexture(spec.puff ? 0.6 : 1);
    if (n) {
      shell.normalMap = n;
      shell.normalScale = new THREE.Vector2(0.18, 0.18);
      rib.normalMap = n;
    }
  }
  return { shell, rib, lining, metal, fur, patch, button };
}

function torsoRadii(spec, s) {
  const sh = spec.shoulder ?? 0.205;
  const waist = spec.waist ?? 0.185;
  const hem = spec.hemWidth ?? 0.19;
  const depthRatio = spec.depthRatio ?? 0.64;
  let rx;
  if (s < 0.5) rx = lerp(hem, waist, smooth(s / 0.5));
  else rx = lerp(waist, sh, smooth((s - 0.5) / 0.5));
  return { rx, rz: rx * depthRatio };
}

function puffFactor(spec, y) {
  if (!spec.puff) return 1;
  const ch = spec.channels ?? 9;
  const p = Math.sin(Math.PI * frac(y * ch + 0.5));
  return 1 + spec.puff * (Math.pow(Math.max(p, 0), 0.55) - 0.55);
}

export function torsoPoint(spec, u, v, out = new THREE.Vector3()) {
  const H = spec.length ?? 0.62;
  const hemY = Y_TOP - H;
  const neck = spec.neck ?? 0.075;
  const split = 0.86;
  const a = u * Math.PI * 2;
  let y, rx, rz;
  if (v <= split) {
    const s = v / split;
    y = hemY + s * H;
    ({ rx, rz } = torsoRadii(spec, s));
    const pf = puffFactor(spec, y);
    rx *= pf;
    rz *= pf;
  } else {
    const t = (v - split) / (1 - split);
    const e = Math.sin((t * Math.PI) / 2);
    y = Y_TOP + (spec.capHeight ?? 0.055) * Math.pow(e, 0.8);
    const base = torsoRadii(spec, 1);
    const pf = puffFactor(spec, Y_TOP) * (1 - t) + t;
    rx = lerp(base.rx * pf, neck, Math.pow(e, 1.4));
    rz = lerp(base.rz * pf, neck * 0.9, Math.pow(e, 1.4));
  }
  out.set(Math.cos(a) * rx, y, Math.sin(a) * rz);
  return out;
}

function frontPoint(spec, v, offset = 0.004) {
  const p = torsoPoint(spec, 0.25, v);
  p.z += offset;
  return p;
}

export function tubeVarying(curve, tubular, radial, radiusFn, ellipse = 1, tMax = 1) {
  const frames = curve.computeFrenetFrames(tubular, false);
  const positions = [];
  const uvs = [];
  const indices = [];
  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  for (let i = 0; i <= tubular; i++) {
    const t = (i / tubular) * tMax;
    curve.getPointAt(t, P);
    const fi = Math.min(Math.round((i / tubular) * tMax * tubular), tubular);
    const n = frames.normals[fi];
    const b = frames.binormals[fi];
    const r = radiusFn(t);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a) * ellipse;
      N.set(c * n.x + s * b.x, c * n.y + s * b.y, c * n.z + s * b.z);
      positions.push(P.x + r * N.x, P.y + r * N.y, P.z + r * N.z);
      uvs.push(j / radial, i / tubular);
    }
  }
  for (let i = 0; i < tubular; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j;
      const b = (i + 1) * (radial + 1) + j;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

export function armCurve(spec, side) {
  const sh = spec.shoulder ?? 0.205;
  const sx = side;
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(sx * sh * 0.66, Y_TOP - 0.035, 0),
    new THREE.Vector3(sx * (sh + 0.03), Y_TOP - 0.11, 0.0),
    new THREE.Vector3(sx * (sh + 0.07), Y_TOP - 0.3, 0.015),
    new THREE.Vector3(sx * (sh + 0.085), Y_TOP - 0.47, 0.04),
    new THREE.Vector3(sx * (sh + 0.08), Y_TOP - 0.6, 0.07),
  ]);
}

function addZipper(group, spec, m) {
  const pts = [];
  const steps = 60;
  const vEnd = 0.86 + 0.14 * 0.55;
  for (let i = 0; i <= steps; i++) pts.push(frontPoint(spec, (i / steps) * vEnd, 0.006));
  const curve = new THREE.CatmullRomCurve3(pts);
  const tape = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.006, 6, false), m.rib);
  tape.scale.set(1.6, 1, 0.5);
  tape.name = "zip_tape";
  group.add(tape);
  const teethCount = 220;
  const tooth = new THREE.BoxGeometry(0.0055, 0.0022, 0.0028);
  const teeth = new THREE.InstancedMesh(tooth, m.metal, teethCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < teethCount; i++) {
    const t = i / (teethCount - 1);
    curve.getPointAt(t, dummy.position);
    dummy.position.z += 0.003;
    dummy.position.x += (i % 2 ? 0.0015 : -0.0015);
    dummy.updateMatrix();
    teeth.setMatrixAt(i, dummy.matrix);
  }
  teeth.name = "zip_teeth";
  group.add(teeth);
  const top = curve.getPointAt(0.93);
  const slider = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.022, 0.008), m.metal);
  slider.position.copy(top).add(new THREE.Vector3(0, 0, 0.006));
  slider.name = "zip_slider";
  group.add(slider);
  const pull = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.032, 0.003), m.metal);
  pull.position.copy(slider.position).add(new THREE.Vector3(0, -0.024, 0.004));
  pull.rotation.x = -0.25;
  pull.name = "zip_pull";
  group.add(pull);
}

function addButtons(group, spec, m) {
  const pts = [];
  for (let i = 0; i <= 40; i++) pts.push(frontPoint(spec, (i / 40) * 0.92, 0.004));
  const curve = new THREE.CatmullRomCurve3(pts);
  const placket = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.012, 4, false), m.shell);
  placket.scale.set(1, 1, 0.25);
  placket.position.z += 0.002;
  group.add(placket);
  const count = spec.buttons ?? 6;
  for (let i = 0; i < count; i++) {
    const t = 0.08 + (i / (count - 1)) * 0.84;
    const p = curve.getPointAt(Math.min(t, 0.99));
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.003, 16), m.button);
    b.rotation.x = Math.PI / 2;
    b.position.copy(p).add(new THREE.Vector3(0, 0, 0.004));
    b.name = "button";
    group.add(b);
  }
}

function addSleeves(group, spec, m) {
  const short = spec.shortSleeve;
  const tMax = short ? 0.32 : 1;
  for (const side of [-1, 1]) {
    const curve = armCurve(spec, side);
    const r0 = spec.sleeveTop ?? 0.074;
    const r1 = spec.sleeveCuff ?? 0.05;
    const geo = tubeVarying(
      curve,
      short ? 24 : 80,
      32,
      (t) => {
        let r = lerp(r0, r1, short ? t * 0.4 : smooth(t));
        if (spec.puff) {
          const p = Math.sin(Math.PI * frac(t * (spec.sleeveChannels ?? 6)));
          r *= 1 + spec.puff * (Math.pow(Math.max(p, 0), 0.55) - 0.5);
        }
        return r;
      },
      0.92,
      tMax
    );
    const sleeve = new THREE.Mesh(geo, m.shell);
    sleeve.name = side > 0 ? "sleeve_right" : "sleeve_left";
    group.add(sleeve);
    const end = curve.getPointAt(tMax);
    const tan = curve.getTangentAt(tMax);
    const cuffR = short ? lerp(r0, r1, 0.4 * tMax) * 1.01 : r1 * 0.96;
    const cuff = new THREE.Mesh(
      new THREE.CylinderGeometry(cuffR, cuffR * 0.98, short ? 0.012 : 0.045, 32, 1, true),
      short ? m.shell : m.rib
    );
    cuff.position.copy(end).addScaledVector(tan, short ? 0.004 : 0.015);
    cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
    cuff.name = "cuff";
    group.add(cuff);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(cuffR * 0.97, 32), m.lining);
    cap.position.copy(end).addScaledVector(tan, short ? 0.008 : 0.035);
    cap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
    cap.name = "cuff_interior";
    group.add(cap);
  }
}

function addHood(group, spec, m) {
  const r = spec.hoodSize ?? 0.135;
  const hood = new THREE.Mesh(
    new THREE.SphereGeometry(r, 48, 24, Math.PI, Math.PI, 0, Math.PI * 0.72),
    m.shell
  );
  hood.position.set(0, Y_TOP + 0.075, -0.075);
  hood.scale.set(1.05, 0.95, 0.85);
  hood.rotation.x = -0.55;
  hood.name = "hood";
  group.add(hood);
  const inner = new THREE.Mesh(
    new THREE.SphereGeometry(r * 0.96, 32, 16, Math.PI, Math.PI, 0, Math.PI * 0.72),
    m.lining
  );
  inner.position.copy(hood.position);
  inner.scale.copy(hood.scale);
  inner.rotation.copy(hood.rotation);
  inner.material = m.lining;
  group.add(inner);
  if (spec.fur) {
    const geo = new THREE.TorusGeometry(r, 0.022, 14, 80, Math.PI * 1.44);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const k = 1 + (Math.sin(i * 12.9898) * 43758.5453 % 1) * 0.12;
      pos.setXYZ(i, pos.getX(i) * (1 + (k - 1) * 0.1), pos.getY(i) * (1 + (k - 1) * 0.1), pos.getZ(i) * k);
    }
    geo.computeVertexNormals();
    const fur = new THREE.Mesh(geo, m.fur);
    fur.rotation.z = -Math.PI * 0.22;
    const wrap = new THREE.Group();
    wrap.add(fur);
    wrap.position.copy(hood.position);
    wrap.scale.copy(hood.scale);
    wrap.rotation.copy(hood.rotation);
    wrap.name = "hood_trim";
    group.add(wrap);
  }
}

function addCollar(group, spec, m) {
  const neck = spec.neck ?? 0.075;
  const yBase = Y_TOP + (spec.capHeight ?? 0.055) - 0.006;
  if (spec.type === "shirt" || spec.type === "polo") {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(neck * 1.02, neck * 1.08, 0.035, 40, 1, true), m.shell);
    band.position.y = yBase + 0.017;
    band.name = "collar_band";
    group.add(band);
    for (const side of [-1, 1]) {
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.05, 0.004), m.shell);
      leaf.position.set(side * 0.04, yBase + 0.005, neck * 0.95);
      leaf.rotation.set(-0.5, side * 0.55, side * 0.75);
      leaf.name = "collar_leaf";
      group.add(leaf);
    }
    return;
  }
  const h = (spec.collarHeight ?? 0.065) * 0.85;
  const thick = spec.puff ? 1.18 : 1.06;
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(neck * thick, neck * (thick + 0.08), h, 48, 1, true),
    spec.ribCollar ? m.rib : m.shell
  );
  collar.position.y = yBase + h / 2;
  collar.scale.z = 0.92;
  collar.name = "collar";
  group.add(collar);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(neck * thick, 0.006, 8, 48), spec.ribCollar ? m.rib : m.shell);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = yBase + h;
  rim.scale.y = 0.92;
  group.add(rim);
}

function addHem(group, spec, m) {
  const H = spec.length ?? 0.62;
  const { rx, rz } = torsoRadii(spec, 0);
  const pf = puffFactor(spec, Y_TOP - H);
  const hem = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, spec.ribHem ? 0.05 : 0.018, 64, 1, true), spec.ribHem ? m.rib : m.shell);
  hem.scale.set(rx * pf * (spec.ribHem ? 0.97 : 1.005), 1, rz * pf * (spec.ribHem ? 0.97 : 1.005));
  hem.position.y = Y_TOP - H + (spec.ribHem ? 0.02 : 0.004);
  hem.name = "hem";
  group.add(hem);
}

function addPockets(group, spec, m) {
  const H = spec.length ?? 0.62;
  const v = 0.86 * (spec.pocketHeight ?? 0.3);
  for (const side of [-1, 1]) {
    const u = 0.25 - side * 0.085;
    const p = torsoPoint(spec, u, v);
    const flap = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.03, 0.01), m.shell);
    flap.position.copy(p).multiply(new THREE.Vector3(1.0, 1, 1.0)).add(new THREE.Vector3(0, 0, 0.006));
    flap.rotation.y = side * 0.55;
    flap.rotation.z = side * 0.12;
    flap.name = "pocket_flap";
    group.add(flap);
    const welt = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.004, 0.012), m.lining);
    welt.position.copy(flap.position).add(new THREE.Vector3(0, 0.016, -0.001));
    welt.rotation.copy(flap.rotation);
    group.add(welt);
    void H;
  }
  if (spec.chestPatch) {
    const p = torsoPoint(spec, 0.25 + 0.07, 0.86 * 0.82);
    const patch = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.018, 0.003), m.patch);
    patch.position.copy(p).add(new THREE.Vector3(0, 0, 0.005));
    patch.rotation.y = 0.45;
    patch.name = "chest_patch";
    group.add(patch);
  }
}

export function buildGarment(spec, opts = {}) {
  const m = makeMaterials(spec, opts);
  const group = new THREE.Group();
  group.name = spec.name ?? "garment";
  const geo = new ParametricGeometry((u, v, target) => torsoPoint(spec, u, v, target), opts.lowPoly ? 72 : 96, opts.lowPoly ? 90 : 120);
  const body = new THREE.Mesh(geo, m.shell);
  body.name = "body";
  group.add(body);
  addSleeves(group, spec, m);
  addCollar(group, spec, m);
  addHem(group, spec, m);
  if (spec.hood) addHood(group, spec, m);
  if (spec.type === "shirt" || spec.type === "polo") addButtons(group, spec, m);
  else addZipper(group, spec, m);
  if (spec.pockets !== false && spec.type !== "polo") addPockets(group, spec, m);
  group.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  return group;
}

export function buildHanger(opts = {}) {
  const wood = new THREE.MeshStandardMaterial({ name: "wood_hanger", color: new THREE.Color(opts.wood ?? "#8a6a4a"), roughness: 0.45 });
  const metal = new THREE.MeshStandardMaterial({ name: "metal_hook", color: new THREE.Color("#d9d6d0"), metalness: 1, roughness: 0.2 });
  const g = new THREE.Group();
  g.name = "hanger";
  const bar = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.17, Y_TOP - 0.005, 0),
    new THREE.Vector3(-0.09, Y_TOP + 0.03, 0),
    new THREE.Vector3(0, Y_TOP + 0.06, 0),
    new THREE.Vector3(0.09, Y_TOP + 0.03, 0),
    new THREE.Vector3(0.17, Y_TOP - 0.005, 0),
  ]);
  const barMesh = new THREE.Mesh(new THREE.TubeGeometry(bar, 64, 0.013, 16, false), wood);
  barMesh.scale.z = 1.6;
  g.add(barMesh);
  for (const s of [-1, 1]) {
    const end = new THREE.Mesh(new THREE.SphereGeometry(0.013, 16, 12), wood);
    end.position.set(s * 0.17, Y_TOP - 0.005, 0);
    end.scale.z = 1.6;
    g.add(end);
  }
  const stemLen = 0.15;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, stemLen, 12), metal);
  stem.position.set(0, Y_TOP + 0.06 + stemLen / 2, 0);
  g.add(stem);
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.0035, 12, 48, Math.PI * 1.3), metal);
  hook.position.set(-0.032, Y_TOP + 0.06 + stemLen, 0);
  hook.name = "hook";
  g.add(hook);
  g.traverse((o) => {
    if (o.isMesh) o.castShadow = true;
  });
  return g;
}

export function buildMannequin(opts = {}) {
  const mat = new THREE.MeshPhysicalMaterial({
    name: "mannequin",
    color: new THREE.Color(opts.color ?? "#e8e2d8"),
    roughness: 0.42,
    clearcoat: 0.3,
    clearcoatRoughness: 0.5,
  });
  const base = new THREE.MeshStandardMaterial({ name: "mannequin_base", color: new THREE.Color("#2a2826"), metalness: 0.6, roughness: 0.35 });
  const g = new THREE.Group();
  g.name = "mannequin";
  const spec = { length: 0.67, shoulder: 0.175, waist: 0.14, hemWidth: 0.165, depthRatio: 0.62, neck: 0.055, capHeight: 0.05 };
  const torso = new THREE.Mesh(new ParametricGeometry((u, v, t) => torsoPoint(spec, u, v, t), 64, 80), mat);
  g.add(torso);
  const bottom = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), mat);
  bottom.scale.set(0.158, 0.12, 0.158 * 0.62);
  bottom.position.y = Y_TOP - 0.64;
  g.add(bottom);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.052, 0.11, 32), mat);
  neck.position.y = Y_TOP + 0.09;
  g.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), mat);
  head.scale.set(0.088, 0.118, 0.1);
  head.position.set(0, Y_TOP + 0.24, 0.012);
  head.rotation.x = -0.12;
  g.add(head);
  for (const side of [-1, 1]) {
    const curve = armCurve({ shoulder: 0.205 }, side);
    const arm = new THREE.Mesh(tubeVarying(curve, 60, 24, (t) => lerp(0.046, 0.032, t)), mat);
    g.add(arm);
    const end = curve.getPointAt(1);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), mat);
    hand.scale.set(0.03, 0.07, 0.04);
    hand.position.copy(end).add(new THREE.Vector3(0, -0.06, 0.005));
    g.add(hand);
    const leg = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.08, Y_TOP - 0.62, 0),
      new THREE.Vector3(side * 0.085, Y_TOP - 0.95, 0.01),
      new THREE.Vector3(side * 0.08, Y_TOP - 1.2, -0.005),
      new THREE.Vector3(side * 0.075, Y_TOP - 1.42, 0.0),
    ]);
    g.add(new THREE.Mesh(tubeVarying(leg, 60, 24, (t) => lerp(0.078, 0.042, Math.pow(t, 0.8))), mat));
    const foot = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), mat);
    foot.scale.set(0.045, 0.03, 0.1);
    foot.position.set(side * 0.075, Y_TOP - 1.44, 0.04);
    g.add(foot);
  }
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.025, 64), base);
  plinth.position.y = Y_TOP - 1.48;
  g.add(plinth);
  g.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  return g;
}

export const FLOOR_Y = Y_TOP - 1.4925;

