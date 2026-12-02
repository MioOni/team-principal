import { test } from "node:test";
import assert from "node:assert/strict";
import { clamp, degToRad, formatLapTime, invLerp, kmhToMs, kwToW, lerp, mjToJ, msToKmh, radToDeg, sq, wrap } from "./units.ts";

const close = (a: number, b: number, eps = 1e-9): void => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

test("unit conversions", () => {
  close(kmhToMs(360), 100);
  close(msToKmh(kmhToMs(123.4)), 123.4);
  assert.equal(kwToW(567), 567_000);
  assert.equal(mjToJ(4), 4_000_000);
  close(degToRad(180), Math.PI);
  close(radToDeg(degToRad(37)), 37);
  assert.equal(sq(-3), 9);
});

test("clamp, lerp, invLerp", () => {
  assert.equal(clamp(5, 0, 3), 3);
  assert.equal(clamp(-1, 0, 3), 0);
  assert.equal(clamp(2, 0, 3), 2);
  assert.throws(() => clamp(1, 3, 0));
  assert.equal(lerp(10, 20, 0.25), 12.5);
  assert.equal(invLerp(10, 20, 12.5), 0.25);
});

test("wrap is a positive modulo", () => {
  assert.equal(wrap(-1, 10), 9);
  assert.equal(wrap(11, 10), 1);
  assert.equal(wrap(10, 10), 0);
  assert.throws(() => wrap(1, 0));
});

test("lap time formatting", () => {
  assert.equal(formatLapTime(91.506), "1:31.506");
  assert.equal(formatLapTime(59.9996), "1:00.000");
  assert.equal(formatLapTime(5.5), "0:05.500");
  assert.equal(formatLapTime(NaN), "--:--.---");
});
