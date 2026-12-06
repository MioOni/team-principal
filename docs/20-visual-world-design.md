# 20 The visual world: living circuits, team campuses and faces

Status: draft v1.1, 5 Dec 2026, written after the owner's request at 20:55. Design round 8. **Batch 14 answered 5 Dec 23:58 with "yes to all" (all seven items); no open questions.** Nothing here is built and nothing will be until the freeze and "go" (and the slice 1b prototype in doc 19 comes first). It adds three things the earlier docs left thin: more life on each circuit, a place for each team's facilities, and a face generator for every driver and staff member.

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source this round (search excerpts, not whole pages; see section 2) |
| **[K]** | General knowledge, not from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values to test, not facts |

## 1. What the owner asked (20:55)

1. **More assets to bring each track alive.**
2. **Assets for each team's facilities.**
3. **An in-game generator for the faces of staff and drivers, based on their ethnicity.**
4. **The staff and drivers who start at the teams keep the same faces in every seed.** New faces are generated when a new young driver or a new staff member is spawned.

## 2. What the research shows [S]

- **Basketball GM's face library** (faces.js, now `facesjs`) is the closest precedent. It is an open-source library for vector cartoon faces, licensed Apache-2.0, originally made for Basketball GM. A face is a small object that can be stored and redrawn, and the library can make a face resembling an existing one. It takes a gender and a "race" of white, black, asian or brown. The page credits two artists for most graphics and says nothing separate about the artwork's licence. The page does not mention seeding, so deterministic generation would be our job [S, GitHub page and project site].
- **Football Manager** matches regen faces to ethnic groups. Community packs sort tens of thousands of pictures into dozens of ethnicity categories (one pack: about 200,000 male pictures across 60 categories and about 45,000 female pictures across 32) [S, sortitoutsi.net]. Players still report mismatches, such as a Brazilian regen who always gets an Asian-looking face, or a Black American player who always gets a white face [S, forum comments]. The lesson: a few coarse categories fail, and a way to fix one person by hand is needed. Many of those packs are AI-generated images [S, fmscout.com], which our own rule forbids us to ship (below).
- **Free building packs exist.** Kenney's city kits (commercial, industrial, suburban) are CC0: any project, commercial included, no attribution needed. The industrial kit has 35 or more low-poly objects including factory and warehouse buildings. KayKit's City Builder Bits is also CC0 [S, itch.io and OpenGameArt pages]. OpenGameArt also lists a "Modular Racetrack" 3D pack among its CC0 low-poly assets [S, a list page; not checked].
- **What I could not check:** each pack's licence file (I read search excerpts only); whether any of them fits our style; and the licence of `facesjs`'s artwork. The sandbox has no network, so packs would have to be attached by you.

**Our own rules still hold** (`docs/05`, `assets/mockups/README.md`): shipped art is made in code, by an artist, or from licensed packs; AI-generated images, including your ChatGPT concept art, are reference only; nothing is copied from another studio's art.

## 3. Principles [D]

1. **Code first, art swaps in.** Every visual is a recipe in data plus a generator function. A better version (an artist's or a CC0 pack's) replaces the generator without touching the sim.
2. **Data describes, the renderer draws.** A circuit lists its scenery, a team lists its campus style, a person stores a face as numbers. Saves hold numbers, not pictures.
3. **Fictional everywhere.** No photos, no real likeness, no real brands (sponsor logos come from the generator in doc 15).
4. **Everything is a slot** in the doc 18 pack system, so modders can replace a skin, a portrait or a building.
5. **Frozen where the cast is frozen.** Starting faces belong to the fixed cast (doc 13 section 3.5).

## 4. Living circuits [D]

### 4.1 What exists
Doc 03 specifies procedural low-poly scenery from scenery zones in the track file, and slice 2.5c builds it from your scenery kit (grandstands with a crowd, pit buildings, start gantry, helipad, control tower, fences, kerbs, tyre stacks, flags, billboards, floodlights, trees and palms). The 22 circuit drafts (reference only) give each circuit a setting type and a race time:

