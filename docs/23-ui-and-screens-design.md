# 23 UI and screens: the shell, the cards, the wireframes

Status: draft v1, 6 Dec 2026, design round 11. **Batch 17 was answered at 03:14 ("yes to all four", section 1). Batch 18 (section 13) was answered on 7 Dec at 02:04: yes to all twelve items (the twelfth, the timing of the car body, as "your default"). The same message sent 13 F1 Manager screenshots, read in section 14, and asked for our own UI, our own camera angles and a colour scheme that follows the team's main colour.** Written after the owner said "we haven't figured out the UI" in reply to my question about starting the prototype, and asked me to look at F1 Manager's UI for inspiration. **Nothing here is built.** The wireframes are in a Design canvas called "Team Principal: UI wireframes" (https://claude.ai/artifact/7iWXMM1ULbKieh8VrRPdBW, private to the owner; section 8.2 lists the 17 screens); they are grey boxes with real labels and real numbers from our sim, made to be reacted to. Style comes after them (section 10).

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source this round (text pages and search excerpts; see section 2 for what I did not read) |
| **[K]** | General knowledge, not from a source read this round |
| **[D]** | Our design proposal. Sizes and numbers marked [D] are starting values to test |

## 1. What the owner decided (03:14)

| # | Decision (batch 17) | Answer | What follows |
|---|---|---|---|
| 1 | Method: grey-box wireframes of about ten key screens with real labels and real numbers, reacted to before style; reference screenshots welcome | Yes | Section 8 and the Design artifact. Twelve screens, because a weekend has five parts and a week has four places |
| 2 | Navigation: the six hats are the main navigation; each opens a desk screen of cards; the calendar and the inbox are always one click away; the organisation chart reaches people by department | Yes | Sections 4 and 6 |
| 3 | Screen size: desktop browser first, designed for 1920×1080, checked at 1280×800 (the Steam Deck size) | Yes | Section 4.5 |
| 4 | Visual style: decided after the wireframes, from a throwaway sheet of three directions; dark by default with light and high-contrast themes | Yes | Section 10 |
| + | "Take a look at F1 Manager UI for inspiration" | Request | Section 2 |

## 2. What F1 Manager and Motorsport Manager do [S]

**What I read and what I did not.** I read reviews and guides as text: GeekMom on F1 Manager 2022, Overtake.gg on 2022, The Race on 2024, TechRadar on 2023 and 2024, Digitally Downloaded on Motorsport Manager, and others. When this section was written I had not seen any screenshots, and I saved none: the art and layouts are another studio's, and our rule is not to copy another game's art or UI (`03-architecture.md`). **Update, 7 Dec:** the owner sent 13 screenshots as samples; section 14 reads them, and still saves none. What follows is what the writers say, paraphrased. **I have not played either game**, so every "what it does" is a reviewer's report.

### 2.1 What they do

| Fact [S] | Source |
|---|---|
| In F1 Manager 2022 the **home screen** shows the board's confidence in you, the drivers' results from the last race and a calendar of upcoming events, with **twelve tabs along the bottom** (Home and eleven more: Inbox, Calendar, Circuits, Race, Cars, Drivers, Staff, Facilities, Board, Finances and Standings) | GeekMom, 2022 |
| Its **calendar** is a month view: races, sessions, sponsor events and the dates when manufacturing and research finish | GeekMom |
| Its **inbox** carries post-race debriefs, board complaints, press summaries, parts announcements and scouting tips, and flags the important ones | GeekMom |
| The reviewer calls the layout clear, and also says the depth overwhelms many players: one reviewer's husband quit after a single weekend, and half the screens could be games of their own | GeekMom |
| A reviewer of the 2022 game calls the UI clean and logical, and says it resembles Motorsport Manager. The main menu is sparse. The deeper you go, the less self-explanatory the submenus get | Overtake.gg, 2022 |
| Engine suppliers sit four levels down (Cars, the car, Powertrain, Engine). A facility upgrade promises an extra engineer slot, but you only use it by going to a different menu (Staff) without being told | Overtake.gg, 2022 |
| In the race, checking the **forecast** means opening the Strategy tab and a sub-screen that locks you out of other actions, and the **Pit now** button sits behind several menu exits (a Back button and not a simple close). The reviewer wants quick-access buttons in the style of Motorsport Manager | Overtake.gg, 2022 |
| The race HUD borrows from TV graphics and is praised | Overtake.gg, 2022 |
| In 2024 the off-track side looks simple at first and is hidden behind a **wall of stats at needlessly high precision**; the between-race part is overwhelming even to one of the writers who sees the depth. Both want more **delegation**, and both call **simulating races** an underrated addition | The Race, 2024 |
| The 2024 UI is largely unchanged from 2023. The race screens have menus on either side for tyre management, pace and energy recovery. There are three colour-blind options | TechRadar, 2024 |
| A 2024 review says **mood is displayed and explained** for each person, and that it sets how patient they are in talks | The Race, 2024 (preview) |
| A reviewer of the 2024 game found tutorial messages that came back after being dismissed | Shacknews, 2024 |
| **Motorsport Manager**: a plain black design with a tab for each department, which a reviewer says looks like business software. Dense reading. A large tutorial all at once. A top-down race camera that takes a few races to read, and capped playback speed | Digitally Downloaded |
| Motorsport Manager's inbox carries interview requests, scouting reports, chairman messages and driver requests, and an answer to a journalist changes morale | Windows Central |
| The pit stop screen shows a predicted time that grows as you add work (fuel, repairs) and the position you would come out in | WCCFTech |

