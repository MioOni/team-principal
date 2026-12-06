import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The world simulation (staff, calendar, pit crews, AI teams) must be deterministic and must not touch the browser or the clock.
// This test keeps src/world clean as it grows (the same rules as src/sim). Tests are allowed to use Node, so test files are skipped.

const simDir = fileURLToPath(new URL(".", import.meta.url));
const files = readdirSync(simDir).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"));

const FORBIDDEN: readonly { pattern: RegExp; why: string }[] = [
  { pattern: /Math\.random\s*\(/, why: "use the seeded Rng from rng.ts" },
  { pattern: /Date\.now\s*\(|new Date\s*\(|\bDate\s*\(/, why: "the sim has its own clock (tick and sim time)" },
  { pattern: /performance\.now\s*\(/, why: "the sim has its own clock (tick and sim time)" },
  { pattern: /\b(window|document|navigator|localStorage|requestAnimationFrame)\b/, why: "no browser APIs in the sim" },
  { pattern: /from\s+["']node:/, why: "no Node APIs in the sim" },
  { pattern: /from\s+["']three["']|THREE\./, why: "no rendering in the sim" },
];

test("src/world has at least the core files", () => {
  for (const name of ["pitcrew.ts", "calendar.ts", "eventlog.ts", "crewplan.ts", "protocol.ts"]) assert.ok(files.includes(name), name);
});

for (const file of files) {
  test(`src/world/${file} is deterministic and platform-free`, () => {
    const code = readFileSync(join(simDir, file), "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "") // block comments
      .replace(/(^|[^:])\/\/.*$/gm, "$1"); // line comments
    for (const { pattern, why } of FORBIDDEN) {
      assert.ok(!pattern.test(code), `${file} matches ${pattern}: ${why}`);
    }
  });
}
