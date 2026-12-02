// Reads the circuit drafts produced by an outside tool (the 22 circuits from the ChatGPT prompt kit)
// and checks them. Draft data is design intent, not truth: this file only normalises and measures it.
// Pure functions, no file or browser access, so it is easy to test.

type Rec = Record<string, unknown>;

export type Turn = "left" | "right";
export type SegmentKind = "straight" | "corner";

export interface DraftSegment {
  id: string;
  name: string;
  kind: SegmentKind;
  lengthM: number;
  radiusM: number | null;
  angleDeg: number | null; // unsigned
  turn: Turn | null;
  elevationChangeM: number;
  widthM: number;
  apexKmh: number | null;
  drs: boolean;
  braking: number | null;
  overtaking: number | null;
}

export interface DraftCircuit {
  id: string;
  name: string;
  archetype: string;
  schema: "rich" | "compact"; // T01-T06 are rich, T07-T22 are compact
  direction: "clockwise" | "anticlockwise";
  lapLengthM: number;
  raceLaps: number;
  claimedCorners: number;
  widthMinM: number;
  widthMaxM: number;
  altitudeM: number;
  airTempC: number; // midpoint of the stated range, 25 if absent
  claimedRangeM: number | null;
  topSpeedKmh: number;
  lapTimeS: number | null;
  avgSpeedKmh: number | null;
  drsZoneCount: number;
  drsZones: { startSegmentId: string; lengthM: number }[] | null;
  referencedSegmentIds: { where: string; id: string }[];
  segments: DraftSegment[];
}

export interface Finding {
  circuit: string;
  severity: "error" | "warn" | "info";
  code: string;
  message: string;
}

const isRec = (v: unknown): v is Rec => typeof v === "object" && v !== null && !Array.isArray(v);
const num = (o: Rec, ...keys: string[]): number | null => {
  for (const k of keys) {
    const v = o[k];
    if (typeof v === "number" && Number.isFinite(v)) return v;
  }
  return null;
};
const str = (o: Rec, ...keys: string[]): string | null => {
  for (const k of keys) {
    const v = o[k];
    if (typeof v === "string") return v;
  }
  return null;
};
const rec = (o: Rec, k: string): Rec => (isRec(o[k]) ? (o[k] as Rec) : {});
const mid = (v: unknown): number | null =>
  Array.isArray(v) && v.length === 2 && typeof v[0] === "number" && typeof v[1] === "number" ? (v[0] + v[1]) / 2 : null;

/** Segment ids drift between "7" (number) and "T07-S07" (string). Both normalise to "T07-S07". */
export function normaliseSegmentId(circuitId: string, raw: unknown): string {
  if (typeof raw === "number") return `${circuitId}-S${String(raw).padStart(2, "0")}`;
  if (typeof raw === "string") {
    if (/^\d+$/.test(raw)) return `${circuitId}-S${raw.padStart(2, "0")}`;
    return raw;
  }
  return `${circuitId}-S??`;
}

