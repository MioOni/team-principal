# 09 Car setup: done by the driver and their side of the garage

Status: design, accepted by the owner on 5 Dec 2026 (placement, parameter set and default delegation level, see section 1). Not built. Written after the owner's request on 5 Dec 2026, which came with a screenshot of the setup screen of
F1 Manager 2024 (reference only, not stored in the repo; its notes are in section 2).

## 1. Decisions (owner, 5 Dec 2026)

- The player can set the car up by hand. The screen needs at least the items in the reference screenshot (section 2).
- It must be realistic: the setup is done by the **driver and their respective side of the garage**. Each car has its own garage side with its own
  engineers and mechanics, and each driver has their own setup. The player is the team principal, not the person who owns the optimum.

- **Placement (owner, 5 Dec 2026, took the default):** slice 4b after Car and R&D, about 3.5-4.5 sessions (section 12). No early Setup Lab prototype for now; it stays available as an option.
- **Parameter set (owner, 5 Dec 2026):** the nine in section 6 are right for version 1. A tenth, **platform stiffness**, was accepted the same day with the platform design (`10-platform-kerbs-grip-design.md`), so version 1 has ten.
- **Default control level (owner, 5 Dec 2026, "okay" to my default):** a new career starts supervised for the first season, so the loop teaches itself, then the player chooses.
- **Circuit sheets against the solver (owner, 5 Dec 2026, "yes" to my suggestion):** the solver wins (section 7). The three ratings the solver cannot yet produce (kerb riding, ride-height sensitivity, mechanical grip) become derived outputs; how is designed in `10-platform-kerbs-grip-design.md` (accepted 5 Dec 2026).

## 2. What the reference screen contains

From the screenshot (F1 Manager 2024, a game; its numbers are game values, not real ones):

- Tabs: **Tyres**, **Car Parts**, **Car Set-Up**, **Run Plan**, with a "time to configure" counter (about 26 s) and a warning when the plan is longer than the session time left.
- Car set-up sliders: **front wing angle**, **rear wing angle**, **anti-roll distribution** (shown as 6:4), **tyre camber**, **toe-out**. A "highest satisfaction set-up" readout and a Revert button.
- A driver panel, "Driver set-up satisfaction": five bars, **oversteer, braking stability, cornering, traction, straights**, each with an optimal band
  and markers for current, previous and best, plus an overall percentage. Its help text says testing on track narrows the optimal range.
- Driver progress: **track acclimatisation**, **car parts knowledge**, **set-up satisfaction**, **driver preparation**.
- Confirm button, session clock, session paused state.

What is good in it and worth keeping: the five feedback channels, the optimal band that narrows with running, the driver's progress with the track and the car,
the time cost of changes against the session clock. What we do differently: the band is the engineer's estimate with a confidence, not the true optimum, and the
percentage is the last run's reading with a range (our information pillar, doc 08 section 10). Our screen is our own layout.

## 3. How it works in a real team

