# 25 Livery system: season liveries, presets, customisation and import onto the 3D car

Status: draft v1, 7 Dec 2026, design round 13. **Batch 20 (section 12) is open.** Written after the owner's 02:04 answer to batch 15: the **uploaded liveries are the liveries for that season**, players can then **change the livery through Customise**, "whether uploading a livery package by the best way you see fit, since it would have to map onto the 3D model", and "we also need to add some **livery presets** and give them the ability to customise the livery extensively" [owner]. **Nothing here is built, and nothing will be until the freeze and "go".** It builds on doc 21 section 6.4 (liveries as recipes), doc 18 section 8.6 and 8.8 (skins and the Customise screen), doc 15 (the 23 decal spots) and doc 23 item 12 (the car body built in code).

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[K]** | General knowledge or standard technique; I did not research other games' livery tools this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values to test |

## 1. What the owner decided

| # | Decision | What follows |
|---|---|---|
| 1 | The liveries the owner uploaded are the **season liveries** | They are the default livery of each team for the season they were made for (section 8) |
| 2 | Players **change the livery in Customise** | A livery editor and an import path (sections 5 to 7) |
| 3 | Import "a livery package, **by the best way you see fit**", because it must **map onto the 3D model** | Two import routes: an exact one for texture files and an approximate one for flat views (section 6) |
| 4 | **Livery presets**, and **extensive** customisation | Section 4 and the layer list in section 5 |
| 5 | Bench identities (batch 15 item 7) change paint and name but **keep the staff and the team's facilities** (the new owner may replace the senior roles from the technical director up to the board: my reading of "maybe the TD up to the board"); the **designed team logos stay** (item 9) | Doc 21 and doc 13 are updated; the logo is the default and can be replaced in Customise |

## 2. The problem in one paragraph

A livery is a picture. A 3D car is a surface. Mapping one onto the other needs a **UV map**: for every point of the car's surface, which pixel of the picture goes there. If we build the car body in code (doc 23 item 12), **we own the UV map**, so the exact route is easy: we publish the layout, creators paint on it, and we put it on the car. The hard case is a creator who has **flat views** (a side view, a top view and so on, like the concept sheets) and no UV layout. For that we **project** the views onto the car and bake the result into our own texture layout. The projection is approximate and the design says so.

## 3. What a livery is [D]

A livery is a small record, not a picture, with a picture as one of the possible sources.

```
Livery {
  id, name, teamId, seasonYear?          // which team and season it is for
  source: "recipe" | "uv-pack" | "blueprint-pack"
  base:   { layoutPreset, colours[3], finish }     // the doc 21 triple
  zones:  { nose, frontWing, sidepodL, sidepodR, engineCover, rearWing, halo, floorEdge, rims ... → colour, finish }
  layers: Layer[]                        // stripes, shapes, patterns, text, numbers, imported images
  number: { font, colour, outline, placement }
  sponsorMode: "game" | "baked"          // doc 18 section 8.6
  atlas?: image                          // the baked texture when the source is a pack
}
```

- **Finish** (matte, satin, gloss) is look-only (doc 21 section 2).
- The **texture atlas** is one image per car, 2048 by 2048 by default and 4096 by 4096 at most, 8 MB (doc 18 slot table). It is **built once** when a livery changes (a bake on a canvas or in WebGL, a fraction of a second to a couple of seconds [K, to measure]) and cached. The game never draws layers per frame.
- Sponsors are drawn **on top** in the 23 spots by default (`sponsorMode: game`), so the sponsor system and the decal board keep working. A pack can bake its own logos with `sponsorMode: baked`; deals pay the same either way (doc 18).
- **Cosmetic only.** A livery has no effect on performance. The only effects are in doc 15's sponsor rules (a sponsor may ask for a colour; breaking a clause costs mood).

## 4. Presets [D]

About **sixteen presets at launch**, all made in code from the three colours, each a list of layers with a few parameters (width, angle, position). They are generic styles, not copies of any real team:

