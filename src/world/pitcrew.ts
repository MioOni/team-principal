// Pit-crew model: training, fatigue and the stop draw (doc 22 sections 3.1 to 3.5). Pure and deterministic: no clocks, no
// browser, no Node. Every number comes from the world bundle (data/world/pit-crew-and-calendar.json), tag D, to be calibrated
// in slice 2.
//
// The crew is a department with six numbers. Training raises speed and consistency but builds fatigue. Fatigue mostly raises
// the chance of a fumble and widens the spread; it slows the mean only when the crew is exhausted.

import { Rng } from "../sim/rng.ts";
import { getValue } from "../sim/data.ts";

export type Intensity = "light" | "standard" | "heavy";
export type SessionKind = "rig" | "fitness" | "video" | "cross-training" | "recovery";
export type FatigueBand = "fresh" | "working" | "tired" | "exhausted";
export type RotationDepth = 1 | 2 | 3;

export interface Session {
  readonly kind: SessionKind;
  readonly intensity: Intensity;
}

/** The crew's state. All of 0 to 100 except the counters. Treated as immutable: functions return a new state. */
export interface CrewState {
  readonly speed: number;
  readonly consistency: number;
  readonly fitness: number;
  readonly sync: number;
  readonly fatigue: number;
  readonly rotationDepth: RotationDepth;
  /** Cross-training sessions done towards the next squad. */
  readonly crossTrainingDone: number;
  /** Stops left in which a freshly changed squad has its sync penalty. */
  readonly freshStops: number;
}

/** Facts about the people and the facility around the crew that change what a session does. */
export interface CrewContext {
  /** The pit crew chief's skill, 0 to 100. */
  readonly chiefSkill: number;
  /** Rig facility stars, 0 to 5. */
  readonly rigStars: number;
}

export interface ErrorKind {
  readonly kind: "slow" | "unsafe-release" | "wrong-wheel" | "loose-wheel";
  readonly weight: number;
  readonly extraMin?: number;
  readonly extraMax?: number;
  readonly penalty?: number;
  readonly secondStop?: boolean;
  readonly retires?: boolean;
}

export interface PitCrewParams {
  readonly stop: {
    readonly meanBase: number; readonly meanSpeedSlope: number; readonly exhaustedFrom: number; readonly exhaustedSlope: number;
    readonly spreadBase: number; readonly spreadConsistencySlope: number; readonly spreadFatigueFrom: number; readonly spreadFatigueGain: number;
    readonly shape: number; readonly floor: number;
  };
  readonly error: {
    readonly base: number; readonly consistencyWeight: number; readonly syncWeight: number;
    readonly fatigueFrom: number; readonly fatigueGain: number; readonly fatigueExponent: number;
    readonly mix: readonly ErrorKind[];
  };
  readonly training: {
    readonly intensity: Readonly<Record<Intensity, number>>;
    readonly gainExponent: number; readonly fatigueExponent: number;
    readonly rigSpeedGain: number; readonly rigConsistencyGain: number; readonly rigFatigue: number;
    readonly fitnessGain: number; readonly fitnessFatigue: number; readonly fitnessFatigueExponent: number;
    readonly videoSyncGain: number; readonly crossTrainingFatigue: number; readonly crossTrainingSessionsPerSquad: number;
    readonly recoveryExtraBase: number; readonly recoveryExtraFitness: number; readonly fitnessFatigueReduction: number;
    readonly rigStarBonus: number; readonly chiefGainBase: number; readonly chiefGainRange: number; readonly campFitnessGain: number;
  };
  readonly recovery: { readonly dailyBase: number; readonly dailyFitness: number; readonly dailyFatigue: number; readonly decayPerWeek: number };
  readonly load: { readonly raceDayFatigue: number; readonly travelFatigueRange: readonly [number, number] };
  readonly rotation: {
    readonly fatigueFactor: readonly number[]; readonly syncCeiling: readonly number[];
    readonly freshSquadSyncPenalty: number; readonly freshSquadStops: number;
  };
  readonly bandBounds: readonly [number, number, number];
  readonly raceWeekendStops: readonly { readonly day: string; readonly stops: number }[];
}

