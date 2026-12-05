# 16 Car development and power units

Status: draft v3, 5 Dec 2026, all batches answered (v3 records the batch 7 answers of 13:02: your own power unit is paid by saving, a standing allocation and top-ups, and the parts a customer buys with the engine are all in the package. v2 recorded the owner's batch 6 answers of 12:47: facilities as one to five stars with a mixed start by grid standing, a possible fifth maker in era 2, and teams building their own power unit and parts). Design round 4. Nothing here is built. It carries out the owner's earlier answers on research and development, power-unit suppliers and the era 2 rules (section 1), and it replaces the one-paragraph "slice 4" in `07-workplan.md` and the "doc 16 will carry the detail" promises in docs 12, 13, 14 and 15.

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source during this round (section 15). Many pages came through a summarising tool, so fine details need a second look |
| **[K]** | General knowledge, not taken from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values for playtests and the Lap Lab, not facts |

Two honest limits up front. No source gives the size of a typical upgrade in tenths of a second, or how far predictions miss, so **every gain, cost and noise number below is a design value** [D] meant to land the season in a believable shape (section 11). What is real and sourced: the testing limits, the lead-time hints, the power-unit counts and penalties, and the freeze.

## 1. What is decided

| Decision | Source |
|---|---|
| R&D is spent as tunnel runs, CFD time and track time; each project has a **true** effect and a **predicted** effect with noise that shrinks with facilities and staff; the gap is the **correlation risk** | Doc 06 section 9, doc 01 |
| Every upgrade maps to a row of the car parameter sheet (doc 06 section 10) | Doc 06 |
| "Car Parts" in the reference screen is R&D, not setup; setup is doc 09 | Doc 09 section 6 |
| A technical review meeting decides development direction, tunnel and CFD split and staging; the TD hat can be delegated at four levels | Doc 08 sections 4 and 6 |
| Four fictional power-unit makers; works teams are 1, 2 and 6; customers as in doc 13; **a new team picks its supplier**; a successor inherits the contract | [owner] 5 Dec 04:25, doc 13 sections 3.3 and 3.4 |
| The works team's PU cost sits in the maker's own company | Doc 15 |
| Era 1 is the 2017 baseline for four seasons; era 2 is ground effect, 2022-2025-inspired, with a cost cap | [owner], docs 13 and 15 |
| The practice knowledge board has a `parts` row (one per part), run as part run (A) against control run (B) | Doc 11 section 3 |
| Reliability is physical state: stress and mileage against design life; the Beta-Bernoulli model is the AI's and the player's belief | Doc 06 section 7 |
| Chief engineer trackside decides reliability calls (when to turn an engine down); head of power-unit integration links the team to the supplier | Doc 14 section 3.2 |
| **Batch 6, all eleven answered yes** (5 Dec, 12:47): development model, one pool of aero units with a method per project, next-year-car share, correlation break, revert until parc fermé, contracts, supplier relationship, tactical penalties, Supervise as the default delegation | [owner] |
| The **team principal can also set the next-car share** (and any other technical-review choice at Hands-on) | [owner] 12:47 |
| **Facilities are one to five stars**; a better facility means better results in its field; each team starts with a mixture of ratings that follows its grid standing at the start of the save; upgrades cost money and time | [owner] 12:47 |
| **Four makers, with a potential fifth joining in era 2.** A team can build its own power unit and the necessary parts, which is very expensive and has big downsides at the start | [owner] 12:47 |
| **Batch 7, yes to 1, 2, 3 and 6** (13:02): own programme start window, one fifth-maker slot, newcomer catch-up, facility prices and starting stars | [owner] 13:02 |
| **Own power unit: "teams can save for it" as a long-term goal.** Unspent money carries into the next season and next year's budget is added to it; or a set amount comes out of the budget every year once the project starts, and the player can add to it at any time to speed it up | [owner] 13:02 |
| **"Necessary parts" means all the parts customer teams buy with the power unit** (the whole package, section 8.6) | [owner] 13:02 |

## 2. What real F1 shows

### 2.1 Limits on aerodynamic testing [S]
- **2014 form:** an eight-week "aerodynamic testing period". Wind-tunnel use is measured as wind-on hours, CFD as teraflops. Each counts as one unit and **the cap is 30 units per period**, in any mix (all tunnel, all CFD or both). The earlier agreement allowed 60 hours or 40 teraflops, so this was far tighter. The tunnel is also limited to 80 runs and 60 hours a week, with a single model (Autosport, "new aero restrictions for 2014").
- **Later era 1 detail** from the earlier searches in this round: models at 60% scale, a 50 m/s wind-speed limit and 65 runs a week. These came through a summary; read the regulation text before using them as fixed constants.
- **2021 sliding scale:** the allowance depends on the previous season's constructors' position: fifth place is 100%, the champion 90%, last place 112.5%, in 2.5% steps (Brawn: "a gentle correction").
- **2022-2025:** the champion gets **70%**, then 5% per place, so seventh place has the full base (40 runs a week), and last place gets **115%** (46 runs a week). A period is eight weeks, so the base is 320 runs and 2,000 CFD items per period; tenth place gets 368 runs and 2,300 items, first place 224 runs and 1,400 items. The top three can do less than half the aero work they did in 2020.
- **When it resets:** positions come from the previous season until 30 June, then from the standings on 30 June. A new entrant gets what last place got the year before.
- **Breach penalty:** Red Bull's cost-cap breach cost it **10% of its allowance**, which turned 70% into 63%, roughly 1.5 places of handicap (The Race).
- **Track testing** is separate and restricted: two four-day pre-season tests, two two-day in-season tests and a 15,000 km cap on current-car testing in 2017 (`06a`, Art. 10.5-10.6).
- Teams still prefer the higher place: Motorsport Magazine reports teams and drivers choosing the championship position over the extra testing. In the game, prize money and prestige (doc 15) pull the same way, so the scale softens a lead without making losing attractive.

### 2.2 How long things take [S, thin]
- A front wing needs **about four to six weeks of intensive design** after it leaves the tunnel, then production, which is also intensive (F1.com, "Pursuit of performance").
- Larger changes are tested on and off the tunnel model several times; smaller ones (floor, bargeboards, front wing, brake ducts) go to the car as soon as tunnel gains are found.
- Teams now bring parts to **most races**; "the major upgrade has become a bit of a myth". A team far ahead may skip a race and batch updates; a team in a tight fight sends everything through at once.
- Teams **develop the current car until about October and start the next one in January**. The chief technical officer sets earlier in the year how much tunnel time goes to this car and how much to next year's (Autosport, "key timelines"). The monocoque's outer surfaces are fixed around August, with detail design into the last quarter. The gearbox cassette rarely changes.
- The article sources give no lead times for other parts, no design-freeze date and no gain sizes. The lead times in section 4 are design values.

### 2.3 Why upgrades fail [S]
The Race lists the causes of the gap between simulation and track in the ground-effect era: downforce that rises sharply near the track and is hard to simulate; porpoising; ride height that moves with speed and driving style, with large effects in yaw; less suspension movement to hide aero behaviour; front-wing balance between low and high speed; simplified top-body aero; capped tunnel and CFD time; the cost cap limiting production and staffing; and tyre sensitivity. Red Bull and Ferrari had correlation or floor problems; McLaren built its pace on a series of large upgrades; Aston Martin fell behind Mercedes despite sharing its tunnel and pointed to a new tunnel as the fix. The article gives **no predicted-versus-actual figures** and describes no formal reversal.

### 2.4 Power units
- **Era 1 (2017):** four power units per driver per season; six elements (ICE, MGU-K, MGU-H, energy store, turbocharger, control electronics); a **10-place penalty for the fifth of any element, five places for each further one**; a gearbox must last six consecutive events, each early change costs five places (`06a`, Art. 23.3 and 23.5a). The text as read says four of each element; my general knowledge says the energy store and control electronics were limited to two, so a second read is needed [K versus S].
- **Customers:** the supply price for customers fell from about €20-25m to about **€12m** by 2017, and a maker with the fewest customers can be compelled to supply a team that has none [S, earlier searches]. Works and customer teams must run identical control software and fuel and oil unless the customer chooses otherwise (Motorsport.com, "How F1 stopped insane engine spending war"). The development "token" system was removed for 2017 [S, earlier searches].
- **Era 2:** the power unit is **frozen**: the ICE, turbo, MGU-H, exhaust, fuel and oil specifications were fixed by 1 March 2022, other elements later, and from 2023 to 2025 no performance upgrades are allowed, with exceptions for reliability and cost saving and "minimal incidental changes". The relative performance of the four makers stays unchanged for the freeze (Motorsport.com, Autosport, F1.com). Customer supply is capped at **€15m**, and bench hours are restricted (Race Engine Suppliers). The cost cap excludes power-unit manufacture [S, doc 15].
- **Era 2 allocation and penalties:** three ICE, three turbochargers, three MGU-H, three MGU-K, two energy stores and two control electronics per driver per season; the first extra element of any type costs 10 places, each further one 5; penalties at one event add up; a total above 15 places means starting from the back (F1.com, Jalopnik, Planet F1). The exhaust allowance and the gearbox rules in era 2 are not firmly read (a pool of five gearboxes appears in a recent explainer).
- **Tactics:** in 2022 there were 137 power-unit penalties; Ferrari took 16 and Mercedes 3. Teams use penalties as a strategic tool, taking them where overtaking is easy (Autosport, Symonds).

### 2.5 Newcomers: what real F1 shows [S]
- **Honda's return in 2015** (with McLaren) is the model of a bad start. Honda says the development period was under two years and far too short, and that the power unit's durability and reliability suffered (Honda's own season page). The team was at times about 200 bhp or more behind on parts of the lap (The Race; Motorsport.com's analysis put the worst case near 240 bhp). It used up its permitted allowance of elements before the halfway point (Sky Sports). At Spa it took a record 105 places of grid penalties across the two cars (Jalopnik), and 310 places over the season (Motorsport.com).
- **Red Bull's own engine** is the model of a well-funded start. Work began in early 2022 on a purpose-built engine hall, the first ICE fired in August 2022, the first single-cylinder engine ran in under 55 weeks, and the race debut was four years later in 2026 (Autosport, Motorsport.com, Racer). The investment was described as in the hundreds of millions of dollars (Autosport), and the power-unit cost cap, separate from the team cap, made the gamble possible: $95m a year for 2023-2025 and $130m from 2026 (Racer). The team was reported to win races in its first year as a maker (The Race, 2026). So a good start is possible, and the game keeps that as a lucky draw.
- **The 2026 catch-up rule (ADUO)** lets a maker whose ICE is 2% or more behind the best get one extra upgrade this season and one next, and 4% or more behind gets two and two, with extra development money outside the cap (F1.com, Motorsport.com, F1technical). It is the real precedent for a newcomer catch-up (section 8.6).

## 3. The car as development areas [D]

A car has **twelve development areas**. Each has a **spec** (a number from 0 to 100), a **ceiling** set by the car's concept (80 to 100), and weights that turn spec into changes on rows of the parameter sheet. The lap-time sim, not a table, turns those changes into seconds, so the predicted gain of a project is computed in the Lap Lab way: change the parameters, rerun the lap sim at a reference circuit set, take the difference.

| # | Area | Parameter rows it moves (doc 06 section 10) | Constrained by |
|---|---|---|---|
| 1 | Front wing | Front downforce and drag, front share of downforce, wake sensitivity | Aero units; tunnel |
| 2 | Rear wing and DRS | Rear downforce and drag, DRS drag delta | Aero units |
| 3 | Floor and diffuser | Downforce, drag, ride-height sensitivity, porpoising risk (era 2) | Aero units; the most sensitive area |
| 4 | Bodywork and sidepods | Downforce, drag, cooling, wake | Aero units; PU cooling |
| 5 | Suspension and platform | Mechanical grip, platform control, kerb tolerance (doc 10) | Design office; manufacturing |
| 6 | Chassis and mass | Car mass above the minimum, CoM height, stiffness | **Next car only** (monocoque) |
| 7 | Brakes and cooling ducts | Brake fade and cooling | Design office |
| 8 | Transmission | Gearbox reliability, shift quality | Long lead time; **in the customer package** (section 8.6) |
| 9 | PU installation and cooling | Cooling drag, power available in heat, integration level | The maker's data; **in the customer package** |
| 10 | Energy software and controls | Deployment efficiency, drivability, differential control | Software time only; **in the customer package** (customers run the works software [S]) |
| 11 | Reliability programme | Component margins, early-warning quality (doc 06 section 7) | Test and development |
| 12 | Pit equipment | Stationary-time mean and variance (doc 06 section 7) | Factory manager |

Notes:
- **Diminishing returns:** a project's gain is its nominal size times (1 minus spec divided by ceiling). A well-developed area gives less, so a leading team finds each tenth harder than a back team does.
- **No decay:** spec never falls on its own. Rivals simply move past you.
- **Mass:** every project has a mass change. Mass above the minimum costs about 0.03 s a lap per kilogram [K, to check in the Lap Lab]; mass below the minimum becomes free ballast for balance.
- **The era sheet** names the areas that exist and what they move. Era 2 adds the underbody tunnels to area 3 and removes bargeboards from area 4; the code does not change.
- **Concept:** each team has one **concept** per era (for example "low drag", "high downforce", "wake-friendly"). It sets the ceilings and the starting spec of every area. A concept change is a large next-car project and loses most of the learned correlation.

## 4. The project pipeline [D]

### 4.1 Stages
**Idea** (head of aero or chief designer proposes, with a predicted gain) → **Research** (tunnel and CFD, uses aero units) → **Design** (design office hours) → **Manufacture** (factory slots, cost) → **Delivery** (at the next race hall) → **Fit** → **Verdict** (section 6) → **Keep or revert**.

Each stage is limited by a different resource: aero units (the rule limit), design-office capacity (headcount times quality, doc 14), factory capacity (slots, manufacturing stars) and money (section 9). The technical director arbitrates, and a team can run only a limited number of projects at once (the **work-in-progress limit**, about 6 for a front team and 3 for a back team at the start).

### 4.2 Project sizes and lead times (design values, in weeks)

| Class | Examples | Nominal gain at spec 0 (s a lap, reference) | Aero units | Design | Manufacture | Cost for a front team | Mass change |
|---|---|---|---|---|---|---|---|
| Small | Wing flap, mirror, brake duct, controls update | 0.02 to 0.04 | 60 | 2 to 3 | 1 to 2 | $0.8m to $1.5m | ±0.3 kg |
| Medium | Front wing, rear wing, floor edge, sidepod inlet, suspension geometry | 0.06 to 0.12 | 200 | 4 to 6 (the sourced front-wing figure) | 2 to 4 | $3m to $6m | ±1 kg |
| Large | Floor concept, bodywork rethink, new rear suspension | 0.15 to 0.35 | 600 | 8 to 14 | 4 to 8 | $10m to $18m | ±2 kg |
| Software | Energy map, differential control, brake-by-wire calibration | 0.02 to 0.08 | 0 | 2 to 6 | 0 | $0.2m | 0 |
| Gearbox casing | Lighter cassette housing | 0.03 to 0.06 | 0 | 16 to 24 | 8 to 12 | $4m | -1 kg |
| PU installation | Repackaging for the maker's new spec | 0.03 to 0.10 | 100 | 10 to 16 | 4 to 6 | $3m | ±1 kg |
| Chassis | New monocoque | 0.10 to 0.25 | 400 | Surface defined around week 31, detail to week 44 | 12 to 16 | $12m | -3 to +1 kg |

- The aero unit counts include the dead ends that never become parts. A medium project at 200 units is about 1.5 times what a good iteration chain needs.
- **Chassis and mass projects only go on the next car** (the monocoque is fixed for the season); a gearbox casing is also a next-car item unless the team spends a late-season slot.
- **Quick items** (small) can reach the car in about five weeks from the end of research; large items take about four months from idea to car. An upgrade can be started at any time; the planner tells the player the earliest race it can reach.
- **Costs** are scaled so that development lands at 20% to 25% of a front team's budget (doc 15 section 7.1), mostly parts, tooling and running costs; wages are separate. Back teams pay the same prices, so the same project costs them more of their budget.

### 4.3 Research method [D]
Each research project picks a method, which is the meaning of "split the tunnel and CFD allowance" in doc 08:

| Method | Aero units | Prediction noise | Notes |
|---|---|---|---|
| Tunnel-led | x 1.0 | x 0.9 | Needs a good tunnel; the usual choice for a floor or a new concept |
| Balanced | x 0.8 | x 1.0 | Default |
| CFD-led | x 0.6 | x 1.3 | Cheap and quick, noisier; strong with a good CFD cluster |

### 4.4 Packages and staging
A **package** is the set of parts the plan delivers to one race. The technical review stages them: **rush** (everything the moment it is ready), **standard**, or **batch** (hold small items for a larger package). The real pattern (section 2.2) is more often "most races"; a team far ahead of its rivals can batch, a team in a fight rushes, and the AI follows the same rule. Each part is made as **one set** (one car) or **two sets** (both). The default is one set first, so the part is tested against a control car on Friday (doc 11), and the second set follows if the verdict is good. Making two sets at once saves a week and costs the price of a spare if the part fails.

### 4.5 Fit, parc fermé and reverting
- A part must be at the circuit before the first session in which it is used.
- From the first time the car leaves the pit lane in qualifying until the race, only the changes doc 09 allows are possible (`06a` Art. 34). A part that was not verified by then runs on trust or stays in the garage.
- **Revert** is allowed until parc fermé. A reverted part keeps its design (the area learns from the measurement) and loses the manufacturing cost; the spare set is scrap.

### 4.6 The next-year car
From the first week of the season the team can start the next car. The technical director **or you** (at Hands-on, the team principal can set it directly [owner]) sets a **share of the aero units that goes to next year's car**, starting at 15% and rising to 100% by the last period (doc 13 calls this "next year's car competes for resources with this year's"). The AI follows the same rule.
- **Carry-over:** in a stable era the next car starts at 90% of this car's spec in each area. At the era change (doc 13 section 6) only 25% carries over, so every team starts from a lower base, and what is left is knowledge, not parts.
- The next car's concept can change; the technical director proposes it at the technical review in the summer.

## 5. Aero testing allowance [S, D]

- **One pool** called **aero units** for the player: one unit is a tunnel run or 6.25 CFD items (the era 2 base ratio of 2,000 items to 320 runs). The real caps are separate numbers; I merged them because the player's real choice is the split, which section 4.3 gives. If the real two-meter rule matters later it is one data flag (`dev.atr.separateCaps`).
- **Periods:** eight weeks, six a year, at weeks 1, 9, 17, 25, 33 and 41 on the doc 13 calendar; weeks 49 to 52 are a shutdown (no tunnel or CFD, as real teams have shutdown periods [K]).
- **Allowance in era data** (per period, in aero units):

| | Era 1 | Era 2 |
|---|---|---|
| Base | **520** (65 runs a week times eight weeks, flat for everyone [S, D]) | **320** (40 runs a week times eight weeks [S]) |
| Scale by position | None | 70% for the champion up to 115% for last, in equal steps over the number of teams (5% for 10 teams, 4.5% for 11) [S, D] |
| When positions are read | | Previous season's order until the summer break, then the standings at the summer break [S: 30 June] |
| New team | | Gets what last place gets [S] |
| Breach penalty | | Minor cost-cap breach: -10% of the allowance; material: -20% [S for 10%, D for 20%] |

- The era 1 base is deliberately larger than the era 2 base, which matches the real step down when the sliding scale arrived (the top three lost more than half of their aero work [S]). The era 1 number is the weakest here (a summary of a limit that was written as 65 runs and a combined cap); the unit cap is the first thing to calibrate in the Lap Lab.
- **The allowance cannot be overspent.** The planner blocks it, the AI obeys, and a weak head of simulation shows up as a **counting error** that wastes about 2% of a period rather than a breach.
- Unused units do not carry over.
- **Track time** is a second, smaller resource: pre-season tests and in-season tests (doc 13 section 4.2) give real data that raise the learned correlation (section 6) and mileage on the power unit. It is not an allowance the player manages.

## 6. Correlation, predictions and verdicts [D]

### 6.1 The model
- When a project is created the world draws a **true gain**: nominal size times (1 plus a draw with a standard deviation of 0.30, truncated at -0.5 to +1.0), times the diminishing-returns factor. The player never sees it.
- The team's **prediction** is the true gain times (1 plus the area's **bias**) plus noise with a standard deviation of **sigma times the nominal size**, where

  sigma = sigma(era) x S(area) x (1.3 - 0.6 F) x (1.15 - 0.3 Q) x (1 - 0.4 K) x method factor

  F is the facility score (the mean of tunnel, CFD and simulator stars, rescaled so one star is 0 and five stars is 1); Q is the head of aero's and the head of simulation's skill (0 to 1); K is the **learned correlation** in this area (0 to 1); S is a sensitivity per area (floor 1.5, front wing 1.0, rear wing 0.7, suspension 0.6, others 0.6 to 1.0). sigma(era) is **0.30 in era 1 and 0.50 in era 2** (the ground-effect cars are more sensitive, section 2.3).
