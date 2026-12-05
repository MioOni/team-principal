#!/usr/bin/env python3
"""Design sketch for the practice knowledge model and the engineers' plan chooser
(docs/11-practice-programme-design.md).

NOT the implementation. It exists so that the percentages quoted in the design doc come from a
model with stated constants instead of from nowhere. Every constant here is a design value (tag D),
to be tuned in slice 4b. Expected values only, except the engineer-skill noise which uses a fixed seed.

Knowledge of an item is the share of its initial uncertainty (variance) that data has removed:
    K = (c + n) / (c + n + n0)     c = carry-in from before the weekend, n = information gathered on track.
A value of 0.90 therefore means "the remaining uncertainty is a tenth of what we started with".

The engineers write the practice plan (owner decision, 5 Dec 2026): `choose_plan` is the one planner, used for the
player's team and for AI teams. The player gives priorities and a policy; the engineers decide the runs.
All three sessions have the same length (owner decision, 5 Dec 2026).

Run:  python3 python/practice_model_sketch.py [--json | --timeline POLICY]
"""
from __future__ import annotations

import json
import math
import random
import sys
from itertools import product

LAP_MIN = 94.0 / 60.0                       # Silverpine lap, minutes
SESSION_MIN = {"FP1": 60, "FP2": 60, "FP3": 60}   # equal sessions (owner, 5 Dec 2026); data in the era bundle
RESERVE = 0.10                              # share of a session the engineers keep free for traffic, red flags, reruns
SESSIONS = ("FP1", "FP2", "FP3")

# item: (n0, transfer class, retention across a session boundary, carry-in in units of n0, decision value in seconds)
ITEMS = {
    "setup_race":  (16, "driver",   0.85, 1.00, 1.40),   # carry-in = factory simulator, scaled by correlation quality
    "setup_quali": (14, "driver",   0.80, 0.50, 1.00),
    "tyre_soft":   (14, "concept",  0.85, 0.30, 0.35),
    "tyre_medium": (14, "concept",  0.85, 0.30, 0.50),
    "tyre_hard":   (14, "concept",  0.85, 0.30, 0.35),
    "fuel":        (6,  "concept",  0.90, 0.60, 0.12),
    "maps":        (18, "driver",   0.90, 0.60, 0.30),
    "parts":       (10, "concept",  0.95, 0.40, 0.80),   # carry-in = wind tunnel / CFD prediction
    "driver":      (12, "own",      1.00, 1.50, 0.25),   # track acclimatisation, per driver
    "start":       (4,  "own",      1.00, 1.50, 0.15),
    "health":      (10, "physical", 0.90, 1.00, 0.30),
    "pit":         (8,  "team",     0.98, 2.00, 0.20),
    "evolution":   (10, "team",     0.70, 0.30, 0.20),
    "rivals":      (20, "team",     0.80, 0.50, 0.10),
}
CARRY_SCALED = ("setup_race", "setup_quali", "parts")   # carry-in that depends on tool correlation


def transfer(cls: str, mismatch: float) -> float:
    """Share of the other car's new information that reaches this car, by item class."""
    return {"concept": 0.90, "team": 1.00, "physical": 0.30, "own": 0.15, "driver": 1.0 - mismatch}[cls]


OVERLAP = 0.30        # both cars on the same block and compound: fewer independent samples (concept and team items)
BRACKET_GAIN = 1.5    # setup transfer multiplier when the cars run opposite sides of the best guess (capped at 1)
SESSION_QUALITY = {"FP1": 0.75, "FP2": 0.95, "FP3": 1.00}   # green track in FP1, evolved by FP3
AB_MULTIPLIER = 2.5   # new part with a control car in the same conditions
PRACTICE_SET_BUDGET = 8.0   # 13 dry sets - 2 kept new for the race - 3 for qualifying (scrubbed sets can be reused)

