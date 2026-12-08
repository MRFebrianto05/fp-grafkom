import * as THREE from 'three';
import { createEnvironment } from './scene/environment.js';
import { createCameraControls } from './interaction/controls.js';
import { createVillage } from './scene/village.js';
import { createViews } from './interaction/views.js';
import { isCutawayKey, setCutaway } from './interaction/cutaway.js';
import { isClick, isShown, pickPart, pickWithin, WALK_PICK_DISTANCE } from './interaction/pick.js';
import { createPartCard } from './ui/partCard.js';
import { keyToView } from './ui/selector.js';
import { createWorkspaceUI, boxForPart } from './ui/workspace.js';
import { DEFAULT_TIME } from './scene/timeOfDay.js';
import { setupDebug } from './debug.js';
import './ui/style.css';
import { getMaterials, loadTextures } from './shared/materials.js';
import { applyRendererSettings } from './scene/rendererSettings.js';

const app = document.getElementById('app');

const renderer = new THREE.WebGLRenderer({ antialias: true });
applyRendererSettings(renderer, window.devicePixelRatio);
app.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 2000);

/** Callback per frame: (dt detik) => void. Modul lain mendaftar lewat onUpdate. */
const updaters = [];
export function onUpdate(fn) {
  updaters.push(fn);
}

const village = createVillage();
scene.add(village.group);
const environment = createEnvironment(scene, renderer, { bounds: village.bounds });
// Tekstur dimuat di latar belakang; sampai selesai (atau bila gagal) material tampil dengan warna polos.
loadTextures(getMaterials(), { anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()) });

const views = createViews(village.buildings);

// Kotak sorot bagian yang diklik: satu helper dipakai ulang.
const highlight = new THREE.Box3Helper(new THREE.Box3(), 0xc9983e);
highlight.visible = false;
scene.add(highlight);

// Kotak batas & sumbu opsional dari panel Cahaya & skala.
const debugOverlay = new THREE.Group();
debugOverlay.add(new THREE.AxesHelper(3));
for (const b of village.buildings) {
  debugOverlay.add(new THREE.Box3Helper(new THREE.Box3().setFromObject(b), 0xc9983e));
}
debugOverlay.visible = false;
scene.add(debugOverlay);

setupDebug(scene, village.buildings);

let picked = null; // mesh atau id bagian yang sedang terpilih
let cutaway = false; // atap disembunyikan (tombol C)
let tour = false;
let activeView = views[0];

function resizeViewport() {
  const w = app.clientWidth || window.innerWidth;
  const h = app.clientHeight || window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w, h, false);
}

// Kartu info bagian di mode jalan: di atas kanvas dekat titik bidik, seperti HUD (panel detail sidebar hanya untuk
// tampilan bangunan aktif).
const walkCard = createPartCard(document.getElementById('walk-hud').parentElement, { onClose: () => clearPick() });

function clearPick() {
  picked = null;
  highlight.visible = false;
  walkCard.hide();
  ui.setPickedPart(null);
}

function setCutawayState(on) {
  cutaway = on;
  setCutaway(village.buildings, on);
  ui.setCutaway(on);
  controls.setRoam(on); // atap terpotong: kamera orbit boleh menjelajah (WASD) di atas rumah
  if (picked?.object && !isShown(picked.object)) clearPick();
  if (picked?.partId === 'atap' && on) clearPick();
}

function setTourState(on) {
  tour = on;
  controls.orbit.autoRotate = on;
  controls.orbit.autoRotateSpeed = 1.1;
  ui.setTour(on);
}

function applySolarHour(hours) {
  environment.setTimeOfDay(hours / 24);
  ui.setSolarHour(hours, renderer.toneMappingExposure);
}

const ui = createWorkspaceUI({
  buildings: village.buildings,
  views,
  initialSolarHour: DEFAULT_TIME * 24,
  onSelectView: (id) => {
    setTourState(false);
    controls.selectView(id);
  },
  onSelectPart: (part) => {
    const building = village.buildings.find((b) => b.userData.namaIndonesia === activeView.building);
    const box = boxForPart(building, part.id, isShown);
    picked = { partId: part.id, object: null };
    if (box) {
      highlight.box.copy(box);
      highlight.visible = true;
    } else {
      highlight.visible = false;
    }
    ui.setPickedPart(part);
  },
  onClearPick: clearPick,
  onToggleCutaway: () => setCutawayState(!cutaway),
  onToggleTour: () => setTourState(!tour),
  onToggleWalk: () => (controls.mode() === 'walk' ? controls.walk.exit() : controls.walk.enter()),
  onResetCamera: () => {
    setTourState(false);
    controls.selectView(activeView.id);
  },
  onZoom: (factor) => {
    const rig = controls.orbit.object;
    const offset = rig.position.clone().sub(controls.orbit.target);
    const nextLen = THREE.MathUtils.clamp(offset.length() * factor, controls.orbit.minDistance, controls.orbit.maxDistance);
    offset.setLength(nextLen);
    rig.position.copy(controls.orbit.target).add(offset);
  },
  onSolarHour: applySolarHour,
  onExposure: (val) => { renderer.toneMappingExposure = val; },
  onToggleDebug: (on) => { debugOverlay.visible = on; },
});

