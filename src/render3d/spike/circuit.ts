// Demo circuit for the render spike: about 4 km, a few straights and corners, gentle hills. Metres. Fictional.

import type { Vec3 } from "./track.ts";

export const DEMO_CONTROL_POINTS: readonly Vec3[] = [
  { x: 0, y: 0.2, z: 0 },
  { x: 350, y: 0.8, z: -30 },
  { x: 750, y: 1.8, z: 10 },
  { x: 1050, y: 2.6, z: 170 },
  { x: 1000, y: 2.4, z: 420 },
  { x: 720, y: 1.5, z: 520 },
  { x: 480, y: 0.9, z: 380 },
  { x: 330, y: 1.6, z: 480 },
  { x: 60, y: 2.2, z: 560 },
  { x: -260, y: 1.4, z: 430 },
  { x: -380, y: 0.6, z: 180 },
  { x: -240, y: 0.3, z: 40 },
];

export const TRACK_HALF_WIDTH = 8; // metres, so a 16 m wide road
