# 12 Design finalisation: what is settled, what is open, and how we close it

Status: working register, started 5 Dec 2026 04:04 after the owner asked to **finalise everything about the game in discussion before any coding starts**. Updated 04:25 with the owner's answers to batch 1 04:40 with the answers to batch 2 and 11:55 with the answers to batch 3. Updated 5 Dec 19:09 with the owner's four answers to the gameplay discussion and a proposed round 7 (doc 19, a management prototype); updated 20:55 with the owner's visual-side request and a proposed round 8 (doc 20); updated 6 Dec with the owner's 23:58 answer (yes to all seven in batch 14) and a proposed round 9 (doc 21, team identities and livery prompts, batch 15 open). Updated 7 Dec 02:04 with the owner's answers to batches 15, 16 and 18 and three new requests (the F1 Manager screenshots with a team-colour UI, live racing, and livery customisation), with rounds 12 and 13 proposed (docs 24 and 25, batches 19 and 20 open). Nothing here is built. It is the checklist for the design freeze (section 7).

## 1. What is settled

| Area | Where | State |
|---|---|---|
| Pitch, role, platform, views, eras, AI rival rules | `01`, `03` | Decided (1-2 Dec 2026); AI teams are bought out instead of going bankrupt (5 Dec) |
| Physics research and the lap solver | `06`, `src/sim` | Built and cross-checked (slice 1) |
| FIA rules for era 1 | `06a` | Import started 5 Dec 2026 (first pass of the 2017 issue) |
| Management: attention, hats, delegation, people, meetings, board | `08` | Accepted; media system added by the owner (5 Dec) |
| Car setup by driver and garage side | `09` | Accepted 5 Dec 2026 |
| Ride platform, kerbs, plank wear, mechanical grip | `10` | Accepted 5 Dec 2026 |
| Practice programme and knowledge board | `11` | Accepted 5 Dec 2026 |
| Circuits | `data/tracks/` | Conversion plan accepted; all 22 built (6 Dec 2026) |
| Art | `assets/mockups/` | Reference only; 20-livery sheet saved |
| Coding of the foundations | `22`, `src/world` | **Allowed by the owner at 02:52 on 6 Dec 2026** ("after all this you can start coding the foundations of the game"). Built: pit-crew, calendar, crew plan, event log (doc 22 section 8). The thin prototype (slice 1b) and everything else still wait for the freeze and "go" |

## 2. Batch 1: the owner's answers (5 Dec 2026, 04:25)

| # | Question | Answer | Recorded as |
|---|---|---|---|
| P | New-career practice policy | Engineering lead chooses, player can override; copy Mercedes' staff roles | The lead is the trackside engineering director (section 5); doc 14 will hold the org chart |
| 1 | Grid | Yes, but **no bankruptcy**: teams can be bought out; "we will cut the cars to 10 teams later" | Buy-outs replace bankruptcy (docs 01, 04, 07 edited). Grid size settled in batch 2: ten teams, fixed when the save is created |
| 2 | Season | Yes | 20 rounds a year from the 22 converted circuits, fixed calendar with two rotating slots |
| 3 | Era change | **Four seasons** (was six) | Fixed rule change after season 4; announced after season 2 with the draft rules visible; no vote |
| 4 | Career start | Yes, and the player can **manage any of the 20 teams** | Take over any of the ten set teams, or found an 11th using a bench or parked identity (revised 5 Dec 11:55, section 6a) |
| 5 | Career end | Yes | Open-ended, board objectives, can be sacked, career summary |
| 6 | Small management questions | **A media system that affects your drivers' and staff's morale and what they think of you** | Replaces "no media system". The rest accepted: short gardening leave, no staff personal life beyond goals, chief of staff as a hire |
| 7 | Money | Yes | Era 1 no cap; era 2 cost cap as the rule change; buy-out instead of folding |
| 8 | Power units | Yes; a **new team becomes the 11th team and picks its supplier** | Four fictional suppliers; the founder chooses one, a successor inherits the contract |
| 9 | Sponsors | **Three primary sponsors you manage and give time to, up to 20 smaller ones; as many sponsors on the car as a real team; each sponsor has a spot on the car; about 400 sponsors in total with a generated logo each** | Sponsor system with car decals (section 4) |
| 10 | Qualifying | Yes; **any tyre in qualifying, real session lengths** (the medium may last longer than the soft, a team may save a set) | 18 / 15 / 12 minutes, free tyre choice (06a); no Q2 start-tyre rule in either era (batch 2, 04:40) |
| 11 | Penalties | Yes | Simple rule-based steward |
| 12 | Weather | **Make rain more complex** | A fuller wet-weather model (section 4); its own design round |
| 13 | Difficulty | "No selector, like a rogue-lite; use what F1 Manager 26 uses?" | I found no F1 Manager 26; thoughts and a proposal in batch 2, item 8 |
| 14 | Saves | Yes | Autosave each race week plus manual, deterministic from the seed |
| 15 | Business | Yes | Premium one-time price, English at launch, readable data files, working title kept |
| 16 | Three.js | "What network settings?" | Answered in chat: Settings > Capabilities; or attach the file |
| 17 | Sessions per week | **6** | Used when sizes become dates (at the freeze) |

## 3. Practice and the engineering lead

The practice programme belongs to the engineering lead of the race team, not to a generic "chief engineer". In a Mercedes-style team that is the **trackside engineering director**, who works with the engineering teams on both sides of the garage and shares improvements between the cars. The chief strategist owns strategy, pit timing and tyre choice; the sporting director owns rules and the link to the race director; the chief engineer trackside owns reliability decisions. Section 5 has the read of the sources.

## 4. What the answers add to the scope

