import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Rng } from "../sim/rng.ts";
import {
  advanceDay, applyCamp, applyRaceDay, applySession, completeStop, drawStop, effectiveSync, errorChance, expectedStopCost, fatigueBand,
  loadPitCrewParams, meanStop, newCrew, project, stopDistribution, stopSpread, warnsTired, weekDecay,
  type CrewContext, type CrewState, type DayPlan, type PitCrewParams, type Session,
} from "./pitcrew.ts";

const bundle: unknown = JSON.parse(readFileSync(fileURLToPath(new URL("../../data/world/pit-crew-and-calendar.json", import.meta.url)), "utf8"));
const P: PitCrewParams = loadPitCrewParams(bundle);
const CTX: CrewContext = { chiefSkill: 60, rigStars: 0 };

// ---- week plans, as in doc 22 section 3.5 ------------------------------------------------------------------------------
const rig = (intensity: Session["intensity"]): Session => ({ kind: "rig", intensity });
const rest: Session = { kind: "recovery", intensity: "standard" };
const week = (...days: (Session | undefined)[]): DayPlan[] => days.map((session) => (session ? { session } : {}));
const PLANS: Record<string, DayPlan[]> = {
  light: week(rig("light"), undefined, undefined, rig("light"), undefined, undefined, undefined),
  standard: week(rig("standard"), undefined, rig("standard"), undefined, rig("standard"), undefined, undefined),
  standardRest: week(rig("standard"), undefined, rig("standard"), rest, rig("standard"), undefined, undefined),
  heavy: week(rig("heavy"), rig("heavy"), rig("heavy"), rig("heavy"), rig("heavy"), undefined, undefined),
};
const repeat = (plan: DayPlan[], n: number): DayPlan[] => Array.from({ length: n }, () => plan).flat();
const raceWeekend: DayPlan[] = [{ session: rig("standard") }, { session: rig("standard") }, { session: rig("standard"), }];

function finish(s: CrewState, plan: DayPlan[]): CrewState {
  const states = project(s, [...plan, ...raceWeekend], P, CTX);
  return applyRaceDay(states[states.length - 1]!, P);
}
const START = newCrew();
const taper = [...repeat(PLANS["heavy"]!, 3), ...PLANS["standardRest"]!];

test("the worked example in doc 22 section 3.5 reproduces", () => {
  const rows: [string, DayPlan[], number, number, number][] = [
    // plan, speed, fatigue, mean stop, error chance (percent), at the race
    ["light", repeat(PLANS["light"]!, 4), 59.1, 17.4, 1.8],
    ["standard", repeat(PLANS["standard"]!, 4), 62.7, 37.6, 2.0],
    ["standardRest", repeat(PLANS["standardRest"]!, 4), 62.7, 19.1, 1.8],
    ["heavy", repeat(PLANS["heavy"]!, 4), 70.0, 88.7, 4.3],
    ["heavy x3 then taper", taper, 68.3, 63.2, 2.9],
  ];
  for (const [name, plan, speed, fatigue, err] of rows) {
    const s = finish(START, plan);
    assert.ok(Math.abs(s.speed - speed) < 0.2, `${name} speed ${s.speed.toFixed(1)} vs ${speed}`);
    assert.ok(Math.abs(s.fatigue - fatigue) < 0.3, `${name} fatigue ${s.fatigue.toFixed(1)} vs ${fatigue}`);
    assert.ok(Math.abs(errorChance(s, P) * 100 - err) < 0.15, `${name} error ${(errorChance(s, P) * 100).toFixed(2)} vs ${err}`);
  }
});

test("heavy all the way has the faster mean and the worse expected cost; heavy then taper is best", () => {
  const cost = (plan: DayPlan[]) => expectedStopCost(finish(START, plan), P);
  const heavy = finish(START, repeat(PLANS["heavy"]!, 4));
  const standard = finish(START, repeat(PLANS["standard"]!, 4));
  assert.ok(meanStop(heavy, P) < meanStop(standard, P), "heavy is faster on average");
  assert.ok(cost(repeat(PLANS["heavy"]!, 4)) > cost(repeat(PLANS["standard"]!, 4)), "but costs more once errors count");
  assert.ok(cost(taper) < cost(repeat(PLANS["standardRest"]!, 4)), "heavy then taper beats a steady plan with recovery");
});

