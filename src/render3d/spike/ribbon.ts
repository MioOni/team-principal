// Turns a track centreline into a road surface as plain arrays (positions, normals, indices).
// The renderer wraps these in its own geometry type. Keeping this free of Three.js means we can test it.

import { leftOf, type Track } from "./track.ts";

export interface RibbonGeometry {
  readonly positions: Float32Array; // x, y, z per vertex: left edge then right edge for each sample
  readonly normals: Float32Array;
  readonly indices: Uint32Array;
  readonly vertexCount: number;
  readonly triangleCount: number;
}

export function buildRibbon(track: Track, halfWidth: number, lift = 0): RibbonGeometry {
  if (!(halfWidth > 0)) throw new RangeError("halfWidth must be positive");
  const n = track.count;
  const positions = new Float32Array(n * 2 * 3);
  const normals = new Float32Array(n * 2 * 3);
  const indices = new Uint32Array(n * 6);

  for (let i = 0; i < n; i++) {
    const p = track.points[i];
    const h = track.headings[i];
    if (p === undefined || h === undefined) throw new Error("track data is inconsistent");
    const side = leftOf(h.hx, h.hz);
    const base = i * 6;
    // Left edge
    positions[base] = p.x + side.x * halfWidth;
    positions[base + 1] = p.y + lift;
    positions[base + 2] = p.z + side.z * halfWidth;
    // Right edge
    positions[base + 3] = p.x - side.x * halfWidth;
    positions[base + 4] = p.y + lift;
    positions[base + 5] = p.z - side.z * halfWidth;
    normals[base + 1] = 1;
    normals[base + 4] = 1;
  }

  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const li = 2 * i;
    const ri = 2 * i + 1;
    const lj = 2 * j;
    const rj = 2 * j + 1;
    const k = i * 6;
    // Counter-clockwise seen from above, so the road faces up.
    indices[k] = li;
    indices[k + 1] = ri;
    indices[k + 2] = lj;
    indices[k + 3] = ri;
    indices[k + 4] = rj;
    indices[k + 5] = lj;
  }

  return { positions, normals, indices, vertexCount: n * 2, triangleCount: n * 2 };
}
