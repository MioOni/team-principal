// Quasi-steady-state lap-time solver: a point mass on a fixed line with per-axle loads.
// Tyre force per axle follows F = p1 * Fz + p2 * Fz^2 per tyre (Heilmeier 2022), with load transfer along and across the car,
// downforce and drag proportional to v^2, a friction ellipse between lateral and longitudinal force, and power-limited
// acceleration. Method: corner speed limit at every sample, a forward pass (traction and power) and a backward pass (braking).
// Reference for the structure: docs/06-physics-research.md section 2. Written from the papers' description, not from LGPL code.

import { GRAVITY, wingFactors, type CarParams, type TyreCurve } from "./car.ts";
import type { Track } from "./track.ts";

export interface Conditions {
  /** kg/m^3. Use airDensity(altitude, temperature). */
  readonly airDensity: number;
  /** Fuel on board in kg, added to the car mass. */
  readonly fuelKg?: number;
  /** How the MGU-K deploys: none, full (all lap), or average (energy limit spread over the lap). Default average. */
  readonly hybrid?: "none" | "full" | "average";
  /** Allow DRS on flagged straights. Default true. */
  readonly drs?: boolean;
}

export interface LapResult {
  readonly lapTimeS: number;
  /** Speed at every sample in m/s. */
  readonly v: Float64Array;
  /** Corner-limited speed at every sample (no acceleration limits), m/s. */
  readonly vLimit: Float64Array;
  /** Longitudinal acceleration used between sample i and i+1, m/s^2. */
  readonly ax: Float64Array;
  /** Cumulative time at each sample start, s. */
  readonly t: Float64Array;
  readonly topSpeedMs: number;
  readonly minSpeedMs: number;
  readonly fullThrottleShare: number;
  readonly mgukFraction: number;
}

interface Aero {
  readonly downFront: number;
  readonly downRear: number;
  readonly drag: number;
}

export function aeroForces(car: CarParams, rho: number, v: number, drsOpen: boolean): Aero {
  const f = wingFactors(car);
  const q = 0.5 * rho * v * v;
  const cda = (drsOpen ? car.dragAreaDrsM2 : car.dragAreaM2) * f.drag;
  return { downFront: q * car.liftAreaFrontM2 * f.lift, downRear: q * car.liftAreaRearM2 * f.lift, drag: q * cda };
}

/** Force one axle can give (lateral or, times longToLat, longitudinal) at a given axle load and lateral load transfer. */
function axleForce(tyre: TyreCurve, fzAxle: number, transfer: number, gripScale: number): number {
  const fz = Math.max(0, fzAxle);
  const d = Math.min(Math.abs(transfer), fz / 2);
  // two tyres at fz/2 +- d, each giving fzi * (p1 + p2 * fzi)
  return gripScale * (tyre.p1 * fz + tyre.p2 * (fz * fz * 0.5 + 2 * d * d));
}

interface Axles {
  readonly fzFront: number;
  readonly fzRear: number;
  readonly dFront: number;
  readonly dRear: number;
}

function axleLoads(car: CarParams, aero: Aero, ax: number, ay: number): Axles {
  const w = car.massKg * GRAVITY;
  const longTransfer = (car.massKg * ax * car.comHeightM) / car.wheelbaseM;
  const latTotal = (car.massKg * Math.abs(ay) * car.comHeightM) / car.trackWidthM;
  return {
    fzFront: w * car.staticFrontFraction + aero.downFront - longTransfer,
    fzRear: w * (1 - car.staticFrontFraction) + aero.downRear + longTransfer,
    dFront: latTotal * car.rollTransferFrontShare,
    dRear: latTotal * (1 - car.rollTransferFrontShare),
  };
}

