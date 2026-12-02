// Browser check of the Lap Lab page (dist/lab.html) in headless Chrome. Not part of check.sh because it needs a browser.
// Run: node scripts/build.ts lab && node scripts/lab-browser-test.mjs [screenshot.png]
// Needs playwright-core (found in the shared tools folder) and a Chrome binary (CHROME_BIN or /usr/bin/google-chrome).

import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const pw = require(existsSync("/opt/npm-tools/node_modules/playwright-core") ? "/opt/npm-tools/node_modules/playwright-core" : "playwright-core");
const root = new URL("..", import.meta.url).pathname;
const page_url = pathToFileURL(join(root, "dist", "lab.html")).href;
const shot = process.argv[2];

let failures = 0;
const check = (ok, what, extra = "") => {
  console.log(`${ok ? "ok  " : "FAIL"} ${what}${extra ? " - " + extra : ""}`);
  if (!ok) failures++;
};

const browser = await pw.chromium.launch({ executablePath: process.env.CHROME_BIN ?? "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 1100 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error" && !/fonts\.(googleapis|gstatic)|ERR_(INTERNET|NAME|CONNECTION|BLOCKED|FAILED)/.test(m.text())) errors.push(m.text()); });
await page.goto(page_url);
await page.waitForFunction(() => document.getElementById("sensBody")?.children.length === 5, null, { timeout: 15000 });

const text = (id) => page.locator("#" + id).innerText();
check((await text("lapTime")) === "1:34.011", "Silverpine lap time matches the Node solver", await text("lapTime"));
check(Number(await text("top")) === 309, "top speed 309", await text("top"));
check((await text("lapDelta")).includes("reference"), "reference setting is labelled", await text("lapDelta"));

// Sweep finishes and the best-wing button reads about 7.0
await page.waitForFunction(() => !document.getElementById("bestWing").disabled, null, { timeout: 15000 });
const bestLabel = await text("bestWing");
check(/Best wing: 7\.0/.test(bestLabel), "best wing for Silverpine is 7.0", bestLabel);

// Slider to 8 changes the lap time to the Node value (93.848 s = 1:33.848) and the table follows
await page.locator("#wing").evaluate((el) => { el.value = "8"; el.dispatchEvent(new Event("input", { bubbles: true })); });
check((await text("lapTime")) === "1:33.848", "wing 8 gives 1:33.848", await text("lapTime"));
check((await text("lapDelta")).startsWith("−"), "delta shows a gain", await text("lapDelta"));
await page.waitForFunction(() => !document.getElementById("sens").classList.contains("stale"), null, { timeout: 5000 });
const rows = await page.locator("#sensBody tr").allInnerTexts();
check(rows.length === 5 && /Mass/.test(rows[0]) && /Engine power/.test(rows[4]), "five sensitivity rows", rows.map((r) => r.replace(/\s+/g, " ")).join(" | "));

// Best wing button sets the slider
await page.click("#bestWing");
check((await page.locator("#wing").inputValue()) === "7", "best wing button moves the slider to 7");
await page.click("#resetWing");
check((await text("lapTime")) === "1:34.011", "reset returns to the reference lap");

// Hover over the trace shows a readout, and the map cursor follows
const box = await page.locator("#trace").boundingBox();
await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
const readout = await text("readout");
check(/km\/h/.test(readout) && /m, /.test(readout), "trace hover gives a readout", readout.replace(/\s+/g, " "));

// Canvases contain drawn pixels (not blank), and the map uses more than one speed colour
const colours = await page.evaluate(() => {
  const c = document.getElementById("map");
  const ctx = c.getContext("2d");
  const d = ctx.getImageData(0, 0, c.width, c.height).data;
  const set = new Set();
  for (let i = 0; i < d.length; i += 4 * 7) if (d[i + 3] > 200) set.add(`${d[i] >> 5},${d[i + 1] >> 5},${d[i + 2] >> 5}`);
  return set.size;
});
check(colours > 6, "map is drawn with several colours", String(colours));

// Switch circuit through the hash and the second circuit's numbers match Node (80.590 s)
await page.click("#tabs button:nth-child(2)");
check((await text("lapTime")) === "1:20.590", "Monteluce lap time matches the Node solver", await text("lapTime"));
await page.waitForFunction(() => /Best wing: 8\.0/.test(document.getElementById("bestWing").textContent), null, { timeout: 15000 });
check(true, "Monteluce best wing is 8.0");
check(page.url().endsWith("#monteluce"), "hash follows the circuit", page.url().split("#")[1]);

// Narrow screen: no sideways scroll
await page.setViewportSize({ width: 390, height: 900 });
await page.waitForTimeout(300);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
check(overflow <= 1, "no horizontal scroll at 390 px wide", `${overflow}px`);
if (shot) {
  await page.setViewportSize({ width: 1280, height: 1100 });
  await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.5);
  await page.waitForTimeout(300);
  await page.screenshot({ path: shot, fullPage: true });
}
check(errors.length === 0, "no page errors", errors.join(" | "));
await browser.close();
process.exit(failures === 0 ? 0 : 1);
