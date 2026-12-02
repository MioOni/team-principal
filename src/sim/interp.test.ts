import { test } from "node:test";
import assert from "node:assert/strict";
import { lerpAngle, lerpWrap } from "./interp.ts";

const close = (a: number, b: number, eps = 1e-9): void => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

test("lerpWrap between two points on the same lap", () => {
  close(lerpWrap(100, 200, 0.5, 5000), 150);
});

test("lerpWrap across the start line goes forward, not backward", () => {
  // The car was 20 m before the line and is now 30 m past it, on a 5,000 m circuit.
  close(lerpWrap(4980, 30, 0.5, 5000), 5);
  close(lerpWrap(4980, 30, 0, 5000), 4980);
  close(lerpWrap(4980, 30, 1, 5000), 30);
});

test("lerpAngle takes the short way round", () => {
  close(lerpAngle(0.1, -0.1, 0.5), 0);
  close(lerpAngle(Math.PI - 0.1, -Math.PI + 0.1, 0.5), Math.PI);
  close(lerpAngle(0, 1, 0.25), 0.25);
});

test("lerpWrap rejects a bad circuit length", () => {
  assert.throws(() => lerpWrap(0, 1, 0.5, 0));
});
