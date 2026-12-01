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

- Reads interpolated snapshots. Cameras: top-down 2D, 3D chase/rear, cockpit, front-wing.
- At high game speed the 3D view switches to 2D automatically.
- UI is separate from rendering: management screens, pit wall, timing tower, radio, telemetry.

### The 2D race view: Motorsport Manager-style top-down (owner, 1 Dec 2026)

The owner asked for the 2D view to be like Motorsport Manager's top-down view. What we know about the reference [S]: the original game was built around
a 3D race view, and a December 2016 update added a 2D overhead mode that players can switch to instantly, for a tactical overview and for weaker
computers (GamingOnLinux, WorthPlaying). Stuff's review mentions top-down and isometric views, with isometric heavier on graphics hardware. We have not
seen the view ourselves. Everything below is our own design, and we take the idea of a readable overhead race view, not another game's look, layout or assets.

[D] Spec for slice 2:
- **Camera.** Overhead, pan and zoom. Modes: whole track, follow a selected car, follow the pack (frames the leader and the car behind). Click a car or a timing-tower row to select it.
- **Track.** Drawn from the centreline plus a width: asphalt, kerbs, pit lane, start line, sector marks, DRS zones. Vector, so it stays sharp at any zoom.
- **Cars.** Top-down sprites drawn in code (body, wings, wheels) in team colours, with a driver code label and small state markers (in pit, DRS open, damaged, flag). Rotated to the racing-line direction.
- **Overlays, each toggleable.** Racing line, gap to the car ahead and behind, tyre-state ring, sector colours, and a wake zone behind a car. The wake overlay is how the "why am I slow?" explanation becomes visible on the track.
- **Around it.** Timing tower, strategy panel (pit calls, pace mode, orders), radio feed, play and pause with speed steps.
- **Rendering.** Canvas 2D with no dependencies. The sim runs at a fixed step and the renderer interpolates between snapshots and never changes sim state. 20 cars should be well inside budget [K], to be measured in the slice 2 benchmark.
- **Honest limit in slice 2.** Cars follow the racing line, so side-by-side running and wake recovery with lateral offset need a real lateral position per car. That arrives in slice 3a, and until then lateral offsets in the view are cosmetic.
- **Later.** The same snapshots feed the 3D cameras (slice 7). At high game speed 3D drops to this view.
- **Art.** Procedural placeholders now. The owner's mockups replace them. Do not copy another game's art or UI.

## Tech plan

| Concern | Choice | Why |
|---|---|---|
| Language | TypeScript | One language across sim, world and UI |
| Build | Vite | Fast iteration |
| 3D | Three.js | Mature, MIT, browser-native |
| Tests | Vitest | Physics needs regression tests (known behaviours, determinism) |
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
