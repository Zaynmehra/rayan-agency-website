import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { buildGarment, buildHanger, buildMannequin, Y_TOP, FLOOR_Y } from "./garments.js";

const canvas = document.createElement("canvas");
document.body.appendChild(canvas);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

function lights(scene, o = {}) {
  scene.environment = envTex;
  scene.environmentIntensity = o.env ?? 0.55;
  const key = new THREE.DirectionalLight(o.keyColor ?? "#ffffff", o.key ?? 2.4);
  key.position.set(...(o.keyPos ?? [1.6, 2.6, 2.2]));
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -2;
  key.shadow.camera.right = 2;
  key.shadow.camera.top = 2;
  key.shadow.camera.bottom = -2;
  key.shadow.bias = -0.0004;
  key.shadow.radius = 6;
  scene.add(key);
  const rim = new THREE.DirectionalLight(o.rimColor ?? "#cfd8ff", o.rim ?? 1.2);
  rim.position.set(-2, 1.5, -2.5);
  scene.add(rim);
  const fill = new THREE.HemisphereLight(o.sky ?? "#ffffff", o.ground ?? "#444444", o.fill ?? 0.5);
  scene.add(fill);
}

function shadowFloor(scene, y, opacity = 0.22) {
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = y;
  floor.receiveShadow = true;
  scene.add(floor);
}

function snap(w, h) {
  renderer.setPixelRatio(1);
  renderer.setSize(w, h, false);
  return renderer.domElement.toDataURL("image/png");
}

function camFor(w, h, fov, pos, target) {
  const cam = new THREE.PerspectiveCamera(fov, w / h, 0.01, 50);
  cam.position.set(...pos);
  cam.lookAt(new THREE.Vector3(...target));
  return cam;
}

function backdrop(scene, color, fog) {
  scene.background = new THREE.Color(color);
  if (fog) scene.fog = new THREE.Fog(color, fog[0], fog[1]);
}

function snow(scene, count = 900, area = [6, 4, 4], color = "#ffffff") {
  const g = new THREE.SphereGeometry(0.006, 6, 4);
  const mesh = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 }), count);
  const d = new THREE.Object3D();
  let s = 1;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < count; i++) {
    d.position.set((rnd() - 0.5) * area[0], FLOOR_Y + rnd() * area[1], (rnd() - 0.5) * area[2]);
    const k = 0.5 + rnd() * 1.5;
    d.scale.setScalar(k);
    d.updateMatrix();
    mesh.setMatrixAt(i, d.matrix);
  }
  scene.add(mesh);
}

function solidFloor(scene, color, y = FLOOR_Y, rough = 0.9) {
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color, roughness: rough }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = y;
  floor.receiveShadow = true;
  scene.add(floor);
}

const VIEWS = {
  front: { yaw: 0, pos: [0, Y_TOP - 0.2, 2.1], target: [0, Y_TOP - 0.24, 0], fov: 30 },
  back: { yaw: Math.PI, pos: [0, Y_TOP - 0.2, 2.1], target: [0, Y_TOP - 0.24, 0], fov: 30 },
  threeq: { yaw: -0.65, pos: [0, Y_TOP - 0.16, 2.1], target: [0, Y_TOP - 0.24, 0], fov: 30 },
  detail: { yaw: -0.25, pos: [0.05, Y_TOP + 0.02, 0.85], target: [0.0, Y_TOP - 0.08, 0], fov: 30 },
};

function productScene(job) {
  const scene = new THREE.Scene();
  lights(scene, { env: 0.42, ...(job.lights ?? {}) });
  const root = new THREE.Group();
  const garment = buildGarment(job.spec, { textures: true });
  root.add(garment);
  if (job.hanger !== false) root.add(buildHanger());
  const v = VIEWS[job.view ?? "front"];
  root.rotation.y = v.yaw;
  scene.add(root);
  const H = job.spec.length ?? 0.62;
  shadowFloor(scene, Y_TOP - H - 0.12, 0.18);
  const extra = Math.max(0, H - 0.62);
  const pos = [...v.pos];
  const target = [...v.target];
  if (job.view !== "detail") {
    pos[2] += extra * 1.8;
    pos[1] -= extra * 0.5;
    target[1] -= extra * 0.5;
  }
  return { scene, camera: camFor(job.w, job.h, v.fov, pos, target) };
}

