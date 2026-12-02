// Lap Lab: the slice 1 playtest page. Runs the real lap solver in the browser on the two circuits and shows what a wing
// change does. No game state lives here; everything shown is a function of (circuit, wing level).

import eraBundle from "../../data/eras/era1-hybrid-drs.json";
import monteluceFile from "../../data/tracks/monteluce.json";
import silverpineFile from "../../data/tracks/silverpine.json";
import { bestWing, lapFor, sensitivities, wingLevels, wingPoint, type SensitivityRow, type SweepPoint } from "../sim/analysis.ts";
import { airDensity, carFromEra, withWing } from "../sim/car.ts";
import type { LapResult } from "../sim/lapsim.ts";
import { buildTrack, type Track } from "../sim/track.ts";
import { parseTrackFile, type TrackFile } from "../sim/trackfile.ts";
import { G, formatLapTime } from "../sim/units.ts";
import { drawMap, drawSweep, drawTrace, fit, type CornerLabel, type MapView, type Palette, type TraceLayout } from "./draw.ts";

interface Circuit {
  readonly id: string;
  readonly file: TrackFile;
  readonly track: Track;
  readonly rho: number;
  readonly corners: CornerLabel[];
  /** Lap at the reference wing level, drawn as the grey ghost. */
  readonly reference: LapResult;
  readonly sweep: SweepPoint[];
  sweeping: boolean;
  best: SweepPoint | null;
}

const MINUS = "−";

function el<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (node === null) throw new Error(`Page is missing #${id}`);
  return node as T;
}

const baseCar = carFromEra(eraBundle);
const referenceLevel = baseCar.wingLevelDefault;

function makeCircuit(raw: unknown): Circuit {
  const file = parseTrackFile(raw);
  const track = buildTrack(file.layout, 5);
  const rho = airDensity(file.layout.altitudeM, file.layout.airTempC);
  const corners: CornerLabel[] = [];
  let number = 0;
  file.layout.segments.forEach((seg, j) => {
    if (seg.kind !== "corner") return;
    let first = -1;
    let last = -1;
    for (let i = 0; i < track.n; i++) {
      if (track.segment[i] === j) {
        if (first < 0) first = i;
        last = i;
      }
    }
    if (first < 0) return;
    number += 1;
    corners.push({
      number,
      name: seg.name ?? `Corner ${number}`,
      fromS: track.s[first] as number,
      toS: (track.s[last] as number) + track.stepM,
      midIndex: Math.round((first + last) / 2),
      turn: seg.turn,
    });
  });
  return { id: file.id, file, track, rho, corners, reference: lapFor(track, withWing(baseCar, referenceLevel), rho), sweep: [], sweeping: false, best: null };
}

const palette = (): Palette => {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string): string => css.getPropertyValue(name).trim();
  return { ink: v("--ink"), panel: v("--panel"), line: v("--line"), text: v("--text"), muted: v("--muted"), accent: v("--accent"), ghost: "#5b6b7c", good: v("--good"), bad: v("--bad") };
};

