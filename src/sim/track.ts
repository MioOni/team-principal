// Track geometry for the sim: a closed loop of straights and constant-radius arcs, an elevation profile, and a sampler
// that turns it into evenly spaced points with heading, signed curvature (left positive) and slope.
// Pure functions. The renderer and the lap-time solver both read the sampled Track.

export interface StraightSpec {
  readonly kind: "straight";
  readonly lengthM: number;
  readonly name?: string;
  /** DRS may be open on this straight. */
  readonly drs?: boolean;
}

export interface CornerSpec {
  readonly kind: "corner";
  readonly radiusM: number;
  readonly angleDeg: number;
  readonly turn: "left" | "right";
  readonly name?: string;
}

export type SegmentSpec = StraightSpec | CornerSpec;

export interface ElevationKey {
  /** Distance from the start line in metres, 0 <= atM < lap length. */
  readonly atM: number;
  /** Height above the start line in metres. */
  readonly heightM: number;
}

export interface TrackLayout {
  readonly id: string;
  readonly name: string;
  readonly segments: readonly SegmentSpec[];
  readonly elevation: readonly ElevationKey[];
  /** Typical track width in metres. */
  readonly widthM: number;
  /** Height of the start line above sea level, for air density. */
  readonly altitudeM: number;
  /** Typical air temperature in Celsius, for air density. */
  readonly airTempC: number;
}

export interface Track {
  readonly id: string;
  readonly name: string;
  readonly lapLengthM: number;
  readonly stepM: number;
  readonly n: number;
  readonly s: Float64Array;
  readonly x: Float64Array;
  readonly y: Float64Array;
  /** Direction of travel in radians, 0 = +x, counter-clockwise positive. */
  readonly heading: Float64Array;
  /** Signed curvature in 1/m, left turn positive. */
  readonly curvature: Float64Array;
  readonly z: Float64Array;
  /** dz/ds: height gained per metre driven. */
  readonly slope: Float64Array;
  readonly drs: Uint8Array;
  /** Index into layout.segments for every sample. */
  readonly segment: Uint16Array;
  readonly altitudeM: number;
  readonly airTempC: number;
  readonly widthM: number;
  /** Gap between the end of the last segment and the start line, in metres (0 for a closed loop). */
  readonly closureGapM: number;
  /** Total heading change in degrees, left positive. +-360 for a closed loop. */
  readonly totalTurnDeg: number;
}

export function segmentLengthM(seg: SegmentSpec): number {
  return seg.kind === "straight" ? seg.lengthM : (seg.radiusM * seg.angleDeg * Math.PI) / 180;
}

export function layoutLengthM(layout: TrackLayout): number {
  return layout.segments.reduce((a, s) => a + segmentLengthM(s), 0);
}

interface Pose {
  x: number;
  y: number;
  h: number;
}

/** Pose after driving t metres into a segment that starts at pose p. */
function advance(seg: SegmentSpec, p: Pose, t: number): Pose {
  if (seg.kind === "straight") return { x: p.x + t * Math.cos(p.h), y: p.y + t * Math.sin(p.h), h: p.h };
  const sign = seg.turn === "left" ? 1 : -1;
  const dTheta = sign * (t / seg.radiusM);
  const rs = sign * seg.radiusM;
  return {
    x: p.x + rs * (Math.sin(p.h + dTheta) - Math.sin(p.h)),
    y: p.y - rs * (Math.cos(p.h + dTheta) - Math.cos(p.h)),
    h: p.h + dTheta,
  };
}

