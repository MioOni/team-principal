# 13 Season, career and the AI world

Status: draft v1, 5 Dec 2026. Design round 1 of the finalisation plan (`12-design-finalisation.md`). Nothing here is built. It turns the owner's answers of 5 Dec 2026 (04:25 and 04:40) into one design for how a save starts, how a year runs, how a career ends, how an era changes and how the other nine teams behave.

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source during this round (listed in section 12). Fetched pages came through a summarising tool, so fine details need a second look |
| **[K]** | General knowledge, not taken from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values for playtests, not facts |

## 1. What is already decided

| Decision | Source |
|---|---|
| 20 team identities exist. **Ten race in every save, chosen when the save is created and never changed.** A founder adds an 11th team (22 cars) | [owner] 5 Dec, 04:25 and 04:40 |
| The player can take over **any of the 20** or found a new team and choose its power-unit supplier | [owner] |
| No bankruptcy: a team in trouble is **bought out** and keeps racing | [owner] |
| 20 rounds a year from 22 circuits, a fixed calendar with rotating slots | [owner] |
| Era 1 lasts **four seasons**, then the rules change to era 2; announced two seasons ahead | [owner] |
| Open-ended career; the board can sack you | [owner] |
| No difficulty selector; the challenge is the team you pick, a plain challenge label, board patience that follows from it; the AI never cheats | [owner] |
| Era 1 has no budget cap; era 2 has a cost cap | [owner] |

## 2. What real F1 shows us

- **Money is lopsided by design in the 2017 world.** Prize money followed the previous year's constructors' position plus special payments. The total paid out was about $940m [S: f1i]. Ferrari was projected at about $180m, Force India (fourth) at about $72m [S: Autosport]. The best-paid team earned almost ten times the lowest [S: The Drive], and Haas, in only its second season, was not yet eligible for the main position-based payments and got about $19m [S: Jalopnik, MEGA notes].
- **Teams were small next to the front runners.** Autosport's 2017 estimates: Haas about £100m and 225 staff, Force India £97m and 405, Sauber £105m and 360, Williams £120m and 575, Red Bull £215m and 740, Ferrari £350m and 960 including engines. These are estimates built from out-of-date filings [S: Autosport].
- **Buy-outs are real.** Force India went into administration in July 2018 and a consortium led by Lawrence Stroll bought the assets and about 400 jobs were kept [S: AP, Fox Sports]. The FIA accepted the buyers as a new entry, which lost the team its constructors' points (59), but its drivers kept their driver points [S: Telegraph via PressReader, Motor Sport]. The other nine teams then voted unanimously to let the new entry keep its previous prize money [S: Racer, Autosport].
- **Principals are sacked on results.** Owners now treat the job like a football manager's [S: GrandPrix.com, Motorsport.com]. Examples: Kaltenborn at Sauber in June 2017, Steiner at Haas after ten years because the owner was unhappy with results [S: Motor Sport, RacingNews365]. Williams' owner decided not to continue with Capito when the team had not made the progress it wanted under the new rules [S: Motorsport.com]. Mark Gallagher's point: the principal answers to the owners, and only one principal can renew his own contract [S: Autosport].
- **Driver deals are long and early.** Top drivers sign multi-year deals, so the market is stretched over a longer timeline than before [S: Racer, Autosport]. Academies feed the grid: Red Bull's programme had graduated 19 drivers by 2025 [S: Sky Sports], and Ferrari loaned Leclerc to Sauber in 2018 before promoting him in 2019 [S: Motorsport.com].
- **The year is long.** A 2017-style season has about 20 races from late March to late November, two four-day pre-season tests and two two-day in-season tests [K for the races, S for the tests: Sporting Regulations Art. 10.5, see `06a`].

## 3. The roster and the save

### 3.1 Twenty team identities [D]
Each identity is a data record, not a performance promise:

