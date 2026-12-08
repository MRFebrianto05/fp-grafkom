import { test, expect } from 'vitest';
import * as THREE from 'three';
import { isClick, isShown, pickPart, pickWithin, WALK_PICK_DISTANCE } from '../src/interaction/pick.js';
import { setCutaway } from '../src/interaction/cutaway.js';
import { build } from '../src/buildings/baleTani/build.js';

const b = build();
b.updateMatrixWorld(true);

/** Sinar dari atas lurus ke bawah di (x, z), hasil dipilih lewat pickPart. */
function pickAt(x, z) {
  const ray = new THREE.Raycaster(new THREE.Vector3(x, 10, z), new THREE.Vector3(0, -1, 0));
  return pickPart(ray.intersectObject(b, true));
}

test('isClick: geser sampai 5 px masih klik, lebih dari itu seret', () => {
  expect(isClick({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(true);
  expect(isClick({ x: 0, y: 0 }, { x: 4, y: 4 })).toBe(false);
});

test('isShown: objek dan semua leluhurnya harus terlihat', () => {
  const parent = new THREE.Group();
  const child = new THREE.Group();
  parent.add(child);
  expect(isShown(child)).toBe(true);
  parent.visible = false;
  expect(isShown(child)).toBe(false);
});

test('atap terlihat: sinar dari atas mengenai atap', () => {
  setCutaway([b], false);
  expect(pickAt(0, 0.8).part.id).toBe('atap');
});

test('atap disembunyikan: sinar yang sama memilih benda interior (bukan atap)', () => {
  setCutaway([b], true);
  expect(pickAt(0, 0.8).part.id).toBe('anak-tangga');
  expect(pickAt(1.77, -0.45).part.id).toBe('geguluq');
  expect(pickAt(2.225, -0.75).part.id).toBe('kasur');
  expect(pickAt(-2.475, -1.74).part.id).toBe('sempare');
  setCutaway([b], false);
});

test('pickPart: kosong → null; yang terlihat pertama tanpa id menghalangi → null', () => {
  expect(pickPart([])).toBeNull();
  const noId = new THREE.Mesh();
  const withId = new THREE.Mesh();
  withId.userData = { id: 'x' };
  expect(pickPart([{ object: noId }, { object: withId }])).toBeNull();
  const hidden = new THREE.Mesh();
  hidden.visible = false;
  expect(pickPart([{ object: hidden }, { object: withId }])).toEqual({ object: withId, part: withId.userData });
});

/** Hit buatan: mesh terlihat dengan `userData` tertentu, pada jarak tertentu. */
const hitAt = (distance, userData) => {
  const object = new THREE.Mesh();
  object.userData = userData;
  return { object, distance };
};

test('pickWithin: bagian dalam jarak bidik dipilih, yang lebih jauh tidak', () => {
  expect(WALK_PICK_DISTANCE).toBe(4);
  expect(pickWithin([hitAt(2, { id: 'gendang-mame' })], 4).part.id).toBe('gendang-mame');
  expect(pickWithin([hitAt(5, { id: 'gendang-mame' })], 4)).toBeNull();
});

test('pickWithin: benda terdekat menghalangi (dinding menang, mesh tanpa id = null)', () => {
  expect(pickWithin([hitAt(1, { id: 'dinding' }), hitAt(2, { id: 'gendang-mame' })], 4).part.id).toBe('dinding');
  expect(pickWithin([hitAt(1, {}), hitAt(2, { id: 'gendang-mame' })], 4)).toBeNull();
});