| Family | Examples (generic names) |
|---|---|
| Solid and accent | Solid with a nose accent; two-tone split at the waist; monochrome with one stripe |
| Stripes | Centre stripe; twin stripes; side flank stripe; pinstripe; a stripe that turns up the engine cover |
| Shapes | Chevron nose; swoosh from the sidepod; diagonal slash; sunburst from the nose; a wedge on the rear wing |
| Patterns | Checker band; fine gradient fade; tiled texture in the accent colour |
| Retro | Round number roundel with a wide band |

- **The ten set teams' layouts** from doc 21 section 6.4 are presets (so a player can start from "what Lyra looks like" with their own colours).
- Every preset reads the three colours and the finish, so changing one colour restyles the whole car. **Randomise within a style** and **match a sponsor's colours** (doc 15's colour request) are buttons.
- A preset is data (a layer list), so a mod can add presets with no code (doc 18 tier 1).

## 5. Customisation: the Livery editor [D]

In Customise (doc 18 section 8.8), for the player's own team (and any team through a pack). Three levels, so a beginner and an expert both have a way in:

1. **Pick a preset, set three colours and a finish.** Thirty seconds.
2. **Paint by zone.** Choose a part (nose, front wing, sidepod, engine cover, rear wing, halo, floor edge, rims) and give it a colour and a finish; mirror left and right or not.
3. **Layers.** A list of up to **24 layers**: a **shape** (stripe, chevron, wedge, wave, circle, line, star, and so on), a **pattern** (checks, dots, hatch, gradient, noise) or **text and numbers** (from the open-licence fonts we already outline for the logos, doc 21 section 7a) or an **imported image** (a logo or a motif, up to eight, 1024 by 1024 each). Each layer has a position along the car and across it, a size, a rotation, a colour, an opacity, a blend (normal or multiply), **mirror**, and a **mask** to chosen zones (only on the sidepods, say). Reorder, duplicate, hide, lock; undo and redo.

The editor shows the **car in 3D** (the W13 viewer of doc 23, turned with the mouse, with views and zoom) and the 23 sponsor spots as dashed plates that can be switched on to check clearance. Colour is never the only cue in the editor's own controls (doc 18).

**Helmets, overalls and pit crew kit** (doc 18 slots) use the same engine with their own small templates and presets. They come after the car.

## 6. Import: two routes, and how each maps onto the car [D]

### 6.1 Route A: the UV pack (exact)
- The game **exports a template** per car from the code-built body: the atlas layout with the part regions outlined and named, the 23 spot positions and the safe areas, plus a small JSON listing the regions. This is doc 18's "car texture template", made concrete once the car body exists (doc 23 item 12).
- The creator paints over it in any image editor and imports the PNG or WebP. **The mapping is exact** because the creator painted in our layout.
- Checks on import: dimensions, format, size; **no SVG and no embedded scripts**; decoded in a worker; a file that fails is rejected with a reason (doc 18).

### 6.2 Route B: the blueprint pack (flat views projected onto the car)
This is the route for the owner's concept sheets and anyone with views and no template.
- A pack has up to **five views**: **side** (right-hand), **top**, **front**, **rear** and **under**. Only the side view is required; a missing left side is the mirror of the right; a missing view is filled from the base colour and zones.
- The game **projects each view onto the car body** from its own direction. For every point of the surface it uses the view that faces that point best (side view on the flanks, top view on the upper surfaces, front on the nose and the front wing, rear on the rear wing, under on the floor), blending near the edges. This is the standard **triplanar** idea [K], with five views instead of three.
- **Alignment.** The picture and the model will not match exactly, because the model is built from the sheet's proportions and not copied from it (doc 23 item 12). So each view has an **alignment step**: the creator places two to four anchors (front axle centre, rear axle centre, nose tip, rear wing tip) on the picture; the game fits scale, offset and rotation to the model's matching points and shows the result live on the 3D car. Sliders for fine nudges.
- **The bake.** When the alignment is accepted, the game **bakes** the projection into our atlas (every texel of the atlas knows its 3D position, so it samples the view there). After that the livery is an ordinary atlas: fast to draw, and **editable with layers on top** to fix any bad patch.
- **Honest limits:** details in the picture that the model does not have (a wing element, a bargeboard) have nowhere to land; surfaces nearly edge-on to a view smear; and perspective in a concept image (instead of a flat, front-on view) gives a small drift. The preview shows these, and the fix is a layer or a second pass, not a promise of a perfect match. **An exact picture-to-3D conversion is not possible** (doc 23 item 12).