/** Periodic cubic Hermite through the keys (Catmull-Rom tangents). Returns height and slope at s. */
export function elevationAt(keys: readonly ElevationKey[], lapM: number, s: number): { z: number; dz: number } {
  const k = keys.length;
  if (k === 0) return { z: 0, dz: 0 };
  if (k === 1) return { z: (keys[0] as ElevationKey).heightM, dz: 0 };
  const sorted = keys;
  const at = (i: number): { p: number; h: number } => {
    const wraps = Math.floor(i / k);
    const key = sorted[((i % k) + k) % k] as ElevationKey;
    return { p: key.atM + wraps * lapM, h: key.heightM };
  };
  const sw = ((s % lapM) + lapM) % lapM;
  // find the interval [i, i+1] containing sw (with wrap past the last key)
  let i = k - 1;
  for (let j = 0; j < k; j++) {
    if ((sorted[j] as ElevationKey).atM > sw) {
      i = j - 1;
      break;
    }
  }
  const sp = i < 0 ? sw + lapM : sw;
  if (i < 0) i = k - 1;
  const p0 = at(i - 1);
  const p1 = at(i);
  const p2 = at(i + 1);
  const p3 = at(i + 2);
  const t = (sp - p1.p) / (p2.p - p1.p);
  const m1 = (p2.h - p0.h) / (p2.p - p0.p);
  const m2 = (p3.h - p1.h) / (p3.p - p1.p);
  const dx = p2.p - p1.p;
  const t2 = t * t;
  const t3 = t2 * t;
  const z = (2 * t3 - 3 * t2 + 1) * p1.h + (t3 - 2 * t2 + t) * dx * m1 + (-2 * t3 + 3 * t2) * p2.h + (t3 - t2) * dx * m2;
  const dz = ((6 * t2 - 6 * t) * p1.h + (3 * t2 - 4 * t + 1) * dx * m1 + (-6 * t2 + 6 * t) * p2.h + (3 * t2 - 2 * t) * dx * m2) / dx;
  return { z, dz };
}

/** Sample the layout every stepM metres (the step is nudged so a whole number of steps fits the lap). */
export function buildTrack(layout: TrackLayout, stepM = 5): Track {
  const segs = layout.segments;
  if (segs.length === 0) throw new Error("track has no segments");
  const lengths = segs.map(segmentLengthM);
  const lap = lengths.reduce((a, b) => a + b, 0);
  const n = Math.max(8, Math.round(lap / stepM));
  const ds = lap / n;

  // start pose of every segment
  const starts: Pose[] = [];
  const startS: number[] = [];
  let pose: Pose = { x: 0, y: 0, h: 0 };
  let acc = 0;
  let turn = 0;
  for (let i = 0; i < segs.length; i++) {
    starts.push(pose);
    startS.push(acc);
    const seg = segs[i] as SegmentSpec;
    pose = advance(seg, pose, lengths[i] as number);
    acc += lengths[i] as number;
    if (seg.kind === "corner") turn += (seg.turn === "left" ? 1 : -1) * seg.angleDeg;
  }

  const s = new Float64Array(n);
  const x = new Float64Array(n);
  const y = new Float64Array(n);
  const heading = new Float64Array(n);
  const curvature = new Float64Array(n);
  const z = new Float64Array(n);
  const slope = new Float64Array(n);
  const drs = new Uint8Array(n);
  const segment = new Uint16Array(n);
  let si = 0;
  for (let k = 0; k < n; k++) {
    const sk = k * ds;
    // sample at the middle of its step inside a segment boundary: use the segment that contains sk
    while (si < segs.length - 1 && sk >= (startS[si + 1] as number) - 1e-9) si++;
    const seg = segs[si] as SegmentSpec;
    const p = advance(seg, starts[si] as Pose, sk - (startS[si] as number));
    s[k] = sk;
    x[k] = p.x;
    y[k] = p.y;
    heading[k] = p.h;
    curvature[k] = seg.kind === "corner" ? (seg.turn === "left" ? 1 : -1) / seg.radiusM : 0;
    segment[k] = si;
    drs[k] = seg.kind === "straight" && seg.drs ? 1 : 0;
    const e = elevationAt(layout.elevation, lap, sk);
    z[k] = e.z;
    slope[k] = e.dz;
  }
  return {
    id: layout.id,
    name: layout.name,
    lapLengthM: lap,
    stepM: ds,
    n,
    s,
    x,
    y,
    heading,
    curvature,
    z,
    slope,
    drs,
    segment,
    altitudeM: layout.altitudeM,
    airTempC: layout.airTempC,
    widthM: layout.widthM,
    closureGapM: Math.hypot(pose.x, pose.y),
    totalTurnDeg: turn,
  };
}

/** Elevation range and steepest gradient of a sampled track, for validation. */
export function elevationStats(track: Track): { rangeM: number; maxGradientPct: number } {
  let lo = Infinity;
  let hi = -Infinity;
  let g = 0;
  for (let i = 0; i < track.n; i++) {
    const zi = track.z[i] as number;
    if (zi < lo) lo = zi;
    if (zi > hi) hi = zi;
    g = Math.max(g, Math.abs(track.slope[i] as number));
  }
  return { rangeM: hi - lo, maxGradientPct: g * 100 };
}
