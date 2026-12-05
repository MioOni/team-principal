# 12 Design finalisation: what is settled, what is open, and how we close it

Status: working register, started 5 Dec 2026 04:04 after the owner asked to **finalise everything about the game in discussion before any coding starts**. Updated 04:25 with the owner's answers to batch 1. Nothing here is built. It is the checklist for the design freeze (section 7).

## 1. What is settled

| Area | Where | State |
|---|---|---|
| Pitch, role, platform, views, eras, AI rival rules | `01`, `03` | Decided (1-2 Dec 2026); AI teams are bought out instead of going bankrupt (5 Dec) |
| Physics research and the lap solver | `06`, `src/sim` | Built and cross-checked (slice 1) |
| FIA rules for era 1 | `06a` | Import started 5 Dec 2026 (first pass of the 2017 issue) |
| Management: attention, hats, delegation, people, meetings, board | `08` | Accepted; media system added by the owner (5 Dec) |
| Car setup by driver and garage side | `09` | Accepted 5 Dec 2026 |
| Ride platform, kerbs, plank wear, mechanical grip | `10` | Accepted 5 Dec 2026 |
| Practice programme and knowledge board | `11` | Accepted 5 Dec 2026 |
| Circuits | `data/tracks/` | Conversion plan accepted; 2 of 22 built |
| Art | `assets/mockups/` | Reference only; 20-livery sheet saved |

## 2. Batch 1: the owner's answers (5 Dec 2026, 04:25)

| # | Question | Answer | Recorded as |
|---|---|---|---|
| P | New-career practice policy | Engineering lead chooses, player can override; copy Mercedes' staff roles | The lead is the trackside engineering director (section 5); doc 14 will hold the org chart |
| 1 | Grid | Yes, but **no bankruptcy**: teams can be bought out; "we will cut the cars to 10 teams later" | Buy-outs replace bankruptcy (docs 01, 04, 07 edited). The grid size needs one clarification (batch 2, item 1) |
| 2 | Season | Yes | 20 rounds a year from the 22 converted circuits, fixed calendar with two rotating slots |
| 3 | Era change | **Four seasons** (was six) | Fixed rule change after season 4; announced after season 2 with the draft rules visible; no vote |
| 4 | Career start | Yes, and the player can **manage any of the 20 teams** | Take over any team, or found a new one; see batch 2, item 1 |
| 5 | Career end | Yes | Open-ended, board objectives, can be sacked, career summary |
| 6 | Small management questions | **A media system that affects your drivers' and staff's morale and what they think of you** | Replaces "no media system". The rest accepted: short gardening leave, no staff personal life beyond goals, chief of staff as a hire |
| 7 | Money | Yes | Era 1 no cap; era 2 cost cap as the rule change; buy-out instead of folding |
| 8 | Power units | Yes; a **new team becomes the 11th team and picks its supplier** | Four fictional suppliers; the founder chooses one, a successor inherits the contract |
| 9 | Sponsors | **Three primary sponsors you manage and give time to, up to 20 smaller ones; as many sponsors on the car as a real team; each sponsor has a spot on the car; about 400 sponsors in total with a generated logo each** | Sponsor system with car decals (section 4) |
| 10 | Qualifying | Yes; **any tyre in qualifying, real session lengths** (the medium may last longer than the soft, a team may save a set) | 18 / 15 / 12 minutes, free tyre choice (06a); the Q2 start-tyre rule needs a decision (batch 2, item 2) |
| 11 | Penalties | Yes | Simple rule-based steward |
| 12 | Weather | **Make rain more complex** | A fuller wet-weather model (section 4); its own design round |
| 13 | Difficulty | "No selector, like a rogue-lite; use what F1 Manager 26 uses?" | I found no F1 Manager 26; thoughts and a proposal in batch 2, item 8 |
| 14 | Saves | Yes | Autosave each race week plus manual, deterministic from the seed |
| 15 | Business | Yes | Premium one-time price, English at launch, readable data files, working title kept |
| 16 | Three.js | "What network settings?" | Answered in chat: Settings > Capabilities; or attach the file |
| 17 | Sessions per week | **6** | Used when sizes become dates (at the freeze) |

## 3. Practice and the engineering lead

The practice programme belongs to the engineering lead of the race team, not to a generic "chief engineer". In a Mercedes-style team that is the **trackside engineering director**, who works with the engineering teams on both sides of the garage and shares improvements between the cars. The chief strategist owns strategy, pit timing and tyre choice; the sporting director owns rules and the link to the race director; the chief engineer trackside owns reliability decisions. Section 5 has the read of the sources.

## 4. What the answers add to the scope

| Addition | What it is | Rough size [D] |
|---|---|---|
| Sponsors with car decals | Three primary sponsors (relationship, demands, targets, renewal, delegable to the commercial director) and up to 20 smaller ones, 23 on a car; about 400 fictional sponsors with names and logos made by a generator in code, a blocklist against real brands, decal placement zones on the car, the livery texture built at load | +2 sessions across slices 5a and 8 |
| Media system | A communications director and per-driver press officers; post-session press moments as structured choices; media sentiment per person and per team, built from sim events; it moves morale, how much staff and drivers trust you, sponsor mood and board patience | +1.5 sessions in slice 5 |
| Complex rain | Water film depth per track sector, drying by sun, wind and temperature, a racing line that dries first, inter and wet tyres with a crossover, aquaplaning risk, spray and visibility, a forecast with uncertainty and radar, red flags and restarts, a wet-weather driver trait. No public calibration data exists, so the values are design values and the engineer says so | +1.5 sessions over the simple version (so about +2.5 in total) in slice 3d |
| Organisation chart | The Mercedes-style role list with about 25 named people per team | +1 session in slice 5a |
| FIA rules import | Facts and numbers from the regulations into the era data with article references; saves research later, adds some now | about 0 net |
| Era 1 is four seasons | Shorter than the real era; one baseline rule set is enough | saves a little in slice 6 |

