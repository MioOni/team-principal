#!/usr/bin/env python3
"""Design sketch for the practice knowledge model (docs/11-practice-programme-design.md).

NOT the implementation. It exists so that the percentages quoted in the design doc come from a
model with stated constants instead of from nowhere. Every constant here is a design value (tag D),
to be tuned in slice 4b. Expected values only: no randomness.

Knowledge of an item is the share of its initial uncertainty (variance) that data has removed:
    K = n / (n + n0)          n = information gathered so far, n0 = information that removes half of it.
A value of 0.90 therefore means "the remaining uncertainty is a tenth of what we started with".

Run:  python3 python/practice_model_sketch.py [--json]
"""
from __future__ import annotations

import json
import sys

LAP_MIN = 94.0 / 60.0                 # Silverpine lap, minutes
SESSION_MIN = {"FP1": 90, "FP2": 90, "FP3": 60}   # era 1 (2014-2019 inspired)

# item: (n0, transfer class, retention across a session boundary, carry-in information in units of n0)
ITEMS = {
    "setup_race":  (16, "driver",   0.85, 1.00),   # carry-in = factory simulator, set by correlation quality
    "setup_quali": (14, "driver",   0.80, 0.50),
    "tyre_soft":   (14, "concept",  0.85, 0.30),
    "tyre_medium": (14, "concept",  0.85, 0.30),
    "tyre_hard":   (14, "concept",  0.85, 0.30),
    "fuel":        (6,  "concept",  0.90, 0.60),
    "maps":        (18, "driver",   0.90, 0.60),
    "parts":       (10, "concept",  0.95, 0.40),    # carry-in = wind tunnel / CFD prediction
    "driver":      (12, "own",      1.00, 1.50),    # track acclimatisation, per driver
    "start":       (4,  "own",      1.00, 1.50),
    "health":      (10, "physical", 0.90, 1.00),
    "pit":         (8,  "team",     0.98, 2.00),
    "evolution":   (10, "team",      0.70, 0.30),
    "rivals":      (20, "team",      0.80, 0.50),
}

# share of another car's information that reaches this car, by class
def transfer(cls: str, mismatch: float) -> float:
    return {"concept": 0.90, "team": 1.00, "physical": 0.30, "own": 0.15, "driver": 1.0 - mismatch}[cls]

OVERLAP = 0.30        # shared-condition overlap when both cars run the same block together (concept and team items)
BRACKET_GAIN = 1.5    # cross-transfer multiplier for setup items when cars run opposite values (capped at 1)
SESSION_QUALITY = {"FP1": 0.75, "FP2": 0.95, "FP3": 1.00}   # green track in FP1, evolved by FP3

# information per lap (per stop for pit, per start for start) by block type
YIELD = {
    "install":  {"health": 1.2, "tyre_medium": 0.4, "driver": 1.0, "evolution": 0.5},
    "part_new": {"parts": 1.0, "setup_race": 0.3, "driver": 0.6, "health": 0.2},
    "part_ctrl": {"setup_race": 0.3, "driver": 0.6},
    "setup":    {"setup_race": 3.0, "maps": 0.5, "driver": 0.8, "evolution": 0.5, "tyre_medium": 0.5},
    "setup_br": {"setup_race": 3.0, "maps": 0.5, "driver": 0.8, "evolution": 0.5, "tyre_medium": 0.5},
    "long":     {"setup_race": 1.0, "fuel": 1.4, "maps": 0.8, "rivals": 0.8, "driver": 0.5, "health": 0.4},
    "quali":    {"setup_quali": 3.0, "maps": 1.2, "driver": 1.2, "evolution": 1.0, "setup_race": 0.2},
    "tyre":     {"setup_race": 0.5, "driver": 0.6},
    "pit":      {"pit": 3.0},
    "start":    {"start": 2.0},
}
TYRE_YIELD = {"long": 2.0, "quali": 1.8, "tyre": 2.2, "setup": 0.5, "setup_br": 0.5, "install": 0.4}
AB_MULTIPLIER = 2.5    # a part run with a control run in the same conditions is worth this much more per lap

GARAGE_MIN = {"install": 2, "part_new": 4, "part_ctrl": 3, "setup": 4, "setup_br": 4, "long": 3, "quali": 3, "tyre": 3, "pit": 1, "start": 1}


class Block:
    def __init__(self, kind, laps=0, tyre=None, count=1):
        self.kind, self.laps, self.tyre, self.count = kind, laps, tyre, count

    def minutes(self):
        if self.kind in ("pit", "start"):
            return 1.5 * self.count
        return GARAGE_MIN[self.kind] + (self.laps + 1.3) * LAP_MIN


def B(kind, laps=0, tyre=None, count=1):
    return Block(kind, laps, tyre, count)


# Plans: policy -> session -> (car 1 blocks, car 2 blocks). Blocks at the same index run concurrently.
# Tyre sets are counted roughly (long run and qualifying run = one set each, other runs half a set) against a
# practice budget (design value); the real allocation for era 1 still has to be checked.
SET_COST = {"long": 1.0, "quali": 1.0, "tyre": 0.5, "setup": 0.25, "setup_br": 0.25, "part_new": 0.25, "part_ctrl": 0.25, "install": 0.0, "pit": 0.0, "start": 0.0}
PRACTICE_SET_BUDGET = 8.0   # 13 dry sets - 2 kept new for the race - 3 for qualifying (scrubbed sets can be reused)


