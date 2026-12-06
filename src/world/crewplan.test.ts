import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Calendar, loadCalendarRules, type WeekKind } from "./calendar.ts";
import { EventLog } from "./eventlog.ts";
import { loadPitCrewParams, newCrew, project, applyRaceDay, type CrewContext, type DayPlan, type Session } from "./pitcrew.ts";
import { runCrewDays, scheduleCrewSession, scheduleRaceWeekendPractice } from "./crewplan.ts";

const bundle: unknown = JSON.parse(readFileSync(fileURLToPath(new URL("../../data/world/pit-crew-and-calendar.json", import.meta.url)), "utf8"));
const P = loadPitCrewParams(bundle);
const R = loadCalendarRules(bundle);
const CTX: CrewContext = { chiefSkill: 60, rigStars: 0 };
const KINDS: WeekKind[] = ["factory", "factory", "factory", "factory", "race", "factory"];
const rig = (intensity: Session["intensity"]): Session => ({ kind: "rig", intensity });

function scheduleHeavyWeeks(cal: Calendar, weeks: number): void {
  for (let w = 0; w < weeks; w++) for (let d = 0; d < 5; d++) scheduleCrewSession(cal, w * 7 + d, rig("heavy"));
}

test("scheduled sessions play out the same as the direct plan in the pit-crew test (doc 22 section 3.5)", () => {
  const cal = new Calendar(R, KINDS, []);
  scheduleHeavyWeeks(cal, 4);
  const thursday = 4 * 7 + 3;
  scheduleRaceWeekendPractice(cal, thursday, P);
  // Four heavy weeks, then Monday to Wednesday of the race week with nothing booked, would differ from the doc's table, so play
  // to the Thursday only: the heavy weeks end Friday and Saturday and Sunday are rest, then Mon to Wed are rest.
  const end = runCrewDays(cal, 0, thursday + 3, newCrew(), P, CTX, { raceDays: new Set([thursday + 3]) });
  const plan: DayPlan[] = [];
  for (let w = 0; w < 4; w++) for (let d = 0; d < 7; d++) plan.push(d < 5 ? { session: rig("heavy") } : {});
  for (let d = 0; d < 3; d++) plan.push({}); // Monday to Wednesday of the race week
  for (let d = 0; d < 3; d++) plan.push({ session: rig("standard") });
  const states = project(newCrew(), plan, P, CTX);
  const direct = states[states.length - 1]!;
  // The calendar run stops before the race day itself, so it equals the direct plan before race-day stress.
  assert.ok(Math.abs(end.fatigue - direct.fatigue) < 0.6, `calendar ${end.fatigue.toFixed(1)} vs direct ${direct.fatigue.toFixed(1)}`);
  assert.ok(Math.abs(end.speed - direct.speed) < 0.4, `speed ${end.speed.toFixed(1)} vs ${direct.speed.toFixed(1)}`);
  assert.ok(applyRaceDay(direct, P).fatigue > direct.fatigue);
});

test("the log records sessions, band changes and race day; the same run gives the same checksum", () => {
  const run = (): { log: EventLog; calendar: Calendar } => {
    const cal = new Calendar(R, KINDS, []);
    scheduleHeavyWeeks(cal, 3);
    const log = new EventLog();
    runCrewDays(cal, 0, 22, newCrew(), P, CTX, { log, raceDays: new Set([21]) });
    return { log, calendar: cal };
  };
  const a = run(), b = run();
  assert.equal(a.log.checksum(), b.log.checksum());
  assert.equal(a.log.ofKind("crew-session").length, 15);
  assert.ok(a.log.ofKind("crew-band").length >= 2, "the crew moves up through the bands");
  assert.equal(a.log.ofKind("race-day").length, 1);
});

test("the calendar gets a crew-tired alert the day after the crew reaches Tired within a week of a race", () => {
  const cal = new Calendar(R, KINDS, []);
  scheduleHeavyWeeks(cal, 3);
  runCrewDays(cal, 0, 18, newCrew(), P, CTX, { raceDays: new Set([24]) });
  const stop = cal.nextStop(0, 30);
  assert.ok(stop !== null && stop.reason === "alert:crew-tired", JSON.stringify(stop));
  const none = new Calendar(R, KINDS, []);
  scheduleHeavyWeeks(none, 3);
  runCrewDays(none, 0, 18, newCrew(), P, CTX, { raceDays: new Set([60]) });
  assert.equal(none.nextStop(0, 30), null, "no race within a week, no alert");
});

test("a week with no rig session fades skill a little; several sessions in a day share one daily recovery", () => {
  const cal = new Calendar(R, KINDS, []);
  const c = runCrewDays(cal, 0, 7, newCrew({ speed: 60, consistency: 60 }), P, CTX);
  assert.ok(Math.abs(c.speed - 59.7) < 1e-9);
  const one = new Calendar(R, KINDS, []);
  scheduleCrewSession(one, 0, rig("standard"));
  scheduleCrewSession(one, 0, { kind: "fitness", intensity: "standard" });
  const both = runCrewDays(one, 0, 1, newCrew({ fatigue: 0 }), P, CTX);
  const rigOnly = new Calendar(R, KINDS, []);
  scheduleCrewSession(rigOnly, 0, rig("standard"));
  assert.ok(both.fatigue > runCrewDays(rigOnly, 0, 1, newCrew({ fatigue: 0 }), P, CTX).fatigue);
});
