import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { airDensity, carFromEra, GRAVITY, withFuel, withMass, withWing, type CarParams } from "./car.ts";
import {
  accelerationCapacity, aeroForces, brakingCapacity, cornerSpeedLimit, lateralCapacity, radiusForCornerSpeed, solveLap,
} from "./lapsim.ts";
import { buildTrack, type TrackLayout } from "./track.ts";

const era: unknown = JSON.parse(readFileSync(fileURLToPath(new URL("../../data/eras/era1-hybrid-drs.json", import.meta.url)), "utf8"));
const car = carFromEra(era);
const RHO = 1.18;

/** A car with no aero, no load transfer, constant friction, no drag or rolling losses: the textbook point mass. */
const textbook = (mu: number): CarParams => ({
  ...car,
  liftAreaFrontM2: 0,
  liftAreaRearM2: 0,
  dragAreaM2: 0,
  dragAreaDrsM2: 0,
  rollingResistance: 0,
  comHeightM: 0,
  frontTyre: { p1: mu, p2: 0 },
  rearTyre: { p1: mu, p2: 0 },
  longToLat: 1,
});

const stadium = (straightM: number, radiusM: number, extra: Partial<TrackLayout> = {}): TrackLayout => ({
  id: "stadium",
  name: "Stadium",
  segments: [
    { kind: "straight", lengthM: straightM },
    { kind: "corner", radiusM, angleDeg: 180, turn: "left" },
    { kind: "straight", lengthM: straightM },
    { kind: "corner", radiusM, angleDeg: 180, turn: "left" },
  ],
  elevation: [],
  widthM: 14,
  altitudeM: 0,
  airTempC: 20,
  ...extra,
});

test("corner speed without aero is sqrt(mu g R)", () => {
  const c = textbook(1.5);
  for (const r of [20, 80, 300]) {
    const v = cornerSpeedLimit(c, RHO, 1 / r);
    assert.ok(Math.abs(v - Math.sqrt(1.5 * GRAVITY * r)) < 1e-6, `R ${r}: ${v}`);
  }
});

test("corner speed with aero matches the closed form, and radiusForCornerSpeed inverts it", () => {
  const c = { ...textbook(1.5), liftAreaFrontM2: 2.2, liftAreaRearM2: 2.68 };
  const r = 120;
  const cla = 2.2 + 2.68;
  const expected = Math.sqrt((1.5 * GRAVITY) / (1 / r - (1.5 * RHO * cla) / (2 * c.massKg)));
  assert.ok(Math.abs(cornerSpeedLimit(c, RHO, 1 / r) - expected) < 1e-6);
  assert.ok(expected > Math.sqrt(1.5 * GRAVITY * r));
  const real = cornerSpeedLimit(car, RHO, 1 / r);
  assert.ok(Math.abs(radiusForCornerSpeed(car, RHO, real) - r) < 0.01);
});

test("braking deceleration is mu g without aero or losses, and more downforce brakes harder at speed", () => {
  const c = textbook(1.6);
  assert.ok(Math.abs(brakingCapacity(c, RHO, 80, 0, 0) - 1.6 * GRAVITY) < 1e-9);
  // downhill 5%: gravity pushes the car, so braking is weaker; uphill helps
  assert.ok(brakingCapacity(c, RHO, 80, 0, -0.05) < 1.6 * GRAVITY);
  assert.ok(brakingCapacity(c, RHO, 80, 0, 0.05) > 1.6 * GRAVITY);
  const real = brakingCapacity(car, RHO, 80, 0, 0) / GRAVITY;
  assert.ok(real > 4.5 && real < 7, `braking at 288 km/h ${real} g`);
  assert.ok(brakingCapacity(car, RHO, 80, 0, 0) > brakingCapacity(car, RHO, 30, 0, 0));
});

test("braking distance on a track is v^2 / (2 mu g)", () => {
  const mu = 1.5;
  const c = textbook(mu);
  const t = buildTrack(stadium(800, 40), 2);
  const r = solveLap(t, c, { airDensity: RHO, hybrid: "full", drs: false });
  const vCorner = Math.sqrt(mu * GRAVITY * 40);
  assert.ok(Math.abs(r.minSpeedMs - vCorner) < 1e-6);
  let braked = 0;
  let off = 0;
  for (let i = 0; i < t.n; i++) {
    const a = r.ax[i] as number;
    if (a < -1) {
      braked++;
      if (Math.abs(Math.abs(a) - mu * GRAVITY) > 0.02) off++;
    }
  }
  assert.ok(braked > 10, "there is a braking zone");
  // every step in the zone brakes at exactly mu g, except the one where braking starts partway through a step
  assert.ok(off <= 2, `${off} of ${braked} steps are not at mu g`);
  const vTop = r.topSpeedMs;
  const zone = (vTop * vTop - vCorner * vCorner) / (2 * mu * GRAVITY); // one zone per corner, two corners
  assert.ok(Math.abs(braked * t.stepM - 2 * zone) < 4 * t.stepM + 0.01 * zone, `zones ${braked * t.stepM} m vs 2 x ${zone} m`);
});