- Examples: a mid team in era 1 at F = 0.5, Q = 0.5, K = 0.3 has noise of about 26% of the nominal size on a front-wing prediction; the best team about 14%, the worst about 37%. In era 2 the worst team's floor prediction is off by about as much as the whole gain (about 93%).
- **Bias:** normally zero. When correlation **breaks** (below), bias becomes +0.3 to +0.6 for the affected areas, meaning the tunnel over-promises, and the team does not know.

### 6.2 What breaks correlation
A new tunnel model or tunnel recalibration; a concept change (new floor in era 2); the head of aero or head of simulation leaving; a period of heavy staff turnover (doc 14); and the era change. Several can stack. It is team-level, with a different strength per area.

### 6.3 How it shows
- **Before the verdict** the player sees "+0.08 s a lap, plus or minus 0.03, confidence Medium" (the confidence words come from sigma). The shown error bar is what the engineers believe; when correlation is broken they are **overconfident**, because they cannot see the bias.
- **After the verdict** the prediction is replaced by the measured gain with its own error. Three or more disappointing verdicts in one area family make the head of aero flag "something is off with correlation" and propose a **correlation study**.
- **Correlation study:** a project that costs aero units (about 150), track time (a test day or a practice session) and about $1m; it removes the bias in the studied area and lifts K by 0.2. Skipping it keeps the bias.
- **Learning:** every verdict raises K for its area by 0.05 to 0.1; K falls by half at a concept change and to a quarter at the era change.

