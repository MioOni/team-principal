import { test } from "node:test";
import assert from "node:assert/strict";
import { EventLog, canonicalJson } from "./eventlog.ts";

test("append keeps order, numbers entries and copies the data", () => {
  const log = new EventLog();
  const data = { who: "crew", n: 1 };
  const a = log.append(0, "x", data);
  data.n = 99;
  log.append(0, "y");
  log.append(3, "x", { z: [1, 2] });
  assert.deepEqual(log.entries().map((e) => e.seq), [1, 2, 3]);
  assert.equal(a.data["n"], 1, "history does not change when the caller changes its object");
  assert.equal(log.ofKind("x").length, 2);
  assert.equal(log.since(1).length, 2);
  assert.throws(() => log.append(2, "late"), RangeError);
});

test("canonical JSON ignores key order and undefined", () => {
  assert.equal(canonicalJson({ b: 1, a: { d: [3, { y: 1, x: 2 }], c: undefined } }), canonicalJson({ a: { c: undefined, d: [3, { x: 2, y: 1 }] }, b: 1 }));
});

test("checksum is the same for the same entries and survives a save and load", () => {
  const make = (): EventLog => { const l = new EventLog(); l.append(0, "a", { k: 1, j: 2 }); l.append(1, "b", { j: 2, k: 1 }); return l; };
  assert.equal(make().checksum(), make().checksum());
  const loaded = EventLog.fromJSON(JSON.parse(JSON.stringify(make().toJSON())));
  assert.equal(loaded.checksum(), make().checksum());
  const other = make(); other.append(2, "c");
  assert.notEqual(other.checksum(), make().checksum());
  assert.throws(() => EventLog.fromJSON([{ seq: 2, day: 0, kind: "x", data: {} }]), RangeError);
});
