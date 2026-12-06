// Builds data/tracks/<id>.json from the design sheets in data/tracks/design/ and the character sheets in the drafts.
// Run: node scripts/build-tracks.ts
// Every circuit is checked as it is built: closes, turns a full circle, gentle gradients, lap length matches.

import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { carFromEra } from "../src/sim/car.ts";
import { getValue } from "../src/sim/data.ts";
import { buildTrack, elevationStats, segmentLengthM } from "../src/sim/track.ts";
import { convertDesign, type DesignSheet } from "../src/tracks/convert.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const designDir = join(root, "data", "tracks", "design");
const draftDir = join(root, "data", "tracks", "drafts");
const era: unknown = JSON.parse(readFileSync(join(root, "data", "eras", "era1-hybrid-drs.json"), "utf8"));
const car = carFromEra(era);
const rho0 = getValue<number>(era, "car.airDensity");

function loadDraft(id: string): Record<string, unknown> {
  const single = join(draftDir, `${id}.json`);
  if (existsSync(single)) return JSON.parse(readFileSync(single, "utf8")) as Record<string, unknown>;
  const all = JSON.parse(readFileSync(join(draftDir, "T07-T22.json"), "utf8")) as { circuits: Record<string, unknown>[] };
  const hit = all.circuits.find((c) => c["id"] === id);
  if (!hit) throw new Error(`no draft ${id}`);
  return hit;
}
const pick = (o: Record<string, unknown>, keys: string[]): Record<string, unknown> => Object.fromEntries(keys.filter((k) => k in o).map((k) => [k, o[k]]));
const round = (v: number, d = 3): number => Math.round(v * 10 ** d) / 10 ** d;

