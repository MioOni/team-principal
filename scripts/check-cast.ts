// Checks the cast names draft in data/world/drafts/cast-names.json (doc 13 section 3.5).
// Run: node scripts/check-cast.ts        (prints a report, exits 1 on any error)
// It checks counts and links, that names are unique, that no family name echoes a real motorsport person, a well-known public figure,
// a real brand, or a fictional team, sponsor or circuit name, and that driver codes are unique and not real timing codes.
// The real-person list is written from general knowledge. It is a filter, not legal clearance (doc 13 section 3.5, "Risks").

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

interface Person {
  id: string; group: "f1" | "ladder" | "staff" | "steward" | "owner" | "principal";
  given: string; family: string; sex: "m" | "f"; country: string; tla?: string;
  team?: string | null; seat?: string; series?: string; slot?: number; roleKey?: string; panelSeat?: string; role: string;
}
interface Cast {
  schema: string; seed: string; teamOwner: Record<string, string>; teamPrincipal: Record<string, string>;
  counts: Record<string, number>; people: Person[];
}

const root = fileURLToPath(new URL("..", import.meta.url));
const read = <T>(...p: string[]): T => JSON.parse(readFileSync(join(root, ...p), "utf8")) as T;
const cast = read<Cast>("data", "world", "drafts", "cast-names.json");
const people = cast.people;
const real = read<{ surnames: string[]; realTimingCodes: string[]; particles: string[] }>("data", "world", "drafts", "real-person-blocklist.json");
const brands = read<{ words: string[] }>("data", "world", "drafts", "real-brand-blocklist.json").words;
const teams = read<{ teams: { id: string; name: string; kind: string }[] }>("data", "world", "drafts", "team-identities.json").teams;
const sponsors = read<{ sponsors: { stem: string }[] }>("data", "world", "drafts", "sponsors.json").sponsors;

const COUNTRIES = new Set([
  "Asterra", "Bellarion", "Caldris", "Saharim", "Veyra", "Norvale", "Lysara", "Ardenne", "Veloria", "Sahari", "Caldria", "Nivara",
  "Aurelia", "Ordan", "Noctis", "Eldwyn", "Tavora", "Meridia", "Skeld", "Rovinia", "Pelagos", "Ilyon",
]);
const SET_TEAMS = teams.filter((t) => t.kind === "set").map((t) => t.id);
const ROLE_KEYS = [
  "technical_director", "trackside_engineering_director", "sporting_director", "chief_strategist", "chief_engineer_trackside", "commercial_director",
  "communications_director", "finance_director", "chief_of_staff", "head_of_driver_development", "head_of_aerodynamics", "chief_designer",
  "head_of_simulation", "head_of_test_and_development", "factory_manager", "head_of_pu_integration", "race_engineer_a", "race_engineer_b",
  "performance_engineer_a", "performance_engineer_b", "pu_engineer_a", "pu_engineer_b", "number_one_mechanic_a", "number_one_mechanic_b",
  "chief_mechanic", "pit_crew_chief", "tyre_engineer", "trackside_aero_engineer", "press_officer_a", "press_officer_b",
];
const LADDER: Record<string, number> = { entry: 30, regional: 24, f3: 30, f2: 22, super: 20 };
const FAMILY_ALLOWED: Record<string, string> = { "o-t5": "Penhallow" }; // the founding family keeps its team name

const errors: string[] = [];
const err = (m: string): void => { errors.push(m); };

const norm = (s: string): string => {
  let t = s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  if (t.startsWith("mac") && t.length > 5) t = "mc" + t.slice(3);
  return t;
};
const core = (family: string): string => {
  const parts = family.replace(/'/g, " ").split(/\s+/);
  while (parts.length > 1 && real.particles.includes((parts[0] ?? "").toLowerCase())) parts.shift();
  return norm(parts.join(""));
};
const edit1 = (a: string, b: string): boolean => {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length === b.length) {
    const d: number[] = [];
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d.push(i);
    if (d.length === 1) return true;
    const [i, j] = d;
    return i !== undefined && j !== undefined && d.length === 2 && j === i + 1 && a[i] === b[j] && a[j] === b[i];
  }
  const [s, l] = a.length < b.length ? [a, b] : [b, a];
  for (let i = 0; i < l.length; i++) if (s.slice(0, i) + l[i] + s.slice(i) === l) return true;
  return false;
};

if (cast.schema !== "cast-names/1") err(`unexpected schema ${cast.schema}`);

// Counts and shape.
const group = (g: string): Person[] => people.filter((p) => p.group === g);
const expect = (label: string, got: number, want: number): void => { if (got !== want) err(`${label}: expected ${want}, found ${got}`); };
expect("Formula One drivers", group("f1").length, 22);
expect("race drivers", group("f1").filter((p) => p.seat === "A" || p.seat === "B").length, 20);
expect("reserve drivers", group("f1").filter((p) => p.seat === "reserve").length, 2);
expect("ladder drivers", group("ladder").length, 126);
for (const [s, n] of Object.entries(LADDER)) expect(`ladder series ${s}`, group("ladder").filter((p) => p.series === s).length, n);
expect("staff", group("staff").length, 300);
expect("stewards", group("steward").length, 16);
for (const [seat, n] of [["chair", 5], ["member", 7], ["driver", 4]] as const) expect(`stewards (${seat})`, group("steward").filter((p) => p.panelSeat === seat).length, n);
expect("owners", group("owner").length, 9);
expect("principals", group("principal").length, 8);
expect("people", people.length, 481);

