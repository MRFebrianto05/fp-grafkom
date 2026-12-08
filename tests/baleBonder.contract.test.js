import { test, expect } from 'vitest';
import * as THREE from 'three';
import { build } from '../src/buildings/baleBonder/build.js';
import { defaultParams } from '../src/buildings/baleBonder/params.js';
import { wallPostPositions, upperFramePositions, upperEaveHeight, stairBlocks } from '../src/buildings/baleBonder/layout.js';

const g = build();
g.updateMatrixWorld(true);
const box = (o) => new THREE.Box3().setFromObject(o);
const meshesIn = (name) => {
  const out = [];
  g.getObjectByName(name).traverse((o) => o.isMesh && out.push(o));
  return out;
};
const instancedById = (id) => {
  const out = [];
  g.traverse((o) => o.isInstancedMesh && o.userData.id === id && out.push(o));
  return out;
};

test('identitas dan lima group', () => {
  expect(g.name).toBe('baleBonder');
  expect(g.userData).toEqual({ id: 'baleBonder', namaIndonesia: 'Bale Bonder', namaSasak: null });
  for (const n of ['Foundation', 'Structure', 'Walls', 'Roof', 'Interior']) {
    expect(g.children.find((c) => c.name === n)).toBeDefined();
  }
});

test('Interior: lantai, penyangga, sepasang gendang, pemantok, gantungan gong, gong, kempur, pemukul gong, bale reyong, reyong, petuk, tabuh, meja kenceng, kenceng, rincik', () => {
  const i = g.getObjectByName('Interior');
  expect(i.children.map((c) => c.name)).toEqual(['Lantai', 'Penyangga', 'GendangMame', 'GendangNine', 'Pemantok', 'GantunganGong', 'GongBeleq', 'Kempur', 'PemantokGong', 'BaleReyong', 'Reyong', 'Petuk', 'Tabuh', 'MejaKenceng', 'Kenceng', 'Rincik']);
  const lantai = i.getObjectByName('Lantai');
  expect(lantai.userData.id).toBeUndefined();
  expect(box(lantai).min.y).toBeCloseTo(0.965, 3);
  const b = box(i);
  for (const a of ['x', 'z']) {
    expect(b.max[a]).toBeLessThanOrEqual(3.48 + 1e-6);
    expect(b.min[a]).toBeGreaterThanOrEqual(-3.48 - 1e-6);
  }
  expect(b.min.y).toBeGreaterThanOrEqual(0.965 - 1e-6);
});

test('semua mesh gendang memakai id gendangnya; Jangat 12; hanya lantai, tutup pondasi, dan tangga yang walkable', () => {
  for (const [name, id] of [['GendangMame', 'gendang-mame'], ['GendangNine', 'gendang-nine']]) {
    const ms = meshesIn(name);
    expect(ms.length).toBeGreaterThan(0);
    for (const m of ms) expect(m.userData.id).toBe(id);
    expect(ms.find((m) => m.name === 'Jangat').count).toBe(12);
  }
  const walkable = [];
  g.traverse((o) => {
    if (!o.isMesh) return;
    expect(o.userData.passable).toBeFalsy();
    if (o.userData.walkable) walkable.push(o.name || o.userData.id);
  });
  expect(walkable.sort()).toEqual(['Lantai', 'Tangga', 'pondasi']);
});

test('semua mesh gong/kempur memakai id-nya; gong menghadap pintu (+Z) dan tidak tenggelam di dinding', () => {
  for (const [name, id] of [['GongBeleq', 'gong-beleq'], ['Kempur', 'kempur']]) {
    const ms = meshesIn(name);
    expect(ms.length).toBeGreaterThan(0);
    for (const m of ms) expect(m.userData.id).toBe(id);
  }
  for (const [name, id] of [['GantunganGong', 'gantungan-gong'], ['PemantokGong', 'pemantok-gong']]) {
    const ms = meshesIn(name);
    expect(ms.length).toBeGreaterThan(0);
    for (const m of ms) expect(m.userData.id).toBe(id);
  }
  expect(g.getObjectByName('GantunganGong').count).toBe(5);
  const b = box(g.getObjectByName('GongBeleq'));
  expect(b.min.z).toBeCloseTo(-3.38, 3);
  expect(b.max.z).toBeCloseTo(-3.38 + 0.14 + 0.05, 3);
  expect(b.min.x).toBeCloseTo(1.5, 3);
  expect(b.max.x).toBeCloseTo(2.22, 3);
});

