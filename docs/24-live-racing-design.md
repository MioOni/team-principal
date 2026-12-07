# 24 Live racing: wheel-to-wheel, overtaking, incidents without queues, cameras

Status: draft v1, 7 Dec 2026, design round 12. **Batch 19 (section 20) is open.** Written after the owner's 02:04 message: "we need to ace wheel to wheel combat, overtaking, and everything that has to do with live racing, so the 3D aspect", with the warning that an early F1 Manager game made every car stop in a line after something happened on track. **Nothing here is built, and nothing will be until the freeze and "go".** It replaces the thin "3a overtaking, DRS, slipstream, dirty air" line in `07-workplan.md` slice 3 with a full design, and extends doc 06's overtake resolver, doc 17's neutralisations and doc 21's parts kit.

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source this round (see section 2 for how much of each I read) |
| **[K]** | General knowledge, not from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values to test, not facts |

## 1. What the owner asked (7 Dec, 02:04)

1. Work on **live racing**: wheel-to-wheel combat, overtaking and everything about it, in the **3D** view [owner].
2. **Avoid the queue**: in one of the F1 Manager games, if something happened on track all the cars stopped in a line [owner]. Search GitHub and the whole internet for how to make this possible [owner].
3. Use the F1 Manager screenshots as samples for our own UI, **camera angles** and anything useful (the UI part is in doc 23 section 14).

## 2. What I read, and what I did not

| Source | What I took | How much I read |
|---|---|---|
| Gamepressure, F1 Manager 2022 "overtaking bug" page | A player-facing bug: lapped cars do not move aside, or fight back after being passed; the page guesses that pre-set overtaking spots far apart cause it; workaround is to switch stance around the pass | The whole page (short) |
| EA forum posts on the F1 games' AI (search excerpts) | The same failure class in another series: AI cars stuck behind a damaged slow car for a lap or more; AI that "don't slow down or move off line" to avoid a wrecked car on a straight; AI that pile up and crawl in qualifying | Excerpts only; **not F1 Manager**, and forum posts are weak evidence |
| Overtake.gg and Steam forum threads (search excerpts) | AI cars "stop almost every lap behind" a stationary car and retire if they cannot pass; F1 Manager 2024 qualifying complaints that cars do not leave the racing line | Excerpts only |
| Game AI Pro, chapter 38, "An Architecture Overview for AI in Racing Games" | The layered design (strategic, tactical, control), long-range and short-range avoidance, a utility-scored state machine with a switching threshold, an overtaking behaviour that looks for a safe window across the track, an abort rule and a few-second cool-down, and skill as a narrow grip band | The whole chapter through a summarising tool, not the original text |
| SUMO traffic simulator, sublane model (documentation page) | Cars with a continuous lateral position that occupy a width, a lateral resolution, lateral speed and acceleration limits, a desired lateral gap, and "willingness to encroach" and "accept smaller gaps" parameters | The page, through a summarising tool |
| Wikipedia, Intelligent Driver Model | The parameter table (30 m/s, 1.5 s headway, 2 m minimum gap) and the idea that small gaps are pushed apart; **the equations did not come through**, so the form in section 7 is from my own knowledge [K] and is to be checked against the 2000 paper before any code | The page |
| TUMFTM GraphBasedLocalTrajectoryPlanner (GitHub) | A planner that returns an **action set** (keep straight, pass left, pass right), each the cost-optimal path for that action, with infeasible actions dropped and a caller that chooses among them. LGPL-3.0 | The README only; **not the paper or the code** |
| Earlier searches this round: TUMFTM global raceline optimisation, ForzaETH predictive spliner, TORCS and Speed Dreams robots, a lateral-move overtaking paper | They agree on the shape: a precomputed best line, a family of alternative lines, and a short-horizon planner that picks among them | Names and excerpts only; I did not read their code, and no code is copied or planned to be copied |
| FIA driving standards guidelines (search excerpts) and F1's own explainer | One change of direction to defend; no change of direction in the braking zone except to follow the line; penalty list for a second move and for moving under braking (5 s up to a drive-through) | Excerpts |
| Silverstone's flag guide, the FIA's double-yellow delta article, motorsport.com | A single waved yellow: slow down, no overtaking, be ready to change direction. A double: reduce speed significantly, ready to stop. Under a safety car or VSC the FIA added a delta speed limit in double-yellow zones (2023) | Excerpts |

**What I could not find.** A written report of the exact bug the owner remembers ("after an incident all cars stop in a line") in F1 Manager 2022. I found the same class of failure in F1 Manager's overtaking behaviour and in other racing games' AI, and I can explain how any car-following AI produces it (section 3), but I have not seen that specific complaint in print. I have not played the game. **I read no open-source racing code**; every number below is a design value [D] unless it carries a source tag.

## 3. Why cars queue, and what stops it

A queue after an incident is not a bug in one place. It is what you get when four ordinary pieces of a racing AI are all built the simplest way:

| Piece | Simple version | What it does after a crash |
|---|---|---|
| **Following** | A car must not close on the car ahead in its lane, and it slows to the leader's speed | A stopped car ahead means a target speed of zero for everyone behind it |
| **No lateral choice** | Cars follow one racing line (doc 03 today: "a lateral offset" that does not change the speed) | There is no "go round it", because the line is the only place a car exists |
| **Obstacles are cars** | A wreck is treated as a very slow car, with the same safe-distance rule | The field stops at a safe distance in a neat line, as the owner remembers |
| **No process for the wreck** | The stopped car stays until the race ends | The queue never clears, or clears only when someone retires |

The fix is to change all four, and to add a backstop:

