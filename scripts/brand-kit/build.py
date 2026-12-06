#!/usr/bin/env python3
"""Builds the livery kits: team logos, sponsor roster, per-team sponsor sheets, data file.
Usage: python3 scripts/brand-kit/build.py        (needs rsvg-convert for the PNGs; SVG and JSON are written without it)
Outputs: assets/livery-kits/<TLA>/..., data/world/drafts/sponsors.json, assets/livery-kits/README.md
Draft tool for doc 21 section 7a; the game's generator replaces it (doc 13 section 3.5, doc 15 section 5.1)."""
import json, os, random, subprocess, sys, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import text, teamlogos as tl, sponsors as sp, names

ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'livery-kits')
ident = json.load(open(os.path.join(ROOT, 'data/world/drafts/team-identities.json')))
TEAMS = ident['teams']
COUNTRIES = ["Asterra", "Bellarion", "Caldris", "Saharim", "Veyra", "Norvale", "Lysara", "Ardenne", "Veloria", "Sahari", "Caldria", "Nivara",
             "Aurelia", "Ordan", "Noctis", "Eldwyn", "Tavora", "Meridia", "Skeld", "Rovinia", "Pelagos", "Ilyon"]
HAVE_PNG = shutil.which('rsvg-convert') is not None

# doc 15 section 5.3: team reach relative to team 1 (the 2017 sponsor incomes). The bench has no 2017 income; 0.5 is a placeholder.
REACH = {'T1': 1.00, 'T2': 1.36, 'T3': 0.48, 'T4': 0.28, 'T5': 0.48, 'T6': 0.24, 'T7': 0.72, 'T8': 0.12, 'T9': 0.08, 'T10': 0.24,
         'B1': 0.5, 'B2': 0.5, 'B3': 0.5, 'B4': 0.5}
# segments a team's own brand would clash with
EXCLUDE = {'B3': ['sportswear', 'outdoor-gear', 'fashion-house']}
# small spots in order of how often a camera shows them (doc 15 section 5.2; a design value)
SMALL_ORDER = ['halo', 'shark fin left', 'shark fin right', 'rear-wing beam', 'sidepod front left', 'sidepod front right', 'front-wing flap left',
               'front-wing flap right', 'mirror left', 'mirror right', 'rear impact structure', 'floor edge left', 'floor edge right']
assert sorted(SMALL_ORDER) == sorted(sp.SPOTS['S'])

def small_count(t):
    if t['kind'] == 'bench': return 0
    r = REACH[t['id']]
    return round(13 * min(1.0, max(0.15, r / 0.5)))

def pool():
    seen = []
    for s in names.STEMS:
        low = s.lower()
        if sp.too_close(s, extra=seen) or any(sp.lev(low, o.lower()) <= 1 for o in seen) or sp.is_banned(low):
            continue
        seen.append(s)
    return seen

def build_data():
    rng = random.Random(20170101)
    stems = pool()
    rng.shuffle(stems)
    used = {k: 0 for k in sp.SEGMENTS}
    prim_segs = [k for k, v in sp.SEGMENTS.items() if v[3]]
    deals = {}
    sponsors = []
    nid = 1
    for t in TEAMS:
        excl = set(EXCLUDE.get(t['id'], []))
        free = [k for k in sp.SEGMENTS if k not in excl]
        def pick(cands, n):
            cs = sorted(cands, key=lambda k: (used[k], rng.random()))[:n]
            for k in cs: used[k] += 1
            return cs
        L = pick([k for k in prim_segs if k in free], 3)
        rest = [k for k in free if k not in L]
        M = pick(rest, 7)
        rest = [k for k in rest if k not in M]
        n_small = small_count(t)
        S = pick(rest, n_small)
        deals[t['id']] = []
        for size, segs, spots in (('L', L, sp.SPOTS['L']), ('M', M, sp.SPOTS['M']), ('S', S, SMALL_ORDER)):
            for seg, spot in zip(segs, spots):
                stem = stems.pop()
                cat, label, suf, prim, fonts, embs, style = sp.SEGMENTS[seg]
                country = t['country'] if rng.random() < 0.3 else rng.choice(COUNTRIES)
                suffix = rng.choice(suf)
                rec = {
                    'id': 'S%03d' % nid, 'name': '%s %s' % (stem, suffix), 'stem': stem, 'suffix': suffix,
                    'category': cat, 'segment': seg, 'country': country, 'size': size,
                    'logo': sp.make_recipe(rng, seg),
                }
                nid += 1
                sponsors.append(rec)
                deals[t['id']].append({'spot': spot, 'sponsor': rec['id'], 'size': size})
        deals[t['id']] = {'deals': deals[t['id']], 'unsold': [s for s in SMALL_ORDER if s not in [d['spot'] for d in deals[t['id']]]] if t['kind'] == 'set' else []}
    return sponsors, deals