### 6.3 Route C: the recipe file (the sharing format)
The editor **exports a livery as a recipe**: a few kilobytes of text (the record in section 3, with layer data and any small imported images embedded or referenced). It is the preferred way to share, because it stays editable and it is small. Routes A and B produce an atlas image, which is shared as an ordinary pack (doc 18 section 8.4).

### 6.4 Safety and limits
Doc 18's rules apply: PNG or WebP, the size limits in its slot table, no SVG, no active content, no loading from the network. The editor never reads a file outside the pack chosen by the player.

## 7. Where the livery is used
- **The 3D race view** (aerial, trackside, chase), **the W13 car and decals screen**, the **garage and the campus** (doc 20), the **timing tower chip** (the base colour, doc 21 section 6.2) and the **team page**. The UI colours of a livery are given explicitly (doc 18 section 8.6) and, in the new UI rule, drive the interface theme (doc 23 section 14).
- **Quality:** the player's cars at full size, rivals at lower resolution by distance and the quality setting (doc 18 section 8.6 texture budget); the benchmark in slice 2 sets the numbers.

## 8. The owner's liveries as the season liveries [D]

- **A season livery table:** `liveries[teamId][seasonYear]` gives each team's livery for a season: a **skin** (a baked atlas from the owner's art) or a **recipe**. Season 1 uses the owner's uploaded liveries.
- **How they get on the car.** A build tool (`scripts/bake-livery.ts`) takes a team's views from the owner's files, runs route B with a saved alignment (tuned once per team, by hand, here), and writes the atlas. The result is checked against the 23 spots (do they fall on usable areas?) and the contrast of the base colour (doc 21 section 3 limits). It ships as a normal skin.
- **Later seasons.** A team's livery changes from year to year: the world generator picks a preset and a variation from the team's three colours and the sponsor colour requests, unless a pack supplies the art for that season (each further set of liveries the owner makes is another season, or another era).
- **The player's own team** starts from the season livery and can be changed at any time in Customise; changes are free and cosmetic. The previous livery stays in a list, so a player can go back.
- **Bench identities** take the paint of their new identity (a recipe from the doc 21 colours) and keep the staff and facilities (doc 13 and doc 21 updated); their logo is the designed one.

### 8.1 A flag the owner decides
The standing rule is that **shipped art is code, an artist or CC0 packs, and AI images are reference only**; the livery prompts and the concept sheets came from an image generator. If the uploaded liveries are AI images or edits of them, two things follow, and **it is the owner's call**: **copyright protection of AI-made images is uncertain** in several countries [K], and **Steam asks developers to disclose AI-generated content** in a shipped game [K, to verify against the current Steam rules before release]. The options are in batch 20 item 10. I treat your 02:04 answer as decided (the uploads are the liveries) and I will not raise this again unless asked.

## 9. The files I received
The uploaded liveries arrived as **`liverires.rar`**, 25 MB, and **I cannot open a RAR here** (the workspace has no RAR tool and no network to install one). Please re-send them as a **ZIP** or as loose PNG, JPG or WebP files. For each team I need: **which team and season** (the three-letter code is enough), **which views** it has (side, top, front, rear, under), and whether the image is a flat view or a render in perspective. Until then the bake tool is design only.