1. **Cars have a lateral position and occupy width** (section 5), so a stopped car blocks a corridor of the track and not the whole track.
2. **A car is constrained only by what is in its own path** (section 7, the corridor rule), so a leader that can be passed does not hold anyone.
3. **A hazard is not a slow car.** It is a static obstacle with an area, a flag state, and a speed limit for passing it (section 12), so the field slows to a passing speed and goes around.
4. **A hazard has a lifecycle:** marshals, recovery, the race director's escalation to a VSC, safety car or red flag (doc 17 section 6). A real queue exists only where the rules say it does (behind a safety car, in a red-flag pit lane).
5. **A watchdog** finds any car that is crawling for no allowed reason and fails the test or, in a shipped game, takes the escalation path (section 12.6).

[S] Game AI Pro's chapter says its AI does collision avoidance at two ranges (long range plans safe routes around debris or damaged cars, short range makes small fast adjustments) and that a recovering car waits for the road to be clear and gives way to cars behind. That is the same idea. It does not describe a queue-prevention system as such.

## 4. Principles [D]

1. **L1: Cars are drivers, not trains.** Every car has a position across the track and decides where to put itself.
2. **L2: Racing emerges from physics and rules, not from a time threshold.** An overtake happens because one car arrives at a braking zone faster, with room, and the other car lets it through or fails to. Doc 06's rule (the follower needs about a 1 s advantage) stays as a **calibration target**, not as the mechanism.
3. **L3: Same physics for everyone.** The AI never cheats: no rubber-banding, no hidden speed boost, no ignoring the wake (standing rule). It sees only what the player's pit wall could see about other cars' positions, plus its own car.
4. **L4: Deterministic.** Fixed step, seeded random streams per car, ties broken by car number. The same seed gives the same race, including every contact. Presentation never changes the sim.
5. **L5: No kinematic miracles.** Cars do not teleport, pass through each other or stop dead. A car that crashes slides, spins and stops by rules (section 11).
6. **L6: The rules of the sport are in the model.** One move to defend, no move in the braking zone, track limits, blue flags, yellow-zone speeds, no overtaking under a safety car (doc 06a). Breaking them is possible and goes to the steward (doc 17 section 7).
7. **L7: Everything tunable is data** (doc 18 section 8.7): margins, trait mappings, flag speeds, recovery times, camera rules. A mod can change them.
8. **L8: The player never drives, so this is the product.** The player's decisions (pit calls, stance, orders, setup) must show up as visible racing. A wheel-to-wheel fight should be traceable to a decision (the undercut that put one car on fresh tyres behind the other).

## 5. The model [D]

### 5.1 Coordinates and footprints
- Each car has **s** (distance along the centreline), **n** (offset from the centreline, left positive), speed, and a **yaw offset** from the track direction (zero unless the car is spinning). In the snapshot every car also has world **x, y and heading** (computed from s and n on track, or from the slide integrator when out of control), so the renderer never needs to know which.
- A car's footprint is a rectangle **2.0 m wide** (the 2017 maximum, 3.2.2 [S, doc 06a]) by about **5.5 m** long [K]; the wheelbase is 3.6 m [V, doc 06]. The footprint is rotated by the yaw offset and the curve's heading, so a car in a corner takes a slightly wider swath.
- The track's width **widthM** is already in every track file (12 m at Monteluce [S, data]). The track file gains **edges**: for each stretch, the kerb, the run-off width and surface (tarmac, gravel, grass), and the barrier type, generated by the build script from the archetype (street circuits: wall at the track edge; airfield: wide tarmac). That is section 17 and about +0.2 session.

### 5.2 The line family
A single speed profile on one line cannot say what leaving the line costs. So the layer-2 solver (doc 03) runs on a **family of lines** for each circuit and car set-up: the best line (a minimum-curvature path, the idea in the TUMFTM global raceline work [S, excerpts]) and six parallel offsets of it (for example -4, -2.5, -1, +1, +2.5, +4 m, clipped to the track width less the footprint). Each run gives a speed-versus-distance profile. In the race a car at offset n reads the two nearest lines and interpolates.
- Going to the outside of a corner is slower because the curvature is different, not because a penalty is added. The inside line is shorter but, at a late-braking corner, has less room.
- Seven solves instead of one, cached per car set-up and track. The solver is fast enough that this is a start-up cost (lab page: the whole 22-track set solves in a few seconds [K, to measure]).
- Dirty air, slipstream and tyre state are applied on top as scale factors, as doc 06 says, using the real lateral offset between the two cars for the wake.

### 5.3 Lateral motion
- Lateral velocity is limited: **dn/dt ≤ v · tan(2.5°)** on a straight (about 3.6 m/s at 300 km/h, so a 3 m move takes about 1 s) [D]. In a corner the limit falls because the tyres are already spending grip on the curvature: available lateral grip is what is left of the friction circle (doc 06) after the corner's own demand.
- A move therefore **costs speed at the point where grip is scarce** (a late lunge into a corner) and is nearly free on a straight, which is why straight-line moves are the common way to defend.

### 5.4 The step
The race sim steps at a fixed **1/30 s** [D] (a car at 300 km/h moves 2.8 m per step). The tactical layer runs at **10 Hz**, staggered across cars. Contact is a **swept test** between steps (not a snapshot overlap), so a fast car cannot pass through a slow one. Performance is unmeasured [K]: the slice 3a benchmark sets the real budget (section 18).

## 6. The driver brain: three layers [D, S]

The shape follows Game AI Pro's racing architecture [S]: a strategic layer, a tactical layer that refines goals, and a control layer that turns goals into throttle, brake and steering. Ours:

