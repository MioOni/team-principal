import { test } from "node:test";
import assert from "node:assert/strict";
import { FixedStepper } from "./loop.ts";

test("60 frames of 1/60 s run exactly 60 steps of 1/60 s", () => {
  const s = new FixedStepper(1 / 60);
  let steps = 0;
  for (let i = 0; i < 60; i++) steps += s.advance(1 / 60).steps;
  assert.equal(steps, 60);
});

test("the number of steps does not depend on the frame rate", () => {
  const total = (frameSeconds: number, frames: number): number => {
    const s = new FixedStepper(0.01, 1000);
    let n = 0;
    for (let i = 0; i < frames; i++) n += s.advance(frameSeconds).steps;
    return n;
  };
  assert.equal(total(1 / 30, 90), 300); // 3 s at 30 fps
  assert.equal(total(1 / 144, 432), 300); // 3 s at 144 fps
  assert.equal(total(0.05, 60), 300); // 3 s at 20 fps
});

test("game speed multiplies the steps, and zero pauses", () => {
  const s = new FixedStepper(0.01, 1000);
  assert.equal(s.advance(1, 4).steps, 400);
  assert.equal(s.advance(1, 0).steps, 0);
  assert.equal(s.advance(1, -3).steps, 0);
});

test("alpha is the fraction into the next step", () => {
  const s = new FixedStepper(0.1);
  const r = s.advance(0.25);
  assert.equal(r.steps, 2);
  assert.ok(Math.abs(r.alpha - 0.5) < 1e-9, `alpha ${r.alpha}`);
});

test("a very long frame is capped and the lost time is reported", () => {
  const s = new FixedStepper(0.01, 8);
  const r = s.advance(5);
  assert.equal(r.steps, 8);
  assert.ok(r.droppedSeconds > 4.9);
  assert.equal(s.advance(0).steps, 0); // nothing left over to catch up on
});

test("bad input is ignored and bad setup is rejected", () => {
  const s = new FixedStepper(0.01);
  assert.equal(s.advance(NaN).steps, 0);
  assert.equal(s.advance(-1).steps, 0);
  assert.throws(() => new FixedStepper(0));
  assert.throws(() => new FixedStepper(0.01, 0));
});