## 10. Tests (design) [D]
1. **Round trip (route A):** a template painted with a test pattern appears on the car in the right places; a checker on the flank is a checker on the flank in every view.
2. **Projection (route B):** a known test sheet (a grid with labelled anchors) projects within a stated tolerance on the model after alignment; edges blend without a visible seam; a missing view falls back cleanly.
3. **Bake:** the baked atlas of a team equals the same livery drawn live, to a tolerance; the 23 spots fall on usable areas for all 14 season liveries.
4. **Editor:** 24 layers, undo and redo to the start and back, mirror and mask correct, a recipe export imports to an identical atlas.
5. **Safety:** an SVG, a script-bearing file, an oversize or wrong-size image, a missing alignment, each rejected with its reason.
6. **Sponsors:** `game` shows decals in the 23 spots, `baked` does not, and payments are identical (doc 18 test 21).
7. **Contrast and identity:** the base colour of every season livery clears the doc 21 closeness limits, and a player's livery cannot make the timing tower illegible (the tower uses the code and a contrast-safe chip, doc 23).
8. **Budget:** twenty cars' atlases fit the texture budget at the quality settings (measured in the slice 2 benchmark).

## 11. Effect on the plan [D]

| Item | Session estimate | Already counted? |
|---|---|---|
| Livery layer engine and atlas bake (shapes, patterns, text, masks, mirror) | 0.6 to 0.9 | Doc 21 counts +0.3 for layout recipes |
| Sixteen presets | 0.2 to 0.3 | Inside the line above |
| The livery editor (layer list, handles, palette, undo, 3D preview, export) | 0.7 to 1.0 | Doc 18's Customise screen counts a part |
| Route A: template export and import | 0.2 to 0.3 | Doc 18 asset packs (0.7 to 1.0) count the slot |
| Route B: view alignment, triplanar bake, validation | 0.6 to 0.9 | New |
| The season livery table and the bake tool for 14 teams (tuning by hand) | 0.4 to 0.7 | New |
| Helmets, overalls, pit crew presets | 0.3 to 0.5 | Partly doc 18 |

The sum is about +2.3 to +3.7. About 0.5 to 0.8 of it is already inside doc 21, doc 18 and doc 23, so the net I add is about **+1.8 to +3.0 sessions** [D]. It depends on the code-built car body (doc 23 item 12), which is **before** this in the build order.

## 12. Batch 20 (open)

| # | Decision | Recommended | Answer |
|---|---|---|---|
| 1 | A livery is a recipe (preset, three colours, finish, zone paint, up to 24 layers, number) baked to one texture atlas per car; pack art is another source of the same atlas | Yes | Open |
| 2 | About 16 launch presets in code, with generic names, from the three colours, plus "randomise within a style" and "match a sponsor's colours" | Yes | Open |
| 3 | **Route A:** the game exports a UV template from the code-built car and imports the painted result (exact mapping) | Yes | Open |
| 4 | **Route B:** a blueprint pack of up to five flat views, projected onto the car with an alignment step (anchors and sliders) and baked to the atlas; approximate, with the limits in 6.2 | Yes | Open |
| 5 | **Route C:** liveries share as small recipe files; image packs follow doc 18's pack rules | Yes | Open |
| 6 | Your liveries are the **season 1 defaults**, baked by a build tool with a hand-tuned alignment per team; later seasons are generated variations unless you supply more | Yes | Open |
| 7 | Sponsor decals stay on top in the 23 spots by default; `baked` is the opt-in (doc 18) | Yes | Open |
| 8 | Helmets, overalls and pit-crew kit use the same engine and a few presets, after the car | Yes | Open |
| 9 | Livery changes are free, cosmetic and can be changed any time; they never touch performance; sponsors react only through doc 15's clauses | Yes | Open |
| 10 | **If the uploads are AI images (section 8.1):** (a) ship them as they are and accept the disclosure and the copyright uncertainty; (b) use them as the reference and ship **code recipes that match them** (the safe default; the uploads stay as the brief); (c) have an artist repaint them. This is your call; I will do what you choose | Your choice (my default: b for the shipped game, a for your own builds) | Open |
| 11 | Scope: about +1.8 to +3.0 sessions net, after the car body | Yes | Open |
| 12 | Please **re-send the liveries as a ZIP or loose images** with the team code and the views in each (section 9) | Needed | Open |
