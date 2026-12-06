# Generates docs/21-team-identities-design.md, assets/mockups/livery-prompts.md and (with --zip) the livery kit zip from the data files.
# Usage: python3 scripts/design-gen/gen21.py [--zip /path/to/livery-kits.zip]
# Draft tool: edit the data (data/world/drafts/*.json), not the generated docs.
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, '..', 'brand-kit'))
from colour import lab, dist, de2000
import sponsors as SP
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
D = json.load(open(f'{ROOT}/data/world/drafts/team-identities.json'))
T = D['teams']
byid = {t['id']: t for t in T}

NAMES = {
 'T1': ('warm stone beige', 'graphite grey', 'electric blue'),
 'T2': ('deep claret red', 'cream', 'antique gold'),
 'T3': ('deep violet', 'hot pink', 'bright aqua'),
 'T4': ('deep teal', 'off-white', 'coral'),
 'T5': ('azure blue', 'white', 'navy blue'),
 'T6': ('bright yellow', 'midnight blue', 'silver-grey'),
 'T7': ('bright orange', 'petrol blue', 'cream'),
 'T8': ('white', 'light violet', 'deep violet'),
 'T9': ('cyan', 'deep navy', 'amber'),
 'T10': ('chocolate brown', 'sand', 'azure blue'),
 'B1': ('purple', 'pale lilac', 'amber'),
 'B2': ('pale lime green', 'deep pine green', 'electric blue'),
 'B3': ('raspberry', 'peach', 'royal blue'),
 'B4': ('aubergine', 'antique gold', 'ivory'),
}
FINISH = {
 'matte': 'flat matte paint with no reflections, so the colours look even and saturated',
 'satin': 'soft satin paint with a gentle sheen and soft highlights, not mirror-like',
 'gloss': 'high-gloss clear coat with sharp reflections and bright highlights',
}
NUMBERS = {
 'T1': 'dark graphite digits inside a white roundel (the base colour is light)',
 'T2': 'white digits inside a cream roundel with a thin gold outline? no: use white digits on a dark claret panel',
 'T3': 'white digits',
 'T4': 'white digits',
 'T5': 'white digits',
 'T6': 'dark midnight-blue digits inside a white roundel (the base colour is light)',
 'T7': 'white digits',
 'T8': 'deep-violet digits (the base colour is white)',
 'T9': 'dark navy digits inside a white roundel (the base colour is light)',
 'T10': 'white digits',
 'B1': 'white digits',
 'B2': 'dark pine-green digits (the base colour is light)',
 'B3': 'white digits',
 'B4': 'ivory digits',
}
NUMBERS['T2'] = 'white digits on a dark claret panel'

def year(n): return 2017 - n

def L(h): return lab(h)[0]

# ---------- doc 21 ----------
setT = [t for t in T if t['kind']=='set']
benchT = [t for t in T if t['kind']=='bench']

def row(t):
    c = t['colours']
    return f"| {t['id']} | **{t['name']}** ({t['tla']}) | {t['archetype']} | {t['country']}, {t['base']} | {c['base']} | {c['second']} | {c['accent']} | {t['finish']} |"

summary = "| # | Team | Archetype | Home | Base | Second | Accent | Finish |\n|---|---|---|---|---|---|---|---|\n" + "\n".join(row(t) for t in setT)
bsummary = "| # | Identity | Idea | Home | Base | Second | Accent | Finish |\n|---|---|---|---|---|---|---|---|\n" + "\n".join(row(t) for t in benchT)

# colour results table
pairs = []
for i in range(len(T)):
    for j in range(i+1, len(T)):
        a, b = T[i], T[j]
        pairs.append((dist(a['colours']['base'], b['colours']['base']), a['short'], b['short']))
pairs.sort()
setpairs = [p for p in pairs if byid and True]
closest = "\n".join(f"| {a} and {b} | {d:.1f} |" for d, a, b in pairs[:6])

def sheet(t, n):
    c = t['colours']
    out = [f"### 5.{n} {t['id']} {t['name']} ({t['tla']}): {t['archetype']}", ""]
    out.append(f"- **Home:** {t['country']}, {t['base']}. **Founded:** {t['foundedSeasonsBefore']} seasons before the start (year {year(t['foundedSeasonsBefore'])} if season 1 is 2017 [placeholder])." if t['foundedSeasonsBefore']>0 else f"- **Home:** {t['country']}, {t['base']}. **Founded:** at the buy-out (no history before it).")
    out.append(f"- **Owner:** {t['owner']}. **Power unit:** {t['powerUnit']}." + (f" **Last season:** {t['lastSeasonFinish']}." if t['lastSeasonFinish'] else ""))
    out.append(f"- **Colours:** base {c['base']}, second {c['second']}, accent {c['accent']}. **Finish:** {t['finish']}. **Layout:** {t['layout']}")
    out.append("")
    out.append(t['history'])
    if t['milestones']:
        out.append("")
        ms = sorted(t['milestones'], key=lambda m: -m['seasonsBefore'])
        out.append("**Milestones:** " + " ".join(f"{year(m['seasonsBefore'])}: {m['text']}" for m in ms))
    out.append("")
    cs = t['carStyle']
    if t['kind'] == 'set':
        out.append("**Car shape (era 1):**")
        for k, lab_ in [('stance','Stance'),('nose','Nose'),('frontWing','Front wing'),('sidepods','Sidepods'),('bargeboards','Bargeboards'),('engineCover','Engine cover'),('rearWing','Rear wing'),('details','Details')]:
            out.append(f"- {lab_}: {cs[k]}")
        out.append(f"- Era 2 sidepod idea: {t['era2Concept']}")
    else:
        out.append("**Car shape:** inherits the shape of the car of the team it takes over, and changes the paint only.")
    out.append("")
    return "\n".join(out)

sheets = []
n = 1
for t in setT:
    sheets.append(sheet(t, n)); n += 1
