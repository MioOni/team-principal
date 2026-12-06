import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Rng } from "../sim/rng.ts";
import { Calendar, CELLS_PER_WEEK, dayOfSlot, loadCalendarRules, slotOf, weekOfSlot, type CalendarRules, type PersonInfo, type WeekKind } from "./calendar.ts";

const bundle: unknown = JSON.parse(readFileSync(fileURLToPath(new URL("../../data/world/pit-crew-and-calendar.json", import.meta.url)), "utf8"));
const RULES: CalendarRules = loadCalendarRules(bundle);

const PEOPLE: PersonInfo[] = [
  { id: "aero-head", kind: "staff", travels: false },
  { id: "crew-chief", kind: "staff", travels: true },
  { id: "strategist", kind: "staff", travels: true },
  { id: "driver-1", kind: "driver", travels: true },
  { id: "driver-2", kind: "driver", travels: true },
  { id: "dept-crew", kind: "department", travels: false },
  { id: "sponsor", kind: "external", travels: false },
];
// weeks: 0 factory, 1 race, 2 factory, 3 offseason
const KINDS: WeekKind[] = ["factory", "race", "factory", "offseason"];
const make = (): Calendar => new Calendar(RULES, KINDS, PEOPLE);
const S = (week: number, day: number, half: 0 | 1 = 0): number => slotOf(week, day, half);

test("slot arithmetic and the week templates from data", () => {
  assert.equal(S(1, 2, 1), 14 + 5);
  assert.equal(dayOfSlot(S(1, 2, 1)), 9);
  assert.equal(weekOfSlot(S(2, 0)), 2);
  const c = make();
  assert.equal(c.capacity(0), 10, "factory week: about 10 slots");
  assert.equal(c.capacity(1), 11, "race week: 3 factory slots plus 8 track cells");
  assert.equal(c.capacity(3), 12, "off-season: 12 slots");
  assert.equal(c.capacity(9), 0, "beyond the season: none");
  assert.equal(c.location(S(1, 0)), "factory");
  assert.equal(c.location(S(1, 3)), "circuit");
  assert.equal(c.location(S(1, 1, 1)), undefined, "Tuesday afternoon is travel");
  assert.equal(c.cell(S(0, 5)), "off", "Saturday of a factory week");
});

test("booking: topics, unknown ids, cells you cannot use, and the place a meeting is held", () => {
  const c = make();
  assert.deepEqual(c.book({ slot: S(0, 0), type: "nope", with: ["aero-head"], topics: ["t"] }), { ok: false, error: "unknown-type" });
  assert.deepEqual(c.book({ slot: S(0, 0), type: "weekly-review", with: ["ghost"], topics: ["t"] }), { ok: false, error: "unknown-person" });
  assert.deepEqual(c.book({ slot: S(0, 0), type: "weekly-review", with: ["aero-head"], topics: [] }), { ok: false, error: "topics" });
  assert.deepEqual(c.book({ slot: S(0, 0), type: "weekly-review", with: ["aero-head"], topics: ["a", "b", "c", "d"] }), { ok: false, error: "topics" });
  assert.deepEqual(c.book({ slot: S(0, 5), type: "weekly-review", with: ["aero-head"], topics: ["t"] }), { ok: false, error: "cell-not-bookable" });
  assert.deepEqual(c.book({ slot: S(1, 4), type: "weekly-review", with: ["crew-chief"], topics: ["t"] }), { ok: false, error: "wrong-place" }, "a factory meeting cannot be held at the circuit");
  assert.deepEqual(c.book({ slot: S(0, 1), type: "session-debrief", with: ["driver-1"], topics: ["t"] }), { ok: false, error: "wrong-place" }, "a debrief is held at the track");
  const ok = c.book({ slot: S(0, 0), type: "weekly-review", with: ["aero-head"], topics: ["development"] });
  assert.ok(ok.ok);
  assert.deepEqual(c.book({ slot: S(0, 0), type: "check-in", with: ["crew-chief"], topics: ["fatigue"] }), { ok: false, error: "slot-taken" }, "you are in one place at a time");
  assert.equal(c.slotsLeft(0), 9);
});

test("a person cannot be in two meetings, and a deep review takes two cells on the same day", () => {
  const c = make();
  assert.ok(c.book({ slot: S(0, 0), type: "check-in", with: ["crew-chief"], topics: ["fatigue"] }).ok);
  assert.deepEqual(c.book({ slot: S(0, 0), type: "check-in", with: ["crew-chief"], topics: ["x"] }).ok, false);
  const deep = c.book({ slot: S(0, 1), type: "technical-review", with: ["aero-head"], topics: ["upgrade"], deep: true });
  assert.ok(deep.ok && deep.value.length === 2);
  assert.equal(c.slotsLeft(0), 10 - 1 - 2);
  assert.deepEqual(c.book({ slot: S(0, 4, 1), type: "technical-review", with: ["aero-head"], topics: ["x"], deep: true }), { ok: false, error: "cell-not-bookable" }, "the second cell would fall on Saturday");
});