/** Reads the parameters from a validated world bundle. */
export function loadPitCrewParams(bundle: unknown): PitCrewParams {
  const g = <T = number>(path: string): T => getValue<T>(bundle, `pitCrew.${path}`);
  return {
    stop: {
      meanBase: g("stop.meanBase"), meanSpeedSlope: g("stop.meanSpeedSlope"), exhaustedFrom: g("stop.exhaustedFrom"), exhaustedSlope: g("stop.exhaustedSlope"),
      spreadBase: g("stop.spreadBase"), spreadConsistencySlope: g("stop.spreadConsistencySlope"), spreadFatigueFrom: g("stop.spreadFatigueFrom"),
      spreadFatigueGain: g("stop.spreadFatigueGain"), shape: g("stop.shape"), floor: g("stop.floor"),
    },
    error: {
      base: g("error.base"), consistencyWeight: g("error.consistencyWeight"), syncWeight: g("error.syncWeight"),
      fatigueFrom: g("error.fatigueFrom"), fatigueGain: g("error.fatigueGain"), fatigueExponent: g("error.fatigueExponent"),
      mix: g<ErrorKind[]>("error.mix"),
    },
    training: {
      intensity: { light: g("training.intensity.light"), standard: g("training.intensity.standard"), heavy: g("training.intensity.heavy") },
      gainExponent: g("training.gainExponent"), fatigueExponent: g("training.fatigueExponent"),
      rigSpeedGain: g("training.rigSpeedGain"), rigConsistencyGain: g("training.rigConsistencyGain"), rigFatigue: g("training.rigFatigue"),
      fitnessGain: g("training.fitnessGain"), fitnessFatigue: g("training.fitnessFatigue"), fitnessFatigueExponent: g("training.fitnessFatigueExponent"),
      videoSyncGain: g("training.videoSyncGain"), crossTrainingFatigue: g("training.crossTrainingFatigue"),
      crossTrainingSessionsPerSquad: g("training.crossTrainingSessionsPerSquad"),
      recoveryExtraBase: g("training.recoveryExtraBase"), recoveryExtraFitness: g("training.recoveryExtraFitness"),
      fitnessFatigueReduction: g("training.fitnessFatigueReduction"), rigStarBonus: g("training.rigStarBonus"),
      chiefGainBase: g("training.chiefGainBase"), chiefGainRange: g("training.chiefGainRange"), campFitnessGain: g("training.campFitnessGain"),
    },
    recovery: { dailyBase: g("recovery.dailyBase"), dailyFitness: g("recovery.dailyFitness"), dailyFatigue: g("recovery.dailyFatigue"), decayPerWeek: g("recovery.decayPerWeek") },
    load: { raceDayFatigue: g("load.raceDayFatigue"), travelFatigueRange: g<[number, number]>("load.travelFatigueRange") },
    rotation: {
      fatigueFactor: g<number[]>("rotation.fatigueFactor"), syncCeiling: g<number[]>("rotation.syncCeiling"),
      freshSquadSyncPenalty: g("rotation.freshSquadSyncPenalty"), freshSquadStops: g("rotation.freshSquadStops"),
    },
    bandBounds: g<[number, number, number]>("bands.upperBounds"),
    raceWeekendStops: g<{ day: string; stops: number }[]>("raceWeekend.practiceStops"),
  };
}

const clamp = (x: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, x));
const clamp100 = (x: number): number => clamp(x, 0, 100);

/** A crew to start from. Everything is overridable. */
export function newCrew(overrides: Partial<CrewState> = {}): CrewState {
  return { speed: 55, consistency: 50, fitness: 60, sync: 60, fatigue: 20, rotationDepth: 1, crossTrainingDone: 0, freshStops: 0, ...overrides };
}

export function fatigueBand(fatigue: number, p: PitCrewParams): FatigueBand {
  const [a, b, c] = p.bandBounds;
  if (fatigue <= a) return "fresh";
  if (fatigue <= b) return "working";
  if (fatigue <= c) return "tired";
  return "exhausted";
}

/** Sync after the squad ceiling and any fresh-squad penalty. */
export function effectiveSync(s: CrewState, p: PitCrewParams): number {
  const ceiling = p.rotation.syncCeiling[s.rotationDepth - 1] ?? 100;
  const penalty = s.freshStops > 0 ? p.rotation.freshSquadSyncPenalty : 0;
  return clamp100(Math.min(s.sync, ceiling) - penalty);
}

// ---- The stop ---------------------------------------------------------------------------------------------------------

export function meanStop(s: CrewState, p: PitCrewParams): number {
  const k = p.stop;
  return k.meanBase - k.meanSpeedSlope * (s.speed / 100) + k.exhaustedSlope * Math.max(0, (s.fatigue - k.exhaustedFrom) / (100 - k.exhaustedFrom));
}

export function stopSpread(s: CrewState, p: PitCrewParams): number {
  const k = p.stop;
  return (k.spreadBase - k.spreadConsistencySlope * (s.consistency / 100)) *
    (1 + k.spreadFatigueGain * Math.max(0, (s.fatigue - k.spreadFatigueFrom) / (100 - k.spreadFatigueFrom)));
}

