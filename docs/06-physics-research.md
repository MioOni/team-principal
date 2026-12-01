# 06 — Physics research

Status: draft v1, 1 Dec 2026. This is the physics and race-modelling reading list turned into a build plan:
what the literature says, what we implement, how far we go in each slice, and what is still unverified.

## How to read this doc

Every statement carries a confidence tag so nobody (including future us) mistakes a guess for a measurement.

| Tag | Meaning |
|---|---|
| **[V]** | Read in the source text during this research round. |
| **[S]** | Seen only in a search snippet or a secondary/news article. Treat as a hint. |
| **[K]** | Standard vehicle-dynamics / engineering knowledge, not taken from a fetched source. |
| **[D]** | Our design proposal. Not a fact about real F1. |

Rule: no number from an **[S]** or **[K]** line goes into game code as a constant. It goes into a data file with a
`source` and `confidence` field, and gets calibrated (see section 12).

Licence reminder: the TUM FTM code (race-simulation, laptime-simulation) is LGPL-3.0. We read the papers and
re-implement. We do not copy code (`docs/02-github-research.md`).

---

## 1. What the literature says about structure

- Race simulations in the literature are **lap-wise**: lap time is a sum of terms (base, tyre, fuel, car, driver,
  start, pit), race time is the running sum, and positions are resolved by comparing race times. [V] (Heilmeier et al.)
- Probabilistic effects (lap-time scatter, pit-time scatter, safety car, failures) are added on top and evaluated with
  Monte Carlo runs. [V]
