// The moon-base board, live, in the home page header. It uses the app's own
// modules and demo data, without the panels.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeStatic, instanceMoving } from './batch.js';
import { HOST, HOST_STYLE, evaluateHost, offlineDoc, agentPose } from './moon-base/services.js';
import { createVisitor, updateVisitor } from './moon-base/aliens.js';
import { createKeeper, updateKeeper, updateSocial, setPanicLevel } from './moon-base/characters.js';
import { createPadStructures } from './moon-base/buildings.js';
import {
  createSatellite, updateSatellite, createSatelliteLabel, updateSatelliteLabel,
} from './moon-base/satellites.js';
import {
  createGround, createHabitat, createHub, updateHub, createHubLabel, updateHubLabel,
  createStarfield, createEarth, computePlots, seatOnSurface, boardRadius,
} from './moon-base/base.js';

// The still image's shape and its CSS object-position. Framing the camera the
// same way makes the swap from image to scene seamless.
const STILL_ASPECT = 2;
const STILL_Y = 0.62;

// Building the scene takes a slow phone a second or two. Stopping for breath
// now and then keeps the page scrolling and answering taps meanwhile.
const breathe = () => new Promise((resolve) => setTimeout(resolve));

/**
 * Starts the scene on `canvas`. Fails if WebGL is unavailable.
 * @param {HTMLCanvasElement} canvas
 * @param {{ onReady: () => void, onTooSlow: () => void }} events
 */
