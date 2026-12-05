// Checks the team identities draft in data/world/drafts/team-identities.json: names, colours, histories and car style entries.
// Run: node scripts/check-team-identities.ts        (prints a report, exits 1 on any error)
// Colour distance: CIEDE2000 on CIELAB (D65), with colour-vision loss simulated by the Machado 2009 severity 1 matrices.
// A pair's distance is the minimum over normal vision, protan, deutan and tritan. Real-team closeness only warns (doc 21 section 3).

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

type Vec = [number, number, number];
type Mat = [Vec, Vec, Vec];
type Vision = "normal" | "protan" | "deutan" | "tritan";

interface Colours { base: string; second: string; accent: string }
interface Team {
  id: string; kind: "set" | "bench"; slot: number; name: string; short: string; tla: string; archetype: string;
  country: string; base: string; foundedSeasonsBefore: number; owner: string; powerUnit: string;
  lastSeasonFinish: number | null; colours: Colours; finish: string; layout: string; history: string;
  milestones: { seasonsBefore: number; text: string }[]; carStyle: Record<string, string>; era2Concept: string;
}
interface Rules {
  baseToBaseMin: number; baseToSecondMin: number; baseToAccentMin: number; secondToAccentMin: number;
  baseToAsphaltMin: number; baseToRealWarnBelow: number; asphalt: string;
}
interface Draft { schema: string; colourRules: Rules; teams: Team[] }

const root = fileURLToPath(new URL("..", import.meta.url));
const draft = JSON.parse(readFileSync(join(root, "data", "world", "drafts", "team-identities.json"), "utf8")) as Draft;

const IDENTITY: Mat = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const MATRICES: Record<Vision, Mat> = {
  normal: IDENTITY,
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const VISIONS: Vision[] = ["normal", "protan", "deutan", "tritan"];

// General-knowledge approximations of real team colours, used only as a "stay away" list (doc 21 section 3).
const REAL: Record<string, string> = {
  "red (Ferrari)": "#DC0000", "silver (Mercedes)": "#C6CBCF", "teal (Mercedes)": "#00A19B", "navy (Red Bull)": "#1B2A5C",
  "blue (Red Bull)": "#1E41FF", "papaya (McLaren)": "#FF8000", "yellow (Renault)": "#FFF500", "blue (Alpine)": "#0093CC",
  "white (Williams)": "#F2F4F8", "blue (Williams)": "#005AFF", "pink (Force India)": "#F596C8", "green (Aston Martin)": "#00665E",
  "red (Alfa Romeo)": "#9B0000", "navy (Toro Rosso)": "#2B4562", "grey (Haas)": "#B6BABD", "green (Sauber)": "#52E252",
  "gold (Lotus)": "#FFB800", "blue (Benetton)": "#0057B8", "yellow (Jordan)": "#FFD800", "green (Jaguar)": "#004225",
};

// Names of real teams the working names must not equal (a light list, not legal clearance).
const REAL_NAMES = [
  "mercedes", "ferrari", "red bull", "mclaren", "renault", "alpine", "williams", "force india", "racing point", "aston martin",
  "alfa romeo", "sauber", "toro rosso", "alphatauri", "haas", "lotus", "benetton", "jordan", "jaguar", "brabham", "tyrrell",
  "minardi", "arrows", "ligier", "march", "brawn", "bar", "honda", "toyota", "bmw", "cadillac", "audi", "kick", "stake", "manor", "marussia", "caterham",
];

const COUNTRIES = new Set([
  "Asterra", "Bellarion", "Caldris", "Saharim", "Veyra", "Norvale", "Lysara", "Ardenne", "Veloria", "Sahari", "Caldria", "Nivara",
  "Aurelia", "Ordan", "Noctis", "Eldwyn", "Tavora", "Meridia", "Skeld", "Rovinia", "Pelagos", "Ilyon",
]);

function hexToRgb(hex: string): Vec {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255];
}
const lin = (c: number): number => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));

