import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { bestWing, lapFor, sensitivities, wingLevels, wingSweep, type SweepPoint } from "./analysis.ts";
import { airDensity, carFromEra, withDownforceScale, withDragScale, withIcePower } from "./car.ts";
import { buildTrack } from "./track.ts";
import { parseTrackFile } from "./trackfile.ts";

const root = fileURLToPath(new URL("../..", import.meta.url));
const car = carFromEra(JSON.parse(readFileSync(join(root, "data", "eras", "era1-hybrid-drs.json"), "utf8")));
const load = (id: string) => {
  const f = parseTrackFile(JSON.parse(readFileSync(join(root, "data", "tracks", `${id}.json`), "utf8")));
  return { track: buildTrack(f.layout, 5), rho: airDensity(f.layout.altitudeM, f.layout.airTempC) };
};
const silverpine = load("silverpine");
const monteluce = load("monteluce");

test("car modifiers change only what they say", () => {
  const d = withDragScale(car, 0.99);
  assert.ok(Math.abs(d.dragAreaM2 / car.dragAreaM2 - 0.99) < 1e-12 && Math.abs(d.dragAreaDrsM2 / car.dragAreaDrsM2 - 0.99) < 1e-12);
  assert.equal(d.liftAreaFrontM2, car.liftAreaFrontM2);
  const f = withDownforceScale(car, 1.02);
  assert.ok(Math.abs(f.liftAreaRearM2 / car.liftAreaRearM2 - 1.02) < 1e-12);
  assert.equal(f.dragAreaM2, car.dragAreaM2);
  assert.equal(withIcePower(car, 10_000).icePowerW, car.icePowerW + 10_000);
  assert.equal(withIcePower(car, 10_000).mgukPowerW, car.mgukPowerW);
});

test("sensitivities have the right signs, are nearly symmetric, and sit in plausible bands", () => {
  for (const { track, rho } of [silverpine, monteluce]) {
    const rows = sensitivities(track, car, rho);
    const by = Object.fromEntries(rows.map((r) => [r.id, r]));
    // More of a good thing is faster, more of a bad thing is slower, and the reverse for less.
    for (const id of ["grip", "downforce", "power"] as const) {
      assert.ok((by[id]?.plusS ?? 0) < 0 && (by[id]?.minusS ?? 0) > 0, `${id}: more should be faster`);
    }
    for (const id of ["mass", "drag"] as const) {
      assert.ok((by[id]?.plusS ?? 0) > 0 && (by[id]?.minusS ?? 0) < 0, `${id}: more should be slower`);
    }
    for (const r of rows) assert.ok(Math.abs(r.plusS + r.minusS) < 0.2 * Math.abs(r.plusS), `${r.id} is roughly linear over a small step`);
    assert.ok(by["mass"] !== undefined && by["mass"].plusS > 0.02 && by["mass"].plusS < 0.045, `mass ${by["mass"]?.plusS} s/kg`);
    assert.ok(by["grip"] !== undefined && by["grip"].plusS < -0.25 && by["grip"].plusS > -0.5, `grip ${by["grip"]?.plusS} s per 1%`);
    assert.ok(by["power"] !== undefined && by["power"].plusS < -0.08 && by["power"].plusS > -0.4, `power ${by["power"]?.plusS} s per 10 kW`);
  }
});

test("the long-straight circuit pays more for drag than the tight one, and the tight one gains more from downforce per drag", () => {
  const a = sensitivities(silverpine.track, car, silverpine.rho);
  const b = sensitivities(monteluce.track, car, monteluce.rho);
  const drag = (rows: typeof a): number => rows.find((r) => r.id === "drag")?.plusS ?? NaN;
  const down = (rows: typeof a): number => -(rows.find((r) => r.id === "downforce")?.plusS ?? NaN);
  assert.ok(drag(a) > drag(b), `drag: ${drag(a)} vs ${drag(b)}`);
  assert.ok(down(b) / drag(b) > down(a) / drag(a), "downforce is worth more relative to drag on the tight circuit");
});

test("the wing sweep covers the range, and its best level is interior and no slower than the default", () => {
  const levels = wingLevels(car);
  assert.equal(levels.length, 19);
  assert.equal(levels[0], car.wingLevelMin);
  assert.equal(levels[levels.length - 1], car.wingLevelMax);
  const results = [silverpine, monteluce].map(({ track, rho }) => {
    const sweep = wingSweep(track, car, rho);
    assert.equal(sweep.length, 19);
    const best = bestWing(sweep);
    assert.ok(best.level > 5.5 && best.level < 9, `best level ${best.level}`);
    assert.ok(best.lapTimeS < lapFor(track, car, rho).lapTimeS, "the best wing is faster than the default");
    const min = Math.min(...sweep.map((p) => p.lapTimeS));
    assert.ok(best.lapTimeS <= min + 1e-12 && best.lapTimeS > min - 0.02, "the refined optimum stays close to the swept minimum");
    return best.level;
  });
  assert.ok((results[1] ?? 0) > (results[0] ?? 0), "the tight circuit wants more wing");
});

test("bestWing: exact on a parabola, takes the end when the curve is monotonic, rejects an empty sweep", () => {
  const parabola: SweepPoint[] = wingLevels(car).map((level) => ({ level, lapTimeS: 90 + 0.3 * (level - 6.3) ** 2 }));
  const best = bestWing(parabola);
  assert.ok(Math.abs(best.level - 6.3) < 1e-9 && Math.abs(best.lapTimeS - 90) < 1e-9, `${best.level} ${best.lapTimeS}`);
  const falling: SweepPoint[] = [1, 2, 3].map((level) => ({ level, lapTimeS: 100 - level }));
  assert.equal(bestWing(falling).level, 3);
  assert.throws(() => bestWing([]));
});