bsheets = []
for t in benchT:
    bsheets.append(sheet(t, n)); n += 1


# ---------- sponsors and logos (doc 21 section 7a) ----------
S = json.load(open(f'{ROOT}/data/world/drafts/sponsors.json'))
SPB = {x['id']: x for x in S['sponsors']}
def deals_of(t):
    return [(d['spot'], SPB[d['sponsor']], d['size']) for d in S['deals'][t['id']]['deals']]
def colname(h): return 'white' if h.upper() == '#FFFFFF' else 'near-black'
def hexl(h): return h.upper()
def seg_label(sp): return S['segments'][sp['segment']]['label'] if isinstance(S['segments'], dict) and 'label' in S['segments'].get(sp['segment'], {}) else sp['segment'].replace('-', ' ')
SPOT_L = S['rules']['spots']['L']; SPOT_M = S['rules']['spots']['M']; SPOT_S = S['rules']['smallOrder']
nsp = len(S['sponsors']); nsmall = sum(1 for t in T for d in S['deals'][t['id']]['deals'] if d['size'] == 'S')
ncat = len(S['rules']['categories']); nseg = len(S['segments'])

def kit_row(t):
    d = S['deals'][t['id']]['deals']
    ns = sum(1 for x in d if x['size'] == 'S')
    base = t['colours']['base']
    rc = 'bench' if t['kind'] == 'bench' else f"{S['rules']['reach'][t['id']]:.2f}"
    return f"| {t['name']} ({t['tla']}) | {rc} | {len(d)} | {ns} | {13 - ns} |"
kit_table = "| Team | Reach [D] | Sponsors on the car | Small spots filled | Small spots left plain |\n|---|---|---|---|---|\n" + "\n".join(kit_row(t) for t in T)
logo_table = "| Team | The badge | The wordmark |\n|---|---|---|\n" + "\n".join(f"| {t['name']} ({t['tla']}) | {t['logo']['badge']} | {t['logo']['wordmark']} |" for t in T)
spot_lines = (
    "| Size | Spots (the order used in the prompts) |\n|---|---|\n"
    f"| Large (3) | {', '.join(SPOT_L)} |\n"
    f"| Medium (7) | {', '.join(SPOT_M)} |\n"
    f"| Small (13, by camera visibility) | {', '.join(SPOT_S)} |")

sec7a = f"""## 7a. Logos and sponsors for the kits (6 Dec, 01:24) [owner] [D]

You asked for the logos and the sponsors to be made and attached to each team's prompt. They are made: **{len(T)} team logos and {nsp} invented sponsors**, with files to attach, folded into **one prompt per team** (`assets/livery-kits/`, `assets/mockups/livery-prompts.md`). They are drafts for the image AI to copy; the game keeps the recipes, not these pictures.

### 7a.1 The team logos

Each logo is a **badge** filled with the team's base colour, an **emblem** in its second and accent colours, and a **wordmark** in the darkest of its three colours. Text is turned into outlines from open-licence fonts, so the files need no font. The colour rules of section 3 already keep the second and accent colours away from the base, so the emblem reads on the badge. On a car painted in the base colour the badge blends in and only the emblem shows, which is how real nose emblems behave.

{logo_table}

### 7a.2 The sponsors

- **{nsp} invented sponsors** in {ncat} categories and {nseg} segments (telecoms, banks, airlines, energy, sportswear and so on). Names are hand-written stems plus a plain suffix, checked against a list of about 400 real brand and team words and against near-misses of them. **That is a filter, not legal clearance** (section 9).
- **No tobacco, betting or alcohol sponsors** [owner, doc 15]. The check rejects those words.
- **Every sponsor logo is drawn in one colour** (white or near-black, whichever contrasts more with the car's base colour; the worst case is 5.0 to 1). You said the old livery package had too many colours, and one colour per logo keeps the car to its three. One-colour partner logos on a car is my general understanding of practice, not a source read [K].
- **23 named spots on each car** (doc 15 section 5.2): 3 large, 7 medium and 13 small. Every team gets 3 large and 7 medium. The number of small spots filled follows the team's reach: `round(13 x clamp(reach / 0.5, 0.15, 1))` [D]. Bench identities fill none, so they keep 10 sponsors each.
- **One sponsor per segment per car**, and no sponsor appears on two cars. The bench identity Marisol (lifestyle brand) takes no sportswear, outdoor-gear or fashion sponsors, because it sells those itself.
- **Team-brand spots sit outside the 23** [D]: the emblem on both sides of the nose cone and on the front-wing centre section, and the full logo on the cockpit side panels under the mirror.

{spot_lines}

{kit_table}

### 7a.3 How to use the kit

Each team has **one prompt** (6 Dec, 02:22: "combined the 3 livery prompts into one"). Attach the concept car sheet and the team's `logo.png`, `emblem.png` and `sponsors.png` (in `assets/livery-kits/<TLA>/`), paste the prompt from `assets/mockups/livery-prompts.md` (or `prompt.txt` in the folder) and check the result against the sheet. The numbers on `sponsors.png` are for you and for the prompt; the prompt tells the AI not to draw them.

One prompt asks the AI to do three jobs at once, so it is more likely to drop a logo or drift on colour. If that happens, the same job is saved split into three in each folder: `1-livery.txt`, then `2-logo.txt` with the image it made, then `3-sponsors.txt` (large and medium spots first and the small spots in a second pass if needed).

### 7a.4 Honest limits

- Image AIs often redraw or misspell logo text. A sheet to copy from and one tweak at a time make that less likely; they do not remove it. One prompt with up to 23 sponsors is the hardest case for the AI, which is why the split version is kept as a fallback.
- The 13 small spots are tiny from the aerial camera, so a second pass or leaving them to the decal board is fine.
- The logos are first-draft geometry. A designer's logos replace them as a skin; the recipes stay.
- The {nsp} sponsors are a hand-written draft pool. The real pool of about 400 comes from the world generator (doc 15). The names and logos still need a lawyer's read before release.
- The fonts are SIL Open Font Licence. Keep each licence file with the font if anything ships.
"""

