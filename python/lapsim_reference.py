"""Reference lap-time model (numpy/scipy), written independently of src/sim/lapsim.ts from the same published description:
point mass on a fixed line, per-axle tyre force F = p1*Fz + p2*Fz^2 per tyre (Heilmeier 2022), load transfer along and across,
v^2 aero, friction ellipse, power-limited acceleration, forward and backward passes (docs/06-physics-research.md section 2).

Where the TypeScript solver iterates, this one solves in closed form or with a root finder, so a mistake in one is unlikely
to be a mistake in the other. Usage: python3 python/cross_check.py
"""
import json
import math
from scipy.optimize import brentq

G = 9.80665


def load_car(era_path):
    d = json.load(open(era_path))
    v = lambda sec, key: d[sec][key]["value"]
    return dict(
        m=v("car", "mass"), L=v("car", "wheelbase"), t=v("car", "trackWidth"), h=v("car", "comHeight"),
        ff=v("car", "staticFrontWeightFraction"),
        cda=v("car", "dragArea"), cda_drs=v("car", "dragAreaDrsOpen"),
        clf=v("car", "liftAreaFront"), clr=v("car", "liftAreaRear"),
        roll=v("car", "rollingResistance"),
        pf=v("car", "tyreModelFront"), pr=v("car", "tyreModelRear"),
        l2l=v("solver", "tyreLongToLatRatio"), eff=v("solver", "drivetrainEfficiency"), lam=v("solver", "rollTransferFrontShare"),
        pice=v("powerUnit", "iceMaxPower") * 1e3, pk=v("powerUnit", "mgukPower") * 1e3, edep=v("powerUnit", "energyDeployPerLapMax") * 1e6,
        vmax=v("solver", "maxSpeed"),
        wing=v("aero", "wingLevelDefault"), wing0=v("aero", "wingLevelDefault"),
        wl=v("aero", "wingLiftPerLevel"), wlc=v("aero", "wingLiftCurvature"), wd=v("aero", "wingDragPerLevel"), wdc=v("aero", "wingDragCurvature"),
        grip=1.0,
    )


def air_density(alt, temp):
    p = 101325 * (1 - 2.25577e-5 * alt) ** 5.25588
    return p / (287.05 * (temp + 273.15))


def wing_factors(c):
    s = c["wing"] - c["wing0"]
    return 1 + c["wl"] * s - c["wlc"] * s * s, 1 + c["wd"] * s + c["wdc"] * s * s


def aero(c, rho, v, drs):
    fl, fd = wing_factors(c)
    q = 0.5 * rho * v * v
    return q * c["clf"] * fl, q * c["clr"] * fl, q * (c["cda_drs"] if drs else c["cda"]) * fd


def ay_capacity(c, rho, v, drs=False):
    """Largest lateral acceleration at speed v. Fy = A + B Fy^2 is a quadratic: transfer is proportional to Fy."""
    df, dr, _ = aero(c, rho, v, drs)
    w = c["m"] * G
    fzf = w * c["ff"] + df
    fzr = w * (1 - c["ff"]) + dr
    A = c["grip"] * (c["pf"]["p1"] * fzf + c["pr"]["p1"] * fzr + 0.5 * (c["pf"]["p2"] * fzf ** 2 + c["pr"]["p2"] * fzr ** 2))
    B = c["grip"] * 2 * (c["h"] / c["t"]) ** 2 * (c["pf"]["p2"] * c["lam"] ** 2 + c["pr"]["p2"] * (1 - c["lam"]) ** 2)
    fy = A if abs(B) < 1e-18 else (1 - math.sqrt(1 - 4 * A * B)) / (2 * B)
    return fy / c["m"]


def corner_limit(c, rho, kappa):
    k = abs(kappa)
    if k < 1e-9:
        return c["vmax"]
    g = lambda v: ay_capacity(c, rho, v) - v * v * k
    if g(c["vmax"]) >= 0:
        return c["vmax"]
    return brentq(g, 1.0, c["vmax"], xtol=1e-10)


def axle_force(p, fz, d, grip):
    fz = max(0.0, fz)
    d = min(abs(d), fz / 2)
    return grip * (p["p1"] * fz + p["p2"] * (fz * fz * 0.5 + 2 * d * d))


def loads(c, a, ax, ay):
    w = c["m"] * G
    lt = c["m"] * ax * c["h"] / c["L"]
    lat = c["m"] * abs(ay) * c["h"] / c["t"]
    return w * c["ff"] + a[0] - lt, w * (1 - c["ff"]) + a[1] + lt, lat * c["lam"], lat * (1 - c["lam"])


def share(ay, cap):
    u = min(1.0, abs(ay) / max(cap, 1e-9))
    return math.sqrt(max(0.0, 1 - u * u))


def accel(c, rho, v, ay, slope, drs, pwheel):
    a = aero(c, rho, v, drs)
    s = share(ay, ay_capacity(c, rho, v, drs))
    roll = c["roll"] * (c["m"] * G + a[0] + a[1])
    grade = c["m"] * G * slope
    pw = pwheel / max(v, 1.0)

    def f(ax):
        fzf, fzr, df, dr = loads(c, a, ax, ay)
        trac = c["l2l"] * axle_force(c["pr"], fzr, dr, c["grip"]) * s
        return ax - (min(pw, trac) - a[2] - roll - grade) / c["m"]

    return brentq(f, -80.0, 80.0, xtol=1e-12)