# information per lap (per stop for pit, per start for start) by run type
YIELD = {
    "install":   {"health": 1.2, "tyre_medium": 0.4, "driver": 1.0, "evolution": 0.5},
    "part_new":  {"parts": 1.0, "setup_race": 0.3, "driver": 0.6, "health": 0.2},
    "part_ctrl": {"setup_race": 0.3, "driver": 0.6},
    "setup":     {"setup_race": 3.6, "maps": 0.5, "driver": 0.8, "evolution": 0.5, "tyre_medium": 0.5},
    "setup_br":  {"setup_race": 3.6, "maps": 0.5, "driver": 0.8, "evolution": 0.5, "tyre_medium": 0.5},
    "long":      {"setup_race": 1.0, "fuel": 1.4, "maps": 0.8, "rivals": 0.8, "driver": 0.5, "health": 0.4},
    "quali":     {"setup_quali": 3.6, "maps": 1.2, "driver": 1.2, "evolution": 1.0, "setup_race": 0.2},
    "tyre":      {"setup_race": 0.5, "driver": 0.6},
    "pit":       {"pit": 3.0},
    "start":     {"start": 2.0},
}
TYRE_YIELD = {"long": 2.0, "quali": 1.8, "tyre": 2.2, "setup": 0.5, "setup_br": 0.5, "install": 0.4}
GARAGE_MIN = {"install": 2, "part_new": 4, "part_ctrl": 3, "setup": 4, "setup_br": 4, "long": 3, "quali": 3, "tyre": 3, "pit": 1, "start": 1}
SET_COST = {"long": 1.0, "quali": 1.0, "tyre": 0.5, "setup": 0.25, "setup_br": 0.25, "part_new": 0.25, "part_ctrl": 0.25, "install": 0.0, "pit": 0.0, "start": 0.0}
PURPOSE = {"install": "installation laps, systems check", "part_new": "new part, run (A)", "part_ctrl": "control car, run (B)", "setup": "setup run",
           "setup_br": "bracketed setup run", "long": "long run (race pace, tyres, fuel)", "quali": "qualifying simulation",
           "tyre": "tyre run", "pit": "pit stop practice", "start": "practice start"}


class Block:
    def __init__(self, kind, laps=0, tyre=None, count=1):
        self.kind, self.laps, self.tyre, self.count = kind, laps, tyre, count

    def minutes(self):
        if self.kind in ("pit", "start"):
            return 1.5 * self.count
        return GARAGE_MIN[self.kind] + (self.laps + 1.3) * LAP_MIN

    def units(self):
        return self.count if self.kind in ("pit", "start") else self.laps

    def base(self):
        return self.kind.removesuffix("_br")

    def key(self):
        return (self.kind, self.laps, self.tyre, self.count)


def B(kind, laps=0, tyre=None, count=1):
    return Block(kind, laps, tyre, count)


def block_info(b: Block, quality: float, ab: bool):
    """Information a block gives the running car, as {item: n}."""
    y = dict(YIELD[b.kind])
    if b.kind in TYRE_YIELD and b.tyre:
        y["tyre_" + b.tyre] = TYRE_YIELD[b.kind]
    q = quality if b.kind not in ("pit", "start") else 1.0
    out = {k: v * b.units() * q for k, v in y.items()}
    if b.kind == "part_new" and ab:
        out["parts"] *= AB_MULTIPLIER
    return out


def step(n, blocks, session, engineer, mismatch):
    """Apply one pair of concurrent blocks (either may be None) to the gathered information n[car][item]."""
    b0, b1 = blocks
    ab = bool(b0 and b1 and {b0.kind, b1.kind} == {"part_new", "part_ctrl"})
    infos = [block_info(b, SESSION_QUALITY[session] * engineer, ab) if b else {} for b in blocks]
    same = bool(b0 and b1 and b0.base() == b1.base() and b0.tyre == b1.tyre)
    bracket = bool(b0 and b1 and b0.kind == "setup_br" and b1.kind == "setup_br")
    for c in (0, 1):
        for item, v in infos[c].items():
            n[c][item] += v
            cls = ITEMS[item][1]
            t = transfer(cls, mismatch)
            if bracket and item == "setup_race":
                t = min(1.0, t * BRACKET_GAIN)
            elif same and cls in ("concept", "team"):
                t *= (1 - OVERLAP)
            n[1 - c][item] += v * t


# ---------------------------------------------------------------------------------------------------------------
# The engineers' planner. One planner for every team; its inputs are the board (what is believed to be thin),
# the policy (shared / split / mixed), the priorities the principal set, and the chief engineer's skill.
# ---------------------------------------------------------------------------------------------------------------

def candidates(session, policy):
    c = []
    for laps in (3, 4, 5, 6):
        c.append(B("setup", laps, "medium"))
    if session != "FP3":                       # no long runs once qualifying is next (rule of thumb from Komatsu's programme)
        for laps in (8, 10, 12, 14):
            for tyre in ("medium", "hard"):
                c.append(B("long", laps, tyre))
    if session != "FP1":                       # green track in FP1: no qualifying simulation
        c.append(B("quali", 3, "soft"))
    for tyre in ("soft", "medium", "hard"):
        for laps in (3, 4):
            c.append(B("tyre", laps, tyre))
    if session != "FP3":                       # a new part has to be on the car before the final setup work
        c.append(B("part_new", 4))
    c.append(B("pit", count=2))
    c.append(B("start"))
    if policy == "mixed":
        for laps in (3, 4, 5, 6):
            c.append(B("setup_br", laps, "medium"))
        if session != "FP3":
            c.append(B("part_ctrl", 4))
    return c


