# 22 Pit-crew training, fatigue and the meeting calendar

Status: draft v1, 6 Dec 2026, written after the owner's message at 02:52. Design round 10. **Batch 16 was answered on 7 Dec at 02:04: yes (ten "yes" and an "okay"; read as yes to all twelve items, the last answer taken to cover items 11 and 12; section 9).** The owner allowed coding of the foundations after this doc, so the first modules were built the same night (section 8). Nothing here changes a decided rule; it fills two gaps that docs 06, 08, 11 and 17 pointed at ("pit crew cohesion and fatigue" in doc 08 section 5, the `pit` item in doc 11, "the calendar" in doc 13 and slice 5b).

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source this round (search excerpts, not whole pages; see section 10) |
| **[K]** | General knowledge, not from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values to test, not facts |

## 1. What the owner asked (02:52)

1. **Pit crews go under training** to improve their pit-stop speed and cut their error chances, but training **builds fatigue, and fatigue raises error chances** [owner].
2. **A calendar** where the player can **schedule meetings with staff, drivers and departments** [owner]. The owner wrote "the TD". Doc 08 already reads "TD" as the technical side of the job done by the player, who stays the team principal, so the calendar is the player's. The technical director gets a smaller calendar of their own (section 4.6). If you meant something else, say so.
3. After this, the foundations of the game can be coded [owner]. The standing rule was "finalise first"; this message is the go-ahead for the foundations only (section 8).

## 2. What real crews do [S]

- A crew is about 20 mechanics: three per wheel (gun, old tyre off, new tyre on), jack operators and a few more [S, Autosport; Mercedes F1]. They are mechanics with other jobs on the cars, not a separate crew [S, Motorsport.com].
- **Volume.** Williams did just over 1,200 practice stops on a rig before 2019, with some form of crew training every day: three days physical, two days of stop practice, built into the working day [S, Formula1.com]. Mercedes does about 60 practice stops a week in pre-season [S, Mercedes F1] and about 60 in a Grand Prix weekend: about 20 on Thursday, about 15 on Friday morning, about 20 on Saturday morning, plus runs in the practice sessions [S, Mercedes F1].
- **Consistency beats speed.** Teams want stops that are consistent across races and the season; a sub-two-second crew that fumbles one stop in five loses the gain, and returns diminish near two seconds [S, RaceFans; Mercedes F1].
- **Fitness is front-loaded.** Fitness work is built in pre-season, then kept up with "the minimum dose" in the season [S, McLaren]. Sauber sent its crew to a winter fitness camp and credited the gains to fitness, equipment and more practice [S, Formula1.com]. The same team's later stumbles were put down to chasing marginal gains [S, Autosport headline].
- **Fatigue is managed.** Practice is shortened or cancelled after a long shift; rotation between squads keeps the crew fresh and cross-training has replaced one-for-one replacements [S, McLaren]. Squads keep a substitute bench for fatigue, jet lag and illness [S, F1 Racing]. Long-haul rounds add to it.
- **Stop times today** are about 2 to 3 seconds stationary (doc 06 section 7); a 2025 median of about 2.35 s is reported for the best team [S, GPFans, weak source].

## 3. The crew in the game [D]

**The crew is a department, not 20 records** (doc 14 section 3.3). It has one named person, the **pit crew chief**, who reports to the sporting director (doc 14). The crew carries six numbers from 0 to 100:

| Number | Meaning | Visible to you |
|---|---|---|
| **Speed** | How short the stationary time is | An estimate, sharpened by practice stops (doc 11 item `pit`) |
| **Consistency** | How tight the spread is and how rare the fumbles are | An estimate, the same way |
| **Fitness** | Capacity: lowers the fatigue each session adds, speeds recovery | Yes (the physio measures it) |
| **Sync** | Choreography and cohesion; falls when the squad changes | Yes (video review) |
| **Fatigue** | Current load | Yes, as a band and a number: Fresh 0-25, Working 26-50, Tired 51-75, Exhausted 76-100 |
| **Rotation depth** | 1, 2 or 3 trained squads | Yes |

True speed and consistency stay hidden, as for every skill in doc 08 section 5. Fatigue is shown because the physio and the chief can see it plainly, the way a coach sees tired athletes.

### 3.1 What a stop costs and risks

Every stop draws from the per-team distribution of doc 06 section 7:

