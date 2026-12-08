import * as THREE from 'three';
import { namedGroup } from '../../shared/parts.js';
import { createInstancedBoxes, createInstancedCylinders } from '../../shared/post.js';
import { getPartInfo } from '../../content/konten.js';
import { interiorLayout, FLOOR_LIFT } from './interiorLayout.js';
import { buildGendang } from './gendangBeleq.js';
import { buildGong } from './gong.js';
import { buildPencon, buildCymbal } from './pencon.js';

const NAMA = 'Bale Bonder';
const info = (id) => getPartInfo(NAMA, id);

function buildFloor({ footprint, plinth, wall }, mats) {
  const width = footprint.side - 2 * (wall.recess + wall.thickness);
  const geometry = new THREE.PlaneGeometry(width, width);
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * width, uv.getY(i) * width); // UV dalam meter
  const floor = new THREE.Mesh(geometry, mats.stone);
  floor.name = 'Lantai';
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = plinth.height + FLOOR_LIFT;
  floor.receiveShadow = true;
  floor.userData = { walkable: true }; // mode jalan; tanpa id: tidak ikut daftar bagian
  return floor;
}

function buildPemantok(L, p, mats) {
  const data = info('pemantok');
  const g = namedGroup('Pemantok');
  g.userData = { ...data };
  const sticks = createInstancedCylinders(L.pemantok.map((m) => m.stick), mats.wood, data);
  sticks.name = 'GagangPemantok';
  const geometry = new THREE.SphereGeometry(p.interior.pemantok.ballRadius, 16, 12);
  const balls = new THREE.InstancedMesh(geometry, mats.woodDark, L.pemantok.length);
  const m = new THREE.Matrix4();
  L.pemantok.forEach((it, i) => balls.setMatrixAt(i, m.makeTranslation(...it.ball)));
  balls.instanceMatrix.needsUpdate = true;
  balls.computeBoundingBox();
  balls.computeBoundingSphere();
  balls.castShadow = balls.receiveShadow = true;
  balls.name = 'BolaPemantok';
  balls.userData = { ...data };
  g.add(sticks, balls);
  return g;
}

function buildPemantokGong(L, p, mats) {
  const data = info('pemantok-gong');
  const g = namedGroup('PemantokGong');
  g.userData = { ...data };
  const sticks = createInstancedCylinders(L.pemantokGong.map((m) => m.stick), mats.wood, data);
  sticks.name = 'GagangPemantokGong';
  const geometry = new THREE.SphereGeometry(p.interior.pemantokGong.headRadius, 16, 12);
  const heads = new THREE.InstancedMesh(geometry, mats.cloth, L.pemantokGong.length);
  const m = new THREE.Matrix4();
  L.pemantokGong.forEach((it, i) => heads.setMatrixAt(i, m.makeTranslation(...it.head)));
  heads.instanceMatrix.needsUpdate = true;
  heads.computeBoundingBox();
  heads.computeBoundingSphere();
  heads.castShadow = heads.receiveShadow = true;
  heads.name = 'KepalaPemantokGong';
  heads.userData = { ...data };
  g.add(sticks, heads);
  return g;
}

function buildReyong(L, mats) {
  const data = info('reyong');
  const g = namedGroup('Reyong');
  g.userData = { ...data };
  L.reyongs.forEach((r, i) => g.add(buildPencon(r, mats.bronze, data, `Reyong${i + 1}`)));
  return g;
}

function buildTabuh(L, mats) {
  const data = info('tabuh-reyong');
  const g = namedGroup('Tabuh');
  g.userData = { ...data };
  const sticks = createInstancedCylinders(L.tabuh.map((t) => t.stick), mats.wood, data);
  sticks.name = 'GagangTabuh';
  const wraps = createInstancedCylinders(L.tabuh.map((t) => t.wrap), mats.leather, data);
  wraps.name = 'LilitanTabuh';
  g.add(sticks, wraps);
  return g;
}

function buildCymbals(L, id, name, mats) {
  const data = info(id);
  const g = namedGroup(name);
  g.userData = { ...data };
  L.cymbals.filter((c) => c.id === id).forEach((c, i) => g.add(buildCymbal(c, mats.bronze, data, `${name}${i + 1}`)));
  return g;
}

/**
 * Lantai, penyangga, sepasang gendang beleq (mame dan nine), dua pemantok di lantai depannya,
 * gantungan dengan gong beleq dan kempur, dua pemukul gong,
 * dua bale reyong berisi masing-masing dua reyong, petuk di lantai, tiga tabuh,
 * dan meja kenceng di dinding kiri berisi kenceng dan rincik yang diletakkan mendatar.
 */
export function buildInterior(p, mats) {
  const g = namedGroup('Interior');
  const L = interiorLayout(p);

  g.add(buildFloor(p, mats));
  const saddles = createInstancedBoxes(L.saddles, mats.wood, info('penyangga-gendang'));
  saddles.name = 'Penyangga';
  g.add(saddles);
  for (const drum of L.drums) g.add(buildGendang(drum, p.interior.gendang, mats, info(drum.id)));
  g.add(buildPemantok(L, p, mats));
  const G = L.gantungan;
  const frame = createInstancedBoxes([...G.posts, G.beam, ...G.feet], mats.wood, info('gantungan-gong'));
  frame.name = 'GantunganGong';
  g.add(frame);
  for (const gong of L.gongs) g.add(buildGong(gong, mats, info(gong.id)));
  g.add(buildPemantokGong(L, p, mats));
  const bale = createInstancedBoxes(L.baleReyong, mats.wood, info('bale-reyong'));
  bale.name = 'BaleReyong';
  g.add(bale);
  g.add(buildReyong(L, mats));
  g.add(buildPencon(L.petuk, mats.bronze, info('petuk'), 'Petuk'));
  g.add(buildTabuh(L, mats));
  const meja = createInstancedBoxes([L.meja.top, ...L.meja.legs], mats.wood, info('meja-kenceng'));
  meja.name = 'MejaKenceng';
  g.add(meja);
  g.add(buildCymbals(L, 'kenceng', 'Kenceng', mats));
  g.add(buildCymbals(L, 'rincik', 'Rincik', mats));
  return g;
}
