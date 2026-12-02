// Canvas drawing for the lab page: track map coloured by speed, speed trace, wing sweep. No game logic here.

import type { SweepPoint } from "../sim/analysis.ts";
import type { LapResult } from "../sim/lapsim.ts";
import type { Track } from "../sim/track.ts";

export interface Palette {
  readonly ink: string;
  readonly panel: string;
  readonly line: string;
  readonly text: string;
  readonly muted: string;
  readonly accent: string;
  readonly ghost: string;
  readonly good: string;
  readonly bad: string;
}

/** Slow to fast: orange, yellow, aqua, blue. Chosen to stay apart on a dark background and for common colour blindness. */
export const SPEED_RAMP = ["#ff7a59", "#ffd166", "#8fe3d0", "#4aa3ff"] as const;

const rampRgb = SPEED_RAMP.map((hex) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)] as const);

export function rampColour(u: number): string {
  const x = Math.min(1, Math.max(0, u)) * (rampRgb.length - 1);
  const i = Math.min(rampRgb.length - 2, Math.floor(x));
  const f = x - i;
  const a = rampRgb[i] as readonly [number, number, number];
  const b = rampRgb[i + 1] as readonly [number, number, number];
  const mix = (k: 0 | 1 | 2): number => Math.round(a[k] + (b[k] - a[k]) * f);
  return `rgb(${mix(0)}, ${mix(1)}, ${mix(2)})`;
}

export interface Surface {
  readonly ctx: CanvasRenderingContext2D;
  readonly w: number;
  readonly h: number;
}