/** Largest steady lateral acceleration (m/s^2) at speed v with no longitudinal acceleration, assuming a perfectly balanced setup. */
export function lateralCapacity(car: CarParams, rho: number, v: number, drsOpen = false): number {
  const aero = aeroForces(car, rho, v, drsOpen);
  let ay = 4 * GRAVITY;
  for (let i = 0; i < 8; i++) {
    const a = axleLoads(car, aero, 0, ay);
    const fy = axleForce(car.frontTyre, a.fzFront, a.dFront, car.gripScale) + axleForce(car.rearTyre, a.fzRear, a.dRear, car.gripScale);
    ay = fy / car.massKg;
  }
  return ay;
}

/** Highest speed (m/s) the car can hold on a flat curve of the given curvature (1/m, absolute). */
export function cornerSpeedLimit(car: CarParams, rho: number, curvature: number): number {
  const k = Math.abs(curvature);
  if (k < 1e-9) return car.maxSpeedMs;
  const g = (v: number): number => lateralCapacity(car, rho, v) - v * v * k;
  if (g(car.maxSpeedMs) >= 0) return car.maxSpeedMs;
  let lo = 1;
  let hi = car.maxSpeedMs;
  for (let i = 0; i < 60; i++) {
    const mid = 0.5 * (lo + hi);
    if (g(mid) > 0) lo = mid;
    else hi = mid;
  }
  return lo;
}

/** Radius (m) at which speed v is exactly the limit: the inverse of cornerSpeedLimit. */
export function radiusForCornerSpeed(car: CarParams, rho: number, v: number): number {
  return (v * v) / lateralCapacity(car, rho, v);
}

function ellipseShare(ay: number, ayCap: number): number {
  const u = Math.min(1, Math.abs(ay) / Math.max(ayCap, 1e-9));
  return Math.sqrt(Math.max(0, 1 - u * u));
}

export interface Power {
  /** Power at the wheels in watts. */
  readonly wheelW: number;
}

/** Longitudinal acceleration (m/s^2, positive) the car can give at speed v while also pulling lateral acceleration ay. */
export function accelerationCapacity(car: CarParams, rho: number, v: number, ay: number, slope: number, drsOpen: boolean, wheelPowerW: number): number {
  const aero = aeroForces(car, rho, v, drsOpen);
  const share = ellipseShare(ay, lateralCapacity(car, rho, v, drsOpen));
  const roll = car.rollingResistance * (car.massKg * GRAVITY + aero.downFront + aero.downRear);
  const grade = car.massKg * GRAVITY * slope;
  const power = wheelPowerW / Math.max(v, 1);
  let ax = 0;
  for (let i = 0; i < 6; i++) {
    const a = axleLoads(car, aero, ax, ay);
    const traction = car.longToLat * axleForce(car.rearTyre, a.fzRear, a.dRear, car.gripScale) * share;
    const drive = Math.min(power, traction);
    ax = (drive - aero.drag - roll - grade) / car.massKg;
  }
  return ax;
}

/** Deceleration (m/s^2, positive) the car can give at speed v while also pulling lateral acceleration ay. DRS closed. */
export function brakingCapacity(car: CarParams, rho: number, v: number, ay: number, slope: number): number {
  const aero = aeroForces(car, rho, v, false);
  const share = ellipseShare(ay, lateralCapacity(car, rho, v, false));
  const roll = car.rollingResistance * (car.massKg * GRAVITY + aero.downFront + aero.downRear);
  const grade = car.massKg * GRAVITY * slope;
  let decel = 3 * GRAVITY;
  for (let i = 0; i < 6; i++) {
    const a = axleLoads(car, aero, -decel, ay);
    const brake = car.longToLat * (axleForce(car.frontTyre, a.fzFront, a.dFront, car.gripScale) + axleForce(car.rearTyre, a.fzRear, a.dRear, car.gripScale)) * share;
    decel = (brake + aero.drag + roll + grade) / car.massKg;
  }
  return decel;
}

function wheelPower(car: CarParams, mgukFraction: number): number {
  return (car.icePowerW + car.mgukPowerW * mgukFraction) * car.drivetrainEfficiency;
}

