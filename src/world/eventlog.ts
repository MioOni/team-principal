// Append-only event log for the world sim. Every change the player or the sim makes is a line here, in order. A seed plus
// this log replays the same game, and the checksum lets a save, a replay and a test say "same" cheaply (doc 22 section 8).
// Pure: no clock. The day comes from the caller.

export interface LogEntry {
  /** 1, 2, 3... in order of appending. */
  readonly seq: number;
  /** Game day (whole days since the start of the season). */
  readonly day: number;
  readonly kind: string;
  readonly data: Readonly<Record<string, unknown>>;
}

/** JSON with sorted keys, so the same data always gives the same text. */
export function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value) ?? "null";
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  const obj = value as Record<string, unknown>;
  return `{${Object.keys(obj).sort().filter((k) => obj[k] !== undefined).map((k) => `${JSON.stringify(k)}:${canonicalJson(obj[k])}`).join(",")}}`;
}

/** FNV-1a over a string, 32 bits. */
function fnv1a(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export class EventLog {
  readonly #entries: LogEntry[] = [];

  append(day: number, kind: string, data: Readonly<Record<string, unknown>> = {}): LogEntry {
    const prev = this.#entries[this.#entries.length - 1];
    if (prev !== undefined && day < prev.day) throw new RangeError(`the log only moves forward: day ${day} after day ${prev.day}`);
    // Copy the data so later changes by the caller cannot change history.
    const entry: LogEntry = { seq: this.#entries.length + 1, day, kind, data: JSON.parse(canonicalJson(data)) as Record<string, unknown> };
    this.#entries.push(entry);
    return entry;
  }

  get length(): number { return this.#entries.length; }
  entries(): readonly LogEntry[] { return this.#entries; }
  since(seq: number): LogEntry[] { return this.#entries.filter((e) => e.seq > seq); }
  ofKind(kind: string): LogEntry[] { return this.#entries.filter((e) => e.kind === kind); }

  toJSON(): LogEntry[] { return [...this.#entries]; }

  static fromJSON(entries: readonly LogEntry[]): EventLog {
    const log = new EventLog();
    for (const [i, e] of entries.entries()) {
      if (e.seq !== i + 1) throw new RangeError(`log entry ${i} has seq ${e.seq}, expected ${i + 1}`);
      log.append(e.day, e.kind, e.data);
    }
    return log;
  }

  /** 32-bit checksum of the whole log. Same entries, same number. */
  checksum(): number { return fnv1a(canonicalJson(this.#entries)); }
}
