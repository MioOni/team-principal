# 07 — Workplan

Status: draft v3, 2 Dec 2026 (v2 added the management design from `08-management-design.md`: a thin debrief loop after slice 2, slice 5 split and resized. v3 makes the race view a 3D aerial camera, which moves the 3D renderer from slice 7 into slice 2). Living document: update it at the end of every working session (tick tasks, move dates, log decisions).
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

Decided: two regulation eras (era 1 = 2014-2019 inspired first, era 2 = ground effect 2022-2025 inspired second), a 3D-rendered aerial race view from slice 2 (owner, 2 Dec 2026), browser first,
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
| 3D | Headless Chromium with software WebGL works here (checked 2 Dec 2026). Playtest pages may load Three.js from a CDN the artifact rules allow | Three.js on disk | Needed from slice 2 (the aerial race view). Playtests load it from a CDN. Local screenshot tests and the offline or desktop build need a copy: attach `three.module.min.js`, or allow installs |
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
| 7 | Allow package installs in the network settings (takes a new chat to apply), or attach `three.module.min.js` for Three.js alone | Before slice 2 for Three.js, slice 6 for calibration | Playtests load Three.js from a CDN and we work without installs. No local render tests | Local render tests, offline build, FastF1 calibration, Tauri, Vite |
| 13 | Race view look: the 3D aerial camera from your reference screenshot, built procedurally first, final art in slice 8 | Decided 2 Dec 2026 | Yes (this is what you chose) | Slice 2 size, art budget |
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
| 2 | Race sim v1 and aerial view | Watch a 10-car race from the 3D aerial camera (procedural scenery), call pit stops, read a timing tower | 5-6 | 0, 1 |
| 1b | Management prototype (accepted 5 Dec 19:48; built on "go prototype"; doc 19) | A thin playable test of the between-race loop on the two built circuits: slots, inbox with bands, three delegated hats, four meetings, the debrief, the board and a sacking with a way back | 4-6 | 1 |
| 2b | Debrief loop | After a race the engineer names the causes, you hold one driver one-to-one, and the next race shows the effect | 1-2 | 2 |
| 3 | Race sim v2 | Slipstream, dirty air, DRS, overtakes, safety car/VSC, failures, ERS, team orders, race engineer explains why you are slow | 4-6 | 2 |
| 4 | Car and R&D | Spend design time on components and watch real parameters change, with correlation risk | 3 (about 6 with doc 16; about 2 more in slices 5a, 5c and 6) | 1, 3 |
| 4b | Car setup | Set the car up through the driver and the garage side: feedback, engineer estimates, run plan, parc fermé, or edit by hand | 3.5-4.5 (4.5-5.5 with platform, 5.5-6.5 with practice) | 1, 4 |
| 5 | Team management | A full season loop with staff, money, drivers, meetings, delegation, calendar and saves (sub-steps 5a-5f) | 7-9 | 3, 4, 2b |
| 6 | Living world + era 2 | AI teams that hire, struggle and are bought out (no bankruptcy), and a rule change into the ground-effect era | 4-6 | 5 |
| 7 | Driver cameras | Chase, cockpit and front-wing cameras on the same 3D scene, higher-detail cars, high-speed simplification | 2-3 | 2, 3 |
| 8 | Art, audio, polish | Your mockups applied, sound, onboarding, balancing | 3-5, ongoing | 5, art from you |
| 9 | Desktop + release prep | Tauri build, saves on disk, licence and legal checks, store page | 2-3 | 6 |

Cumulative: slices 0-2 about 8-10 sessions (first playable race), about 9-12 with the debrief loop (2b). Slices 0-3 about 13-18 (**"Race day" playtest**).
Slices 0-5 about 23-30 (**"Season" playtest**). Slices 0-6 about 27-36 (**"Living world and era change" playtest**). Everything to release candidate
about 34-47. Before the aerial-view change these were 9-12, 11-16, 21-28, 25-34 and 33-46. The aerial view adds about 2 sessions to slice 2 and takes about 1 off slice 7, so net about +1. The art gap to the reference screenshot is not in these numbers (see risks).

The aerial view is built in slice 2, so slice 7 only adds the driver cameras and can move earlier or later as you like.

**Accepted 5 Dec 2026:** slice 4b (car setup, `09-setup-design.md`) adds about 3.5-4.5 sessions. The cumulative figures that include it are
slices 0-5 about 27-34 (**"Season" playtest**), slices 0-6 about 31-40, release candidate about 38-51. The figures in the paragraph above are the earlier ones, without 4b.

---

## 5. Slice by slice

### Slice 0: Setup (1 session) — done 2 Dec 2026, except the check on your device