export async function startHero(canvas, { onReady, onTooSlow }) {
  const doc = offlineDoc(true);
  const services = doc.apps;
  Object.assign(HOST, doc.host);

  const small = matchMedia('(max-width: 48rem)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05060a);
  scene.fog = new THREE.Fog(0x05060a, 80, 180);

  const camera = new THREE.PerspectiveCamera(46, STILL_ASPECT, 0.1, 400);
  camera.position.set(22, 17, 25);

  // Drag to look around. No zoom, so the wheel always scrolls the page, and
  // vertical swipes still belong to the page on a phone.
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.minPolarAngle = Math.PI / 4;
  controls.maxPolarAngle = Math.PI / 2.3;
  controls.target.set(0, 1.2, 0);
  canvas.style.touchAction = 'pan-y';

  await breathe();

  // Lighting, as in the app.
  scene.add(new THREE.AmbientLight(0x33405c, 1.5));
  const sun = new THREE.DirectionalLight(0xfff2dd, 2.6);
  sun.position.set(24, 30, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { near: 1, far: 140, left: -40, right: 40, top: 40, bottom: -40 });
  sun.shadow.bias = -0.0006;
  scene.add(sun);
  scene.add(new THREE.HemisphereLight(0x4a5b80, 0x6b6560, 0.7));

  scene.add(createStarfield(), createEarth());
  const ground = createGround();
  const hub = createHub();
  const hubLabel = createHubLabel();
  scene.add(hub, hubLabel);

  await breathe();

  const plots = computePlots(services);
  const boardR = boardRadius(services.length);
  const habitats = [];
  const keepers = [];
  for (const [i, service] of services.entries()) {
    const plot = plots[i];
    const hab = createHabitat(service, plot);
    hab.add(createPadStructures(service, plot));
    seatOnSurface(hab, plot.x, plot.z);
    habitats.push(hab);
    const keeper = createKeeper(service);
    keeper.position.set(plot.x, 0, plot.z + 0.8);
    keeper.userData.plot = plot;
    scene.add(hab, keeper);
    keepers.push(keeper);
    if (i % 3 === 2) await breathe();
  }
  const satellites = doc.drives.map((drive, i) => {
    const sat = createSatellite(drive, i);
    sat.userData.label = createSatelliteLabel();
    sat.add(sat.userData.label);
    scene.add(sat);
    return sat;
  });
  const visitors = doc.agents.map((agent) => {
    const v = createVisitor(agent);
    scene.add(v);
    return v;
  });

  await breathe();

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    // What `object-fit: cover` does to the still, done to the camera.
    const fullW = Math.max(w, h * STILL_ASPECT), fullH = fullW / STILL_ASPECT;
    camera.setViewOffset(fullW, fullH, (fullW - w) / 2, (fullH - h) * STILL_Y, w, h);
  }

  const health = evaluateHost(HOST);
  setPanicLevel(health.level);
  function update(t, dt) {
    for (const sat of satellites) {
      updateSatellite(sat, t, dt);
      updateSatelliteLabel(sat.userData.label, sat.userData.drive);
    }
    visitors.forEach((v, i) =>
      updateVisitor(v, agentPose(v.userData.agent, i, plots, services, boardR), t, dt, i));
    updateSocial(keepers, t);
    for (const k of keepers) {
      updateKeeper(k, t, dt, k.userData.plot);
      const bob = k.position.y;
      seatOnSurface(k, k.position.x, k.position.z);
      k.position.y += bob;
    }
    for (const h of habitats) {
      const { service, lamp } = h.userData;
      if (!lamp) continue;
      if (service.state === 'RUNNING') lamp.intensity = 4.4 + Math.sin(t * 1.5 + h.position.x) * 0.9;
      else if (service.state === 'DEGRADED') lamp.intensity = 3 + Math.abs(Math.sin(t * 4)) * 3.4;
    }
    updateHub(hub, health, HOST_STYLE, t);
    updateHubLabel(hubLabel, health, HOST_STYLE);
  }

  // The first update gives every part the look its app's state calls for, so
  // parts can then be grouped by look. The habitats' lamps stay behind. The
  // saucers are left out: their rim lights only look alike at the start.
  update(0, 0);
  scene.add(mergeStatic([ground, ...habitats]));
  await breathe();
  const moving = instanceMoving([...keepers, ...satellites, ...visitors.map((v) => v.userData.alien)]);
  scene.add(moving.object);
  // The lights and smoke of a burning drive: none burns in the demo.
  for (const { userData: { light, smoke } } of satellites) light.visible = smoke.visible = light.intensity > 0;
  scene.matrixWorldAutoUpdate = false;
  await breathe();
  function draw() {
    scene.updateMatrixWorld();
    moving.sync();
    renderer.render(scene, camera);
  }

  // Runs only while the header is on screen and the visitor hasn't paused it.
  let t = 0, last = 0, frame = 0, visible = false, paused = false, stopped = false, compiled = false;
  let drawn = 0, slow = 0;

  function tick(now) {
    const gap = last ? now - last : 0;
    last = now;
    const dt = Math.min(gap / 1000, 0.05);
    t += dt;
    update(t, dt);
    controls.update();
    draw();
    if (++drawn === 2) onReady();
    // A machine that can't keep up goes back to the still. The first frames
    // are skipped: they include compiling shaders.
    if (drawn > 20 && drawn <= 80 && gap > 70) slow++;
    if (slow > 30) { stop(); onTooSlow(); return; }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && compiled && !paused && !stopped) frame = requestAnimationFrame(tick);
  }
  function stop() {
    stopped = true;
    cancelAnimationFrame(frame);
    seen.disconnect();
    sized.disconnect();
    controls.dispose();
    renderer.dispose();
  }

  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
  const sized = new ResizeObserver(() => {
    resize();
    if (paused && !stopped) draw();
  });
  resize();
  seen.observe(canvas);
  sized.observe(canvas);
  // Let the graphics driver build the shaders in the background. Drawing
  // before they are ready would freeze the page until they are.
  scene.updateMatrixWorld();
  renderer.compileAsync(scene, camera).then(() => { compiled = true; sync(); });
  // While paused, dragging still turns the view.
  controls.addEventListener('change', () => {
    if (paused && !stopped) draw();
  });

  return {
    /** @param {boolean} value */
    setPaused(value) { paused = value; sync(); },
  };
}
