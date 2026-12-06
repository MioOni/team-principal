# Circuit drafts (T01 to T22)

Raw output of the ChatGPT circuit prompt (22 fictional circuits). Kept exactly as delivered, **reference only**: they are
design intent, not game data, and nothing here is loaded by the game. The files are:

| File | Content |
|---|---|
| `T01.json` to `T06.json` | The six "rich" circuits (14 demand factors, full climate, pit entry and exit ids, scenery zones tied to segments) |
| `T07-T22.json` | The sixteen "compact" circuits (6 demand factors, thinner climate, scenery zones with no segment ids) |

Rights: purely AI-generated text and data may not be copyrightable (not legal advice). Names are fictional, but check
each against real circuits before release. The shipped circuits will be our own converted layouts, not these files.

Check them yourself: `node scripts/check-circuits.ts` (add `--json` for machine output). The checks live in
`src/tracks/draft.ts` and are tested in `src/tracks/draft.test.ts`. The corner-speed check uses the era 1 car and the
friction model from `data/eras/era1-hybrid-drs.json` (about 5.4 g at 264 km/h on a 100 m radius, which matches what a 2017 car pulls).

## What the check found (22 circuits)

| Check | Result |
|---|---|
| Loads and ids | 22 circuits, 22 unique ids, 419 segments. Key names drift (`_0_10` / `_0_to_10`, numeric / string segment ids): handled by the loader |
| Lap length vs sum of segments | 4 circuits are off by more than 2% (T06 by 13%, T02 3.5%, T04 3.2%, T03 2.5%) |
| Turning adds up to a full circle | T02 turns only -17 degrees net, T04 -310, T06 +315. The other 19 are within 5 degrees of 360 |
| Loop closes when walked | **0 of 22 close.** Gap between finish and start is 4.5% to 95% of the lap (median 6%) |
| Elevation | Every circuit returns to height 0, but 5 put 15 to 45 m of climb inside one short corner (T01, T03, T04, T05, T06: gradients of 21% to 76%) |
| Corner speeds vs radius | **Stated apex speeds are about a quarter of what the radius allows** (median 24% per circuit, 20% to 62%). The same car would take a 100 m radius at about 260 km/h, the drafts say 85. T18 also has one corner too fast |
| Variety inside a circuit | 21 of 22 turn one way only (all left or all right). 22 of 22 have no corner sharper than 55 degrees (T02: 17 degrees), so no hairpin and no heavy braking zone |
| Variety between circuits | T07 to T22 are one recipe: 9 corners each, flat (3 m of relief), same angle list. T12, T14, T15, T18, T20, T22 share an identical corner sequence, and so do T13, T16, T17, T19, T21 |
| Terrain | Only T01 (45 m) and T05 (40 m) have 40 m or more of relief (target was 3). "Kestrel Ridge" at 1950 m has 3 m of relief |
| Mix against the prompt | Altitude 8 to 1950 m (2 above 1000 m), lap 3.6 to 6.5 km, long straights over 1.2 km on T01 and T04, 11 clockwise and 11 anticlockwise (prompt asked 15 and 7), 5 street circuits (asked 4), 1 stop-and-go (asked 2) |

## What is usable and what is not

Usable as design intent: names, archetype, setting and time of day, altitude, lap length and race laps, climate,
demand ratings, surface, strengths and weaknesses, scenery kinds, pit loss, DRS count. T01 to T06 also have a useful
order of straights and corners. Not usable as geometry: any segment list, and all radii and apex speeds.

## Conversion plan (slice 1 task 1.2a)

1. Keep the metadata of all 22 circuits as the "character sheet" of each circuit.
2. Build geometry in our own format from a seeded generator plus hand tuning. Corner radius comes from the target apex speed through the car model (`radiusForSpeed`), not from the drafts' radii. Closure is solved jointly: a Newton solve over the straight lengths and the corner angles, with the lap length fixed, so the loop closes without any straight stretching by more than a few percent.
3. Give each archetype its own recipe (number of long straights, hairpins, chicanes, left/right mix, elevation profile) so circuits stop looking alike.
4. Check the result: closure under 0.5% of the lap, turning +-360, gradient under 12%, apex speed within 1% of the design value (tests in `src/sim/tracks.test.ts`).
5. First two circuits for slice 1: a mixed 5 km one from T06 "Silverpine Grand Circuit" (flowing) and a short tight one from T02 "Monteluce Technical Park". The other 20 follow before slice 5.

**Status (6 Dec 2026):** all 22 circuits are converted. Design sheets are in `data/tracks/design/`, built circuits (track-v1) in `data/tracks/<id>.json`, rebuilt with `node scripts/build-tracks.ts`. `node scripts/bake-track-design.ts <id>` rounds a sheet and reports the shortest gap between parts of the lap. Differences from the drafts: T08, T14, T18 and T22 run clockwise (15 clockwise, 7 anticlockwise); T11 is stop-and-go; a sheet may set its own `archetype`; element names are regenerated from theme words; sim lap times differ from the drafts' guesses by up to 18%.