- **The driver is the main sensor.** Mercedes' senior race engineer calls the driver the most sensitive sensor on the car, and setup work leans on driver
  feedback together with telemetry. [S: Sportskeeda on Bonnington; F1.com insider's guide]
- **Two engineers per car lead the work.** The race engineer is the link between team and driver and runs the programme. The performance engineer is deeper in
  telemetry and simulation and advises the driver. Mercedes counts five trackside engineers per car (race, performance, controls, engine performance, engine
  systems). [S: Mercedes AMG F1; Red Bull]
- **Few changes at a time.** Engineers can change as many parameters as they like, but the more they change the harder it is to tell what each did. Between
  sessions about five to ten parameter changes are typical. [S: Mercedes AMG F1]
- **Small steps near a good balance.** Sweeping package changes make the driver relearn the car. [S: Autosport, how to work with your engineer]
- **Simulator first, track second.** Teams run a driver-in-the-loop simulator for a baseline and quick tests, but it does not predict the track perfectly (wind, tyre behaviour and new-part correlation differ), so the team adapts in FP1. [S: F1.com; TechRound]
- **Drivers differ.** Identical setups are rare because drivers prefer different handling; one tolerates instability and loads the front tyres, another wants a stable, understeering car. [S: TechRound]
- **Practice is three sessions** on a traditional weekend: FP1 and FP2 on Friday, FP3 on Saturday. In the 2014-2019 period they were 90, 90 and 60 minutes; from 2021 all three are 60 minutes (sources in `11-practice-programme-design.md`). **In the game all three are 60 minutes in both eras** (owner rule, 5 Dec 2026), a deliberate simplification of real era 1. Mechanics change suspension and aero settings,
  some in session and the bigger ones between sessions. [S: Motorsport.com]
- **Parc fermé** starts when the cars first leave the pit lane in qualifying and lasts until the race. Setup is frozen. Allowed: tyre changes, tyre pressure
  checks, brake bleeding and minor front wing adjustment with existing parts. The front wing angle is the one adjustable piece of bodywork. [S: Motorsport.com; Red Bull]
- **Tyre rules shape the setup.** Pirelli issues a minimum starting pressure and a camber limit for events and the FIA checks them during the event (verified in the
  2018 French GP tyre document). [S: FIA and Pirelli] Reported separately: after qualifying Pirelli cannot require a camber change, so it can only move pressures.
  [S, single source: Eurosport, 2018; the page was geoblocked when re-checked on 5 Dec 2026, so treat this claim as unconfirmed]
- **Differential settings are cockpit controls** that the performance engineer works on with the driver. [S: F1.com, McLaren] Brake bias is also adjusted from the cockpit. [K, general knowledge, to verify for 2014-2019]
- **Practice has a typical shape.** FP1: check the car works, tyre temperatures and pressures, one long run, setup limited to fundamentals such as downforce or ride height. FP2: finalise brake, engine and torque maps, balance the car, run a simulated qualifying on the hardest then the softest compound, split drivers across compound pairs. FP3: fine-tune for qualifying with two sets of qualifying tyres and minimal setup changes. A Haas chief race engineer says the car should be about 90% set up at the start of FP3. [S: Autosport, 2019, Komatsu]

## 4. The idea in one paragraph

Setup is a conversation, not a slider panel the player owns. Behind every car there is a hidden ideal window (it depends on the circuit, tyre, temperature and the
driver's own style). The driver feels the car and reports on five channels with some noise. The race engineer and performance engineer turn that into change
proposals with a confidence. The mechanics carry the changes out, and each change costs session time. The player decides who sits in each seat, what the
weekend's programme is, how much freedom each garage side gets, and can step in and edit the sheet by hand. Hands-on is allowed and uses the same pipeline and the
same information limits: you see feedback and estimates, never the truth.

```
                     TEAM PRINCIPAL (you)
        programme priorities, policy between the two cars,
        who sits where, how much to delegate, optional hands-on
                              |
        +---------------------+----------------------+
        |   GARAGE SIDE A (car 1)       GARAGE SIDE B (car 2)   |   same structure, own people
        |                                                        |
   DRIVER  <-- feedback (5 channels, noisy) -->  RACE ENGINEER  (runs the programme, owns the setup sheet)
                                                  |        ^
                          change requests         v        | estimates + confidence
                                             PERFORMANCE ENGINEER (telemetry, simulation, time lost by phase)
                                                  |
                                             CHIEF MECHANIC + CREW (carry out changes, time cost, rare mistakes)
        shared: factory simulator and aero (correlation quality), tyre sets, track and weather data
```

## 5. Roles and what each one moves

| Person | Does | Skill or state that matters | Hidden from you |
|---|---|---|---|
| Driver | Drives the runs, reports on five channels, relearns after big changes, owns a preferred balance window | Technical feedback skill, confidence, ego and style, track acclimatisation, car knowledge | The true preferred window, how reliable today's report is |
| Race engineer | Runs the programme, chooses which change to try, talks to the driver | Skill, **rapport with this driver** (doc 08 section 9: sets convergence speed and feedback noise), workload | Their private model of the car, how sure they really are |
| Performance engineer | Reads telemetry, works on driver technique and cockpit controls (differential), estimates time lost per phase, checks the simulator against the track | Analysis skill, data quality, correlation with the factory | Whether the data is misleading |
| Chief mechanic and crew | Carry out changes, return the car to the track | Speed (time per change class), error rate, fatigue | |
| Factory simulator and aero | Starting setup for FP1, advice between sessions | **Correlation** between model and track (the same correlation risk as slice 4's R&D) | How wrong the baseline is |
| Team principal | Picks people and programme, sets the policy between cars, hands-on edits | Attention slots (doc 08 section 5) | |

McLaren's race engineer for Norris describes the split as driver-plus-spanners (race engineer, mechanical setup) and driver-plus-electronics (performance engineer). [S: F1.com] Teams differ on who owns what, so the game uses one split and keeps it simple.

Rule: both garage sides run the same pipeline with their own people, so two drivers in one team can converge at different speeds. Swapping an engineer from one side
to the other resets rapport.

## 6. The setup sheet

Version 1 has the five items from the reference plus four that a real car needs, plus **platform stiffness** (accepted 5 Dec 2026, doc 10: the one slider that trades ride-height stability and kerb tolerance against mechanical grip and response). Everything has a range, a step and a change-time class from the era bundle.

| Parameter | In the reference | Moves in the solver | After parc fermé starts (era 1) |
|---|---|---|---|
| Front wing angle | yes | Front downforce and drag, front share of downforce (aero balance) | **Adjustable** (minor adjustment, existing parts) [S] |
| Rear wing angle | yes | Rear downforce and drag, top speed | Locked |
| Anti-roll distribution (front:rear) | yes | Split of lateral load transfer: the model already has `rollTransferFrontShare`. More front share loads the front axle harder, so understeer | Locked |
| Tyre camber (front, rear) | yes | Peak grip per axle against a camber optimum, tyre wear and temperature. Limited by the Pirelli camber limit | Locked [S] |
| Toe (front, rear) | yes (toe-out) | Turn-in response (front toe-out), stability (rear toe-in), a little drag and wear | Locked |
| Ride height (front, rear) | no | Floor downforce and drag, bottoming risk. Much more important in era 2 (doc 06 section 13, porpoising) | Locked |
| Brake bias | no | Braking is limited by the weaker axle, lock-up risk, entry stability | Driver control in the cockpit [K] |
| Differential (entry, exit) | no | Exit traction against rotation | Cockpit control, adjustable [S] |
| Tyre pressures (front, rear) | in the Tyres tab | Grip against temperature and wear. Pirelli minimum starting pressure | Adjustable above the minimum [S] |
| Platform stiffness | no | Dynamic ride-height spread against mechanical grip, kerb tolerance and plank wear (doc 10) | Locked |

Later (not version 1): springs and dampers, brake cooling ducts, gearing. The "Car Parts" tab in the reference is R&D (slice 4a), not setup.
Era 2 changes the ranges and the sensitivities in the data, not the code.

## 7. Ground truth, feedback and estimates

**Ground truth (hidden).** For each (car, driver, circuit, tyre, conditions) there is an ideal window per setup parameter, not a point, with a few couplings
(a wing change shifts the best anti-roll split). The centre comes from the lap solver, not from a table. The width and the importance of each parameter come from the
circuit's character sheet (the 14 demand ratings, which we kept for this reason), for example `ride_height_sensitivity` narrows the ride-height window and
`traction_importance` raises the weight of the differential. The two circuits we have agree in order with the solver: Monteluce asks for downforce 10 against
Silverpine's 9, and the solver's best wing is 8.0 against 7.0.

**Circuit sheets against the solver (decided 5 Dec 2026, owner agreed).** The 14 demand ratings came from an AI draft and are unchecked; the solver is physics we tested and
cross-checked. They already agree in order (Monteluce wants more downforce than Silverpine on both), but not in number, and the two scales are not the same thing
(a 0-10 rating against a wing level where 5 is the baseline). Rule: for anything the solver can produce, the solver is the truth. The ideal wing centre comes from the solver's
best wing, and the demand rating shown in the game (scouting, circuit card) is derived from it so the two can never disagree. For things the solver cannot produce yet
(kerb riding, ride-height sensitivity, mechanical grip need), the sheet's ratings stay as the starting values, tagged D, until car model v2 gives the solver those terms
(the ride-height one matters most in era 2). The sheet also keeps its other jobs: width of each window, importance weights, and flavour text. A test checks that
sheet and solver rank all converted circuits in the same order and flags any that do not.

**Five channels, measured from the same lap.** They are the phases the lap solver already separates, so the driver's words and the engineer's "why am I slow?"
page come from the same numbers:

| Channel | Lap phase | Mostly driven by |
|---|---|---|
| Understeer / oversteer, split by slow, medium and fast corners | Entry and mid-corner, grip ratio front to rear | Fast corners: wings and ride height (aero). Slow corners: anti-roll split, toe, camber (mechanical) |
| Braking stability | Braking zones | Brake bias, rear toe, differential entry, balance under braking |
| Cornering | Mid-corner grip and confidence | Total downforce, camber, tyre pressure |
| Traction | Exit, acceleration zones below the power limit | Differential exit, rear wing, rear tyre pressure, anti-roll split |
| Straights | Top speed against drag | Wing angles, ride height, toe |

Splitting the balance channel by corner speed is what lets a player reason like an engineer: "understeer in the slow corners but fine in the fast ones" points at
mechanical settings, not at the wings.

**What the driver reports.** For every channel a signed value (too much, too little, about right) with an intensity word, taken from the true error plus:
the driver's bias (style, ego), noise that shrinks with technical skill and with laps on the track, and an extra penalty right after a big change. The player never
sees the number. The report refers to the last run only (fuel, tyre state and track evolution have moved since).

**What the engineers estimate.** A running estimate of the ideal window, kept as centre and width. Each run updates it, and the width falls with informative laps,
good rapport, good data and few simultaneous changes. This is the "optimal band" on the screen, labelled as an estimate. The simulator gives the starting estimate for
FP1 with an error set by the correlation. A wrong correlation means the band starts off-centre and the engineers can chase it.

**Attribution.** If several parameters change at once, the engineers cannot tell which one caused the change in feedback: the estimate update is spread over the changed
parameters and its noise grows with their number. This is the real reason to change few things at a time. [S: Mercedes]

**Driver adaptation.** A big change in one step costs the driver relearning time (a short dip in confidence and lap quality). Small changes near the optimum
cost almost nothing. [S: Autosport]

## 8. Time, tyres and the weekend

- **Sessions.** Three of 60 minutes in both eras, by the owner's equal-length rule (`weekend.practiceSessionsMin` in the era bundle, see section 3 and doc 11). The programme is a list of runs. Each run has tyres, fuel, a number of laps and a
  purpose (setup test, tyre evaluation, long run, qualifying simulation, race simulation). **The engineers write the programme** (owner rule, 5 Dec 2026): the player sets priorities, the two-car policy and the risk appetite, and the plan screen shows the proposed run list with total time against the session, as in the reference. Doc 11 section 10 has what the player can edit at each delegation level.
- **Change time classes** [D, to tune]: quick (wing flap angle, tyre pressures, and the cockpit controls brake bias and differential), short (anti-roll, toe),
  long (camber, ride height), heavy (springs and dampers, between sessions only). Crew speed scales the times.
- **Tyre sets are limited.** Setup testing competes with tyre learning and long runs for the same sets, the real trade-off.
- **Parc fermé.** From the start of qualifying the sheet is frozen except what section 6 allows. The last big decision is therefore the compromise between qualifying
  and race trim at the end of FP3. The front wing angle and tyre pressures (above the Pirelli minimum) are the late levers.
- **Two cars.** Each side runs its own programme. Team policy: **shared direction** (the cars try complementary changes and share results: both converge faster, but
  the setup tends toward a compromise), **independent**, or **split programme** (one car runs setup experiments while the other does the long run). Copying the team-mate's
  sheet is a starting point with a mismatch penalty that grows with the difference between the two drivers' windows. A dominant number-one driver can skew the shared direction
  (doc 08 section 9).
- **Weather and lost running** (rain, red flags) cut the practice time, and the setup comes out less converged. Dry setup only for now (wet is parked).

## 9. How much you do yourself

Four levels per car, the same four as the rest of the management design (doc 08 section 5):

| Level | What happens | Cost to you |
|---|---|---|
| Autonomous | The race engineer runs everything, including the qualifying and race compromise. You see the result and the engineer's report | None |
| Delegated (default) | The engineer runs it and presents a final recommendation with confidence. You can veto | A glance |
| Supervised | The engineer proposes each change. You approve, change or refuse it at each run review | A slot per car per session [D] |
| Hands-on | You edit the sheet between runs on the setup screen. Mechanics carry out your changes, the driver tests them, feedback comes back as usual | A slot per car per session [D], and you read feedback yourself |

Hands-on is real control with no shortcut. A good reader of feedback can beat a weak engineer. A careless one can wreck a weekend: big changes, many at once, and a
driver who loses confidence. Overriding the engineer and being wrong costs rapport and morale, more under a blame culture (doc 08 section 11). Being right
raises trust. You cannot be in both garages at once: running both cars hands-on uses most of your weekend attention.

## 10. The setup screen (our own layout)

Same job as the reference, different content:

- Left: **Tyres**, **Car setup**, **Run plan**, with "time to configure" and "session time left", and a conflict warning when the plan does not fit.
- Car setup panel: a slider per parameter with a marker for **your current value**, **previous**, **best run so far**, and the engineer's **estimated optimal band** with its
  confidence. The band is wide at the start and narrows as evidence arrives. Parameters locked by parc fermé are greyed with the reason.
- Driver panel: the five channels as the driver last described them, in words and bars with a range, and the overall **satisfaction of the last run** with its uncertainty.
  Progress: track acclimatisation, car knowledge, rapport with the race engineer, confidence.
- Engineer panel: the proposed change list with expected gain and confidence, and "why": the phase where time is lost, from the telemetry.
- Buttons: Revert (also costs mechanic time), Send to garage, Confirm run. Rights: layout and wording are ours.

## 11. Physics changes needed (car model v2)

The lap solver today assumes a perfectly balanced car: lateral capacity is the sum of the two axle capacities. That is the best case and has to become the ideal, with setup
costing time. Changes, each with a Python cross-check as in slice 1:

1. **Separate wing levels**, front and rear, replacing the single level (the lab keeps a "both" slider). Downforce balance moves with them.
2. **Axle-limited cornering.** At a given lateral acceleration each axle must supply its share of the force. The corner is limited by the weaker axle in proportion to its
   share, so imbalance costs speed (understeer if the front saturates first, oversteer if the rear does). When the balance is ideal this equals today's result, so all
   current numbers hold.
3. **Axle-limited braking and traction**, driven by brake bias and differential, with the same property (ideal equals today).
4. **Camber, toe, pressure** as per-axle grip multipliers around an optimum, plus wear and temperature terms for the tyre model.
5. **Ride height** as a downforce and drag term (era 1 mild, era 2 strong with the bottoming risk).
6. **Phase time-loss split**: lap time lost against the ideal in each of braking, entry, mid-corner, exit and straight. This feeds the five channels, the engineer's report and the AI model.
7. A **driver-confidence term** on top of the physics loss: poor balance raises lap-time scatter and error probability inside the ranges already in the data (doc 08 section 9).

Constants are design values ([D]) until calibrated; we found no public source for how many tenths a mis-set car loses. Target to tune against: a well-set car loses
almost nothing, a badly set one loses several tenths.

## 12. Plan impact (accepted 5 Dec 2026)

This request moves **practice programmes out of the parking lot**: a minimal version (three sessions, a run plan, tyre sets, change times, parc fermé) is needed.
Qualifying stays minimal but must exist as the point where the sheet freezes. New **slice 4b: Car setup** after the R&D slice, in four steps:

| Step | Content | Size |
|---|---|---|
| 4b.1 Car model v2 | Section 11, Python cross-check, lab extended with the new sliders | about 1 session |
| 4b.2 Setup loop | Hidden windows, driver feedback, engineer estimator, attribution, adaptation, run plan, parc fermé, two-car policy, deterministic seeds, the AI model | about 1 to 2 sessions |
| 4b.3 Setup screen and practice UI | Section 10, run plan, session clock | about 1 session |
| 4b.4 Race and qualifying use the setup | Phase losses and confidence feed lap time and scatter | about 0.5 session |

Total about 3.5 to 4.5 sessions, plus or minus 50%. If accepted, the "Season" playtest moves from about 23 to 30 sessions to about 27 to 34, the release candidate from
about 34 to 47 to about 38 to 51.

**Option for earlier testing (not yet decided): a "Setup Lab" prototype** built from 4b.1 and a thin 4b.2 on top of the existing Lap Lab, before slice 2. It would test the
riskiest design question, whether a feedback-driven setup loop is clear and fun, with no race sim needed, because the speed profile is already keyed by setup (doc 06 section 2).
Cost about 2 sessions, taken out of 4b, so the net cost is small.

## 13. Two resolutions, same rules

- **Detailed** (your cars, on screen): the loop above, run by run.
- **Cheap** (AI teams' weekends, fast-forward): sample the final setup error from a distribution set by the same factors (engineer skill, rapport, correlation, driver feedback quality, practice time lost). No per-run simulation.
- **Consistency test:** run the detailed loop 1,000 times for a spread of garage sides and check the cheap model's distribution matches (mean and spread within tolerance). AI follows the same rules as the player.
- Everything random draws from named seeded streams (setup noise has its own stream). Same seed, same weekend. No clock and no `Math.random`.

## 14. Tests and exit criteria

- **Ideal is free:** with the ideal setup the solver reproduces today's lap times to 0.001 s on both circuits (so slice 1 numbers survive).
- **Imbalance costs time and is signed:** front-heavy balance gives understeer in the channels and a time loss, rear-heavy the opposite; the loss grows with the error.
- **Feedback truth test:** the sign of each channel report agrees with the true error at the designed rate (default about 75% or better at average skill) and never contradicts a large error.
- **Attribution:** with more simultaneous changes, the engineer's estimate error is larger.
- **Parc fermé:** locked parameters cannot change after qualifying starts. Front wing angle, pressures above the minimum, brake bias and differential can.
- **Convergence targets [D, tune]:** an average garage side ends FP3 within about 0.1 to 0.2 s of the available gain. A weak driver and engineer pairing leaves 0.3 s or more.
  A random-change hands-on player does worse than the delegated average.
- **Rapport and correlation matter:** higher rapport converges faster, a worse correlation starts the band further off.
- **Cheap model matches the detailed loop** (section 13). **Radio truth:** every engineer message matches the sim state it describes (doc 08 section 13).
- **Determinism:** same seed gives the same weekend.

## 15. Open questions (each with a default)

| # | Question | Default |
|---|---|---|
| 1 | Where does setup land? | **Decided 5 Dec 2026:** slice 4b. Setup Lab prototype stays an option |
| 2 | Version 1 parameter set | **Decided 5 Dec 2026:** the nine in section 6 plus platform stiffness (ten), springs and dampers later |
| 3 | Default delegation level for a new career | **Decided 5 Dec 2026:** supervised for the first season, then the player's choice |
| 4 | Qualifying and race trim: one sheet or two? | One sheet, frozen at the start of qualifying, with front wing and pressures as the late levers (era 1 rules) |
| 5 | Brake bias as a cockpit control: confirm for 2014-2019 cars (the differential is confirmed as a cockpit control) | Treat as a driver control until checked |
| 6 | How much does the driver's own style move the window (a preference, a hidden trait)? | Three style traits (front-end bite, stability, aggression), set at creation, visible only as feedback |
| 7 | Circuit demand sheets (AI-drafted, 0-10) against the solver: downforce_needed is 9 (Silverpine) and 10 (Monteluce) but the solver's best wing is 7.0 and 8.0 | **Decided 5 Dec 2026:** the solver wins (section 7); derived ratings designed in doc 10 |

## Sources

- Mercedes AMG F1, how do you set up a Formula One car. https://www.mercedesamgf1.com/news/how-do-you-set-up-a-formula-one-car
- Mercedes AMG F1, the trackside engineers. https://mercedesamgf1.com/news/insight-the-trackside-engineers
- Autosport, how to work with your engineer. https://www.autosport.com/engineering/feature/8072/how-to-work-with-your-engineer
- Autosport, what teams do during F1's most boring sessions (Haas, Komatsu, 2019). https://www.autosport.com/f1/feature/9496/what-teams-do-during-f1-most-boring-sessions
- F1.com, preparing a car through practice. https://www.formula1.com/en/latest/article/the-insiders-guide-to-preparing-a-car-through-practice.5xWpgp8nsTh6PCowm7bDEE
- Motorsport.com, how an F1 race weekend works. https://www.motorsport.com/f1/news/insiders-guide-how-an-f1-race-weekend-works/6744616/
- Motorsport.com, what is parc fermé. https://au.motorsport.com/f1/news/what-is-f1-parc-ferme-police/6863923/
- Red Bull Racing, Bulls' guide to parc fermé. https://redbullracing.com/int-en/bulls-guide-to-parc-ferme
- Eurosport, Pirelli orders teams to increase tyre pressures (2018; geoblocked on re-check, claim about camber after qualifying unconfirmed). https://www.eurosport.com/formula-1/pirelli-orders-teams-to-increase-tyre-pressures_sto6980905/story.shtml
- FIA and Pirelli, 2018 French GP tyre document in the race director's note (minimum starting pressure, camber limits, FIA checks; end-of-straight camber limits -3.50 front and -2.00 rear that weekend). https://www.fia.com/sites/default/files/2018_french_grand_prix_-_race_directors_note3.pdf
- Sportskeeda, Mercedes engineers on the driver as the most sensitive sensor. https://www.sportskeeda.com/f1/news-mercedes-engineers-call-f1-drivers-important-part-car-setup
- F1 Manager 2023 setups guide (the five feedback channels in the series). https://www.f1manager.com/2023/news/f1r-manager-23-setups-guide
- TechRound, same car different driver (simulator results still checked in practice). https://techround.co.uk/tech/same-car-different-driver-the-tech-behind-f1s-custom-set-ups/
