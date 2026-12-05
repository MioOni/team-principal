# 18 Experience and business: onboarding, challenge, information design, accessibility, saves, modding, platforms, price and licence

Status: draft v1, 5 Dec 2026, **batch 11 is open** (section 13, 11 items, each with a recommended answer). Design round 6, the last one before the freeze read-through. Nothing here is built. It carries out the owner's earlier answers on difficulty, saves and business (doc 12, batch 1, items 13 to 15), and fills in what those answers left open in `05-open-questions.md` (name, licence, modding, monetisation, repository visibility, data licence) and in `07-workplan.md` (slice 8 onboarding and accessibility, slice 9 desktop and release).

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source during this round (see the limits below on how) |
| **[K]** | General knowledge, not taken from a source read this round. Items marked "to verify" must be checked before they are relied on |
| **[D]** | Our design proposal. Numbers marked [D] are starting values for playtests, not facts |

Four honest limits up front.

1. **How the sources were read.** The accessibility list came through a summarising fetch. Most of the other web sources (onboarding articles, Steam and itch.io documents, Tauri documents, store pages) were read as search-result excerpts, not whole pages. Each fact taken from them is a fact in the excerpt, and the second-read list in section 15 says which ones to read in full before release.
2. **Business and legal facts change.** Store fees, revenue shares, age-rating rules and prices are what the pages said on 5 Dec 2026. Nothing here is legal or tax advice. Trademark, licence, privacy, tax and age-rating choices need a lawyer or an accountant before any public release (section 10.9).
3. **No player evidence yet.** Every onboarding, readability and price number is a design value to be tested. We have no playtesters and no analytics, and section 3.6 says why we will not add telemetry.
4. **We could not run clearance searches.** The name, trademark and Steam title searches need the live databases. Section 10.5 says how to run them; none has been run.

## 1. What is decided

| Decision | Source |
|---|---|
| Browser-first, with a Tauri desktop build later; planned for commercial release; the player never drives | [owner], doc 01 |
| Saves: autosave each race week plus manual saves, deterministic from the seed | [owner] batch 1 item 14 |
| Business: premium one-time price, English at launch, readable data files, "Team Principal" kept as the working title | [owner] batch 1 item 15 |
| Difficulty: **no selector**; the challenge is the team you pick, a plain challenge label, board patience; the AI never cheats; difficulty comes from information and realism, not from AI cheating or rubber-banding | [owner] batch 1 item 13 and batch 2 item 5 |
| Management is most of the play time: six hats, attention slots, structured-choice meetings, four delegation levels, a board that can sack you; delegation by default | Doc 08, docs 12 and 14 |
| Your estimates carry intervals; rivals are seen through ranges; reports carry bias; deep dives cost attention slots | Doc 08 section 10, doc 10 |
| A chief of staff is a hire from the start and triages the inbox | [owner] 5 Dec 11:55, docs 13 and 14 |
| A display-currency setting, dollars by default | [owner] batch 5, doc 15 |
| Fictional teams, drivers, circuits and governing body; no Formula 1 trademarks, names or logos; sponsor categories exclude tobacco, betting and alcohol | Doc 01, README, doc 15 |
| Never ship raw timing data; fit offline and ship constants; the FIA text is copyrighted, so extract facts and numbers only | Doc 06 section 13, `06a` |
| Permissive-licence code only; no copying from GPL, LGPL or AGPL projects; AI-generated drafts and other studios' artwork are reference only | Doc 02, README |
| 6 sessions a week is the build pace, used when sizes become dates (after the freeze) | [owner] batch 1 |
| The name, the code licence, modding openness, monetisation details, repository visibility and the data licence for calibration constants were still open | `05-open-questions.md` |

## 2. What the research shows

### 2.1 Accessibility baseline [S]
The Game Accessibility Guidelines "Basic" tier lists 24 unique items (28 listings, because some sit under two headings) [S]. In short:
- **Motor:** a game speed adjustment; a haptics toggle; large and well-spaced interactive elements, especially on touch screens; control sensitivity; the whole UI usable with the same input as the game; simple controls or a simpler alternative; remappable controls.
- **Cognitive:** no flickering or repetitive patterns; text prompts at the player's own pace; interactive tutorials; simple, clear language; start the game without several menu levels; simple text formatting; an easily readable default font size.
- **Vision:** high contrast between text and background; no essential information by colour alone; large and well-spaced controls.
- **Hearing:** clear subtitles for all important speech; no essential information by sound alone; separate volume controls for effects, speech and music.
- **Speech:** do not require speech input.
- **General:** ask for accessibility feedback; remember all settings; describe accessibility features in the game and on the store page; and "offer a wide choice of difficulty levels".

The last item collides with the owner's "no difficulty selector". Section 4.4 says how we meet its purpose without a selector.

### 2.2 Onboarding in complex games [S, excerpts]
- The advice that recurs across the sources is **progressive disclosure**: show a concept when the player first needs it, build on what was taught before, and teach through play. Apple's onboarding guide for games says tutorials should teach the core loop and each should introduce more complex elements that build on earlier ones [S]. A Game Developer article on the Crusader Kings III tutorial refresh says the team applied progressive disclosure and used telemetry to measure how the tutorial affected new players [S, excerpt only].
- A talk on tutorials for complex games makes the point that a complex UI can overwhelm a new player on turn one, and gives Mini Metro as an example where the **player sets the pace of UI complexity** by buying the tool wheel [S, a transcript].
- Our own warning is in doc 08 section 3: management games get a reputation for shallow, repetitive chores. Onboarding must not teach the chores first.

