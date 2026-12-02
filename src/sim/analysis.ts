// Questions a lab screen (and later the race engineer) asks of the lap solver: how much does each part of the car
// matter on this circuit, and where is the best wing level. Pure functions on top of solveLap.

import { withDownforceScale, withDragScale, withFuel, withGrip, withIcePower, withWing, type CarParams } from "./car.ts";
import { solveLap, type LapResult } from "./lapsim.ts";
import type { Track } from "./track.ts";

export function lapFor(track: Track, car: CarParams, airDensity: number): LapResult {
  return solveLap(track, car, { airDensity });
}

export interface SensitivityRow {
  readonly id: "mass" | "grip" | "downforce" | "drag" | "power";
  readonly label: string;
  /** The size of the change tested, as text ("1 kg", "1%", "10 kW"). */
  readonly amount: string;
  /** Change in lap time in seconds when the quantity goes up by the amount (negative = faster). */
  readonly plusS: number;
  /** Change in lap time in seconds when it goes down by the amount. */
  readonly minusS: number;
}

/**
 * Lap-time change for a small step up and down in mass, tyre grip, downforce, drag and engine power, around the car as given.
 * Downforce moves alone here (drag fixed), so the table separates what a wing change bundles together.
 */
export function sensitivities(track: Track, car: CarParams, airDensity: number, baseLapTimeS?: number): SensitivityRow[] {
  const lap = (c: CarParams): number => lapFor(track, c, airDensity).lapTimeS;
  const base = baseLapTimeS ?? lap(car);
  const row = (id: SensitivityRow["id"], label: string, amount: string, up: CarParams, down: CarParams): SensitivityRow => ({
    id,
    label,
    amount,
    plusS: lap(up) - base,
    minusS: lap(down) - base,
  });
  return [
    row("mass", "Mass", "1 kg", withFuel(car, 1), withFuel(car, -1)),
    row("grip", "Tyre grip", "1%", withGrip(car, car.gripScale * 1.01), withGrip(car, car.gripScale * 0.99)),
    row("downforce", "Downforce", "1%", withDownforceScale(car, 1.01), withDownforceScale(car, 0.99)),
    row("drag", "Drag", "1%", withDragScale(car, 1.01), withDragScale(car, 0.99)),
    row("power", "Engine power", "10 kW", withIcePower(car, 10_000), withIcePower(car, -10_000)),
  ];
}

export interface SweepPoint {
  readonly level: number;
  readonly lapTimeS: number;
}

export function wingLevels(car: CarParams, step = 0.5): number[] {
  const out: number[] = [];
  for (let level = car.wingLevelMin; level <= car.wingLevelMax + 1e-9; level += step) out.push(Math.round(level * 1000) / 1000);
  return out;
}

export function wingPoint(track: Track, car: CarParams, airDensity: number, level: number): SweepPoint {
  return { level, lapTimeS: lapFor(track, withWing(car, level), airDensity).lapTimeS };
}

/** Lap time at each wing level, everything else as given. */
export function wingSweep(track: Track, car: CarParams, airDensity: number, levels: readonly number[] = wingLevels(car)): SweepPoint[] {
  return levels.map((level) => wingPoint(track, car, airDensity, level));
}

/** The fastest swept point, refined with a parabola through its two neighbours when it is not at an end of the range. */
export function bestWing(points: readonly SweepPoint[]): SweepPoint {
  if (points.length === 0) throw new Error("empty wing sweep");
  let k = 0;
  points.forEach((p, i) => {
    if (p.lapTimeS < (points[k] as SweepPoint).lapTimeS) k = i;
  });
  const mid = points[k] as SweepPoint;
  const lo = points[k - 1];
  const hi = points[k + 1];
  if (lo === undefined || hi === undefined) return mid;
  const denom = lo.lapTimeS - 2 * mid.lapTimeS + hi.lapTimeS;
  if (denom <= 1e-12) return mid;
  const shift = (0.5 * (lo.lapTimeS - hi.lapTimeS)) / denom; // in steps, between -0.5 and 0.5 at a true minimum
  const stepLevel = (hi.level - lo.level) / 2;
  const level = mid.level + Math.max(-0.5, Math.min(0.5, shift)) * stepLevel;
  const lapTimeS = mid.lapTimeS - 0.25 * (lo.lapTimeS - hi.lapTimeS) * shift;
  return { level, lapTimeS: Math.min(lapTimeS, mid.lapTimeS) };
}