/** Size the canvas backing store to its CSS box at the device pixel ratio and return a cleared 2D context in CSS pixels. */
export function fit(canvas: HTMLCanvasElement): Surface {
  const dpr = window.devicePixelRatio || 1;
  const box = canvas.getBoundingClientRect();
  const w = Math.max(10, Math.round(box.width));
  const h = Math.max(10, Math.round(box.height));
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext("2d");
  if (ctx === null) throw new Error("This browser cannot draw on a canvas.");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

export interface CornerLabel {
  /** 1-based corner number in driving order. */
  readonly number: number;
  readonly name: string;
  readonly fromS: number;
  readonly toS: number;
  readonly midIndex: number;
  readonly turn: "left" | "right";
}

const FONT = '12px "IBM Plex Sans", system-ui, sans-serif';

function haloText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, fill: string, halo: string): void {
  ctx.lineWidth = 3;
  ctx.strokeStyle = halo;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

// ---------------------------------------------------------------- map

export interface MapView {
  readonly project: (i: number) => { x: number; y: number };
  readonly nearest: (px: number, py: number) => { index: number; distPx: number };
}

export function mapView(track: Track, w: number, h: number, pad = 34): MapView {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < track.n; i++) {
    const x = track.x[i] as number;
    const y = track.y[i] as number;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const scale = Math.min((w - 2 * pad) / (maxX - minX || 1), (h - 2 * pad) / (maxY - minY || 1));
  const ox = (w - scale * (maxX - minX)) / 2 - scale * minX;
  const oy = (h - scale * (maxY - minY)) / 2 + scale * maxY;
  const project = (i: number): { x: number; y: number } => ({ x: ox + scale * (track.x[i] as number), y: oy - scale * (track.y[i] as number) });
  const nearest = (px: number, py: number): { index: number; distPx: number } => {
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < track.n; i++) {
      const p = project(i);
      const d = (p.x - px) ** 2 + (p.y - py) ** 2;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return { index: best, distPx: Math.sqrt(bestD) };
  };
  return { project, nearest };
}

export interface MapInput {
  readonly track: Track;
  readonly speedKmh: ArrayLike<number>;
  readonly minKmh: number;
  readonly maxKmh: number;
  readonly corners: readonly CornerLabel[];
  readonly cursor: number | null;
}

export function drawMap(s: Surface, pal: Palette, input: MapInput): MapView {
  const { ctx, w, h } = s;
  const { track } = input;
  const view = mapView(track, w, h);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // Dark outline first, then the speed-coloured line on top.
  ctx.beginPath();
  for (let i = 0; i <= track.n; i++) {
    const p = view.project(i % track.n);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.lineWidth = 13;
  ctx.strokeStyle = pal.ink;
  ctx.stroke();
  ctx.lineWidth = 8;
  ctx.strokeStyle = pal.line;
  ctx.stroke();

  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  const span = input.maxKmh - input.minKmh || 1;
  for (let i = 0; i < track.n; i++) {
    const a = view.project(i);
    const b = view.project((i + 1) % track.n);
    const kmh = 0.5 * ((input.speedKmh[i] as number) + (input.speedKmh[(i + 1) % track.n] as number));
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = rampColour((kmh - input.minKmh) / span);
    ctx.stroke();
  }

  // Start line and direction arrow.
  const s0 = view.project(0);
  const hd = track.heading[0] as number;
  const nx = -Math.sin(hd);
  const ny = -Math.cos(hd); // screen y points down, so the left normal flips its y
  ctx.beginPath();
  ctx.moveTo(s0.x + nx * 11, s0.y + ny * 11);
  ctx.lineTo(s0.x - nx * 11, s0.y - ny * 11);
  ctx.lineWidth = 3;
  ctx.strokeStyle = pal.text;
  ctx.stroke();
  const ahead = view.project(Math.min(track.n - 1, 14));
  const dir = Math.atan2(ahead.y - s0.y, ahead.x - s0.x);
  const ax = s0.x + Math.cos(dir) * 36;
  const ay = s0.y + Math.sin(dir) * 36;
  ctx.beginPath();
  ctx.moveTo(ax + Math.cos(dir) * 8, ay + Math.sin(dir) * 8);
  ctx.lineTo(ax + Math.cos(dir + 2.5) * 7, ay + Math.sin(dir + 2.5) * 7);
  ctx.lineTo(ax + Math.cos(dir - 2.5) * 7, ay + Math.sin(dir - 2.5) * 7);
  ctx.closePath();
  ctx.fillStyle = pal.text;
  ctx.fill();

  // Corner numbers, pushed outward from the bend.
  ctx.font = FONT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const c of input.corners) {
    const p = view.project(c.midIndex);
    const heading = track.heading[c.midIndex] as number;
    const side = c.turn === "left" ? 1 : -1; // outward is to the right of a left-hander (screen y points down)
    const ox = Math.sin(heading) * side;
    const oy = Math.cos(heading) * side;
    haloText(ctx, String(c.number), p.x + ox * 17, p.y + oy * 17, pal.muted, pal.ink);
  }

  if (input.cursor !== null) {
    const p = view.project(input.cursor);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = pal.text;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = pal.ink;
    ctx.stroke();
  }
  return view;
}

// ---------------------------------------------------------------- speed trace

export interface TraceLayout {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
  readonly maxKmh: number;
  readonly x: (s: number) => number;
  readonly y: (kmh: number) => number;
  readonly sAt: (px: number) => number;
}

export function traceLayout(w: number, h: number, lapLengthM: number, topKmh: number): TraceLayout {
  const left = 42;
  const right = w - 12;
  const top = 38;
  const bottom = h - 24;
  const maxKmh = Math.ceil((topKmh + 5) / 50) * 50;
  return {
    left,
    right,
    top,
    bottom,
    maxKmh,
    x: (s) => left + ((right - left) * s) / lapLengthM,
    y: (kmh) => bottom - ((bottom - top) * kmh) / maxKmh,
    sAt: (px) => Math.min(lapLengthM, Math.max(0, ((px - left) / (right - left)) * lapLengthM)),
  };
}

export interface TraceInput {
  readonly track: Track;
  readonly current: LapResult;
  readonly reference: LapResult | null;
  readonly corners: readonly CornerLabel[];
  readonly cursor: number | null;
}

export function drawTrace(s: Surface, pal: Palette, input: TraceInput): TraceLayout {
  const { ctx, w, h } = s;
  const { track } = input;
  const lay = traceLayout(w, h, track.lapLengthM, input.current.topSpeedMs * 3.6);
  ctx.font = FONT;

  // DRS zones.
  ctx.fillStyle = "rgba(143, 227, 208, 0.10)";
  let runStart = -1;
  for (let i = 0; i <= track.n; i++) {
    const on = i < track.n && track.drs[i] === 1;
    if (on && runStart < 0) runStart = i;
    if (!on && runStart >= 0) {
      const x0 = lay.x(track.s[runStart] as number);
      const x1 = lay.x(i < track.n ? (track.s[i] as number) : track.lapLengthM);
      ctx.fillRect(x0, lay.top, x1 - x0, lay.bottom - lay.top);
      ctx.fillStyle = pal.muted;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText("DRS", (x0 + x1) / 2, lay.bottom - 6);
      ctx.fillStyle = "rgba(143, 227, 208, 0.10)";
      runStart = -1;
    }
  }

  // Grid and axes.
  ctx.lineWidth = 1;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let v = 0; v <= lay.maxKmh; v += 50) {
    const y = Math.round(lay.y(v)) + 0.5;
    ctx.strokeStyle = v === 0 ? pal.muted : pal.line;
    ctx.beginPath();
    ctx.moveTo(lay.left, y);
    ctx.lineTo(lay.right, y);
    ctx.stroke();
    ctx.fillStyle = pal.muted;
    ctx.fillText(String(v), lay.left - 6, y);
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (let m = 0; m <= track.lapLengthM; m += 1000) {
    ctx.fillStyle = pal.muted;
    ctx.fillText(m === 0 ? "0" : `${m / 1000} km`, lay.x(m), lay.bottom + 6);
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = pal.muted;
  ctx.fillText("km/h", 4, lay.top - 7);

  // Corner numbers along the top edge, on a second row when two would touch.
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  const lastX = [-Infinity, -Infinity];
  for (const c of input.corners) {
    const x = lay.x((c.fromS + c.toS) / 2);
    const row = x - (lastX[0] as number) >= 15 ? 0 : x - (lastX[1] as number) >= 15 ? 1 : -1;
    if (row < 0) continue;
    lastX[row] = x;
    ctx.fillStyle = pal.muted;
    ctx.fillText(String(c.number), x, lay.top - 7 - row * 14);
  }

  const line = (lap: LapResult, colour: string, width: number): void => {
    ctx.beginPath();
    for (let i = 0; i < track.n; i++) {
      const x = lay.x(track.s[i] as number);
      const y = lay.y((lap.v[i] as number) * 3.6);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.strokeStyle = colour;
    ctx.stroke();
  };
  if (input.reference !== null) line(input.reference, pal.ghost, 1.5);
  line(input.current, pal.accent, 2.25);

  if (input.cursor !== null) {
    const x = Math.round(lay.x(track.s[input.cursor] as number)) + 0.5;
    ctx.beginPath();
    ctx.moveTo(x, lay.top);
    ctx.lineTo(x, lay.bottom);
    ctx.lineWidth = 1;
    ctx.strokeStyle = pal.text;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, lay.y((input.current.v[input.cursor] as number) * 3.6), 4, 0, Math.PI * 2);
    ctx.fillStyle = pal.text;
    ctx.fill();
  }
  return lay;
}

// ---------------------------------------------------------------- wing sweep

export interface SweepInput {
  readonly points: readonly SweepPoint[];
  readonly total: number;
  readonly levelMin: number;
  readonly levelMax: number;
  readonly current: number;
  readonly currentLapS: number;
  readonly defaultLevel: number;
  readonly best: SweepPoint | null;
}

export function drawSweep(s: Surface, pal: Palette, input: SweepInput): void {
  const { ctx, w, h } = s;
  const left = 46;
  const right = w - 14;
  const top = 30;
  const bottom = h - 40;
  ctx.font = FONT;

  const times = input.points.map((p) => p.lapTimeS);
  times.push(input.currentLapS);
  const lo = Math.min(...times);
  const hi = Math.max(...times);
  const step = hi - lo > 4 ? 1 : 0.5;
  const yMin = Math.floor((lo - 0.05) / step) * step;
  const yMax = Math.ceil((hi + 0.05) / step) * step;
  const x = (level: number): number => left + ((right - left) * (level - input.levelMin)) / (input.levelMax - input.levelMin);
  const y = (t: number): number => bottom - ((bottom - top) * (t - yMin)) / (yMax - yMin);

  ctx.lineWidth = 1;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let t = yMin; t <= yMax + 1e-9; t += step) {
    const yy = Math.round(y(t)) + 0.5;
    ctx.strokeStyle = pal.line;
    ctx.beginPath();
    ctx.moveTo(left, yy);
    ctx.lineTo(right, yy);
    ctx.stroke();
    ctx.fillStyle = pal.muted;
    ctx.fillText(t.toFixed(1), left - 6, yy);
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (let l = Math.ceil(input.levelMin); l <= input.levelMax; l++) {
    ctx.fillStyle = pal.muted;
    ctx.fillText(String(l), x(l), bottom + 6);
  }
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = pal.muted;
  ctx.fillText("lap time (s)", 4, top - 16);
  ctx.textAlign = "right";
  ctx.fillText("wing level", right, bottom + 36);

  if (input.points.length > 1) {
    ctx.beginPath();
    input.points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(x(p.level), y(p.lapTimeS));
      else ctx.lineTo(x(p.level), y(p.lapTimeS));
    });
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.strokeStyle = input.points.length === input.total ? pal.text : pal.muted;
    ctx.stroke();
  }

  // Reference level (hollow), best level (diamond), current level (accent dot and guide).
  const ref = input.points.find((p) => Math.abs(p.level - input.defaultLevel) < 1e-6);
  if (ref !== undefined) {
    ctx.beginPath();
    ctx.arc(x(ref.level), y(ref.lapTimeS), 5, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = pal.ghost;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x(input.current), top);
  ctx.lineTo(x(input.current), bottom);
  ctx.lineWidth = 1;
  ctx.strokeStyle = pal.accent;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x(input.current), y(input.currentLapS), 5.5, 0, Math.PI * 2);
  ctx.fillStyle = pal.accent;
  ctx.fill();

  if (input.best !== null) {
    const bx = x(input.best.level);
    const by = y(input.best.lapTimeS);
    ctx.beginPath();
    ctx.moveTo(bx, by - 7);
    ctx.lineTo(bx + 6, by);
    ctx.lineTo(bx, by + 7);
    ctx.lineTo(bx - 6, by);
    ctx.closePath();
    ctx.fillStyle = pal.good;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = pal.ink;
    ctx.stroke();
    ctx.fillStyle = pal.good;
    ctx.textAlign = bx > (left + right) / 2 ? "right" : "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(`best ${input.best.level.toFixed(1)}`, bx + (bx > (left + right) / 2 ? -10 : 10), by - 10);
  }
}