### 2.3 Where a browser game's saves live [S]
- Data in IndexedDB is **best-effort by default**: it stays while the origin is under quota, the device has space and the user does not clear it. The browser can evict it without asking. `navigator.storage.persist()` asks for persistent storage; Chromium grants it by a "site importance" heuristic (for example engagement), Firefox asks the user, and Safari supports it from 15.2 [S].
- Chrome research says data is rarely cleared by the browser, and the usual loss is the **user clearing site data** [S]. Chrome lets an origin use up to 60% of disk, but with "clear cookies and site data when you close all windows" the quota drops to about 300 MB, and in incognito to about 5% of disk [S]. A web app added to the home screen on mobile Safari gets a separate storage container [S].
- Consequence for us: **a browser save is never the only copy a player can keep.** Export to a file is a core feature, not an extra (section 7).

### 2.4 Steam, itch.io and the stores [S]
- **Steam:** a fee of $100 per app, recoupable once the game passes $1,000 of adjusted gross revenue; the revenue share is 30%, 25% above $10 million and 20% above $50 million, as marginal tiers on Steam sales only [S]. For nearly every indie game that is simply 30%.
- **Steam Cloud:** Auto-Cloud replicates configured files after the game exits and needs no code; the byte quota and the file-count limit per user are set in Steamworks; file names must be valid on every operating system; cross-platform saves need one root with overrides for the other systems [S].
- **itch.io:** an open revenue share, **10% by default and set by the seller from 0% to 100%**, plus the payment processor's fee (Stripe at $0.30 plus 2.9%) [S].
- **Steam Deck and Steam Machine verification:** full controller support with a default configuration that reaches all content, matching on-screen glyphs, an on-screen keyboard for text input, text at least 9 pixels high at 1280 by 800 (12 recommended), and a default configuration at 30 fps at 800p [S].
- **Age ratings:** most stores use one IARC questionnaire that produces ratings for several regions; developers reach it only through a participating store; the rating is reused across stores by its certificate id [S]. Participation is free at the point of use [S]. Germany requires a rating for a game to be offered to German customers on Steam [S]. PEGI announced in June 2026 an expansion of its criteria with interactive risk categories, rolled out gradually in version 11 of the IARC questionnaire [S].
- **Comparables:** F1 Manager 2024 (Frontier, 23 July 2024) was listed on Steam at $34.99 in the pages read, with a 70% sale to $10.49 recorded in May 2025; it supports Steam Cloud and partial controller support, and Steam lists it as Playable on Steam Deck, not Verified [S]. A price site shows PEGI 3 for it [S, weak]. Football Manager sells its in-game editor as a separate add-on ($8.99 for the 2026 edition in the page read, with Overwhelmingly Negative reviews of the editor add-on) and runs a Steam Workshop for tactics and for league and data updates [S]. Motorsport Manager 2 is announced for Steam in 2027 with full mod support (doc 08). We found no price for it.