Tasks
- [x] `package.json` (no dependencies), `tsconfig.json` (strict, `erasableSyntaxOnly`, `verbatimModuleSyntax`, `allowImportingTsExtensions`), plus `tsconfig.sim.json` that type-checks `src/sim` with no DOM and no Node types
- [x] `scripts/check.sh`: type check plus all tests. `scripts/build.ts`: esbuild to `dist/<slice>.html` with a clear fallback message
- [x] `src/sim/rng.ts`: seeded random generator (sfc32, our own seeding) with named forks, saved state, normal and log-logistic draws. Tests for determinism, a pinned stream, forks, saved state and distribution sanity
- [x] Fixed-timestep loop helper (`loop.ts`), interpolation helpers (`interp.ts`), unit and maths helpers (`units.ts`)
- [x] Data schema (`data.ts`): every constant is `{ value, unit, source, confidence }`. A validator rejects bare values, and constants without a unit, source or confidence
- [x] `data/eras/era1-hybrid-drs.json`: 77 constants (60 read in the dissertation, 10 verified elsewhere, 3 secondary, 4 derived) from doc 06 sections 2-10. Real team names are left out of the data (crew tiers and circuits are anonymised). Tests check derived values and that the probability tables sum to one
- [x] Worker message protocol (types only) in `src/world/protocol.ts`
- [x] README: how to run checks and build
- [x] A test that keeps `src/sim` free of `Math.random`, clocks, browser and Node APIs
- [x] Render spike (`src/render3d/spike/`, published as an artifact): a lit 3D scene with a road ribbon, instanced crowd, buildings and trees, 20 cars, an elevated tilted camera with three modes, a quality switch and a 5 second benchmark. Everything except the Three.js calls themselves was tested here, in headless Chromium with a stand-in for Three.js (12 of 12 checks). First reading on the owner's device (2 Dec 2026, Intel HD Graphics 5500, a 2015 integrated GPU, high quality, 937x677 at 1x): 214 of 215 frames averaged 16.6 ms (about 60 fps, the display limit), plus one 1,450 ms hitch that pulled the average to 42.9 fps. Cause of the hitch not yet known (likely first-use shader compile); the benchmark now lists hitches with their time

Exit: `scripts/check.sh` green (56 tests). Same seed gives the same random stream. Era bundle loads and validates. Build writes one HTML file that opens. The render spike opens on your device and moves (not yet confirmed).

### Slice 1: Track + lap-time sim (2-3 sessions)

Tasks
- [x] 1.1 Python reference model of the quasi-steady-state solver (numpy), written from the papers' descriptions, not from the LGPL code
- [x] 1.2 Track format: centreline, width, elevation, turned into a spline with curvature, plus scenery zones (grandstands, building areas, trees, pit buildings) that the 3D view reads. Two fictional circuits: a mixed 5 km one and a short tight one
- [x] 1.2a Convert the ChatGPT circuit drafts (`data/tracks/drafts/`, findings in its README): keep their metadata, regenerate geometry in our format with radii from apex speeds and closure solved jointly over straights and corner angles (`src/tracks/convert.ts`, design sheets in `data/tracks/design/`, `node scripts/build-tracks.ts`). Done for all 22 circuits (6 Dec 2026): 22 design sheets and 22 built track-v1 files, each with pit lane, DRS zones, 6 to 8 scenery zones and an elevation profile. Tools: `scripts/build-tracks.ts` (builds), `scripts/bake-track-design.ts` (rounds a sheet to 0.1 m and 0.1 degree and reports clearance), `src/tracks/clearance.ts` (shortest gap between non-adjacent parts of the lap, 79 to 172 m). Changes from the drafts: T08, T14, T18 and T22 run clockwise (15 clockwise, 7 anticlockwise), T11 is stop-and-go (4 street, 2 stop-and-go), a sheet can override the archetype, element names come from per-circuit theme words, the compact circuits have procedural elevation, and the street circuits are boxy block layouts with chamfers. Sim lap times differ from the drafts' guesses by up to 18% (kharif, bluewater, granitebay, glassfield, altavento and portazure are faster than drafted); the tests check the physics, not the drafts
- [x] 1.3 TypeScript solver: corner speed limits (friction circle with aero), forward pass (power and drag), backward pass (braking), per-axle load transfer, load-sensitive tyre force
- [x] 1.4 Car model from about 15 parameters in the era bundle. Wing level scales lift and drag together
- [x] 1.5 Unit-physics tests from doc 06 section 12 (corner speed equals sqrt(mu g R) without aero, braking distance matches v squared over 2 mu g, top speed matches drag balance, more downforce raises corner speed and lowers top speed, heavier is slower)
- [x] 1.6 Lab screen: track map coloured by speed, speed trace against distance, wing slider, lap time, and a sensitivity table (plus or minus 1 kg, 1% grip, 1% drag, 10 kW). Built as `src/lab/` with the analysis in `src/sim/analysis.ts` (tests in `analysis.test.ts`); extras: a grey reference lap on the trace, a wing sweep with the best level, a downforce row separate from drag, hover readout with sideways and braking g. Checked in headless Chrome with `scripts/lab-browser-test.mjs` (16 checks, page numbers equal the Node solver)
- [x] 1.7 Cross-check TypeScript against the Python model within 0.05 s on both circuits
- [x] 1.8 Publish the lab as an artifact for you to play with (published 2 Dec 2026, private to the owner)