Together that is about **+5 to +6 sessions** on the release candidate (from about 41-54 to about 46-60). At 6 sessions a week that is about 8-10 weeks to a release candidate. These are placeholders until the freeze.

## 5. Staff roles read from Mercedes' own page and a trade guide

Mercedes' page on its trackside engineers lists these roles (names left out): on the pit wall the sporting director, the trackside engineering director, the technical director, the chief strategist and the chief engineer trackside; at the garage engineering station the team principal, a race engineer and a performance engineer per car, an aerodynamicist and a tyre engineer who serve both cars, and a number one mechanic per car; and five engineers per car (race, performance, controls, engine performance, engine systems). It says about 15 to 20 engineers work at the track, and it does not say who plans the Friday programme, so assigning it to the trackside engineering director is my inference.

A trade guide adds the factory side: a design office led by a director of engineering, simulation (wind tunnel and simulator), manufacturing under the factory manager, test and development (rigs, materials), a race bay, and non-performance departments: commercial (sponsorship), logistics and hospitality, and communications (including liveries). A second list of Mercedes personnel names a performance director, a head of race strategy, a chief operating officer and a power unit company (HPP) with its own chairman and managing director.

Proposal (batch 2, item 3): the full chart exists in every team. About 25 roles per team are **named people** with traits, contracts and moods (the principal's direct reports, the trackside leads, the two race and performance engineers per car, the number one mechanics, the chief strategist, the commercial and communications leads, the head of aero, the chief designer, the chief mechanic, the pit crew chief). The rest (factory sub-teams, mechanics, pit crew, hospitality) are **departments** with a head, a headcount and a quality number. Mercedes has more than a thousand people, so individuals for all of them are neither affordable nor readable.

## 6. Batch 2 (recommended answer in bold)

1. **Team identities and the grid.** Your answers can be read two ways. (A) 10 teams on the grid (20 cars), you manage any of them or found an 11th (22 cars), teams in trouble are bought out and stay on the grid. (D) 20 team identities exist; each career puts 10 of them on the grid, always including the one you pick, and you can manage any of the 20; a team you did not pick is a reserve identity that can buy a struggling team or enter later; founding a new team makes the 11th. **I recommend D.** It uses all 20 liveries, and it matches "any of the 20 teams" and "cut to 10 later". Which did you mean?
2. **Era 1 start-tyre rule.** In the 2017 rules a car that reaches Q3 must start the race on the tyres of its fastest Q2 lap, and that rule disappeared for 2022. **Keep it in era 1, drop it in era 2.** It is what makes "save the softs" a real choice.
3. **Organisation.** The Mercedes-style chart for every team: about 25 named people, the rest departments; the practice programme owned by the trackside engineering director. **Yes.**
4. **FIA import.** The 2017 issues as the one baseline for all four era 1 seasons; read the rest of both documents; check every constant in the era data file against an article; the governing body gets a fictional name (working name "the Federation"). **Yes.**
5. **Sponsors.** (a) logos drawn in code, so we own them, with names from a generator checked against a blocklist of real brands; you can still send AI-made logos for the primary sponsors; (b) no tobacco, betting or alcohol categories, to avoid store and age-rating trouble; (c) primary sponsors appear when something is at stake (a target, a demand, a renewal), not on a timer; (d) start with decals on the car and the drivers' overalls, and add hoardings, garage and pit crew later. **Yes to all four.**
6. **Media.** A communications director, a press officer per driver, structured press moments, sentiment per person feeding morale, trust, sponsors and the board. **Yes.**
7. **Rain.** The scope in section 4, with the engineer saying where the numbers are design values. **Yes.**
8. **Difficulty.** No selector. The challenge is the team you take (each shows a plain challenge label), the board's objectives and patience follow from the team, the AI never cheats, and delegation level and how knowledge is shown (percentages, words, hidden) are ways of playing and not difficulty names. This is how F1 Manager 22 worked (team choice instead of levels); F1 Manager 23 later added separate settings for race AI and development pace. **Yes.**
9. **Your side:** enabling package installs (or attaching Three.js) before slice 2.

## 7. Design rounds, then the freeze

| Round | Doc | Covers |
|---|---|---|
| 1 | 13 Season, career and AI world | Calendar, career start and end, board objectives, era change, team identities, driver market, AI team economics and buy-outs |
| 2 | 14 Organisation and people | The Mercedes-style chart, who decides what, media system, communications |
| 3 | 15 Money and sponsors | Revenue, prize money, sponsors and car decals, costs, buy-outs, the era 2 cost cap |
| 4 | 16 Car development and power units | Components, tunnel and CFD limits, correlation, upgrade packages, supply contracts, mileage and penalties |
| 5 | 17 Race weekend | Qualifying run plans, penalties, wet weather, team orders, radio, "why am I slow?" |
| 6 | 18 Experience and business | Onboarding, difficulty, information design, UI language, saves, modding, platforms, licence |

Running alongside: the FIA extract (`06a`), a second pass at a time.

**The freeze.** We call it frozen when: every area has a doc; every open question in docs 05, 07, 08, 09, 10, 11, 12 is answered or explicitly defaulted by you; a read-through finds no contradictions; the workplan has final sizes and exit criteria per slice; and you say "freeze". After that, design changes go through a written change note. Coding starts only on your "go".