def plans():
    shared = {
        "FP1": ([B("install", 2), B("part_new", 4), B("part_new", 4), B("setup", 5, "medium"), B("setup", 5, "medium"), B("long", 9, "medium"), B("pit", count=2), B("start")],) * 2,
        "FP2": ([B("quali", 3, "soft"), B("setup", 5, "medium"), B("part_new", 4), B("setup", 5, "medium"), B("long", 14, "medium"), B("pit", count=2), B("start")],) * 2,
        "FP3": ([B("setup", 4, "medium"), B("setup", 3, "medium"), B("tyre", 4, "hard"), B("quali", 3, "soft"), B("quali", 3, "soft"), B("start")],) * 2,
    }
    split = {
        "FP1": ([B("install", 2), B("part_new", 4), B("part_new", 4), B("tyre", 6, "soft"), B("tyre", 6, "medium"), B("long", 9, "medium"), B("pit", count=2), B("start")],
                [B("install", 2), B("part_ctrl", 4), B("part_ctrl", 4), B("setup", 6, "medium"), B("setup", 5, "medium"), B("long", 9, "hard"), B("pit", count=2), B("start")]),
        "FP2": ([B("quali", 3, "soft"), B("part_new", 4), B("long", 16, "medium"), B("setup", 5, "medium"), B("pit", count=2), B("start")],
                [B("long", 16, "hard"), B("part_ctrl", 4), B("quali", 3, "soft"), B("setup", 5, "medium"), B("pit", count=2), B("start")]),
        "FP3": ([B("setup", 5, "medium"), B("setup", 3, "medium"), B("quali", 3, "soft"), B("quali", 3, "soft"), B("start")],
                [B("tyre", 5, "hard"), B("tyre", 4, "medium"), B("quali", 3, "soft"), B("quali", 3, "soft"), B("start")]),
    }
    mixed = {   # recommended: paired part test, bracketed setup runs, split compounds on long runs, shared qualifying work
        "FP1": ([B("install", 2), B("part_new", 4), B("part_new", 4), B("setup_br", 5, "medium"), B("setup_br", 5, "medium"), B("long", 9, "medium"), B("pit", count=2), B("start")],
                [B("install", 2), B("part_ctrl", 4), B("part_ctrl", 4), B("setup_br", 5, "medium"), B("setup_br", 5, "medium"), B("long", 9, "hard"), B("pit", count=2), B("start")]),
        "FP2": ([B("quali", 3, "soft"), B("setup_br", 5, "medium"), B("part_new", 4), B("long", 14, "medium"), B("pit", count=2), B("start")],
                [B("quali", 3, "soft"), B("setup_br", 5, "medium"), B("part_ctrl", 4), B("long", 14, "hard"), B("pit", count=2), B("start")]),
        "FP3": ([B("setup", 4, "medium"), B("setup", 3, "medium"), B("tyre", 4, "soft"), B("quali", 3, "soft"), B("quali", 3, "soft"), B("start")],
                [B("setup", 4, "medium"), B("setup", 3, "medium"), B("tyre", 4, "hard"), B("quali", 3, "soft"), B("quali", 3, "soft"), B("start")]),
    }
    return {"shared": shared, "split": split, "mixed": mixed}


def block_info(b: Block, session: str, ab: bool, quality: float):
    """Information a block gives the running car, as {item: n}."""
    y = dict(YIELD[b.kind])
    if b.kind in ("tyre", "long", "quali", "setup", "setup_br", "install") and b.tyre:
        y["tyre_" + b.tyre] = TYRE_YIELD[b.kind]
    unit = b.count if b.kind in ("pit", "start") else b.laps
    q = quality if b.kind not in ("pit", "start") else 1.0
    out = {k: v * unit * q for k, v in y.items()}
    if b.kind == "part_new" and ab:
        out["parts"] *= AB_MULTIPLIER
    return out