doc = f"""# 21 Team identities: names, colours, histories and car shapes

Status: draft v1, 6 Dec 2026, written after the owner's request at 23:58 on 5 Dec. Design round 9. **Batch 15 is open (section 11).** Nothing here is built and nothing will be until the freeze and "go" (and the slice 1b prototype in doc 19 comes first). It gives the ten set teams and the four bench identities a name, a three-colour scheme, a history and a car silhouette, and it writes the livery prompts you asked for in `assets/mockups/livery-prompts.md`.

| Tag | Meaning |
|---|---|
| **[owner]** | Decided by the owner |
| **[S]** | Read in a source this round (search excerpts, not whole pages; see section 12) |
| **[K]** | General knowledge, not from a source read this round |
| **[D]** | Our design proposal. Numbers marked [D] are starting values to test, not facts |

## 1. What the owner asked (23:58)

1. **A history for each team**, written while the identities are made.
2. **Main colours for each fictional team, three each** [owner]. The old livery package had too many colours and will be redesigned later.
3. **A prompt for each team that would make the car livery**, based on how real teams design liveries.
4. **The prompts must also carry the shape differences** between cars (wings, sidepods and so on) [owner]. The owner will feed the AI the concept car and ask it for iterations from the prompt.
5. **Logos and sponsors** (6 Dec, 01:24): "make the logos now and attach them to the prompts for each team", and the same for the sponsors [owner]. Section 7a.

## 2. What the research shows

**How real liveries are made**
- A team's livery is its brand: its colours run through team clothing, garage cladding, transporters and marketing, not only the car [S, f1technical.net feature "Livery design of an F1 car"].
- Colours often follow a title sponsor. Haas moved from red, white and grey to black and gold when it took a new title partner, and its designers had to keep every existing sponsor contract in mind [S, crash.net]. Force India dropped its first livery for all-pink in its sponsor's colours [S, Autosport]. This matches doc 15's rule that a sponsor can ask for a colour change.
- A livery has to be cohesive across both cars so it is recognised at the track and on TV [S, Autosport comment on BAR's two designs]. F1 has very few rules about liveries; one is that the two drivers' cars must be told apart by a small marker [S, Autosport].
- Williams moved from gloss to matte paint and said matte colours "pop" more and look better on camera [S, Williams F1, "How is a Formula 1 livery created?"]. Williams also designs livery sections so a partner can sit in a negative space beside them [S, same page]. We use finish as a look-only property: matte, satin or gloss.
- Strong single-colour cars with a clear contrast tend to read best on TV and for logos, according to one ranking site (a weak source) [S, rtrsports.com]. We treat this as a hint, not a rule.

**How real cars differ in shape (the 2017 rules our era 1 uses)**
- The 2017 rules widened the car and the tyres, lowered and widened the rear wing, used a delta-shaped front wing, brought back large bargeboards and angled the sidepods and rear wing backwards [S, The Week].
- Most teams kept the **thumb-tip nose**; the teams differed in whether they had an **S-duct** (an inlet under the nose that exits on top). Ferrari adopted one, Red Bull put an inlet right at the tip, and Force India, Sauber and Haas used none, with extended front-wing pillars instead [S, motorsport.com, The Pit Crew]. Force India's nose also had a unique shape with nostrils [S, Autoblog].
- **Sidepods** differed in inlet depth and **undercut**: one leading 2017 car had a very shallow inlet that allowed an extreme undercut tapering to a narrow waist, and Ferrari's sidepod leading edge was hugely undercut [S, essentiallysports.com, Autosport].
- **Bargeboards and turning vanes** were the busiest area: flow conditioners of three elements, a delta wing and a curled vane at the sidepod shoulder were among the devices [S, essentiallysports.com, Autosport].
- **Shark fin and T-wing:** most cars had a shark fin on the engine cover; Ferrari added a T-wing on its fin, Mercedes first ran none and later a T-wing on its own pillar; Williams' short engine cover made its fin look oversized [S, RaceFans, Autosport, motorsport.com, Formula1.com].

From these, the design uses what is visible from the **aerial camera**: the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates (section 6.3).

**Not checked:** how the 2018 halo changes each car's look beyond adding the halo (the concept sheet has one); whether matte paint is lighter (a reader comment said so; I treat it as unverified).

## 3. Colour method and results [D]

**Method.** Each team gets a **base colour** (the car and the timing-tower chip), a **second colour** and an **accent**, plus carbon black and white numbers that do not count. Colour distance is CIEDE2000 on CIELAB (D65). Colour-vision loss is simulated with the Machado 2009 matrices at severity 1 for protan, deutan and tritan, and the distance of a pair is the **minimum over normal vision and the three simulations**. `scripts/check-team-identities.ts` runs all of it.

| Rule | Limit [D] | Result |
|---|---|---|
| Base to base, any two of the fourteen | at least 11 | closest pair {pairs[0][0]:.1f} ({pairs[0][1]} and {pairs[0][2]}); among the ten set teams {next(d for d, a, b in pairs if byid and any(x['short']==a and x['kind']=='set' for x in T) and any(x['short']==b and x['kind']=='set' for x in T)):.1f} |
| Base to second, within a team | at least 20 | pass for all fourteen |
| Base to accent, within a team | at least 12 | pass for all fourteen |
| Second to accent, within a team | at least 12 | pass for all fourteen |
| Base to the asphalt (#4B4F55), normal vision | at least 14 | pass for all fourteen |
| Base to the approximate colours of real teams | warn below 9 | five warnings on four teams (below) |

Closest base pairs:

| Pair | Distance |
|---|---|
{closest}

**Tower chip.** The chip is the base colour. When the base is dark (lightness below 35: Vessanti, Halvane and Tolland) the second colour is added as a left edge so a dark chip still reads on a dark tower [D].

**Real-colour warnings, stated plainly.** The real-team list is general knowledge with approximate values [K]. Five bases sit close to a real colour and are accepted for now:

| Team | Close to | Distance |
|---|---|---|
| Pallas (white) | Williams white | 0.6, almost identical |
| Tessaro (yellow) | Jordan yellow, Lotus gold | 5.3 and 5.6 |
| Penhallow (azure) | Alpine blue | 7.3 |
| Wren (teal) | Aston Martin green | 8.1 |

Pallas is the one to change first if a lawyer or a fan says it reads as a real team. I tried a lilac base for Pallas and it collides with Penhallow's azure under tritan simulation (distance 0.1), and a warm off-white falls under the base-to-base limit against Lyra (10.3), so I left white. **This is a design check, not a trademark check.** I am not a lawyer: a colour on its own, a name and a recognisable combination of colour, name and shape are treated differently in trademark law, so the lawyer's read before release (doc 07, slice 9) closes it.

## 4. The fourteen identities

{summary}

**Bench (four):** each takes over a bought-out team's entry and rebrands it (doc 13 section 3.1).

{bsummary}

Names are working names. They were checked only by light web searches for an exact motorsport team of the same name, plus a hard-coded list of real team names in the script. **That is not legal clearance** (section 9). Players can rename any team in the Customise screen (doc 18 section 8.8).

## 5. Team sheets

Histories are invented. Years are stored in the data as seasons before season 1, so the displayed year can change; the years below assume season 1 is 2017, a placeholder that follows the era 1 baseline. Named people (owners, staff, drivers) are not written here: the cast generator makes them, with its blocklist, in doc 13 section 3.5.

{chr(10).join(sheets)}
### The bench

{chr(10).join(bsheets)}
## 6. How the identities reach the game [D]

### 6.1 Data
`data/world/drafts/team-identities.json` holds the fourteen records: name, short name, three-letter code, home, owner and power-unit facts, three colours, finish, layout text, history, milestones and the car-shape entries. It becomes shipped world data when the cast is frozen (doc 13 section 3.5) and is covered by the same content hash. `scripts/check-team-identities.ts` runs in `scripts/check.sh` now, so a bad edit to the draft fails the checks.

### 6.2 Colours in the interface
- The **timing tower and every table** use the base colour as the chip, with the dark-base edge rule above. The interface never relies on colour alone (doc 18 section 6): the three-letter code is always shown.
- The **second colour and accent** are used for the team page, the campus (doc 20 section 5: signage, workwear, banners) and the car.
- A sponsor's colour request (doc 15 section 5) changes the second colour or the accent, not the base, so the tower stays stable.

### 6.3 The car shape: a parts kit
The 3D car (doc 03) is a low-poly body made of swappable parts. Each identity picks one variant per part. From the aerial camera the parts that carry the identity are:

| Part | Variants (starting set) [D] |
|---|---|
| Nose | slender tapered, thumb, hollow tip with slot, short blunt, curved finger, high narrow |
| Front wing | element count (three to five), endplate shape (curved, scalloped, arrow cut-out, straight, small), pillar style |
| Sidepods | inlet (shallow wide, tall rectangular, small round, split, periscope), undercut depth, waist width, louvres |
| Bargeboards | one vane, two-piece, three-piece conditioner, delta winglet |
| Engine cover | length, fin size (none, small, large, oversized), T-wing (none, hooped, on its own pillar) |
| Rear wing | element count, endplate shape (rounded, scalloped, straight, slotted), pillar (central, twin), beam wing split |
| Details | floor edge slits, cooling gills, mirror stalks, wheel-arch winglets |

Era 2 replaces the sidepod, floor and wing parts with the era 2 kit; each team's `era2Concept` says which sidepod idea it follows (zero-pod, in-wash ramp, downwash, split intake and so on). Bench identities keep the shape of the entry they take over.

### 6.4 Liveries as recipes
A livery in the game is **a layout id, three colours and a finish**. The ten set teams use ten layouts, each a small generator: a main body fill, a lower-body fill, one or two stripe or wedge shapes, a number roundel, and keep-out areas for the 23 decal spots (doc 15). The owner's redesigned art, when it comes, replaces a layout as a skin (doc 18 section 8.6); the prompts in section 7 are the briefing for it.

## 7. The livery prompts

`assets/mockups/livery-prompts.md` has fourteen entries (ten set teams, four bench), a common brief, and a list of tweak prompts for iterations. Each prompt tells the image AI to keep the concept car sheet's layout, gives the three colours by name and hex, says where the colour blocks fall, gives the finish and the number style, lists the shape differences for that team, places the team logo, and lists the sponsors by spot from the sheet. The only text on the car is the team logo and those sponsors; no real names, flags or barcodes (the rule in `assets/mockups/README.md`).

Since 6 Dec each team's entry is **one prompt** that also adds the team logo and the sponsors, with four files to attach: the concept sheet and the team's logo, emblem and sponsor sheet (section 7a).

What comes back is **reference only**, like the earlier art. It is not shipped, and an AI image may not be protected by copyright, so it cannot be our final livery art. The final art is code recipes or your redesign.

{sec7a}
## 8. Tests (design) [D]
1. **Data:** the check script passes (names, codes, countries, colour distances, history lengths, car-shape entries).
2. **Colours:** every pair of bases is above the limit under all four vision types; every chip is legible at 16 pixels on the tower background.
3. **Layouts:** each layout draws on all five car views and leaves the 23 decal spots clear.
4. **Kit:** each identity's parts exist for era 1 and era 2, and no two teams share the same nose, front wing and sidepod combination.
5. **Bench:** a bench identity applied to a bought-out entry keeps that car's shape.
6. **Rename:** a renamed team keeps its colours, history and shape unless the player changes them.
7. **Sponsor roster:** `scripts/check-sponsors.ts` runs in `scripts/check.sh`: unique names, valid categories and countries, no banned word (tobacco, betting, alcohol), no name close to the real-brand list, 3 large and 7 medium deals per car, small deals by the reach rule, one sponsor per segment per car, one-colour logos at least 4.5 to 1 against the car's base colour, and the kit files present.
8. **Logos at size:** every team logo and emblem stays legible at 64 pixels on a light and a dark ground (a look test, by eye, before the freeze).

## 9. Risks

| Risk | Why it matters | What we do |
|---|---|---|
| A name matches a real team or company | Trademark and confusion | Light checks now; a full clearance by a lawyer before the store page (doc 07, slice 9) |
| A colour is too close to a real team's | Players may say it copies | Warnings in the check, Pallas first on the change list, the pre-release check |
| AI images are not copyrightable or may echo real cars | We cannot ship them | Reference only; final art is code or the owner's own redesign |
| Ten layouts look alike from above | Players could not tell cars apart | The parts kit gives each silhouette a difference; the tower chip and code do the rest |
| Histories feel generic | They are the first thing a player reads | Short, with one hook each; the cast generator adds people and stories |
| Colour limits too strict or too weak | Fewer or worse choices | The limits are inputs in the data file, not hard-coded |
| An invented sponsor name or a logo looks like a real one | Trademark and confusion | A blocklist and similarity check now; a manual pass and the lawyer before release (doc 15 section 13) |
| Image AIs redraw logos and misspell names, and one big prompt drops logos | The sponsors may come back wrong | A sheet to copy from, one-logo-at-a-time tweaks, and the split three-step version kept as a fallback |
| The small spots are too tiny to read from above | Wasted prompt effort | Do them in a second pass or leave them to the decal board |

## 10. Effect on the plan [D]
The data file and the check script are written and run. The remaining work is part of slices already counted: the livery layout recipes (about +0.3 session on top of doc 15's livery build), the parts kit variants for the ten silhouettes (inside doc 20's car and campus work), and the names and colours in the cast file (inside doc 13's cast generator). The logo and sponsor recipes in section 7a sit inside doc 15's logo and decal work (section 5.1), which is already counted. **Net about +0.3 to +0.6 session**, so the total is about 79.3 to 102.6 (still a placeholder, rechecked with the prototype's measured build rate before the freeze).

## 11. Decisions (batch 15, open)

| # | Decision | Recommended |
|---|---|---|
| 1 | **Names and codes:** the ten set names and four bench names in section 4, as working names, with a full clearance before release; players can rename in the Customise screen | Yes |
| 2 | **Colours:** three per team (base, second, accent) with the tower chip rule and the limits in section 3 (closest pair 13.3 among the set teams, 11.7 among all fourteen) | Yes |
| 3 | **Real-colour closeness:** accept the five warnings for now and settle them at the pre-release check; Pallas (white) is the first change if needed | Yes |
| 4 | **Histories:** short invented histories with milestones stored as seasons before the start; no named people (the cast generator makes them). **Year display:** show calendar years computed from a start year that defaults to 2017 [placeholder] | Yes |
| 5 | **Car shapes:** each identity has a signature built from a parts kit chosen to read from the aerial camera, with an era 2 sidepod idea | Yes |
| 6 | **Livery prompts:** you feed the concept sheet and a prompt, and the output is reference only; in the game a livery is a layout, three colours and a finish, and your redesign replaces a layout later as a skin | Yes |
| 7 | **Bench identities:** four (investor rescue, road-car maker, lifestyle brand, returning heritage name) that inherit the bought team's car and change the paint only | Yes |
| 8 | **Scope:** accept about +0.3 to +0.6 session | Yes |
| 9 | **Team logos in code:** each team gets a badge, emblem and wordmark drawn from a recipe in its three colours (section 7a.1); your redesign replaces them later as a skin | Yes |
| 10 | **Sponsor draft and kit:** {nsp} invented sponsors with one-colour logos on the 23 named spots, team-brand spots outside them, and one combined prompt per team with files to attach (section 7a). The real pool of about 400 is still made by the world generator (doc 15) | Yes |

**Owner-side items:** your read of the names and colours; the images you get from the prompts (reference only); your later livery redesign; and who does the name and colour clearance before release.

## 12. Sources

- Williams F1, "How is a Formula 1 livery created?": https://www.williamsf1.com/posts/760cd1fa-536b-40fe-b737-179e201377b1/how-is-a-formula-1-livery-created (excerpt).
- f1technical.net, "Livery design of an F1 car": https://f1technical.net/features/3758 (excerpt).
- Crash.net, "How do you design Formula 1 car livery": https://www.crash.net/f1/feature/927530/1/how-do-you-design-formula-1-car-livery (excerpt).
- Autosport on livery rules and cohesion: https://www.autosport.com/f1/news/the-way-to-solve-formula-1s-livery-tedium-5110591/5110591/ and https://www.autosport.com/f1/news/the-trend-apparent-in-f1-2024s-latest-disappointing-livery-that-needs-to-change/10573354/ (excerpts).
- rtrsports.com ranking of F1 liveries (weak source): https://rtrsports.com/en/blog/f1-liveries/ (excerpt).
- 2017 car shapes: The Week https://www.theweek.co.uk/f1-2017/81852/f1-2017-red-bull-reveals-hollow-nose-rb13 ; motorsport.com tech analyses https://www.motorsport.com/f1/news/tech-analysis-dissecting-the-new-williams-fw40-874693/874693/ and https://www.motorsport.com/f1/news/tech-analysis-the-clever-solutions-that-divide-the-f1-grid-880644/ ; RaceFans https://www.racefans.net/?p=335378 ; Autosport https://www.autosport.com/f1/news/why-ferraris-2017-ideas-could-be-hard-to-copy-5109437/5109437/ ; EssentiallySports https://essentiallysports.com/w08-vs-rb13-vs-sf70h-technical-analysis ; The Pit Crew https://www.thepitcrewonline.net/?p=2014 ; Autoblog https://www.autoblog.com/photos/2017-formula-one-race-cars/ ; Formula1.com 2017 Mercedes gallery. All excerpts.
- Fonts for the logos: Anton, Archivo Black, Bitter, Cardo, Crimson Text, DM Sans, Fira Sans, Gelasio, Inter, Montserrat and Poppins, all under the SIL Open Font Licence [K]. No source was read for the logo and sponsor work in section 7a; it is design and general knowledge.
- Colour maths: CIEDE2000 (Sharma, Wu, Dalal 2005) and Machado, Oliveira, Fernandes 2009 [K]; real-team colour values are approximations from general knowledge [K].
- Name checks: web searches for exact motorsport team names on 5 and 6 Dec 2026; no exact match turned up in the results I read for any of the fourteen. Search results were noisy and this does not cover other industries or trademarks.

**Second-read list:** the real-team colour values; each name against trademark registers in the games and motorsport classes; the Williams page in full (finish and partner space); whether two cars of a team must be told apart by a marker in the game's rules (doc 17).
"""
open(f'{ROOT}/docs/21-team-identities-design.md', 'w').write(doc)