test("the formulas at the corners of the range", () => {
  const best = newCrew({ speed: 100, consistency: 100, sync: 100, fatigue: 0 });
  const worst = newCrew({ speed: 0, consistency: 0, sync: 0, fatigue: 100 });
  assert.ok(Math.abs(meanStop(newCrew({ speed: 100, fatigue: 0 }), P) - 2.0) < 1e-9);
  assert.ok(Math.abs(meanStop(newCrew({ speed: 55, fatigue: 0 }), P) - 2.63) < 1e-9);
  assert.ok(errorChance(best, P) > 0.0085 && errorChance(best, P) < 0.0095, "best fresh crew about 0.9 percent");
  assert.ok(errorChance(worst, P) <= 0.09 + 1e-9, "worst exhausted crew at most 9 percent");
  assert.ok(stopSpread(best, P) < stopSpread(worst, P));
});

test("bounds hold for every legal state on a grid", () => {
  for (const speed of [0, 30, 60, 100]) for (const consistency of [0, 50, 100]) for (const sync of [0, 50, 100]) for (const fatigue of [0, 25, 50, 75, 100]) for (const rotationDepth of [1, 2, 3] as const) for (const freshStops of [0, 5]) {
    const s = newCrew({ speed, consistency, sync, fatigue, rotationDepth, freshStops });
    const e = errorChance(s, P);
    assert.ok(e >= 0.0005 && e <= 0.09 + 1e-9, `error chance ${e}`);
    const m = meanStop(s, P);
    assert.ok(m >= 1.9 && m <= 3.6, `mean stop ${m}`);
    const d = stopDistribution(s, P);
    assert.ok(Number.isFinite(d.loc) && d.scale > 0 && d.loc > 0.5, "log-logistic parameters are sane");
  }
});

test("a crew with no sessions is Fresh within three weeks; an Exhausted crew is back to Tired in about two weeks of Standard", () => {
  let s = newCrew({ fatigue: 60 });
  for (let d = 0; d < 21; d++) s = advanceDay(s, P, CTX);
  assert.equal(fatigueBand(s.fatigue, P), "fresh");
  s = newCrew({ fatigue: 95 });
  const std = repeat(PLANS["standard"]!, 2);
  for (const day of std) s = advanceDay(s, P, CTX, day.session);
  assert.ok(fatigueBand(s.fatigue, P) === "tired" || fatigueBand(s.fatigue, P) === "working", `after two weeks: ${s.fatigue.toFixed(1)}`);
});

test("fatigue bands", () => {
  assert.deepEqual([0, 25, 26, 50, 51, 75, 76, 100].map((f) => fatigueBand(f, P)), ["fresh", "fresh", "working", "working", "tired", "tired", "exhausted", "exhausted"]);
});

test("rotation: three squads cut fatigue per session; cross-training takes eight sessions per squad and starts the next squad with a sync penalty", () => {
  const one = applySession(newCrew({ fatigue: 0 }), rig("standard"), P, CTX).fatigue;
  const three = applySession(newCrew({ fatigue: 0, rotationDepth: 3 }), rig("standard"), P, CTX).fatigue;
  assert.ok(Math.abs(three / one - 0.47) < 1e-9);
  let s = newCrew({ sync: 90 });
  for (let i = 0; i < 7; i++) s = applySession(s, { kind: "cross-training", intensity: "light" }, P, CTX);
  assert.equal(s.rotationDepth, 1);
  s = applySession(s, { kind: "cross-training", intensity: "light" }, P, CTX);
  assert.equal(s.rotationDepth, 2);
  assert.equal(s.freshStops, 10);
  assert.ok(effectiveSync(s, P) <= 92 - 15 + 1e-9, "ceiling 92 minus the fresh-squad penalty");
  for (let i = 0; i < 10; i++) s = completeStop(s);
  assert.equal(s.freshStops, 0);
  assert.ok(Math.abs(effectiveSync(s, P) - 90) < 1e-9);
});

test("video review raises sync up to the squad ceiling and adds no fatigue; the camp adds fitness; skill fades with no rig session", () => {
  let s = newCrew({ sync: 99, rotationDepth: 2, fatigue: 10 });
  s = applySession(s, { kind: "video", intensity: "heavy" }, P, CTX);
  assert.ok(s.sync <= 92 + 1e-9 && s.fatigue === 10);
  assert.ok(applyCamp(newCrew({ fitness: 50 }), P).fitness > 57.9);
  const w = weekDecay(newCrew({ speed: 60, consistency: 60 }), P, 0);
  assert.ok(Math.abs(w.speed - 59.7) < 1e-9);
  assert.equal(weekDecay(newCrew({ speed: 60 }), P, 1).speed, 60);
});