| Setting type | Circuits | Race time | Circuits |
|---|---|---|---|
| plains | 4 | day | 10 |
| mountain | 4 | late afternoon | 7 |
| forest | 3 | night | 5 |
| street, desert, coastal, industrial | 2 each | | |
| city park, lakeside, island | 1 each | | |

### 4.2 Five layers
1. **Base kit** (all circuits): the pieces above. Already planned in slice 2.5c.
2. **Biome sets** (one per setting type, ten): terrain colour ramp, vegetation, rocks, a horizon silhouette (hills, dunes, a skyline, the sea), water, sky and light. About 6 to 10 pieces each.
3. **Signature sets** (one per circuit, 22): three to five landmarks that make a circuit recognisable from the aerial camera: a harbour crane row, a lighthouse, a bridge over the back straight, a chimney stack and tank farm, a marina with yachts, a hillside chapel. About 110 pieces.
4. **Life**: crowd density and colours by round, moving helicopters, boats, flags in the wind, marshals' posts, steam from industrial sites, floodlights that glow at night, a pit lane that fills and empties. All cheap and instanced.
5. **Light and weather looks**: three time-of-day presets (day, late afternoon, night with floodlights) and the weather states from doc 17 (overcast, rain with spray and wet shine read from the water film).

Trackside billboards show the generated sponsor logos (doc 15). That is flavour only; exposure value stays a rule, not a picture.

### 4.3 How we build it
- **About 25 generator functions** (a building from a footprint, height and roof type; a tower; a crane; a bridge; a pier; a lighthouse; a dune cluster; a tree or rock cluster; a stand; a chimney; a tank farm; a container stack; a boat; a windmill and so on). **About 110 recipes** (a few numbers each) then make the signature pieces. The work is 25 generators and 110 recipes, not 110 models.
- Each circuit's recipe list lives in its track file (`scenery`), converted with the circuit (the other 20 circuits are still to be converted, `data/tracks/`).
- **Upgrade path:** selected generators can be replaced with CC0-kit models or an artist's models loaded as glTF. That needs the Three.js add-ons on disk, and it is the same attach-or-install item as `three.module.min.js`.
- **Budget:** draw calls and triangles are measured in the slice 2 benchmark. The quality setting drops layer 4 first, then signature detail.
- **Modding:** a track pack carries its recipe block and asset slots in the same format.

### 4.4 Version 1 target [D]
All ten biome sets, three landmarks per circuit, the life layer at medium density. More landmarks are post-launch free updates, which is how a living circuit list can keep growing.

### 4.5 What is left to bring the circuits to life (status, 6 Dec 2026) [D]

The owner asked at 03:36 on 6 Dec what track assets are left. This is the state of each layer today and where the work is counted. Sessions are from section 7.

| Layer | What exists today | What is left | Counted in |
|---|---|---|---|
| **Circuit data** | All 22 circuits are converted to track files (3,600 m to 6,500 m; design sheets in `data/tracks/design/`, built files in `data/tracks/`). The drafts in `data/tracks/drafts/` stay as reference only | Nothing for the geometry. Hand polish of the street circuits (they are boxy block layouts) can wait for the look pass | Done, doc 07 task 1.2a (6 Dec 2026) |
| **Scenery zones** | Each of the 22 files has 6 to 8 zones (a start metre, a length, a side, a kind and a note). The kinds are fixed by a test: grandstand_large, grandstand_small, pit_buildings, buildings, trees, hills, water, harbour, bridge, desert_dunes, cliffs, snow | New zone kinds only if the biome and signature layers need them [D] | Done with the conversion |
| **1. Base kit** | A spike in `src/render3d/spike/main.ts` draws crude boxes, cones and an instanced crowd, with one warm sun and soft shadows | The 17 pieces of slice 2.5c (two grandstand sizes, pit building, start gantry, helipad with windsock, office blocks, control tower, fences, kerbs, tyre stacks, flags, billboards, floodlights, camera pole, trees and palms) as small generators, and the first look pass (soft shadows, tilt-shift, colour grade) | Slice 2.5c |
| **2. Biome sets** | None of the 10 | Ten sets of 6 to 10 pieces: colour ramp, vegetation, rocks, horizon silhouette, water | Slice 8, 0.8 to 1.0 session with the light looks |
| **3. Signature sets** | None of the 22. No generator and no recipe is written | About 25 generators and about 110 recipes; version 1 needs about 66 (three landmarks for each of 22 circuits) | Slices 6 and 8, 1.5 to 2.0 sessions |
| **4. Life** | Only the instanced crowd in the spike | Crowd density and colours by round, helicopters, boats, flags in the wind, steam, floodlight glow, a pit lane that fills and empties | Slice 8, 0.6 to 0.8 session |
| **5. Light and weather** | One fixed sun | Three time-of-day presets (day, late afternoon, night with floodlights) and the doc 17 weather looks (overcast, rain with spray and shine) | Slice 8, with the biome sets |
| **Sponsor billboards** | Every one of the 227 sponsors has a logo recipe (layout, emblem, font, case) in `data/world/drafts/sponsors.json` | The code that draws a logo recipe onto a billboard texture | Doc 15 logo and decal work |
| **Surface marks and markers** [D, new] | Asphalt, kerbs, run-off, barriers, pit lane and the start line are in slice 2.5b | A racing line that darkens with running, tyre marks at corner exits, painted braking zones, pit-lane and grid markings, sector and start and finish boards | New: about 0.2 to 0.3 session (batch 18 item 11) |