def pair_ok(b0, b1, policy):
    """Rules for what two concurrent blocks may be."""
    if policy == "shared":
        return b0.key() == b1.key()
    kinds = {b0.kind, b1.kind}
    if "setup_br" in kinds:
        return b0.kind == b1.kind == "setup_br" and b0.laps == b1.laps
    if "part_ctrl" in kinds:
        return kinds == {"part_new", "part_ctrl"}
    if b0.kind == b1.kind == "part_new":
        return False          # one new part this weekend: tested once at a time
    return True


def plan_session(n, session, policy, engineer_skill, mismatch, sets, caps, carry, rng, priorities):
    """Greedy: at each step pick the pair of blocks with the best (value of knowledge gained) per minute."""
    limit = SESSION_MIN[session] * (1 - RESERVE)
    boundaries_left = SESSIONS.index("FP3") - SESSIONS.index(session)
    sigma = 0.9 * (1 - engineer_skill)
    weight = {}
    for item, spec in ITEMS.items():
        persist = spec[2] ** boundaries_left
        noise = math.exp(sigma * rng.gauss(0, 1))
        weight[item] = spec[4] * persist * noise * priorities.get(item, 1.0)
    clock = [0.0, 0.0]
    plan = ([], [])
    used = {"long": 0, "quali": 0, "pit": 0, "start": 0, "part_new": caps["part_new"], "install": 0}
    pool = candidates(session, policy)
    first = session == "FP1"
    if first:   # installation laps come first, always
        blocks = (B("install", 2), B("install", 2))
        for c in (0, 1):
            plan[c].append(blocks[c]); clock[c] += blocks[c].minutes()
        step(n, blocks, session, engineer_skill_quality(engineer_skill), mismatch)
    while True:
        best, best_v = None, 1e-9
        pairs = [(b, b) for b in pool] if policy == "shared" else product(pool, pool)
        for b0, b1 in pairs:
            if not pair_ok(b0, b1, policy):
                continue
            if clock[0] + b0.minutes() > limit or clock[1] + b1.minutes() > limit:
                continue
            if any(sets[c] + SET_COST[b.kind] > PRACTICE_SET_BUDGET for c, b in ((0, b0), (1, b1))):
                continue
            if any(b.kind in ("long", "quali", "pit", "start") and used[b.kind] >= LIMIT_PER_SESSION[b.kind] for b in (b0, b1)):
                continue
            if "part_new" in (b0.kind, b1.kind) and used["part_new"] >= LIMIT_PER_SESSION["part_new_weekend"]:
                continue
            trial = [dict(n[0]), dict(n[1])]
            step(trial, (b0, b1), session, engineer_skill_quality(engineer_skill), mismatch)
            gain = 0.0
            for c in (0, 1):
                for item in ITEMS:
                    k0 = (carry[item] + n[c][item]) / (carry[item] + n[c][item] + ITEMS[item][0])
                    k1 = (carry[item] + trial[c][item]) / (carry[item] + trial[c][item] + ITEMS[item][0])
                    gain += weight[item] * (k1 - k0)
            v = gain / max(b0.minutes(), b1.minutes())
            if v > best_v:
                best, best_v = (b0, b1), v
        if best is None:
            break
        b0, b1 = best
        for c, b in enumerate(best):
            plan[c].append(b); clock[c] += b.minutes(); sets[c] += SET_COST[b.kind]
        for b in best:
            if b.kind in ("long", "quali", "pit", "start"):
                used[b.kind] += 1
        if "part_new" in (b0.kind, b1.kind):
            used["part_new"] += 1
            caps["part_new"] += 1
        step(n, best, session, engineer_skill_quality(engineer_skill), mismatch)
    return plan, clock


LIMIT_PER_SESSION = {"long": 1, "quali": 2, "pit": 1, "start": 1, "part_new": 2, "part_new_weekend": 3}
ORDER = {
    "FP1": ["install", "part_new", "part_ctrl", "setup", "setup_br", "tyre", "long", "pit", "start", "quali"],
    "FP2": ["quali", "setup", "setup_br", "part_new", "part_ctrl", "tyre", "long", "pit", "start", "install"],
    "FP3": ["setup", "setup_br", "tyre", "quali", "part_new", "part_ctrl", "long", "pit", "start", "install"],
}


def engineer_skill_quality(skill):
    """Weak pairings read the data worse: information per lap scales with skill (design value)."""
    return 0.7 + 0.3 * skill