test("rig facility stars and a good chief raise rig gains and do not change fatigue", () => {
  const base = applySession(newCrew(), rig("standard"), P, { chiefSkill: 50, rigStars: 0 });
  const better = applySession(newCrew(), rig("standard"), P, { chiefSkill: 90, rigStars: 3 });
  assert.ok(better.speed > base.speed);
  assert.equal(better.fatigue, base.fatigue);
});

test("stop draws: deterministic, mean matches the formula, error rate matches the chance and the mix", () => {
  const s = newCrew({ fatigue: 85, consistency: 40, sync: 50 });
  const a = Rng.fromSeed("pit-a");
  const b = Rng.fromSeed("pit-a");
  for (let i = 0; i < 50; i++) assert.deepEqual(drawStop(s, P, a), drawStop(s, P, b));
  const rng = Rng.fromSeed("pit-stats");
  const N = 40000;
  let sum = 0, errors = 0;
  const kinds: Record<string, number> = { slow: 0, "unsafe-release": 0, "wrong-wheel": 0, "loose-wheel": 0 };
  for (let i = 0; i < N; i++) {
    const r = drawStop(s, P, rng);
    sum += r.stationary;
    assert.ok(r.stationary >= P.stop.floor);
    if (r.error) { errors++; kinds[r.error.kind]!++; if (r.error.kind === "slow") assert.ok(r.error.extraTime >= 2 && r.error.extraTime <= 6); }
  }
  const mean = meanStop(s, P);
  assert.ok(Math.abs(sum / N - mean) < 0.05, `sample mean ${(sum / N).toFixed(3)} vs ${mean.toFixed(3)} (the floor trims the lowest tail a little)`);
  assert.ok(Math.abs(errors / N - errorChance(s, P)) < 0.006, `error rate ${errors / N} vs ${errorChance(s, P)}`);
  assert.ok(Math.abs(kinds["slow"]! / errors - 0.7) < 0.06, "70 percent of errors are slow stops");
});

test("the stream stays aligned whether or not an error happens", () => {
  const good = newCrew({ speed: 100, consistency: 100, sync: 100, fatigue: 0 });
  const bad = newCrew({ speed: 0, consistency: 0, sync: 0, fatigue: 100 });
  const a = Rng.fromSeed(7), b = Rng.fromSeed(7);
  for (let i = 0; i < 200; i++) { drawStop(good, P, a); drawStop(bad, P, b); }
  assert.equal(a.nextU32(), b.nextU32());
});

test("the warning fires when a plan takes the crew past Working before the race", () => {
  const plan = repeat(PLANS["heavy"]!, 2);
  assert.equal(warnsTired(newCrew(), plan, plan.length - 1, P, CTX), true);
  assert.equal(warnsTired(newCrew(), repeat(PLANS["light"]!, 2), 13, P, CTX), false);
});

// ---- the dominant-plan test (doc 22 section 7) -------------------------------------------------------------------------
test("no single plan wins for most crews, and heavy then taper does not win everywhere", () => {
  const plans: Record<string, DayPlan[]> = {
    light: repeat(PLANS["light"]!, 4), standard: repeat(PLANS["standard"]!, 4), standardRest: repeat(PLANS["standardRest"]!, 4),
    heavy: repeat(PLANS["heavy"]!, 4), taper,
  };
  const wins: Record<string, number> = Object.fromEntries(Object.keys(plans).map((k) => [k, 0]));
  let crews = 0;
  for (const speed of [30, 50, 70, 90]) for (const fitness of [30, 50, 70, 90]) for (const chiefSkill of [30, 60, 90]) for (const fatigue of [10, 40]) for (const consistency of [30, 60]) {
    const start = newCrew({ speed, fitness, fatigue, consistency });
    let best = "", bestCost = Infinity;
    for (const [name, plan] of Object.entries(plans)) {
      const states = project(start, [...plan, ...raceWeekend], P, { chiefSkill, rigStars: 0 });
      const end = applyRaceDay(states[states.length - 1]!, P);
      const c = expectedStopCost(end, P);
      if (c < bestCost) { bestCost = c; best = name; }
    }
    wins[best]!++; crews++;
  }
  const shares = Object.fromEntries(Object.entries(wins).map(([k, v]) => [k, v / crews]));
  console.log("plan win shares:", JSON.stringify(shares));
  for (const [name, share] of Object.entries(shares)) assert.ok(share <= 0.8, `${name} wins ${(share * 100).toFixed(0)} percent of crews`);
  assert.ok(Object.values(shares).filter((s) => s > 0).length >= 2, "at least two plans win somewhere");
});
