// Validasi params Bale Bonder (fungsi murni). Melempar Error berbahasa Indonesia; mengembalikan params bila valid.
import { upperEaveHeight } from './layout.js';
import { FLOOR_LIFT, interiorLayout } from './interiorLayout.js';
import { pyramidHeightAt } from '../../shared/roofMath.js';

function fail(msg) {
  throw new Error(`Params Bale Bonder tidak valid: ${msg}`);
}

function checkPositive(obj, prefix = '') {
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') checkPositive(v, path);
    else if (typeof v !== 'number' || !Number.isFinite(v)) fail(`"${path}" harus berupa angka`);
    else if (v <= 0) fail(`"${path}" harus positif (sekarang ${v})`);
  }
}

/** Interior: sepasang gendang beleq di penyangga, dengan pemantok. */
function validateInterior(p) {
  const { footprint: { side }, wall, interior: { gendang: g, penyangga: s, pemantok: m, gong, gantungan: t, pemantokGong: mg, reyong, petuk, baleReyong: b, tabuh, kenceng, rincik, meja } } = p;
  const innerHalf = side / 2 - wall.recess - wall.thickness;
  const maxDiameter = Math.max(g.diameter.mame, g.diameter.nine);
  const minDiameter = Math.min(g.diameter.mame, g.diameter.nine);

  if (!Number.isInteger(g.jangatCount) || g.jangatCount < 4) fail('jumlah tali jangat harus bilangan bulat, minimal 4');
  if (2 * g.length + g.gap >= 2 * innerHalf) fail('gendang: pasangan gendang lebih panjang dari ruangan');
  if (s.wallGap + 2 * (maxDiameter / 2 + g.ring) >= innerHalf) fail('gendang: gendang melewati tengah ruangan');
  if (s.inset - s.width / 2 <= g.ring || s.inset + s.width / 2 >= g.length / 2) {
    fail('penyangga: bantalan harus di bawah badan gendang, di antara kedua cincin');
  }
  if (s.depth >= minDiameter) fail('penyangga: bantalan harus lebih sempit dari diameter gendang terkecil');
  if (m.ballRadius <= m.radius) fail('pemantok: bulatan harus lebih besar dari gagang');

  const gongs = [gong.beleq, gong.kempur];
  if (gongs.some((x) => x.pencon >= x.diameter)) fail('gong: pencon harus lebih kecil dari gong');
  if (t.ropeOffset >= Math.min(...gongs.map((x) => x.diameter)) / 2) fail('gantungan: tali harus di dalam lingkar gong');
  // Ujung kanan gendang nine (cincin termasuk dalam length), lalu tiang kiri, dua gong, tiang kanan.
  const gendangEnd = g.length + g.gap / 2;
  const postRightOuter = gendangEnd + t.gendangGap + 2 * t.post + 3 * t.gap + gongs.reduce((n, x) => n + x.diameter, 0);
  if (postRightOuter > innerHalf) fail('gantungan: melewati dinding kanan');
  const beamTop = p.plinth.height + FLOOR_LIFT + t.clearance + Math.max(...gongs.map((x) => x.diameter)) + t.topGap + t.post;
  if (beamTop >= p.plinth.height + wall.height) fail('gantungan: lebih tinggi dari dinding');
  if (mg.headRadius <= mg.radius) fail('pemukul gong: kepala harus lebih besar dari gagang');

  if (reyong.sizes.length !== 4) fail('reyong: harus empat (dua bale reyong berisi dua)');
  if (reyong.sizes.some((x) => x.pencon >= x.diameter)) fail('reyong: pencon harus lebih kecil dari reyong');
  if (petuk.pencon >= petuk.diameter) fail('petuk: pencon harus lebih kecil dari petuk');
  // Sisi kiri petuk: ujung mame − gendangGap − bale 1 − between − bale 2 − petuk.gap − Ø petuk (rumus sama dengan interiorLayout).
  const [r1, r2, r3, r4] = reyong.sizes.map((x) => x.diameter);
  const baleLen = (a, c) => a + c + 3 * b.gap;
  const mameEnd = -(g.length + g.gap / 2);
  const petukLeft = mameEnd - b.gendangGap - baleLen(r1, r2) - b.between - baleLen(r3, r4) - petuk.gap - petuk.diameter;
  if (petukLeft < -innerHalf) fail('petuk: melewati dinding kiri');
  if (tabuh.wrapRadius <= tabuh.radius) fail('tabuh: lilitan harus lebih besar dari gagang');
  for (const [nama, c] of [['kenceng', kenceng], ['rincik', rincik]]) {
    if (c.boss >= c.diameter) fail(`${nama}: tonjolan harus lebih kecil dari lempeng`);
    if (!Number.isInteger(c.pairs) || c.pairs < 1) fail(`${nama}: jumlah pasang harus bilangan bulat minimal 1`);
  }
  if (meja.top >= meja.height) fail('meja: daun meja harus lebih tipis dari tinggi meja');
  const { top } = interiorLayout(p).meja;
  if (top.position[2] + top.size[2] / 2 > innerHalf) fail('meja: melewati dinding depan');
}

export function validateParams(p) {
  checkPositive(p);
  const { footprint: { side }, plinth, wall, posts, door, roof, upperRoof, upperFrame, stairs } = p;

  if (plinth.height / 3 > 0.4) fail('tangga: anak tangga lebih tinggi dari 0,4 m (batas undakan mode jalan)');
  if (stairs.width < door.width) fail('tangga: lebih sempit dari pintu');

  if (!Number.isInteger(posts.perSide) || posts.perSide % 2 !== 0) fail('jumlah tiang per sisi harus bilangan genap');
  if (posts.perSide < 4) fail('jumlah tiang per sisi minimal 4');

  const spacing = (side - posts.size) / (posts.perSide - 1);
  if (door.width / 2 + posts.size > 1.5 * spacing - posts.size / 2) fail('kusen pintu menumpuk tiang di sebelahnya');
  if (door.height + posts.size > wall.height) fail('pintu (dengan ambang atas) lebih tinggi dari dinding');

  if (roof.topHeight <= roof.eaveHeight) fail('atap: puncak harus lebih tinggi dari tepi');
  if (roof.topHalfWidth >= roof.eaveHalfWidth) fail('atap: lebar puncak harus lebih kecil dari lebar tepi');
  if (roof.eaveHalfWidth <= side / 2) fail('atap: jorokan harus lebih dari nol (tepi di luar dinding)');
  const main = { eaveHalf: roof.eaveHalfWidth, topHalf: roof.topHalfWidth, eaveY: roof.eaveHeight, topY: roof.topHeight };
  if (plinth.height + wall.height >= pyramidHeightAt(main, side / 2)) fail('atap: atas dinding menembus atap');

  if (upperEaveHeight(p) >= upperRoof.apexHeight) fail('atap atas: puncak harus lebih tinggi dari tepinya');
  if (upperRoof.topHalfWidth >= upperRoof.eaveHalfWidth) fail('atap atas: lebar puncak harus lebih kecil dari lebar tepi');

  if (!Number.isInteger(upperFrame.postsPerSide) || upperFrame.postsPerSide < 2) {
    fail('rangka atap atas: jumlah tiang per sisi minimal 2 (bilangan bulat)');
  }
  if (upperFrame.halfWidth > roof.topHalfWidth) fail('rangka atap atas: harus berdiri di dalam puncak atap utama');
  if (upperFrame.halfWidth >= upperRoof.eaveHalfWidth) fail('rangka atap atas: harus berada di dalam tepi atap atas');

  validateInterior(p);
  return p;
}