| Field | What it does |
|---|---|
| Name, short name, colours, livery recipe | Shown in the game. Liveries are drawn in code from the recipe. The 20-design sheet is reference art only |
| Home country and base | Flavour, travel, staff market |
| Heritage | A long-standing identity can carry a heritage payment, as Ferrari's long-standing-team payment did [S: Jalopnik]. At most two identities per world have one [D] |
| Owner type | Owner-manager, corporate parent, investor consortium, billionaire (section 5.2) |
| Starting budget band, facilities band | Ranges, not fixed numbers |
| Culture tag | Blame or no-blame lean (doc 08 section 5) |
| Typical tier range | Where the identity usually sits (front, middle, back) |
| Starting supplier | Which of the four fictional power-unit makers supplies it |

### 3.2 Starting a save [D]
1. Pick your team from the 20. Each shows a **challenge label** (Contender, Midfield, Underdog, Founder) with plain facts: money, facilities, owner patience, driver quality, power-unit tier. No "easy/hard" word.
2. The other nine places are drawn from the remaining 19 by the save's seed. A button lets you pick all ten yourself.
3. **Founding a team:** the ten above, plus yours as the 11th. You choose name, colours and power-unit supplier. Smallest budget, weakest facilities, and **no position-based prize money for the first two seasons**, as Haas had in 2017 [S: MEGA notes]. A new entry fee is a design option for doc 15.
4. Choose your background (doc 08 section 4). The seed is shown so a save can be shared.
5. The grid is now fixed. The ten identities not drawn play no part in that save.

### 3.3 Starting tiers [D]
The ten teams get tiers **3 front, 4 middle, 3 back**. Each identity is drawn into a tier within its typical range, so a team keeps its character but not always its rank. Its actual car, staff and money are generated inside the tier's band. Real 2017 had about three front runners and seven others [K].

## 4. The season

### 4.1 Calendar [D]
- 22 circuits, 20 rounds. **18 permanent circuits and 4 that share 2 slots**: each season one of each pair runs, alternating year by year. Every circuit appears, the calendar is the same for every save, and no randomness is needed. The player cannot edit it.
- Order follows each circuit's setting: the cold and wet circuits sit in spring and autumn, the desert and high-altitude circuits avoid peak summer or run late in the day (the circuit drafts already carry a setting and a climate block; a calendar-order task uses them once the circuits are converted).
- Start in March, finish in November, a break in August [K, 2017 shape]. Back-to-back flyaway rounds leave fewer factory slots, which doc 08's attention system already models.

### 4.2 The year
| Phase | Rough weeks [D] | What happens |
|---|---|---|
| Off-season | 52 to 8 | Contracts, car design freeze, budget, board review, staff moves, sponsor renewals |
| Pre-season testing | 9 to 10 | Two four-day tests (Art. 10.5): reliability, correlation, first data on the new car |
| Rounds 1 to 11 | 12 to 31 | Race weeks and factory weeks alternate, with in-season tests |
| Summer break | 32 to 33 | Short break; contract talks and mid-year board check |
| Rounds 12 to 20 | 34 to 47 | Run-in, next year's car competes for resources with this year's |
| Season end | 48 | Points, prize money for next year fixed, awards, board verdict |

### 4.3 Season end checklist [D]
Championship tables, prize money set from the final constructors' order, board verdict, contract expiries and renewals, retirements, new academy drivers, buy-out window (section 7.2), the era-change notice when it is due (section 6), autosave.

## 5. The career

### 5.1 Start and background
The background table in doc 08 section 4 stays. A single **reputation** value (shown as a word) moves with results and decisions and affects hiring, negotiating and how much the board trusts you. It starts from your background and your team's challenge label [D].

### 5.2 Owners and the board [D]
| Owner type | Patience | How it judges | Sale risk |
|---|---|---|---|
| Owner-manager | Long, personal | Loyalty and long-term build | Low |
| Corporate parent | Medium, strategic | Results against its brand plan | Low to medium |
| Investor consortium | Short | Money and results; wants a return | High |
| Billionaire | Volatile | Mood and ambition; lavish when happy | Medium |

The real range is the same: owners who stay out of day-to-day work and owners who sack a principal on results [S].

**Objectives.** The board sets a multi-season goal when you start (a three-season cycle [D], for example "finish in the top five by season three and stay inside the budget") with a checkpoint at each season end.

**Confidence.** You see a word band (secure, comfortable, uneasy, under pressure, last chance), a trend arrow and the top causes. The number is hidden. The board never reads your private moves, only results, money, public mood (doc 14 media) and behaviour it can see.

