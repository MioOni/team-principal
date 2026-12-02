// Builds a single self-contained HTML file in dist/ using esbuild.
// Run: node scripts/build.ts [name]   (default: spike)
// Add entries to BUILDS as slices produce new playtest pages.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

interface BuildEntry {
  readonly entry: string;
  readonly template: string;
}

const BUILDS: Record<string, BuildEntry> = {
  spike: { entry: "src/render3d/spike/main.ts", template: "src/render3d/spike/index.html" },
  lab: { entry: "src/lab/main.ts", template: "src/lab/index.html" },
};

const root = fileURLToPath(new URL("..", import.meta.url));

function findEsbuild(): string | undefined {
  const candidates = [
    process.env["ESBUILD_BIN"],
    join(root, "node_modules", ".bin", "esbuild"),
    "/opt/npm-tools/node_modules/.bin/esbuild",
  ];
  for (const candidate of candidates) if (candidate !== undefined && candidate !== "" && existsSync(candidate)) return candidate;
  try {
    execFileSync("esbuild", ["--version"], { stdio: "ignore" });
    return "esbuild";
  } catch {
    return undefined;
  }
}

const name = process.argv[2] ?? "spike";
const build = BUILDS[name];
if (build === undefined) {
  console.error(`Unknown build "${name}". Known builds: ${Object.keys(BUILDS).join(", ")}`);
  process.exit(1);
}

const esbuild = findEsbuild();
if (esbuild === undefined) {
  console.error(
    [
      "esbuild was not found, so no page was built.",
      "Fix: run `npm install --save-dev esbuild` (needs network access), or set ESBUILD_BIN to an esbuild binary.",
    ].join("\n"),
  );
  process.exit(1);
}

const dist = join(root, "dist");
mkdirSync(dist, { recursive: true });
const jsPath = join(dist, `${name}.js`);

execFileSync(
  esbuild,
  [join(root, build.entry), "--bundle", "--format=iife", "--target=es2022", "--platform=browser", `--outfile=${jsPath}`, "--log-level=warning"],
  { stdio: "inherit" },
);

const js = readFileSync(jsPath, "utf8").replaceAll("</script", "<\\/script");
const template = readFileSync(join(root, build.template), "utf8");
if (!template.includes("<!--SCRIPT-->")) {
  console.error(`Template ${build.template} has no <!--SCRIPT--> marker.`);
  process.exit(1);
}
const html = template.replace("<!--SCRIPT-->", () => `<script>\n${js}\n</script>`);
const out = join(dist, `${name}.html`);
writeFileSync(out, html);
console.log(`Wrote ${out} (${(Buffer.byteLength(html) / 1024).toFixed(0)} KB)`);
