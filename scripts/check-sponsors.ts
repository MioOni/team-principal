// Checks the sponsor roster draft in data/world/drafts/sponsors.json and the livery kit files in assets/livery-kits/.
// Run: node scripts/check-sponsors.ts        (prints a report, exits 1 on any error)
// The roster is invented. The checks keep it inside doc 15's rules (spots, exclusive segments, no tobacco, betting or alcohol)
// and keep names away from a list of real brands. That list is a filter, not legal clearance (doc 15 section 13).

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

interface Recipe { layout: string; emblem: string | null; font: string; case: string; suffix: boolean; tracking: number }
interface Sponsor {
  id: string; name: string; stem: string; suffix: string; category: string; segment: string; country: string; size: "L" | "M" | "S"; logo: Recipe;
}
interface Deal { spot: string; sponsor: string; size: "L" | "M" | "S" }
interface Roster {
  rules: { spots: Record<"L" | "M" | "S", string[]>; smallOrder: string[]; reach: Record<string, number>; bannedPrefixes: string[]; bannedWords: string[]; categories: string[] };
  segments: Record<string, { category: string; label: string; suffixes: string[]; primaryEligible: boolean }>;
  sponsors: Sponsor[];
  deals: Record<string, { deals: Deal[]; unsold: string[] }>;
}
interface Team { id: string; kind: "set" | "bench"; tla: string; name: string; country: string; colours: { base: string } }

const root = fileURLToPath(new URL("..", import.meta.url));
const read = <T>(...p: string[]): T => JSON.parse(readFileSync(join(root, ...p), "utf8")) as T;
const roster = read<Roster>("data", "world", "drafts", "sponsors.json");
const teams = read<{ teams: Team[] }>("data", "world", "drafts", "team-identities.json").teams;
const blocklist = read<{ words: string[] }>("data", "world", "drafts", "real-brand-blocklist.json").words;

const COUNTRIES = new Set([
  "Asterra", "Bellarion", "Caldris", "Saharim", "Veyra", "Norvale", "Lysara", "Ardenne", "Veloria", "Sahari", "Caldria", "Nivara",
  "Aurelia", "Ordan", "Noctis", "Eldwyn", "Tavora", "Meridia", "Skeld", "Rovinia", "Pelagos", "Ilyon",
]);
const LAYOUTS = new Set(["inline", "stacked", "wordmark", "boxed", "rule"]);
const FONTS = new Set([
  "anton", "archivo-black", "poppins-light", "poppins-medium", "poppins-bold", "inter-light", "inter-semibold", "inter-black",
  "montserrat-medium", "montserrat-semibold", "montserrat-xbold", "montserrat-xbold-it", "bitter-bold", "cardo-bold", "crimson-bold",
  "gelasio-bold", "dmsans-bold", "fira-semibold", "fira-xbold",
]);
const EMBLEMS = new Set([
  "ring", "bars", "chevrons", "tri", "hex", "wave", "leaf", "bolt", "spark", "grid", "orbit", "arrow", "drop", "arcs", "stripes", "shield",
  "cross", "sun", "mountain", "play", "roof",
]);

const errors: string[] = [];
const err = (m: string): void => { errors.push(m); };

function lev(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      const sub = (prev[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1);
      cur.push(Math.min((prev[j] ?? 0) + 1, (cur[j - 1] ?? 0) + 1, sub));
    }
    prev = cur;
  }
  return prev[b.length] ?? 0;
}

function closeTo(stem: string): string | null {
  const s = stem.toLowerCase();
  for (const r of blocklist) {
    if (r.length < 3) continue;
    if (s === r) return r;
    if (r.length >= 5 && (s.includes(r) || (s.length >= 5 && r.includes(s)))) return r;
    if (s.length >= 5 && r.length >= 5 && lev(s, r) <= (Math.min(s.length, r.length) < 8 ? 1 : 2)) return r;
    if (s.length >= 6 && r.length >= 6 && s.slice(0, 6) === r.slice(0, 6)) return r;
  }
  return null;
}

