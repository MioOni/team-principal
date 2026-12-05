# 19 Management prototype: a thin playable test of the between-race loop

Status: draft v1.1, 5 Dec 2026. **Batch 13 was answered at 19:48: yes to all five; doc 19 has no open questions.** Written after the owner's four answers of 19:09. Design round 7. **Nothing here is built, and nothing will be built until you say "go prototype".** It also carries out one owner decision that changes an accepted rule: a sacking now has a way back (section 5), which replaces the "two seasons unemployed ends the career" rule in doc 13 section 5.3.

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source this round (search excerpts, not whole pages; see section 2) |
| **[K]** | General knowledge, not from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values to test, not facts |

## 1. What the owner decided (19:09)

| # | Question I asked | Answer | What follows |
|---|---|---|---|
| 1 | Is the moment you picture the pit wall on lap 40, or the quiet decisions between races? | "the small moments" | The between-race decisions are the core fantasy and the main verb. The race is the payoff (section 4.3) |
| 2 | How long should a race weekend take, and should a season fit in an evening? | "lets use the same length as an average f1 manager weekend takes" | A time budget per weekend (section 2). I could not find a measured average for F1 Manager 2024, so the number is derived and you should correct it from your own play |
| 3 | Would you accept a thin playable management prototype before the full freeze? | "yes" | This doc. A new slice 1b, before slice 2 (section 3) |
| 4 | What should getting sacked feel like? | "a story with a way back" | Section 5 |

## 2. How long a weekend takes in F1 Manager [S, K]

What the pages said, all read as search excerpts:
- In F1 Manager 2022 the sessions take as long as the real ones: a practice session 60 to 90 minutes and a race up to 120 minutes. The 3D view fast-forwards to 2x at most, and the 2D view up to 16x [S, gamepressure.com game-length and race-duration guides].
- The same guide puts one season at **about 30 to 40 hours** if the player speeds up the less important moments, and notes that practice and qualifying can be simulated [S].
- F1 Manager 2024 added an option to simulate the full race weekend [S, a deals-site description of the game; the-race.com also praises the ability to simulate races]. A player thread on the 2024 game asks how to skip practice, and the answer there is the simulate option [S, Steam discussion, excerpt].
- A deals site shows HowLongToBeat figures for F1 Manager 2024 of 23 hours (main story), 53.5 hours (main plus extra) and 117.5 hours (completionist) [S, weak]. Those are totals, not per weekend. They fit the idea that most players do not play every weekend in full, but they do not prove it.

I found **no measurement of an average F1 Manager 2024 weekend**. The nearest number is the 2022 guide. With 30 to 40 hours over a calendar of about 22 races [K], a weekend takes **about 1.4 to 1.8 hours**. I propose **about 90 minutes** for a weekend played in full the default way [D]. If your own weekends in F1 Manager 2024 are clearly shorter or longer, tell me the number and I will change it.

**Consequences.**
- At 90 minutes, 20 weekends are about 30 hours a season and one era (four seasons) is about 120 hours if every weekend is played in full. Nobody will play it all in full, so **the game has to be good when part of it is simulated**: "simulate to my next decision", "simulate the weekend" and per-hat delegation (doc 08) are features, not escape hatches.
- Era 2 starts after about 120 hours of full play. That is one more reason era 2 content is the first thing to cut if the plan slips (doc 18 section 11).

### 2.1 Time budget for one weekend [D, starting values]

| Part | Target | How we keep to it |
|---|---|---|
| Between-race moments: inbox, meetings, people, development, money | 25 to 35 min | Four to six decisions that matter; the rest is delegated or auto-resolved |
| Practice (three sessions; the engineers run the programme, doc 11) | 8 to 12 min | The knowledge board, fast-forward, at most one decision per session |
| Qualifying | 8 to 12 min | One policy card and one or two live cards (doc 17) |
| Race | 30 to 40 min | Quiet laps fast-forwarded; auto-pause only on decision cards |
| Debrief and the talk after the race | 8 to 12 min | Cause analysis, believed against true, one conversation |
| **Whole weekend, played in full** | **about 80 to 110 min** | |
| Same weekend with the race-day hat delegated | about 60 to 75 min | The race and qualifying run on the delegate's calls; you read the debrief |

The small moments (between-race decisions and the talks after the race) are about **40 to 50 percent** of a full weekend and the bulk of a delegated one. That matches answer 1.

## 3. The prototype

