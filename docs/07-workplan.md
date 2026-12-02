# 07 — Workplan

Status: draft v2, 1 Dec 2026 (v2 adds the management design from `08-management-design.md`: a thin debrief loop after slice 2, slice 5 split and resized). Living document: update it at the end of every working session (tick tasks, move dates, log decisions).
The slice list matches `04-roadmap.md`. The research behind each slice is in `06-physics-research.md`. The regulation-era decision is in
`01-vision-and-decisions.md`. The management systems are designed in `08-management-design.md`.

**Sizes are rough.** A "session" means one long working chat like the ones so far. Treat every size as plus or minus 50%. There are
no calendar dates yet, because we don't know how many sessions a week you can run. Tell us and we convert sizes to dates.

---

## 1. Where we are

Done:
- Vision, decisions, architecture, roadmap, open questions (`docs/01-05`).
- Open-source survey with licence rules (`docs/02`). Permissive code can be used. LGPL/GPL code is study-only.
- Physics research v3 with confidence tags, era-1 parameter sets from the TUM dissertation, and the era plan (`docs/06`).
- Private repo `MioOni/team-principal`. No game code yet.

Decided: two regulation eras (era 1 = 2014-2019 inspired first, era 2 = ground effect 2022-2025 inspired second), 2D first, browser first,
fictional content only, deterministic simulation separate from rendering.

---

## 2. What we can build with what we have now

Checked in the sandbox on 1 Dec 2026. Package installs are refused (network off for this account), but these are already present:

| Need | Available now | Not available | Consequence |
|---|---|---|---|
| Language and tests | Node 22 with built-in TypeScript type stripping and `node --test` | Vitest | Tests use `node:test`. Code stays in "erasable" TypeScript (no `enum`, no parameter properties), so it runs unchanged under Node, esbuild and later Vite |
| Type checking | `tsc` 7.0 | | `tsc --noEmit` is the type gate |
| Bundling to the browser | `esbuild` 0.28 (in `/opt/npm-tools`) | Vite dev server | A small build script bundles the game into **one self-contained HTML file** |
| Numerical prototyping | Python 3 with numpy, scipy, matplotlib, pandas | FastF1, Jolpica client (pip refused) | Python reference model for the lap-time sim now. FastF1 calibration waits for network settings |
| 3D | | Three.js | Not needed until slice 7. Needs npm or a vendored copy |
| Desktop | | Tauri | Slice 9 |

How you play it: the cloud sandbox cannot serve a local web page to you. So every slice is published as a single-file HTML **artifact**
you open from any device. A "clone and run it on your own computer" route comes once package installs are allowed.

These tool paths are what this session had. A later session may differ, so the build script checks for esbuild and falls back with a clear
message instead of failing silently.

---

## 3. Inputs and decisions needed from you