- **Mean stationary time** = 3.4 - 1.4 x Speed/100 seconds, plus 0.15 s x (Fatigue - 80)/20 once Fatigue passes 80. Speed 55 gives 2.6 s; Speed 100 gives 2.0 s.
- **Spread** (log-logistic scale) = (0.60 - 0.45 x Consistency/100) x (1 + 0.6 x max(0, (Fatigue - 50)/50)).
- **Error chance per stop** = 0.03 x (1 - 0.5 x Consistency/100 - 0.2 x Sync/100) x (1 + 2 x max(0, (Fatigue - 25)/75)^1.5). The best fresh crew is about 0.9 percent, an average one about 2 percent, an exhausted one 4 to 5 percent and an exhausted weak one up to about 9 percent.
- **What an error is:** 70 percent a slow stop (wheel nut or gun: +2 to +6 s), 20 percent an unsafe release (5 s penalty, doc 17), 7 percent a wrong or damaged wheel (a second stop), 3 percent a loose wheel (a retirement). The mix is tuned in slice 2.

Fatigue raises error and spread much more than it slows the mean. That is the owner's point: a tired crew is not slower, it fumbles.

### 3.2 Training sessions

Each session has an intensity: **Light 0.5, Standard 1.0, Heavy 1.6**.

| Session | Trains | Gain per session (standard, before limits) | Fatigue it adds |
|---|---|---|---|
| **Rig practice** (stop drills on the rig or the old car) | Speed, Consistency | Speed +1.2, Consistency +1.0, times (1 - value/100) | 7 |
| **Fitness block** (gym, conditioning) | Fitness | +0.8 x (1 - Fitness/100) | 4 |
| **Video and choreography review** | Sync | +2.0 x (1 - Sync/100); costs the chief's time only | 0 |
| **Cross-training** | Rotation depth (a 4-week project per extra squad) | Next squad trained; Sync ceiling 100, 92, 85 for depth 1, 2, 3 | 2 |
| **Recovery** (physio, rest day) | Fatigue | -8 - 0.1 x Fitness on top of the daily recovery | 0 |

Rules:

- **Intensity scales gain by I^0.8 and fatigue by I^1.4.** Heavy gains about 1.5 times as much as Standard and adds about 1.9 times the fatigue; Light gains 0.6 times and adds 0.4 times. That is the diminishing return of section 2.
- **Fitness lowers fatigue per session** by a factor (1 - 0.4 x Fitness/100).
- **Daily recovery** = 0.5 + 0.005 x Fitness + 0.05 x Fatigue per day, so a crew recovers faster when more tired. A crew that trains three days a week at Standard settles near 25 to 40; five days of Heavy runs away to 80 or more.
- **Use it or lose it:** Speed and Consistency each fall 0.3 a week with no rig session.
- **The rig** is a facility (doc 16 star facilities): each star adds 10 percent to rig gains. It does not change fatigue.
- **A pre-season camp** is a one-off item in the off-season: Fitness +8, a fixed cost from doc 15, and 8 slots of the crew's time.
- **Race-weekend stops** are sessions too. The calendar puts a Thursday, a Friday and a Saturday practice slot on every race weekend (about 20, 15 and 20 stops) [S]. Each is a Standard rig session with a data bonus: it also feeds the `pit` knowledge item (doc 11). Race day adds 5 fatigue. Fly-away rounds and back-to-back races add 3 to 6 fatigue (doc 13 calendar), less with a good physio.

### 3.3 The chief, rotation and delegation

- **The pit crew chief** sets the weekly plan unless you do. A good chief (skill) raises gains by up to 20 percent and keeps Fatigue below the Tired band; an ambitious or proud chief **over-trains** (traits, doc 08 section 5). Delegation levels follow doc 08: Hands-on (you set the plan), Supervise (the chief proposes, you approve; the default [D]), Delegate (a summary and an alert at Tired), Autonomous.
- **Rotation depth** cuts fatigue per person: each added squad cuts the load on each mechanic by about a third (x0.62 for two squads, x0.47 for three). It costs a cross-training project, a lower Sync ceiling (a freshly changed squad starts at -15 Sync for its first 10 stops) and more mechanics on the payroll side (doc 15).
- **Crew mood** is the mechanics' workload component of morale (doc 08). Heavy plans lower it, which lowers Sync and raises turnover risk; the people model, not this doc, owns that rule.
- **AI teams** run the same model. Their chiefs follow fixed rules by trait; none sees hidden state or cheats (decided).

### 3.4 Where it meets the race

- The sim draws each stop from the formulas in 3.1 using the crew's true numbers.
- The pit wall shows the crew chip, for example "Crew: Tired (62). Error chance about 3.1 percent. Estimated stop 2.6 s". The strategist's own estimate is noisy (doc 17), so a poor strategist misjudges the error chance.
- A **pre-race briefing** option is "rest the crew" (no sessions on the Saturday): Fatigue falls about 10 and Sync ticks up.

