# Architecture (draft)

## Core idea

Five layers. Each depends only on the ones above it. Rendering never changes simulation state.

```
 1. Car model        components + setup  ->  physical parameters
 2. Lap-time sim     parameters + track  ->  speed profile per car configuration
 3. Race sim         20 cars on the racing line, tyres, fuel, pits, overtakes, SC, weather
 4. World sim        staff, R&D, finance, calendar, AI teams (runs in a worker)
 5. Presentation     2D view, 3D view + cameras, management UI
```

## Layer 1: Car model

Inputs: chassis/aero/power-unit/suspension components (from R&D), setup (wing levels, ride height, brake bias,
differential, suspension), mass and fuel.
Outputs: downforce and drag coefficients (and their balance), mass and CoG, power curve and energy-deployment
limits, cooling margin, tyre load sensitivity.
Upgrades and setup choices change these numbers. They are never "+3 speed".

## Layer 2: Lap-time simulation

Quasi-steady-state point-mass model over the circuit's curvature and elevation:
friction circle, aero loads (downforce and drag grow with v²), power-limited acceleration, braking limits,
tyre grip as a function of load, temperature and wear. Run once per car configuration and track, then cache.
Output: a speed-versus-distance profile and a sensitivity map (what costs time, and where).

## Layer 3: Race simulation

- Fixed timestep, deterministic, seeded RNG. Same inputs give the same race.
- Each car has a position `s` along the racing line and a lateral offset. Speed comes from the layer-2 profile,
  scaled by live state: tyre temperature/wear/surface, fuel load, driver skill and aggression, dirty air, slipstream.
- Interactions: DRS, slipstream, dirty-air loss, overtake resolver (pace delta, track overtaking difficulty,
  driver traits, defence), pit lane and pit-stop crew performance, safety car / VSC, weather, mechanical failures.
- Output: state snapshots for the renderers and an event log (the race engineer and radio read this).

## Layer 4: World simulation

- Runs in a Web Worker (later a native thread). Same code in browser and desktop.
- Calendar-driven: days advance, events fire (race weekend, contract expiry, regulation change, board meeting).
- AI teams use the same systems as the player (hire, develop, budget), driven by personality profiles with
  deliberate imperfection, so they sometimes decide badly.
- Persistence: IndexedDB in the browser, files on desktop.

## Layer 5: Presentation

- Reads interpolated snapshots. Cameras: aerial (the default race view), 3D chase/rear, cockpit, front-wing. A flat 2D map is only a possible low-spec fallback.
- At high game speed the view simplifies automatically (lower detail, or the flat map if we build it).
- UI is separate from rendering: management screens, pit wall, timing tower, radio, telemetry.

### The race view: 3D-rendered aerial camera (owner, 2 Dec 2026)

History. On 1 Dec the owner asked for the 2D view to be like Motorsport Manager's top-down view. That game added a 2D overhead mode in a December 2016
update as an instant switch from 3D, for a tactical overview and for weaker computers (GamingOnLinux, WorthPlaying) [S]. On 2 Dec the owner sent a
reference screenshot and confirmed that **the race view should look like its 3D aerial camera**. So the default race view is a 3D-rendered scene seen from an
elevated, tilted camera with scenery, not a flat map. Everything the sim does is unchanged, because the renderer only reads snapshots.

#### Reference screenshot from the owner (2 Dec 2026)