| Layer | Runs | Decides | Comes from |
|---|---|---|---|
| **Strategic** | Per lap and on events | Pace target and push level, tyre and energy plan, pit intent, stance (section 14), team orders, resource saving | Docs 08, 17; the pit wall's calls |
| **Tactical** | 10 Hz per car | Which behaviour is active; the lateral path for the next 3 s; speed caps from neighbours, hazards, flags, the pit lane | This doc |
| **Control** | Every step | Speed (from the profile, scaled, capped, with acceleration and braking limits) and lateral position (rate limited); integrates the car | Doc 06 solver, section 5 |

### 6.1 Behaviours
Each car is in exactly one behaviour at a time. Each behaviour returns a **utility score**; a switch happens only when a candidate beats the current behaviour by a threshold **and** the current one has run for a minimum dwell time. That is the hysteresis Game AI Pro uses so a car does not flicker between decisions [S]. Dwell and threshold are data.

| Behaviour | Meaning |
|---|---|
| **Free** | Run the best line at the target pace |
| **Follow** | Behind another car in its corridor; hold a gap, use the slipstream, wait for a chance |
| **Attack** | Preparing, committing to or completing a pass (section 9) |
| **Defend** | Protecting a position against a closer car (section 10) |
| **Yield** | Let a faster car by: a lapped car and the blue flag, a team order, a "let by" |
| **Avoid** | Passing a hazard or a spinning or stopped car (section 12) |
| **Neutralised** | Under a safety car, VSC, red flag or a yellow zone: speed and overtaking limits apply |
| **Pit** | In the pit lane (entry, box, exit; section 13) |
| **Recover** | Spun, off the track, damaged or stopped: slide, then rejoin, limp, or stop |

### 6.2 Driver traits that matter
The traits are the hidden ones in doc 13a (pace ceiling, racecraft, consistency, tyre management, wet-weather skill) and doc 08, with these jobs here: **racecraft** (the quality of the attack and defence decisions, and how early the car sees the gap); **consistency** (error probability per braking zone and per corner, scaled by tyre state and by whether it is in a battle); **aggression** (the lateral margin it will accept, how late it brakes, how readily it commits); **awareness** (how far ahead and behind it sees, and the chance it misjudges a gap); **tyre management** (how much it slides in a fight); **wet-weather skill** (error rates and line choice in the wet). Skill acts as a narrow band on grip and as error rates, not as speed bonuses, like Game AI Pro's skill factor (about 98 to 99 percent of grip) [S]. A slow burn of "form" varies skill a little over time [S, the chapter's "biorhythm", used here as the existing form and confidence].

## 7. Following, and the corridor rule [D]

### 7.1 The corridor
For a car's planned path over the next horizon (3 s of travel, at most 250 m), the **corridor** is the swath of its footprint plus a lateral margin (0.3 m by default [D]). Another car or an obstacle **constrains** it only if the other's predicted footprint (constant velocity along its own planned line) overlaps the corridor. A leader that is half a car width to one side does not hold the car behind; the following-speed rule does not apply to it. This is the single most important change from a one-lane model.

```
One lane (cars queue):               Corridors (cars go round):
 ->  C  C  C  C [stopped]             ->  C  C  C  C ---+
                                                         \--> pass left at yellow speed
                                         [stopped] ......./
```

### 7.2 Longitudinal limit when something is in the corridor
A car must always be able to stop short of whatever is in its corridor. The limit is a speed cap from the **safe-distance idea of traffic models** [K]:

`v_cap = sqrt(v_lead² + 2 · b_safe · (gap − s_min))`

with `b_safe` a braking capability the car really has at its current speed and tyre state (from the layer-2 braking limit, with a margin), and `s_min` a small standstill gap. For smooth approach and following I use the **Intelligent Driver Model** form: acceleration `a·[1 − (v/v0)^δ − (s*/gap)²]` with a desired gap `s* = s0 + v·T + v·Δv/(2·√(a·b))` [K; the page I read has the parameters but not the equations, so verify against the original paper]. IDM's road values (comfortable braking about 1.7 m/s², headway 1.5 s [S, Wikipedia table]) are far too gentle for racing; ours are data: a headway **T of about 0.15 to 0.5 s** depending on driver aggression and on whether the car is in an attack, and a braking limit from the solver (several g, not 1.7 m/s²). The point of borrowing the model is its property that a small gap is pushed back out smoothly, and that a closing speed is absorbed without a sudden stop.

### 7.3 What following gives and takes
- **Slipstream and wake** use the real offset between the cars (doc 06: wake downforce loss at 10 m and 20 m, recovering to zero at about half a car width of lateral offset; the slipstream drag cut). A car that moves half a car width over **leaves the wake**; that is how a pass is set up on the straight.
- **DRS** is enabled by the doc 17 rules (detection, zones, not under a safety car, off for two laps after a restart).
- **Time loss in a duel:** doc 06's figure of about 0.3 s per lap for two cars in a long duel [V-D] is a **calibration target** for the emergent cost of off-line running plus dirty air. It is not applied as a penalty.

## 8. The lateral planner [D, S]

Each car plans a lateral path every tactical tick with a **state lattice**: stations ahead (about 12, spaced by speed so they cover 3 s) and offsets across the track every 0.5 m (25 offsets on a 12 m track), with edges limited by the lateral rate in 5.3. A dynamic-programming sweep finds the cheapest path. Cost terms:

