# 17 Race weekend: qualifying, the start, neutralisations, stewards, rain, orders, radio and "why am I slow?"

Status: draft v1.2, 5 Dec 2026, **all batches answered; doc 17 has no open questions** (batch 10 answered 13:34: yes to the steward panel, "sure" to the radio voice plan; batch 9 answered 13:29: yes to items 1 to 8; in item 9 the owner asked for **a human steward panel**, now designed in 7.5, and asked whether **radio voices** are possible, answered in 10.5 and put to batch 10). Design round 5. Nothing here is built. It carries out the owner's earlier answers on qualifying, penalties and complex rain (doc 12, batch 1, items 10 to 12), fills in the race-day parts of the pit wall that doc 14 section 6 left to this doc, and replaces the one-line "3b safety car, 3d weather, 3e team orders, radio and diagnostics" in `07-workplan.md` slice 3 with a full design.

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source during this round. The FIA articles came through a summarising tool, so each row needs a second read of the regulation text (`06a` gets the rows) |
| **[V-D]** | From the dissertation already in doc 06 |
| **[K]** | General knowledge, not taken from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values for playtests, not facts |

Three honest limits up front. First, **rain has no public calibration data**: no source gives an F1 water-film model, so every number in section 8 is a design value fitted to behaviours (where tyres cross over, what a wrong tyre costs) and the engineer says so on screen. Second, the **steward** in a real race is a panel of people with judgement; ours is a rule-based function with a controlled amount of noise, so it is consistent by design and will feel more predictable than the real thing. Third, the **radio and team-order** numbers (how often a driver obeys, what it costs) are design values; the sources give stories, not rates.

## 1. What is decided

| Decision | Source |
|---|---|
| The player never drives; on race day the player is the team principal on the pit wall: orders, strategy calls, radio | [owner], doc 01 |
| Qualifying: **18 / 15 / 12 minutes, free tyre choice**, no Q2 start-tyre rule in either era | [owner] batch 1 item 10 and batch 2 item 2 |
| **The engineers write the run plan** and the player sets priorities (practice rule, extended to qualifying here) | [owner] 5 Dec 03:12, doc 09 and doc 11 |
| **Penalties: a simple rule-based steward** | [owner] batch 1 item 11 |
| **Weather: make rain more complex**: water film per track sector, drying, a racing line that dries first, inter and wet tyres with a crossover, aquaplaning risk, spray and visibility, a forecast with uncertainty and radar, red flags and restarts, a wet-weather driver trait | [owner] batch 1 item 12, doc 12 section 4 |
| **Batch 9 (13:29): yes to run plans, steward, licence points, rain, race-day cards, team orders, radio, "why am I slow?"** | [owner] |
| **A human steward panel** (named people, not only a rule): added in 7.5 | [owner] 13:29 |
| Four pit-wall voices on race day (sporting director, trackside engineering director, chief strategist, chief engineer) each give an opinion; the player can overrule | [owner] batch 3 item 11, doc 14 section 6 |
| Four delegation levels (Hands-on, Supervise, Delegate, Autonomous); every engineer message is generated from true sim state (radio truth) | Doc 08 sections 4 and 13 |
| Parc fermé from the first time the car leaves the pit lane in qualifying until the race | Doc 09 section 6, `06a` Art. 34 |
| Engine and gearbox penalties (10 places for the first extra element, 5 for each further, above 15 means the back of the grid) are decided in doc 16; **this doc says how they reach the grid** | Doc 16 section 9 |
| Rookie FP1 is mandatory; the practice programme is doc 11 | [owner] 5 Dec 12:05, doc 11 |
| Safety car, VSC, accident and failure statistics, the ghost-car numbers and the overtake resolver steps already exist as targets | Doc 06 section 7 |
| Race sim v2 exit: the race engineer can name at least six distinct causes of lost pace and each is shown true in the sim | Doc 07 slice 3 |
| **Team orders are allowed in both eras and cost trust** (the compliance and the cost are designed here) | Doc 08 section 9, this doc section 9 |

## 2. What real F1 shows

### 2.1 Qualifying [S, K]
- **Format:** three knockout sessions of 18, 15 and 12 minutes; on a 20-car grid five cars go out after Q1 and five after Q2; 22 cars gives six and six (the 2017 text gives 8 and 8 for 26 cars and 7 and 7 for 24 and says the pattern continues; the smaller numbers are a pattern read, not a quoted rule) [S, `06a` Art. 33.1 and 35.2]. Ten cars always reach Q3.
- **Free tyre choice:** teams choose the compound in qualifying; in the 2017 text one set of the softest nominated race compound must be kept for Q3 [S, `06a` Art. 24.4g-i]. The 2022 rules removed the compound rules in qualifying [S, `06a`, Fansided]. The owner's rule is free tyre choice; the reserved Q3 set stays as an era data flag (default on in era 1, off in era 2).
- **What teams plan [S, K, secondary sources]:** how many runs a car makes in each session and when to leave the garage; one out-lap (sometimes two) to bring the tyres and brakes into their window and to leave a gap to the car ahead; one or two push laps on a set; a second push lap is sometimes faster because the tyre is warm and sometimes slower because it has overheated; the final minutes, when every car goes out at once because the track is still improving, produce traffic and the "who gets a clear lap" problem; the chequered flag lets any car that has crossed the line before time runs out start one more lap.
- **Track evolution:** rubber builds up on the racing line over a weekend. One article gives an average dry improvement of about 2.5 s over a weekend and 3.2% in one corner-heavy sector between FP1 and qualifying [S, old and journalistic, doc 06 section 8]. Within one qualifying hour the improvement is a fraction of that (design value in 4.3).
- **Grid order:** Q1 eliminees fill the back, Q2 eliminees the middle, Q3 the top ten; ties go to whoever set the time first; penalties are applied afterwards in the order they occurred [S, 35.2]. A 107% cut-off for the Q1 time exists, with stewards able to allow a car to start [S, 35.1].
- **Impeding** another driver on a flying lap and **leaving the track to gain time** (track limits) are steward matters (section 7).

### 2.2 The start [S, 2017 Sporting Regulations, Art. 36]
- The pit-lane exit closes 20 minutes before the formation lap (warning at 22). Cars arriving after the 5-minute signal go behind those already waiting; cars that cannot reach the grid under their own power cannot start from it (36.1 and 36.2).
- Signals at 10, 5, 3 and 1 minutes and 15 seconds before the formation lap. Wheels must be fitted by the 3-minute signal. Engines start at the 1-minute signal. Team personnel leave the grid by the 15-second signal (36.3 to 36.5).
- Green lights start the formation lap; the pit-lane speed limit applies until pole position. Practice starts are forbidden on the formation lap, and overtaking is allowed only to restore the starting order (36.6 to 36.8).
- Standing start: five red lights, then 4, 3, 2 and 1 seconds, and the start is at any point after the 1-second light (36.9). A false start is judged by transponder and carries a penalty under 38.3(c) or (d) (36.13).
- An aborted start or an extra formation lap shortens the race by one lap each time, and the race still counts for the championship (36.11 and 36.12). Two people per team on the pit wall at the start (36.10).
- Only rain-related or standing-water variations to the procedure are allowed, with ten minutes' warning for a water-related delay (36.14).

