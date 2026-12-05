# 13a Drivers and the junior ladder

Status: draft v2, 5 Dec 2026 (v2 records the 12:05 answers: a fixed starting cast and mandatory rookie FP1). Part of design round 1 (`13-season-career-world-design.md`). Nothing here is built. It answers the owner's message of 5 Dec 2026 (11:55): "make the drivers market bigger; F2 and F3 and formula supercar and formula regional are a thing but simulated in the background so we can see young drivers and their pathway to F1".

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source during this round (section 9). Fetched pages came through a summarising tool, so fine details need a second look |
| **[K]** | General knowledge, not taken from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values for playtests, not facts |

Reading of the owner's words: "formula supercar" is taken to mean the Japanese **Super Formula** type of series, a senior single-seater championship outside the F1 feeder chain. If you meant Supercars (touring cars), tell me, because that series is not an F1 route.

## 1. What is decided

| Decision | Source |
|---|---|
| A bigger driver market, with the junior series **simulated in the background**, so the player can watch young drivers and their pathway to F1 | [owner] |
| The series are F2, F3, regional and a super-formula type | [owner] |
| The player never drives and does not play the junior series | [owner] (vision) |
| Each team can hold up to three academy drivers | accepted in doc 13 |
| Multi-year, early contracts; academy drivers can be loaned | accepted in doc 13 |

## 2. What the real ladder looks like [S]

**The chain.** Karting, then Formula 4 (started in 2013 as part of the FIA Global Pathway; drivers must be at least 15), then Formula Regional (introduced in 2018 as "Regional Formula 3" and renamed in 2019), then F3, then F2, then F1 (Feeder Series explainer, PlanetF1). Cars climb in power: about 160 bhp in F4, 270 in Formula Regional, 380 in F3 and around 620 in F2 (PlanetF1; Red Bull explainer).

**Grids are small.** Examples from the FIA: the US F4 series had 25 cars, the Asian regional series regularly had 17, and the European regional series started with 14 (FIA, British GP feature). Super Formula has 21 to 22 drivers and 12 teams (Wikipedia; Red Bull guide).

**The side route.** Super Formula is called the fastest single-seater series outside F1. A driver from the series said it is "not a junior formula, it's more of a senior single-seater championship, with older drivers who have much more experience" (Autosport, James Rossiter). It sends fewer drivers to F1 than F2 does, partly because it gives fewer licence points than the main feeder series (The News Wheel).

**Teams are separate.** Prema and Campos run in F2 and F3 and are not F1 constructors (Red Bull explainer). F1 teams place academy drivers with them or with other teams (doc 13 section 2: Red Bull has graduated 19 drivers, Ferrari loaned Leclerc to Sauber).

**The super licence.** A driver needs at least **40 points over the previous three seasons** from listed championships (Wikipedia, Jalopnik). The system was revamped for 2016 after Max Verstappen's debut at 17 (Wikipedia; F1.com). The **2016 table, which is the era 1 baseline**, gave the winner of a championship: future F2 60, GP2 50, European F3 40, WEC LMP1 40, IndyCar 40, GP3 30, Formula Renault 3.5 30, Japanese Super Formula 20, national F4 10, national F3 10, Formula Renault (EuroCup, ALPS or NEC) 5. By that table Verstappen's third place in European F3 would have been worth 20 points and he could not have raced (F1.com, 2016 article). The **current table (era 2 style)** gives the top three in F2 40 each, F3 30, 25 and 20, Super Formula 30, 25 and 20 (raised from 25 for the winner in 2025), the European regional series 25, 20 and 15, and the other regional series 18, 14 and 12 (F1.com guide; Motorsport.com). Drivers must also have completed at least 80% of two full seasons in junior single-seater series (Jalopnik), and **bonus points** (up to 10) come from a clean season, some F1 Friday practice running and the Formula Regional World Cup (Jalopnik; F1.com). I have the winner's points for the 2016 table only and the top three places for the current table; lower places and minimum age (18 [K]) need a second read of the FIA supplement.

## 3. The ladder in our game [D]

