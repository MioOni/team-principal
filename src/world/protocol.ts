// Message protocol between the main thread (UI and renderer) and the world simulation worker. Types only.
//
// Rules:
//  - The worker owns all simulation state. The main thread sends commands and reads snapshots. It never mutates state.
//  - Commands are structured parameters (a choice, a number), never free text, so a seed plus the command log replays
//    the same game.
//  - Every message carries `v`, the protocol version, so a stale worker or a stale save is caught early.
//  - Snapshots are plain data and safe to transfer. Times are sim seconds, distances are metres along the track.

export const PROTOCOL_VERSION = 1;

/** Game speed multiplier. 0 is paused. */
export type GameSpeed = 0 | 1 | 2 | 4 | 8 | 16;

export interface CarSnapshot {
  readonly id: string;
  readonly teamId: string;
  readonly position: number; // 1 = leader
  /** Distance travelled along the circuit's racing line this lap, in metres. */
  readonly distance: number;
  readonly lap: number;
  /** Cosmetic until slice 3a gives cars a real lateral position. Metres, positive to the left of the racing line. */
  readonly lateralOffset: number;
  readonly speed: number; // m/s
  readonly inPit: boolean;
  readonly retired: boolean;
}

export interface Snapshot {
  readonly tick: number;
  readonly simTime: number; // seconds since the session started
  readonly cars: readonly CarSnapshot[];
}

export interface RaceEvent {
  readonly tick: number;
  readonly kind: "pit" | "overtake" | "incident" | "safety-car" | "retirement" | "fastest-lap" | "weather" | "info";
  readonly carIds: readonly string[];
  /** Short line for the event strip. The wording is built from state by the UI layer. */
  readonly text: string;
}

// ---- Main thread to worker -------------------------------------------------------------------------------------

export type PlayerCommand =
  | { readonly type: "pit-call"; readonly carId: string; readonly compound: string; readonly lapsFromNow: number }
  | { readonly type: "set-pace-mode"; readonly carId: string; readonly mode: "push" | "balanced" | "save" }
  | { readonly type: "team-order"; readonly order: "hold-position" | "let-through" | "free-to-race"; readonly carId: string };

export type ToWorker =
  | { readonly v: typeof PROTOCOL_VERSION; readonly kind: "init"; readonly seed: string; readonly eraId: string; readonly save?: unknown }
  | { readonly v: typeof PROTOCOL_VERSION; readonly kind: "set-speed"; readonly speed: GameSpeed }
  | { readonly v: typeof PROTOCOL_VERSION; readonly kind: "command"; readonly command: PlayerCommand }
  | { readonly v: typeof PROTOCOL_VERSION; readonly kind: "request-save" }
  | { readonly v: typeof PROTOCOL_VERSION; readonly kind: "shutdown" };

// ---- Worker to main thread -------------------------------------------------------------------------------------

export type FromWorker =
  | { readonly v: typeof PROTOCOL_VERSION; readonly kind: "ready"; readonly eraId: string }
  | { readonly v: typeof PROTOCOL_VERSION; readonly kind: "snapshot"; readonly snapshot: Snapshot }
  | { readonly v: typeof PROTOCOL_VERSION; readonly kind: "events"; readonly events: readonly RaceEvent[] }
  | { readonly v: typeof PROTOCOL_VERSION; readonly kind: "save"; readonly save: unknown }
  | { readonly v: typeof PROTOCOL_VERSION; readonly kind: "error"; readonly message: string };

/** For exhaustive `switch` statements over the message unions. A new message kind breaks the build until handled. */
export function assertNever(x: never): never {
  throw new Error(`unhandled message: ${JSON.stringify(x)}`);
}