function lab(hex: string, v: Vision): Vec {
  const rgb = hexToRgb(hex).map(lin) as Vec;
  const m = MATRICES[v];
  const c = m.map((row) => clamp01(row[0] * rgb[0] + row[1] * rgb[1] + row[2] * rgb[2])) as Vec;
  const X = 0.4124564 * c[0] + 0.3575761 * c[1] + 0.1804375 * c[2];
  const Y = 0.2126729 * c[0] + 0.7151522 * c[1] + 0.072175 * c[2];
  const Z = 0.0193339 * c[0] + 0.119192 * c[1] + 0.9503041 * c[2];
  const f = (t: number): number => (t > 216 / 24389 ? Math.cbrt(t) : ((24389 / 27) * t + 16) / 116);
  const fx = f(X / 0.95047), fy = f(Y), fz = f(Z / 1.08883);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

const rad = (d: number): number => (d * Math.PI) / 180;

function deltaE2000(a: Vec, b: Vec): number {
  const [L1, a1, b1] = a, [L2, a2, b2] = b;
  const C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2), Cb = (C1 + C2) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cb ** 7 / (Cb ** 7 + 25 ** 7)));
  const a1p = (1 + G) * a1, a2p = (1 + G) * a2;
  const C1p = Math.hypot(a1p, b1), C2p = Math.hypot(a2p, b2);
  const h1p = C1p === 0 ? 0 : ((Math.atan2(b1, a1p) * 180) / Math.PI + 360) % 360;
  const h2p = C2p === 0 ? 0 : ((Math.atan2(b2, a2p) * 180) / Math.PI + 360) % 360;
  const dLp = L2 - L1, dCp = C2p - C1p;
  let dhp = 0;
  if (C1p * C2p !== 0) {
    const d = h2p - h1p;
    dhp = d > 180 ? d - 360 : d < -180 ? d + 360 : d;
  }
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(rad(dhp) / 2);
  const Lbp = (L1 + L2) / 2, Cbp = (C1p + C2p) / 2;
  let hbp: number;
  if (C1p * C2p === 0) hbp = h1p + h2p;
  else {
    const s = h1p + h2p;
    hbp = Math.abs(h1p - h2p) <= 180 ? s / 2 : s < 360 ? (s + 360) / 2 : (s - 360) / 2;
  }
  const T = 1 - 0.17 * Math.cos(rad(hbp - 30)) + 0.24 * Math.cos(rad(2 * hbp)) + 0.32 * Math.cos(rad(3 * hbp + 6)) - 0.2 * Math.cos(rad(4 * hbp - 63));
  const dth = 30 * Math.exp(-(((hbp - 275) / 25) ** 2));
  const Rc = 2 * Math.sqrt(Cbp ** 7 / (Cbp ** 7 + 25 ** 7));
  const Sl = 1 + (0.015 * (Lbp - 50) ** 2) / Math.sqrt(20 + (Lbp - 50) ** 2);
  const Sc = 1 + 0.045 * Cbp, Sh = 1 + 0.015 * Cbp * T;
  const Rt = -Math.sin(rad(2 * dth)) * Rc;
  return Math.sqrt((dLp / Sl) ** 2 + (dCp / Sc) ** 2 + (dHp / Sh) ** 2 + Rt * (dCp / Sc) * (dHp / Sh));
}

/** Distance of two hex colours: the minimum over normal vision and the three simulated deficiencies. */
function dist(a: string, b: string): number {
  return Math.min(...VISIONS.map((v) => deltaE2000(lab(a, v), lab(b, v))));
}
const distNormal = (a: string, b: string): number => deltaE2000(lab(a, "normal"), lab(b, "normal"));

const errors: string[] = [];
const warns: string[] = [];
const err = (m: string): void => { errors.push(m); };
const warn = (m: string): void => { warns.push(m); };
const fmt = (n: number): string => n.toFixed(1);
const HEX = /^#[0-9A-Fa-f]{6}$/;

const { teams, colourRules: R } = draft;
const set = teams.filter((t) => t.kind === "set");
const bench = teams.filter((t) => t.kind === "bench");
if (draft.schema !== "team-identities/1") err(`unexpected schema ${draft.schema}`);
if (set.length !== 10) err(`expected 10 set teams, found ${set.length}`);
if (bench.length !== 4) err(`expected 4 bench identities, found ${bench.length}`);

