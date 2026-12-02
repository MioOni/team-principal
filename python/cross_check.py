"""Cross-check: the TypeScript solver (src/sim/lapsim.ts) against the independent Python reference on every circuit in data/tracks.
Run: python3 python/cross_check.py   (needs numpy-free scipy only; exits 1 if any lap differs by more than 0.05 s)
"""
import json
import pathlib
import subprocess
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import lapsim_reference as ref  # noqa: E402

root = pathlib.Path(__file__).resolve().parent.parent
TOL_LAP_S = 0.05
TOL_SPEED_KMH = 1.0

ts = json.loads(subprocess.check_output(["node", str(root / "scripts" / "lap-report.ts"), "--json"], cwd=root))
car = ref.load_car(root / "data" / "eras" / "era1-hybrid-drs.json")
bad = False
for row in ts:
    track_json = json.load(open(root / "data" / "tracks" / f"{row['id']}.json"))
    tr = ref.sample_track(track_json)
    rho = ref.air_density(tr["alt"], tr["temp"])
    cases = [("base", car, {}), ("wing 8", dict(car, wing=8), {}), ("+50 kg fuel", car, {"fuel": 50.0}), ("no hybrid", car, {"hybrid": "none"})]
    for name, c, kw in cases:
        t, v, f = ref.solve_lap(tr, c, rho, **kw)
        ts_case = row["cases"][name]
        dt = ts_case["lapTimeS"] - t
        dv = max(abs(a * 3.6 - b) for a, b in zip(v, ts_case["speedKmh"]))
        ok = abs(dt) <= TOL_LAP_S and dv <= TOL_SPEED_KMH
        bad |= not ok
        print(f"{row['id']:10} {name:12} ts {ts_case['lapTimeS']:8.3f} s  py {t:8.3f} s  diff {dt:+.4f} s  max speed diff {dv:.3f} km/h  {'ok' if ok else 'FAIL'}")
sys.exit(1 if bad else 0)