| Addition | What it is | Rough size [D] |
|---|---|---|
| Sponsors with car decals | Three primary sponsors (relationship, demands, targets, renewal, delegable to the commercial director) and up to 20 smaller ones, 23 on a car; about 400 fictional sponsors with names and logos made by a generator in code, a blocklist against real brands, decal placement zones on the car, the livery texture built at load | +2 sessions across slices 5a and 8 |
| Media system | A communications director and per-driver press officers; post-session press moments as structured choices; media sentiment per person and per team, built from sim events; it moves morale, how much staff and drivers trust you, sponsor mood and board patience | +1.5 sessions in slice 5 |
| Complex rain | Water film depth per track sector, drying by sun, wind and temperature, a racing line that dries first, inter and wet tyres with a crossover, aquaplaning risk, spray and visibility, a forecast with uncertainty and radar, red flags and restarts, a wet-weather driver trait. No public calibration data exists, so the values are design values and the engineer says so | +1.5 sessions over the simple version (so about +2.5 in total) in slice 3d |
| Organisation chart | The Mercedes-style role list with about 25 named people per team | +1 session in slice 5a |
| FIA rules import | Facts and numbers from the regulations into the era data with article references; saves research later, adds some now | about 0 net |
| Era 1 is four seasons | Shorter than the real era; one baseline rule set is enough | saves a little in slice 6 |
| Fixed starting cast and its generator (12:05) | Seeded world generator, naming per fictional country, burn-in, viewer, overrides, frozen data (`13` section 3.5) | +1.0, counted in the round 1 figure below |
| Junior ladder and a bigger driver market (11:55) | Five background series, about 150 drivers, licence points, academies, Talent list (`13a`) | +2.0, counted in the round 1 figure below |
| Car development and power units (round 4, 5 Dec) | Twelve areas with spec levels, projects with true and predicted gains, aero testing allowance (flat in era 1, sliding scale in era 2), correlation breaks and verdicts, five facilities of one to five stars, four makers (a fifth possible in era 2, and your own power-unit programme) with contracts and an integration level, element mileage, allocations and grid penalties (`16`) | About +6 net, counted in the estimate below |