test("location: people who stay at the factory can only be called from the circuit, at half effect; externals come to you", () => {
  const c = make();
  assert.deepEqual(c.availability("aero-head", S(1, 4)), { status: "call" });
  assert.deepEqual(c.availability("crew-chief", S(1, 4)), { status: "free" });
  assert.deepEqual(c.availability("sponsor", S(1, 4)), { status: "free" });
  assert.deepEqual(c.availability("crew-chief", S(1, 0)), { status: "free" }, "before the trip everyone is at the factory");
  assert.deepEqual(c.availability("aero-head", S(1, 1, 1)), { status: "busy", reason: "player-unavailable" });
  assert.deepEqual(c.book({ slot: S(1, 4), type: "post-mortem", with: ["aero-head"], topics: ["upgrade"] }), { ok: false, error: "needs-call" });
  const call = c.book({ slot: S(1, 4), type: "post-mortem", with: ["aero-head"], topics: ["upgrade"], allowCall: true });
  assert.ok(call.ok && call.value.mode === "call");
  assert.equal(RULES.callEffect, 0.5);
});

test("away and locked events block cells", () => {
  const c = make();
  c.setAway("aero-head", S(0, 2), 2);
  assert.deepEqual(c.availability("aero-head", S(0, 2, 1)), { status: "busy", reason: "away" });
  assert.equal(c.book({ slot: S(0, 2), type: "check-in", with: ["aero-head"], topics: ["x"] }).ok, false);
  c.addLocked({ kind: "board", startSlot: S(0, 3), length: 2, stops: true });
  assert.deepEqual(c.book({ slot: S(0, 3), type: "check-in", with: ["crew-chief"], topics: ["x"] }), { ok: false, error: "slot-taken" });
  assert.deepEqual(c.availability("crew-chief", S(0, 3)), { status: "busy", reason: "locked" });
  assert.equal(c.slotsLeft(0), 8);
});

test("cancel and reschedule: trust costs are small, double for a driver, half with notice; a failed move keeps the old booking", () => {
  const c = make();
  const b = c.book({ slot: S(0, 4), type: "driver-one-to-one", with: ["driver-1"], topics: ["confidence"] });
  assert.ok(b.ok);
  const late = c.reschedule(b.value.id, S(2, 0), 4 * 2 / 2 + 1); // day 5, booking on day 4 is past "notice"
  assert.ok(late.ok);
  assert.equal(late.value.trust[0]!.change, -2, "driver factor 2, no notice");
  const b2 = c.book({ slot: S(0, 3), type: "staff-one-to-one", with: ["aero-head"], topics: ["workload"] });
  assert.ok(b2.ok);
  const early = c.cancel(b2.value.id, 0);
  assert.ok(early.ok);
  assert.equal(early.value.trust[0]!.change, -0.5, "notice of at least two days halves the cost");
  const b3 = c.book({ slot: S(0, 2), type: "staff-one-to-one", with: ["aero-head"], topics: ["workload"] });
  assert.ok(b3.ok);
  const failed = c.reschedule(b3.value.id, S(0, 5), 0);
  assert.equal(failed.ok, false);
  assert.equal(c.get(b3.value.id)!.status, "booked", "rollback");
});

test("requests: accept, move, decline and delegate; ignoring escalates by urgency", () => {
  const c = make();
  const r1 = c.request({ from: "aero-head", type: "staff-one-to-one", topics: ["workload"], urgency: "high", proposedSlot: S(0, 2) }, 0);
  const r2 = c.request({ from: "crew-chief", type: "check-in", topics: ["fatigue"], proposedSlot: S(0, 2) }, 0);
  const r3 = c.request({ from: "strategist", type: "check-in", urgency: "low" }, 0);
  const r4 = c.request({ from: "driver-2", type: "driver-one-to-one", topics: ["status"] }, 0);
  const a = c.respond(r1.id, { kind: "accept" }, 0);
  assert.ok(a.ok && a.value.request.status === "accepted" && a.value.request.bookingId !== undefined);
  const clash = c.respond(r2.id, { kind: "accept" }, 0);
  assert.deepEqual(clash, { ok: false, error: "slot-taken" });
  const m = c.respond(r2.id, { kind: "move", slot: S(0, 3) }, 0);
  assert.ok(m.ok && m.value.request.status === "moved");
  const d = c.respond(r3.id, { kind: "decline", withReason: false }, 0);
  assert.ok(d.ok && d.value.trust[0]!.change === -1);
  const d2 = c.respond(r4.id, { kind: "delegate", to: "sporting-director" }, 0);
  assert.ok(d2.ok && d2.value.request.status === "delegated");
  const r5 = c.request({ from: "aero-head", type: "check-in", urgency: "high" }, 0);
  const r6 = c.request({ from: "aero-head", type: "check-in", urgency: "normal" }, 0);
  const days: string[] = [];
  for (let day = 0; day <= 5; day++) for (const e of c.advanceDay()) if (e.kind === "request-escalated") days.push(`${e.day}:${e.requestId === r5.id ? "high" : e.requestId === r6.id ? "normal" : "?"}`);
  assert.deepEqual(days, ["2:high", "4:normal"]);
  assert.equal(c.requests().find((r) => r.id === r5.id)!.status, "escalated");
});

