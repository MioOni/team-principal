// How close a circuit comes to itself. A closed loop with the right total turn can still cross or touch itself,
// which the closure and turning checks do not see. This looks at every pair of sampled centreline points that are far
// apart along the lap and reports the smallest straight-line distance between them.

import type { Track } from "../sim/track.ts";

export interface Clearance {
  /** Smallest centreline-to-centreline distance in metres between two stretches of track that are far apart along the lap. */
  readonly minM: number;
  /** Lap distances (m) of the closest pair. */
  readonly atM: readonly [number, number];
}

/** Pairs closer than `apartM` along the lap are skipped (a hairpin's two legs are near each other by design). */
export function trackClearance(track: Track, apartM = 200): Clearance {
  let best = Infinity;
  let pair: [number, number] = [0, 0];
  const lap = track.lapLengthM;
  for (let i = 0; i < track.n; i++) {
    const xi = track.x[i] as number;
    const yi = track.y[i] as number;
    for (let j = i + 1; j < track.n; j++) {
      const ds = Math.abs((track.s[j] as number) - (track.s[i] as number));
      if (Math.min(ds, lap - ds) < apartM) continue;
      const dx = (track.x[j] as number) - xi;
      const dy = (track.y[j] as number) - yi;
      const d2 = dx * dx + dy * dy;
      if (d2 < best) {
        best = d2;
        pair = [track.s[i] as number, track.s[j] as number];
      }
    }
  }
  return { minM: Math.sqrt(best), atM: pair };
}
