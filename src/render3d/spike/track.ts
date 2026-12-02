// Slice 0 render spike: a throwaway demo track so we can test the 3D pipeline before slice 1 defines the real track format.
// Pure maths, no Three.js and no DOM, so it can be unit tested. Slice 1 replaces this with data/tracks/ files.

import { wrap } from "../../sim/units.ts";

export interface Vec3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface TrackPoint {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  /** Unit heading in the ground plane (x, z). Cars face this way. */
  readonly hx: number;
  readonly hz: number;
}

export interface Track {
  readonly length: number;
  readonly count: number;
  /** Cumulative distance of each sample from the start line, in metres. */
  readonly s: readonly number[];
  readonly points: readonly Vec3[];
  /** Unit heading at each sample (ground plane). */
  readonly headings: readonly { readonly hx: number; readonly hz: number }[];
  /** Point on the centreline at a distance from the start line. Wraps around the lap. */
  pointAt(distance: number): TrackPoint;
}

function catmullRom(p0: Vec3, p1: Vec3, p2: Vec3, p3: Vec3, t: number): Vec3 {
  const t2 = t * t;
  const t3 = t2 * t;
  const f = (a: number, b: number, c: number, d: number): number =>
    0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  return { x: f(p0.x, p1.x, p2.x, p3.x), y: f(p0.y, p1.y, p2.y, p3.y), z: f(p0.z, p1.z, p2.z, p3.z) };
}

const dist3 = (a: Vec3, b: Vec3): number => Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);

/** Smooth closed spline through the control points, sampled `samplesPerSegment` times between each pair. */
export function buildTrack(control: readonly Vec3[], samplesPerSegment = 24): Track {
  const n = control.length;
  if (n < 4) throw new RangeError("a closed track needs at least 4 control points");
  if (!Number.isInteger(samplesPerSegment) || samplesPerSegment < 2) throw new RangeError("samplesPerSegment must be an integer of at least 2");

  const points: Vec3[] = [];
  for (let i = 0; i < n; i++) {
    const p0 = control[(i + n - 1) % n] as Vec3;
    const p1 = control[i] as Vec3;
    const p2 = control[(i + 1) % n] as Vec3;
    const p3 = control[(i + 2) % n] as Vec3;
    for (let k = 0; k < samplesPerSegment; k++) points.push(catmullRom(p0, p1, p2, p3, k / samplesPerSegment));
  }

  const count = points.length;
  const s: number[] = [0];
  for (let i = 1; i < count; i++) s.push((s[i - 1] as number) + dist3(points[i - 1] as Vec3, points[i] as Vec3));
  const length = (s[count - 1] as number) + dist3(points[count - 1] as Vec3, points[0] as Vec3);

  const headings = points.map((_, i) => {
    const a = points[(i + count - 1) % count] as Vec3;
    const b = points[(i + 1) % count] as Vec3;
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    return { hx: dx / len, hz: dz / len };
  });

  const pointAt = (distance: number): TrackPoint => {
    const d = wrap(distance, length);
    // Binary search for the last sample with s <= d.
    let lo = 0;
    let hi = count - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if ((s[mid] as number) <= d) lo = mid;
      else hi = mid - 1;
    }
    const i = lo;
    const j = (i + 1) % count;
    const segStart = s[i] as number;
    const segEnd = j === 0 ? length : (s[j] as number);
    const segLen = segEnd - segStart || 1;
    const f = (d - segStart) / segLen;
    const a = points[i] as Vec3;
    const b = points[j] as Vec3;
    const ha = headings[i] as { hx: number; hz: number };
    const hb = headings[j] as { hx: number; hz: number };
    const hx = ha.hx + (hb.hx - ha.hx) * f;
    const hz = ha.hz + (hb.hz - ha.hz) * f;
    const hl = Math.hypot(hx, hz) || 1;
    return {
      x: a.x + (b.x - a.x) * f,
      y: a.y + (b.y - a.y) * f,
      z: a.z + (b.z - a.z) * f,
      hx: hx / hl,
      hz: hz / hl,
    };
  };

  return { length, count, s, points, headings, pointAt };
}

/** The unit vector pointing to the left of a heading, in the ground plane (north when heading east, with north = -z). */
export const leftOf = (hx: number, hz: number): { x: number; z: number } => ({ x: hz, z: -hx });

/** Distance from a ground-plane position to the nearest centreline sample. Used to keep scenery off the track. */
export function distanceToTrack(track: Track, x: number, z: number): number {
  let best = Infinity;
  for (const p of track.points) {
    const d = Math.hypot(p.x - x, p.z - z);
    if (d < best) best = d;
  }
  return best;
}
