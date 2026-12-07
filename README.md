# Team Principal (working title)

A realistic **F1-style team-principal management game**. You don't drive. You build the team that wins:
hire the strategist and engineers, decide what to invest in, run the race weekend from the pit wall, and
outlast rivals who hire, develop, make good decisions, make bad decisions, and sometimes get bought out.

Think *F1 Manager* / *Motorsport Manager*, but with a physics-driven car model underneath, so every
upgrade, setup choice and strategy call has a real, explainable cause and effect.

**Status:** pre-production. Slice 0 (setup) and slice 1 (lap-time sim) are done: scaffold, seeded RNG, fixed-timestep loop, era 1 data bundle with a validator, worker protocol types, a 3D render spike, the lap solver with an independent Python cross-check, 22 fictional circuits (all converted from the drafts) and the Lap Lab page. The race sim starts in slice 2. See `docs/07-workplan.md`.

## Run the checks and the build

Needs Node 22.18 or newer (it runs TypeScript directly) and `tsc`. There are no dependencies to install.

```
bash scripts/check.sh        # type checks, data validation, all tests
node scripts/build.ts        # writes dist/spike.html (esbuild, one self-contained page)
node scripts/build.ts lab    # writes dist/lab.html, the Lap Lab page (works offline except for web fonts)
node scripts/lab-browser-test.mjs [shot.png]   # opens dist/lab.html in headless Chrome and checks it (needs a browser)
node scripts/lap-report.ts   # lap times for every circuit in data/tracks
node scripts/build-tracks.ts # rebuilds data/tracks/*.json from data/tracks/design/*.json
python3 python/cross_check.py  # independent Python lap solver against the TypeScript one
node scripts/validate-data.ts  # just the data check
```

`scripts/check.sh` also type-checks `src/sim` on its own with no DOM and no Node types, and a test fails if the sim uses `Math.random`, the clock or browser APIs. The render spike loads Three.js from a CDN when the page opens, so it needs internet access.

## Pillars

1. **Everything flows through a physical car model.** R&D, staff and facilities change real parameters
   (downforce, drag, mass, cooling, power curve, tyre behaviour). A lap-time simulator turns those into pace.
   No "+3 aero" stat sticks.
2. **You are the team principal, not the driver.** You give team orders and strategy calls; the cars drive themselves.
3. **A living world.** AI teams run their own economies and make good *and* bad decisions.
4. **Realistic causes, legible feedback.** The race engineer tells you *why* you're slow.
5. **A 3D aerial race view.** The default view is a 3D-rendered aerial camera over the circuit, from the first race.
   Later you can follow your drivers in 3D (cockpit, chase, front-wing cameras). A flat map is only a fallback for weak devices.

## Decisions so far

See [`docs/01-vision-and-decisions.md`](docs/01-vision-and-decisions.md).

## Docs

