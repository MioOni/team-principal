// Turns a design sheet (what the circuit should feel like) into a track layout (exact geometry the sim can drive).
// A design sheet gives straights by rough length and corners by turn, angle and apex speed. Two things change in conversion:
//   1. Each corner's radius comes from its apex speed through the car model, so the car can just hold that speed at the apex.
//   2. The straights stretch or shrink, and the corner angles move a little, by the smallest amount that closes the loop,
//      keeps a full turn and matches the lap length (a few Newton steps on four equations).
// Pure functions. Written because the ChatGPT drafts do neither (docs: data/tracks/drafts/README.md).

import { radiusForCornerSpeed } from "../sim/lapsim.ts";
import type { CarParams } from "../sim/car.ts";
import type { ElevationKey, SegmentSpec, TrackLayout } from "../sim/track.ts";

export interface DesignStraight {
  readonly kind: "straight";
  readonly name: string;
  readonly lengthM: number;
  readonly drs?: boolean;
  /** Keep this length exactly (for example the start straight). */
  readonly fixed?: boolean;
}

export interface DesignCorner {
  readonly kind: "corner";
  readonly name: string;
  readonly turn: "left" | "right";
  readonly angleDeg: number;
  /** Speed the car can just hold at the tightest point, in km/h. */
  readonly apexKmh: number;
}

export type DesignElement = DesignStraight | DesignCorner;

export interface DesignSheet {
  readonly id: string;
  readonly name: string;
  readonly draftId: string;
  readonly direction: "clockwise" | "anticlockwise";
  /** Set only when the design changes the draft's archetype (Old Port Marina: street became stop_start). */
  readonly archetype?: string;
  /** Target lap length in metres. */
  readonly lapLengthM: number;
  readonly altitudeM: number;
  readonly airTempC: number;
  readonly widthM: number;
  readonly elements: readonly DesignElement[];
  /** Height profile as fractions of the lap, closed by the sampler. */
  readonly elevation: readonly { atFraction: number; heightM: number }[];
  /** Scenery for the 3D view, attached to elements by name. */
  readonly scenery?: readonly { atElement: string; side: "left" | "right" | "both"; kind: string; size: string; note?: string }[];
}

export interface ConversionReport {
  readonly lapLengthM: number;
  readonly totalTurnDeg: number;
  readonly maxStraightChangePct: number;
  readonly maxAngleChangeDeg: number;
  readonly minStraightM: number;
  readonly cornerCount: number;
  readonly minRadiusM: number;
  readonly maxRadiusM: number;
}

export interface Conversion {
  readonly layout: TrackLayout;
  /** Apex speed (km/h) each corner was designed for, by segment index (0 for straights). */
  readonly apexKmh: readonly number[];
  readonly report: ConversionReport;
}

/** Solve A x = b for a small dense system by Gaussian elimination with partial pivoting. */
function solveLinear(a: number[][], b: number[]): number[] {
  const n = b.length;
  const m = a.map((row, i) => [...row, b[i] as number]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs((m[r] as number[])[c] as number) > Math.abs((m[p] as number[])[c] as number)) p = r;
    [m[c], m[p]] = [m[p] as number[], m[c] as number[]];
    const pivot = (m[c] as number[])[c] as number;
    if (Math.abs(pivot) < 1e-12) throw new Error("closure system is singular: the layout needs more freedom (add free straights pointing in different directions)");
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = ((m[r] as number[])[c] as number) / pivot;
      for (let k = c; k <= n; k++) (m[r] as number[])[k] = ((m[r] as number[])[k] as number) - f * ((m[c] as number[])[k] as number);
    }
  }
  return m.map((row, i) => (row[n] as number) / (row[i] as number));
}

/**
 * Convert a design sheet. Throws if the corner angles do not add up to a full circle in the stated direction or if the
 * loop cannot be closed with positive straights.
 */
