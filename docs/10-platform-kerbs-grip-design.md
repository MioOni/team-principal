# 10 Ride platform, kerbs and mechanical grip

Status: design, **accepted by the owner on 5 Dec 2026** (all five decisions in section 13, "yes"). Not built. Written after the owner confirmed that the solver wins over the
AI-drafted circuit sheets (doc 09 section 7) and asked how to implement kerb riding, ride-height sensitivity and mechanical grip, including kerbs that damage
the car and team design choices that stop a car riding the kerbs or change its ride height.

## 1. The idea in one paragraph

Ride height, kerb riding and mechanical grip are one system: the **ride platform**, meaning how the car's height and attitude move over a lap. Downforce
depends on the platform (ride height sets how much the floor and wings work). The platform is set by the setup (static ride height, stiffness) and moved by speed,
braking, fuel, tyre pressure and bumps. Kerbs and bumps push on it. Too low or too stiff and the car bottoms out, wears its plank, loses grip over bumps and
cannot use the kerbs. Too high or too soft and it is safe but slow. The car's design (set in R&D) decides how wide that window is. So we model **one platform**, with three
things falling out of it: a lap-time effect (solver), a damage and wear risk (race sim), and information the engineers report (setup loop). The three circuit ratings
(ride_height_sensitivity, kerb_riding_importance, mechanical_grip_importance) become **outputs of that model**, not inputs.

## 2. What real F1 does (facts we build on)

- **The plank.** Every car carries a plank, 10 mm thick when fitted, with 1 mm of permitted wear (9 mm minimum). More wear means disqualification. [S: Autosport; Hagerty; Wikipedia]
  It was introduced in 1994 after Imola and until 2023 produced only two disqualifications, both in 1994; since then Hamilton and Leclerc (US GP 2023), Hamilton (China 2025),
  Hulkenberg (Bahrain 2025) and Norris and Piastri (Las Vegas 2025) have followed. [S: Autosport; Motorsport.com]
- **Teams plan ride height around plank wear, and tyre wear, fuel load and kerb strikes are the circumstances that disturb that plan.** [S: Autosport]
- **Lower is faster, until the ground says no.** Ground-effect cars need to run as close to the surface as possible, which brings low ride heights and stiff suspension; a bumpy circuit
  such as COTA forces a trade between running low and avoiding floor wear. [S: Autosport] The FIA's Nikolas Tombazis said the 2022 generation turned out extremely sensitive to ride height, so teams had to run very low and stiff. [S: Motorsport.com]
- **Before 2022**, most cars ran a nose-down rake, which put the wear on the front of the plank; less dive under braking allows a lower front ride height. [S: Motorsport.com; The Race]
- **Kerb riding needs a soft, high enough car.** One team's kerb problems were put down to having to soften the suspension and probably raise the ride height to cope with a bumpy surface and ride the kerbs,
  with a worse response for the driver as a result. [S: Motorsport.com] On Imola's kerbs, lower 2022 cars risked floor damage, and the likely result was that drivers treat kerbs with more respect. [S: Motorsport.com]
  Raised "sausage" kerbs are described as a hazard to the chassis. [S: The Race, Gary Anderson]
- **Springs and dampers matter for kerbs.** Springs are an underrated part of effective kerb riding, and any movement of the chassis over a kerb needs good damping so the car does not keep oscillating. [S: Autosport]
  An era 1 example of a design choice here: interconnected suspension (FRIC) was described as helping aerodynamic grip and letting the driver be more aggressive over the kerbs. [S: F1.com]
- **Stiff suspension costs grip, mostly in slow corners.** A passive stiff arrangement reduces tyre grip, particularly in slow corners where there is less aero load. [S: Autosport]
  Mechanical grip is about being sympathetic to the tyre and allowing some compliance. [S: Autosport] It matters most at slow circuits and in slow corners (a fan glossary says below about 130-150 km/h; weaker source). [S, weak]