### 3.5 Worked example [D]

A crew starts with Speed 55, Consistency 50, Fitness 60, Sync 60, Fatigue 20, a chief of skill 60, no rig stars. Four weeks of one plan, then a race weekend (three Standard sessions plus race day). Expected stop cost = mean time + 4 s x error chance.

| Plan for four weeks | Speed | Fatigue at the race | Mean stop | Error chance | Expected cost |
|---|---|---|---|---|---|
| Light: 2 sessions a week at 0.5 | 59 | 17 | 2.57 s | 1.8% | 2.65 s |
| Standard: 3 a week at 1.0 | 63 | 38 | 2.52 s | 2.0% | 2.60 s |
| Standard with a recovery day each week | 63 | 19 | 2.52 s | 1.8% | 2.59 s |
| **Heavy: 5 a week at 1.6, all four weeks** | 70 | 89 | 2.49 s | 4.3% | **2.66 s** |
| Heavy for three weeks, then a taper week | 68 | 63 | 2.44 s | 2.9% | **2.56 s** |

Heavy all the way has the fastest mean and the worst expected cost. A heavy block followed by a taper is the best plan and the hardest to run: it needs you to read the fatigue band and the race date. No plan wins everywhere (a late-season crew with Speed 90 gains little from Heavy), which is the test in section 7.

## 4. The calendar [D]

The calendar is the one screen where your attention is spent (doc 08 section 4, slots). It builds on the weekly rhythm already decided and adds a place to put things.

### 4.1 Two layers

1. **Your layer: slots.** Half-days, about 10 in a factory week, about 3 factory slots in a race week plus track time, many in the off-season (doc 08). You place **meetings and visits** on it.
2. **Department layer: work blocks.** What a department does with its time: the crew's training plan, tunnel and CFD runs (doc 16), simulator allocation, the academy's programme (doc 13a). Department heads fill it, or you do when you wear that hat. It costs the department's time, not your slots. Seeing the layer lets you spot a crew that is being trained to exhaustion.

Locked items come from the season (race weekends, tests, flights, board dates, regulation votes, contract expiries, sponsor reviews). They cannot be moved but they cost slots (a race weekend uses the track block).

### 4.2 What you can schedule

| Item | With | Slots | What it gives |
|---|---|---|---|
| **Meeting** (doc 08 section 6 catalogue) | A named person, a driver, or a group | 1 (a deep review 2) | Its structured-choice dialogue and effects |
| **Department visit** ("walk the floor") | A whole department | 1 | Information with less lag, recognition, a read of mood and fatigue |
| **Check-in** (new) | The pit crew chief, the physio, a driver | 1 | A quick fatigue, workload and wellbeing read; can lead to a recovery order |
| **Training review** (new) | A department head | 1 | Approve, change or stop the department's work blocks |
| **Call** (at the track) | A factory person | 1 | The meeting at half effect (section 4.5) |
| **Prep** (optional) | Yourself | 1 | A data pull before a meeting, as in doc 08's worked example A |

Who you can invite: any of the 30 named roles (doc 14), the two drivers, reserves and academy drivers, a department as a body, the strategy group, and outside parties (owner or board, a sponsor, a supplier, the governing body, the media).

### 4.3 The agenda

A meeting is placed with a **type** and one to three **topics** picked from a list built from state: open issues about that person, things you flagged, recent results, an expiring contract, a low mood component, a tired crew. When the meeting happens it plays as the structured-choice dialogue of doc 08 section 6; its effects are bounded numbers. No typed text drives the sim (decided 1 Dec).

### 4.4 Requests, availability and rescheduling

- **People ask for meetings.** A request arrives in the inbox with a proposed slot (doc 08 inbox and bands). You accept, move, delegate or decline. Ignoring it lets it escalate (a worried head becomes a resignation threat). Declining costs a little goodwill; a decline with a reason costs less.
- **Availability.** A person is free unless busy: at the circuit, travelling, in a locked event, or already in another of your meetings. The calendar greys out busy people and shows why.
- **Rescheduling** a booked meeting costs a little trust with that person (small, [D]), more for a driver one-to-one. Cancelling with notice costs less.
- **Recurring items:** the weekly review, the technical review about every four weeks (doc 16), a driver one-to-one on the cadence you set, and a crew check-in after each race. A recurring item can be delegated (doc 08); the delegate's summary has their bias.
- **Fast forward** stops for: a requested meeting that is due, an escalation, the start of a session you attend (doc 17), and a department layer alert (for example a crew reaching Tired before a race).

### 4.5 Location