export function convertDesign(sheet: DesignSheet, car: CarParams, airDensity: number): Conversion {
  const els = sheet.elements;
  const want = sheet.direction === "anticlockwise" ? 360 : -360;
  const sign = (e: DesignCorner): number => (e.turn === "left" ? 1 : -1);
  const signed0 = els.reduce((a, e) => a + (e.kind === "corner" ? sign(e) * e.angleDeg : 0), 0);
  if (Math.abs(signed0 - want) > 90) throw new Error(`${sheet.id}: corners turn ${signed0} degrees, a ${sheet.direction} loop needs about ${want}`);

  const radii = els.map((e) => (e.kind === "corner" ? radiusForCornerSpeed(car, airDensity, e.apexKmh / 3.6) : 0));
  const freeIdx: number[] = [];
  const cornerIdx: number[] = [];
  els.forEach((e, i) => {
    if (e.kind === "straight" && !e.fixed) freeIdx.push(i);
    if (e.kind === "corner") cornerIdx.push(i);
  });
  const nf = freeIdx.length;
  const nc = cornerIdx.length;
  const ANGLE_SCALE_DEG = 25; // an angle change of this size costs as much as stretching a straight by 100%
  // unknowns: relative stretch of every free straight, then angle offset (degrees) of every corner
  const evaluate = (u: number[]): number[] => {
    let h = 0;
    let x = 0;
    let y = 0;
    let len = 0;
    let turn = 0;
    els.forEach((e, i) => {
      if (e.kind === "straight") {
        const k = freeIdx.indexOf(i);
        const l = e.lengthM * (k >= 0 ? 1 + (u[k] as number) : 1);
        x += l * Math.cos(h);
        y += l * Math.sin(h);
        len += l;
      } else {
        const k = cornerIdx.indexOf(i);
        const angle = e.angleDeg + (u[nf + k] as number);
        const sg = sign(e);
        const dTheta = (sg * angle * Math.PI) / 180;
        const rs = sg * (radii[i] as number);
        x += rs * (Math.sin(h + dTheta) - Math.sin(h));
        y -= rs * (Math.cos(h + dTheta) - Math.cos(h));
        len += (radii[i] as number) * ((angle * Math.PI) / 180);
        h += dTheta;
        turn += sg * angle;
      }
    });
    return [x, y, len - sheet.lapLengthM, turn - want];
  };
  const weight = (j: number): number => (j < nf ? 1 : 1 / ANGLE_SCALE_DEG ** 2); // cost of a unit of each unknown
  let u = new Array<number>(nf + nc).fill(0);
  for (let iter = 0; iter < 40; iter++) {
    const f = evaluate(u);
    if (Math.max(...f.map(Math.abs)) < 1e-9) break;
    // Jacobian by finite differences, then the smallest-cost step that cancels the residual
    const jac: number[][] = f.map(() => new Array<number>(u.length).fill(0));
    for (let j = 0; j < u.length; j++) {
      const du = j < nf ? 1e-6 : 1e-5;
      const up = [...u];
      up[j] = (up[j] as number) + du;
      const fp = evaluate(up);
      f.forEach((_, r) => ((jac[r] as number[])[j] = ((fp[r] as number) - (f[r] as number)) / du));
    }
    const m = f.map((_, r) => f.map((__, q) => u.reduce((acc, _x, j) => acc + ((jac[r] as number[])[j] as number) * ((jac[q] as number[])[j] as number) / weight(j), 0)));
    const lambda = solveLinear(m, f.map((v) => -v));
    u = u.map((v, j) => v + f.reduce((acc, _r, r) => acc + ((jac[r] as number[])[j] as number) * (lambda[r] as number), 0) / weight(j));
  }
  if (Math.max(...evaluate(u).map(Math.abs)) > 1e-6) throw new Error(`${sheet.id}: could not close the loop with these straights and angles`);

  const lengths = els.map((e, i) => {
    if (e.kind !== "straight") return 0;
    const k = freeIdx.indexOf(i);
    return e.lengthM * (k >= 0 ? 1 + (u[k] as number) : 1);
  });
  const angles = els.map((e, i) => (e.kind === "corner" ? e.angleDeg + (u[nf + cornerIdx.indexOf(i)] as number) : 0));
  let maxChange = 0;
  let minStraight = Infinity;
  let maxAngleChange = 0;
  els.forEach((e, i) => {
    if (e.kind === "straight") {
      minStraight = Math.min(minStraight, lengths[i] as number);
      maxChange = Math.max(maxChange, (Math.abs((lengths[i] as number) - e.lengthM) / e.lengthM) * 100);
    } else {
      maxAngleChange = Math.max(maxAngleChange, Math.abs((angles[i] as number) - e.angleDeg));
      if ((angles[i] as number) < 3) throw new Error(`${sheet.id}: corner ${e.name} shrank to ${(angles[i] as number).toFixed(1)} degrees`);
    }
  });
  if (minStraight < 5) throw new Error(`${sheet.id}: closing the loop leaves a straight of ${minStraight.toFixed(1)} m: reshape the design`);
  const signed = want;

  const segments: SegmentSpec[] = els.map((e, i) =>
    e.kind === "straight"
      ? { kind: "straight", lengthM: lengths[i] as number, name: e.name, ...(e.drs ? { drs: true } : {}) }
      : { kind: "corner", radiusM: radii[i] as number, angleDeg: angles[i] as number, turn: e.turn, name: e.name },
  );
  const lap = segments.reduce((a, s) => a + (s.kind === "straight" ? s.lengthM : (s.radiusM * s.angleDeg * Math.PI) / 180), 0);
  const elevation: ElevationKey[] = sheet.elevation.map((k) => ({ atM: k.atFraction * lap, heightM: k.heightM }));
  const cornerRadii = radii.filter((_, i) => els[i]?.kind === "corner");
  return {
    layout: { id: sheet.id, name: sheet.name, segments, elevation, widthM: sheet.widthM, altitudeM: sheet.altitudeM, airTempC: sheet.airTempC },
    apexKmh: els.map((e) => (e.kind === "corner" ? e.apexKmh : 0)),
    report: {
      lapLengthM: lap,
      totalTurnDeg: signed,
      maxStraightChangePct: maxChange,
      maxAngleChangeDeg: maxAngleChange,
      minStraightM: minStraight,
      cornerCount: cornerRadii.length,
      minRadiusM: Math.min(...cornerRadii),
      maxRadiusM: Math.max(...cornerRadii),
    },
  };
}
