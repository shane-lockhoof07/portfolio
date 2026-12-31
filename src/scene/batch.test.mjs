// npm test
// The moon-base modules are copied from another repo. This checks that what
// batch.js assumes about them still holds after a new copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { mergeStatic, instanceMoving } from './batch.js';
import { offlineDoc } from './moon-base/services.js';
import { createKeeper, updateKeeper, updateSocial } from './moon-base/characters.js';
import { createPadStructures } from './moon-base/buildings.js';
import { createGround, createHabitat, computePlots } from './moon-base/base.js';

const services = offlineDoc(true).apps;
const plots = computePlots(services);
const meshesIn = (root) => {
  const found = [];
  root.traverse((o) => { if (o.isMesh) found.push(o); });
  return found;
};
const corners = (meshes) => meshes.reduce((sum, m) => sum + m.geometry.attributes.position.count, 0);

test('the board keeps every corner and its lamps in far fewer meshes', () => {
  const board = [createGround(), ...services.map((s, i) => createHabitat(s, plots[i]).add(createPadStructures(s, plots[i])))];
  const before = board.flatMap(meshesIn);
  const [count, total] = [before.length, corners(before)];
  const box = new THREE.Box3();
  for (const root of board) box.expandByObject(root);

  const merged = mergeStatic(board);
  const after = meshesIn(merged);
  assert.ok(after.length < count / 8, `${count} meshes became ${after.length}`);
  assert.equal(corners(after), total);
  assert.equal(board.flatMap(meshesIn).length, 0);
  assert.ok(board.slice(1).some((h) => h.userData.lamp?.parent === h));
  const now = new THREE.Box3().setFromObject(merged);
  assert.ok(now.min.distanceTo(box.min) < 0.01 && now.max.distanceTo(box.max) < 0.01);
});

test('parts drawn together go on looking alike, and follow their keepers', () => {
  const cast = new THREE.Group();
  const keepers = services.map((s, i) => {
    const k = createKeeper(s);
    k.position.set(plots[i].x, 0, plots[i].z);
    cast.add(k);
    return k;
  });
  const step = (t, dt) => {
    updateSocial(keepers, t);
    keepers.forEach((k, i) => updateKeeper(k, t, dt, plots[i]));
    cast.updateMatrixWorld();
  };
  step(0, 0);
  const before = meshesIn(cast).length;
  const moving = instanceMoving(keepers);
  assert.ok(meshesIn(cast).length + moving.object.children.length < before / 3);

  const matrix = new THREE.Matrix4();
  for (let t = 0.05; t < 20; t += 0.05) {
    step(t, 0.05);
    moving.sync();
    for (const { batch, meshes } of moving.batches) {
      meshes.forEach((mesh, i) => {
        const m = mesh.material;
        assert.equal(m.emissive.getHex(), batch.material.emissive.getHex());
        assert.equal(m.emissiveIntensity, batch.material.emissiveIntensity);
        assert.equal(m.opacity, batch.material.opacity);
        batch.getMatrixAt(i, matrix);
        if (batch.visible && matrix.determinant()) assert.ok(matrix.elements.every((e, j) => Math.abs(e - mesh.matrixWorld.elements[j]) < 1e-4));
      });
    }
  }
});