def slug(s): return ''.join(ch.lower() if ch.isalnum() else '-' for ch in s).strip('-')

def png(svg_path, png_path, width=None):
    if not HAVE_PNG: return
    cmd = ['rsvg-convert', svg_path, '-o', png_path] + (['-w', str(width)] if width else [])
    subprocess.run(cmd, check=True)

def txt(x, y, s, size=14, fill='#C8CDD6', weight=400, anchor='start', opacity=1.0):
    return '<text x="%.0f" y="%.0f" font-family="Inter, DM Sans, sans-serif" font-size="%s" fill="%s" font-weight="%d" text-anchor="%s" opacity="%s">%s</text>' % (x, y, size, fill, weight, anchor, opacity, s)

def sheet_svg(t, entries, by_id):
    """sponsor sheet: logos in one colour on the car's base colour; rows large, medium, small; numbers are references only"""
    base = t['colours']['base']
    col = sp.logo_colour_for(base)
    W, pad = 1800, 40
    rows = [('L', 3, 520, 190), ('M', 4, 380, 140), ('S', 6, 250, 96)]
    body = ''
    y = pad
    n = 0
    for size, per_row, cw, ch in rows:
        items = [e for e in entries if e['size'] == size]
        if not items: continue
        gap = 20
        total_w = per_row * cw + (per_row - 1) * gap
        x0 = (W - total_w) / 2
        for i, e in enumerate(items):
            r, c = i // per_row, i % per_row
            x = x0 + c * (cw + gap)
            yy = y + r * (ch + gap)
            n += 1
            s = by_id[e['sponsor']]
            body += '<rect x="%.0f" y="%.0f" width="%d" height="%d" rx="14" fill="%s"/>' % (x, yy, cw, ch, base)
            inner, w, h = sp.logo_svg(s, col)
            h = max(h, 100)
            sc = min((cw - 56) / w, (ch - 40) / h)
            body += '<g transform="translate(%.1f %.1f) scale(%.3f)">%s</g>' % (x + (cw - w * sc) / 2, yy + (ch - h * sc) / 2 - 4, sc, inner)
            body += txt(x + 14, yy + ch - 10, str(n), 13, col, 500, 'start', 0.55)
        rows_n = (len(items) + per_row - 1) // per_row
        y += rows_n * (ch + gap) + 26
    H = y + pad - 26
    return '<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d"><rect width="%d" height="%d" fill="#2B3039"/>%s</svg>' % (W, H, W, H, W, H, body)