**What a circuit looks like at each step:** after the base kit it is a plain miniature (grandstands, pit buildings, trees); after the biome sets it sits in the right landscape (desert, forest, coast, city); after the signature sets you can tell which circuit it is from the aerial camera; after the life layer it moves.

**Owner-side items:** concept art for circuits (reference only, any time), and a choice between hand-written generators and CC0 packs or an artist for selected pieces, which needs the Three.js add-ons or a glTF loader on disk (the same attach-or-install item as `three.module.min.js`). Nothing else blocks the work.

## 5. Team campuses [D]

### 5.1 What a campus is
Each team has a **campus**: a small aerial diorama of its headquarters in the same Three.js scene style as the circuits, shown on the facilities screen. It carries the five facilities of doc 16 (wind tunnel, CFD cluster, driving simulator, rigs and test equipment, manufacturing) plus the factory and offices, the race bay and garage, the logistics yard with trucks, a car park and grounds.

- **Stars show.** Each facility building has five visual tiers matching its one to five stars: a shed at one star, a showpiece at five.
- **Construction shows.** While an upgrade runs (60 to 130 weeks for the tunnel, doc 16 section 7.2) the site has a crane, scaffolding and a progress bar; the old rating applies until the work finishes.
- **Identity shows.** The campus takes the team's colours, logo and a style from its archetype (doc 13 section 3.3): for example a long glass-and-steel campus for the dominant works team, a brick works with a modern annex for the heritage independent, converted sheds with a test strip for the lean overachiever, a small unit for the newcomer. Founders choose a style.
- **Click-through.** Clicking a building opens its facility card (the card registry of doc 18 section 8.7).

### 5.2 How we build it
**About 12 module generators** (hall, long tunnel building, compute block with cooling units, simulator pod, composites shop, rig hall, race bay, logistics yard, HQ block, car park, grounds, site fence and gate) each taking a **tier** (1 to 5) and a **style** (four families: brick works, steel hall, glass campus, modular units) and the team palette. 20 campuses (ten set teams, four bench and six parked identities) come from data, not 20 models. Optional upgrade: the CC0 industrial kit for some modules.

### 5.3 Backdrops for people screens
Eight simple room backdrops tinted with team colours (office, garage, pit wall, simulator room, board room, press room, factory floor, motorhome) sit behind meeting and contract cards [D]. Built from layered shapes in code.

### 5.4 Version 1 target [D]
Two style families at launch, all five tiers, construction state and click-through. A third and fourth style come later.

## 6. Faces [owner asked; D]

### 6.1 What a face must do
- Every named person (the fixed cast of about 450 and everyone spawned later) has a face, shown at three sizes: about 64 px (timing tower, lists), 128 px (cards) and 256 to 512 px (meetings, contracts, the driver panel).
- The face looks like it belongs to the person's heritage and **stays the same person** as they age.
- It is **stored as numbers**, drawn in code, deterministic, and identical on every engine.
- It is never a photo and never an AI image.