export function errorChance(s: CrewState, p: PitCrewParams): number {
  const k = p.error;
  const skill = 1 - k.consistencyWeight * (s.consistency / 100) - k.syncWeight * (effectiveSync(s, p) / 100);
  const tired = 1 + k.fatigueGain * Math.pow(Math.max(0, (s.fatigue - k.fatigueFrom) / (100 - k.fatigueFrom)), k.fatigueExponent);
  return clamp(k.base * skill * tired, 0, 1);
}

/** Log-logistic parameters whose mean is the crew's mean stationary time. */
export function stopDistribution(s: CrewState, p: PitCrewParams): { shape: number; loc: number; scale: number; mean: number } {
  const mean = meanStop(s, p);
  const scale = stopSpread(s, p);
  const shape = p.stop.shape;
  const meanOffset = scale * (Math.PI / shape) / Math.sin(Math.PI / shape);
  return { shape, loc: mean - meanOffset, scale, mean };
}

export interface StopError {
  readonly kind: ErrorKind["kind"];
  /** Seconds added to the stationary time. */
  readonly extraTime: number;
  /** Time penalty the stewards add (doc 17). */
  readonly penalty: number;
  /** The stop must be repeated. */
  readonly secondStop: boolean;
  /** The car retires. */
  readonly retires: boolean;
}

export interface StopResult {
  /** Stationary time before any error, seconds. */
  readonly stationary: number;
  readonly error: StopError | null;
  /** Stationary time plus any added time. Penalties are separate. */
  readonly total: number;
}

/** Draws one stop. Uses three draws from the stream whether or not an error happens, so streams stay aligned. */
export function drawStop(s: CrewState, p: PitCrewParams, rng: Rng): StopResult {
  const d = stopDistribution(s, p);
  const stationary = Math.max(p.stop.floor, rng.logLogistic(d.shape, d.loc, d.scale));
  const happens = rng.chance(errorChance(s, p));
  const pickRoll = rng.float() * p.error.mix.reduce((a, m) => a + m.weight, 0);
  const extraRoll = rng.float();
  if (!happens) return { stationary, error: null, total: stationary };
  let acc = 0;
  let kind: ErrorKind = p.error.mix[p.error.mix.length - 1]!;
  for (const m of p.error.mix) {
    acc += m.weight;
    if (pickRoll < acc) { kind = m; break; }
  }
  const extraTime = kind.kind === "slow" ? (kind.extraMin ?? 2) + extraRoll * ((kind.extraMax ?? 6) - (kind.extraMin ?? 2)) : 0;
  const error: StopError = { kind: kind.kind, extraTime, penalty: kind.penalty ?? 0, secondStop: kind.secondStop === true, retires: kind.retires === true };
  return { stationary, error, total: stationary + extraTime };
}

/** Call once after each stop: a changed squad loses its sync penalty after a number of stops. */
export function completeStop(s: CrewState): CrewState {
  return s.freshStops > 0 ? { ...s, freshStops: s.freshStops - 1 } : s;
}

// ---- Training ---------------------------------------------------------------------------------------------------------

function chiefFactor(ctx: CrewContext, p: PitCrewParams): number {
  return p.training.chiefGainBase + p.training.chiefGainRange * (clamp100(ctx.chiefSkill) / 100);
}

function fatigueAdded(s: CrewState, base: number, exponent: number, intensity: number, p: PitCrewParams): number {
  const fit = 1 - p.training.fitnessFatigueReduction * (s.fitness / 100);
  const depth = p.rotation.fatigueFactor[s.rotationDepth - 1] ?? 1;
  return base * Math.pow(intensity, exponent) * fit * depth;
}

/** One session. Does not include the daily recovery (see advanceDay). */
export function applySession(s: CrewState, session: Session, p: PitCrewParams, ctx: CrewContext): CrewState {
  const t = p.training;
  const I = t.intensity[session.intensity];
  const gain = Math.pow(I, t.gainExponent);
  const ceiling = p.rotation.syncCeiling[s.rotationDepth - 1] ?? 100;
  switch (session.kind) {
    case "rig": {
      const k = chiefFactor(ctx, p) * (1 + t.rigStarBonus * clamp(ctx.rigStars, 0, 5));
      return {
        ...s,
        speed: clamp100(s.speed + t.rigSpeedGain * gain * (1 - s.speed / 100) * k),
        consistency: clamp100(s.consistency + t.rigConsistencyGain * gain * (1 - s.consistency / 100) * k),
        fatigue: clamp100(s.fatigue + fatigueAdded(s, t.rigFatigue, t.fatigueExponent, I, p)),
      };
    }
    case "fitness":
      return {
        ...s,
        fitness: clamp100(s.fitness + t.fitnessGain * gain * (1 - s.fitness / 100)),
        fatigue: clamp100(s.fatigue + fatigueAdded(s, t.fitnessFatigue, t.fitnessFatigueExponent, I, p)),
      };
    case "video":
      return { ...s, sync: clamp(s.sync + t.videoSyncGain * gain * (1 - s.sync / 100), 0, ceiling) };
    case "cross-training": {
      const done = s.crossTrainingDone + 1;
      const fatigue = clamp100(s.fatigue + fatigueAdded(s, t.crossTrainingFatigue, t.fatigueExponent, I, p));
      if (done >= t.crossTrainingSessionsPerSquad && s.rotationDepth < 3) {
        return { ...s, fatigue, rotationDepth: (s.rotationDepth + 1) as RotationDepth, crossTrainingDone: 0, freshStops: p.rotation.freshSquadStops };
      }
      return { ...s, fatigue, crossTrainingDone: s.rotationDepth < 3 ? done : 0 };
    }
    case "recovery":
      return { ...s, fatigue: clamp100(s.fatigue - (t.recoveryExtraBase + t.recoveryExtraFitness * s.fitness)) };
  }
}