// Names, codes, slots, countries, text.
const seen = (label: string, values: string[]): void => {
  const dup = values.filter((v, i) => values.indexOf(v) !== i);
  if (dup.length > 0) err(`duplicate ${label}: ${[...new Set(dup)].join(", ")}`);
};
seen("ids", teams.map((t) => t.id));
seen("names", teams.map((t) => t.name.toLowerCase()));
seen("short names", teams.map((t) => t.short.toLowerCase()));
seen("TLAs", teams.map((t) => t.tla));
for (const kind of ["set", "bench"] as const) {
  const slots = teams.filter((t) => t.kind === kind).map((t) => t.slot).sort((x, y) => x - y);
  slots.forEach((s, i) => { if (s !== i + 1) err(`${kind} slots are not 1..n: ${slots.join(",")}`); });
}
for (const t of teams) {
  if (!/^[A-Z]{3}$/.test(t.tla)) err(`${t.id}: TLA ${t.tla} is not three capital letters`);
  if (!COUNTRIES.has(t.country)) err(`${t.id}: country ${t.country} is not one of the 22 circuit countries`);
  for (const real of REAL_NAMES) {
    if (t.name.toLowerCase().split(/\s+/).includes(real) || t.short.toLowerCase() === real) err(`${t.id}: name ${t.name} matches the real name list (${real})`);
  }
  if (t.history.length < 120) err(`${t.id}: history is too short`);
  if (t.layout.length < 40) err(`${t.id}: layout text is too short`);
  if (!["matte", "satin", "gloss"].includes(t.finish)) err(`${t.id}: finish ${t.finish} is not matte, satin or gloss`);
  for (const key of ["stance", "nose", "frontWing", "sidepods", "bargeboards", "engineCover", "rearWing", "details"]) {
    if (!t.carStyle[key] || t.carStyle[key].length < 8) err(`${t.id}: carStyle.${key} is missing`);
  }
  const years = t.milestones.map((m) => m.seasonsBefore);
  if (t.kind === "set" && t.milestones.length < 4) err(`${t.id}: set teams need at least four milestones`);
  for (const y of years) if (y > t.foundedSeasonsBefore) err(`${t.id}: a milestone is older than the founding`);
  for (const [k, v] of Object.entries(t.colours)) if (!HEX.test(v)) err(`${t.id}: colour ${k} ${v} is not a six digit hex`);
}
const perCountry = new Map<string, number>();
for (const t of teams) perCountry.set(t.country, (perCountry.get(t.country) ?? 0) + 1);
for (const [c, n] of perCountry) if (n > 2) warn(`${n} teams share the home country ${c}`);

// Colours.
const pairs: { a: Team; b: Team; d: number }[] = [];
for (let i = 0; i < teams.length; i++) {
  for (let j = i + 1; j < teams.length; j++) {
    const a = teams[i], b = teams[j];
    if (a && b) pairs.push({ a, b, d: dist(a.colours.base, b.colours.base) });
  }
}
pairs.sort((x, y) => x.d - y.d);
for (const p of pairs) if (p.d < R.baseToBaseMin) err(`base colours of ${p.a.short} and ${p.b.short} are too close (${fmt(p.d)} < ${R.baseToBaseMin})`);
const setOnly = pairs.filter((p) => p.a.kind === "set" && p.b.kind === "set");

for (const t of teams) {
  const c = t.colours;
  const checks: [string, number, number][] = [
    ["base-second", dist(c.base, c.second), R.baseToSecondMin],
    ["base-accent", dist(c.base, c.accent), R.baseToAccentMin],
    ["second-accent", dist(c.second, c.accent), R.secondToAccentMin],
  ];
  for (const [label, d, min] of checks) if (d < min) err(`${t.id} ${t.short}: ${label} ${fmt(d)} < ${min}`);
  const asphalt = distNormal(c.base, R.asphalt);
  if (asphalt < R.baseToAsphaltMin) err(`${t.id} ${t.short}: base is too close to asphalt (${fmt(asphalt)})`);
  for (const [rn, rc] of Object.entries(REAL)) {
    const d = distNormal(c.base, rc);
    if (d < R.baseToRealWarnBelow) warn(`${t.id} ${t.short}: base ${c.base} is close to ${rn} (${fmt(d)})`);
  }
}

// Report.
console.log(`${teams.length} identities (${set.length} set, ${bench.length} bench)`);
console.log("\nTower chip rule: base colour; if the base is dark (L* below 35) the second colour is added as a left edge.");
for (const t of teams) {
  const l = lab(t.colours.base, "normal")[0];
  const dark = l < 35 ? "dark: left edge " + t.colours.second : "plain chip";
  console.log(`  ${t.id.padEnd(3)} ${t.tla} ${t.name.padEnd(20)} ${t.colours.base} ${t.colours.second} ${t.colours.accent}  ${t.finish.padEnd(6)} L*${l.toFixed(0).padStart(3)} ${dark}`);
}
console.log("\nClosest base pairs (minimum over four vision types):");
for (const p of pairs.slice(0, 6)) console.log(`  ${fmt(p.d).padStart(5)}  ${p.a.short} / ${p.b.short}`);
console.log(`Closest pair among the ten set teams: ${setOnly[0] ? fmt(setOnly[0].d) : "n/a"}; among all fourteen: ${pairs[0] ? fmt(pairs[0].d) : "n/a"}`);
if (warns.length > 0) {
  console.log("\nWarnings (accepted for now; the pre-release check decides, doc 21 section 3):");
  for (const w of warns) console.log("  WARN  " + w);
}
if (errors.length > 0) {
  console.log("\nErrors:");
  for (const e of errors) console.log("  ERROR " + e);
  process.exit(1);
}
console.log("\n== team identities OK");