function lum(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * (c[0] ?? 0) + 0.7152 * (c[1] ?? 0) + 0.0722 * (c[2] ?? 0);
}
function contrast(a: string, b: string): number {
  const la = lum(a), lb = lum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// The sponsors themselves.
const byId = new Map<string, Sponsor>();
for (const s of roster.sponsors) {
  if (byId.has(s.id)) err(`duplicate sponsor id ${s.id}`);
  byId.set(s.id, s);
}
for (const [label, vals] of [["names", roster.sponsors.map((s) => s.name.toLowerCase())], ["stems", roster.sponsors.map((s) => s.stem.toLowerCase())]] as const) {
  const dup = vals.filter((v, i) => vals.indexOf(v) !== i);
  if (dup.length > 0) err(`duplicate ${label}: ${[...new Set(dup)].join(", ")}`);
}
const cats = new Set(roster.rules.categories);
if (cats.size !== 22) err(`expected 22 categories (doc 15), found ${cats.size}`);
for (const s of roster.sponsors) {
  const seg = roster.segments[s.segment];
  if (!seg) { err(`${s.id}: unknown segment ${s.segment}`); continue; }
  if (seg.category !== s.category) err(`${s.id}: category ${s.category} does not match segment ${s.segment}`);
  if (!cats.has(s.category)) err(`${s.id}: category ${s.category} is not one of the 22`);
  if (!seg.suffixes.includes(s.suffix)) err(`${s.id}: suffix ${s.suffix} is not allowed for ${s.segment}`);
  if (!COUNTRIES.has(s.country)) err(`${s.id}: country ${s.country} is not one of the 22 circuit countries`);
  if (s.name !== `${s.stem} ${s.suffix}`) err(`${s.id}: name ${s.name} is not stem plus suffix`);
  if (!/^[A-Z][a-z]{3,11}$/.test(s.stem)) err(`${s.id}: stem ${s.stem} is not a single capitalised word of 4 to 12 letters`);
  const toks = `${s.name} ${s.segment} ${s.category}`.toLowerCase().match(/[a-z]+/g) ?? [];
  for (const t of toks) {
    const hit = roster.rules.bannedPrefixes.some((p) => t.startsWith(p)) || roster.rules.bannedWords.includes(t);
    if (hit) err(`${s.id}: ${s.name} contains the banned word "${t}" (no tobacco, betting or alcohol)`);
  }
  const close = closeTo(s.stem);
  if (close) err(`${s.id}: ${s.stem} is too close to the real name "${close}"`);
  const r = s.logo;
  if (!LAYOUTS.has(r.layout)) err(`${s.id}: bad logo layout ${r.layout}`);
  if (!FONTS.has(r.font)) err(`${s.id}: bad logo font ${r.font}`);
  if ((r.layout === "inline" || r.layout === "stacked") !== (r.emblem !== null)) err(`${s.id}: emblem and layout disagree (${r.layout}, ${String(r.emblem)})`);
  if (r.emblem !== null && !EMBLEMS.has(r.emblem)) err(`${s.id}: bad emblem ${r.emblem}`);
}
// Near-duplicates inside the pool.
const stems = roster.sponsors.map((s) => s.stem.toLowerCase());
for (let i = 0; i < stems.length; i++) for (let j = i + 1; j < stems.length; j++) {
  if (lev(stems[i] ?? "", stems[j] ?? "") <= 1) err(`stems ${stems[i]} and ${stems[j]} are almost the same`);
}

// The deals.
const allSpots = new Set<string>([...roster.rules.spots.L, ...roster.rules.spots.M, ...roster.rules.spots.S]);
if (roster.rules.spots.L.length !== 3 || roster.rules.spots.M.length !== 7 || roster.rules.spots.S.length !== 13) err("spot counts must be 3, 7 and 13 (doc 15 section 5.2)");
if (allSpots.size !== 23) err(`expected 23 distinct spots, found ${allSpots.size}`);
const usedSponsors = new Set<string>();
let minContrast = 99;
for (const t of teams) {
  const dl = roster.deals[t.id];
  if (!dl) { err(`${t.id}: no deals`); continue; }
  const bySize = (z: "L" | "M" | "S"): Deal[] => dl.deals.filter((d) => d.size === z);
  if (bySize("L").length !== 3) err(`${t.id}: needs 3 large deals, has ${bySize("L").length}`);
  if (bySize("M").length !== 7) err(`${t.id}: needs 7 medium deals, has ${bySize("M").length}`);
  const reach = roster.rules.reach[t.id] ?? 0;
  const wantSmall = t.kind === "bench" ? 0 : Math.round(13 * Math.min(1, Math.max(0.15, reach / 0.5)));
  if (bySize("S").length !== wantSmall) err(`${t.id}: small deals ${bySize("S").length}, the reach rule gives ${wantSmall}`);
  const spots = dl.deals.map((d) => d.spot);
  if (new Set(spots).size !== spots.length) err(`${t.id}: a spot is used twice`);
  const segs: string[] = [];
  for (const d of dl.deals) {
    const s = byId.get(d.sponsor);
    if (!s) { err(`${t.id}: unknown sponsor ${d.sponsor}`); continue; }
    if (usedSponsors.has(s.id)) err(`${s.id} appears on two cars`);
    usedSponsors.add(s.id);
    if (s.size !== d.size) err(`${s.id}: size ${s.size} does not match the ${d.size} spot ${d.spot}`);
    if (!roster.rules.spots[d.size].includes(d.spot)) err(`${t.id}: ${d.spot} is not a ${d.size} spot`);
    if (d.size === "L" && !roster.segments[s.segment]?.primaryEligible) err(`${t.id}: ${s.name} is not a primary-eligible segment`);
    segs.push(s.segment);
  }
  if (new Set(segs).size !== segs.length) err(`${t.id}: two sponsors share a segment (one per segment per car, doc 15)`);
  const unsold = roster.rules.smallOrder.filter((sp) => !spots.includes(sp));
  if (t.kind === "set" && JSON.stringify(unsold) !== JSON.stringify(dl.unsold)) err(`${t.id}: the unsold list is out of date`);
  // One-colour logos must read on the car's base colour: white or near-black, whichever is stronger.
  const best = Math.max(contrast(t.colours.base, "#FFFFFF"), contrast(t.colours.base, "#14171C"));
  minContrast = Math.min(minContrast, best);
  if (best < 4.5) err(`${t.id}: best logo colour only reaches contrast ${best.toFixed(1)} on ${t.colours.base}`);
  // Kit files exist and match the data.
  const dir = join(root, "assets", "livery-kits", t.tla);
  for (const f of ["logo.svg", "emblem.svg"]) if (!existsSync(join(dir, f))) err(`${t.tla}: missing ${f} (run scripts/brand-kit/build.py)`);
  const n = existsSync(join(dir, "sponsors")) ? readdirSync(join(dir, "sponsors")).filter((f) => f.endsWith(".svg")).length : 0;
  if (n !== dl.deals.length) err(`${t.tla}: ${n} sponsor logo files for ${dl.deals.length} deals (run scripts/brand-kit/build.py)`);
}
if (usedSponsors.size !== roster.sponsors.length) err(`${roster.sponsors.length - usedSponsors.size} sponsors are on no car`);

const small = teams.reduce((n, t) => n + (roster.deals[t.id]?.deals.filter((d) => d.size === "S").length ?? 0), 0);
console.log(`${roster.sponsors.length} sponsors on ${teams.length} cars (${small} small spots filled), ${Object.keys(roster.segments).length} segments, ${cats.size} categories`);
console.log(`Worst one-colour logo contrast on a base colour: ${minContrast.toFixed(1)}:1 (limit 4.5:1)`);
if (errors.length > 0) {
  console.log("\nErrors:");
  for (const e of errors) console.log("  ERROR " + e);
  process.exit(1);
}
console.log("\n== sponsors OK");
