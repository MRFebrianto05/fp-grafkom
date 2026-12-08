import { test, expect } from 'vitest';
import { defaultParams } from '../src/buildings/baleBonder/params.js';
import { validateParams } from '../src/buildings/baleBonder/validate.js';

function withPatch(path, value) {
  const p = structuredClone(defaultParams);
  const keys = path.split('.');
  let o = p;
  for (const k of keys.slice(0, -1)) o = o[k];
  o[keys.at(-1)] = value;
  return p;
}

test('params default valid dan dikembalikan', () => {
  expect(validateParams(defaultParams)).toBe(defaultParams);
});

test('pintu 0,75 m (bisa dilewati mode jalan) dan tangga (usul)', () => {
  expect(defaultParams.door.width).toBe(0.75);
  expect(defaultParams.stairs).toEqual({ width: 1.0, tread: 0.35 });
});

test.each([
  ['footprint.side', -1, /positif/],
  ['stairs.width', 0.5, /tangga/],
  ['plinth.height', 1.5, /tangga/],
  ['posts.perSide', 11, /genap/],
  ['posts.perSide', 2, /tiang/],
  ['door.width', 1.56, /pintu/],
  ['door.height', 1.74, /pintu/],
  ['roof.topHeight', 2.16, /atap/],
  ['roof.topHalfWidth', 4.8, /atap/],
  ['roof.eaveHalfWidth', 3.6, /jorokan/],
  ['wall.height', 2.16, /atap/],
  ['upperRoof.topHalfWidth', 1.92, /atap atas/],
  ['upperRoof.apexHeight', 5.04, /atap atas/],
  ['upperFrame.halfWidth', 1.44, /rangka/],
  ['upperFrame.postsPerSide', 1, /rangka/],
  ['interior.gendang.gap', 5.2, /gendang/], // 2×0,94 + 5,2 > 6,96
  ['interior.gendang.jangatCount', 3, /jangat/], // minimal 4
  ['interior.gendang.jangatCount', 12.5, /jangat/], // bilangan bulat
  ['interior.penyangga.inset', 0.45, /penyangga/], // bantalan harus di bawah badan, di antara cincin
  ['interior.penyangga.depth', 0.5, /penyangga/], // lebih lebar dari diameter gendang terkecil
  ['interior.penyangga.wallGap', 3.0, /gendang/], // gendang lewat tengah ruangan
  ['interior.pemantok.ballRadius', 0.005, /pemantok/], // bulatan harus lebih besar dari gagang
  ['interior.gantungan.gendangGap', 1.0, /gantungan/], // tiang kanan lewat dinding kanan (3,96 > 3,48)
  ['interior.gantungan.ropeOffset', 0.4, /gantungan/], // tali di luar lingkar gong terkecil (0,355)
  ['interior.gantungan.clearance', 1.0, /gantungan/], // balok atas lewat atas dinding (2,885 >= 2,82)
  ['interior.gong.beleq.pencon', 0.8, /gong/], // pencon lebih besar dari gong
  ['interior.pemantokGong.headRadius', 0.01, /pemukul gong/], // kepala harus lebih besar dari gagang
  ['interior.baleReyong.gendangGap', 1.0, /petuk/], // petuk lewat dinding kiri (−3,825 < −3,48)
  ['interior.petuk.pencon', 0.3, /petuk/], // pencon lebih besar dari petuk
  ['interior.reyong.sizes.0.pencon', 0.3, /reyong/], // pencon lebih besar dari reyong
  ['interior.tabuh.wrapRadius', 0.005, /tabuh/], // lilitan harus lebih besar dari gagang
  ['interior.kenceng.boss', 0.3, /kenceng/], // tonjolan lebih besar dari lempeng
  ['interior.rincik.boss', 0.2, /rincik/],
  ['interior.kenceng.pairs', 1.5, /kenceng/], // jumlah pasang harus bilangan bulat
  ['interior.kenceng.pairs', 20, /meja/], // meja lewat dinding depan
  ['interior.meja.top', 0.4, /meja/], // daun meja lebih tebal dari tinggi meja
])('%s = %s ditolak', (path, value, msg) => {
  expect(() => validateParams(withPatch(path, value))).toThrow(msg);
});

test('reyong harus empat', () => {
  const p = structuredClone(defaultParams);
  p.interior.reyong.sizes.pop();
  expect(() => validateParams(p)).toThrow(/reyong/);
});

test('pesan diawali nama bangunan', () => {
  expect(() => validateParams(withPatch('footprint.side', -1))).toThrow(/^Params Bale Bonder tidak valid:/);
});