export function normaliseCircuit(raw: unknown): DraftCircuit {
  if (!isRec(raw)) throw new Error("circuit is not an object");
  const id = str(raw, "id") ?? "T??";
  const layout = rec(raw, "layout");
  const elev = rec(raw, "elevation_and_altitude");
  const climate = rec(raw, "climate");
  const perf = rec(raw, "performance_estimates");
  const overtaking = rec(raw, "overtaking");
  const schema: "rich" | "compact" = "start_line_altitude_m_above_sea_level" in elev ? "rich" : "compact";

  const segments: DraftSegment[] = [];
  const rawSegs = Array.isArray(raw["segments"]) ? raw["segments"] : [];
  for (const s of rawSegs) {
    if (!isRec(s)) continue;
    const kind: SegmentKind = s["type"] === "corner" ? "corner" : "straight";
    const turnRaw = s["turn"];
    segments.push({
      id: normaliseSegmentId(id, s["id"]),
      name: str(s, "name") ?? "",
      kind,
      lengthM: num(s, "length_m") ?? 0,
      radiusM: num(s, "radius_m"),
      angleDeg: num(s, "angle_deg") === null ? null : Math.abs(num(s, "angle_deg") as number),
      turn: turnRaw === "left" || turnRaw === "right" ? turnRaw : null,
      elevationChangeM: num(s, "elevation_change_m") ?? 0,
      widthM: num(s, "width_m") ?? 0,
      apexKmh: num(s, "typical_apex_speed_kmh"),
      drs: s["drs"] === true,
      braking: num(s, "braking_zone_intensity_0_10", "braking_zone_intensity_0_to_10"),
      overtaking: num(s, "overtaking_chance_0_10", "overtaking_chance_0_to_10"),
    });
  }

  const refs: { where: string; id: string }[] = [];
  const pit = rec(raw, "pit_lane");
  for (const k of ["entry_segment_id", "exit_segment_id"]) if (pit[k] !== undefined) refs.push({ where: `pit_lane.${k}`, id: normaliseSegmentId(id, pit[k]) });
  const best = overtaking["best_overtaking_segment_ids"];
  if (Array.isArray(best)) for (const b of best) refs.push({ where: "overtaking.best_overtaking_segment_ids", id: normaliseSegmentId(id, b) });
  const scenery = raw["scenery_zones"];
  if (Array.isArray(scenery)) for (const z of scenery) if (isRec(z) && z["after_segment_id"] !== undefined) refs.push({ where: "scenery_zones.after_segment_id", id: normaliseSegmentId(id, z["after_segment_id"]) });

  let drsZones: DraftCircuit["drsZones"] = null;
  let drsZoneCount = 0;
  const dz = overtaking["drs_zones"];
  if (Array.isArray(dz)) {
    drsZones = dz.filter(isRec).map((z) => ({ startSegmentId: normaliseSegmentId(id, z["start_segment_id"]), lengthM: num(z, "length_m") ?? 0 }));
    drsZoneCount = drsZones.length;
  } else if (typeof dz === "number") drsZoneCount = dz;

  const temp = mid(climate["air_temp_c_range"]) ?? mid(climate["typical_air_temperature_c"]) ?? 25;
  return {
    id,
    name: str(raw, "name") ?? id,
    archetype: str(raw, "archetype") ?? "?",
    schema,
    direction: layout["direction"] === "anticlockwise" ? "anticlockwise" : "clockwise",
    lapLengthM: num(layout, "lap_length_m") ?? 0,
    raceLaps: num(layout, "race_laps") ?? 0,
    claimedCorners: num(layout, "corner_count") ?? 0,
    widthMinM: num(layout, "width_m_min") ?? 0,
    widthMaxM: num(layout, "width_m_max") ?? 0,
    altitudeM: num(elev, "start_line_altitude_m_above_sea_level", "altitude_m") ?? 0,
    airTempC: temp,
    claimedRangeM: num(elev, "elevation_range_m") ?? (num(elev, "highest_point_m") !== null && num(elev, "lowest_point_m") !== null ? (num(elev, "highest_point_m") as number) - (num(elev, "lowest_point_m") as number) : null),
    topSpeedKmh: num(perf, "top_speed_kmh") ?? 0,
    lapTimeS: num(perf, "est_lap_time_s", "estimated_qualifying_lap_time_s"),
    avgSpeedKmh: num(perf, "avg_speed_kmh", "average_lap_speed_kmh"),
    drsZoneCount,
    drsZones,
    referencedSegmentIds: refs,
    segments,
  };
}

// ---------------------------------------------------------------- geometry

export interface Walk {
  /** Straight distance between the end and the start of the loop, in metres. */
  closureGapM: number;
  /** Signed total heading change in degrees, right turns positive. */
  signedTurnDeg: number;
  /** Sampled centreline, one point per segment end, starting at the origin. */
  points: { x: number; y: number }[];
  extentM: { width: number; height: number };
}