# ---------- livery prompts ----------
def prompt(t):
    c = t['colours']; nm = NAMES[t['id']]
    cs = t['carStyle']
    inherit = (t['kind'] == 'bench')
    lines = []
    lines.append(f"Take the attached concept car sheet and redraw it as the livery for a fictional racing team called \"{t['name']}\". Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).")
    lines.append("")
    lines.append(f"COLOURS. Use exactly three colours plus carbon black and white (white only for numbers and number roundels), and nothing else. Main colour: {nm[0]} ({c['base']}). Second colour: {nm[1]} ({c['second']}). Accent colour: {nm[2]} ({c['accent']}).")
    lines.append("")
    lines.append(f"PAINT LAYOUT. {t['layout']}")
    lines.append("")
    lines.append(f"FINISH. {FINISH[t['finish']].capitalize()}.")
    lines.append("")
    lines.append(f"NUMBERS. {NUMBERS[t['id']].capitalize()}, on the nose and the engine cover. No other text.")
    lines.append("")
    if inherit:
        lines.append("SHAPE. Do not change the car's shape. Only the paint changes.")
    else:
        lines.append("SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:")
        for k, lab_ in [('stance','Stance'),('nose','Nose'),('frontWing','Front wing'),('sidepods','Sidepods'),('bargeboards','Bargeboards'),('engineCover','Engine cover'),('rearWing','Rear wing'),('details','Details')]:
            lines.append(f"- {lab_}: {cs[k]}")
        lines.append("In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.")
    lines.append("")
    lines.append("SPONSOR SPACE. Keep the large flat areas of the nose top, the sidepods, the engine cover and the rear-wing endplates simple so decals can be added later. No text, no logos, no brand names, no flags, no barcodes, and no copy of any real team's colour scheme.")
    lines.append("")
    lines.append("OUTPUT. One image with all five views, framed like the sheet, no watermark.")
    return "\n".join(lines)