| # | Item | Needed by | Default if we hear nothing | Unblocks |
|---|---|---|---|---|
| 1 | Does the player pick a starting era, or does every career start in era 1 and meet era 2 as a rule change? | Slice 5 (calendar design) | Every career starts in era 1; era 2 arrives as a rule change | Season loop, regulation-change event |
| 2 | One 2017-style baseline car for era 1, or two sub-eras (2014-16, 2017-19)? The race fuel allowance alone moved from 100 kg to 105 kg to 110 kg across these years [V-D], and the 2017 rules changed the cars | Slice 1 | One baseline (the dissertation's 2017 car) plus a pace-scale variant added later if wanted | Era-1 data file |
| 3 | Is a 2026-style formula a possible era 3? | After release candidate | Out of scope; re-check its rules first | Nothing now |
| 4 | Circuit character: what should the first fictional circuit feel like (fast and flowing, stop-and-go, street-like)? | Slice 1 | We design a mixed 5 km circuit and a short tight one for contrast | Lab screen and early tuning |
| 5 | Art mockups and UI direction | Slice 5 for layout, slice 8 for final art | Dark, dense, timing-screen style placeholder UI | UI structure, livery style |
| 6 | Hours or sessions per week | Any time | No calendar, sizes only | Dates |
| 7 | Allow package installs in the network settings (takes a new chat to apply) | Slice 6 for calibration, slice 7 for 3D | We work without installs through slices 0-5 | FastF1 calibration, Three.js, Tauri, Vite |
| 8 | Working title and licence | Before anything is public | Keep "Team Principal" as a placeholder name and all rights reserved | Store page, public repo |
| 9 | Playtest feedback after each slice: three bullets (felt right, felt wrong, confusing) | After each slice | We judge by exit criteria only, which misses feel | Every balancing decision |
| 10 | Accept the management re-plan: a thin debrief loop after slice 2 (slice 2b) and slice 5 grown to 7-9 sessions (proposal, doc 08 section 12) | Before slice 3 | Yes | Slice order and sizes |
| 11 | Meeting dialogue: structured choices with wording built from state, or free text lines? | Slice 5c | Structured choices | Meeting design |
| 12 | Can the board sack you? | Slice 5 | Yes, as visible pressure you can see coming | Career loop, difficulty |

Decisions 10, 11 and 12 were accepted by the owner on 1 Dec 2026: re-plan yes, structured choices (an optional free-text layer is parked, `08-management-design.md` section 6), board can sack you.

More management questions (power-unit supply in era 1, gardening-leave rules, media, personal life of staff) are in `08-management-design.md` section 14. All have defaults, so none blocks slice 0 or 1.

---

## 4. Milestone overview

| Slice | Name | What you can do at the end | Size (sessions) | Depends on |
|---|---|---|---|---|
| 0 | Setup | Repo builds, tests run, one command makes a playable HTML file, era-1 data bundle loads | 1 | none |
| 1 | Track + lap-time sim | Change wing level on a fictional circuit and see lap time, speed trace and sensitivities | 2-3 | 0 |
| 2 | Race sim v1 | Watch a 10-car race in the top-down 2D view, call pit stops, read a timing tower | 3-4 | 1 |
| 2b | Debrief loop | After a race the engineer names the causes, you hold one driver one-to-one, and the next race shows the effect | 1-2 | 2 |
| 3 | Race sim v2 | Slipstream, dirty air, DRS, overtakes, safety car/VSC, failures, ERS, team orders, race engineer explains why you are slow | 4-6 | 2 |
| 4 | Car and R&D | Spend design time on components and watch real parameters change, with correlation risk | 3 | 1, 3 |
| 5 | Team management | A full season loop with staff, money, drivers, meetings, delegation, calendar and saves (sub-steps 5a-5f) | 7-9 | 3, 4, 2b |
| 6 | Living world + era 2 | AI teams that hire, fail and go bankrupt, and a rule change into the ground-effect era | 4-6 | 5 |
| 7 | 3D | Chase, cockpit and front-wing cameras, auto-drop to 2D at high speed | 3-4 | 3 (needs Three.js) |
| 8 | Art, audio, polish | Your mockups applied, sound, onboarding, balancing | 3-5, ongoing | 5, art from you |
| 9 | Desktop + release prep | Tauri build, saves on disk, licence and legal checks, store page | 2-3 | 6 |

Cumulative: slices 0-2 about 6-8 sessions (first playable race), about 7-10 with the debrief loop (2b). Slices 0-3 about 11-16 (**"Race day" playtest**).
Slices 0-5 about 21-28 (**"Season" playtest**). Slices 0-6 about 25-34 (**"Living world and era change" playtest**). Everything to release candidate
about 33-46. Before the management re-plan these were 6-8, 10-14, 17-22, 21-28 and 29-40, so the re-plan adds 4 to 6 sessions.

Slice 7 only needs slice 3, so it can move earlier if 3D matters more to you than management depth. We'd decide at the "Race day" playtest.

---

## 5. Slice by slice

### Slice 0: Setup (1 session)

Tasks
- [ ] `package.json` (no dependencies), `tsconfig.json` (strict, `erasableSyntaxOnly`, `verbatimModuleSyntax`, `allowImportingTsExtensions`)
- [ ] `scripts/check.sh`: type check plus all tests. `scripts/build.ts`: esbuild to `dist/<slice>.html` with a clear fallback message
- [ ] `src/sim/rng.ts`: seeded random generator with tests for determinism and distribution sanity (our own implementation)
- [ ] Fixed-timestep loop helper and unit/maths helpers
- [ ] Data schema: every constant is `{ value, unit, source, confidence }`. A validator rejects constants without a source or confidence
- [ ] `data/eras/era1-hybrid-drs.json`: the 2017-car parameter sheet, wake table, event statistics and pit/tyre/fuel values from doc 06 sections 2-10, each with its tag
- [ ] Worker message protocol (types only) for the world simulation
- [ ] README: how to run checks and build

Exit: `scripts/check.sh` green. Same seed gives the same random stream. Era bundle loads and validates. Build writes one HTML file that opens.

### Slice 1: Track + lap-time sim (2-3 sessions)

Tasks
- [ ] 1.1 Python reference model of the quasi-steady-state solver (numpy), written from the papers' descriptions, not from the LGPL code
- [ ] 1.2 Track format: centreline, width, elevation, turned into a spline with curvature. Two fictional circuits: a mixed 5 km one and a short tight one
- [ ] 1.3 TypeScript solver: corner speed limits (friction circle with aero), forward pass (power and drag), backward pass (braking), per-axle load transfer, load-sensitive tyre force
- [ ] 1.4 Car model from about 15 parameters in the era bundle. Wing level scales lift and drag together
- [ ] 1.5 Unit-physics tests from doc 06 section 12 (corner speed equals sqrt(mu g R) without aero, braking distance matches v squared over 2 mu g, top speed matches drag balance, more downforce raises corner speed and lowers top speed, heavier is slower)
- [ ] 1.6 Lab screen: track map coloured by speed, speed trace against distance, wing slider, lap time, and a sensitivity table (plus or minus 1 kg, 1% grip, 1% drag, 10 kW)
- [ ] 1.7 Cross-check TypeScript against the Python model within 0.05 s on both circuits
- [ ] 1.8 Publish the lab as an artifact for you to play with

Exit: all physics tests pass. Mass sensitivity lands in the dissertation's range (about 0.03 to 0.06 s per kg, a [V-D] value in doc 06 section 5).
Lap times on the fictional circuits look like F1 (a 5 km circuit in the 80-100 s band, to be confirmed against real lap-time ranges). You can find the wing trade-off yourself and the sensitivity table
explains it.

Risks: tuning rabbit hole. Timebox it and aim for believable shapes, not decimals. Optional: a private validation run on a real circuit
centreline to reproduce the dissertation's 91.5 s Shanghai lap, if we can get the data legally for private tests only.

### Slice 2: Race sim v1 (3-4 sessions)

Tasks
- [ ] 2.1 Lap-wise planning model: base + tyre + fuel + car + driver + grid + pit terms (doc 06 section 7), with Monte Carlo ready
- [ ] 2.2 Tyre model v1: compounds, warm-up and temperature window, wear and a cliff. Fuel burn and fuel-mass effect. Start model. Pit-stop time with per-team variability
- [ ] 2.3 Ten fictional cars and drivers as data, a grid, driver scatter
- [ ] 2.4 Continuous 2D race sim: cars on the racing line at the lap-sim speed profile scaled by live tyre, fuel and driver state. Simple pass rule for now (replaced in slice 3)
- [ ] 2.5 Timing tower, strategy panel (box now, compound, target lap), results screen. From the reference screenshot (doc 03): minimap, event line, tags on selected cars, a per-car driver panel with a pit button and gaps ahead and behind, weather strip, race bar
- [ ] 2.5b Top-down race view (canvas 2D): track drawn from centreline and width, car sprites in team colours with driver labels, camera modes (whole track, follow car, follow pack), toggleable overlays (racing line, gaps, tyre ring, wake zone), interpolation from snapshots. Spec in doc 03. Lateral offsets are cosmetic until slice 3a
- [ ] 2.6 Cross-model test: lap-wise model against the continuous sim on the same race
- [ ] 2.7 Headless Monte Carlo harness: 1,000 races, histograms of results and pit counts
- [ ] 2.8 Publish for playtest

Exit: a full 10-car race is deterministic from a seed. Your pit calls visibly change the result and the screen says why. Cross-model difference is
within a few seconds of race time per driver (the dissertation's own re-simulation landed between -4.1 s and +1.6 s on its example, which is our reference target). 1,000 headless races
run in a time we set when we measure it.

### Slice 2b: Debrief loop (1-2 sessions)

The thin version of the management loop (race, explain, talk, adjust, race), built before the big management slice so we learn early whether it is
interesting. Design: `08-management-design.md` sections 6 and 12.

Tasks
- [ ] 2b.1 Race event log with causes from the slice 2 sim (tyre state, fuel, traffic, pit loss)
- [ ] 2b.2 Engineer cause analysis after a race, each cause with a confidence level. The full six-cause version stays in slice 3e
- [ ] 2b.3 Minimal driver record: confidence, a few hidden traits (resilience, ego), rapport with the race engineer
- [ ] 2b.4 One driver one-to-one with three or four structured approaches. Confidence moves lap-time scatter and error probability inside the ranges in doc 06 section 7
- [ ] 2b.5 People events use their own random stream, so a fixed seed gives the same race with or without the talk. Tests: bounded effect, same approach lands differently on two drivers
- [ ] 2b.6 Publish for playtest

Exit: after a race you can read why you lost time, talk to a driver, and see the next race's scatter shift inside its allowed band. In the playtest
you say whether the loop is interesting. If not, we change the design before building slice 5.

### Slice 3: Race sim v2, "Race day" (4-6 sessions)

Sub-steps (each ends playable): 3a overtaking, DRS, slipstream, dirty air, with a real lateral position per car so cars can run side by side and the top-down view shows it. 3b safety car, VSC, accidents, failures. 3c energy deployment and
lift and coast. 3d weather and track evolution (dry first, wet later). 3e team orders, radio and the first "why am I slow?" diagnostics.

Exit, measured over 200 simulated races against doc 06 section 7 targets (2014-2019 statistics):
- Safety cars per race: 0 in about 45.5%, 1 in 41.3%, 2 in 9.9%, 3 or more in 3.3%. About 36.4% of safety cars start on lap 1.
- Accident chance per driver per race in the 4.5-7.2% band, failure chance per team in the 4.1-11.7% band.
- Wake and slipstream effects follow the FIA table shape (downforce retained: 55% at 10 m and 65% at 20 m for the era-1 car).
- Overtake counts per race are plausible for a short-pass-gap track and a long-pass-gap track (targets to be taken from public timing data offline).
- The race engineer can name at least six distinct causes of lost pace (tyre state, fuel, traffic, damage, energy, setup balance) and each is shown to be true in the sim.

First full playtest. This is where we decide if slice 7 (3D) moves earlier.

### Slice 4: Car and R&D (3 sessions)

Tasks: component tree mapped to the parameter sheet (doc 06 section 10), design time, wind-tunnel and CFD allowances with the testing
restrictions and sliding scale from doc 06 section 9, correlation risk (predicted gain versus track result), upgrade packages that carry
a build time and a risk, the lab screen turned into an engineer's room.
Exit: an upgrade changes a real parameter and the lap time follows. A bad correlation produces a visible, explainable surprise.

### Slice 5: Team management (7-9 sessions)

Design: `08-management-design.md`. Sub-steps, each ends playable:
- **5a People and contracts.** Person record (skills, hidden traits, goals, mood components, contract), estimates with uncertainty, staff and driver contracts with gardening leave, scouting and hiring, era-1 finance (sponsors and prize money, no cap).
- **5b Calendar, attention and inbox.** Weekly rhythm with slots (factory week, race week, off-season), issue inbox with escalation, auto-pause rules, separate random streams for people events.
- **5c The core meetings.** Weekly review, technical review (the TD hat), session debrief, driver one-to-one, staff "stay" talk, contract negotiation. The three worked examples in doc 08 section 6 are acceptance tests.
- **5d Hats, delegation and org chart.** Four delegation levels, delegate bias and lag, escalation triggers, interim appointments, the TD hat held, delegated or split.
- **5e Performance and development.** Sim-derived metrics with intervals (driver against team-mate, strategist regret, pit-stop mean, upgrade hit rate), review cycle, coaching, promotion.
- **5f Culture, chemistry and persistence.** Cohesion and onboarding, culture variables and the report-honesty effect, the state-to-sim mapping with bounds, save and load, season loop.

Exit: three seasons playable end to end with placeholder UI. Save, reload and continue give identical results from a seed. Tests from doc 08
section 13 pass (bounded effects, no dominant meeting option, estimate convergence, radio truth). Playtest logs show how often each meeting type is skipped, delegated or regretted.

### Slice 6: Living world and era 2 (4-6 sessions)

Tasks: AI teams with personality profiles and deliberate imperfection, hiring, poaching, bankruptcy, a regulation-change event that swaps the era
bundle at a season boundary, the era-2 bundle (ride-height-sensitive floor, porpoising model, 18-inch tyres, smaller wake, details in doc 06 section 13),
calibration from FastF1 and OpenF1 once installs are allowed.
Exit: a headless 20-season soak test shows no runaway champion and a believable number of bankruptcies and recoveries. The era change reshuffles
the order and the engineer can explain why.

### Slice 7: 3D (3-4 sessions)

Chase, cockpit and front-wing cameras, an Aerial camera preset (elevated, tilted, with scenery, like the owner's reference screenshot, see doc 03), automatic drop to 2D at high game speed, performance budget for 20 cars. Needs Three.js (npm or vendored copy).
Exit: the same race plays in 2D and 3D from the same snapshot data with no state changes from rendering.

### Slice 8: Art, audio and polish (3-5 sessions, ongoing)

Your mockups applied, procedural liveries for fictional teams, sound, onboarding, accessibility, balancing from playtest notes.

### Slice 9: Desktop and release prep (2-3 sessions)

Tauri build, saves on disk, licence decision, trademark and name search, data-licence review (doc 06 section 13), a lawyer's read before any public release, store page.

---

## 6. Tracks that run alongside the slices

| Track | What | When |
|---|---|---|
| Data and calibration | Era-1 data file (slice 0). FastF1 and OpenF1 calibration scripts and fitted constants with source and date. Real fuel correction and per-stint fits, not lap number as a fuel proxy | Era 1 refinements in slices 2-3, era 2 in slice 6 |
| World content | Fictional world: 10 teams, 20+ drivers, 8-12 circuits, sponsors, naming rules (nothing that matches a real person, team or trademark) | 2 circuits by slice 1, teams and drivers by slice 2, the rest by slice 5. You can lead this |
| Art and UI | Your mockups, a style guide, procedural liveries | Direction by slice 5, final art in slice 8 |
| Legal and commercial | Name search, licence choice, data-licence terms (FastF1, OpenF1, Jolpica), trademark and likeness rules | Before anything public, and again in slice 9. We are not lawyers, so the last read is a professional's |
| Quality | Sensibility dashboards (lap time against wing level, fuel, tyre age, gap), performance budget, regression tests for known behaviours | Grows with every slice |

---

## 7. Working rhythm

- One slice at a time. Each session ends with committed code, updated docs and a short note: what changed, what to try.
- Every constant goes in a data file with `source` and `confidence`. Nothing tagged [S] or [K] becomes a hard-coded number.
- When we read a source, doc 06 gets updated with the tag.
- A slice is done when its exit criteria pass, tests are green, docs are updated, a playable build is published and known issues are listed.
- After each slice you send three playtest bullets. They outrank our own exit checks when they conflict.
- Anything not in the current slice goes to the parking lot below.

---

## 8. Risks

| Risk | Why it matters | What we do |
|---|---|---|
| Physics tuning never ends | The game is about believable cause and effect, not decimals | Timebox. Judge shapes and sensitivities. Keep validation targets from doc 06 section 12 |
| Lap-wise and continuous models disagree | Strategists, fast-forward and the screen would tell different stories | Cross-model test from slice 2, and it stays in the test suite |
| AI world runs away (one team wins forever, or all go bankrupt) | Breaks the living-world pillar | Headless soak tests in slice 6 with thresholds. AI follows the player's rules, no rubber-banding |
| Scope creep | There are many good ideas | Slice task lists are the scope. Everything else goes to the parking lot |
| Era-2 aero is invented | Real maps are confidential | Tag as [D], tune to plausible spreads, tell no one it is "real" |
| Data licence for calibration constants is unverified | Could block commercial release | Fit offline, ship only constants, read terms (decision 8 and slice 9), get legal advice |
| Browser performance with 20 cars and Monte Carlo | Fast-forward and 3D need headroom | Worker, fixed timestep, headless benchmarks from slice 2, a performance budget |
| Management turns into menu chores (the rivals' most visible complaint, doc 08 section 3) | Management is most of the play time, so this would sink the game | Delegation by default, few consequential meetings, no dominant option, skip-rate logging, early debrief loop (slice 2b), attention slots as the core limit |
| No playtest signal without art | Placeholder looks make feel hard to judge | Publish each slice as a playable artifact. Get your mockups in before slice 5 if you can |
| Tooling differs between sessions | Installs are blocked and tool paths may change | Zero-dependency code, build script with fallback, record the toolchain in the README |

---

## 9. What happens next

Next three sessions (no waiting on installs):
1. **Slice 0.** Everything in the slice 0 list above.
2. **Slice 1, part one.** Python reference model, track format and the two circuits, TypeScript solver, physics tests.
3. **Slice 1, part two.** Lab screen, Python/TypeScript cross-check, publish for your first playtest.

What we need from you before session 2: answers to decisions 1, 2 and 4 in section 3 (or "use the defaults"). Art mockups and the other decisions can wait.

## 10. Parking lot

Wet weather detail, qualifying and practice programmes, a feeder series, modding tools, tyre thermal model beyond the first pass,
multiplayer, a 2026-style third era, console ports, localisation.