/** Walk the segments with a turtle (straights by length, corners as exact arcs of radius and angle). */
export function walkCircuit(segments: readonly DraftSegment[]): Walk {
  let x = 0;
  let y = 0;
  let h = 0;
  let signed = 0;
  const points = [{ x, y }];
  for (const s of segments) {
    if (s.kind === "straight" || s.radiusM === null || s.angleDeg === null || s.turn === null) {
      x += s.lengthM * Math.cos(h);
      y += s.lengthM * Math.sin(h);
    } else {
      const sign = s.turn === "left" ? 1 : -1;
      const dTheta = sign * (s.angleDeg * Math.PI) / 180;
      const rs = sign * s.radiusM;
      x += rs * (Math.sin(h + dTheta) - Math.sin(h));
      y -= rs * (Math.cos(h + dTheta) - Math.cos(h));
      h += dTheta;
      signed += -sign * s.angleDeg; // right positive
    }
    points.push({ x, y });
  }
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  return {
    closureGapM: Math.hypot(x, y),
    signedTurnDeg: signed,
    points,
    extentM: { width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) },
  };
}

/** Cumulative elevation profile in metres relative to the start line, one value per segment end. */
export function elevationProfile(segments: readonly DraftSegment[]): number[] {
  const out = [0];
  let z = 0;
  for (const s of segments) {
    z += s.elevationChangeM;
    out.push(z);
  }
  return out;
}

// ---------------------------------------------------------------- car model for corner speeds

export interface CornerCar {
  massKg: number;
  liftAreaFrontM2: number;
  liftAreaRearM2: number;
  staticFrontFraction: number;
  /** Friction coefficient per tyre: p1 + p2 * load in newtons. */
  front: { p1: number; p2: number };
  rear: { p1: number; p2: number };
}

export const G = 9.80665;

/** Air density from altitude (metres) and air temperature (Celsius), standard atmosphere pressure. */
export function airDensity(altitudeM: number, airTempC: number): number {
  const pressure = 101325 * Math.pow(1 - 2.25577e-5 * altitudeM, 5.25588);
  return pressure / (287.05 * (airTempC + 273.15));
}

/** Highest steady-state speed (m/s) a car can hold on a flat circle of this radius. Indicative: no load transfer, no banking. */
export function maxCornerSpeed(car: CornerCar, radiusM: number, rho: number): number {
  const lateral = (v: number): number => {
    const q = 0.5 * rho * v * v;
    const wFront = car.massKg * G * car.staticFrontFraction + q * car.liftAreaFrontM2;
    const wRear = car.massKg * G * (1 - car.staticFrontFraction) + q * car.liftAreaRearM2;
    const tyre = (w: number, m: { p1: number; p2: number }): number => {
      const perTyre = w / 2;
      return 2 * Math.max(0.2, m.p1 + m.p2 * perTyre) * perTyre;
    };
    return (tyre(wFront, car.front) + tyre(wRear, car.rear)) / car.massKg;
  };
  let lo = 1;
  let hi = 200;
  for (let i = 0; i < 80; i++) {
    const v = (lo + hi) / 2;
    if ((v * v) / radiusM > lateral(v)) hi = v;
    else lo = v;
  }
  return lo;
}

/** Radius (m) at which a given speed (m/s) is exactly the limit. */
export function radiusForSpeed(car: CornerCar, speedMs: number, rho: number): number {
  const q = 0.5 * rho * speedMs * speedMs;
  const wFront = car.massKg * G * car.staticFrontFraction + q * car.liftAreaFrontM2;
  const wRear = car.massKg * G * (1 - car.staticFrontFraction) + q * car.liftAreaRearM2;
  const fy = (w: number, m: { p1: number; p2: number }): number => 2 * Math.max(0.2, m.p1 + m.p2 * (w / 2)) * (w / 2);
  const a = (fy(wFront, car.front) + fy(wRear, car.rear)) / car.massKg;
  return (speedMs * speedMs) / a;
}

