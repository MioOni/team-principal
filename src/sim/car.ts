// The car as the lap-time solver sees it: about 20 numbers, all read from the era bundle.
// Nothing here is a game constant. Change the bundle, change the car.

import { getValue } from "./data.ts";

export interface TyreCurve {
  /** Friction coefficient per tyre is p1 + p2 * Fz (Fz in newtons, p2 negative: grip per newton falls with load). */
  readonly p1: number;
  readonly p2: number;
}

export interface CarParams {
  /** Mass in kg with driver, without race fuel. Add fuel with withFuel(). */
  readonly massKg: number;
  readonly wheelbaseM: number;
  readonly trackWidthM: number;
  readonly comHeightM: number;
  readonly staticFrontFraction: number;
  /** Drag area with the DRS flap closed and open, in m^2 (the wing level scales both). */
  readonly dragAreaM2: number;
  readonly dragAreaDrsM2: number;
  /** Lift area (negative lift = downforce per dynamic pressure), front and rear axle, in m^2. */
  readonly liftAreaFrontM2: number;
  readonly liftAreaRearM2: number;
  readonly rollingResistance: number;
  readonly frontTyre: TyreCurve;
  readonly rearTyre: TyreCurve;
  readonly longToLat: number;
  /** Multiplier on tyre grip: 1 is the reference, 1.01 is one percent more grip. */
  readonly gripScale: number;
  readonly icePowerW: number;
  readonly mgukPowerW: number;
  readonly drivetrainEfficiency: number;
  readonly energyDeployPerLapJ: number;
  readonly rollTransferFrontShare: number;
  readonly wingLevel: number;
  readonly wingLevelDefault: number;
  readonly wingLevelMin: number;
  readonly wingLevelMax: number;
  readonly wingLiftPerLevel: number;
  readonly wingLiftCurvature: number;
  readonly wingDragPerLevel: number;
  readonly wingDragCurvature: number;
  readonly maxSpeedMs: number;
}

export function carFromEra(bundle: unknown): CarParams {
  const v = <T = number>(path: string): T => getValue<T>(bundle, path);
  const range = v<[number, number]>("aero.wingLevelRange");
  return {
    massKg: v("car.mass"),
    wheelbaseM: v("car.wheelbase"),
    trackWidthM: v("car.trackWidth"),
    comHeightM: v("car.comHeight"),
    staticFrontFraction: v("car.staticFrontWeightFraction"),
    dragAreaM2: v("car.dragArea"),
    dragAreaDrsM2: v("car.dragAreaDrsOpen"),
    liftAreaFrontM2: v("car.liftAreaFront"),
    liftAreaRearM2: v("car.liftAreaRear"),
    rollingResistance: v("car.rollingResistance"),
    frontTyre: v<TyreCurve>("car.tyreModelFront"),
    rearTyre: v<TyreCurve>("car.tyreModelRear"),
    longToLat: v("solver.tyreLongToLatRatio"),
    gripScale: 1,
    icePowerW: v<number>("powerUnit.iceMaxPower") * 1000,
    mgukPowerW: v<number>("powerUnit.mgukPower") * 1000,
    drivetrainEfficiency: v("solver.drivetrainEfficiency"),
    energyDeployPerLapJ: v<number>("powerUnit.energyDeployPerLapMax") * 1e6,
    rollTransferFrontShare: v("solver.rollTransferFrontShare"),
    wingLevel: v("aero.wingLevelDefault"),
    wingLevelDefault: v("aero.wingLevelDefault"),
    wingLevelMin: range[0],
    wingLevelMax: range[1],
    wingLiftPerLevel: v("aero.wingLiftPerLevel"),
    wingLiftCurvature: v("aero.wingLiftCurvature"),
    wingDragPerLevel: v("aero.wingDragPerLevel"),
    wingDragCurvature: v("aero.wingDragCurvature"),
    maxSpeedMs: v("solver.maxSpeed"),
  };
}

export const withFuel = (car: CarParams, fuelKg: number): CarParams => ({ ...car, massKg: car.massKg + fuelKg });
export const withMass = (car: CarParams, massKg: number): CarParams => ({ ...car, massKg });
export const withGrip = (car: CarParams, gripScale: number): CarParams => ({ ...car, gripScale });
/** Scale the drag area (DRS open and closed) by k: 0.99 is one percent less drag. */
export const withDragScale = (car: CarParams, k: number): CarParams => ({
  ...car,
  dragAreaM2: car.dragAreaM2 * k,
  dragAreaDrsM2: car.dragAreaDrsM2 * k,
});
/** Scale the downforce (lift area, both axles) by k, leaving drag alone: 1.01 is one percent more downforce. */
export const withDownforceScale = (car: CarParams, k: number): CarParams => ({
  ...car,
  liftAreaFrontM2: car.liftAreaFrontM2 * k,
  liftAreaRearM2: car.liftAreaRearM2 * k,
});
/** Add engine power in watts (negative to take it away). The MGU-K is unchanged. */
export const withIcePower = (car: CarParams, deltaW: number): CarParams => ({ ...car, icePowerW: car.icePowerW + deltaW });
export const withWing = (car: CarParams, level: number): CarParams => ({
  ...car,
  wingLevel: Math.min(car.wingLevelMax, Math.max(car.wingLevelMin, level)),
});

/**
 * Lift and drag factors for the current wing level (1 at the default level). Lift and drag move together: lift gives
 * diminishing returns as the wing angle grows, drag grows faster than linearly.
 */
export function wingFactors(car: CarParams): { lift: number; drag: number } {
  const s = car.wingLevel - car.wingLevelDefault;
  return {
    lift: 1 + car.wingLiftPerLevel * s - car.wingLiftCurvature * s * s,
    drag: 1 + car.wingDragPerLevel * s + car.wingDragCurvature * s * s,
  };
}

export const GRAVITY = 9.80665;

/** Air density from altitude (m) and air temperature (Celsius), standard-atmosphere pressure. */
export function airDensity(altitudeM: number, airTempC: number): number {
  const pressure = 101325 * Math.pow(1 - 2.25577e-5 * altitudeM, 5.25588);
  return pressure / (287.05 * (airTempC + 273.15));
}
