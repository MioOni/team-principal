# 08 — Management design

Status: draft v1, 1 Dec 2026. Decisions accepted by the owner the same day: the re-plan in section 12, structured-choice meetings (section 6), and a board that can sack you (section 14). Written after Ndari said most of the play time will be management: what a technical director and team
principal really do, staff and morale, meetings with staff and drivers, performance. It uses research on the real jobs and on what
players criticise in F1 Manager and Motorsport Manager. Physics hooks refer to `06-physics-research.md`, slices to `04-roadmap.md` and
`07-workplan.md`.

Note on "TD": the player stays the **team principal**. The technical director is the most important person who reports to you. We read
Ndari's "what a TD does" as the technical side of the job (arbitrating between departments, resourcing development, running the
meetings), so the game lets you wear that hat yourself or delegate it (section 4).

## How to read this doc

| Tag | Meaning |
|---|---|
| **[S]** | From a web page or search result read in this round, then re-checked against the page. Fetched pages came through a summarising tool, so treat fine details as hints until re-read. |
| **[K]** | General knowledge, not taken from a fetched source. |
| **[D]** | Our design proposal. Numbers marked [D] are starting values to tune in playtests, not facts. |
| **[doc 06]** | A value already recorded, with its own tag, in `06-physics-research.md`. |

There is no F1 Manager 2025. Frontier's 2024 accounts and the press coverage say it was cancelled, and F1 Manager 2024 is the series' last game [S].
Section 3 therefore studies 2022 to 2024 plus the first Motorsport Manager.

---

## 1. What the management layer must do

1. **Every management action has a consequence the sim can show.** Morale, trust and culture move named sim parameters (lap-time scatter,
   error rates, upgrade correlation, report honesty). They never add a hidden "+3".
2. **Your attention is the scarce resource**, as it is for a real principal. You cannot hold every meeting. What you skip or delegate
   has a cost, so the choice is the game.
3. **People are individuals** with traits, goals, memories and relationships. They change over years.
4. **You can always see why** something happened, but you rarely see exact values. Causes are visible, quantities are estimates.
5. **There are long arcs**, so it does not feel redundant after a season or two (a complaint that shows up across the reviews sampled, section 3).

---

## 2. What the real jobs are

### Team principal [S]
- The team's face (press, sponsors) and its diplomat (negotiating with the FIA, stewards and other teams), and the people manager: hiring and
  firing, supporting development, and making tough calls to build a winning culture. Relies on specialists such as the technical director,
  sporting director, PR team and engineers. F1.com says principals spend even more time in meetings than in the garage. (F1.com explainer)
- A principal can sit in a debrief and speak up when something goes wrong, but sparingly. Haas's Steiner said he spoke in debriefs two or three
  times a year. (Autosport)
- [K] On a race weekend the sporting director or team manager typically runs operations while the principal sets direction and makes the big calls.
  This is general knowledge and not from a source read this round.

### Technical director [S]
- Oversees design and development and sets direction. Does not design the parts: James Key says he would not design a front wing, because
  specialists do that as their day job. (Autosport)
- Meeting-heavy ("I probably have too many meetings", yet they are the easiest way to align people), starts the day on wind-tunnel data, decides
  which direction to take when options differ, judges what is right for three or six months ahead, and prefers upgrades in smaller packages spread
  across events to manage budget. (Autosport, Key)
