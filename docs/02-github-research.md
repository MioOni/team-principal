# GitHub research (Dec 2026)

**Licence rule for this project:** we plan to sell the game. We may *use* code under permissive licences
(MIT, BSD, CC0). We *study and re-implement* anything GPL / LGPL / AGPL / custom / unlicensed: learn the
method from the published papers and write our own code. This is not legal advice; check again before release.

## Closest to what we're building

| Project | What it is | Licence | How we use it |
|---|---|---|---|
| [Preet37/F1Sim](https://github.com/Preet37/F1Sim) | Browser F1 career sim: TypeScript + Vite + Three.js, 11 circuits, 20 cars, 120 Hz fixed physics, sim layer free of Three.js/DOM, 3-mechanism tyre model (temperature, wear, surface) | "Provided as-is for personal use", no open licence | **Study only, do not copy.** Validates our architecture and tyre design |
| [zengm-games/zengm](https://github.com/zengm-games/zengm) | Sports-management games: game logic in a Shared Worker, React UI, IndexedDB saves | Custom licence | Architecture reference for the worker/UI split and saves. Read the licence before reusing anything |
| [108M/OLManager](https://github.com/108M/OLManager) | Desktop management game on Tauri + Rust + React + TypeScript | GPL-3.0 | Reference for the later PC (Tauri) packaging path. Study only |

No open-source project we found combines a physics-based car model with a deep management layer. That gap is our opportunity.

## Physics and race-strategy simulation

| Project | What it is | Licence | How we use it |
|---|---|---|---|
| [TUMFTM/race-simulation](https://github.com/TUMFTM/race-simulation) | Lap-wise race simulation for pit strategy (fuel mass, tyre degradation, interactions) | LGPL-3.0 | Study the method and papers; re-implement |
| [TUMFTM/laptime-simulation](https://github.com/TUMFTM/laptime-simulation) | Quasi-steady-state lap-time simulation (Python) | LGPL-3.0 | Study; re-implement |
| [mc12027/OpenLAP](https://github.com/mc12027/OpenLAP-Lap-Time-Simulator) | Point-mass lap-time sim (MATLAB) | GPL-3.0 | Study only |
| [loganoz/fastest-lap](https://github.com/loganoz/fastest-lap) | Vehicle-dynamics simulator | not checked | Reference reading |
| [aunyks/tread](https://github.com/aunyks/tread) | JavaScript Pacejka (Magic Formula) tyre library, with a temperature extension | BSD-3-Clause | **Usable**, subject to a quality review. Known issue: Magic Formula diverges at very low speed (pit-lane speeds), so we need a low-speed blend |
| Speed Dreams | Open-source motorsport sim (C/C++) | GPL v2+ | Study only |

## Track and calibration data

| Project | What it is | Licence | How we use it |
|---|---|---|---|
| [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits) | F1 circuit layouts as GeoJSON, with some altitude data | MIT (circuit data is unofficial and unendorsed by F1) | Reference for realistic corner shapes. **Ship only fictional layouts** |
| [TUMFTM/racetrack-database](https://github.com/TUMFTM/racetrack-database) | Centrelines, widths and race lines for 20+ circuits | LGPL-3.0 | Reference/calibration only |
| [theOehrly/Fast-F1](https://github.com/theOehrly/Fast-F1) | Python access to F1 timing and telemetry | MIT | Offline tool to calibrate tyre degradation, fuel effect and lap-time ranges. Not shipped |
| TracingInsights RaceData | Historical F1 results and lap data, states CC0 | CC0 (per its own page) | Calibration data, not shipped |

## 3D browser racing

| Project | What it is | Licence | How we use it |
|---|---|---|---|
| [pmndrs/racing-game](https://github.com/pmndrs/racing-game) | Open-source Three.js racing game (react-three-fiber), with physics, heightmaps and multiple cameras | MIT code, CC0 assets | **Usable.** Good reference/source for camera rigs and Three.js structure |

## Other manager games on GitHub (nothing close)

GoRally (rally management, Godot + Go), Sportscar Racing Manager (web, endurance), Racing Career Manager (Java).
All much smaller in scope than what we want.

## Literature worth reading (method sources)

- Heilmeier et al., TUM: lap-time and race simulation for Formula 1 (the work behind TUMFTM's repos).
- arXiv 2306.16088: reinforcement learning for race strategy.
- Avella et al., "A simulation framework for Formula 1 race strategy based on pit-stop optimization".
- Pacejka, *Tyre and Vehicle Dynamics* (the Magic Formula reference).

## Not verified yet

Licence for `loganoz/fastest-lap` and the exact last-commit dates for the TUMFTM repos were not shown on the pages we fetched.
