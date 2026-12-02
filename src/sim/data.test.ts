import { test } from "node:test";
import assert from "node:assert/strict";
import { getConstant, getValue, listConstants, validateEraBundle } from "./data.ts";

const meta = { id: "t", name: "Test", schemaVersion: 1, inspiredBy: "none", description: "test bundle" };
const good = () => ({
  meta,
  car: { mass: { value: 733, unit: "kg", source: "test", confidence: "V-D" } },
  table: { value: [{ a: 1 }], unit: "table", source: "test", confidence: "D", note: "ok" },
});
const messages = (bundle: unknown): string[] => validateEraBundle(bundle).map((i) => `${i.path}: ${i.message}`);

test("a good bundle has no issues", () => {
  assert.deepEqual(validateEraBundle(good()), []);
});

test("a constant without a source is rejected", () => {
  const b = good();
  (b.car.mass as Record<string, unknown>)["source"] = "";
  assert.ok(messages(b).some((m) => m.startsWith("car.mass") && m.includes("source")));
});

test("a constant without a unit is rejected", () => {
  const b = good();
  delete (b.car.mass as Record<string, unknown>)["unit"];
  assert.ok(messages(b).some((m) => m.startsWith("car.mass") && m.includes("unit")));
});

test("a constant with an unknown or missing confidence tag is rejected", () => {
  const b = good();
  (b.car.mass as Record<string, unknown>)["confidence"] = "pretty-sure";
  assert.ok(messages(b).some((m) => m.includes("confidence")));
  delete (b.car.mass as Record<string, unknown>)["confidence"];
  assert.ok(messages(b).some((m) => m.includes("confidence")));
});

test("bare numbers and bare lists are rejected", () => {
  const withBareNumber = { ...good(), car: { mass: 733 } };
  assert.ok(messages(withBareNumber).some((m) => m.startsWith("car.mass") && m.includes("bare value")));
  const withBareList = { ...good(), car: { wheels: [1, 2, 3, 4] } };
  assert.ok(messages(withBareList).some((m) => m.startsWith("car.wheels") && m.includes("bare list")));
});

test("unknown keys inside a constant are rejected (catches typos like 'sorce')", () => {
  const b = good();
  (b.car.mass as Record<string, unknown>)["sorce"] = "typo";
  assert.ok(messages(b).some((m) => m.includes('unknown key "sorce"')));
});

test("a missing value or a non-finite number is rejected", () => {
  const b = good();
  (b.car.mass as Record<string, unknown>)["value"] = null;
  assert.ok(messages(b).some((m) => m.includes("value is missing")));
  (b.car.mass as Record<string, unknown>)["value"] = [1, Infinity];
  assert.ok(messages(b).some((m) => m.includes("not finite")));
});

test("meta must be complete and there must be data sections", () => {
  assert.ok(messages({ car: good().car }).some((m) => m.startsWith("meta")));
  assert.ok(messages({ meta: { ...meta, name: "" }, car: good().car }).some((m) => m.startsWith("meta.name")));
  assert.ok(messages({ meta }).some((m) => m.includes("no data sections")));
  assert.ok(messages("nope").length > 0);
});

test("lookups by dotted path, and a list of every constant", () => {
  const b = good();
  assert.equal(getValue(b, "car.mass"), 733);
  assert.equal(getConstant(b, "car.mass").unit, "kg");
  assert.throws(() => getValue(b, "car.nothing"));
  assert.throws(() => getValue(b, "car"));
  assert.deepEqual(listConstants(b).map((e) => e.path).sort(), ["car.mass", "table"]);
});