- The authors deliberately chose parameters that can be estimated from public lap-time data. [S]
- Strategy decisions have been automated with neural networks fed with a handful of race-state features (the "Virtual
  Strategy Engineer"), with reinforcement learning, and with optimisation. [V/S]

**What this means for us [D]:** we use *two* resolutions of the same physics.

1. **Continuous race sim** (the one you watch): cars move along a racing line with live speed, tyres, wake, energy.
2. **Lap-wise planning model** (a cheap summary of the same car): used by AI strategists and by *your* strategist
   to plan, and used for fast-forward and off-screen races. Its accuracy is exactly the strategist's skill.
   A bad strategist plans with a worse model. That is the "information and uncertainty" pillar made concrete.

The two must agree on average. A standing test: run both on the same race and assert the finishing times stay within
a tolerance (section 12).

---

## 2. Lap-time simulation (the car model's engine)

### What the literature shows
- Quasi-steady-state (QSS) point-mass sims: grip limited by a friction ellipse, friction proportional to normal load,
  aero drag and downforce both proportional to speed squared, power-limited acceleration after drag, braking limited
  by grip only. [V] (Applied Sciences 10(4) 1498)
- That paper avoids the usual forward/backward passes from corner apexes and instead runs a look-ahead loop that
  brakes early enough to meet the next corner limit; it steps about 0.1 m along the track and reports a few seconds per
  run. It neglects load transfer and gives a critical radius (about 144 m for its vehicle) above which grip does not
  limit speed. [V]
- The classic QSS method (forward/backward passes from corner speed limits) is textbook. [K]
- Heavier models: a single-track model with longitudinal, lateral and yaw motion, empirical combined-slip tyres,
  speed-dependent aero centre of pressure (Oxford F1 optimal-control thesis). It has no pitch, roll or heave. [V]
- Optimal-control sims find the true minimum-time trajectory but are far more expensive. [S]

### What we implement [D]
| Slice | Model |
|---|---|
| 1 | Point mass on a fixed racing line. Friction ellipse + load-sensitive grip + v² aero + power/drag limit. Forward/backward passes. Precomputed speed profile per (track, setup, tyre state bucket). |
| 2-3 | Same profile, but scaled live by tyre state, fuel mass, dirty air, slipstream, energy deployment. |
| later | Optional bicycle model (yaw, load transfer left/right and front/rear) for the "lab" screen only, to show the balance trade-offs. Never in the race loop unless profiling says it's cheap. |

Key point: the **speed profile is data**, computed once per setup change and cached. The race loop does lookups and
scaling, not integration. That is what lets a browser run 20 cars plus a world sim.

### Racing line
- Minimum-curvature optimisation is the standard way to build a racing line from track edges. [S] (TUM FTM work)
- We precompute it offline per fictional circuit and store it in `data/tracks/`. [D]
- Overtaking and defending use lateral offset from this line. [D]

---

## 3. Tyres

### What the literature shows
- Tyre force depends on vertical load, and the friction coefficient **falls** as load rises. Peak force rises with load
  roughly as Fz to a power between 0.7 and 0.9. [V/S] (Wikipedia, citing Milliken)
- The Oxford F1 model interpolates peak friction between 2 kN and 6 kN per tyre: longitudinal from 1.75 down to 1.40,
  lateral from 1.80 down to 1.45. Shape factors about 1.9. [V]
- Grip depends on temperature as a peaked curve, with a working window typically quoted as roughly 90-120 °C. [S]
  Cold tyres lose seconds, not tenths. [S]
- Rule-of-thumb sensitivity: 1% grip is worth roughly 0.3 s of lap time, about the same as carrying 10 kg extra. [S, snippet truncated]
- Optimal-control studies model tyre grip as a function of **wear and temperature**, with a thermodynamic model plus
  an extra **carcass-temperature** state. Overheating accelerates wear, and wear reduces grip. [V] (Tremlett & Limebeer)
- Compound deltas from a recent F1 strategy paper: with a fresh set, soft is the reference, hard costs about 2 s per
  lap more, and the hard overtakes the soft after about 18 laps. Soft and medium show a small warm-up effect over the
  first 5-10 laps. These are for one unspecified track. [V]
- A Bayesian analysis of real race data found about 0.05-0.06 s per lap of degradation for hard and medium, with wide
  intervals and little evidence of a difference between compounds, and a negative apparent degradation in the first
  laps of a stint (warm-up). One driver, one race. [V]

### What we implement [D]
State per tyre set: `T_surface`, `T_carcass`, `wear ∈ [0,1]`, `age_laps`, plus later `graining` / `blister` flags.

```
grip = mu_base(compound) * f_temp(T_surface; centre, width) * f_wear(wear) * f_load(Fz) * track_grip
f_load(Fz): friction falls with load, exponent ~0.8 as a starting point (calibrate)
heat_in   = k_heat * (slip power)            // from the lap-time model's slip estimate
heat_out  = k_cool(speed, ambient, T_track)
wear_rate = k_wear(compound) * slip_energy * g(T_surface above window)
```

- Four numbers per compound drive the feel: window centre, window width, base grip, wear rate. Plus warm-up speed.
- Hard = wide window, slow wear, low peak. Soft = narrow window, fast wear, high peak. Wet/intermediate get their own
  parameters (section 8).
- **Why this matters for management:** the out-lap/warm-up cost, undercut/overcut, and "tyre cliff" fall out of the
  state, not out of scripted rules.
- Tyre "feel" for the player is communicated through the diagnostics system: *"rear-left surface is 14 °C above window,
  expect graining"*, with noise (section 10).

---

## 4. Aerodynamics

### Downforce, drag, ride height
- Downforce and drag scale with v². Coefficients can vary with speed, and the centre of pressure moves with speed,
  which shifts the front/rear balance. The Oxford model uses density 1.2 kg/m³ and a 1.5 m² reference area, with
  coefficients given as curves. [V]
- Ground-effect underbodies are very sensitive to ride height, which is where porpoising comes from. [S, earlier search]

[D] Game model: `C_L(v, ride_height, wing_level, yaw)`, `C_D(...)` as small lookup tables per car; balance from centre of
pressure. Ride height is a *setup* variable with a performance gain and a risk (bottoming/porpoising probability
rises as it drops). Wing level trades `C_L` for `C_D`. The lab screen plots lap time vs wing level per track.

### Wake / dirty air
- Following a car reduces downforce, more at shorter distance. The downforce loss recovers with lateral offset faster
  than the drag loss, and returns to the isolated level once the offset exceeds about half a car width. [V] (Durham,
  Newbon et al.)
- The main mechanism is a dynamic-pressure deficit in the wake, attributed mostly to wheel and underbody wakes. [V]
- FIA CFD (straight-line, two identical cars), downforce retained by the follower: [V] (The Race)

| Cars | 10 m behind | 20 m behind |
|---|---|---|
| Pre-2022 cars | 55% | 65% |
| 2022 baseline | 85% | 95% |
| 2025 developed cars | 65% | 80% |
| 2026 baseline | 80% | 90% |

  The article also notes the problem tends to return as teams develop their cars, and that cornering was studied
  to 40 m but no numbers were given. [V]

[D] Game model: `downforce_retained = 1 - W(d, lateral_offset, speed, car_wake_sensitivity)`.
Parameters: gap-distance curve (use the table above as the shape), lateral recovery to zero at about half a car width,
a speed term (wake matters most in fast corners), and a per-car sensitivity so aero concept choices matter.
Regulation era is a game setting: the "wake aggressiveness" curve is how rule changes alter racing.

### Slipstream
- A following car sees reduced drag. Fan-site figures say about 10-15 km/h on a long straight and up to roughly 20 km/h
  combined with DRS. [S, low quality]
- Teams noted that wake-reduction rules also *reduced* the slipstream benefit. [S]

[D] `drag_follower = drag * (1 - s(d, offset))` with `s` peaking at short gap and zero lateral offset. Calibrate so a
straight of typical length gives the right speed delta (offline, section 12), not from the fan-site number.

### DRS vs 2026-style active aero
- DRS (flap opening, low drag) was removed after 2025. The 2026 rules have corner and straight modes (high downforce vs low
  drag) selectable in zones by any driver, plus an "overtake" energy boost for a car within one second. [V] (Motorsport Magazine)
- The same source gives expected 2026 changes of about -30% downforce, -55% drag, wheelbase 3,400 mm (from 3,600). [V]

[D] We implement a generic **aero mode** system (`mode ∈ {corner, straight}` with zone rules) and make the regulation
era decide whether it's gated by gap (DRS-like) or free (2026-like). Fictional naming in the UI.

---

## 5. Mass and fuel

- Lap time depends on car mass, and the sensitivity differs by track (the Michelin article quotes different values for
  Singapore and Spa). [S]
- A tyre-grip rule of thumb ties 10 kg to about 0.3 s per lap at an average circuit. [S, truncated snippet]
  That implies about 0.03 s per kg per lap, a common ballpark. [K]
- ⚠ A Michelin simulation article reports sensitivities of 2.5 s/kg (F1, Singapore) and 1.5 s/kg (Spa), and a race-level
  effect of about -0.44 s/kg. The extract does not make the unit basis clear (per race or per lap), so **do not use these
  yet**. Needs a direct read of the article.
- The same article describes ~100 kg fuel for a ~300 km F1 race, and a strategy of starting flat-out and saving more
  as the race goes on (about 2% saving mid-race and about 4% at the end at Singapore), possibly under-fuelling by ~2 kg. [V]
- Fuel limits in the Oxford 2014-era F1 model: 100 kg race fuel and 100 kg/h flow. [V] The 2026 rules replace the mass-flow
  limit with an energy-flow limit of 3,000 MJ/h. [V]

[D] Fuel is a first-class state: mass changes lap time through the lap-time model (not a fudge factor), and **fuel saving**
(lift and coast, lean mode) is a strategist lever with a pace cost. Fuel load at the start is a strategy decision.

---

## 6. Power unit and energy management

- 2014-era model: MGU-K ±120 kW, 4 MJ energy store, up to 2 MJ recovered and 4 MJ deployed per lap; MGU-H unrestricted
  flow. [V] (Oxford)
- 2026 rules: MGU-K 350 kW, MGU-H removed, ICE about 400 kW (versus 550-560 kW), recovery up to 8.5 MJ per lap, minimum
  mass 768 kg (from 800). About 50/50 split between ICE and electric. [V] (Motorsport Magazine)
- Energy management is, in the literature, an **optimal-control** problem: where on the lap you deploy decides the lap
  time. [S]

[D] Game model:
- State: `soc` (store), `fuel_energy_used`, per-lap deploy/harvest budgets.
- Control (by the driver AI, steered by the engineer/strategist): a **deployment map** (e.g. "attack", "balanced", "harvest")
  that allocates the per-lap energy across straight sections. Simple, explainable, and enough for decisions like
  "save energy now to attack in 5 laps".
- Overtake boost: a short, limited extra deployment when within a time gap, as in the 2026 description.
- Power-unit development (efficiency, cooling, reliability) feeds `P_max`, `soc` capacity and failure rates.

---

## 7. Race simulation layer

### Lap time composition (planning model)
From the literature, lap time = base + tyre + fuel + car + driver + start/grid + pit in/out terms. [V]
We add: wake penalty, slipstream gain, energy deployment, weather, and noise. [D]

### Start
- A simple start model: time lost from grid position uses a square-root-of-distance form with an average
  acceleration of about 11.2 m/s², 8 m slot spacing, and a small reaction constant. [V, as extracted. Check the paper before using the constants]

### Pit stops
- Pit loss = time driving the pit lane minus time on track for the same section. It is added to the in-lap and out-lap. [V]
- Real stop durations are skewed; the literature uses a **log-logistic** distribution fitted per team. [V]
- Under full-course yellow, the loss shrinks, but "halve it" is not accurate; it depends on layout and on where
  pit entry/exit fall relative to the neutralised zone. [V]
- A recent F1 strategy paper measured relative to a normal lap: in-lap about +11.5 s, out-lap about +15 s, both in
  consecutive laps about +26.6 s, with an 80 km/h pit limit. One track. [V]
- Data points: a blog analysis of F1 pit-lane durations 2011-2024 reports mean about 24.4 s, SD about 3.4 s, IQR about 22-26 s
  (pit-lane time, not stationary). [S, low quality] Stationary stop times in recent seasons are roughly 2-3 s. [S]

[D] Pit stop = pit-lane geometry (from the track file) + stationary time drawn from a team-skill-dependent log-logistic
distribution + rare failures (slow wheel nut, unsafe release). Crew training and equipment in the game change the
distribution. All real numbers get replaced by calibrated ones.

### Safety car and VSC
- Literature approach ("ghost car"): each driver gets a private virtual safety car; when the phase starts the driver
  runs a slow lap until reaching it, then stays behind it at the neutralised pace. The ghost car doesn't affect other
  cars. [V]
- Neutralised lap times: about 1.4x base lap for VSC and about 1.6x for SC. Tyre wear and fuel use fall to about 50% under VSC
  and 25% behind the SC. Overtaking is forbidden if a VSC affects at least half a lap. [V]
- Strategy features: "pit on the first lap of a yellow phase", and the optimal pit lap can shift so that both the in-lap
  and out-lap fall inside the phase. [V]

[D] In a continuous sim we do not need the ghost-car trick. We model a real safety car on the racing line with a speed
limit, bunching, and lapped-car rules. The ghost-car numbers (1.4x / 1.6x, 50% / 25% wear) are still useful for the
lap-wise planning model and as a calibration target.

### Overtaking
- Lap-wise literature: an overtake is assumed when the pursuer's computed race time is sufficiently smaller than the car
  ahead's, and lap times of both are adjusted. [V] The exact threshold and time-loss values were **not** visible in
  the readable parts of the sources and the dissertation was blocked by the host's bot protection.

[D] Continuous overtake resolver, per approach to a braking zone:
1. Pace delta from physics (tyre, energy, fuel, wake, slipstream), not from stat sticks.
2. Gap at the braking point and zone **overtaking difficulty** (stored per zone in the track file).
3. Driver traits: aggression, braking skill, racecraft, risk appetite.
4. Outcome: clean pass, defended, side-by-side into the next corner, contact (with damage and penalty rules).
5. Cost to both: passer loses some time, passed car loses more. Both lose energy and tyre.
Tuning target: DRS-era overtake counts per race at different tracks, calibrated from public timing data offline.

### Reliability and incidents
- The literature estimates driver accident probability and team failure probability with Beta-Bernoulli Bayesian updating
  (prior fitted from pooled data, posterior from that driver/team's record). [V]
- Lap-time scatter: deviations around a smooth per-stint fit are approximately normal, so add zero-mean Gaussian noise with a
  driver-specific SD. First two laps, pit laps and neutralised laps are excluded from the fit. [V]

[D] We use the same structure for the game, with a twist: **reliability is physical state**. Failures come from
stress accumulation (component temperatures, vibration, mileage vs design life) and from the quality of the
engineering department, so "reliability" is an investment decision and not a hidden stat. The Beta-Bernoulli model is
the AI strategist's and the player's *belief* about failure probability, which is updated as the season goes on.

---

## 8. Weather and track surface

### Track evolution
- Rubber laid down on the racing line increases grip over a weekend. Rain or wind can wash it away, returning the track to
  a "green" state. [S] (Catapult, f1technical)
- A 2011 article reports an average dry-weather improvement of about 2.5 s (the snippet does not say over what period,
  probably a weekend) and a 3.2% improvement in one corner-heavy sector between first practice and qualifying. [S, old and journalistic]
- Going off the line gets worse as the weekend goes on, because dust is cleared from the line but not from the rest. [S]
- Rubber is laid down by hot tyres and lost when cars run slowly and tyres cool, e.g. under yellows. [S] (US racing sources)

[D] A grid of `rubber[s, lateral_bin]` per track with grip multiplier; cars add rubber proportional to slip energy on the
line, caution/neutralised laps and rain remove it. Off-line dust penalty. Cheap, and gives the "track is ramping up,
extend the stint" effect.

### Wet running
- Friction vs water depth can be approximated with an exponential decay to a "final" value. [S] (Beautru et al.)
- Between wet grip and full hydroplaning, water films of roughly 1-3 mm already matter a lot, and speed and tread pattern
  affect squeeze-out. [S] (Springer wet-braking study)
- Most of this literature is passenger-car and aircraft. **We found no F1-specific wet-grip model.** This is a known gap.

[D] First version: `water_depth(s, t)` per track cell from rain intensity and drainage, `grip_mult = mu_dry_fraction(h, tyre)`
with tyre-specific drainage capacity, an aquaplaning speed threshold that falls with depth, and drying rate from
temperature, wind and the dry line. Calibrate against *behaviour* ("inters become faster than slicks at depth X"), not
against a paper.

---

## 9. R&D and the "why am I slow?" loop

- F1 regulates aero development with a sliding scale: a baseline of 320 wind-tunnel runs and 2,000 CFD tests per
  two-month period, scaled by championship position, resetting on a schedule. Recent figures: the team at 90% gets 288
  runs and 1,800 CFD tests; one at 115% gets more. [V] (Motorsport.com) Earlier press says the leader is cut by 25% and the last
  team gets +15%. [S]
- Wind-tunnel test output is basic: downforce, drag, yaw moment and side force. [S]
- Correlation between CFD, tunnel and track is a recognised failure mode: a part that tests well can disappoint on track. [S, earlier searches]

[D] Game mechanics:
- **R&D budget is spent as "tunnel runs / CFD time / track test time"**, with a sliding-scale handicap setting.
- Each development project has a *true* effect on car parameters and a *predicted* effect with noise that shrinks with the
  quality of the facilities and staff. The gap between predicted and true is the **correlation risk**.
- The race engineer's diagnostics attribute lost time to causes with confidence ("1.8 tenths from mid-corner understeer,
  confidence 70%"). Good staff give narrower error bars. This is the main way information quality becomes gameplay.

---

## 10. Car parameter sheet (first pass, about 20)

Reference values come from the Oxford 2013/2014 F1 model unless marked. They are plausible magnitudes for tuning, not
final game values. [V]

| Group | Parameter | Reference | Notes |
|---|---|---|---|
| Mass | Car + driver | 660-710 kg (2013/14 model); 768 kg min in 2026 rules | Fuel on top (≈100 kg start) |
| Mass | Static balance | CoM 1.8 m from front axle on 3.4 m wheelbase (≈47% front, derived) | Setup lever |
| Mass | CoM height | 0.3 m | |
| Mass | Yaw inertia | 450 kg·m² | Bicycle model only |
| Power | ICE peak | 560 kW (2013), 440 kW (2014), ≈400 kW (2026 rules) | Power curve, not a constant |
| Power | MGU-K | ±60 kW (2013 KERS), ±120 kW (2014), 350 kW (2026) | Deploy/harvest limits |
| Energy | Store + per-lap limits | 4 MJ store, 2 MJ recover, 4 MJ deploy (2014); 8.5 MJ recover (2026) | |
| Aero | Reference area | 1.5 m² | |
| Aero | Air density | 1.2 kg/m³ | Weather-dependent |
| Aero | `C_L`, `C_D` | curves vs speed (and ride height, our extension) | Wing level scales both |
| Aero | Wake sensitivity | game parameter (section 4) | Concept choice |
| Tyre | Peak μ long / lat | 1.75→1.40 / 1.80→1.45 for 2→6 kN per tyre | Load sensitivity built in |
| Tyre | Shape factors | ≈1.9 | Only if we use a Magic-Formula-like curve |
| Tyre | Thermal window | ≈90-120 °C (typical) [S] | Per compound centre/width |
| Tyre | Wear rate, warm-up rate | per compound | Calibrated |
| Chassis | Wheelbase | 3.4 m (2013/14 model); 3,400 mm in the 2026 rules (from 3,600) | |
| Brakes | Cooling / fade | game parameter | Optional, later |
| Reliability | Component life, stress sensitivities | game parameters | Section 7 |

The first playable car should use **about 15 of these**, with the rest stubbed. The point of the sheet is that every
upgrade in the game maps to one of these rows.

---

## 11. Mapping research to the roadmap

| Slice | Research feeds it |
|---|---|
| 1 Track + lap-time sim | Section 2 (QSS point mass), 3 (grip vs load), 4 (v² aero), 5 (mass), 10 (parameters). Lab screen: wing level vs lap time. |
| 2 Race sim v1 | Section 3 (thermal tyres + wear), 5 (fuel), 7 (pit loss, scatter, start), the lap-wise planning model, and the first diagnostics. |
| 3 Race sim v2 | Section 4 (wake, slipstream, aero modes), 6 (energy), 7 (overtake, SC/VSC, failures), 8 (weather, track evolution). |
| 4 Car and R&D | Section 9 (budgets, correlation risk, sliding scale), 10 (parameter sheet). |
| 5-6 Team and world | Section 7 (Beta-Bernoulli beliefs), 9 (information quality), the lap-wise model for AI/off-screen races. |

---

## 12. Gaps, unverified items and validation plan

### Unverified or weak
1. **Dissertation not read.** The TUM dissertation (Heilmeier) has the equations and parameter values for tyre
   degradation, fuel effect, overtaking thresholds and pit losses. The host blocked automated access. Ask Ndari to download it,
   or read it in a browser. This is the most valuable single source.
2. **Michelin mass-sensitivity units** unclear (section 5).
3. **Slipstream numbers** come from a fan site. Treat as a sanity check only.
4. **Compound deltas** (2 s/lap, 18-lap crossover) are one track in one paper.
5. **Wet grip**: no F1-specific model found.
6. **Ride-height / porpoising** and **CFD-tunnel-track correlation** came from earlier search results and were not re-read in full this round.
7. **Single-source regulation facts** (2026 power, mass, active aero) come from one magazine feature. Re-check before relying on them in a "regulation era" data file.
8. **Compute cost claims** (point mass vs bicycle model) from earlier results, not re-verified.

### Validation plan
- **Unit-physics tests (no data needed):** a flat circular corner at μ and radius R gives v = √(μ g R) without aero; with aero,
  speed rises as expected; braking distance matches v²/(2 μ g); power-limited top speed matches drag balance; energy is conserved.
- **Cross-model test:** continuous race sim vs lap-wise planning model on the same race within a tolerance.
- **Data calibration (offline, later):** use FastF1 (MIT) and public timing data to fit stint degradation, pit-loss
  distributions, overtake frequencies and lap-time scatter. Store fitted constants in data files with source and date.
  We never ship the raw data, and all game content stays fictional.
- **Sensibility dashboards:** lap time vs wing level, vs fuel, vs tyre age, vs gap-to-car-ahead, drawn automatically on every
  commit once the sim exists.

---

## 13. Sources

Papers and technical
- Heilmeier et al., *Application of Monte Carlo Methods to Consider Probabilistic Effects in a Race Simulation for Circuit Motorsport*, Appl. Sci. 2020, 10(12), 4229. https://www.mdpi.com/2076-3417/10/12/4229
- Heilmeier et al., *Virtual Strategy Engineer: Using Artificial Neural Networks for Making Race Strategy Decisions in Circuit Motorsport*, Appl. Sci. 2020, 10(21), 7805. https://mdpi.com/2076-3417/10/21/7805
- Heilmeier et al., race simulation for strategy decisions (2018 abstract). https://mediatum.ub.tum.de/node?id=1462798
- Heilmeier, dissertation *Simulation of Circuit Races for the Objective Evaluation of Race Strategy Decisions* (TUM). https://mediatum.ub.tum.de/doc/1647512/1647512.pdf (not readable by our tools)
- *Towards Learning-Based Formula 1 Race Strategies*, arXiv 2512.21570. https://arxiv.org/pdf/2512.21570
- Bayesian tyre degradation from race data, arXiv 2512.00640. https://arxiv.org/pdf/2512.00640
- Boettinger & Klotz, *Mastering Nordschleife*, arXiv 2306.16088. https://arxiv.org/abs/2306.16088
- Newbon et al., *Aerodynamic analysis of Grand Prix cars operating in wake flows*, Durham. https://durham-repository.worktribe.com/output/1374025/aerodynamic-analysis-of-grand-prix-cars-operating-in-wake-flows
- Oxford thesis (F1 car optimal control model with ERS and fuel limits). https://ora.ox.ac.uk/objects/uuid:db0437cc-0b4f-495d-96d5-524ea4bfda5e/files/m0745125c68504d40553beb40568db35a
- Quasi-steady-state lap-time method, Appl. Sci. 2020, 10(4), 1498. https://www.mdpi.com/2076-3417/10/4/1498/htm
- Tremlett & Limebeer, *Optimal tyre usage for a Formula One car*, Vehicle System Dynamics 2016. https://ui.adsabs.harvard.edu/abs/2016VSD....54.1448T
- *Optimal tyre management of a formula one car*. https://pure.uj.ac.za/en/publications/optimal-tyre-management-of-a-formula-one-car/
- Tyre load sensitivity (Milliken data). https://en.wikipedia.org/wiki/Tire_load_sensitivity

Industry / press (lower confidence)
- The Race, FIA CFD data on aero losses. https://www.the-race.com/formula-1/exclusive-new-data-f1-aero-losses-ruining-close-racing
- Motorsport Magazine, 2026 technical guide. https://www.motorsportmagazine.com/special-article/f1-26-new-season-guide/6/inside-f1s-2026-tech-revolution-active-aero-50-50-hybrid-power-and-lighter-cars
- Michelin Canopy, fuel-saving article (units unclear). https://simulation.michelin.com/canopy/technical-articles/fuel-saving-secrets-why-f1-cars-conserve-fuel-while-f2-cars-go-all-out
- Motorsport.com, aero testing restrictions reset. https://au.motorsport.com/f1/news/winners-losers-f1-aerodynamic-testing-reset/10742458/
- Formula1.com, tyre working window (Tech Tuesday). https://www.formula1.com/en/latest/article.tech-tuesday-last-time-f1-went-to-turkey-mercedes-were-5s-off-the-pace-in.77QDl1t2r0W87X2tVItoK2.html
- Autosport, tyre temperature and grip. https://www.autosport.com/f1/news/why-peak-tyre-temperature-is-an-elusive-state-for-f1-cars-to-attain/10680110/
- Pitpass, track evolution (2011). https://www.pitpass.com/44927/
- Catapult, track surface and strategy. https://catapult.com/blog/race-strategy-f1-track-surface
- Springer, wet grip and water height. https://link.springer.com/article/10.1007/s41104-020-00056-z
- Beautru et al., friction vs water depth. https://vtechworks.lib.vt.edu/server/api/core/bitstreams/1b0cd260-5201-4d92-a645-03c9ce7a5e91/content
- Pit-lane duration blog analysis. https://v3rac1ty.github.io/posts/F1_ML_Analysis/
- Slipstream explainer (fan site). https://www.f1-fansite.com/glossary/slipstream/
