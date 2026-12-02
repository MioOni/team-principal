// File loading for the circuit tools (Node only, never imported by the sim or the game).

import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { getValue } from "../sim/data.ts";
import { normaliseCircuit, type CheckOptions, type DraftCircuit } from "./draft.ts";

/** Reads every .json file in a folder. A file may hold one circuit, an array, or an object with a "circuits" array. */
export function loadDrafts(dir: string): DraftCircuit[] {
  const out: DraftCircuit[] = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    const parsed: unknown = JSON.parse(readFileSync(join(dir, file), "utf8"));
    const list: unknown[] = Array.isArray(parsed)
      ? parsed
      : typeof parsed === "object" && parsed !== null && Array.isArray((parsed as { circuits?: unknown }).circuits)
        ? (parsed as { circuits: unknown[] }).circuits
        : [parsed];
    for (const item of list) out.push(normaliseCircuit(item));
  }
  return out.sort((a, b) => a.id.localeCompare(b.id));
}

/** Era 1 car constants for the corner-speed and top-speed checks, read from the data bundle. */
export function carOptions(eraBundlePath: string): CheckOptions {
  const era: unknown = JSON.parse(readFileSync(eraBundlePath, "utf8"));
  const tm = (p: string): { p1: number; p2: number } => getValue<{ p1: number; p2: number }>(era, p);
  return {
    car: {
      massKg: getValue(era, "car.mass"),
      liftAreaFrontM2: getValue(era, "car.liftAreaFront"),
      liftAreaRearM2: getValue(era, "car.liftAreaRear"),
      staticFrontFraction: getValue(era, "car.staticFrontWeightFraction"),
      front: tm("car.tyreModelFront"),
      rear: tm("car.tyreModelRear"),
    },
    powerW: (getValue<number>(era, "powerUnit.iceMaxPower") + getValue<number>(era, "powerUnit.mgukPower")) * 1000,
    dragAreaM2: getValue(era, "car.dragArea"),
    dragAreaDrsM2: getValue(era, "car.dragAreaDrsOpen"),
  };
}