**Escalation ladder.** Private concern, public concern, ultimatum with a deadline, sacking. You can resign at any time. The ladder is visible so a sacking is never a surprise (decision 2, doc 08 section 14).

**Era change.** A new era resets the objectives with one season of grace, as an owner who sees the whole grid reshuffled would expect (Williams' owner judged progress against the new rules [S]).

### 5.3 After a sacking or a resignation [D, owner to confirm]
Teams make you offers, ranked by your reputation, from the same world. You can take one (the staff remember how you left your last team) or retire. If none is offered, or you retire, the career ends with a summary.

### 5.4 Career summary
Titles, seasons, best finish, buy-outs seen, people you hired who went on to win, reputation, what changed the most. It is a saved record, not a score.

## 6. The era change [D]

| When | What the player sees |
|---|---|
| Seasons 1 to 2 | Era 1 rules. A "future rules" note exists but is thin |
| End of season 2 | **Announcement:** the era 2 outline is published (ground-effect floor, 18-inch tyres, cost cap, power-unit changes; details in docs 06 and 16) |
| Season 3 | Rules are final. The player can start paying for next-era research from a limited tunnel allowance, trading speed now for speed later. AI teams do the same, by personality |
| Season 4 | Last era 1 season. The next car competes with this year's for resources |
| Off-season after season 4 | The era bundle swaps. New car baseline, new tyre model, new finance rules (cost cap on), power-unit suppliers re-offer contracts. Staff skills that matter less lose value |

No vote, as decided. The swap is one data change at a season boundary (the architecture already treats eras as data bundles). Acceptance: the order reshuffles and the engineer can explain why (workplan slice 6).

Era 1 is four seasons of **one rule set** (the 2017 issue). The cars still improve inside it through development.

## 7. The AI world

### 7.1 One model, no cheating [owner]
Each AI team has a principal with a personality profile and deliberate flaws (doc 08 section 11), an owner type, the same car model, the same development costs and the same rules as the player. Its decisions are rules and weights, not hidden bonuses. Its imperfection comes from personality: a blame-prone principal, an over-delegator, a poacher, a penny-pincher. The AI gets no information about you that a rival would not have.

### 7.2 Money and buy-outs [D]
- Revenue: era 1 prize money follows the previous year's order, with unequal payments (section 2) and heritage payments for at most two identities. Costs: wages, facilities, development, power-unit contract, travel. Detail in doc 15.
- **Distress** shows early: wage arrears, development cuts, staff leaving, sponsors withdrawing. These feed the media system as stories.
- **Trigger:** debt above a limit (about 1.5 times a year's revenue [D]) at two consecutive season ends, or an owner who withdraws. Investor-owned teams sell sooner.
- **The buy-out** happens in a window at season end. A new owner (a generated person or group, never one of the unused identities) takes the team over.
- **Effects, modelled on Force India's 2018 sale [S]:** the team keeps racing under the same identity; the season's **constructors' points reset** if it happens mid-season (a season-end sale loses none); the team **keeps its prize money** (the real vote was unanimous and the game applies it automatically); about a tenth of the staff leave and the budget is rebuilt around the new owner's plan; owner type and patience change.
- The **player's team is never bought out automatically.** Money trouble reaches you as board pressure (section 5.2), because the player must always be able to act.

### 7.3 Drivers [D]
- **Pool:** 24 race-ready drivers at the start (20 seats, 4 spare), 16 academy prospects, and about 6 new prospects generated each season. Careers run roughly from 18 to 40, with a pace curve, fitness and an end.
- **Contracts:** multi-year, with options and performance clauses (doc 08 section 9). Top drivers sign **early**, so for most seats the market opens one to two seasons before expiry [S].
- **Academies:** each team can hold up to three academy drivers. They can be loaned to another team as reserve or developed in an unsimulated feeder step, which advances them by a progress curve plus coaching. A promotion is a decision, not a free upgrade [S: Red Bull and Ferrari examples].
- **Seat count:** 20 race seats (22 if you found a team). A founder's two seats come from the spare pool, so the market is tighter for the others.

### 7.4 Staff market
Same pool approach with named people for the roles in doc 14. Gardening leave and poaching rules follow doc 08 section 8.

### 7.5 No rubber-banding
Real F1 had long dynasties and we accept that. The levers that reshuffle the order are the era change, the cost cap, development choices and owners' decisions. The soak test (section 9) checks that no team wins everything for 20 seasons.

## 8. What this does to the plan [D]

| Item | Where | Size |
|---|---|---|
| Twenty identities, save creation, grid draw, challenge labels, founding rules | Slice 5a | +0.5 session |
| Calendar and season loop with rotating slots | Slice 5b (already in) | +0.2 |
| Board objectives, owners, escalation, offers after sacking, career summary | Slice 5 | +0.5 |
| Driver pool, academy, early market | Slice 5a | +0.5 |
| Era-change notice, next-era research split | Slice 6 | +0.5 |
| AI economics and buy-outs | Slice 6 (already in) | +0.3 |

About **+2.5 sessions** over the plan before round 1; a part of it is already inside the +5 to +6 in doc 12, so the total moves by about +1 on top.

## 9. Tests and acceptance
1. The same seed gives the same grid, the same calendar and the same starting tiers.
2. A grid never changes after save creation (10 teams, or 11 for a founder), including after buy-outs.
3. Every circuit appears across two seasons, and each season has exactly 20 distinct rounds.
4. A headless 20-season soak test (slice 6) shows no team winning more than a set share of titles, a believable number of buy-outs, and no team stuck at the bottom without a path up.
5. Board confidence never jumps from "comfortable" to "sacked" without at least one visible step.
6. After a buy-out the team's identity, drivers' points and staff continuity match the rules in 7.2.
7. A founder's first two seasons show reduced prize money and still allow a playable path.

## 10. Decisions for the owner (batch 3)
1. **Identity strength.** Fixed character plus a tier drawn per save within the identity's range (recommended), or fixed strength forever, or fully random each save.
2. **Choosing the grid.** You pick one team and the other nine are drawn, with an option to pick all ten (recommended), or you always pick all ten.
3. **After a sacking.** Offers from other teams in the same world (recommended), or the career ends.
4. **Era change preparation.** A limited allowance in seasons 3 and 4 that you can spend on next-era research (recommended), or no preparation, or a free choice with no limit.
5. **Founder rules.** Reduced prize money for two seasons as Haas had (recommended), plus an entry fee? Yes or no.
6. **Dynasties.** Accept them, no rubber-banding (recommended).
7. **Buy-out of the player's team.** Never automatic; money trouble reaches you as board pressure (recommended).

## 11. Not decided here
Prize money amounts and the cost cap number (doc 15), the car development rules (doc 16), the 22 circuits' order and dates, the people in the world (doc 14), difficulty presentation and onboarding (doc 18).

## 12. Sources
- f1i.com, "Ferrari takes largest slice of 2017 prize payout"; Autosport, "Why Ferrari must no longer be F1's favourite"; The Drive, "How much money do Formula One teams really make"; Jalopnik, "Here's a short video to explain how Formula One money is distributed"; MEGA/motor1 notes on the 2017 payments (Haas eligibility).
- Autosport, "Revealed: what F1 teams really spent in 2017" (budgets and headcounts, estimates).
- AP via Fox Sports, "Force India to remain in F1 under new name after takeover"; Racer, "Force India allowed to keep prize money after consent from rivals"; Autosport, "Why Force India's rescue deal is still under fire"; Motor Sport, "Racing Point Force India enters F1 at the bottom of the pile"; Telegraph via PressReader.
- Motor Sport, "F1's brutal axe: the team bosses who were ruthlessly sacked"; RacingNews365, "The most shocking team boss exits in F1 history"; GrandPrix.com, "F1 takes the football approach to lack of results"; Motorsport.com, "What's triggered F1's team boss merry-go-round"; Autosport (Mark Gallagher), "How Steiner's exit underlines the changed role of F1's team bosses".
- Racer, "Why has F1's silly season been pushed back to 2025?"; Motorsport.com and Sky Sports driver-contract trackers; Autosport and Motorsport.com on the Red Bull and Ferrari academies.
- FIA 2017 Sporting Regulations (extract in `06a`).