for (const t of SET_TEAMS) {
  const staff = group("staff").filter((p) => p.team === t);
  expect(`${t} staff`, staff.length, 30);
  for (const k of ROLE_KEYS) if (!staff.some((p) => p.roleKey === k)) err(`${t} has no ${k}`);
  for (const seat of ["A", "B"]) if (!group("f1").some((p) => p.team === t && p.seat === seat)) err(`${t} has no driver in seat ${seat}`);
  const owner = cast.teamOwner[t];
  const principal = cast.teamPrincipal[t];
  if (!people.some((p) => p.id === owner && p.group === "owner")) err(`${t} owner ${owner} is not an owner record`);
  if (!people.some((p) => p.id === principal)) err(`${t} principal ${principal} does not exist`);
}

// Names.
const dupe = (label: string, values: string[]): void => {
  const seen = new Set<string>();
  for (const v of values) { if (seen.has(v)) err(`duplicate ${label}: ${v}`); seen.add(v); }
};
dupe("id", people.map((p) => p.id));
dupe("full name", people.map((p) => norm(p.given + p.family)));
dupe("family name", people.map((p) => core(p.family)));
dupe("driver code", people.filter((p) => p.tla).map((p) => p.tla as string));

const realCodes = new Set(real.realTimingCodes);
const brandSet = new Set(brands.map(norm));
const fictional = new Set<string>();
for (const t of teams) for (const w of t.name.split(/[^A-Za-z]+/)) if (w.length >= 4) fictional.add(norm(w));
for (const s of sponsors) fictional.add(norm(s.stem));
for (const w of ["veyronis", "monteluce", "azure", "kharif", "altavento", "silverpine", "federation"]) fictional.add(w);

const NAME = /^[A-Za-z]+( [A-Za-z]+)?$/;
for (const p of people) {
  const where = `${p.id} ${p.given} ${p.family}`;
  if (!COUNTRIES.has(p.country)) err(`${where}: country ${p.country} is not one of the 22`);
  if (p.sex !== "m" && p.sex !== "f") err(`${where}: sex must be m or f`);
  if (!NAME.test(p.given) || !NAME.test(p.family)) err(`${where}: names are letters only (ASCII), with at most one particle`);
  const c = core(p.family);
  if (c.length < 3 || c.length > 14) err(`${where}: family name length`);
  if (/[^aeiouy]{5}/.test(c)) err(`${where}: five consonants in a row`);
  if (p.group === "f1" || p.group === "ladder") {
    if (!p.tla || !/^[A-Z]{3}$/.test(p.tla)) err(`${where}: driver code must be three capitals`);
    else if (realCodes.has(p.tla)) err(`${where}: driver code ${p.tla} is a real timing code`);
  } else if (p.tla) err(`${where}: only drivers carry a code`);
  if (FAMILY_ALLOWED[p.id] === p.family) continue;
  for (const w of real.surnames) {
    if (c === w || (w.length >= 5 && c.length >= 5 && edit1(c, w))) { err(`${where}: family name echoes the real surname "${w}"`); break; }
  }
  if (brandSet.has(c)) err(`${where}: family name is a real brand word`);
  if (fictional.has(c)) err(`${where}: family name equals a team, sponsor or circuit name`);
}

// Report.
const perCountry = new Map<string, number>();
for (const p of people) perCountry.set(p.country, (perCountry.get(p.country) ?? 0) + 1);
const counts = Object.entries(cast.counts).map(([k, v]) => `${k} ${v}`).join(", ");
const women = (g: string): number => group(g).filter((p) => p.sex === "f").length;
console.log(`${people.length} people (${counts})`);
console.log(`Women: Formula One ${women("f1")}, ladder ${women("ladder")}, staff ${women("staff")}, stewards ${women("steward")}, owners ${women("owner")}, principals ${women("principal")}`);
const sorted = [...perCountry.entries()].sort((a, b) => b[1] - a[1]);
const most = sorted[0] ?? ["none", 0];
const fewest = sorted[sorted.length - 1] ?? ["none", 0];
console.log(`Per country: most ${most[0]} ${most[1]}, fewest ${fewest[0]} ${fewest[1]}; ${COUNTRIES.size - perCountry.size} countries without anyone`);
const noF1 = [...COUNTRIES].filter((c) => !group("f1").some((p) => p.country === c));
console.log(`Countries with no Formula One driver: ${noF1.length === 0 ? "none" : noF1.join(", ")}`);
console.log(`Blocklist: ${real.surnames.length} real surnames, ${real.realTimingCodes.length} real timing codes, ${brands.length} brand words`);
if (errors.length > 0) {
  console.log("\nErrors:");
  for (const e of errors) console.log("  ERROR " + e);
  process.exit(1);
}
console.log("\n== cast names OK");