You are at the **factory** in a factory week and at the **circuit** in a race week; travel days use slots. A factory person is at the circuit only if they travel. Meeting someone who is elsewhere is a **call**: it costs a slot and has half the effect. Drivers are always reachable at their location. This is the cost of being the principal who is everywhere.

### 4.6 The technical director's calendar

The technical director runs their own, smaller calendar of the technical departments (aero, design, simulation, test and development), set by the same rules, and wears the technical review hat when you delegate it (doc 08). You see it as a summary at your delegation level. There is no second player calendar.

### 4.7 The screen

A week grid with half-day cells, a season strip above it, and a side panel with the inbox and the department layer. Drag a person or a department onto a cell to book; the panel shows the topics and the cost. Everything is data (the card registry of doc 18): meeting types, topics and training sessions are definitions in the era or mod data, so a modder can add a meeting or a drill.

## 5. What this changes in other docs

| Doc | Change |
|---|---|
| 06 section 7 | The crew's true numbers set the log-logistic parameters per team; this doc gives the mapping and the error mix |
| 08 sections 4-6 | Defines the "pit crew cohesion and fatigue" row; adds the check-in and training review items; the calendar is the screen for slots |
| 11 section 3 | `pit` stays the knowledge item (your estimate). Practice stops now also train and tire the crew |
| 14 section 3 | The pit crew chief owns the training plan, with the delegation levels |
| 15 | Rig facility stars, camp cost, extra mechanics for rotation |
| 17 | Pit stop errors and the crew chip on the pit wall |
| 07 workplan | Slice 2 gets the stop model (2.x); slice 5b gets the calendar; the foundations get the data model first (section 8) |

## 6. Interface and information [D]

6.1 The crew card shows the six numbers, the fatigue band, the plan for the next two weeks and the chief's advice in a sentence. 6.2 A warning appears when a session would push the crew past Tired before a race. 6.3 The calendar cost is always shown before you place an item. 6.4 In the race the chip is one line. 6.5 The calendar screen can be used with the mouse or the keyboard; it never shows more than a week at once, plus the season strip.

## 7. Tests we owe [D]

- **Dominant-plan test.** Over a grid of crews (Speed 30 to 90, Fitness 30 to 90, chiefs, rig stars), no single plan wins more than a set share of the time (doc 08 section 13 style). Heavy-then-taper must not win everywhere.
- **Bounds.** Error chance stays in 0.5 to 9 percent per stop and the mean stop in 1.9 to 3.6 s for every legal state.
- **Recovery.** A crew with no sessions returns to Fresh within three weeks; a crew at Exhausted recovers to Tired in about two weeks of Standard.
- **Determinism.** The same seed and the same calendar give the same fatigue and the same stops.
- **Calendar.** No double-booked person, no negative slots, locked items never move, the same state plays the same week.

**Result so far (6 Dec, with the code of section 8).** The tests pass, and the dominant-plan test passes at its limit of 80 percent, but its output is a warning, not a clean bill. Over a grid of 192 crews and five plans, **heavy then taper wins 69 percent and Standard with a recovery day wins 31 percent; Light, plain Standard and plain Heavy never win.** A recovery day costs nothing in this model, so "work hard, then rest" is nearly dominant. Slice 2 must add the costs that make the choice real before the numbers are final: overtime and workload feeding crew morale and turnover (doc 08), an injury chance at Exhausted, a cost for each extra squad, and the rig and camp prices in doc 15. The test stays in and its limit tightens as those arrive.

## 8. What becomes code first (foundations) [D]

The owner allows coding of the foundations after this doc. They are the parts that every later slice needs and that carry no art:

1. A **calendar module** (days, slots, locked events, bookings, requests, availability, recurring items) with tests.
2. A **pit crew module** (state, sessions, daily update, stop draw, error mix) with the bounds and dominant-plan tests.
3. The **data definitions** for meeting types, topics and training sessions as era data, validated by the data checker.
4. A seeded random source and an event log that both modules use.

**Built 6 Dec 2026** (all pure TypeScript in `src/world/`, no rendering, no screens, no race sim; `scripts/check.sh` passes with 134 tests):

| File | What it holds | Tests |
|---|---|---|
| `data/world/pit-crew-and-calendar.json` | 63 design constants (tag D) for the crew model, week templates, meeting types, request and trust rules; checked by the data validator | `scripts/validate-data.ts` |
| `src/world/pitcrew.ts` | Crew state, the stop draw (log-logistic, error mix), sessions, recovery, rotation, planning helpers | 13: the doc's worked example to one decimal, bounds on a grid, recovery, rotation, draw statistics, stream alignment, dominant plan |
| `src/world/calendar.ts` | Slots, week templates, locked events, bookings with availability and location, calls, trust costs, requests and escalation, recurring items, department work blocks, alerts, fast-forward stops | 11: every rule above, plus random sequences that must never double-book a person or use a locked cell |
| `src/world/crewplan.ts` | Plays calendar work blocks into the crew day by day, race-weekend practice, once-per-race "crew tired" alert | 4 |
| `src/world/eventlog.ts` | Append-only log with a checksum, save and load | 3 |
| `src/world/purity.test.ts` | Keeps `src/world` free of clocks, random calls, browser and Node APIs | 6 |