// ---------------------------------------------------------------- checks

export interface CheckOptions {
  car: CornerCar;
  /** Power-limited top speed model inputs. */
  powerW: number;
  dragAreaM2: number;
  dragAreaDrsM2: number;
}

const pct = (a: number, b: number): number => (b === 0 ? Infinity : Math.abs(a - b) / Math.abs(b));
const round = (v: number, d = 1): number => Math.round(v * 10 ** d) / 10 ** d;
const median = (a: number[]): number => {
  if (a.length === 0) return NaN;
  const s = [...a].sort((p, q) => p - q);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? (s[m] as number) : ((s[m - 1] as number) + (s[m] as number)) / 2;
};

export interface CircuitReport {
  circuit: DraftCircuit;
  findings: Finding[];
  metrics: {
    sumLengthM: number;
    lengthErrorPct: number;
    corners: number;
    signedTurnDeg: number;
    closureGapM: number;
    closureGapPctOfLap: number;
    netElevationM: number;
    profileRangeM: number;
    maxGradientPct: number;
    longestStraightM: number;
    raceDistanceKm: number;
    apexRatioMedian: number;
    apexImpossible: number;
    apexSlow: number;
    arcMismatch: number;
    turnsLeft: number;
    turnsRight: number;
    maxCornerAngleDeg: number;
    minRadiusM: number;
    minApexKmh: number;
    maxApexKmh: number;
    impliedLapTimeS: number | null;
    powerLimitedTopKmh: number;
  };
}