def prompt_logo(t):
    c = t['colours']; lg = t['logo']
    L_ = []
    L_.append(f"Attached: (1) the livery image of the \"{t['name']}\" car, (2) the team logo, (3) the team emblem alone. Keep image (1) exactly as it is: the same five views, the same car shape, the same colours, the same finish, the same numbers and the same background. Add only the team's logo to it.")
    L_.append("")
    L_.append(f"TEAM LOGO. The logo is {lg['badge']}, with {lg['wordmark']}. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.")
    L_.append("")
    L_.append("WHERE IT GOES.")
    L_.append("- The emblem alone (image 3) on both sides of the nose cone and on the centre section of the front wing.")
    L_.append("- The full logo (image 2) on both cockpit side panels, under the mirror, small and horizontal.")
    L_.append(f"- The badge is filled with the car's main colour ({c['base']}). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.")
    L_.append("")
    L_.append("KEEP FREE. Put nothing on the nose top, the sidepods, the engine cover, the airbox or the rear-wing endplates. They are for sponsors in the next step.")
    L_.append("")
    L_.append("RULES. No other text, logos, sponsors, flags or barcodes. Do not change anything else.")
    L_.append("")
    L_.append("OUTPUT. One image with all five views, framed like image (1), no watermark.")
    return "\n".join(L_)