The seeded random source is the existing `src/sim/rng.ts` (named forks, saved state). The thin management prototype (slice 1b) still waits for "go prototype". The calibration of every [D] number in this doc is a task of the slices that use it. One mapping to settle in slice 2: the era data's crew tiers (doc 06 section 7) are stop times **relative to the fastest stop of a race**, while this model's mean is absolute stationary time.

## 9. Batch 16: round 10 decisions (proposed 6 Dec 2026; answered 7 Dec 02:04)

A plain "yes" takes each recommended answer.

| # | Decision | Recommended | Answer |
|---|---|---|---|
| 1 | The crew is a department with six numbers (speed, consistency, fitness, sync, fatigue, rotation depth) and one named chief, not 20 records | Yes | **Yes** |
| 2 | Training sessions: rig practice, fitness block, video review, cross-training, recovery, at Light, Standard or Heavy | Yes | **Yes** |
| 3 | Fatigue shows as a band and a number; speed and consistency stay estimates until practice data sharpens them | Yes | **Yes** |
| 4 | Fatigue raises error chance and spread, and slows the mean only when Exhausted | Yes | **Yes** |
| 5 | Rotation depth 1 to 3 trades fatigue per person for a lower sync ceiling and a cross-training project | Yes | **Yes** |
| 6 | Race-weekend practice stops (Thursday, Friday, Saturday) are calendar items that train, tire and feed the `pit` item | Yes | **Yes** |
| 7 | The pit crew chief can run the plan, with the delegation levels and a trait-driven bias (default: Supervise) | Yes | **Yes** |
| 8 | The calendar has two layers: your slots, and a department layer of work blocks | Yes | **Yes** |
| 9 | Location rule: factory in factory weeks, circuit in race weeks, a call costs a slot and works at half effect | Yes | **Yes** |
| 10 | People can request meetings through the inbox, and ignoring a request lets it escalate | Yes | **Yes** |
| 11 | The calendar belongs to you, the team principal; the technical director has a smaller one for the technical departments | Yes | **Yes** |
| 12 | Foundations first in code: calendar module, pit crew module, data definitions, seeded random and event log, with tests | Yes | **Yes** |

## 10. Sources

- Williams practice volume and weekly pattern: https://www.formula1.com/en/latest/article/gone-in-1-88s-putting-together-the-perfect-f1-pit-stop.3lLKnEoPKdJgACsUn9IltC
- Mercedes stops per week and per weekend, consistency, fitness: https://mercedesamgf1.com/news/insight-chasing-pit-stop-perfection ; https://mercedesamgf1.com/news/box-box-pitstop-explained
- McLaren rotation, fatigue, cross-training, practice cut after long shifts: https://www.mclaren.com/racing/formula-1/2025/rotation-role-selection-and-plenty-of-practice-behind-the-scenes-of-a-well-executed-pit-stop/
- McLaren and Technogym, fitness front-loaded then minimum dose: https://bloomreach-apps.mclaren.com/racing/partners/technogym/how-to-train-like-the-mclaren-formula-1-team
- Sauber fitness camp: https://www.formula1.com/en/latest/article/improved-fitness-behind-sauber-pit-stop-gains.2d7tZkJnW46Awio6Wc2qKy
- Sauber pit-stop stumbles and marginal gains: https://www.autosport.com/f1/news/how-the-pursuit-of-marginal-f1-gains-caused-saubers-pitstop-stumbles/10600729/
- Consistency over speed, diminishing returns: https://www.racefans.net/?p=373474
- Substitute bench, jet lag and illness: https://www.pressreader.com/uk/f1-racing-uk/20200201/281573767693648
- Crew size and roles: https://www.autosport.com/f1/news/analysis-the-secrets-of-a-two-second-f1-pitstop-4466602/4466602/ ; https://www.motorsport.com/f1/news/insiders-guide-why-are-f1-pit-stops-so-fast/6816459
- Haas Thursday practice, scenarios decided in a meeting: https://www.autosport.com/f1/news/f1-uncovered-a-weekend-behind-the-scenes-with-a-team-physio-/10653898/