function start(): void {
  const circuits = [makeCircuit(silverpineFile), makeCircuit(monteluceFile)];
  const state = { circuit: circuits[0] as Circuit, wing: referenceLevel, cursor: null as number | null };
  let current: LapResult = lapFor(state.circuit.track, withWing(baseCar, state.wing), state.circuit.rho);
  let mapViewNow: MapView | null = null;
  let traceNow: TraceLayout | null = null;
  let drawQueued = false;
  let sensTimer = 0;

  const canvases = { map: el<HTMLCanvasElement>("map"), trace: el<HTMLCanvasElement>("trace"), sweep: el<HTMLCanvasElement>("sweep") };
  const slider = el<HTMLInputElement>("wing");
  const bestButton = el<HTMLButtonElement>("bestWing");

  // ---- circuit tabs
  const tabs = el("tabs");
  for (const c of circuits) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = c.file.name;
    b.dataset["id"] = c.id;
    b.addEventListener("click", () => selectCircuit(c.id));
    tabs.appendChild(b);
  }

  function selectCircuit(id: string): void {
    const next = circuits.find((c) => c.id === id) ?? circuits[0];
    if (next === undefined) return;
    state.circuit = next;
    state.cursor = null;
    try {
      history.replaceState(null, "", `#${next.id}`);
    } catch {
      // A sandboxed frame may refuse; the page works without a hash.
    }
    for (const b of Array.from(tabs.children)) (b as HTMLElement).setAttribute("aria-pressed", String((b as HTMLElement).dataset["id"] === next.id));
    recompute();
    startSweep(next);
  }

  // ---- wing sweep, computed a couple of points at a time so the page stays responsive
  function startSweep(c: Circuit): void {
    if (c.sweeping || c.sweep.length > 0) {
      updateBestButton();
      return;
    }
    c.sweeping = true;
    const levels = wingLevels(baseCar);
    const stepOnce = (): void => {
      for (let k = 0; k < 2 && c.sweep.length < levels.length; k++) c.sweep.push(wingPoint(c.track, baseCar, c.rho, levels[c.sweep.length] as number));
      if (c.sweep.length < levels.length) {
        setTimeout(stepOnce, 0);
      } else {
        c.sweeping = false;
        c.best = bestWing(c.sweep);
      }
      if (c === state.circuit) {
        renderSummary();
        updateBestButton();
        scheduleDraw();
      }
    };
    setTimeout(stepOnce, 0);
  }

  function updateBestButton(): void {
    const best = state.circuit.best;
    bestButton.disabled = best === null;
    bestButton.textContent = best === null ? "Best wing" : `Best wing: ${best.level.toFixed(1)}`;
  }

  // ---- summary
  function signed(x: number, digits = 3): string {
    const t = Math.abs(x).toFixed(digits);
    return `${x < 0 ? MINUS : "+"}${t}`;
  }

  function renderSummary(): void {
    const c = state.circuit;
    el("lapTime").textContent = formatLapTime(current.lapTimeS);
    const delta = current.lapTimeS - c.reference.lapTimeS;
    const d = el("lapDelta");
    if (Math.abs(state.wing - referenceLevel) < 0.05) {
      d.textContent = `reference setting, wing level ${referenceLevel}`;
      d.className = "s";
    } else {
      d.textContent = `${signed(delta)} s against wing level ${referenceLevel}`;
      d.className = `s ${delta < 0 ? "good" : "bad"}`;
    }
    el("avg").textContent = ((c.track.lapLengthM / current.lapTimeS) * 3.6).toFixed(0);
    el("top").textContent = (current.topSpeedMs * 3.6).toFixed(0);
    el("slow").textContent = (current.minSpeedMs * 3.6).toFixed(0);
    el("full").textContent = `${(current.fullThrottleShare * 100).toFixed(0)}%`;
    el("wingOut").textContent = state.wing.toFixed(1);
    el("mapNote").textContent = `${(c.track.lapLengthM / 1000).toFixed(2)} km, ${c.corners.length} corners, ${c.file.layout.altitudeM} m above sea level`;
    const best = c.best;
    el("sweepNote").textContent =
      best === null ? "calculating..." : `best ${best.level.toFixed(1)}, ${signed(best.lapTimeS - c.reference.lapTimeS)} s against level ${referenceLevel}`;
  }

  // ---- drawing
  function scheduleDraw(): void {
    if (drawQueued) return;
    drawQueued = true;
    requestAnimationFrame(() => {
      drawQueued = false;
      drawAll();
    });
  }

  function drawAll(): void {
    const c = state.circuit;
    const pal = palette();
    const speedKmh = Array.from(current.v, (x) => x * 3.6);
    const lo = Math.min(...speedKmh);
    const hi = Math.max(...speedKmh);
    el("scaleRange").textContent = `${Math.round(lo)} to ${Math.round(hi)} km/h`;
    mapViewNow = drawMap(fit(canvases.map), pal, { track: c.track, speedKmh, minKmh: lo, maxKmh: hi, corners: c.corners, cursor: state.cursor });
    traceNow = drawTrace(fit(canvases.trace), pal, {
      track: c.track,
      current,
      reference: Math.abs(state.wing - referenceLevel) < 0.05 ? null : c.reference,
      corners: c.corners,
      cursor: state.cursor,
    });
    drawSweep(fit(canvases.sweep), pal, {
      points: c.sweep,
      total: wingLevels(baseCar).length,
      levelMin: baseCar.wingLevelMin,
      levelMax: baseCar.wingLevelMax,
      current: state.wing,
      currentLapS: current.lapTimeS,
      defaultLevel: referenceLevel,
      best: c.best,
    });
    renderReadout();
  }

  function renderReadout(): void {
    const out = el("readout");
    const i = state.cursor;
    if (i === null) {
      out.innerHTML = "<span>Move over the map or the trace to read a point.</span>";
      return;
    }
    const c = state.circuit;
    const seg = c.file.layout.segments[c.track.segment[i] as number];
    const corner = c.corners.find((k) => i >= 0 && (c.track.s[i] as number) >= k.fromS - 1e-6 && (c.track.s[i] as number) < k.toS - 1e-6);
    const where = corner !== undefined ? `Corner ${corner.number}, ${corner.name}` : (seg?.name ?? "Straight");
    const v = current.v[i] as number;
    const lat = (v * v * Math.abs(c.track.curvature[i] as number)) / G;
    const lon = (current.ax[i] as number) / G;
    out.innerHTML =
      `<b>${where}</b> <span>at</span> ${Math.round(c.track.s[i] as number).toLocaleString("en-US")} m, ${(current.t[i] as number).toFixed(1)} s into the lap<br>` +
      `${(v * 3.6).toFixed(0)} km/h <span>&middot; sideways</span> ${lat.toFixed(1)} g <span>&middot; ${lon >= 0 ? "accelerating" : "braking"}</span> ${Math.abs(lon).toFixed(1)} g`;
  }

  // ---- sensitivity table (computed after the slider settles)
  function renderSens(rows: readonly SensitivityRow[]): void {
    const body = el("sensBody");
    body.innerHTML = "";
    const all = rows.flatMap((r) => [Math.abs(r.plusS), Math.abs(r.minusS)]);
    const max = Math.max(...all, 1e-9);
    for (const r of rows) {
      const tr = document.createElement("tr");
      const cell = (v: number): string => {
        const w = Math.round((Math.abs(v) / max) * 100);
        const colour = v < 0 ? "var(--good)" : "var(--bad)";
        return `<td class="num bar"><b style="width:${w}%; background:${colour}"></b><span class="${v < 0 ? "good" : "bad"}">${signed(v)}</span></td>`;
      };
      tr.innerHTML = `<td>${r.label}</td><td>${r.amount}</td>${cell(r.plusS)}${cell(r.minusS)}`;
      body.appendChild(tr);
    }
    el("sens").classList.remove("stale");
  }

  function scheduleSens(): void {
    el("sens").classList.add("stale");
    window.clearTimeout(sensTimer);
    sensTimer = window.setTimeout(() => {
      const c = state.circuit;
      renderSens(sensitivities(c.track, withWing(baseCar, state.wing), c.rho, current.lapTimeS));
    }, 160);
  }

  function recompute(): void {
    const c = state.circuit;
    current = lapFor(c.track, withWing(baseCar, state.wing), c.rho);
    renderSummary();
    updateBestButton();
    scheduleDraw();
    scheduleSens();
  }

  // ---- inputs
  slider.addEventListener("input", () => {
    state.wing = Math.min(baseCar.wingLevelMax, Math.max(baseCar.wingLevelMin, parseFloat(slider.value)));
    recompute();
  });
  el("resetWing").addEventListener("click", () => setWing(referenceLevel));
  bestButton.addEventListener("click", () => {
    const best = state.circuit.best;
    if (best !== null) setWing(Math.round(best.level * 10) / 10);
  });
  function setWing(level: number): void {
    state.wing = level;
    slider.value = String(level);
    recompute();
  }

  const pointerPos = (ev: PointerEvent, canvas: HTMLCanvasElement): { x: number; y: number } => {
    const box = canvas.getBoundingClientRect();
    return { x: ev.clientX - box.left, y: ev.clientY - box.top };
  };
  const setCursor = (i: number | null): void => {
    if (state.cursor === i) return;
    state.cursor = i;
    scheduleDraw();
  };
  const onMap = (ev: PointerEvent): void => {
    if (mapViewNow === null) return;
    const p = pointerPos(ev, canvases.map);
    const hit = mapViewNow.nearest(p.x, p.y);
    setCursor(hit.distPx < 32 ? hit.index : null);
  };
  const onTrace = (ev: PointerEvent): void => {
    if (traceNow === null) return;
    const p = pointerPos(ev, canvases.trace);
    if (p.x < traceNow.left - 4 || p.x > traceNow.right + 4) return setCursor(null);
    const c = state.circuit;
    setCursor(Math.round(traceNow.sAt(p.x) / c.track.stepM) % c.track.n);
  };
  canvases.map.addEventListener("pointermove", onMap);
  canvases.map.addEventListener("pointerdown", onMap);
  canvases.trace.addEventListener("pointermove", onTrace);
  canvases.trace.addEventListener("pointerdown", onTrace);
  for (const canvas of [canvases.map, canvases.trace]) {
    canvas.addEventListener("pointerleave", () => setCursor(null));
    canvas.addEventListener("pointercancel", () => setCursor(null));
  }

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => scheduleDraw());
    for (const canvas of Object.values(canvases)) ro.observe(canvas);
  }
  void document.fonts?.ready.then(() => scheduleDraw());
  window.addEventListener("hashchange", () => selectCircuit(location.hash.slice(1)));

  selectCircuit(location.hash.slice(1) || (circuits[0] as Circuit).id);
}

try {
  start();
} catch (err) {
  const box = document.getElementById("error");
  if (box !== null) {
    box.style.display = "block";
    box.textContent = `The lab could not start.\n${err instanceof Error ? err.message : String(err)}`;
  }
  throw err;
}