Exit: all physics tests pass. Mass sensitivity lands in the dissertation's range (about 0.03 to 0.06 s per kg, a [V-D] value in doc 06 section 5). **Result:** 0.032 s/kg on Silverpine (inside the band, at its low end) and 0.025 s/kg on Monteluce (a little under); it falls slowly as the step grows (0.029 and 0.023 over 100 kg). Accepted for now, to be recalibrated when more circuits exist.
Lap times on the fictional circuits look like F1 (a 5 km circuit in the 80-100 s band, to be confirmed against real lap-time ranges). You can find the wing trade-off yourself and the sensitivity table
explains it.

Risks: tuning rabbit hole. Timebox it and aim for believable shapes, not decimals. Optional: a private validation run on a real circuit
centreline to reproduce the dissertation's 91.5 s Shanghai lap, if we can get the data legally for private tests only.

### Foundations (allowed by the owner 6 Dec 2026 02:52; built the same night)

The owner allowed the foundations to be coded once the pit-crew and calendar design (doc 22) was written. These are pure modules under `src/world/` that slices 1b, 2 and 5 reuse; nothing here draws anything.

- [x] `data/world/pit-crew-and-calendar.json` (63 constants, tag D) and the data validator now covers `data/world/*.json`
- [x] `src/world/pitcrew.ts`: crew state, training sessions, fatigue, rotation, the stop draw with the error mix (13 tests, including the doc 22 worked example and a dominant-plan test)
- [x] `src/world/calendar.ts`: slots, templates, bookings, availability by location, calls, requests, recurring items, work blocks, alerts, fast-forward stops (11 tests)
- [x] `src/world/crewplan.ts` and `src/world/eventlog.ts` (7 tests); `src/world/purity.test.ts` (6)
- [ ] Slice 2 calibration of every [D] number, and the costs that make heavy-then-taper stop being nearly dominant (doc 22 section 7)
- [ ] Hook the calendar to the inbox, people records and meetings (slices 1b and 5)

### UI design (round 11, 6 Dec 2026; before slice 1b)

The owner stopped the move to the prototype with "wait we haven't figured out the UI" (03:12) and answered batch 17 at 03:14. Doc 23 holds the principles, the shell, the cards and 17 wireframe screens (in a Design canvas). No game code is written in this step.

- [x] Doc 23 written; the wireframes built with real numbers (Monteluce lap and outline, the crew example)
- [x] The car and decals screen (W13, the decal board as a 3D car turned with the mouse) added at the owner's 03:36 request; the track asset status written in doc 20 section 4.5
- [x] Batch 18 answered (7 Dec, 02:04: yes to all twelve) and 13 reference screenshots received and read (doc 23 section 14); the colour scheme follows the team's main colour (contrast clamp, about +0.2 to +0.3 session)
- [ ] The owner reacts to the wireframes (including W13) and the style sheet
- [ ] A throwaway style sheet of three directions on the Home screen (not game code); the owner picks one
- [ ] Fold the answers into doc 19 section 3.3 (cards, layout) and the slice 1b.7 task; add the drawer, the palette and the calendar screen (about +0.3 to +0.5 session; plus about +0.4 to +0.7 for the 3D car viewer, +0.2 to +0.3 for the track marks and +0.7 to +1.2 for a code-built car body in place of the grey block, if batch 18 items 10, 11 and 12 are accepted)

### Slice 1b: Management prototype (accepted 5 Dec 2026 19:48, 4.1 to 5.7 sessions; net +1.0 to +1.8)

**Designed in `19-management-prototype-design.md` and accepted by the owner at 19:48 (batch 13, yes to all five); built only on a separate "go prototype".** A thin, playable test of the between-race loop, placed before slice 2 so the answer can still change the design. It folds in slice 2b. The code is reused by slices 2, 2b, 5 and the doc 18 UI-as-data item (about 70 percent); the abstract race and placeholder screens are thrown away.