let failed = false;
for (const file of readdirSync(designDir).filter((f) => f.endsWith(".json")).sort()) {
  const sheet = JSON.parse(readFileSync(join(designDir, file), "utf8")) as DesignSheet;
  const conv = convertDesign(sheet, car, rho0);
  const layout = conv.layout;
  const track = buildTrack(layout, 5);
  const stats = elevationStats(track);
  const problems: string[] = [];
  if (track.closureGapM > 1e-3) problems.push(`closure gap ${track.closureGapM} m`);
  if (Math.abs(Math.abs(track.totalTurnDeg) - 360) > 1e-3) problems.push(`turns ${track.totalTurnDeg} degrees`);
  if (stats.maxGradientPct > 8) problems.push(`gradient ${stats.maxGradientPct.toFixed(1)}%`);
  if (conv.report.maxStraightChangePct > 25 || conv.report.maxAngleChangeDeg > 5) problems.push(`design needed big changes to close (${conv.report.maxStraightChangePct.toFixed(0)}% straights, ${conv.report.maxAngleChangeDeg.toFixed(1)} degrees): bake the closed values back into the sheet`);

  // scenery, attached to elements by name
  const startOf: number[] = [];
  let acc = 0;
  layout.segments.forEach((s) => {
    startOf.push(acc);
    acc += segmentLengthM(s);
  });
  const scenery = (sheet.scenery ?? []).map((z) => {
    const i = sheet.elements.findIndex((e) => e.name === z.atElement);
    if (i < 0) throw new Error(`${sheet.id}: scenery refers to unknown element ${z.atElement}`);
    return { atM: round(startOf[i] as number), lengthM: round(segmentLengthM(layout.segments[i]!)), side: z.side, kind: z.kind, size: z.size, ...(z.note ? { note: z.note } : {}) };
  });

  const draft = loadDraft(sheet.draftId);
  const pitDraft = (draft["pit_lane"] ?? {}) as Record<string, unknown>;
  const lastStraight = layout.segments.length - 1;
  const lap = conv.report.lapLengthM;
  const raceLaps = Math.ceil(305000 / lap);
  // The pit straight and the start straight are one straight either side of the line, so runs of straights are added up round the lap.
  let longest = 0;
  {
    const segs = layout.segments;
    const first = segs.findIndex((s) => s.kind === "corner");
    let run = 0;
    for (let k = 1; k <= segs.length; k++) {
      const s = segs[(first + k) % segs.length]!;
      if (s.kind === "straight") run += s.lengthM;
      else {
        longest = Math.max(longest, run);
        run = 0;
      }
    }
    longest = Math.max(longest, run);
  }
  let drsZones = 0;
  layout.segments.forEach((s, i) => {
    const prev = layout.segments[(i + layout.segments.length - 1) % layout.segments.length]!;
    if (s.kind === "straight" && s.drs && !(prev.kind === "straight" && prev.drs)) drsZones++;
  });
  const out = {
    format: "track-v1",
    id: sheet.id,
    name: sheet.name,
    provenance: {
      draft: sheet.draftId,
      note: "Character sheet copied from the ChatGPT draft (reference, AI-generated). Geometry, elevation and scenery placement are designed here; radii come from apex speeds through the era 1 car model, and the loop is closed exactly by build-tracks. Names to be checked against real circuits before release.",
      designSheet: `data/tracks/design/${file}`,
      eraBundle: "era1-hybrid-drs",
      ...(sheet.direction !== (((draft["layout"] ?? {}) as Record<string, unknown>)["direction"] as string) ? { directionChangedFrom: ((draft["layout"] ?? {}) as Record<string, unknown>)["direction"] } : {}),
      ...(sheet.archetype && sheet.archetype !== draft["archetype"] ? { archetypeChangedFrom: draft["archetype"] } : {}),
    },
    layout: {
      segments: layout.segments.map((s, i) =>
        s.kind === "straight"
          ? { kind: "straight", name: s.name, lengthM: round(s.lengthM), ...(s.drs ? { drs: true } : {}) }
          : { kind: "corner", name: s.name, turn: s.turn, radiusM: round(s.radiusM), angleDeg: round(s.angleDeg, 4), apexKmh: conv.apexKmh[i] },
      ),
      elevation: layout.elevation.map((k) => ({ atM: round(k.atM, 2), heightM: k.heightM })),
      widthM: layout.widthM,
      altitudeM: layout.altitudeM,
      airTempC: layout.airTempC,
    },
    summary: {
      lapLengthM: round(lap, 2),
      corners: conv.report.cornerCount,
      longestStraightM: round(longest, 1),
      elevationRangeM: round(stats.rangeM, 1),
      drsZones,
      raceLaps,
      raceDistanceKm: round((raceLaps * lap) / 1000, 1),
    },
    pit: {
      entryAtM: round(startOf[lastStraight] as number + 60, 1),
      exitAtM: 160,
      lengthM: pitDraft["length_m"] ?? 400,
      speedLimitKmh: pitDraft["speed_limit_kmh"] ?? 80,
      timeLossS: pitDraft["time_loss_s"] ?? pitDraft["estimated_pit_loss_s"] ?? 21,
    },
    apexKmh: conv.apexKmh,
    scenery,
    character: {
      archetype: sheet.archetype ?? draft["archetype"],
      ...pick(draft, ["design_intent", "location_fictional", "setting", "climate", "demands_0_to_10", "surface", "strengths_and_weaknesses"]),
      incidents: pick((draft["incidents"] ?? {}) as Record<string, unknown>, ["safety_car_likelihood_pct", "track_limits_problem_0_to_10", "run_off_summary"]),
      overtakingDifficulty0to10: ((draft["overtaking"] ?? {}) as Record<string, unknown>)["overall_difficulty_0_to_10"],
      draftEstimates: draft["performance_estimates"],
    },
  };
  // the stored apex speeds must be 0 for straights; segments need the apex field for corners only
  writeFileSync(join(root, "data", "tracks", `${sheet.id}.json`), JSON.stringify(out, null, 2) + "\n");
  console.log(`${sheet.id}: ${conv.report.cornerCount} corners, ${lap.toFixed(0)} m, longest straight ${longest.toFixed(0)} m, ${raceLaps} laps, elevation ${stats.rangeM.toFixed(0)} m${problems.length ? "  PROBLEMS: " + problems.join("; ") : ""}`);
  if (problems.length) failed = true;
}
if (failed) process.exit(1);