### 6.4 The verdict
The `parts` row on the practice knowledge board (doc 11) is the measurement. A part is fitted to one car and run against a control; each run adds knowledge, and at 60% knowledge the engineer states a verdict from the ratio of measured to predicted gain: **better than predicted** (over 130%), **as predicted** (80% to 130%), **disappointing** (above zero but under 80%) or **wrong way** (a loss). A weak engineer's verdict is noisier; a rookie in FP1 gives car-class information at close to full value (doc 11 section 5a), so a part can be tested in the rookie session. The verdict arrives in the inbox, and the **post-mortem meeting** (doc 08 section 6, card C) uses predicted against measured.
- If the verdict is "wrong way", the planner recommends **revert** (section 4.5).
- If a part never gets enough running (a rained-out Friday), the verdict waits and the decision is made on the prediction, which is the real dilemma.

## 7. Facilities [owner, D]

Five facilities, each **one to five stars** [owner]. A better facility gives better results in its own field, a team can hold a **mixture** of ratings, upgrading costs money and time, and an owner decides how much to fund.

### 7.1 What each star does [D]
| Facility | What more stars give | Per star |
|---|---|---|
| Wind tunnel | Yield per tunnel unit; part of the facility score F (correlation); research speed | Yield 0.8 + 0.08 x stars (0.88 at one star, 1.20 at five) |
| CFD cluster | Yield per CFD item; part of F | Same formula; CFD-led research uses these stars, tunnel-led uses the tunnel's, balanced uses the mean |
| Driving simulator | Setup carry-in at the start of a weekend (doc 11 section 4), driver familiarity, part of F | Carry-in knowledge +3 points per star above one |
| Rigs and test equipment | Yield of reliability and PU-installation projects; element life; narrower early-warning bands | Element life +3% per star above one; bands 8% narrower per star |
| Manufacturing | Number of parts being made at once; lead times; chance a part arrives defective (a week lost) | Capacity slots 2 + stars; manufacture weeks x (1.3 - 0.1 x stars); defect chance 14% - 2% x stars |