The first five rows together are about **+5 to +6 sessions** (from about 41-54 to about 46-60). Design round 1 then adds about **+4.5 net** (doc 13 section 8: the ten set teams and bench, board and unemployment, era-change preparation, +2.0 for the driver market and junior ladder in `13a`, and +1.0 for the fixed starting cast and its generator, section 3.5), which makes the release candidate about **51 to 64 sessions** after round 1. Round 3 (doc 15) adds about **+0.7 net** and round 4 (doc 16 v2) about **+6** (it replaces a 3-session slice 4 with about 9 sessions of work spread over slices 3 to 6, including the fifth maker and your own power-unit programme), which makes it about **58 to 71 sessions**. Round 5 (doc 17 v1: qualifying, the start, neutralisations, stewards, the full rain model, orders, radio, the diagnosis and the race-day cards) adds about **+6.2 net** (range +5 to +7.5, including the steward panel and the radio sound), which makes it about **63 to 79 sessions**. Round 6 (doc 18 v1.1: onboarding, information components, accessibility, the save system, extensive modding with UI as data, asset packs, the Customise screen and the mod kit, determinism tests, desktop extras, the demo build and store preparation) adds about **+10.5 net** (range +8.5 to +12.5), which makes it about **71.5 to 91.5 sessions**. At 6 sessions a week that is about 12-15 weeks. Round 7 (doc 19, accepted 19:48: a thin management prototype before slice 2 that folds in slice 2b) adds about **+1.0 to +1.8 net**, making it about **72.5 to 93 sessions**. Round 8 (doc 20, accepted 23:58: living circuits, team campuses and a face generator with fixed starting faces) adds about **+6.5 to +9.0 net**, making it about **79 to 102 sessions**, about 13 to 17 weeks at 6 sessions a week. Round 9 (doc 21, proposed: team names, three colours each, histories, car shapes and the livery prompts) would add about **+0.3 to +0.6 net**, making it about **79.3 to 102.6 sessions**. Round 10 (doc 22) is mostly the foundations already built and is not added separately. Round 11 (doc 23, batch 18 accepted 7 Dec) adds about **+1.6 to +2.7 net**, the team-colour theme about **+0.2 to +0.3**, round 12 (doc 24, live racing, proposed) about **+3.5 to +5.5**, and round 13 (doc 25, livery system, proposed) about **+1.8 to +3.0**: together about **+7.1 to +11.5**, which would make it about **86 to 114 sessions**, about 14 to 19 weeks at 6 sessions a week. That is a large rise, and the cut list (doc 20 section 7, doc 15's first cuts) is the place to look if the owner wants it smaller. These are placeholders until the freeze, and the prototype's measured build rate is meant to settle them.

## 5. Staff roles read from Mercedes' own page and a trade guide

Mercedes' page on its trackside engineers lists these roles (names left out): on the pit wall the sporting director, the trackside engineering director, the technical director, the chief strategist and the chief engineer trackside; at the garage engineering station the team principal, a race engineer and a performance engineer per car, an aerodynamicist and a tyre engineer who serve both cars, and a number one mechanic per car; and five engineers per car (race, performance, controls, engine performance, engine systems). It says about 15 to 20 engineers work at the track, and it does not say who plans the Friday programme, so assigning it to the trackside engineering director is my inference.

A trade guide adds the factory side: a design office led by a director of engineering, simulation (wind tunnel and simulator), manufacturing under the factory manager, test and development (rigs, materials), a race bay, and non-performance departments: commercial (sponsorship), logistics and hospitality, and communications (including liveries). A second list of Mercedes personnel names a performance director, a head of race strategy, a chief operating officer and a power unit company (HPP) with its own chairman and managing director.

Proposal (batch 2, item 3): the full chart exists in every team. About 25 roles per team are **named people** with traits, contracts and moods (the principal's direct reports, the trackside leads, the two race and performance engineers per car, the number one mechanics, the chief strategist, the commercial and communications leads, the head of aero, the chief designer, the chief mechanic, the pit crew chief). The rest (factory sub-teams, mechanics, pit crew, hospitality) are **departments** with a head, a headcount and a quality number. Mercedes has more than a thousand people, so individuals for all of them are neither affordable nor readable.

## 6. Batch 2: the owner's answers (5 Dec 2026, 04:40)

| # | Question | Answer | How I read it, and what follows |
|---|---|---|---|
| 1 | Team identities and the grid | "Keep the 10 teams fixed at the start of the save" | **Ten teams race in every save, chosen when the save is created and not changed afterwards.** **Superseded at 11:55 (section 6a): the ten are a fixed set, with a bench of four for buy-outs.** (Earlier reading: the player picks any of the 20 identities and the other nine are drawn.) A buy-out changes a team's owner and leaves it on the grid, so the grid stays ten. The ten identities left out play no part in that save. A player who founds a new team makes the 11th (22 cars). |
| 2 | Era 1 start-tyre rule | "Use the 2022 rules" | **No start-tyre rule in either era.** Every car chooses its race-start tyre freely. Everything else in era 1 stays on the 2017 issue. If you meant something wider (for example, the 2022 sporting regulations in era 1), tell me. The 2022 issue is read for era 2 anyway. |
| 3 | Sponsors: logos drawn in code (you may supply AI-made ones for primary sponsors), no tobacco, betting or alcohol categories, primary sponsors appear when something is at stake, decals and overalls first | "Sure" | Accepted as proposed (doc 15 will carry the detail) |
| 4 | Media: communications director, press officer per driver, structured press moments, sentiment feeding morale, trust, sponsors, board | "Yes" | Accepted as proposed (doc 14) |
| 5 | Difficulty: no selector; the challenge is the team you take, its challenge label, board patience, AI that never cheats; delegation and how knowledge is shown are ways of playing | "I confirm" | Accepted. The Rookie/Standard/Hardcore presets are dropped |

Proposed in my reply and not contradicted, so taken as defaults unless you object: the Mercedes-style chart with about 25 named people per team and the rest as departments (doc 14); the 2017 issues as the single era 1 baseline with a full read and an article check of every constant, and the 2022 issue for era 2; rain scope as in section 4; allowing package installs (or attaching Three.js) before slice 2.

## 6a. Batch 3: the owner's answers (5 Dec 2026, 11:55)

The owner's list was numbered a little differently from mine, so I recorded each answer by its content.

| # | Decision | Answer | Recorded as |
|---|---|---|---|
| 1 | Identity strength | "The starting tiers should be a set thing, not drawn per save. Take the real F1 teams for example and categorise them as such" | Ten set teams, each an archetype of the real 2017 grid with a fixed starting tier (doc 13 section 3.3) |
| 2 | Choosing the grid | "A set 10 teams with a few saved over in case a buyout happens" | No draw. Ten set teams; a **bench of four** takes over an entry in a buy-out; six designs parked; founders choose a bench or parked identity (doc 13 section 3) |
| 3 | After a sacking | "Yes, you can still go unemployed throughout a season or two until you get an offer or not" | Offers, with up to two seasons unemployed; the "then the career ends" part was superseded at 19:09 by a way back (section 6k) (doc 13 section 5.3) |
| 4 | Era change allowance | Not named, so accepted as recommended | A limited next-era research allowance in seasons 3 and 4 |
| 5 | Founder prize money | "They should get position prize money" | Founders get position-based prize money from the start; with no earlier finish the first-year payment is the last place's |
| 6 | Dynasties | Yes | Accepted, no rubber-banding |
| 7 | Player never bought out automatically | Yes | Accepted |
| 8 | Named people per team | Yes | Accepted; now 30 with the head of driver development (doc 14) |
| 9 | Sixth hat "Public image" | Yes | Accepted |
| 10 | Four media outlet archetypes | Yes | Accepted |
| 11 | Four pit-wall voices | Yes | Accepted |
| 12 | Chief of staff from the start | Yes | Accepted |
| + | "Make the drivers market bigger; F2, F3, formula supercar and formula regional simulated in the background so we can see young drivers and their pathway" | New request | `13a-drivers-and-junior-ladder-design.md`: five series, about 150 simulated drivers, licence table per era, academies, a Talent list and pathway view |

## 6b. Batch 4: the owner's answers (5 Dec 2026, 12:05)

| # | Decision | Answer | Recorded as |
|---|---|---|---|
| 1 | People per save | "No, each seed needs to generate all the named characters where they will be at the start of every save, for consistency" | **A fixed starting cast.** Every named person (F1 drivers, reserves, academy, the ladder drivers, about 300 staff, owners, outlets, junior teams) and where they are is the same at the start of every save. A seeded generator makes the cast once from a canonical world seed and it is frozen as data (doc 13 section 3.5). The per-save seed drives everything after the start. Default I will use unless you object: visible and current skills are fixed; **hidden potential and development are drawn per save**, so scouting stays meaningful |
| 2 | Bench of four and six parked designs; founders pick a bench or parked identity | Yes | Accepted (doc 13 section 3) |
| 3 | Two seasons without an accepted offer ends the career | Yes | Accepted (doc 13 section 5.3). **Superseded 5 Dec 19:09:** a sacking now has a way back and never ends the save (section 6k, doc 19 section 5) |
| 4 | The ten archetypes as the set teams | Yes | Accepted (doc 13 section 3.3) |
| 5 | Five junior series | Yes | Accepted (doc 13a section 3.1) |
| 6 | "Formula supercar" means a Super Formula type series | Yes | Accepted |
| 7 | Pay drivers in the ladder and in F1 | Yes | Accepted (money in doc 15) |
| 8 | Head of driver development as an optional named hire | Yes | Accepted (doc 14) |
| 9 | Academy drivers in FP1 | "Not may, they must" | **Mandatory rookie FP1.** Each team must run a rookie in FP1 on a set number of weekends. Default count: two sessions per season, once per car, the real 2022 rule (rookie = two or fewer GP starts; sprint weekends excluded; a full-time driver who began the season as a rookie is exempt). Real rule: Sporting Regulations Art. 32.4 c) as quoted for 2023; from 2025 each car twice. It did not exist in 2017, so applying it in era 1 is your design choice. Doc 11 section 5a and doc 13a section 3.5 |
| 10 | Two F1 teams have a sister or junior partner | Yes | Accepted (doc 13 section 3.3) |

**Settled at 12:25:** the session count is "the real life structure": one per car in each of the first three seasons of era 2 and two in the fourth (the real 2022 to 2025 timeline); era 1 uses one per car, because "must" had no era limit (a one-line data change if you want none in era 1). Hidden potential is drawn per save (yes). The rookie's FP1 still gives the team long run data and tyre degradation (doc 11 section 5a).

## 6c. Batch 5: the owner's answers (5 Dec 2026, 12:25)

| # | Decision | Answer | Recorded as |
|---|---|---|---|
| 1 | Currency | "Yes but in settings there is an option to change that" | Dollars by default with a display-currency setting (doc 15 intro) |
| 2 | Era 1 prize structure | "Let us use the flatter pot from the start" | **Changed from my recommendation:** one flatter pot in both eras; the real 2017 structure stays only as an optional data profile (doc 15 section 4) |
| 3 | Title partner in the broadcast name | Yes | Accepted |
| 4 | Sponsor clauses: result bonus and result floor | Yes | Accepted |
| 5 | Cost cap breaches | Yes | Accepted |
| 6 | Money trouble: overdraft and top-ups, no loan game | Yes | Accepted |
| 7 | Prize display exact in era 1, estimated in era 2 | Yes | Accepted (display only) |
| 8 | Rookie FP1 count | "Use the real life structure" | One per car for three seasons then two in era 2; era 1 one per car (section 6b) |
| 9 | Hidden potential per save | Yes | Accepted |
| + | Rookie FP1 information | "Can still provide the team information like long run data and tyre degradation" | Doc 11 section 5a: car-class information at close to full value |

## 6d. Batch 6: round 4 decisions (answered 5 Dec 2026, 12:47)

All eleven were answered yes; items 3, 4 and 7 came with additions (recorded in `16-car-development-power-units-design.md` section 15).

| # | Decision | Answer |
|---|---|---|
| 1 | Twelve development areas, projects with true and predicted gains, verdicts from the practice `parts` row | Yes |
| 2 | One pool of aero units, a method per project (tunnel-led, balanced, CFD-led), era 1 flat and era 2 the real 70%-115% scale, breach cut 10% minor and 20% material | Yes |
| 3 | Technical director sets the next-year-car share (15% to 100% over the year); carry-over 90% in a stable era, 25% at the era change | Yes, "and the team principal can also do that" |
| 4 | Five facilities with capital projects approved at the owner meeting | Yes, as **one to five stars**: better facilities mean better results in their fields; each team starts with a mixture that follows its grid standing; upgrades cost money and time |
| 5 | Hidden correlation break with bias, engineers overconfident until a study or three bad verdicts | Yes |
| 6 | Upgrades can be reverted until parc ferme; the manufacturing cost is lost | Yes |
| 7 | Four makers converging in era 1, redrawn with persistence 0.6 and a halved spread at the era change, frozen in era 2 with reliability fixes only | Yes: "4 makers with a potential of 5th joining in era two. Teams can have the ability to build their own engine and necessary parts but its mighty expensive and have massive downsides at the start" |
| 8 | Contracts of 1 to 3 seasons at capped prices ($13.5m, then $16m), fewest-customers maker must supply a new team, supplier locked at week 4 of the off-season, integration level 60 after a switch | Yes |
| 9 | Supplier relationship in five words (spec delay, spare priority, renewal) | Yes (first cut if scope grows) |
| 10 | Tactical penalties allowed; policy Protect, Balanced (default) or Stretch; era 1 allocation four of each element, to be verified | Yes |
| 11 | Default delegation for the TD hat: Supervise | Yes |

## 6e. Batch 7: questions raised by the batch 6 answers (answered 5 Dec 2026, 13:02)

Answers 1, 2, 3 and 6 were yes; 4 and 5 came with changes (recorded in `16-car-development-power-units-design.md` section 15).

| # | Decision | Answer |
|---|---|---|
| 1 | Own power-unit programme can start at the start of any of seasons 1 to 4, first racing season in era 2 (a data flag opens era 1) | Yes |
| 2 | One fifth-maker slot: your programme first if started before the era notice, else a seed draw at the notice (external maker 40%, team 3 20%, nobody 40%); a late programme needs the slot open | Yes |
| 3 | Newcomer is unfrozen for its first two racing seasons, closing 30% of its gap each, then frozen | Yes |
| 4 | Funding (about $275m to $365m through the first racing season, then about $95m a year, outside the team cap) | **Changed:** any team can save for it as a long-term goal; unspent money carries into the next season with next year's budget added; or a set amount comes out of the budget every year once it starts, with top-ups at any time to speed it up |
| 5 | "Necessary parts" | **Changed:** "all the parts that customer teams buy with the PU", so the whole package (power unit, transmission, installation kit and cooling, energy software), not only the gearbox |
| 6 | Facility upgrade prices and times and the starting stars by team | Yes |

## 6f. Batch 8: questions raised by the batch 7 answers (answered 5 Dec 2026, 13:08: yes, yes, as listed)

Round 4 (doc 16) now has no open questions.

| # | Decision | Answer |
|---|---|---|
| 1 | Progress model: 1.0 programme-season for $45m of development a season after a $90m plant, 0.6 for each extra $45m up to 1.6 a season, capped at 4; money cannot fully buy back a late start | Yes |
| 2 | Owner's say: a pitch card at the start, better odds when the fund already covers the plan, a refusal can be asked again, an owner never forces a stop | Yes |
| 3 | Package scope: power unit, transmission, installation kit and cooling, energy software; rear suspension and brakes stay yours | As listed |

## 6g. Batch 9: round 5 decisions (answered 5 Dec 2026, 13:29: yes to 1 to 8; item 9 changed)

Items 1 to 8 were answered "yes". In item 9 the owner wrote "a human steward panel, can you do radio voices?": a named steward panel is now in (doc 17 section 7.5), and radio voices are answered in section 10.5 and asked in batch 10. The rest of item 9 (sprint weekends, appeals and protests, video review) stays out of version 1.

| # | Decision | Recommended |
|---|---|---|
| 1 | Run plans: engineers write the qualifying plan; you set a policy card (risk appetite, tyre use, second push lap, team-mates, Q1 aim) and answer live cards; a reserved Q3 tyre set in era 1 only | Yes |
| 2 | Steward: rule-based, with blame fractions, a penalty table in era data, consistency 0.9, late penalties as seconds added, the sporting director's evidence card, no appeals in version 1 | Yes |
| 3 | Licence points: expire after 12 months, 12 points in 12 months is a one-race ban, tracked for AI drivers too (design table until the real one is read) | Yes |
| 4 | Rain: the layered model (moving rain cells, a water film per sector with a racing-line band, three fitted tyre curves with crossovers at 111% and 117%, aquaplaning, wet-weather trait, spray, forecast with an error table, radar, race start behind the safety car, red flags); a design model with no public calibration data | Yes |
| 5 | Race-day decisions arrive as cards with deadlines and the strategist's recommendation; unanswered cards fall to the delegate by the level; Hands-on pauses on each card | Yes |
| 6 | Team orders allowed in both eras, compliance from traits, status, promises and stakes, trust and media costs, refusals possible, AI uses the same model | Yes |
| 7 | Radio: unrestricted in both eras, text only at launch, about 60 message types, every message from true state with a stated band, a per-lap budget | Yes |
| 8 | "Why am I slow?": ablation attribution with ten causes (the six of the slice exit plus four), seconds, band, confidence, an always-visible unexplained remainder, actions per cause | Yes |
| 9 | Not in version 1: sprint weekends, appeals and protests, video review (a data flag keeps the door open) | **Changed:** a human steward panel is in; radio voices asked |

## 6h. Batch 10: questions raised by the batch 9 answers (answered 5 Dec 2026, 13:34: yes, sure)

Round 5 (doc 17) now has no open questions.

| # | Decision | Answer |
|---|---|---|
| 1 | Steward panel: 16 named stewards (5 chairs, 7 members, 4 driver stewards) in the fixed cast, four per race chosen by a seeded rotation, hidden strictness, harshness, consistency, speed and openness, a vote decides, clear cases are the same under every panel, no bias towards any team or driver, the player sees names, record and reputation in words | Yes |
| 2 | Radio voices: version 1 has text with radio sound effects and an optional read-aloud with the system voice (off by default); a bundled neural voice pack is a post-launch candidate after a listening test and a licence check; recorded actors not planned; real team radio never used | Yes |

## 6i. Batch 11: round 6 decisions (answered 5 Dec 2026, 17:11)

Items 1 to 8, 10 and 11 were answered "yes". Item 9 came back as "$20". The owner added item 12. Full text is in `18-experience-and-business-design.md` section 13.

| # | Decision | Answer |
|---|---|---|
| 1 | Onboarding: Learn as you go, I know this genre, or Skip everything; every hat except race day starts at Delegate and the chief of staff offers them one by one; briefings with a library; "Explain this"; a glossary; the prologue is a normal first weekend | Yes |
| 2 | Challenge: no selector; the challenge label, board patience, delegation; **assists that change timing only** | Yes |
| 3 | Information and language: bands and confidence words, three levels of detail, "as of" stamps, one glossary; British English; keyed strings | Yes |
| 4 | Accessibility against the Basic tier, a tested colour-blind-safe palette; the 3D race view is not accessible in version 1 and we say so | Yes |
| 5 | Saves: full-state; three rolling autosaves, a season archive, manual; suspend; export and import; reload does not re-roll luck; Steam Auto-Cloud; no server | Yes |
| 6 | Modding: data packs, no code mods, no in-game editor, no Workshop at launch | Yes, widened by item 12 |
| 7 | Platforms: desktop browsers with mouse and keyboard; Tauri on Windows first; no backend, accounts or telemetry; Steam Deck aimed at Playable | Yes |
| 8 | A free browser demo of the first season; the full game on Steam and itch.io | Yes |
| 9 | Price: one premium price, about $20 to $30 | **"$20"**: a $20 USD base price with regional pricing |
| 10 | Name and licence: working title with a clearance at the end of slice 8; all rights reserved; private repository; provenance table; one lawyer's read | Yes |
| 11 | Age rating through IARC; injuries as text only, no deaths | Yes |
| 12 | Owner's addition: "the modding aspect should be extensive: players should be able to rename teams, import livery skins, change UI screens and etc" | Section 8 of doc 18 redesigned in v1.1 |

## 6j. Batch 12: questions raised by the batch 11 answers (answered 5 Dec 2026, 18:08: yes to all five)

Round 6 (doc 18) now has no open questions.

| # | Decision | Answer |
|---|---|---|
| 1 | Modding tiers: data, assets (with livery skins) and UI packs at launch; **scripts after launch** in a sandbox (if you want scripts at launch, about +2 to +3 sessions for the sandbox) | Yes |
| 2 | A free Customise screen: rename teams, drivers and staff, set colours, import a livery with a live preview, pick helmets and a layout preset, export as a pack | Yes |
| 3 | Steam Workshop at launch if the slice 9 spike passes and the lawyer's read clears moderation and takedown terms; otherwise the first update | Yes |
| 4 | A mod kit (schemas, templates, validator, example packs, guide) under a permissive licence while the game stays all rights reserved; we neither ship, host nor promote real-name packs and the terms put responsibility on authors | Yes |
| 5 | UI as data from slice 5: a card registry and layout files, the shipped layout is the base pack, stored text holds tokens not names, and a short list of required surfaces can be moved but not hidden (about 1.0 to 1.5 sessions in slice 5) | Yes |

## 6k. Batch 13: the owner's answers to the gameplay discussion (5 Dec 2026, 19:09) and round 7 decisions (answered 19:48: yes to all five)

I asked four questions after batch 12. The answers, by number:

| # | Question | Answer | Recorded as |
|---|---|---|---|
| 1 | The moment you picture: the pit wall on lap 40, or the quiet decisions between races? | "the small moments" | The between-race decisions are the core fantasy (doc 19 section 4); the race is the payoff |
| 2 | How long should a race weekend take? | "the same length as an average f1 manager weekend takes" | About 90 minutes played in full, derived from F1 Manager 2022 guides because no 2024 measurement was found (doc 19 section 2) |
| 3 | A thin playable management prototype before the full freeze? | "yes" | Doc 19 proposes it as slice 1b, before slice 2; it is built only on a separate "go prototype" |
| 4 | What should getting sacked feel like? | "a story with a way back" | Doc 19 section 5 replaces the "two seasons unemployed ends the career" rule in doc 13 section 5.3 |

Round 7 decisions (doc 19 section 8), answered 5 Dec 2026 at 19:48 with "yes" to all five. The prototype is accepted but is built only on a separate "go prototype".

| # | Decision | Answer |
|---|---|---|
| 1 | The prototype: scope in doc 19 section 3.2, slice 1b before slice 2, folding in slice 2b, about 4.1 to 5.7 sessions, net about +1.0 to +1.8; built only on your "go prototype"; the freeze read-through waits until after its playtest | Yes |
| 2 | Weekend length: about 90 minutes played in full, about 60 to 75 with the race-day hat delegated, with "simulate" options; please correct the number from your own play | Yes |
| 3 | Sacking with a way back: no hard end; a short wilderness; a floor offer always arrives by the end of the first full season out; the old team can recall you; the costs stay | Yes |
| 4 | Priority rule: if scope is cut, race-day depth goes before between-race breadth; about 60 issue templates by release | Yes |
| 5 | After the playtest, change notes may alter numbers, the meeting catalogue and the issue mix in docs 08, 13, 14 and 17 without a new round; anything larger returns to you | Yes |

## 6l. Batch 14: the owner's visual-side request (5 Dec 2026, 20:55) and round 8 decisions (answered 23:58: yes to all seven)

The owner asked for (1) more assets to bring each track alive, (2) assets for each team's facilities, (3) an in-game generator for the faces of staff and drivers based on their ethnicity, and (4) the same faces for everyone who starts at a team in every seed, with new faces when a new young driver or staff member is spawned.

| # | Decision (doc 20 section 10) | Answer |
|---|---|---|
| 1 | Living circuits: five layers, ten biome sets, 22 signature sets from about 25 generators and 110 recipes; version 1 target: all biome sets and three landmarks per circuit | Yes |
| 2 | Team campuses: a diorama per team from 12 module generators, five star tiers, two style families at launch, visible construction, plus eight room backdrops | Yes |
| 3 | Face generator: a heritage-mix model with about 40 continuous parameters, age and five expressions, stored as numbers and drawn in code; heritage is cosmetic only | Yes |
| 4 | Style A, B or C, and a throwaway style sheet of about twelve faces to judge before the freeze (design aid, not game code) | Yes to the sheet; style B is the working choice |
| 5 | The ten heritage components and a mix per fictional country, with contact sheets for the owner to read | Yes |
| 6 | The starting cast's faces are frozen world data (same in every seed, fixable by overrides); new people get faces from the save seed; faces age; a face editor in Customise | Yes |
| 7 | Scope: net +6.5 to +9.0 sessions, the cut list in doc 20 section 7, and a recheck of the total with the prototype's measured build rate | Yes |

Answered 5 Dec 2026 at 23:58 with "yes to all". In the same message the owner asked for team histories, three main colours per team (the 20-livery sheet had too many colours and will be redesigned by the owner later), and image-generation prompts that describe how each team's car looks, to be used on the concept car sheet. That is round 9 (section 6m and doc 21).

## 6m. Batch 15: round 9 decisions (team identities and livery prompts, proposed 6 Dec 2026; answered 7 Dec 02:04: yes to all ten, with items 6, 7 and 9 changed)

Proposed from the owner's 23:58 request, with items 9 and 10 added after the 01:24 request for logos and sponsors. Detail in doc 21 (section 7a); the prompts are in `assets/mockups/livery-prompts.md` and the kits in `assets/livery-kits/`. A plain "yes" takes every recommendation.

| # | Decision (doc 21 section 11) | Recommended | Answer |
|---|---|---|---|
| 1 | Names and codes for the ten set teams and four bench identities, as working names with a full clearance before release; players can rename in Customise | Yes | **Yes** |
| 2 | Three colours per team (base, second, accent), the tower chip rule and the colour limits (closest pair 13.3 among the set teams, 11.7 among all fourteen) | Yes | **Yes** |
| 3 | Accept the five real-colour warnings (Pallas white, Tessaro yellow, Penhallow azure, Wren teal) for now; settle them at the pre-release check, Pallas first | Yes | **Yes** |
| 4 | Short invented histories with milestones stored as seasons before the start; no named people; calendar years computed from a start year that defaults to 2017 (placeholder) | Yes | **Yes** |
| 5 | Each team's car shape built from a parts kit chosen to read from the aerial camera, plus an era 2 sidepod idea | Yes | **Yes** |
| 6 | Livery prompts: the output is reference only; in the game a livery is a layout, three colours and a finish; your redesign replaces a layout later as a skin | Yes | **Yes, changed:** the uploaded liveries are the season liveries; players change them in Customise, with presets, a layer editor and import onto the 3D car (doc 25) |
| 7 | Four bench identities that inherit the bought team's car and change the paint only | Yes | **Yes, changed:** bench identities change paint and name but keep the staff and the facilities; the new owner may replace the senior roles from the technical director up to the board (my reading of "maybe the TD up to the board") |
| 8 | Scope: about +0.3 to +0.6 session | Yes | **Yes** |
| 9 | Team logos drawn in code (badge, emblem, wordmark in the team's three colours); your redesign replaces them later as a skin (added 6 Dec 01:24 from your request for logos) | Yes | **Yes:** keep the designed team logos |
| 10 | Sponsor draft and kit: 227 invented sponsors with one-colour logos on the 23 named spots, team-brand spots outside them, and one combined prompt per team with files to attach (added 6 Dec 01:24 from your request for sponsors; combined into one prompt at 02:22) | Yes | **Yes** |

## 6n. Batch 16: round 10 decisions (pit-crew training, fatigue and the meeting calendar, proposed 6 Dec 2026; answered 7 Dec 02:04: "yes" ten times and an "okay", read as yes to all twelve)

Proposed from the owner's 02:52 message: pit crews train to be faster and make fewer errors, but training builds fatigue and fatigue raises the error chance; and a calendar where the player schedules meetings with staff, drivers and departments. The same message allows coding of the foundations after the design. Detail in doc 22 (section 9 has the table). A plain "yes" takes every recommendation.

| # | Decision (doc 22 section 9) | Recommended | Answer |
|---|---|---|---|
| 1 | The crew is a department with six numbers and one named chief, not 20 records | Yes | **Yes** |
| 2 | Training sessions (rig, fitness, video, cross-training, recovery) at Light, Standard or Heavy | Yes | **Yes** |
| 3 | Fatigue shown as a band and a number; speed and consistency stay estimates | Yes | **Yes** |
| 4 | Fatigue raises error chance and spread, and slows the mean only when Exhausted | Yes | **Yes** |
| 5 | Rotation depth 1 to 3 trades fatigue for a lower sync ceiling and a cross-training project | Yes | **Yes** |
| 6 | Race-weekend practice stops are calendar items that train, tire and feed the `pit` item | Yes | **Yes** |
| 7 | The pit crew chief can run the plan, default Supervise, with a trait-driven bias | Yes | **Yes** |
| 8 | The calendar has two layers: your slots and a department layer | Yes | **Yes** |
| 9 | Location rule: factory in factory weeks, circuit in race weeks, a call costs a slot at half effect | Yes | **Yes** |
| 10 | People request meetings through the inbox; ignoring escalates | Yes | **Yes** |
| 11 | The calendar is yours (team principal); the technical director has a smaller one | Yes | **Yes** |
| 12 | Foundations first in code: calendar module, pit crew module, data definitions, seeded random and event log, with tests | Yes | **Yes** |

## 6o. Batch 17 (answered) and batch 18 (answered 7 Dec 02:04): round 11 decisions (UI and screens, 6 Dec 2026)

The owner replied to "can we start coding now?" with "wait we haven't figured out the UI" and then, at 03:14, "yes to all four. take a look at f1 manager ui for inspiration". Detail in doc 23. At 03:36 the owner added a screen under Sponsors where the car is shown in 3D and turned with the mouse, and asked what track assets are left; the screen is W13 on the canvas and the asset status is doc 20 section 4.5.

**Batch 17, answered 03:14 ("yes to all four").**

| # | Decision | Answer |
|---|---|---|
| 1 | Grey-box wireframes of about ten screens with real labels and numbers, reacted to before style; reference screenshots welcome | Accepted |
| 2 | The six hats are the main navigation, each opening a desk of cards; the calendar and inbox are always one click away; the org chart reaches people by department | Accepted |
| 3 | Desktop browser first, designed for 1920×1080 and checked at 1280×800 | Accepted |
| 4 | Visual style decided after the wireframes, from a throwaway sheet of three directions; dark by default with light and high-contrast themes | Accepted |

**Cast names, 6 Dec 03:50.** The owner asked for every staff and driver name. A draft of 481 invented people is in `data/world/drafts/cast-names.json` (doc 13 section 3.5, "Names draft"). Nothing in batch 18 depends on it. Its one open point is the owner's reading of the names and the choices listed there (women in the cast, owners and principals included).

**Batch 18, answered 7 Dec 02:04: yes to all twelve (the owner's last answer, "your default", is taken as item 12's timing: after the style sheet).** Proposed from the wireframes (doc 23 section 13). Net cost about +1.6 to +2.7 sessions (+0.3 to +0.5 for the shell and screens, +0.4 to +0.7 for the 3D car viewer, +0.2 to +0.3 for the track marks, +0.7 to +1.2 for the code-built car body), now added to the total (section 4 note, 7 Dec).

| # | Decision (doc 23 section 13) | Recommended | Answer |
|---|---|---|---|
| 1 | Home is "this week" (a week strip, the needs-you list and five cards), not a hat, and it is where a career opens | Yes | **Yes** |
| 2 | The calendar is a screen of its own and a strip on Home; you book by dragging, by a Book button or by the keyboard | Yes | **Yes** |
| 3 | Evidence opens in a drawer on the right, one at a time, with Esc to close, never in a nested screen | Yes | **Yes** |
| 4 | A command palette (Ctrl+K) reaches any screen, person, meeting type or action | Yes | **Yes** |
| 5 | The Continue button names the next stop and stops at the next decision; Simulate is a separate menu | Yes | **Yes** |
| 6 | The race screen has non-locking quick panels and the pit button is always on each driver panel | Yes | **Yes** |
| 7 | The rail has twelve items in three groups, and the hat desk has one shape for all six hats | Yes | **Yes** |
| 8 | The prototype uses the wireframes marked P and the race weekend, technical and people desks only | Yes | **Yes** |
| 9 | Scope: about +0.3 to +0.5 session for the shell and screens, plus items 10 to 12 | Yes | **Yes** |
| 10 | The car and decals screen: the decal board is the car in 3D under Sponsors, turned with the mouse, with views, zoom, spot picking and a clean-livery switch (about +0.4 to +0.7 session) | Yes | **Yes** |
| 11 | Track marks and markers added to the circuit asset list (racing line, tyre marks, braking-zone paint, pit-lane and grid markings, sector and start and finish boards; about +0.2 to +0.3 session) | Yes | **Yes** |
| 12 | A better car than the block: the car body built in code from the views on the car sheet (shaped surfaces in the parts kit, with the livery texture and decal spots); matches the sheet in shape, not an exact copy of the picture; about +0.7 to +1.2 session on top of item 10, timing after the style sheet unless you say sooner | Yes | **Yes**, timing as your default (after the style sheet) |

## 6p. The owner's 7 Dec 02:04 requests: rounds 12 and 13 (batches 19 and 20, open)

Besides the batch 15, 16 and 18 answers above, the message asked for four things. **(1) Our own UI from 13 F1 Manager screenshots, with a colour scheme that follows the team's main colour:** read and recorded in doc 23 section 14 (no screenshots are saved in the repo); the colour rule replaces the earlier "team colour in the top bar and badges only", with a contrast clamp (about +0.2 to +0.3 session). **(2) Live racing, "very important":** doc 24 (wheel-to-wheel combat, overtaking, and incidents that do not stop the field in a line), with batch 19 below. **(3) Livery presets and extensive livery customisation, with import that maps onto the 3D car:** doc 25, with batch 20 below. **(4)** The livery files arrived as a RAR that I cannot open here; they need to be re-sent as a ZIP or loose images (doc 25 section 9).

**Batch 19: round 12, live racing (doc 24 section 20).** A plain "yes" takes every recommendation. Net about +3.5 to +5.5 sessions.

| # | Decision | Recommended | Answer |
|---|---|---|---|
| 1 | Every car has a position across the track and occupies width; speed profiles on a family of seven lines | Yes | Open |
| 2 | The queue rule: a car is constrained only by what is in its own corridor; a hazard is an obstacle with a passing speed, not a slow car; a watchdog and a forced-incident test suite enforce it | Yes | Open |
| 3 | Overtaking emerges from pace, room and rules; the 1 s threshold and time losses are calibration targets only; zone difficulty weights a choice and never gates it | Yes | Open |
| 4 | Defending follows the real rules (one move, none under braking, racing room); the AI breaks them rarely and the steward sees it | Yes | Open |
| 5 | Contact and spins come from the same model and play out as short deterministic clips with damage on named parts; no physics engine | Yes | Open |
| 6 | Yellow zones, marshals and recovery with timers, and the escalation to VSC, safety car or red flag from doc 17 | Yes | Open |
| 7 | Blue flags and lapped cars yield and are let by anywhere, not at pre-set spots | Yes | Open |
| 8 | A stance per car (Attack, Balanced, Defend) as a quick lever with a tyre and energy cost, on top of doc 17's orders | Yes | Open |
| 9 | Battle chips on the timing tower and pit-wall voices that explain fights | Yes | Open |
| 10 | Cameras: a director with trackside, chase, wheel-to-wheel, pit and incident shots from slice 3 (not slice 7); the player can override; cockpit and front wing stay in slice 7 | Yes | Open |
| 11 | Automatic incident replays (about 8 s from stored snapshots), skippable | Yes | Open |
| 12 | A throwaway racing lab (2D, 20 cars, a crash button, the queue detector) as the first step of slice 3, built only on your "go" | Yes | Open |
| 13 | Scope: about +3.5 to +5.5 sessions net, with the data additions in doc 24 section 17 | Yes | Open |

**Batch 20: round 13, the livery system (doc 25 section 12).** Net about +1.8 to +3.0 sessions.

| # | Decision | Recommended | Answer |
|---|---|---|---|
| 1 | A livery is a recipe (preset, three colours, finish, zone paint, up to 24 layers, number) baked to one atlas per car; pack art is another source | Yes | Open |
| 2 | About 16 launch presets in code with generic names, plus "randomise within a style" and "match a sponsor's colours" | Yes | Open |
| 3 | Route A: export a UV template from the code-built car and import the painted result (exact) | Yes | Open |
| 4 | Route B: a blueprint pack of up to five flat views, projected onto the car with an alignment step and baked (approximate) | Yes | Open |
| 5 | Route C: share liveries as small recipe files; image packs follow doc 18's pack rules | Yes | Open |
| 6 | Your liveries are the season 1 defaults, baked by a build tool with a hand-tuned alignment per team; later seasons are generated variations unless you supply more | Yes | Open |
| 7 | Sponsor decals stay on top in the 23 spots by default; baked is the opt-in | Yes | Open |
| 8 | Helmets, overalls and pit-crew kit use the same engine, after the car | Yes | Open |
| 9 | Livery changes are free, cosmetic and any time; sponsors react only through doc 15's clauses | Yes | Open |
| 10 | **If the uploads are AI images:** (a) ship them as they are, (b) ship code recipes that match them, with the uploads as the brief, or (c) an artist repaints them. Your call | Your choice (my default: b for the shipped game) | Open |
| 11 | Scope: about +1.8 to +3.0 sessions net, after the code-built car body | Yes | Open |
| 12 | Re-send the liveries as a ZIP or loose images with the team code and the views in each | Needed | Open |

## 7. Design rounds, then the freeze

| Round | Doc | Covers |
|---|---|---|
| 1 | 13 Season, career and AI world (**draft v2, 5 Dec**: `13-season-career-world-design.md`) and 13a Drivers and the junior ladder (**draft v1**: `13a-drivers-and-junior-ladder-design.md`) | Calendar, career start and end, board objectives, era change, team identities, driver market, AI team economics and buy-outs |
| 2 | 14 Organisation and people (**draft v1 written 5 Dec**: `14-organisation-people-media-design.md`) | The Mercedes-style chart, who decides what, media system, communications |
| 3 | 15 Money and sponsors (**draft v2, 5 Dec**: `15-money-and-sponsors-design.md`) | Revenue, prize money, sponsors and car decals, costs, buy-outs, the era 2 cost cap |
| 4 | 16 Car development and power units (**draft v3, 5 Dec**: `16-car-development-power-units-design.md`) | Twelve development areas, project pipeline, tunnel and CFD allowance in both eras, correlation and verdicts, star facilities, four makers and a possible fifth, your own power unit, supply contracts, elements, mileage and penalties |
| 5 | 17 Race weekend (**draft v1.2, 5 Dec; no open questions**: `17-race-weekend-design.md`) | Qualifying run plans, the start, safety car, VSC and red flag, stewards and penalties, the layered rain model, team orders, radio, "why am I slow?", race-day decision cards |
| 6 | 18 Experience and business (**draft v1.2, 5 Dec; no open questions**: `18-experience-and-business-design.md`) | Onboarding and the guided first season, challenge and timing assists, information design and UI language, accessibility, saves and cloud saves, extensive modding (data, assets, UI as data), platforms and performance budget, a $20 price, distribution and demo, name, licence, data licence, age rating |
| 7 | 19 Management prototype (**draft v1.1, 5 Dec; no open questions**: `19-management-prototype-design.md`) | A thin playable test of the between-race loop before slice 2: slots, inbox with bands, delegation, four meetings, the debrief, the board; the weekend time budget; a sacking with a way back |
| 8 | 20 Visual world (**draft v1.1, 5 Dec; no open questions**: `20-visual-world-design.md`) | Living circuits (biome and signature sets, a life layer, light and weather), team campuses with facility tiers and construction, room backdrops, and a face generator with a heritage-mix model, fixed starting faces and new faces for new people |
| 9 | 21 Team identities (**draft v1, 6 Dec; batch 15 answered 7 Dec**: `21-team-identities-design.md`) | Names, codes, three colours, histories and car-shape signatures for the ten set teams and four bench identities; colour checks under colour-vision simulation; the livery prompts for the concept car sheet; team logos and 227 sponsors folded into one prompt per team, with files to attach |
| 10 | 22 Pit-crew training and the calendar (**draft v1, 6 Dec; batch 16 answered 7 Dec**: `22-pit-crew-and-calendar-design.md`) | The crew model (speed, consistency, fitness, sync, fatigue, rotation), training sessions and their trade-off, the player's two-layer calendar with agendas, requests, availability and location, and which parts become code first |
| 11 | 23 UI and screens (**draft v1, 6 Dec, with section 14 added 7 Dec; batch 18 answered 7 Dec**: `23-ui-and-screens-design.md`) | What F1 Manager and Motorsport Manager do (from text reviews, no screenshots), ten principles, the shell (top bar, twelve-item rail, card grid, evidence drawer, Ctrl+K palette), the card anatomy, the hat desk template, the screen inventory, 17 wireframe screens in a Design canvas with real sim numbers, the race screen, three visual directions to judge after the wireframes, accessibility hooks and UI as data |
| 12 | 24 Live racing (**draft v1, 7 Dec; batch 19 open**: `24-live-racing-design.md`) | A lateral track-width model with a line family, a three-layer driver brain, following by corridor, overtaking and defending under the real rules, contact and spins as deterministic clips, incidents with hazards, yellow zones, recovery and a queue watchdog so a crash cannot freeze the field, pit lane, start, restarts and blue flags, a camera director with replays, tests and a racing lab |
| 13 | 25 Livery system (**draft v1, 7 Dec; batch 20 open**: `25-livery-system-design.md`) | Liveries as recipes baked to an atlas, sixteen presets, a layer editor, import by UV template or by flat views projected onto the code-built car, the owner's art as the season 1 defaults |

Running alongside: the FIA extract (`06a`), a second pass at a time.

**The freeze.** We call it frozen when: every area has a doc; every open question in docs 05, 07, 08, 09, 10, 11, 12 is answered or explicitly defaulted by you; a read-through finds no contradictions; the workplan has final sizes and exit criteria per slice; and you say "freeze". After that, design changes go through a written change note. Coding starts only on your "go". **Process change accepted 5 Dec 19:48 (doc 19, batch 13 item 1):** once you say "go prototype", the order is: build the thin management prototype (slice 1b), playtest it, write change notes, run the freeze read-through, then "freeze" and "go".