export function checkCircuit(c: DraftCircuit, opt: CheckOptions): CircuitReport {
  const findings: Finding[] = [];
  const add = (severity: Finding["severity"], code: string, message: string): void => {
    findings.push({ circuit: c.id, severity, code, message });
  };
  const segs = c.segments;
  const corners = segs.filter((s) => s.kind === "corner");

  // 1 lengths
  const sumLen = segs.reduce((a, s) => a + s.lengthM, 0);
  const lenErr = pct(sumLen, c.lapLengthM);
  if (lenErr > 0.005) add("error", "LENGTH_SUM", `segments add up to ${round(sumLen, 0)} m but the lap is stated as ${c.lapLengthM} m (${round(lenErr * 100)}% off)`);
  else if (lenErr > 0.001) add("warn", "LENGTH_SUM", `segments add up to ${round(sumLen, 0)} m, lap stated ${c.lapLengthM} m (${round(lenErr * 100, 2)}% off)`);

  // 2 arc length of corners
  let arcMismatch = 0;
  for (const s of corners) {
    if (s.radiusM === null || s.angleDeg === null) {
      add("error", "CORNER_FIELDS", `${s.id} is a corner without radius or angle`);
      continue;
    }
    if (s.turn === null) add("error", "CORNER_TURN", `${s.id} is a corner without a turn direction`);
    const arc = (s.radiusM * s.angleDeg * Math.PI) / 180;
    if (pct(arc, s.lengthM) > 0.05) arcMismatch++;
  }
  if (arcMismatch > 0) add("warn", "ARC_LENGTH", `${arcMismatch} of ${corners.length} corners have a length that differs more than 5% from radius x angle`);

  // 3 corner counts
  if (corners.length !== c.claimedCorners) add("warn", "CORNER_COUNT", `${corners.length} corner segments but layout.corner_count says ${c.claimedCorners}`);

  // 4 heading and closure
  const walk = walkCircuit(segs);
  const wantSign = c.direction === "clockwise" ? 1 : -1;
  if (Math.abs(Math.abs(walk.signedTurnDeg) - 360) > 5) add("error", "HEADING_SUM", `corners turn ${round(walk.signedTurnDeg, 0)} degrees in total (right positive); a closed loop needs +-360`);
  else if (Math.sign(walk.signedTurnDeg) !== wantSign) add("error", "DIRECTION", `stated ${c.direction} but the corners turn ${walk.signedTurnDeg > 0 ? "clockwise" : "anticlockwise"}`);
  const gapPct = walk.closureGapM / Math.max(1, c.lapLengthM);
  if (walk.closureGapM > 0.02 * c.lapLengthM) add("error", "CLOSURE", `walking the segments leaves a gap of ${round(walk.closureGapM, 0)} m (${round(gapPct * 100)}% of the lap) between finish and start`);
  else if (walk.closureGapM > 0.005 * c.lapLengthM) add("warn", "CLOSURE", `closure gap ${round(walk.closureGapM, 0)} m (${round(gapPct * 100, 2)}% of the lap)`);

  // 5 elevation
  const profile = elevationProfile(segs);
  const net = profile[profile.length - 1] as number;
  const profRange = Math.max(...profile) - Math.min(...profile);
  if (Math.abs(net) > 5) add("error", "ELEV_NET", `elevation changes add up to ${round(net)} m, a closed lap must return to 0`);
  else if (Math.abs(net) > 1) add("warn", "ELEV_NET", `elevation changes add up to ${round(net)} m`);
  if (c.claimedRangeM !== null && Math.abs(profRange - c.claimedRangeM) > Math.max(3, 0.25 * c.claimedRangeM)) add("warn", "ELEV_RANGE", `profile range ${round(profRange)} m vs stated ${c.claimedRangeM} m`);
  let maxGrad = 0;
  let maxGradId = "";
  for (const s of segs) {
    if (s.lengthM <= 0) continue;
    const g = Math.abs(s.elevationChangeM) / s.lengthM;
    if (g > maxGrad) {
      maxGrad = g;
      maxGradId = s.id;
    }
  }
  if (maxGrad > 0.12) add("error", "GRADIENT", `${maxGradId} climbs or drops at ${round(maxGrad * 100)}% (anything above ~12% is not a racing circuit)`);
  else if (maxGrad > 0.08) add("warn", "GRADIENT", `${maxGradId} gradient ${round(maxGrad * 100)}%`);

  // 6 corner speeds against the car model
  const rho = airDensity(c.altitudeM, c.airTempC);
  const ratios: number[] = [];
  let impossible = 0;
  let slow = 0;
  for (const s of corners) {
    if (s.radiusM === null || s.apexKmh === null) continue;
    const vMax = maxCornerSpeed(opt.car, s.radiusM, rho) * 3.6;
    const ratio = s.apexKmh / vMax;
    ratios.push(ratio);
    if (ratio > 1.02) impossible++;
    if (ratio < 0.6) slow++;
  }
  const apexMedian = median(ratios);
  if (impossible > 0) add("error", "APEX_TOO_FAST", `${impossible} corners state an apex speed above what the car can hold at that radius`);
  if (slow > 0) add("warn", "APEX_TOO_SLOW", `${slow} of ${ratios.length} corners are stated below 60% of the speed the car could hold at that radius (median ${round(apexMedian * 100, 0)}%): radius or speed is wrong`);

  // 7 lap time, average speed, top speed, race distance
  const impliedLap = c.lapTimeS;
  if (c.lapTimeS !== null && c.avgSpeedKmh !== null) {
    const avg = c.lapLengthM / c.lapTimeS * 3.6;
    if (pct(avg, c.avgSpeedKmh) > 0.03) add("warn", "AVG_SPEED", `lap ${c.lapLengthM} m in ${c.lapTimeS} s is ${round(avg)} km/h, stated ${c.avgSpeedKmh} km/h`);
  }
  const vTopDrs = Math.cbrt(opt.powerW / (0.5 * rho * opt.dragAreaDrsM2)) * 3.6;
  const vTop = Math.cbrt(opt.powerW / (0.5 * rho * opt.dragAreaM2)) * 3.6;
  if (c.topSpeedKmh > vTopDrs * 1.03) add("warn", "TOP_SPEED", `stated top speed ${c.topSpeedKmh} km/h is above the ${round(vTopDrs, 0)} km/h the power unit can reach with DRS open at this altitude`);
  const raceKm = (c.raceLaps * c.lapLengthM) / 1000;
  if (raceKm < 300 || raceKm > 325) add(c.id === "T03" || c.archetype === "street" ? "info" : "warn", "RACE_DISTANCE", `${c.raceLaps} laps x ${c.lapLengthM} m = ${round(raceKm)} km, target is about 305 km`);

  // 8 widths
  const outOfWidth = segs.filter((s) => s.widthM > 0 && (s.widthM < c.widthMinM - 0.5 || s.widthM > c.widthMaxM + 0.5)).length;
  if (outOfWidth > 0) add("warn", "WIDTH_RANGE", `${outOfWidth} segments are outside the stated width range ${c.widthMinM}-${c.widthMaxM} m`);

  // 9 references and DRS
  const ids = new Set(segs.map((s) => s.id));
  const bad = c.referencedSegmentIds.filter((r) => !ids.has(r.id));
  if (bad.length > 0) add("error", "BAD_REFERENCE", `${bad.length} references point at segments that do not exist (${[...new Set(bad.map((b) => b.where))].join(", ")})`);
  const drsSegs = segs.filter((s) => s.drs);
  if (drsSegs.some((s) => s.kind === "corner")) add("warn", "DRS_ON_CORNER", `${drsSegs.filter((s) => s.kind === "corner").length} corner segments are flagged as DRS zones`);
  if (c.drsZones !== null) {
    for (const z of c.drsZones) {
      const start = segs.find((s) => s.id === z.startSegmentId);
      if (!start) continue;
      if (start.kind !== "straight") add("warn", "DRS_START", `a DRS zone starts at ${start.id}, which is a corner`);
      else if (z.lengthM > start.lengthM + 1) add("warn", "DRS_LENGTH", `DRS zone of ${z.lengthM} m starts on ${start.id}, which is only ${start.lengthM} m long`);
    }
  }
  // runs of consecutive drs segments
  let runs = 0;
  segs.forEach((s, i) => {
    const prev = segs[(i + segs.length - 1) % segs.length] as DraftSegment;
    if (s.drs && !prev.drs) runs++;
  });
  if (c.drsZoneCount > 0 && runs !== c.drsZoneCount) add("info", "DRS_COUNT", `${c.drsZoneCount} DRS zones stated, ${runs} runs of flagged segments`);

  // 10 variety inside one circuit
  const left = corners.filter((s) => s.turn === "left").length;
  const right = corners.filter((s) => s.turn === "right").length;
  if (corners.length >= 6 && (left === 0 || right === 0)) add("warn", "ONE_DIRECTION", `all ${corners.length} corners turn ${left === 0 ? "right" : "left"}: the layout can only be a rounded blob, real circuits mix left and right`);
  const maxAngle = Math.max(0, ...corners.map((s) => s.angleDeg ?? 0));
  if (corners.length >= 6 && maxAngle < 90) add("warn", "NO_SLOW_CORNER", `the sharpest corner turns only ${maxAngle} degrees: no hairpin, no real braking zone`);
  if (c.altitudeM > 1000 && profRange < 20) add("info", "FLAT_MOUNTAIN", `altitude ${c.altitudeM} m but the profile only varies ${round(profRange)} m`);

  const longest = Math.max(0, ...segs.filter((s) => s.kind === "straight").map((s) => s.lengthM));
  return {
    circuit: c,
    findings,
    metrics: {
      sumLengthM: sumLen,
      lengthErrorPct: lenErr * 100,
      corners: corners.length,
      signedTurnDeg: walk.signedTurnDeg,
      closureGapM: walk.closureGapM,
      closureGapPctOfLap: gapPct * 100,
      netElevationM: net,
      profileRangeM: profRange,
      maxGradientPct: maxGrad * 100,
      longestStraightM: longest,
      raceDistanceKm: raceKm,
      apexRatioMedian: apexMedian,
      apexImpossible: impossible,
      apexSlow: slow,
      arcMismatch,
      turnsLeft: corners.filter((s) => s.turn === "left").length,
      turnsRight: corners.filter((s) => s.turn === "right").length,
      maxCornerAngleDeg: Math.max(0, ...corners.map((s) => s.angleDeg ?? 0)),
      minRadiusM: Math.min(...corners.map((s) => s.radiusM ?? Infinity)),
      minApexKmh: Math.min(...corners.map((s) => s.apexKmh ?? Infinity)),
      maxApexKmh: Math.max(0, ...corners.map((s) => s.apexKmh ?? 0)),
      impliedLapTimeS: impliedLap,
      powerLimitedTopKmh: vTop,
    },
  };
}

