import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { getValue, listConstants, validateEraBundle } from "./data.ts";

const path = fileURLToPath(new URL("../../data/eras/era1-hybrid-drs.json", import.meta.url));
const bundle: unknown = JSON.parse(readFileSync(path, "utf8"));

const close = (a: number, b: number, eps: number): void => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);
const sum = (xs: readonly number[]): number => xs.reduce((a, b) => a + b, 0);

test("the era 1 bundle validates: every constant has a unit, a source and a confidence tag", () => {
  assert.deepEqual(validateEraBundle(bundle), []);
  assert.ok(listConstants(bundle).length > 60);
});

test("spot checks against the numbers in docs/06 (a change here should be a deliberate data change)", () => {
  assert.equal(getValue(bundle, "car.mass"), 733);
  assert.equal(getValue(bundle, "car.wheelbase"), 3.6);
  assert.equal(getValue(bundle, "car.dragArea"), 1.56);
  assert.equal(getValue(bundle, "powerUnit.iceMaxPower"), 567);
  assert.deepEqual(getValue(bundle, "aero.wakeDownforceRetained"), { "10m": 0.55, "20m": 0.65 });
  assert.deepEqual(getValue(bundle, "reliability.lapTimeScatterSd"), [0.46, 0.84]);
});

test("derived constants agree with the constants they come from", () => {
  const wheelbase = getValue(bundle, "car.wheelbase");
  const comRear = getValue(bundle, "car.comDistanceToRearAxle");
  close(getValue(bundle, "car.staticFrontWeightFraction"), comRear / wheelbase, 0.0005);

  const front = getValue(bundle, "car.liftAreaFront");
  const rear = getValue(bundle, "car.liftAreaRear");
  close(getValue(bundle, "car.frontDownforceShare"), front / (front + rear), 0.0005);

  const cd = getValue(bundle, "car.dragArea");
  const cdDrs = getValue(bundle, "car.dragAreaDrsOpen");
  close(getValue(bundle, "aero.drsDragReduction"), 1 - cdDrs / cd, 0.005);
});

test("probability tables sum to one", () => {
  close(sum(Object.values(getValue<Record<string, number>>(bundle, "events.safetyCarsPerRace"))), 1, 0.0015);
  const timing = getValue<{ lap1: number; raceFifths: number[] }>(bundle, "events.safetyCarStartTiming");
  close(timing.lap1 + sum(timing.raceFifths), 1, 0.0015);
  close(sum(Object.values(getValue<Record<string, number>>(bundle, "events.safetyCarLengthLaps"))), 1, 0.0015);
  close(sum(Object.values(getValue<Record<string, number>>(bundle, "events.vscLengthLaps"))), 1, 0.0015);
});

test("ranges are ordered low to high, and crews get slower from tier 1 to tier 5", () => {
  for (const path of [
    "reliability.accidentProbabilityPerRace",
    "reliability.failureProbabilityPerRace",
    "reliability.lapTimeScatterSd",
    "tyres.degradationSlopeRange",
    "tyres.thermalWindow",
    "pit.pitLaneLossRange",
  ]) {
    const [low, high] = getValue<[number, number]>(bundle, path);
    assert.ok(low < high, `${path} is not ordered`);
  }
  const tiers = getValue<{ tier: number; scale: number }[]>(bundle, "pit.stopTimeCrewTiers");
  for (let i = 1; i < tiers.length; i++) {
    assert.ok((tiers[i] as { scale: number }).scale > (tiers[i - 1] as { scale: number }).scale, "scale should grow with tier");
  }
});

test("pit-lane loss gets smaller under a safety car than in normal running at every listed circuit", () => {
  const rows = getValue<{ normal: number; vsc: number; safetyCar: number }[]>(bundle, "pit.pitLaneLossByCondition");
  for (const r of rows) assert.ok(r.safetyCar < r.normal && r.vsc < r.normal);
});

test("no real team names in the shipped data", () => {
  const text = readFileSync(path, "utf8").toLowerCase();
  for (const name of ["mercedes", "red bull", "ferrari", "mclaren", "alfa romeo", "renault", "williams", "haas"]) {
    assert.ok(!text.includes(name), `real team name found in era data: ${name}`);
  }
});