function storyScene(job) {
  const scene = new THREE.Scene();
  lights(scene, { key: 2.2, env: 0.6 });
  const root = new THREE.Group();
  if (job.mannequin) root.add(buildMannequin());
  if (job.garment) root.add(buildGarment(job.spec, { textures: true }));
  root.rotation.y = job.yaw ?? 0;
  scene.add(root);
  shadowFloor(scene, FLOOR_Y - 0.02, 0.2);
  return { scene, camera: camFor(job.w, job.h, job.fov ?? 26, job.pos ?? [0, -0.1, 4.2], job.target ?? [0, -0.12, 0]) };
}

function editorialScene(job) {
  const scene = new THREE.Scene();
  backdrop(scene, job.bg, job.fog);
  lights(scene, job.lights ?? {});
  solidFloor(scene, job.floor ?? job.bg, FLOOR_Y - 0.02, job.floorRough ?? 0.95);
  for (const item of job.items) {
    const g = new THREE.Group();
    if (item.mannequin) g.add(buildMannequin({ color: item.mannequinColor }));
    if (item.spec) g.add(buildGarment(item.spec, { textures: true }));
    if (item.hanger) g.add(buildHanger());
    g.position.set(...(item.pos ?? [0, 0, 0]));
    g.rotation.y = item.yaw ?? 0;
    if (item.scale) g.scale.setScalar(item.scale);
    scene.add(g);
  }
  if (job.rail) {
    const mat = new THREE.MeshStandardMaterial({ color: "#1d1d1d", metalness: 0.9, roughness: 0.3 });
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, job.rail.length, 16), mat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(job.rail.x ?? 0, Y_TOP + 0.16, job.rail.z ?? 0);
    bar.castShadow = true;
    scene.add(bar);
    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, Y_TOP + 0.16 - FLOOR_Y, 16), mat);
      post.position.set((job.rail.x ?? 0) + (s * job.rail.length) / 2, (Y_TOP + 0.16 + FLOOR_Y) / 2, job.rail.z ?? 0);
      post.castShadow = true;
      scene.add(post);
    }
  }
  if (job.snow) snow(scene, job.snow, [7, 3.2, 5], job.snowColor);
  if (job.panels) {
    for (const p of job.panels) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(...p.size), new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.9 }));
      m.position.set(...p.pos);
      m.rotation.y = p.yaw ?? 0;
      m.receiveShadow = true;
      m.castShadow = true;
      scene.add(m);
    }
  }
  return { scene, camera: camFor(job.w, job.h, job.fov ?? 30, job.pos, job.target) };
}

window.renderJob = async (job) => {
  renderer.toneMappingExposure = job.exposure ?? 1.0;
  let built;
  if (job.kind === "product") built = productScene(job);
  else if (job.kind === "story") built = storyScene(job);
  else built = editorialScene(job);
  renderer.setPixelRatio(1);
  renderer.setSize(job.w, job.h, false);
  renderer.setClearColor(0x000000, 0);
  renderer.render(built.scene, built.camera);
  const url = renderer.domElement.toDataURL("image/png");
  built.scene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
  });
  return url;
};

window.exportGlb = async (spec) => {
  const scene = new THREE.Scene();
  const root = new THREE.Group();
  root.name = "RayanJacket";
  root.add(buildGarment(spec, { textures: false, lowPoly: true }));
  root.add(buildHanger());
  root.position.y = -(Y_TOP - (spec.length ?? 0.62) / 2);
  scene.add(root);
  const exporter = new GLTFExporter();
  const buf = await exporter.parseAsync(scene, { binary: true });
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
};

window.__ready = true;
void snap;