Tasks (sizes are in doc 19 section 3.4)
- [ ] 1b.1 Data and keyed streams: ten teams, about eight named staff, two circuits as a six-round mini-season; save by export and import
- [ ] 1b.2 Lap-wise race model (the slice 2.1 terms), abstract practice and qualifying, results
- [ ] 1b.3 Slots, an inbox of about 24 issue templates with estimates, bands and confidence words, deep dives
- [ ] 1b.4 Three hats with four delegation levels and biased, lagged reports
- [ ] 1b.5 Four meetings (debrief, driver one-to-one, technical review, board) and the debrief with believed against true
- [ ] 1b.6 Board, the ladder, the sacking and the way back
- [ ] 1b.7 Card registry and layout, screens, local playtest log, publish as an artifact

Exit: the ten tests in doc 19 section 6 pass and a scripted bot plays three weekends. Playtest with at least three people over three weekends (60 to 75 minutes); the hypotheses H1 to H5 in doc 19 section 3.1 are judged; change notes follow. Then the freeze read-through.

### Slice 2: Race sim v1 and the aerial view (5-6 sessions)

Tasks
- [ ] 2.1 Lap-wise planning model: base + tyre + fuel + car + driver + grid + pit terms (doc 06 section 7), with Monte Carlo ready
- [ ] 2.2 Tyre model v1: compounds, warm-up and temperature window, wear and a cliff. Fuel burn and fuel-mass effect. Start model. Pit-stop time with per-team variability
- [ ] 2.3 Ten fictional cars and drivers as data, a grid, driver scatter
- [ ] 2.4 Continuous race sim (cars along the track line, no rendering): cars on the racing line at the lap-sim speed profile scaled by live tyre, fuel and driver state. Simple pass rule for now (replaced in slice 3)
- [ ] 2.5 Timing tower, strategy panel (box now, compound, target lap), results screen. From the reference screenshot (doc 03): minimap, event line, tags on selected cars, a per-car driver panel with a pit button and gaps ahead and behind, weather strip, race bar
- [ ] 2.5a HUD checklist from the owner's Riviera mockup (`assets/mockups/README.md`): top bar (session, round, circuit, weather and track state), timing tower with highlighted player cars, minimap, event line, tags on selected cars, one driver panel per player car (portrait, gap ahead and behind, tyre wear as a range, PIT button), race bar (lap counter, progress, previous, pause, next, 1x/2x/4x). Our additions: a Data Centre button, an orders and strategy button, estimate markers on rivals' information
- [ ] 2.5b Aerial view, part 1: Three.js scene, track mesh from the track file (asphalt, kerbs, run-off, barriers, pit lane, start line), lighting, camera modes (whole circuit, follow car, follow pack), low-poly cars in team colours moved from interpolated snapshots. Spec in doc 03
- [ ] 2.5c Aerial view, part 2: procedural scenery from the scenery zones (grandstands with an instanced crowd, buildings, trees, pit buildings, helipad) and cheap shadows. The piece list comes from the owner's scenery kit: two grandstand sizes, pit building, start gantry with lights, helipad with windsock, office blocks, control tower, fences, kerbs, tyre stacks, flags, billboards, floodlights, camera pole, trees and palms. First look pass: warm sun, soft shadows, a tilt-shift depth-of-field effect and a colour grade, aiming at the mood of the race-screen mockup
- [ ] 2.5d Overlays and tags: racing line, gaps, tyre ring, wake zone as ground decals, selected-car tags as HTML at the projected position. Lateral offsets are cosmetic until slice 3a
- [ ] 2.5e Performance pass: instancing, draw-call budget, a quality setting, fast-forward simplification, a benchmark with 20 cars. We set the frame-rate target from what we measure
- [ ] 2.5f Render tests (only once a copy of Three.js is on disk): headless Chromium screenshots of the scene at fixed cameras, compared with stored references
- [ ] 2.6 Cross-model test: lap-wise model against the continuous sim on the same race
- [ ] 2.7 Headless Monte Carlo harness: 1,000 races, histograms of results and pit counts
- [ ] 2.8 Publish for playtest

