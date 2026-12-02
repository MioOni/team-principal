import { test } from "node:test";
import assert from "node:assert/strict";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  airDensity, checkCircuit, maxCornerSpeed, normaliseSegmentId, radiusForSpeed, walkCircuit,
  type DraftSegment,
} from "./draft.ts";
import { carOptions, loadDrafts } from "./load.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const opt = carOptions(join(root, "data", "eras", "era1-hybrid-drs.json"));

const seg = (over: Partial<DraftSegment>): DraftSegment => ({
  id: "X-S01", name: "", kind: "straight", lengthM: 100, radiusM: null, angleDeg: null, turn: null,
  elevationChangeM: 0, widthM: 12, apexKmh: null, drs: false, braking: null, overtaking: null, ...over,
});
const stadium = (turn: "left" | "right", secondStraight = 500): DraftSegment[] => [
  seg({ kind: "straight", lengthM: 500 }),
  seg({ kind: "corner", lengthM: Math.PI * 100, radiusM: 100, angleDeg: 180, turn }),
  seg({ kind: "straight", lengthM: secondStraight }),
  seg({ kind: "corner", lengthM: Math.PI * 100, radiusM: 100, angleDeg: 180, turn }),
];

test("a stadium of two straights and two half circles closes", () => {
  const w = walkCircuit(stadium("right"));
  assert.ok(w.closureGapM < 1e-6, `gap ${w.closureGapM}`);
  assert.ok(Math.abs(w.signedTurnDeg - 360) < 1e-9);
  assert.ok(Math.abs(walkCircuit(stadium("left")).signedTurnDeg + 360) < 1e-9);
});

test("unequal straights leave a gap equal to the difference", () => {
  const w = walkCircuit(stadium("right", 400));
  assert.ok(Math.abs(w.closureGapM - 100) < 1e-6, `gap ${w.closureGapM}`);
});

test("air density: sea level and altitude", () => {
  assert.ok(Math.abs(airDensity(0, 15) - 1.225) < 0.005);
  const high = airDensity(1850, 20);
  assert.ok(high > 0.95 && high < 1.05, `rho at 1850 m ${high}`);
});

test("corner speed: sensible lateral load, grows with radius, falls with thin air, inverts cleanly", () => {
  const rho = 1.18;
  const v100 = maxCornerSpeed(opt.car, 100, rho);
  // Hand check: at 73 m/s the car carries 7.2 kN of weight and 15.3 kN of downforce, friction about 1.5 front and 1.9 rear,
  // which is 5.4 g, and 73 m/s on a 100 m radius needs exactly 5.4 g. Real 2017 cars peak at 5 to 6 g.
  assert.ok(v100 * 3.6 > 250 && v100 * 3.6 < 280, `v100 ${v100 * 3.6} km/h`);
  const g = (v100 * v100) / 100 / 9.80665;
  assert.ok(g > 4.8 && g < 6.2, `lateral ${g} g`);
  // A 25 m hairpin is taken at about 70 km/h by a car like this.
  const hairpin = maxCornerSpeed(opt.car, 25, rho) * 3.6;
  assert.ok(hairpin > 60 && hairpin < 100, `hairpin ${hairpin} km/h`);
  assert.ok(maxCornerSpeed(opt.car, 200, rho) > v100);
  assert.ok(maxCornerSpeed(opt.car, 100, 0.95) < v100);
  const r = radiusForSpeed(opt.car, v100, rho);
  assert.ok(Math.abs(r - 100) < 0.5, `inverse radius ${r}`);
});

test("segment ids normalise from numbers and strings", () => {
  assert.equal(normaliseSegmentId("T01", 7), "T01-S07");
  assert.equal(normaliseSegmentId("T01", "7"), "T01-S07");
  assert.equal(normaliseSegmentId("T07", "T07-S03"), "T07-S03");
});

test("the 22 drafts load, ids are unique and both key spellings are read", () => {
  const circuits = loadDrafts(join(root, "data", "tracks", "drafts"));
  assert.equal(circuits.length, 22);
  assert.equal(new Set(circuits.map((c) => c.id)).size, 22);
  assert.deepEqual(circuits.map((c) => c.id), Array.from({ length: 22 }, (_, i) => `T${String(i + 1).padStart(2, "0")}`));
  for (const c of circuits) {
    assert.ok(c.segments.length >= 10, `${c.id} segments`);
    assert.ok(c.segments.some((s) => s.kind === "corner"), `${c.id} has corners`);
    assert.ok(c.segments.every((s) => s.braking !== null && s.overtaking !== null), `${c.id} braking/overtaking keys read`);
  }
});

test("known defects in the drafts are detected (documents why they cannot be used as geometry)", () => {
  const circuits = loadDrafts(join(root, "data", "tracks", "drafts"));
  const reports = circuits.map((c) => checkCircuit(c, opt));
  const codes = (id: string): string[] => (reports.find((r) => r.circuit.id === id)?.findings ?? []).map((f) => f.code);
  assert.ok(codes("T02").includes("HEADING_SUM"), "T02 claims a full turn but corners cancel out");
  assert.ok(codes("T01").includes("GRADIENT"), "T01 drops 45 m inside one short corner");
  assert.ok(reports.every((r) => r.findings.some((f) => f.code === "CLOSURE")), "no draft closes as written");
});
