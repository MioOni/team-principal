// The player's calendar (doc 22 section 4): half-day slots, locked events, bookings with people and departments, requests that
// people send, availability by location, recurring items, a department layer of work blocks, and the points where fast
// forward stops. Pure and deterministic: it uses no clock and no random numbers. Time is whole days and half-day slots.
//
//   slot = week * 14 + dayInWeek * 2 + half      (dayInWeek 0 = Monday, half 0 = morning)
//   day  = floor(slot / 2)
//
// The week template comes from data (data/world/pit-crew-and-calendar.json): each of a week's 14 cells is free (you at the
// factory), track (you at the circuit), travel or off. A booking uses one cell, or two for a deep review.

import { getValue } from "../sim/data.ts";

export const CELLS_PER_WEEK = 14;
export type WeekKind = "factory" | "race" | "offseason";
export type CellKind = "free" | "track" | "travel" | "off";
export type Location = "factory" | "circuit";
export type Urgency = "low" | "normal" | "high";
export type Delegable = "yes" | "no" | "partly";
export type Mode = "in-person" | "call";

export interface MeetingType {
  readonly id: string;
  readonly slots: number;
  readonly delegable: Delegable;
  /** Where the meeting is held: at the factory, at the track, or either. */
  readonly where: "factory" | "track" | "any";
}

export interface CalendarRules {
  readonly weekTemplates: Readonly<Record<WeekKind, readonly CellKind[]>>;
  readonly callEffect: number;
  readonly callSlots: number;
  readonly meetingTypes: readonly MeetingType[];
  readonly topicsPerMeeting: { readonly min: number; readonly max: number };
  readonly escalateAfterDays: Readonly<Record<Urgency, number>>;
  readonly trust: { readonly reschedule: number; readonly driverFactor: number; readonly noticeDays: number; readonly decline: number; readonly declineWithReason: number };
}

export function loadCalendarRules(bundle: unknown): CalendarRules {
  const g = <T>(path: string): T => getValue<T>(bundle, `calendar.${path}`);
  return {
    weekTemplates: { factory: g("weekTemplates.factory"), race: g("weekTemplates.race"), offseason: g("weekTemplates.offseason") },
    callEffect: g("call.effect"), callSlots: g("call.slots"),
    meetingTypes: g("meetingTypes"), topicsPerMeeting: g("topicsPerMeeting"),
    escalateAfterDays: g("requests.escalateAfterDays"),
    trust: { reschedule: g("trust.reschedule"), driverFactor: g("trust.driverFactor"), noticeDays: g("trust.noticeDays"), decline: g("trust.decline"), declineWithReason: g("trust.declineWithReason") },
  };
}

export type PersonKind = "staff" | "driver" | "department" | "group" | "external";

export interface PersonInfo {
  readonly id: string;
  readonly kind: PersonKind;
  /** Travels to the circuit on race weeks. Drivers do. Departments at the factory do not. */
  readonly travels: boolean;
}

export type Status = "free" | "call" | "busy";
export interface Availability {
  readonly status: Status;
  readonly reason?: "player-unavailable" | "booked" | "away" | "locked" | "unknown-person";
}

export interface LockedEvent {
  readonly id: string;
  readonly kind: string;
  readonly startSlot: number;
  readonly length: number;
  /** Fast forward stops when this starts. */
  readonly stops: boolean;
}

export type BookingStatus = "booked" | "done" | "cancelled" | "missed";
export interface Booking {
  readonly id: string;
  readonly slot: number;
  readonly length: number;
  readonly type: string;
  readonly with: readonly string[];
  readonly topics: readonly string[];
  readonly mode: Mode;
  readonly source: "player" | "request" | "recurring";
  /** If set, someone else attends. The player's slot is still held but no stop is needed. */
  readonly delegatedTo?: string;
  readonly status: BookingStatus;
}

export type BookError =
  | "unknown-type" | "unknown-person" | "in-the-past" | "cell-not-bookable" | "slot-taken" | "person-busy"
  | "needs-call" | "wrong-place" | "topics" | "no-such-booking" | "no-such-request" | "not-booked";

export type Result<T> = { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: BookError };

export interface BookInput {
  readonly slot: number;
  readonly type: string;
  readonly with: readonly string[];
  readonly topics?: readonly string[];
  readonly deep?: boolean;
  /** Accept a call when someone is at the other place. Without it a call is refused with "needs-call". */
  readonly allowCall?: boolean;
  readonly source?: Booking["source"];
}

