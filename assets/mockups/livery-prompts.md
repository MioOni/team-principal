# Livery prompts

Proposed 6 Dec 2026 (doc 21, round 9; logos and sponsors added the same day, section 7a). Each team has **three prompts, used one after the other**: (1) the livery, (2) the team logo, (3) the sponsors. Each comes with the files to attach, in `assets/livery-kits/<TLA>/`. They are written for an image AI that is given the concept car sheet first. **The output is reference only**: it is not shipped, and an AI image may not be protected by copyright. In the game a livery is a layout, three colours and a finish, drawn in code (doc 21 section 6.4). Your own redesign can replace a layout later as a skin.

## How to use

1. **Livery.** Attach the concept car sheet (`assets/mockups/`, the car design sheet from prompt C in `prompts.md`) and paste prompt 1. Keep the best image.
2. **Logo.** Attach that image plus the team's `logo.png` and `emblem.png`, and paste prompt 2.
3. **Sponsors.** Attach the image from step 2 plus the team's `sponsors.png`, and paste prompt 3. If the AI struggles, ask for the large and medium spots first and the small spots in a second pass.
4. Check each result against the checklist before the next step, then iterate with one tweak at a time from the list at the end. Image AIs drift: change one thing, keep the rest. Image AIs often misspell logo text, so compare the words with the sheet.
5. Keep the images you like next to the prompts that made them. The only logos on a car are the ones in the kit; do not add real names, logos, flags or sponsors by hand. The rule in `README.md` stays.
6. The same three prompts are saved as `1-livery.txt`, `2-logo.txt` and `3-sponsors.txt` in each team's kit folder.

## What the prompts copy from real livery practice (doc 21 section 2)

- Real liveries are a brand: a dominant main colour with a second and an accent, repeated on both cars. So each prompt gives three colours and a clear split of where each goes.
- Matte, satin and gloss are stated, because matte reads more vividly on camera [S, Williams F1].
- Sponsor space is left clean in step 1 and filled in step 3 from a sheet, one logo per named spot (doc 15 section 5.2, the 23 spots). The team's own emblem sits on the nose and the front wing, outside the 23 [D].
- Sponsor logos are drawn in one colour, so the car keeps to its three colours.
- Real cars differ in nose, front-wing endplates, sidepod inlets and undercut, bargeboards, fin and T-wing, and rear-wing endplates [S, 2017 tech analyses]. Each prompt lists these for its team.

## Checklist for each result

- Exactly three colours plus carbon black and white (white only for numbers and roundels).
- The five views are in the same positions as the sheet.
- The shape differences show in the top and side views.
- No readable text, logos, flags or brand names; no real team's scheme. (Step 1 only. After steps 2 and 3 the only text is the team's logo and the sponsors from the sheet, spelt exactly as on the sheet.)
- The base colour is easy to name from a thumbnail (it must work as a 16-pixel chip).

## Prompts: the ten set teams

### T1 Lyra Motorsport (LYR)

Files to attach: `assets/livery-kits/LYR/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Lyra Motorsport". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: warm stone beige (#C9BFA9). Second colour: graphite grey (#2B2F36). Accent colour: electric blue (#2A6BFF).

PAINT LAYOUT. Stone on nose top, engine cover and upper sidepods; graphite on lower sidepods, floor edge and wing endplates; one thin blue line along the sidepod shoulder and the wing edges.

FINISH. Flat matte paint with no reflections, so the colours look even and saturated.

NUMBERS. Dark graphite digits inside a white roundel (the base colour is light), on the nose and the engine cover. No other text.

SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:
- Stance: Long wheelbase, high rake, very low and smooth from nose to tail.
- Nose: Slender tapered nose, no thumb bump, with a visible S-duct slot under the tip.
- Front wing: Five elements with tall, curved endplates and a stack of small downwash slits.
- Sidepods: Shallow wide inlets, extreme undercut and a very tight waist behind them.
- Bargeboards: Tall three-piece flow conditioners, each vane curved at the top.
- Engine cover: Very long and smooth; small low fin and a separate T-wing on its own pillar.
- Rear wing: Low and raked, three elements, rounded endplates.
- Details: Narrow tail, pushrod front suspension fairings, no louvres on the flanks.
In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Lyra Motorsport" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a round sand-coloured badge holding a charcoal lyre (a U-shaped harp with three thin vertical blue strings) and a small blue four-point star above it, with the word LYRA in wide-spaced geometric capitals, charcoal, with MOTORSPORT beneath it in small spaced capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#C9BFA9). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Lyra Motorsport" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 23 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, near-black (#14171C), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "dorvino" in a wide heavy sans-serif with "CONNECT" in small spaced capitals beneath, with three signal arcs to its left
2. right sidepod: the word "Lanternway" in a clean geometric sans-serif, with a ring with an orbiting dot to its left
3. engine cover: a hexagon outline with a dot above the word "AMBROSE" in a classical serif with "TRUST" in small spaced capitals beneath

Medium spots:
4. nose top: the word "Quarrybank" in a wide heavy sans-serif with "GEAR" in small spaced capitals beneath
5. front-wing endplate left: the word "calder" in a clean geometric sans-serif, with two stacked chevrons to its left
6. front-wing endplate right: the word "Windermoor" in a clean geometric sans-serif with "AIRLINES" in small spaced capitals beneath, with an upward arrow to its left
7. rear-wing endplate left: the word "kynetra" in a heavy italic sans-serif inside a thin rounded rectangle outline
8. rear-wing endplate right: the word "GALDRIN" in a clean geometric sans-serif with a thick underline with "EXPRESS" in small spaced capitals beneath
9. rear-wing top: the word "Nalvo" in a wide heavy sans-serif with "GAMES" in small spaced capitals beneath
10. airbox: the word "jorsten" in a wide heavy sans-serif with "ELECTRONICS" in small spaced capitals beneath, with a ring with a dot to its left

Small spots:
11. halo: the word "Mandrell" in a slab serif inside a thin rounded rectangle outline
12. shark fin left: the word "rinto" in a clean geometric sans-serif with a thick underline with "BAKERY" in small spaced capitals beneath
13. shark fin right: the word "nitra" in a clean geometric sans-serif with "THERAPEUTICS" in small spaced capitals beneath, with a plus sign in a ring to its left
14. rear-wing beam: three slanted stripes above the word "Garrick" in a heavy condensed sans-serif
15. sidepod front left: the word "Helvira" in a wide heavy sans-serif with "GUARD" in small spaced capitals beneath
16. sidepod front right: the word "Yotrel" in a wide heavy sans-serif with "DEVICES" in small spaced capitals beneath, with a four-point star to its left
17. front-wing flap left: the word "Zolta" in a wide heavy sans-serif inside a thin rounded rectangle outline
18. front-wing flap right: the word "vantro" in a clean geometric sans-serif with "LEISURE" in small spaced capitals beneath, with a small sun with rays to its left
19. mirror left: the word "Xandrel" in a clean geometric sans-serif, with a mountain peak to its left
20. mirror right: a lightning bolt above the word "Aldrava" in a clean geometric sans-serif with "ENERGY" in small spaced capitals beneath
21. rear impact structure: the word "Lanvier" in a wide heavy sans-serif
22. floor edge left: the word "Yarlen" in a wide heavy sans-serif, with a house shape to its left
23. floor edge right: a ring with a dot above the word "PRESTWICK" in a wide heavy sans-serif

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (23), logos in near-black on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Dorvino Connect | mobile network | Skeld |
| 2 | right sidepod | Lanternway Cloud | cloud | Asterra |
| 3 | engine cover | Ambrose Trust | retail bank | Asterra |
| 4 | nose top | Quarrybank Gear | outdoor gear | Asterra |
| 5 | front-wing endplate left | Calder Semiconductor | chipmaker | Norvale |
| 6 | front-wing endplate right | Windermoor Airlines | airline | Caldris |
| 7 | rear-wing endplate left | Kynetra Soda | soft drink | Caldria |
| 8 | rear-wing endplate right | Galdrin Express | courier | Tavora |
| 9 | rear-wing top | Nalvo Games | game publisher | Veloria |
| 10 | airbox | Jorsten Electronics | electronics | Rovinia |
| 11 | halo | Mandrell Kitchen | packaged food | Aurelia |
| 12 | shark fin left | Rinto Bakery | snacks | Rovinia |
| 13 | shark fin right | Nitra Therapeutics | pharma | Asterra |
| 14 | rear-wing beam | Garrick Group | construction | Lysara |
| 15 | sidepod front left | Helvira Guard | cybersecurity | Norvale |
| 16 | sidepod front right | Yotrel Devices | computers | Asterra |
| 17 | front-wing flap left | Zolta Oils | engine oil | Asterra |
| 18 | front-wing flap right | Vantro Leisure | resorts | Tavora |
| 19 | mirror left | Xandrel Travel | travel booking | Rovinia |
| 20 | mirror right | Aldrava Energy | renewables | Ordan |
| 21 | rear impact structure | Lanvier Oil | fuel retail | Asterra |
| 22 | floor edge left | Yarlen Supermarkets | supermarket | Nivara |
| 23 | floor edge right | Prestwick Steel | engineering | Lysara |

### T2 Vessanti Corse (VES)

Files to attach: `assets/livery-kits/VES/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Vessanti Corse". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: deep claret red (#7C1A33). Second colour: cream (#E8D9B0). Accent colour: antique gold (#D4A63A).