export interface MixReport {
  archetypes: Record<string, number>;
  directions: Record<string, number>;
  altitudeMinM: number;
  altitudeMaxM: number;
  highAltitude: number;
  lapMinM: number;
  lapMaxM: number;
  longStraights: { id: string; lengthM: number }[];
  bigElevation: string[];
}

export function mixReport(reports: readonly CircuitReport[]): MixReport {
  const archetypes: Record<string, number> = {};
  const directions: Record<string, number> = {};
  for (const r of reports) {
    archetypes[r.circuit.archetype] = (archetypes[r.circuit.archetype] ?? 0) + 1;
    directions[r.circuit.direction] = (directions[r.circuit.direction] ?? 0) + 1;
  }
  const alt = reports.map((r) => r.circuit.altitudeM);
  const lap = reports.map((r) => r.circuit.lapLengthM);
  return {
    archetypes,
    directions,
    altitudeMinM: Math.min(...alt),
    altitudeMaxM: Math.max(...alt),
    highAltitude: alt.filter((a) => a > 1000).length,
    lapMinM: Math.min(...lap),
    lapMaxM: Math.max(...lap),
    longStraights: reports.flatMap((r) => r.circuit.segments.filter((s) => s.kind === "straight" && s.lengthM > 1200).map((s) => ({ id: s.id, lengthM: s.lengthM }))),
    bigElevation: reports.filter((r) => r.metrics.profileRangeM >= 40).map((r) => r.circuit.id),
  };
}

