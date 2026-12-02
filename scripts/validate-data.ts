// Validates every era bundle in data/eras/. Exits with an error if any constant lacks a unit, source or confidence tag.
// Run: node scripts/validate-data.ts

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { listConstants, validateEraBundle } from "../src/sim/data.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const dir = join(root, "data", "eras");
const files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();

if (files.length === 0) {
  console.error(`No era bundles found in ${dir}`);
  process.exit(1);
}

let failed = false;
for (const file of files) {
  const bundle: unknown = JSON.parse(readFileSync(join(dir, file), "utf8"));
  const issues = validateEraBundle(bundle);
  if (issues.length > 0) {
    failed = true;
    console.error(`${file}: ${issues.length} problem(s)`);
    for (const issue of issues) console.error(`  ${issue.path || "(bundle)"}: ${issue.message}`);
    continue;
  }
  const constants = listConstants(bundle);
  const byTag = new Map<string, number>();
  for (const { constant } of constants) byTag.set(constant.confidence, (byTag.get(constant.confidence) ?? 0) + 1);
  const summary = [...byTag.entries()].sort().map(([tag, n]) => `${tag}: ${n}`).join(", ");
  console.log(`${file}: ${constants.length} constants OK (${summary})`);
}
if (failed) process.exit(1);