### 2.3 Neutralisations [S, Arts. 39 to 42, V-D]
- **Safety car (39):** the leader must stay within ten car lengths; cars bunch behind it; overtaking is banned until the first safety-car line on return, with listed exceptions; a minimum sector time applies; lapped cars may overtake only after the "LAPPED CARS" message and the safety car returns at the end of the following lap; each safety-car lap counts as a race lap; if it is out on the last lap the cars take the flag without overtaking; breaches carry penalties under 38.3 (39.7 to 39.15).
- **VSC (40):** a minimum sector time; no pit entry except for tyre changes in the summary I read (40.4); overtaking exceptions; ends with green lights 10 to 15 seconds after the message; every VSC lap counts as a race lap (40.4 to 40.8). Pit-lane loss figures in doc 06 section 7 show the free-stop effect.
- **Red flag (41 and 42):** overtaking forbidden; the pit exit is closed; cars return in their previous order and wait in the fast lane; the suspension is added to the two-hour maximum; a list of permitted work (tyre changes among it); at least 10 minutes' warning before the restart, with signals at 10, 5, 3 and 1 minutes and 15 seconds; the restart is behind the safety car, which enters the pits after one lap unless excluded conditions apply (a wet restart may need more); unnecessary overtaking on the restart lap is penalised; if the race cannot resume the result is taken at the end of the penultimate lap (41.1 to 42.8).
- **Classification:** two hours or more under Art. 5.3, and cars under 90% of the winner's laps are not classified (45.1 and 45.2). The race distance is the fewest complete laps over 305 km (260 km at Monaco) with a two-hour limit [S, `06a` Art. 5.3].
- **Statistics (2014 to 2019) [V-D]:** zero safety cars in 45.5% of races, one in 41.3%, two in 9.9%, three or more in 3.3%; 36.4% of safety cars start on lap 1; lengths from two to eight laps; a VSC follows 22.7% of failures. The free-stop gain is large: pit-lane loss at Catalunya falls from 19.0 s normally to 10.0 s under a VSC and 7.9 s under the safety car (Melbourne 17.9, 13.0, 12.6; Monza 20.6, 15.4, 10.2; Suzuka 19.5, 15.1, 13.6).
- **Ghost-car numbers [V-D]:** neutralised lap about 1.4 times a normal lap under a VSC and about 1.6 times behind the safety car; tyre wear and fuel use fall to about 50% and 25% (the authors' own estimates); DRS is off for two laps after a safety car.

### 2.4 Penalties [S, Art. 38]
- A penalty is only given if the driver was wholly or predominantly to blame (38.2). The 2017 list: 38.3(a) a 5-second stop-and-go (or 5 seconds added if not served), (b) a 10-second stop-and-go (or 10 seconds added), (c) a drive-through, (d) a 10-second stop-and-go (a stop of at least 10 seconds); time penalty, reprimand and a grid drop of any number of places at the next event, which are not appealable (e to g); disqualification and suspension from the next event (h and i). A penalty that cannot be served because the car retires becomes a grid penalty at the next event. For a penalty given in the last three laps or after the race, seconds are added to the race time (the summary lists +5, +10, +20 and +30 seconds depending on the penalty).
- **Licence points [K]:** a driver who collects 12 penalty points within 12 months is banned from the next race. The points table is not in the text I read, so the values in section 7 are design values to check.
- Real stewards are inconsistent in the eyes of fans and drivers; for the game the media system (doc 14) turns steward decisions into stories, whether or not they are fair.

### 2.5 Rain [S, K, doc 06 section 8]
- **Tyres [S]:** the intermediate takes over from the slick when the lap time on slicks would be about 110% to 112% of the dry lap; the full wet takes over from the intermediate at about 116% to 118%. A wrong tyre costs 5 to 6 seconds a lap near the crossover and much more further from it (design check in 8.3).
- **Forecasts and radar [S, K]:** teams combine a forecast from a weather service with rain radar and a track-side meteorologist. Short-range forecasts are good for timing within a few minutes and poor for intensity; far-ahead forecasts are poor for both. The tension is the strategist's call: stay out on the dry tyre until the rain arrives, or pit early.
- **Race control:** unsuitable conditions start the race behind the safety car (39.16, 36.14); aquaplaning and visibility stop it with a red flag; the resumption in the wet may need more than one lap behind the safety car (42.5a) [S, Arts. 36, 39, 42].
- **Doc 06 has the first wet model [D]:** `water_depth(s, t)` per track cell, grip as a function of depth with tyre drainage capacity, an aquaplaning speed that falls with depth, drying from temperature, wind and the dry line, and calibration against behaviour.

### 2.6 Team orders [S, K]
- Orders were banned in 2002 to 2010 and the ban was lifted for 2011 [K]; they are allowed in both of our eras [owner, 5 Dec]. The history shows what it costs: a "let your team-mate by" order in 2010 that led to a fine and a public apology; a "hold position" order after the last stops refused by a driver in 2013 (the "Multi 21" case: the driver passed the team-mate anyway); and a team that dropped orders altogether after its owner stepped in (doc 08 section 2: Red Bull's, with the feud going on).
- **Real teams' approaches [S, doc 08 section 2]:** a clean-racing rule (race hard, race clean, do not touch), an explicit hierarchy, a coin toss for equipment, deterrents with sanctions.
- Doc 06 already has a hook: a team-order matrix shifts the overtaking threshold per driver pair by about 0.1 to 1.0 s in the dissertation's examples [V-D].

### 2.7 Radio [S, K]
- In 2016 the FIA restricted the engineer's coaching of the driver; the restriction was relaxed for 2017 and later, so in both of our eras the team radio is **largely unrestricted**: no secrecy, the engineer can talk to the driver on the formation lap, and the broadcast and rival teams can hear selected messages after the fact [K, from this round's searches; to verify in the second read].
- Frontier's F1 Manager built its radio lines from about 70,000 lines of real team radio, and players complained that messages did not match the race (the engineer said intermediates were finished while the mediums were fine) [S, doc 08 section 3]. This is the failure we design against (section 10, radio truth).

### 2.8 Strategy tools [S, V]
- Race strategy is searched with Monte Carlo simulation over pit stop timing, tyre choice, safety-car chance and rival behaviour; the output is a distribution of finishing positions, not a single plan (doc 06 section 7; doc 08 line 203 on strategist skill). We use the same shape, with the strategist's skill as noise and anticipation of safety cars.

## 3. The race weekend as a flow

The weekend follows the doc 13 calendar; the race weekend is one block of play inside a race week. Here is who decides what, and where the player's attention goes.

| Stage | What happens | Who writes it | Player's part | Delegable |
|---|---|---|---|---|
| FP1, FP2, FP3 | The practice programme (doc 11) | Trackside engineering director | Priorities, the rookie slot, a veto at Supervise | Yes |
| Setup freeze | Parc fermé at the first qualifying exit (doc 09) | Race engineers | The qualifying-versus-race compromise | Yes |
| **Qualifying** | Run plans for each car in Q1, Q2, Q3 (section 4) | Race engineers and the chief strategist | The qualifying policy card and live changes | Yes |
| After qualifying | Grid builder applies penalties; tyre-set status; sets for the race | Sporting director | Race-start tyre choice | Yes |
| **Race start** | Formation lap and standing start (section 5) | Race engineers | Pit-lane start decision, launch mode check | Yes |
| **The race** | Strategy, neutralisations, rain, orders, radio (sections 6 to 10) | Chief strategist, pit-wall voices | **Decision cards** with deadlines (section 12) | Yes |
| Post-race | Steward decisions, debrief, media (docs 14 and 08) | Sporting director, comms | Press moments, driver talk | Yes |

The game's real-time speed controls (1, 2, 4, 8 times) and pause are as in the earlier docs. A hands-on player gets an automatic pause on each decision card; a delegating player gets a summary at the end.

## 4. Qualifying

### 4.1 Rules as data
`quali.sessionMin` (18, 15, 12), `quali.eliminated` by field size (5 and 5 for 20 cars, 6 and 6 for 22), `quali.q3SetReserved` (era 1 on, era 2 off), `quali.cutoff107` (on in both eras unless a save changes it), `quali.freeTyreChoice` (on), `quali.tyreSetsPerCar` (3 sets planned inside the 13 dry sets, doc 11 section 3), `quali.lateStartRule` (a car that crosses the line before time may start a final lap).

### 4.2 The run plan [D]
A **plan** per car per session is a list of **runs**. A run is: leave the garage at time t_go, an out-lap (and a preparation lap if needed), one or two push laps, an in-lap, and the tyre set, fuel (low and fixed by the plan), engine and energy mode, and a tow partner if there is one. The engineers write it; the player sets the **qualifying policy**:

| Policy | Options | Default |
|---|---|---|
| Risk appetite | **Safe** (leave early, keep a margin to the cut), **Balanced**, **Aggressive** (leave late for a better track, accept traffic) | Balanced |
| Tyre use | **Save a set for Q3** or **use freely** | Save (era 1), free (era 2) |
| Second push lap | **Always**, **by tyre state**, **never** | By tyre state |
| Team-mates | **Tow when it helps**, **independent** | Tow when it helps |
| Q1 aim | **One run** (a safe time then wait), **two runs** | Engineer's choice from the evolution estimate |

The race engineer writes the plan from the practice knowledge board (the `evolution` and `setup_quali` rows, doc 11 section 3): how fast the track gets, how many laps the tyre lasts, how long the out-lap takes. A weak plan is a plan with larger noise (an engineer who is poor at reading evolution picks bad go times).

### 4.3 The qualifying lap model [D]
One flying lap is the lap-sim lap (doc 06) at the car's setup, plus these terms. Each is a number the sim computes and the engineer can explain:

| Term | What it is | Typical size |
|---|---|---|
| Tyre preparation | The tyre arrives at the start of the push lap at some temperature; too cold loses grip, too hot overheats; the prep lap and the out-lap pace set it | 0 to 0.6 s cold, 0 to 0.3 s hot |
| Tyre phase | Fresh tyres are not at their best on the first push lap for some compounds; the second push lap can be quicker or slower | -0.15 to +0.30 s between laps 1 and 2 |
| Track evolution | The rubber grid raises grip through the hour (doc 06 section 8) | About 0.8 to 1.2 s from the start of Q1 to the end of Q3 at a typical circuit |
| Traffic | A slower car on the racing line ahead; time lost depends on the gap and who is on a push lap | 0 to 1.0 s |
| Fuel | Quali fuel is low and fixed by the plan; mass costs about 0.03 s a lap per kilogram [K, to check in the Lap Lab] | By plan |
| Energy and mode | Qualifying engine and energy mode (doc 16: allowed in era 1 and era 2) | Part of the lap sim |
| Driver error | A lock-up or run wide on a push lap | 2% of push laps; 0.1 to 0.4 s; 0.3% of push laps end in a crash and a red flag [D] |
| Weather | Water film on the line (section 8) | By section 8 |

**Traffic in qualifying.** The sim runs all cars together in the same continuous model as the race, with a time-based release from the pits; the plan chooses go times, the timing of other cars decides the traffic. A car on a push lap behind a slower car on its out-lap loses time and may be **impeded** (section 7). The **bubble** (the cars near the cut-off) and the final-minutes rush are not scripted; they come from the plans.

**Evolution is the reason to wait.** If everyone leaves at once at the start, the first runs are slower than the last; so every plan has a go time chosen against the evolution estimate and the risk of a red flag. Rain or a red flag can leave a car in the garage with no time (a real dilemma the engineers weigh).

### 4.4 Live decisions and cards [D]
During qualifying a **qualifying card** can appear for each car: "a red flag with 4:20 left in Q2; you are P11 on the bubble, the track is improving; options: leave now on used softs, wait for the restart, or save the set for Q3". Each option shows the expected grid place with a band. The strategist writes a recommendation. At Supervise the plan runs unless you act; at Hands-on you are asked.

### 4.5 Red flags and rain in qualifying
- A red flag stops the session clock in the sim as in the real rules (the session is extended by the suspension, but the plan is replanned). Cars wait in the pit lane. The plan engine replans within the policy; the engineer reports the new plan.
- A wet or drying qualifying is the same run plan with weather terms: the engineer's call is **which tyre**, **when to go**, and **whether to wait for the track to dry** (the track gets faster until the rain returns). Q1 may be wet while Q3 is dry; the free choice of tyres matters most here.

### 4.6 After qualifying
- The **grid builder** (Art. 35.2): Q3 order at the top, Q2 eliminees by their time, Q1 eliminees by their time; then **penalties in the order they occurred**: first the power-unit and gearbox penalties from doc 16 section 9 (they add up at one event; more than 15 places gives the back of the grid; cars that miss the cut-off are checked for the 107% rule); then steward grid drops.
- A **pit-lane start** (a car that cannot be released, a late repair, or a team that chooses to) is allowed and the setup may be changed from the parc fermé state, as in the real rules [K, to verify in the second read of Art. 34]; the car gives up its grid place.
- **Tyre sets for the race:** each driver has the sets left from the 13 allocated dry sets (doc 11); the strategist writes the race plan options and the player picks the start tyre (free choice in both eras).

### 4.7 Why qualifying is not a minigame
The player never sets a lap by hand. The decisions are: the policy, the live cards, who goes first, whether to give a team-mate a tow, and whether to gamble on the weather. The skill is in reading the information (evolution, traffic, the cut-off) and trusting or overruling the engineers.

## 5. The start and the formation lap [S, D]

- **Procedure as data** (Art. 36): the signals and their times, the closing of the pit exit, the two-person pit wall limit, the aborted-start rule (one lap shorter each time). The sim runs the whole sequence on the clock, so late cars and mechanical problems appear as events.
- **The grid slot has a grip value** from the rubber grid: the racing-line side is rubbered and the other side is dirtier, so pole can be on the weaker side at some circuits; `grid.slotGrip` per circuit.
- **Launch model [D]:** reaction time from the driver's start trait (a hidden skill with a spread of about 0.04 s), clutch bite and wheelspin from the launch map (doc 09) and the slot grip, then the car accelerates under traction and energy limits. The first corner is resolved by the same overtake resolver as the race, with a higher contact chance for cars side by side.
- **False start [D]:** a draw per driver of about 0.2% per start, a little higher under pressure; the penalty is the real one (a 10-second stop-and-go, 38.3(d)) [S, 36.13].
- **Formation lap:** tyre temperatures and brake temperatures change; the driver weaves; a retirement on the formation lap starts from the pit lane or not at all.
- **Target:** about one race in five has a **safety car on lap 1** (36.4% of safety cars start on lap 1, and a race averages about 0.7 safety cars [V-D]), mainly from first-corner contact.
- **Pit-lane start decisions:** a team can choose to start from the pit lane to change setup or fix a problem, giving up grid place for a changed car (doc 09). The strategist weighs it against a wet forecast.

## 6. Neutralisations: safety car, VSC and red flag

### 6.1 Triggers come from causes [D]
Doc 06 says the live sim should produce safety cars from causes (accidents, failures, debris) with the statistics as a calibration target. The **race director** is an automatic rule-based role, not a person on the pit wall; it classifies each incident and picks the response:

| Incident class | Source in the sim | Response |
|---|---|---|
| Car stopped in a safe place, marshals can recover it | A failure or minor spin off the line | Local yellow flags only |
| Debris on the line | A collision or a failure | A local yellow, and a VSC if it stays on the racing line for more than a lap |
| Car stopped near the racing line or in a dangerous place | A failure or a crash | **VSC** (1 to 4 laps) |
| Crash with barrier damage, a car needing a crane | A crash (accident chance per driver per race 4.5% to 7.2% [V-D]) | **Safety car** (2 to 8 laps by the table in 2.3) |
| A very heavy crash, a blocked track, too many incidents in the wet | A crash or rain | **Red flag** |
| Unsuitable conditions at the start, or a cluster of aquaplaning incidents | Rain (section 8) | Start behind the safety car; or a red flag |

The **calibration targets** are the doc 06 numbers: 45.5% of races with no safety car, 41.3% with one, 9.9% with two, 3.3% with three or more; 36.4% of safety cars on lap 1; 22.7% of failures followed by a VSC; the length table. A soak test of 200 races checks them (doc 07 slice 3 exit).

### 6.2 Safety car and VSC behaviour [D, S]
- **Safety car:** the field bunches behind it within ten car lengths of each other; the leader controls the pace; lapped cars unlap after the message and the safety car comes in at the end of the following lap (39.10 to 39.13); each safety-car lap counts as a race lap; if it is out on the last lap the cars take the flag without overtaking (39.15). **DRS is off for two laps after the restart** [V-D].
- **The pit lane under a safety car:** a car pitting loses much less time than normal (the table in 2.3). The pit lane is closed until the field has formed up behind the safety car, a rule that came after the 2008 Singapore race [K, to verify, data flag `sc.pitClosedUntilBunched`, default on in both eras].
- **VSC:** a minimum sector time, no overtaking, a lower delta (a lap about 1.4 times normal), green lights 10 to 15 seconds after the "ending" message (40.7). No pit entry except for tyre changes in the summary I read (40.4) is kept as the data flag `vsc.pitEntryTyresOnly`.
- **Physics under neutralisation:** wear and fuel use fall to about 50% under a VSC and 25% behind the safety car (the authors' estimates [V-D]), tyres and brakes cool, rubber is not laid down (doc 06 section 8), and engines can overheat in the queue (a race-day hazard that the engineer warns about).
- **Penalties for breaking the rules** (minimum sector time, overtaking) go to the steward (section 7).

### 6.3 Red flags [S, D]
- All cars return to the pit lane and queue in the fast lane in their previous order (41.2 and 41.3); overtaking is forbidden; **tyre changes and listed repairs are allowed** and the sim lets the teams make a free stop, which is the strategic effect of a red flag; the suspension time is added to the race time limit (41.4); the restart is announced at least 10 minutes ahead with the real signals (42.1 to 42.5); the restart is behind the safety car for one lap or more in the wet.
- The **fuel** rule is not read; in both eras refuelling is not allowed during the race [K] and the sim treats the fuel load as fixed through a red flag.
- **Result if it cannot resume:** the result at the end of the penultimate lap (42.8). A short race scores fewer points [K, to read]: `race.pointsIfShort` (data).
- **Time limits:** `race.maxTotalTimeMin` (era 1 240, era 2 180 [K, to verify]).

### 6.4 Strategy effects [D]
- **The free stop:** the gain from pitting under a safety car or VSC is the normal pit loss minus the neutralised pit loss (about 11 s at Catalunya under the safety car, about 9 s under a VSC; the circuit data stores the numbers). The strategist's card shows both the gain and the risk (stuck in the queue, tyres that are not suited to a long second stint, the leader who stays out and gains track position).
- **The safety-car decision card:** options **both stay out**, **pit car A**, **pit car B**, **double stack** (two cars in one lap, costing the second a queue delay), or **split strategies**. Each option shows the expected finishing position with P10 and P90 from the strategy Monte Carlo (section 12.4).
- **The lapped-car rule** and the restart (the leader's pace control, brake testing risk) are in the sim, so a restart can produce contact and a new incident.
- **The AI uses the same cards** with its own strategist skill and noise.

## 7. Stewards and penalties

### 7.1 The rule-based steward [owner, D]
Every incident gets a **blame fraction** from the overtake resolver and the lap sim: who had the line, the overlap at the apex, the braking point, whether the cars were side by side, and whether the car that was hit had somewhere to go. The steward is a function of the blame fraction, the severity (damage, time lost by the victim, a retirement) and the incident class, to give a **reference ruling**. The panel of named stewards (7.5) then judges each incident with its own strictness and noise around that ruling; the average noise of a panel matches `steward.consistency` (default 0.9: the same incident gets the same penalty about nine times in ten). A decision uses the race's own random stream, so a fixed seed gives the same decisions with or without a driver talk.

| Incident | Test | Penalty (default) | Source |
|---|---|---|---|
| Causing a collision, minor | Blame above 0.6, victim loses under 10 s and does not retire | **5 s** time penalty | [S] 38.2, 38.3(a); values [D] |
| Causing a collision, race-changing | Blame above 0.6, victim retires or loses 10 s or more | **10 s** time penalty, and 2 licence points | [S] 38.3(b); [D] |
| Forcing a car off, a move under braking, unsafe defending | Blame above 0.6, a second move or a move after the braking point | **5 s** | [D] |
| Leaving the track and gaining a lasting advantage (track limits) | The car ends up ahead having gone off and did not give the place back | Warnings first, then **5 s** on the fourth breach in one race | [D] |
| Speeding in the pit lane | Over the limit | **5 s** | [K, D] |
| Unsafe release | A car released into another | **10 s** and a team fine | [D] |
| **False start** | Transponder before the lights go out | **10 s stop-and-go** | [S] 36.13, 38.3(d) |
| **Safety-car or VSC infringement** (below the minimum sector time, unauthorised overtaking, ignoring the message) | Telemetry | **Drive-through** | [S] 39.7, 40.5 to 40.6, 38.3(c) |
| **Unnecessary overtaking at a red-flag restart** | Position data | **Drive-through or 10 s stop-and-go** | [S] 42.7 |
| **Wheels not fitted by the 3-minute signal** or unauthorised work on the grid | Pit-lane data | **10 s stop-and-go** | [S] 36.4, 42.3, 38.3(d) |
| Impeding in qualifying | A push lap blocked by a slow car that was not off the racing line | **3-place grid drop** at the next session | [K, D] |
| Causing a red flag | A driver at fault | **Grid drop** at the next event | [S] 38.3(e to g), [D] |
| Dangerous driving, repeat offences | Points above the limit | Disqualification or a race ban | [S] 38.3(h to i), [K] |

The values are **era data** (`steward.table`), so the table can be tuned or replaced with another series' penalties.

### 7.2 How a penalty works [S, D]
- **Timing:** an incident is **noted** and then **under investigation** (a message appears); the decision comes within a few laps (an investigation lag by incident). A stop-and-go or drive-through must be served within three laps (the next normal stop is allowed for a 5-s stop-and-go if no work is done: the sim handles this as the real rule: the car stops for the penalty time with no work) or it becomes seconds added to the race time. A time penalty that cannot be served because the car retires becomes a grid drop next event.
- **Late penalties:** given in the last three laps or after the race, seconds are added: values 5, 10, 20 and 30 seconds by the penalty (a drive-through becomes +20 s and a 10 s stop-and-go +30 s by default; the mapping is to be confirmed on the second read).
- **Warnings and reprimands:** each driver has a count; three reprimands in a season lead to a grid drop (era data) [K].
- **Grid penalties** are applied at the grid builder (4.6).
- **Not modelled in version 1:** appeals and the right of review, protests by rivals, fines as a money system beyond a small team fine (doc 15), and forensic video review.

### 7.3 Licence points and a ban [K, D]
Every steward penalty above adds licence points to the driver (a time penalty 1 or 2 points, a drive-through 2, a grid drop 2, a collision 2 as in the table). Points expire 12 months after they were given. **Twelve points in a rolling 12 months is a race ban** (era data `steward.banPoints`, `steward.banMonths`). The driver screen shows the count and the oldest expiry date. The AI drivers' points are tracked the same way and appear in the news. (The points table is the weakest row here: I did not read it, so it is a design table until the second read.)

### 7.4 The player's say [D]
- **The sporting director** is the team's diplomat to the stewards (doc 08 section 2). When an incident is under investigation the sporting director can **submit evidence** (one card per incident, at most once per weekend that costs a little goodwill with the race director): the odds of a reduced penalty rise a little with the director's skill and the weight of the evidence (the blame fraction is closer to the middle than the first reading). It never overturns a clear case.
- **Serving a penalty:** the strategist proposes the lap to serve it (usually at the planned stop, or at a safety car). The player can decide otherwise.
- **After the race:** the penalty feeds the driver's morale and the media story (doc 14 section 7), and the 'unfair penalty' story is a seed for a press moment.

### 7.5 The steward panel [owner, 13:29, D]
The owner asked for a human steward panel. The rule table stays as the **reference ruling**; the panel is made of people who each lean a little differently.

- **Who:** a pool of **16 named stewards** in the fixed starting cast (doc 13 section 3.5): 5 chairs, 7 members and 4 driver stewards (former drivers). Each is a fictional person with a fictional nationality, and they retire and are replaced slowly by the world sim (about one every two seasons). They are not team staff and belong to the Federation.
- **A panel per race:** the Federation appoints four stewards for each race weekend by a seeded rotation: one **chair**, two **members** and one **driver steward** [K, 2017 panel size to verify]. The panel is shown on the weekend screen at the start of the weekend.
- **Traits (hidden, 0 to 100):** **strictness** (shifts the blame threshold, so a strict steward penalises borderline cases a lenient one lets go), **harshness** (shifts the penalty one step up or down: 5 s against 10 s), **consistency** (the size of their personal noise), **speed** (how many laps an investigation takes), and **openness** to the sporting director's evidence. A driver steward has a higher tolerance for racing incidents. **No trait refers to a team, a driver or a sponsor**: stewards are not biased towards anybody (test 20).
- **How a decision is made:** each of the four forms a personal verdict from the reference ruling (blame fraction, severity, class) shifted by their traits and noise. The panel penalises if at least three of four agree, or two of four including the chair; the penalty is the median step of those who voted to penalise. A clear case (blame above 0.85 or below 0.3) comes out the same under every panel; **only the borderline cases (blame about 0.45 to 0.75) depend on who is on the panel**, by up to one step (5 s) or a no-penalty against a 5 s.
- **What the player knows:** the panel's names, their record at this series (penalties per race, how often they penalised racing incidents) and a **reputation in words** (strict, lenient, quick, slow, listens) that the sporting director estimates from experience with a band. The player never sees the true traits. A sporting director who has seen a steward often reads them better.
- **The evidence card (7.4)** weighs the panel's openness: a driver steward answers best to a "racing incident" case, a strict chair to a clear video-style case. It still never overturns a clear case.
- **Stories:** the media system (doc 14) writes stories about decisions that look inconsistent and about a named steward ("the stewards have given three penalties in two races"). Stories change morale and sponsor mood, not the decisions.
- **Same seed, same panel, same decisions:** the panel for a race and its personal noise come from the race's own random stream.

## 8. Complex rain

This is the owner's "make rain more complex". It is a layered model so each layer can be tested and, if the plan shrinks, simplified (the cut order is in section 15).

### 8.1 Weather state [D]
- **A climate per circuit** in the track file: the share of race weekends with rain at any time, the usual intensity, typical air and track temperatures, wind. Target (design value): about **one race in six has rain at some point and about one in twelve is mostly wet**, to be tuned against what feels right because there is no public calibration data.
- **A weekend scenario** is drawn from the save seed at the start of the weekend: for each session a sequence of **rain cells** (start, end, intensity from drizzle to heavy, speed and direction across the circuit), air and track temperature, wind, humidity and cloud. The same seed gives the same weather.
- **Cells move.** A cell crosses the circuit from the wind direction, so the first sector can be wet while the last is dry. The radar shows the cells; the sim uses sectors of about 100 to 300 m.
- **Intensity classes** (the real ones, in millimetres an hour): drizzle up to 0.5, light 0.5 to 2.5, moderate 2.5 to 7.6, heavy above 7.6 [K].

### 8.2 The water film [D]
For each track sector and two lateral bands (the **racing line** and **off-line**):

dh/dt = rain rate × (1 − sheltering) − drainage(h, camber, surface) − evaporation(temperature, wind, sun) − car displacement

where car displacement is the water pushed off and heated away by cars (the racing line dries first) and the surface has a **drainage constant** per circuit (a bumpy low-camber street circuit holds puddles; a high-camber airfield circuit does not). Defaults [D]: steady depth on the line about 0.15 mm in light rain, 0.5 mm in moderate and 1.5 to 3 mm in heavy rain; drying at about 0.4 mm an hour on the line and about 0.2 mm off it at 25 °C track temperature in sun with wind (halved when cool and cloudy). **Low spots** hold standing water (a per-sector multiplier in the track file) and can cause aquaplaning there while the rest of the track is damp.
- **Track evolution** (doc 06 section 8): rain washes rubber away (the rubber grid is reduced); the track is "green" again after rain.
- **Temperature:** a wet track cools the tyres; a drying track is hot; inters overheat on a drying line.

### 8.3 Grip and lap time against water depth [D, S]
The lap-time effect of water is the multiplier on the dry lap time (the dry slick on a dry line is 1.00), per tyre and effective depth h on the racing line:

| Tyre | Form (h in mm) | At 0 | At 0.25 | At 1 | At 1.8 | At 4 |
|---|---|---|---|---|---|---|
| Slick | 1 + 0.60 × h / (h + 1.11) | 1.000 | 1.110 | 1.284 | 1.371 | 1.470 |
| Intermediate | 1.062 + 0.1353 × h / (h + 0.4545) | 1.062 | 1.110 | 1.155 | 1.170 | 1.183 |
| Full wet | 1.145 + 0.06 × h / (h + 2.5) | 1.145 | 1.150 | 1.162 | 1.170 | 1.182 |

The **fit is to behaviour**, as doc 06 asked: the slick and the intermediate cross at **0.25 mm at 111%** of the dry lap, the intermediate and the full wet at **1.8 mm at 117%**; an intermediate on a dry track costs **5.6 s** on a 90-second lap (the "5 to 6 seconds" of the sources); at 0.4 mm of water a slick is 3 s a lap slower than an intermediate, and the gap widens quickly. The curves then have two more effects:
- **Aquaplaning:** each tyre has a **drainage capacity** (slick 0.25 mm, intermediate 2.0 mm, full wet 5.0 mm). Above the capacity the multiplier rises by a further 0.012 for each mm and the **aquaplaning speed** (below which the tyre holds) falls with depth, so fast corners and straights become the risk. Each corner has a chance of a spin or a snap proportional to speed over the aquaplaning speed, the driver's wet skill and consistency.
- **Warm-up and wear:** an intermediate or wet tyre on a drying track overheats and wears 3 to 4 times faster; slicks in the damp do not warm up. The tyre model of doc 06 supplies the temperature window for each wet tyre.

The Lap Lab gets a **wet curve screen** where the curves can be checked and edited, and the crossover test (section 14) fails if a change moves a crossover outside 110% to 112% or 116% to 118%.

### 8.4 Driver, spray and visibility [D]
- **Wet-weather trait** (hidden, 0 to 100): reduces the wet lap-time multiplier excess by up to about 1.5% of the lap at the top, cuts aquaplaning risk and error chance, and sharpens the feel for the crossover (a good wet driver will tell the engineer "inters" before the data does). It develops with wet running (doc 13a), so a wet race can reveal a talent.
- **Spray:** a car following another loses visibility, a downforce-like penalty to lap time (0.3 to 0.9 s a lap within 1.5 s of the car ahead, scaled by depth) and a higher error chance. It is separate from dirty-air aero loss (doc 06 section 4), so both appear in "why am I slow?".
- **Overtaking in the wet:** the dry line is the best line, so passing off-line is slower; the resolver adds an off-line wetness term. **DRS** is disabled by the race director until the track is dry enough (a data flag `rain.drsEnableDepth`) [K].
- **Visibility** can stop a session (a red flag) if the spray and the depth are both high; a visibility score per sector feeds the race director's rule.

### 8.5 The forecast and the strategist's call [D, S, K]
- **Truth and belief:** the sim has the true weather; the team sees a **forecast** and a **radar**. The forecast gives, for 10, 30 and 60 minutes ahead, the chance of rain, the intensity band and the timing window. Its error grows with the horizon: for 10 minutes the timing is right to about ±2 minutes and the intensity to within one class about 80% of the time; for 30 minutes about ±8 minutes and about 60%; for 60 minutes about ±15 minutes and about 40% [D]. A better **meteorologist** (a department head under the trackside engineering director, doc 14) and a better **chief strategist** shrink the errors; a weak one leaves a larger error and a bias towards "it will stay dry" or "it will rain".
- **Radar:** cells on a map, with the strategist's estimate of arrival time at the pit entry and at each sector. The estimate is the strategist's belief, with a band; the player sees both.
- **The call:** the strategist writes "stay out" or "box for intermediates" with a confidence and the expected cost of being wrong in each direction (a lap on the wrong tyre against a lap in the pit lane). The four voices (section 12) may disagree; the weather call is often where the sporting director and the strategist differ.
- **Rival information:** you see rivals' tyres, laps and pit stops on the timing tower, and the radar is the same for everyone with each team's own forecast skill.

### 8.6 Sessions in the rain
- **Practice:** wet sessions cut the planned yields by the doc 11 invalidation multipliers; wet running teaches the `evolution` and wet-tyre rows; a team can choose to save the tyre sets (the intermediate and wet allocation, 4 and 3 sets [S, `06a` Art. 24.2]).
- **Qualifying:** section 4.5.
- **Race start:** the race director starts the race **behind the safety car** if the depth on the line is above a threshold or the visibility is low (36.14 and 39.16), and releases it when a lap at pace is safe. The pit lane opens when the field has bunched, as for any safety car period (6.2), so teams can change tyres before the release.
- **Red flag in the rain:** aquaplaning incidents or visibility; the restart is behind the safety car and may take more than one lap (42.5a); the red flag allows a free tyre change.
- **A track drying:** the line dries first; the crossover moves tyre by tyre; the player sees each sector's depth on the track map.

### 8.7 A short example [D]
A wet race: the strategist sees a cell 14 minutes out and an intensity band of light to moderate. Card: **Rain in about 14 minutes (band 8 to 20), moderate**; options: "stay out two more laps then box", "box this lap", "stay out until it arrives". The chief engineer says the slicks are at the end of their life anyway; the sporting director says the cell may veer. The player picks "box in two laps"; the model draws the true arrival at 11 minutes, so the car pits a lap late and loses 4 seconds. The post-race debrief shows the forecast at that moment and the true arrival, and the strategist's track record updates.

### 8.8 Calibration and honesty
There is no public F1 wet-lap data in the sources I read, so the numbers in 8.1 to 8.5 are design values. What is calibrated is **behaviour**: the two crossovers, the 5 to 6 second wrong-tyre cost, the order in which things happen, and the fraction of races with rain. The engineer says on the wet-tyre card that these are "model values". The tests in section 14 check the behaviour, not the numbers.

## 9. Team orders

### 9.1 What you can order [D]
Orders go through the race engineer on the radio and appear on the driver's panel. A set of **order cards**:

| Order | Meaning | Typical use |
|---|---|---|
| **Hold position** | Do not pass the car ahead (your team-mate) | Protect a one-two, save tyres |
| **Let [car] by** | Swap places now or at a named zone | The team-mate is faster, on a different strategy or in a title fight |
| **Hold until the pit stops** | Keep order until the stops, then race | The Multi 21 case |
| **Do not fight** | Stay out of a battle with a team-mate, race clean | Avoid contact |
| **Free to race** | Remove an earlier order | After a problem is solved |
| **Save [tyres, energy, engine]** | Manage a resource for strategic reasons | Not a position order, but it can be refused |

Orders can be given at any time; the engineer states the **reason** the driver will hear ("team-mate on a different strategy"). The player can also let the engineer give no reason.

### 9.2 Does the driver comply? [D]
The probability the driver complies starts from the driver's **team orientation** and **ego and status need** traits (doc 08 section 9), then adds modifiers:

| Modifier | Direction | Size |
|---|---|---|
| Driver's status (number one, equal, number two) | A number two accepts more, a number one gives way less | about ±0.15 |
| Promise made (equal treatment, a clean-racing rule) | An order against a promise lowers compliance and doubles the trust cost | -0.20 |
| The reason is legitimate (faster car behind, strategy, damage) | Raises compliance | +0.10 to +0.20 |
| Race stakes (a title fight, the driver's last chance) | Lowers compliance for the one who must give way | -0.10 to -0.25 |
| Driver confidence, form | Low confidence raises compliance, high form lowers it | ±0.10 |
| Relationship with the race engineer and with you (trust) | Higher raises compliance | up to +0.15 |
| Past refusals this season | A driver who refused before is more likely to again | -0.10 |

The result is clamped to 0.15 to 0.98. A refusal has levels: **comply at once**, **comply late** (a few laps after, with a complaint on the radio), **refuse** (the driver ignores the order and the media hears of it). The Multi 21 case is a refusal at the high-stakes end.

### 9.3 What it costs and what it gains [D]
- **Trust cost:** every order costs the driver's trust in you a small amount (more if it goes against a promise or the driver is a number one asked to give way); a refusal costs both sides; a driver who keeps giving way becomes resentful (a confidence and morale effect with a decay). The values are bounded in the data file (doc 08 section 13 bounded-effect test).
- **Media:** orders against the fairness policy create stories (doc 14 section 7); a swap in a title fight is a bigger story than a hold in fifth place.
- **Gains:** the order moves the threshold of the overtake resolver for that pair (doc 06 section 7); a "let by" gives the pass at a named zone and costs both cars 0.3 to 1.0 s of lap time in the sim; a "hold" removes the fight and its mutual lap-time loss. Team points can rise; a championship can be won.
- **The fairness policy** (doc 08 section 9) sets the starting point: a **clean-racing rule** needs few orders and orders cost more; an **explicit hierarchy** makes orders cheap for the number two; **equal treatment** with a promise makes every order expensive.
- **AI teams** use the same compliance model and the same cards. An AI principal gives orders when a driver is in a title fight or when its strategy needs them, according to its personality profile (doc 08 section 11); AI drivers can refuse too.

## 10. Radio

### 10.1 What radio is [D]
Radio is the channel between the pit wall and the driver. It has **three directions**: the **engineer to the driver** (information and instructions), the **driver to the engineer** (feedback and complaints), and the **player to the driver** through the engineer. The rules are as in 2.7: unrestricted in both eras. At launch the radio is **text with radio sound effects**; spoken voices are an option (10.5).

### 10.2 The message catalogue [D]
About **60 message types** in eight families. Each is a template filled from the true sim state plus the engineer's belief; there is no free text invented by a language model.

| Family | Examples |
|---|---|
| Tyres and pit | "Box this lap", "Stay out, stay out", "Tyres are going off, about 0.4 s a lap", "Graining on the fronts" |
| Energy and engine | "Deploy mode three", "Harvest this lap", "Turn the engine down, it is hot", "Lift and coast from turn 9" |
| Gaps and traffic | "Gap to the car ahead 1.8", "Blue flag", "He pits this lap" |
| Race control | "Safety car, safety car", "Virtual safety car", "Five-second penalty for car 7", "Track limits warning" |
| Weather and track | "Rain in about 10 minutes", "The line is drying", "Puddles in turn 3" |
| Car and damage | "Front wing damage, minus about 0.3 s", "Brake temperatures rising" |
| Orders | Section 9 |
| Driver and morale | Calm, encourage, question the driver, "How is the car?", driver complaints |

### 10.3 The radio truth rule [owner, doc 08 section 13]
**Every engineer message is generated from true sim state, with the engineer's own estimate and its stated band, and a test checks that it matches.** A message states a value with its error band ("about 0.4 s, plus or minus 0.15"), or says it is not sure ("I think", "we are not sure"), and the stated band must contain the truth at the stated rate (the same information test as doc 10's wear estimate). An engineer is wrong sometimes, never lying; a poor engineer has wider bands and says "I think" more often. This is the failure that players noticed in other games (section 2.7).

### 10.4 How much to say [D]
- **Priority queue:** safety and race control first, then pit calls, then orders, then information, then talk. A message budget per lap per driver (about 3 at a quiet circuit, fewer in high-workload laps) prevents spam; a driver's **radio preference** trait (talkative or minimal) sets the budget; a driver told too much loses focus (a small confidence and error effect, bounded).
- **Delivery:** messages are sent on straights, not in corners, and a message sent in a high-workload moment costs a little.
- **The player's controls:** a **radio panel** with the catalogue; at Hands-on you choose what is sent, at Supervise you see the queue and can veto in a short window, at Delegate you see only the digest, at Autonomous the engineer talks as policy says.
- **Driver radio:** feedback during the race, "the rear is going", "I am losing the front" (doc 09's feedback loop), complaints about an order, and moods. Rarely a driver's angry message becomes a media item (doc 14).
- **Radio log:** a filterable log of the whole race, kept in the save and used by the post-race debrief.
- **Rival radio:** a few messages per race are "broadcast", so that you can read the other teams' plans in the media; they carry no hidden information beyond what the sim says they would reveal.

### 10.5 Radio voices [owner asked, 13:29]
The owner asked whether radio voices are possible. Yes, in several ways, and the design does not depend on which. Every line is already a template filled from true sim state (10.3), so any of the options below speaks exactly the text the log shows. A small `RadioVoice` interface with a silent default keeps the choice open; each named engineer and driver gets a **voice id** in the cast (a pitch and rate for system voices, a preset for a bundled model).

| Option | What it is | Strengths | Limits | Placement |
|---|---|---|---|---|
| **A. Text with radio sound effects** | Squelch on and off, a short blip per message, crackle that rises in heavy rain | No licence, no assets beyond a few sounds, identical everywhere | No speech | **Version 1** |
| **B. Optional read-aloud with the system voice** | The browser's speech synthesis, or a native text-to-speech plugin in the desktop build; the engineer and driver differ by pitch and rate | No assets, no download, no licence, works offline | Quality and the list of voices differ by machine and operating system; on some Linux setups there may be no voices at all; off by default [S] | **Version 1, off by default** |
| **C. Bundled offline neural voices** | A small open model with a fixed set of preset voices, run on the player's machine | The same voices everywhere, more natural, no network | The licence of each voice must be checked (our rule is permissive licences only), an added download and load time, and I cannot test quality here; some popular engines moved to a GPL licence or have voices with restrictions [S] | **Post-launch candidate**, after a listening test and a licence check |
| **D. Recorded voice actors** | Recorded lines for each role | Best quality | A large number of lines (about 60 templates with many number variants), recording and licence cost (doc 15) | Not planned |

**Real team-radio recordings are never used** (copyright, and not our world). Language is English at launch (doc 12 batch 1, item 15). The radio truth rule is unchanged: a spoken line says what the text says. Recommended: **A and B in version 1, C later, D not planned** (batch 10, item 2).

## 11. "Why am I slow?"

### 11.1 The idea [D]
The sim already computes the lap time as a sum of physical effects (doc 06). **The diagnosis runs the lap solver again with one effect removed at a time** (an ablation) and reports the difference. The engineer cannot see everything, so the report is built from **what the engineer can measure and estimate**, and the player gets an explanation with seconds, a band and a confidence.

### 11.2 The loss terms [D]
At least ten terms; **the first six are the slice 3 exit**:

| # | Cause | What the sim computes | What the engineer knows |
|---|---|---|---|
| 1 | **Tyre state** | Wear, temperature window, graining or blistering, age, compound offset | Surface temperatures (noisy), laps and an estimated wear with a band (doc 11) |
| 2 | **Fuel load** | Mass times the per-kilogram cost (about 0.03 s a lap per kg [K]) | Known exactly |
| 3 | **Traffic and dirty air** | Time behind a car, the wake downforce loss (55% retained at 10 m, 65% at 20 m for the era 1 car [V]), spray | Known exactly for the gap; the size of the effect is estimated |
| 4 | **Damage** | Changes to aero and parameters from contact or debris | Estimated from telemetry (a downforce proxy), hidden at first |
| 5 | **Energy** | Deployment and harvest state, clipping, lift and coast, engine mode | Known on the car; effect quantified by the engineer |
| 6 | **Setup balance** | Distance from the best setup window for this driver and conditions (doc 09) | Driver feedback and the estimator; wide band |
| 7 | **Track state** | Evolution, water film, off-line grip | Estimated from the other car and rivals |
| 8 | **Driver** | Mistakes, confidence, managing the car | Known from the timing; confidence from the debrief |
| 9 | **Reliability mode** | The engine and energy modes turned down by policy | Known exactly |
| 10 | **Car pace gap** (structural) | The car's spec against rivals, straight-line and corners | Known from the sector comparison |

### 11.3 How the attribution works [D]
- **Reference lap:** the lap the car would do with its current tyre and fuel state in clear air at the planned mode. Each loss term is the time recovered when that one effect is switched off, in a **fixed order** (the effects interact, so the order matters: the report says "about" and always shows an **unexplained remainder**).
- **The engineer's version:** the same calculation using the engineer's beliefs, with noise by the engineer's skill and their data: the stated seconds and band, and a **confidence** word (High, Medium, Low) from the band width relative to the size. A band that contains the truth at the stated rate is a test.
- **When it speaks:** the engineer reports when a loss above about 0.15 s persists for a few laps ("persistent"), or at once for a big transient (damage, a flat spot).
- **What you can do about it:** each cause comes with **actions**: change tyre management, change energy mode, pit now, let a team-mate by, change brake bias or differential from the allowed list, turn the engine up or down. Each action shows its expected effect and its risk, as a card. Nothing the car cannot do in the race is offered (doc 09 section 6).

### 11.4 What the player sees
A **pace card** per car: the lap against the reference with a stacked bar of where the time went (the five biggest terms and the remainder), the trend over five laps, a one-line plain-language explanation from the engineer, and the confidence. A **post-race debrief** gives the whole race as a time budget. The earliest version is already in slice 2b (the cause analysis from the sim log); this doc adds the live version and the full ten causes.

## 12. The pit wall: decisions on race day

### 12.1 Decision cards [D]
The race is long and the player cannot watch everything, so decisions are **cards with a deadline**. A card carries: what happened, the options, the recommendation of the chief strategist, the opinions of the four voices in plain words (each with a track record, doc 14 section 6), the expected outcome of each option with a band, and a **deadline in laps or minutes**. If the player does not answer by the deadline the card falls to the **delegate** at the delegation level's rule.

**Card types:** pit window (undercut or overcut), safety car or VSC response, rain or tyre switch, penalty serving, team-order request or driver radio request ("let me by"), damage and retirement calls, engine mode, and strategy change (plan B).

### 12.2 Delegation levels on race day [D]
| Level | What reaches you | What happens if you do not answer |
|---|---|---|
| **Hands-on** | Every card; the game pauses automatically on each | The card waits (the game is paused) |
| **Supervise** (default) | A summary of every card; the strategist acts inside policy; you can veto within a short window | The strategist's recommendation is taken |
| **Delegate** | Only escalations: safety car, rain, penalties, team-order requests, a change to the strategy, anything costing over a threshold | The strategist decides |
| **Autonomous** | A digest after the race and an alarm if a limit is crossed | The strategist decides |

Delegation is **per car and per card type** where you want it. A race where the first card arrives in three seconds teaches the player what to delegate. The attention model of doc 08 sections 4 and 6 is not changed by this: on race day the pit wall is the sporting hat and its cost is the cards, not extra slots.

### 12.3 The four voices
The **sporting director** (rules, race director, penalties, weather call), the **trackside engineering director** (the practice programme, the car, setup carry-over, parts), the **chief strategist** (strategy, pit timing, tyres, the card recommendation) and the **chief engineer trackside** (reliability, engine and energy modes) each give an opinion. Their track record is kept across races and shown in the post-race review. Overruling a voice who proves right costs a little buy-in; overruling a voice who proves wrong earns it back. The values are bounded in the data.

### 12.4 Strategy tools [S, D]
The strategist's planning is the Monte Carlo of doc 06: for each option, simulate the rest of the race many times with safety-car chances, rival behaviour and the strategist's own model noise; the card shows the median finishing place and the P10 and P90. A strategist with **anticipation** includes the chance of a safety car; a weak one does not. AI strategists use the same tool with personality noise.

### 12.5 What you see on race day
- **Timing tower** with gaps, intervals, tyre compound and age, pit stops, sector colours and penalty and investigation marks.
- **Strategy panel:** the current plan, the options, the pit window, the chance of a safety car and of rain.
- **Weather panel:** radar, forecast bands, the track map coloured by water depth on the line.
- **Car panels** (per car): energy, temperatures, damage, mode, the pace card.
- **Radio feed** and the order and radio panels.
- **Race control messages:** flags, safety car and VSC, investigations, penalties.
- **Decision card stack.**
- The 3D aerial camera shows the race (slice 2 onwards, doc 03).

### 12.6 What the player never sees
True sim values: the real water depth, the true weather path, the true damage, the steward's blame fraction before a decision, a rival's plan except from the timing tower and the media. A debug flag shows them to testers.

## 13. The weekend in the two eras

| Rule | Era 1 (2017 baseline) | Era 2 (2022-inspired) |
|---|---|---|
| Qualifying | 18 / 15 / 12, 5 and 5 out on 20 cars | Same |
| Compound rules in qualifying | A reserved Q3 set (flag on) | None (flag off) |
| Start tyre | Free | Free |
| Dry race: at least two different dry compounds [K, to verify] | On | On |
| 107% rule | On | On |
| DRS | Yes | Yes (with a different wake effect, doc 16) |
| Safety car, VSC, red flag | As section 6 | Same |
| Time limit after red flags | 240 minutes [K] | 180 minutes [K] |
| Team orders | Allowed | Allowed |
| Radio | Largely unrestricted | Unrestricted |
| Sprint weekends | Not modelled in version 1 | Not modelled in version 1 (a flag later) |
| Penalty table and points | Section 7 | Same unless the data differs |
| Power-unit penalties | Doc 16 section 9 | Doc 16 section 9 |

## 14. Era data, tests and acceptance

### 14.1 Era data fields
`quali.*` (section 4.1), `grid.slotGrip`, `start.*` (signals, aborted-start rule, false-start chance), `sc.pitClosedUntilBunched`, `sc.lengthTable`, `sc.dRSOffLaps`, `vsc.pitEntryTyresOnly`, `redflag.*`, `race.maxTotalTimeMin`, `race.pointsIfShort`, `race.minTwoDryCompounds`, `steward.table`, `steward.consistency`, `steward.banPoints`, `steward.banMonths`, `steward.panel.pool` (5 chairs, 7 members, 4 driver stewards), `steward.panel.size`, `steward.panel.vote`, `steward.traits`, `radio.voice.mode`, `radio.voice.ids`, `steward.latePenaltyMap`, `rain.climate` (per circuit), `rain.cells`, `rain.film.*` (drainage, evaporation, depths), `rain.tyreCurves` (the three curves and their drainage capacity), `rain.aquaplane.*`, `rain.drsEnableDepth`, `rain.forecastError`, `orders.compliance.*`, `radio.catalogue`, `radio.budgetPerLap`, `diag.terms`, `diag.reportThreshold`, `diag.order`, `cards.deadlines`, `delegation.raceDay.*`.

### 14.2 Tests and acceptance
1. **Qualifying:** eliminations match the table for 20 and 22 cars; a car cannot start a new lap after time except by crossing the line first; the 107% flag works; penalties are applied after the order, in the order they occurred; the same seed gives the same grid.
2. **Run plans:** a plan obeys the tyre sets and session length; the go time is later with a larger evolution estimate; a weak engineer's plan has more noise; a red flag leads to a replan within the policy.
3. **Traffic and impeding:** a car on a push lap behind a slow car loses time within the 0 to 1.0 s range; the steward penalty fires only when the slow car was on the racing line.
4. **Start:** the sequence follows the signal times; false-start rate is about 0.2% a start; a lap-1 safety car occurs in roughly one race in five over 200 races (design target).
5. **Safety car statistics (slice 3 exit):** over 200 races, zero, one, two and three-plus safety cars match 45.5 / 41.3 / 9.9 / 3.3 within the test band; 36.4% of safety cars start on lap 1; accident chance per driver per race 4.5% to 7.2%; failure chance per team 4.1% to 11.7%; VSC follows 22.7% of failures.
6. **Neutralised behaviour:** no overtaking, lap times near 1.4 times (VSC) and 1.6 times (SC), wear and fuel use near 50% and 25%, DRS off for two laps after a restart, lapped cars unlap by the rule, the pit lane is closed until the field has bunched.
7. **Red flag:** order is kept, tyre changes are free, time is added to the limit, the restart is behind the safety car, the result at the penultimate lap if it cannot resume.
8. **Steward:** the same incident and seed give the same decision; the penalty never exceeds the table for its class; a decision needs blame above the threshold; late penalties add seconds; licence points expire after 12 months; twelve points in twelve months produce a ban; a penalty that cannot be served becomes a grid drop.
9. **Rain, behaviour:** the slick and intermediate cross at 110% to 112% and the intermediate and wet at 116% to 118%; an intermediate on a dry line costs 5 to 6 seconds a lap on a 90-second lap; a slick in the damp loses more than the intermediate beyond the crossover.
10. **Rain, state:** the water film rises with rain rate, falls with drying, and the racing line dries first; rain washes rubber away; the same seed gives the same weather.
11. **Rain, forecast:** the forecast error grows with the horizon and the stated band contains the truth at the stated rate; a better meteorologist narrows it.
12. **Rain, race control:** a race starts behind the safety car above the depth threshold; aquaplaning incidents trigger a red flag; DRS is off until the depth falls below the flag.
13. **Team orders:** compliance probability stays inside 0.15 to 0.98; a promise against an order lowers compliance and doubles the trust cost; refusal produces a media item; the order shifts the overtake threshold for that pair and costs both cars lap time.
14. **Radio truth:** every message matches the state it claims; the stated band contains the truth at the stated rate; no message about an event that has not happened; the per-lap budget is respected.
15. **Diagnosis:** each of the six slice-3 causes injected alone is named with the right sign and within its band; the attributed terms plus the remainder equal the total loss; the engineer never names a cause that is absent at more than a set false-positive rate; the same seed gives the same report.
16. **Cards and delegation:** a card with no answer falls to the delegate by the level; Hands-on pauses the game; Supervise lets the strategist act inside policy; delegating a card type never blocks the race.
17. **Information:** true weather, true water depth, true damage and the steward's blame fraction are never in the player's view; a debug flag shows them.
18. **Determinism:** the same seed with and without a driver talk gives the same race (people events use their own random streams, doc 08 section 12).
20. **Steward panel:** every race has four stewards (one chair, two members, one driver steward) from the pool; the same seed gives the same panel and decisions; a clear case gets the same ruling under any panel; a borderline case differs between panels by at most one step; no steward trait or decision depends on the team, driver or sponsor involved; the player never sees the true traits.
21. **Radio voice:** with the voice off the game is silent apart from the effects; with a voice on, the text spoken equals the text logged; a missing voice list (no system voices) falls back to text without an error.
19. **Soak (slice 6):** 20 seasons with the AI teams making the same decisions through the same cards: no impossible strategies, penalties in a believable range, no radio spam.

## 15. Plan impact [D]

| Item | Slice | Size (sessions) |
|---|---|---|
| Qualifying: run plans, evolution, traffic, cards, grid builder | 3, 4b | 1.0 |
| Race start and formation lap, false start | 3 | 0.3 |
| Neutralisations: race director, safety car, VSC, red flag, lapped cars, strategy effects | 3b | 0.9 (0.5 of it was already in slice 3b) |
| Steward, penalties, licence points, evidence card | 3 | 0.6 |
| Complex rain: weather state, water film, curves, aquaplaning, spray, forecast and radar, rain sessions, race control | 3d | counted in doc 12 (+2.5 in total) |
| Team orders and the compliance model | 3e | 0.4 |
| Radio: catalogue, truth, budget, panels | 3e | 0.8 (0.3 of it already in slice 3e) |
| "Why am I slow?": the ablation attribution and the ten terms, pace card, debrief | 3e, 2b | 0.9 (0.4 already in slice 2b and 3e) |
| Decision cards, delegation on race day, the four voices | 3, 5c | 0.8 |
| Race-day screens: tower, strategy, weather, car, race control, cards | 3, 5c | 1.0 |
| Steward panel: 16 named stewards in the cast, appointment, traits, panel vote, panel screen (7.5) | 3, 5a | 0.4 |
| Radio sound effects and the optional read-aloud with system voices (10.5, options A and B) | 3e | 0.3 |
| **Total (excluding rain, which is already counted)** | | about 7.4, of which about 1.2 was already in the plan (0.5 in 3b, 0.3 in radio, 0.4 in the diagnosis) |

Net new work is about **+6.2 sessions** (range +5 to +7.5; v1 said +5.5 before the steward panel and the radio sound). Slice 3 roughly doubles, from 4 to 6 sessions to about 9 to 12 with the rain already counted. The release candidate estimate becomes about **63 to 79 sessions** (was 58 to 71), or about 10.5 to 13 weeks at six sessions a week. These sizes stay placeholders until the freeze.

If the plan has to shrink, **the first cuts are**, in order: the evidence card (7.4), licence points and the ban (7.3), rain cells that move across the circuit (use one global rain for the whole track and keep the water film per sector), the two-lateral-band drying model, the catalogue size (60 messages down to 30), the optional read-aloud, the steward panel (back to the one rule-based steward), the qualifying tow between team-mates, and the third and tenth causes of the diagnosis (keep the six).

## 16. Decisions (batch 9 answered 5 Dec 2026, 13:29; batch 10 answered 13:34; doc 17 has no open questions)

**Batch 9: the owner answered "yes" to items 1 to 8.** Item 9 came back as "a human steward panel, can you do radio voices?": the panel is now designed (7.5), and the voices are answered in 10.5 and asked in batch 10. The rest of item 9 (sprint weekends, appeals and protests, video review) is treated as accepted, since the owner named only the panel and the voices. The text of the questions follows.

1. **Run plans.** The engineers write the qualifying plan; you set the policy card (risk appetite, tyre use, second push lap, team-mates, Q1 aim) and answer live cards. A reserved Q3 tyre set in era 1 only. **Recommended: yes.**
2. **Steward.** A rule-based steward with blame fractions, the penalty table in section 7.1 as era data, consistency 0.9, late penalties as seconds added, the sporting director's evidence card, and no appeals in version 1. **Recommended: yes.**
3. **Licence points and bans.** Points by penalty, expiring after 12 months, 12 points in 12 months is a one-race ban, shown on the driver screen, tracked for AI drivers too. **Recommended: yes** (a design table until I read the real one).
4. **Rain.** The layered model of section 8: moving rain cells, a water film per sector with a racing-line band and an off-line band, the three fitted tyre curves, aquaplaning by drainage capacity, the wet-weather driver trait, spray, the forecast with its error table and the radar, a race start behind the safety car, red flags. It is a design model with no public calibration data and the engineer says so. **Recommended: yes.**
5. **Race-day cards.** Decisions arrive as cards with deadlines and the strategist's recommendation; unanswered cards fall to the delegate by the level; Hands-on pauses on each card; delegation is per car and per card type. **Recommended: yes.**
6. **Team orders.** Allowed in both eras; compliance from traits, status, promises and stakes; trust and media costs; refusal can happen; AI teams use the same model. **Recommended: yes.**
7. **Radio.** Unrestricted in both eras; text only at launch (no voices); about 60 message types in eight families; every message from true state with a stated band; a per-lap budget and a driver radio preference. **Recommended: yes.**
8. **"Why am I slow?"** Ablation attribution with ten causes (the six of the slice exit plus four), each with seconds, band and confidence, an always-visible unexplained remainder, and actions per cause. **Recommended: yes.**
9. **Sprint weekends and the other version 1 limits.** Not modelled in version 1: sprint weekends, appeals and protests, forensic video review (a data flag keeps the door open). **Changed by the owner: a human steward panel is in (7.5), and radio voices are asked (10.5, batch 10).**

**Batch 10 (answered 5 Dec 2026, 13:34: 1 yes, 2 sure)**
1. **The steward panel.** Sixteen named stewards in the fixed cast, a panel of four per race (chair, two members, a driver steward) with hidden strictness, harshness, consistency, speed and openness; a vote decides; clear cases are the same under every panel; borderline cases depend on the panel; no bias towards any team or driver; the player sees names, record and reputation in words. **Recommended: yes.**
2. **Radio voices.** Version 1 has text with radio sound effects and an optional read-aloud with the system voice (off by default); a bundled neural voice pack is a post-launch candidate after a listening test and a licence check; recorded voice actors are not planned; real team-radio recordings are never used. **Recommended: yes.** If you want spoken voices in version 1 that sound the same on every machine, say so and I will size option C (about +0.8 session) before the freeze.

## 17. Risks
- **Rain calibration:** no public data; the values are design values fitted to behaviours. The risk is a model that feels arbitrary. The answer is the crossover test, the wet curve screen in the Lap Lab and honesty on screen.
- **Steward feel:** a consistent steward can feel robotic and an inconsistent one unfair. The `steward.consistency` parameter and the media story are the tuning points.
- **Information overload on race day:** a hands-on player can drown in cards. The deadline rule, the delegation levels and a card limit per lap are the safeguards; playtests measure how often cards expire.
- **Diagnosis can mislead:** the ablation order changes the numbers for interacting effects, and the engineer's estimate is noisy. The always-shown remainder and the confidence word are the safeguards, and the calibration test says whether the bands are honest.
- **Radio spam or silence:** the message budget and the radio preference trait are the tuning points.
- **Scope:** this is the largest race-day block since the race sim itself; the cut order is in section 15.
- **Weak sources:** the FIA article values came through a summarising tool; the licence points table, the late-penalty mapping, the pit-lane closure under a safety car, the era time limits, the two dry compounds rule and the radio rules were not read in the text and need a second pass (`06a`).
- **Steward panel:** a panel can feel arbitrary if the borderline band is too wide; the borderline band and the one-step limit are the tuning points, and the reputation words must be true to the traits.
- **Radio voices:** system voices differ by machine (and may be missing on some Linux setups); a bundled voice pack needs a licence check and a listening test I cannot do in this workspace.
- **Not built:** driver changes of helmet visors and other cockpit detail, tyre blankets, safety-car driver errors, a medical car, weather-station sensors, pit-lane debris, and the sprint format.

## 18. Sources
- FIA, 2017 Formula One Sporting Regulations, published 9 March 2017 (Articles 36, 38, 39, 40, 41, 42 and 45, read through a summarising tool for this round): https://www.fia.com/es/file/54256/download/18381. Articles 5.3, 6.5, 24, 33, 34 and 35 were read in the first pass of `06a`.
- Doc 06 sections 7 and 8 and its dissertation tables (safety car, VSC, accident and failure statistics, pit loss, overtake resolver steps, track evolution, first wet model); docs 08, 09, 10, 11, 13, 14, 15 and 16 for the decisions this doc builds on.
- Speech: MDN and a browser-support summary on the Web Speech API (speech synthesis in Chrome, Edge, Firefox and Safari; voice quality varies by operating system); a Firefox bug report that the voice list can be empty on some Linux setups; Tauri's webview documentation (WebView2 on Windows, WebKit on macOS and Linux); the MIT-licensed `tauri-plugin-tts` (Windows speech API, macOS speech synthesiser, Linux speech-dispatcher); 2026 surveys of open-source text-to-speech (Kokoro: Apache-licensed code and weights with preset voices; Piper's code moved to GPL-3.0 and some voices have restrictive licences; open code with non-commercial weights is common). All tagged [S]; licences must be checked file by file before any bundling.
- Secondary sources read this round through the search and fetch tools: qualifying planning and track evolution, the wet-tyre crossovers (about 110% to 112% and 116% to 118% of the dry lap and the 5 to 6 second cost of a wrong tyre), weather forecasting and radar in F1 strategy, the history of team orders and of the radio restrictions, the penalty guidelines, and strategy Monte Carlo. **The titles were not kept after a context reset, so every row taken from them is tagged [S] or [K] and is on the second-read list in `06a`.** No quotation is reproduced.