export type RequestStatus = "pending" | "accepted" | "moved" | "declined" | "delegated" | "escalated";
export interface MeetingRequest {
  readonly id: string;
  readonly from: string;
  readonly type: string;
  readonly topics: readonly string[];
  readonly urgency: Urgency;
  readonly proposedSlot?: number;
  readonly createdDay: number;
  readonly status: RequestStatus;
  readonly bookingId?: string;
}

export type RequestResponse =
  | { readonly kind: "accept" }
  | { readonly kind: "move"; readonly slot: number }
  | { readonly kind: "decline"; readonly withReason: boolean }
  | { readonly kind: "delegate"; readonly to: string };

export interface TrustChange { readonly person: string; readonly change: number }

export interface WorkBlock {
  readonly id: string;
  readonly dept: string;
  readonly kind: string;
  readonly startDay: number;
  readonly days: number;
  /** Free data for the department's own model, for example a pit-crew session. */
  readonly payload?: unknown;
}

export interface Recurring {
  readonly id: string;
  readonly type: string;
  readonly with: readonly string[];
  readonly everyWeeks: number;
  readonly firstWeek: number;
  readonly dayInWeek: number;
  readonly half: 0 | 1;
}

export type CalendarEvent =
  | { readonly day: number; readonly kind: "meeting-due"; readonly bookingId: string }
  | { readonly day: number; readonly kind: "meeting-missed"; readonly bookingId: string }
  | { readonly day: number; readonly kind: "request-escalated"; readonly requestId: string }
  | { readonly day: number; readonly kind: "locked-start"; readonly eventId: string }
  | { readonly day: number; readonly kind: "alert"; readonly reason: string };

export const slotOf = (week: number, dayInWeek: number, half: 0 | 1): number => week * CELLS_PER_WEEK + dayInWeek * 2 + half;
export const dayOfSlot = (slot: number): number => Math.floor(slot / 2);
export const weekOfSlot = (slot: number): number => Math.floor(slot / CELLS_PER_WEEK);
export const weekOfDay = (day: number): number => Math.floor(day / 7);

export class Calendar {
  readonly rules: CalendarRules;
  readonly #weekKinds: WeekKind[];
  readonly #people = new Map<string, PersonInfo>();
  readonly #bookings = new Map<string, Booking>();
  readonly #locked = new Map<string, LockedEvent>();
  readonly #requests = new Map<string, MeetingRequest>();
  readonly #blocks = new Map<string, WorkBlock>();
  readonly #recurring = new Map<string, Recurring>();
  readonly #away = new Map<string, Set<number>>(); // person -> slots they are away
  readonly #alerts: { day: number; reason: string }[] = [];
  #nextId = 1;
  #today = 0;

  constructor(rules: CalendarRules, weekKinds: readonly WeekKind[], people: readonly PersonInfo[]) {
    this.rules = rules;
    this.#weekKinds = [...weekKinds];
    for (const p of people) this.#people.set(p.id, p);
    for (const [name, cells] of Object.entries(rules.weekTemplates)) {
      if (cells.length !== CELLS_PER_WEEK) throw new RangeError(`week template ${name} must have ${CELLS_PER_WEEK} cells`);
    }
  }