### 2.2 What we take and what we avoid [D]

| Take | Because | Avoid | Because |
|---|---|---|---|
| A **home** that shows the board, the last result and what is coming | Players spend most of their time in the home area [S, Traxion]. Ours is "this week" (section 5.1) | **Twelve equal tabs** | It says nothing about what matters this week. Ours are grouped: places, then six hats |
| A **calendar** and an **inbox** in the main navigation | Both games have them, and both are the spine of the week | A month calendar with no place to put your own time | Our calendar is the place where attention is spent (doc 22) |
| A **sparse main menu** and a **clean team screen** | Praised by reviewers | **Nesting three or four levels deep** for something important | Suppliers, forecasts and "Pit now" were all buried. Rule: two clicks from home to any decision (section 3, P3) |
| **Quick-access panels in the race** | The reviewer asks for them | **A sub-screen that locks you out of everything else** | Our quick panels never lock; Esc closes (P4) |
| **Mood shown and explained** per person | Reviewers like it, and it fits our bands and confidence words | **A wall of numbers at false precision** | Our rule 6 (doc 18 section 5.1): estimates are rounded to their band |
| **Simulating** a weekend or a race, and wanting more **delegation** | Both reviewers ask for them. Ours are the point of the design (doc 19, doc 08) | **A benefit that works somewhere else without a link** (the facility slot) | Every effect links to where it takes effect (P6) |
| **Colour-blind options** and a big readable HUD | Our accessibility rules (doc 18 section 6) go further and are tested | **A tutorial that comes back** | Dismissals persist, and a test checks it (section 11) |
| **A tab per department** for finding people | It is how people think of the organisation | **A plain business-software look with no personality** | Style is open (section 10); the rules above are not |

## 3. Principles [D]

1. **P1: One home, one verb.** The home screen is "this week". The main verb of the game is choosing where to spend scarce attention (doc 19 section 4), so the first thing on screen is the week and what needs you.
2. **P2: The hats are the doors.** Six doors (race weekend, technical, people and culture, commercial and finance, public image, politics) each open a **desk** with the same shape (section 6). Delegation is visible on the desk: the level, the delegate, the lag.
3. **P3: Two clicks to any decision.** From home, a decision is a rail item and one card. **Evidence opens in a drawer on the right, not in a new screen**, so you keep your place. No screen goes more than one drawer deep.
4. **P4: Nothing locks you out.** Panels in the race (forecast, tyres, radio, data) open over the view without pausing or hiding the pit button. Close is an X and Esc, never a "Back" that undoes your place.
5. **P5: Calm numbers.** Estimates show a rounded value, a band and a confidence word, and "as of" when old (doc 18 section 5.1). Exact values only where the real game is exact. No table with seven columns of decimals by default; "Show more" adds columns.
6. **P6: Every effect has a link.** A card that says a facility gives an engineer slot has a button to the place where it is used. A warning has a button to the thing that fixes it.
7. **P7: The next stop is always named.** The Continue button says where it goes ("Continue to Fri: Practice 1") and stops at the next decision, escalation or session you attend. Simulating is a separate, labelled choice.
8. **P8: The same shape everywhere.** A card has one anatomy (section 5). A desk has one layout. A meeting has one layout. People learn a screen once.
9. **P9: Keyboard and screen reader first-class** (doc 18 section 6): every screen is reachable by keyboard, DOM text, a visible focus ring. A command palette (Ctrl+K) jumps to any screen, person or action.
10. **P10: Everything is data** (doc 18 section 8.7): cards are in a registry and the layout is a file. A pack may move, resize and hide cards, but not remove the required surfaces (the top bar, the inbox, the calendar and the Continue button).

## 4. The shell [D]

### 4.1 Regions

```
┌ top bar ─────────────────────────────────────────────────────────────────────────────────────────┐
│ badge · team   Tue 16 May · Race week · Rd 3 Monteluce   ●●○○○ slots   $ bank   Board: patient   ✉ 4   [ Continue to … ▸ ] │
├ rail ┬ main area (cards, 12 columns) ─────────────────────────────────────────────┬ drawer ───────┤
│ Home │                                                                            │ evidence,    │
│ Inbox│                                                                            │ opens on     │
│ Cal. │                                                                            │ demand       │
│ ──── │                                                                            │              │
│ 6 hats                                                                            │              │
│ ──── │                                                                            │              │
│ Org. │                                                                            │              │
│ World│                                                                            │              │
│ Board│                                                                            │              │
└──────┴────────────────────────────────────────────────────────────────────────────┴──────────────┘
```