PAINT LAYOUT. Claret on nose, engine cover and sidepods; one cream stripe at a slant across each sidepod; gold pinstripe outlines and number roundels.

FINISH. High-gloss clear coat with sharp reflections and bright highlights.

NUMBERS. White digits on a dark claret panel, on the nose and the engine cover. No other text.

SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:
- Stance: Broad and muscular, mid rake, a slightly short wheelbase.
- Nose: Thumb-tip nose with a large inlet at the tip.
- Front wing: Scalloped outer elements and a wide footplate.
- Sidepods: Tall rectangular inlets with a moderate undercut and a curled shoulder vane.
- Bargeboards: Dense cluster with a large delta winglet.
- Engine cover: Big shark fin and a hooped T-wing.
- Rear wing: Wide, scalloped endplates and a small monkey-seat winglet below.
- Details: Cooling outlet slots behind the rear wheels.
In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Vessanti Corse" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a heater-shaped claret shield with a gold band across the top (three small claret dots on it) and a large cream letter V, with the word VESSANTI in classical serif capitals, claret, with CORSE beneath it in small spaced capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#7C1A33). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Vessanti Corse" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 23 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, white (#FFFFFF), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: four rounded squares above the word "Sorvo" in a clean geometric sans-serif with "TELECOM" in small spaced capitals beneath
2. right sidepod: the word "ZEPHYRA" in a classical serif inside a thin rounded rectangle outline
3. engine cover: the word "MOORFIELD" in a wide heavy sans-serif inside a thin rounded rectangle outline

Medium spots:
4. nose top: the word "savro" in a clean geometric sans-serif, with an upward arrow to its left
5. front-wing endplate left: the word "RENKO" in a classical serif
6. front-wing endplate right: the word "Hoskel" in a classical serif with a thick underline
7. rear-wing endplate left: a four-point star above the word "TREVIX" in a wide heavy sans-serif
8. rear-wing endplate right: the word "vorlek" in a clean geometric sans-serif, with four rounded squares to its left
9. rear-wing top: the word "sentoro" in a clean geometric sans-serif with "MARKET" in small spaced capitals beneath
10. airbox: four rounded squares above the word "madrigal" in a clean geometric sans-serif

Small spots:
11. halo: the word "LAVENDIS" in a clean geometric sans-serif with "POWER" in small spaced capitals beneath
12. shark fin left: the word "Corsetta" in a clean geometric sans-serif with a thick underline with "PROPERTIES" in small spaced capitals beneath
13. shark fin right: the word "vanterra" in a wide heavy sans-serif
14. rear-wing beam: the word "Cantrelle" in a clean geometric sans-serif, with a water drop to its left
15. sidepod front left: the word "STANMERE" in a classical serif, with a shield outline with a dot to its left
16. sidepod front right: the word "ODALYS" in a classical serif with a thick underline with "MAISON" in small spaced capitals beneath
17. front-wing flap left: a lightning bolt above the word "ISTARA" in a heavy condensed sans-serif with "ATHLETIC" in small spaced capitals beneath
18. front-wing flap right: a triangle with a cut-out above the word "Hollowick" in a clean geometric sans-serif with "AIRLINES" in small spaced capitals beneath
19. mirror left: the word "brovera" in a clean geometric sans-serif, with a leaf outline with a stem to its left
20. mirror right: the word "OAKHURST" in a heavy italic sans-serif
21. rear impact structure: the word "norwell" in a wide heavy sans-serif with "AUDIO" in small spaced capitals beneath, with two wave lines to its left
22. floor edge left: the word "INGLEMERE" in a classical serif with a thick underline with "TRUST" in small spaced capitals beneath
23. floor edge right: the word "Upton" in a clean geometric sans-serif, with a small sun with rays to its left

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (23), logos in white on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Sorvo Telecom | telecom infra | Veyra |
| 2 | right sidepod | Zephyra Horlogerie | watchmaker | Sahari |
| 3 | engine cover | Moorfield Freight | freight | Bellarion |
| 4 | nose top | Savro Send | payments app | Ardenne |
| 5 | front-wing endplate left | Renko Suites | hotel group | Eldwyn |
| 6 | front-wing endplate right | Hoskel Media | news media | Bellarion |
| 7 | rear-wing endplate left | Trevix Volt | energy drink | Noctis |
| 8 | rear-wing endplate right | Vorlek Systems | enterprise soft | Bellarion |
| 9 | rear-wing top | Sentoro Market | marketplace | Ordan |
| 10 | airbox | Madrigal Network | card network | Noctis |
| 11 | halo | Lavendis Power | water utility | Bellarion |
| 12 | shark fin left | Corsetta Properties | developer | Rovinia |
| 13 | shark fin right | Vanterra Play | streaming | Aurelia |
| 14 | rear-wing beam | Cantrelle Health | health tech | Rovinia |
| 15 | sidepod front left | Stanmere Mutual | insurer | Aurelia |
| 16 | sidepod front right | Odalys Maison | fashion house | Bellarion |
| 17 | front-wing flap left | Istara Athletic | sportswear | Saharim |
| 18 | front-wing flap right | Hollowick Airlines | airline | Ardenne |
| 19 | mirror left | Brovera Therapeutics | pharma | Tavora |
| 20 | mirror right | Oakhurst Dispatch | courier | Ilyon |
| 21 | rear impact structure | Norwell Audio | electronics | Lysara |
| 22 | floor edge left | Inglemere Trust | retail bank | Caldria |
| 23 | floor edge right | Upton Foods | packaged food | Pelagos |

### T3 Halvane Racing (HAL)

Files to attach: `assets/livery-kits/HAL/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Halvane Racing". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: deep violet (#3B1E8C). Second colour: hot pink (#FF3D81). Accent colour: bright aqua (#12E0D0).

PAINT LAYOUT. Violet body; hot-pink angular wedges on the sidepod front and the rear-wing lower plate; one thin aqua line on the wing edges.

FINISH. Flat matte paint with no reflections, so the colours look even and saturated.

NUMBERS. White digits, on the nose and the engine cover. No other text.

SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:
- Stance: Pointy and aggressive, high rake, sharp edges.
- Nose: Hollow-tip nose with a nostril slot and two pylons.
- Front wing: Arrow-shaped cut-outs in the endplates and a very high-downforce flap stack.
- Sidepods: Narrow, steep, with a pronounced S-curve and twin cooling gills on the flank.
- Bargeboards: Tall vertical fins with a notch near the floor.
- Engine cover: Short engine cover with a tall flat-topped shark fin; no T-wing.
- Rear wing: Twin-pillar mount with a deep central cut-out.
- Details: Pullrod rear suspension fairings visible over the gearbox.
In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Halvane Racing" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a deep-violet hexagon (point up) holding a pink letter H made of two vertical bars joined by a turquoise diagonal bar, with the word HALVANE in heavy wide sans-serif capitals, deep violet, with RACING beneath it in small spaced capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#3B1E8C). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Halvane Racing" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 22 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, white (#FFFFFF), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "DALMIRA" in a wide heavy sans-serif inside a thin rounded rectangle outline with "STEEL" in small spaced capitals beneath
2. right sidepod: the word "Gelvina" in a clean geometric sans-serif with "PAY" in small spaced capitals beneath, with a ring with an orbiting dot to its left
3. engine cover: three signal arcs above the word "Amarel" in a clean geometric sans-serif with "DATA" in small spaced capitals beneath

Medium spots:
4. nose top: a plus sign in a ring above the word "Berrino" in a clean geometric sans-serif with "MEDICAL" in small spaced capitals beneath
5. front-wing endplate left: the word "HADLEY" in a wide heavy sans-serif with "MART" in small spaced capitals beneath, with a leaf outline with a stem to its left
6. front-wing endplate right: the word "Ulmerin" in a clean geometric sans-serif with "LEISURE" in small spaced capitals beneath, with a leaf outline with a stem to its left
7. rear-wing endplate left: the word "PAVANTO" in a classical serif with "ESTATES" in small spaced capitals beneath
8. rear-wing endplate right: the word "ravensdale" in a clean geometric sans-serif with "SHOP" in small spaced capitals beneath, with a ring with an orbiting dot to its left
9. rear-wing top: the word "Draxen" in a clean geometric sans-serif with "RENEWABLES" in small spaced capitals beneath, with a leaf outline with a stem to its left
10. airbox: a small sun with rays above the word "Halvern" in a clean geometric sans-serif

Small spots:
11. halo: the word "NORTHSPAN" in a classical serif inside a thin rounded rectangle outline with "HOTELS" in small spaced capitals beneath
12. shark fin left: the word "Dimarra" in a classical serif with "MUTUAL" in small spaced capitals beneath, with a house shape to its left
13. shark fin right: the word "marenzo" in a clean geometric sans-serif, with a ring with an orbiting dot to its left
14. rear-wing beam: the word "AKLON" in a wide heavy sans-serif inside a thin rounded rectangle outline with "GAMES" in small spaced capitals beneath
15. sidepod front left: the word "YARDLOW" in a wide heavy sans-serif with "EXPEDITION" in small spaced capitals beneath, with a leaf outline with a stem to its left
16. sidepod front right: the word "Tamsin" in a clean geometric sans-serif with "FIBRE" in small spaced capitals beneath
17. front-wing flap left: the word "elmarch" in a heavy italic sans-serif with "FIZZ" in small spaced capitals beneath
18. front-wing flap right: the word "Harborline" in a clean geometric sans-serif with a thick underline
19. mirror left: the word "SELVARA" in a wide heavy sans-serif inside a thin rounded rectangle outline
20. mirror right: the word "Yarvo" in a clean geometric sans-serif with "SEND" in small spaced capitals beneath, with an upward arrow to its left
21. rear impact structure: the word "ZETHBURY" in a wide heavy sans-serif with "CARGO" in small spaced capitals beneath
22. floor edge left: the word "vardane" in a wide heavy sans-serif with "LABS" in small spaced capitals beneath, with four rounded squares to its left

LEAVE PLAIN (no sponsor): floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (22), logos in white on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Dalmira Steel | engineering | Norvale |
| 2 | right sidepod | Gelvina Pay | card network | Asterra |
| 3 | engine cover | Amarel Data | cloud | Norvale |
| 4 | nose top | Berrino Medical | health tech | Pelagos |
| 5 | front-wing endplate left | Hadley Mart | supermarket | Norvale |
| 6 | front-wing endplate right | Ulmerin Leisure | resorts | Norvale |
| 7 | rear-wing endplate left | Pavanto Estates | developer | Meridia |
| 8 | rear-wing endplate right | Ravensdale Shop | marketplace | Veloria |
| 9 | rear-wing top | Draxen Renewables | renewables | Norvale |
| 10 | airbox | Halvern Journeys | travel booking | Norvale |
| 11 | halo | Northspan Hotels | hotel group | Sahari |
| 12 | shark fin left | Dimarra Mutual | insurer | Noctis |
| 13 | shark fin right | Marenzo Works | enterprise soft | Asterra |
| 14 | rear-wing beam | Aklon Games | game publisher | Skeld |
| 15 | sidepod front left | Yardlow Expedition | outdoor gear | Ordan |
| 16 | sidepod front right | Tamsin Fibre | telecom infra | Norvale |
| 17 | front-wing flap left | Elmarch Fizz | soft drink | Bellarion |
| 18 | front-wing flap right | Harborline Power | water utility | Asterra |
| 19 | mirror left | Selvara Group | construction | Norvale |
| 20 | mirror right | Yarvo Send | payments app | Skeld |
| 21 | rear impact structure | Zethbury Cargo | freight | Norvale |
| 22 | floor edge left | Vardane Labs | computers | Norvale |

### T4 Wren Racing (WRN)

Files to attach: `assets/livery-kits/WRN/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Wren Racing". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: deep teal (#0B7C79). Second colour: off-white (#F4F1E8). Accent colour: coral (#FF6B6B).

PAINT LAYOUT. Teal body; a swoosh-shaped off-white block across the sidepod; coral on the nose tip and the front-wing flap edges.

FINISH. Soft satin paint with a gentle sheen and soft highlights, not mirror-like.

NUMBERS. White digits, on the nose and the engine cover. No other text.

SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:
- Stance: Compact and tidy, short wheelbase, mild rake.
- Nose: Short thumb nose with extended front-wing pillars that channel air under the nose.
- Front wing: Four elements, plain rounded endplates.
- Sidepods: Small round inlets, mild undercut, flat flanks.
- Bargeboards: Modest, two-piece.
- Engine cover: Low airbox; small plain shark fin, no T-wing.
- Rear wing: Plain straight endplates, two pillars.
- Details: No S-duct; a visible bump behind the front axle.
In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Wren Racing" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a teal arch-shaped badge holding a cream perched wren (round body, cocked tail, short beak) with a coral wing line, coral legs and a coral perch, with the word wren in heavy rounded lowercase letters, teal, with racing beneath it in light spaced lowercase. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#0B7C79). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Wren Racing" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 17 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, white (#FFFFFF), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "larkspur" in a clean geometric sans-serif
2. right sidepod: the word "Lunara" in a clean geometric sans-serif with "CONNECT" in small spaced capitals beneath, with two wave lines to its left
3. engine cover: the word "EVARUNE" in a heavy condensed sans-serif with "OIL" in small spaced capitals beneath, with a lightning bolt to its left

Medium spots:
4. nose top: the word "KRAGEN" in a wide heavy sans-serif
5. front-wing endplate left: the word "COLBROOK" in a wide heavy sans-serif, with a shield outline with a dot to its left
6. front-wing endplate right: the word "Foxglove" in a slab serif with "NEWS" in small spaced capitals beneath, with four rounded squares to its left
7. rear-wing endplate left: the word "BELLARO" in a wide heavy sans-serif with "ATHLETIC" in small spaced capitals beneath, with two stacked chevrons to its left
8. rear-wing endplate right: the word "ashborne" in a clean geometric sans-serif with "BAKERY" in small spaced capitals beneath, with a ring with a dot to its left
9. rear-wing top: a small sun with rays above the word "LINDHURST" in a classical serif with "TIME" in small spaced capitals beneath
10. airbox: three slanted stripes above the word "CALVARO" in a wide heavy sans-serif with "OILS" in small spaced capitals beneath

Small spots:
11. halo: the word "Barrowick" in a clean geometric sans-serif, with a four-point star to its left
12. shark fin left: the word "STONECROSS" in a classical serif inside a thin rounded rectangle outline
13. shark fin right: the word "Lorimer" in a clean geometric sans-serif with "JOURNEYS" in small spaced capitals beneath, with a mountain peak to its left
14. rear-wing beam: the word "KESTERMERE" in a clean geometric sans-serif
15. sidepod front left: the word "IRONVALE" in a slab serif
16. sidepod front right: the word "TARKAN" in a clean geometric sans-serif with "STORES" in small spaced capitals beneath
17. front-wing flap left: the word "rafferty" in a clean geometric sans-serif inside a thin rounded rectangle outline

LEAVE PLAIN (no sponsor): front-wing flap right, mirror left, mirror right, rear impact structure, floor edge left, floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (17), logos in white on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Larkspur Micro | chipmaker | Skeld |
| 2 | right sidepod | Lunara Connect | mobile network | Skeld |
| 3 | engine cover | Evarune Oil | fuel retail | Sahari |
| 4 | nose top | Kragen Surge | energy drink | Tavora |
| 5 | front-wing endplate left | Colbrook Secure | cybersecurity | Skeld |
| 6 | front-wing endplate right | Foxglove News | news media | Ardenne |
| 7 | rear-wing endplate left | Bellaro Athletic | sportswear | Caldria |
| 8 | rear-wing endplate right | Ashborne Bakery | snacks | Skeld |
| 9 | rear-wing top | Lindhurst Time | watchmaker | Ilyon |
| 10 | airbox | Calvaro Oils | engine oil | Caldris |
| 11 | halo | Barrowick Stream | streaming | Caldris |
| 12 | shark fin left | Stonecross Maison | fashion house | Noctis |
| 13 | shark fin right | Lorimer Journeys | travel booking | Skeld |
| 14 | rear-wing beam | Kestermere Estates | developer | Tavora |
| 15 | sidepod front left | Ironvale Engineering | engineering | Asterra |
| 16 | sidepod front right | Tarkan Stores | supermarket | Veyra |
| 17 | front-wing flap left | Rafferty Resorts | resorts | Skeld |

### T5 Penhallow Racing (PEN)

Files to attach: `assets/livery-kits/PEN/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Penhallow Racing". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: azure blue (#2F8FE5). Second colour: white (#F3F5F8). Accent colour: navy blue (#0A2A66).

PAINT LAYOUT. Azure upper body; white lower body and the fin; navy bands on the rear wing, the bargeboards and one low sidepod stripe.

FINISH. High-gloss clear coat with sharp reflections and bright highlights.

NUMBERS. White digits, on the nose and the engine cover. No other text.

SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:
- Stance: Classic and upright, short engine cover, long tail.
- Nose: Thumb nose, rounded.
- Front wing: Straight endplates and a flat footplate, five elements.
- Sidepods: Tall inlets and a gentle undercut.
- Bargeboards: Simple vertical vanes.
- Engine cover: Short cover with an oversized shark fin running far back; no T-wing.
- Rear wing: Straight endplates and a plain mount.
- Details: Mirrors on tall stalks above the bargeboards.
In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Penhallow Racing" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is an azure round badge with a white ring, a white lighthouse with navy bands and two pale light beams, and navy waves along the bottom, with the word PENHALLOW in navy slab-serif capitals, with RACING beneath it in small spaced capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#2F8FE5). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Penhallow Racing" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 22 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, near-black (#14171C), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "Umbrel" in a clean geometric sans-serif inside a thin rounded rectangle outline with "AIR" in small spaced capitals beneath
2. right sidepod: the word "evoltra" in a clean geometric sans-serif
3. engine cover: the word "TOLKA" in a clean geometric sans-serif, with a house shape to its left

Medium spots:
4. nose top: the word "ILVO" in a classical serif, with a triangle with a cut-out to its left
5. front-wing endplate left: the word "MIRKA" in a heavy condensed sans-serif inside a thin rounded rectangle outline with "CONSTRUCTION" in small spaced capitals beneath
6. front-wing endplate right: a water drop above the word "hermina" in a wide heavy sans-serif with "FIZZ" in small spaced capitals beneath
7. rear-wing endplate left: two stacked chevrons above the word "Tilden" in a heavy italic sans-serif with "SPORT" in small spaced capitals beneath
8. rear-wing endplate right: the word "GALLERO" in a wide heavy sans-serif, with a water drop to its left
9. rear-wing top: the word "Thornel" in a clean geometric sans-serif inside a thin rounded rectangle outline with "FIBRE" in small spaced capitals beneath
10. airbox: a ring with a dot above the word "KERROVA" in a classical serif

Small spots:
11. halo: the word "Torrena" in a clean geometric sans-serif with "ENERGY" in small spaced capitals beneath, with a small sun with rays to its left
12. shark fin left: the word "jaldora" in a clean geometric sans-serif with "WORKS" in small spaced capitals beneath, with four rounded squares to its left
13. shark fin right: the word "ROWLAND" in a classical serif with a thick underline with "SUITES" in small spaced capitals beneath
14. rear-wing beam: the word "JARNO" in a wide heavy sans-serif with "SECURE" in small spaced capitals beneath, with a ring with a dot to its left
15. sidepod front left: the word "Lumivox" in a heavy condensed sans-serif inside a thin rounded rectangle outline with "FUEL" in small spaced capitals beneath
16. sidepod front right: the word "harrowe" in a clean geometric sans-serif inside a thin rounded rectangle outline
17. front-wing flap left: the word "Joranta" in a clean geometric sans-serif with "MARKET" in small spaced capitals beneath, with an upward arrow to its left
18. front-wing flap right: the word "jessamy" in a clean geometric sans-serif with "COMPUTING" in small spaced capitals beneath, with a ring with a dot to its left
19. mirror left: the word "Wilmora" in a clean geometric sans-serif with "CARE" in small spaced capitals beneath, with a plus sign in a ring to its left
20. mirror right: a hexagon outline with a dot above the word "Gyrova" in a clean geometric sans-serif
21. rear impact structure: the word "grayhaven" in a clean geometric sans-serif inside a thin rounded rectangle outline with "BAKERY" in small spaced capitals beneath
22. floor edge left: the word "quentra" in a clean geometric sans-serif, with an upward arrow to its left

LEAVE PLAIN (no sponsor): floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (22), logos in near-black on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Umbrel Air | airline | Tavora |
| 2 | right sidepod | Evoltra Cloud | cloud | Nivara |
| 3 | engine cover | Tolka Mutual | insurer | Tavora |
| 4 | nose top | Ilvo Press | news media | Veloria |
| 5 | front-wing endplate left | Mirka Construction | construction | Lysara |
| 6 | front-wing endplate right | Hermina Fizz | soft drink | Tavora |
| 7 | rear-wing endplate left | Tilden Sport | sportswear | Tavora |
| 8 | rear-wing endplate right | Gallero Oils | engine oil | Asterra |
| 9 | rear-wing top | Thornel Fibre | telecom infra | Pelagos |
| 10 | airbox | Kerrova Time | watchmaker | Tavora |
| 11 | halo | Torrena Energy | renewables | Tavora |
| 12 | shark fin left | Jaldora Works | enterprise soft | Veyra |
| 13 | shark fin right | Rowland Suites | hotel group | Tavora |
| 14 | rear-wing beam | Jarno Secure | cybersecurity | Tavora |
| 15 | sidepod front left | Lumivox Fuel | fuel retail | Pelagos |
| 16 | sidepod front right | Harrowe Play | streaming | Nivara |
| 17 | front-wing flap left | Joranta Market | marketplace | Tavora |
| 18 | front-wing flap right | Jessamy Computing | computers | Rovinia |
| 19 | mirror left | Wilmora Care | health tech | Tavora |
| 20 | mirror right | Gyrova Silicon | chipmaker | Tavora |
| 21 | rear impact structure | Grayhaven Bakery | snacks | Tavora |
| 22 | floor edge left | Quentra Pay | payments app | Ordan |

### T6 Tessaro Works (TES)

Files to attach: `assets/livery-kits/TES/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Tessaro Works". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: bright yellow (#FFC800). Second colour: midnight blue (#1D2B53). Accent colour: silver-grey (#AEB8C7).

PAINT LAYOUT. Yellow upper body; midnight blue lower body and rear wing; one thin silver line along the shoulder.

FINISH. Soft satin paint with a gentle sheen and soft highlights, not mirror-like.

NUMBERS. Dark midnight-blue digits inside a white roundel (the base colour is light), on the nose and the engine cover. No other text.

SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:
- Stance: Sculpted, mid rake, wide track.
- Nose: Slim nose with a bridge-like lower keel and a delta vane under the chassis.
- Front wing: Four elements, outer flap raised, footplate with a ridge.
- Sidepods: Split inlet: a main mouth and a small upper intake.
- Bargeboards: Large delta winglet and a row of small vanes.
- Engine cover: Twin-inlet airbox with a visible roll hoop; medium fin.
- Rear wing: Beam wing with gill-like cuts; rounded endplates.
- Details: Wheel-arch winglets above the front tyres.
In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Tessaro Works" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a rounded yellow square holding a slanted navy letter T with a thin silver bar under its top bar, with the word TESSARO in heavy italic capitals, navy, with WORKS beneath it in small spaced capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#FFC800). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Tessaro Works" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 16 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, near-black (#14171C), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "Galvera" in a wide heavy sans-serif, with a ring with a dot to its left
2. right sidepod: the word "dovenna" in a clean geometric sans-serif with "WIRELESS" in small spaced capitals beneath, with three signal arcs to its left
3. engine cover: the word "BEVRO" in a wide heavy sans-serif with "LOGISTICS" in small spaced capitals beneath

Medium spots:
4. nose top: the word "MARLEND" in a clean geometric sans-serif with "POWER" in small spaced capitals beneath, with a water drop to its left
5. front-wing endplate left: a house shape above the word "Ilvaro" in a classical serif
6. front-wing endplate right: the word "BRAKEL" in a classical serif with "TRUST" in small spaced capitals beneath, with three rising bars to its left
7. rear-wing endplate left: the word "Zandora" in a classical serif
8. rear-wing endplate right: a four-point star above the word "ulrich" in a clean geometric sans-serif with "SOUND" in small spaced capitals beneath
9. rear-wing top: the word "GRAVIK" in a heavy italic sans-serif inside a thin rounded rectangle outline with "GAMES" in small spaced capitals beneath
10. airbox: the word "CASSIVA" in a slab serif

Small spots:
11. halo: the word "Estrelle" in a clean geometric sans-serif with "LABS" in small spaced capitals beneath, with a hexagon outline with a dot to its left
12. shark fin left: the word "ISENDAL" in a wide heavy sans-serif with "DISPATCH" in small spaced capitals beneath, with an upward arrow to its left
13. shark fin right: the word "WENTA" in a heavy italic sans-serif inside a thin rounded rectangle outline
14. rear-wing beam: four rounded squares above the word "Underby" in a slab serif
15. sidepod front left: the word "xerno" in a clean geometric sans-serif inside a thin rounded rectangle outline with "RESORTS" in small spaced capitals beneath
16. sidepod front right: the word "FARRONA" in a classical serif with "HOTELS" in small spaced capitals beneath

LEAVE PLAIN (no sponsor): front-wing flap left, front-wing flap right, mirror left, mirror right, rear impact structure, floor edge left, floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (16), logos in near-black on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Galvera Card | card network | Lysara |
| 2 | right sidepod | Dovenna Wireless | mobile network | Asterra |
| 3 | engine cover | Bevro Logistics | freight | Norvale |
| 4 | nose top | Marlend Power | water utility | Veyra |
| 5 | front-wing endplate left | Ilvaro Foods | packaged food | Eldwyn |
| 6 | front-wing endplate right | Brakel Trust | retail bank | Pelagos |
| 7 | rear-wing endplate left | Zandora Atelier | fashion house | Caldria |
| 8 | rear-wing endplate right | Ulrich Sound | electronics | Caldria |
| 9 | rear-wing top | Gravik Games | game publisher | Norvale |
| 10 | airbox | Cassiva Expedition | outdoor gear | Bellarion |
| 11 | halo | Estrelle Labs | pharma | Bellarion |
| 12 | shark fin left | Isendal Dispatch | courier | Pelagos |
| 13 | shark fin right | Wenta Volt | energy drink | Caldria |
| 14 | rear-wing beam | Underby Press | news media | Pelagos |
| 15 | sidepod front left | Xerno Resorts | resorts | Sahari |
| 16 | sidepod front right | Farrona Hotels | hotel group | Caldria |

### T7 Ravenscar Racing (RAV)

Files to attach: `assets/livery-kits/RAV/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Ravenscar Racing". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: bright orange (#FF5F1F). Second colour: petrol blue (#0F4C5C). Accent colour: cream (#FFE9C7).

PAINT LAYOUT. Orange upper body; petrol blue lower body, split by one long sweeping curve behind the cockpit; one cream pinstripe along the curve.

FINISH. High-gloss clear coat with sharp reflections and bright highlights.

NUMBERS. White digits, on the nose and the engine cover. No other text.

SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:
- Stance: Wide and flat, very narrow tail, tall coke-bottle.
- Nose: Short, blunt nose with a tiny tip.
- Front wing: Plain, bold shape with large endplates and few slits.
- Sidepods: Small round inlets high on the flank, like periscopes, with a deep undercut.
- Bargeboards: Two tall plain vanes.
- Engine cover: Very short, tapered like a dorsal ridge; shark fin with a Gurney-style trim.
- Rear wing: Large central pylon and a split beam wing.
- Details: No visible S-duct; air exits behind the front wheels.
In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Ravenscar Racing" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is an orange pointed shield holding a petrol-blue raven head in profile, made of flat angular facets, with a hooked beak and a small cream eye, with the word RAVENSCAR in tall condensed bold capitals, petrol blue, with RACING beneath it in small spaced condensed capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#FF5F1F). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Ravenscar Racing" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 23 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, near-black (#14171C), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "heldora" in a clean geometric sans-serif inside a thin rounded rectangle outline
2. right sidepod: the word "KALLISTO" in a wide heavy sans-serif inside a thin rounded rectangle outline
3. engine cover: the word "WYNDHAM" in a slab serif with "STEEL" in small spaced capitals beneath

Medium spots:
4. nose top: the word "Zindo" in a classical serif inside a thin rounded rectangle outline
5. front-wing endplate left: the word "IONOVA" in a clean geometric sans-serif with "POWER" in small spaced capitals beneath
6. front-wing endplate right: the word "yonder" in a wide heavy sans-serif, with two wave lines to its left
7. rear-wing endplate left: a leaf outline with a stem above the word "Quillon" in a clean geometric sans-serif with "ENERGY" in small spaced capitals beneath
8. rear-wing endplate right: the word "Kendrick" in a classical serif, with a triangle with a cut-out to its left
9. rear-wing top: the word "Quirina" in a wide heavy sans-serif with "CARGO" in small spaced capitals beneath
10. airbox: the word "Hadrova" in a clean geometric sans-serif, with a plus sign in a ring to its left

Small spots:
11. halo: the word "XYLORA" in a slab serif, with a triangle with a cut-out to its left
12. shark fin left: the word "CORVIK" in a wide heavy sans-serif with "LUBE" in small spaced capitals beneath
13. shark fin right: the word "pulvex" in a clean geometric sans-serif with "TELECOM" in small spaced capitals beneath, with three signal arcs to its left
14. rear-wing beam: the word "Tessel" in a classical serif
15. sidepod front left: the word "hanto" in a wide heavy sans-serif with "LABS" in small spaced capitals beneath, with four rounded squares to its left
16. sidepod front right: the word "Ostrel" in a clean geometric sans-serif, with a hexagon outline with a dot to its left
17. front-wing flap left: the word "JARVALE" in a classical serif with "INSURANCE" in small spaced capitals beneath, with a ring with a dot to its left
18. front-wing flap right: the word "osmo" in a wide heavy sans-serif, with a ring with an orbiting dot to its left
19. mirror left: the word "Wexla" in a light, wide-spaced sans-serif inside a thin rounded rectangle outline with "TIME" in small spaced capitals beneath
20. mirror right: the word "Brennick" in a wide heavy sans-serif with a thick underline with "CONSTRUCTION" in small spaced capitals beneath
21. rear impact structure: the word "TORVI" in a clean geometric sans-serif inside a thin rounded rectangle outline with "MART" in small spaced capitals beneath
22. floor edge left: the word "Ismere" in a clean geometric sans-serif, with a ring with an orbiting dot to its left
23. floor edge right: a mountain peak above the word "Corvane" in a clean geometric sans-serif

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (23), logos in near-black on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Heldora Compute | cloud | Ordan |
| 2 | right sidepod | Kallisto Oil | fuel retail | Nivara |
| 3 | engine cover | Wyndham Steel | engineering | Eldwyn |
| 4 | nose top | Zindo Savings | retail bank | Eldwyn |
| 5 | front-wing endplate left | Ionova Power | water utility | Sahari |
| 6 | front-wing endplate right | Yonder Electronics | electronics | Sahari |
| 7 | rear-wing endplate left | Quillon Energy | renewables | Eldwyn |
| 8 | rear-wing endplate right | Kendrick Properties | developer | Norvale |
| 9 | rear-wing top | Quirina Cargo | freight | Eldwyn |
| 10 | airbox | Hadrova Labs | pharma | Ardenne |
| 11 | halo | Xylora Expedition | outdoor gear | Eldwyn |
| 12 | shark fin left | Corvik Lube | engine oil | Rovinia |
| 13 | shark fin right | Pulvex Telecom | telecom infra | Veloria |
| 14 | rear-wing beam | Tessel Couture | fashion house | Noctis |
| 15 | sidepod front left | Hanto Labs | computers | Asterra |
| 16 | sidepod front right | Ostrel Works | enterprise soft | Pelagos |
| 17 | front-wing flap left | Jarvale Insurance | insurer | Eldwyn |
| 18 | front-wing flap right | Osmo Network | card network | Eldwyn |
| 19 | mirror left | Wexla Time | watchmaker | Eldwyn |
| 20 | mirror right | Brennick Construction | construction | Eldwyn |
| 21 | rear impact structure | Torvi Mart | supermarket | Ilyon |
| 22 | floor edge left | Ismere Connect | mobile network | Aurelia |
| 23 | floor edge right | Corvane Journeys | travel booking | Eldwyn |

### T8 Pallas Racing (PAL)

Files to attach: `assets/livery-kits/PAL/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Pallas Racing". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: white (#F3F5F8). Second colour: light violet (#8E74E6). Accent colour: deep violet (#3B1E8C).

PAINT LAYOUT. White body; a light-violet diagonal wedge on the sidepods and nose tip; dark violet on the wing endplates, a family link to Halvane.

FINISH. Flat matte paint with no reflections, so the colours look even and saturated.

NUMBERS. Deep-violet digits (the base colour is white), on the nose and the engine cover. No other text.

SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:
- Stance: Borrowed and busy: a year-old, cheaper copy of a bigger team's concept, mid rake.
- Nose: Curved finger nose with a pylon pair.
- Front wing: Four elements, endplates with a single slot.
- Sidepods: Narrow S-curve, with louvres cut into the flank.
- Bargeboards: Extra small winglets stacked above the main vanes.
- Engine cover: Curved shark fin with a rounded top and no T-wing.
- Rear wing: Endplates with one slot; single central pillar.
- Details: A visible seam where last year's floor meets this year's body.
In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Pallas Racing" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a white round badge with a deep-violet outline, holding a violet owl face: two big lilac eyes with violet rings, an angled brow bar, two ear tufts, a small beak and two chevrons on the chest, with the word PALLAS in light, wide-spaced capitals, deep violet, with RACING beneath it in small spaced capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#F3F5F8). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Pallas Racing" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 13 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, near-black (#14171C), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: a hexagon outline with a dot above the word "Tovik" in a clean geometric sans-serif
2. right sidepod: three signal arcs above the word "Gryphel" in a clean geometric sans-serif with "AIRWAYS" in small spaced capitals beneath
3. engine cover: the word "Norbray" in a wide heavy sans-serif, with four rounded squares to its left

Medium spots:
4. nose top: the word "Rovanta" in a clean geometric sans-serif with a thick underline with "BAZAAR" in small spaced capitals beneath
5. front-wing endplate left: the word "KARNELLE" in a heavy italic sans-serif with "ATHLETIC" in small spaced capitals beneath, with a lightning bolt to its left
6. front-wing endplate right: the word "STROVIK" in a wide heavy sans-serif
7. rear-wing endplate left: the word "THISTLEBURY" in a wide heavy sans-serif with "DISPATCH" in small spaced capitals beneath
8. rear-wing endplate right: the word "Dynatek" in a wide heavy sans-serif inside a thin rounded rectangle outline with "TV" in small spaced capitals beneath
9. rear-wing top: two wave lines above the word "favonia" in a clean geometric sans-serif
10. airbox: the word "wavelor" in a clean geometric sans-serif with "CRISP" in small spaced capitals beneath, with a small sun with rays to its left

Small spots:
11. halo: the word "delmara" in a clean geometric sans-serif with "HEALTH" in small spaced capitals beneath, with a water drop to its left
12. shark fin left: the word "Lorek" in a clean geometric sans-serif inside a thin rounded rectangle outline with "PAY" in small spaced capitals beneath
13. shark fin right: the word "YSELDA" in a wide heavy sans-serif, with a four-point star to its left

LEAVE PLAIN (no sponsor): rear-wing beam, sidepod front left, sidepod front right, front-wing flap left, front-wing flap right, mirror left, mirror right, rear impact structure, floor edge left, floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (13), logos in near-black on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Tovik Silicon | chipmaker | Noctis |
| 2 | right sidepod | Gryphel Airways | airline | Nivara |
| 3 | engine cover | Norbray Pay | card network | Ordan |
| 4 | nose top | Rovanta Bazaar | marketplace | Sahari |
| 5 | front-wing endplate left | Karnelle Athletic | sportswear | Caldria |
| 6 | front-wing endplate right | Strovik Secure | cybersecurity | Rovinia |
| 7 | rear-wing endplate left | Thistlebury Dispatch | courier | Asterra |
| 8 | rear-wing endplate right | Dynatek TV | streaming | Veloria |
| 9 | rear-wing top | Favonia Fizz | soft drink | Aurelia |
| 10 | airbox | Wavelor Crisp | snacks | Rovinia |
| 11 | halo | Delmara Health | health tech | Meridia |
| 12 | shark fin left | Lorek Pay | payments app | Rovinia |
| 13 | shark fin right | Yselda Studios | game publisher | Bellarion |

### T9 Brightwater Racing (BWR)

Files to attach: `assets/livery-kits/BWR/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Brightwater Racing". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: cyan (#43C6F0). Second colour: deep navy (#0D2B45). Accent colour: amber (#FF9F1C).

PAINT LAYOUT. Cyan from nose to tail; navy lower body and rear wing; amber on the front-wing tips and the number panel.

FINISH. Soft satin paint with a gentle sheen and soft highlights, not mirror-like.

NUMBERS. Dark navy digits inside a white roundel (the base colour is light), on the nose and the engine cover. No other text.

SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:
- Stance: Clean and conservative, mid rake.
- Nose: Standard thumb nose.
- Front wing: Four elements, flat plain endplates.
- Sidepods: Plain with a small inlet; narrow cooling outlets that look bought in.
- Bargeboards: Standard two-piece set.
- Engine cover: Plain shark fin, no T-wing.
- Rear wing: Plain endplates and a simple mount.
- Details: Parts that clearly came from a partner: a slightly different fairing style at the front.
In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Brightwater Racing" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a cyan round badge with an amber sun and rays rising over two midnight-blue waves, with the word brightwater in medium-weight lowercase letters, midnight blue, with racing beneath it in light spaced lowercase. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#43C6F0). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Brightwater Racing" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 12 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, near-black (#14171C), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: a lightning bolt above the word "Alvento" in a clean geometric sans-serif with "SOLAR" in small spaced capitals beneath
2. right sidepod: the word "Esperon" in a clean geometric sans-serif with "DEVICES" in small spaced capitals beneath, with a ring with a dot to its left
3. engine cover: the word "orsino" in a clean geometric sans-serif, with a ring with an orbiting dot to its left

Medium spots:
4. nose top: the word "synthara" in a classical serif, with a house shape to its left
5. front-wing endplate left: the word "STERLING" in a heavy condensed sans-serif inside a thin rounded rectangle outline with "CHARGE" in small spaced capitals beneath
6. front-wing endplate right: the word "PENDRAY" in a heavy italic sans-serif inside a thin rounded rectangle outline with "INTERACTIVE" in small spaced capitals beneath
7. rear-wing endplate left: the word "Brynex" in a classical serif
8. rear-wing endplate right: the word "DANVERE" in a wide heavy sans-serif, with a ring with a dot to its left
9. rear-wing top: the word "vellana" in a clean geometric sans-serif with a thick underline with "SODA" in small spaced capitals beneath
10. airbox: the word "Olvera" in a clean geometric sans-serif with "MEDICAL" in small spaced capitals beneath, with a ring with an orbiting dot to its left

Small spots:
11. halo: the word "BRINDLE" in a wide heavy sans-serif with "GROUP" in small spaced capitals beneath, with a hexagon outline with a dot to its left
12. shark fin left: the word "kalmera" in a clean geometric sans-serif, with a leaf outline with a stem to its left

LEAVE PLAIN (no sponsor): shark fin right, rear-wing beam, sidepod front left, sidepod front right, front-wing flap left, front-wing flap right, mirror left, mirror right, rear impact structure, floor edge left, floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (12), logos in near-black on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Alvento Solar | renewables | Veloria |
| 2 | right sidepod | Esperon Devices | computers | Ilyon |
| 3 | engine cover | Orsino Software | enterprise soft | Ardenne |
| 4 | nose top | Synthara Kitchen | packaged food | Eldwyn |
| 5 | front-wing endplate left | Sterling Charge | energy drink | Meridia |
| 6 | front-wing endplate right | Pendray Interactive | game publisher | Pelagos |
| 7 | rear-wing endplate left | Brynex Hotels | hotel group | Pelagos |
| 8 | rear-wing endplate right | Danvere Industries | engineering | Eldwyn |
| 9 | rear-wing top | Vellana Soda | soft drink | Pelagos |
| 10 | airbox | Olvera Medical | health tech | Pelagos |
| 11 | halo | Brindle Group | construction | Meridia |
| 12 | shark fin left | Kalmera Therapeutics | pharma | Aurelia |

### T10 Dunmere Racing (DUN)

Files to attach: `assets/livery-kits/DUN/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Dunmere Racing". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: chocolate brown (#8A5A2B). Second colour: sand (#E8DCC8). Accent colour: azure blue (#1E88C8).

PAINT LAYOUT. Brown upper body; sand lower body and rear wing; one thin double azure stripe, an old-fashioned touch.

FINISH. High-gloss clear coat with sharp reflections and bright highlights.

NUMBERS. White digits, on the nose and the engine cover. No other text.

SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:
- Stance: Old-fashioned and narrow, low rake.
- Nose: High, narrow nose.
- Front wing: Three elements, minimal slits, small endplates.
- Sidepods: Short with large visible cooling louvres on top; flat flanks.
- Bargeboards: A single simple vane.
- Engine cover: Small shark fin; no T-wing.
- Rear wing: Plain straight endplates; one central pillar.
- Details: Long, flat, empty panels that suit sponsor decals.
In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Dunmere Racing" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a bronze egg-shaped oval holding three bone-coloured hills above an azure lake with two reflection lines, with the word DUNMERE in bold serif capitals, bronze, with RACING beneath it in small spaced capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#8A5A2B). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Dunmere Racing" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 16 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, white (#FFFFFF), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "QUENBY" in a light, wide-spaced sans-serif
2. right sidepod: the word "Lytrix" in a clean geometric sans-serif, with a hexagon outline with a dot to its left
3. engine cover: the word "montrel" in a clean geometric sans-serif with "AIRWAYS" in small spaced capitals beneath, with a triangle with a cut-out to its left

Medium spots:
4. nose top: the word "Novaria" in a wide heavy sans-serif with a thick underline
5. front-wing endplate left: four rounded squares above the word "Ulmo" in a clean geometric sans-serif
6. front-wing endplate right: the word "ARKWELL" in a heavy condensed sans-serif inside a thin rounded rectangle outline with "OILS" in small spaced capitals beneath
7. rear-wing endplate left: the word "XENTRA" in a wide heavy sans-serif with a thick underline
8. rear-wing endplate right: a mountain peak above the word "NUVEX" in a clean geometric sans-serif
9. rear-wing top: the word "Radvik" in a wide heavy sans-serif, with three slanted stripes to its left
10. airbox: the word "KELBURNE" in a wide heavy sans-serif inside a thin rounded rectangle outline with "STORES" in small spaced capitals beneath

Small spots:
11. halo: the word "FENDRAVA" in a heavy condensed sans-serif with "OIL" in small spaced capitals beneath
12. shark fin left: the word "PIVRA" in a heavy condensed sans-serif inside a thin rounded rectangle outline with "VOLT" in small spaced capitals beneath
13. shark fin right: the word "Irenvo" in a clean geometric sans-serif with "FIBRE" in small spaced capitals beneath, with four rounded squares to its left
14. rear-wing beam: a leaf outline with a stem above the word "Foxton" in a clean geometric sans-serif
15. sidepod front left: the word "Quarrel" in a wide heavy sans-serif, with a shield outline with a dot to its left
16. sidepod front right: the word "BELMORA" in a classical serif, with a house shape to its left

LEAVE PLAIN (no sponsor): front-wing flap left, front-wing flap right, mirror left, mirror right, rear impact structure, floor edge left, floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (16), logos in white on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Quenby Watches | watchmaker | Sahari |
| 2 | right sidepod | Lytrix Semiconductor | chipmaker | Veyra |
| 3 | engine cover | Montrel Airways | airline | Sahari |
| 4 | nose top | Novaria Bakery | snacks | Ordan |
| 5 | front-wing endplate left | Ulmo Cloud | cloud | Meridia |
| 6 | front-wing endplate right | Arkwell Oils | engine oil | Nivara |
| 7 | rear-wing endplate left | Xentra Couriers | courier | Ardenne |
| 8 | rear-wing endplate right | Nuvex Land | developer | Nivara |
| 9 | rear-wing top | Radvik Athletic | sportswear | Nivara |
| 10 | airbox | Kelburne Stores | supermarket | Nivara |
| 11 | halo | Fendrava Oil | fuel retail | Nivara |
| 12 | shark fin left | Pivra Volt | energy drink | Asterra |
| 13 | shark fin right | Irenvo Fibre | telecom infra | Caldria |
| 14 | rear-wing beam | Foxton Resorts | resorts | Nivara |
| 15 | sidepod front left | Quarrel Secure | cybersecurity | Nivara |
| 16 | sidepod front right | Belmora Mutual | insurer | Nivara |

## Prompts: the four bench identities

A bench identity takes over a bought-out team's car, so these change the paint, the logo and the sponsors only. Use them on any of the ten shapes. A bench car carries its 3 large and 7 medium sponsors and no small ones.

### B1 Aldermoor Racing (ALD)

Files to attach: `assets/livery-kits/ALD/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Aldermoor Racing". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: purple (#7A3DB8). Second colour: pale lilac (#E9E2F2). Accent colour: amber (#FFB84D).

PAINT LAYOUT. Purple body; pale lilac lower body; amber on the front-wing tips and number roundels.

FINISH. Soft satin paint with a gentle sheen and soft highlights, not mirror-like.

NUMBERS. White digits, on the nose and the engine cover. No other text.

SHAPE. Do not change the car's shape. Only the paint changes.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Aldermoor Racing" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a purple octagon holding a pale-lilac alder leaf with an apricot midrib and apricot veins, with the word ALDERMOOR in bold serif capitals, purple, with RACING beneath it in small spaced capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#7A3DB8). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Aldermoor Racing" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 10 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, white (#FFFFFF), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "LUMARO" in a clean geometric sans-serif
2. right sidepod: the word "Ormond" in a clean geometric sans-serif with "CONNECT" in small spaced capitals beneath, with a ring with an orbiting dot to its left
3. engine cover: the word "ARVANEL" in a wide heavy sans-serif inside a thin rounded rectangle outline

Medium spots:
4. nose top: the word "FONTI" in a wide heavy sans-serif with "OUTDOOR" in small spaced capitals beneath, with a mountain peak to its left
5. front-wing endplate left: the word "Nerovia" in a wide heavy sans-serif with "ELECTRONICS" in small spaced capitals beneath, with a ring with a dot to its left
6. front-wing endplate right: the word "jasper" in a clean geometric sans-serif with "TRAVEL" in small spaced capitals beneath
7. rear-wing endplate left: a leaf outline with a stem above the word "Whitmoor" in a classical serif
8. rear-wing endplate right: the word "Perrault" in a clean geometric sans-serif with "WALLET" in small spaced capitals beneath, with a four-point star to its left
9. rear-wing top: the word "mirovane" in a slab serif with "FOODS" in small spaced capitals beneath, with a small sun with rays to its left
10. airbox: the word "Everly" in a clean geometric sans-serif with "UTILITIES" in small spaced capitals beneath

LEAVE PLAIN (no sponsor): halo, shark fin left, shark fin right, rear-wing beam, sidepod front left, sidepod front right, front-wing flap left, front-wing flap right, mirror left, mirror right, rear impact structure, floor edge left, floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (10), logos in white on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Lumaro Trust | retail bank | Meridia |
| 2 | right sidepod | Ormond Connect | mobile network | Veloria |
| 3 | engine cover | Arvanel Freight | freight | Ilyon |
| 4 | nose top | Fonti Outdoor | outdoor gear | Tavora |
| 5 | front-wing endplate left | Nerovia Electronics | electronics | Meridia |
| 6 | front-wing endplate right | Jasper Travel | travel booking | Ilyon |
| 7 | rear-wing endplate left | Whitmoor Couture | fashion house | Caldria |
| 8 | rear-wing endplate right | Perrault Wallet | payments app | Aurelia |
| 9 | rear-wing top | Mirovane Foods | packaged food | Veyra |
| 10 | airbox | Everly Utilities | water utility | Meridia |

### B2 Auvel Automotive (AUV)

Files to attach: `assets/livery-kits/AUV/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Auvel Automotive". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: pale lime green (#BEF5A3). Second colour: deep pine green (#14342B). Accent colour: electric blue (#3A6BFF).

PAINT LAYOUT. Pale lime body; deep pine green lower body; electric blue on the sidepod shoulder and the rear-wing endplates.

FINISH. Flat matte paint with no reflections, so the colours look even and saturated.

NUMBERS. Dark pine-green digits (the base colour is light), on the nose and the engine cover. No other text.

SHAPE. Do not change the car's shape. Only the paint changes.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Auvel Automotive" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a pale-green round badge with a bottle-green ring, a bottle-green letter A and a blue crossbar, with the word AUVEL in semi-bold wide-spaced capitals, bottle green, with AUTOMOTIVE beneath it in small light spaced capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#BEF5A3). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Auvel Automotive" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 10 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, near-black (#14171C), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "NESBIT" in a classical serif inside a thin rounded rectangle outline with "MUTUAL" in small spaced capitals beneath
2. right sidepod: the word "NELVORA" in a wide heavy sans-serif
3. engine cover: the word "GELKO" in a wide heavy sans-serif inside a thin rounded rectangle outline with "INDUSTRIES" in small spaced capitals beneath

Medium spots:
4. nose top: the word "vickery" in a clean geometric sans-serif with a thick underline with "SHOP" in small spaced capitals beneath
5. front-wing endplate left: the word "FLUXEN" in a classical serif with "PRESS" in small spaced capitals beneath
6. front-wing endplate right: the word "morvek" in a wide heavy sans-serif, with a play triangle to its left
7. rear-wing endplate left: two wave lines above the word "Pennyfold" in a clean geometric sans-serif with "MOBILE" in small spaced capitals beneath
8. rear-wing endplate right: the word "IVANOR" in a wide heavy sans-serif with a thick underline
9. rear-wing top: the word "valewick" in a clean geometric sans-serif, with a hexagon outline with a dot to its left
10. airbox: the word "HEXORA" in a classical serif with "SUITES" in small spaced capitals beneath

LEAVE PLAIN (no sponsor): halo, shark fin left, shark fin right, rear-wing beam, sidepod front left, sidepod front right, front-wing flap left, front-wing flap right, mirror left, mirror right, rear impact structure, floor edge left, floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (10), logos in near-black on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Nesbit Mutual | insurer | Caldria |
| 2 | right sidepod | Nelvora Oil | fuel retail | Ilyon |
| 3 | engine cover | Gelko Industries | engineering | Meridia |
| 4 | nose top | Vickery Shop | marketplace | Ilyon |
| 5 | front-wing endplate left | Fluxen Press | news media | Veloria |
| 6 | front-wing endplate right | Morvek Stream | streaming | Aurelia |
| 7 | rear-wing endplate left | Pennyfold Mobile | mobile network | Aurelia |
| 8 | rear-wing endplate right | Ivanor Oils | engine oil | Ilyon |
| 9 | rear-wing top | Valewick Fibre | telecom infra | Caldris |
| 10 | airbox | Hexora Suites | hotel group | Tavora |

### B3 Marisol Racing (MAR)

Files to attach: `assets/livery-kits/MAR/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Marisol Racing". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: raspberry (#C20061). Second colour: peach (#FFE4D1). Accent colour: royal blue (#2457C5).

PAINT LAYOUT. Raspberry body; peach lower body and wing endplates; deep blue on the number panel and the nose tip.

FINISH. High-gloss clear coat with sharp reflections and bright highlights.

NUMBERS. White digits, on the nose and the engine cover. No other text.

SHAPE. Do not change the car's shape. Only the paint changes.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Marisol Racing" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a magenta round badge with a blush half-sun and rays over cobalt-blue waves, with the word marisol in bold lowercase letters, cobalt blue, with racing beneath it in bold lowercase. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#C20061). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Marisol Racing" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 10 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, white (#FFFFFF), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "iravel" in a clean geometric sans-serif with "AIRLINES" in small spaced capitals beneath, with three signal arcs to its left
2. right sidepod: two stacked chevrons above the word "Tavenna" in a clean geometric sans-serif with "SEMICONDUCTOR" in small spaced capitals beneath
3. engine cover: a ring with an orbiting dot above the word "garland" in a clean geometric sans-serif with "SYSTEMS" in small spaced capitals beneath

Medium spots:
4. nose top: the word "yewdale" in a clean geometric sans-serif with "CRISP" in small spaced capitals beneath, with a small sun with rays to its left
5. front-wing endplate left: the word "Ralto" in a clean geometric sans-serif with "SOLAR" in small spaced capitals beneath, with a leaf outline with a stem to its left
6. front-wing endplate right: the word "kolvi" in a clean geometric sans-serif with "BAZAAR" in small spaced capitals beneath
7. rear-wing endplate left: the word "SUNDARA" in a wide heavy sans-serif with "BUILD" in small spaced capitals beneath
8. rear-wing endplate right: the word "FALLOWELL" in a heavy italic sans-serif with "STUDIOS" in small spaced capitals beneath
9. rear-wing top: the word "emberwell" in a wide heavy sans-serif with "DRINKS" in small spaced capitals beneath
10. airbox: the word "FIOREL" in a classical serif inside a thin rounded rectangle outline

LEAVE PLAIN (no sponsor): halo, shark fin left, shark fin right, rear-wing beam, sidepod front left, sidepod front right, front-wing flap left, front-wing flap right, mirror left, mirror right, rear impact structure, floor edge left, floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (10), logos in white on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Iravel Airlines | airline | Eldwyn |
| 2 | right sidepod | Tavenna Semiconductor | chipmaker | Caldris |
| 3 | engine cover | Garland Systems | enterprise soft | Sahari |
| 4 | nose top | Yewdale Crisp | snacks | Caldris |
| 5 | front-wing endplate left | Ralto Solar | renewables | Rovinia |
| 6 | front-wing endplate right | Kolvi Bazaar | marketplace | Caldris |
| 7 | rear-wing endplate left | Sundara Build | construction | Norvale |
| 8 | rear-wing endplate right | Fallowell Studios | game publisher | Skeld |
| 9 | rear-wing top | Emberwell Drinks | soft drink | Skeld |
| 10 | airbox | Fiorel Properties | developer | Aurelia |

### B4 Tolland Grand Prix (TOL)

Files to attach: `assets/livery-kits/TOL/logo.png`, `emblem.png`, `sponsors.png`.

**Prompt 1: livery** (attach the concept car sheet)

```
Take the attached concept car sheet and redraw it as the livery for a fictional racing team called "Tolland Grand Prix". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).

COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: aubergine (#451736). Second colour: antique gold (#D9A441). Accent colour: ivory (#E8E1D3).

PAINT LAYOUT. Aubergine body; gold nose and sidepod band; ivory number roundels and a thin ivory line on the wing endplates.

FINISH. High-gloss clear coat with sharp reflections and bright highlights.

NUMBERS. Ivory digits, on the nose and the engine cover. No other text.

SHAPE. Do not change the car's shape. Only the paint changes.

SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.

OUTPUT. One image with all five views, framed like the sheet, no watermark.
```

**Prompt 2: team logo** (attach the image from prompt 1, `logo.png` and `emblem.png`)

```
Attached: (1) the livery image of the "Tolland Grand Prix" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.

TEAM LOGO. The logo is a plum-coloured shield with a gold laurel wreath around an off-white serif letter T, with the word TOLLAND in serif capitals, plum, with GRAND PRIX beneath it in small spaced capitals. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.

WHERE IT GOES.
- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.
- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.
- The badge is filled with the car's main colour (#451736). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.

KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.

RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

**Prompt 3: sponsors** (attach the image from prompt 2 and `sponsors.png`)

```
Attached: (1) the "Tolland Grand Prix" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.

SPONSOR LOGOS. The sheet shows 10 sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, white (#FFFFFF), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.

PLACEMENT. One logo per spot and no logo twice. "Left" and "right" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.

Large spots:
1. left sidepod: the word "Uvira" in a wide heavy sans-serif inside a thin rounded rectangle outline
2. right sidepod: the word "WEXFORD" in a clean geometric sans-serif with "TRUST" in small spaced capitals beneath, with three rising bars to its left
3. engine cover: the word "Dunmoor" in a clean geometric sans-serif with "DATA" in small spaced capitals beneath

Medium spots:
4. nose top: a small sun with rays above the word "Zephiro" in a clean geometric sans-serif
5. front-wing endplate left: a four-point star above the word "Cobaltgate" in a wide heavy sans-serif with "TV" in small spaced capitals beneath
6. front-wing endplate right: the word "Eastmoor" in a wide heavy sans-serif with "DEVICES" in small spaced capitals beneath, with four rounded squares to its left
7. rear-wing endplate left: the word "Senno" in a heavy condensed sans-serif inside a thin rounded rectangle outline with "SPORT" in small spaced capitals beneath
8. rear-wing endplate right: the word "ZENTIK" in a classical serif with a thick underline with "ATELIER" in small spaced capitals beneath
9. rear-wing top: the word "kasmer" in a clean geometric sans-serif with "WALLET" in small spaced capitals beneath
10. airbox: the word "VELTRIX" in a slab serif with "GEAR" in small spaced capitals beneath

LEAVE PLAIN (no sponsor): halo, shark fin left, shark fin right, rear-wing beam, sidepod front left, sidepod front right, front-wing flap left, front-wing flap right, mirror left, mirror right, rear impact structure, floor edge left, floor edge right.

RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.

OUTPUT. One image with all five views, framed like image (1), no watermark.
```

Sponsors on this car (10), logos in white on the base colour:

| # | Spot | Sponsor | Segment | Country |
|---|---|---|---|---|
| 1 | left sidepod | Uvira Freight | freight | Tavora |
| 2 | right sidepod | Wexford Trust | retail bank | Noctis |
| 3 | engine cover | Dunmoor Data | cloud | Pelagos |
| 4 | nose top | Zephiro Escapes | resorts | Ilyon |
| 5 | front-wing endplate left | Cobaltgate TV | streaming | Bellarion |
| 6 | front-wing endplate right | Eastmoor Devices | computers | Skeld |
| 7 | rear-wing endplate left | Senno Sport | sportswear | Ilyon |
| 8 | rear-wing endplate right | Zentik Atelier | fashion house | Ilyon |
| 9 | rear-wing top | Kasmer Wallet | payments app | Ilyon |
| 10 | airbox | Veltrix Gear | outdoor gear | Ilyon |

## Tweak prompts (one change per message)

1. "Same car, same five views. Make the main colour a little darker and keep everything else."
2. "Same car. Move the second colour to the lower half of the sidepods and the rear-wing endplates; keep the accent where it is."
3. "Same car. Make the accent a thinner line and move it to the front-wing flap edges."
4. "Show only the side view, twice as large, on the same background."
5. "Show only the top view, twice as large. I want to check the silhouette from above."
6. "Same livery as a flat paint map: side, top, front and rear as straight orthographic drawings, no perspective and no shadows, so I can trace the colour blocks."
7. "Same car, but simplify: fewer shapes and bigger colour blocks, so it reads on a phone screen at thumbnail size."
8. "Put the same car on dark asphalt grey to check that it stands out from the track."
9. "Same car in a matte finish." (or "satin", or "gloss")
10. "Remove all text, logos and symbols that appeared on the car. Keep only the numbers."
11. "Draw the second car of the team: identical, with the number 2 and a small marker colour on the engine cover."
12. "Keep this livery and change the bodywork: a shorter nose, a larger shark fin and a T-wing." (use the shape words from the team's list)
13. "Same shape, repainted with the palette of [another team]." Useful for the bench identities.
14. "Same car. Fix only the logo on the left sidepod: it must read exactly [name] as on the sheet. Keep everything else." (one logo at a time)
15. "Same car. Remove every sponsor logo and keep the paint and the team logo."
16. "Show only the side view, twice as large, so I can read the sponsor logos."
17. "Same car. Draw the large and medium sponsor logos again, a little larger, and leave the small spots plain."
18. "Same car. The sponsor logos must all be [white / near-black], flat, with no shadow or outline."

## Shape vocabulary (to steer the AI)

- **Thumb nose:** a short bump at the tip of the nose cone. **Slender nose:** a smooth taper, no bump. **Hollow tip:** a slot or nostrils at the tip.
- **S-duct:** an inlet under the nose that exits on top of it.
- **Undercut:** the lower front edge of the sidepod cut away so air flows under it; the waist behind it is the **coke bottle**.
- **Bargeboards:** the vane cluster between the front wheel and the sidepod.
- **Shark fin:** the vertical fin on the engine cover; **T-wing:** the small horizontal wing on top of it.
- **Endplates:** the vertical plates at the ends of the front and rear wings; shapes can be rounded, scalloped, slotted or straight.
- **Monkey seat:** a small winglet under the rear wing; **beam wing:** a lower wing element near the diffuser.
