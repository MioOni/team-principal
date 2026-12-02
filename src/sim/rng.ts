// Seeded random numbers for the simulation. Our own implementation, so a save and a seed always replay the same way.
//
// Algorithm: sfc32 (a small public-domain generator with a 128-bit state), seeded by a 32-bit mixing function.
// Rules the rest of the sim relies on:
//   1. Same seed, same stream, on every machine. No Math.random, no clocks anywhere in src/sim.
//   2. `fork(label)` gives each subsystem (events, drivers, pit crews, weather...) its own stream that does not
//      depend on how much any other stream has been used. Adding a random call in one subsystem must not change another.
//   3. The state is four numbers plus the stream origin, so it can be saved and restored exactly.

export type RngWords = readonly [number, number, number, number];

export interface RngState {
  /** Identifies the stream. Forks derive their seed from it and from a label, never from how far the parent has run. */
  readonly origin: number;
  readonly words: RngWords;
}

const GOLDEN = 0x9e3779b9;

/** 32-bit mixing function (murmur3 finalizer). */
function mix32(input: number): number {
  let z = input >>> 0;
  z = Math.imul(z ^ (z >>> 16), 0x85ebca6b);
  z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35);
  return (z ^ (z >>> 16)) >>> 0;
}

/** FNV-1a hash of a string to 32 bits. */
function hashString(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function seedToOrigin(seed: number | string): number {
  if (typeof seed === "string") return mix32(hashString(seed));
  if (!Number.isFinite(seed)) throw new RangeError("seed must be a finite number or a string");
  // Fold integer and fractional parts so 1 and 1.5 differ.
  const whole = Math.floor(seed);
  const frac = Math.floor((seed - whole) * 4294967296);
  return mix32((whole >>> 0) ^ mix32(frac));
}

function wordsFromOrigin(origin: number): [number, number, number, number] {
  return [
    mix32(origin + GOLDEN * 1),
    mix32(origin + GOLDEN * 2),
    mix32(origin + GOLDEN * 3),
    mix32(origin + GOLDEN * 4),
  ];
}

export class Rng {
  readonly #origin: number;
  #a: number;
  #b: number;
  #c: number;
  #d: number;

  private constructor(origin: number, words: RngWords) {
    this.#origin = origin >>> 0;
    this.#a = words[0] >>> 0;
    this.#b = words[1] >>> 0;
    this.#c = words[2] >>> 0;
    this.#d = words[3] >>> 0;
  }

  static fromSeed(seed: number | string): Rng {
    const origin = seedToOrigin(seed);
    const rng = new Rng(origin, wordsFromOrigin(origin));
    for (let i = 0; i < 12; i++) rng.nextU32(); // warm-up
    return rng;
  }

  static fromState(state: RngState): Rng {
    return new Rng(state.origin, state.words);
  }

  getState(): RngState {
    return { origin: this.#origin, words: [this.#a, this.#b, this.#c, this.#d] };
  }

  /** A new independent stream named `label`. Does not consume anything from this stream. */
  fork(label: string): Rng {
    return Rng.fromSeed(`${this.#origin}:${label}`);
  }

  /** Next unsigned 32-bit integer. */
  nextU32(): number {
    let a = this.#a;
    let b = this.#b;
    let c = this.#c;
    let d = this.#d;
    let t = (a + b) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    d = (d + 1) | 0;
    t = (t + d) | 0;
    c = (c + t) | 0;
    this.#a = a >>> 0;
    this.#b = b >>> 0;
    this.#c = c >>> 0;
    this.#d = d >>> 0;
    return t >>> 0;
  }

  /** Uniform in [0, 1). */
  float(): number {
    return this.nextU32() / 4294967296;
  }

  /** Uniform in [min, max). */
  range(min: number, max: number): number {
    return min + (max - min) * this.float();
  }

  /** Integer in [0, maxExclusive). */
  int(maxExclusive: number): number {
    if (!Number.isInteger(maxExclusive) || maxExclusive <= 0 || maxExclusive > 4294967296) {
      throw new RangeError("maxExclusive must be an integer from 1 to 2^32");
    }
    // Rejection sampling so small ranges have no modulo bias.
    const limit = 4294967296 - (4294967296 % maxExclusive);
    let n = this.nextU32();
    while (n >= limit) n = this.nextU32();
    return n % maxExclusive;
  }

  /** Integer in [min, max], both included. */
  intRange(min: number, max: number): number {
    if (!Number.isInteger(min) || !Number.isInteger(max) || max < min) {
      throw new RangeError("intRange needs integers with min <= max");
    }
    return min + this.int(max - min + 1);
  }

  /** True with probability p. */
  chance(p: number): boolean {
    return this.float() < p;
  }

  pick<T>(items: readonly T[]): T {
    if (items.length === 0) throw new RangeError("cannot pick from an empty list");
    return items[this.int(items.length)] as T;
  }

  /** Normal distribution (Box-Muller). Uses two draws per value, so the state stays simple. */
  normal(mean = 0, sd = 1): number {
    const u1 = 1 - this.float(); // (0, 1]
    const u2 = this.float();
    return mean + sd * Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  }

  /**
   * Log-logistic (Fisk) distribution with a shape, a location and a scale, by inverse CDF.
   * The dissertation fits pit-stop times this way (doc 06, section 7). The median is loc + scale.
   */
  logLogistic(shape: number, loc: number, scale: number): number {
    if (!(shape > 0) || !(scale > 0)) throw new RangeError("shape and scale must be positive");
    const u = this.float();
    const safe = Math.min(Math.max(u, 1e-12), 1 - 1e-12);
    return loc + scale * Math.pow(safe / (1 - safe), 1 / shape);
  }
}
