// Checks the raw circuit drafts in data/tracks/drafts against geometry, elevation and the era 1 car.
// Run: node scripts/check-circuits.ts            (prints a report, exits 1 if any circuit has an error)
//      node scripts/check-circuits.ts --json     (machine readable)
// Drafts are design intent from an outside tool, not shipped data: errors here are expected until conversion.

import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkCircuit, crossChecks, mixReport, type CircuitReport } from "../src/tracks/draft.ts";
import { carOptions, loadDrafts } from "../src/tracks/load.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const draftDir = join(root, "data", "tracks", "drafts");

function main(): void {
  const circuits = loadDrafts(draftDir);
  const opt = carOptions(join(root, "data", "eras", "era1-hybrid-drs.json"));
  const reports: CircuitReport[] = circuits.map((c) => checkCircuit(c, opt));
  const mix = mixReport(reports);
  const cross = crossChecks(reports);

  if (process.argv.includes("--json")) {
    console.log(JSON.stringify({ mix, cross, reports: reports.map((r) => ({ id: r.circuit.id, name: r.circuit.name, archetype: r.circuit.archetype, metrics: r.metrics, findings: r.findings })) }, null, 2));
  } else {
    const ids = new Set(circuits.map((c) => c.id));
    console.log(`${circuits.length} circuits loaded, ${ids.size} unique ids`);
    for (const r of reports) {
      const c = r.circuit;
      const m = r.metrics;
      const errs = r.findings.filter((f) => f.severity === "error").length;
      const warns = r.findings.filter((f) => f.severity === "warn").length;
      console.log(`\n${c.id} ${c.name} [${c.archetype}, ${c.schema}] ${c.lapLengthM} m, ${c.direction}, alt ${c.altitudeM} m  -> ${errs} errors, ${warns} warnings`);
      console.log(`   turn ${m.signedTurnDeg.toFixed(0)} deg, closure gap ${m.closureGapM.toFixed(0)} m (${m.closureGapPctOfLap.toFixed(1)}%), elev net ${m.netElevationM.toFixed(0)} m range ${m.profileRangeM.toFixed(0)} m, max grad ${m.maxGradientPct.toFixed(1)}%, apex/limit median ${(m.apexRatioMedian * 100).toFixed(0)}%`);
      for (const f of r.findings) console.log(`   ${f.severity.toUpperCase().padEnd(5)} ${f.code}: ${f.message}`);
    }
    console.log("\nAcross circuits:");
    for (const f of cross) console.log(`   ${f.severity.toUpperCase().padEnd(5)} ${f.code} [${f.circuit}]: ${f.message}`);
    console.log("\nMix:", JSON.stringify(mix));
  }
  if (reports.some((r) => r.findings.some((f) => f.severity === "error")) && process.argv.includes("--strict")) process.exit(1);
}

main();
