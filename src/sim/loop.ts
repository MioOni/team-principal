// Fixed-timestep helper. The simulation always advances in equal steps so a seed gives the same race regardless of the
// frame rate or the game speed. The renderer draws between two steps using `alpha` (see interp.ts) and never changes sim state.

export interface StepResult {
  /** How many sim steps to run this frame. */
  readonly steps: number;
  /** How far we are into the next step, 0 to 1. Used to interpolate drawing between the last two snapshots. */
  readonly alpha: number;
  /** Sim seconds that were dropped because the frame took too long (the "spiral of death" guard). 0 when none. */
  readonly droppedSeconds: number;
}

export class FixedStepper {
  readonly stepSeconds: number;
  readonly maxStepsPerFrame: number;
  #accumulator = 0;

  constructor(stepSeconds: number, maxStepsPerFrame = 8) {
    if (!(stepSeconds > 0)) throw new RangeError("stepSeconds must be positive");
    if (!Number.isInteger(maxStepsPerFrame) || maxStepsPerFrame < 1) {
      throw new RangeError("maxStepsPerFrame must be a positive integer");
    }
    this.stepSeconds = stepSeconds;
    this.maxStepsPerFrame = maxStepsPerFrame;
  }

  /**
   * @param realDeltaSeconds time since the last frame, in real seconds
   * @param speed game speed multiplier (0 = paused, 1 = real time, 4 = four times faster)
   */
  advance(realDeltaSeconds: number, speed = 1): StepResult {
    const delta = Number.isFinite(realDeltaSeconds) && realDeltaSeconds > 0 ? realDeltaSeconds : 0;
    const factor = Number.isFinite(speed) && speed > 0 ? speed : 0;
    this.#accumulator += delta * factor;

    // The small epsilon stops 60 frames of 1/60 s from losing a step to floating-point error.
    let steps = Math.floor(this.#accumulator / this.stepSeconds + 1e-9);
    let dropped = 0;
    if (steps > this.maxStepsPerFrame) {
      dropped = (steps - this.maxStepsPerFrame) * this.stepSeconds;
      steps = this.maxStepsPerFrame;
      this.#accumulator = 0;
    } else {
      this.#accumulator = Math.max(0, this.#accumulator - steps * this.stepSeconds);
    }
    return { steps, alpha: Math.min(1, this.#accumulator / this.stepSeconds), droppedSeconds: dropped };
  }

  reset(): void {
    this.#accumulator = 0;
  }
}