test("power-limited top speed matches the drag balance", () => {
  const t = buildTrack(stadium(7000, 400), 5);
  const r = solveLap(t, car, { airDensity: RHO, hybrid: "none", drs: false });
  const power = car.icePowerW * car.drivetrainEfficiency;
  const balance = (v: number): number => {
    const a = aeroForces(car, RHO, v, false);
    return power / v - a.drag - car.rollingResistance * (car.massKg * GRAVITY + a.downFront + a.downRear);
  };
  let lo = 10;
  let hi = 200;
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2;
    if (balance(m) > 0) lo = m;
    else hi = m;
  }
  assert.ok(r.topSpeedMs <= lo + 1e-6, "never above the balance speed");
  assert.ok(r.topSpeedMs > 0.99 * lo, `top ${r.topSpeedMs * 3.6} km/h vs balance ${lo * 3.6} km/h`);
  assert.ok(lo * 3.6 > 270 && lo * 3.6 < 340, `balance speed ${lo * 3.6} km/h (engine only, DRS closed)`);
});

test("more wing: faster in corners, slower on the straight; DRS adds top speed", () => {
  const low = withWing(car, 2);
  const high = withWing(car, 9);
  assert.ok(cornerSpeedLimit(high, RHO, 1 / 100) > cornerSpeedLimit(low, RHO, 1 / 100));
  const long = buildTrack(stadium(7000, 400), 5);
  const run = (c: CarParams, drs: boolean): number => solveLap(long, c, { airDensity: RHO, hybrid: "none", drs }).topSpeedMs;
  assert.ok(run(high, false) < run(low, false));
  const flagged = buildTrack(stadium(7000, 400, { segments: [{ kind: "straight", lengthM: 7000, drs: true }, { kind: "corner", radiusM: 400, angleDeg: 180, turn: "left" }, { kind: "straight", lengthM: 7000 }, { kind: "corner", radiusM: 400, angleDeg: 180, turn: "left" }] }), 5);
  assert.ok(solveLap(flagged, car, { airDensity: RHO, hybrid: "none", drs: true }).topSpeedMs > run(car, false) + 3);
});

test("thin air is slower in corners and faster on the straight", () => {
  const thin = airDensity(1850, 20);
  assert.ok(thin < 1.0);
  assert.ok(cornerSpeedLimit(car, thin, 1 / 100) < cornerSpeedLimit(car, RHO, 1 / 100));
  assert.ok(lateralCapacity(car, thin, 70) < lateralCapacity(car, RHO, 70));
});

test("the speed profile respects the car's limits everywhere", () => {
  const t = buildTrack(stadium(900, 60), 5);
  const r = solveLap(t, car, { airDensity: RHO });
  for (let i = 0; i < t.n; i++) {
    const j = (i + 1) % t.n;
    const vi = r.v[i] as number;
    const vj = r.v[j] as number;
    assert.ok(vi <= (r.vLimit[i] as number) + 1e-6, `above corner limit at ${i}`);
    const ay = vi * vi * Math.abs(t.curvature[i] as number);
    if (vj > vi) {
      const cap = accelerationCapacity(car, RHO, vi, ay, 0, false, (car.icePowerW + car.mgukPowerW) * car.drivetrainEfficiency);
      assert.ok((vj * vj - vi * vi) / (2 * t.stepM) <= cap + 1e-6, `accelerates faster than possible at ${i}`);
    } else {
      const cap = brakingCapacity(car, RHO, 0.5 * (vi + vj), ay, 0);
      assert.ok((vi * vi - vj * vj) / (2 * t.stepM) <= cap * 1.02 + 0.05, `brakes harder than possible at ${i}`);
    }
  }
});

test("heavier is slower, more hybrid power is faster, more grip is faster", () => {
  const t = buildTrack(stadium(1800, 70), 5); // a lap of about 55 s, so the MGU-K energy limit binds
  const lap = (c: CarParams, hybrid: "none" | "full" | "average" = "average"): number => solveLap(t, c, { airDensity: RHO, hybrid }).lapTimeS;
  assert.ok(lap(withMass(car, car.massKg + 10)) > lap(car));
  assert.ok(solveLap(t, car, { airDensity: RHO, fuelKg: 10 }).lapTimeS > lap(car));
  assert.ok(lap(car, "full") < lap(car, "average") && lap(car, "average") < lap(car, "none"), `${lap(car, "full")} ${lap(car, "average")} ${lap(car, "none")}`);
  assert.ok(lap({ ...car, gripScale: 1.01 }) < lap(car));
  assert.ok(withFuel(car, 5).massKg === car.massKg + 5);
});