def braking(c, rho, v, ay, slope):
    a = aero(c, rho, v, False)
    s = share(ay, ay_capacity(c, rho, v, False))
    roll = c["roll"] * (c["m"] * G + a[0] + a[1])
    grade = c["m"] * G * slope

    def f(dec):
        fzf, fzr, df, dr = loads(c, a, -dec, ay)
        brake = c["l2l"] * (axle_force(c["pf"], fzf, df, c["grip"]) + axle_force(c["pr"], fzr, dr, c["grip"])) * s
        return dec - (brake + a[2] + roll + grade) / c["m"]

    return brentq(f, 0.0, 200.0, xtol=1e-12)


def sample_track(track_json, step=5.0):
    lay = track_json["layout"]
    segs = lay["segments"]
    lengths = [s["lengthM"] if s["kind"] == "straight" else s["radiusM"] * math.radians(s["angleDeg"]) for s in segs]
    lap = sum(lengths)
    n = max(8, round(lap / step))
    ds = lap / n
    starts = [sum(lengths[:i]) for i in range(len(segs))]
    keys = sorted((k["atM"], k["heightM"]) for k in lay["elevation"])

    def elev_slope(s):
        k = len(keys)
        sw = s % lap
        i = k - 1
        for j in range(k):
            if keys[j][0] > sw:
                i = j - 1
                break
        sp = sw + lap if i < 0 else sw
        if i < 0:
            i = k - 1
        def at(idx):
            wraps, r = divmod(idx, k)
            return keys[r][0] + wraps * lap, keys[r][1]
        p0, p1, p2, p3 = at(i - 1), at(i), at(i + 1), at(i + 2)
        dx = p2[0] - p1[0]
        t = (sp - p1[0]) / dx
        m1 = (p2[1] - p0[1]) / (p2[0] - p0[0])
        m2 = (p3[1] - p1[1]) / (p3[0] - p1[0])
        t2, t3 = t * t, t * t * t
        dz = ((6 * t2 - 6 * t) * p1[1] + (3 * t2 - 4 * t + 1) * dx * m1 + (-6 * t2 + 6 * t) * p2[1] + (3 * t2 - 2 * t) * dx * m2) / dx
        return dz

    kappa, slope, drs = [], [], []
    si = 0
    for k in range(n):
        s = k * ds
        while si < len(segs) - 1 and s >= starts[si + 1] - 1e-9:
            si += 1
        sg = segs[si]
        kappa.append(0.0 if sg["kind"] == "straight" else (1 if sg["turn"] == "left" else -1) / sg["radiusM"])
        slope.append(elev_slope(s))
        drs.append(1 if sg["kind"] == "straight" and sg.get("drs") else 0)
    return dict(n=n, ds=ds, lap=lap, kappa=kappa, slope=slope, drs=drs, alt=lay["altitudeM"], temp=lay["airTempC"])


def solve_once(tr, c, rho, pwheel, use_drs=True):
    n, ds, kappa, slope, drs = tr["n"], tr["ds"], tr["kappa"], tr["slope"], tr["drs"]
    vlim = [corner_limit(c, rho, k) for k in kappa]
    i0 = min(range(n), key=lambda i: vlim[i])
    vf = [0.0] * n
    start = vlim[i0]
    for _ in range(12):
        vf[i0] = start
        end = None
        for k in range(n):
            i = (i0 + k) % n
            j = (i + 1) % n
            vi = vf[i]
            ax = accel(c, rho, vi, vi * vi * abs(kappa[i]), slope[i], use_drs and drs[i] == 1, pwheel)
            nxt = min(vlim[j], math.sqrt(max(vi * vi + 2 * ax * ds, 1.0)))
            if k < n - 1:
                vf[j] = nxt
            else:
                end = nxt
        if abs(end - start) < 1e-4:
            break
        start = end
    v = [0.0] * n
    v[i0] = vf[i0]
    for k in range(n - 1):
        j = (i0 - k) % n
        i = (j - 1) % n
        vj = v[j]
        vi = vj
        for _ in range(3):
            dec = braking(c, rho, 0.5 * (vi + vj), vi * vi * abs(kappa[i]), slope[i])
            vi = math.sqrt(vj * vj + 2 * dec * ds)
        v[i] = min(vf[i], vi)
    t = sum(2 * ds / (v[i] + v[(i + 1) % n]) for i in range(n))
    return t, v


def solve_lap(tr, c, rho, hybrid="average", use_drs=True, fuel=0.0):
    c = dict(c, m=c["m"] + fuel)
    pw = lambda f: (c["pice"] + c["pk"] * f) * c["eff"]
    f = 0.0 if hybrid == "none" else 1.0
    t, v = solve_once(tr, c, rho, pw(f), use_drs)
    if hybrid == "average":
        for _ in range(3):
            f = min(1.0, c["edep"] / (c["pk"] * t))
            t, v = solve_once(tr, c, rho, pw(f), use_drs)
    return t, v, f
