# 21 Team identities: names, colours, histories and car shapes

Status: draft v1, 6 Dec 2026, written after the owner's request at 23:58 on 5 Dec. Design round 9. **Batch 15 was answered on 7 Dec at 02:04: yes to all ten items, with three changes (item 6 the livery path, item 7 bench identities, item 9 logos; section 11).** Nothing here is built and nothing will be until the freeze and "go" (and the slice 1b prototype in doc 19 comes first). It gives the ten set teams and the four bench identities a name, a three-colour scheme, a history and a car silhouette, and it writes the livery prompts you asked for in `assets/mockups/livery-prompts.md`.

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source this round (search excerpts, not whole pages; see section 12) |
| **[K]** | General knowledge, not from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values to test, not facts |

## 1. What the owner asked (23:58)

1. **A history for each team**, written while the identities are made.
2. **Main colours for each fictional team, three each** [owner]. The old livery package had too many colours and will be redesigned later.
3. **A prompt for each team that would make the car livery**, based on how real teams design liveries.
4. **The prompts must also carry the shape differences** between cars (wings, sidepods and so on) [owner]. The owner will feed the AI the concept car and ask it for iterations from the prompt.
5. **Logos and sponsors** (6 Dec, 01:24): "make the logos now and attach them to the prompts for each team", and the same for the sponsors [owner]. Section 7a.

## 2. What the research shows

