// Slice 0 render spike (throwaway). Proves the aerial 3D pipeline end to end before we build on it:
//   sim in fixed 60 Hz steps -> two snapshots -> the renderer interpolates between them and never changes sim state,
//   Three.js scene with a road ribbon, instanced crowd, buildings and trees, 20 cars, an elevated tilted camera,
//   and a 5 second benchmark that reports the frame rate on the device it runs on.
// Cars here are simple boxes, scaled up so they are visible from the overview camera. Real cars come in slice 2.
// Three.js is loaded from a CDN at run time. If it cannot be loaded or WebGL cannot start, the page says so.

import { Rng } from "../../sim/rng.ts";
import { FixedStepper } from "../../sim/loop.ts";
import { lerpWrap } from "../../sim/interp.ts";
import { clamp, wrap } from "../../sim/units.ts";
import { buildTrack, distanceToTrack, leftOf } from "./track.ts";
import { buildRibbon } from "./ribbon.ts";
import { DEMO_CONTROL_POINTS, TRACK_HALF_WIDTH } from "./circuit.ts";

// Three.js is loaded at run time and has no type declarations in this repo yet, so it is untyped here.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Three = any;

const THREE_URLS = [
  "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js",
  "https://unpkg.com/three@0.170.0/build/three.module.min.js",
];

const CAR_COUNT = 20;
const CAR_SCALE = 2.2; // exaggerated so cars are visible from the overview camera
const SIM_STEP = 1 / 60;
const TEAM_COLOURS = [0x7c3aed, 0xe11d48, 0xf59e0b, 0x10b981, 0x0ea5e9, 0xf8fafc, 0x14b8a6, 0xf97316, 0x64748b, 0xeab308];
const TEAM_CODES = ["RIV", "FAL", "VEX", "ORI", "ZEN", "NOV", "AUR", "DYN", "SOL", "KAI"];

type CameraMode = "overview" | "car" | "pack";
type Quality = "high" | "low";

function el<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (node === null) throw new Error(`missing element #${id}`);
  return node as T;
}

function setStatus(text: string, isError = false): void {
  const node = el("status");
  node.textContent = text;
  node.className = isError ? "error" : "";
  node.style.display = text === "" ? "none" : "block";
}

async function loadThree(): Promise<Three> {
  const errors: string[] = [];
  for (const url of THREE_URLS) {
    try {
      return await import(/* @vite-ignore */ url);
    } catch (error) {
      errors.push(`${url}: ${String(error)}`);
    }
  }
  throw new Error(`Could not load Three.js. This page needs internet access to a script CDN.\n${errors.join("\n")}`);
}

function gpuName(gl: WebGLRenderingContext | WebGL2RenderingContext): string {
  try {
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    if (ext !== null) return String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
  } catch {
    // The browser may hide this.
  }
  return "hidden by the browser";
}

