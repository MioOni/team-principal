// The on-disk format of a circuit (data/tracks/<id>.json) and a validating reader.
// A track file holds the exact geometry the sim drives, plus the character sheet the game and the UI read.

import type { ElevationKey, SegmentSpec, TrackLayout } from "./track.ts";

export interface SceneryZone {
  readonly atM: number;
  readonly lengthM: number;
  readonly side: "left" | "right" | "both";
  readonly kind: string;
  readonly size: string;
  readonly note?: string;
}

export interface TrackSummary {
  readonly lapLengthM: number;
  readonly corners: number;
  readonly longestStraightM: number;
  readonly elevationRangeM: number;
  readonly drsZones: number;
  readonly raceLaps: number;
  readonly raceDistanceKm: number;
}

export interface TrackFile {
  readonly format: "track-v1";
  readonly id: string;
  readonly name: string;
  readonly layout: TrackLayout;
  readonly summary: TrackSummary;
  readonly scenery: readonly SceneryZone[];
  readonly pit: { readonly entryAtM: number; readonly exitAtM: number; readonly lengthM: number; readonly speedLimitKmh: number; readonly timeLossS: number };
  /** Design apex speed in km/h per segment (0 for straights), what the radii were derived from. */
  readonly apexKmh: readonly number[];
  /** Free-form character sheet (archetype, setting, climate, demands, surface, strengths and weaknesses). */
  readonly character: Readonly<Record<string, unknown>>;
  readonly provenance: Readonly<Record<string, unknown>>;
}

const isRec = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

function need<T>(cond: boolean, msg: string): asserts cond {
  if (!cond) throw new Error(`track file: ${msg}`);
}

export function parseTrackFile(raw: unknown): TrackFile {
  need(isRec(raw), "not an object");
  need(raw["format"] === "track-v1", "unknown format");
  const layout = raw["layout"];
  need(isRec(layout), "layout missing");
  const segs = layout["segments"];
  need(Array.isArray(segs) && segs.length >= 4, "segments missing");
  const segments: SegmentSpec[] = segs.map((s, i) => {
    need(isRec(s), `segment ${i} is not an object`);
    if (s["kind"] === "straight") {
      need(typeof s["lengthM"] === "number" && s["lengthM"] > 0, `segment ${i}: bad length`);
      return { kind: "straight", lengthM: s["lengthM"], ...(typeof s["name"] === "string" ? { name: s["name"] } : {}), ...(s["drs"] === true ? { drs: true } : {}) };
    }
    need(s["kind"] === "corner", `segment ${i}: kind must be straight or corner`);
    need(typeof s["radiusM"] === "number" && s["radiusM"] > 0 && typeof s["angleDeg"] === "number" && s["angleDeg"] > 0, `segment ${i}: bad radius or angle`);
    need(s["turn"] === "left" || s["turn"] === "right", `segment ${i}: bad turn`);
    return { kind: "corner", radiusM: s["radiusM"], angleDeg: s["angleDeg"], turn: s["turn"], ...(typeof s["name"] === "string" ? { name: s["name"] } : {}) };
  });
  const elev = layout["elevation"];
  need(Array.isArray(elev), "elevation missing");
  const elevation: ElevationKey[] = elev.map((k, i) => {
    need(isRec(k) && typeof k["atM"] === "number" && typeof k["heightM"] === "number", `elevation key ${i} is bad`);
    return { atM: k["atM"] as number, heightM: k["heightM"] as number };
  });
  need(typeof layout["widthM"] === "number" && typeof layout["altitudeM"] === "number" && typeof layout["airTempC"] === "number", "layout numbers missing");
  need(typeof raw["id"] === "string" && typeof raw["name"] === "string", "id or name missing");
  need(isRec(raw["summary"]) && isRec(raw["pit"]) && Array.isArray(raw["scenery"]) && Array.isArray(raw["apexKmh"]), "summary, pit, scenery or apexKmh missing");
  return {
    format: "track-v1",
    id: raw["id"],
    name: raw["name"],
    layout: { id: raw["id"], name: raw["name"], segments, elevation, widthM: layout["widthM"], altitudeM: layout["altitudeM"], airTempC: layout["airTempC"] },
    summary: raw["summary"] as unknown as TrackSummary,
    scenery: raw["scenery"] as SceneryZone[],
    pit: raw["pit"] as unknown as TrackFile["pit"],
    apexKmh: raw["apexKmh"] as number[],
    character: isRec(raw["character"]) ? raw["character"] : {},
    provenance: isRec(raw["provenance"]) ? raw["provenance"] : {},
  };
}