/** The pre-season camp: a one-off fitness gain (cost and the crew's time are charged by the calendar and the budget). */
export function applyCamp(s: CrewState, p: PitCrewParams): CrewState {
  return { ...s, fitness: clamp100(s.fitness + p.training.campFitnessGain) };
}

/** End of a day: daily recovery. A day with a session applies the session first, then this. */
export function recoverDay(s: CrewState, p: PitCrewParams): CrewState {
  const r = p.recovery;
  const gone = r.dailyBase + r.dailyFitness * s.fitness + r.dailyFatigue * s.fatigue;
  return { ...s, fatigue: clamp100(s.fatigue - gone) };
}

/** One whole day: an optional session, then recovery. */
export function advanceDay(s: CrewState, p: PitCrewParams, ctx: CrewContext, session?: Session): CrewState {
  // A recovery day takes the extra recovery off after the proportional daily recovery, so the extra is not discounted by it.
  if (session?.kind === "recovery") return applySession(recoverDay(s, p), session, p, ctx);
  return recoverDay(session ? applySession(s, session, p, ctx) : s, p);
}

/** End of a week with no rig session: skill fades a little. */
export function weekDecay(s: CrewState, p: PitCrewParams, rigSessionsThisWeek: number): CrewState {
  if (rigSessionsThisWeek > 0) return s;
  return { ...s, speed: clamp100(s.speed - p.recovery.decayPerWeek), consistency: clamp100(s.consistency - p.recovery.decayPerWeek) };
}

export function applyRaceDay(s: CrewState, p: PitCrewParams): CrewState {
  return { ...s, fatigue: clamp100(s.fatigue + p.load.raceDayFatigue) };
}

/** Fatigue added by a fly-away round or a back-to-back weekend, as a share (0 to 1) of the range in the data. */
export function applyTravel(s: CrewState, p: PitCrewParams, share: number): CrewState {
  const [lo, hi] = p.load.travelFatigueRange;
  return { ...s, fatigue: clamp100(s.fatigue + lo + (hi - lo) * clamp(share, 0, 1)) };
}

// ---- Planning helpers --------------------------------------------------------------------------------------------------

/** One planned day: a session (or none), whether it is race day and the travel share. */
export interface DayPlan {
  readonly session?: Session;
  readonly raceDay?: boolean;
  readonly travel?: number;
}

/** Plays a plan forward day by day and returns the state after each day. Used for the "past Tired before the race" warning. */
export function project(s: CrewState, plan: readonly DayPlan[], p: PitCrewParams, ctx: CrewContext): CrewState[] {
  const out: CrewState[] = [];
  let cur = s;
  for (const day of plan) {
    cur = advanceDay(cur, p, ctx, day.session);
    if (day.travel !== undefined) cur = applyTravel(cur, p, day.travel);
    if (day.raceDay) cur = applyRaceDay(cur, p);
    out.push(cur);
  }
  return out;
}

/** Mean stationary time plus the error chance times an average error cost: the number plans are compared by in doc 22 3.5. */
export function expectedStopCost(s: CrewState, p: PitCrewParams, averageErrorCost = 4): number {
  return meanStop(s, p) + averageErrorCost * errorChance(s, p);
}

/** True if the plan takes the crew into the Tired band or worse on the given day (index into the plan). */
export function warnsTired(s: CrewState, plan: readonly DayPlan[], dayIndex: number, p: PitCrewParams, ctx: CrewContext): boolean {
  const states = project(s, plan, p, ctx);
  const at = states[Math.min(dayIndex, states.length - 1)];
  return at !== undefined && p.bandBounds[1] < at.fatigue;
}
