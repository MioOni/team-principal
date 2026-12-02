// Frame-time statistics for the render benchmark. Pure functions, no DOM, so they can be tested.
//
// Why this exists: the first version reported "1% low" as the 99th percentile frame time. On a 5 s run (about 215 frames)
// that is the third-worst frame, so one long hitch at the start was hidden and the 1% low came out higher than the average.
// Now hitches are reported on their own, and the 1% low is the mean of the worst 1% of the remaining frames.

export const HITCH_MS = 50;

export interface Hitch {
  /** Time since the benchmark started, in ms. */
  readonly atMs: number;
  readonly ms: number;
}

export interface FrameSummary {
  readonly frames: number;
  readonly totalMs: number;
  /** Frames divided by total time, hitches included. */
  readonly avgFps: number;
  /** Frames longer than HITCH_MS, in order. */
  readonly hitches: readonly Hitch[];
  /** Frame rate over the frames that are not hitches. */
  readonly steadyFps: number;
  /** 1000 / mean of the worst 1% of non-hitch frames (at least one frame). */
  readonly onePercentLowFps: number;
  readonly worstMs: number;
}

export function summariseFrames(frameMs: readonly number[]): FrameSummary {
  if (frameMs.length === 0) throw new Error("no frames recorded");
  const hitches: Hitch[] = [];
  const steady: number[] = [];
  let t = 0;
  for (const ms of frameMs) {
    if (ms > HITCH_MS) hitches.push({ atMs: t, ms });
    else steady.push(ms);
    t += ms;
  }
  const meanOf = (xs: readonly number[]): number => xs.reduce((a, b) => a + b, 0) / xs.length;
  const sorted = [...steady].sort((a, b) => b - a);
  const worstCount = Math.max(1, Math.ceil(sorted.length * 0.01));
  const steadyMean = steady.length > 0 ? meanOf(steady) : meanOf(frameMs);
  const lowMean = sorted.length > 0 ? meanOf(sorted.slice(0, worstCount)) : steadyMean;
  return {
    frames: frameMs.length,
    totalMs: t,
    avgFps: (1000 * frameMs.length) / t,
    hitches,
    steadyFps: 1000 / steadyMean,
    onePercentLowFps: 1000 / lowMean,
    worstMs: Math.max(...frameMs),
  };
}

export function formatSummary(s: FrameSummary): string {
  const hitchText =
    s.hitches.length === 0
      ? "no hitches"
      : `${s.hitches.length} hitch${s.hitches.length === 1 ? "" : "es"} over ${HITCH_MS} ms (${s.hitches
          .slice(0, 5)
          .map((h) => `${h.ms.toFixed(0)} ms at ${(h.atMs / 1000).toFixed(1)} s`)
          .join(", ")}${s.hitches.length > 5 ? ", ..." : ""})`;
  return `avg ${s.avgFps.toFixed(1)} fps over ${s.frames} frames, steady ${s.steadyFps.toFixed(1)} fps, 1% low ${s.onePercentLowFps.toFixed(1)} fps, worst frame ${s.worstMs.toFixed(1)} ms, ${hitchText}`;
}