| Term | Meaning |
|---|---|
| **Line cost** | Time lost against the best line (from the line-family profile), so the default path hugs the racing line |
| **Proximity** | A steeply rising cost when the footprint comes within the desired margin of another car's predicted footprint or an obstacle; infinite at overlap |
| **Edge** | A cost for coming close to the track edge, a barrier, a kerb at speed; infinite beyond what the rules allow (leaving the track costs lap time and may be a steward matter) |
| **Smoothness** | Penalises lateral acceleration and reversals |
| **Rules** | Penalties for a second defensive move, a move under braking, entering a zone where overtaking is banned, driving over a hazard, weaving |
| **Intent** | A bonus for the side the behaviour wants (the attacker's chosen side, the defender's covering side, the yielding car's side) |

The planner returns an **action set**, as the TUMFTM planner does [S]: the best path that **keeps the line**, the best path that **passes on the left** of the blocking car, the best that **passes on the right**, and the best that **follows**. Infeasible actions are dropped. The tactical behaviour chooses among them with the utility rules in 6.1. A pass costs the lattice nothing special: it is just the cheapest path to the side with a hole in it.

Cost per car is a few hundred edges per tick (12 stations by 25 offsets by about 3 moves), staggered at 10 Hz across 20 cars, which is small [K, to measure].

## 9. Overtaking [D, S]

### 9.1 Phases
1. **Close.** In the wake behind a car, gap under about 1 s (doc 06's DRS window); the attacker reads the pace delta (tyres, energy, fuel, wake) and the zone ahead.
2. **Prepare.** Pick a side and a place: the next braking zone, a long straight with DRS, or an exit that sets up a run. The track file's **overtaking difficulty per zone** (doc 06 step 2) is a **prior that weights the choice**. It never gates it: a car may attack anywhere the corridor allows. That is the difference from the "pre-set overtaking spots" that a reviewer suspects behind F1 Manager's stuck lapped cars [S, Gamepressure].
3. **Commit.** The attacker commits when the corridor to the chosen side is free at the horizon, the expected speed advantage at the braking point is enough, and the trait test (racecraft, aggression, risk appetite, stakes) passes. A car that must brake later than the solver's braking limit allows will not commit.
4. **Side by side.** Both cars share the track with lateral separation of at least the margin. The inside car has the line into the corner; the car on the outside must be given room. The **overlap at the apex** and the braking point decide who had the right (this is the blame fraction already in doc 17 section 7.1).
5. **Complete.** The attacker is ahead when its rear is clear of the other car's front by half a car length and the corridor is free; it returns to the line. The defender may re-attack (a **switchback**) on the next corner if the pace difference allows.
6. **Abort.** The attack is cancelled if the margin collapses (the defender closes the door, the required corner speed exceeds the grip, a car ahead appears). The attacker lifts and drops in behind. After an abort the attack cannot start again for a few seconds [S, Game AI Pro: no re-trigger after an aborted attempt].

### 9.2 What decides the pass
A pass succeeds when the attacker is **alongside with enough margin at the turn-in point**, not when a time threshold is crossed. The drivers of that are: the speed difference at the braking point (straight-line speed, slipstream, DRS, tyres), the brake point difference (traits, tyre and brake state), the width available, and the defender's response. The lap-wise literature's overtake rule (follower's time advantage above a track-specific gap of about 1 s; time losses of 0.1 s and 0.6 s for the two cars [V-D, doc 06]) gives **targets**: that a pass at a hard track should need about that much advantage on average, and that the passer should lose a little and the passed car more. The soak test (section 18) checks the emergent numbers against those.

### 9.3 Back off
A driver who cannot pass without a high chance of contact **does not attack**. It backs off to save tyres, or waits for the pit stop and the undercut; the lap-wise model lacked this behaviour [V-D, doc 06] and it is the same behaviour that keeps equal-pace cars from touching every lap. The strategic layer (doc 17 stance and orders) sets how patient the driver is.

## 10. Defending, and the rules [D, S]

- **One move.** On a straight a defender may move once to cover a position. A second change of direction to defend is not permitted; moving back toward the racing line after defending off-line must leave at least a car's width [S, FIA Appendix L chapter IV article 2, as quoted in the F1 driving standards guidelines (excerpt)].
- **No move under braking.** After the car has begun to brake there is no change of direction except to follow the racing line [S, the same guidelines].
- **Penalties.** A second move or a move under braking is a steward matter: 5 s up to a drive-through in the penalty guideline [S, F1 penalty overview excerpt]; our table in doc 17 section 7.1 already has "forcing a car off, a move under braking, unsafe defending" at 5 s with a blame above 0.6.
- **The model.** The Defend behaviour is a lateral path with a **one-move budget**. It spends the move on a straight (to the side the attacker is on, with the cost that it leaves the best line and loses a little speed), then holds a line. In the braking zone the defender's lateral target is frozen except for the racing line. A car that breaks the rule does so on purpose (a high-risk, high-aggression driver at high stakes) with a small probability, and the steward sees it.
- **Racing room.** When the attacker has an overlap into the corner, the defender must leave room (a car's width); a defender that does not is the cause of contact in the steward's reading.
- **Quality of defence** depends on racecraft and awareness (how early it sees the attacker) and on the tyre and energy state. A defending car is slower: the cost is the line-family difference plus the loss of the best exit.

## 11. Contact, spins and damage [D]

There is no rigid-body engine (see section 19, what we do not do). Contact is decided by the swept overlap test and played out by a **small deterministic kinematic model**.

### 11.1 Kinds
| Kind | Cause (example) | Typical result |
|---|---|---|
| **Touch** | Side by side with a margin under about 0.1 m | A small lateral impulse; a chance of a damaged front-wing endplate or a slow puncture; both cars carry on |
| **Rear-end** | A late brake into a car in the corridor, or a misjudged gap | The leader is nudged and may spin; the follower loses nose or front wing |
| **Wheel-to-wheel** | A front wheel meets a rear wheel while side by side | The rear car is unsettled or launched; a spin and often a puncture |
| **Barrier** | A lock-up, a run wide, a collision that pushes a car off | Speed scrubbed by the surface and the barrier, with damage |
| **Solo** | A lock-up, a snap, an error in the wet | A spin or a run off, and sometimes a barrier |

### 11.2 The outcome function
Inputs: relative velocity at contact, the angle, which parts touch, the surfaces, the tyres' state, the race's seeded random stream. Outputs: **damage** to named parts (front wing, nose, floor, suspension, puncture, rear wing) in the doc 21 parts kit, **post-impact velocity and spin rate** for each car by a simple momentum exchange, and **debris** pieces. Spin and slide are integrated by a **slide integrator** over the actual surface (tarmac, kerb, gravel, grass; the friction and drag by surface are data) until the car stops, hits a barrier, or recovers. Only out-of-control cars use it, so one to three cars at a time. It is cheap and deterministic.

### 11.3 After the contact
The car is in **Recover**: it can resume at reduced pace (damage lowers the speed profile through the doc 06 aero and tyre terms), pit for repairs (a puncture is a pit stop; a wing is a stop), or stop. Retirements and failures keep the doc 06 targets: driver accident chance 4.5 to 7.2 percent per race, team failure chance 4.1 to 11.7 percent [V-D]. **Errors are drawn per braking zone and per attack**, scaled by traits and conditions, and the soak test tunes the draw rates to hit those targets, so the totals are calibrated even though each incident is emergent.

### 11.4 Blame
The steward's blame fraction (doc 17 section 7.1) is computed from the same state at the moment of contact: who had the overlap at the apex, who braked, who moved, whether the other car had somewhere to go. Nothing new is needed; this doc supplies the facts.

## 12. Incidents without queues [D, S]

### 12.1 The hazard
Anything that is not a car racing is a **hazard** with a type, a position (s, n, area), a state and a timer:

| Type | Example | Who sees it as an obstacle |
|---|---|---|
| **Stopped car** | A failure or a stop after contact | Cars whose corridor overlaps it |
| **Sliding car** | A spin in progress | Cars whose predicted paths cross its predicted slide; it is treated as a moving obstacle with a wide uncertainty |
| **Debris** | A wing end plate on the line | Cars whose footprints cross it; a puncture chance per pass by overlap |
| **Marshals and a recovery vehicle** | On or beside the track | All cars (a double-yellow zone) |
| **Fluid or a damp patch** | Oil, water | A grip change in an area; it can cause the next spin |

### 12.2 The rules around it (doc 06a, doc 17 section 6)
- **Marshalling sectors** (yellow zones) are short stretches of the track, generated at the build step about every 250 to 350 m [D] (the track file gains `marshalPosts`; the real circuits use their own number, which I did not look up).
- **Single yellow** in the sector with a hazard beside the track: slow down, no overtaking, be ready to change direction [S, Silverstone flag guide]. **Double yellow** when the hazard blocks the track or marshals are working: reduce speed significantly and be ready to stop; no overtaking [S, the same guide]. Under a VSC or a safety car, a double-yellow sector has a **delta speed limit** that resets at the start of the zone [S, FIA delta article, 2023].
- **Escalation** is doc 17 section 6.1's table: local yellows only for a car stopped in a safe place; a **VSC** for debris on the line for more than a lap or a car near the racing line; a **safety car** for barrier damage or a car that needs a crane; a **red flag** for a blocked track or a very heavy crash.
- The **race director** is the automatic role from doc 17: it reads the hazard list, classifies, sets the flag state per marshalling sector, calls a neutralisation, and clears it.

### 12.3 How a car passes a hazard
The **Avoid** behaviour (and **Neutralised**, when a flag is up) gives the car a **passing speed** and a **clearance**:

| Situation | Free width past the hazard | Passing cap [D] | Clearance |
|---|---|---|---|
| Single yellow, hazard beside the track | Any | 85% of the line speed; no overtaking in the sector | 1.0 m |
| Double yellow, hazard partly on the track | At least one car width plus 2 m | The lower of 50% of the line speed and 120 km/h | 1.5 m |
| Double yellow, hazard mostly on the track | Between one car width plus 0.5 m and plus 2 m | 40 km/h | 0.5 m |
| Hazard blocks all the track | Less than one car width plus 0.5 m | Stop short (not a queue: a red flag follows within the director's time) | n/a |

Cars **brake early** to the cap using the planner's lookahead, move to the open side, pass one at a time or two abreast if the width allows, and **accelerate out at the zone's end**. The loss to each car is a few seconds, and the line of cars is not a queue because nobody waits for anyone else to be gone: only for their own turn through the gap. In practice cars **bunch** at the gap and clear it; that bunching is the correct, visible thing, and the **queue watchdog** (12.6) tells the difference.

### 12.4 The hazard's lifecycle
A hazard moves through **active, being attended, cleared** on a timer. Marshals reach a stopped car on the verge in about 15 to 40 s, push it to a safe place in about 30 to 90 s, and a car in a barrier or with its wheels stuck needs a crane in about 60 to 180 s [D, all drawn from the race's seeded stream and varied by the circuit's marshal coverage]. Debris is cleared when the marshals reach it. When the hazard clears, the flag lifts for the sector, and the **neutralisation** (if any) ends by doc 17 6.2: for a VSC, green lights 10 to 15 s after the ending message; for a safety car, the field is released at the end of the following lap and lapped cars get through. **No hazard stays forever.**

### 12.5 Safety car, VSC and red flag
These are already designed (doc 17 sections 6.1 to 6.3). The additions from this doc: the field **bunches** behind the safety car to within ten car lengths [S, doc 06a 39] by the cars' own following rule; cars may **weave cosmetically** to warm tyres behind it; the leader's pace control and the restart are in the sim (so a restart can produce contact); and under a **red flag the cars go to the pit lane** and queue in the fast lane in their previous order (doc 06a 41). That queue is real and is in the pits, not on the track.

### 12.6 The queue watchdog
A queue is a car crawling for no allowed reason. The watchdog (a sim function and a test assertion) flags any car that stays below **25 percent of its target speed for more than 4 s** with **free width past the car ahead of at least one car width plus 0.5 m**, unless the car is in an allowed state (pit lane, grid, safety-car queue, red flag, a double-yellow cap, a hazard with no free width). Escalation, in order:
1. **Widen the corridor margin** down to 0.2 m and re-plan.
2. **Squeeze mode**: pass at up to 30 km/h at the smaller margin.
3. If the free width is below the squeeze limit, **tell the director**, which treats it as a blocked track.

Every escalation increments a counter. In the **tests** (section 18) the counters must be zero over 200 races and over the forced-incident scenarios. In the **shipped game** the same code is the safety net, so a rare bad case clears itself. A car can never block the race for longer than the director's time.

## 13. Pit lane, start, restarts and backmarkers [D]

- **Pit lane.** The pit lane is a second lane set: a fast lane and a working lane, a speed limit from the track file (`pit.speedLimitKmh`), boxes in the team order, and exit and entry geometry from `pit.entryAtM` and `pit.exitAtM`. A **double stop** makes the second car wait behind the first in the working lane (a real, short, bounded queue; its cost joins the stop-time estimate of doc 22 section 6.4). **Unsafe release** (a car leaving into another car's path) is a steward matter with the same swept test. Rejoining the track, the car enters as an obstacle with a predicted path, so cars on track move over by the planner and do not need a special rule.
- **The start.** The grid is staggered in two columns, about 8 m between rows [K]; the launch depends on reaction time (a random draw by driver), clutch, traction and the car ahead; the field enters the first corner with tighter margins and a higher chance of contact. The target is **about one race in five with a safety car on lap 1** (doc 17 section 5, from the 36.4 percent of safety cars that begin on lap 1 [V-D]). The formation lap follows doc 17.
- **Restarts.** Behind the safety car single file, leader controls the pace, DRS is off for two laps, overtaking is banned until the line (doc 06a 39).
- **Lapped cars and the blue flag.** A lapped car must let a faster car by at the first opportunity [K]. The **Yield** behaviour starts when the leader is within a time and a closing speed; the lapped car lifts and moves off the racing line before the next place it can, and the leader may pass anywhere the corridor allows, not at a pre-set spot. The F1 Manager 2022 report, in which lapped cars do not move aside or fight back after being passed [S, Gamepressure], is the failure this prevents, with a test (section 18). A lapped car that does not yield is a steward matter after a few sectors.

## 14. What the player sees and does [D]

The player never drives, so racing reaches the player through **information** and a few **levers** that map onto the model.

**Levers:**
- **Stance** per car: **Attack**, **Balanced**, **Defend** [D]. It shifts the strategic layer: how long a driver waits behind a slower car, how readily it commits, the margin it accepts, and the cost in tyres and energy. It is the quick lever that F1 Manager's pace and fuel selectors suggest; ours is limited to three words and has a cost. Doc 17 orders (Hold position, Let by, Do not fight, Free to race) sit on top.
- **Pit calls** (undercut, overcut, cover a stop), tyre and energy modes, and the radio (doc 17).
- **Delegation** (doc 19): at Delegate or Autonomous the race strategist handles these and you see its reasons.

**Information:**
- **Battle chips** on the timing tower: a bracket between cars within a second, a label (**Closing, DRS, Side by side, Defending, Switchback**) and the gap, updated live. Colour is never the only cue (doc 23).
- **Pit-wall voices** (doc 17) explain: "Car 2 is defending on tyres seven laps older; the undercut is on."
- **After the race** the debrief ties a fight to its cause (doc 17 "why am I slow?").

## 15. Cameras [D]

The aerial 3D view is the default (doc 03). Live racing needs more, because wheel-to-wheel fights read badly from a height. The owner's screenshots of another studio's game show the shapes worth having: a low trackside TV view, a chase view behind a car, a close wheel-to-wheel view, a pit-stop close-up and spray in the rain. These are common to motorsport TV, and ours are our own (doc 23 section 14). **A camera director** picks shots from the race state; the player can override.

| Shot | When | How |
|---|---|---|
| **Aerial tactical** | Default | High three-quarter view following the group of interest, with chips |
| **Trackside TV** | Corners, straights | Fixed low rigs outside the barrier along the circuit, long lens; cuts as cars pass |
| **Chase** | Following a selected car | Behind and above, with lateral lag |
| **Wheel-to-wheel** | Two cars within about 1 m laterally and 0.5 s | Low side view framed on the pair |
| **Pit** | A stop | Close view of the crew and the car |
| **Incident** | Automatically on contact or a spin | A short **replay** (about 8 s) of the stored snapshots from a different camera, then back to live |
| **Cockpit, front wing** | Slice 7 | Reuse the same scene (doc 03) |

- **Director rules:** each possible shot gets an **interest score** (gap, DRS, position, whether a player car is involved, pit events, incident severity, fastest lap, rain); it cuts to the highest, with a minimum dwell of about 4 s and no cut back for a few seconds. The player can pin a car, pin a shot, or turn the director off.
- **Camera data per circuit:** the build script places **trackside rigs** at corners and straights, outside the barrier and clear of the scenery (the same clearance script as the track), and a **pit rig**. Hand overrides are allowed in a data file. About +0.2 session with the circuit tools.
- **Replays are free:** the sim is deterministic and the snapshots are data, so a replay is the same snapshots rendered from another camera. The ring buffer holds the last 15 s of snapshots (20 cars at 30 Hz).
- **Readability aids for far cameras:** car chips with code and number, a bracket on a battling pair, and an option to draw cars up to 15 percent wider at far shots so side-by-side reads [D, cosmetic only; not in the sim].
- **Presentation of contact:** sparks, tyre smoke, debris bursts, a short camera shake, the damaged part shown on the car (doc 21's parts kit has a front-wing and nose variant for each team; a damaged variant of each is added), and gravel or grass spray from the surface.

## 16. The snapshot: what the renderer reads [D]

Per car, per step: world x, y, heading; s and n; speed; yaw offset; lateral acceleration (for car roll and the tyre squeal); wheel speeds and steering angle (for visuals); brake light; DRS flap; damage flags per part; tyre smoke and skid flags; behaviour and state (for chips); flag zone; pit state. Plus the **event log**: contact, overtake (with side and place), incident, flag, penalty, radio. The renderer **interpolates between two snapshots** (doc 03), and never changes the sim.

## 17. Data this adds [D]

| File or field | What |
|---|---|
| `data/era/racing.json` | The tunables in this doc: margins, lateral rate, behaviour thresholds and dwell, IDM and safe-distance parameters, flag caps, recovery times, error rates, contact outcome tables, camera rules |
| Track file `edges` | Kerb, run-off width and surface, barrier type, per stretch (build script, by archetype) |
| Track file `marshalPosts` | Marshalling sectors (build script) |
| Track file `cameras` | Trackside rigs and the pit rig (build script, with hand overrides) |
| Line family | Seven parallel lines and their profiles, computed at load (cached) |
| Parts kit | Damaged variants for front wing, nose, rear wing, floor edge, wheel |

## 18. Tests and calibration [D]

**Invariants (must always hold):**
- No two footprints overlap except at a recorded contact; no car leaves the track except by a recorded rule or incident; no car's speed jumps beyond the acceleration and braking limits.
- The **queue watchdog counters are zero** over 200 simulated races (slice 3 exit) and over a **forced-incident suite** of about 2,000 scenarios: a stopped car on the racing line at a corner exit, a stopped car mid-straight on the side, a spinning car in a braking zone, debris on the line, two cars blocking half the track, a blocked pit exit, a restart with a stalled car, a street circuit with a wall at the edge. In each, every other car passes or the director neutralises within its time.
- **Lapped cars yield**: in a test race a car one lap down is let by without a pre-set spot.
- **Determinism**: the same seed gives the same contacts and the same result, with and without the renderer, at any speed.

**Calibration targets (the numbers that already exist):** safety cars per race 0 in 45.5%, 1 in 41.3%, 2 in 9.9%, 3 or more in 3.3%, with 36.4% starting on lap 1; driver accident chance 4.5 to 7.2% per race; team failure chance 4.1 to 11.7%; the minimum pass gap about 1.0 s with 0.1 s and 0.6 s time losses; about 0.3 s per lap lost in a long duel; wake and slipstream shapes from doc 06. **Overtakes per race at a hard and an easy track** still need public timing data to tune against (doc 06). I did not find those numbers and will not invent them.

**Debug tools:** an overlay per car showing behaviour, corridor, lattice path and constraints; a replay by seed and tick; a **queue detector** drawn on the circuit. They are developer tools that ship as an option, since modders need them too.

**Performance:** the budget is unmeasured [K]. The slice 3a benchmark measures a 20-car race at 1x and at fast-forward; the fallbacks are staggering more, lowering the tactical rate to 5 Hz, and a coarser lattice.

## 19. What we do not do [D]

- **No rigid-body physics engine.** Cars are 2D footprints plus the slide model for out-of-control cars. A real engine costs determinism, performance and a lot of tuning for little gain at the camera distances of a management game.
- **No machine-learned drivers** in version 1 (a trained agent is not deterministic across versions and is hard to tune from data). The structure above can host one later; modders could.
- **No rubber-banding.** The AI never cheats (section 4, L3).
- **No pre-set overtaking spots.** Zone difficulty weights the choice (9.1).
- **No copied code.** I read no code from the projects named in section 2; the ideas (a line family, an action set, a utility state machine, sublane occupancy) are common, and if we ever use code from one of them its licence goes in the licence list (doc 18) first. The TUMFTM planner is LGPL-3.0 [S].

## 20. Scope, plan and batch 19

**Where it goes.** Doc 07's slice 3 becomes (each step ends playable in the lab or the race view):

| Step | Content | Session estimate [D] |
|---|---|---|
| 3a-0 | Lateral model, footprints, track edges, line family, corridor test, swept contact | 0.9 to 1.3 |
| 3a-1 | Following, wake and slipstream with real offsets, DRS | 0.6 to 0.9 |
| 3a-2 | The planner, behaviours, overtake and defend, back off, blue flags | 1.2 to 1.8 |
| 3b-1 | Contact outcomes, the slide integrator, damage, debris, the watchdog | 0.9 to 1.4 |
| 3b-2 | Hazard lifecycle, yellow zones, marshals, links to doc 17's director | 0.5 to 0.8 |
| 3f | Camera director, trackside, chase, wheel-to-wheel and incident replay, camera data | 0.9 to 1.4 |

The sum is about **+5.0 to +7.6** on top of the earlier slice 3 line. About 1 to 1.5 of that is already inside doc 17's neutralisation and race-day items (3b), so the net I add to the total in doc 12 is about **+3.5 to +5.5 sessions** [D]. **A throwaway "racing lab"** (a top-down page with 20 cars on one circuit, a "crash here" button and the queue detector) is the recommended first deliverable of 3a-0, about 1 to 1.5 sessions inside the 3a-0 and 3a-1 numbers, because the whole design stands on whether cars pass a wreck without queueing, and that is cheapest to test in two dimensions. It is code, so it waits for "go".

| # | Decision (batch 19, open) | Recommended | Answer |
|---|---|---|---|
| 1 | **Lateral model:** every car has a position across the track and occupies width; speed profiles on a line family of seven lines (section 5) | Yes | Open |
| 2 | **The queue rule:** a car is constrained only by what is in its own corridor; a hazard is an obstacle with a passing speed, not a slow car; a watchdog and a forced-incident test suite enforce it (sections 7, 12) | Yes | Open |
| 3 | **Overtaking emerges** from pace, room and rules; doc 06's 1 s threshold and time losses are calibration targets only; zone difficulty weights a choice and never gates it (section 9) | Yes | Open |
| 4 | **Defending follows the real rules:** one move, none under braking, racing room; the AI breaks them rarely and the steward sees it (section 10) | Yes | Open |
| 5 | **Contact and spins** come from the same model and play out as short deterministic clips with damage on named parts; no physics engine (section 11) | Yes | Open |
| 6 | **Yellow zones, marshals and recovery** with timers, and the escalation to VSC, safety car or red flag from doc 17; passing speeds as in the table in 12.3 | Yes | Open |
| 7 | **Blue flags and lapped cars** yield and are let by anywhere, not at pre-set spots (section 13) | Yes | Open |
| 8 | **Stance** per car (Attack, Balanced, Defend) as a quick lever with a tyre and energy cost, on top of doc 17's orders (section 14) | Yes | Open |
| 9 | **Battle chips** on the timing tower and pit-wall voices that explain fights (section 14) | Yes | Open |
| 10 | **Cameras:** a director with trackside, chase, wheel-to-wheel, pit and incident shots from slice 3 (not slice 7), the player can override; cockpit and front wing stay in slice 7 (section 15) | Yes | Open |
| 11 | **Automatic incident replays** (about 8 s from stored snapshots), skippable | Yes | Open |
| 12 | **A throwaway racing lab** (2D, 20 cars, a crash button, the queue detector) as the first step of slice 3, built only when you say "go" | Yes | Open |
| 13 | **Scope:** about +3.5 to +5.5 sessions net for live racing, with the data additions in section 17 | Yes | Open |

## 21. Sources

- Gamepressure, F1 Manager 2022 overtaking bug page. https://gamepressure.com/f1-manager-2022/overtaking-bug/zb102fb
- EA forums (F1 24 and F1 25 AI threads: slow damaged cars, AI not avoiding wrecks, qualifying pile-ups), search excerpts. https://forums.ea.com/discussions/f1-games-franchise-discussion-en/ai-overtaking-slow-cars/8453759 and https://forums.ea.com/discussions/f1-games-franchise-discussion-en/re-crash-physics/8475007
- Overtake.gg thread, AI cars stopping behind stationary cars, search excerpt. https://www.overtake.gg/threads/ai-bug-some-ai-cars-won%C2%B4t-start-after-restart.195311/
- Steam, F1 Manager 2024 qualifying thread, search excerpt. https://steamcommunity.com/app/2591280/discussions/0/4635988779091434918
- Game AI Pro, chapter 38, An Architecture Overview for AI in Racing Games. https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter38_An_Architecture_Overview_for_AI_in_Racing_Games.pdf
- SUMO documentation, the sublane model. https://sumo.dlr.de/docs/Simulation/SublaneModel.html
- Wikipedia, Intelligent driver model. https://en.wikipedia.org/wiki/Intelligent_driver_model (original: Treiber, Hennecke and Helbing, 2000, to check)
- TUMFTM, GraphBasedLocalTrajectoryPlanner (LGPL-3.0); the paper is Stahl et al., "Multilayer Graph-Based Trajectory Planning for Race Vehicles in Dynamic Scenarios", ITSC 2019 (not read). https://www.github.com/TUMFTM/GraphBasedLocalTrajectoryPlanner
- FIA, F1 driving standards guidelines (version 4.1, February 2025), search excerpt. https://api.fia.com/sites/default/files/f1_driving_standards_guidelines_version_4.1_feb_20_2025.pdf
- Formula 1, "Explained: everything you need to know about F1's driving standards guidelines". https://www.formula1.com/en/latest/article/explained-everything-you-need-to-know-about-f1s-driving-standards-guidelines.6VnN5LyImVruJmzaq7kZbh
- FIA, F1 penalty points overview 2025, search excerpt. https://www.fia.com/sites/default/files/2025_f1_guidelines_penalty_points_overview_-_14_may_clean_0.pdf
- Silverstone, F1 flags explained. https://www.silverstone.co.uk/news/f1-flags-explained-f101-beginners-guide-every-flag-formula-1
- FIA Insights, a new delta for double yellow flag zones. https://www.fia.com/news/fia-insights-developing-new-delta-double-yellow-flag-zones
- Heilmeier's dissertation on lap-wise race simulation (doc 06, cited there as [V-D]), and docs 06, 06a, 13a, 17 of this repo for the rules and calibration numbers.
