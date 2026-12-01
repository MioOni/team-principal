# Roadmap (playable slices)

Each stage ends with something you can run and judge.

| # | Slice | What you can do at the end |
|---|---|---|
| 0 | Project setup | Vite + TypeScript + Three.js + Vitest, deterministic RNG, worker scaffold |
| 1 | Track + lap-time sim | One fictional circuit, a car, a lap time; change wing level and watch the trade-off in a 2D debug view. Uses the **era 1** data bundle (2014-2019 inspired; reference car = the dissertation's 2017 car) |
| 2 | Race sim v1 (2D) | 10 cars, tyres (temperature, wear), fuel, pit stops, timing tower, a strategy panel |
| 3 | Race sim v2 | Slipstream, dirty air, DRS, overtakes, ERS, safety car/VSC, weather, failures, team orders, radio |
| 4 | Car and R&D | Components to parameters, wind tunnel/CFD time, correlation risk, upgrade packages |
| 5 | Team management | Staff, facilities, finance and budget cap, driver contracts and morale, calendar and season loop |
| 6 | Living world | AI teams that hire, develop, go bankrupt, make mistakes; regulation changes. Delivers **era 2** (ground effect) as the first real rule change |
| 7 | 3D | Chase, cockpit and front-wing cameras; auto-switch to 2D at high game speed |
| 8 | Art, audio, polish | Owner's mockups applied, sound, onboarding, balancing |
| 9 | Desktop + release prep | Tauri build, saves on disk, licence decision, store page |

The physics behind each slice, with sources and confidence tags, is in [`06-physics-research.md`](06-physics-research.md) (section 11 maps slices to research).

Tasks, exit criteria, sizes and risks for each slice are in [`07-workplan.md`](07-workplan.md).

## Rule of thumb

Slices 1 to 3 are the heart of the game. If the race doesn't feel right and explain itself, nothing built on top of it will save it.