const controls = createCameraControls(camera, renderer, {
  buildings: village.buildings,
  views,
  onModeChange: (next) => {
    clearPick(); // juga saat keluar mode jalan: kartu dan sorotan bidikan ditutup
    if (next === 'walk') setTourState(false);
    ui.setMode(next);
    resizeViewport();
  },
  onViewChange: (view) => {
    activeView = view;
    picked = null;
    highlight.visible = false;
    ui.setView(view);
  },
});

window.addEventListener('keydown', (e) => {
  if (ui.isDialogOpen()) return;
  const id = keyToView(e, views, controls.mode());
  if (id) {
    setTourState(false);
    controls.selectView(id);
  }
  if (isCutawayKey(e)) setCutawayState(!cutaway);
  if (controls.mode() === 'walk' || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.code === 'KeyT') setTourState(!tour);
  if (e.code === 'KeyR') { setTourState(false); controls.selectView(activeView.id); }
  if (e.code === 'KeyN') ui.toggleDayNight();
  if (e.code === 'KeyL') ui.toggleLang();
});

// Hentikan tur otomatis saat kanvas digeser manual.
renderer.domElement.addEventListener('pointerdown', () => {
  if (tour) setTourState(false);
});

// Klik (bukan seret) pada kanvas 3D: fokus bangunan di tampilan Desa, atau sorot bagian di tampilan bangunan.
const raycaster = new THREE.Raycaster();
let pointerDown = null;
renderer.domElement.addEventListener('pointerdown', (e) => {
  if (e.button === 0) pointerDown = { x: e.clientX, y: e.clientY };
});
renderer.domElement.addEventListener('pointerup', (e) => {
  if (e.button !== 0 || !pointerDown) return;
  const down = pointerDown;
  pointerDown = null;
  if (!isClick(down, { x: e.clientX, y: e.clientY })) return;
  if (controls.mode() === 'walk') {
    // Bidik titik tengah layar; pointer tetap terkunci.
    raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
    const hit = pickWithin(raycaster.intersectObjects(village.buildings, true), WALK_PICK_DISTANCE);
    if (!hit) { clearPick(); return; }
    highlight.box.setFromObject(hit.object);
    highlight.visible = true;
    walkCard.show(hit.part);
    return;
  }
  const rect = renderer.domElement.getBoundingClientRect();
  raycaster.setFromCamera(
    new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1),
    camera,
  );
  if (activeView.building == null) {
    const hits = raycaster.intersectObjects(village.buildings, true);
    if (hits.length > 0) {
      let root = hits[0].object;
      while (root.parent && !village.buildings.includes(root)) root = root.parent;
      if (root.userData?.id) {
        setTourState(false);
        controls.selectView(root.userData.id);
      }
    }
    return;
  }
  const building = village.buildings.find((b) => b.userData.namaIndonesia === activeView.building);
  const hit = building ? pickPart(raycaster.intersectObject(building, true)) : null;
  if (!hit) { clearPick(); return; }
  picked = { partId: hit.part.id, object: hit.object };
  ui.setPickedPart(hit.part);
  highlight.box.setFromObject(hit.object);
  highlight.visible = true;
});

resizeViewport();
applySolarHour(DEFAULT_TIME * 24);
window.addEventListener('resize', resizeViewport);
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resizeViewport).observe(app);

onUpdate((dt) => {
  const nextHour = ui.stepSolarAuto(dt);
  if (nextHour != null) applySolarHour(nextHour);
  environment.update(dt);
  controls.update(dt);
});

const timer = new THREE.Timer();
timer.connect(document); // jeda saat tab tersembunyi tidak menghasilkan dt raksasa
renderer.setAnimationLoop((timestamp) => {
  timer.update(timestamp);
  const dt = timer.getDelta();
  for (const fn of updaters) fn(dt);
  renderer.render(scene, camera);
});
