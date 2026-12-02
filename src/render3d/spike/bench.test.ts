import assert from "node:assert/strict";
import { test } from "node:test";
import { formatSummary, summariseFrames } from "./bench.ts";

test("a steady 60 fps run reports 60 fps everywhere and no hitches", () => {
  const s = summariseFrames(Array.from({ length: 300 }, () => 1000 / 60));
  assert.ok(Math.abs(s.avgFps - 60) < 1e-9);
  assert.ok(Math.abs(s.steadyFps - 60) < 1e-9);
  assert.ok(Math.abs(s.onePercentLowFps - 60) < 1e-9);
  assert.equal(s.hitches.length, 0);
});

test("the owner's 2 Dec run: one 1450 ms hitch at the start no longer hides behind the 1% low", () => {
  const frames = [1449.7, ...Array.from({ length: 214 }, () => 16.64)];
  const s = summariseFrames(frames);
  assert.ok(Math.abs(s.avgFps - 42.9) < 0.2, `avg ${s.avgFps}`);
  assert.ok(Math.abs(s.steadyFps - 60.1) < 0.2, `steady ${s.steadyFps}`);
  assert.equal(s.hitches.length, 1);
  assert.equal(s.hitches[0]?.atMs, 0);
  assert.equal(s.worstMs, 1449.7);
  assert.ok(s.onePercentLowFps <= s.steadyFps + 1e-9, "1% low can never beat the steady rate");
  assert.match(formatSummary(s), /1 hitch over 50 ms \(1450 ms at 0\.0 s\)/);
});

test("1% low is the mean of the worst 1% of frames and is never above the average", () => {
  const frames = [...Array.from({ length: 198 }, () => 10), 30, 40];
  const s = summariseFrames(frames);
  assert.ok(Math.abs(s.onePercentLowFps - 1000 / 35) < 1e-9, `low ${s.onePercentLowFps}`);
  assert.ok(s.onePercentLowFps < s.avgFps);
});

test("hitch times are cumulative and an empty run is rejected", () => {
  const s = summariseFrames([16, 16, 200, 16, 300]);
  assert.deepEqual(s.hitches.map((h) => h.atMs), [32, 248]);
  assert.throws(() => summariseFrames([]));
});