test('reyong dan petuk: id-nya, pencon di atas, berdiri di atas bale reyong / lantai', () => {
  for (const [name, id] of [['BaleReyong', 'bale-reyong'], ['Reyong', 'reyong'], ['Petuk', 'petuk'], ['Tabuh', 'tabuh-reyong']]) {
    const ms = meshesIn(name);
    expect(ms.length).toBeGreaterThan(0);
    for (const m of ms) expect(m.userData.id).toBe(id);
  }
  expect(meshesIn('Reyong')).toHaveLength(4);
  expect(g.getObjectByName('BaleReyong').count).toBe(2);
  const r = box(g.getObjectByName('Reyong'));
  expect(r.min.y).toBeCloseTo(1.215, 3);
  expect(r.max.y).toBeCloseTo(1.215 + 0.097 + 0.03, 3); // reyong 3 tertinggi
  expect(r.max.x).toBeCloseTo(-1.37, 3);
  expect(r.min.x).toBeCloseTo(-2.545, 3);
  const k = box(g.getObjectByName('Petuk'));
  expect(k.min.y).toBeCloseTo(0.965, 3);
  expect(k.max.y).toBeCloseTo(1.115, 3);
});

test('kenceng dan rincik: id-nya, tonjolan di atas, berdiri di atas meja kenceng', () => {
  for (const [name, id] of [['MejaKenceng', 'meja-kenceng'], ['Kenceng', 'kenceng'], ['Rincik', 'rincik']]) {
    const ms = meshesIn(name);
    expect(ms.length).toBeGreaterThan(0);
    for (const m of ms) expect(m.userData.id).toBe(id);
  }
  expect(g.getObjectByName('MejaKenceng').count).toBe(5);
  expect(meshesIn('Kenceng')).toHaveLength(4);
  expect(meshesIn('Rincik')).toHaveLength(2);
  const kc = box(g.getObjectByName('Kenceng'));
  expect(kc.min.y).toBeCloseTo(1.315, 3);
  expect(kc.max.y).toBeCloseTo(1.36, 3);
  expect(kc.min.x).toBeCloseTo(-3.39, 3);
  expect(kc.max.x).toBeCloseTo(-2.81, 3);
  expect(kc.min.z).toBeCloseTo(-2.745, 3);
  expect(kc.max.z).toBeCloseTo(-2.165, 3);
  const rc = box(g.getObjectByName('Rincik'));
  expect(rc.min.y).toBeCloseTo(1.315, 3);
  expect(rc.max.y).toBeCloseTo(1.336, 3);
});

test('id bagian tetap, tiap mesh punya 4 kunci', () => {
  const ids = new Set();
  g.traverse((o) => {
    if (o.isMesh && o.userData.id) {
      for (const k of ['id', 'namaIndonesia', 'namaSasak', 'fungsi']) expect(k in o.userData).toBe(true);
      ids.add(o.userData.id);
    }
  });
  expect([...ids].sort()).toEqual(['atap', 'atap-atas', 'bale-reyong', 'dinding', 'gantungan-gong', 'gendang-mame', 'gendang-nine', 'gong-beleq', 'jurai', 'kempur', 'kenceng', 'meja-kenceng', 'pemantok', 'pemantok-gong', 'penyangga-gendang', 'petuk', 'pondasi', 'reyong', 'rincik', 'tabuh-reyong', 'tiang']);
});

test('44 tiang; dua tiang tengah depan menjadi kusen', () => {
  const ps = wallPostPositions(defaultParams);
  expect(ps).toHaveLength(44);
  expect(new Set(ps.map(([x, z]) => `${x.toFixed(3)},${z.toFixed(3)}`)).size).toBe(44);
  const front = ps.filter(([, z]) => Math.abs(z - 3.51) < 1e-6).map(([x]) => x);
  expect(front).toHaveLength(12);
  for (const x of [-0.465, 0.465]) expect(front.some((v) => Math.abs(v - x) < 1e-6)).toBe(true);
  expect(front.every((v) => Math.abs(v) > 0.435)).toBe(true);
  expect(instancedById('tiang').map((m) => m.count)).toEqual([44]);
});

test('rangka atap atas 8 tiang + 8 balok, 4 jurai', () => {
  expect(upperFramePositions(defaultParams)).toHaveLength(8);
  expect(upperEaveHeight(defaultParams)).toBeCloseTo(5.124, 9);
  expect(instancedById('jurai').map((m) => m.count)).toEqual([4]);
  const frame = instancedById('atap-atas');
  expect(frame.map((m) => m.count)).toEqual([16]);
  expect(box(frame[0]).min.y).toBeCloseTo(4.68, 6); // berdiri di puncak atap utama
  expect(box(frame[0]).max.y).toBeGreaterThan(5.124 - 0.144); // sampai ke sisi bawah atap atas
});