### 3.1 Five series
| Series (working names) | Level | Drivers | Teams | Rounds a season | Typical age | Licence points for the winner, era 1 / era 2 |
|---|---|---|---|---|---|---|
| Entry formula (F4 type) | 1 | 30 | 10 | 10 | 15 to 18 | 10 / 12 |
| Regional formula | 2 | 24 | 8 | 12 | 16 to 20 | 10 / 25 |
| Formula Three | 3 | 30 | 10 | 10 | 17 to 21 | 40 / 30 |
| Formula Two | 4 | 22 | 11 | 12 | 18 to 24 | 60 / 40 |
| Super series (super-formula type) | side | 20 | 10 | 8 | 20 to 36 | 20 / 30 |

Era values are the first-place figures in section 2 where I have them. The era 1 regional value is a placeholder for the national F3 value (10), and the entry value for national F4 (10); the era 2 entry value (12) is from the PlanetF1 example of a 12-point F4 win. Lower places are read from the FIA supplement before the data file is final.

That is **126 drivers in the ladder** plus 20 to 22 in F1 and a few reserves, about **150 simulated drivers**, against about 45 in the plan before this message. Names are working names; the real series names are trademarks, so a naming check comes before release, like the real-circuit-name check.

### 3.2 Background teams
About 50 junior teams exist as small records (name, base, quality number that changes slowly, optional link to an F1 team). No staff, no cars, no budget lines. Two F1 teams carry a **sister-team link** to a junior-level partner or to each other (the junior sister team in doc 13 section 3.3 is the clear case), which makes loans and promotions easier.

### 3.3 How a season is simulated
Per round, in the world sim worker, on a separate random stream so changing ladder detail never changes an F1 result:
- A driver's round score is **driver pace** (from hidden talent, age and development) plus **team and car quality** plus noise, sorted into a finishing order, with a chance of a collision or a failure. The strongest team effect is a slow random walk with occasional jumps.
- Points follow the series' scale; standings and a short **news line** per round (winner, surprise, rookie, incident) feed the media system (doc 14) and the Talent screen.
- The rounds are spread across the same weeks as the F1 season, so news arrives weekly and not as a season-end dump. A series is about 10 to 12 results of 30 drivers, so a whole ladder season is a few thousand cheap results.

No lap-by-lap racing and no car physics in the junior series. The point is the stories and the pipeline.

### 3.4 Driver records
Doc 08 section 9 and section 5 define the person record. For the ladder:
- **Fixed at the start, drawn per save [owner, D]:** the starting drivers are the same in every save (name, age, look, traits, **visible and current skills**, contract, series, team, history), generated once from the canonical world seed (doc 13 section 3.5). **Hidden potential and development noise are drawn from the save seed**, so a driver who looks brilliant at 17 is the same in every save and his ceiling is not.
- **Hidden:** pace ceiling, racecraft, consistency, tyre management, wet-weather skill, feedback quality, adaptability, plus doc 08 traits (ambition, loyalty, ego, resilience, media handling). Only some are visible below F1 level.
- **Development:** a yearly gain that depends on age (steepest in the teens, flattening in the early twenties, a late peak, a decline from the mid-thirties [D, shape only]), on the quality of the series and team, and on coaching. Some drivers are late bloomers, some plateau early.
- **Money:** a **backing** figure, the money a driver brings. Real teams take pay drivers and the junior series cost a lot. Backing decides some seats and gives backmarkers a reason to sign weaker drivers.
- **Contract:** length, options, clauses, academy tie, who holds the rights.
- **Estimates:** for the player, every skill has an estimate with an interval (doc 08 section 10). **Beating the team-mate in the same car is the strongest evidence**, because the car is the same. Cross-series comparison is noisy. The Talent screen says how sure it is.