- **Ride height drifts during a race.** Lower tyre pressures near the end of a tyre's life give a lower ride height. [S: Autosport] Fuel burn raises the car. [K]
- **Parc fermé.** Cars have been pulled out of parc fermé to change ride height and started from the pit lane. [S: Autosport]
- **Teams differ in design.** One team's ability to run low without porpoising was put down, probably, to its floor design and more compliant rear suspension, which made plank wear its limit rather than bouncing. [S: The Race, Mark Hughes] Another's
  ride-height problems after a China disqualification overshadowed its season, and revised suspension geometry was a fix. [S: The Race] A less stiff floor lets a team be more aggressive with its front ride height, since there is less worry about porpoising and plank wear. [S: Motorsport.com]
- **Rules get closed by directive.** The FIA removed a loophole that allowed extra protective skids, so teams had to take more ride-height margin. [S: Motorsport.com] Sacrificial titanium skids are allowed within strict rules. [S: Motorsport.com]
- **Harder kerbs wear steel skid blocks more.** A very rough circuit with big kerbs wears them much more than a smooth one. [S: The Race]
- **Suspension must be strong enough for kerbs.** Over kerbs at high speed the suspension has to be strong and stiff to take the loads without damage. [S: Mercedes AMG F1]

No public source gives kerb impulse sizes, ride-height compression, or wear per strike. Those numbers are design values (tag D), tuned to behave as the facts above say.

## 3. The chain (one platform, three effects)

```
 SETUP and CONDITIONS                       PLATFORM (per 5 m sample)                       EFFECTS
 static ride height F/R  ----\
 platform stiffness      -----+-->  dynamic ride height F/R  --> aero factor (downforce, drag, balance)  --> LAP TIME (solver)
 speed, braking, fuel,   ----/       and its variation           stall / porpoising (era 2)               --> DRIVER FEEDBACK (setup loop)
 tyre pressure, track                          |
 bumps (roughness)  ---------------------------+--> load variation at the tyre --> mechanical grip loss   --> LAP TIME (solver)
 kerbs (list)  ---> kerb use (driver, risk) ---+--> vertical impulse --> unsettled car, plank wear,       --> WEAR and DAMAGE (race sim)
                                                                          damage chance
 CAR DESIGN (R&D): aero sensitivity, suspension concept, component strength  --> widens or narrows the window
```

## 4. Ride height and aero (the "ride-height sensitivity" part)