F is (stars - 1) / 4, averaged over tunnel, CFD and simulator, so three stars everywhere is F = 0.5.

### 7.2 Upgrading a facility: money and time [D]
One star at a time. The money is paid in instalments over the build time. The old rating applies until the work finishes.

| Facility | One to two | Two to three | Three to four | Four to five |
|---|---|---|---|---|
| Wind tunnel | $15m, 60 weeks | $30m, 80 weeks | $50m, 104 weeks | $80m, 130 weeks |
| CFD cluster | $4m, 20 weeks | $8m, 30 weeks | $14m, 40 weeks | $22m, 52 weeks |
| Driving simulator | $6m, 30 weeks | $12m, 40 weeks | $20m, 52 weeks | $30m, 65 weeks |
| Rigs and test equipment | $4m, 30 weeks | $8m, 40 weeks | $14m, 52 weeks | $22m, 65 weeks |
| Manufacturing | $10m, 40 weeks | $20m, 60 weeks | $35m, 80 weeks | $55m, 104 weeks |

- Taking everything from one star to five costs about $460m, so no team does it quickly. The last tunnel step is the real analogue of a new wind tunnel, which takes years (Aston Martin's new tunnel is the real example [S]).
- A project that costs more than about 20% of the year's budget needs the **owner's agreement** at the annual capital meeting (doc 15 owner types: a billionaire or a corporate parent says yes more easily than an investor group).
- In era 2 capital spending runs through the plant and machinery allowance of about $45m over four years and then counts against the cap (doc 15 section 2.7 [S]).
- **Neglect:** if the upkeep inside the facilities budget line stays unpaid for two seasons, a facility loses one star. Nothing else ages in version 1.
- The AI follows the same rules at a slower cadence, and a team that needs more tunnel runs than its rating allows is told so.

### 7.3 Starting stars by grid standing [D]
The ten set teams start with a mixture that follows their standing and archetype (doc 13 section 3.3). The front teams are strong nearly everywhere, the back teams weak nearly everywhere, and each has a gap or a strength that tells a story.

| # | Archetype | Tunnel | CFD | Simulator | Rigs | Manufacturing | Mean |
|---|---|---|---|---|---|---|---|
| 1 | Dominant works team | 5 | 5 | 5 | 4 | 5 | 4.8 |
| 2 | Heritage giant | 4 | 4 | 4 | 5 | 5 | 4.4 |
| 3 | Rich private challenger | 4 | 5 | 5 | 3 | 4 | 4.2 |
| 7 | Sleeping giant | 4 | 4 | 5 | 4 | 4 | 4.2 |
| 6 | Returning works team | 3 | 3 | 3 | 4 | 4 | 3.4 |
| 5 | Heritage independent | 3 | 3 | 3 | 3 | 4 | 3.2 |
| 4 | Lean overachiever | 2 | 3 | 2 | 2 | 3 | 2.4 |
| 10 | Struggling independent | 3 | 2 | 2 | 2 | 3 | 2.4 |
| 8 | Junior sister team | 2 | 2 | 2 | 2 | 3 | 2.2 |
| 9 | Newcomer, outsourced parts | 2 | 2 | 1 | 1 | 1 | 1.4 |

A team that founds as the 11th starts at one star everywhere except where it takes over a bench identity's facilities (doc 13 section 3.1), and a buy-out keeps the facilities.

## 8. Power units

### 8.1 The makers [D]
Four makers at the start; **a fifth may join in era 2** [owner] (section 8.6). Maker names come with the fixed-world content (doc 13 section 3.5). Starting strengths for era 1, with the 2017 world as the guide [K]:

| Maker | Works team | Customers | Power (kW below the best) | Energy recovery and efficiency | Element life (ICE, km) | Cooling need (drag) | Development rate |
|---|---|---|---|---|---|---|---|
| A | 1 | 4, 5 | 0 | 1.00 | 6,000 | 1.00 | High |
| B | 2 | 9, 10 | 6 | 0.98 | 5,600 | 1.02 | High |
| C | 6 | 3, 8 | 16 | 0.96 | 5,300 | 1.04 | Medium |
| D | none | 7 | 32 | 0.92 | 4,200 | 1.10 | Medium, weakest |

- The lap sim turns power and energy into time. The rule of thumb to check in the Lap Lab: 10 kW is about 0.10 s a lap on a power-sensitive circuit and 0.04 s on a slow one [D]; it is not a constant.
- **Priors for element life** use the failure range in doc 06 section 7 (a team fails in 4% to 12% of races [V-D]); about half of that is the power unit.

### 8.2 Development in era 1
- Each maker pushes toward a common **ceiling** set by the fuel-flow limit (100 kg/h in 2017 [S, `06a`]): each season its power rises by its development rate times the distance to the ceiling, plus noise. Weaker makers close the gap faster in absolute terms and never pass a stronger maker with the same drive, as in the real 2014-2017 pattern of catching up [K].
- **Spec steps:** a maker brings one or two **new specs** a season at set races, a step of about 3 to 9 kW with a risk of lower reliability if rushed. **Customers get the same spec**: the regulations require identical control software and fuel unless the customer chooses otherwise [S]. Production limits mean a customer can still be one or two races behind, depending on the supplier relationship (section 8.5) [D].
- **There is no token system** in either era: no spec-count limit beyond the element allocation [S for 2017].

### 8.3 The freeze (era 2)
- At the era change the makers **homologate** a new frozen spec: new strength is 0.6 times the old (rescaled) plus 0.4 times a fresh draw, and the **spread between makers is compressed by half**, as in the real 2022 field (the makers were close [K]).
- During the freeze only **reliability fixes and "minimal incidental changes"** are allowed; the relative performance stays unchanged [S]. Reliability improves a little each season through those fixes (element life +3% a year [D]).
- A **newcomer** (a fifth maker) is not frozen for its first two racing seasons (section 8.6).
- Era 2 supply price is capped at about **$16m** (about €15m [S]); bench-hour limits are not modelled.

### 8.4 Supply contracts [D]
| Field | Era 1 | Era 2 |
|---|---|---|
| Length | 1 to 3 seasons | Same |
| Price a season for a customer (all elements, spares, trackside support) | **About $13.5m** (the €12m cap [S]); weaker makers may discount | **About $16m** (the €15m cap [S]) |
| Works team | Maker's own company pays (doc 15) | Same |
| Spec | Same as works, delivery as section 8.2 | Frozen spec |
| Supplier staff | Power-unit engineers are the supplier's people (doc 14 section 3.2) | Same |
| Obligation to supply | The maker with the fewest customers must supply a team with none [S] | Same |

- **A new team** (the 11th) asks every maker on the grid. The maker with the fewest customers (at the start, D) **must** offer a contract; the others may refuse if they would exceed four customers [D]. A newcomer maker has no such duty until its third racing season [D].
- **Contract talks** open at the summer break and in the off-season. The supplier for next season is **locked at the end of week 4** (the car is designed around it); a forced change later (a maker leaves) is out of scope for v1.
- **What a customer buys:** the power unit and the rest of the package (transmission, installation kit and cooling, energy software), section 8.6. Areas 8, 9 and 10 follow the supplier's spec.
- **Switching** costs a lower **integration level**: a team that changes maker starts at 60 out of 100 and gains 15 a season to a cap of 90; a works team is always 100; a customer that stays starts the next season where it ended. Integration moves cooling drag and weight by up to about 0.15 s a lap at level 60 and nothing at 100 [D].
- The price is an expense in the ledger (doc 15) and is **outside the era 2 cost cap** [S].

### 8.5 Supplier relationship [D, first cut if scope grows]
A 0-to-100 number shown in five words (Warm, Good, Neutral, Cool, Cold) per supplier. It moves with results (a customer's wins make the maker look good), media (criticism, doc 14), paying on time, how many special requests the team makes and the contract length. It decides:
- **Spec delay** for a customer: 0 races when Warm, up to 2 when Cold.
- **Spare priority** when supply is short (a new spec exists in limited sets, works first).
- **Willingness to renew** and to discount.
At a works team the relationship is with the maker's head, and it also sets how much say the player has on the maker's priorities (power against reliability) at the **annual PU programme meeting**. A customer can only ask.

### 8.6 A fifth maker and your own power unit [owner, D]
The owner's 12:47 answer: the field has four makers, **a fifth may join in era 2**, and a team can **build its own engine and the parts it needs**, which is "mighty expensive" and has "massive downsides at the start". Built here as follows.

**The slot.** Era 1 has four maker slots and era 2 has five (data `pu.makerSlots`). Slot E is filled once, at the first claim:
1. **Your own programme** (below), if you start one **before the era notice** (the start of season 1 or season 2, a lead of four or three seasons). It claims the slot and no draw is made.
2. If not, at the era notice after season 2, one draw from the save seed: an **external manufacturer** joins (40% [D]), **team 3** (the billionaire-owned challenger) has started its own programme (20% [D]), or **nobody** joins (40% [D]). The external maker is a fixed fifth fictional name in the world data, as the other four are, so the world stays the same in every save and only the draw changes. It signs, as its works partner, the team whose supply contract ends at the era change and whose supplier relationship is the lowest.
3. A programme you start **after** the notice (the start of season 3 or 4, a lead of two or one) can claim the slot only if the draw left it open ("nobody"). Starting early is the safe way to get it, and the late start is a gamble.

**Your programme.**
- **Start window:** at the start of any of seasons 1 to 4, so the first PU runs in the first season of era 2 (season 5). The earlier you start, the longer the **lead** (L, in whole seasons: four at the start of season 1, one at the start of season 4). If you want programmes in era 1 as well, `pu.programme.openFromEra` is a one-line data change; the default is a first racing season in era 2 only.
- **Who can pay for it [owner, 13:02]:** any team, over years, from its own money (the funding routes below). A billionaire or corporate-parent owner can add to it, but no owner is required to carry it. The owner's say is a pitch card at the start (section 8.6, "Starting it").
- **Money [D]:** a plant of about $90m (engine hall, dyno cells, machining), about $45m a year of development in the lead seasons, then about $95m a year once racing (the real 2023-2025 power-unit cap [S]). That is about **$275m through the first racing season with two seasons of lead, and about $365m with four**, then about $95m a year. It sits in the **maker company's own ledger**, **outside the team cost cap** and under the power-unit cap from the first racing season [S].
- **People:** a named **managing director of the power-unit company** is hired when the programme starts (a 31st named role, doc 14), and a department of engineers is built on the same rules as other departments.
- **Milestones** (board objectives, doc 13 section 5.2): first fire-up of the engine (about 55 weeks after the start for a well-funded programme [S]), a full power unit on the dyno, homologation at the start of era 2, first race, first finish, first points. Missing them hurts the owner's patience.
- **Contract rule:** your supply contract cannot run past the start of era 2, so you are not left without an engine.
- **Cancelling** is possible at any time; the money is written off, the staff leave and the owner's mood drops.

**How you pay for it: save, allocate or top up [owner, 13:02, D].** The owner's words: teams can save for it as a long-term goal; money unspent at the end of a season carries into the next, and next year's budget is added to it; or, once the project starts, a set amount comes out of the budget every year and the player can add to it at any time to speed it up. All three work together.
1. **Carry-over (a general rule, doc 15 section 3.3).** Money left unspent at the end of a season stays in cash, and the next year's budget is added to it. The finance director's plan shows income expected and cash brought forward as two lines.
2. **The PU fund.** You can **earmark** any part of that cash as the power-unit fund. It is a labelled pot in the ledger that the other budget lines cannot touch unless you release it. **The fund can fill before the programme starts**, so you can save for it as a long-term goal and start when it covers the plan. Money in the fund earns nothing and is never lost; releasing it is allowed at any time and an investor owner notes it.
3. **Standing allocation.** Once the programme starts, a set amount comes out of the budget **every year** (the default is the planned rate: $45m a year of development in the lead seasons, $95m a year once racing). It is a first-call line in the finance director's plan, and you can change it once a year at the budget meeting. If cash cannot cover it, other lines are cut first and the plan shows which, and a missed payment stalls the programme.
4. **Top-ups at any time** from cash or the fund, to speed the programme up (next paragraph).
5. **The owner's money.** A billionaire or corporate-parent owner can offer to pay part of the plan or underwrite a shortfall, as a card at the owner meeting. It is an offer, never a requirement.

**Progress [D].** Programme progress counts in **programme-seasons** (PS). One PS is $45m of development spending, **on top of the $90m plant**, which is built first and takes at least about 55 weeks. At the planned rate a calendar season adds 1.0 PS. Spending more speeds it up with diminishing returns: each extra $45m above the planned rate in a season adds 0.6 PS, up to a ceiling of twice the planned spend, which gives at most **1.6 PS per calendar season** (engineers, dyno cells and machining cannot be bought without limit). Spending less than planned adds proportionally less. Progress is capped at 4 PS. The number that matters is **PS at the first race** (written P below). A team that saved up and starts in season 1 reaches 4 PS at the planned rate; a team that starts in season 4 can reach at most about 1.6 PS even with all the money it has, so **money cannot buy back lost time**.

**Starting it.** A **pitch card** at the owner meeting shows the total plan, the share already in the fund, the standing allocation and the milestones. The owner's answer depends on owner type, patience and how much of the plan the fund already covers: an owner-manager asks about the budget share, a corporate parent about the brand plan, a billionaire says yes more easily, and an investor group needs the fund to cover most of the plan and a credible path. A refusal can be asked again after the next season. An owner never forces a stop; a stop comes only through the board ladder (doc 13 section 5.2).

**Downsides at the start [owner, D, modelled on Honda 2015 (section 2.5)].**
- **Power gap** to the best maker: 70 - 12 x P kW, with a draw of about 12 kW either way (22 kW at P = 4, 51 kW at P = 1.6, 70 kW at P = 0). The draw is the Red Bull case: now and then a programme starts close to the pack.
- **Reliability:** element life is 35% + 10% x P of the best maker's (75% at four programme-seasons, 51% at 1.6), and failure hazard is (2.0 - 0.1 x P) times as high.
- **Grid penalties:** expect an element a race or two in the first season and a heavy count of penalties (Honda took 310 places in 2015 [S]).
- **Packaging:** cooling need 1.15 and weaker drivability (the energy-software area starts 10 spec points lower).
- **Under-funding shows in P**: there is no separate penalty; less money means a smaller P and a bigger gap.
- **No customers at first:** a newcomer maker has no duty to supply anyone until its third racing season and does not attract customers while it is weak.
- **Story and pressure:** the media covers an "engine crisis" (doc 14), sponsors read it as brand risk, and the sunk cost shows in every owner meeting.

**Catch-up [D, modelled on the 2026 ADUO rule (section 2.5)].** A newcomer is **not frozen for its first two racing seasons**: it closes 30% of its remaining gap each season, and is then frozen like the others. Era data `pu.catchUp.mode`: `newcomerOnly` (default), `aduo` (any maker 2% or more behind gets one extra upgrade this season and next, 4% or more two and two) or `none`. So the gap at the end of the two seasons is about half of the start, and a newcomer is likely still the weakest of five for the rest of era 2.

**Upsides.** Your team becomes a **works team**: no customer fee (about $16m a year), integration 100, first call on new spec, a say in the maker's priorities (power against reliability), the maker's costs off the team's books, the option to supply others once the unit is competitive (income at the price cap), and board and owner prestige.

**An external or AI maker obeys every rule above.** The AI never gets a better start than the formula plus its draw.

**The package: everything a customer buys with the power unit [owner, 13:02].** The owner's reading: "all the parts that customer teams buy with the PU". The package is:
- the **power unit** itself (every element, section 9);
- the **transmission** (gearbox and hydraulics, area 8);
- the **PU installation kit and cooling** (area 9);
- the **energy software and controls** (area 10), which customers must run identical to the works team [S].

Rear suspension and brakes (areas 5 and 7) are **not** in the package: they stay the team's own work [D, to confirm].

- A **customer team** gets the package from its maker. Its areas 8, 9 and 10 follow the supplier's spec (reduced by the integration level, section 8.4) and run **no projects of its own**; they move when the maker brings a new spec (section 8.2).
- A **works team and a team with its own programme** make the package in house, so projects in areas 8, 9 and 10 are open to them. In the first racing season of an own programme the package is weaker: gearbox reliability 30% lower, about 2 kg more mass, and the other package areas start 10 spec points lower.
- **Gearbox only [D, first cut]:** a customer team can take over just area 8 with a two-season programme costing about $12m, with the same first-season weakness (reliability 30% lower, about 2 kg more).
- The maker E partner team and your own programme team make the package in house from the start of era 2.

## 9. Elements, mileage and penalties

### 9.1 The elements [D]
Each driver has **elements** (ICE, turbocharger, MGU-H, MGU-K, energy store, control electronics, and an exhaust set in era 2). Each element has an age in kilometres and a design life from its maker, spec and the team's reliability programme. Practice, qualifying and the race all add kilometres; a weekend is roughly 1,100 km at 60-minute practice sessions [D]. Stress is a factor: engine mode, circuit power demand, heat, and the team's cooling and installation (area 9).

- **Failure hazard** per race rises with age divided by life; beyond life it climbs fast; a small flat chance of early failure always exists (so nothing is certain). The player's and the AI's **belief** about hazard is the Beta-Bernoulli posterior (doc 06 section 7).
- A **failure** in the race is a retirement; in practice it costs the session and a swap.

### 9.2 Allocations and penalties (era data)

| | Era 1 | Era 2 |
|---|---|---|
| ICE, turbo, MGU-H, MGU-K | 4 each [S, `06a`] | 3 each [S] |
| Energy store, control electronics | 4 each as read; **2 each [K], to verify** | 2 each [S] |
| Exhaust | n/a | 8 [K, to verify] |
| First element over the limit | 10 places | 10 places [S] |
| Each further element over the limit | 5 places | 5 places [S] |
| Several at one event | Add up | Add up [S] |
| Total above 15 places | Back of the grid (not read for 2017; assumed [D]) | Back of the grid [S] |
| Gearbox | A pool of 4 a season (six consecutive events over 20 rounds, derived [D]); 5 places for each extra | A pool of 5 [S, weak]; 5 places for each extra |

New elements join a **pool** and can be swapped without a penalty [S]. A team starts the season with a full allocation.

### 9.3 Decisions
- The **chief engineer trackside** proposes when to fit a new element; the player sets the **reliability policy**: **Protect** (change early, accept penalties, fewer failures), **Balanced** (default) or **Stretch** (run elements long, risk failures). The default is the chief engineer's choice at the start of a new career, and the player can override it (the same pattern as the practice policy).
- **Tactical penalties:** the planner picks races where a penalty costs least, using each circuit's overtaking ease and power sensitivity (the circuit data from slice 1). The AI does the same, which is why real penalties cluster at some circuits [S].
- Every race week shows each element's age with an error band, the next planned change, and the penalty cost if forced.
- How penalties apply on the grid, and what a pit-lane start does, belong to the race weekend round (doc 17).

## 10. Cost and the cost cap [D, S]
- **Era 1:** development is limited by cash and what the owner funds (doc 15 section 7.2). A front team spends about 20% to 25% of its budget on development, a back team about 12%.
- **Era 2:** every project, spare set and capital item counts against the cap, except the lines doc 15 section 2.7 excludes. The planner shows **cap headroom** and "what this package costs against the cap". The pattern to expect is a late-season pinch: teams that spent early cut development in the last periods, as in the real 2022-2023 seasons [S: The Race on the cost cap limiting production].
- **Breach consequences** touch this doc: the aero allowance cut (section 5) and a points deduction for a material breach (doc 15).
- **Customer supply fees** and **PU manufacture** are outside the cap [S]. A team's own power-unit programme runs in a separate maker ledger funded by the owner and is limited by the power-unit cap, not the team cap (section 8.6).
- Doc 15 section 7.1 guessed 12% to 15% of a mid-field budget for power-unit supply; at a capped price of about $13.5m that is about 7% to 9% of a $150m to $195m budget, so I changed the guess there.

## 11. What the season should feel like (calibration targets) [D]
These are design targets for the Lap Lab and the soak test, not facts.
- A well-funded team improves by about **0.6 to 0.9 s a lap** over an era 1 season; a mid-field team by about 0.3 to 0.5; a back team by about 0.1 to 0.3. In era 2 the spread narrows because the sliding scale cuts the leaders' allowance.
- In era 1 a front team makes about 6 medium and 11 small projects a season for the current car, and a similar amount for the next one (the allowance gives about 1,870 units to the current car at a 60% share). In era 2 the leaders get about 4 medium projects and the last-placed team about 6 medium and 2 small, because of the sliding scale.
- At a mid-level team in era 1 about **one project in five** delivers under 80% of its prediction and about one in twenty under half; in era 2 about one in three and one in eight. A floor project at a weak team in era 2 misses by more than half about one time in three.
- A broken-correlation episode lasts about 6 to 10 races if the team does not run a study.
- Power-unit penalties: about 1 to 3 per driver per season for a team on the Balanced policy in era 1, and about 2 to 5 in era 2. The real 2022 range ran from 3 penalties for Mercedes to 16 for Ferrari across a whole team (Symonds' count, which may include some non-PU grid penalties) [S].
- The weakest maker's customer is about 0.3 s a lap slower on power-sensitive circuits at the start; the gap closes by about a third over four seasons.

## 12. What the player sees and does [D]
- **Car screen (the Parts tab):** the twelve areas with spec bars (the team's belief, with error bands), the parts in progress as a pipeline with stage, ETA and cost, the aero-unit meter for the current period split into current and next car, the work-in-progress limit and, in era 2, cap headroom.
- **Technical review (the TD hat):** one slot, about every four weeks. Three to five **proposal cards** from the head of aero and chief designer, each with the gain and error bar, confidence word, units, method, lead time, cost, mass change and the earliest race. The player approves, changes method or staging, or turns it down. Delegation levels: **Hands-on** (you decide every card), **Supervise** (you approve a plan; the default [D]), **Delegate** (a summary with escalation triggers: cost above a limit, a large project, mass change) and **Autonomous**.
- **Inbox items:** part delivered, verdict, "correlation looks off", facility project complete, supplier spec arrives, element age warning.
- **Power-unit screen:** each element's age and error band, the planner, policy, contract and offers, supplier relationship and spec timeline.
- **Meetings added or filled in:** the annual PU programme meeting (works) or supplier review (customer), the owner's capital meeting (facility upgrades and the pitch for your own power-unit programme, section 8.6), and the correlation post-mortem.
- The player never sees true effects before the verdict, and never sees a rival's spec except through the media and the pace analysis (doc 11, doc 14 section 7).

## 13. Era data, tests and exit criteria

### 13.1 Era data fields
`dev.areas` (list with era-specific names and weights), `dev.sigma`, `dev.sensitivity` by area, `dev.projectClasses` (gain, units, weeks, cost, mass), `dev.methodFactors`, `dev.atr.baseUnitsPerPeriod`, `dev.atr.periodWeeks`, `dev.atr.scaleByPosition` (empty in era 1), `dev.atr.resetWeek`, `dev.atr.cutMinor`, `dev.atr.cutMaterial`, `dev.atr.separateCaps`, `dev.cfdItemsPerUnit` (6.25), `dev.carryOver` (stable and era change), `pu.allocation` by element, `pu.penaltyFirst`, `pu.penaltyNext`, `pu.backOfGridAbove`, `pu.gearboxPool`, `pu.gearboxPenalty`, `pu.customerPriceCapUSD`, `pu.freeze` (homologation week, allowed changes), `pu.makerStart` (power, efficiency, life, cooling, drive), `pu.eraChangePersistence` (0.6), `pu.eraChangeCompression` (0.5), `pu.kmPerWeekend`, `pu.qualifyingModeAllowed`, `fac.stars` (five facilities, 1 to 5), `fac.yield`, `fac.upgradeSteps` (cost and weeks), `fac.startStars` (per set team), `pu.makerSlots` (4 in era 1, 5 in era 2), `pu.slotE` (draw weights), `pu.programme` (start window, plant, yearly costs, gap formula, life formula, openFromEra), `pu.catchUp.mode`, `pu.catchUp.rate`, `pu.catchUp.seasons`, `pu.package.areas` (8, 9, 10), `pu.programme.psUnitUSD` (45m), `pu.programme.extraPsRate` (0.6), `pu.programme.maxPsPerSeason` (1.6), `pu.programme.psCap` (4), `pu.programme.plantUSD` (90m), `pu.programme.racingCostUSD` (95m), `fund.earmarks` (the PU fund and any later fund), `fund.carryOver` (on).

### 13.2 Tests and acceptance
1. **Allowance:** the era 2 scale reproduces the real table for 10 teams (70% to 115%; 224 to 368 units a period; 28 to 46 runs a week) and stretches evenly for 11; a new team gets last place's; a minor breach turns 70% into 63%; no team ever uses more than its allowance in a 20-season soak.
2. **Pipeline:** a project passes stages in order and cannot skip one; lead times fall in the table's ranges; the same seed gives the same true and predicted gains; a new seed changes the true gain but a fixed prediction stays within its error band.
3. **Diminishing returns:** the same project gives less at spec 70 than at spec 20; a team that stops developing keeps its spec.
4. **Correlation:** over 10,000 simulated projects the standard deviation of prediction error matches the formula within 10%; better facilities and staff lower it; a broken-correlation state produces a bias of +0.3 to +0.6 until a study runs; three disappointing verdicts trigger the flag.
5. **Verdict:** a verdict appears only after the knowledge row reaches the threshold; a rained-out Friday leaves the part unverified; the engineer's explanation names predicted and measured.
6. **Fit and revert:** a part is never used before delivery; parc fermé blocks changes; a revert refunds nothing but keeps the learning.
7. **Next car:** carry-over is 90% in a stable era and 25% at the era change.
8. **Facilities:** every facility is one to five stars; start stars match section 7.3; unit yield follows 0.8 + 0.08 x stars; an upgrade costs and takes what the table says and lands after its time; an owner who will not fund it blocks it; two seasons of unpaid upkeep drop a star; the old rating applies during the work.
9. **Makers:** in era 1 the gap between maker D and maker A shrinks by about a third over four seasons; at the era swap the spread is halved; in era 2 the relative order never changes except through reliability fixes.
10. **Contracts:** the price never exceeds the cap; a new team always gets at least one offer; the supplier cannot change after the lock week; a switch resets integration to 60 and it rises 15 a season.
11. **Elements:** the allocation and penalty tables hold in both eras; penalties at one event add up; more than 15 places gives the back of the grid; pool swaps are free; hazard rises with age and an element past its life fails more often than a fresh one.
12. **Cost cap (era 2):** a project that would breach the cap is flagged; fines do not count; customer fees and PU manufacture are excluded.
13. **Information:** true gains and true bias are never in the player's save view or the UI, and a debug flag shows them for testers.
14. **Fifth maker:** slot E is filled at most once; your programme claims it before any draw; the draw reproduces from the seed; the start gap, element life and hazard follow the formulas within the draw's range; a newcomer is unfrozen for two racing seasons and then frozen; programme money flows through the maker ledger and never counts against the team cap; a newcomer has no supply duty before its third racing season; a customer's areas 8, 9 and 10 follow its supplier unless it has its own programme or a gearbox-only programme.
16. **Funding the programme:** carried-over cash is available next season; earmarked money in the PU fund is not spent by other lines until released; the fund can fill before the start; a standing allocation is paid every year and a missed payment stalls progress; progress follows the PS formula (1.0 at the planned rate, 0.6 per extra $45m, ceiling 1.6 a season, cap 4); no spending produces more than 1.6 PS in a season; gap, element life and hazard follow P; the pitch card's odds rise with the share already in the fund; an owner never forces a stop.
15. **Team principal:** the next-car share can be set by you at Hands-on and by the technical director otherwise, with the same effect.
17. **Soak (slice 6):** over 20 seasons the leaders' development advantage fades and returns, no team's car improves without bound, and the order of makers matches the freeze.

## 14. Plan impact [D]

| Item | Slice | Size (sessions) |
|---|---|---|
| Areas, spec model, parameter mapping, diminishing returns | 4 | 0.8 |
| Project pipeline: stages, three capacity limits, packages, fit and revert | 4 | 1.2 |
| Aero allowance in both eras, next-year car share | 4 | 0.5 |
| Correlation model, verdicts, link to the `parts` row, post-mortem data | 4, 4b | 0.8 |
| Facilities and capital projects | 5a, 6 | 0.7 |
| Makers, strengths, development, spec steps, freeze | 4, 6 | 0.8 |
| Supply contracts, price caps, new-team offers, integration, relationship | 5a, 6 | 0.8 |
| Elements, mileage, hazard, allocations, penalties, planner and policy | 3, 4 | 0.4 net (reliability as state is already in slice 3) |
| Screens: parts, technical review cards, PU and supplier screens | 4, 5c | 1.2 |
| AI development planner for ten teams and the makers | 6 | 0.6 |
| Fifth maker slot and your own power-unit programme: pitch card, fund and standing allocation, progress, maker ledger, milestones, start strength, catch-up, the AI and external paths | 5a, 6 | 1.3 |
| Customer package (areas 8 to 10) against in-house, gearbox-only programme | 4, 6 | 0.4 |
| **Total** | | about 9.5 |

Slice 4 already holds 3 sessions for a first version of this area, so the net new work is about **+6 sessions** (range +5 to +8; v1 said +5 before the fifth maker and the own-engine programme; the funding rules and the wider package in v3 add about 0.2 and are inside the range). The release candidate estimate becomes about **58 to 71 sessions** (was 52 to 65), or about 10 to 12 weeks at six sessions a week. These sizes stay placeholders until the freeze.

If the plan has to shrink, **the first cuts are**, in order: the supplier relationship (section 8.5), your own power-unit programme (keeping the AI and external fifth maker, section 8.6), pit equipment as a separate area, facility upgrades (fixed stars instead), the correlation study (keep bias and verdicts), and the gearbox-only programme.

## 15. Decisions (batch 6 answered 12:47, batch 7 answered 13:02, batch 8 answered 13:08; doc 16 has no open questions)
**Batch 6: the owner answered yes to all eleven, with these additions**
1. **Development model:** yes.
2. **Aero testing pool and methods:** yes.
3. **Next car:** yes, **and the team principal can also set the share** (section 4.6).
4. **Facilities:** yes, as **one to five stars**: a better facility means better results in its field; each team starts with a mixture of ratings that follows its standing on the grid at the start of the save; upgrading costs money and time (section 7).
5. **Correlation break:** yes.
6. **Reverting:** yes.
7. **Makers:** yes, **four makers with a potential fifth joining in era 2; teams can build their own engine and the necessary parts, which is very expensive and has massive downsides at the start** (section 8.6).
8. **Contracts:** yes.
9. **Supplier relationship:** yes.
10. **Penalties and policy:** yes.
11. **Default delegation Supervise:** yes.

**Batch 7 (answered 5 Dec 2026, 13:02)**
1. **Own programme start window:** the start of any of seasons 1 to 4. **Yes.**
2. **Slot E:** one slot; your programme first if started before the notice, else a seed draw (external maker 40%, team 3 20%, nobody 40%). **Yes.**
3. **Newcomer catch-up:** unfrozen for two racing seasons at 30% of the gap each, then frozen. **Yes.**
4. **Funding:** changed by the owner. Not an owner-only decision: "teams can save for it if they want to do it as a long term goal"; unspent money carries into the next season and next year's budget adds to it; **or** once the project starts a set amount comes out of the budget every year and the player can add to it at any time to speed it up (section 8.6).
5. **"Necessary parts":** "all the parts that customer teams buy with the PU", so the whole package, not only the transmission (section 8.6).
6. **Facility prices, times and starting stars:** **Yes.**

**Batch 8 (answered 5 Dec 2026, 13:08: yes, yes, as listed)**
1. **Progress model.** Money buys progress at the planned rate (1.0 programme-season for $45m of development a season, after a $90m plant); extra money adds 0.6 per extra $45m up to 1.6 a season; progress is capped at 4. So a late start cannot be fully bought back. **Recommended: yes.**
2. **Owner's say.** A pitch card at the start; the odds rise with the share of the plan already in the fund; the owner can say no and be asked again next season, but never forces a stop (only the board ladder does); a billionaire or parent may also offer money. **Recommended: yes.**
3. **Package scope.** Customer package = power unit, transmission, installation kit and cooling, energy software and controls (areas 8, 9, 10). Rear suspension and brakes stay yours. **Do you want suspension or anything else in the package? Recommended: as listed.**

## 16. Risks
- **Calibration:** no public data gives upgrade sizes or prediction error. The numbers are tuned to produce a believable season and will need Lap Lab and soak passes.
- **Weak sources:** the era 1 testing limit (65 runs, 60% model, 50 m/s) and the supply price history came through summaries. The 15-place rule in era 1, the exhaust and gearbox rules in era 2 and the energy-store allowance in 2017 need a second read. `06a` gets the rows from this round.
- **Merging the two real caps** (runs and CFD items) into one pool loses a real rule; it is a data flag to restore.
- **Scope:** development, facilities and the supplier layer together are the largest new block since sponsors. The cut order is in section 14.
- **Fairness of the sliding scale:** the player at the front gets less allowance; if playtests feel punishing the answer is the scale, not the code.
- **Names:** maker names and brand names must be invented and cleared; no real engine brand names are used.
- **Own power unit:** the numbers (gap formula, life formula, costs, catch-up) are design values shaped on two real cases (Honda 2015, Red Bull 2026) that went very differently; a programme can feel either hopeless or trivial, so the draw and the funding multiplier are the first things to tune. The 2026 catch-up rule is a precedent, not an era 2 rule.
- **Money and time:** the progress model makes saving valuable and a late start costly. If playtests find that starting at once is always right, the fix is the 1.6 ceiling or the cap of 4, not new rules. A big idle fund is a target for the "hoarding" story and for investor owners; the fund line in the ledger must stay readable.
- **Not built:** a sixth maker, a maker leaving the sport, selling a programme to another team, copying a rival's design from photos, previous-car testing, spare-parts logistics, hour-by-hour dyno time, and rival spying.

## 17. Sources
- Autosport, "Analysis: Formula 1's new aero restrictions for 2014" (30 units, 80 runs and 60 hours, eight-week period); Autosport, "Explaining the key timelines in building a Formula 1 car" (monocoque, current versus next car, front-loaded upgrades).
- F1.com, "How F1's new sliding scale aero testing rules work" and "7 key rule changes for the 2022 season" (scale, resets, 2022 freeze and cost cap); F1.com, "Pursuit of performance" (upgrade frequency, front-wing lead time, current car until October); F1.com, "How do F1 engine penalties work?" and the beginner's guides to penalties.
- Motorsport.com, "How F1's aero handicap system works" (percentages and runs a week); Motorsport.com and Autosport on the engine freeze; Motorsport.com, "137 penalties" (2022 count); Motorsport.com, "How F1 stopped insane engine spending war" (identical specification for works and customers); Motorsport Magazine, "Fight for championship places or finish lower for extra aero testing?"
- The Race, "Why F1 teams can't trust their car upgrades any more", "What Red Bull's aero testing penalty really is", "Mercedes bids to completely offset aero testing handicap" and "F1's first attempt at performance balancing"; Crash.net on the new-entrant allowance.
- Autosport (Symonds), "The tactical engine penalty problem"; Jalopnik and Planet F1 on the power-unit allocation and penalty rules; Race Engine Suppliers, "Frozen promise" (customer price cap and bench hours).
- Newcomers: Honda's 2015 season page (development period, reliability); The Race, Motorsport.com and Sky Sports on the 2015 power deficit and penalties; Jalopnik, ESPN and Motorsport.com on the Spa 2015 grid penalties and the season total; Autosport, Motorsport.com and Racer on Red Bull Powertrains (facility from scratch, first fire-up, 55 weeks, cost, power-unit cap of $95m and $130m); The Race (2026) on its first-year results; F1.com, Motorsport.com, F1technical, ESPN and The Race on the 2026 catch-up rule (ADUO).
- Earlier searches this round (tunnel model scale and wind speed, 2017 customer price, supply obligation, token system) came through summaries and are tagged [S, earlier searches]. Doc 06 sections 7, 9 and 10, docs 08, 09, 11, 13, 14 and 15, and `06a` for the 2017 regulation rows.