### 3.1 Why, and what we want to learn
Eighteen design docs and one built slice (the lap solver) is a long way from knowing whether the middle of the game is fun. The riskiest assumption is that choosing where to spend scarce attention, under uncertain information, is an interesting decision and not a chore (doc 08 section 3, doc 07 risk table). We cannot see that on paper. The prototype is a short, playable build that tests it, **placed before slice 2 so the answer can still change the design**. It folds slice 2b (the debrief loop) into itself.

Hypotheses and pass marks [D, to test with real players]:

| # | Hypothesis | Pass mark |
|---|---|---|
| H1 | Spending slots on what to look at is a real decision | Most testers leave at least one slot unspent on purpose or spend one on a deep dive and can say why; fewer than 3 of 10 inbox items are dismissed with no read |
| H2 | Delegation is a live choice | Most testers change at least one hat's level during three weekends; no one ends with all hats on the same level without having tried another |
| H3 | Bands and the believed-against-true reveal make stories | Testers retell a decision and its outcome unprompted; at least half can name a case where a delegate's report misled them |
| H4 | The weekend fits the budget | A prototype weekend takes 20 to 25 minutes, of which the between-race part is 12 to 15; testers do not ask to skip it |
| H5 | A sacking is a story, not a wall | In the forced-sacking scenario most testers take an offer and play on instead of quitting |

If H1 or H2 fails we change the attention and delegation numbers or the issue mix before building slice 5. If H3 fails we change how reports and the debrief are shown. If H4 fails we cut chores. If H5 fails we change section 5.

### 3.2 Scope: in and out

**In.**
- **Data:** the ten set teams (names, tiers, colours) and two drivers per team as pace and a few numbers; the player's staff of about eight named people (chief of staff, technical director, strategist, commercial director, two race engineers, two team-mate relationships); the two built circuits alternating as a six-round mini-season.
- **A week with slots:** five slots in a factory week and two in a race week (doc 08 says about ten and about three; the prototype halves them so scarcity shows in a short test and we compare). An **inbox** of about **24 issue templates**, three to six items a week, drawn from state, each with urgency and escalation. Estimates carry bands and confidence words (doc 18 section 5). A **deep dive** costs a slot and narrows a band.
- **Delegation:** three hats (race day, technical, people) at the four levels, with a delegate's report that carries lag and bias from their skill and trust (doc 08 section 4 and 10).
- **Four meetings** as structured choices with bounded effects: the session or post-race debrief (doc 08 example A), the driver one-to-one (example B), the technical review after an upgrade that did not work (example C), and the board review.
- **A weekend in compressed form:** engineers' practice programme filling a small knowledge board (setup, tyre wear, parts, race pace); qualifying from pace with a policy card and one live card; a race from a lap-wise model (base, tyre, fuel, car, driver, pit terms: the slice 2.1 model), with a pit window card, a safety-car chance and fast-forward; a results screen; then the debrief with causes, confidence and the believed-against-true reveal.
- **Money in miniature:** a budget, sponsor income and prize money as single numbers; one development project with a predicted and a true gain (doc 16 in a few lines).
- **Board:** objective, confidence in words, the escalation ladder, the sacking and the way back (section 5).
- **Support:** a playtest log written locally and exportable (doc 18 section 3.6), save by export and import of a state file (doc 18 section 7), no server and no network request.

**Out.** The 3D camera and scenery; rain; stewards and licence points; sponsors as people and car decals; media; the junior ladder and the driver market; power units and facilities; contracts beyond one renewal event; car setup, kerbs and platform; modding screens; onboarding beyond three briefing cards; audio; the accessibility pass beyond DOM text, keyboard use and no colour-only cues.

### 3.3 Build rules that keep the work reusable
- The same layers as the real game: a pure, deterministic simulation in TypeScript; seeded streams with **keyed draws** (doc 18 section 7.3); people events on their own stream (doc 08).
- Screens are **cards in a registry with a layout in data**, in its simplest form (about twelve cards and one layout), because that rule is far dearer to add later (doc 18 section 8.7). Stored text holds tokens, not names (doc 18 section 8.5).
- Strings are keyed from the first screen; data sits under `data/` with `source` and `confidence` fields.
- The person record, the slot and inbox engine, the meeting engine and the debrief are written to the shapes in docs 08 and 13 so slices 2b, 5a to 5c and 5f reuse them.
- **Reused later:** about 70 percent (data, random streams, the lap-wise model, the person record, the inbox and slot engine, the meeting engine, the debrief, the board). **Thrown away:** the abstract qualifying and race recap screens and the placeholder layout.