The owner sent one screenshot of a racing management game as a reference. The image is not stored in the repo (it is another studio's artwork). This is what
it shows, read from the image at enlarged size. Small text is hard to read, so figures and labels here are approximate [S].
- **Camera.** Not a flat 2D view. It is a 3D-rendered aerial camera, tilted, with perspective, over a city circuit with scenery (grandstands with crowds, a helipad, buildings, a pit-lane roof). Cars are tiny at this zoom, and the selected ones carry a tag (number, name, a tyre percentage).
- **Timing tower (left).** One row per driver: position, team badge, name, gap to leader (gap to the car ahead for the others), tyre icon with a percentage. The player's two cars are highlighted. A small arrow control sits above it.
- **Top bar.** Session name and date, a menu button, a weather strip (track state, current temperature, forecast in N minutes) and a "Data Centre" button for deeper data.
- **Event line (top centre).** A short race event, such as a driver locking up.
- **Minimap (top right).** Track outline with car markers.
- **Driver panels (bottom corners), one per player car.** Number and name, two quick-action buttons, a large PIT button, a portrait, lap number and last lap time, tyre icon with percentage and a per-lap wear figure, a fuel margin in laps, small ratings, and a strip with the gaps to the cars behind and ahead.
- **Race bar (bottom centre).** Session and lap counter (lap 2 of 73), play and pause, speed arrows with a multiplier, and a view toggle.

[D] What we take for our own design. We already plan the timing tower, strategy panel, radio and speed controls. From this reference we add: a minimap, an
event line, tags on selected cars, a per-car driver panel with a pit button and the gaps ahead and behind, a weather and track-state strip, and a button that opens
the data screens (our engineer's "why am I slow?" page). One difference from the screenshot is deliberate. It shows exact tyre percentages, while our
information design (`08-management-design.md` section 10) shows your own cars' tyre state as the engineer's estimate with a range, and rivals' as rougher ranges.

[D] Spec, from slice 2:
- **Renderer.** Three.js (WebGL) on the main thread, sim in a worker. The renderer interpolates snapshots and never changes sim state.
- **Camera.** Elevated and tilted by default, with limited pan, zoom, rotate and tilt. Modes: whole circuit, follow a selected car, follow the pack. Click a car or a tower row to select.
- **Track.** A mesh built in code from the track file (centreline, width, elevation): asphalt, kerbs, run-off, barriers, pit lane, start line, sector marks, DRS zones.
- **Scenery.** Procedural low-poly in slice 2: grandstands with an instanced crowd, buildings from extruded boxes, trees, pit buildings, a helipad, billboards. Scenery zones live in the track file, so each fictional circuit gets its own setting. Matching the screenshot's detail needs an artist or asset packs and belongs to slice 8. The procedural version will look much plainer than the reference.
- **Cars.** Low-poly, built in code (body, wings, wheels) in team colours. They are small at this camera distance, so detail matters little. Selected cars carry a tag drawn as HTML at the projected position.
- **Overlays.** Racing line, gaps, tyre ring, sector colours and the wake zone, drawn as ground ribbons and decals. The wake zone makes "why am I slow?" visible on the track.
- **HUD.** HTML and CSS above the canvas: timing tower, minimap, event line, driver panels, race bar, weather strip.
- **Performance.** Instancing for crowd, trees and buildings, a draw-call budget, a quality setting, and simplification during fast-forward. We benchmark with 20 cars in slice 2 and set the frame-rate target then. Unmeasured so far [K].
- **Flat map fallback.** A cheap 2D map for weak devices and very high speed. Built only if the benchmark shows we need it. Motorsport Manager added the same kind of mode for lower-end machines.
- **Honest limit in slice 2.** Cars follow the racing line, so side-by-side running and wake recovery with lateral offset need a real lateral position per car. That arrives in slice 3a, and until then lateral offsets are cosmetic.
- **Later.** Chase, cockpit and front-wing cameras reuse the same scene (slice 7).
- **Art.** Procedural placeholders now. The owner's concept art (below) is the target look. Do not copy another game's art or UI.

#### Owner's concept art for era 1 (2 Dec 2026)

Three images made with ChatGPT's image generator are in `assets/mockups/` with a README and the prompts. They are reference only and never ship.
- **Race screen** ("Riviera Circuit", fictional): a full HUD on a near-photoreal aerial view. It covers our spec and adds a top bar with the round and weather and a progress bar in the race bar. It follows our rule of showing tyre wear as a range. The checklist is task 2.5a in the workplan.
- **Car sheet:** a 2017-2019-style car, teal with white and orange. The views do not line up as true orthographic drawings, so the low-poly car is sized from regulation dimensions and our car data, and the sheet gives shape language and a livery pattern. Liveries are parameters in code (base colour, accent, stripes, sponsor block).
- **Scenery kit:** the piece list for slice 2 scenery. Its style is a stylised miniature, plainer than the race screen. The target for procedural art is the kit's shapes with the race screen's lighting (warm sun, soft shadows, tilt-shift depth of field, a colour grade).
- **Rights.** Purely AI-generated images may not be copyrightable, so we treat them as reference and make the shipped art ourselves or buy licensed packs (slice 8). Check the generator's terms before anything derived from them is released.

#### 3D tooling, checked 2 Dec 2026
- Three.js is not installed in the sandbox and package installs are refused, so there is no copy on disk [V].
- Published playtest pages run under a content security policy that allows scripts from cdnjs, jsDelivr (npm) and unpkg [S: the artifact page rules]. That Three.js is hosted there is [K]. So playtests can load Three.js at runtime. The version gets pinned, and a spike in slice 0 proves it works before we build on it.
- Headless Chromium with software WebGL works in the sandbox [V]. That allows screenshot tests of the scene, but only once a copy of Three.js is on disk. Two routes: the owner attaches `three.module.min.js` (MIT licence), or allows package installs in the network settings. Either also gives the offline and desktop build its vendored copy.

## Tech plan

| Concern | Choice | Why |
|---|---|---|
| Language | TypeScript | One language across sim, world and UI |
| Build | esbuild now, Vite when installs are allowed | Single-file HTML builds work today |
| 3D | Three.js (race view from slice 2) | Mature, MIT, browser-native. Loaded from a CDN in playtest pages, vendored copy for offline and desktop |
| Tests | `node --test` now, Vitest when installs are allowed | Physics needs regression tests (known behaviours, determinism) |
| Heavy sim | Web Worker, maybe WASM later | Keeps the UI smooth at high game speed |
| Desktop later | Tauri | Small, web-based, reuses the codebase |

## Regulation eras are data

Everything a rule book decides lives in an era bundle under `data/eras/` (one file per era), not in code: minimum mass, fuel and
fuel-flow limits, power-unit and energy limits, tyre set and compound behaviour, aero model (lift and drag shape, ride-height
sensitivity, wake curve, DRS or aero modes), pit and safety-car rules, finance rules. Every number carries `source` and
`confidence` fields (tags in `06-physics-research.md`). The simulation takes an era bundle as input, and a regulation change is
the world simulation swapping the bundle at a season boundary. Era 1 (2014-2019 inspired) is built first. Era 2 (2022-2025
ground-effect inspired) adds a ride-height-sensitive floor and a porpoising model on the same interfaces.

## Tracks

Authored as centreline + width + elevation, turned into a spline with curvature. **All shipped circuits are fictional.**
Real layouts are used only as a reference for what believable corners and straights look like.

## Testing the physics

Physics code gets tests for behaviours, not just numbers: more downforce raises cornering speed and lowers top speed,
a heavier car is slower, a hot tyre outside its window loses grip, the same seed gives the same race.
