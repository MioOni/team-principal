import { test } from "node:test";
import assert from "node:assert/strict";
import { buildTrack, distanceToTrack, leftOf } from "./track.ts";
import { buildRibbon } from "./ribbon.ts";
import { DEMO_CONTROL_POINTS, TRACK_HALF_WIDTH } from "./circuit.ts";

const track = buildTrack(DEMO_CONTROL_POINTS, 24);
const close = (a: number, b: number, eps: number): void => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

test("the demo track is a believable length and its distance table only grows", () => {
  assert.ok(track.length > 3000 && track.length < 6000, `length ${track.length}`);
  assert.equal(track.count, DEMO_CONTROL_POINTS.length * 24);
  for (let i = 1; i < track.count; i++) assert.ok((track.s[i] as number) > (track.s[i - 1] as number));
});

test("pointAt wraps around the lap, and the lap is closed", () => {
  const a = track.pointAt(0);
  const b = track.pointAt(track.length);
  const c = track.pointAt(track.length * 3);
  close(a.x, b.x, 1e-6);
  close(a.z, c.z, 1e-6);
  const before = track.pointAt(-5);
  const after = track.pointAt(5);
  assert.ok(Math.hypot(before.x - after.x, before.z - after.z) < 12, "the start line is continuous");
});

test("headings are unit length and cars move forward along them", () => {
  for (let d = 0; d < track.length; d += 37) {
    const p = track.pointAt(d);
    close(Math.hypot(p.hx, p.hz), 1, 1e-9);
    const q = track.pointAt(d + 1);
    assert.ok((q.x - p.x) * p.hx + (q.z - p.z) * p.hz > 0.5, `car would move backwards at ${d}`);
  }
});

test("pointAt is continuous: 1 m of distance moves about 1 m", () => {
  for (let d = 0; d < track.length; d += 13) {
    const p = track.pointAt(d);
    const q = track.pointAt(d + 1);
    const moved = Math.hypot(q.x - p.x, q.y - p.y, q.z - p.z);
    assert.ok(moved > 0.9 && moved < 1.1, `moved ${moved} at ${d}`);
  }
});

test("the road ribbon has the right size, width and faces up", () => {
  const ribbon = buildRibbon(track, TRACK_HALF_WIDTH);
  assert.equal(ribbon.vertexCount, track.count * 2);
  assert.equal(ribbon.triangleCount, track.count * 2);
  assert.equal(ribbon.indices.length, ribbon.triangleCount * 3);
  for (const index of ribbon.indices) assert.ok(index < ribbon.vertexCount);

  // Width between the left and right vertex of any sample.
  for (const i of [0, 17, 100, track.count - 1]) {
    const dx = (ribbon.positions[i * 6] as number) - (ribbon.positions[i * 6 + 3] as number);
    const dz = (ribbon.positions[i * 6 + 2] as number) - (ribbon.positions[i * 6 + 5] as number);
    close(Math.hypot(dx, dz), 2 * TRACK_HALF_WIDTH, 1e-4);
  }

  // Every triangle faces up (counter-clockwise from above), so the road is not invisible.
  for (let t = 0; t < ribbon.triangleCount; t++) {
    const [a, b, c] = [0, 1, 2].map((k) => (ribbon.indices[t * 3 + k] as number) * 3) as [number, number, number];
    const p = ribbon.positions;
    const e1 = [(p[b] as number) - (p[a] as number), (p[b + 1] as number) - (p[a + 1] as number), (p[b + 2] as number) - (p[a + 2] as number)] as const;
    const e2 = [(p[c] as number) - (p[a] as number), (p[c + 1] as number) - (p[a + 1] as number), (p[c + 2] as number) - (p[a + 2] as number)] as const;
    const normalY = e1[2] * e2[0] - e1[0] * e2[2];
    assert.ok(normalY > 0, `triangle ${t} faces down`);
  }
});

test("leftOf points to the left of the heading (heading east, north is -z)", () => {
  const left = leftOf(1, 0);
  close(left.x, 0, 1e-12);
  close(left.z, -1, 1e-12);
});

test("distanceToTrack is about zero on the centreline and grows away from it", () => {
  const p = track.pointAt(500);
  assert.ok(distanceToTrack(track, p.x, p.z) < 10);
  assert.ok(distanceToTrack(track, p.x + 5000, p.z) > 4000);
});

test("a track needs at least four control points", () => {
  assert.throws(() => buildTrack(DEMO_CONTROL_POINTS.slice(0, 3)));
});