| File | What's in it |
|---|---|
| `docs/01-vision-and-decisions.md` | What we're making and what's been decided |
| `docs/02-github-research.md` | Open-source projects surveyed, with licences and how we may use each |
| `docs/03-architecture.md` | Simulation / world / rendering split and module layout |
| `docs/04-roadmap.md` | Build order in playable slices |
| `docs/05-open-questions.md` | Things still to decide |
| `docs/06-physics-research.md` | Physics and race-modelling research, what we implement, confidence tags, gaps, regulation eras |
| `docs/07-workplan.md` | Workplan: tooling reality, decisions needed, slice-by-slice tasks and exit criteria, risks, next three sessions |
| `docs/08-management-design.md` | Management design: what team principals and technical directors really do, lessons from rival games' reviews, people model, meetings, delegation, performance, build-plan changes |
| `docs/09-setup-design.md` | Car setup design: driver and garage side pipeline, hidden ideal window, feedback channels, run plan, parc fermé, delegation, slice 4b |
| `docs/10-platform-kerbs-grip-design.md` | Ride platform, kerb riding, kerb damage, plank wear, mechanical grip and design choices (accepted 5 Dec 2026) |
| `docs/11-practice-programme-design.md` | Practice programme: knowledge board with 14 items and percentages, run types, two-car policies (shared, bracket, split, mixed), engineer-written plans, equal 60-minute sessions, believed against true knowledge (accepted) |
| `docs/12-design-finalisation.md` | Design finalisation register: what is settled, what has no design yet, answered batches 1 and 2, batch 3 with recommended answers, the design rounds and the freeze rule (working document) |
| `docs/13-season-career-world-design.md` | Season, career and AI world: ten set teams with fixed tiers modelled on the real 2017 grid plus a four-team bench for buy-outs, calendar of 20 from 22 circuits, board and owners, era change after four seasons, buy-outs modelled on Force India 2018, driver pool and academies (draft v1) |
| `docs/13a-drivers-and-junior-ladder-design.md` | Drivers and the junior ladder: five simulated background series (about 150 drivers), licence points per era, academies, scouting with uncertainty, Talent list and pathway view, mandatory rookie FP1 (draft v2) |
| `docs/14-organisation-people-media-design.md` | Organisation chart (30 named roles per team, departments for the rest), who decides what, media system (sentiment, stories, press moments) (draft v1) |
| `docs/15-money-and-sponsors-design.md` | Money and sponsors: the 2017 prize fund reproduced, the ledger, 23 sponsors and spots on the car, a pool of about 400, pay drivers, the era 2 cost cap, starting money for the ten set teams (draft v1) |
| `docs/16-car-development-power-units-design.md` | Car development and power units: twelve development areas, project pipeline and lead times, aero testing allowance in both eras, correlation and verdicts, star facilities, four power-unit makers and a possible fifth, your own power unit (saved for or paid yearly), the customer package, supply contracts, mileage and grid penalties (draft v3) |
| `docs/17-race-weekend-design.md` | Race weekend: qualifying run plans and traffic, the start, safety car, VSC and red flag from causes, a rule-based steward with licence points, a layered rain model with fitted tyre crossovers, team orders, radio with a truth rule, the ablation "why am I slow?" and race-day decision cards (draft v1.2) |
| `docs/18-experience-and-business-design.md` | Experience and business: onboarding with hats handed over by delegation, challenge by team with timing-only assists, information design and UI language, accessibility against the Basic tier, full-state saves with export and Steam Auto-Cloud, **extensive modding in four tiers (data, assets with livery skins, UI as data, scripts after launch) with a Customise screen and a mod kit**, platforms and performance budget, a $20 price, a free first-season demo, name, licence and age rating (draft v1.2; no open questions) |
| `docs/19-management-prototype-design.md` | Management prototype: a thin playable test of the between-race loop (the owner's "small moments") before slice 2, the weekend time budget (about 90 minutes), and a sacking with a way back (draft v1.1; no open questions) |
| `docs/20-visual-world-design.md` | Visual world: living circuits (biome and signature scenery, a life layer), team campuses that show facility stars and construction, and a face generator with a heritage-mix model, fixed starting faces and new faces for new people (draft v1.1; accepted 23:58, no open questions) |
| `docs/21-team-identities-design.md` | Team identities: names, codes, three colours each (checked under colour-blindness simulation), histories and car-shape signatures for the ten set teams and four bench identities, the livery prompts, and (section 7a) the team logos, 227 invented sponsors and one combined prompt per team with files to attach (draft v1, 6 Dec; batch 15 answered 7 Dec) |
| `docs/22-pit-crew-and-calendar-design.md` | Pit-crew training and fatigue (a crew of six numbers, training sessions, the trade-off between speed and error chance, rotation) and the player's calendar (two layers, agendas, requests, availability, location), plus which parts are coded first (round 10, batch 16 answered 7 Dec) |
| `docs/23-ui-and-screens-design.md` | UI and screens: what F1 Manager and Motorsport Manager do (from text reviews), ten principles, the shell, cards and the hat desk, the screen inventory, 17 wireframe screens (in a Design canvas) with real numbers from the sim, the race screen, three visual directions for later, accessibility and UI as data, and (section 14, 7 Dec) our own UI from the owner's 13 reference screenshots with a colour scheme that follows the team's main colour (round 11, batch 18 answered 7 Dec) |
| `docs/24-live-racing-design.md` | Live racing: a lateral track-width model, a driver brain in three layers, overtaking and defending under the real rules, contact and spins as deterministic clips, incidents with yellow zones, recovery and a queue watchdog so a crash cannot freeze the field, pit lane, start and restarts, a camera director with replays, and tests (round 12, batch 19 open) |
| `docs/25-livery-system-design.md` | Livery system: liveries as recipes baked to one texture atlas, about 16 presets, a layer editor, import by a UV template or by flat views projected onto the code-built car, and the owner's art as the season 1 defaults (round 13, batch 20 open) |

## Layout

```
src/sim/        pure-TypeScript physics + race simulation (no DOM, no Three.js): car, track, lap solver
python/         independent Python reference of the lap solver and the cross-check (python3 python/cross_check.py)
src/world/      team, staff, R&D, finance, calendar, AI teams (runs in a worker). Built so far (6 Dec): pit crew, calendar, crew plan, event log (doc 22)
src/render3d/   3D aerial race view (default) and later the driver cameras (Three.js)
src/render2d/   flat map fallback, only if the benchmark shows we need it
src/ui/         management screens, pit wall, menus
data/tracks/    the 22 fictional circuits as built files (track-v1); design/ holds the design sheets they are built from (`node scripts/build-tracks.ts` rebuilds, `node scripts/bake-track-design.ts <id>` tidies a sheet); drafts/ holds the 22 raw ChatGPT circuits, reference only
assets/mockups/ concept art and UI mockups (reference only, see its README); livery-prompts.md holds one prompt per team (livery, logo and sponsors together)
assets/livery-kits/ one folder per team: logo, emblem, sponsor sheet (23 spots) and the prompt (draft kit, doc 21 section 7a; its README lists every sponsor)
data/world/      world constants (tag D) for the pit crew and the calendar: pit-crew-and-calendar.json (checked by validate-data)
data/world/drafts/ draft world data: team-identities.json, sponsors.json (227 invented sponsors and the deals), cast-names.json (481 invented people: names, nationality, sex), real-brand-blocklist.json, real-person-blocklist.json
scripts/brand-kit/ draws the team logos and sponsor logos in code (Python, open-licence fonts outlined) and writes the kits
scripts/design-gen/ regenerates doc 21 and the livery prompts from the data (python3 scripts/design-gen/gen21.py [--zip file.zip]); cast_names.py regenerates cast-names.json (python3 scripts/design-gen/cast_names.py)
scripts/check-*.ts checks for the draft data (team identities, sponsors, cast names); part of scripts/check.sh
docs/           design, research, architecture, roadmap
```

## Licence

Not chosen yet. Until then, all rights reserved. The game is intended for eventual commercial release, so we
avoid copying code from GPL / LGPL / AGPL projects (see `docs/02-github-research.md`).

All teams, drivers and circuits in the game are fictional. No Formula 1 trademarks, names or logos are used.