- **Top bar** (the doc 18 rule, fixed): the date and week type, the bank balance, the board's mood in words, the inbox count, and the **attention slots** left this week (shown as pips) wherever a decision would spend one. At the right, the **Continue** button naming the next stop, with a menu for **Simulate**: to my next decision, this weekend, the next four weeks (stops on escalations). In a race week the top bar carries the team code and the session; in a race it is replaced by the race bar (section 9).
- **Rail** (left): **Home, Inbox, Calendar**; a divider; the **six hats**; a divider; **Organisation, World** (standings, circuits, grid, juniors) and **Board**. Twelve items, grouped so the groups tell you what each is for. Icons and labels; the label hides at narrow widths and the tooltip stays.
- **Main area:** cards on a 12-column grid. A screen has at most about seven groups and a card never needs more than one scroll (doc 18 section 5.2).
- **Evidence drawer** (right, about 400 px): the third level of detail (doc 18 section 5.1 rule 3). One at a time. At narrow widths it opens over the main area.
- **Command palette** (Ctrl+K): type a screen, a person, a meeting type or an action. About 0.1 session.

### 4.2 Time and the Continue button [D]
The game is **turn-based between stops**, and the stops are things on the calendar (a session, a booked meeting, an escalation, a request due: doc 22 `nextStop`). Continue goes to the next stop. In a race the speed controls (1x, 2x, 4x and pause) belong to the race bar. Simulate options are in a menu, so a player who simulates on purpose does it on purpose.

### 4.3 Navigation depth [D]
Home or a rail item, one card, an action. The drawer holds evidence and "explain this". A meeting, a negotiation and a briefing are **modes** that take over the main area with a visible "Leave" and never lose the place you came from. No Back button chain.

### 4.4 Density and scale [D]
Two layouts, **comfortable** (default) and **compact**; text scale 80 to 200 percent (doc 18 section 6). Body 16 px at 100 percent; grid unit 8 px; the smallest click target is 28 px on desktop. At 200 percent the rail shows icons only and the drawer overlays.

### 4.5 Sizes [D]

| Design size | Rail | Main | Drawer | Notes |
|---|---|---|---|---|
| 1920×1080 | 208 px with labels | about 1300 px, 12 columns | 400 px beside | The design target |
| 1280×800 | 76 px, icons | about 1200 px, 12 columns | 400 px over | The Steam Deck screen size [K]; must show the home screen without a scroll in the first row |
| Narrower than 1100 | 76 px | one column | over | Not a design target in version 1 (doc 18 section 11); it must not break |

## 5. Cards [D]

### 5.1 Anatomy
A card has: a **title** and an icon; an **as-of stamp** when its content can be old; a **headline** (one line); a **body** of at most four lines; a **band bar** with the confidence word when it shows an estimate; at most **three actions**; an **Explain this** link; and an **evidence** chevron that opens the drawer. A card has three sizes: **S** (a quarter of the width), **M** (half) and **L** (the full width).

