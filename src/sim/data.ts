// Data schema for era bundles. Every number the sim uses lives in a data file as a constant with a unit, a source and a
// confidence tag, so we can always answer "where does this number come from, and how sure are we?".
// The validator rejects any bare value, and any constant without a source or confidence.
//
// Confidence tags (same as docs/06-physics-research.md):
//   V        verified in a primary source we read
//   V-D      read in the TUM dissertation (Heilmeier, 2022)
//   S        snippet or secondary source
//   K        general knowledge, not checked against a source
//   D        our own design value (a game parameter, to be tuned)
//   derived  computed by us from other constants

export const CONFIDENCE_TAGS = ["V", "V-D", "S", "K", "D", "derived"] as const;
export type Confidence = (typeof CONFIDENCE_TAGS)[number];

export interface Constant<T = unknown> {
  readonly value: T;
  /** SI or conventional unit written out ("kg", "m^2", "s/kg"). Use "1" for dimensionless and "table" for tables. */
  readonly unit: string;
  readonly source: string;
  readonly confidence: Confidence;
  readonly note?: string;
}

export interface EraMeta {
  readonly id: string;
  readonly name: string;
  readonly schemaVersion: number;
  /** Which real regulation years this era is inspired by. Everything in the game is fictional. */
  readonly inspiredBy: string;
  readonly description: string;
}

export interface ValidationIssue {
  readonly path: string;
  readonly message: string;
}

const CONSTANT_KEYS = new Set(["value", "unit", "source", "confidence", "note"]);
const META_KEYS: readonly (keyof EraMeta)[] = ["id", "name", "schemaVersion", "inspiredBy", "description"];

function isPlainObject(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}

function hasNonFinite(x: unknown): boolean {
  if (typeof x === "number") return !Number.isFinite(x);
  if (Array.isArray(x)) return x.some(hasNonFinite);
  if (isPlainObject(x)) return Object.values(x).some(hasNonFinite);
  return false;
}

function validateConstant(node: Record<string, unknown>, path: string, issues: ValidationIssue[]): void {
  for (const key of Object.keys(node)) {
    if (!CONSTANT_KEYS.has(key)) issues.push({ path, message: `unknown key "${key}" in a constant` });
  }
  if (node["value"] === null || node["value"] === undefined) {
    issues.push({ path, message: "value is missing" });
  } else if (hasNonFinite(node["value"])) {
    issues.push({ path, message: "value contains a number that is not finite" });
  }
  const unit = node["unit"];
  if (typeof unit !== "string" || unit.trim() === "") issues.push({ path, message: "unit is missing" });
  const source = node["source"];
  if (typeof source !== "string" || source.trim() === "") issues.push({ path, message: "source is missing" });
  const confidence = node["confidence"];
  if (typeof confidence !== "string" || !(CONFIDENCE_TAGS as readonly string[]).includes(confidence)) {
    issues.push({ path, message: `confidence must be one of ${CONFIDENCE_TAGS.join(", ")}` });
  }
  const note = node["note"];
  if (note !== undefined && typeof note !== "string") issues.push({ path, message: "note must be a string" });
}

function walk(node: unknown, path: string, issues: ValidationIssue[]): void {
  if (isPlainObject(node)) {
    if (Object.hasOwn(node, "value")) {
      validateConstant(node, path, issues);
      return;
    }
    for (const [key, child] of Object.entries(node)) walk(child, path === "" ? key : `${path}.${key}`, issues);
    return;
  }
  if (Array.isArray(node)) {
    issues.push({ path, message: "a bare list is not allowed here. Wrap it in a constant: { value: [...], unit, source, confidence }" });
    return;
  }
  issues.push({ path, message: "a bare value is not allowed. Wrap it in a constant: { value, unit, source, confidence }" });
}

/** Returns a list of problems. An empty list means the bundle is valid. */
export function validateEraBundle(bundle: unknown): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (!isPlainObject(bundle)) return [{ path: "", message: "the bundle must be an object" }];

  const meta = bundle["meta"];
  if (!isPlainObject(meta)) {
    issues.push({ path: "meta", message: "meta section is missing" });
  } else {
    for (const key of META_KEYS) {
      const v = meta[key];
      const ok = key === "schemaVersion" ? typeof v === "number" : typeof v === "string" && v.trim() !== "";
      if (!ok) issues.push({ path: `meta.${key}`, message: "missing or wrong type" });
    }
  }

  let sections = 0;
  for (const [key, child] of Object.entries(bundle)) {
    if (key === "meta") continue;
    sections++;
    walk(child, key, issues);
  }
  if (sections === 0) issues.push({ path: "", message: "the bundle has no data sections" });
  return issues;
}

export interface ConstantEntry {
  readonly path: string;
  readonly constant: Constant;
}

/** Every constant in the bundle with its dotted path. Assumes the bundle is valid. */
export function listConstants(bundle: unknown): ConstantEntry[] {
  const out: ConstantEntry[] = [];
  const visit = (node: unknown, path: string): void => {
    if (!isPlainObject(node)) return;
    if (Object.hasOwn(node, "value")) {
      out.push({ path, constant: node as unknown as Constant });
      return;
    }
    for (const [key, child] of Object.entries(node)) {
      if (path === "" && key === "meta") continue;
      visit(child, path === "" ? key : `${path}.${key}`);
    }
  };
  visit(bundle, "");
  return out;
}

export function getConstant(bundle: unknown, path: string): Constant {
  let node: unknown = bundle;
  for (const part of path.split(".")) {
    if (!isPlainObject(node) || !Object.hasOwn(node, part)) throw new Error(`no such data path: ${path}`);
    node = node[part];
  }
  if (!isPlainObject(node) || !Object.hasOwn(node, "value")) throw new Error(`not a constant: ${path}`);
  return node as unknown as Constant;
}

export function getValue<T = number>(bundle: unknown, path: string): T {
  return getConstant(bundle, path).value as T;
}
