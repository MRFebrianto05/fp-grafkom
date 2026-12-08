import { defaultParams } from './params.js';
import { validateParams } from './validate.js';
import { wallPostPositions, upperFramePositions, upperFrameBeams, upperEaveHeight, stairBlocks } from './layout.js';
import { getMaterials } from '../../shared/materials.js';
import { namedGroup, box, meshFromPart } from '../../shared/parts.js';
import { placeWallPanel } from '../../shared/wallPanel.js';
import { createInstancedBoxes } from '../../shared/post.js';
import { createRoofMesh } from '../../shared/thatch.js';
import { buildFrustumData, buildPyramidRoofData, pyramidHeightAt, hipRafterTransforms } from '../../shared/roofMath.js';
import { buildInterior } from './interior.js';
import { getPartInfo } from '../../content/konten.js';

const NAMA = 'Bale Bonder';
const info = (id) => getPartInfo(NAMA, id);

/**
 * Pondasi batu: limas persegi terpancung, bawah lebih lebar dari atas, dengan tangga di depan pintu. Tutup atas dan
 * tangga boleh diinjak mode jalan; sisi miring tetap penghalang agar pondasi hanya bisa dinaiki lewat tangga.
 */
function buildFoundation(p, mats) {
  const { footprint, plinth } = p;
  const g = namedGroup('Foundation');
  const half = footprint.side / 2;
  const data = buildFrustumData({ bottomHalf: half + plinth.batter, topHalf: half, bottomY: 0, topY: plinth.height });
  const walkable = { ...info('pondasi'), walkable: true };
  const stairs = createInstancedBoxes(stairBlocks(p), mats.stone, walkable);
  stairs.name = 'Tangga';
  g.add(meshFromPart(data.sides, mats.stone, info('pondasi')), meshFromPart(data.cap, mats.stone, walkable), stairs);
  return g;
}

/** Tiang dinding (termasuk kusen pintu) dan ambang atas pintu di antara kedua kusen. */
function buildStructure(p, mats) {
  const g = namedGroup('Structure');
  const { footprint, plinth, wall, posts, door } = p;
  const s = posts.size;
  const items = wallPostPositions(p).map(([x, z]) => ({
    position: [x, plinth.height + wall.height / 2, z],
    size: [s, wall.height, s],
  }));
  g.add(createInstancedBoxes(items, mats.wood, info('tiang')));
  g.add(box(door.width, s, s, mats.wood, [0, plinth.height + door.height + s / 2, (footprint.side - s) / 2], info('tiang')));
  return g;
}

/** Empat panel anyaman bambu, muka luarnya mundur dari muka tiang. Depan berlubang selebar pintu + kusen. */
function buildWalls({ footprint, plinth, wall, posts, door }, mats) {
  const g = namedGroup('Walls');
  const face = footprint.side / 2 - wall.recess;
  const y0 = plinth.height;
  const panel = (width, openings = []) => ({
    width, height: wall.height, thickness: wall.thickness, openings, material: mats.bamboo, userData: info('dinding'),
  });
  const doorway = { x: 0, y0: 0, w: door.width + 2 * posts.size, h: door.height + posts.size };
  g.add(
    placeWallPanel('front', [0, y0, face], panel(2 * face, [doorway])),
    placeWallPanel('back', [0, y0, -face], panel(2 * face)),
    // Samping: di antara dinding depan dan belakang (menghindari tumpang tindih di sudut).
    placeWallPanel('right', [face, y0, 0], panel(2 * (face - wall.thickness))),
    placeWallPanel('left', [-face, y0, 0], panel(2 * (face - wall.thickness))),
  );
  return g;
}

/** Tiang pendek di puncak atap utama sampai sisi bawah atap atas, dengan balok kaki. */
function buildUpperFrame(p, upperShape, mats) {
  const { roof, upperRoof, upperFrame } = p;
  const s = upperFrame.size, y0 = roof.topHeight;
  const posts = upperFramePositions(p).map(([x, z]) => {
    const top = pyramidHeightAt(upperShape, Math.max(Math.abs(x), Math.abs(z))) - upperRoof.thickness;
    return { position: [x, (y0 + top) / 2, z], size: [s, top - y0, s] };
  });
  const beams = upperFrameBeams(p).map(({ x, z, length, axis }) => ({
    position: [x, y0 + s / 2, z],
    size: axis === 'x' ? [length, s, s] : [s, s, length],
  }));
  const mesh = createInstancedBoxes([...posts, ...beams], mats.wood, info('atap-atas'));
  mesh.name = 'RangkaAtapAtas';
  return mesh;
}

function buildRoof(p, mats) {
  const g = namedGroup('Roof');
  const { roof, upperRoof, hipRafter } = p;
  const main = {
    eaveHalf: roof.eaveHalfWidth, topHalf: roof.topHalfWidth,
    eaveY: roof.eaveHeight, topY: roof.topHeight, thickness: roof.thickness,
  };
  const upper = {
    eaveHalf: upperRoof.eaveHalfWidth, topHalf: upperRoof.topHalfWidth,
    eaveY: upperEaveHeight(p), topY: upperRoof.apexHeight, thickness: upperRoof.thickness,
  };

  const mainMesh = createRoofMesh(buildPyramidRoofData(main), mats, info('atap'));
  mainMesh.name = 'AtapUtama';
  const upperMesh = createRoofMesh(buildPyramidRoofData(upper), mats, info('atap-atas'));
  upperMesh.name = 'AtapAtas';

  const rafters = createInstancedBoxes(hipRafterTransforms({ ...main, ...hipRafter }), mats.wood, info('jurai'));
  rafters.name = 'Jurai';

  g.add(mainMesh, upperMesh, buildUpperFrame(p, upper, mats), rafters);
  return g;
}

/**
 * Bale Bonder (module contract): origin = pusat denah di tanah, meter, +Y atas, pintu menghadap +Z.
 * @returns {THREE.Group}
 */
export function build(params = defaultParams) {
  const p = validateParams(params);
  const mats = getMaterials();
  const group = namedGroup('baleBonder');
  group.userData = { id: 'baleBonder', namaIndonesia: NAMA, namaSasak: null };
  group.add(buildFoundation(p, mats), buildStructure(p, mats), buildWalls(p, mats), buildRoof(p, mats), buildInterior(p, mats));
  return group;
}
