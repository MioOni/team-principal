import { test } from "node:test";
import assert from "node:assert/strict";
import { Rng } from "./rng.ts";

const take = (rng: Rng, n: number): number[] => Array.from({ length: n }, () => rng.nextU32());

test("same seed gives the same stream", () => {
  assert.deepEqual(take(Rng.fromSeed(42), 1000), take(Rng.fromSeed(42), 1000));
  assert.deepEqual(take(Rng.fromSeed("season-1"), 1000), take(Rng.fromSeed("season-1"), 1000));
});

test("different seeds give different streams", () => {
  assert.notDeepEqual(take(Rng.fromSeed(1), 20), take(Rng.fromSeed(2), 20));
  assert.notDeepEqual(take(Rng.fromSeed("a"), 20), take(Rng.fromSeed("b"), 20));
  assert.notDeepEqual(take(Rng.fromSeed(1), 20), take(Rng.fromSeed(1.5), 20));
});

test("the stream is pinned: a change here breaks every saved game, so change it on purpose only", () => {
  // Pinned on 2 Dec 2026 when the generator was written. If this fails, saves and seeds no longer replay.
  assert.deepEqual(take(Rng.fromSeed(12345), 4), [359976592, 1662063166, 1998293816, 30537591]);
});

test("state can be saved and restored exactly", () => {
  const rng = Rng.fromSeed("save-test");
  take(rng, 137);
  const saved = JSON.parse(JSON.stringify(rng.getState())) as ReturnType<Rng["getState"]>;
  const expected = take(rng, 50);
  assert.deepEqual(take(Rng.fromState(saved), 50), expected);
});

test("a fork does not depend on how much the parent has been used", () => {
  const a = Rng.fromSeed("world");
  const b = Rng.fromSeed("world");
  take(b, 5000);
  assert.deepEqual(take(a.fork("weather"), 50), take(b.fork("weather"), 50));
});

test("forks with different labels are different streams, and forking does not move the parent", () => {
  const parent = Rng.fromSeed("world");
  const reference = Rng.fromSeed("world");
  assert.notDeepEqual(take(parent.fork("weather"), 20), take(parent.fork("pit-crews"), 20));
  assert.deepEqual(take(parent, 20), take(reference, 20));
});

test("float stays in [0, 1) and is uniform enough (mean and chi-square on 10 bins)", () => {
  const rng = Rng.fromSeed("uniform");
  const n = 100_000;
  const bins = new Array<number>(10).fill(0);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const x = rng.float();
    assert.ok(x >= 0 && x < 1);
    sum += x;
    const bin = Math.floor(x * 10);
    bins[bin] = (bins[bin] ?? 0) + 1;
  }
  assert.ok(Math.abs(sum / n - 0.5) < 0.005, `mean ${sum / n}`);
  const expected = n / 10;
  const chi2 = bins.reduce((acc, count) => acc + (count - expected) ** 2 / expected, 0);
  assert.ok(chi2 < 27.88, `chi-square ${chi2} (9 degrees of freedom, p = 0.001 limit 27.88)`);
});

test("int covers its range evenly and stays inside it", () => {
  const rng = Rng.fromSeed("ints");
  const counts = new Array<number>(6).fill(0);
  for (let i = 0; i < 60_000; i++) {
    const k = rng.int(6);
    assert.ok(k >= 0 && k < 6);
    counts[k] = (counts[k] ?? 0) + 1;
  }
  for (const c of counts) assert.ok(Math.abs(c - 10_000) < 400, `count ${c}`);
  for (let i = 0; i < 1000; i++) {
    const k = rng.intRange(-3, 3);
    assert.ok(k >= -3 && k <= 3);
  }
  assert.throws(() => rng.int(0));
  assert.throws(() => rng.intRange(3, 1));
});

test("normal has the requested mean and standard deviation", () => {
  const rng = Rng.fromSeed("normal");
  const n = 100_000;
  let sum = 0;
  let sumSq = 0;
  for (let i = 0; i < n; i++) {
    const x = rng.normal(10, 0.5);
    sum += x;
    sumSq += x * x;
  }
  const mean = sum / n;
  const sd = Math.sqrt(sumSq / n - mean * mean);
  assert.ok(Math.abs(mean - 10) < 0.01, `mean ${mean}`);
  assert.ok(Math.abs(sd - 0.5) < 0.01, `sd ${sd}`);
});

test("chance follows its probability, and 0 and 1 are exact", () => {
  const rng = Rng.fromSeed("chance");
  let hits = 0;
  for (let i = 0; i < 100_000; i++) if (rng.chance(0.07)) hits++;
  assert.ok(Math.abs(hits / 100_000 - 0.07) < 0.004, `rate ${hits / 100_000}`);
  for (let i = 0; i < 1000; i++) {
    assert.equal(rng.chance(0), false);
    assert.equal(rng.chance(1), true);
  }
});

test("log-logistic median is loc + scale, and values stay above loc", () => {
  const rng = Rng.fromSeed("pit-stops");
  // Tier 1 crew from the era 1 data: shape 1.563, loc -0.046, scale 0.480 (seconds).
  const xs = Array.from({ length: 20_001 }, () => rng.logLogistic(1.563, -0.046, 0.48)).sort((a, b) => a - b);
  const median = xs[10_000] as number;
  assert.ok(Math.abs(median - (-0.046 + 0.48)) < 0.02, `median ${median}`);
  assert.ok((xs[0] as number) > -0.046);
  assert.throws(() => rng.logLogistic(0, 0, 1));
});

test("pick returns members and rejects an empty list", () => {
  const rng = Rng.fromSeed("pick");
  const items = ["a", "b", "c"] as const;
  for (let i = 0; i < 100; i++) assert.ok(items.includes(rng.pick(items)));
  assert.throws(() => rng.pick([]));
});