### 3.5 Promotion and eligibility
- A driver can race in F1 only with a **licence**: enough points (the era table), 80% of two seasons and the minimum age [S, K]. The game shows each driver's points, when he becomes eligible and what he still needs.
- Bonus points from clean seasons and **Friday practice running** are in: 1 point for 100 km in a free practice session, at most 10 over three years, and a free-practice-only licence needs 25 points [S: Autosport, Motorsport Week]. Both numbers are era data.
- **FP1 is mandatory [owner, 12:05].** Every team must run a rookie (two or fewer GP starts) in FP1 in each car on a set number of weekends a season (era 1: once per car; era 2: once per car for three seasons and twice in the fourth, the real 2022 to 2025 timeline; sprint weekends excluded; a full-time rookie covers his own car) [D, from Sporting Regulations Art. 32.4 c)]. It did not exist in 2017, so era 1 uses it by owner choice. The rookie's laps still give the team car information such as long run data and tyre degradation (owner, 12:25); the cost is the regular driver's lost FP1 and weaker driver feedback (doc 11 section 5a). The session earns the driver licence points and experience, so academy drivers, reserves and test drivers all matter, and a team with no young driver must find one.
- F1 has 20 seats (22 for a founder). Supply is larger than demand, so a good F2 driver may wait a year or two, move to the super series or get loaned out.
- A team signs a driver only if he is eligible. Without a licence rule, juniors would flood in too early and the ladder would mean nothing.

### 3.6 Academies and what the player does
New role: **head of driver development** (an optional named hire, doc 14 section 3.2), who runs scouting and the academy. If the post is vacant the sporting director does it, worse and slower.
- **Scouting:** spend attention slots and money to widen the watchlist and sharpen estimates. Reports are noisy and biased by the scout's skill.
- **Signing:** academy contracts for drivers from about 14 to 19, with length, option years, a yearly cost and a release clause. Up to three per team.
- **Placing:** choose a series and a team for each academy driver. A seat can cost money or be free for a strong driver. The quality of the team matters to progress and to the evidence you get.
- **Loans:** to a sister team, a rival team as reserve driver, or the super series for experience.
- **FP1 rookie slots:** the team's obligation (doc 11 section 5a) is filled from the academy, the reserve driver or a hired rookie. Choosing which driver and which weekend is a decision with a visible cost.
- **Promotion:** the decision to move a driver into F1, as test driver, reserve driver or full seat, depends on the licence.
- **One-to-ones:** talk to a driver about his plan (doc 08 meetings). A promised seat that does not arrive costs trust.
- **Rivals** do the same under the same rules, with personality: an academy hoarder, a seller, a team that ignores youth.

### 3.7 What the player sees
- **Talent list:** watchlist and search with filters (age, series, nationality, estimated ceiling), estimates with intervals.
- **Pathway view for each driver:** a timeline of seasons, series, teams, team-mate comparisons, points and licence progress.
- **Series pages:** standings and results, the news line, "rising stars".
- **Licence tracker.**
- **Stories:** a junior driver's rise, a famous driver's son, a pay driver's deal, a bad crash in a feeder race (a media input, doc 14).
All values are believed values with intervals. Truth appears slowly (a driver who becomes an F1 winner reveals his ceiling in hindsight), like the knowledge board in doc 11.

### 3.8 The F1 market becomes bigger
- **Pool:** about 150 simulated drivers in the ladder and F1, instead of about 45. Each year about 6 to 10 new prospects enter the entry series, and about as many retire or leave the ladder.
- **Seats:** 20 (22 for a founder). Typically **3 to 6 seats change** a year [D, to tune]. Top drivers extend early; many seats are fixed a year or two ahead, and the market opens for the next season in the middle of this one (doc 13 section 7).
- **Supply:** released F1 drivers, F2 graduates, super-series veterans, loaned academy drivers and pay drivers with backing.
- **Demands:** salary, status (number one or equal), clauses and a promise of a car that can win. Rich backing changes the maths for small teams (doc 15).
- **Era change:** an era with a new car favours adaptable drivers, and the adaptability trait gets more weight in the first season of era 2.

### 3.9 Era data
The licence table is **era data** (era 1: the 2016 table, era 2: the current-style table), and so are the FP1 rookie settings (sessions per car, rookie start limit, FP licence points, the 100 km bonus rule). The ladder's shape is the same in both eras. A mod can replace the table or the series list.