def run(policy: str, mismatch=0.35, engineer=1.0, sim_quality=1.0):
    plan = plans()[policy]
    carry = {k: v[3] * v[0] * (sim_quality if k in ("setup_race", "setup_quali", "parts") else 1.0) for k, v in ITEMS.items()}
    n = [{k: 0.0 for k in ITEMS} for _ in range(2)]          # information gathered on track this weekend (decays)
    K = lambda c: {k: (carry[k] + n[c][k]) / (carry[k] + n[c][k] + ITEMS[k][0]) for k in ITEMS}
    snap = {"start": [K(0), K(1)]}
    used = {}
    sets = [0.0, 0.0]
    for s in ("FP1", "FP2", "FP3"):
        c1, c2 = plan[s]
        ab = any(b.kind == "part_ctrl" for b in c2) and any(b.kind == "part_new" for b in c1)
        used[s] = [sum(b.minutes() for b in c1), sum(b.minutes() for b in c2)]
        sets[0] += sum(SET_COST[b.kind] for b in c1)
        sets[1] += sum(SET_COST[b.kind] for b in c2)
        for i in range(max(len(c1), len(c2))):
            blocks = [c1[i] if i < len(c1) else None, c2[i] if i < len(c2) else None]
            infos = [block_info(b, s, ab, SESSION_QUALITY[s] * engineer) if b else {} for b in blocks]
            same = blocks[0] and blocks[1] and blocks[0].kind.removesuffix("_br") == blocks[1].kind.removesuffix("_br") and blocks[0].tyre == blocks[1].tyre
            bracket = bool(blocks[0] and blocks[1] and blocks[0].kind == "setup_br" and blocks[1].kind == "setup_br")
            for c in (0, 1):
                for item, v in infos[c].items():
                    n[c][item] += v
                    cls = ITEMS[item][1]
                    t = transfer(cls, mismatch)
                    if bracket and item in ("setup_race",):
                        t = min(1.0, t * BRACKET_GAIN)
                    elif same and cls in ("concept", "team"):
                        t *= (1 - OVERLAP)
                    n[1 - c][item] += v * t
        if s != "FP3":
            for c in (0, 1):
                for k, v in ITEMS.items():
                    n[c][k] *= v[2]
            snap["after_" + s] = [K(0), K(1)]
        else:
            snap["end_FP3"] = [K(0), K(1)]
    snap['sets'] = sets
    return snap, used


PURPOSE = {"install": "installation laps, systems check", "part_new": "new part, run (A)", "part_ctrl": "control car, run (B)", "setup": "setup run",
           "setup_br": "bracketed setup run (cars on opposite values)", "long": "long run (race pace, tyre wear, fuel)", "quali": "qualifying simulation",
           "tyre": "tyre run", "pit": "pit stop practice", "start": "practice start"}


def timeline(policy):
    """Plain-text runtime: each run with start minute, laps, tyre and purpose, per car and session."""
    plan = plans()[policy]
    lines = []
    for s in ("FP1", "FP2", "FP3"):
        for c, blocks in enumerate(plan[s]):
            t = 0.0
            for b in blocks:
                n = b.count if b.kind in ("pit", "start") else b.laps
                lines.append(f"{s} car{c + 1} {t:5.0f}-{t + b.minutes():3.0f} min  {PURPOSE[b.kind]:46s} {b.tyre or '':7s} {n} {'stops' if b.kind == 'pit' else 'starts' if b.kind == 'start' else 'laps'}")
                t += b.minutes()
    return lines


def show(policy, snap, used):
    print(f"\n=== policy: {policy}   minutes used per car (FP1/FP2/FP3): " + "  ".join(f"{s} {used[s][0]:.0f}/{used[s][1]:.0f} of {SESSION_MIN[s]}" for s in used) + f"   tyre sets used {snap['sets'][0]:.1f}/{snap['sets'][1]:.1f} of {PRACTICE_SET_BUDGET:.0f}")
    cols = ["start", "after_FP1", "after_FP2", "end_FP3"]
    print(f"{'item':12s}" + "".join(f"{c:>20s}" for c in cols))
    for k in ITEMS:
        row = f"{k:12s}"
        for c in cols:
            a, b = snap[c]
            row += f"{100 * a[k]:>11.0f}% /{100 * b[k]:>4.0f}%   "
        print(row)


if __name__ == "__main__":
    results = {}
    for pol in ("shared", "split", "mixed"):
        snap, used = run(pol)
        results[pol] = {"snap": snap, "used": used}
        if "--json" not in sys.argv and "--timeline" not in sys.argv:
            show(pol, snap, used)
    if "--timeline" in sys.argv:
        for pol in ("mixed",):
            print("\n".join(timeline(pol)))
    elif "--json" in sys.argv:
        print(json.dumps(results))
    else:
        print("\n--- sensitivity of end-of-FP3 knowledge (car 1) to how different the two drivers are (mismatch) ---")
        for mm in (0.15, 0.35, 0.60):
            row = f"mismatch {mm:.2f}: "
            for pol in ("shared", "split", "mixed"):
                snap, _ = run(pol, mismatch=mm)
                e = snap["end_FP3"][0]
                row += f"{pol}: setup {100 * e['setup_race']:.0f}% quali {100 * e['setup_quali']:.0f}% tyres(s/m/h) {100 * e['tyre_soft']:.0f}/{100 * e['tyre_medium']:.0f}/{100 * e['tyre_hard']:.0f}% parts {100 * e['parts']:.0f}%   "
            print(row)
        print("\n--- weak engineer pairing (quality 0.7) and poor factory correlation (0.5) ---")
        for label, kw in (("weak engineer", dict(engineer=0.7)), ("poor correlation", dict(sim_quality=0.5))):
            snap, _ = run("mixed", **kw)
            e = snap["end_FP3"][0]
            print(f"{label:17s}: setup {100 * e['setup_race']:.0f}% quali {100 * e['setup_quali']:.0f}% parts {100 * e['parts']:.0f}% fuel {100 * e['fuel']:.0f}%")
