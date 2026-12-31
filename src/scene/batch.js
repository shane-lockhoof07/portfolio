// Fewer draw calls for the header scene. The app's modules build everything
// from small separate meshes, which is fine in the app but costs a phone's
// processor most of each frame. These two helpers draw the same picture in
// far fewer calls, without changing the copied modules.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Everything about how a mesh is drawn, except its shape and color. */
function look(mesh) {
  const m = mesh.material;
  return [
    m.type, m.emissive?.getHex(), m.emissiveIntensity, m.roughness, m.metalness, m.side,
    m.transparent, m.opacity, m.wireframe, mesh.castShadow, mesh.receiveShadow,
  ].join();
}

/** @returns {Map<string, THREE.Mesh[]>} */
function groupMeshes(roots, keyOf) {
  const groups = new Map();
  for (const root of roots) {
    root.updateMatrixWorld(true);
    root.traverse((o) => {
      if (!o.isMesh || !o.material.visible) return;
      const key = keyOf(o, root);
      if (key) groups.set(key, [...(groups.get(key) ?? []), o]);
    });
  }
  return groups;
}

/**
 * Welds meshes that never move or change into one mesh per look, with the
 * colors baked into the corners. Uses up the meshes and their geometries, so
 * no two of them may share one.
 * @param {THREE.Object3D[]} roots
 */
export function mergeStatic(roots) {
  const out = new THREE.Group();
  for (const meshes of groupMeshes(roots, look).values()) {
    const [first] = meshes;
    const geometry = mergeGeometries(meshes.map(({ geometry: source, material, matrixWorld }) => {
      const g = source.applyMatrix4(matrixWorld).deleteAttribute('uv');
      const { r, g: green, b } = material.color;
      const colors = new Float32Array(g.attributes.position.count * 3);
      for (let i = 0; i < colors.length; i += 3) colors.set([r, green, b], i);
      return g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }));
    const material = first.material.clone();
    material.color.set(0xffffff);
    material.vertexColors = true;
    const merged = new THREE.Mesh(geometry, material);
    merged.castShadow = first.castShadow;
    merged.receiveShadow = first.receiveShadow;
    // See-through ones here all lie on the ground, under everything else.
    if (material.transparent) merged.renderOrder = -1;
    out.add(merged);
    for (const mesh of meshes) mesh.removeFromParent();
  }
  return out;
}

/**
 * Draws repeated moving parts (every keeper's left foot, say) with one call
 * per part. The original meshes stay in the scene to be animated, but only as
 * positions: they are no longer drawn. Parts are grouped by their app's state
 * and their look now, so call this after the first update. Parts grouped
 * together must go on changing alike, which holds for keepers, aliens and
 * healthy drives: their looks follow that state, and the demo's never changes.
 * See-through parts are left alone, because they need sorting by distance.
 * @param {THREE.Object3D[]} roots
 */
export function instanceMoving(roots) {
  const object = new THREE.Group();
  const batches = [];
  const keyOf = (o, { userData: { service } }) => !o.material.transparent && `${service?.state} ${look(o)} ${o.geometry.type} ${JSON.stringify(o.geometry.parameters)}`;
  for (const meshes of groupMeshes(roots, keyOf).values()) {
    if (meshes.length < 2) continue;
    const [first] = meshes;
    const mixed = meshes.some((m) => !m.material.color.equals(first.material.color));
    let { material } = first;
    if (mixed) {
      material = material.clone();
      material.color.set(0xffffff);
    }
    const batch = new THREE.InstancedMesh(first.geometry, material, meshes.length);
    if (mixed) meshes.forEach((m, i) => batch.setColorAt(i, m.material.color));
    batch.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    batch.castShadow = first.castShadow;
    batch.receiveShadow = first.receiveShadow;
    batch.frustumCulled = false; // its bounds move every frame
    object.add(batch);
    batches.push({ batch, meshes });
    for (const mesh of meshes) mesh.isMesh = false;
  }

  const shown = (o) => {
    for (let p = o; p; p = p.parent) if (!p.visible) return false;
    return true;
  };
  const nowhere = new THREE.Matrix4().makeScale(0, 0, 0);
  return {
    object,
    batches,
    /** Call once a frame, after the scene's world matrices are up to date. */
    sync() {
      for (const { batch, meshes } of batches) {
        batch.visible = false;
        meshes.forEach((m, i) => {
          const on = shown(m);
          if (on) batch.visible = true;
          batch.setMatrixAt(i, on ? m.matrixWorld : nowhere);
        });
        batch.instanceMatrix.needsUpdate = batch.visible;
      }
    },
  };
}
