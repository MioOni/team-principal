# 06a FIA rules extract (era 1 baseline: 2017 issue)

Status: started 5 Dec 2026 at the owner's request ("import all the FIA rules from that time period"). **First pass only.** It covers the opening 100,000 characters of the 2017 Sporting Regulations (about half) and of the 2017 Technical Regulations (Articles 1-8 only). Nothing here is built into the data file yet.

## How this works, and its limits

- The regulations are public PDFs on fia.com. The sandbox shell cannot reach that site, so I read them through the web-fetch tool, which returns a summary of each 100,000-character chunk for a question I ask. **Every value below is therefore tagged S (secondary: read through a summarising tool) until a second read or a second source confirms it.** One example of why: the same weight article reads 722 kg in the October 2016 issue and 728 kg in the April 2017 issue, so the issue date matters.
- The FIA text is copyrighted. We extract **facts and numbers into our own data files** with article references, and never ship the PDFs or their wording. In the game the governing body gets a fictional name (working name: "the Federation"). This is a design rule, not legal advice; a lawyer's read before release stays on the plan (workplan slice 9).
- The regulations give rules, not performance. They do not contain aero maps, tyre curves, power curves or driver data, so they cut the research time for rules constants but not for the physics.
- Which year: the plan uses the **2017 issue as the single era 1 baseline** (the same year as the baseline car). Year-to-year differences within 2014-2019 (engine allocation, tyre sizes, halo, wing shapes) are left out unless you ask for them.

## Sporting Regulations 2017 (issue of 9 March 2017, file 54256)

