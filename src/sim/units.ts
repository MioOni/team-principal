// Unit conversions and small maths helpers. The sim works in SI units internally: metres, seconds, kilograms,
// newtons, watts, joules. Convert at the edges (data files, UI).

export const G = 9.80665; // m/s^2, standard gravity

export const kmhToMs = (kmh: number): number => kmh / 3.6;
export const msToKmh = (ms: number): number => ms * 3.6;
export const kwToW = (kw: number): number => kw * 1000;
export const wToKw = (w: number): number => w / 1000;
export const mjToJ = (mj: number): number => mj * 1e6;
export const degToRad = (deg: number): number => (deg * Math.PI) / 180;
export const radToDeg = (rad: number): number => (rad * 180) / Math.PI;

export const sq = (x: number): number => x * x;

export const clamp = (x: number, min: number, max: number): number => {
  if (min > max) throw new RangeError("clamp: min is greater than max");
  return x < min ? min : x > max ? max : x;
};

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Where x sits between a and b, as a fraction (not clamped). */
export const invLerp = (a: number, b: number, x: number): number => (x - a) / (b - a);

/** Positive modulo: wrap(-1, 10) is 9. */
export const wrap = (x: number, length: number): number => {
  if (!(length > 0)) throw new RangeError("wrap: length must be positive");
  const r = x % length;
  return r < 0 ? r + length : r;
};

/** Format seconds as m:ss.mmm for lap times. */
export function formatLapTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "--:--.---";
  const totalMs = Math.round(seconds * 1000);
  const m = Math.floor(totalMs / 60000);
  const s = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;
  return `${m}:${String(s).padStart(2, "0")}.${String(ms).padStart(3, "0")}`;
}
