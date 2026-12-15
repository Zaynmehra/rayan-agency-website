import * as THREE from "three";

let weave: THREE.DataTexture | null = null;

export function getWeaveNormalMap() {
  if (weave) return weave;
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 0.25;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const wx = Math.sin((x / size) * Math.PI * 32);
      const wy = Math.sin((y / size) * Math.PI * 32);
      const over = (Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? wx : wy;
      const n = rnd();
      const i = (y * size + x) * 4;
      data[i] = 128 + (wx * 0.5 + n) * 40;
      data[i + 1] = 128 + (wy * 0.5 + over * 0.2 + n) * 40;
      data[i + 2] = 255;
      data[i + 3] = 255;
    }
  }
  weave = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  weave.wrapS = weave.wrapT = THREE.RepeatWrapping;
  weave.repeat.set(28, 36);
  weave.needsUpdate = true;
  return weave;
}

export function enhanceMaterials(root: THREE.Object3D) {
  const normal = getWeaveNormalMap();
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats) {
      const mat = m as THREE.MeshStandardMaterial;
      if (!mat || !("roughness" in mat)) continue;
      if (mat.name?.startsWith("fabric_") && !mat.normalMap && mesh.geometry.attributes.uv) {
        mat.normalMap = normal;
        mat.normalScale = new THREE.Vector2(0.16, 0.16);
        mat.needsUpdate = true;
      }
      mat.envMapIntensity = mat.name?.startsWith("metal") ? 1.2 : 0.75;
    }
  });
}