### 6.2 What "based on ethnicity" means here
The sources show that a handful of coarse categories fails (section 2). So instead of one label:

1. Each **fictional country** gets a **heritage mix** in the world data, next to its naming pattern (doc 13 section 3.5): a short weighted list over about **ten broad heritage components** (for example Northern European, Southern European, Eastern European, Middle Eastern and North African, Sub-Saharan African, South Asian, East Asian, Southeast Asian, Pacific and Polynesian, Indigenous American) [D; you decide the list and each country's mix, section 10 item 5].
2. Each **person** draws a **heritage vector** from their country's mix. Many people are a blend of two or three components, as real people are, and a person born abroad can draw from another country's mix.
3. The vector sets **priors for about 40 continuous parameters**, not discrete parts: skin tone and undertone, head and jaw shape, eye size, spacing, tilt and lid fold, brow, nose bridge and width, lip fullness, ear size, hair texture, colour and hairline, facial-hair tendency, freckling. The **spread inside a group is larger than the shift between groups**, and no part belongs to one group alone, so faces overlap the way real populations do and no one is a caricature [D, tested in section 8].
4. **Heritage is cosmetic only.** It never touches skill, potential, scouting, contracts, the board or the media. It changes how a person looks and, through the country, how their name sounds. That keeps the face system out of the simulation.

### 6.3 The face model
- About **40 numbers** per face (quantised to a byte each, so about 50 bytes a face and about 25 KB for the whole starting cast), plus a hair style and a facial-hair style from libraries of about 20 each, and an optional accessory (glasses, cap, headset for engineers).
- **Age** is applied when drawing: wrinkles, bags, hairline, grey and weight come from the current age, so a 17-year-old Regional driver looks 17 and the same driver looks 28 eleven years later.
- **Expression**: five states (neutral, pleased, worried, angry, tired) as small offsets, so the mood system of doc 08 can show on faces in meetings.
- **Relatives** are supported by blending two parents' vectors, so a famous driver's child could resemble them. No family system exists; the model keeps the door open.
- **The renderer is separate from the data.** The same 40 numbers could be drawn in a flat style, a semi-realistic vector style, or later a 3D head; section 6.6 asks which.

### 6.4 Fixed starting faces, new faces for new people [owner, D]
- **Starting cast.** The world generator (doc 13 section 3.5) creates each person's heritage vector and face numbers from the **canonical world seed**, on a face stream keyed by the person's id. They are stored in the frozen world data (`data/world/`) under the same content hash as the rest of the cast. **Every save starts with the same faces.** The overrides file can fix any single face without regenerating anyone.
- **New people.** A young driver entering the ladder, a replacement staff member or a new academy intake gets a face when they spawn, from the **save seed**, keyed by (seed, person id), using the same generator and the heritage of the country or team pool they come from. It is stored in the save with the person, so reloading never changes it (doc 18 section 7.3).
- **Exact everywhere.** The face numbers use integer and basic arithmetic only, like the cast, so every engine produces the same face from the same seed. Only the drawing differs by engine, within pixel rounding.
- **Changing a face yourself.** The Customise screen (doc 18 section 8.8) gets a face editor with sliders, and the result goes into the player's "My changes" pack. A pack can replace any person's face numbers (best, because they stay sharp at every size and age) or supply a portrait image (doc 18 section 8.6).

### 6.5 Fairness and quality checks
- **Contact sheets** for each country, so you can read the faces of a country's people on one page.
- A **mix test** (the heritage shares of a large sample match the declared mix), an **overlap test** (no parameter separates groups cleanly), a **distinctness test** (no two people on a team or in a series are near-duplicates), and an **ageing test** (the same person at plus ten years is still recognisably the same).
- **A review before release** by several people of different backgrounds, because we cannot see our own blind spots from the code [D].
- A residual risk: a random face can resemble a real person by chance. No photos are used, and it goes on the lawyer's list (doc 18 section 10.10).

### 6.6 The visual style (needs your choice)
| Style | Look | Cost | Fit |
|---|---|---|---|
| **A. Flat cartoon** | Like Basketball GM: bold shapes, few details | Cheapest, clear at 64 px | Honest and quick, but plainer than your race screen mockup |
| **B. Stylised vector, semi-realistic** | Soft shading, believable proportions, visible age and mood | About 2 to 3 sessions | Matches the mood of the race screen, readable at every size. **Recommended** |
| **C. 3D low-poly head rendered to a sprite** | Consistent lighting, usable later in the pit-wall camera | About 4 to 6 sessions | Best long-term, biggest risk |

The look of a code-drawn face is hard to judge on paper. So I propose a **throwaway style sheet** of about twelve faces in styles A and B, as a design aid and not game code, for you to judge before the freeze (decision 4).

## 7. Plan impact [D]

| Item | Slice | Sessions |
|---|---|---|
| Biome sets (10), the three light presets and the weather looks | 8 | 0.8 to 1.0 |
| Signature sets: about 25 generators and 110 recipes, done as each circuit is converted | 6, 8 | 1.5 to 2.0 |
| Life layer: crowd, moving props, floodlights, sponsor boards | 8 | 0.6 to 0.8 |
| Surface marks and markers (section 4.5) [D, batch 18 item 11, not in the total until answered] | 8 | 0.2 to 0.3 |
| Campus: 12 module generators, tiers, two styles, construction state, click-through | 5, 8 | 1.5 to 2.0 |
| Eight room backdrops | 8 | 0.3 |
| Face generator and renderer (style B): 40 parameters, ageing, five expressions, hair and facial-hair libraries | 5a, 8 | 2.0 to 3.0 |
| Fixed faces in the world generator, country heritage mixes, contact sheets, overrides | 5a | 0.5 to 0.7 |
| Face editor in the Customise screen | 8 | 0.3 to 0.5 |
| Tests and the review pass | 8 | 0.3 |
| **Total** | | **about 7.8 to 10.6** |

About 1.3 to 1.6 sessions of that overlap work already inside slice 2.5c (base scenery) and slice 8 (art), so the **net addition is about +6.5 to +9.0 sessions**. That moves the release candidate estimate from about 72.5 to 93 to about **79 to 102 sessions**, or about 13 to 17 weeks at six sessions a week. It is a placeholder, and it is a large rise: the estimate has roughly doubled since the finalisation started. We have one finished slice to calibrate against, so the prototype's measured build rate is what should settle it (decision 7).

**Cut list for this round**, in order: the face editor, accessories and relatives, the four expression states beyond neutral and worried, the third and fourth campus styles, the room backdrops, the life layer's moving props, signature sets cut to two landmarks, then style B replaced by style A. **Not on the cut list:** faces stored as numbers with the heritage model and the fixed cast faces, because adding them after the cast is frozen would reshuffle everyone.

## 8. Tests (design) [D]
1. **Fixed cast faces:** the starting faces are identical in ten different save seeds, and a golden hash of all face numbers is pinned.
2. **New faces:** the same seed and the same spawn event give the same face; reloading does not change it; different seeds differ.
3. **Mix:** over 10,000 people per country the heritage shares match the country's declared mix within a tolerance.
4. **Overlap:** for each parameter, the shift between any two components is smaller than the spread inside a component by a set ratio, and no hair or part is exclusive to one component.
5. **Distinctness:** no two people on one team or in one series fall inside a minimum distance.
6. **Ageing:** a person at plus ten years stays within a recognition distance and shows age features.
7. **Rendering:** headless Chrome draws twenty reference faces at three sizes and compares them with stored images.
8. **Scenery:** every circuit's recipe builds, stays inside the draw-call budget, and no piece overlaps the track corridor or barriers.
9. **Campus:** every facility draws at every star tier and style, and the construction state appears while a project runs.
10. **Packs:** a pack can replace a face, a portrait, a building and a recipe, and a bad pack is rejected with a plain message (doc 18 section 8).

## 9. Risks

| Risk | Why it matters | What we do |
|---|---|---|
| Code-drawn faces look crude or uncanny | Faces are the most seen art in a people game | A style sheet before commitment; a renderer separate from the data so an artist's version swaps in |
| Heritage handled badly (stereotypes, or the mismatches Football Manager players report) | It is the most sensitive part of the game | Continuous blends, overlap tests, per-person overrides, contact sheets, a review by several people |
| Art has no bottom | Visual polish can eat the plan | A v1 target per item, a cut list, post-launch updates |
| CC0 pack licences were read from excerpts | A wrong licence breaks a release | Read each licence file at download; list it in `THIRD_PARTY.md` (doc 18 section 10.6) |
| Draw calls and memory with 22 signature sets, crowds and pack textures | Browser 3D is already tight (doc 07 risks) | Instancing, the quality setting, the benchmark in slice 2 |
| A face that is unreadable at 64 px | Timing tower and lists use the smallest size | Test every reference face at 64 px |
| Near-copies of real people by chance | Likeness claims | No photos; distinctness test; the lawyer's read |
| Faces added after the cast is frozen would reshuffle everyone | The owner wants the same faces in every seed | Faces are part of the frozen cast from the start |

## 10. Decisions (batch 14, answered 5 Dec 2026, 23:58: yes to all seven)

| # | Decision | Answer |
|---|---|---|
| 1 | **Living circuits:** five layers (base kit, ten biome sets, 22 signature sets, a life layer, light and weather looks), built from about 25 generators and 110 recipes, CC0 packs or an artist as the upgrade path. Version 1 target: all biome sets and three landmarks per circuit | Yes |
| 2 | **Team campuses:** a diorama per team from 12 module generators with five star tiers, two style families at launch, visible construction and click-through, plus eight room backdrops | Yes |
| 3 | **Face generator:** a heritage-mix model (about ten components per country mix, about 40 continuous parameters, age and five expressions), stored as numbers and drawn in code; heritage is cosmetic only | Yes |
| 4 | **Style and a style sheet:** choose style A, B or C. May I make a throwaway sheet of about twelve faces in styles A and B as a design aid before you decide? I recommend B | Yes: the throwaway sheet is approved, and style B is the working choice (the owner judges the sheet before the freeze) |
| 5 | **Heritage list and country mixes:** I propose the ten components in section 6.2 and a mix for each fictional country, and you read the contact sheets. Tell me if you want a different list, or to write the mixes yourself | Yes |
| 6 | **Fixed and new faces:** the starting cast's faces are part of the frozen world data (same in every seed, fixable by overrides); new people get faces from the save seed when they spawn; faces age; the Customise screen gets a face editor | Yes |
| 7 | **Scope:** accept the net +6.5 to +9.0 sessions (about 79 to 102 in total, still a placeholder) and the cut list in section 7, and recheck the total with the prototype's measured build rate before the freeze | Yes |

The owner added a request at 23:58 that is not part of this doc: team identities (names, three colours, histories, car shapes) and livery prompts. It is written in doc 21 and `assets/mockups/livery-prompts.md`.

**Owner-side items:** your concept art for circuits and facilities (reference only), any style you like for faces (examples, not copies); the Three.js add-ons or package installs, which now also matter for glTF models; and who reviews the faces before release.

## 11. Sources

- `facesjs` (faces.js) on GitHub and its project site: https://github.com/zengm-games/facesjs and https://zengm.com/facesjs/. Read as excerpts.
- Football Manager face packs and the NewGAN script: fmscout.com and sortitoutsi.net pages (for example https://www.fmscout.com/a-newgen-faces-script-by-krysler.html), and forum comments on mismatched regen faces. Excerpts.
- Kenney City Kit (Commercial, Industrial, Suburban) and KayKit City Builder Bits pages on itch.io and OpenGameArt (for example https://kenney-assets.itch.io/city-kit-suburban and https://kaylousberg.itch.io/city-builder-bits). Excerpts.
- `data/tracks/drafts/` (reference only) for setting types and race times; docs 03, 08, 13, 15, 16, 17 and 18 for the systems this round draws on.

**Second-read list:** the `facesjs` LICENSE and the licence of its artwork; each CC0 pack's licence file at download; whether any pack suits the aerial style; the Modular Racetrack pack on OpenGameArt; the glTF loader and Three.js add-ons offline.
