// Links the calendar's department layer to the pit crew (doc 22 sections 3.2, 4.1 and 4.4): training sessions are work blocks
// for the "pit-crew" department; each day the crew plays what is booked, then recovers. Race weekends add the Thursday,
// Friday and Saturday practice sessions. When the crew reaches Tired within a week of a race, an alert is added to the
// calendar so fast forward stops. Pure and deterministic.

import { Calendar, weekOfDay, type WorkBlock } from "./calendar.ts";
import { EventLog } from "./eventlog.ts";
import {
  advanceDay, applyRaceDay, applyTravel, fatigueBand, recoverDay, applySession, weekDecay,
  type CrewContext, type CrewState, type PitCrewParams, type Session,
} from "./pitcrew.ts";

export const PIT_CREW_DEPT = "pit-crew";
export const CREW_SESSION = "crew-session";

export function scheduleCrewSession(cal: Calendar, day: number, session: Session): WorkBlock {
  return cal.addWorkBlock({ dept: PIT_CREW_DEPT, kind: CREW_SESSION, startDay: day, days: 1, payload: session });
}

/** The practice stops of a race weekend, from data (about 20, 15 and 20): one Standard rig session each, starting on Thursday. */
export function scheduleRaceWeekendPractice(cal: Calendar, thursday: number, p: PitCrewParams): WorkBlock[] {
  return p.raceWeekendStops.map((_, i) => scheduleCrewSession(cal, thursday + i, { kind: "rig", intensity: "standard" }));
}

function isSession(x: unknown): x is Session {
  return typeof x === "object" && x !== null && "kind" in x && "intensity" in x;
}

export interface CrewRunOptions {
  /** Days on which a race is run. Race day adds fatigue. */
  readonly raceDays?: ReadonlySet<number>;
  /** Travel load (0 to 1) added on a day, for fly-away rounds. */
  readonly travel?: ReadonlyMap<number, number>;
  readonly log?: EventLog;
}

/**
 * Plays the days from `fromDay` up to but not including `toDay` for the crew and returns its state. Writes to the log if given.
 * Week boundaries (after every seventh day) apply the skill fade when the week had no rig session. Adds a calendar alert on the
 * following day, once per race, on the first day inside the race's seven-day window on which the crew is Tired or worse.
 */
export function runCrewDays(cal: Calendar, fromDay: number, toDay: number, start: CrewState, p: PitCrewParams, ctx: CrewContext, opts: CrewRunOptions = {}): CrewState {
  let crew = start;
  let rigThisWeek = 0;
  const alerted = new Set<number>();
  for (let day = fromDay; day < toDay; day++) {
    const sessions = cal.workBlocksOn(day, PIT_CREW_DEPT).map((b) => b.payload).filter(isSession);
    const before = fatigueBand(crew.fatigue, p);
    if (sessions.length === 0) {
      crew = advanceDay(crew, p, ctx);
    } else {
      // Several sessions in a day: all of them, then one daily recovery.
      for (const s of sessions) {
        crew = s.kind === "recovery" ? applySession(recoverDay(crew, p), s, p, ctx) : applySession(crew, s, p, ctx);
        if (s.kind === "rig") rigThisWeek++;
        opts.log?.append(day, "crew-session", { kind: s.kind, intensity: s.intensity, fatigue: round1(crew.fatigue) });
      }
      if (!sessions.some((s) => s.kind === "recovery")) crew = recoverDay(crew, p);
    }
    const travel = opts.travel?.get(day);
    if (travel !== undefined) crew = applyTravel(crew, p, travel);
    if (opts.raceDays?.has(day)) {
      crew = applyRaceDay(crew, p);
      opts.log?.append(day, "race-day", { fatigue: round1(crew.fatigue) });
    }
    const after = fatigueBand(crew.fatigue, p);
    if (after !== before) opts.log?.append(day, "crew-band", { from: before, to: after, fatigue: round1(crew.fatigue) });
    if (after === "tired" || after === "exhausted") {
      // One alert per race: the first day inside its seven-day window on which the crew is Tired or worse.
      const race = opts.raceDays === undefined ? undefined : [...opts.raceDays].sort((a, b) => a - b).find((r) => r > day && r <= day + 7 && !alerted.has(r));
      if (race !== undefined) { alerted.add(race); cal.addAlert(day + 1, "crew-tired"); }
    }
    if ((day + 1) % 7 === 0) {
      crew = weekDecay(crew, p, rigThisWeek);
      rigThisWeek = 0;
    }
  }
  return crew;
}

const round1 = (x: number): number => Math.round(x * 10) / 10;

/** First day of the week a day falls in (a Monday), for building week-shaped plans. */
export const mondayOf = (day: number): number => weekOfDay(day) * 7;