/** Checks that need more than one circuit: copies of the same recipe under different names. */
export function crossChecks(reports: readonly CircuitReport[]): Finding[] {
  const out: Finding[] = [];
  const groups = new Map<string, string[]>();
  for (const r of reports) {
    const corners = r.circuit.segments.filter((s) => s.kind === "corner");
    if (corners.length === 0) continue;
    const sig = corners.map((s) => `${s.angleDeg}${s.turn?.[0] ?? "?"}`).join(",");
    groups.set(sig, [...(groups.get(sig) ?? []), r.circuit.id]);
  }
  for (const ids of groups.values()) {
    if (ids.length > 1) out.push({ circuit: ids.join(" "), severity: "warn", code: "SAME_RECIPE", message: `${ids.length} circuits share an identical sequence of corner angles and turn directions` });
  }
  const apexGroups = new Map<string, string[]>();
  for (const r of reports) {
    const sig = r.circuit.segments.filter((s) => s.kind === "corner").slice(0, 6).map((s) => s.apexKmh).join(",");
    if (sig.length > 0) apexGroups.set(sig, [...(apexGroups.get(sig) ?? []), r.circuit.id]);
  }
  for (const [sig, ids] of apexGroups) {
    if (ids.length > 1) out.push({ circuit: ids.join(" "), severity: "warn", code: "SAME_APEX_PATTERN", message: `${ids.length} circuits start with the same six apex speeds (${sig})` });
  }
  return out;
}
