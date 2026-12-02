// Prints lap times and speed profiles for every circuit in data/tracks, for the Python cross-check and for quick looks.
// Run: node scripts/lap-report.ts [--json]

import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { airDensity, carFromEra, withWing, type CarParams } from "../src/sim/car.ts";
import { solveLap } from "../src/sim/lapsim.ts";
import { buildTrack } from "../src/sim/track.ts";
import { parseTrackFile } from "../src/sim/trackfile.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const era: unknown = JSON.parse(readFileSync(join(root, "data", "eras", "era1-hybrid-drs.json"), "utf8"));
const car = carFromEra(era);
const json = process.argv.includes("--json");

const rows = readdirSync(join(root, "data", "tracks"))
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => {
    const file = parseTrackFile(JSON.parse(readFileSync(join(root, "data", "tracks", f), "utf8")));
    const track = buildTrack(file.layout, 5);
    const rho = airDensity(file.layout.altitudeM, file.layout.airTempC);
    const run = (c: CarParams, extra: { fuelKg?: number; hybrid?: "none" | "full" | "average" } = {}) => {
      const r = solveLap(track, c, { airDensity: rho, ...extra });
      return { lapTimeS: r.lapTimeS, topSpeedKmh: r.topSpeedMs * 3.6, minSpeedKmh: r.minSpeedMs * 3.6, mgukFraction: r.mgukFraction, speedKmh: Array.from(r.v, (x) => x * 3.6) };
    };
    return {
      id: file.id,
      name: file.name,
      lapLengthM: track.lapLengthM,
      cases: {
        base: run(car),
        "wing 8": run(withWing(car, 8)),
        "+50 kg fuel": run(car, { fuelKg: 50 }),
        "no hybrid": run(car, { hybrid: "none" }),
      },
    };
  });

if (json) console.log(JSON.stringify(rows));
else {
  for (const r of rows) {
    const b = r.cases.base;
    console.log(`${r.name}: ${b.lapTimeS.toFixed(3)} s over ${r.lapLengthM.toFixed(0)} m, average ${((r.lapLengthM / b.lapTimeS) * 3.6).toFixed(1)} km/h, top ${b.topSpeedKmh.toFixed(0)} km/h, slowest ${b.minSpeedKmh.toFixed(0)} km/h, MGU-K ${(b.mgukFraction * 100).toFixed(0)}% of the lap`);
  }
}