test("recurring items book themselves into free cells and skip weeks that do not fit", () => {
  const c = make();
  c.addRecurring({ type: "weekly-review", with: ["dept-crew"], everyWeeks: 1, firstWeek: 0, dayInWeek: 0, half: 0 });
  assert.equal(c.fillRecurring(0).length, 1);
  assert.equal(c.fillRecurring(1).length, 1, "Monday morning of the race week is still a factory cell");
  c.addLocked({ kind: "test", startSlot: S(2, 0), length: 1, stops: false });
  assert.equal(c.fillRecurring(2).length, 0, "the cell is locked");
});

test("time: due, missed and locked starts; fast forward stops at the right day and ignores delegated meetings", () => {
  const c = make();
  const b = c.book({ slot: S(0, 2), type: "weekly-review", with: ["dept-crew"], topics: ["status"] });
  assert.ok(b.ok);
  c.addLocked({ kind: "race-weekend", startSlot: S(1, 3), length: 8, stops: true });
  assert.deepEqual(c.nextStop(0, 20), { day: 2, reason: "meeting:weekly-review" });
  c.delegate(b.value.id, "deputy");
  assert.deepEqual(c.nextStop(0, 20), { day: 10, reason: "locked:race-weekend" });
  const events = [];
  for (let d = 0; d < 4; d++) events.push(...c.advanceDay());
  assert.ok(events.some((e) => e.kind === "meeting-due" && e.bookingId === b.value.id));
  assert.ok(events.some((e) => e.kind === "meeting-missed" && e.bookingId === b.value.id), "not marked done by the next day");
  assert.equal(c.get(b.value.id)!.status, "missed");
  assert.deepEqual(c.book({ slot: S(0, 0), type: "weekly-review", with: ["dept-crew"], topics: ["x"] }), { ok: false, error: "in-the-past" });
});

test("alerts and the department layer", () => {
  const c = make();
  c.addWorkBlock({ dept: "pit-crew", kind: "crew-session", startDay: 2, days: 1, payload: { kind: "rig", intensity: "standard" } });
  c.addWorkBlock({ dept: "aero", kind: "tunnel", startDay: 0, days: 5 });
  assert.equal(c.workBlocksOn(2, "pit-crew").length, 1);
  assert.equal(c.workBlocksOn(3, "pit-crew").length, 0);
  assert.equal(c.workBlocksOn(3).length, 1);
  c.addAlert(4, "crew-tired");
  assert.deepEqual(c.nextStop(0, 10), { day: 4, reason: "alert:crew-tired" });
});

test("invariants hold over random sequences: no double-booked person, nothing on a locked or unusable cell, same seed same result", () => {
  const run = (seed: string): string => {
    const rng = Rng.fromSeed(seed);
    const c = make();
    c.addLocked({ kind: "race-weekend", startSlot: S(1, 3), length: 8, stops: true });
    const types = ["weekly-review", "check-in", "staff-one-to-one", "driver-one-to-one", "post-mortem", "department-visit", "training-review"];
    const ids = PEOPLE.map((p) => p.id);
    const made: string[] = [];
    for (let i = 0; i < 400; i++) {
      const op = rng.int(4);
      if (op < 2) {
        const r = c.book({
          slot: rng.int(4 * CELLS_PER_WEEK), type: rng.pick(types), with: [rng.pick(ids), ...(rng.chance(0.3) ? [rng.pick(ids)] : [])].filter((x, j, a) => a.indexOf(x) === j),
          topics: ["x"], deep: rng.chance(0.2), allowCall: rng.chance(0.5),
        });
        if (r.ok) made.push(r.value.id);
      } else if (op === 2 && made.length > 0) c.cancel(rng.pick(made), 0);
      else if (made.length > 0) c.reschedule(rng.pick(made), rng.int(4 * CELLS_PER_WEEK), 0, rng.chance(0.5));
    }
    const live = c.bookings().filter((b) => b.status === "booked");
    for (let slot = 0; slot < 4 * CELLS_PER_WEEK; slot++) {
      const here = live.filter((b) => slot >= b.slot && slot < b.slot + b.length);
      assert.ok(here.length <= 1, `slot ${slot} holds ${here.length} bookings`);
      if (here.length === 1) {
        assert.ok(c.location(slot) !== undefined, `slot ${slot} is not usable`);
        assert.equal(c.lockedAt(slot), undefined, `slot ${slot} is locked`);
      }
    }
    for (let w = 0; w < 4; w++) assert.ok(c.slotsLeft(w) >= 0 && c.slotsLeft(w) <= c.capacity(w));
    const seen = new Map<string, string>();
    for (const b of live) for (let s = b.slot; s < b.slot + b.length; s++) for (const p of b.with) {
      const key = `${p}@${s}`;
      assert.ok(!seen.has(key), `${p} is double-booked at ${s}`);
      seen.set(key, b.id);
    }
    return JSON.stringify(c.bookings());
  };
  assert.equal(run("cal-1"), run("cal-1"));
  assert.notEqual(run("cal-1"), run("cal-2"));
});