**State.** Static ride height front and rear (setup, in mm). Dynamic ride height at each sample = static height minus the platform compression from aero load (downforce divided by axle platform stiffness),
minus brake dive and squat from longitudinal acceleration, plus fuel and tyre-pressure drift over a stint. Platform stiffness is the setup slider of section 9 (default: the car design's value).

**Aero effect.** Lift and drag area are multiplied by a factor that depends on the dynamic heights. Starting shape (all D):
- Front and rear factor `(h_ref / h)^n` above a stall height, with n small in era 1 and large in era 2. Era 1 gain from running low is mild; era 2 is strong, as doc 06 section 13 describes.
- Below a stall height the factor falls away fast (floor stall). In era 2 an instability term adds porpoising: onset speed depends on static height, stiffness and a per-car stability trait. Start from doc 06's curve (decay exponent 1/7, onset about 210 km/h, raised by about 50 km/h with 5 mm front and 10 mm rear more static height).
- Aero balance moves with front against rear height (rake), so ride height is also a balance control, which links it to the five feedback channels of doc 09.

**Solver change.** The speed profile already carries speed-dependent forces. Add a per-sample fixed-point step (speed -> downforce -> compression -> heights -> aero factor, two iterations). With the baseline height and a
stiffness that makes the factor 1 the result equals today's, so slice 1 numbers hold (test, section 12). The Python cross-check is extended with the same step.

**Derived rating.** `ride_height_sensitivity` = lap-time change for a 5 mm change in static height at the current era, normalised across circuits. Era 2 values come out larger by construction.

## 5. Mechanical grip

Mechanical grip is grip that does not come from aero: tyre temperature and pressure window, camber, load transfer split, and how well the suspension keeps the tyre loaded evenly over bumps.
Parts of it are already in doc 09 (camber, pressures, anti-roll split). The new part is the **platform's effect on tyre load**:

- Tyre grip falls with load (the solver's load-sensitive tyre curve). When the vertical load varies over bumps, the average force is below the force at the average load, because the curve is concave
  (the same reason every load-sensitive tyre model loses grip on rough ground). The loss is about half the curve's relative curvature times the square of the relative load variation. We compute the curvature from
  the solver's own tyre curve, so there is no free constant for it. [D: our derivation, not from a source]
- The relative load variation grows with surface roughness (the circuit's bumpiness and any bump zones), with platform stiffness, and falls with damping. Speed enters through the number of bumps per second.
- Soft or compliant suspension gives less load variation and more grip over bumps, but a less stable aero platform at speed (more height variation, section 4). That is the real trade: **stiff for aero, soft for bumps and kerbs**.
- Slow corners lose most from a stiff car because they have little aero load to offset it. This follows from the model; it need not be coded as a rule.

**Derived rating.** `mechanical_grip_importance` = share of lap time spent with downforce below the car's weight (where mechanical grip carries more than half of the load), normalised across circuits.

## 6. Kerbs (the "kerb riding" part)

**Track data (new in the track file and design sheets).** A list of kerbs: start and end distance, side (apex or exit), corner id, type (flat, serrated, raised, sausage), height in mm, width in m. Plus a bump zone list and
a roughness value per sample (from the circuit's bumpiness, with street circuits higher). For our two built circuits I add them by hand in the design sheets; the other 20 get them during conversion.

**What kerb use gives.** Using a kerb widens the usable track at that corner, which raises the effective corner radius by roughly the width used times a geometry factor (D). The solver already turns radius into speed,
so the time gain falls out of the physics. Gain is proportional to the use fraction `u` between 0 and 1.

**What decides how much a driver uses it (`u`).** Four things, the same for the player's cars and the AI's:
1. **Kerb severity** from type, height and speed through the corner (a raised kerb at 250 km/h is worse than a flat one at 80).
2. **Car kerb tolerance**, a number from 0 to 1 from the car's design and setup: higher ride height, softer platform, lower aero sensitivity and stronger components all raise it (section 8).
3. **Driver attitude**: skill, aggression and confidence (hidden traits, doc 08).
4. **Team instruction** per car per session: attack, normal, protect the floor. The race engineer proposes it, the player can set it, and the delegation levels of doc 09 apply.

Rule of thumb: tolerance above severity gives full use and a small gain; tolerance far below severity makes the driver stay off the kerb (no gain, no damage) unless instructed to attack,
in which case the strike risk rises (section 7). So a car that cannot ride the kerbs is simply slower at the corners that reward kerbs, and the driver says so.

**Derived rating.** `kerb_riding_importance` = total lap time available from full kerb use on the circuit (solver, summed over kerbs), normalised across circuits.

## 7. Damage and plank wear

**Plank wear (state per car).** Each lap the solver reports the minimum dynamic rear and front height and the time spent below the plank-contact height, plus kerb strikes. Expected wear per lap follows from these
(contact depth times time, plus a term per strike). The real wear has random scatter; the **true value is hidden**. Engineers estimate it from ride-height sensors and report a value with a range, as they do for tyres.
The FIA measurement after the race is exact: above 1 mm of wear the car is disqualified. [S] Which stint the plank is counted over (race only, or the weekend) is a rules detail to check; default is a fresh plank for qualifying and race.

**Drift during a race.** Fuel burn raises the car; falling tyre pressure lowers it [S]; so the margin shrinks late in a stint, which is why a car can look safe early and fail the check. Less brake dive allows a lower front [S].

**Kerb strike outcomes** (per strike, probability set by how far severity exceeds tolerance, scaled by driver attitude and instruction):

| Outcome | Effect |
|---|---|
| Nothing | none |
| Unsettled | one-corner time loss, small confidence loss, extra wear |
| Floor or edge damage | a persistent downforce loss (a few percent) until repaired; the engineer first reports a suspicion with a range, confirmed in the garage |
| Suspension damage | handling shift and a retirement risk |

Totals are inside the damage and failure rates already in the era data (accident 4.5-7.2 percent, failure 4.1-11.7 percent per race, doc 06): kerb strikes are one cause among them, not extra on top.
Retirements from a kerb are rare; most of the cost is time and wear, which suits a management game where the decision is how hard to push.

**Era differences.** Era 1: mild ride-height sensitivity, damage mostly from kerbs and bottoming at bumps, plank rule as above. Era 2: strong sensitivity, porpoising, the plank is a real limit on how low a car can run
(this is what the 2022-2025 sources describe), a team's floor design matters more, and loopholes can be closed by directive mid-season (a rare event we can model as a rule change).

## 8. Design choices (R&D, slice 4)

A car concept sets the properties below, fixed for the season except through upgrades. They create the real differences between teams, including ones that cannot ride a kerb:

| Design choice | Gives | Costs or risks |
|---|---|---|
| Aero platform sensitivity (peak against robustness) | A sensitive floor gives more downforce at the right height | Needs a stiff, low, stable car; fails on bumpy circuits and kerbs; correlation risk |
| Suspension concept (stiffness range, heave elements, in era 1 also interconnected suspension) | More kerb tolerance and mechanical grip for a given aero stability | Mass and complexity; development time; can be closed by a rule change |
| Rake or attitude concept | Moves where the wear and downforce are | Different circuit and setup preferences |
| Sacrificial skids (era 2 only) | Lower ride height for the same wear | Legality risk: closed by directive in 2024; the game models it as a possible rule event |
| Component strength | Fewer damage events | Mass |

**Correlation risk (doc 06 and slice 4).** The factory simulator predicts the platform with an error. A concept that looks fine in the simulator can show its weakness at the first bumpy circuit. This is the "visible,
explainable surprise" of slice 4's exit criterion. The engineer's explanation names the cause: "the floor stalls over the bumps at T5, so we need more ride height, which costs 0.2 s".

AI teams get the same concept vector, so some AI cars really cannot ride kerbs and some really run lower.

## 9. Setup and what the player sees

- **Parameter set.** The nine accepted parameters include ride height. Kerb behaviour also needs a stiffness lever. **Recommended tenth parameter: platform stiffness** (one soft-to-stiff slider that combines heave spring and bump damping; detailed
  springs and dampers stay "later"). Without it the only lever against kerbs and bumps is ride height, which is not how real teams do it. Owner to decide (section 13).
- **Feedback.** The driver reports bottoming, skipping or unsettled behaviour by corner, and kerb confidence: "I can't use the kerb at T7". This is a part of the cornering channel, split by where it happens. It can be wrong and noisy like the others.
- **Engineer information.** Plank wear estimate with a range, ride-height trace, a list of kerbs with the time lost by avoiding each, predicted wear for a stint. Radio messages must match the sim state (doc 08 section 13).
- **Parc fermé.** Ride height and stiffness lock with the rest of the sheet; changing ride height after parc fermé starts means a pit-lane start. [S]
- **The decision.** Raise the car and lose downforce, or run low and risk wear, a disqualification or damage. The right choice depends on circuit, driver, car and the engineer's estimate range, never on a visible number.

## 10. Circuit data and the three ratings

The sheet's `ride_height_sensitivity`, `kerb_riding_importance` and `mechanical_grip_importance` become **derived** (sections 4, 5, 6), normalised across all converted circuits, so they cannot contradict the solver.
`surface.bumpiness_0_to_10` stays as an input (the roughness values). A test checks that the derived ratings rank the circuits in the same order as the sheet's, or flags the ones that differ for a look.
For the two built circuits the sheets give ride_height_sensitivity 8 and 9, kerb importance 5 and 8, mechanical grip 7 and 8, bumpiness 3 and 3: all are plausible starting points.

## 11. Two resolutions

- **Detailed** (player's cars and cars on screen): per-sample platform, kerb strikes drawn from named seeded streams, wear tracked per lap.
- **Cheap** (AI cars off screen, fast-forward): expected platform effect, wear and damage sampled per stint from distributions fitted to the detailed model, using the same car and circuit numbers. A consistency test compares them over 1,000 stints.

## 12. Tests and exit criteria

- **Neutral by default:** baseline ride height, no kerb use, no roughness gives today's lap times to 0.001 s on both circuits; Python cross-check matches the new platform step.
- **Ride height trade-off:** lap time against static height has an interior optimum; below the stall height lap time falls sharply (era 2 also shows porpoising); wear rises as height falls.
- **Stiffness trade-off:** on a smooth track a stiffer platform is faster; on a bumpy track a softer one wins; the crossover moves with era and circuit.
- **Kerb use:** gain equals zero at u = 0 and grows with u; tolerance above severity gives full use; far below it gives zero use and no damage; attack instruction raises strike probability.
- **Damage budget:** over 200 simulated races the kerb-attributed share stays inside the era data's damage and failure ranges.
- **Plank:** wear is deterministic given a seed; disqualification is rare for a competent garage side and clearly more common for a reckless one (target under about 1 percent of car-races against several percent; D, to tune).
- **Information:** the engineer's wear estimate range contains the truth at the stated rate; radio messages match the state.
- **Derived ratings** rank the circuits the same way as the sheet's; differences are flagged.

## 13. Plan impact and decisions (accepted 5 Dec 2026)

This work lands inside slice 4b and touches slices 3 and 4. Estimated **about +1.5 sessions** (plus or minus 50 percent): 4b.1 car model v2 about +0.75 (platform step in the solver, track-file kerbs and roughness for the two circuits,
Python cross-check), 4b.2 setup loop about +0.25 (platform feedback and wear estimates), slice 3 about +0.25 (strike and damage events), slice 4 about +0.25 (design concepts and correlation).
Accepted: the "Season" playtest moves from about 27-34 to about 28-36 sessions and the release candidate from about 38-51 to about 40-53.

Decisions (owner, 5 Dec 2026, all five "yes"):
1. **Decided:** platform stiffness is a tenth setup slider.
2. **Decided:** plank-wear disqualification is a real risk in both eras.
3. **Decided:** kerb damage is mostly time and wear, with rare retirements.
4. **Decided:** the +1.5 session cost is accepted.
5. **Decided:** kerb and roughness data for the 20 other circuits is invented by us during conversion, from each circuit's archetype and ratings.

## 14. Honest limits

- No public source for the sizes of kerb impulses, ride-height compression, or wear per strike: all D, tuned to fit the qualitative facts in section 2.
- The load-variation grip loss comes from our own derivation using the tyre curve's curvature; the shape is sound, the size depends on the roughness numbers we invent.
- Era 1 ride-height sensitivity is set mild by design (the dissertation car model has no ride-height term, doc 06 section 13); era 2 values follow a qualitative paper (doc 06 section 13).
- Which stint the plank limit covers, and whether sprint weekends matter, need checking against the regulations.
- Several sources are news and opinion pieces; the facts used are the ones several of them agree on.

## Sources

- Autosport, the plank wear rules McLaren broke in Las Vegas (1 mm of wear, 10 mm plank, 9 mm limit; kerb strikes among mitigating factors). https://www.autosport.com/f1/news/the-plank-wear-rules-mclaren-broke-in-las-vegas-gp/10779216/
- Autosport, how Mercedes and Ferrari fell foul of F1's plank rules (tyre pressure, ride height, parc fermé changes, pit-lane start). https://www.autosport.com/f1/news/how-did-mercedes-and-ferrari-fall-foul-of-f1s-plank-rules/10536946/
- Autosport, taken for a ride (low ride heights, stiff suspension, COTA trade-off). https://www.autosport.com/f1/news/taken-for-a-ride-the-less-heralded-flaw-of-the-2026-f1-regulations/10868454/
- Motorsport.com, FIA candid about a miss (ground-effect cars extremely sensitive to ride height). https://www.motorsport.com/f1/news/fia-candid-about-a-miss-in-previous-f1-regulations-i-wish-we-had-done-better/10787508/
- Motorsport.com, what could be behind Red Bull's kerb-riding problems (softer suspension, higher ride height). https://au.motorsport.com/f1/news/what-could-be-behind-red-bulls-kerb-riding-problems/10617374/
- Motorsport.com, Imola kerbs could pose a headache for 2022 cars. https://au.motorsport.com/f1/news/imola-kerbs-could-pose-headache-for-f1-2022-cars/10085428/
- Motorsport.com, the flexi-floor tricks F1 teams were playing (rake, plank wear at the front, titanium skids). https://au.motorsport.com/f1/news/the-flexi-floor-tricks-formula-1-teams-were-playing/10340801/
- Motorsport.com, FIA clamps down on skid block loophole. https://www.motorsport.com/f1/news/fia-clamps-down-on-skid-block-f1-loophole-for-las-vegas-gp/10674832/
- Motorsport.com, the can of worms opened by Hamilton and Leclerc's disqualifications. https://www.motorsport.com/f1/news/the-can-of-worms-opened-by-hamilton-and-leclercs-f1-us-gp-disqualifications-10536707/10536707/
- The Race, what could be behind McLaren's plank wear disqualification (dive and front ride height). https://www.the-race.com/formula-1/what-could-be-behind-mclarens-plank-wear-dsq-shock.md
- The Race, Mark Hughes on Red Bull's ride-height wariness. https://www.the-race.com/formula-1/mark-hughes-red-bulls-ride-height-wariness-cost-it-us-gp-pace.md
- The Race, Gary Anderson on F1's bouncing crisis (sausage kerbs). https://www.the-race.com/formula-1/gary-anderson-two-quickfire-changes-for-f1s-bouncing-crisis.md
- The Race, the steel skid block move (rough circuits and big kerbs wear more). https://www.the-race.com/formula-1/the-new-headache-steel-skid-block-move-will-give-f1-teams.md
- The Race, Ferrari's ride-height issue in 2025. https://www.the-race.com/formula-1/ferrari-ride-height-issue-f1-2025-vasseur.md
- Hagerty, how an underbody plank disqualified two drivers in Austin (1994 introduction, 10 mm, 1 mm). https://www.hagerty.com/media/?p=348277
- Autosport, how F1 teams extract the maximum from their tyres (mechanical grip, damping over kerbs). https://www.autosport.com/f1/news/how-f1-teams-extract-the-maximum-from-their-tyres-5112058/5112058/
- Autosport, the compromises in delivering optimal F1 ride quality (stiff suspension reduces grip in slow corners). https://www.autosport.com/f1/news/the-compromises-involved-in-delivering-optimal-f1-ride-quality/10390795/
- Autosport, the apparently humble F1 component with remarkable attributes (springs and kerb riding). https://www.autosport.com/f1/news/the-apparently-humble-f1-component-with-remarkable-attributes/10656224/
- F1.com, FRIC suspension explained (aggressive over the kerbs). https://www.formula1.com/en/latest/article/technical-analysis-fric-suspension-systems-explained.461Etoi1uGYXErurkrxA0z
- Mercedes AMG F1, the suspension of a Formula One car. https://www.mercedesamgf1.com/news/the-suspension-of-a-formula-one-car
- F1 dictionary, mechanical grip (weaker source; slow-corner threshold). https://f1dictionary-hugo.pages.dev/f1-mechanical-grip
- Doc 06 section 13 (porpoising paper, Energies 2022, 15(18), 6677).
