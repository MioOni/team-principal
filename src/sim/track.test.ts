import { test } from "node:test";
import assert from "node:assert/strict";
import { buildTrack, elevationAt, elevationStats, layoutLengthM, type TrackLayout } from "./track.ts";

const stadium = (turn: "left" | "right", elevation: TrackLayout["elevation"] = []): TrackLayout => ({
  id: "stadium",
  name: "Stadium",
  segments: [
    { kind: "straight", lengthM: 600, drs: true },
    { kind: "corner", radiusM: 100, angleDeg: 180, turn },
    { kind: "straight", lengthM: 600 },
    { kind: "corner", radiusM: 100, angleDeg: 180, turn },
  ],
  elevation,
  widthM: 14,
  altitudeM: 0,
  airTempC: 20,
});

test("a stadium closes, turns a full circle and is sampled evenly", () => {
  const t = buildTrack(stadium("left"), 5);
  assert.ok(t.closureGapM < 1e-9, `gap ${t.closureGapM}`);
  assert.equal(Math.round(t.totalTurnDeg), 360);
  assert.equal(Math.round(buildTrack(stadium("right")).totalTurnDeg), -360);
  assert.ok(Math.abs(t.lapLengthM - layoutLengthM(stadium("left"))) < 1e-9);
  assert.ok(Math.abs(t.stepM * t.n - t.lapLengthM) < 1e-9);
  for (let i = 0; i < t.n; i++) {
    const j = (i + 1) % t.n;
    const d = Math.hypot((t.x[j] as number) - (t.x[i] as number), (t.y[j] as number) - (t.y[i] as number));
    assert.ok(Math.abs(d - t.stepM) < 0.02, `step ${i}: ${d}`);
  }
});

test("curvature is 1/R in corners (left positive) and 0 on straights, and matches the heading change", () => {
  const t = buildTrack(stadium("left"), 5);
  assert.equal(t.curvature[10], 0);
  assert.ok(Math.abs((t.curvature[150] as number) - 0.01) < 1e-12);
  assert.ok(Math.abs((buildTrack(stadium("right")).curvature[150] as number) + 0.01) < 1e-12);
  for (let i = 0; i < t.n - 1; i++) {
    if (t.segment[i] !== t.segment[i + 1]) continue; // a step that crosses a segment boundary is part straight, part arc
    const dh = (t.heading[i + 1] as number) - (t.heading[i] as number);
    const expected = (t.curvature[i] as number) * t.stepM;
    assert.ok(Math.abs(dh - expected) < 0.06 * Math.max(Math.abs(expected), 0.05), `heading step ${i}`);
  }
  assert.equal(t.drs[10], 1);
  assert.equal(t.drs[t.n - 1], 0);
});

test("elevation passes through its keys, is periodic, and has a continuous slope", () => {
  const keys = [
    { atM: 0, heightM: 0 },
    { atM: 400, heightM: 12 },
    { atM: 900, heightM: -5 },
    { atM: 1500, heightM: 3 },
  ];
  const lap = 2000;
  for (const k of keys) assert.ok(Math.abs(elevationAt(keys, lap, k.atM).z - k.heightM) < 1e-9);
  const a = elevationAt(keys, lap, 0.0001);
  const b = elevationAt(keys, lap, lap - 0.0001);
  assert.ok(Math.abs(a.z - b.z) < 1e-3 && Math.abs(a.dz - b.dz) < 1e-3, "wraps cleanly");
  for (let s = 5; s < lap; s += 7) {
    const p = elevationAt(keys, lap, s - 0.01).dz;
    const q = elevationAt(keys, lap, s + 0.01).dz;
    assert.ok(Math.abs(p - q) < 1e-3, `slope jump at ${s}`);
  }
  const track = buildTrack(stadium("left", [{ atM: 0, heightM: 0 }, { atM: 700, heightM: 20 }]), 5);
  const stats = elevationStats(track);
  assert.ok(stats.rangeM > 19 && stats.rangeM < 30, `range ${stats.rangeM}`);
  assert.ok(stats.maxGradientPct < 6);
});

test("an open layout reports its gap", () => {
  const open: TrackLayout = { ...stadium("left"), segments: stadium("left").segments.slice(0, 3) };
  assert.ok(buildTrack(open).closureGapM > 100);
});