| Topic | Rule as read | Article | Game use |
|---|---|---|---|
| Practice | P1 90 min, P2 90 min, P3 60 min; at least 24 h between P1 start and P3 start | 32.1 | Replaced by the owner's equal 60-minute rule (doc 11); data field `weekend.practiceSessionsMin` |
| Practice tyres | Extra dry spec: two sets each for P1 and P2, returned within two hours after P2; one extra intermediate set if P1 or P2 is declared wet; one nominated set only for the first 40 minutes of P1 | 24.4e-i | Tyre-set budget in the practice planner (doc 11 section 5) |
| Fuel | Refuelling only in garages, at most 0.8 l/s; the 105 kg limit applies to the race only | 30.1a, 30.2, 30.5 | Fuel load; race fuel limit 105 kg |
| Qualifying | Q1 18 min, Q2 15 min, Q3 12 min; 14:00-15:00 the day before the race | 33.1 | Qualifying sessions as real (owner's rule: same length as real life) |
| Eliminations | 26 cars: 8 out after Q1 and 8 after Q2; 24 cars: 7 and 7; the text says the pattern continues for fewer cars, which gives **22 cars: 6 and 6 and 20 cars: 5 and 5 (both read as a pattern, to confirm on a second read)**; 10 cars always reach Q3 | 33.1 | Our grid is 20 cars, or 22 when the player adds the 11th team |
| Grid order | Q1 eliminees fill the back places (fastest of them in front), Q2 eliminees the middle, Q3 the top ten; ties go to the driver who set the time first; penalties applied afterwards in the order they occurred | 35.2 | Grid builder |
| 107% rule | A driver with no Q1 time or slower than 107% of the fastest Q1 time may not start (stewards can allow it) | 35.1 | Optional rule, data flag |
| Free tyre choice | Teams choose which compound to run in qualifying; one mandatory Q3 set cannot be used or returned before Q3 | 24.4g-i | Matches the owner's rule: any tyre in qualifying |
| **Q2 start-tyre rule** | **Cars that reach Q3 must start the race on the tyres of their fastest Q2 lap, if dry** | 24.4j | **Not used in the game (owner, 5 Dec 2026 04:40: "use the 2022 rules").** The rule is real in the 2017 issue; an explainer says it went away for 2022. Race-start tyres are free in both eras. |
| Tyre allocation | Per driver per event: 13 dry sets, 4 intermediate, 3 wet; at least two sets are mandatory race specifications and at least one is the mandatory Q3 set; the 2017 opening events gave 2 hardest, 4 medium, 7 softest | 24.2 | 13 dry sets (doc 11 uses 13 - 2 race - 3 qualifying = 8 practice sets) |
| Parc ferme | From the first time the car leaves the pit lane in qualifying until the race start; cars ready for seals within 3.5 h after qualifying; seals off 5 h before the formation lap | 34.2, 34.4, 34.5 | Doc 09 parc ferme rule |
| Power units | 4 per driver per season; six elements (ICE, MGU-K, MGU-H, ES, TC, CE), four of each allowed; 10-place grid penalty for the 5th of any element, 5 places for the 5th of an element already beyond its limit, then the pattern repeats | 23.3 | PU supply design (round 3) |
| Gearbox | One gearbox must last six consecutive events; each early replacement is a 5-place drop, and each further one adds five | 23.5a | Same |
| Points | 25, 18, 15, 12, 10, 8, 6, 4, 2, 1 for places 1-10 | 6.4 | Championship table |
| Cars and drivers | At most 26 cars, two per competitor; at most four drivers per team per season | 8.6, 26.1a | Grid size, reserve drivers |
| Testing | Two pre-season tests of up to four consecutive days; two post-event tests of up to two days; 25 car-days of tyre testing; one two-day test at the final event's circuit; 15,000 km cap per calendar year on current-car testing | 10.5-10.6 | Pre-season and in-season testing in the calendar |
| Race distance | Fewest complete laps over 305 km (260 km at Monaco); two-hour limit | 5.3 | Race laps from lap length (already in the circuit data) |
| Cars withdrawn | Event may be cancelled if fewer than 12 cars are available | 5.7 | Not needed |

Not yet read: Article 38 (penalties), the safety car and race start articles, the pit-lane articles, the second and third chunks of the document. A second pass will read them.

## Technical Regulations 2017 (April 2017 issue, file 56348; October 2016 issue, file 49071)

| Topic | Rule as read | Article |
|---|---|---|
| Minimum mass | **728 kg** without fuel, driver included (April 2017 issue); 722 kg in the October 2016 issue | 4.1 |
| Ballast | Allowed if removing it needs tools | 4.3 |
| Fuel flow | At most 100 kg/h; below 10,500 rpm the limit is 0.009 x rpm + 5.5 kg/h | 5.1.4, 5.1.5 |
| Engine | 1.6 litre V6 at 90 degrees, at most 15,000 rpm | 5.1.2, 5.1.3, 5.1.7 |
| MGU-K | At most 50,000 rpm and 200 Nm; minimum 7 kg | 5.2.3 |
| MGU-H | At most 125,000 rpm; minimum 4 kg | 5.2.4 |
| Energy store | 20-25 kg of cells | 5.4.3 |
| Per-lap energy limits | Defined in Appendix 3 (energy flow diagram), **not yet read** | 5.2.2 |
| Car width | At most 2,000 mm without tyres | 3.2.2 (April issue) |
| Overhangs | Rear no more than 710 mm behind the rear wheel centre line, front no more than 1,200 mm ahead of the front one | 3.13.1 (October issue) |
| Rear wing | Nothing behind the rear wheel centre line above 800 mm; width limits 950 mm above 450 mm height and 840 mm between 200 and 450 mm | 3.6.1, 3.6.2 |
| Front wing | Bodywork forward of 330 mm behind the front wheel centre line, more than 250 mm from the car centre line, sits between 75 and 275 mm above the reference plane | 3.3.1 |
| DRS | The incidence of the rearmost, uppermost closed section may be varied while moving, under conditions (a) to (h) | 3.6.8 |
| Fuel tank | Single rubber bladder; fuel kept within 400 mm of the longitudinal axis; **tank capacity and race fuel limit not in the part read** | 6.1 |
| Wheels and tyres | Dimensions in Article 12, **not yet read** | 12 |

Our era 1 data file already holds the dissertation's 2017 car sheet (mass, power, aero). The next pass will check each of its values against these articles and add the article reference to every constant that has one.

## Rows for era 2 and for development limits (read for doc 16, 5 Dec 2026)

**Read from secondary sources, not from the regulation text** (F1.com, Motorsport.com, Autosport, The Race, Jalopnik and others, many through a summarising tool). A second pass should read the FIA text and replace each row's source.

| Topic | Rule as read | Source | Game use |
|---|---|---|---|
| Aero testing, 2014 | Eight-week period; wind-on hours and CFD teraflops count as one unit each, cap of 30 units per period in any mix; tunnel up to 80 runs and 60 hours a week; one model | Autosport 2014 analysis | Era 1 combined cap, `dev.atr` |
| Aero testing, later era 1 | Model at 60% scale, 50 m/s, 65 runs a week (earlier search, summarised) | Earlier searches | Era 1 base of 520 units a period [D from this] |
| Aero testing, 2021 | Sliding scale by previous constructors' position: 5th is 100%, champion 90%, last 112.5%, 2.5% steps | F1.com, Brawn | Not used (era 2 starts at 2022 values) |
| Aero testing, 2022-2025 | Champion 70%, 5% a place, 7th 100%, last 115%; base 320 runs and 2,000 CFD items per eight-week period (40 runs a week); positions from the previous season until 30 June, then the standings; a new entrant gets last place's allowance | Motorsport.com, The Race, Crash.net, F1.com | Era 2 base of 320 units and the scale |
| Cost-cap breach and testing | Red Bull's 2021 breach cost 10% of its allowance (70% became 63%) | The Race | Breach cuts of 10% (minor) and 20% (material, design value) |
| PU allocation, 2022 | Three ICE, three turbochargers, three MGU-H, three MGU-K, two energy stores, two control electronics per driver; an exhaust allowance of 8 is general knowledge, not read | Jalopnik, Planet F1 | `pu.allocation` era 2 |
| PU penalties | 10 places for the first element over the limit, 5 for each further one; several at one event add up; above 15 places the driver starts from the back | F1.com, Jalopnik | `pu.penalty*` |
| PU freeze | ICE, turbo, MGU-H, exhaust, fuel and oil specifications frozen by 1 March 2022, other elements later; from 2023 to 2025 no performance upgrades, with exceptions for reliability and cost saving and minimal incidental changes | Motorsport.com, Autosport, F1.com | `pu.freeze` |
| Customer PU price | Supply to customers capped at about 15 million euros in the freeze period; power-unit bench hours restricted | Race Engine Suppliers | `pu.customerPriceCapUSD` (about $16m) |
| Works and customer equality | Identical control software, fuel and oil unless a customer prefers another supplier | Motorsport.com | Spec parity in doc 16 section 8.2 |
| Gearbox, era 2 | A pool of five appears in a recent explainer; 5 places for each extra; not firmly read for 2022 | F1.com | `pu.gearboxPool` (to verify) |

Still unread: Appendix 8 (aerodynamic testing) in the sporting regulations, the 2017 energy store and control electronics allowance (the 2017 row above says four of each; general knowledge says two), the 15-place rule in 2017, and Article 38.

## Sources

- FIA, 2017 Formula One Sporting Regulations, published 9 March 2017. https://www.fia.com/es/file/54256/download/18381
- FIA, 2017 Formula One Technical Regulations, issue of 30 April 2017. https://www.fia.com/file/56348/download/18819
- FIA, 2017 Formula One Technical Regulations, published 13 October 2016. https://www.fia.com/file/49071/download/16052
- FIA, 2018 Formula One Technical Regulations, 19 December 2017 (for the year-to-year check). https://www.fia.com/file/64927/download/20785
- Fansided, F1 qualifying explained (the 2022 removal of the compound rules in qualifying). https://fansided.com/2022/03/08/f1-qualifying-explained-formula-1