Exit: a full 10-car race is deterministic from a seed. Your pit calls visibly change the result and the screen says why. Cross-model difference is
within a few seconds of race time per driver (the dissertation's own re-simulation landed between -4.1 s and +1.6 s on its example, which is our reference target). 1,000 headless races
run in a time we set when we measure it. The race is watchable from the aerial camera at a frame rate we measure and set, and the view never changes sim state.

### Slice 2b: Debrief loop (1-2 sessions)

**This slice is absorbed into slice 1b (accepted 5 Dec 19:48)** (tasks 2b.1 to 2b.5 become 1b.2, 1b.5 and the debrief; 2b.6 becomes the 1b playtest).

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

### Slice 3: Race sim v2, "Race day" (4-6 sessions; about 9-12 with doc 17; about 12.5 to 17.5 with doc 24)

Sub-steps (each ends playable): 3a overtaking, DRS, slipstream, dirty air, with a real lateral position per car so cars can run side by side and the aerial view shows it. 3b safety car, VSC, accidents, failures. 3c energy deployment and
lift and coast. 3d weather and track evolution (dry first, wet later). 3e team orders, radio and the first "why am I slow?" diagnostics.

**Proposed 5 Dec 2026 (round 5, `17-race-weekend-design.md` v1.2, all batches answered):** qualifying run plans written by the engineers with a policy card, evolution and traffic (1.0); the start and the formation lap (0.3); a race director with safety car, VSC and red flag from incident causes (0.9); a rule-based steward with licence points (0.6); the layered rain model (counted in doc 12, +2.5); team orders with a compliance model (0.4); radio with a message catalogue and the truth rule (0.8); the ablation "why am I slow?" with ten causes (0.9); race-day decision cards, delegation levels and the four pit-wall voices (0.8); the race-day screens (1.0), a panel of named stewards (0.4) and radio sound with an optional read-aloud (0.3). Net about +6.2 over the earlier plan (range +5 to +7.5). The slice exit below still holds and gains tests for the steward, the wet-tyre crossovers and the radio truth rule.

Exit, measured over 200 simulated races against doc 06 section 7 targets (2014-2019 statistics):
- Safety cars per race: 0 in about 45.5%, 1 in 41.3%, 2 in 9.9%, 3 or more in 3.3%. About 36.4% of safety cars start on lap 1.
- Accident chance per driver per race in the 4.5-7.2% band, failure chance per team in the 4.1-11.7% band.
- Wake and slipstream effects follow the FIA table shape (downforce retained: 55% at 10 m and 65% at 20 m for the era-1 car).
- Overtake counts per race are plausible for a short-pass-gap track and a long-pass-gap track (targets to be taken from public timing data offline).
- The race engineer can name at least six distinct causes of lost pace (tyre state, fuel, traffic, damage, energy, setup balance) and each is shown to be true in the sim.
- (Doc 24, if batch 19 is accepted) The **queue watchdog counters are zero** over the 200 races and over a forced-incident suite of about 2,000 scenarios (a stopped car on the line, a spin in a braking zone, debris, a half-blocked track, a blocked pit exit, a restart with a stalled car); lapped cars yield without a pre-set spot; no two cars overlap except at a recorded contact; the same seed gives the same contacts.

**Proposed 7 Dec 2026 (round 12, `24-live-racing-design.md` v1; batch 19 open), at the owner's "very important" request for wheel-to-wheel combat, overtaking and incidents that do not stop the field in a line.** The thin "3a overtaking, DRS, slipstream, dirty air" line becomes: **3a-0** a lateral model (position across the track, footprints, track edges, a family of seven lines, the corridor test, swept contact; 0.9 to 1.3); **3a-1** following, wake and slipstream with real offsets, DRS (0.6 to 0.9); **3a-2** the lateral planner, the behaviours, overtaking and defending under the real rules, backing off, blue flags (1.2 to 1.8); **3b-1** contact outcomes, the slide integrator, damage, debris and the queue watchdog (0.9 to 1.4); **3b-2** the hazard lifecycle, yellow zones, marshals and the link to doc 17's race director (0.5 to 0.8); **3f** the camera director, trackside, chase, wheel-to-wheel and incident-replay shots, and camera data per circuit (0.9 to 1.4). About 1 to 1.5 of the sum is already in doc 17's items, so the net is about **+3.5 to +5.5**. The recommended first deliverable is a **throwaway racing lab** (2D, 20 cars, a "crash here" button, the queue detector), built only on "go".

First full playtest. This is where we decide if slice 7 (3D) moves earlier.

### Slice 4: Car and R&D (3 sessions; about 6 with doc 16)

Tasks: component tree mapped to the parameter sheet (doc 06 section 10), design time, wind-tunnel and CFD allowances with the testing
restrictions and sliding scale from doc 06 section 9, correlation risk (predicted gain versus track result), upgrade packages that carry
a build time and a risk, the lab screen turned into an engineer's room.
Exit: an upgrade changes a real parameter and the lap time follows. A bad correlation produces a visible, explainable surprise.

**Proposed 5 Dec 2026 (round 4, `16-car-development-power-units-design.md` v3; batches 6 and 7 answered, batch 8 pending):** twelve development areas with a spec level and diminishing returns; a project pipeline (idea, research, design, manufacture, delivery, fit, verdict) limited by aero units, design-office capacity, factory capacity and money; the aero allowance in both eras (flat in era 1, the 70%-115% sliding scale in era 2); correlation with a hidden bias and a verdict from the practice `parts` row; five facilities of one to five stars with upgrade costs and times; the four power-unit makers' strengths and development, a possible fifth maker in era 2 and your own power-unit programme (pitch card, fund and yearly allocation, progress, maker ledger, milestones, catch-up) and the customer package of areas 8 to 10. About +6 net over the earlier plan, of which about 3 more sessions land in this slice, about 0.4 in slice 3 (element mileage and penalties) and about 3 in slices 5a, 5c and 6 (facilities, supply contracts, supplier and PU screens, the own-programme and fifth-maker work, the AI development planner).

### Slice 4b: Car setup (3.5-4.5 sessions; about 5.5-6.5 with the accepted platform and practice work)

Status: **accepted by the owner, 5 Dec 2026** (placement, the nine version 1 parameters, supervised as the default control level for a first season). Design: `09-setup-design.md`. Owner's request, 5 Dec 2026: players can set the car up by hand, but setup is done by
the driver and their side of the garage. This pulls a minimal practice-session model out of the parking lot.

- **4b.1 Car model v2 (about 1 session).** Separate front and rear wing levels, axle-limited cornering, braking and traction, camber, toe, pressure and ride height terms,
  phase time-loss split. Ideal setup must reproduce slice 1 lap times to 0.001 s. Python cross-check extended.
- **4b.2 Setup loop (about 1-2 sessions).** Hidden ideal window per car, driver and circuit, five feedback channels with noise, engineer estimator with attribution noise,
  driver relearning, change-time classes, run plan, three practice sessions, parc fermé, two-car policy, cheap model for AI teams and a consistency test.
- **4b.3 Setup screen and practice UI (about 1 session).**
- **4b.4 Race and qualifying use the setup (about 0.5 session).**

Exit: tests in doc 09 section 14 pass. An average garage side ends FP3 within about 0.1-0.2 s of the available gain, and the Setup Lab or screen lets a player
reason from feedback to a better car without ever seeing the true window.

Not chosen, still possible: a **Setup Lab** prototype (4b.1 plus a thin 4b.2 on the Lap Lab, about 2 sessions taken out of 4b) before slice 2, to test whether the loop is clear and fun.
Decided 5 Dec 2026: circuit demand sheets against the solver (`09-setup-design.md` section 7). The solver wins; ratings are derived from it.
**Accepted 5 Dec 2026:** the ride platform, kerb riding, kerb damage and mechanical grip (`10-platform-kerbs-grip-design.md`), about +1.5 sessions across 4b.1, 4b.2, slice 3 and slice 4. The Season playtest moves to about 28-36 sessions, Living world to about 32-41 and the release candidate to about 40-53. Slice 4b itself is about 4.5-5.5 sessions including the platform work.
**Accepted 5 Dec 2026:** the practice programme and knowledge board (`11-practice-programme-design.md`), about +1 session inside 4b.2 and 4b.3. The engineers write the practice plan (the player sets priorities, policy and risk), and all three sessions are the same length (60 minutes). Slice 4b is about 5.5-6.5 sessions, the Season playtest about 29-37, Living world about 33-42 and the release candidate about 41-54. The new-career policy is the choice of the engineering lead (trackside engineering director), which the player can override.

### Slice 5: Team management (7-9 sessions)

**Proposed 5 Dec 2026 (round 6, doc 18 section 8.7):** build every management screen as a layout in data over a card registry, with the shipped layout as the base pack, stored text holding tokens instead of names, and a list of required surfaces. About 1.0 to 1.5 sessions in this slice, far dearer to add later. This is what makes UI mods, the density settings and the 200% text scale one mechanism.

Design: `08-management-design.md`. Sub-steps, each ends playable:
- **5a People and contracts.** Person record (skills, hidden traits, goals, mood components, contract), estimates with uncertainty, staff and driver contracts with gardening leave, scouting and hiring, era-1 finance (sponsors and prize money, no cap). The names of the fixed cast (481 people) are drafted in `data/world/drafts/cast-names.json` (doc 13 section 3.5); what is left is the rest of the world generator.
- **5b Calendar, attention and inbox.** Weekly rhythm with slots (factory week, race week, off-season), issue inbox with escalation, auto-pause rules, separate random streams for people events.
- **5c The core meetings.** Weekly review, technical review (the TD hat), session debrief, driver one-to-one, staff "stay" talk, contract negotiation. The three worked examples in doc 08 section 6 are acceptance tests.
- **5d Hats, delegation and org chart.** Four delegation levels, delegate bias and lag, escalation triggers, interim appointments, the TD hat held, delegated or split.
- **5e Performance and development.** Sim-derived metrics with intervals (driver against team-mate, strategist regret, pit-stop mean, upgrade hit rate), review cycle, coaching, promotion.
- **5f Culture, chemistry and persistence.** Cohesion and onboarding, culture variables and the report-honesty effect, the state-to-sim mapping with bounds, save and load, season loop.

Exit: three seasons playable end to end with placeholder UI. Save, reload and continue give identical results from a seed. Tests from doc 08
section 13 pass (bounded effects, no dominant meeting option, estimate convergence, radio truth). Playtest logs show how often each meeting type is skipped, delegated or regretted.

### Slice 6: Living world and era 2 (4-6 sessions)

Tasks: AI teams with personality profiles and deliberate imperfection, hiring, poaching, buy-outs (a team in financial trouble changes owner and keeps racing; revised 5 Dec 2026), a regulation-change event that swaps the era
bundle at a season boundary, the era-2 bundle (ride-height-sensitive floor, porpoising model, 18-inch tyres, smaller wake, details in doc 06 section 13),
calibration from FastF1 and OpenF1 once installs are allowed.
Exit: a headless 20-season soak test shows no runaway champion and a believable number of buy-outs and recoveries. The era change reshuffles
the order and the engineer can explain why.

### Slice 7: Driver cameras and 3D detail (2-3 sessions)

Chase, cockpit and front-wing cameras on the same 3D scene as the aerial view (if doc 24 batch 19 item 10 is accepted, the camera director and the trackside, chase, wheel-to-wheel and incident-replay shots move into slice 3, and cockpit and front wing stay here), higher-detail car models (needs art or asset packs), simplification at high game speed (lower detail, or the flat map fallback only if the slice 2 benchmark showed weak devices need it), and a performance budget for 20 cars with close-up cameras.
Exit: the same race can be watched from the aerial, chase, cockpit and front-wing cameras from the same snapshot data, with no state changes from rendering.

### Slice 8: Art, audio and polish (3-5 sessions, ongoing; plus the doc 18 work below)

**Accepted 5 Dec 2026 23:58 (round 8, `20-visual-world-design.md`, batch 14: yes to all seven):** biome and signature scenery sets, a life layer, team campuses with facility tiers, room backdrops and a face generator with fixed starting faces. Net about +6.5 to +9.0 sessions across slices 5a, 6 and 8 (about 79 to 102 sessions in total, a placeholder). The face numbers must exist before the cast is frozen (slice 5a).

**Accepted 7 Dec 2026, 02:04 (batch 15: yes to all ten; items 6, 7 and 9 changed):** the owner's uploaded liveries are the season liveries, players customise through Customise (presets, a layer editor, import onto the 3D car: see the round 13 note below), bench identities keep their staff and facilities, and the designed team logos stay.

**Proposed 7 Dec 2026 (round 13, `25-livery-system-design.md` v1; batch 20 open):** a livery is a recipe baked to one atlas per car; about 16 code-made presets; a layer editor (up to 24 layers) in the Customise screen; import by a UV template exported from the code-built car (exact) or by up to five flat views projected onto the car with an alignment step (approximate); a season livery table with the owner's art as the season 1 defaults, baked by a build tool. About +2.3 to +3.7 gross, **+1.8 to +3.0 net**, after the code-built car body (doc 23 item 12). The livery files arrived as a RAR that cannot be opened here; they need to be re-sent as a ZIP.

**Proposed 6 Dec 2026 (round 9, `21-team-identities-design.md` v1; batch 15 answered 7 Dec):** a name, code, three colours (base, second, accent), history and car-shape signature for the ten set teams and four bench identities, with colour limits checked under colour-vision simulation by `scripts/check-team-identities.ts` (now part of `scripts/check.sh`), and fourteen prompts (each makes the livery and adds the team logo and the sponsors) in `assets/mockups/livery-prompts.md` for the owner's concept car sheet, with a kit per team in `assets/livery-kits/` (14 logos drawn in code, 227 invented sponsors with one-colour logos on the 23 named spots; `scripts/check-sponsors.ts` is part of `scripts/check.sh`). The logo and sponsor recipes sit inside doc 15's logo work. The livery layout recipes (about +0.3 session) land with the livery build in slice 8; the parts kit for the ten silhouettes is inside the car and campus work of doc 20; the names and colours go into the cast file (slice 5a). Net about +0.3 to +0.6 session, about 79.3 to 102.6 in total (a placeholder).

Your mockups applied, procedural liveries for fictional teams, sound, onboarding, accessibility, balancing from playtest notes.

### Slice 9: Desktop and release prep (2-3 sessions; plus the doc 18 work below)

Tauri build, saves on disk, licence decision, trademark and name search, data-licence review (doc 06 section 13), a lawyer's read before any public release, store page.

**Proposed 5 Dec 2026 (round 6, `18-experience-and-business-design.md` v1.2; all batches answered).** Slice 8 gains the guided first season (briefings, glossary, "Explain this" content), the accessibility pass (text scale, themes, reduced motion, keyboard traversal, a tested colour-blind-safe palette), asset packs and the livery skin path, the Customise screen, and the name clearance shortlist. Slice 9 gains the WebKit test matrix, the Steam Cloud and Steamworks spike (and the Workshop spike), signing and notarization, the mod kit, the free first-season browser demo, store pages and the IARC questionnaire, a third-party licence list and a data provenance table, and a lawyer's read. Information components (band bars, confidence words) land in slices 4 and 5; the save system starts in slice 2b and the determinism tests in slices 2 and 3. Net about +8.5 to +12.5 sessions, release candidate about 71.5 to 91.5 sessions; placeholders until the freeze.

---

## 6. Tracks that run alongside the slices

| Track | What | When |
|---|---|---|
| Data and calibration | Era-1 data file (slice 0). FastF1 and OpenF1 calibration scripts and fitted constants with source and date. Real fuel correction and per-stint fits, not lap number as a fuel proxy | Era 1 refinements in slices 2-3, era 2 in slice 6 |
| World content | Fictional world: ten set teams plus a bench of four (owner 5 Dec 2026), about 150 simulated drivers across the junior ladder and F1 (`13a`) and about 300 named staff, all generated once from a canonical world seed and frozen (`13` section 3.5; the starting cast is the same in every save), 8-12 circuits, sponsors, naming rules (nothing that matches a real person, team or trademark) | 2 circuits by slice 1, teams and drivers by slice 2, the rest by slice 5. You can lead this |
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
| AI world runs away (one team wins forever, or all end up bought out) | Breaks the living-world pillar | Headless soak tests in slice 6 with thresholds. AI follows the player's rules, no rubber-banding |
| Scope creep | There are many good ideas | Slice task lists are the scope. Everything else goes to the parking lot |
| Era-2 aero is invented | Real maps are confidential | Tag as [D], tune to plausible spreads, tell no one it is "real" |
| Data licence for calibration constants is unverified | Could block commercial release | Fit offline, ship only constants, read terms (decision 8 and slice 9), get legal advice |
| Browser performance with 20 cars and Monte Carlo | Fast-forward and 3D need headroom | Worker, fixed timestep, headless benchmarks from slice 2, a performance budget |
| Management turns into menu chores (the rivals' most visible complaint, doc 08 section 3) | Management is most of the play time, so this would sink the game | Delegation by default, few consequential meetings, no dominant option, skip-rate logging, early debrief loop (slice 2b, moved into the slice 1b prototype, doc 19), attention slots as the core limit |
| The aerial look costs more than a flat map, and procedural scenery will look basic next to the reference screenshot | The reference looks like an art-heavy production | Procedural low-poly scenery in slice 2 so the camera, track and pipeline work. Scenery is data-driven, so better art swaps in without touching the sim. Budget the final look in slice 8 with an artist or asset packs |
| Browser 3D performance across devices | 20 cars, scenery, overlays and a worker sim at once | Benchmark in slice 2, instancing, a quality setting, fast-forward simplification, flat map fallback only if needed |
| Three.js is not installed here and playtests depend on a CDN | A CDN outage or a version change would break the playtest page | Pin the version, prove it in the slice 0 spike, get a vendored copy (attach the file or allow installs) before slice 2 |
| No playtest signal without art | Placeholder looks make feel hard to judge | Publish each slice as a playable artifact. Get your mockups in before slice 5 if you can |
| Tooling differs between sessions | Installs are blocked and tool paths may change | Zero-dependency code, build script with fallback, record the toolchain in the README |

---

## 9. What happens next

Next three sessions (no waiting on installs):
1. ~~**Slice 0.**~~ Done 2 Dec 2026 (the render spike still needs a frame-rate reading from your device).
2. **Slice 1, part one.** Python reference model, track format and the two circuits, TypeScript solver, physics tests.
3. **Slice 1, part two.** Lab screen, Python/TypeScript cross-check, publish for your first playtest.

Decisions 1, 2 and 4 in section 3 run on the defaults ("use the defaults", 2 Dec 2026): every career starts in era 1, one 2017-style baseline car, and the first circuit is a mixed 5 km one plus a short tight one. Still wanted before slice 2: a copy of `three.module.min.js` or package installs allowed.

## 10. Parking lot

Wet weather detail, full qualifying programmes (the practice programme and knowledge board are in slice 4b, `11-practice-programme-design.md`), a feeder series, modding tools, tyre thermal model beyond the first pass,
multiplayer, a 2026-style third era, console ports, localisation.
