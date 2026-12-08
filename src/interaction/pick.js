// Memilih bagian bangunan dari klik di layar (logika murni, tanpa DOM).

/** Klik = tombol dilepas ≤ maxMove px dari tempat ditekan; lebih jauh dianggap seret (memutar kamera). */
export function isClick(down, up, maxMove = 5) {
  return Math.hypot(up.x - down.x, up.y - down.y) <= maxMove;
}

/** Terlihat bila objek dan semua leluhurnya `visible` (raycaster three.js tidak memeriksanya). */
export function isShown(object) {
  for (let o = object; o; o = o.parent) if (!o.visible) return false;
  return true;
}

/**
 * Bagian yang diklik dari hasil `raycaster.intersectObject` (urut terdekat). Benda tersembunyi dilewati; benda
 * terlihat pertama menentukan: tanpa `userData.id` ia menghalangi (hasil null).
 * @returns {{ object, part: object }|null}
 */
export function pickPart(intersections) {
  for (const { object } of intersections) {
    if (!isShown(object)) continue;
    return object.userData?.id ? { object, part: object.userData } : null;
  }
  return null;
}

/** (usul) Jarak bidik mode jalan (m): bagian lebih jauh dari ini tidak dipilih. */
export const WALK_PICK_DISTANCE = 4;

/** Seperti `pickPart`, tetapi hanya hit sejauh ≤ maxDistance (bidikan titik tengah layar di mode jalan). */
export function pickWithin(intersections, maxDistance) {
  return pickPart(intersections.filter((h) => h.distance <= maxDistance));
}