### 3.4 Order and size [D]

| Part | Content | Sessions |
|---|---|---|
| P1 | Teams, people, calendar as data; keyed streams; save by export and import | 0.5 |
| P2 | Lap-wise race model, abstract practice and qualifying, results | 0.8 to 1.0 |
| P3 | Slots, inbox with estimates and bands, deep dives | 0.8 to 1.0 |
| P4 | Three hats with four delegation levels and biased reports | 0.3 to 0.5 |
| P5 | Four meetings and the debrief with believed against true | 0.7 to 0.9 |
| P6 | Board, the ladder, the sacking and the comeback path | 0.3 to 0.5 |
| P7 | Card registry and layout, screens, playtest log, publish as an artifact | 0.7 to 0.9 |
| **Total** | | **about 4.1 to 5.7** |

About 3 to 4 of those sessions are already in slices 2, 2b, 5 and the doc 18 UI-as-data item, because the code is reused. **Net addition to the plan: about +1.0 to +1.8 sessions**, mostly the throwaway screens and the abstract race. That moves the release candidate estimate from about 71.5 to 91.5 to about **72.5 to 93 sessions**, still a placeholder until the freeze. At six sessions a week the prototype is about one week of work. It becomes **slice 1b** in `07-workplan.md`; slice 2b is absorbed into it.

### 3.5 Exit and the playtest
- Exit: the tests in section 6 pass; a scripted bot can play three weekends; the build is published as an artifact.
- **Playtest protocol:** each tester plays three weekends in one sitting (60 to 75 minutes) with no help; we watch and do not explain; the local log is exported; afterwards six plain questions (which decision did you enjoy, which did you skip, which report did you trust, when did you feel lost, what did the sacking feel like, would you play on). Three testers is the minimum; one person gives a thin signal. Who plays is an owner-side item.
- After the playtest we write **change notes** against docs 08, 13, 14 and 17 for numbers, the meeting catalogue and the issue mix. The prototype cannot change the architecture, the eras or the scope of docs 13 to 18 by itself; changes of that size come back to you as decisions.

## 4. Priorities that follow from "the small moments"

### 4.1 The core fantasy
The main verb is **deciding what to look at, whom to talk to and whom to trust** between races. The race is where those decisions pay off. This is already how doc 08 is built; the answer confirms it and sets the priority.

### 4.2 Where the content budget goes [D]
- The between-race content gets the larger share: a library of **about 60 issue templates** by release (the prototype has about 24), the meeting catalogue, the people events and the debrief causes.
- When scope is cut, **race-day depth goes before between-race breadth**: the steward panel, radio voices and the longer race-day card list (doc 17) before any meeting, issue or people feature. The rain model stays because you asked for it.
- Accepted as batch 13, item 4 (19:48). It changes no earlier accepted rule.

### 4.3 The race
Default to a fast, decision-card race with fast-forward and auto-pause on cards. A player who wants the pit wall at full attention can play it that way. The race-day hat can be delegated at no loss of access to the debrief.

## 5. Sacking with a way back [owner 19:09; D]

This replaces doc 13 section 5.3 ("if no offer is taken within two seasons, the career ends") and the matching test 8. The earlier "season or two unemployed" decision stays as the **wilderness**; only the hard end goes.

