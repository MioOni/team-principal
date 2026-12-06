// Closes a design sheet and writes the closed values back into it, so the sheet says what the built circuit really is.
// Run: node scripts/bake-track-design.ts <id> [<id> ...]      (ids of files in data/tracks/design, without .json)
// Prints what closing changed (before baking), then checks the baked sheet needs no change, and the circuit's clearance from itself.
// Straights are rounded to 0.1 m and corner angles to 0.1 degree; the converter closes the loop exactly again on every build.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { carFromEra } from "../src/sim/car.ts";
import { getValue } from "../src/sim/data.ts";
import { buildTrack } from "../src/sim/track.ts";
import { convertDesign, type DesignSheet } from "../src/tracks/convert.ts";
import { trackClearance } from "../src/tracks/clearance.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const era: unknown = JSON.parse(readFileSync(join(root, "data", "eras", "era1-hybrid-drs.json"), "utf8"));
const car = carFromEra(era);
const rho0 = getValue<number>(era, "car.airDensity");
const ids = process.argv.slice(2);
if (ids.length === 0) {
  console.error("usage: node scripts/bake-track-design.ts <id> [<id> ...]");
  process.exit(2);
}
for (const id of ids) {
  const path = join(root, "data", "tracks", "design", `${id}.json`);
  const sheet = JSON.parse(readFileSync(path, "utf8")) as DesignSheet;
  let conv;
  try {
    conv = convertDesign(sheet, car, rho0);
  } catch (e) {
    console.log(`${id}: FAILED ${(e as Error).message}`);
    continue;
  }
  const baked = {
    ...sheet,
    elements: sheet.elements.map((el, i) => {
      const seg = conv.layout.segments[i]!;
      if (el.kind === "straight" && seg.kind === "straight") return el.fixed ? el : { ...el, lengthM: Math.round(seg.lengthM * 10) / 10 };
      if (el.kind === "corner" && seg.kind === "corner") return { ...el, angleDeg: Math.round(seg.angleDeg * 10) / 10 };
      return el;
    }),
  };
  const before = conv.report;
  const again = convertDesign(baked as DesignSheet, car, rho0);
  const track = buildTrack(again.layout, 5);
  const clr = trackClearance(track);
  writeFileSync(path, JSON.stringify(baked, null, 2) + "\n");
  if (process.env["OUTLINE_DIR"]) {
    mkdirSync(process.env["OUTLINE_DIR"], { recursive: true });
    const segs = again.layout.segments.map((sg) =>
      sg.kind === "straight" ? { kind: "straight", lengthM: sg.lengthM } : { kind: "corner", turn: sg.turn, radiusM: sg.radiusM, angleDeg: sg.angleDeg },
    );
    writeFileSync(join(process.env["OUTLINE_DIR"], `${id}.json`), JSON.stringify({ layout: { segments: segs }, summary: { lapLengthM: again.report.lapLengthM }, clearance: clr }));
  }
  console.log(
    `${id}: closing moved straights up to ${before.maxStraightChangePct.toFixed(0)}% and angles up to ${before.maxAngleChangeDeg.toFixed(1)} deg; ` +
      `baked, then ${again.report.maxStraightChangePct.toFixed(2)}% / ${again.report.maxAngleChangeDeg.toFixed(2)} deg; shortest straight ${again.report.minStraightM.toFixed(0)} m; ` +
      `clearance ${clr.minM.toFixed(0)} m at ${clr.atM[0].toFixed(0)} and ${clr.atM[1].toFixed(0)} m`,
  );
}