def prompt_sponsors(t):
    d = deals_of(t)
    colh = SP.logo_colour_for(t['colours']['base'])
    L_ = []
    L_.append(f"Attached: (1) the \"{t['name']}\" car with its team logo, (2) a sponsor sheet. Keep image (1) exactly as it is: the same five views, the same car shape, the same paint, the same numbers and the same team logo. Add only the sponsor logos.")
    L_.append("")
    L_.append(f"SPONSOR LOGOS. The sheet shows {len(d)} sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, {colname(colh)} ({colh}), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.")
    L_.append("")
    L_.append("PLACEMENT. One logo per spot and no logo twice. \"Left\" and \"right\" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.")
    groups = [('L', 'Large spots'), ('M', 'Medium spots'), ('S', 'Small spots')]
    n = 0
    for code, title in groups:
        items = [x for x in d if x[2] == code]
        if not items: continue
        L_.append("")
        L_.append(f"{title}:")
        for spot, sp, _ in items:
            n += 1
            L_.append(f"{n}. {spot}: {SP.describe(sp)}")
    unsold = S['deals'][t['id']]['unsold'] or ([x for x in SPOT_S if x not in {y[0] for y in d}])
    if unsold:
        L_.append("")
        L_.append("LEAVE PLAIN (no sponsor): " + ", ".join(unsold) + ".")
    L_.append("")
    L_.append("RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. No other text, logos, flags or barcodes, and no extra title sponsor. Do not change the paint, the shape or the team logo.")
    L_.append("")
    L_.append("OUTPUT. One image with all five views, framed like image (1), no watermark.")
    return "\n".join(L_)


