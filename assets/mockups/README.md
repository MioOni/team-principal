# Art references (reference only, never shipped)

Concept art for era 1 (2014-2019 inspired), made by the owner with ChatGPT's image generator on 2 Dec 2026, using the prompts in `prompts.md`. All teams, drivers and circuits in the images are invented.

**Rules for these files**
1. They are reference for look and layout. They do not ship in the game.
2. The art that ships is built in code (slices 1-2) or made by an artist or from licensed asset packs (slice 8).
3. Purely AI-generated images may not be copyrightable, so we may not be able to protect or be sure we own them. The generator's terms should be checked before anything derived from them is released. This is a note, not legal advice.
4. Prompts name no real teams, drivers, sponsors or logos. New images must follow the same rule.

## What is here

| File | Shows | What we take from it |
|---|---|---|
| `era1-race-view-riviera.png` | Race screen: aerial 3D view of a fictional marina street circuit ("Riviera Circuit", round 5, lap 12 of 58) with the full HUD | The HUD layout (checklist below), the look of the camera (warm sun, soft shadows, tilt-shift depth of field), tags on the player's cars, tyre wear as a range |
| `era1-car-design-sheet.png` | One 2017-2019-style car: side, top, front, rear and 3/4 views, teal with white and orange stripes | Shape language (halo, shark fin, wide tyres, low wide rear wing) and a livery pattern. The views do not line up as true orthographic drawings, so we size the car from regulation dimensions and our car data, not from this sheet |
| `era1-scenery-kit.png` | Modular trackside kit: two grandstands, pit building, start gantry, helipad, offices, control tower, fences, kerbs, tyre stacks, flags, billboards, floodlights, camera pole, scissor lift, trees and palms | The list of scenery pieces for slice 2 (2.5c) and the style target for procedural meshes |
| `era1-livery-sheet-20-designs.png` | Twenty livery designs on the same car model (side, top, front and rear views each, numbered 01-20), made by the owner and saved 5 Dec 2026 "for now", no decision taken on them | Livery pattern and colour ideas for the 22 fictional teams (colour pairs, stripe shapes, white-gloss against matte-dark, nose and wing-endplate accents). **Superseded 6 Dec 2026:** the owner found it too busy and will redesign the liveries later; the teams now have three colours each (doc 21) and the prompts in `livery-prompts.md` replace it. A few colour schemes (for example the plain red, the orange and the dark green with gold) sit close to well-known real team colours; they get the same check as the circuit names before any release, and we pick distinct colour pairs per team when we assign them |

## Livery prompts

`livery-prompts.md` (6 Dec 2026) has one prompt per team (ten set teams, four bench identities) that makes the livery, adds the team logo and adds the sponsors in one go, plus a list of tweak prompts. Attach the car design sheet and the team's `logo.png`, `emblem.png` and `sponsors.png` from `assets/livery-kits/<TLA>/`, then paste the prompt. If one prompt is too much for the AI, each kit folder also has the same job split in three. The output is reference only and follows the same rules as above. The logos and sponsors come from the kit and are invented; check each result against the sheet.

## HUD checklist from the race screen (slice 2, task 2.5)

- Top bar: session and round, circuit name, weather (temperature, rain chance, track state)
- Timing tower: position, driver code, team colour bar, gap, tyre compound icon. The player's cars are highlighted
- Minimap top right: circuit outline with a dot per car
- Event line bottom left with an alert icon (for example a pit stop)
- Tags on the selected cars at their projected position
- One driver panel per player car: portrait, number and code, gap ahead, gap behind, tyre wear as a range, PIT button
- Race bar bottom centre: lap counter, progress bar, previous, pause and next, speed 1x, 2x, 4x

Our additions: a Data Centre button ("why am I slow?"), an orders and strategy button, and estimate markers on rivals' information. The sample gaps in the image do not add up and are placeholders. Real gaps come from the sim.

## Livery

The sheet's livery is one pattern. In the game a livery is parameters (base colour, accent colour, stripe style, sponsor block) so each fictional team gets its own.