- Leaves day-to-day driver work to the race engineers, though he admits he would like more involvement. (Autosport, Key)
- Allison says the TD makes sure the car is legal, safe, fast and reliable and steers the departments towards consensus, sometimes deciding alone.
  Monchaux describes the job as mostly resource allocation and people management rather than direct technical impact: how many projects to run
  and how to split resources. The article calls the TD the arbiter because someone has to decide. (F1.com insider's guide)
- The role differs by team. At Renault, Budkowski handled budget allocation, operations and HR, work that other teams fold into the TD's mandate, and
  Renault had two technical directors in 2019 (engines and chassis). McLaren has three (engineering and design, car concept and performance,
  aerodynamics), and its team principal acts as a coach who steps in when they disagree about integration trade-offs. (F1.com, The Race)

The last point shapes our design: the TD hat can be worn by the player, delegated to one person, or split across several people, each with a
different cost (section 4).

### The rest of the line [K]
| Role | What they do | Game use |
|---|---|---|
| Sporting director / team manager | Race weekend operations, regulations, logistics, liaison with the FIA | Delegate for the sporting hat |
| Head of aero, chief designer, head of R&D | Own the car concept and development | Slice 4 departments, their morale and correlation quality move upgrade outcomes |
| Race engineer (per driver) | Main voice to the driver, setup and radio | Driver feedback quality and trust |
| Performance engineers, strategists | Telemetry, tyre and fuel maths, race decisions | Strategy quality and "why am I slow" explanations |
| Chief mechanic, pit crew | Assembly, stops, repairs | Pit-stop mean and variance ([doc 06] section 7) |
| Commercial director | Sponsors and revenue | Default-delegated (section 4) |

### Culture, debriefs, drivers, retention [S]
- **Culture.** Mercedes is the best-known "no blame" example. Wolff says the aim is to blame the problem and not the person, and that
  fundamentally "it's all my fault". He reads a bad pit stop as faulty equipment, training or process, not an underperforming mechanic. On
  leadership he says to know everything that is going on without interfering in everything, and that getting this balance right is difficult.
  (Planet F1, CNBC)
- **Debriefs.** Drivers describe the car corner by corner, and engineers present telemetry, temperature, wind, tyre and pit-stop data, in a fixed
  feedback order that repeats each session (the Haas example). McLaren's debrief opens with the setup changes the crew must know about, then
  session feedback, and next-session setup draws on driver experience, the race-engineering group and simulator runs. Renault, like many teams,
  has its drivers take turns leading feedback so that one driver does not dominate. (Autosport, McLaren, Autocar)
- **Driver rivalry.** Approaches seen at F1 teams: a clean-racing rule (McLaren's "papaya rules": race hard, race clean, do not touch); a coin
  toss to share equipment fairly (McLaren, Prost and Senna); a hierarchy with team orders (Red Bull's were dropped after the owner stepped in, and the
  feud went on; Williams refused to pick a number one); and deterrents (Wolff threatened sanctions and temporary removal to stop repeated
  collisions). (F1.com)
- **Retention.** Teams keep lengthening gardening leave, sometimes beyond 12 months. Pay continues during it and counts against the cost cap, and with
  remote work it is hard to check whether someone on leave still contributes. Since the start of 2023, eight of ten teams have hired a new
  principal, which drove heavy recruitment of rivals' technical staff and, per the article, hundreds of resignation letters. (Autosport) In January
  2018 Renault's Abiteboul called Mercedes' contract terms aggressive and unjust. Wolff replied that they keep key people together for stability.
  (Motorsport.com) When Ferrari's Cardile left for Aston Martin, Vasseur had to fill the technical director role himself, and teams have reportedly
  discussed a gentleman's agreement to shorten gardening leave. (F1 Oversteer)

---

## 3. What players say about the rival games

Games studied: F1 Manager 2022, 2023 and 2024 (Frontier) and the original Motorsport Manager (Playsport). **F1 Manager 2024 is the last game in
its series.** Frontier's 2024 accounts record the voluntary termination of a contract for a future game, which Traxion read as the cancellation of
F1 Manager 2025, and the series was reported ended after weak sales (Traxion, Galaxus). Traxion also called 2024 Frontier's most critically
acclaimed game, with Create A Team and more advanced contract negotiation among its sought-after features. The Race puts the series' peak
concurrent players at 12,066 (2024), against about 3,000 in December 2022 for the first game. An aggregator page lists 4,616 positive and 946
negative Steam reviews for 2024 (about 83%). [S]

This is a sample of reviews and forum posts, not a survey. Treat each row as "someone credible said this", not as a measured share of players.

| Complaint | Evidence [S] | What we do |
|---|---|---|
| Management is shallow and gets repetitive | CogConnected on 2022: shallow depth, and some variables do not affect race performance. A 60-hour player (Overtake.gg) found it repetitive and too easy, and commenters there missed changing factors such as bankruptcies, negotiations and multi-season play. A sampled Steam review of 2024 says it gets redundant after a season or two | Long arcs: staff careers, culture drift, rival dynamics, regulation eras ([doc 07] slice 6). Seasons should create new situations from state, not from a script |
| Car development is too easy, the AI cannot keep up | Overtake.gg (weak AI development, no challenge). The Race: earlier games let you build a title-winning car by prioritising next year's design, and 2024's difficulty setting only makes AI teams less creative and aggressive on track. Traxion: a couple of new parts turned a midfield Aston Martin into frontrunners, success came "too easily" | Upgrades go through the physics and the correlation risk ([doc 06] section 9). AI teams follow the same rules and get no free information. A 20-season AI soak test is a release gate ([doc 07] slice 6) |
| Contracts and retention are baffling | Traxion on 2024: a bug broke talks when the reviewer made counter-offers, the game will not advance until vital staff roles are filled (so you panic-buy), staff can become free agents with little warning, and re-signing decent staff is nearly impossible. GamingBolt: baffling when counter offers are not received. GG Recon says the bug has since been fixed | Clear negotiation with stated expectations, deadlines and feedback on every counter. Retention talks start months before expiry. You can appoint an interim, so no forced panic hires (section 8) |
| Morale is hit-and-miss | VideoGamer: the 2024 mentality system is the most important new feature but hit-and-miss. GG Recon: driver and staff morale matter as much as tyre choice, and sending a struggling driver to sponsor events causes fatigue and demotivation. No source I read says whether players could see why morale moved | Always show the causes. The values move sim parameters, not stat buffs (section 5) |
| Chores pile up between races | GG Recon: sponsorship feels like a chore, and the reviewer skipped them. The Race's Glenn Freeman found the time between races overwhelming and suggested delegating tasks to staff. GamingBolt regrets leaving staff to handle everything before a race | Delegate by default. Escalate only decisions with a real trade-off. Measure skip rates in playtests (section 13) |
| A repeatable "best answer" turns a conversation into a chore | A Football Manager 26 guide admits press conferences may feel repetitive and says the second positive option is the most reliable approach. (Adjacent genre, but the same trap.) | Few meetings, each with a real decision, no dominant answer, text driven by state, delegable (section 6) |
| Other teams' stats are too precise | A Steam list of issues for 2022 asks for ranges instead of exact numbers. The Race on 2024: the off-track side is simpler than it looks, because of a wall of overly precise stats | Estimates with uncertainty (section 10) |
| Radio and AI that do not match the race | Traxion: the engineer said the intermediates were done while the mediums were fine, and cars can overheat under the safety car. Frontier built its radio from about 70,000 lines of real team radio | Every message is generated from true sim state and tested against it ([doc 07] slice 3) |
| Daunting start, navigation | The Race: daunting at first, gets easier. GamingBolt: the UI is fluid enough but could be trimmed to cut navigation | Progressive disclosure, onboarding |
| Little control over difficulty | Overtake.gg asks for difficulty settings. The Race: the difficulty setting only changes AI on-track behaviour | Difficulty from information and realism toggles, not AI cheating or rubber-banding |
| Complexity and time pressure | Stuff on the original Motorsport Manager: casual players may be baffled by the complexity, and tinkerers find the time constraints restrictive | Progressive disclosure. Frame the attention budget as the game, not a limit |

**Market note.** Motorsport Manager 2 was announced by Playsport on 25 June 2026 for Steam in 2027, unlicensed, with full mod support from day
one, and it promises storytelling systems built around rivalries, relationships and personalities (press release; Steam store page). That
overlaps our management layer. Our difference has to be that consequences come from a physics-grounded sim and a visible attention model
(sections 4 and 5), plus the era swap. Worth re-reading when its gameplay material is out.

**Worth keeping from the rivals:** morale tied to performance and workload and explained (GG Recon, VideoGamer); pairing a driver with a real-life
engineer gives a morale boost (TechRadar); gradual staffing beats signing many people at once (Traxion); Create A Team (Traxion calls it sought-after);
engagement activities that move staff performance (GamingBolt); a fluid UI (GamingBolt).

---

## 4. The player's job in our game

### Background [D]
At career start you choose where you came from. It sets which hats feel natural and where your blind spots are.

| Background | Easier | Harder |
|---|---|---|
| Engineer | Reading technical reports, spotting weak correlation | Commercial deals, media |
| Ex-driver | Driver rapport, reading confidence | Budget and contracts |
| Commercial / finance | Sponsors, budget, contracts | Technical arbitration, reading engineering reports |
| Race operations | Race weekend, pit crew, regulations | Long-term development |

"Easier" means lower noise on the reports in that area and quicker trust with the people there. It does not add stat points.

### Hats and delegation [D]
The principal wears five hats. Each can be **held by you** or **delegated** to a named person.

| Hat | Contents | Natural delegate |
|---|---|---|
| People and culture | Hiring, firing, one-to-ones, culture, conflicts | Nobody (this one stays yours, though you can add an HR lead later) |
| Technical arbitration (the TD hat) | Development direction, tunnel and CFD allocation, staging upgrades, risk | Technical director |
| Race weekend | Sessions, strategy briefing, orders, penalties | Sporting director + head of strategy |
| Commercial and finance | Sponsors, budget, contracts | Commercial director, finance lead |
| Politics | Regulation votes, FIA contact, rival relationships | Sporting director or you |

Four delegation levels: **Hands-on** (you decide), **Supervise** (you approve their proposal), **Delegate** (you get a summary and set escalation
triggers), **Autonomous** (no reports unless something breaks). More delegation means less attention spent, more lag and bias in what you see, and
outcomes that depend on the delegate's skill, workload and trust in you. Overriding a delegate repeatedly lowers their autonomy and morale, which
is the game's version of Wolff's line about knowing everything that is going on without interfering in everything (section 2).

### Attention: the weekly rhythm [D]
A week has **slots** (half-days). Slots buy meetings, one-to-ones, reviews, negotiations and "walk the floor" visits (visible leadership, which
improves information and recognition for a department). Unspent slots keep an open door for issues that arrive on their own.

| Week type | Slots | What fills them |
|---|---|---|
| Factory week | about 10 | Weekly review, technical review, one-to-ones, contracts, development decisions, site visits |
| Race week | about 3 factory slots, then track time | Debriefs after each session, pre-race briefing, orders policy, race-day pit wall, post-race review |
| Off-season | many, with fewer calls on them | Planning next year's car, contract renewals, restructuring, culture work |

An **issue inbox** surfaces what needs you, with urgency. Ignoring an item lets it escalate (a resignation threat becomes a resignation).
Auto-pause rules stop fast-forward when an escalation trigger fires. These counts are starting guesses to tune in playtests.

---

## 5. People model

### Person record [D]
- **Skills** (role-specific, with a true value and your estimate), **traits** (ambition, loyalty, ego, resilience, collaboration, risk appetite,
  attention to detail), **goals** (title, promotion, money, family, a particular team), **state** (mood components, workload, fatigue, confidence),
  **relationships** (affinity with each colleague, trust in you), **contract**, **memory** (promises made and kept, how they were treated).
- True values stay hidden. You get estimates that sharpen with evidence (section 10). Names, faces and histories are fictional.

### Mood is components, not one bar [D]
Results, workload, recognition, autonomy, fairness (compared with others), job security, relationships, pay versus market, growth, and fit with
team culture. A person's traits set how much each component matters to them. The UI always lists the biggest causes. Mood changes slowly, and a
single event moves it a little. Patterns move it a lot.

### Where state meets the sim [D]
Everything below is bounded. By default a state moves a parameter inside the range already observed in real data (in [doc 06], driver lap-time scatter
runs about 0.46 to 0.84 s, accident chance about 4.5% to 7.2% per race, team failure chance about 4.1% to 11.7% per race), then we test whether that is enough.

| State | Moves | Where it lives |
|---|---|---|
| Driver confidence and form | Lap-time scatter, qualifying lap quality, risk taken in duels | Race sim, lap-time composition |
| Driver fatigue, distraction | Accident and error probability multiplier | Beta-Bernoulli priors in the race sim |
| Driver–race engineer rapport | Setup convergence speed in practice, noise in driver feedback | Slice 4 setup loop |
| Aero department competence and morale | Iteration speed, CFD-tunnel-track correlation error, chance an upgrade underperforms | R&D loop ([doc 06] section 9) |
| Reliability department stress and workload | Component margins and early-warning quality | Reliability as physical state ([doc 06] section 7) |
| Strategist skill and workload | Noise in the planning model they use, whether they anticipate safety cars | Lap-wise planning model |
| Pit crew cohesion and fatigue | Stationary time mean and variance, error rate | Per-team stop distribution ([doc 06] section 7) |
| Culture (blame or no-blame) | How early and how honestly bad news reaches you (report bias) | Information layer (section 10) |
| Turnover and onboarding | Project delays, communication drag | Chemistry (below) |

### Chemistry, onboarding and turnover [D]
- Each pair of colleagues has an **affinity** from shared history, results and personality fit. Affinity lowers the noise in their
  communication and speeds joint work.
- A new hire needs integration time before they work at full effect. Many arrivals in a short time lower **cohesion** for months, so
  gradual change beats a purge (Traxion noticed the same in F1 Manager 2024, section 3).
- A driver paired with an engineer they know starts with higher rapport (TechRadar reports a morale boost for this pairing in F1 Manager 2024).

### Culture [D]
Team-level variables that change slowly, shaped by what you repeatedly do and by results and hires: psychological safety (blame to no-blame),
accountability, speed versus rigour, collaboration versus silos, and appetite for risk.

The trade-off that matters: **no-blame makes people report problems early**, which gives you honest correlation and reliability data, but
without accountability quality can drift. **Blame makes people comply quickly and hide bad news**, so correlation errors and failures arrive as
surprises. Both extremes fail differently. The Mercedes example makes no-blame an attractive and credible strategy, not the only one.

---

## 6. Meetings

### Catalogue [D]
| Meeting | Who | You decide | Output | Delegable |
|---|---|---|---|---|
| Weekly review | Department heads | What to probe, where to spend a deep-dive slot | Status with noise, risks, issues | Yes (to TD or deputy) |
| Technical review (TD hat) | TD, heads of aero and design, R&D | Which concept or upgrade to back, how to split tunnel/CFD allowance, how to stage spending | A development plan with predicted gains and uncertainty | Yes |
| Session debrief | Driver, race engineer, engineers, strategist | Whether to attend, what to ask, how to act on tension | Setup and tyre changes, driver mood signals | Yes |
| Pre-race briefing | Strategy group, drivers | Plan A/B/C, risk appetite, orders policy | Race plans and rules of engagement | Yes |
| Driver one-to-one | A driver | Confidence, status, expectations, contract, mediation | Trust, confidence and contract changes | No |
| Staff one-to-one ("stay" talk) | A key person | Pay, role, workload, growth, promises | Retention risk and morale change | Partly (to department head) |
| Post-mortem | Involved staff | Blame the problem or the person, follow-up | Culture and honesty shift, lessons learned | Yes, but culture effects fall on the delegate's style |
| Contract negotiation | Candidate or agent | Offer, length, bonuses, clauses | A signing, a counter, or a break-down with reasons | Yes (to a director) |
| Board / owner review | Owner, board | Targets, budget, ambition | Funding, confidence in you | No |
| Media moment (rare) | Press | Statement on a key event | Sponsor, driver and rival reactions | Yes (to a communications lead) |

### Design rules [D]
These come straight from the complaints in section 3.
1. **Few and consequential.** A meeting exists only if it ends in a decision with a real trade-off. If one option is best for everyone, it is a bug.
2. **State-driven.** Options and effects depend on the person's traits, mood, history and relationships. The same words land differently on different people.
3. **Structured choices, not scripts.** About three to five approach or offer parameters, with wording built from state. No fixed bank of ten
   questions that repeats. **Decided (1 Dec 2026).** The sim only ever consumes these structured parameters. That keeps results deterministic, saves
   and replays exact, and effects bounded. Typed text, if we ever add it, can only be an optional layer that fills in or phrases those parameters. It
   never changes the sim by itself (see the note after the worked examples).
4. **Visible reaction, hidden depth.** You see how it landed and why. You do not see every trait until you have learned them.
5. **Cost is shown.** Slots, and what you give up by attending or skipping.
6. **Delegable.** Recurring meetings can be handed over. You get a summary with the delegate's bias, and escalation triggers wake you up.
7. **Triggered by the calendar and by events**, not by a timer. Skipping has consequences (stale information, people feeling unheard).

### Worked examples [D]
**A. Debrief after a bad race.**
Trigger: the race ends. You see the engineer's cause analysis, built from the sim log (tyre state, traffic, energy, damage, setup balance), each with a
confidence level. The driver blames the car and the engineer blames the driver. Choices: hold a joint debrief or two separate one-to-ones; back the
driver's view or the engineer's; ask for a deeper data pull (costs a slot). Effects: driver and engineer rapport, driver confidence, how fast the
setup converges next weekend, plus a small culture shift. Hidden: whether the driver really overdrove the tyres (the data can show it).

**B. Driver who has lost confidence.**
Trigger: three weak sessions and a mistake. You see mood components (results, fairness against the team-mate, job security). Choices: reassure, set a
clear target, reduce pressure by moving him down the order, or confront. Effects depend on his resilience and ego. Reassurance helps a fragile
driver and may sound hollow to a proud one. Moving him down the order lifts confidence short term and may cost trust if he sees it as a demotion.
Sim effect: lap-time scatter and error probability move inside their ranges for the next few races.

**C. The upgrade that did not work.**
Trigger: the package scored well in the tunnel and not on track. You see predicted against measured. Choices: post-mortem as a no-blame review, a
named-person review, or skip it. Effects: culture, honesty of future correlation reports, short-term morale of the aero team, and whether the
head of aero starts hiding problems. A named-person review may be right if there was carelessness, and costly if there was not.


### Note: could players type free text? [D]
Feasible only as an optional layer on top of the structured meetings, not as the engine of them.
- **What the sim needs.** A meeting has to end in a few bounded numbers (approach, tone, offer, promise). Anything typed must be reduced to those
  numbers before it touches the sim.
- **Hard parts.** Running a language model needs a paid service or a local model. Output varies between runs, so a seeded save would stop replaying exactly
  unless the result is stored in the save. Players will try to talk their way into free money, so every effect is clamped. Cost, latency, offline play and
  content moderation all become ours to manage. [K] We have not researched current model options for the browser or desktop build.
- **Safe shape.** The player picks a structured approach and may add a short note. A classifier turns the note into a tone or emphasis parameter inside the
  allowed range, and the reply text is cosmetic and stored in the save. With no model available, the game falls back to state-built wording.
- **When.** Not before slice 8. We revisit it at the "Season" playtest, once we know which meetings players actually enjoy.

---

## 7. Performance management

- **Measured from the sim, not from stat sticks.** Examples: driver pace against the team-mate, scatter, error rate, qualifying-to-race delta;
  strategist **regret** (how much race time his calls cost against the best option found by Monte Carlo on the planning model, with hindsight
  noted); pit crew stop mean and variance; aero upgrade hit rate (predicted against measured); reliability incidents per mileage.
- **Attribution is hard.** A good department with bad luck looks bad, and a mediocre one with a strong car looks good. The UI shows each metric
  with an interval and says what else could explain it, so firing the wrong person is a real risk.
- **Reviews.** A scheduled review cycle gives you estimates with intervals, coaching options, improvement plans, and promotion or move decisions.
- **Development.** Training, coaching and mentoring raise skills slowly. Ambitious people want growth. Affiliate and academy drivers feed the
  driver pipeline (GG Recon mentions keeping an affiliate driver ready as a backup in F1 Manager 2024).

---

## 8. Hiring, contracts, retention

- **Scouting** builds candidate pools. Interviews and trial periods give noisy trait reads. Headhunting costs money and goodwill.
- **Contracts** carry role, pay, length, bonuses, clauses and **gardening leave** for departures [S]. In era 1 these are tools used by rivals
  against you, and by you against them.
- **Retention** starts months before expiry. You can see who is at risk and why, and run a stay talk. Poaching attempts appear in the inbox
  while you can still answer them.
- **No forced panic.** If a key person leaves, you can appoint an **interim** while you search, as real teams do. The cost is lower
  performance and an unsettled team.
- **Org structure is a choice.** One technical director or a split (McLaren runs three, section 2) trades span of control for coordination cost. The
  structure itself has effects the sim measures.
- **Era 1 specifics to decide:** power-unit supply (works or customer) is a management relationship in 2014-2019 [K], and staff movement between teams
  has rules of its own (section 14).

---

## 9. Drivers

- **Traits:** pace, consistency, racecraft, tyre management, feedback quality, adaptability, ego and status need, resilience, ambition, loyalty,
  team orientation, media handling. **State:** confidence, form, fatigue. **Status:** number-one, number-two or equal. **Ties:** race engineer,
  team-mate, you.
- **Team orders cost trust.** The physics side already has a hook: the dissertation shifts the overtaking threshold per driver pair
  with a team-order matrix ([doc 06] section 7). We add a relationship cost, and compliance depends on traits and past promises. Using orders
  against a driver who was promised equal treatment has a price.
- **Fairness policy** is a visible choice, drawn from what real teams have tried (section 2): a clean-racing rule, an explicit hierarchy, a coin-toss
  style fair share of equipment, or deterrents with sanctions. Other drivers and agents read it, and each has a different cost in trust and in
  how the drivers push each other.
- **Debrief behaviour:** a dominant driver can skew the engineers' view, which is why Renault and others rotate who leads feedback (section 2). You
  can set who leads.
- **Contracts and exits:** performance clauses, loyalty bonuses, release conditions, and what happens when a driver wants out.

---

## 10. Information and uncertainty for people

- Every skill and trait has a **true value** and your **estimate with an interval**. Evidence narrows it (results, interviews, time together). The
  same Bayesian shape as the failure-probability model in [doc 06] section 7 works here.
- **Reports carry bias.** A delegate's summary is shaped by their competence, trust in you and the culture. A blame culture adds optimism.
- **Deep dives** cost slots and reduce noise.
- **Rivals** are seen through ranges, not exact stats.
- **Difficulty** comes from how much you see and how fast it sharpens, not from AI cheating.

---

## 11. AI teams' management

AI principals follow the same rules, abstracted: hats, delegation, people records, culture, contracts and poaching. They have personality
profiles with deliberate flaws (a blame-prone principal, an over-delegator, a poacher). They get no free information about you and no free
resources. Their meetings are resolved off-screen from the same state rules. Bankruptcies and exits come from money and morale, not from a dice roll.

---

## 12. How this changes the build plan (proposed)

| Change | Why | Cost |
|---|---|---|
| **Debrief loop thin slice after slice 2.** After a race, the engineer's cause analysis from the sim log, then one driver one-to-one that changes confidence and shows up in the next race's scatter | Proves the core loop (race, explain, talk, adjust, race) with the minimum people model before the art and menus exist | 1-2 sessions |
| **Slice 5 split into six steps:** 5a people and contract data model, 5b calendar, slots and inbox, 5c the five core meetings, 5d delegation and org chart, 5e performance reviews and scouting, 5f culture and chemistry | The management layer is most of the play time, so it gets the most build time | Slice 5 grows from 4-5 to about 7-9 sessions |
| People sim uses its **own random streams** | Management events must not change race outcomes for a fixed seed | Small |

Net effect on the workplan: about 4 to 6 more sessions, so a release candidate at about 33 to 46 sessions instead of 29 to 40 (rough, plus or minus 50%).

---

## 13. Tests and playtest metrics

- **Dominant-option test.** Across a sample of generated personas, no single approach in a meeting wins more than a set share of the time.
- **Bounded-effect tests.** Moving a state from minimum to maximum changes only its mapped sim parameters, and only within their documented ranges.
- **Estimate convergence.** Estimates of skills and traits move toward true values as evidence arrives.
- **Soak.** A 20-season AI world has plausible turnover and no mass-resignation or morale loops.
- **Radio truth test.** Every engineer message matches the sim state it claims to describe.
- **Playtest metrics.** Per meeting type: share skipped, delegated, or regretted. A meeting that most players skip becomes delegate-by-default or is cut.
- **Determinism.** Same seed, same people events, same results after save and load.

---

## 14. Open questions

1. ~~How rich is the dialogue?~~ **Decided 1 Dec 2026:** structured choices with wording built from state. Optional free-text layer parked (section 6 note).
2. ~~Can you be sacked by the board?~~ **Decided 1 Dec 2026:** yes, as a pressure system you can see coming.
3. Do we model the principal's own background and career (section 4)?
4. Do we model media and public image beyond the rare media moment?
5. Power-unit supply in era 1: works, customer, or a simplified supplier relationship?
6. Gardening-leave rules: realistic long leaves or a shorter simplified version?
7. How much of a staff member's personal life matters (family, relocation)? Default: none beyond "goals".
8. Is a deputy or chief of staff a hire that automates inbox triage for you?

---

## 15. Sources

All were read in this round through a summarising fetch or a search result, and the claims above were re-checked against them. Items I could not
re-confirm were dropped or tagged [K]. Pages that returned no usable text (the Red Bull guides) are not used.

Real jobs and culture
- F1.com, what an F1 team principal actually does. https://www.formula1.com/en/latest/article/explained-what-does-an-f1-team-principal-actually-do.68kVjl2LsH8m9R5pEnMb3W
- F1.com, the insider's guide to technical directors. https://www.formula1.com/en/latest/article/the-insiders-guide-to-technical-directors.5JhKdiv5Obj6lET0h7cYY4
- Autosport, the role of the technical director (James Key). https://www.autosport.com/f1/feature/3735/the-role-of-the-technical-director
- The Race, McLaren's three technical directors. https://www.the-race.com/formula-1/mclaren-f1-three-technical-directors-new-structure/
- Planet F1, Wolff on the no-blame culture. https://www.planetf1.com/news/toto-wolff-mercedes-no-blame-culture-status
- CNBC, Wolff's leadership advice. https://www.cnbc.com/2023/07/04/mercedes-toto-wolff-leadership-advice-integrity-is-key-to-long-term-success.html
- McLaren, what drivers do between sessions. https://www.mclaren.com/racing/formula-1/2026/what-do-formula-1-drivers-do-between-sessions/
- Autosport, inside engineering debriefs (Haas example). https://www.autosport.com/f1/news/why-the-reality-of-f1-engineering-debriefs-isnt-what-drive-to-survive-makes-out/10523801/
- Autocar, drivers taking turns to lead feedback. https://www.autocar.co.uk/node/87210
- F1.com, how teams have handled driver rivalries. https://www.formula1.com/en/latest/article/from-papaya-rules-to-flipping-coins-how-f1-teams-have-dealt-with-driver-rivalries-in-the-past.3TZEydHJTVg3VqUx8oXxOl
- Autosport, does gardening leave still make sense. https://www.autosport.com/f1/news/does-gardening-leave-in-formula-1-still-make-sense/10652727/
- Motorsport.com, Mercedes defends staff contract strategy (January 2018). https://www.motorsport.com/f1/news/mercedes-defends-staff-contract-strategy-997349/
- F1 Oversteer, staff-movement agreement and interim technical director. https://www.f1oversteer.com/news/f1-teams-rumoured-to-be-considering-gentlemans-agreement-that-could-impact-adrian-newey/

Rival games and market
- Traxion, F1 Manager 2024 review. https://traxion.gg/f1-manager-2024-review-third-times-the-charm/
- Traxion, F1 Manager 2025 reportedly cancelled. https://traxion.gg/f1-manager-2025-cancelled-as-sales-below-expectations
- Galaxus, Frontier ends the F1 Manager series. https://www.galaxus.ch/en/page/frontier-ends-f1-manager-series-due-to-lack-of-success-35710
- The Race, F1 Manager's demise (player numbers). https://www.the-race.com/gaming/doomed-from-the-start-or-missed-potential-f1-managers-demise
- The Race, F1 Manager 2024 discussion. https://the-race.com/gaming/f1-manager-2024-game-review-discussion
- GG Recon, F1 Manager 2024 review. https://www.ggrecon.com/reviews/f1-manager-2024-review/
- GamingBolt, F1 Manager 2024 review. https://gamingbolt.com/f1-manager-2024-review-we-are-the-champions
- VideoGamer, F1 Manager 2024 review. https://videogamer.com/reviews/f1-manager-2024-review
- TechRadar, F1 Manager 24 review. https://www.techradar.com/gaming/f1-manager-24-review
- CogConnected, F1 Manager 2022 review. https://cogconnected.com/review/f1-manager-2022/
- Overtake.gg, 60 hours in F1 Manager 2022. https://overtake.gg/news/60-hours-in-f1-manager-2022-it-has-long-grown-boring.874/?page=1
- Aggregator page with sampled Steam reviews, F1 Manager 2024. https://www.wasdland.com/game/f1-manager-2024-2591280
- Steam discussion, issues list for F1 Manager 2022. https://steamcommunity.com/app/1708520/discussions/0/3370405364919899293
- Frontier press release, F1 Manager 2024 (mentality system). https://www.gamedeveloper.com/press-release/create-your-own-formula-1-team-and-lead-them-to-glory-in-f1-manager-2024-coming-this-summer
- Stuff, Motorsport Manager review. https://www.stuff.tv/game-reviews/motorsport-manager/review
- Playsport, Motorsport Manager 2 announcement (25 June 2026). https://www.gamedeveloper.com/press-release/motorsport-manager-2-announced-playsport-returns-to-the-pit-wall-with-the-next-chapter-in-the-legendary-motorsport-management-series
- Steam store page, Motorsport Manager 2. https://store.steampowered.com/app/4745600
- The Race, Motorsport Manager 2 announcement. https://www.the-race.com/gaming/motorsport-manager-2-game-second-edition-10-years-after-launch/
- Sortitoutsi, Football Manager 26 press-conference guide. https://sortitoutsi.net/content/76465/fm26-guide-press-conferences