### 5.2 States
New (a dot, until opened), normal, **stale** (the as-of stamp turns to words such as "a week old" and the band widens), **urgent** (an escalation timer in days, with a shape and a word as well as a colour), **delegated** (the delegate's name and the lag), **locked** (greyed, with the reason).

### 5.3 The cards the prototype needs [D]
About twelve, one layout (doc 19 section 3.3): top bar, week strip, needs-you list, board mood, last result, next stop, crew, money, delegation matrix, meeting dialogue, knowledge board, results table, debrief causes. Section 12 maps each to a wireframe.

## 6. The hat desk [D]

Every hat opens a desk with the same four zones. A person learns one and has learned six.

| Zone | What it holds |
|---|---|
| **Header** | The hat's name, the **delegation level** as a four-step control (Hands-on, Supervise, Delegate, Autonomous), the delegate's name and portrait, a word for trust, and "slots this hat used this week" |
| **Needs you** | Inbox items for this hat, with escalation timers and one-click actions. At Delegate or Autonomous this shows only what the delegate escalated |
| **Reports and watch** | The delegate's report at your level, with its lag and bias hint ("as of Tuesday, through the sporting director, tends to optimism"), and two or three key estimates with bands |
| **Levers** | Actions available at this level. Actions you gave away are greyed with the reason and a link ("Delegated: ask the sporting director") |

The **race weekend desk** (wireframe W4) is the model: its levers include the practice programme, orders policy, the qualifying policy card and the **pit crew card** (doc 22 section 6). The crew card shows the six numbers, the fatigue band, the plan for the next two weeks and the chief's advice in a sentence; when a session would take the crew past Tired before a race it warns, with a button to the calendar day that causes it.

## 7. Screen inventory [D]

"P" means the prototype needs it (doc 19). "W" is the wireframe number in section 8.

| Area | Screens | Built in | Prototype |
|---|---|---|---|
| Shell and flow | Title with Continue; new career in three clicks; **Home (this week)** W1; **Calendar** W2; **Inbox** W3; command palette | Slice 5 (shell, home, inbox, calendar); prototype in simple form | P: home, inbox, calendar |
| Hats | **Race weekend desk** W4; technical, people and culture, commercial and finance, public image, politics desks; **delegation matrix** W5 | Slice 5d | P: race weekend, technical, people (three hats) |
| People | Organisation chart; person profile; driver profile and contract; **meeting** W6; negotiation; talent list; junior pathway | Slices 5a to 5f | P: meeting, a short person card |
| Race weekend | **Practice knowledge board** W7; **qualifying** W8; **race** W9; **results** W10; **debrief** W11; stewards card; radio log; pit-wall voices | Slices 2 to 3, 2b | P: abstract versions of W7 to W11 |
| Technical | Car overview (twelve areas); a development project; aero testing allowance; power unit and supplier; facilities | Slice 4 | P: one project card |
| Commercial and finance | Sponsors (three primary, up to twenty small) with a **car and decals** screen W13, where the car is shown in 3D and turned with the mouse (the decal board of doc 15); finances and budget; prize money; cost cap (era 2) | Slice 5, 8 | P: money in miniature |
| Public image | News digest and sentiment; a press moment | Slice 5c | Out |
| World | Standings; calendar of rounds; circuits; grid and rivals; juniors | Slices 2, 6 | P: standings |
| Board | **Board and confidence** W12; objectives; the escalation ladder; the sacking letter, offers and the way back | Slice 1b, 6 | P |
| System | Settings (display, text scale, language, colours, controls); accessibility; Customise; saves and export; briefings and glossary; playtest log; packs | Slices 5, 9 | P: export and import, log |

## 8. The twelve wireframes [D]

Each wireframe is grey boxes and real labels at 1920×1080, with a 1280×800 frame for the home screen, the calendar and the race. Numbers come from our own sim and data (section 8.1). Names of people are role titles, because the fixed cast has not been generated (doc 13 section 3.5). The example team is **Wren Racing**, in the Design artifact only as grey boxes with a teal accent.

| # | Screen | Purpose | What it must show | Tests (doc 19) |
|---|---|---|---|---|
| W1 | **Home: this week** | Decide what to do now | Week strip with slots left, the **needs-you list** (five items, urgency in days, one-line actions), cards for the board, the last result, the next stop, the crew warning and the bank | H1, H4 |
| W2 | **Calendar: race week** | Place your time | The 14-cell week (3 free, 3 travel, 8 track), locked sessions, booked meetings, the department layer (crew sessions), requests with escalation days, the cost of an item before you place it (slots, trust) | H1 |
| W3 | **Inbox: an issue** | Read, deep-dive or delegate | List with filters by hat and urgency; an issue card with the estimate, its band, confidence word and as-of; options with costs; **Deep dive (1 slot)**; **Delegate**; the evidence drawer | H1, H3 |
| W4 | **Race weekend desk** | The hat desk model | Header with the four-step level control, needs-you, reports, levers, the **pit crew card** with real numbers | H2 |
| W5 | **Delegation** | See all six hats at once | A matrix of hats by four levels, the delegate, lag, bias hint, trust, slots saved against slots lost, last override | H2 |
| W6 | **Meeting: driver one-to-one** | A structured-choice conversation | Who and where, topics (one to three), what you know (with bands), the prompt and three or four choices with likely effects, outcome log, Leave | H3 |
| W7 | **Practice: knowledge board** | See what the engineers learned | Rows (setup, tyre wear, parts, race pace) by driver, the confidence of each, the programme by session, one decision per session | H1, H4 |
| W8 | **Qualifying** | Set a policy and answer a live card | The policy card (risk, tyre use, second push lap, team-mates, Q1 aim), the live timing tower and a live card | H4 |
| W9 | **Race** | The payoff | The HUD of the reference mockup, **non-locking quick panels** (forecast, tyres, radio, data), the pit button always visible, the decision card with a deadline | H4 |
| W10 | **Results** | See what happened | Positions, gaps, points, the objective, and a link to the debrief | H3 |
| W11 | **Debrief** | Believed against true | Causes ranked with confidence, what you believed against what was true, what a delegate told you, one conversation | H3 |
| W12 | **Board and the sacking** | Stakes and the way back | Confidence in words, objectives, the escalation ladder; in the sacked state the letter, what you keep and lose, and the offers | H5 |

### 8.1 Real numbers in the wireframes
From `src/sim` and `src/world`, computed 6 Dec: **Monteluce Technical Park**, 4,120 m, a base lap of **80.59 s**, top speed 308.5 km/h; **Silverpine Grand Circuit**, 5,600 m, a base lap of **94.01 s**. The pit crew example (Speed 61, Consistency 54, Fitness 58, Sync 63, the chief at skill 62, a two-star rig): after a Heavy session on Monday the crew is at Fatigue **47** (Working), mean stop **2.53 s**, error chance **2.4 percent**. If Tuesday is Heavy too, the crew reaches race day at **62** (Tired) with a mean of 2.50 s and a **3.0 percent** error chance; with a recovery day on Tuesday it reaches race day at **44** (Working) with 2.51 s and **2.2 percent**. That is the warning on the crew card, and its button opens Tuesday on the calendar. Wednesday is travel and Thursday to Saturday are the three practice days, each a Standard session (doc 22 section 3.2). The race week template is doc 22's: Monday morning to Tuesday morning free, Tuesday afternoon to Wednesday travel, Thursday to Sunday at the track. The date is a placeholder (the start year defaults to 2017, doc 21).

### 8.2 The canvas: 17 screens, and the choices they made [D]

The canvas has six rows. Each screen is one page at 1920×1080, except the three at 1280×800.

| Row | Screens (file name on the canvas) |
|---|---|
| Shell and flow | W1 Home (`Main`), W2 Calendar (`Calendar`), W3 Inbox (`Inbox`) |
| Hats and people | W4 Race weekend desk (`RaceDesk`), W5 Delegation (`Delegation`), W6 Meeting (`Meeting`) |
| Race weekend | W7 Practice (`Practice`), W8 Qualifying (`Qualifying`), W9 Race (`Race`) |
| After the race | W10 Results (`Results`), W11 Debrief (`Debrief`), W12 Board and the sacking (`Board`) |
| 1280×800 and the palette | W1 Home, W2 Calendar and W9 Race at 1280×800 (`HomeCompact`, `CalendarCompact`, `RaceCompact`), and the Ctrl+K palette over Home (`Palette`) |
| Added after review (6 Dec, 03:36) | W13 Sponsors, car and decals (`Sponsors`): the one board with working controls, at 1920×1080 only |

The rail links the screens that exist (Home, Inbox, Calendar, Race weekend, Organisation for the delegation matrix, Board, and Commercial and finance, which opens W13); the other items are dead links on purpose. **One example week runs through all of them:** the Tuesday crew decision (W1, W2, W3, W4), practice (W7), qualifying with a rain call (W8), the race (W9), the results (W10) and the debrief (W11), with the rest-day path taken, so the crew is Working on race day and the slow stop in the debrief is bad luck (a 2.2 percent chance), not fatigue. The names are role titles, the codes are the ten set teams of doc 21 (Wren is us), and every number that is not marked as real in section 8.1 is a placeholder.

Choices the wireframes made that nobody asked for (all open to change):

1. **Home at 1920×1080** is three rows: the week strip with its crew layer; the needs-you list (five items) beside the crew card; and four small cards (next stop, board mood, last result, money). At 1280×800 it shows the week and the first three needs-you items without a scroll, and the rest is below the fold.
2. **The race screen has no rail.** The race bar replaces the top bar and the bottom bar carries the lap, the quick panels and the speed; panels open over the view and close with Esc.
3. **The delegation matrix has no rail item of its own**; it sits under Organisation, so the rail stays at twelve.
4. **Urgency is a shape, a word and a number of days** (triangle, diamond, square), never a colour alone. The confidence word sits next to every band.
5. **The crew card** shows the fatigue band with three markers (now 47, race day 62 if Tuesday is Heavy, race day 44 with a rest day), and its first button opens Tuesday on the calendar.
6. **The Board screen** shows the normal state and the sacked state side by side, so the way back is in view before it is needed.
7. **A real outline** of Monteluce, drawn from the track file, is on the race minimap.
8. **The car and decals screen (W13) turns the top-down decal board of doc 15 into a 3D car** (the owner's request, 6 Dec, 03:36). It is the one working prototype on the canvas. A grey-box car made of CSS 3D boxes in Wren's colours turns when you drag it (left and right turn it, up and down tilt it), and has buttons for Front, Right, Rear, Left, Top and Three-quarter, Turn left and right, Zoom, Turn slowly and Reset view. A **Decals / Clean livery** switch hides every decal. The right-hand list holds the 23 spots by size (3 large, weight 6; 7 medium, 2.5; 13 small, 1), with the real sponsors of Wren's 17 draft deals and the six open spots drawn as dashed plates. Clicking a row turns the car to that spot and rings its decal in amber. In the game this is the Three.js scene with the parts-kit car (doc 21) and the livery texture; the orbit camera is about 40 lines written by hand, so no Three.js add-ons are needed. It exists at 1920×1080 only; there is no 1280×800 version yet.

## 9. The race screen [D]

Regions follow the reference mockup checklist (`assets/mockups/README.md`): a top bar with session and weather, a timing tower, a minimap, an event line, tags on selected cars, a driver panel for each of your cars, and a race bar with the lap counter and speed. The changes from the reviews of other games (section 2):

- **Quick panels, never modal:** Forecast, Tyres, Radio and Data Centre (the "why am I slow?" page) open as panels over the corner of the view. The race keeps its speed, the pit button stays on the driver panel, and Esc closes the panel.
- **Pit now is one click**, on each driver panel, with the stop cost shown before you confirm (the predicted time and the crew's band, doc 22 section 6.4).
- **A decision card** with a deadline sits on the event line and falls to the delegate by level when it expires (doc 17).
- **The prototype's race** is the same layout with a lap chart in place of the 3D view (doc 19 section 3.2).

## 10. Visual style [D]

**Not decided.** The owner's answer was to decide it after the wireframes. The throwaway sheet will show the same home screen in three directions:

| Direction | Feel | Notes |
|---|---|---|
| **A: Pit-wall night** | Dark surfaces, large monospaced numbers, team colour as one accent, broadcast-style bars | Matches the race HUD; risks looking like a dashboard with no warmth |
| **B: Dossier** | Warm light paper, serif headlines, cards like folders, stamps for "as of" and urgent | Fits bands and "believed against true"; the least like other sims |
| **C: Operations room** | Mid-dark slate, thin lines, pale text, rounded chips, a little colour for state | The safe choice; between A and B |

**Fixed whatever we choose** [D]: colour is never the only cue (shape, word or sign with it); deltas carry a sign and a unit; a contrast of at least 4.5 to 1 for body text, checked by a script; three themes (dark by default, light, high contrast); **the colour scheme follows the team's main colour** (the owner, 7 Dec: "the colour scheme should reflect the team's main colour"), through derived tokens and a contrast clamp (section 14.4), which replaces the earlier rule that team colours appear in the top bar and badges only; the fonts must have a licence that allows shipping (an open licence such as the SIL Open Font License, to verify per font) [K]. The sheet is a design aid and not game code.

## 11. Accessibility hooks [D]
Doc 18 section 6 binds. This doc adds: a **walk test** that tabs through every screen of the prototype and fails on a missing focus ring or a dead end; a **text-length test** at 200 percent (doc 18 section 5.3); **dismissals persist** (a tutorial card dismissed stays dismissed across a reload, a test); the drawer and quick panels trap focus and return it on close; and the command palette is a standard combobox.

## 12. UI as data: what the wireframes become [D]

| Card id | Wireframe | Prototype |
|---|---|---|
| `top-bar` | all | yes |
| `week-strip` | W1, W2 | yes |
| `needs-you` | W1, W3, W4 | yes |
| `board-mood` | W1, W12 | yes |
| `last-result` | W1, W10 | yes |
| `next-stop` | W1 | yes |
| `crew` | W1, W4 | yes, small |
| `money` | W1 | yes |
| `delegation-matrix` | W5 | yes |
| `meeting-dialogue` | W6 | yes |
| `knowledge-board` | W7 | yes |
| `results-table` | W10 | yes |
| `debrief-causes` | W11 | yes |

A **layout file** places cards on the grid by id, size and group; a **token file** holds colours, type and spacing (so a UI pack can restyle); strings are keyed (doc 18 section 5.3). The rule from doc 19 stands: about twelve cards and one layout in the prototype, because the rule is far dearer to add later.

## 13. Scope, and batch 18 (answered 7 Dec 02:04: yes to all twelve)

**Cost.** The wireframes cost no build. The shell, the evidence drawer, the command palette and the calendar screen are in slice 5 and the prototype's P7 (0.7 to 0.9 session); what the review changes is a drawer and a palette that were not specified before, and a calendar screen of its own. I put that at about **+0.3 to +0.5 net** [D], not added to the total in doc 12 until batch 18 is answered. The 3D car screen adds about **+0.4 to +0.7** [D] (a Three.js viewer with a hand-written orbit camera, the parts-kit car at close-up detail, spot picking and the clean-livery switch), and the track marks in doc 20 section 4.5 add about **+0.2 to +0.3** [D], and the code-built car body (item 12) adds about **+0.7 to +1.2** [D]. So batch 18 comes to about **+1.6 to +2.7**.

| # | Decision (batch 18, answered 7 Dec 02:04) | Recommended | Answer |
|---|---|---|---|
| 1 | Home is "this week" (a week strip, the needs-you list and five cards), not a hat, and it is where a career opens | Yes | **Yes** |
| 2 | The calendar is a screen of its own and a strip on Home; you book by dragging, by a Book button or by the keyboard | Yes | **Yes** |
| 3 | Evidence opens in a drawer on the right, one at a time, with Esc to close, and never in a nested screen | Yes | **Yes** |
| 4 | A command palette (Ctrl+K) reaches any screen, person, meeting type or action | Yes | **Yes** |
| 5 | The Continue button names the next stop and stops at the next decision; Simulate is a separate menu (to my next decision, this weekend, the next four weeks) | Yes | **Yes** |
| 6 | The race screen has non-locking quick panels (forecast, tyres, radio, data) and the pit button is always on each driver panel | Yes | **Yes** |
| 7 | The rail has twelve items in three groups (places, six hats, world), and the hat desk has one shape for all six hats | Yes | **Yes** |
| 8 | The prototype uses the wireframes marked P (section 7) and the race weekend, technical and people desks only; the other three desks come with slice 5 | Yes | **Yes** |
| 9 | Scope: about +0.3 to +0.5 session for the shell and screens, plus items 10 to 12 below | Yes | **Yes** |
| 10 | **The car and decals screen:** the decal board is the car in 3D under Sponsors, turned with the mouse, with views, zoom, spot picking and a clean-livery switch (about +0.4 to +0.7 session) | Yes | **Yes** |
| 11 | **Track marks and markers** added to the circuit asset list: a racing line that darkens with running, tyre marks, painted braking zones, pit-lane and grid markings, sector and start and finish boards (about +0.2 to +0.3 session, doc 20 section 4.5) | Yes | **Yes** |
| 12 | **A better car than the block:** build the car body in code from the views on the car sheet (nose, front and rear wing, sidepods, engine cover, halo, wheels and wheel guards), as shaped surfaces in the parts kit of doc 21, instead of grey boxes. It will match the sheet in shape and proportion, not copy the picture exactly (an exact picture-to-3D conversion is not possible), and it carries the livery texture and decal spots. Alternatives: an artist model or a CC0 car (doc 21 section 7). About +0.7 to +1.2 session, on top of item 10's viewer; timing: after the style sheet is chosen, or sooner if you say so | Yes | **Yes**, timing as your default: after the style sheet is chosen |

## 14. The screenshots: what they show, our own UI, the camera and the team-colour theme (7 Dec)

The owner sent **13 F1 Manager screenshots** and asked to "take these as samples and create our own UI, camera angle and anything useful", with "the colour scheme reflecting the team's main colour". I looked at all 13 (a wet-race contact with sparks, a street circuit in the rain, a side-by-side shot, a pit stop, a trackside view at a fast corner, two home screens, two team-management cars screens, the chassis design screen, a driver-card carousel, the team-select showroom, and a sheet of UI components and patterns). A saved image-search page came with them; it holds no extra content. **The images are another studio's and are not saved in this repo.** What follows is a structural description in my own words, the ideas we take, and what we do differently. **I have not played the game;** this is what the screens show.

### 14.1 The race view, as shown
- **Timing tower** (left): a header with the session and the lap as "n of N"; a selector with arrows that switches what the column shows (interval is shown); 20 rows of position, a small team mark, the three-letter code and a gap; the player's two drivers highlighted; a marker for the fastest lap; the word "in pit" in place of a gap.
- **Top right:** a three-tab strip and a settings button; the clock and a forecast line (minutes to rain, a rain percentage); a track panel (temperature, wetness in millimetres, rubber and grip in words).
- **Minimap:** the circuit outline with a dot per car and the selected car's number.
- **Two driver panels** (bottom corners), one per player car: the name; a column of tabs down the side (tactics, timings, telemetry and others); a lap time with **three sector bars**; a driver **confidence** meter. A second layout shows tyre wear and temperature, fuel mass and fuel in laps, energy store, and **three selectors (pace, fuel, energy) as rows of dots**.
- **Bottom centre:** play and pause, a speed multiplier, and a **camera selector** with arrows and about six position markers.
- **Pit stop:** a close view of the crew and a panel with the stop time to three decimals.
- **Camera shots seen:** a low trackside TV view, a behind-the-car chase view, a close two-car view, a high corner view, and spray with reduced visibility in the rain.

### 14.2 The management screens, as shown
- **Home:** the board's confidence, season and long-term objective, two driver cards with ratings, a standings table with Teams and Drivers tabs, a "time until race" card with a circuit picture, an **upcoming events list** with day counts, a large **Continue** button that names the next stop, and a **bottom bar of twelve icon tabs** with notification badges and the date and money beside it.
- **Cars:** two car tiles, a car analysis entry, a parts-development tile, the assigned race engineer with a one-line mood sentence ("happy with car performance"), an up-next card for the next race and a grid of numbered contribution cells.
- **Chassis design:** a list of testing hours and design-focus areas with percentages and **plus-deltas**, a centre panel explaining the wind-tunnel allowance, and a car-performance table of old and new values with "recommended" and "crucial" ticks.
- **Create a team:** a **carousel of driver cards** (photo, salary, age, a rating and three stats), with filters along the bottom.
- **Team select:** a 3D showroom with the car and the two drivers, a left panel with the objectives and the board's budget, and a strip of team logos.
- **The component sheet:** dark navy surfaces, thin outlines, cut corners, a red accent with cyan for positive, small repeated patterns (hexagons, plus signs, dots), chevron and slash accents, floating cards, a ring chart and a rating badge.

### 14.3 What we take, and what we do differently [D]

| We take (as ideas, in our own form) | Because | We do differently | Because |
|---|---|---|---|
| A **timing tower** with a selector for what it shows, a minimap and one panel per player car | Every motorsport broadcast uses them; players expect them | **Our layout, icons, type, shapes and wording.** We do not reuse their arrangement, icon set, patterns, chevron and slash motifs, or red-accent look | Our rule (doc 03): do not copy another game's art or UI |
| **Tyre, fuel and energy at a glance** with a small mode control | It answers the questions a pit wall asks | **Calm numbers**: a rounded value with a band, not figures like 59.82 percent (P5); "show more" for detail | Our rule 6 (doc 18 section 5.1) |
| **A camera selector** with named positions | Players like to choose the view | A **named shot strip** and keys, with a **director** that cuts automatically (doc 24 section 15) | Doc 24 |
| **Continue naming the next stop** and an **upcoming events list** | They are P7 already | Our **week strip** and **needs-you list** are the home, not twelve equal tabs | Section 2.2 |
| **A bottom bar of icon tabs with badges** | Familiar | Our **left rail**, twelve items in three groups, with the badge idea for the inbox | Section 4 |
| **A mood sentence** per person; **driver cards** with a few stats | It reads fast | Our confidence words and bands, and our own card anatomy (section 5) | P5, P8 |
| **A rating badge, floating cards** | Modern look | Ours come from the style sheet in section 10, not copied from the component sheet | Section 10 |
| A **pit-stop close-up** with the stop time | Players like to see the crew | Our time is shown with the crew's band and cause of a slow stop (doc 22) | Doc 22 |

**What the screenshots tell me that the reviews did not:** the race screen is dense but not locked (the two panels sit at the corners and the view stays clear); the home screen leads with the board, the drivers and the next events, as the reviews said; the design screen shows **deltas next to values**, which suits our "what changed" rule (P5), but at false precision, which we avoid.

### 14.4 The colour scheme follows the team [owner, D]
The owner's rule: **the colour scheme reflects the team's main colour.** It replaces doc 23's earlier rule (section 10) that team colours stay in the top bar and badges. How we do it safely:

1. **Source:** the team's **base colour** (doc 21 section 3), or the colour the livery gives explicitly (doc 18 section 8.6), including a player's customised livery (an option can lock the theme).
2. **Derived tokens:** the neutral surfaces are tinted a little toward the team's hue (a few percent), and the **accent** is the base colour (or the second colour) adjusted for the surface it sits on. A **token file** holds colours, type and spacing (section 12), so a pack can restyle.
3. **The contrast clamp:** for every token pair that carries text or a control, if the contrast is under **4.5 to 1** (**7 to 1** in the high-contrast theme), the *derived* token is moved lighter or darker, keeping its hue, until it passes. Text colour is never moved; a **text-on-accent** colour is chosen automatically (black or white). A **script** checks all 14 teams, three themes and every pair, and fails the checks on a miss.
4. **Hard cases:** Pallas (white), Tessaro (yellow), Penhallow (azure) and Wren (teal) (doc 21 section 3 warnings): a pale base becomes the accent on a dark surface and a border on a light surface, never a large flat fill with pale text.
5. **Status colours stay fixed.** Good, warning and bad use a semantic set with a **shape and a word** as well as a colour. If a team's hue sits too near a status colour, the status set shifts away from it, so a green team does not hide "good".
6. **Rivals keep their own chips** in the tower and tables (the base colour with the dark-base edge rule, doc 21 section 6.2). If the player's tint is close to a rival's chip, the chip gets the edge rule.
7. **The three themes stay** (dark by default, light, high contrast), each tinted. A setting turns the tint **off** for a neutral interface (accessibility and taste).
8. **All three style directions** in section 10 (A pit-wall night, B dossier, C operations room) take the tint, so the style sheet shows the same home screen in three directions **in Wren's teal** and in one pale team to show the clamp.

### 14.5 What changes in the plan [D]
- A **theme derivation function** and the **contrast script** (about 0.2 to 0.3 session, inside slice 5's shell work: P10 and the token file).
- The **camera strip** and the director belong to doc 24 (slice 3, not slice 7).
- The **race screen wireframe (W9)** keeps its regions, and gains **battle chips** on the tower, a **stance** control and a camera strip (doc 24 sections 14 and 15). The wireframes are updated after the style sheet; the owner's reactions to the wireframes, including W13, are still awaited.

## 15. Sources

- GeekMom, F1 Manager 2022 overview of the home screen and tabs. https://geekdad.com/2022/09/geekmom-f1-manager-2022-manage-your-favorite-f1-team-in-detail/
- Overtake.gg, F1 Manager 22 review, "Presentation and Menus". https://overtake.gg/news/f1-manager-22-review.743/page/presentation-and-menus.152
- The Race, F1 Manager 2024 discussion. https://www.the-race.com/gaming/f1-manager-2024-game-review-discussion/
- The Race, F1 Manager 2024 early impressions. https://www.the-race.com/gaming/f1-manager-2024-early-verdict-impressions
- TechRadar, F1 Manager 24 review. https://www.techradar.com/gaming/f1-manager-24-review
- Shacknews, F1 Manager 2024 review. https://shacknews.com/article/140757/f1-manager-2024-review-we-think-it-might-be-plan-a
- Traxion, the most important features in F1 Manager 22. https://traxion.gg/the-most-important-features-in-f1-manager-22/
- Digitally Downloaded, Motorsport Manager (PC) review. https://www.digitallydownloaded.net/?p=45287
- Windows Central, Motorsport Manager preview. https://www.windowscentral.com/motorsport-manager-preview
- WCCFTech, Motorsport Manager review. https://wccftech.com/review/motorsport-manager-review-one-race-at-a-time/amp/
