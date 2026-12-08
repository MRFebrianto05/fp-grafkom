// Mode jalan masuk rumah: raycast ke mesh bangunan sungguhan (Bale Tani dan Bale Bonder).
import { test, expect } from 'vitest';
import * as THREE from 'three';
import { build as buildTani } from '../src/buildings/baleTani/build.js';
import { build as buildBonder } from '../src/buildings/baleBonder/build.js';
import { createWalkWorld } from '../src/interaction/walkWorld.js';
import { updateWalkState, WALK_CONFIG } from '../src/interaction/walk.js';
import { setCutaway } from '../src/interaction/cutaway.js';

const C = WALK_CONFIG;
const NONE = { forward: false, back: false, left: false, right: false, run: false, yaw: 0 };
const fwd = { ...NONE, forward: true };

const tani = buildTani();
tani.updateMatrixWorld(true);
const world = createWalkWorld([tani]);

/** Jalan 60×/detik; `onStep(state)` dipanggil tiap frame. */
function walk(w, from, input, seconds, onStep = () => {}) {
  let s = { vx: 0, vz: 0, ...from };
  for (let t = 0; t < seconds; t += 1 / 60) {
    s = updateWalkState(s, input, 1 / 60, C, w);
    onStep(s);
  }
  return s;
}

test('konfigurasi: nilai baru mode jalan masuk rumah', () => {
  expect(C).toMatchObject({ maxStep: 0.4, kneeOffset: 0.05, headClear: 0.15, minEye: 0.6, eyeRate: 10, sideRay: 0.5 });
});

test('masuk lewat pintu depan sampai bale-dalem: menaiki undakan, lantai, anak tangga; menunduk di pintu sekat', () => {
  const levels = new Set();
  let minClear = Infinity, maxClear = 0;
  const end = walk(world, { x: 0.1, z: 4, y: 0, eye: 1.6 }, fwd, 8, (s) => {
    levels.add(Math.round(s.y * 100) / 100);
    minClear = Math.min(minClear, s.eye - s.y);
    maxClear = Math.max(maxClear, s.eye - s.y);
  });
  expect(end.y).toBeCloseTo(1.2, 2);
  expect(Math.abs(end.z + 1.55)).toBeLessThan(0.06); // berhenti di depan ampera
  expect(minClear).toBeGreaterThanOrEqual(0.6 - 1e-6);
  expect(minClear).toBeLessThanOrEqual(0.66);
  for (const y of [0.25, 0.6, 0.75, 0.9, 1.05]) expect(levels.has(y), `pernah di y=${y}`).toBe(true);
});

test('Review Focus 1: tidak keluar lewat jendela; sekat bale-dalem menahan di jalur samping', () => {
  const jendela = walk(world, { x: 1.6, z: 4, y: 0, eye: 1.6 }, fwd, 6);
  expect(jendela.z).toBeGreaterThanOrEqual(2.5);
  expect(jendela.y).toBeCloseTo(0.25, 2);
  const sekat = walk(world, { x: 2, z: 1.2, y: 0.75, eye: 2.35 }, fwd, 5);
  expect(sekat.z).toBeGreaterThanOrEqual(0.55 + 0.3 - 0.05);
  expect(sekat.y).toBeCloseTo(0.75, 2);
});

test('Review Focus 2: kasur/balai tidak bisa dinaiki', () => {
  const end = walk(world, { x: 1.2, z: -0.45, y: 1.2, eye: 2.8 }, { ...fwd, yaw: -Math.PI / 2 }, 3);
  expect(end.x).toBeLessThanOrEqual(1.46);
  expect(end.y).toBeCloseTo(1.2, 2);
});

test('Review Focus 3: tinggi langit-langit (atap, keluquq, pintu sekat, kusen) dan potong atap', () => {
  expect(world.ceilingAt(0, -1.9, 1.25)).toBeCloseTo(2.656, 2);
  expect(world.ceilingAt(0.1, 1.47, 0.8)).toBeCloseTo(2.11, 2);
  expect(world.ceilingAt(0.1, 0.52, 1.25)).toBeCloseTo(2.0, 2);
  expect(world.ceilingAt(0.1, 2.25, 0.65)).toBeCloseTo(1.8, 2);
  setCutaway([tani], true);
  try {
    expect(world.ceilingAt(0, -1.9, 1.25)).toBe(Infinity);
  } finally {
    setCutaway([tani], false);
  }
});

test('floorAt: tanah di luar bangunan, permukaan walkable/tidak di dalam', () => {
  expect(world.floorAt(10, 10, 5)).toEqual({ y: 0, walkable: true });
  const petaran = world.floorAt(0.1, 2.0, 2);
  expect(petaran.walkable).toBe(true);
  expect(petaran.y).toBeCloseTo(0.6, 2);
  const atap = world.floorAt(0, 0, 8);
  expect(atap.walkable).toBe(false);
  expect(atap.y).toBeGreaterThan(2.5);
});

const bonder = buildBonder();
bonder.updateMatrixWorld(true);
const bonderWorld = createWalkWorld([bonder]);

test('Bale Bonder bisa dimasuki: naik tangga, lewat pintu (juga agak menyerong), berdiri di lantai', () => {
  for (const x of [0, 0.2, -0.2]) {
    const end = walk(bonderWorld, { x, z: 6, y: 0, eye: 1.6 }, fwd, 8);
    expect(end.y, `x = ${x}`).toBeCloseTo(0.965, 2);
    expect(end.z, `x = ${x}`).toBeLessThan(3);
  }
});

test('Bale Bonder: berhenti di depan gendang dan penyangganya, tidak menembus', () => {
  const box = new THREE.Box3();
  for (const n of ['Penyangga', 'GendangMame', 'GendangNine', 'Pemantok']) box.expandByObject(bonder.getObjectByName(n));
  const end = walk(bonderWorld, { x: 0, z: 6, y: 0, eye: 1.6 }, fwd, 8);
  expect(end.z).toBeGreaterThan(box.max.z);
});

test('Bale Bonder: pondasi tidak bisa dipanjat di luar tangga', () => {
  const end = walk(bonderWorld, { x: 2, z: 6, y: 0, eye: 1.6 }, fwd, 5);
  expect(end.y).toBe(0);
  expect(end.z).toBeGreaterThan(3.6);
});

test('daun pintu depan yang terbuka tidak menghalangi: jalur lurus di tengah dan sisi kiri pintu tetap sampai bale-dalem', () => {
  for (const x of [-0.2, -0.1, 0]) {
    const end = walk(world, { x, z: 4, y: 0, eye: 1.6 }, fwd, 10);
    expect(end.y, `x = ${x}`).toBeCloseTo(1.2, 2);
  }
});

test('kepala tidak menembus atap miring: langit-langit dicek di seluruh lingkar badan, bukan hanya di atas pusat', () => {
  // Berdiri di belakang bale-dalem (depan ampera); atap belakang turun ke 2,39 di dinding belakang.
  const end = walk(world, { x: 0.1, z: 4, y: 0, eye: 1.6 }, fwd, 8);
  const r = C.radius;
  for (const [ox, oz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) {
    expect(end.eye, `titik (${ox}, ${oz})`).toBeLessThanOrEqual(world.ceilingAt(end.x + ox, end.z + oz, end.y + C.minEye) - C.headClear + 1e-9);
  }
});