### 2.5 Tauri on three operating systems [S]
- Tauri uses the system webview: **WebView2 (Chromium) on Windows, WKWebView (WebKit) on macOS, WebKitGTK on Linux** [S]. WebView2 comes with Windows 11, and the Tauri installer makes sure it exists on older Windows [S].
- On macOS, signing and notarization are needed to avoid the "damaged" warning on a downloaded app [S]. Windows signing is separate; unsigned Windows installers can be blocked by SmartScreen [S, a developer's account].
- Steam integration from Rust: the `steamworks` crate (bindings to the Steamworks SDK, MIT and Apache, loading the SDK library at run time) exists, version 0.13.0 dated 14 April 2026 [S]. **We have not tested it inside a Tauri app.**
- The project's tests run in Chromium. That matches Windows only. macOS and Linux builds run WebKit, so the same page can behave differently there [S, K].

## 3. Onboarding and the first season [D]

### 3.1 Principles
1. **The first hour is play, not reading.** The player reaches a first race start in about 15 minutes of play [D, playtest target].
2. **Disclose by need.** A concept is explained the first time its screen or event appears, in two or three sentences, with a "show me" link and a dismiss.
3. **The player sets the pace.** Learning is optional and skippable; nothing is locked.
4. **Delegation is the scaffold.** We already have four delegation levels and a chief of staff from the start. The guided path uses them, so there is no second system to build.

### 3.2 The choice at the start of a career
A plain first-run screen with three options: **Learn as you go** (recommended), **I know this genre** (briefings off, delegation as the player sets it), and **Skip everything** (also hides the chief of staff's tips). The choice can be changed later in settings. It is not a difficulty setting and it does not change any rule.

### 3.3 Learn as you go: the guided first season
- The chief of staff speaks the briefings. A briefing is a card of at most about 40 words, one small diagram or an annotated screenshot of the live screen, and two buttons (Got it, Show me).
- **Hats are handed over in a sequence.** At the start of a career every hat except race day sits at **Delegate**. At set moments the chief of staff offers a hat: "Do you want to take the technical hat yourself?" Taking it moves it to the level the player picks. Declining leaves it delegated, and the offer returns after the next race. The order is race day, the car and setup, people, money and sponsors, media, politics (the sixth hat). It is the order in which a first season needs them [D].
- **The first three weekends carry about ten briefings**: the first practice session and its run plan, qualifying and the policy card, a race-day card, the first debrief, the first one-to-one meeting, the first board report, the first development project, the first sponsor choice, the first press moment, the first contract expiry. Each fires once.
- **The prologue is a normal first weekend.** It is not a separate mode, not a scripted scenario and not a second save type. The seed is a normal seed; the briefings are the only difference. This keeps the cost to content, not to engine code.
- **The briefings library** (a screen) lists every briefing seen, so a player can reread one.
- The guided path never hides information from the player that a Hands-on player would see in the same screen. It only hands the work to a delegate, and a delegate's report carries the usual bias (doc 08 section 10). That is part of playing the game, not an easy mode.

### 3.4 Tools that stay in the game
- **"Explain this"** on every number and every card: where the figure comes from, how old it is, how wide its band is, and what would sharpen it (a deep dive, a test, more laps). For lap-time causes it opens "why am I slow?" (doc 17 section 11).
- **A glossary** of about 250 terms generated from the data (each UI term has an id, a short line and a longer one). Any term in the text links to its entry. Real F1 words are used where the audience knows them (undercut, DRS, parc fermé) and are still in the glossary.
- **"What changed since last visit"** on the home screen, so a returning player does not have to read the whole inbox.
- **Inbox triage by the chief of staff** with the quality of that hire (doc 14 section 3.2).

### 3.5 What we do not do
No forced tutorial level, no locked features, no modal walls of text, no pop-ups during a race apart from the cards we already designed, no unskippable cut-scenes.

### 3.6 No telemetry
There is no backend, so there is nothing to send telemetry to (section 9.4). For playtests we write a **local playtest log** in the save folder: time per screen, briefings dismissed, cards skipped, the skip rate of meetings (the "management turns into menu chores" risk in doc 07). The player can export it and send it to us if they choose. It holds no personal data. This avoids privacy law questions and an account system, and it still gives us the numbers the Crusader Kings team used telemetry for, on the playtests we run ourselves.

### 3.7 Playtest targets [D]
First race start within 15 minutes of play; at least 80% of testers finish the first weekend without opening settings or asking for help; a tester can name three of their own levers after season 1; the meeting skip rate stays below 50% after season 2. All are values to test, not facts.

## 4. Challenge without a selector [owner decided; details D]

### 4.1 What the owner decided
No difficulty selector. The challenge is the team you pick, a plain challenge label, board patience, and an AI that never cheats. Difficulty comes from how much you see and how fast it sharpens.

### 4.2 The challenge label [D]
Each of the ten set teams and the founder's 11th team gets a label computed from data and shown on the team-pick screen with its main reasons: **Contender, Midfield, Underdog, Backmarker, Founder.** The label is a function of the starting tier, the budget against the grid, the car, the driver pair, the facilities and the board's objective. It is a description, not a setting. Board patience follows from the team's tier and objective (doc 13) and is shown in words.

### 4.3 Information difficulty
How wide your estimates start and how fast they narrow depends on staff quality, time and effort (doc 08 section 10), not on a toggle. A weak team has a weak scouting department and sees blurrier rivals. That is the same rule for every team, including the AI teams.

### 4.4 Assists: timing, not rules [D]
The Game Accessibility Guidelines ask for a wide choice of difficulty levels. We meet the purpose (a player who needs more time or less pressure can play) with **assists that change timing only, never rules or outcomes**:
- Auto-pause on every decision card (on by default in Learn as you go).
- Race speed from slow to fast-forward (already designed).
- Card deadline length at ×1, ×1.5 or ×2.
- Delegation levels, per hat and per car (already designed).
- Reminders on or off for expiring contracts and deadlines.

None of these changes the physics, the AI, the money or the board. A career that used assists is not marked, because nothing about its outcomes differs.

## 5. Information design and UI language [D]

### 5.1 Eleven rules for how a number appears
1. **True values stay hidden; the screen shows an estimate with a band** (doc 08 section 10). Exact figures appear only where the real game would be exact: lap times, gaps, positions, money in the bank, contract terms.
2. **A confidence word goes with every band**: Sure, Likely, Rough, Guess. The word comes from the band's width relative to the typical spread of that quantity. Example for a car's pace against the field: within ±0.05 s is Sure, ±0.15 s is Likely, ±0.4 s is Rough, wider is Guess. These are starting values.
3. **Three levels of detail**: the headline (one line), the card (a few lines and the actions), the evidence (tables and the "why"). Screens open at the card level.
4. **Every number can say how old it is** ("as of lap 23", "as of Tuesday").
5. **"Explain this"** on any number (section 3.4).
6. **No false precision.** An estimate is rounded to its band; a measurement keeps its precision.
7. **Deltas carry a sign and a unit**, and a colour only together with a sign or an arrow.
8. **Units**: metric by default (km/h, °C, kg) with a setting for miles and Fahrenheit; currency by the existing setting.
9. **One glossary, one icon set, one name per thing.** A part, a person or a concept has exactly one name in the UI, and the glossary says what it is.
10. **The engineer speaks plainly** and states the band, and the radio truth rule holds (doc 17 section 10): a message is built from the true state with a stated band.
11. **Density is chosen by the player.** A "compact" and a "comfortable" layout, text scale 80 to 200% (section 6).

### 5.2 Screen structure [D]
Layouts come from the owner's mockups at slice 5; the rules are fixed now. The top bar always shows the date, the bank balance, the board's mood in words and the inbox count; the six hats are the main navigation; a screen has at most about seven groups; the attention slots are visible wherever a decision would spend one; a card never needs more than one scroll.

### 5.3 Language [D]
- **English at launch, British spelling** (tyre, kerb, programme), because the documents and the sport's register already use it.
- **Plain, short, active sentences.** Real jargon is allowed where the audience knows it and the glossary defines it.
- **Strings live in a keyed table from the first screen**, and templates use `Intl` for numbers, dates and plurals [K]. This costs almost nothing now and leaves localisation possible later, which stays in the parking lot.
- Generated text (radio, media, meeting replies) is built from templates and state, never from a language model (doc 08 section 6).
- A text length check in the tests catches strings that overflow their card at 200% scale.

## 6. Accessibility [S baseline; D design]

The table maps the Basic tier's 24 items to the game. "Yes" means the design already satisfies it.

| Guideline (short) | Status | How |
|---|---|---|
| Game speed adjustment | Yes | Race speed and the pause behaviour |
| Haptics toggle | Not applicable | The game has no haptics |
| Large, well-spaced controls | Planned | 44 px touch-size targets when touch arrives; at least 28 px on desktop [D, K to verify against WCAG] |
| Control sensitivity | Not applicable | No analogue controls |
| UI usable with the gameplay input | Yes | The UI is the gameplay |
| Simple controls | Yes | Mouse and keyboard, one-click cards |
| Remappable controls | Planned | Keyboard shortcuts remappable in settings |
| No flicker or repetitive patterns | Planned | No flashing effects; "reduce motion" setting (camera shake, transitions); flashes kept under three per second [K, to verify] |
| Text at the player's own pace | Yes | All text is on screen; the radio log stays visible; no timed text, and deadlines scale with the assist |
| Interactive tutorials | Yes | Briefings (section 3) |
| Simple, clear language | Yes | Style rules (section 5.3) |
| Start without several menus | Planned | A **Continue** button on the title screen loads the latest save; a new career is three clicks |
| Readable default font | Planned | Body text 16 px at 100%; scale 80 to 200%; the Steam Deck minimum is 9 px and 12 recommended [S] |
| High contrast | Planned | Contrast of at least 4.5:1 for body text and 3:1 for large text [K, to verify]; a high-contrast theme; a script checks every theme colour pair in the tests |
| Colour never alone | Planned | Team colours with team codes and car numbers; tyre compounds with letters; flags with shapes; heat and wear with labels |
| Subtitles for important speech | Yes | Radio is text first (doc 17 section 10) |
| No essential information by sound alone | Yes | Every audio cue has a visual |
| Separate volume controls | Planned | Effects, radio, music |
| Do not require speech | Yes | There is no speech input |
| Ask for feedback | Planned | A feedback link in settings and on the store page |
| Remember settings | Planned | Settings are saved separately from careers |
| Describe features in the game and on the store page | Planned | An accessibility screen in settings; a store-page paragraph |
| Wide choice of difficulty levels | **By design, differently** | No selector; the challenge label, delegation and the timing assists (section 4.4) |

Additions:
- **Colour-blind safety** is tested, not assumed. A script simulates the three common colour-vision deficiencies on every pair of team liveries, tyre colours and chart series, and fails if two things that must be told apart fall below a distance threshold [D]. Fictional team colours are chosen with this test from the start of slice 8.
- **Keyboard-only play** of every management screen; a visible focus ring; a logical focus order. A test walks every screen by keyboard.
- **Screen readers.** Management screens, the timing tower and the radio log are DOM text with labels, so a screen reader can read them. **The 3D race view cannot be made fully accessible in version 1**, and we say so on the store page rather than imply otherwise [D].
- **Photosensitivity.** The race start lights and any flash effects stay under the flash threshold [K, to verify].

## 7. Saves [owner decided the core; the rest D]

### 7.1 What a save is
A save is a **full state snapshot**, not only a seed. It holds a header (save version, build, seed, date, team, era, challenge label, playtime, a thumbnail), the world state (people, contracts, money, projects, designs, relationships, history), the state of every random stream, and, if the player stopped inside a weekend, the full state of the session. Settings are stored separately.

### 7.2 Autosave, manual saves, suspend
- **Autosave** at the start of every race week (before the player decides anything) and after the race result. **Three rolling autosaves** per career, plus **one archive autosave at the start of each season** that is kept, so a player can go back a season.
- **Manual saves**, named, unlimited within the storage quota.
- **Suspend**: closing the tab or app inside a session saves the whole session state and resumes exactly. This needs the sim state to be plain data (no closures); the test in section 12 enforces it.
- Autosave runs in the worker and must not drop a frame; the target is under one second [D].

### 7.3 Determinism: what we promise
The owner's rule is "deterministic from the seed". The honest scope:
- **Same build, same engine: exact.** The same inputs give the same race and the same weeks.
- **Reload does not re-roll luck [D rule].** Random outcomes are drawn from a hash of (seed, entity, event), not from a single global sequence. Reloading a save and making the same decision gives the same result, so a player cannot reroll an event by reloading, and changing an unrelated decision does not change a separate event's outcome. This extends the separate random streams of docs 13 and 17.
- **Across engines: not promised.** The ECMAScript specification leaves the results of functions such as exp, pow, sin and cos implementation-approximated [K, to verify]. Tauri uses a Chromium engine on Windows and WebKit engines on macOS and Linux (section 2.5), so a replay file made on one system could drift on another in the last digits, and a chaotic sim turns a last-digit difference into a different race. Loading a save is unaffected, because the save holds the full state.
- **The cast generator is the exception.** The frozen seeded cast generator uses integer and basic IEEE arithmetic only, so every engine produces the same world from the same seed. A golden-hash test pins it.
- If shared replays or seed challenges prove important, a small deterministic maths module for the transcendental functions would give cross-engine replays for about 0.5 to 1 session. Not planned for version 1.

### 7.4 Where saves live
| Build | Storage | Notes |
|---|---|---|
| Browser | IndexedDB (through a promise wrapper), compressed with the browser's gzip stream [K, to verify support] | Ask for persistent storage at the first manual save, from a user gesture; do not re-ask after a refusal [S]. Show the quota with `navigator.storage.estimate()` and warn at 80% [S] |
| Browser, safety net | **Export and import of a save file** (`.tpsave`) | A visible "last exported" note and a nudge after a few weeks of play. On Chromium the file picker lets the player save straight to a file [K, to verify] |
| Desktop | Files in the app data folder, written to a temporary file and renamed | Steam Auto-Cloud root points at a `cloud` folder (below) |
| Steam | **Steam Auto-Cloud** over the desktop save folder | Manual saves and the latest autosave only, so the file count and bytes stay inside the quota we set; settings, logs and archives are excluded. Quota and file limit are set in Steamworks [S]. Start with about 100 MB and about 100 files [D] |

Size budget: a save after ten seasons stays under about 5 MB compressed [D]. Per-lap detail is kept for the latest few races only; older results are stored as compact summaries.

### 7.5 Versions and safety
- An integer **save version** and a chain of small migration functions (n to n+1). The tests keep a **golden save from every release** and load each one.
- A save from a newer build refuses to load, with a clear message.
- The header lists the **data packs** in use and their hashes (section 8); loading warns if one is missing.
- A checksum on every file; on a failed checksum the game offers the previous autosave. Desktop writes are atomic by rename; IndexedDB writes are transactions [S, K].

### 7.6 Replays and seed sharing
- No video replays. A **race replay** is the seed plus the player's decisions plus a checkpoint every few laps. It is exact on the same build and engine (section 7.3).
- The new-career screen shows the seed as a short code. A **challenge code** is the seed plus the team plus the build. There are no leaderboards, because there is no backend.

## 8. Modding and data openness [D]

### 8.1 Position
Everything in the game is fictional and we ship no real names. We do not stop players making data packs for their own copy, and we do not host or distribute them in version 1 (no Workshop). Whether a pack with real names is lawful is the pack author's matter, and the terms say so [K; a lawyer reads the terms in slice 9].

### 8.2 What is open in version 1
- **Data files are readable JSON** (owner, batch 1 item 15). Era bundles, tracks, name lists, livery colours, sponsor lists, the calendar and the glossary strings sit in a `data/` tree.
- **Data packs.** A folder (desktop) or a dropped file (browser) overrides items by id. The pack goes through the same validation as our own data (`validate-data`), and errors appear in plain words with the file and the field.
- **Open and cosmetic:** names, colours, liveries, calendar, track files (with the track conversion tool documented), sponsor and media-outlet lists, strings.
- **Open but marked:** physics and balance constants can be read and edited. A save made with edited rules is labelled **Modified rules** in the career summary. The label does not change anything else.
- **Not open:** code. No scripts, no plug-ins in version 1. A script could break determinism, read or write what it should not, or call the network.
- **No in-game editor.** Football Manager sells one as a paid add-on and the add-on's reviews are overwhelmingly negative [S]; editing a live save would also undo the information model and the "AI never cheats" promise. A developer-only sandbox editor for the owner stays outside the game.
- **Steam Workshop** is a post-launch candidate; Football Manager uses it for tactics and for league and data updates [S].

### 8.3 Safety of packs [D]
Packs are data only. Strings are plain text and always escaped on display. A pack cannot fetch anything. Images come from the pack folder with a size limit. The loader parses in a worker with limits on file size and depth. A pack that fails validation is not loaded.

### 8.4 Market note
Motorsport Manager 2 promises full mod support from day one (doc 08). We will not match that in version 1. Data packs and readable files give the customisation players expect, at a cost we can carry.

## 9. Platforms and performance [D]

### 9.1 What version 1 supports
- **Browser:** the latest two versions of Chrome and Edge; best effort for Firefox and Safari. WebGL2 required [K]. Mouse and keyboard.
- **Desktop (Tauri):** **Windows first** (WebView2 is the same engine we test in). macOS and Linux builds follow when a WebKit test pass exists (section 9.3).
- **Not in version 1:** phones, tablets and touch layouts; controllers. The management UI is dense and built for a mouse, and a controller layout is a project on its own.
- **Steam Deck:** aim for **Playable, not Verified**. Verified needs full controller navigation and an on-screen keyboard [S], which we do not plan. Our planned text sizes (16 px body) would pass the text rule [S]. F1 Manager 2024, from a large studio, is also listed as Playable [S]. Whether Steam Input's mouse emulation can count as a default configuration for the Verified review was not checked.

### 9.2 Performance budget (placeholders to measure in the slice 2 and 3 benchmarks) [D]
- Reference minimum: a 4-core CPU from about 2018, 8 GB of memory, an integrated GPU with WebGL2, a 1366 by 768 window. The owner's device frame rate (the slice 0 render spike) is still unread.
- The race sim runs in a worker; a full race fast-forwards at 64 times real time or better with 20 cars.
- Strategy Monte Carlo (P10, P50, P90, doc 17 section 12) returns in under two seconds.
- A weekly world step finishes in under 200 ms; an autosave in under one second without a dropped frame.
- Memory under 1 GB for the tab.

### 9.3 Three engines
The sim code is the same everywhere. Rendering, WebGL and timing differ by webview (section 2.5). Risks and what we do:
- **Test matrix.** Add WebKit to the Playwright runs as soon as the owner's machine or a CI service has it. **This workspace has Chrome only and no network to fetch a WebKit build**, so the matrix cannot be built here (slice 9).
- **WebGL on WebKitGTK** can be slower or less reliable than Chromium [K, to verify]. The quality setting and the flat-map fallback (built only if the benchmark requires it) are the hedge.
- Keep the Steam build on Windows first, and treat macOS and Linux as separate release decisions.

### 9.4 No backend, offline by default
Version 1 has **no server, no account, no network call during play.** The browser build works offline after the first load (a service worker caches the files) [K]. The desktop build makes no call except an optional update check. This removes hosting cost, privacy duties, and cheating questions, and it means **no leaderboards, no cloud saves except Steam's, and no telemetry**. A test asserts that a full session makes no network request.

### 9.5 Updates
Browser: a new build loads on the next visit and the save migrations run. Steam: Steam delivers updates. Other desktop downloads: the Tauri updater, which needs update signing keys [S]; decide in slice 9 whether we ship outside Steam and itch.

## 10. Business and legal [D, S, K]

### 10.1 Price and monetisation
- **One premium price, one time.** No microtransactions, no ads, no loot, no season pass (owner, batch 1 item 15).
- **No paid add-on at launch.** If the game sells, the natural first expansion is **era 3** (the 2026-style formula, in the parking lot): a real new rule set, a new data bundle and new content, not a skin.
- **Price band:** about $20 to $30 USD with regional pricing, to be fixed at the store-page stage after reading the comparables again. The only comparable price found is F1 Manager 2024 at $34.99 with deep sales (section 2.4); the new Motorsport Manager's price was not found. A solo project with no licence and a smaller scope sits below the licensed game [D, a judgement, not a fact].
- Stores discount; plan for a launch discount and 50 to 70% sales later.

### 10.2 Distribution [D]
- **Browser demo, free:** the **first season** with any of the ten set teams, hosted on our own page and embedded on itch.io. At the board's end-of-season-one review the game offers the full game. A **demo save imports into the full game**, which turns a finished demo into a continued career instead of a restart.
- **The full game as desktop builds** on **Steam** (primary) and **itch.io** (secondary). No DRM beyond what the stores provide; no anti-piracy work in version 1.
- **Why not a paid browser build:** selling it means accounts, keys and a server, which section 9.4 rules out.
- itch.io pages embedding an HTML5 game run it in an iframe, and storage there can behave differently from our own page [K, to verify]. The demo build is tested on itch.io before the demo is announced.

### 10.3 Costs and cuts of the stores [S]
Steam: $100 per app (recouped after $1,000 of adjusted gross revenue), 30% of sales. itch.io: 10% by default (the seller sets it) plus the processor's fee. We have not read Steam's release checklist, the "coming soon" page timing or the review turnaround; read the Steamworks release steps at the start of slice 9.

### 10.4 Who sells, and where
**Open for the owner.** To sell on Steam or itch.io the seller is a person or a company with tax and bank details, and the seller's country decides tax forms, VAT handling and withholding [K]. Whether the owner sells personally or through a company, and in which country, needs an accountant. This is not a design question and the design does not depend on it.

### 10.5 The name
"Team Principal" is a working title. It is the real title of the job, so it is **descriptive**, likely to be hard to protect as a mark and likely to collide with existing titles [K, to verify]. The clearance process, at the end of slice 8 [D]:
1. Draw a shortlist of about ten candidate names. Avoid "F1", "Formula 1", "Formula One" and the names of other games and series.
2. For each: search Steam and itch.io, the common app stores, a web search, domain and social handles, and the trademark databases (EUIPO's TMview and the national offices of the owner's country and the United States; WIPO's Global Brand Database) [K].
3. Keep the working title unless a name clears and is clearly better. A distinctive name is easier to protect than a descriptive one.
No name search has been run in this round.

### 10.6 Code licence and repository
Options: (a) **all rights reserved** (today); (b) **source-available** under a non-commercial or delayed-open licence [K]; (c) **open core**, with the engine open and content closed; (d) fully open source with paid builds.
**Recommended: (a) until the first public release**, with the repository **private** (it is private now [S, GitHub check, 5 Dec 2026]). It is easier to open later than to close. Alongside it:
- A `THIRD_PARTY.md` listing every dependency, vendored file and font with its licence, and a check in `scripts/check.sh` that fails on a file without a licence record. Permissive licences only.
- The Steamworks crate is MIT and Apache but loads the proprietary Steamworks SDK library [S]; the SDK's own terms apply to the Steam build.
- AI-generated images stay reference only (doc 05); shipped art is made in code, by an artist, or from licensed packs.

### 10.7 Data licence for calibration constants
The open item from doc 05: FastF1's code is MIT, but the timing data behind it comes from live timing that is unofficial. Our approach:
- **Fit offline and ship only our own fitted constants, never raw data.**
- A **provenance table** in the repository lists each constant, its source, how it was fitted and when, so a lawyer can judge each source separately.
- Facts and numbers from the dissertation and the FIA text are used as facts. We do not reproduce text or use FIA marks. A **Credits and sources screen** in the game names the public sources honestly.
- The lawyer's read of this table is a slice 9 task. Constants with a doubtful source are replaced by design values and relabelled [D].

### 10.8 Privacy
With no backend and no telemetry, no personal data leaves the device (section 9.4). A short privacy page states that, and any later feedback form or crash reporter would need a policy first [K].

### 10.9 Age rating and content
- Use the **IARC questionnaire** through the first store we publish on (Steam), which also covers the stores that reuse its certificate; Germany needs the rating for Steam sales there [S].
- Expected content: motor racing, sporting crashes without gore, no gambling, no real-money purchases, no online play, no betting, tobacco or alcohol sponsors (doc 15). Injuries appear as text, never as images, and death is not modelled in version 1 [D]. The questionnaire decides the rating; a price site shows PEGI 3 for F1 Manager 2024 [S, weak], which is a guess for ours, not a result.
- The PEGI interactive-risk expansion (June 2026) arrives through the questionnaire's later versions [S]; answer it as asked at the time.

### 10.10 The legal read
One lawyer's read before any public release, covering: the name, the end-user licence and terms for packs, the privacy page, the data provenance table, fonts, music and sound licences, the team-colour and sponsor-name clearance already on the list, and the steward and person-name clearance. The read is a slice 9 task and a cost the owner should plan for.

## 11. Plan impact [D]

| Item | Slice | Size (sessions) |
|---|---|---|
| Briefings engine, glossary, "explain this", the guided path content and the first-run screen | 5, 8 | 1.5 to 2.0 |
| Information components: band bars, confidence words, three-level cards, units, "as of" stamps | 4, 5 | 1.0 to 1.5 |
| Accessibility pass: text scale, themes, reduced motion, keyboard traversal, remapping, colour-blind palette and its test, labels for DOM screens | 8 | 1.0 to 1.5 |
| Save system: IndexedDB, versions and migrations, export and import, persistent storage, quota, suspend, keyed draws | 2b, 3, 9 | 1.5 to 2.0 |
| Data packs: loader, validation reuse, pack manager | 8, 9 | 0.5 to 1.0 |
| Determinism tests: cast golden hash, serialise and resume mid-race, reload and keyed draws | 2, 3 | 0.5 |
| Desktop extras: WebKit test matrix, Steam Cloud and Steamworks spike, signing and notarization, updater decision | 9 | 1.0 |
| Demo build (first season) and its itch.io embed test | 9 | 0.5 |
| Store pages, IARC, name clearance, third-party licence list, lawyer's read (mostly the owner's time and money) | 8, 9 | 0.5 |
| **Total** | | about 8.0 to 10.5, of which about 3 was already in the plan (slice 8's onboarding and accessibility, slice 9's saves on disk and release prep) |

Net new work is about **+5 to +7.5 sessions** (midpoint about +6). The release candidate estimate becomes about **68 to 86.5 sessions** (was 63 to 79), or about 11.3 to 14.4 weeks at six sessions a week. These sizes stay placeholders until the freeze.

If the plan has to shrink, **the first cuts are**, in order: the demo build (use a link to the full browser build under a playtest banner), data packs beyond names and colours, the briefing library screen, the season-start archive autosaves, the race replay file, the colour-blind script (test by eye), the compact layout, and the "modified rules" label.

## 12. Tests (design) [D]
1. **Save round trip:** save, load, compare the full state for equality, in the browser store and the file store.
2. **Migration chain:** load the golden save from every earlier version and advance it one week.
3. **Corruption:** a damaged file falls back to the previous autosave with a message.
4. **Quota:** a full store leaves the previous save intact and tells the player in words.
5. **Suspend and resume:** serialise mid-race at lap N, restore, finish, and compare with the uninterrupted run exactly (same engine).
6. **Keyed draws:** reloading and repeating a decision gives the same event outcome; changing an unrelated decision leaves a separate event's outcome unchanged.
7. **Cast generator:** a golden hash of the generated world for a set of seeds.
8. **Data packs:** a malformed pack, an oversized pack and a pack with markup in a string are all rejected or escaped, with plain-language errors.
9. **No network:** a scripted full session in the browser makes zero outbound requests.
10. **Colour-blind pairs:** every pair of liveries, tyre colours and chart series is above the distance threshold under three simulated deficiencies.
11. **Contrast:** every text and background pair in each theme meets the ratio.
12. **Text scale:** at 200% no card overflows or hides an action (a screenshot check on every screen).
13. **Keyboard traversal:** every screen is reachable and operable with the keyboard, with a visible focus.
14. **Briefings:** each briefing fires once, can be dismissed, appears in the library, and is off when the player chose "I know this genre" or "Skip everything".
15. **Glossary coverage:** every glossary key used in the strings has an entry and every entry is used.

## 13. Decisions (batch 11, open)

1. **Onboarding.** A first-run choice of Learn as you go (recommended), I know this genre, or Skip everything. In the guided path every hat except race day starts at Delegate and the chief of staff offers the hats one by one; briefings of at most about 40 words with a library; "Explain this" on every number; a glossary; no forced tutorial level; the prologue is a normal first weekend. **Recommended: yes.**
2. **Challenge and assists.** Keep no difficulty selector. The challenge label (Contender, Midfield, Underdog, Backmarker, Founder), board patience, delegation, and **assists that change timing only** (auto-pause on cards, race speed, card deadline length, reminders). Nothing about outcomes changes and careers are not marked. **Recommended: yes.**
3. **Information and language.** The eleven rules of section 5.1: estimates with bands and confidence words, three levels of detail, "as of" stamps, no false precision, one glossary; English with British spelling; keyed strings from the first screen so localisation stays possible. **Recommended: yes.**
4. **Accessibility.** Meet the Basic tier as mapped in section 6 (text scale 80 to 200%, high-contrast theme, reduced motion, colour never alone, a tested colour-blind-safe palette, remappable keys, volume sliders, keyboard-only play); screen-reader support for the management screens and the timing tower and radio log, and an honest note that the 3D race view is not accessible in version 1. **Recommended: yes.**
5. **Saves and cloud saves.** Full-state saves; three rolling autosaves plus a kept archive at each season start plus unlimited manual saves; suspend mid-session; export and import of a save file with a persistent-storage request at the first manual save; reload does not re-roll luck (keyed draws); exact on the same build and engine, cross-engine replays not promised, the cast generator exact everywhere; Steam Auto-Cloud for Steam, and no server of our own. **Recommended: yes.**
6. **Modding.** Readable data files and **data packs** (names, colours, liveries, calendar, tracks, sponsors, strings) validated on load; constants editable but the save is labelled Modified rules; no code mods; no in-game editor; no Workshop at launch. **Recommended: yes.**
7. **Platforms.** Desktop browsers with mouse and keyboard; Tauri on Windows first, macOS and Linux when a WebKit test pass exists; no phones, tablets or controllers in version 1; Steam Deck aimed at Playable; no backend, no accounts, no telemetry, offline after the first load; a local playtest log the player can export. **Recommended: yes.**
8. **Distribution.** A free browser demo of the first season (with demo saves importing into the full game); the full game as desktop builds on Steam and itch.io; no DRM beyond the stores'. **Recommended: yes.**
9. **Price and monetisation.** One premium price in a band of about $20 to $30 with regional pricing, fixed at the store-page stage; no microtransactions, ads or loot; no paid add-on at launch, with era 3 as the first paid expansion if the game sells. **Recommended: yes.**
10. **Name and licence.** Keep "Team Principal" as the working title and run the clearance process of section 10.5 at the end of slice 8, avoiding F1, Formula 1, Formula One and other games' names; all rights reserved until the first public release; the repository stays private until a release candidate; a third-party licence list with a check; a data provenance table; a credits and sources screen; one lawyer's read in slice 9. **Recommended: yes.**
11. **Age rating and content.** Use the IARC questionnaire through Steam; injuries as text only and no deaths modelled in version 1; no gambling, tobacco or alcohol sponsors (already doc 15). **Recommended: yes.**

**Owner-side items, not design decisions:** who sells the game and from which country (section 10.4); a copy of `three.module.min.js` or allowing package installs before slice 2; the slice 0 frame-rate reading from your device; whether era 1 keeps the default of one mandatory rookie FP1 per car.

## 14. Risks

| Risk | Why it matters | What we do |
|---|---|---|
| A browser save is lost when the user clears site data | A long career is hours of play | Export and import, a visible last-exported note, a persistent-storage request, a quota warning |
| Cross-engine drift in replays and seed challenges | Tauri uses three engines | Full-state saves, a cast golden hash, no cross-engine promise; a small deterministic maths module if sharing matters |
| WebKit behaves differently from the Chromium we test | macOS and Linux builds could break or run slowly | Windows first; a WebKit matrix in slice 9; a quality setting |
| Onboarding that teaches chores first | Rival games lose players there | Hats start delegated, briefings by need, a first race in about 15 minutes |
| Accessibility claims we cannot keep | Players depend on the store page | The 3D race view is stated as not accessible; each claim has a test |
| The name is descriptive and crowded | Hard to protect, easy to confuse with other titles | Clearance shortlist before the name is used on a store page |
| The data licence for constants is unverified | Could block a commercial release | Provenance table, ship constants not data, replace doubtful ones, a lawyer's read |
| Motorsport Manager 2 arrives in 2027 with mod support | Same audience, bigger mod promise | Our difference is the physics link and the attention model (doc 08); readable data and packs cover the basics |
| No telemetry means thin playtest signal | We cannot see how strangers play | A local log players can export; watch testers in person; small, structured playtests |
| Steam's and the stores' rules change | Fees, rating rules and verification criteria move | Re-read the Steamworks pages at the start of slice 9 |

## 15. Sources

- Game Accessibility Guidelines, Basic tier (read through a summarising fetch): https://gameaccessibilityguidelines.com/basic/
- Steamworks documents: Steam Direct fee (https://partner.steamgames.com/doc/gettingstarted/appfee), Steam Cloud and Auto-Cloud (https://partner.steamgames.com/doc/features/cloud and https://partner.steamgames.com/documentation/cloud), Steam Deck and Steam Machine compatibility (https://partner.steamgames.com/doc/steamdeck/compat and https://partner.steamgames.com/doc/steamhardware/compat), age ratings in Germany (https://partner.steamgames.com/doc/gettingstarted/contentsurvey/germany). Read as search excerpts.
- Steam revenue share tiers: Fortune on the October 2018 agreement change and a Steam fee explainer (https://fortune.com/2018/12/01/steam-valve-developer-revenue-agreement/, https://presskit.gg/field-guides/how-much-does-steam-take, https://www.steampageanalyzer.com/tools/steam-fee-calculator). The $1,000 recoup rule: Game Developer and the Steamworks page in Traditional Chinese.
- itch.io: open revenue sharing and payments (https://itch.io/docs/creators/payments, https://itch.io/updates/open-revenue-sharing).
- Browser storage: MDN Storage quotas and eviction criteria, MDN Storage API, web.dev Persistent storage and Storage for the web.
- Tauri: macOS code signing (https://v2.tauri.app/distribute/sign/macos/), Windows code signing (https://v2.tauri.app/distribute/sign/windows/), webview versions (https://v2.tauri.app/reference/webview-versions/), and two developer write-ups on signing and releases (dev.to); `wry` (Apache-2.0 and MIT); the `steamworks` crate (docs.rs, 0.13.0).
- Onboarding: Apple's "Onboarding for games"; Game Developer, "Refreshing the Crusader Kings III tutorial mode through optimized UX"; a talk on tutorials for complex games (a transcript on amara.org); two UX articles on progressive disclosure. Read as excerpts.
- Age ratings: the IARC site and FAQ (globalratings.com), Xbox age-rating documentation, USK on IARC, the PEGI briefing of June 2026 (better-internet-for-kids.europa.eu), Game Developer on the cost of ratings.
- Comparables: SteamDB and Steambase pages for F1 Manager 2024 (price history, features, Steam Deck status); the Steam store pages for the Football Manager In-Game Editor; a Steam Workshop article for Football Manager 27 (allthings.how). Prices change; see the date above.
- Docs 01, 02, 03, 05, 06, 07, 08, 12, 13, 14, 15 and 17 for the decisions this doc builds on.

**Second-read list before release:** Steamworks release checklist and review timing; Steam Deck Verified with Steam Input mouse emulation; the PEGI criteria expansion in full; WCAG contrast, target-size and flash thresholds; ECMAScript maths-function wording and the real cross-engine behaviour (a WebKit test); the CompressionStream and file-picker support tables; the itch.io iframe storage behaviour; the full Crusader Kings III tutorial article; trademark databases for the name shortlist.