def prompt_all(t):
    """ONE prompt: livery + team logo + sponsors (attach: concept sheet, logo.png, emblem.png, sponsors.png)"""
    c = t['colours']; nm = NAMES[t['id']]; cs = t['carStyle']; lg = t['logo']
    d = deals_of(t)
    colh = SP.logo_colour_for(c['base'])
    white_logos = colh.upper() == '#FFFFFF'
    L_ = []
    L_.append(f"Attached: (1) the concept car sheet, (2) the team logo, (3) the team emblem alone, (4) a sponsor sheet. Redraw the concept car sheet as the livery for a fictional racing team called \"{t['name']}\", carrying the team's logo and its sponsors' logos. Keep the sheet's layout exactly: side view, top view, front view, rear view and a three-quarter view, on the same plain light-grey background, in the same clean technical-illustration style and lighting. Keep the same era of open-wheel racing car (wide tyres, halo, shark fin).")
    L_.append("")
    white_rule = ("White is used only for numbers, number roundels and the sponsor logos (see SPONSOR LOGOS)." if white_logos else "White is used only for numbers and number roundels.")
    L_.append(f"COLOURS. Use exactly three colours plus carbon black and white, and nothing else. {white_rule} Main colour: {nm[0]} ({c['base']}). Second colour: {nm[1]} ({c['second']}). Accent colour: {nm[2]} ({c['accent']}). The team logo may use the team's three colours, as shown on image (2).")
    L_.append("")
    L_.append(f"PAINT LAYOUT. {t['layout']}")
    L_.append("")
    L_.append(f"FINISH. {FINISH[t['finish']].capitalize()}.")
    L_.append("")
    L_.append(f"NUMBERS. {NUMBERS[t['id']].capitalize()}, kept small, on the front of the nose cone and just behind the cockpit on the engine cover, so the sponsor spots stay clear. No other text apart from the logos below.")
    L_.append("")
    if t['kind'] == 'bench':
        L_.append("SHAPE. Do not change the car's shape. Only the paint changes.")
    else:
        L_.append("SHAPE. Change the bodywork so this car is easy to tell apart from other cars, and keep it clearly the same kind of car:")
        for k, lab_ in [('stance','Stance'),('nose','Nose'),('frontWing','Front wing'),('sidepods','Sidepods'),('bargeboards','Bargeboards'),('engineCover','Engine cover'),('rearWing','Rear wing'),('details','Details')]:
            L_.append(f"- {lab_}: {cs[k]}")
        L_.append("In the top view the nose shape, the front-wing endplates, the sidepod waist, the fin and T-wing, and the rear-wing endplates must be clearly visible.")
    L_.append("")
    L_.append(f"TEAM LOGO. The logo is {lg['badge']}, with {lg['wordmark']}. Copy attached images (2) and (3) exactly: the same shapes, the same colours, the same letters and the same spelling. Do not redraw them in another style and do not add anything to them.")
    L_.append("- The emblem alone (image 3) goes on both sides of the nose cone and on the centre section of the front wing.")
    L_.append("- The full logo (image 2) goes on both cockpit side panels, under the mirror, small and horizontal. Do not put the full team logo on the sidepods or the engine cover: those spots belong to sponsors.")
    L_.append(f"- The badge is filled with the car's main colour ({c['base']}). Where the paint under it is also the main colour, only the emblem shows. That is intended: do not add an outline or a different background behind it.")
    L_.append("")
    L_.append(f"SPONSOR LOGOS. Sheet (4) shows {len(d)} sponsor logos on a chip in the car's main colour. The small number in the corner of each chip is a reference for you: do not draw the numbers. Every sponsor logo is drawn in one colour only, {colname(colh)} ({colh}), with no outline, no shadow, no gradient and no second colour. Copy each logo exactly: the same word, the same spelling, the same letters and the same symbol.")
    L_.append("")
    L_.append("PLACEMENT. One logo per spot and no logo twice. \"Left\" and \"right\" mean the car's own left and right, as the driver sits. Draw each logo flat on its spot, following the bodywork. Sizes stay in proportion: medium logos about half the width of a large one, small logos about a third of a large one.")
    n = 0
    for code, title in [('L', 'Large spots'), ('M', 'Medium spots'), ('S', 'Small spots')]:
        items = [x for x in d if x[2] == code]
        if not items: continue
        L_.append("")
        L_.append(f"{title}:")
        for spot, sp, _ in items:
            n += 1
            L_.append(f"{n}. {spot}: {SP.describe(sp)}")
    unsold = S['deals'][t['id']]['unsold'] or ([x for x in SPOT_S if x not in {y[0] for y in d}])
    if unsold:
        L_.append("")
        L_.append("LEAVE PLAIN (no sponsor): " + ", ".join(unsold) + ".")
    L_.append("")
    L_.append("RULES. If space runs out, leave the last small logos out rather than shrinking the earlier ones. The only text and logos on the car are the numbers, the team logo and the sponsors listed above. No other text, no flags, no barcodes, no extra title sponsor, and no copy of any real team's colour scheme. SPELLING: every word must be spelt exactly as on the sheets, letter for letter; a misspelt or doubled word is a failure, so leave a logo out rather than draw it wrong. Draw each logo once, with its own two lines at most: no extra sub-line, no repeated word and no mirrored text. On the top view, text on the rear-wing endplates is turned to run along the endplate, never mirrored.")
    L_.append("")
    L_.append("OUTPUT. One image with all five views, framed like the sheet, no watermark.")
    return "\n".join(L_)