  get today(): number { return this.#today; }
  #id(prefix: string): string { return `${prefix}${this.#nextId++}`; }

  // ---- the grid ---------------------------------------------------------------------------------------------------------

  /** What the cell is for the player: free (factory), track (circuit), travel or off. Slots beyond the season are off. */
  cell(slot: number): CellKind {
    const kind = this.#weekKinds[weekOfSlot(slot)];
    if (kind === undefined || slot < 0) return "off";
    return this.rules.weekTemplates[kind][slot % CELLS_PER_WEEK] ?? "off";
  }

  /** Where the player is in the cell, or undefined if the cell cannot be used. */
  location(slot: number): Location | undefined {
    const c = this.cell(slot);
    return c === "free" ? "factory" : c === "track" ? "circuit" : undefined;
  }

  /** Cells you can spend in a week. */
  capacity(week: number): number {
    let n = 0;
    for (let i = 0; i < CELLS_PER_WEEK; i++) if (this.location(week * CELLS_PER_WEEK + i) !== undefined) n++;
    return n;
  }

  lockedAt(slot: number): LockedEvent | undefined {
    for (const e of this.#locked.values()) if (slot >= e.startSlot && slot < e.startSlot + e.length) return e;
    return undefined;
  }

  bookingAt(slot: number): Booking | undefined {
    for (const b of this.#bookings.values()) {
      if (b.status !== "cancelled" && slot >= b.slot && slot < b.slot + b.length) return b;
    }
    return undefined;
  }

  /** Cells left in the week after bookings and locked events. */
  slotsLeft(week: number): number {
    let n = 0;
    for (let i = 0; i < CELLS_PER_WEEK; i++) {
      const s = week * CELLS_PER_WEEK + i;
      if (this.location(s) !== undefined && !this.lockedAt(s) && !this.bookingAt(s)) n++;
    }
    return n;
  }

  // ---- people ----------------------------------------------------------------------------------------------------------

  setAway(person: string, fromSlot: number, length: number): void {
    const set = this.#away.get(person) ?? new Set<number>();
    for (let s = fromSlot; s < fromSlot + length; s++) set.add(s);
    this.#away.set(person, set);
  }

  /** Whether the person can be met in this cell, and how: in person, by call, or not at all. */
  availability(personId: string, slot: number): Availability {
    const person = this.#people.get(personId);
    if (!person) return { status: "busy", reason: "unknown-person" };
    const here = this.location(slot);
    if (here === undefined || this.lockedAt(slot)) return { status: "busy", reason: here === undefined ? "player-unavailable" : "locked" };
    if (this.#away.get(personId)?.has(slot)) return { status: "busy", reason: "away" };
    for (const b of this.#bookings.values()) {
      if (b.status !== "cancelled" && slot >= b.slot && slot < b.slot + b.length && b.with.includes(personId)) return { status: "busy", reason: "booked" };
    }
    // Where is the person? Travellers are at the circuit in track cells. Everyone else stays at the factory.
    // Externals come to you wherever you are.
    if (person.kind === "external") return { status: "free" };
    const personAt: Location = here === "circuit" && person.travels ? "circuit" : "factory";
    return personAt === here ? { status: "free" } : { status: "call" };
  }

  // ---- bookings --------------------------------------------------------------------------------------------------------

  #type(id: string): MeetingType | undefined { return this.rules.meetingTypes.find((m) => m.id === id); }

  book(input: BookInput): Result<Booking> {
    const type = this.#type(input.type);
    if (!type) return { ok: false, error: "unknown-type" };
    if (input.slot < this.#today * 2) return { ok: false, error: "in-the-past" };
    const topics = input.topics ?? [];
    const source = input.source ?? "player";
    // You pick one to three topics for a meeting you place. Recurring and request bookings carry what they have.
    if (topics.length > this.rules.topicsPerMeeting.max || (source === "player" && topics.length < this.rules.topicsPerMeeting.min)) return { ok: false, error: "topics" };
    const length = type.slots + (input.deep ? 1 : 0);
    for (let s = input.slot; s < input.slot + length; s++) {
      if (this.location(s) === undefined || (s > input.slot && dayOfSlot(s) !== dayOfSlot(input.slot))) return { ok: false, error: "cell-not-bookable" };
      if (this.lockedAt(s) || this.bookingAt(s)) return { ok: false, error: "slot-taken" };
    }
    const where = this.location(input.slot);
    if ((type.where === "factory" && where !== "factory") || (type.where === "track" && where !== "circuit")) return { ok: false, error: "wrong-place" };
    let mode: Mode = "in-person";
    for (const who of input.with) {
      if (!this.#people.has(who)) return { ok: false, error: "unknown-person" };
      for (let s = input.slot; s < input.slot + length; s++) {
        const a = this.availability(who, s);
        if (a.status === "busy") return { ok: false, error: "person-busy" };
        if (a.status === "call") mode = "call";
      }
    }
    if (mode === "call" && !input.allowCall) return { ok: false, error: "needs-call" };
    const booking: Booking = {
      id: this.#id("b"), slot: input.slot, length: mode === "call" ? Math.max(length, this.rules.callSlots) : length, type: input.type,
      with: [...input.with], topics: [...topics], mode, source, status: "booked",
    };
    this.#bookings.set(booking.id, booking);
    return { ok: true, value: booking };
  }

  get(id: string): Booking | undefined { return this.#bookings.get(id); }
  bookings(): Booking[] { return [...this.#bookings.values()]; }

  /** Trust each person loses from a change: small, double for a driver, half with notice. */
  #trustCosts(b: Booking, base: number, day: number): TrustChange[] {
    const t = this.rules.trust;
    const withNotice = dayOfSlot(b.slot) - day >= t.noticeDays;
    return b.with.map((p) => {
      const person = this.#people.get(p);
      const factor = person?.kind === "driver" ? t.driverFactor : 1;
      return { person: p, change: -base * factor * (withNotice ? 0.5 : 1) };
    });
  }

  cancel(id: string, day: number): Result<{ trust: TrustChange[] }> {
    const b = this.#bookings.get(id);
    if (!b) return { ok: false, error: "no-such-booking" };
    if (b.status !== "booked") return { ok: false, error: "not-booked" };
    this.#bookings.set(id, { ...b, status: "cancelled" });
    return { ok: true, value: { trust: this.#trustCosts(b, this.rules.trust.reschedule, day) } };
  }

  /** Moves a booking by cancelling it and booking again. If the new slot fails, the old booking stays as it was. */
  reschedule(id: string, newSlot: number, day: number, allowCall = false): Result<{ booking: Booking; trust: TrustChange[] }> {
    const b = this.#bookings.get(id);
    if (!b) return { ok: false, error: "no-such-booking" };
    if (b.status !== "booked") return { ok: false, error: "not-booked" };
    this.#bookings.set(id, { ...b, status: "cancelled" });
    const type = this.#type(b.type);
    const again = this.book({ slot: newSlot, type: b.type, with: b.with, topics: b.topics, deep: type !== undefined && b.length > type.slots, allowCall, source: b.source });
    if (!again.ok) { this.#bookings.set(id, b); return again; }
    return { ok: true, value: { booking: again.value, trust: this.#trustCosts(b, this.rules.trust.reschedule, day) } };
  }

  delegate(id: string, to: string): Result<Booking> {
    const b = this.#bookings.get(id);
    if (!b) return { ok: false, error: "no-such-booking" };
    const updated: Booking = { ...b, delegatedTo: to };
    this.#bookings.set(id, updated);
    return { ok: true, value: updated };
  }

  markDone(id: string): void {
    const b = this.#bookings.get(id);
    if (b && b.status === "booked") this.#bookings.set(id, { ...b, status: "done" });
  }

  // ---- locked events and recurring items ------------------------------------------------------------------------------------

  addLocked(e: Omit<LockedEvent, "id"> & { readonly id?: string }): LockedEvent {
    const event: LockedEvent = { ...e, id: e.id ?? this.#id("l") };
    this.#locked.set(event.id, event);
    return event;
  }

  addRecurring(r: Omit<Recurring, "id">): Recurring {
    const rec: Recurring = { ...r, id: this.#id("r") };
    this.#recurring.set(rec.id, rec);
    return rec;
  }

  /** Books every recurring item due in the week into its preferred cell if it is free. Returns the bookings made. */
  fillRecurring(week: number): Booking[] {
    const made: Booking[] = [];
    for (const r of this.#recurring.values()) {
      if (week < r.firstWeek || (week - r.firstWeek) % r.everyWeeks !== 0) continue;
      const res = this.book({ slot: slotOf(week, r.dayInWeek, r.half), type: r.type, with: r.with, allowCall: true, source: "recurring" });
      if (res.ok) made.push(res.value);
    }
    return made;
  }

  // ---- requests --------------------------------------------------------------------------------------------------------

  request(input: { from: string; type: string; topics?: readonly string[]; urgency?: Urgency; proposedSlot?: number }, day: number): MeetingRequest {
    const r: MeetingRequest = {
      id: this.#id("q"), from: input.from, type: input.type, topics: [...(input.topics ?? [])], urgency: input.urgency ?? "normal",
      createdDay: day, status: "pending", ...(input.proposedSlot !== undefined ? { proposedSlot: input.proposedSlot } : {}),
    };
    this.#requests.set(r.id, r);
    return r;
  }

  requests(): MeetingRequest[] { return [...this.#requests.values()]; }

  respond(id: string, response: RequestResponse, day: number): Result<{ request: MeetingRequest; trust: TrustChange[] }> {
    const r = this.#requests.get(id);
    if (!r) return { ok: false, error: "no-such-request" };
    if (r.status !== "pending" && r.status !== "escalated") return { ok: false, error: "not-booked" };
    const t = this.rules.trust;
    switch (response.kind) {
      case "accept":
      case "move": {
        const slot = response.kind === "accept" ? r.proposedSlot : response.slot;
        if (slot === undefined) return { ok: false, error: "cell-not-bookable" };
        const booked = this.book({ slot, type: r.type, with: [r.from], topics: r.topics, allowCall: true, source: "request" });
        if (!booked.ok) return booked;
        const updated: MeetingRequest = { ...r, status: response.kind === "accept" ? "accepted" : "moved", bookingId: booked.value.id };
        this.#requests.set(id, updated);
        return { ok: true, value: { request: updated, trust: [] } };
      }
      case "decline": {
        const updated: MeetingRequest = { ...r, status: "declined" };
        this.#requests.set(id, updated);
        const cost = response.withReason ? t.declineWithReason : t.decline;
        return { ok: true, value: { request: updated, trust: [{ person: r.from, change: -cost }] } };
      }
      case "delegate": {
        const updated: MeetingRequest = { ...r, status: "delegated" };
        this.#requests.set(id, updated);
        return { ok: true, value: { request: updated, trust: [] } };
      }
    }
  }

  // ---- department layer -------------------------------------------------------------------------------------------------------

  addWorkBlock(b: Omit<WorkBlock, "id">): WorkBlock {
    const block: WorkBlock = { ...b, id: this.#id("w") };
    this.#blocks.set(block.id, block);
    return block;
  }

  workBlocksOn(day: number, dept?: string): WorkBlock[] {
    return [...this.#blocks.values()].filter((b) => day >= b.startDay && day < b.startDay + b.days && (dept === undefined || b.dept === dept));
  }

  addAlert(day: number, reason: string): void { this.#alerts.push({ day, reason }); }

  // ---- time -------------------------------------------------------------------------------------------------------------------

  /** Meetings you attend yourself, due on a day, in slot order. */
  dueOn(day: number): Booking[] {
    return this.bookings().filter((b) => b.status === "booked" && dayOfSlot(b.slot) === day).sort((a, b) => a.slot - b.slot);
  }

  /** Moves to the next day and returns what happened. The caller writes these to the event log. */
  advanceDay(): CalendarEvent[] {
    const day = this.#today;
    const out: CalendarEvent[] = [];
    // Yesterday's bookings you did not mark done are missed (people feel unheard, doc 08 design rule 7).
    for (const b of this.bookings()) {
      if (b.status === "booked" && dayOfSlot(b.slot + b.length - 1) < day) {
        this.#bookings.set(b.id, { ...b, status: "missed" });
        out.push({ day, kind: "meeting-missed", bookingId: b.id });
      }
    }
    for (const b of this.dueOn(day)) out.push({ day, kind: "meeting-due", bookingId: b.id });
    for (const e of this.#locked.values()) if (e.stops && dayOfSlot(e.startSlot) === day) out.push({ day, kind: "locked-start", eventId: e.id });
    for (const r of this.#requests.values()) {
      if (r.status === "pending" && day - r.createdDay >= this.rules.escalateAfterDays[r.urgency]) {
        this.#requests.set(r.id, { ...r, status: "escalated" });
        out.push({ day, kind: "request-escalated", requestId: r.id });
      }
    }
    for (const a of this.#alerts) if (a.day === day) out.push({ day, kind: "alert", reason: a.reason });
    this.#today = day + 1;
    return out;
  }

  /** The first day on or after `from` (up to `to`) on which fast forward must stop, and why. */
  nextStop(from: number, to: number): { day: number; reason: string } | null {
    for (let d = from; d <= to; d++) {
      for (const b of this.dueOn(d)) if (b.delegatedTo === undefined) return { day: d, reason: `meeting:${b.type}` };
      for (const e of this.#locked.values()) if (e.stops && dayOfSlot(e.startSlot) === d) return { day: d, reason: `locked:${e.kind}` };
      for (const r of this.#requests.values()) {
        if (r.status === "pending" && r.createdDay + this.rules.escalateAfterDays[r.urgency] === d) return { day: d, reason: "request-escalates" };
      }
      for (const a of this.#alerts) if (a.day === d) return { day: d, reason: `alert:${a.reason}` };
    }
    return null;
  }
}
