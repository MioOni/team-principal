// Interpolation helpers for drawing between two sim snapshots. The renderer calls these; the sim never does.

import { wrap } from "./units.ts";

/**
 * Interpolate a distance along a closed circuit, where the car may have crossed the start line between the two
 * snapshots (b is smaller than a). Cars only move forward, so the shortest way is always forward.
 */
export function lerpWrap(a: number, b: number, t: number, circuitLength: number): number {
  if (!(circuitLength > 0)) throw new RangeError("lerpWrap: circuitLength must be positive");
  let delta = b - a;
  if (delta < 0) delta += circuitLength;
  return wrap(a + delta * t, circuitLength);
}

/** Interpolate angles in radians along the shortest arc. */
export function lerpAngle(a: number, b: number, t: number): number {
  const twoPi = Math.PI * 2;
  let delta = (b - a) % twoPi;
  if (delta > Math.PI) delta -= twoPi;
  else if (delta < -Math.PI) delta += twoPi;
  return a + delta * t;
}
