# 13 Season, career and the AI world

Status: draft v2, 5 Dec 2026 (revised after the owner's answers of 11:55 to batch 3). Design round 1 of the finalisation plan (`12-design-finalisation.md`). Nothing here is built. It turns the owner's answers of 5 Dec 2026 (04:25 and 04:40) into one design for how a save starts, how a year runs, how a career ends, how an era changes and how the other nine teams behave.

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source during this round (listed in section 12). Fetched pages came through a summarising tool, so fine details need a second look |
| **[K]** | General knowledge, not taken from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values for playtests, not facts |

## 1. What is already decided

| Decision | Source |
|---|---|
| **Ten set teams** race in every save, the same ten each time, with **fixed tiers modelled on the real 2017 grid**. A few identities are kept in reserve (a bench) for buy-outs. A founder adds an 11th team (22 cars) | [owner] 5 Dec, 04:25, 04:40 and 11:55 |
| The player can take over any of the ten set teams or found a new team (using a bench or parked identity) and choose its power-unit supplier; **founders get position-based prize money** | [owner] |
| A **bigger driver market** with F2, F3, regional and a super-formula type series simulated in the background so young drivers and their pathway to F1 are visible | [owner] 11:55, see `13a` |
| After a sacking you can stay **unemployed for a season or two** until an offer comes, or not | [owner] 11:55 |
| **A sacking is a story with a way back**; it never ends the save (replaces the two-season end of the career) | [owner] 5 Dec 19:09, see `19` |
| Accepted from batch 3: dynasties, no automatic buy-out of your team, named roles, a sixth hat, four media outlets, four pit-wall voices, a chief of staff from the start, a limited next-era research allowance | [owner] 11:55 |
| No bankruptcy: a team in trouble is **bought out** and keeps racing | [owner] |
| 20 rounds a year from 22 circuits, a fixed calendar with rotating slots | [owner] |
| Era 1 lasts **four seasons**, then the rules change to era 2; announced two seasons ahead | [owner] |
| Open-ended career; the board can sack you | [owner] |
| No difficulty selector; the challenge is the team you pick, a plain challenge label, board patience that follows from it; the AI never cheats | [owner] |
| Era 1 has no budget cap; era 2 has a cost cap | [owner] |

## 2. What real F1 shows us

- **Money was lopsided by design in the real 2017 world** (the game uses a flatter pot by owner choice, doc 15 section 4). Prize money followed the previous year's constructors' position plus special payments. The total paid out was about $940m [S: f1i]. Ferrari was projected at about $180m, Force India (fourth) at about $72m [S: Autosport]. The best-paid team earned almost ten times the lowest [S: The Drive], and Haas, in only its second season, was not yet eligible for the main position-based payments and got about $19m [S: Jalopnik, MEGA notes].
- **Teams were small next to the front runners.** Autosport's 2017 estimates: Haas about £100m and 225 staff, Force India £97m and 405, Sauber £105m and 360, Williams £120m and 575, Red Bull £215m and 740, Ferrari £350m and 960 including engines. These are estimates built from out-of-date filings [S: Autosport].
- **Buy-outs are real.** Force India went into administration in July 2018 and a consortium led by Lawrence Stroll bought the assets and about 400 jobs were kept [S: AP, Fox Sports]. The FIA accepted the buyers as a new entry, which lost the team its constructors' points (59), but its drivers kept their driver points [S: Telegraph via PressReader, Motor Sport]. The other nine teams then voted unanimously to let the new entry keep its previous prize money [S: Racer, Autosport].
- **Principals are sacked on results.** Owners now treat the job like a football manager's [S: GrandPrix.com, Motorsport.com]. Examples: Kaltenborn at Sauber in June 2017, Steiner at Haas after ten years because the owner was unhappy with results [S: Motor Sport, RacingNews365]. Williams' owner decided not to continue with Capito when the team had not made the progress it wanted under the new rules [S: Motorsport.com]. Mark Gallagher's point: the principal answers to the owners, and only one principal can renew his own contract [S: Autosport].
- **Driver deals are long and early.** Top drivers sign multi-year deals, so the market is stretched over a longer timeline than before [S: Racer, Autosport]. Academies feed the grid: Red Bull's programme had graduated 19 drivers by 2025 [S: Sky Sports], and Ferrari loaned Leclerc to Sauber in 2018 before promoting him in 2019 [S: Motorsport.com].
- **The year is long.** A 2017-style season has about 20 races from late March to late November, two four-day pre-season tests and two two-day in-season tests [K for the races, S for the tests: Sporting Regulations Art. 10.5, see `06a`].

## 3. The roster and the save

### 3.1 Ten set teams and a bench [owner, D]
- **Ten set teams** race in every save: always the same ten, with a fixed tier and a fixed character, so a player learns the teams as in other manager games. There is no draw.
- **A bench of four** [D] identities waits in the world file. When a team is bought out, a bench identity takes over its entry and rebrands it (new name, colours, owner), as real entries have changed identity: Force India became Racing Point in 2019 [S: Wikipedia] and there are other cases [K]. The old identity goes to the bench and can return at a later buy-out. **Updated 7 Dec [owner]:** the takeover changes the paint and the name, but the entry **keeps its staff and its facilities**; the new owner may replace the senior roles from the technical director up to the board (my reading of "maybe the TD up to the board"; say if you meant otherwise).
- **Superseded 6 Dec 2026 (doc 21):** the 20 livery designs are not used. The owner found them too busy and will redesign them later. Each of the ten set teams and four bench identities now has a name, a code and **three colours**, in `data/world/drafts/team-identities.json`. The art is reference only; shipped liveries are generated from recipes.

### 3.2 Starting a save [D]
1. **Pick one of the ten set teams.** Each shows its fixed challenge label (Contender, Midfield, Underdog) with plain facts: money, facilities, owner patience, driver quality, power-unit tier. No "easy" or "hard" word.
2. **Or found a new team** as the 11th: take a bench or parked identity (or make your own), choose a power-unit supplier, and start with the smallest budget and the weakest facilities. **You get position-based prize money from the start [owner].** With no previous finish, the first year's payment is the last place's.
3. Choose your background (doc 08 section 4). The seed is shown so a save can be shared.
4. **The starting cast is fixed [owner].** Every named person and where they are at the start is the same in every save (section 3.5). The seed drives what happens next, and each person's hidden potential.
5. The grid is now fixed (10 teams, or 11 for a founder).

### 3.3 Fixed teams modelled on the real 2017 grid [owner, D]
The real 2017 grid had exactly ten teams and covers the types we need: a dominant works team, a heritage giant, a rich private challenger, small independents and a sleeping giant. **Each fixed team is an archetype**, with its own name, colours and history in the game. The names, three colours and histories below are proposed in `21-team-identities-design.md` (6 Dec 2026, batch 15 open). Tiers are **starting** tiers. Development, money, owners and the era change move teams afterwards.

| # | Team (archetype, the real team the idea comes from) | Start tier | Resources | Owner type | Power unit | Colours (base, second, accent) |
|---|---|---|---|---|---|---|
| 1 | **Lyra Motorsport** (LYR), Dominant works team (Mercedes) | Front | High | Corporate parent | Own, maker A | #C9BFA9 #2B2F36 #2A6BFF |
| 2 | **Vessanti Corse** (VES), Heritage giant under pressure (Ferrari) | Front | Highest, plus heritage payment | Corporate parent | Own, maker B | #7C1A33 #E8D9B0 #D4A63A |
| 3 | **Halvane Racing** (HAL), Rich private challenger (Red Bull) | Front | High | Billionaire | Customer, maker C | #3B1E8C #FF3D81 #12E0D0 |
| 4 | **Wren Racing** (WRN), Lean overachiever (Force India) | Middle | Low to middle | Owner-manager | Customer, maker A | #0B7C79 #F4F1E8 #FF6B6B |
| 5 | **Penhallow Racing** (PEN), Heritage independent (Williams) | Middle | Middle, plus a small heritage payment | Owner-manager | Customer, maker A | #2F8FE5 #F3F5F8 #0A2A66 |
| 6 | **Tessaro Works** (TES), Returning works team (Renault) | Middle, rising | High | Corporate parent | Own, maker C | #FFC800 #1D2B53 #AEB8C7 |
| 7 | **Ravenscar Racing** (RAV), Sleeping giant (McLaren) | Middle, underperforming its means | High | Investor consortium | Customer, maker D (weakest unit) | #FF5F1F #0F4C5C #FFE9C7 |
| 8 | **Pallas Racing** (PAL), Junior sister team (Toro Rosso) | Back | Low | Same owner as team 3 | Customer, maker C | #F3F5F8 #8E74E6 #3B1E8C |
| 9 | **Brightwater Racing** (BWR), Newcomer with outsourced parts (Haas) | Back | Low | Owner-manager | Customer, maker B | #43C6F0 #0D2B45 #FF9F1C |
| 10 | **Dunmere Racing** (DUN), Struggling independent (Sauber) | Back | Low | Investor consortium | Customer, maker B | #8A5A2B #E8DCC8 #1E88C8 |

Reality check against 2017: Mercedes first, Ferrari second, Red Bull third and McLaren ninth [S: gptoday table of the 2017 order], Force India fourth [S: RaceFans]. The rest of the order (Williams fifth, Renault sixth, Toro Rosso seventh, Haas eighth, Sauber tenth) is from general knowledge [K]. Two teams show why **resources and tier are separate**: a rich team that underperforms (the sleeping giant, whose 2017 budget was about £175m [S: Autosport]) is a rebuild project, and a poor team that overperforms (the lean overachiever, £97m [S: Autosport]) is a team to protect from poaching.

**The bench (four identities) [D]:** an investor rescue consortium (the kind that bought Force India [S]), a road-car manufacturer entering the sport, a lifestyle-brand buyer and a heritage name returning. Now named Aldermoor, Auvel, Marisol and Tolland (doc 21).

**Real-colour check:** a few of the new base colours sit near real team colours (doc 21 section 3); the pre-release check decides.

### 3.4 Four power-unit makers [D]
- **Maker A:** works with team 1, customers 4 and 5.
- **Maker B:** works with team 2, customers 9 and 10.
- **Maker C:** works with team 6, customers 3 and 8.
- **Maker D:** supplies team 7 only. Its unit is the weakest at the start, which gives the sleeping giant a reason to be down. Real 2017 had a similar case (one maker supplying one team) [K].
A founder chooses any maker. Contracts follow doc 16.

**A fifth maker may join in era 2** [owner, 5 Dec 12:47]: an external maker, a team's own programme (team 3 is the AI candidate), or nobody, drawn once at the era notice unless the player starts their own programme first. Rules and numbers are in doc 16 section 8.6.

### 3.5 The starting world is fixed [owner, D]
Owner, 5 Dec 12:05: each seed "needs to generate all the named characters where they will be at the start of every save, for consistency". My reading: **the cast is generated once, from one canonical world seed, then frozen as data.** Every save starts from that same world. The per-save seed drives everything after the start.

| Fixed at the start of every save | Drawn from the save seed |
|---|---|
| Every named person: name, nationality, age, look, traits, current skills, contract, team or series, career history | Each person's **hidden potential** and development noise (default [D], see below) |
| The ten set teams, bench, owners, starting money, facilities, sponsors | Race results, weather, reliability, injuries, incidents |
| About 22 F1 drivers and reserves, about 126 ladder drivers, about 50 junior team records | New prospects who enter the ladder, retirements, market moves, AI decisions |
| About 300 named staff (30 per team), 16 Federation stewards (doc 17 section 7.5), media outlets, junior teams | Media stories, sponsor moves, board mood events |
| The calendar | Everything the player does |

**Hidden potential per save (default [D], tell me if you disagree).** If potential were fixed too, a player who has seen "the 17-year-old in Regional is a future champion" once could scout nothing afterwards, and a community list would solve the game. With visible skills fixed and potential drawn per save, a driver who looks brilliant at 17 is still brilliant at 17 in every save, which keeps the consistency you asked for, and scouting (doc 13a: estimates with intervals, team-mate comparison) stays real.

**How the cast is made**
1. A **seeded world generator** (offline tool, not shipped to players) builds the cast inside bands set per team tier: age, skill, pay, experience, so a back-of-grid team does not get a title-winning driver. It also builds the ladder, with a believable age and quality pipeline at every level.
2. **Naming:** each fictional country has an invented naming pattern (syllable tables per country), so names sound regional but are not real people's. A **blocklist check** rejects any generated name that matches a real F1, junior-series or motorsport person, or a well-known public figure. Duplicate names inside the world are rejected.
3. **Burn-in:** the generator simulates about three past junior seasons so drivers arrive with histories, licence points and past results. F1 team tiers and money are not burned in: they come straight from the archetypes, so the ten teams do not drift away from the design.
4. **Review:** a cast viewer (a static page in the repo) lists every team, person and series for you to read. Fixes go into an **overrides file** applied after generation, so a name or a pairing can be changed without regenerating everyone. Changing the canonical seed itself needs a change note, because it reshuffles every person.
5. The result is **frozen data** in `data/world/`, with a content hash the tests check. **Proposed 5 Dec 20:55 (doc 20 section 6.4):** each person's heritage vector and face numbers are part of the frozen cast, so the starting faces are the same in every save; new people get faces from the save seed when they spawn. The same generator also makes new prospects and staff replacements during play, from the save seed and on its own random stream.

**Names draft, 6 Dec 2026 (owner, 03:50: "generate all of the staff and drivers name").** Step 2 above is done as a draft: `data/world/drafts/cast-names.json`, made by `scripts/design-gen/cast_names.py` and checked by `scripts/check-cast.ts` (in `scripts/check.sh`). It holds **481 people** and only their name, nationality and sex; ages, skills, faces, contracts and junior team names come later.

| Group | People | How the nationalities are set |
|---|---|---|
| Formula One drivers | 22: two seats for each of the ten set teams, plus two reserves | By hand, one driver of the team's home country in most teams, 22 different countries in all; Vessanti Corse (the national team) has a Bellarion driver |
| Ladder drivers | 126: entry 30, regional 24, Formula Three 30, Formula Two 22, super series 20 | Seeded draw over the 22 countries; the super series leans to Lysara and Ilyon |
| Team staff | 300: the 30 roles of doc 14 section 3.2 for each set team | 55% from the team's home country, the rest weighted to the big motorsport countries; a press officer shares the driver's country 60% of the time |
| Federation stewards | 16: 5 chairs, 7 members, 4 driver stewards (doc 17 section 7.5) | 16 different countries |
| Owners and team principals | 9 owners (Pallas shares Halvane's owner) and 8 AI principals (the owner-managers at Wren and Brightwater hold both jobs) | Mostly the home country |

- **Naming patterns.** Each of the 22 countries has its own pattern: a list of given names and a surname table of stems and endings (for example Bellarion leans on Italian endings, Norvale on Nordic ones). The patterns are a sound family and nothing more; the doc does not say any country is a real one. Surnames and given names are plain ASCII; accents can go in the overrides file.
- **What is rejected.** A family name is dropped when it equals, or differs by one letter from, one of **724 real motorsport and public-figure surnames** (`data/world/drafts/real-person-blocklist.json`, written from general knowledge), a real brand word, a fictional team, sponsor or circuit name, or a surname already used. **Every family name in the world is unique**, so no two people share a surname, which also keeps the three-letter driver codes unique. Driver codes are not any of 136 real timing codes.
- **Honest limit.** There was no web check, so this lowers the risk without clearing it. The surnames in the plain lists are real, common surnames in some cases, and a few invented ones will match some real person who is not in a motorsport list. The manual pass before release (the risk below) still decides.
- **Choices I made that you may want to change** (all are data, one line each in the generator or the overrides file): no women among the 22 Formula One drivers, some in the ladder (entry 20%, regional 12%, Formula Three 8%, Formula Two and super series 5%), a quarter of the staff, two of the 16 stewards, one owner and one principal; the AI principals and the owners are in the cast although the doc 13 table counted only drivers, staff and stewards; the four bench identities have no people yet, because they enter during play.

**Risks.** Name clearance: invented names can still collide with a real person; the blocklist lowers it and a manual pass before release closes it. A fixed world gets learned: that is accepted, and it is what other manager games do. Making and reviewing about 450 people is real content work: it is the +1.0 session in section 8 plus your reading time.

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

### 5.3 After a sacking or a resignation [owner, D; revised 5 Dec 19:09]
A sacking is **a story with a way back** [owner, 19:09]. It never ends the save; the career ends only when you retire from the menu and read the summary. Full rules in `19-management-prototype-design.md` section 5; in short:
- **A wilderness of a season or two at most.** The world runs in season steps and your old team carries on under an AI principal. You cannot manage a team, but you read the news, keep your contacts and get a few skippable story cards a season.
- **Offers follow reputation.** They arrive when a team has a vacancy and likes your reputation and fit. People who enjoyed working with you speak up for you; people you treated badly do not. Reputation drifts down slowly while you are out.
- **A floor offer always comes** by the end of the first full season out: the weakest team on the grid, at a lower budget and with shorter board patience. This replaces the old rule that the career ends after two seasons without an accepted offer.
- **The way back is earned.** Good results in a floor job rebuild reputation faster than it drifted down; your old team can call you back if its AI principal fails its objective for a set time; founding a team stays open. Staff contacts scatter on your departure, and the costs stay.

*Superseded:* "If no offer is taken within two seasons [D], the career ends" (batch 4, item 3).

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
- Revenue: prize money follows the previous year's order on one flatter pot in both eras, with a legacy payment and a small heritage payment (doc 15 section 4). Costs: wages, facilities, development, power-unit contract, travel. Detail in doc 15.
- **Distress** shows early: wage arrears, development cuts, staff leaving, sponsors withdrawing. These feed the media system as stories.
- **Trigger:** debt above a limit (about 1.5 times a year's revenue [D]) at two consecutive season ends, or an owner who withdraws. Investor-owned teams sell sooner.
- **The buy-out** happens in a window at season end. A **bench identity takes the entry over and rebrands it** (new name, colours, owner type; the power-unit contract changes at the next renewal) **but keeps the staff and the facilities; only the senior roles from the technical director up to the board may change** [owner, 7 Dec], and the old identity goes to the bench. The bench stays at four.
- **Effects, modelled on Force India's 2018 sale [S]:** the entry keeps racing under the new identity; the season's **constructors' points reset** if it happens mid-season (a season-end sale loses none); the team **keeps its prize money** (the real vote was unanimous and the game applies it automatically); about a tenth of the staff leave and the budget is rebuilt around the new owner's plan; owner type and patience change.
- The **player's team is never bought out automatically.** Money trouble reaches you as board pressure (section 5.2), because the player must always be able to act.

### 7.3 Drivers
The driver market and the junior ladder (F2, F3, regional and a super-formula type series, simulated in the background, about 150 drivers) are in `13a-drivers-and-junior-ladder-design.md`. This doc keeps the seat counts: 20 race seats, 22 for a founder, whose two seats come from the spare pool, so the market is tighter for the others.

### 7.4 Staff market
Same pool approach with named people for the roles in doc 14. Gardening leave and poaching rules follow doc 08 section 8.

### 7.5 No rubber-banding
Real F1 had long dynasties and we accept that. The levers that reshuffle the order are the era change, the cost cap, development choices and owners' decisions. The soak test (section 9) checks that no team wins everything for 20 seasons.

## 8. What this does to the plan [D]

| Item | Where | Size |
|---|---|---|
| Ten set teams, archetypes, bench, four power-unit makers, save creation, founder rules | Slice 5a | +0.4 session |
| Calendar and season loop with rotating slots | Slice 5b (already in) | +0.2 |
| Board objectives, owners, escalation, unemployment and offers, career summary | Slice 5 | +0.6 |
| Era-change notice, next-era research split | Slice 6 | +0.5 |
| AI economics and buy-outs with the bench | Slice 6 (already in) | +0.3 |
| Driver market and junior ladder (`13a`) | Slices 5a and 6 | +2.0 |
| World generator, canonical seed, naming, burn-in, cast viewer, overrides, frozen world data (section 3.5); the names draft is done (6 Dec 2026), about 0.1 of this line | Slice 5a | +1.0 |

About **+5 sessions** in this round; roughly half a session of it is already inside existing slice 5 and 6 lines, so the net new is about +4.5 on top of the +5 to +6 in doc 12. That moves the release candidate estimate to about **51 to 64 sessions** (it was 41 to 54 before the finalisation round). At 6 sessions a week that is about 9 to 11 weeks. These sizes are placeholders until the freeze.

## 9. Tests and acceptance
1. The ten set teams and the starting cast are identical in every save: the same frozen data, checked by a content hash. The same save seed gives the same hidden potentials, results and events.
1a. Cast checks: every team has all 30 roles filled or marked vacant; ages, skills and pay sit inside each tier's bands; team-mate pairs are plausible; every ladder series has a full field and a believable age spread; no duplicate names; no name on the blocklist.
2. The grid never changes in size after save creation (10 teams, or 11 for a founder). After a buy-out the entry carries a bench identity, the old identity joins the bench, and the bench still holds four.
3. Every circuit appears across two seasons, and each season has exactly 20 distinct rounds.
4. A headless 20-season soak test (slice 6) shows no team winning more than a set share of titles, a believable number of buy-outs, and no team stuck at the bottom without a path up.
5. Board confidence never jumps from "comfortable" to "sacked" without at least one visible step.
6. After a buy-out the team's identity, drivers' points and staff continuity match the rules in 7.2.
7. A founder gets position-based prize money from the first season (the last place's payment in year one) and still faces the smallest budget and weakest facilities.
8. A sacking never ends the save. After a sacking, a floor offer always exists by the end of the first full season out, better offers follow reputation, and an old-team recall is possible and not guaranteed.

## 10. Decisions
**Batch 3 answered 5 Dec 2026 at 11:55** (see `12-design-finalisation.md` section 6a): fixed tiers modelled on real teams; ten set teams with a bench; offers after a sacking, with a season or two unemployed; founders get position prize money; dynasties accepted; no automatic buy-out of your team; named roles, sixth hat, four outlets, four pit-wall voices and a chief of staff from the start accepted; limited next-era research allowance accepted by default.

**Batch 4 answered 5 Dec 2026 at 12:05** (see `12-design-finalisation.md` section 6b): the **starting cast is fixed** and generated once from a canonical world seed (section 3.5), with hidden potential drawn per save by default; bench of four and six parked designs; two seasons unemployed ends the career; the ten archetypes; five junior series; pay drivers; a head of driver development as an optional hire; two sister teams. Mandatory rookie FP1 is in `13a` and `11`.

**Changed 5 Dec 2026 at 19:09** (see `12-design-finalisation.md` section 6k and `19-management-prototype-design.md` section 5): the owner asked for "a story with a way back", so the two-season end of an unemployed career (batch 4, item 3) is replaced by a floor offer and a recall chance (section 5.3, test 8).

**Open:** none in this doc beyond the hidden-potential default in section 3.5.

## 11. Not decided here
Prize money amounts and the cost cap number (now in doc 15, draft v1), the car development rules (doc 16), the 22 circuits' order and dates, the people in the world (doc 14), difficulty presentation and onboarding (doc 18).

## 12. Sources
- f1i.com, "Ferrari takes largest slice of 2017 prize payout"; Autosport, "Why Ferrari must no longer be F1's favourite"; The Drive, "How much money do Formula One teams really make"; Jalopnik, "Here's a short video to explain how Formula One money is distributed"; MEGA/motor1 notes on the 2017 payments (Haas eligibility).
- Autosport, "Revealed: what F1 teams really spent in 2017" (budgets and headcounts, estimates).
- AP via Fox Sports, "Force India to remain in F1 under new name after takeover"; Racer, "Force India allowed to keep prize money after consent from rivals"; Autosport, "Why Force India's rescue deal is still under fire"; Motor Sport, "Racing Point Force India enters F1 at the bottom of the pile"; Telegraph via PressReader.
- Motor Sport, "F1's brutal axe: the team bosses who were ruthlessly sacked"; RacingNews365, "The most shocking team boss exits in F1 history"; GrandPrix.com, "F1 takes the football approach to lack of results"; Motorsport.com, "What's triggered F1's team boss merry-go-round"; Autosport (Mark Gallagher), "How Steiner's exit underlines the changed role of F1's team bosses".
- Racer, "Why has F1's silly season been pushed back to 2025?"; Motorsport.com and Sky Sports driver-contract trackers; Autosport and Motorsport.com on the Red Bull and Ferrari academies.
- Wikipedia, "Racing Point Force India" and "Force India"; RaceFans, "2018 prize money" (Force India's fourth place in 2017); gptoday.net, "F1 teams' 2018 prize money revealed" (2017 order and payments); TNT Sports, "Formula 1 team payments for 2017 revealed" (heritage payments).
- FIA 2017 Sporting Regulations (extract in `06a`).
- Driver market and junior ladder sources: see `13a`.