async function main(): Promise<void> {
  setStatus("Loading Three.js from the CDN...");
  const THREE = await loadThree();
  setStatus("Starting WebGL...");

  const canvas = el<HTMLCanvasElement>("view");
  let renderer: Three;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  } catch (error) {
    throw new Error(`WebGL could not start on this device or browser: ${String(error)}`);
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // ---- World -----------------------------------------------------------------------------------------------
  const track = buildTrack(DEMO_CONTROL_POINTS, 24);
  const rng = Rng.fromSeed("render-spike");
  const centre = { x: 0, z: 0 };
  for (const p of track.points) {
    centre.x += p.x / track.count;
    centre.z += p.z / track.count;
  }

  const scene = new THREE.Scene();
  const sky = new THREE.Color(0x9ec7e8);
  scene.background = sky;
  scene.fog = new THREE.Fog(sky, 2200, 6500);

  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x5b6b4a, 1.1));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.4);
  sun.position.set(centre.x + 450, 750, centre.z + 300);
  sun.target.position.set(centre.x, 0, centre.z);
  scene.add(sun.target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -950, right: 950, top: 650, bottom: -650, near: 10, far: 2500 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.6;
  scene.add(sun);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.MeshLambertMaterial({ color: 0x6f8f4e }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Road
  const ribbon = buildRibbon(track, TRACK_HALF_WIDTH, 0.05);
  const roadGeometry = new THREE.BufferGeometry();
  roadGeometry.setAttribute("position", new THREE.BufferAttribute(ribbon.positions, 3));
  roadGeometry.setAttribute("normal", new THREE.BufferAttribute(ribbon.normals, 3));
  roadGeometry.setIndex(new THREE.BufferAttribute(ribbon.indices, 1));
  const road = new THREE.Mesh(roadGeometry, new THREE.MeshLambertMaterial({ color: 0x3a3d42, side: THREE.DoubleSide }));
  road.receiveShadow = true;
  scene.add(road);

  const dummy = new THREE.Object3D();
  const yawOf = (hx: number, hz: number): number => Math.atan2(-hz, hx);

  // Start line and pit building
  const start = track.pointAt(0);
  const line = new THREE.Mesh(new THREE.BoxGeometry(2, 0.12, TRACK_HALF_WIDTH * 2), new THREE.MeshLambertMaterial({ color: 0xffffff }));
  line.position.set(start.x, start.y + 0.12, start.z);
  line.rotation.y = yawOf(start.hx, start.hz);
  scene.add(line);
  const startLeft = leftOf(start.hx, start.hz);
  const pit = new THREE.Mesh(new THREE.BoxGeometry(130, 9, 14), new THREE.MeshLambertMaterial({ color: 0xcbd5e1 }));
  pit.position.set(start.x + startLeft.x * 34, start.y + 4.5, start.z + startLeft.z * 34);
  pit.rotation.y = yawOf(start.hx, start.hz);
  pit.castShadow = true;
  pit.receiveShadow = true;
  scene.add(pit);

  // Grandstands: stepped boxes plus one instanced crowd for all of them (one draw call for about a thousand people).
  const standRows = 5;
  const standCols = 36;
  const standDistances = [0.02, 0.18, 0.37, 0.55, 0.71, 0.88];
  const crowd = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 1.6, 0.9), new THREE.MeshLambertMaterial({ color: 0xffffff }), standDistances.length * standRows * standCols);
  const standMaterial = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
  const roofMaterial = new THREE.MeshLambertMaterial({ color: 0xe2e8f0 });
  const crowdRng = rng.fork("crowd");
  const shirt = new THREE.Color();
  let crowdIndex = 0;
  standDistances.forEach((fraction, k) => {
    const p = track.pointAt(fraction * track.length);
    const out = leftOf(p.hx, p.hz);
    const sign = k % 2 === 0 ? 1 : -1;
    const yaw = yawOf(p.hx, p.hz);
    const baseOffset = TRACK_HALF_WIDTH + 14;
    for (let r = 0; r < standRows; r++) {
      const top = 1.0 + r * 1.1;
      const offset = baseOffset + r * 1.8;
      const step = new THREE.Mesh(new THREE.BoxGeometry(72, top, 1.8), standMaterial);
      step.position.set(p.x + out.x * sign * offset, p.y + top / 2, p.z + out.z * sign * offset);
      step.rotation.y = yaw;
      step.castShadow = true;
      step.receiveShadow = true;
      scene.add(step);
      for (let c = 0; c < standCols; c++) {
        const u = (c - (standCols - 1) / 2) * 1.9;
        dummy.position.set(p.x + p.hx * u + out.x * sign * offset, p.y + top + 0.8, p.z + p.hz * u + out.z * sign * offset);
        dummy.rotation.set(0, yaw, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        crowd.setMatrixAt(crowdIndex, dummy.matrix);
        shirt.setHSL(crowdRng.float(), 0.55 + crowdRng.float() * 0.3, 0.35 + crowdRng.float() * 0.3);
        crowd.setColorAt(crowdIndex, shirt);
        crowdIndex++;
      }
    }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(72, 0.4, 12), roofMaterial);
    roof.position.set(p.x + out.x * sign * (baseOffset + 4.5), p.y + 10.4, p.z + out.z * sign * (baseOffset + 4.5));
    roof.rotation.y = yaw;
    roof.castShadow = true;
    scene.add(roof);
  });
  crowd.instanceMatrix.needsUpdate = true;
  if (crowd.instanceColor) crowd.instanceColor.needsUpdate = true;
  scene.add(crowd);

  // Buildings and trees, instanced, kept away from the road.
  const sceneryRng = rng.fork("scenery");
  const buildingCount = 45;
  const buildings = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0xffffff }), buildingCount);
  const treeCount = 320;
  const trees = new THREE.InstancedMesh(new THREE.ConeGeometry(4, 12, 6), new THREE.MeshLambertMaterial({ color: 0xffffff }), treeCount);
  const tint = new THREE.Color();
  const scatter = (count: number, minDistance: number, place: (i: number, x: number, z: number) => void): void => {
    let placed = 0;
    let guard = 0;
    while (placed < count && guard++ < count * 200) {
      const x = sceneryRng.range(centre.x - 1500, centre.x + 1500);
      const z = sceneryRng.range(centre.z - 1000, centre.z + 1000);
      if (distanceToTrack(track, x, z) < minDistance) continue;
      place(placed++, x, z);
    }
  };
  scatter(buildingCount, 90, (i, x, z) => {
    const w = sceneryRng.range(20, 60);
    const h = sceneryRng.range(10, 55);
    const d = sceneryRng.range(20, 50);
    dummy.position.set(x, h / 2, z);
    dummy.rotation.set(0, sceneryRng.range(0, Math.PI), 0);
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    buildings.setMatrixAt(i, dummy.matrix);
    tint.setHSL(0.58, 0.08, 0.55 + sceneryRng.float() * 0.3);
    buildings.setColorAt(i, tint);
  });
  scatter(treeCount, 35, (i, x, z) => {
    const s = sceneryRng.range(0.7, 1.5);
    dummy.position.set(x, 6 * s, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    trees.setMatrixAt(i, dummy.matrix);
    tint.setHSL(0.3 + sceneryRng.float() * 0.06, 0.45, 0.22 + sceneryRng.float() * 0.12);
    trees.setColorAt(i, tint);
  });
  for (const mesh of [buildings, trees]) {
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // ---- Cars: sim state is plain numbers; meshes only read it -----------------------------------------------
  const dist = new Float64Array(CAR_COUNT);
  const prevDist = new Float64Array(CAR_COUNT);
  const baseSpeed = new Float64Array(CAR_COUNT);
  const phase = new Float64Array(CAR_COUNT);
  const carRng = rng.fork("cars");
  for (let i = 0; i < CAR_COUNT; i++) {
    dist[i] = wrap(-i * 16, track.length);
    prevDist[i] = dist[i] as number;
    baseSpeed[i] = 56 + carRng.float() * 8; // m/s
    phase[i] = carRng.range(0, Math.PI * 2);
  }
  let simTime = 0;
  let simSteps = 0;
  const simStep = (): void => {
    for (let i = 0; i < CAR_COUNT; i++) {
      prevDist[i] = dist[i] as number;
      const v = (baseSpeed[i] as number) * (1 + 0.015 * Math.sin(simTime * 0.4 + (phase[i] as number)));
      dist[i] = wrap((dist[i] as number) + v * SIM_STEP, track.length);
    }
    simTime += SIM_STEP;
    simSteps++;
  };

  const bodyGeometry = new THREE.BoxGeometry(4.2, 0.55, 1.0);
  const frontWingGeometry = new THREE.BoxGeometry(0.35, 0.1, 2.0);
  const rearWingGeometry = new THREE.BoxGeometry(0.3, 0.7, 1.7);
  const dark = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.7 });
  const cars: Three[] = [];
  for (let i = 0; i < CAR_COUNT; i++) {
    const material = new THREE.MeshStandardMaterial({ color: TEAM_COLOURS[Math.floor(i / 2)] ?? 0xffffff, roughness: 0.45, metalness: 0.2 });
    const group = new THREE.Group();
    const body = new THREE.Mesh(bodyGeometry, material);
    body.position.y = 0.3;
    const front = new THREE.Mesh(frontWingGeometry, dark);
    front.position.set(2.35, 0.1, 0);
    const rear = new THREE.Mesh(rearWingGeometry, material);
    rear.position.set(-2.0, 0.65, 0);
    for (const part of [body, front, rear]) part.castShadow = true;
    group.add(body, front, rear);
    group.scale.setScalar(CAR_SCALE);
    scene.add(group);
    cars.push(group);
  }
  const carLabel = (i: number): string => `${TEAM_CODES[Math.floor(i / 2)] ?? "CAR"}-${(i % 2) + 1}`;

  // ---- Camera ----------------------------------------------------------------------------------------------
  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 1, 9000);
  const state = {
    mode: "overview" as CameraMode,
    quality: "high" as Quality,
    speed: 1,
    selected: 0,
    yaw: 0.55,
    pitch: 0.95,
    zoom: { overview: 1, car: 1, pack: 1 } as Record<CameraMode, number>,
  };
  const baseDistance: Record<CameraMode, number> = { overview: 1500, car: 130, pack: 420 };
  const target = new THREE.Vector3(centre.x, 0, centre.z);
  let currentDistance = baseDistance.overview;

  const carPosition = (i: number, alpha: number): { x: number; y: number; z: number; hx: number; hz: number } => {
    const d = lerpWrap(prevDist[i] as number, dist[i] as number, alpha, track.length);
    const p = track.pointAt(d);
    const side = leftOf(p.hx, p.hz);
    const offset = i % 2 === 0 ? -2.4 : 2.4;
    return { x: p.x + side.x * offset, y: p.y, z: p.z + side.z * offset, hx: p.hx, hz: p.hz };
  };

  const resize = (): void => {
    const dpr = state.quality === "high" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  // ---- Input and controls ----------------------------------------------------------------------------------
  const pointers = new Map<number, { x: number; y: number }>();
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });
  canvas.addEventListener("pointermove", (e) => {
    const last = pointers.get(e.pointerId);
    if (last === undefined) return;
    if (pointers.size === 1) {
      state.yaw -= (e.clientX - last.x) * 0.005;
      state.pitch = clamp(state.pitch + (e.clientY - last.y) * 0.005, 0.25, 1.35);
    } else if (pointers.size === 2) {
      const others = [...pointers.entries()].filter(([id]) => id !== e.pointerId).map(([, v]) => v);
      const other = others[0];
      if (other !== undefined) {
        const before = Math.hypot(last.x - other.x, last.y - other.y);
        const after = Math.hypot(e.clientX - other.x, e.clientY - other.y);
        if (before > 0 && after > 0) state.zoom[state.mode] = clamp(state.zoom[state.mode] * (before / after), 0.15, 4);
      }
    }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });
  const release = (e: PointerEvent): void => {
    pointers.delete(e.pointerId);
  };
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      state.zoom[state.mode] = clamp(state.zoom[state.mode] * Math.exp(e.deltaY * 0.001), 0.15, 4);
    },
    { passive: false },
  );

  const bench = { active: false, startedAt: 0, frames: [] as number[] };
  const benchOut = el("bench");
  const refreshButtons = (): void => {
    document.querySelectorAll<HTMLButtonElement>("button[data-action]").forEach((b) => {
      const [kind, value] = (b.dataset["action"] ?? "").split(":");
      const on =
        (kind === "cam" && value === state.mode) ||
        (kind === "speed" && Number(value) === state.speed) ||
        (kind === "quality" && value === state.quality);
      b.classList.toggle("on", on);
    });
  };
  el("hud").addEventListener("click", (e) => {
    const button = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-action]");
    if (button === null) return;
    const [kind, value] = (button.dataset["action"] ?? "").split(":");
    if (kind === "cam") state.mode = value as CameraMode;
    else if (kind === "speed") state.speed = Number(value);
    else if (kind === "quality") {
      state.quality = value as Quality;
      sun.castShadow = state.quality === "high";
      resize();
    } else if (kind === "car") state.selected = (state.selected + 1) % CAR_COUNT;
    else if (kind === "bench") {
      bench.active = true;
      bench.startedAt = performance.now();
      bench.frames = [];
      benchOut.textContent = "Benchmark running for 5 seconds...";
    }
    refreshButtons();
  });
  refreshButtons();

  // ---- Frame loop ------------------------------------------------------------------------------------------
  const stepper = new FixedStepper(SIM_STEP, 8);
  const gpu = gpuName(renderer.getContext());
  const hud = el("stats");
  const tag = el("tag");
  const world = new THREE.Vector3();
  let lastTime = performance.now();
  let smoothedMs = 16.7;
  let lastHud = 0;
  let stepsThisSecond = 0;
  let stepsPerSecond = 0;
  let secondStart = lastTime;

  const frame = (now: number): void => {
    try {
      const realDt = Math.min(0.1, (now - lastTime) / 1000);
      const frameMs = now - lastTime;
      lastTime = now;
      smoothedMs += (frameMs - smoothedMs) * 0.1;

      const result = stepper.advance(realDt, state.speed);
      for (let s = 0; s < result.steps; s++) simStep();
      stepsThisSecond += result.steps;
      if (now - secondStart >= 1000) {
        stepsPerSecond = stepsThisSecond;
        stepsThisSecond = 0;
        secondStart = now;
      }

      // Cars read the two snapshots and interpolate. They never write to sim state.
      for (let i = 0; i < CAR_COUNT; i++) {
        const c = carPosition(i, result.alpha);
        const group = cars[i];
        group.position.set(c.x, c.y + 0.25 * CAR_SCALE, c.z);
        group.rotation.y = Math.atan2(-c.hz, c.hx);
      }

      // Camera target, smoothed.
      let tx = centre.x;
      let tz = centre.z;
      let ty = 0;
      const sel = carPosition(state.selected, result.alpha);
      if (state.mode === "car") {
        tx = sel.x;
        tz = sel.z;
        ty = sel.y;
      } else if (state.mode === "pack") {
        let n = 0;
        tx = 0;
        tz = 0;
        ty = 0;
        const selDist = dist[state.selected] as number;
        for (let i = 0; i < CAR_COUNT; i++) {
          let delta = Math.abs((dist[i] as number) - selDist);
          delta = Math.min(delta, track.length - delta);
          if (delta > 300) continue;
          const c = carPosition(i, result.alpha);
          tx += c.x;
          tz += c.z;
          ty += c.y;
          n++;
        }
        tx /= n;
        tz /= n;
        ty /= n;
      }
      const k = 1 - Math.exp(-realDt * 5);
      target.x += (tx - target.x) * k;
      target.y += (ty - target.y) * k;
      target.z += (tz - target.z) * k;
      const wantDistance = baseDistance[state.mode] * state.zoom[state.mode];
      currentDistance += (wantDistance - currentDistance) * k;
      const cosPitch = Math.cos(state.pitch);
      camera.position.set(
        target.x + currentDistance * cosPitch * Math.sin(state.yaw),
        target.y + currentDistance * Math.sin(state.pitch),
        target.z + currentDistance * cosPitch * Math.cos(state.yaw),
      );
      camera.lookAt(target.x, target.y, target.z);

      renderer.render(scene, camera);

      // Tag on the selected car, drawn as HTML at its projected position.
      world.set(sel.x, sel.y + 6, sel.z).project(camera);
      if (world.z < 1) {
        const x = (world.x * 0.5 + 0.5) * canvas.clientWidth;
        const y = (-world.y * 0.5 + 0.5) * canvas.clientHeight;
        tag.style.display = "block";
        tag.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
        tag.textContent = carLabel(state.selected);
      } else {
        tag.style.display = "none";
      }

      if (bench.active) {
        bench.frames.push(frameMs);
        if (now - bench.startedAt >= 5000) {
          bench.active = false;
          const sorted = [...bench.frames].sort((a, b) => a - b);
          const avgMs = sorted.reduce((a, b) => a + b, 0) / sorted.length;
          const p99 = sorted[Math.min(sorted.length - 1, Math.floor(0.99 * (sorted.length - 1)))] as number;
          const worst = sorted[sorted.length - 1] as number;
          const report = `avg ${(1000 / avgMs).toFixed(1)} fps, 1% low ${(1000 / p99).toFixed(1)} fps, worst frame ${worst.toFixed(1)} ms, ${sorted.length} frames, quality ${state.quality}, camera ${state.mode}, canvas ${canvas.clientWidth}x${canvas.clientHeight} at ${renderer.getPixelRatio()}x, GPU ${gpu}`;
          benchOut.textContent = `Benchmark: ${report}`;
          console.log(`Benchmark: ${report}`);
        }
      }

      if (now - lastHud > 250) {
        lastHud = now;
        const info = renderer.info.render;
        hud.textContent = `${(1000 / smoothedMs).toFixed(0)} fps (${smoothedMs.toFixed(1)} ms) | draw calls ${info.calls} | triangles ${info.triangles} | sim ${stepsPerSecond} steps/s (fixed ${Math.round(1 / SIM_STEP)} Hz) | ${state.quality} | ${state.speed}x | ${carLabel(state.selected)} | tick ${simSteps}`;
      }
      requestAnimationFrame(frame);
    } catch (error) {
      setStatus(`The render loop stopped: ${String(error)}\n${error instanceof Error ? (error.stack ?? "") : ""}`, true);
    }
  };

  setStatus("");
  requestAnimationFrame(frame);
}

window.addEventListener("error", (e) => setStatus(`Error: ${e.message}`, true));
window.addEventListener("unhandledrejection", (e) => setStatus(`Error: ${String(e.reason)}`, true));
main().catch((error: unknown) => setStatus(String(error instanceof Error ? error.message : error), true));
