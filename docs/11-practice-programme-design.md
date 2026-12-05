# 11 Practice programme and the knowledge board

Status: **accepted by the owner, 5 Dec 2026** (all eight open decisions answered on the same day; the new-career policy became "the head of trackside engineering chooses, the player can override", section 14). Not built. Written after the owner asked for a runtime of
everything a team does across the three practice sessions (best setup, long-run data, qualifying setup, fuel usage, new-part tests and so on), each with a knowledge percentage that
rises as data comes in, and the choice of putting both cars on the same problem or splitting their programmes.

**Two owner rules (5 Dec 2026, decided):**
1. **The engineers write the practice programme.** The player does not place laps. The player sets priorities, the two-car policy and the risk appetite, and the engineers turn that
   into a run plan. The same planner serves the player's team and the AI teams.
2. **All three practice sessions are the same length.** The default is 60 minutes each, in both eras. This departs on purpose from real 2014-2019 practice (90, 90, 60) so that
   the three sessions read the same on screen and the planner has one shape to fill; the length is data (`weekend.practiceSessionsMin`), so it can change later without code.

Companion to doc 09 (setup loop, the hidden ideal window, the engineer's estimate band) and doc 10 (platform, kerbs, wear). Doc 09 designed one item, setup. This doc generalises
it: setup is one row of a **knowledge board** with fourteen rows, and the practice programme is how a team spends a fixed amount of track time on them.

## 1. The idea in one paragraph

Practice is a budget, not a list of laps. A weekend has 180 minutes of track time per car (three sessions of 60, the owner's equal-length rule), a limited number of tyre sets, and a garage that needs minutes
between runs. The team wants to know a dozen different things by Saturday afternoon, and every run teaches a few of them a little. Each thing the team wants to know is a **knowledge
item** with a percentage. The percentage is the share of the team's initial uncertainty about that item that the data has already removed. The percentage rises with laps of the right
kind, falls when the conditions or the car change under it, and is worth something because every item improves a specific decision (a lap time, a fuel margin, a stint length,
whether a new part goes on the car). The engineers choose the runs; the player chooses what matters most and how the two cars share the work: a **policy** of same problem on both
cars, split programmes, or a mix. The sketch in section 8 says the choice matters for coverage (tyres, parts), and that the setup converges to about 90 percent whichever way the
engineers split it.

## 2. What real teams do (facts)

- **Three sessions.** In 2014-2019 FP1 and FP2 were 90 minutes and FP3 was 60. From 2021 all three are 60 minutes. [S: Formula1.com start times; Crash.net sporting regulations]
  The game uses 60 minutes for all three in both eras (owner rule). For era 1 that is a deliberate simplification: real FP1 and FP2 had half as much time again.
  The shorter Friday made teams reluctant to run tests that need 20-30 minutes of downtime in the garage. [S: McLaren Q&A on Formula1.com]
- **FP1** is for checking the car works, aero and suspension, tyre temperatures and pressures, one long run on high fuel, only fundamental setup changes because the green track is poor,
  and brake-by-wire mapping per driver. [S: Autosport, Komatsu]
- **FP2** has more representative conditions: brake, engine and torque maps are finalised, tyre data is gathered, one stint on the harder compound and one on the softest as a
  qualifying simulation, **drivers are split across tyre pairings**, and the balance is adjusted for the grip change. [S: Autosport, Komatsu] Long stints and race simulation also live here. [S: Formula1.com beginner's guide]
- **FP3** fine-tunes for qualifying with two sets of qualifying tyres and minimal setup changes, before parc fermé. [S: Autosport, Komatsu; Formula1.com beginner's guide]
  Komatsu's benchmark: the car should be "90% set up for qualifying" at the start of FP3. [S: Autosport] That is the one calibration anchor for the model.
- **A test programme** starts with a baseline run, then comparison runs where parts are tried or setups changed; if the driver dislikes a change the team reverts. [S: Motorsport.com weekend guide]
  Teams send cars on long runs to check whether tyre degradation is higher or lower than predicted. [S: Motorsport.com weekend guide]
- **Two cars on different specs** is normal for part tests: Williams ran a new front wing on one car and the old one on the other, simultaneously, to test back-to-back in the
  same conditions, and kept that arrangement into FP2. [S: Autosport, Williams] Ferrari did back-to-back floor tests in FP1. [S: Motorsport.com technical photos]
- **Correlation work.** Aero rakes, flow-viz paint and constant-speed runs check that on-track numbers match the wind tunnel and CFD. [S: Formula1.com Smedley; Autosport Bahrain test]
  Finding out whether a car has a problem and where it can run (ride height and so on) can cost half of Friday. [S: Motorsport.com, Komatsu on Haas]
- **Pit stop practice** happens after sessions: Haas runs double-stop practice after FP3. [S: Autosport, 150-minute test]
- **Tyre sets.** In 2014-2019 each driver had 13 dry sets, two chosen by Pirelli for the race, one of the softest reserved for Q3, ten chosen by the team; era 2 keeps 13. [S: Autosport 2016 tyre rules; Formula1.com 2016; Motorsport.com tyre rules]

## 3. The knowledge board

Fourteen items in five groups. Each has: what it is, the decision it improves, how the data arrives. The numbers n0, retention and carry-in are design constants (tag D), defined in section 4.

| Group | Item | What the team wants to know | Decision it improves | Gathered by |
|---|---|---|---|---|
| Setup | `setup_race` | Where the ideal setup window for the race trim is (doc 09) | Expected lap-time loss from setup error = L0 x (1 - K) | Setup runs, bracketed runs, long runs, part runs |
| Setup | `setup_quali` | The same for the qualifying trim, including the late levers (front wing, pressures) | Qualifying lap time, and what to change after parc fermé | Qualifying simulations |
| Setup | `maps` | Engine, ERS, torque and brake-by-wire maps for this driver and circuit | Which modes the engineer allows in qualifying and race | Setup runs, quali sims, long runs |
| Tyres | `tyre_soft`, `tyre_medium`, `tyre_hard` | Grip, degradation and working window per compound on this car and circuit | Strategy estimates: stint lengths, the undercut window, which stop plan to bet on | Tyre runs, long runs, quali sims |
| Tyres | `fuel` | Fuel consumption per lap and the safety margin needed | Fuel margin: each kg costs about 0.03 s per lap (doc 06 section 5), so a smaller margin is pace | Long runs |
| Development | `parts` | Whether a new part delivers the gain the tunnel and CFD predicted (one item per part) | Fit it for the race, or revert; and how much to trust the next batch (correlation) | Part runs, ideally against a control car |
| Car and driver | `driver` | The driver's acclimatisation to this circuit | Driver error rate in the race sim | Any laps |
| Car and driver | `start` | Clutch and launch behaviour | Spread of start losses | Practice starts |
| Car and driver | `health` | Temperatures, brake wear and vibration: how hard the car can be pushed | Reliability alerts; how aggressive an engine mode the team dares | Installation laps, long runs, part runs |
| Team and conditions | `pit` | Pit crew time and error rate | Pit time mean and scatter in the race sim | Pit stop practice |
| Team and conditions | `evolution` | How much faster the track gets and when | When to go out in qualifying | Setup and quali runs |
| Team and conditions | `rivals` | Where the others are, on what fuel and tyre | Pre-race expectation, strategy pick | Long runs, quali sims |

The part item is per part: a team testing three parts has three part rows, each with its own percentage.

**What a percentage means.** K = n / (n + n0), where n is the information gathered and n0 the amount that removes half of the uncertainty. K is the share of the initial variance
removed. For setup, expected lap-time loss from a setup error is quadratic near the optimum, so the expected loss is the loss of an uninformed setup times (1 - K). At 90 percent the
expected setup loss is a tenth of the uninformed loss, which is the doc 09 exit criterion ("an average garage side ends FP3 within about 0.1-0.2 s of the available gain") if the
uninformed loss is about 1-2 s [D]. The percentage is therefore the share of the available setup gain already captured, in expectation.

## 4. How knowledge moves

Per car and item, the state is gathered information n and a carry-in c, both in units of n0 times a constant.

- **Carry-in** comes from before the weekend: the factory simulator for setup, tunnel and CFD predictions for parts, previous visits to this circuit, the previous year's data.
  It scales with the correlation quality of the team's tools (doc 09 section 7). It does not decay during the weekend.
- **Gathered information** comes from runs: information per lap by run type (section 5) times session quality (FP1 0.75 for the green track, FP2 0.95, FP3 1.00 [D]) times the
  engineer's quality.
- **Retention.** At each session boundary the gathered information is multiplied by the item's retention (0.70 for track evolution, 0.80-0.90 for setup and tyres, 0.95-1.00 for
  parts and driver acclimatisation [D]). Track evolution, temperatures and rubbering-in make old data less valid.
- **Invalidation events.** A new part fitted, repairs after a crash, a large temperature change or rain multiply the affected items' gathered information by a factor below one
  (for example a new floor: setup 0.6, tyres 0.8 [D]). The percentage drops, and the UI says why. This is what makes percentages able to fall.
- **Transfer between the two cars**, per item class, share of the other car's new information that reaches this car:

| Class | Items | Share | Why |
|---|---|---|---|
| concept | tyres, fuel, parts | 0.90 | Same compound and circuit, same car concept. Not 1.0 because tyres and parts are validated per driver |
| team | pit, evolution, rivals | 1.00 | The team learns once |
| physical | health | 0.30 | Component temperatures belong to one car |
| own | driver acclimatisation, start | 0.15 | The driver's own experience |
| driver | setup, quali setup, maps | 1 - mismatch | The setups are only comparable to the extent the two drivers like the same car. Mismatch is 0.15-0.60 [D] and comes from doc 09's three style traits |

  Two modifiers: **overlap** (0.30) reduces the transfer of concept and team items when both cars run the same block together on the same compound, because they see the same conditions, not two independent samples; **bracket** (x1.5, capped at 1) raises the setup transfer when the two cars run opposite sides of the engineer's best guess, because a bracket tells the engineer the slope and not only the point.
- **Part tests** with a control car in the same session count **2.5 times** per lap. The control removes the track evolution and driver variance that otherwise blur a part's gain.

## 5. Run types

Information per lap (expected value, before session quality, D). Minutes per run = garage time + (laps + 1.3) x lap time, where the 1.3 is out-lap and in-lap, and garage time is 2-4 minutes depending on the run.

| Run | Laps | Main yield | Tyre set cost |
|---|---|---|---|
| Installation | 2 | Health, driver, a little tyre data | 0 |
| Part run (A) / control run (B) | 4 | Parts (x2.5 with control), driver, a little setup | 0.25 |
| Setup run | 3-6 | Setup 3.0 per lap, maps, evolution | 0.25 |
| Bracketed setup run | 3-6 | Same, but the two cars run opposite sides | 0.25 |
| Long run | 8-14 | Fuel 1.4, setup 1.0, maps, rivals, tyre data 2.0 | 1.0 |
| Qualifying simulation | 3 | Quali setup 3.0, maps, evolution, driver | 1.0 |
| Tyre run | 3-4 | Tyre data 2.2, a little setup | 0.5 |
| Pit stop practice | per stop | Pit 3.0 | 0 |
| Practice start | per start | Start 2.0 | 0 |

The practice tyre budget is about 8 sets per car: 13 minus 2 kept new for the race minus 3 for qualifying [D, derived from section 2]; scrubbed sets can be reused.

The planner (section 11) also obeys session rules: no long runs in FP3, no qualifying simulation in FP1, at most two qualifying simulations and one long run per session, a part
test is not scheduled in FP3 (parc fermé is close), and a run is never shorter than three laps because a one- or two-lap gap teaches almost nothing.

## 5a. Mandatory rookie FP1 sessions [owner, D]

Owner, 5 Dec 2026 12:05: academy and young drivers **must** run in FP1, not only may. The rule is a team obligation, as in real F1.

**The real rule [S].** From 2022 each team must run a driver with two or fewer Grand Prix starts in FP1 on one occasion in each car entered, each season (Sporting Regulations Article 32.4 c) as quoted for 2023; Motorsport.com, F1.com). From 2025 it is twice per car, four sessions a team. A weekend with a sprint cannot be used, and a full-time driver who began the season as a rookie covers the car. It did not exist in 2017; applying it in era 1 is the owner's design choice. A driver also needs a super licence or the free-practice-only licence to run, and 100 km in a Friday session earns one licence point, up to 10 over three years [S: Autosport, Motorsport Week]; doc 13a section 3.5 carries that.

**The game rule (defaults [D], all in era data).**
| Setting | Era 1 | Era 2 |
|---|---|---|
| Rookie FP1 sessions per car per season (`weekend.rookieFp1PerCar`, a list by season) | 1 every season | 1, 1, 1, 2 over the four seasons (the real 2022 to 2025 timeline) |
| Rookie means at most this many GP starts (`weekend.rookieMaxStarts`) | 2 | 2 |
| Weekends that count | Any weekend with three practice sessions (sprint weekends excluded where an era has them) | Same |
| Exemption | A full-time driver who started the season as a rookie covers his own car | Same |
| Licence needed to run | Free-practice-only licence (era table, doc 13a) | Same |

**What the player does.** The sporting director plans the season's slots; the player sees "FP1 rookie obligation: 1 of 2 cars done" in the weekend list and picks the driver and the weekend. The plan screen shows **the cost of running the rookie at this circuit**, as expected knowledge lost on the key items, so the choice of weekend is a real decision (a new circuit or a wet forecast costs most). Left too late, the game **forces the obligation onto the next legal weekends**; a missed obligation at season end is a fine (amount in doc 15) and a stewards' note in the news.

**What it does to the information model.** Owner, 12:25: **the rookie's FP1 still gives the team information such as long run data and tyre degradation.**
- The rookie drives the car's FP1 instead of the regular driver, so **the regular driver gets no FP1 laps**: his driver-class items (setup comfort, driver adaptation) do not update from FP1.
- **Car-class items update at close to full value from the rookie's laps**: tyres (degradation, compound data), fuel, parts, maps, health, evolution, pit and start, and the long run itself. The rookie's consistency trims the yield a little (a factor of 0.9 plus 0.1 times his consistency [D]).
- Driver-class information from the rookie's laps is scaled by the rookie's feedback quality and reaches the regular driver at half the normal transfer [D], because the rookie's preferences differ from his.
- A rookie run carries a higher chance of an incident (about 1.5 times a regular driver's [D]), and an incident in FP1 costs the rest of the session.
- The planner knows about the swap. It schedules the long run and tyre runs on the rookie's car as it would for a regular driver, and avoids setup runs that depend on driver feedback. This is the same greedy scoring, with driver-class gains discounted, so no new planner is needed.
- AI teams meet the obligation with their own academy or reserve drivers, with the same costs.

## 6. The two-car policy

| Policy | What it means | Strength | Weakness |
|---|---|---|---|
| **Shared** | Both cars run the same programme at the same time | Most setup information per hour when the drivers are alike; the simplest to read | Each compound and part is covered once; tyres and parts are the thin spots |
| **Bracket** | Setup runs on opposite sides of the engineer's best guess | Faster slope reading, so faster convergence | Needs two drivers with comparable preferences; the one who gets the worse side loses a lap or two |
| **Split** | Different programmes on each car (one on setup, one on tyres and parts, say) | Best coverage: each compound, each part gets its own car | Setup information crosses at only 1 - mismatch, so setup converges slower |
| **Mixed** (recommended default) | Part tests as a pair (A and B), bracketed setup runs, long runs on different compounds, qualifying work shared | Coverage and convergence together | The most planning, so it needs a good trackside engineering director |

The policy is a rule the planner follows, not a list the player fills in. The player picks it for the weekend (or leaves the trackside engineering director to pick), and the planner builds
a plan in which the two cars' blocks are aligned in time and obey it. The same policy rules apply to the AI.

## 7. A programme the engineers wrote (mixed policy, era 1, 60/60/60)

This is the planner's output for Silverpine (lap time 94 s) with good engineers and the mixed policy, not a hand-written plan. Times are minutes into the session. The planner
fills 52-54 of 60 minutes (10 percent held back for red flags, traffic and reruns) and uses 6.2 of the 8 practice tyre sets per car.

| Session | Car 1 | Car 2 |
|---|---|---|
| **FP1** | 0-7 installation (2 laps) · 7-19 new part A (4 laps) · 19-35 bracketed setup run, mediums (6) · 35-52 long run, mediums (8) · 52-54 practice start | 0-7 installation · 7-18 control car B (4) · 18-34 bracketed setup run, mediums (6) · 34-51 long run, **hards** (8) · 51-53 practice start |
| **FP2** | 0-10 qualifying simulation, softs (3) · 10-24 bracketed setup run, mediums (5) · 24-35 control car B (4) · 35-52 long run, hards (8) | 0-10 qualifying simulation, softs (3) · 10-24 bracketed setup run, mediums (5) · 24-36 new part A (4) · 36-53 long run, **mediums** (8) |
| **FP3** | 0-15 bracketed setup run (6) · 15-27 tyre run, softs (4) · 27-38 tyre run, mediums (4) · 38-48 qualifying simulation, softs (3) · 48-51 pit stop practice · 51-52 start | 0-15 bracketed setup run (6) · 15-27 tyre run, **hards** (4) · 27-38 tyre run, softs (4) · 38-48 qualifying simulation, softs (3) · 48-51 pit stop practice · 51-52 start |

What the planner did without being told: the part test is an A and B pair that swaps cars between FP1 and FP2 (so each car has been the control once), the long runs put the cars on
different compounds, the bracketed setup runs sit in every session, and the qualifying work is on both cars. The runtime on screen is this table as a timeline per car with the knowledge board
beside it (section 10).

## 8. What the sketch says

`python/practice_model_sketch.py` encodes sections 3-6 and 11 with the constants above. The plan is chosen by the engineer planner (section 11); the sketch's numbers are expected
values with skill noise in the planner only. It is a design sketch, not the implementation, and every number in it is D.
Mixed policy, car 1 (car 2 within 2 points):

| Item | Start | After FP1 | After FP2 | After FP3 |
|---|---|---|---|---|
| Race setup | 50% | 77% | 85% | 90% |
| Quali setup | 33% | 33% | 59% | 73% |
| Tyres soft / medium / hard | 23 / 23 / 23% | 23 / 57 / 49% | 45 / 69 / 64% | 72 / 76 / 70% |
| Fuel | 38% | 75% | 85% | 85% |
| New part (A/B pair) | 29% | 53% | 65% | 65% |
| Maps | 38% | 54% | 68% | 73% |
| Driver acclimatisation | 60% | 71% | 79% | 83% |
| Pit crew | 67% | 67% | 67% | 77% |
| Track evolution | 23% | 40% | 54% | 69% |
| Rivals | 33% | 47% | 56% | 56% |

Findings:

1. **Race setup is 85 percent at the start of FP3 and 90 percent at the end.** The Komatsu anchor is 90 percent at the start of FP3, but that came from the 90-minute era; with
   60-minute Friday sessions the sketch sits five points under it, which I think is the right direction (less time, less knowledge) and have not tuned away. The anchor is a calibration, not a result.
2. **Policy changes coverage, not setup.** At the end of FP3 (mismatch 0.35): setup 91 percent shared, 90 split, 90 mixed; the hard tyre 64, 71, 70; the soft tyre 59, 72, 72;
   the new part 59, 55, 65. Shared plays safe on setup and is thin on tyres. Split covers the compounds best and is thinner on parts. Mixed is the best on parts and level
   on tyres. **Earlier I reported shared > mixed > split on setup; with the engineers choosing the runs that ordering no longer holds, and the 1-point gaps are inside what the constants could change.** Only the coverage differences are robust.
3. **The more the two drivers differ, the more setup falls.** Mismatch 0.15: setup 91 whichever way; mismatch 0.60: 89 shared, 89 split, 88 mixed. The cost of a mismatch is small
   here because the planner puts a bracketed setup run on both cars in every session, which does not need the drivers to agree.
4. **Engineer skill matters at the margins.** Good, average and weak engineers (skill 1.0, 0.6, 0.2, averaged over 20 seeds): race setup 90, 90, 87; quali setup 73, 71, 68;
   parts 65, 59, 55; hard tyre 70, 64, 57; fuel 85, 82, 76. A weak engineer is a **plan** problem (poor choices and less information per lap, skill 0.7 + 0.3 x skill), so the cost shows in the cheap-to-neglect items, not in race setup.
5. **Poor factory correlation (0.5)** costs 1 point of race setup at the end of FP3 and 2 on qualifying, but takes the start of FP1 setup from 50 percent to 33. It hurts early and most when
   it is believed (section 9).
6. **Time is the scarce input and is not all used.** Mixed plans 52-54 of 60 minutes per session and 6.2 of 8 practice tyre sets. Shared plans 45 minutes in FP3 because
   it runs out of useful identical blocks; split plans 53.

Not in the sketch yet: the believed-versus-true split, disruptions (red flags, rain), invalidation events, per-part items, power-unit and gearbox mileage per lap, and the skill noise on information that the real game will add.

## 9. Believed against true knowledge

The player and the AI never see the true K. They see the **engineer's belief**: K computed from the information the engineer thinks he has, with two errors built in:

- **Correlation error.** The carry-in the engineer believes (the factory simulator's value) is higher than the true carry-in when correlation is poor. The board then shows 70 percent and the true
  number is 55. The error shrinks as on-track data replaces the carry-in, which is why the sketch's end-of-FP3 numbers barely move with correlation while the start of FP1 does.
- **Engineer bias.** Engineers differ in calibration: an overconfident one adds up to +8 points to the displayed value, a cautious one subtracts up to 5 [D, a trait].

**Display options** (a setting per player, with the AI always using the true internals):
1. **Percentages** (default): the believed number per item.
2. **Words**: Unknown, Poor, Fair, Good, Very good, Confident, with the thresholds at 20, 40, 60, 75 and 90 percent.
3. **Hidden**: no board. The engineer reports in radio and the debrief ("tyre data is thin, we have only run the hard once"); the player has to read the room.

After the race, the **debrief** shows believed against true for each item, so the player learns which engineer to trust. That is where a poor correlation, an overconfident engineer or
a decision made on thin data shows up as a cost. The cheap AI resolution (section 11) samples the same two errors.

## 10. Screens and what the player does

The engineers write the programme (owner rule). The player's job is to say what matters, how the cars share the work and how much risk to take, then to read the result.

- **Practice brief (before the weekend and before each session).** Priorities (pin any of the fourteen items as "must be good by Saturday"), the policy (shared, bracket, split,
  mixed, or "engineer's choice"), the risk appetite (how much of the session to hold back for disruption, how many tyre sets to spend, whether to test a new part at all).
- **Proposed plan.** The planner's run list per car as a timeline with the total time against the session, tyre sets against the budget, and the board it predicts at the end of
  the session. At the supervised level the player approves, vetoes a run, or changes a priority and asks for a new plan; the player does not drag runs around.
- **Knowledge board.** Fourteen rows, per car, with the percentage (or word), the arrow since the session started, and the decision it feeds. A pinned row gets more weight in
  the planner. A falling percentage carries its reason ("track evolution", "new floor fitted").
- **During the session.** The engineers replan after a red flag, a crash or a surprise, within the policy. At supervised level the player sees the new plan and can veto it.
- **Debrief.** After each session and after the weekend: what was learned, what is still thin, the believed-against-true view after the race.
- **Meetings (doc 08).** The principal's choice is structural: the policy, the priorities, the risk appetite.

**Delegation** (doc 09 section 9): hands-on = the player can also edit the proposed plan run by run (kept as an optional override, see decision 7); supervised = the trackside engineering director proposes
and the player approves or vetoes; delegated = the engineers run the programme and the player sees the board and the debrief, with priorities as the only input; autonomous = a
summary after the weekend. In every level the plan is the engineers' work; what changes is how much the player can overrule.

## 11. The planner, for the player's engineers and the AI

One planner serves every team. The player influences it through priorities, policy, risk appetite, hiring and the delegation level; the AI teams have the same inputs as team traits.

- **How it chooses.** For each session and each car it fills the time greedily. It scores every candidate block (or pair of blocks for the two cars, under the policy's pairing rules) by the
  decision-weighted knowledge gain per minute: the gain in each item times the item's decision value from section 3 (setup_race 1.4, setup_quali 1.0, parts 0.8, tyre medium 0.5, tyre soft and hard 0.35, maps 0.3,
  health 0.3, driver 0.25, pit 0.2, evolution 0.2, start 0.15, fuel 0.12, rivals 0.1 [D]), multiplied by how much of that gain survives the later session boundaries (retention), and by a skill
  noise factor exp(sigma x z) with sigma = 0.9 x (1 - skill). It takes the best block, updates the board it expects, and repeats until the session minus its reserve (10 percent) is full or the tyre
  sets or the per-session caps (section 5) run out. It orders the blocks afterwards by the usual order for that session (installation first, qualifying simulations early in FP2 and late in FP3, and so on).
- **Skill.** A good trackside engineering director has little noise and so a plan close to the greedy optimum; a weak one picks blocks nearly at random among the plausible ones. Skill also scales the information
  per lap (0.7 + 0.3 x skill), because a better engineer reads more from the same data. Both effects are in the sketch (finding 4 in section 8).
- **The policy comes from the player or, for the AI, from a team trait** (shared, split, mixed, plus risk appetite) set at creation.
- **Mistakes and personalities.** Poor engineers skip important items (fuel and pit are cheap to neglect), over-test parts, or put the wrong compound on the wrong car. That falls out of the noise, not from a script.
- **Cheap resolution.** For AI teams off screen the simulator does not run laps. It applies the same planner and the same yields and transfers per block, with the noise terms, and returns the board. A consistency test (section 12) holds the cheap and detailed paths together.

## 12. Tests

- K is in [0, 1], increases with information, and the same seed gives the same weekend (determinism).
- **Carry-in does not decay; on-track information does.** A session boundary with no run changes K only through the retention of what was gathered.
- **Transfer limits.** With mismatch 0, shared and one car with double the laps give the same setup K; with mismatch 1, a driver-class item gets nothing from the other car; part runs with and without a control car differ by the A/B multiplier.
- **Knowledge to lap time.** A Monte Carlo on the solver draws setup errors with variance (1 - K) x uninformed variance and checks that the mean lap-time loss is about (1 - K) times the uninformed loss within a tolerance (the quadratic-loss assumption holds in the solver).
- **Calibration.** Over many seeded weekends, items the engineer shows at 80-90 percent have true remaining uncertainty near 10-20 percent for a normal engineer, and above that for an overconfident one.
- **Budgets.** The plan's minutes do not exceed the session minus the reserve, tyre sets do not exceed the budget, and the UI warns before the player runs out.
- **Planner.** The same seed gives the same plan; the plan obeys the session rules and per-session caps (no long run in FP3, no qualifying simulation in FP1, no run under three laps);
  the policy rules hold (shared: identical blocks; bracket: opposite sides; part tests as an A and B pair); a pinned priority raises that item's final K; a skilled engineer's plan
  predicts a higher expected weighted knowledge than an unskilled one's over many seeds.
- **Equal sessions.** The planner and the board run with any session lengths in `weekend.practiceSessionsMin` (60/60/60, 90/90/60, 45/45/45) and fill each to the reserve.
- **Disruption.** A red flag that removes a fraction of the session reduces the planned yields by about the same fraction, and rain applies the invalidation multipliers.
- **Rookie FP1.** A car with a rookie in FP1 gives the regular driver no FP1 driver-class gain; car-class items, including long run and tyre degradation data, come at close to full value (within the consistency factor); the obligation is met exactly the era's number of times per car in a 20-season run for every team; a sprint weekend is never used; a missed obligation produces the fine and the note.
- **Cheap against detailed.** Cheap and detailed resolution agree on K within 3 points and on setup loss within 0.03 s over 200 seeded weekends, per policy.

## 13. Plan impact

This lands in slice 4b: the model and plan loop in 4b.2, the board and plan screens in 4b.3. Estimated **about +1 session** (plus or minus 50 percent): the knowledge model and
the run-plan checks about 0.5, the two-car policies and A/B part tests about 0.25, the engineer planner (shared by the player and the AI) and cheap resolution about 0.25. Accepted: slice 4b becomes about 5.5-6.5 sessions,
the Season playtest moves from about 28-36 to about 29-37 sessions, Living world from about 32-41 to about 33-42 and the release candidate from about 40-53 to about 41-54.

The mandatory rookie FP1 rule (section 5a) adds about 0.2 session (the rule, the weekend list entry, the cost-of-running figure and the planner discount); it sits inside the ranges above.

Data: the era bundle gets `weekend.rookieFp1PerCar` (a list by season), `weekend.rookieMaxStarts` and `weekend.practiceSessionsMin` (both eras: 60, 60, 60 by the owner's equal-length rule; real era 1 was 90, 90, 60), the tyre-set allocation and session quality values; the fourteen items and their constants
go in a game-wide `data/practice-items.json`, each with {value, unit, source, confidence}, validated by `scripts/validate-data.ts`.

## 14. Decisions

**Decided by the owner (5 Dec 2026):**
- The engineers write the practice programme; the player sets priorities, policy and risk appetite.
- All three practice sessions are the same length.

**Answered by the owner (5 Dec 2026, 04:04):**
1. **Shown knowledge.** Percentages of believed values, with words and hidden as settings: **yes**.
2. **Truth reveal.** The post-race debrief shows believed against true: **yes**.
3. **New-career policy.** Owner reply (5 Dec 2026, 04:25): drop the fixed "mixed" default and let the chief engineer choose, with the player free to override; the owner also asked whether the chief engineer is the right person and wants the staff roles copied from a top team such as Mercedes. In that structure the owner of the programme is the **trackside engineering director** (doc 14, in preparation), not a "chief engineer". My recommendation: the policy for a new career is **the chief engineer's choice**, not a fixed "mixed". He picks from what the weekend needs (new parts to test: mixed; nothing to test: bracketed setup with split tyre work; two very different drivers: less shared setup work), says why in one line, and the debrief shows what the choice gained and cost. The player can override at any time. Reason: the sketch says policy changes coverage and not setup, so the best policy depends on what needs covering, and a backmarker with no new parts gains nothing from A and B part tests. **Accepted in substance; the job title follows the organisation design.**
4. **Placement and cost.** Inside slice 4b, about +1 session: **accepted** ("sure").
5. **Cost of testing.** Practice laps consume power-unit and gearbox life and tyre sets: **yes**.
6. **Sprint weekends** later as format data: **yes**.
7. **Hands-on override.** Kept: **yes**.
8. **The equal length.** 60 minutes for all three sessions in both eras: **yes**.

## 15. Honest limits

- **The yields, retentions and transfer shares are all D.** The only anchors are the session lengths and Komatsu's 90 percent. The sketch was tuned to that anchor, so the setup number is a calibration and not evidence.
- **The sketch is expected values** apart from the planner's skill noise. The real thing will have disruptions and the believed-versus-true gap. The coverage differences between policies are robust to the constants I tried; the setup differences (91, 90, 90) are not, and an earlier version of the sketch showed them in a different order.
- The mismatch between two drivers is a single number here; in the game it comes from the style traits of doc 09 and will not be symmetric.
- **The equal 60-minute sessions are a departure from real era 1** (90, 90, 60). It makes era 1 FP1 and FP2 a third shorter than the real ones, and the setup figure at the start of FP3 (85 percent) sits five points under the Komatsu anchor that came from the 90-minute era.
- The planner is greedy per slot. A real engineering lead thinks across sessions; a lookahead planner might do better, and the sketch does not say how much.
- Power-unit and gearbox life per lap, tyre allocation per era and the exact era 1 session rules (for example the extra set in the first part of FP1) are not modelled yet.

## Sources

- Formula1.com, 2021 start times (FP1 and FP2 traditionally 90 minutes, 60 from 2021, same as FP3). https://www.formula1.com/en/latest/article/2021-f1-grand-prix-start-times-confirmed-including-a-return-to-races.2yVK1PdBmoXkjGKdAr2C3e
- Crash.net, 2021 sporting regulations Article 32.1 (two free practice sessions of one hour). https://www.crash.net/f1/news/950499/1/f1-practice-sessions-set-be-one-hour-shorter-2021
- Autosport, what teams do during F1's most boring sessions (Komatsu: FP1, FP2, FP3 programme, drivers split across tyre pairings, "90% set up"). https://www.autosport.com/f1/feature/9496/what-teams-do-during-f1-most-boring-sessions
- Formula1.com, McLaren on shortened Friday practice (quicker garage turnarounds, reluctant to run 20-30 minute tests). https://www.formula1.com/en/latest/article/mclaren-explain-the-ongoing-adjustments-theyve-made-as-a-result-of-friday.15ItIiom3EPBavqLvRMYWH
- Motorsport.com, insider's guide to how an F1 race weekend works (baseline then comparison runs, long runs for degradation). https://www.motorsport.com/f1/news/insiders-guide-how-an-f1-race-weekend-works/6744616/
- Formula1.com, the beginner's guide to the F1 weekend (FP1 new parts, FP2 long runs and qualifying simulations, FP3 shorter runs). https://www.formula1.com/en/latest/article/the-beginners-guide-to-the-f1-weekend.5RFZzGXNhEi9AEuMXwo987
- Autosport, Williams trials experimental front wing (two cars, new against old, back-to-back in the same conditions). https://www.autosport.com/f1/news/146519/williams-trials-experimental-front-wing-in-practice
- Motorsport.com, Italian GP technical photos (Ferrari back-to-back floor tests in FP1, Aston Martin rake for correlation). https://www.motorsport.com/f1/news/italian-gp-f1-technical-photos/10366589/
- Formula1.com, Rob Smedley on correlation, aero rakes and flow-vis. https://www.formula1.com/en/latest/article.testing-explained-rob-smedley-on-correlation-aero-rakes-and-flow-vis-paint.5UTaH1q9iuQcXVjZXui3Fz.html
- Motorsport.com, Komatsu on what costs Haas Friday running (half of a standard Friday to understand an issue and where the car can run). https://www.motorsport.com/f1/news/the-surprise-factor-holding-haas-f1-team-back-at-race-weekends/10719223/
- Autosport, the critical 150-minute test facing F1 mechanics (Haas double-stop practice after FP3). https://www.autosport.com/f1/news/exclusive-behind-the-scenes-of-the-critical-150-minute-test-facing-f1-mechanics-every-race/10673500/
- Autosport, how the 2016 F1 tyre rules will work (13 dry sets, two race sets, a Q3 set of the softest, ten free sets). https://www.autosport.com/f1/news/122220/how-the-2016-f1-tyre-rules-will-work
- Motorsport.com, insider's guide to F1's tyre rules (13 dry sets per weekend in the current era). https://www.motorsport.com/f1/news/insiders-guide-what-are-f1s-tyre-rules/6885458/
