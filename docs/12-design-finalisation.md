# 12 Design finalisation: what is settled, what is open, and how we close it

Status: working register, started 5 Dec 2026 04:04 after the owner asked to **finalise everything about the game in discussion before any coding starts**. Nothing in this document is built. It is the checklist for the design freeze (section 5).

## 1. What is settled

| Area | Where | State |
|---|---|---|
| Pitch, role, platform, views, eras, AI rival rules | `01`, `03` | Decided (1-2 Dec 2026) |
| Physics research and the lap solver | `06`, `src/sim` | Built and cross-checked (slice 1) |
| Management: attention, hats, delegation, people, meetings, board | `08` | Accepted; six small questions open (batch 1, item 7) |
| Car setup by driver and garage side | `09` | Accepted 5 Dec 2026 |
| Ride platform, kerbs, plank wear, mechanical grip | `10` | Accepted 5 Dec 2026 |
| Practice programme and knowledge board | `11` | Accepted 5 Dec 2026; one refinement waits for a yes |
| Circuits | `data/tracks/` | Conversion plan accepted; 2 of 22 built |
| Art | `assets/mockups/` | Reference only; 20-livery sheet saved |

## 2. What has no design yet

These exist today only as a line in the workplan. Each gets a design round (section 4) before the freeze.

| Area | Today |
|---|---|
| Money: revenue, sponsors, costs, bankruptcy, budget rules per era | One line in slice 5a |
| Car development: components, wind tunnel and CFD, correlation, upgrade packages | Slice 4, three lines |
| Power units and reliability: supply, mileage, grid penalties | Not mentioned beyond doc 08's open question |
| Season, calendar, career start, objectives, era change | Open questions in doc 05 |
| Weekend rules: qualifying format, penalties, weather | Slice 3 sub-steps only |
| AI world: team economics, driver market, entrants | Doc 08 section 11 for management only |
| Experience: onboarding, difficulty, information design, saves | Slice 8 line |
| Business: title, licence, price, modding, platforms | Doc 05 questions |

## 3. Batch 1: scoping decisions (recommended answer in bold)

Answer "yes" to accept a recommendation or say what you want instead. Anything not listed keeps its default.

**Practice (leftover)**
1. New-career practice policy: the chief engineer chooses (not a fixed "mixed"), says why, and the debrief shows what it gained and cost. **Yes.**

**World and career**
2. Grid: **10 teams, 20 cars, drawn from a pool of about 20 team identities** (your 20 liveries are a natural fit), so a team that goes bankrupt can be replaced by a new entrant.
3. Season: **20 rounds a year from the 22 converted circuits**, a fixed calendar with two rotating slots, the player cannot edit the calendar.
4. Era change: **fixed rule change after six seasons of era 1** (the length of the real era), announced two seasons ahead with the draft rules visible. No vote. Every career starts in era 1 (already decided).
5. Career start: **take over an existing team (backmarker with history and debts), or create a new team that replaces the weakest one on the grid**, with the smallest start budget on the grid. Both start in season 1.
6. Career end: **open-ended**; the board sets a multi-season objective, reviews it each season, can sack you; you can retire; a career summary screen at the end. No fixed final season.
7. The six small management questions in doc 08 section 14 (principal's background, media, power-unit supply, gardening leave, staff personal life, chief of staff): **a simple reputation stat and no media system; simplified supplier contracts (item 9); short gardening leave; no personal life beyond goals; a chief of staff as a hire that triages your inbox.**

**Money and cars**
8. Era 1 money: **no cost cap, as in real life**; revenue is prize money weighted by finishing position with a floor, plus sponsors; costs are wages, facilities, R&D, the power-unit contract and travel; debt over a limit for a set time folds the team or sells it to an AI. Era 2 brings a **cost cap as the rule change** that forces restructuring.
9. Power units: **four fictional manufacturers, simplified supply contracts** (works or customer; each has a performance tier, cost and reliability tier). Customers cannot develop the unit. You do not build your own in version 1. Mileage allocation and grid penalties are modelled simply.
10. Sponsors: **light**: a title sponsor and a few secondary sponsors with targets, bonuses and renewals; no chore meetings.

**Weekend**
11. Qualifying: **three-part knockout in both eras** (start-tyre rule for era 1 to verify before building).
12. Penalties: **a simple rule-based steward**: time penalties for collisions, grid penalties for component changes, pit-lane speeding; no protests or appeals.
13. Weather: **rain is in version 1** at a simple level (intermediate and wet tyres, a grip multiplier, more safety cars), with no real calibration data and said so in the engineer's report.

**Experience and business**
14. Difficulty: **no AI cheating. Presets change information, starting team, money and board patience** (Rookie, Standard, Hardcore); Rookie starts supervised. Onboarding: **the first season unlocks the management layers progressively**, with a guided first weekend.
15. Saves: **autosave each race week plus manual saves, deterministic from the seed**. Cloud saves later.
16. Business: **premium one-time price, no microtransactions, English only at launch**, colour-blind-safe palette and UI scale, **readable data files from day one so players can load real names themselves**; keep "Team Principal" as the working title with all rights reserved; repo private until a release candidate.

**Needs you**
17. Three.js: **allow package installs in the network settings** (a new chat picks it up) or attach `three.module.min.js`. Needed before slice 2, not before the freeze.
18. How many sessions per week you can spend, so the workplan can turn sizes into dates. Optional.

## 4. Design rounds before the freeze

Each round is a doc like 09-11: real-world facts with sources, a proposal, tests, plan impact, honest limits, and decisions with defaults. Order follows dependency.

| Round | Doc | Covers |
|---|---|---|
| 1 | 13 Season, career and AI world | Calendar, career start and end, board objectives, era change, grid and entrants, driver market and academy, AI team economics and personalities |
| 2 | 14 Money | Revenue, prize money, sponsors, costs, budgets, bankruptcy, the era 2 cost cap |
| 3 | 15 Car development and power units | Components, design time, tunnel and CFD limits, correlation risk, upgrade packages, supply contracts, mileage and penalties |
| 4 | 16 Race weekend rules and race orders | Qualifying, penalties, weather, team orders, radio, the "why am I slow?" diagnostics |
| 5 | 17 Experience and business | Onboarding, difficulty, information design, UI language, saves, modding, platforms, licence |

## 5. The design freeze

We call it frozen when: every area in section 2 has a doc; every open question in docs 05, 07, 08, 09, 10, 11, 12 is answered or explicitly defaulted by you; a read-through finds no contradictions between docs; the workplan has final sizes and exit criteria per slice; and you say "freeze". After that, design changes go through a written change note, not a chat. Coding starts only on your "go".