def run(policy: str, mismatch=0.35, skill=1.0, sim_quality=1.0, seed=11):
    rng = random.Random(seed)
    carry = {k: v[3] * v[0] * (sim_quality if k in CARRY_SCALED else 1.0) for k, v in ITEMS.items()}
    n = [{k: 0.0 for k in ITEMS} for _ in range(2)]
    K = lambda c: {k: (carry[k] + n[c][k]) / (carry[k] + n[c][k] + ITEMS[k][0]) for k in ITEMS}
    snap = {"start": [K(0), K(1)]}
    sets, caps = [0.0, 0.0], {"part_new": 0}
    plans, used = {}, {}
    for s in SESSIONS:
        plan, clock = plan_session(n, s, policy, skill, mismatch, sets, caps, carry, rng, {})
        # order the plan the way a team would run it; the two cars keep their blocks paired
        idx = sorted(range(len(plan[0])), key=lambda i: ORDER[s].index(plan[0][i].kind))
        plans[s] = ([plan[0][i] for i in idx], [plan[1][i] for i in idx])
        used[s] = clock
        if s != "FP3":
            for c in (0, 1):
                for k, v in ITEMS.items():
                    n[c][k] *= v[2]
        snap["after_" + s if s != "FP3" else "end_FP3"] = [K(0), K(1)]
    snap["sets"] = sets
    return snap, used, plans


def timeline(plans):
    lines = []
    for s in SESSIONS:
        for c, blocks in enumerate(plans[s]):
            t = 0.0
            for b in blocks:
                unit = "stops" if b.kind == "pit" else "starts" if b.kind == "start" else "laps"
                lines.append(f"{s} car{c + 1} {t:4.0f}-{t + b.minutes():3.0f} min  {PURPOSE[b.kind]:36s} {b.tyre or '':7s} {b.units()} {unit}")
                t += b.minutes()
    return lines


def show(policy, snap, used):
    print(f"\n=== policy: {policy}   minutes planned per car (FP1/FP2/FP3): " + "  ".join(f"{s} {used[s][0]:.0f}/{used[s][1]:.0f} of {SESSION_MIN[s]}" for s in SESSIONS)
          + f"   tyre sets {snap['sets'][0]:.1f}/{snap['sets'][1]:.1f} of {PRACTICE_SET_BUDGET:.0f}")
    cols = ["start", "after_FP1", "after_FP2", "end_FP3"]
    print(f"{'item':12s}" + "".join(f"{c:>20s}" for c in cols))
    for k in ITEMS:
        row = f"{k:12s}"
        for c in cols:
            a, b = snap[c]
            row += f"{100 * a[k]:>11.0f}% /{100 * b[k]:>4.0f}%   "
        print(row)


if __name__ == "__main__":
    if "--timeline" in sys.argv:
        pol = sys.argv[sys.argv.index("--timeline") + 1] if len(sys.argv) > sys.argv.index("--timeline") + 1 else "mixed"
        _, _, plans = run(pol)
        print("\n".join(timeline(plans)))
        sys.exit(0)
    results = {}
    for pol in ("shared", "split", "mixed"):
        snap, used, plans = run(pol)
        results[pol] = {"snap": snap, "used": used}
        if "--json" not in sys.argv:
            show(pol, snap, used)
    if "--json" in sys.argv:
        print(json.dumps(results))
    else:
        print("\n--- sensitivity of end-of-FP3 knowledge (car 1) to how different the two drivers are (mismatch) ---")
        for mm in (0.15, 0.35, 0.60):
            row = f"mismatch {mm:.2f}: "
            for pol in ("shared", "split", "mixed"):
                snap, _, _ = run(pol, mismatch=mm)
                e = snap["end_FP3"][0]
                row += f"{pol}: setup {100 * e['setup_race']:.0f}% quali {100 * e['setup_quali']:.0f}% tyres(s/m/h) {100 * e['tyre_soft']:.0f}/{100 * e['tyre_medium']:.0f}/{100 * e['tyre_hard']:.0f}% parts {100 * e['parts']:.0f}%   "
            print(row)
        print("\n--- engineer skill (mixed policy): good 1.0, average 0.6, weak 0.2; averaged over 20 seeds) ---")
        for label, sk in (("good", 1.0), ("average", 0.6), ("weak", 0.2)):
            acc = {"setup_race": 0.0, "setup_quali": 0.0, "parts": 0.0, "tyre_hard": 0.0, "fuel": 0.0}
            for seed in range(20):
                snap, _, _ = run("mixed", skill=sk, seed=seed)
                for k in acc:
                    acc[k] += snap["end_FP3"][0][k] / 20
            print(f"{label:8s}: " + "  ".join(f"{k} {100 * v:.0f}%" for k, v in acc.items()))
        print("\n--- poor factory correlation (0.5), mixed, good engineers ---")
        snap, _, _ = run("mixed", sim_quality=0.5)
        e = snap["end_FP3"][0]
        print(f"setup {100 * e['setup_race']:.0f}% quali {100 * e['setup_quali']:.0f}% parts {100 * e['parts']:.0f}% fuel {100 * e['fuel']:.0f}%  (start of FP1 setup {100 * snap['start'][0]['setup_race']:.0f}%)")