**How real liveries are made**
- A team's livery is its brand: its colours run through team clothing, garage cladding, transporters and marketing, not only the car [S, f1technical.net feature "Livery design of an F1 car"].
- Colours often follow a title sponsor. Haas moved from red, white and grey to black and gold when it took a new title partner, and its designers had to keep every existing sponsor contract in mind [S, crash.net]. Force India dropped its first livery for all-pink in its sponsor's colours [S, Autosport]. This matches doc 15's rule that a sponsor can ask for a colour change.
- A livery has to be cohesive across both cars so it is recognised at the track and on TV [S, Autosport comment on BAR's two designs]. F1 has very few rules about liveries; one is that the two drivers' cars must be told apart by a small marker [S, Autosport].
- Williams moved from gloss to matte paint and said matte colours "pop" more and look better on camera [S, Williams F1, "How is a Formula 1 livery created?"]. Williams also designs livery sections so a partner can sit in a negative space beside them [S, same page]. We use finish as a look-only property: matte, satin or gloss.
- Strong single-colour cars with a clear contrast tend to read best on TV and for logos, according to one ranking site (a weak source) [S, rtrsports.com]. We treat this as a hint, not a rule.

**How real cars differ in shape (the 2017 rules our era 1 uses)**
- The 2017 rules widened the car and the tyres, lowered and widened the rear wing, used a delta-shaped front wing, brought back large bargeboards and angled the sidepods and rear wing backwards [S, The Week].
- Most teams kept the **thumb-tip nose**; the teams differed in whether they had an **S-duct** (an inlet under the nose that exits on top). Ferrari adopted one, Red Bull put an inlet right at the tip, and Force India, Sauber and Haas used none, with extended front-wing pillars instead [S, motorsport.com, The Pit Crew]. Force India's nose also had a unique shape with nostrils [S, Autoblog].
- **Sidepods** differed in inlet depth and **undercut**: one leading 2017 car had a very shallow inlet that allowed an extreme undercut tapering to a narrow waist, and Ferrari's sidepod leading edge was hugely undercut [S, essentiallysports.com, Autosport].
- **Bargeboards and turning vanes** were the busiest area: flow conditioners of three elements, a delta wing and a curled vane at the sidepod shoulder were among the devices [S, essentiallysports.com, Autosport].
- **Shark fin and T-wing:** most cars had a shark fin on the engine cover; Ferrari added a T-wing on its fin, Mercedes first ran none and later a T-wing on its own pillar; Williams' short engine cover made its fin look oversized [S, RaceFans, Autosport, motorsport.com, Formula1.com].

From these, the design uses what is visible from the **aerial camera**: the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates (section 6.3).

**Not checked:** how the 2018 halo changes each car's look beyond adding the halo (the concept sheet has one); whether matte paint is lighter (a reader comment said so; I treat it as unverified).

## 3. Colour method and results [D]

**Method.** Each team gets a **base colour** (the car and the timing-tower chip), a **second colour** and an **accent**, plus carbon black and white numbers that do not count. Colour distance is CIEDE2000 on CIELAB (D65). Colour-vision loss is simulated with the Machado 2009 matrices at severity 1 for protan, deutan and tritan, and the distance of a pair is the **minimum over normal vision and the three simulations**. `scripts/check-team-identities.ts` runs all of it.

| Rule | Limit [D] | Result |
|---|---|---|
| Base to base, any two of the fourteen | at least 11 | closest pair 11.7 (Ravenscar and Marisol); among the ten set teams 13.3 |
| Base to second, within a team | at least 20 | pass for all fourteen |
| Base to accent, within a team | at least 12 | pass for all fourteen |
| Second to accent, within a team | at least 12 | pass for all fourteen |
| Base to the asphalt (#4B4F55), normal vision | at least 14 | pass for all fourteen |
| Base to the approximate colours of real teams | warn below 9 | five warnings on four teams (below) |

Closest base pairs:

| Pair | Distance |
|---|---|
| Ravenscar and Marisol | 11.7 |
| Halvane and Aldermoor | 12.1 |
| Dunmere and Marisol | 12.6 |
| Vessanti and Tolland | 12.6 |
| Lyra and Auvel | 12.6 |
| Penhallow and Brightwater | 13.3 |

**Tower chip.** The chip is the base colour. When the base is dark (lightness below 35: Vessanti, Halvane and Tolland) the second colour is added as a left edge so a dark chip still reads on a dark tower [D].

**Real-colour warnings, stated plainly.** The real-team list is general knowledge with approximate values [K]. Five bases sit close to a real colour and are accepted for now:

| Team | Close to | Distance |
|---|---|---|
| Pallas (white) | Williams white | 0.6, almost identical |
| Tessaro (yellow) | Jordan yellow, Lotus gold | 5.3 and 5.6 |
| Penhallow (azure) | Alpine blue | 7.3 |
| Wren (teal) | Aston Martin green | 8.1 |

Pallas is the one to change first if a lawyer or a fan says it reads as a real team. I tried a lilac base for Pallas and it collides with Penhallow's azure under tritan simulation (distance 0.1), and a warm off-white falls under the base-to-base limit against Lyra (10.3), so I left white. **This is a design check, not a trademark check.** I am not a lawyer: a colour on its own, a name and a recognisable combination of colour, name and shape are treated differently in trademark law, so the lawyer's read before release (doc 07, slice 9) closes it.

## 4. The fourteen identities

| # | Team | Archetype | Home | Base | Second | Accent | Finish |
|---|---|---|---|---|---|---|---|
| T1 | **Lyra Motorsport** (LYR) | Dominant works team | Asterra, Brennock | #C9BFA9 | #2B2F36 | #2A6BFF | matte |
| T2 | **Vessanti Corse** (VES) | Heritage giant under pressure | Bellarion, Castelvano | #7C1A33 | #E8D9B0 | #D4A63A | gloss |
| T3 | **Halvane Racing** (HAL) | Rich private challenger | Norvale, Vennholm | #3B1E8C | #FF3D81 | #12E0D0 | matte |
| T4 | **Wren Racing** (WRN) | Lean overachiever | Skeld, Kettlewick | #0B7C79 | #F4F1E8 | #FF6B6B | satin |
| T5 | **Penhallow Racing** (PEN) | Heritage independent | Tavora, Carnwick | #2F8FE5 | #F3F5F8 | #0A2A66 | gloss |
| T6 | **Tessaro Works** (TES) | Returning works team | Caldria, Portovere | #FFC800 | #1D2B53 | #AEB8C7 | satin |
| T7 | **Ravenscar Racing** (RAV) | Sleeping giant | Eldwyn, Hollinfirth | #FF5F1F | #0F4C5C | #FFE9C7 | gloss |
| T8 | **Pallas Racing** (PAL) | Junior sister team | Rovinia, Valtorno | #F3F5F8 | #8E74E6 | #3B1E8C | matte |
| T9 | **Brightwater Racing** (BWR) | Newcomer with outsourced parts | Pelagos, Saltmere | #43C6F0 | #0D2B45 | #FF9F1C | satin |
| T10 | **Dunmere Racing** (DUN) | Struggling independent | Nivara, Ostrel | #8A5A2B | #E8DCC8 | #1E88C8 | gloss |

**Bench (four):** each takes over a bought-out team's entry and rebrands it (doc 13 section 3.1).

| # | Identity | Idea | Home | Base | Second | Accent | Finish |
|---|---|---|---|---|---|---|---|
| B1 | **Aldermoor Racing** (ALD) | Investor rescue consortium | Meridia, Copperfield | #7A3DB8 | #E9E2F2 | #FFB84D | satin |
| B2 | **Auvel Automotive** (AUV) | Road-car manufacturer entering the sport | Aurelia, Marenco | #BEF5A3 | #14342B | #3A6BFF | matte |
| B3 | **Marisol Racing** (MAR) | Lifestyle-brand buyer | Caldris, Port Marisol | #C20061 | #FFE4D1 | #2457C5 | gloss |
| B4 | **Tolland Grand Prix** (TOL) | Heritage name returning | Ilyon, Tolland Heath | #451736 | #D9A441 | #E8E1D3 | gloss |

Names are working names. They were checked only by light web searches for an exact motorsport team of the same name, plus a hard-coded list of real team names in the script. **That is not legal clearance** (section 9). Players can rename any team in the Customise screen (doc 18 section 8.8).

## 5. Team sheets

Histories are invented. Years are stored in the data as seasons before season 1, so the displayed year can change; the years below assume season 1 is 2017, a placeholder that follows the era 1 baseline. Named people (owners, staff, drivers) are not written here: the cast generator makes them, with its blocklist, in doc 13 section 3.5.

### 5.1 T1 Lyra Motorsport (LYR): Dominant works team

- **Home:** Asterra, Brennock. **Founded:** 62 seasons before the start (year 1955 if season 1 is 2017 [placeholder]).
- **Owner:** Corporate parent (Lyra Motor Group, road cars). **Power unit:** Own, maker A. **Last season:** 1.
- **Colours:** base #C9BFA9, second #2B2F36, accent #2A6BFF. **Finish:** matte. **Layout:** Stone on nose top, engine cover and upper sidepods; graphite on lower sidepods, floor edge and wing endplates; one thin blue line along the sidepod shoulder and the wing edges.

Lyra Motor Group raced once as a works team in the first decade of the championship, then left when the group cut its racing budget. It came back as a works team eight seasons before the start by buying a title-winning independent, kept most of its engineers and put the group's engine plant behind it. Three constructors' titles in a row followed. The culture is quiet and exact: it rarely celebrates and never explains itself.

**Milestones:** 1955: First works entry. 1959: The group withdraws to save money. 2009: Returns by buying a title-winning independent. 2014: First constructors' title of the modern run.

**Car shape (era 1):**
- Stance: Long wheelbase, high rake, very low and smooth from nose to tail.
- Nose: Slender tapered nose, no thumb bump, with a visible S-duct slot under the tip.
- Front wing: Five elements with tall, curved endplates and a stack of small downwash slits.
- Sidepods: Shallow wide inlets, extreme undercut and a very tight waist behind them.
- Bargeboards: Tall three-piece flow conditioners, each vane curved at the top.
- Engine cover: Very long and smooth; small low fin and a separate T-wing on its own pillar.
- Rear wing: Low and raked, three elements, rounded endplates.
- Details: Narrow tail, pushrod front suspension fairings, no louvres on the flanks.
- Era 2 sidepod idea: Zero-pod style: tiny inlets, a slim waist and a long smooth flank.

### 5.2 T2 Vessanti Corse (VES): Heritage giant under pressure

- **Home:** Bellarion, Castelvano. **Founded:** 69 seasons before the start (year 1948 if season 1 is 2017 [placeholder]).
- **Owner:** Corporate parent (Vessanti Group, road cars and the national team of its country). **Power unit:** Own, maker B. **Last season:** 2.
- **Colours:** base #7C1A33, second #E8D9B0, accent #D4A63A. **Finish:** gloss. **Layout:** Claret on nose, engine cover and sidepods; one cream stripe at a slant across each sidepod; gold pinstripe outlines and number roundels.

Vessanti has raced in every season since the first. It won sixteen constructors' titles, the last nine seasons before the start, and has finished second more often than any other team since. Fans and press expect a title every year, and the owner's patience is shaped by that. The heritage payment is real money, and so is the pressure that comes with it.

**Milestones:** 1948: Founded by a racing-car builder; enters the first season. 1973: A decade of dominance begins. 2008: Last constructors' title. 2016: Second in the constructors' table.

**Car shape (era 1):**
- Stance: Broad and muscular, mid rake, a slightly short wheelbase.
- Nose: Thumb-tip nose with a large inlet at the tip.
- Front wing: Scalloped outer elements and a wide footplate.
- Sidepods: Tall rectangular inlets with a moderate undercut and a curled shoulder vane.
- Bargeboards: Dense cluster with a large delta winglet.
- Engine cover: Big shark fin and a hooped T-wing.
- Rear wing: Wide, scalloped endplates and a small monkey-seat winglet below.
- Details: Cooling outlet slots behind the rear wheels.
- Era 2 sidepod idea: In-wash ramp: a flat sidepod top with a wide scooped channel.

### 5.3 T3 Halvane Racing (HAL): Rich private challenger

- **Home:** Norvale, Vennholm. **Founded:** 13 seasons before the start (year 2004 if season 1 is 2017 [placeholder]).
- **Owner:** Billionaire (energy-drink and media group). **Power unit:** Customer, maker C. **Last season:** 3.
- **Colours:** base #3B1E8C, second #FF3D81, accent #12E0D0. **Finish:** matte. **Layout:** Violet body; hot-pink angular wedges on the sidepod front and the rear-wing lower plate; one thin aqua line on the wing edges.

The owner bought a failing team thirteen seasons before the start and turned it into a marketing machine. Four constructors' titles in a row came soon after, and the team has been second or third since, held back by a power-unit partner that is not always happy to help. It also owns Pallas, the junior team. The owner can be generous and moody within the same month.

**Milestones:** 2004: Buys the failing team and rebrands it. 2005: Buys a small team that later becomes Pallas. 2010: First of four consecutive constructors' titles. 2013: Fourth title; the run ends.

**Car shape (era 1):**
- Stance: Pointy and aggressive, high rake, sharp edges.
- Nose: Hollow-tip nose with a nostril slot and two pylons.
- Front wing: Arrow-shaped cut-outs in the endplates and a very high-downforce flap stack.
- Sidepods: Narrow, steep, with a pronounced S-curve and twin cooling gills on the flank.
- Bargeboards: Tall vertical fins with a notch near the floor.
- Engine cover: Short engine cover with a tall flat-topped shark fin; no T-wing.
- Rear wing: Twin-pillar mount with a deep central cut-out.
- Details: Pullrod rear suspension fairings visible over the gearbox.
- Era 2 sidepod idea: Downwash: a steep sidepod ramp feeding a deep undercut.

### 5.4 T4 Wren Racing (WRN): Lean overachiever

- **Home:** Skeld, Kettlewick. **Founded:** 26 seasons before the start (year 1991 if season 1 is 2017 [placeholder]).
- **Owner:** Owner-manager (an engineer who bought a bankrupt team). **Power unit:** Customer, maker A. **Last season:** 4.
- **Colours:** base #0B7C79, second #F4F1E8, accent #FF6B6B. **Finish:** satin. **Layout:** Teal body; a swoosh-shaped off-white block across the sidepod; coral on the nose tip and the front-wing flap edges.

A bankrupt team was rescued twenty-six seasons ago by the engineer who still owns it. It has been saved by a loan, a customer deal or a sale more than once. It runs the smallest budget in the top half, sells its best drivers on and still beats teams with three times the money. The owner's biggest fear is being poached, not being beaten.

**Milestones:** 1991: Rescued from bankruptcy by its owner. 2003: A power-unit supply deal saves the team a second time. 2011: First podium. 2016: Fourth in the constructors' table on the second-lowest budget.

**Car shape (era 1):**
- Stance: Compact and tidy, short wheelbase, mild rake.
- Nose: Short thumb nose with extended front-wing pillars that channel air under the nose.
- Front wing: Four elements, plain rounded endplates.
- Sidepods: Small round inlets, mild undercut, flat flanks.
- Bargeboards: Modest, two-piece.
- Engine cover: Low airbox; small plain shark fin, no T-wing.
- Rear wing: Plain straight endplates, two pillars.
- Details: No S-duct; a visible bump behind the front axle.
- Era 2 sidepod idea: A simple flat-top sidepod with a small undercut.

### 5.5 T5 Penhallow Racing (PEN): Heritage independent

- **Home:** Tavora, Carnwick. **Founded:** 40 seasons before the start (year 1977 if season 1 is 2017 [placeholder]).
- **Owner:** Owner-manager (the founding family). **Power unit:** Customer, maker A. **Last season:** 5.
- **Colours:** base #2F8FE5, second #F3F5F8, accent #0A2A66. **Finish:** gloss. **Layout:** Azure upper body; white lower body and the fin; navy bands on the rear wing, the bargeboards and one low sidepod stripe.

A racing driver turned constructor founded the team forty seasons before the start. It won nine constructors' titles in two golden decades, slid into the midfield, and is still owned by the founding family, which refuses to sell. The heritage payment is small. Staff stay for decades, and the factory is older than the cars.

**Milestones:** 1977: Founded by a racing driver turned constructor. 1987: First constructors' title; nine follow in twenty seasons. 2000: Last title. 2015: Back to the top five after a long slide.

**Car shape (era 1):**
- Stance: Classic and upright, short engine cover, long tail.
- Nose: Thumb nose, rounded.
- Front wing: Straight endplates and a flat footplate, five elements.
- Sidepods: Tall inlets and a gentle undercut.
- Bargeboards: Simple vertical vanes.
- Engine cover: Short cover with an oversized shark fin running far back; no T-wing.
- Rear wing: Straight endplates and a plain mount.
- Details: Mirrors on tall stalks above the bargeboards.
- Era 2 sidepod idea: A conventional wide inlet with a gentle downwash.

### 5.6 T6 Tessaro Works (TES): Returning works team

- **Home:** Caldria, Portovere. **Founded:** 30 seasons before the start (year 1987 if season 1 is 2017 [placeholder]).
- **Owner:** Corporate parent (Tessaro Automobili). **Power unit:** Own, maker C. **Last season:** 6.
- **Colours:** base #FFC800, second #1D2B53, accent #AEB8C7. **Finish:** satin. **Layout:** Yellow upper body; midnight blue lower body and rear wing; one thin silver line along the shoulder.

Tessaro ran a works team, won two titles with it and withdrew fifteen seasons before the start, saying the sport had stopped being about cars. It came back seven seasons before the start by buying a midfield team, and its board has a plan with dates in it. The factory is large, the budget is high and the board reads the plan every quarter.

**Milestones:** 1987: First works entry. 1995: Two constructors' titles in three seasons. 2002: Withdraws. 2010: Returns by buying a midfield team.

**Car shape (era 1):**
- Stance: Sculpted, mid rake, wide track.
- Nose: Slim nose with a bridge-like lower keel and a delta vane under the chassis.
- Front wing: Four elements, outer flap raised, footplate with a ridge.
- Sidepods: Split inlet: a main mouth and a small upper intake.
- Bargeboards: Large delta winglet and a row of small vanes.
- Engine cover: Twin-inlet airbox with a visible roll hoop; medium fin.
- Rear wing: Beam wing with gill-like cuts; rounded endplates.
- Details: Wheel-arch winglets above the front tyres.
- Era 2 sidepod idea: A split intake with a bulging upper channel.

### 5.7 T7 Ravenscar Racing (RAV): Sleeping giant

- **Home:** Eldwyn, Hollinfirth. **Founded:** 55 seasons before the start (year 1962 if season 1 is 2017 [placeholder]).
- **Owner:** Investor consortium (bought out the founders' group). **Power unit:** Customer, maker D (weakest unit). **Last season:** 9.
- **Colours:** base #FF5F1F, second #0F4C5C, accent #FFE9C7. **Finish:** gloss. **Layout:** Orange upper body; petrol blue lower body, split by one long sweeping curve behind the cockpit; one cream pinstripe along the curve.

Founded by an engineer-driver, Ravenscar dominated two decades and won eleven constructors' titles. The founders' group sold to an investor consortium, and results fell away. Its budget is among the largest and it finished ninth last season, saddled with the weakest power unit. The factory still has the trophies in the lobby and a lot of people who remember how it used to be.

**Milestones:** 1962: Founded by an engineer-driver. 1982: Eleven constructors' titles in twenty seasons. 2008: Last constructors' title. 2014: Founders' group sells to the investor consortium.

**Car shape (era 1):**
- Stance: Wide and flat, very narrow tail, tall coke-bottle.
- Nose: Short, blunt nose with a tiny tip.
- Front wing: Plain, bold shape with large endplates and few slits.
- Sidepods: Small round inlets high on the flank, like periscopes, with a deep undercut.
- Bargeboards: Two tall plain vanes.
- Engine cover: Very short, tapered like a dorsal ridge; shark fin with a Gurney-style trim.
- Rear wing: Large central pylon and a split beam wing.
- Details: No visible S-duct; air exits behind the front wheels.
- Era 2 sidepod idea: A narrow waist and a big undercut, pulled in tight at the rear.

### 5.8 T8 Pallas Racing (PAL): Junior sister team

- **Home:** Rovinia, Valtorno. **Founded:** 12 seasons before the start (year 2005 if season 1 is 2017 [placeholder]).
- **Owner:** Same owner as Halvane. **Power unit:** Customer, maker C. **Last season:** 7.
- **Colours:** base #F3F5F8, second #8E74E6, accent #3B1E8C. **Finish:** matte. **Layout:** White body; a light-violet diagonal wedge on the sidepods and nose tip; dark violet on the wing endplates, a family link to Halvane.

Pallas is the junior side of Halvane's owner. The owner bought a small team twelve seasons before the start so that its young drivers would have a race seat. It shares tools and some staff with Halvane, runs on a smaller budget and a year-old design, and is known for promoting and dropping drivers quickly. Its best seasons come when a young driver arrives early.

**Milestones:** 2005: Bought by the Halvane owner as a junior side. 2009: First driver promoted to the senior team. 2013: Wins its first race in the wet. 2016: Seventh in the constructors' table.

**Car shape (era 1):**
- Stance: Borrowed and busy: a year-old, cheaper copy of a bigger team's concept, mid rake.
- Nose: Curved finger nose with a pylon pair.
- Front wing: Four elements, endplates with a single slot.
- Sidepods: Narrow S-curve, with louvres cut into the flank.
- Bargeboards: Extra small winglets stacked above the main vanes.
- Engine cover: Curved shark fin with a rounded top and no T-wing.
- Rear wing: Endplates with one slot; single central pillar.
- Details: A visible seam where last year's floor meets this year's body.
- Era 2 sidepod idea: A year-old copy of the senior team's sidepod concept.

### 5.9 T9 Brightwater Racing (BWR): Newcomer with outsourced parts

- **Home:** Pelagos, Saltmere. **Founded:** 4 seasons before the start (year 2013 if season 1 is 2017 [placeholder]).
- **Owner:** Owner-manager (a precision-machining company). **Power unit:** Customer, maker B. **Last season:** 8.
- **Colours:** base #43C6F0, second #0D2B45, accent #FF9F1C. **Finish:** satin. **Layout:** Cyan from nose to tail; navy lower body and rear wing; amber on the front-wing tips and the number panel.

The owner's machine-tool company built a team three seasons before the start, buying as many parts as the rules allow from an engine maker's team and a chassis partner. The staff is small and young, the budget is low and the factory is a hangar. It is the only team that is proud of how little it makes itself.

**Milestones:** 2013: Entry accepted; the first car is built by a partner. 2014: Debut season, points on the opening race. 2015: Moves into its own factory. 2016: Eighth in the constructors' table.

**Car shape (era 1):**
- Stance: Clean and conservative, mid rake.
- Nose: Standard thumb nose.
- Front wing: Four elements, flat plain endplates.
- Sidepods: Plain with a small inlet; narrow cooling outlets that look bought in.
- Bargeboards: Standard two-piece set.
- Engine cover: Plain shark fin, no T-wing.
- Rear wing: Plain endplates and a simple mount.
- Details: Parts that clearly came from a partner: a slightly different fairing style at the front.
- Era 2 sidepod idea: A partner-supplied sidepod concept with few changes.

### 5.10 T10 Dunmere Racing (DUN): Struggling independent

- **Home:** Nivara, Ostrel. **Founded:** 33 seasons before the start (year 1984 if season 1 is 2017 [placeholder]).
- **Owner:** Investor consortium. **Power unit:** Customer, maker B. **Last season:** 10.
- **Colours:** base #8A5A2B, second #E8DCC8, accent #1E88C8. **Finish:** gloss. **Layout:** Brown upper body; sand lower body and rear wing; one thin double azure stripe, an old-fashioned touch.

A sports-car racer built the team thirty-three seasons before the start. It has been sold twice, and the current investor consortium bought it as a recovery project. It has been in the bottom three for six seasons. Its staff are loyal and its budget is the narrowest on the grid. A good year here means keeping the team alive.

**Milestones:** 1984: Founded by a sports-car racer. 1997: Best season, fifth in the constructors' table. 2008: Sold to a first investor group. 2012: Sold again to the current consortium.

**Car shape (era 1):**
- Stance: Old-fashioned and narrow, low rake.
- Nose: High, narrow nose.
- Front wing: Three elements, minimal slits, small endplates.
- Sidepods: Short with large visible cooling louvres on top; flat flanks.
- Bargeboards: A single simple vane.
- Engine cover: Small shark fin; no T-wing.
- Rear wing: Plain straight endplates; one central pillar.
- Details: Long, flat, empty panels that suit sponsor decals.
- Era 2 sidepod idea: A conservative copy of a larger team's sidepod.

### The bench

### 5.11 B1 Aldermoor Racing (ALD): Investor rescue consortium

- **Home:** Meridia, Copperfield. **Founded:** at the buy-out (no history before it).
- **Owner:** Investor consortium (the kind that buys a failing team, as in the Force India rescue). **Power unit:** Chosen at buy-out.
- **Colours:** base #7A3DB8, second #E9E2F2, accent #FFB84D. **Finish:** satin. **Layout:** Purple body; pale lilac lower body; amber on the front-wing tips and number roundels.

An investor group that buys a team near the end of its money, pays the creditors and renames it. It keeps the staff, trims the budget and expects a return within three seasons.

**Car shape:** inherits the shape of the car of the team it takes over, and changes the paint and the name. **It also keeps the staff and the team's facilities** [owner, 7 Dec]: a bench identity is a rebrand and not a clean sweep, so the new owner's plan plays out through the existing people. The new owner **may** replace the senior roles from the technical director up to the board (my reading of "maybe the TD up to the board"; doc 13 section 7.2).

### 5.12 B2 Auvel Automotive (AUV): Road-car manufacturer entering the sport

- **Home:** Aurelia, Marenco. **Founded:** at the buy-out (no history before it).
- **Owner:** Corporate parent (a road-car maker new to racing). **Power unit:** Chosen at buy-out.
- **Colours:** base #BEF5A3, second #14342B, accent #3A6BFF. **Finish:** matte. **Layout:** Pale lime body; deep pine green lower body; electric blue on the sidepod shoulder and the rear-wing endplates.

A road-car company that wants the sport's attention for a new model line and will pay for it, for a while. It buys a team to learn, not to sell tickets.

**Car shape:** inherits the shape of the car of the team it takes over, and changes the paint and the name. **It also keeps the staff (perhaps the technical director, up to the board) and the team's facilities** [owner, 7 Dec]: a bench identity is a rebrand and not a clean sweep, so the new owner's plan plays out through the existing people (doc 13 section 3.1).

### 5.13 B3 Marisol Racing (MAR): Lifestyle-brand buyer

- **Home:** Caldris, Port Marisol. **Founded:** at the buy-out (no history before it).
- **Owner:** Corporate parent (a lifestyle and fashion brand). **Power unit:** Chosen at buy-out.
- **Colours:** base #C20061, second #FFE4D1, accent #2457C5. **Finish:** gloss. **Layout:** Raspberry body; peach lower body and wing endplates; deep blue on the number panel and the nose tip.

A brand that sells clothes and sunglasses buys a team for the pictures. Its owners want the car on posters and the drivers at parties; the race results come second until they do not.

**Car shape:** inherits the shape of the car of the team it takes over, and changes the paint and the name. **It also keeps the staff (perhaps the technical director, up to the board) and the team's facilities** [owner, 7 Dec]: a bench identity is a rebrand and not a clean sweep, so the new owner's plan plays out through the existing people (doc 13 section 3.1).

### 5.14 B4 Tolland Grand Prix (TOL): Heritage name returning

- **Home:** Ilyon, Tolland Heath. **Founded:** 48 seasons before the start (year 1969 if season 1 is 2017 [placeholder]).
- **Owner:** Owner-manager (a revival group led by the founder's heirs). **Power unit:** Chosen at buy-out.
- **Colours:** base #451736, second #D9A441, accent #E8E1D3. **Finish:** gloss. **Layout:** Aubergine body; gold nose and sidepod band; ivory number roundels and a thin ivory line on the wing endplates.

A famous name from the previous generation that folded thirty-one seasons ago. A revival group owns the name and the colours and wants to bring it back on the grid, quietly if possible and loudly if the fans ask for it.

**Milestones:** 1969: Founded by a racing-car designer. 1980: Three constructors' titles in six seasons. 1986: Folds after losing its main sponsor.

**Car shape:** inherits the shape of the car of the team it takes over, and changes the paint and the name. **It also keeps the staff (perhaps the technical director, up to the board) and the team's facilities** [owner, 7 Dec]: a bench identity is a rebrand and not a clean sweep, so the new owner's plan plays out through the existing people (doc 13 section 3.1).

## 6. How the identities reach the game [D]

### 6.1 Data
`data/world/drafts/team-identities.json` holds the fourteen records: name, short name, three-letter code, home, owner and power-unit facts, three colours, finish, layout text, history, milestones and the car-shape entries. It becomes shipped world data when the cast is frozen (doc 13 section 3.5) and is covered by the same content hash. `scripts/check-team-identities.ts` runs in `scripts/check.sh` now, so a bad edit to the draft fails the checks.

### 6.2 Colours in the interface
- The **timing tower and every table** use the base colour as the chip, with the dark-base edge rule above. The interface never relies on colour alone (doc 18 section 6): the three-letter code is always shown.
- The **second colour and accent** are used for the team page, the campus (doc 20 section 5: signage, workwear, banners) and the car.
- A sponsor's colour request (doc 15 section 5) changes the second colour or the accent, not the base, so the tower stays stable.

### 6.3 The car shape: a parts kit
The 3D car (doc 03) is a low-poly body made of swappable parts. Each identity picks one variant per part. From the aerial camera the parts that carry the identity are:

| Part | Variants (starting set) [D] |
|---|---|
| Nose | slender tapered, thumb, hollow tip with slot, short blunt, curved finger, high narrow |
| Front wing | element count (three to five), endplate shape (curved, scalloped, arrow cut-out, straight, small), pillar style |
| Sidepods | inlet (shallow wide, tall rectangular, small round, split, periscope), undercut depth, waist width, louvres |
| Bargeboards | one vane, two-piece, three-piece conditioner, delta winglet |
| Engine cover | length, fin size (none, small, large, oversized), T-wing (none, hooped, on its own pillar) |
| Rear wing | element count, endplate shape (rounded, scalloped, straight, slotted), pillar (central, twin), beam wing split |
| Details | floor edge slits, cooling gills, mirror stalks, wheel-arch winglets |

Era 2 replaces the sidepod, floor and wing parts with the era 2 kit; each team's `era2Concept` says which sidepod idea it follows (zero-pod, in-wash ramp, downwash, split intake and so on). Bench identities keep the shape of the entry they take over.

### 6.4 Liveries as recipes
A livery in the game is **a layout id, three colours and a finish**. The ten set teams use ten layouts, each a small generator: a main body fill, a lower-body fill, one or two stripe or wedge shapes, a number roundel, and keep-out areas for the 23 decal spots (doc 15). **Updated 7 Dec [owner]:** the owner's uploaded liveries are the **liveries for that season**; players then change the livery in Customise, with presets, an extensive layer editor and import onto the 3D car. The full design is `25-livery-system-design.md`; a livery there is a recipe (this section's triple plus zone paint and layers) baked to one atlas, and the owner's art is one source of that atlas.

## 7. The livery prompts

`assets/mockups/livery-prompts.md` has fourteen entries (ten set teams, four bench), a common brief, and a list of tweak prompts for iterations. Each prompt tells the image AI to keep the concept car sheet's layout, gives the three colours by name and hex, says where the colour blocks fall, gives the finish and the number style, lists the shape differences for that team, places the team logo, and lists the sponsors by spot from the sheet. The only text on the car is the team logo and those sponsors; no real names, flags or barcodes (the rule in `assets/mockups/README.md`).

Since 6 Dec each team's entry is **one prompt** that also adds the team logo and the sponsors, with four files to attach: the concept sheet and the team's logo, emblem and sponsor sheet (section 7a).

What comes back is **reference only**, like the earlier art. It is not shipped, and an AI image may not be protected by copyright, so it cannot be our final livery art. The final art is code recipes or your redesign.

## 7a. Logos and sponsors for the kits (6 Dec, 01:24) [owner] [D]

You asked for the logos and the sponsors to be made and attached to each team's prompt. They are made: **14 team logos and 227 invented sponsors**, with files to attach, folded into **one prompt per team** (`assets/livery-kits/`, `assets/mockups/livery-prompts.md`). They are drafts for the image AI to copy; the game keeps the recipes, not these pictures.

### 7a.1 The team logos

Each logo is a **badge** filled with the team's base colour, an **emblem** in its second and accent colours, and a **wordmark** in the darkest of its three colours. Text is turned into outlines from open-licence fonts, so the files need no font. The colour rules of section 3 already keep the second and accent colours away from the base, so the emblem reads on the badge. On a car painted in the base colour the badge blends in and only the emblem shows, which is how real nose emblems behave.

| Team | The badge | The wordmark |
|---|---|---|
| Lyra Motorsport (LYR) | a round sand-coloured badge holding a charcoal lyre (a U-shaped harp with three thin vertical blue strings) and a small blue four-point star above it | the word LYRA in wide-spaced geometric capitals, charcoal, with MOTORSPORT beneath it in small spaced capitals |
| Vessanti Corse (VES) | a heater-shaped claret shield with a gold band across the top (three small claret dots on it) and a large cream letter V | the word VESSANTI in classical serif capitals, claret, with CORSE beneath it in small spaced capitals |
| Halvane Racing (HAL) | a deep-violet hexagon (point up) holding a pink letter H made of two vertical bars joined by a turquoise diagonal bar | the word HALVANE in heavy wide sans-serif capitals, deep violet, with RACING beneath it in small spaced capitals |
| Wren Racing (WRN) | a teal arch-shaped badge holding a cream perched wren (round body, cocked tail, short beak) with a coral wing line, coral legs and a coral perch | the word wren in heavy rounded lowercase letters, teal, with racing beneath it in light spaced lowercase |
| Penhallow Racing (PEN) | an azure round badge with a white ring, a white lighthouse with navy bands and two pale light beams, and navy waves along the bottom | the word PENHALLOW in navy slab-serif capitals, with RACING beneath it in small spaced capitals |
| Tessaro Works (TES) | a rounded yellow square holding a slanted navy letter T with a thin silver bar under its top bar | the word TESSARO in heavy italic capitals, navy, with WORKS beneath it in small spaced capitals |
| Ravenscar Racing (RAV) | an orange pointed shield holding a petrol-blue raven head in profile, made of flat angular facets, with a hooked beak and a small cream eye | the word RAVENSCAR in tall condensed bold capitals, petrol blue, with RACING beneath it in small spaced condensed capitals |
| Pallas Racing (PAL) | a white round badge with a deep-violet outline, holding a violet owl face: two big lilac eyes with violet rings, an angled brow bar, two ear tufts, a small beak and two chevrons on the chest | the word PALLAS in light, wide-spaced capitals, deep violet, with RACING beneath it in small spaced capitals |
| Brightwater Racing (BWR) | a cyan round badge with an amber sun and rays rising over two midnight-blue waves | the word brightwater in medium-weight lowercase letters, midnight blue, with racing beneath it in light spaced lowercase |
| Dunmere Racing (DUN) | a bronze egg-shaped oval holding three bone-coloured hills above an azure lake with two reflection lines | the word DUNMERE in bold serif capitals, bronze, with RACING beneath it in small spaced capitals |
| Aldermoor Racing (ALD) | a purple octagon holding a pale-lilac alder leaf with an apricot midrib and apricot veins | the word ALDERMOOR in bold serif capitals, purple, with RACING beneath it in small spaced capitals |
| Auvel Automotive (AUV) | a pale-green round badge with a bottle-green ring, a bottle-green letter A and a blue crossbar | the word AUVEL in semi-bold wide-spaced capitals, bottle green, with AUTOMOTIVE beneath it in small light spaced capitals |
| Marisol Racing (MAR) | a magenta round badge with a blush half-sun and rays over cobalt-blue waves | the word marisol in bold lowercase letters, cobalt blue, with racing beneath it in bold lowercase |
| Tolland Grand Prix (TOL) | a plum-coloured shield with a gold laurel wreath around an off-white serif letter T | the word TOLLAND in serif capitals, plum, with GRAND PRIX beneath it in small spaced capitals |

### 7a.2 The sponsors

- **227 invented sponsors** in 22 categories and 40 segments (telecoms, banks, airlines, energy, sportswear and so on). Names are hand-written stems plus a plain suffix, checked against a list of about 400 real brand and team words and against near-misses of them. **That is a filter, not legal clearance** (section 9).
- **No tobacco, betting or alcohol sponsors** [owner, doc 15]. The check rejects those words.
- **Every sponsor logo is drawn in one colour** (white or near-black, whichever contrasts more with the car's base colour; the worst case is 5.0 to 1). You said the old livery package had too many colours, and one colour per logo keeps the car to its three. One-colour partner logos on a car is my general understanding of practice, not a source read [K].
- **23 named spots on each car** (doc 15 section 5.2): 3 large, 7 medium and 13 small. Every team gets 3 large and 7 medium. The number of small spots filled follows the team's reach: `round(13 x clamp(reach / 0.5, 0.15, 1))` [D]. Bench identities fill none, so they keep 10 sponsors each.
- **One sponsor per segment per car**, and no sponsor appears on two cars. The bench identity Marisol (lifestyle brand) takes no sportswear, outdoor-gear or fashion sponsors, because it sells those itself.
- **Team-brand spots sit outside the 23** [D]: the emblem on both sides of the nose cone and on the front-wing centre section, and the full logo on the cockpit side panels under the mirror.

| Size | Spots (the order used in the prompts) |
|---|---|
| Large (3) | left sidepod, right sidepod, engine cover |
| Medium (7) | nose top, front-wing endplate left, front-wing endplate right, rear-wing endplate left, rear-wing endplate right, rear-wing top, airbox |
| Small (13, by camera visibility) | halo, shark fin left, shark fin right, rear-wing beam, sidepod front left, sidepod front right, front-wing flap left, front-wing flap right, mirror left, mirror right, rear impact structure, floor edge left, floor edge right |

| Team | Reach [D] | Sponsors on the car | Small spots filled | Small spots left plain |
|---|---|---|---|---|
| Lyra Motorsport (LYR) | 1.00 | 23 | 13 | 0 |
| Vessanti Corse (VES) | 1.36 | 23 | 13 | 0 |
| Halvane Racing (HAL) | 0.48 | 22 | 12 | 1 |
| Wren Racing (WRN) | 0.28 | 17 | 7 | 6 |
| Penhallow Racing (PEN) | 0.48 | 22 | 12 | 1 |
| Tessaro Works (TES) | 0.24 | 16 | 6 | 7 |
| Ravenscar Racing (RAV) | 0.72 | 23 | 13 | 0 |
| Pallas Racing (PAL) | 0.12 | 13 | 3 | 10 |
| Brightwater Racing (BWR) | 0.08 | 12 | 2 | 11 |
| Dunmere Racing (DUN) | 0.24 | 16 | 6 | 7 |
| Aldermoor Racing (ALD) | bench | 10 | 0 | 13 |
| Auvel Automotive (AUV) | bench | 10 | 0 | 13 |
| Marisol Racing (MAR) | bench | 10 | 0 | 13 |
| Tolland Grand Prix (TOL) | bench | 10 | 0 | 13 |

### 7a.3 How to use the kit

Each team has **one prompt** (6 Dec, 02:22: "combined the 3 livery prompts into one"). Attach the concept car sheet and the team's `logo.png`, `emblem.png` and `sponsors.png` (in `assets/livery-kits/<TLA>/`), paste the prompt from `assets/mockups/livery-prompts.md` (or `prompt.txt` in the folder) and check the result against the sheet. The numbers on `sponsors.png` are for you and for the prompt; the prompt tells the AI not to draw them.

One prompt asks the AI to do three jobs at once, so it is more likely to drop a logo or drift on colour. If that happens, the same job is saved split into three in each folder: `1-livery.txt`, then `2-logo.txt` with the image it made, then `3-sponsors.txt` (large and medium spots first and the small spots in a second pass if needed).

### 7a.4 Honest limits

- Image AIs often redraw or misspell logo text. A sheet to copy from and one tweak at a time make that less likely; they do not remove it. One prompt with up to 23 sponsors is the hardest case for the AI, which is why the split version is kept as a fallback.
- The 13 small spots are tiny from the aerial camera, so a second pass or leaving them to the decal board is fine.
- The logos are first-draft geometry. A designer's logos replace them as a skin; the recipes stay.
- The 227 sponsors are a hand-written draft pool. The real pool of about 400 comes from the world generator (doc 15). The names and logos still need a lawyer's read before release.
- The fonts are SIL Open Font Licence. Keep each licence file with the font if anything ships.

## 8. Tests (design) [D]
1. **Data:** the check script passes (names, codes, countries, colour distances, history lengths, car-shape entries).
2. **Colours:** every pair of bases is above the limit under all four vision types; every chip is legible at 16 pixels on the tower background.
3. **Layouts:** each layout draws on all five car views and leaves the 23 decal spots clear.
4. **Kit:** each identity's parts exist for era 1 and era 2, and no two teams share the same nose, front wing and sidepod combination.
5. **Bench:** a bench identity applied to a bought-out entry keeps that car's shape, **its staff and its facilities**; only the paint and the name change.
6. **Rename:** a renamed team keeps its colours, history and shape unless the player changes them.
7. **Sponsor roster:** `scripts/check-sponsors.ts` runs in `scripts/check.sh`: unique names, valid categories and countries, no banned word (tobacco, betting, alcohol), no name close to the real-brand list, 3 large and 7 medium deals per car, small deals by the reach rule, one sponsor per segment per car, one-colour logos at least 4.5 to 1 against the car's base colour, and the kit files present.
8. **Logos at size:** every team logo and emblem stays legible at 64 pixels on a light and a dark ground (a look test, by eye, before the freeze).

## 9. Risks

| Risk | Why it matters | What we do |
|---|---|---|
| A name matches a real team or company | Trademark and confusion | Light checks now; a full clearance by a lawyer before the store page (doc 07, slice 9) |
| A colour is too close to a real team's | Players may say it copies | Warnings in the check, Pallas first on the change list, the pre-release check |
| AI images are not copyrightable or may echo real cars | We cannot ship them | Reference only; final art is code or the owner's own redesign |
| Ten layouts look alike from above | Players could not tell cars apart | The parts kit gives each silhouette a difference; the tower chip and code do the rest |
| Histories feel generic | They are the first thing a player reads | Short, with one hook each; the cast generator adds people and stories |
| Colour limits too strict or too weak | Fewer or worse choices | The limits are inputs in the data file, not hard-coded |
| An invented sponsor name or a logo looks like a real one | Trademark and confusion | A blocklist and similarity check now; a manual pass and the lawyer before release (doc 15 section 13) |
| Image AIs redraw logos and misspell names, and one big prompt drops logos | The sponsors may come back wrong | A sheet to copy from, one-logo-at-a-time tweaks, and the split three-step version kept as a fallback |
| The small spots are too tiny to read from above | Wasted prompt effort | Do them in a second pass or leave them to the decal board |

## 10. Effect on the plan [D]
The data file and the check script are written and run. The remaining work is part of slices already counted: the livery layout recipes (about +0.3 session on top of doc 15's livery build), the parts kit variants for the ten silhouettes (inside doc 20's car and campus work), and the names and colours in the cast file (inside doc 13's cast generator). The logo and sponsor recipes in section 7a sit inside doc 15's logo and decal work (section 5.1), which is already counted. **Net about +0.3 to +0.6 session**, so the total is about 79.3 to 102.6 (still a placeholder, rechecked with the prototype's measured build rate before the freeze).

## 11. Decisions (batch 15, answered 7 Dec 02:04)

| # | Decision | Recommended | Answer |
|---|---|---|---|
| 1 | **Names and codes:** the ten set names and four bench names in section 4, as working names, with a full clearance before release; players can rename in the Customise screen | Yes | **Yes** |
| 2 | **Colours:** three per team (base, second, accent) with the tower chip rule and the limits in section 3 (closest pair 13.3 among the set teams, 11.7 among all fourteen) | Yes | **Yes** |
| 3 | **Real-colour closeness:** accept the five warnings for now and settle them at the pre-release check; Pallas (white) is the first change if needed | Yes | **Yes** |
| 4 | **Histories:** short invented histories with milestones stored as seasons before the start; no named people (the cast generator makes them). **Year display:** show calendar years computed from a start year that defaults to 2017 [placeholder] | Yes | **Yes** |
| 5 | **Car shapes:** each identity has a signature built from a parts kit chosen to read from the aerial camera, with an era 2 sidepod idea | Yes | **Yes** |
| 6 | **Livery prompts:** you feed the concept sheet and a prompt, and the output is reference only; in the game a livery is a layout, three colours and a finish, and your redesign replaces a layout later as a skin | Yes | **Yes, changed:** the uploaded liveries are the season liveries; players customise through Customise, with presets, a layer editor and import onto the 3D car (doc 25) |
| 7 | **Bench identities:** four (investor rescue, road-car maker, lifestyle brand, returning heritage name) that inherit the bought team's car and change the paint only | Yes | **Yes, changed:** bench identities change the paint and the name but **keep the staff and the facilities**; the new owner may replace the senior roles from the technical director up to the board (my reading of "maybe the TD up to the board") |
| 8 | **Scope:** accept about +0.3 to +0.6 session | Yes | **Yes** |
| 9 | **Team logos in code:** each team gets a badge, emblem and wordmark drawn from a recipe in its three colours (section 7a.1); your redesign replaces them later as a skin | Yes | **Yes:** keep the designed team logos |
| 10 | **Sponsor draft and kit:** 227 invented sponsors with one-colour logos on the 23 named spots, team-brand spots outside them, and one combined prompt per team with files to attach (section 7a). The real pool of about 400 is still made by the world generator (doc 15) | Yes | **Yes** |

**Owner-side items:** your read of the names and colours; the images you get from the prompts (reference only unless you decide otherwise, doc 25 section 8.1); the liveries you uploaded (send them as a ZIP, doc 25 section 9); and who does the name and colour clearance before release.

## 12. Sources

- Williams F1, "How is a Formula 1 livery created?": https://www.williamsf1.com/posts/760cd1fa-536b-40fe-b737-179e201377b1/how-is-a-formula-1-livery-created (excerpt).
- f1technical.net, "Livery design of an F1 car": https://f1technical.net/features/3758 (excerpt).
- Crash.net, "How do you design Formula 1 car livery": https://www.crash.net/f1/feature/927530/1/how-do-you-design-formula-1-car-livery (excerpt).
- Autosport on livery rules and cohesion: https://www.autosport.com/f1/news/the-way-to-solve-formula-1s-livery-tedium-5110591/5110591/ and https://www.autosport.com/f1/news/the-trend-apparent-in-f1-2024s-latest-disappointing-livery-that-needs-to-change/10573354/ (excerpts).
- rtrsports.com ranking of F1 liveries (weak source): https://rtrsports.com/en/blog/f1-liveries/ (excerpt).
- 2017 car shapes: The Week https://www.theweek.co.uk/f1-2017/81852/f1-2017-red-bull-reveals-hollow-nose-rb13 ; motorsport.com tech analyses https://www.motorsport.com/f1/news/tech-analysis-dissecting-the-new-williams-fw40-874693/874693/ and https://www.motorsport.com/f1/news/tech-analysis-the-clever-solutions-that-divide-the-f1-grid-880644/ ; RaceFans https://www.racefans.net/?p=335378 ; Autosport https://www.autosport.com/f1/news/why-ferraris-2017-ideas-could-be-hard-to-copy-5109437/5109437/ ; EssentiallySports https://essentiallysports.com/w08-vs-rb13-vs-sf70h-technical-analysis ; The Pit Crew https://www.thepitcrewonline.net/?p=2014 ; Autoblog https://www.autoblog.com/photos/2017-formula-one-race-cars/ ; Formula1.com 2017 Mercedes gallery. All excerpts.
- Fonts for the logos: Anton, Archivo Black, Bitter, Cardo, Crimson Text, DM Sans, Fira Sans, Gelasio, Inter, Montserrat and Poppins, all under the SIL Open Font Licence [K]. No source was read for the logo and sponsor work in section 7a; it is design and general knowledge.
- Colour maths: CIEDE2000 (Sharma, Wu, Dalal 2005) and Machado, Oliveira, Fernandes 2009 [K]; real-team colour values are approximations from general knowledge [K].
- Name checks: web searches for exact motorsport team names on 5 and 6 Dec 2026; no exact match turned up in the results I read for any of the fourteen. Search results were noisy and this does not cover other industries or trademarks.

**Second-read list:** the real-team colour values; each name against trademark registers in the games and motorsport classes; the Williams page in full (finish and partner space); whether two cars of a team must be told apart by a marker in the game's rules (doc 17).
