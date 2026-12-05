# 14 Organisation, people and media

Status: draft v1, 5 Dec 2026. Design round 2 of the finalisation plan (`12-design-finalisation.md`). Nothing here is built. It turns two owner instructions into a design: "copy all the staff roles a Mercedes-style team has" and "a media system that affects your driver and staff morale and what they think of you". It extends `08-management-design.md` (people model, hats, delegation, meetings), which stays accepted.

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source during research for this doc (section 11). Fetched pages came through a summarising tool, so fine details need a second look |
| **[K]** | General knowledge, not from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values for playtests |

## 1. What is already decided
- The roles come from a top team such as Mercedes, and the trackside engineering director owns the practice programme [owner, 5 Dec 04:25; doc 11].
- A media system exists and affects driver and staff morale and how they think of you [owner].
- Four delegation levels, five hats, attention slots, structured-choice meetings and hidden true values with estimates (doc 08, accepted).
- A chief of staff is a hire that triages the inbox, and gardening leave is short (accepted 5 Dec 04:04).

## 2. What a Mercedes-style team has [S]

**At the track.** The pit wall has the sporting director, trackside engineering director, technical director, chief strategist and chief engineer trackside (Mercedes' own page on its trackside engineers). The garage engineering station has the team principal, a race engineer and a performance engineer for each car, an aerodynamicist and a tyre engineer who serve both cars, and a number-one mechanic for each car. Each car also has engineers for controls and for the engine (performance and systems). About 15 to 20 engineers are at a race. The page does not say who plans Friday's programme, so giving it to the trackside engineering director is our inference.

**What each owns.** The trackside engineering director extracts performance from both cars and shares what one car learns with the other. The chief strategist has the final say on strategy, pit timing and tyre choice, with a support room back at the factory. The sporting director deals with the sporting regulations and calls the pit stops with the strategist. The chief engineer trackside decides reliability questions and is the technical contact with the governing body (Mercedes page; Motorsport.com guide to who does what).

**At the factory.** A design office under a director of engineering, simulation (wind tunnel, CFD and the driving simulator), manufacturing under a factory manager, test and development (rigs, materials), a race bay that builds and prepares the cars, plus commercial, logistics and hospitality, and communications [S: Motorsport.com guide]. Mercedes also has a performance director, a chief operating officer and a head of race strategy, with the engine company (HPP) as a separate unit.

**Size.** Autosport's 2017 estimates put team headcounts from 225 (Haas) to 960 (Ferrari, engines included) [S]. Smaller teams run lean: Haas' head of communications had a communications manager and a social media coordinator under him [S: Motorsport.com].

**Media.** A communications director leads the on-track communications team, with a press officer for each driver standing next to them at interviews [S: Motorsport.com guide]. The head of communications looks after the FIA press conferences, one-to-one interviews and group sessions [S: Motorsport.com, Haas]. Mercedes' chief communications officer is also the team representative, briefs drivers so a left-field question never catches them out, and coordinates a driver's day across a race weekend [S: F1.com]. The press office also manages driver announcements and how an on-track incident is explained [S: F1 Explains summary].

## 3. Our organisation chart [D]

### 3.1 Principle
Every role in the real chart exists in every team. **Thirty roles are named people** with the person record from doc 08 (skills with a hidden true value and an estimate, traits, goals, mood, relationships, contract, memory). Everyone else is in a **department**, a group with a head, a headcount, a quality number, morale, workload and a culture, not individual records. A top team has hundreds of staff and a player cannot read them all, and a sim does not need them.

### 3.2 The named roles
| Group | Role | Reports to | What the sim reads from them |
|---|---|---|---|
| Leadership | Technical director | You | Quality and speed of arbitration, correlation risk, upgrade staging |
| | Trackside engineering director | You | Practice plan noise (doc 11), sharing of learning between cars |
| | Sporting director | You | Rules compliance, procedural errors, protest handling |
| | Chief strategist | Trackside engineering director | Planning noise, safety-car anticipation, pit-call timing |
| | Chief engineer trackside | Technical director | Reliability call quality (when to turn an engine down), technical-contact outcomes |
| | Commercial director | You | Sponsor negotiation outcomes and renewals |
| | Communications director | You | Media outcomes, message discipline (section 7) |
| | Finance director | You | Budget accuracy, cost-cap compliance in era 2 |
| | Chief of staff (optional hire) | You | Inbox triage quality |
| | Head of driver development (optional hire; the sporting director covers a vacancy) | You | Scouting quality, academy progress, placement and loans (doc 13a) |
| Factory | Head of aerodynamics | Technical director | Iteration speed, tunnel and CFD correlation error |
| | Chief designer | Technical director | Design quality, part weight, packaging |
| | Head of simulation | Technical director | Simulator and tunnel allocation, correlation to track |
| | Head of test and development | Technical director | Rig results, reliability margins |
| | Factory manager | Technical director | Manufacturing time and defects |
| | Head of power-unit integration | Technical director | Packaging and cooling quality; link to the supplier |
| At the track | Race engineer (one per car) | Trackside engineering director | Setup convergence, driver rapport (doc 09) |
| | Performance engineer (one per car) | Trackside engineering director | Data reading, fuel and tyre model quality |
| | Power-unit engineer (one per car; supplier staff if you buy engines) | Head of power-unit integration | Engine modes, early-warning quality |
| | Number-one mechanic (one per car) | Chief mechanic | Build quality, car-prep errors |
| | Chief mechanic | Technical director | Garage standards, parts handling |
| | Pit crew chief | Sporting director | Stop mean and variance, error rate (doc 06 section 7) |
| | Tyre engineer | Trackside engineering director | Tyre model reading, set management |
| | Trackside aero engineer | Trackside engineering director | Aero readings, ride-height and rake guidance |
| Media | Press officer (one per driver) | Communications director | Driver's media handling, story control |

That is 10 + 6 + 12 + 2 = 30. **A 31st named role**, the managing director of the power-unit company, exists only while a team runs its own power-unit programme (doc 16 section 8.6) and is hired when it starts. (The head of driver development was added on 5 Dec 2026 after the owner asked for a bigger driver market and a simulated junior ladder, doc 13a.) The two drivers, any reserve drivers and up to three academy drivers are separate records under doc 08 section 9.

### 3.3 Departments (not individual records)
Aerodynamics department, design office, simulation, manufacturing, test and development, race bay and garage crew, trackside controls and electronics engineers (the real cars have engineers for controls and for the engine at the track [S]), pit crew (cohesion and fatigue, doc 08), logistics and travel, facilities and hospitality, IT and data, HR, finance team, commercial team, communications team. Each has a head (a named person above, or an acting head), a headcount, a quality number, morale, workload and a culture tilt. Total staff scale with the team: roughly 250 to 350 in a back-tier team, 350 to 550 in the middle and 600 to 900 in the front tier, which matches the real 2017 range [S: Autosport] without copying a team.

### 3.4 Small teams and vacancies
- A role can be **combined** (one person holds two) in a small team, with a workload penalty. The communications director often also acts as the press officer in a lean team.
- A role can be **vacant**: the department's head acts, with lower quality and more lag. This is the "interim" rule from doc 08 section 8.
- Role names are fixed in the data, so a mod can rename them.

## 4. Who decides what [D]
The player can hold or delegate each hat (doc 08 section 4). The table shows the natural owner of each decision and the player's lever at each delegation level.

| Decision | Natural owner | Player at "supervise" | Player at "hands-on" |
|---|---|---|---|
| Car concept and upgrade staging | Technical director | Approves his plan | Chooses the direction, sizes the packages |
| Practice programme (policy, run plan) | Trackside engineering director | Approves the plan | Edits the plan run by run (optional override, doc 11 decision 7) |
| Setup in a session | Race engineer with the driver | Sees the proposal | Edits the proposal (doc 09) |
| Race strategy, pit timing, tyre choice | Chief strategist | Sets a risk posture | Overrules a call (costs trust) |
| Reliability calls (engine modes, parts life) | Chief engineer trackside | Sees the call | Overrules, and owns the result |
| Protests, penalties, FIA contact | Sporting director | Sees the filing | Decides what to file |
| Sponsor deals | Commercial director (primary sponsors: you, doc 15) | Approves terms | Negotiates |
| Budget | Finance director | Approves the plan | Sets lines |
| Press and public image | Communications director | Approves lines in a crisis | Takes the questions |
| Scouting and academy | Head of driver development (or the sporting director) | Approves signings and placements | Chooses signings and placements |
| Hiring and firing | You (people and culture hat) | | |

Overruling a delegate has a cost (doc 08 section 4): lower autonomy and morale, and a note in their memory.

### 4.1 A sixth hat [D, owner to confirm]
Doc 08 has five hats. Public image has a different rhythm (weekly news, not monthly review) and a different kind of information (sentiment, not numbers). I propose a **sixth hat, Public image**, with the communications director as the natural delegate. It costs attention slots like the others. Without a sixth hat, media falls into "commercial" and gets starved or over-fed.

## 5. People: what changes from doc 08
- **Role skill sets.** Each named role has its own skills (a strategist has planning and calm under pressure, a race engineer has feedback reading and rapport). The table in 3.2 is the binding list of what the sim reads.
- **Chemistry matters most in pairs.** Race engineer and driver, strategist and sporting director, technical director and head of aerodynamics. Affinity (doc 08 section 5) lowers noise in the pair.
- **Succession and interims** use the doc 08 rules. A strong number two is visible so you can plan for the day someone leaves.
- **Poaching targets** are the named roles. Departments lose a head and not everybody.
- **Culture** keeps its doc 08 meaning (blame or no-blame) and now also colours how press stories form (section 7.6).

## 6. How the pit wall works on a race day [D]
On race day the sporting director, trackside engineering director, chief strategist and chief engineer each give an opinion on a decision in plain words, and each has a track record that the post-race review shows. The player's seat on the wall can overrule. This follows the real structure, where several voices feed a final call [S: Mercedes page and guide]. The details of the radio and orders screen belong to doc 17.

## 7. The media system

### 7.1 Purpose [owner]
Public stories change how people feel about their work and about you. A driver who reads weeks of criticism races differently. A staff member singled out in public thinks about leaving. A principal who defends people in public earns trust. The system must be a source of choices, not of text noise.

### 7.2 What is modelled [D]
| Thing | Description |
|---|---|
| **Subjects** | Each driver, each named person above department-head level, the team, and you |
| **Sentiment** | For each subject a value from "hostile" to "adored" per outlet type, with a trend. Hidden true value, shown as words and a trend arrow, with the main causes listed |
| **Stories** | An event creates a story with a size, an angle and a lifetime (an on-track collision, a leaked contract, a failure, a surprise upgrade). Stories fade and can be fed or starved |
| **Outlets** | Four archetypes, all fictional: a technical magazine, a tabloid, a television channel and an online fan channel. Each weighs events differently (performance and upgrades, drama, drivers, rumours) and has a relationship with the team |
| **People** | The communications director and a press officer per driver. They shape what gets said and how well a crisis is handled |

No real outlets, no named journalists in version 1 [D]. Archetypes keep the system small and moddable.

### 7.3 What it moves [D]
| Moves | By | Bound |
|---|---|---|
| Driver confidence and morale | Sustained criticism or praise, scaled by the driver's resilience and media handling trait | Inside the confidence range doc 08 already allows for lap-time scatter |
| Staff morale | Being named in a negative story, or praised, especially for people with high ego or low resilience | Inside the mood components in doc 08 section 5 |
| Trust in you | How you responded in public: defending, taking responsibility, deflecting, blaming | Memory entry on the person, which decays slowly |
| Sponsor mood | Exposure and brand safety (doc 15) | Renewal terms and willingness to renew |
| Board patience | Public pressure on results | The confidence causes list (doc 13 section 5.2) |
| Recruitment | How attractive the team looks to candidates and drivers | Offer acceptance odds |

Every effect is bounded so a good press cycle cannot buy a lap time, and a bad one cannot destroy a car. The UI always lists the biggest causes.

### 7.4 Press moments [D]
Press moments are structured choices, like meetings in doc 08 section 6, with wording built from state:
- after a session (flash interviews, a team statement on a failure);
- the post-race press conference, for a driver or for you;
- an FIA press conference when you or a driver is chosen;
- a media day or launch in the off-season;
- a crisis (a collision between team-mates, a leak, an accident, a sponsor scandal).

Typical options: back the person, take the blame yourself, give a measured account, deflect, praise a rival, decline to comment, reveal a plan. Each states its likely effect on the subjects and the outlets, and the result shows afterwards what moved and why. The communications director's skill sets how good the best option is, and who delivers it matters (a press officer next to the driver, the principal in front of the cameras).

### 7.5 Worked example [D]
Two team-mates collide. A story of size "large" with a "team in disarray" angle begins. Options:
1. **Back both publicly, handle it internally.** Costs two attention slots (a joint talk). Sentiment about the team drops a little in the tabloid and holds in the technical outlet. Both drivers' trust in you rises a little, because you did not blame either.
2. **Name the driver at fault.** Quicker, one slot. The named driver's morale drops, his trust in you drops, the other driver's rises. Sponsors read it as discipline (small plus). The tabloid keeps the story alive.
3. **No comment.** Free. The story grows, with the angle left to the outlets. Rival teams' stories also grow if they had an incident the same week.
The post-race review shows what each option bought. A stronger communications director makes option 1 cheaper.

### 7.6 Information and delegation
At "hands-on" you see sentiment per subject and outlet. At "delegate" you see a weekly digest with the top stories and a trigger for a crisis. Culture colours it: in a blame culture bad stories reach you late.

### 7.7 What is not built
Real social-media toxicity, named journalists, free-text interviews, deepfakes or generated quotes. Press moments use state-built wording only, like meetings.

## 8. Plan impact [D]

| Item | Slice | Size |
|---|---|---|
| Role table, departments, person records for 30 roles, vacancies | 5a and 5d | +1.0 (matches the +1 in doc 12) |
| Media system (sentiment, stories, press moments, four outlet archetypes, effects, digest) | 5c and 5f | +1.5 (matches doc 12) |
| Sixth hat (if accepted) | 5d | +0.2 |
| Pit-wall voices on race day | Slice 3 and doc 17 | +0.3 |

The totals in doc 12 hold: the organisation chart stays at about +1 because departments are abstract and only 30 people are individuals, and media stays at about +1.5 because there are four outlet archetypes and no named journalists.

## 9. Tests and acceptance
1. Every role in 3.2 exists in every team, or is marked vacant with an acting head.
2. Doc 08 section 13 tests still pass (bounded effects, no dominant meeting option, estimate convergence).
3. No press-moment option dominates across a set of 50 generated crises.
4. A bad press cycle cannot move a driver's scatter or error probability outside the range doc 08 allows.
5. Overruling a delegate repeatedly lowers their autonomy and morale in the headless soak test.
6. The same seed gives the same stories and the same sentiment in a replay.
7. Moving the communications director to a vacancy changes the quality of crisis handling in the expected direction.

## 10. Decisions (batch 3 answered "yes" to all five on 5 Dec 2026, 11:55; the named-role count is now 30)
1. **Named people.** 30 named roles per team and departments for the rest (recommended), or fewer named roles, or more.
2. **Sixth hat.** Add "Public image" as a sixth hat (recommended), or keep five hats and fold media into commercial.
3. **Outlets.** Four fictional outlet archetypes, no named journalists (recommended), or named journalists with relationships (more work, more flavour).
4. **Pit-wall voices.** Four named voices on race day who can disagree (recommended), or a single "race engineer's call".
5. **Chief of staff.** A hire from the start, or unlocked after the first season.

## 11. Sources
- Mercedes-AMG F1 Team, page on its trackside engineers (roles on the pit wall and at the garage station).
- Motorsport.com, "Insider's guide to an F1 team: who does what"; Motorsport.com and Autosport, "How to become a head of communications in F1" (Haas, Stuart Morrison).
- Formula1.com, "Inside the F1 driver's bubble: Mercedes' comms chief Bradley Lord" and "Explained: what does an F1 team principal actually do?".
- Autosport, "Revealed: what F1 teams really spent in 2017" (headcounts, estimates).
- Autosport and AudioBoom, "F1 Explains: how press officers tell the story".