def prompt_extra_note(t):
    if t['kind'] == 'bench':
        return "A bench identity takes over a bought-out team's car, so these prompts change the paint and the logos only. Use them on any of the ten shapes."
    return ""

parts = []
parts.append("""# Livery prompts

Proposed 6 Dec 2026 (doc 21, round 9; logos and sponsors added the same day, section 7a). Each team has **one prompt** that makes the livery, adds the team logo and adds the sponsors in a single go, with four files to attach: the concept car sheet and the team's `logo.png`, `emblem.png` and `sponsors.png` from `assets/livery-kits/<TLA>/`. They are written for an image AI that is given the concept car sheet first. **The output is reference only**: it is not shipped, and an AI image may not be protected by copyright. In the game a livery is a layout, three colours and a finish, drawn in code (doc 21 section 6.4). Your own redesign can replace a layout later as a skin.

## How to use

1. Attach four files: the concept car sheet (`assets/mockups/`, the car design sheet from prompt C in `prompts.md`) and the team's `logo.png`, `emblem.png` and `sponsors.png` (in `assets/livery-kits/<TLA>/`). Paste the team's prompt. It is complete on its own.
2. Check the result against the checklist, then iterate with one tweak at a time from the list at the end. Image AIs drift: change one thing, keep the rest. Image AIs often misspell logo text, so compare the words with the sheet.
3. **If one big prompt is too much for the AI** (logos dropped, words misspelt, colours drifting), the same job split in three is in each team's folder: `1-livery.txt`, then `2-logo.txt` with the image it made, then `3-sponsors.txt`. If the small spots are the problem, ask for the large and medium spots first and the small spots in a second pass.
4. Keep the images you like next to the prompt that made them. The only logos on a car are the ones in the kit; do not add real names, logos, flags or sponsors by hand. The rule in `README.md` stays.
5. The prompt for each team is also saved as `prompt.txt` in its kit folder.

## What the prompts copy from real livery practice (doc 21 section 2)

- Real liveries are a brand: a dominant main colour with a second and an accent, repeated on both cars. So each prompt gives three colours and a clear split of where each goes.
- Matte, satin and gloss are stated, because matte reads more vividly on camera [S, Williams F1].
- Sponsors come from a sheet, one logo per named spot (doc 15 section 5.2, the 23 spots). The team's own emblem sits on the nose and the front wing, outside the 23 [D].
- Sponsor logos are drawn in one colour, so the car keeps to its three colours.
- Real cars differ in nose, front-wing endplates, sidepod inlets and undercut, bargeboards, fin and T-wing, and rear-wing endplates [S, 2017 tech analyses]. Each prompt lists these for its team.

## Checklist for each result

- Exactly three colours plus carbon black and white (white only for numbers, roundels and, on dark cars, the sponsor logos).
- The five views are in the same positions as the sheet.
- The shape differences show in the top and side views.
- The only text and logos are the numbers, the team's logo and the sponsors from the sheet, spelt exactly as on the sheet. No flags, no barcodes, no real team's scheme.
- The base colour is easy to name from a thumbnail (it must work as a 16-pixel chip).

## Prompts: the ten set teams
""")
def entry(t):
    d = deals_of(t)
    colh = SP.logo_colour_for(t['colours']['base'])
    out = [f"### {t['id']} {t['name']} ({t['tla']})", ""]
    out.append(f"Attach: the concept car sheet, `assets/livery-kits/{t['tla']}/logo.png`, `emblem.png` and `sponsors.png`.")
    out.append("")
    out.append("```\n" + prompt_all(t) + "\n```\n")
    rows = ["| # | Spot | Sponsor | Segment | Country |", "|---|---|---|---|---|"]
    for i, (spot, sp, sz) in enumerate(d, 1):
        rows.append(f"| {i} | {spot} | {sp['name']} | {sp['segment'].replace('-', ' ')} | {sp['country']} |")
    out.append(f"Sponsors on this car ({len(d)}), logos in {colname(colh)} on the base colour:\n")
    out.append("\n".join(rows) + "\n")
    return "\n".join(out)

for t in setT:
    parts.append(entry(t))
parts.append("## Prompts: the four bench identities\n\nA bench identity takes over a bought-out team's car, so these change the paint, the logo and the sponsors only. Use them on any of the ten shapes. A bench car carries its 3 large and 7 medium sponsors and no small ones.\n")
for t in benchT:
    parts.append(entry(t))
parts.append("""## Tweak prompts (one change per message)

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
""")
open(f'{ROOT}/assets/mockups/livery-prompts.md', 'w').write("\n".join(parts))
for t in T:
    kd = f"{ROOT}/assets/livery-kits/{t['tla']}"
    open(f"{kd}/prompt.txt", 'w').write(prompt_all(t) + "\n")
    open(f"{kd}/1-livery.txt", 'w').write(prompt(t) + "\n")
    open(f"{kd}/2-logo.txt", 'w').write(prompt_logo(t) + "\n")
    open(f"{kd}/3-sponsors.txt", 'w').write(prompt_sponsors(t) + "\n")
if '--zip' in sys.argv:
    import zipfile
    zp = sys.argv[sys.argv.index('--zip') + 1]
    root = f"{ROOT}/assets/livery-kits"
    with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
        z.write(f"{ROOT}/assets/mockups/livery-prompts.md", "livery-kits/livery-prompts.md")
        for dp, dn, fn in os.walk(root):
            for f in sorted(fn):
                full = os.path.join(dp, f)
                z.write(full, "livery-kits/" + os.path.relpath(full, root))
    print('zip', zp, os.path.getsize(zp))
print('ok', len(doc.splitlines()), 'doc lines;', len("\n".join(parts).splitlines()), 'prompt lines')
