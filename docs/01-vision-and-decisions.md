# Vision and decisions

## One-line pitch

An F1-style team-principal manager where a real physics model, not stat sticks, decides whether your
investments, hires and strategies actually make the car faster.

## Decided (from the first design discussion)

| Topic | Decision |
|---|---|
| Series | F1-style open-wheel, one series first |
| Setting | Fictional teams, drivers, circuits. Easy to mod in real names later |
| Role | Team principal. Team orders and strategy only, never driving |
| Platform | Browser first. PC (desktop) release later |
| Release | Planned eventual commercial release |
| Views | The main race view is a **3D-rendered aerial camera** (elevated, tilted, with scenery) like the owner's reference screenshot (decided 2 Dec 2026; the owner first asked for a Motorsport Manager-style top-down view). Spec in `03-architecture.md`. Later: cockpit, rear/chase and **front-wing** cameras on the same 3D scene. The view simplifies at high game speed |
| Art | Mockups to come from the owner (still researching). Placeholder/procedural until then |
| AI teams | Rivals hire, develop, get into financial trouble and are bought out (no team folds; revised 5 Dec 2026), and make both good and bad decisions |
| Career start | Take over any of the ten set teams, or found a new team as the 11th using a bench or parked identity (owner 5 Dec 2026). The same ten teams race in every save, each with a fixed starting tier modelled on the real 2017 grid; a bench of four identities takes over an entry in a buy-out |
| Regulation eras | Era 1 = the 2014-2019 hybrid turbo + DRS rules (first playable era). Era 2 = the 2022-2025 ground-effect rules (second era, built after era 1). Each era is a data bundle, not hard-coded. See "Regulation eras" below |
| Management | Management is most of the play time (owner, 1 Dec 2026). The player stays team principal and can wear the technical-director hat or delegate it. See "Management pillars" below and `08-management-design.md` |
| Core fantasy | **The small moments between races**: deciding what to look at, whom to talk to and whom to trust; the race is the payoff (owner, 5 Dec 2026 19:09; `19-management-prototype-design.md`) |
| Weekend length | About the length of an F1 Manager weekend: about 90 minutes played in full, with simulate options everywhere (owner, 5 Dec 19:09; the number is derived, doc 19 section 2) |
| Sacking | A story with a way back: it never ends the save (owner, 5 Dec 19:09; doc 13 section 5.3) |

## Management depth (target)

- **Staff:** strategist, race engineers, head of aero, chief designer, technical director, pit-crew chief,
  analysts. Hidden traits, ambitions, loyalty, poaching, contracts.
- **Facilities:** wind tunnel, CFD, simulator, factory, test rigs.
- **Money:** budget cap, sponsors, prize money, costs.
- **R&D:** concept, design, manufacture, correlate, upgrade. Wind-tunnel-to-track correlation can fail.
- **Race weekend:** practice programmes, setup, qualifying, race strategy, safety car / weather gambles, live radio.
- **Drivers:** contracts, morale, number-1/number-2 tension, reaction to team orders.
- **Regulations:** rule changes that reshuffle the order. The first real example is the step from era 1 to era 2 (below).

## Management pillars

Proposed 1 Dec 2026, from the real jobs and the rival games' reviews (`08-management-design.md`). Not yet playtested.

1. **Attention is the scarce resource.** A week has a few slots for meetings, one-to-ones and reviews. What you skip or delegate has a cost.
2. **Hats and delegation.** People and culture, technical arbitration (the TD hat), race weekend, commercial, politics. Each is hands-on, supervised, delegated or autonomous.
3. **People are individuals.** Hidden traits, goals, memories, relationships. You see estimates with error bars, not exact values.
4. **State moves the sim, within bounds.** Morale, trust and culture change named parameters inside ranges seen in the data, and the screen always shows the causes.
5. **Few meetings, each with a real decision.** No dominant answer, wording built from state, delegable. Fewer, better meetings beat many chores.
6. **AI teams use the same rules.** No free information, no rubber-banding.

## Regulation eras

Decided 1 Dec 2026 (Ndari): build around two eras, in this order.

| Era | Real-world inspiration | Why this order | Data situation (details in `06-physics-research.md`, section 13) |
|---|---|---|---|
| 1 | 2014-2019: hybrid V6 turbo, DRS, fuel-flow limit | Best-documented era. The TUM dissertation gives race-model parameters, event statistics and a 2017 car parameter set for exactly these seasons | Good. Public timing data for all of it (Ergast successor, FastF1 from 2018) |
| 2 | 2022-2025: ground-effect floor, 18-inch tyres, smaller wake | Changes how cars follow each other and adds ride-height/porpoising trade-offs, which is a good gameplay contrast | Partial. Rules, timing and a public wake table exist. Real aero maps are confidential, so era-2 aero is calibrated or invented, and tagged as such |

How eras work in the game:
- An era is a **data bundle** (mass, power unit and energy limits, fuel, tyre set, aero model including the wake curve, aero modes,
  pit and safety-car rules, finance rules). The simulation code reads the bundle. It never contains era-specific numbers.
- The era bundle is also what a **regulation change** swaps at a season boundary, so the rule-change event in the world
  simulation and the second era are the same feature.
- All names stay fictional. "Era 1" and "Era 2" are internal ids. The UI uses invented names.
- Not decided yet: whether the player picks a starting era, or every career starts in era 1 and meets era 2 as a rule change
  (`05-open-questions.md`).
- The 2026 formula (active aero, bigger electric share) is a possible era 3. Its facts come from one magazine feature so far, so it
  stays out of scope until we re-check them.

## Realism principle

Realism of *causality* matters more than realism of decimals. The player must be able to see why the car is
fast or slow (tyre temperature, balance, drag, energy deployment) and act on it.

## Simulation principle

The simulation is separate from the graphics. Cars follow a racing line, and physics sets their speed profile
(grip, aero, power, tyre state, fuel load). Interactions (slipstream, dirty air, DRS, overtakes, pit stops)
are resolved on top. This keeps 20 cars stable and fast enough to fast-forward, while staying physically grounded.

## Market note

Motorsport Manager 2 is listed on Steam with a planned 2027 release (Steam page, checked Dec 2026).
Our edge is the physics-to-management link and the living AI world.
