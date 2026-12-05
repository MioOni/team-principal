# 11 Practice programme and the knowledge board

Status: design proposal, 5 Dec 2026. Not built, not yet accepted (decisions in section 14). Written after the owner asked for a runtime of everything a team does across the
three practice sessions (best setup, long-run data, qualifying setup, fuel usage, new-part tests and so on), each with a knowledge percentage that rises as data comes in, and
the choice of putting both cars on the same problem or splitting their programmes.

Companion to doc 09 (setup loop, the hidden ideal window, the engineer's estimate band) and doc 10 (platform, kerbs, wear). Doc 09 designed one item, setup. This doc generalises
it: setup is one row of a **knowledge board** with fourteen rows, and the practice programme is how a team spends a fixed amount of track time on them.

## 1. The idea in one paragraph

Practice is a budget, not a list of laps. A weekend has 240 minutes of track time per car (era 1: 90 + 90 + 60), a limited number of tyre sets, and a garage that needs minutes
between runs. The team wants to know a dozen different things by Saturday afternoon, and every run teaches a few of them a little. Each thing the team wants to know is a **knowledge
item** with a percentage. The percentage is the share of the team's initial uncertainty about that item that the data has already removed. The percentage rises with laps of the right
kind, falls when the conditions or the car change under it, and is worth something because every item improves a specific decision (a lap time, a fuel margin, a stint length,
whether a new part goes on the car). With two cars the team chooses a **policy**: same problem on both cars, split programmes, or a mix. The sketch in section 8 says the choice
matters more for coverage (tyres, parts) than for the setup itself.

## 2. What real teams do (facts)

- **Three sessions.** In 2014-2019 FP1 and FP2 were 90 minutes and FP3 was 60. From 2021 all three are 60 minutes. [S: Formula1.com start times; Crash.net sporting regulations]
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
| Setup run | 4-6 | Setup 3.0 per lap, maps, evolution | 0.25 |
| Bracketed setup run | 4-6 | Same, but the two cars run opposite sides | 0.25 |
| Long run | 9-16 | Fuel 1.4, setup 1.0, maps, rivals, tyre data 2.0 | 1.0 |
| Qualifying simulation | 3 | Quali setup 3.0, maps, evolution, driver | 1.0 |
| Tyre run | 4-6 | Tyre data 2.2, a little setup | 0.5 |
| Pit stop practice | per stop | Pit 3.0 | 0 |
| Practice start | per start | Start 2.0 | 0 |

The practice tyre budget is about 8 sets per car: 13 minus 2 kept new for the race minus 3 for qualifying [D, derived from section 2]; scrubbed sets can be reused.

## 6. The two-car policy

| Policy | What it means | Strength | Weakness |
|---|---|---|---|
| **Shared** | Both cars run the same programme at the same time | Most setup information per hour when the drivers are alike; the simplest to read | Each compound and part is covered once; tyres and parts are the thin spots |
| **Bracket** | Setup runs on opposite sides of the engineer's best guess | Faster slope reading, so faster convergence | Needs two drivers with comparable preferences; the one who gets the worse side loses a lap or two |
| **Split** | Different programmes on each car (one on setup, one on tyres and parts, say) | Best coverage: each compound, each part gets its own car | Setup information crosses at only 1 - mismatch, so setup converges slower |
| **Mixed** (recommended default) | Part tests as a pair (A and B), bracketed setup runs, long runs on different compounds, qualifying work shared | Coverage and convergence together | The most planning, so it needs a good chief engineer |

The policy is a property of the plan (a plan is the list of runs per car per session, with the two cars' blocks aligned in time). The player can set it per session, per item
("fuel and tyres: split; setup: shared"), or let the engineer choose. The same policy rules apply to the AI.

## 7. Default programme (mixed policy, era 1)

This is the sketch's mixed plan for Silverpine (lap time 94 s). Times are minutes into the session. The sketch plans about 75-92 percent of each session (FP1 92, FP2 74, FP3 92), because red flags, traffic,
repairs and reruns take the rest; a team that fills 100 percent of the plan has no slack.

| Session | Car 1 | Car 2 |
|---|---|---|
| **FP1** (90) | 0-7 installation (2 laps) · 7-32 two part runs (A) · 32-60 two bracketed setup runs on mediums · 60-79 long run, mediums, 9 laps · 79-83 pit practice, start | 0-7 installation · 7-30 two control runs (B) · 30-58 two bracketed setup runs on mediums · 58-77 long run, **hards**, 9 laps · 77-81 pit practice, start |
| **FP2** (90) | 0-10 qualifying simulation, softs · 10-24 bracketed setup run · 24-36 part run (A) · 36-63 long run, mediums, 14 laps · 63-67 pit practice, start | 0-10 qualifying simulation, softs · 10-24 bracketed setup run · 24-35 control run (B) · 35-62 long run, **hards**, 14 laps · 62-66 pit practice, start |
| **FP3** (60) | 0-23 two setup runs · 23-34 tyre run, **softs** · 34-54 two qualifying simulations · start practice | 0-23 two setup runs · 23-34 tyre run, **hards** · 34-54 two qualifying simulations · start practice |

The runtime on screen is the same table as a timeline per car with the knowledge board beside it (section 10).

## 8. What the sketch says

`python/practice_model_sketch.py` encodes sections 3-6 with the constants above and no randomness (expected values). It is a design sketch, not the implementation, and every number in it is D.
Mixed policy, car 1 (car 2 within 2 points unless shown):

| Item | Start | After FP1 | After FP2 | After FP3 |
|---|---|---|---|---|
| Race setup | 50% | 80% | 87% | 90% |
| Quali setup | 33% | 33% | 57% | 77% |
| Tyres soft / medium / hard | 23 / 23 / 23% | 23 / 61 / 51% | 45 / 76 / 70% | 73 / 78 / 75% |
| Fuel | 38% | 77% | 89% | 89% |
| New part (A/B pair) | 29% | 65% | 73% | 73% |
| Maps | 38% | 58% | 72% | 78% |
| Driver acclimatisation | 60% | 74% | 82% | 85% |
| Pit crew | 67% | 76% | 82% | 82% |
| Track evolution | 23% | 46% | 56% | 74% |
| Rivals | 33% | 48% | 63% | 63% |

Findings:

1. **Race setup lands at about 87 percent at the start of FP3 and 90 percent at the end**, close to the Komatsu anchor ("90% set up" at the start of FP3). The constants were tuned to it, so
   this is a calibration, not a result.
2. **Policy changes setup by 1-3 points and coverage by 8-16.** At the end of FP3 (mismatch 0.35): setup 91 percent shared, 90 mixed, 88 split; hard tyre 57 shared against 75-78
   mixed and split; soft tyre 67 against 73; the new part 65 against 73 (car 1). Shared is good at the thing everyone thinks about and thin everywhere else.
3. **The more the two drivers differ, the more split costs on setup.** Mismatch 0.15: setup 91 / 89 / 91 (shared / split / mixed). Mismatch 0.60: 89 / 86 / 88. Shared and mixed hold up;
   split pays.
4. **A weak engineer pairing (quality 0.7)** costs about 3 points of race setup and 5 of qualifying setup; poor factory correlation costs about 1 point by the end of FP3 because the
   on-track data overwhelms the carry-in. Correlation hurts early, and most of all when it is believed (section 9).
5. **Time is the scarce input and is not all used.** The plan uses 83/81, 67/66 and 55/55 minutes of 90/90/60 on the mixed plan. Adding runs adds information, but every run costs tyre
   sets (7.5 of 8 used), and the reserve is what absorbs a red flag.

Not in the sketch yet: the believed-versus-true split, disruptions (red flags, rain), invalidation events, per-part items, power-unit and gearbox mileage per lap, randomness, the AI's plan chooser.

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

- **Practice plan (before each session).** A run list per car, with total time against the session (the reference game does the same), tyre sets used against the budget, and the
  predicted board at the end of the session for the plan as it stands. The policy chooser sits at the top. Hands-on editing is allowed; the plan can be changed during the session
  from the pit wall when it is hands-on or supervised.
- **Knowledge board.** Fourteen rows, per car, with the percentage (or word), the arrow since the session started, and the decision it feeds. A row can be pinned as a priority. A
  falling percentage carries its reason ("track evolution", "new floor fitted").
- **Debrief.** After each session and after the weekend: what was learned, what is still thin, the believed-against-true view after the race.
- **Meetings (doc 08).** The principal's choice is structural: the policy, the priorities, the risk appetite. Engineers propose plans; the player does not have to place every lap.

**Delegation** (doc 09 section 9): hands-on = the player edits the run list; supervised = the chief engineer proposes the plan, the player approves or edits; delegated = the engineers run the programme and the player sees the board and the debrief, with priorities as the only input; autonomous = a summary after the weekend.

## 11. AI teams

- **Plan chooser (detailed resolution).** The AI team builds the plan by a greedy rule: at each point, pick the run type with the highest value per minute (value = the decision-gain of the lowest-K items it improves,
  from the table in section 3) subject to the session time, tyre sets and policy. The policy comes from a team trait (shared, split, mixed, plus risk appetite) set at creation, and the chief engineer's quality decides how well the plan fits.
- **Mistakes and personalities.** Poor engineers skip important items (fuel and pit are cheap to neglect), over-test parts, or put the wrong compound on the wrong car. Under-funded teams have fewer new parts to test and less tunnel time behind their carry-in (doc 08), so their part items start lower and there are fewer of them.
- **Cheap resolution.** For AI teams off screen the simulator does not run laps. It applies the same yields and transfers per block, with the noise terms, and returns the board. A consistency test (section 12) holds the cheap and detailed paths together.

## 12. Tests

- K is in [0, 1], increases with information, and the same seed gives the same weekend (determinism).
- **Carry-in does not decay; on-track information does.** A session boundary with no run changes K only through the retention of what was gathered.
- **Transfer limits.** With mismatch 0, shared and one car with double the laps give the same setup K; with mismatch 1, a driver-class item gets nothing from the other car; part runs with and without a control car differ by the A/B multiplier.
- **Knowledge to lap time.** A Monte Carlo on the solver draws setup errors with variance (1 - K) x uninformed variance and checks that the mean lap-time loss is about (1 - K) times the uninformed loss within a tolerance (the quadratic-loss assumption holds in the solver).
- **Calibration.** Over many seeded weekends, items the engineer shows at 80-90 percent have true remaining uncertainty near 10-20 percent for a normal engineer, and above that for an overconfident one.
- **Budgets.** The plan's minutes do not exceed the session, tyre sets do not exceed the budget, and the UI warns before the player runs out.
- **Disruption.** A red flag that removes a fraction of the session reduces the planned yields by about the same fraction, and rain applies the invalidation multipliers.
- **Cheap against detailed.** Cheap and detailed resolution agree on K within 3 points and on setup loss within 0.03 s over 200 seeded weekends, per policy.

## 13. Plan impact

This lands in slice 4b: the model and plan loop in 4b.2, the board and plan screens in 4b.3. Estimated **about +1 session** (plus or minus 50 percent): the knowledge model and
the run-plan checks about 0.5, the two-car policies and A/B part tests about 0.25, the AI plan chooser and cheap resolution about 0.25. If accepted, slice 4b becomes about 5.5-6.5 sessions,
the Season playtest moves from about 28-36 to about 29-37 sessions, Living world from about 32-41 to about 33-42 and the release candidate from about 40-53 to about 41-54.

Data: the era bundle gets `weekend.practiceSessionsMin` (era 1: 90, 90, 60; era 2: 60, 60, 60), the tyre-set allocation and session quality values; the fourteen items and their constants
go in a game-wide `data/practice-items.json`, each with {value, unit, source, confidence}, validated by `scripts/validate-data.ts`.

## 14. Decisions for the owner (each has a default)

1. **Shown knowledge.** Percentages for all items, believed values (the engineer's), with words and hidden as settings (default: percentages).
2. **Truth reveal.** The post-race debrief shows believed against true (default: yes).
3. **New-career policy.** Mixed, chosen by the chief engineer at the supervised level, the player free to change (default: yes).
4. **Placement and cost.** Inside slice 4b, about +1 session (default: accept).
5. **Cost of testing.** Practice laps consume power-unit and gearbox life and tyre sets, so over-testing has a price (default: yes, to be designed in 4b.2 with the era's component limits).
6. **Sprint weekends** (one practice session) are left for later as format data (default: later).

## 15. Honest limits

- **The yields, retentions and transfer shares are all D.** The only anchors are the session lengths and Komatsu's 90 percent. The sketch was tuned to that anchor, so the setup number is a calibration and not evidence.
- **The sketch is expected values.** The real thing will have noise, disruptions and the believed-versus-true gap; the policy findings (coverage over setup) are robust to the constants I tried, but I have not tested every combination, and the gap of 1-3 points on setup is small enough that tuning could flip its sign.
- The mismatch between two drivers is a single number here; in the game it comes from the style traits of doc 09 and will not be symmetric.
- Era 2 session lengths (60 minutes each) cut the plan by a third; the board and the policy rules are data-driven, but the era 2 yields are not yet tuned.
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
