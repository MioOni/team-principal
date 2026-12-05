# Roadmap (playable slices)

Each stage ends with something you can run and judge.

| # | Slice | What you can do at the end |
|---|---|---|
| 0 | Project setup (done 2 Dec 2026) | TypeScript, esbuild and node:test (Vite and Vitest when installs are allowed), deterministic RNG, worker scaffold, a Three.js render spike |
| 1 | Track + lap-time sim | One fictional circuit, a car, a lap time; change wing level and watch the trade-off in a 2D debug view. Uses the **era 1** data bundle (2014-2019 inspired; reference car = the dissertation's 2017 car) |
| 2 | Race sim v1 and aerial view | 10 cars on a 3D-rendered aerial race view like the owner's reference screenshot (elevated camera, procedural scenery), tyres (temperature, wear), fuel, pit stops, timing tower, a strategy panel |
| 2b | Debrief loop | After a race: engineer's causes, one driver one-to-one, effect visible in the next race (thin management loop, proposed in doc 08) |
| 3 | Race sim v2 | Slipstream, dirty air, DRS, overtakes, ERS, safety car/VSC, weather, failures, team orders, radio |
| 4 | Car and R&D | Components to parameters, wind tunnel/CFD time, correlation risk, upgrade packages |
| 5 | Team management | People model with hidden traits, morale and culture, meetings with staff and drivers, the attention budget and delegation (TD, race, commercial, politics hats), performance reviews, contracts and retention, finance, calendar and season loop. Design in [`08-management-design.md`](08-management-design.md) |
| 6 | Living world | AI teams that hire, develop, change owners when in trouble (no bankruptcy), make mistakes; regulation changes. Delivers **era 2** (ground effect) as the first real rule change |
| 7 | Driver cameras | Chase, cockpit and front-wing cameras on the same 3D scene; higher-detail cars; simplification at high game speed |
| 8 | Art, audio, polish | Owner's mockups applied, sound, onboarding, balancing |
| 9 | Desktop + release prep | Tauri build, saves on disk, licence decision, store page |

The physics behind each slice, with sources and confidence tags, is in [`06-physics-research.md`](06-physics-research.md) (section 11 maps slices to research).

Tasks, exit criteria, sizes and risks for each slice are in [`07-workplan.md`](07-workplan.md). The management systems are designed in [`08-management-design.md`](08-management-design.md).

## Rule of thumb

Slices 1 to 3 are the heart of the game. If the race doesn't feel right and explain itself, nothing built on top of it will save it.