function solveOnce(track: Track, car: CarParams, rho: number, wheelPowerW: number, useDrs: boolean): Omit<LapResult, "mgukFraction"> {
  const n = track.n;
  const ds = track.stepM;
  const vLimit = new Float64Array(n);
  let iMin = 0;
  for (let i = 0; i < n; i++) {
    vLimit[i] = cornerSpeedLimit(car, rho, track.curvature[i] as number);
    if ((vLimit[i] as number) < (vLimit[iMin] as number)) iMin = i;
  }
  // Forward pass from the slowest corner. When no corner binds (a long loop of fast curves), the start speed is not reachable,
  // so go round again from where the last lap ended until the start speed settles.
  const vf = new Float64Array(n);
  let vStart = vLimit[iMin] as number;
  for (let lap = 0; lap < 12; lap++) {
    vf[iMin] = vStart;
    for (let k = 0; k < n; k++) {
      const i = (iMin + k) % n;
      const j = (i + 1) % n;
      const vi = vf[i] as number;
      const ay = vi * vi * Math.abs(track.curvature[i] as number);
      const ax = accelerationCapacity(car, rho, vi, ay, track.slope[i] as number, useDrs && track.drs[i] === 1, wheelPowerW);
      const v2 = vi * vi + 2 * ax * ds;
      const next = Math.min(vLimit[j] as number, Math.sqrt(Math.max(v2, 1)));
      if (k < n - 1) vf[j] = next;
      else vStart = Math.abs(next - vStart) < 1e-4 ? vStart : next;
    }
    if (vStart === vf[iMin]) break;
  }
  // backward pass from the slowest point, once round the lap
  const v = new Float64Array(n);
  v[iMin] = vf[iMin] as number;
  for (let k = 0; k < n - 1; k++) {
    const j = (((iMin - k) % n) + n) % n;
    const i = (j - 1 + n) % n;
    const vj = v[j] as number;
    let vi = vj;
    for (let it = 0; it < 3; it++) {
      const ay = vi * vi * Math.abs(track.curvature[i] as number);
      const decel = brakingCapacity(car, rho, 0.5 * (vi + vj), ay, track.slope[i] as number);
      vi = Math.sqrt(vj * vj + 2 * decel * ds);
    }
    v[i] = Math.min(vf[i] as number, vi);
  }
  // time and accelerations
  const t = new Float64Array(n + 1);
  const ax = new Float64Array(n);
  let top = 0;
  let low = Infinity;
  let full = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const vi = v[i] as number;
    const vj = v[j] as number;
    t[i + 1] = (t[i] as number) + (2 * ds) / (vi + vj);
    ax[i] = (vj * vj - vi * vi) / (2 * ds);
    if (vi > top) top = vi;
    if (vi < low) low = vi;
    if ((track.curvature[i] as number) === 0 && ax[i]! >= -0.05) full++;
  }
  return { lapTimeS: t[n] as number, v, vLimit, ax, t, topSpeedMs: top, minSpeedMs: low, fullThrottleShare: full / n };
}

export function solveLap(track: Track, baseCar: CarParams, cond: Conditions): LapResult {
  const car: CarParams = cond.fuelKg ? { ...baseCar, massKg: baseCar.massKg + cond.fuelKg } : baseCar;
  const mode = cond.hybrid ?? "average";
  const useDrs = cond.drs ?? true;
  let fraction = mode === "none" ? 0 : 1;
  let result = solveOnce(track, car, cond.airDensity, wheelPower(car, fraction), useDrs);
  if (mode === "average") {
    for (let i = 0; i < 3; i++) {
      fraction = Math.min(1, car.energyDeployPerLapJ / (car.mgukPowerW * result.lapTimeS));
      result = solveOnce(track, car, cond.airDensity, wheelPower(car, fraction), useDrs);
    }
  }
  return { ...result, mgukFraction: fraction };
}