## 4. Tests and acceptance
1. The same seed gives the same ladder results and the same pathway for every driver, and removing or adding ladder detail does not change any F1 result (separate stream).
2. No driver races in F1 without a valid licence, in a 20-season soak test.
3. The F2 champion is eligible for a licence in at least 90% of seasons in era 1 and era 2 [D target].
4. Debut ages in F1 sit mostly between 18 and 25 with a median of 21 to 22 [D target, no calibration data].
5. The ladder holds a stable population: debuts and retirements balance over 20 seasons, and the share of drivers above a talent threshold does not drift.
6. Estimates converge: after three seasons of results the estimate interval of a driver's pace is narrower than at the start, and team-mate comparisons narrow it faster than cross-series ones.
7. The Talent screen never shows a true value.
8. A team with no academy and no head of driver development still finds drivers on the market.
9. The starting ladder and every ladder driver's visible data are identical in every save (hash check); hidden potential differs between saves and the Talent screen never shows it.
10. Every team meets its rookie FP1 obligation each season in a 20-season run, with drivers who qualify as rookies and hold the licence.

## 5. Plan impact [D]

| Item | Slice | Size |
|---|---|---|
| Series list, junior teams, driver generator, round model, news lines, determinism and separate stream (the generator is the same tool as doc 13 section 3.5; the cast layer there is a separate +1.0) | 5a data and slice 6 world sim | +1.0 |
| Talent list, pathway view, series pages, licence tracker | 5a and 5c | +0.7 |
| Academy actions, placement, loans, head of driver development | 5a and 5e | +0.3 |
| Mandatory rookie FP1 (rule, slots, cost figure; counted in doc 11 section 13) | 4b | (+0.2 there) |

About **+2.0 sessions** over the plan (the driver pool in doc 13 section 8 is now inside this). It is the largest single item in round 1.

## 6. Risks
- **Scope:** every series can grow into its own game. The ladder is a story and talent engine, with abstract rounds, not a racing sim.
- **Calibration:** there is no public data for development curves, so the shape is a design choice and the engineer says so in the UI help.
- **Names and nationalities:** real series names are trademarks, and fictional nationalities must not map onto real people. The names are checked before release.
- **Load:** about 150 drivers and a few thousand results a season is light. The risk is the UI, not the maths.

## 7. Decisions (batch 4, answered 5 Dec 2026, 12:05)
1. **Series list:** five series (entry, regional, Formula Three, Formula Two, super series). Yes.
2. **Super series:** a Super Formula type series. Yes.
3. **Backing money:** pay drivers in the ladder and in F1. Yes.
4. **Head of driver development:** an optional named hire. Yes.
5. **FP1 for academy drivers:** **mandatory, not optional** ("not may, they must"). The game rule is in section 3.5 and doc 11 section 5a. Count settled at 12:25 as "the real life structure": see doc 11 section 5a (era 1 one per car; era 2 one, one, one, two).
6. **Sister-team link:** two F1 teams. Yes.
7. **The starting cast is fixed** (batch 4 item 1), with hidden potential drawn per save by default (section 3.4).

## 8. Not decided here
Pay and cost figures (doc 15), media effects of junior stories (doc 14), the exact lower-place licence points and the age rule (read from the FIA supplement), the ladder's visual design (doc 18).

## 9. Sources
- F1.com, "How does the Super Licence system work and what does Sargeant need" and "The beginner's guide to the F1 Super Licence"; F1.com, "New Super Licence points system from 2016"; Wikipedia, "FIA Super Licence"; Jalopnik, "How F1 drivers actually earn their licence to race"; PlanetF1, "FIA Super Licence explained".
- Motorsport.com, "Super Formula receives superlicence points boost"; Autosport, "How Super Formula rejoined the F1 career path"; Red Bull, "Super Formula beginner's guide"; Wikipedia, "Super Formula Championship"; The News Wheel, "Path to Formula One: Super Formula".
- Motorsport.com, on Sporting Regulations Article 32.4 c) for 2023 (a rookie in FP1 once in each car); F1.com, rookie FP1 sessions double from 2025; Autosport and Motorsport Week, FP1 super licence bonus (1 point per 100 km, at most 10 over three years) and the 25-point free-practice licence.
- FIA, "Race to the top: British Grand Prix reveals strength of FIA single-seater ladder"; Feeder Series, "From F4 to F1: the feeder series ladder explained"; PlanetF1, "IndyCar vs Formula 1: junior driver development series ladders compared"; Red Bull, "F1 vs F2 vs F3: the key differences"; Wikipedia, "FIA Global Pathway".