def main():
    sponsors, deals = build_data()
    by_id = {s['id']: s for s in sponsors}
    os.makedirs(OUT, exist_ok=True)
    readme = ['# Livery kits', '',
              'Generated by `scripts/brand-kit/build.py` (draft tool, doc 21 section 7a). One folder per team: the team logo, the emblem alone, the sponsor sheet, and the prompt (`prompt.txt`, the one to use; `1-livery.txt`, `2-logo.txt` and `3-sponsors.txt` are the same job split in three, for when one prompt is too much for the AI).',
              'Logos are drawn in code with open-licence fonts outlined to paths. **Sponsors are invented and filtered against a list of real brands; that is not legal clearance.** AI images made from these are reference only.', '']
    for t in TEAMS:
        d = os.path.join(OUT, t['tla'])
        os.makedirs(os.path.join(d, 'sponsors'), exist_ok=True)
        # team logo
        lock, (w, h) = tl.lockup_svg(t, 'k' + t['tla'])
        open(os.path.join(d, 'logo.svg'), 'w').write(lock)
        lock_bg, _ = tl.lockup_svg(t, 'k' + t['tla'], bg='#F4F5F7')
        open(os.path.join(d, 'logo.bg.svg'), 'w').write(lock_bg)
        em = tl.emblem_svg(t, 'e' + t['tla'])
        open(os.path.join(d, 'emblem.svg'), 'w').write(em)
        em_bg = tl.emblem_svg(t, 'e' + t['tla'], bg='#F4F5F7')
        open(os.path.join(d, 'emblem.bg.svg'), 'w').write(em_bg)
        png(os.path.join(d, 'logo.bg.svg'), os.path.join(d, 'logo.png'), 1600)
        png(os.path.join(d, 'emblem.bg.svg'), os.path.join(d, 'emblem.png'), 600)
        os.remove(os.path.join(d, 'logo.bg.svg')); os.remove(os.path.join(d, 'emblem.bg.svg'))
        # sponsors
        entries = deals[t['id']]['deals']
        base = t['colours']['base']
        col = sp.logo_colour_for(base)
        for i, e in enumerate(entries, 1):
            s = by_id[e['sponsor']]
            svg, _ = sp.logo_standalone(s, col)
            open(os.path.join(d, 'sponsors', '%02d-%s.svg' % (i, slug(s['stem']))), 'w').write(svg)
        open(os.path.join(d, 'sponsors.svg'), 'w').write(sheet_svg(t, entries, by_id))
        png(os.path.join(d, 'sponsors.svg'), os.path.join(d, 'sponsors.png'))
        os.remove(os.path.join(d, 'sponsors.svg'))
        readme.append('## %s (%s)' % (t['name'], t['tla']))
        readme.append('')
        readme.append('Logo colour on the sheet: `%s` on the base colour `%s`. Numbers are the order on the sheet.' % (col, base))
        readme.append('')
        readme.append('| # | Spot | Sponsor | Segment | Country |')
        readme.append('|---|---|---|---|---|')
        for i, e in enumerate(entries, 1):
            s = by_id[e['sponsor']]
            readme.append('| %d | %s | %s | %s | %s |' % (i, e['spot'], s['name'], sp.SEGMENTS[s['segment']][1], s['country']))
        if deals[t['id']]['unsold']:
            readme.append('')
            readme.append('Unsold small spots: %s.' % ', '.join(deals[t['id']]['unsold']))
        readme.append('')
    open(os.path.join(OUT, 'README.md'), 'w').write('\n'.join(readme))
    # data file
    data = {
        'note': 'Draft sponsor roster for the livery kits (doc 21 section 7a, doc 15 section 5). Invented names filtered against a real-brand list; not legal clearance. Segments are exclusive per car. Spot counts follow doc 15: 3 large, 7 medium, 13 small. The count of small spots filled follows team reach (a design value).',
        'rules': {'spots': sp.SPOTS, 'smallOrder': SMALL_ORDER, 'reach': REACH, 'smallRule': 'round(13 * clamp(reach / 0.5, 0.15, 1)); bench identities fill none',
                  'bannedPrefixes': sp.BANNED_PREFIX, 'bannedWords': sp.BANNED_WORDS, 'categories': sp.CATEGORIES},
        'segments': {k: {'category': v[0], 'label': v[1], 'suffixes': v[2], 'primaryEligible': v[3]} for k, v in sp.SEGMENTS.items()},
        'sponsors': sponsors,
        'deals': deals,
        'teamBrand': {'emblem': ['nose cone, both sides', 'front-wing centre section'], 'lockup': ['cockpit side panel, both sides, under the mirror']},
    }
    json.dump(data, open(os.path.join(ROOT, 'data/world/drafts/sponsors.json'), 'w'), indent=1)
    bl = {'note': 'Real brand and team names the invented sponsor names must stay clear of (a filter, not legal clearance). Used by scripts/brand-kit/build.py and scripts/check-sponsors.ts.',
          'words': sorted(set(sp.REAL))}
    json.dump(bl, open(os.path.join(ROOT, 'data/world/drafts/real-brand-blocklist.json'), 'w'), indent=1)
    print('sponsors', len(sponsors), 'teams', len(TEAMS))
    for t in TEAMS:
        dl = deals[t['id']]
        print(t['tla'], len(dl['deals']), 'deals;', len(dl['unsold']), 'unsold small')

if __name__ == '__main__':
    main()