test('pintu benar-benar terbuka', () => {
  const pts = [new THREE.Vector3(0, 1.56, 3.51), new THREE.Vector3(0, 2.22, 3.51)];
  const solid = [...meshesIn('Walls'), ...meshesIn('Structure')].filter((m) => !m.isInstancedMesh);
  expect(solid.length).toBeGreaterThan(0);
  for (const m of solid) for (const p of pts) expect(box(m).containsPoint(p)).toBe(false);
});

test('panel tidak mengisi pita kusen dan ambang', () => {
  const pts = [[-0.465, 1.68, 3.51], [0.465, 1.68, 3.51], [0, 2.37, 3.51]].map((p) => new THREE.Vector3(...p));
  for (const m of meshesIn('Walls')) for (const p of pts) expect(box(m).containsPoint(p)).toBe(false);
});

test('muka panel mundur dari tiang', () => {
  expect(box(g.getObjectByName('Walls')).max.z).toBeCloseTo(3.54, 6);
  expect(box(g.getObjectByName('Structure')).max.z).toBeCloseTo(3.6, 6);
});

test('bounding box ≈ params', () => {
  const b = box(g);
  expect(b.min.y).toBeCloseTo(0, 3);
  expect(b.max.y).toBeCloseTo(6.0, 1);
  expect(b.max.x - b.min.x).toBeGreaterThan(9.84);
  expect(b.max.x - b.min.x).toBeLessThan(10.08);
});

test('ukuran dari params, bukan hard-code', () => {
  const p = structuredClone(defaultParams);
  p.footprint.side = 7.68;
  p.roof.eaveHalfWidth = 4.92;
  const wider = build(p);
  wider.updateMatrixWorld(true);
  expect(box(wider.getObjectByName('Walls')).max.x).toBeCloseTo(3.78, 6);
});

test('params tidak valid ditolak', () => {
  const p = structuredClone(defaultParams);
  p.door.width = 3.6;
  expect(() => build(p)).toThrow(/pintu/);
});

test('material dibagi', () => {
  const mats = new Set();
  g.traverse((o) => o.material && mats.add(o.material));
  expect(mats.size).toBeLessThanOrEqual(11); // + iron (gong), cloth (kepala pemukul gong), bronze (reyong, petuk)
});

test('tangga depan: dua balok + pengisi, tiga anak tangga sama tinggi, pijakan terlihat 0,35', () => {
  const { plinth, stairs } = defaultParams;
  const half = 3.6, rise = plinth.height / 3;
  const zFace = (h) => half + plinth.batter * (1 - h / plinth.height);
  const blocks = stairBlocks(defaultParams);
  expect(blocks).toHaveLength(3);
  const edges = blocks.map(({ position: [x, y, z], size: [w, h, d] }) => ({ x, w, y0: y - h / 2, y1: y + h / 2, z0: z - d / 2, z1: z + d / 2 }));
  const [upper, lower, filler] = edges;
  expect(upper.y1).toBeCloseTo(2 * rise, 6);
  expect(lower.y1).toBeCloseTo(rise, 6);
  for (const b of [upper, lower]) expect(b.y0).toBeCloseTo(0, 6);
  // Pengisi: dari atas balok atas sampai permukaan pondasi, menutup muka miring di depan tangga.
  expect(filler.y0).toBeCloseTo(2 * rise, 6);
  expect(filler.y1).toBeCloseTo(plinth.height, 6);
  expect(filler.z0).toBeCloseTo(half, 6);
  expect(filler.z1).toBeCloseTo(zFace(2 * rise), 6);
  for (const b of edges) {
    expect(b.x).toBeCloseTo(0, 6);
    expect(b.w).toBeCloseTo(stairs.width, 6);
  }
  expect(upper.z0).toBeCloseTo(half, 6);
  expect(upper.z1).toBeCloseTo(zFace(2 * rise) + stairs.tread, 6);
  expect(lower.z0).toBeCloseTo(upper.z1, 6);
  expect(lower.z1).toBeCloseTo(zFace(2 * rise) + 2 * stairs.tread, 6);
  expect(lower.z1).toBeCloseTo(4.38, 6);
});

test('tangga, tutup pondasi, dan lantai boleh diinjak; sisi pondasi tidak', () => {
  const tangga = g.getObjectByName('Tangga');
  expect(tangga.isInstancedMesh).toBe(true);
  expect(tangga.count).toBe(3);
  expect(tangga.userData).toMatchObject({ id: 'pondasi', walkable: true });
  const pondasi = meshesIn('Foundation').filter((m) => !m.isInstancedMesh);
  expect(pondasi.filter((m) => m.userData.walkable === true)).toHaveLength(1); // tutup atas
  expect(pondasi.filter((m) => m.userData.walkable !== true)).toHaveLength(1); // sisi miring
  expect(g.getObjectByName('Lantai').userData.walkable).toBe(true);
});