1. **A sacking or resignation never ends the save.** The career ends only when you retire from the menu and read the summary.
2. **The wilderness is short and playable in small ways.** The world runs in season steps as before. While out you get a few skippable story cards a season (a call from a former colleague, a pundit invitation, a rival's approach, news of your old team). You cannot manage a team.
3. **Offers follow reputation.** A strong reputation brings offers sooner and from better teams; a weak one brings later and lower ones. People who liked working with you speak up; people you treated badly do not (as before).
4. **A floor offer always comes.** By the end of the first full season out, at the latest, the weakest team on the grid offers you the job, at a lower budget and with shorter board patience. You can wait for something better. This replaces the end of the career.
5. **The way back is earned.** Good results in a floor job rebuild reputation faster than it drifted down. Your old team can call you back if its AI principal fails its objective for a set time; the odds depend on the owner type and how you left. Founding a team (doc 13 section 3) stays open.
6. **The costs stay.** Staff contacts scatter on your departure (gardening leave), reputation drifts down while out, and the floor job has shorter patience. Your career summary reads as chapters: sacked, wilderness, comeback.
7. It is the same for every player and is not a difficulty setting.
8. **Not decided here:** a post as principal of a junior-series team as a stepping stone back. It needs junior-team management that does not exist; it goes to the parking lot.

## 6. Tests (design) [D]
1. **Determinism:** the same seed and the same decisions give the same three weekends; a saved and reloaded state repeats the next weekend exactly.
2. **Keyed draws:** reloading and repeating a decision does not re-roll an event.
3. **Bounded effects:** each meeting's choices move only their mapped parameters and only inside their ranges (doc 08 section 13).
4. **Dominant option:** across generated personas, no approach in any of the four meetings wins more than a set share of the time.
5. **Estimate convergence:** a deep dive narrows a band and the estimate moves toward the true value.
6. **Delegate bias:** a delegated hat's report differs from the truth by an amount that follows the delegate's skill and trust, and an override lowers their autonomy.
7. **Way back:** after a sacking, a scripted player always has an offer by the end of the first full season out; an old-team recall is possible and not guaranteed.
8. **Weekend budget:** a scripted player who answers every card uses no more than the planned number of decisions per prototype weekend.
9. **Save round trip:** export, import and compare the full state.
10. **No network:** a full session makes no request.

## 7. Risks

| Risk | Why it matters | What we do |
|---|---|---|
| The prototype grows into the game | It would eat the plan it is meant to protect | A fixed in and out list, a size, and an end at the playtest |
| The abstract race does not look like the real model | The debrief's causes might not carry over | The causes use the real term names from the lap-wise model; slice 2 re-tests them |
| One tester gives a thin signal | We cannot see how strangers play | At least three testers, an observed sitting, the local log |
| Placeholder screens make feel hard to judge | A plain screen can hide a good loop | Readable DOM text, no colour-only cues, short briefing cards |
| Prototype numbers harden into rules | Five slots against doc 08's ten is a test value | Every value is [D] and sits in a data file |
| The time budget is a derived number | I found no direct measurement | You correct it from your own play; the prototype measures ours |

## 8. Decisions (batch 13, answered 5 Dec 2026, 19:48: yes to all five)

| # | Decision | Answer |
|---|---|---|
| 1 | **The prototype:** the scope in section 3.2, slice 1b before slice 2, folding in slice 2b, about 4.1 to 5.7 sessions, net about +1.0 to +1.8. We build it only on your "go prototype", and the full freeze read-through waits until after its playtest | Yes |
| 2 | **Weekend length:** about 90 minutes played in full and about 60 to 75 with the race-day hat delegated, with the budget table in section 2.1 and "simulate" options everywhere. Please correct the number if your F1 Manager weekends differ | Yes |
| 3 | **Sacking with a way back:** section 5, replacing the two-season end of the career | Yes |
| 4 | **Priority rule:** if scope is cut, race-day depth goes before between-race breadth; about 60 issue templates by release | Yes |
| 5 | **After the playtest:** change notes may alter numbers, the meeting catalogue and the issue mix in docs 08, 13, 14 and 17 without a new round; anything larger returns to you | Yes |

The prototype is **accepted but not started**: item 1 keeps the rule that it is built only on a separate "go prototype".

**Owner-side items:** who plays the prototype (at least three people besides you, if you can); your own typical F1 Manager weekend length; the Three.js copy and the slice 0 frame-rate reading are still wanted before slice 2.

## 9. Sources

- gamepressure.com, F1 Manager 2022 guide: "Game Length - Career Duration" (https://www.gamepressure.com/f1-manager-2022/game-length/z0103c9) and "Race duration" (https://www.gamepressure.com/f1-manager-2022/race-duration-can-you-lower-the-number-of-laps/za102b5). Read as search excerpts.
- Dekudeals page for F1 Manager 2024 (https://www.dekudeals.com/items/f1-manager-2024?platform=all): the store description and HowLongToBeat figures. Read as an excerpt; the figures are secondhand.
- The Race, F1 Manager 2024 review discussion (https://www.the-race.com/gaming/f1-manager-2024-game-review-discussion/), on simulating races. Excerpt.
- Steam discussion "Skipping Practice" for F1 Manager 2024 (https://steamcommunity.com/app/2591280/discussions/0/591764228809961776). Excerpt.
- Docs 07, 08, 11, 12, 13, 16, 17 and 18 for the models this prototype borrows.

**Second-read list:** a first-hand measurement of an F1 Manager 2024 weekend (yours); the current F1 Manager 2024 simulate options and what they skip; whether the 2022 calendar count (22 races) is right [K].
