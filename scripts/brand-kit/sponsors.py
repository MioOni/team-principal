"""Fictional sponsors for the livery kits (doc 21 section 7a, doc 15 section 5).
Names are invented; a blocklist of real brands and a similarity check keep them clear of known ones
(that is a filter, not legal clearance). Logos are recipes: layout + emblem + font + case, drawn in ONE colour."""
import math, random, re
import text
from teamlogos import contrast

# ---------------------------------------------------------------- segments (doc 15: about 22 categories, about 40 segments)
# id: (category, label, suffixes, primaryEligible, font list, emblem list, layouts weights)
SEGMENTS = {
 'retail-bank':      ('banking and payments', 'retail bank',       ['Bank', 'Trust', 'Savings'], True,  ['gelasio-bold', 'cardo-bold', 'montserrat-semibold'], ['shield', 'bars', 'hex'], 'serious'),
 'card-network':     ('banking and payments', 'card network',      ['Card', 'Pay', 'Network'],   True,  ['montserrat-xbold', 'inter-black', 'dmsans-bold'], ['orbit', 'ring', 'grid'], 'tech'),
 'payments-app':     ('banking and payments', 'payments app',      ['Pay', 'Wallet', 'Send'],    False, ['poppins-bold', 'dmsans-bold', 'inter-semibold'], ['spark', 'orbit', 'arrow'], 'tech'),
 'insurer':          ('insurance', 'insurer',                      ['Insurance', 'Assure', 'Mutual'], True, ['cardo-bold', 'gelasio-bold', 'fira-semibold'], ['shield', 'roof', 'ring'], 'serious'),
 'mobile-network':   ('telecoms', 'mobile network',                ['Mobile', 'Wireless', 'Connect'], True, ['poppins-bold', 'montserrat-xbold', 'dmsans-bold'], ['wave', 'orbit', 'arcs'], 'tech'),
 'telecom-infra':    ('telecoms', 'broadband and infrastructure',  ['Telecom', 'Networks', 'Fibre'],  True, ['inter-semibold', 'fira-semibold', 'montserrat-semibold'], ['arcs', 'hex', 'grid'], 'tech'),
 'fuel-retail':      ('energy and fuel', 'fuel retailer',          ['Fuel', 'Petroleum', 'Oil'],      True, ['anton', 'archivo-black', 'fira-xbold'], ['drop', 'sun', 'bolt'], 'bold'),
 'renewables':       ('energy and fuel', 'renewable power',        ['Energy', 'Renewables', 'Solar'], True, ['montserrat-semibold', 'poppins-medium', 'dmsans-bold'], ['sun', 'leaf', 'bolt'], 'tech'),
 'engine-oil':       ('lubricants', 'engine oil',                  ['Lubricants', 'Oils', 'Lube'],    False, ['anton', 'archivo-black', 'fira-xbold'], ['drop', 'ring', 'stripes'], 'bold'),
 'freight':          ('logistics', 'freight',                      ['Freight', 'Cargo', 'Logistics'], True, ['fira-xbold', 'montserrat-xbold', 'archivo-black'], ['arrow', 'chevrons', 'stripes'], 'bold'),
 'courier':          ('logistics', 'courier',                      ['Express', 'Couriers', 'Dispatch'], False, ['montserrat-xbold-it', 'poppins-bold', 'fira-xbold'], ['arrow', 'chevrons', 'bolt'], 'bold'),
 'airline':          ('airlines and travel', 'airline',            ['Airways', 'Air', 'Airlines'],    True, ['montserrat-semibold', 'dmsans-bold', 'inter-semibold'], ['arrow', 'arcs', 'tri'], 'tech'),
 'travel-booking':   ('airlines and travel', 'travel booking',     ['Travel', 'Trips', 'Journeys'],   False, ['poppins-bold', 'dmsans-bold', 'poppins-medium'], ['sun', 'orbit', 'mountain'], 'soft'),
 'enterprise-soft':  ('software', 'enterprise software',           ['Systems', 'Software', 'Works'],  True, ['inter-semibold', 'dmsans-bold', 'fira-semibold'], ['grid', 'hex', 'orbit'], 'tech'),
 'cloud':            ('software', 'cloud and data',                ['Cloud', 'Data', 'Compute'],      True, ['dmsans-bold', 'inter-semibold', 'montserrat-medium'], ['orbit', 'arcs', 'grid'], 'tech'),
 'cybersecurity':    ('software', 'cybersecurity',                 ['Cyber', 'Secure', 'Guard'],      False, ['inter-black', 'montserrat-xbold', 'fira-xbold'], ['shield', 'hex', 'ring'], 'bold'),
 'chipmaker':        ('hardware and chips', 'chip maker',          ['Semiconductor', 'Silicon', 'Micro'], True, ['inter-semibold', 'montserrat-semibold', 'fira-semibold'], ['grid', 'hex', 'chevrons'], 'tech'),
 'computers':        ('hardware and chips', 'computers and devices', ['Computing', 'Devices', 'Labs'], True, ['dmsans-bold', 'inter-black', 'montserrat-xbold'], ['grid', 'spark', 'ring'], 'tech'),
 'electronics':      ('consumer electronics', 'consumer electronics', ['Electronics', 'Audio', 'Sound'], False, ['montserrat-xbold', 'poppins-bold', 'inter-black'], ['ring', 'wave', 'spark'], 'tech'),
 'watchmaker':       ('watches and luxury', 'watchmaker',          ['Watches', 'Horlogerie', 'Time'], True, ['cardo-bold', 'crimson-bold', 'inter-light'], ['ring', 'sun', 'shield'], 'lux'),
 'fashion-house':    ('watches and luxury', 'fashion house',       ['Maison', 'Couture', 'Atelier'],  False, ['cardo-bold', 'crimson-bold', 'inter-light'], ['ring', 'spark', 'leaf'], 'lux'),
 'sportswear':       ('apparel and sportswear', 'sportswear',      ['Sport', 'Athletic', 'Active'],   False, ['anton', 'montserrat-xbold-it', 'archivo-black'], ['stripes', 'chevrons', 'bolt'], 'bold'),
 'outdoor-gear':     ('apparel and sportswear', 'outdoor gear',    ['Outdoor', 'Gear', 'Expedition'], False, ['fira-xbold', 'bitter-bold', 'archivo-black'], ['mountain', 'tri', 'leaf'], 'bold'),
 'soft-drink':       ('soft and energy drinks', 'soft drink',      ['Fizz', 'Soda', 'Drinks'],        False, ['archivo-black', 'poppins-bold', 'montserrat-xbold-it'], ['drop', 'sun', 'wave'], 'soft'),
 'energy-drink':     ('soft and energy drinks', 'energy drink',    ['Charge', 'Volt', 'Surge'],       False, ['anton', 'montserrat-xbold-it', 'archivo-black'], ['bolt', 'spark', 'stripes'], 'bold'),
 'snacks':           ('food', 'snacks',                            ['Snacks', 'Bakery', 'Crisp'],     False, ['poppins-bold', 'archivo-black', 'dmsans-bold'], ['sun', 'leaf', 'ring'], 'soft'),
 'packaged-food':    ('food', 'packaged food',                     ['Foods', 'Kitchen', 'Larder'],    False, ['bitter-bold', 'gelasio-bold', 'poppins-bold'], ['leaf', 'sun', 'roof'], 'soft'),
 'marketplace':      ('retail', 'online marketplace',              ['Market', 'Shop', 'Bazaar'],      False, ['poppins-bold', 'dmsans-bold', 'montserrat-xbold'], ['arrow', 'orbit', 'spark'], 'soft'),
 'supermarket':      ('retail', 'supermarket',                     ['Supermarkets', 'Stores', 'Mart'], False, ['fira-xbold', 'poppins-bold', 'archivo-black'], ['roof', 'leaf', 'sun'], 'bold'),
 'developer':        ('property', 'property developer',            ['Estates', 'Properties', 'Land'], False, ['cardo-bold', 'gelasio-bold', 'montserrat-semibold'], ['roof', 'tri', 'mountain'], 'serious'),
 'construction':     ('construction and engineering', 'construction', ['Construction', 'Build', 'Group'], False, ['anton', 'fira-xbold', 'archivo-black'], ['stripes', 'tri', 'hex'], 'bold'),
 'engineering':      ('construction and engineering', 'industrial engineering', ['Engineering', 'Steel', 'Industries'], True, ['fira-xbold', 'montserrat-xbold', 'bitter-bold'], ['hex', 'chevrons', 'ring'], 'bold'),
 'streaming':        ('media and streaming', 'streaming service',  ['Stream', 'Play', 'TV'],          False, ['montserrat-xbold', 'poppins-bold', 'inter-black'], ['play', 'spark', 'orbit'], 'tech'),
 'news-media':       ('media and streaming', 'news and media',     ['News', 'Media', 'Press'],        False, ['gelasio-bold', 'cardo-bold', 'bitter-bold'], ['ring', 'tri', 'grid'], 'serious'),
 'game-publisher':   ('games', 'game publisher',                   ['Games', 'Interactive', 'Studios'], False, ['archivo-black', 'montserrat-xbold-it', 'inter-black'], ['hex', 'spark', 'tri'], 'bold'),
 'hotel-group':      ('hotels and leisure', 'hotel group',         ['Hotels', 'Suites', 'Stays'],     False, ['cardo-bold', 'crimson-bold', 'gelasio-bold'], ['sun', 'ring', 'roof'], 'lux'),
 'resorts':          ('hotels and leisure', 'resorts and leisure', ['Resorts', 'Leisure', 'Escapes'], False, ['poppins-bold', 'dmsans-bold', 'montserrat-semibold'], ['sun', 'wave', 'leaf'], 'soft'),
 'pharma':           ('health', 'pharmaceuticals',                 ['Pharma', 'Therapeutics', 'Labs'], False, ['inter-semibold', 'montserrat-semibold', 'dmsans-bold'], ['cross', 'hex', 'leaf'], 'tech'),
 'health-tech':      ('health', 'health technology',               ['Health', 'Care', 'Medical'],     False, ['dmsans-bold', 'poppins-medium', 'inter-semibold'], ['cross', 'orbit', 'drop'], 'tech'),
 'water-utility':    ('utilities', 'water and utilities',          ['Water', 'Utilities', 'Power'],   False, ['montserrat-semibold', 'fira-semibold', 'dmsans-bold'], ['drop', 'wave', 'ring'], 'serious'),
}
CATEGORIES = sorted({v[0] for v in SEGMENTS.values()})
# no tobacco, betting or alcohol (doc 15 section 5.1): prefixes match the start of a word, words must match whole
BANNED_PREFIX = ['tobacco', 'cigar', 'smok', 'casino', 'gambl', 'poker', 'lotto', 'alcohol', 'whisk', 'vodka', 'liquor', 'lager', 'brewer', 'bookmak', 'wager']
BANNED_WORDS = ['bet', 'bets', 'betting', 'gin', 'rum', 'beer', 'wine', 'spirits', 'brew', 'pub']

def is_banned(s):
    toks = re.findall(r'[a-z]+', s.lower())
    return any(t.startswith(p) for p in BANNED_PREFIX for t in toks) or any(t in BANNED_WORDS for t in toks)

# ---------------------------------------------------------------- the spots (doc 15 section 5.2, 23 spots)
SPOTS = {
 'L': ['left sidepod', 'right sidepod', 'engine cover'],
 'M': ['nose top', 'front-wing endplate left', 'front-wing endplate right', 'rear-wing endplate left', 'rear-wing endplate right', 'rear-wing top', 'airbox'],
 'S': ['halo', 'front-wing flap left', 'front-wing flap right', 'sidepod front left', 'sidepod front right', 'mirror left', 'mirror right',
       'shark fin left', 'shark fin right', 'rear-wing beam', 'rear impact structure', 'floor edge left', 'floor edge right'],
}

# ---------------------------------------------------------------- real brands to stay clear of (a filter, not clearance)
REAL = """
hsbc barclays santander citi citibank chase lloyds natwest ing ubs revolut monzo visa mastercard amex paypal stripe klarna wise zurich allianz axa aviva generali prudential aig chubb
vodafone orange telefonica verizon tmobile sprint three ee giffgaff comcast sky bt telstra rogers shell bp total totalenergies exxon chevron petronas aramco castrol mobil valvoline motul repsol eni
fedex ups dhl maersk tnt gls emirates qatar lufthansa ryanair easyjet delta united southwest expedia booking airbnb tripadvisor skyscanner kayak microsoft oracle sap salesforce adobe ibm cisco
intel amd nvidia qualcomm arm broadcom dell hp lenovo asus acer apple samsung sony bose jbl sennheiser panasonic rolex omega tag heuer hublot breitling seiko casio cartier tissot swatch longines
gucci prada chanel hermes dior versace armani burberry nike adidas puma reebok asics umbro fila hoka salomon northface columbia patagonia redbull monster pepsi coca cola fanta sprite lucozade
nestle kellogg mars mondelez kraft heinz unilever danone walkers pringles tesco walmart aldi lidl carrefour sainsbury costco amazon ebay alibaba etsy ikea savills bouygues vinci skanska
siemens abb bosch honeywell schneider caterpillar komatsu netflix disney spotify hulu youtube twitch ubisoft activision blizzard nintendo sega capcom hilton marriott hyatt accor ihg radisson
pfizer novartis roche bayer gsk astrazeneca sanofi merck medtronic philips thames veolia engie iberdrola enel bosch pirelli michelin goodyear bridgestone dunlop brembo bilstein ohlins
ferrari mercedes mclaren williams renault alpine sauber haas lotus jordan minardi benetton tyrrell brabham toyota honda ford audi bmw porsche volkswagen volvo tesla nissan mazda hyundai kia
kaspersky crowdstrike palantir cloudflare oracle snapdragon ryzen epyc pentium xeon geforce playstation xbox fortnite minecraft roblox tiktok instagram facebook meta google alphabet twitter
bloomberg reuters cnn bbc fox sky espn dazn mrporter qantas etihad cathay singapore turkish iberia klm airfrance tap swiss austrian finnair norwegian jetblue spirit
""".split()

def lev(a, b):
    if a == b: return 0
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1]

def too_close(stem, extra=()):
    s = stem.lower()
    for r in list(REAL) + list(extra):
        if len(r) < 3: continue
        if s == r: return r
        if len(r) >= 5 and (r in s or (len(s) >= 5 and s in r)): return r
        if len(s) >= 5 and len(r) >= 5 and lev(s, r) <= (1 if min(len(s), len(r)) < 8 else 2): return r
        if len(s) >= 6 and len(r) >= 6 and s[:6] == r[:6]: return r
    return None

# ---------------------------------------------------------------- names
PRE = ['Al', 'Ar', 'Av', 'Bel', 'Bran', 'Cal', 'Cor', 'Cren', 'Del', 'Dor', 'Fen', 'Fal', 'Gal', 'Gren', 'Har', 'Hel', 'Jor', 'Kal', 'Kes', 'Lum', 'Lor', 'Mar', 'Mer', 'Nor', 'Nev', 'Ol', 'Per', 'Pol', 'Quin', 'Ros', 'Sel', 'Sol', 'Tal', 'Tor', 'Val', 'Ven', 'Vor', 'Wel', 'Zan', 'Zel', 'Bor', 'Cas', 'Dun', 'Gar', 'Lan', 'Mon', 'Nal', 'Riv', 'Sar', 'Tam', 'Vel', 'Yor', 'Ber', 'Dav', 'Eld', 'Fin', 'Gil', 'Hav', 'Kor', 'Lis', 'Mal', 'Ned', 'Pen', 'Rad', 'Sev', 'Tev', 'Ves']
SUF = ['ta', 'vo', 'nova', 'ria', 'mont', 'dor', 'sen', 'lex', 'mar', 'tek', 'via', 'rin', 'vane', 'cor', 'ton', 'ley', 'tara', 'wick', 'bury', 'lund', 'ora', 'ent', 'ix', 'ell', 'ia', 'ova', 'aro', 'eta', 'ico', 'anto', 'ere', 'ido', 'ana', 'ori', 'an', 'ero', 'ina', 'ula', 'enna', 'ario']

def gen_stems(rng, n):
    out = []
    seen = set()
    tries = 0
    while len(out) < n and tries < 40000:
        tries += 1
        w = rng.choice(PRE) + rng.choice(SUF)
        w = w[0].upper() + w[1:]
        low = w.lower()
        if not (5 <= len(w) <= 9): continue
        if re.search(r'[bcdfghjklmnpqrstvwxz]{3}', low) and not re.search(r'(nt|nd|rn|rd|ld|lt|mp|st|sk|br|tr|dr|gr|cr|fr|pr|wr|kr|nv|rv|rm|lv|lm)', low): continue
        if re.search(r'[bcdfghjklmnpqrstvwxz]{4}', low): continue
        if re.search(r'(.)\1', low) and not re.search(r'(ll|ss|nn|rr)', low): continue
        if re.search(r'[aeiou]{3}', low): continue
        if is_banned(low): continue
        if low in seen: continue
        if too_close(w, extra=out): continue
        if any(lev(low, o.lower()) <= 2 for o in out): continue
        seen.add(low)
        out.append(w)
    return out

# ---------------------------------------------------------------- emblems, one colour, 100 x 100 box
def emblem(kind, c):
    F = 'fill="%s"' % c
    S = 'fill="none" stroke="%s" stroke-linecap="round" stroke-linejoin="round"' % c
    if kind == 'ring':
        return '<circle cx="50" cy="50" r="36" %s stroke-width="12"/><circle cx="50" cy="50" r="10" %s/>' % (S, F)
    if kind == 'bars':
        return '<rect x="12" y="56" width="20" height="32" %s/><rect x="40" y="34" width="20" height="54" %s/><rect x="68" y="12" width="20" height="76" %s/>' % (F, F, F)
    if kind == 'chevrons':
        return ''.join('<polygon points="12,%d 50,%d 88,%d 88,%d 50,%d 12,%d" %s/>' % (30 + k * 32, 8 + k * 32, 30 + k * 32, 46 + k * 32, 24 + k * 32, 46 + k * 32, F) for k in range(2))
    if kind == 'tri':
        return '<path d="M50,8 L94,88 H6 Z M50,40 L70,74 H30 Z" %s fill-rule="evenodd"/>' % F
    if kind == 'hex':
        return '<polygon points="50,8 88,29 88,71 50,92 12,71 12,29" %s stroke-width="11"/><circle cx="50" cy="50" r="11" %s/>' % (S, F)
    if kind == 'wave':
        return '<path d="M8,38 Q29,14 50,38 T92,38" %s stroke-width="12"/><path d="M8,66 Q29,42 50,66 T92,66" %s stroke-width="12"/>' % (S, S)
    if kind == 'leaf':
        return '<path d="M50,8 C88,28 88,72 50,92 C12,72 12,28 50,8 Z" %s stroke-width="10"/><line x1="50" y1="30" x2="50" y2="96" stroke="%s" stroke-width="7" stroke-linecap="round"/>' % (S, c)
    if kind == 'bolt':
        return '<polygon points="60,4 20,56 46,56 38,96 80,40 54,40" %s/>' % F
    if kind == 'spark':
        return '<polygon points="50,4 62,38 96,50 62,62 50,96 38,62 4,50 38,38" %s/>' % F
    if kind == 'grid':
        return '<rect x="10" y="10" width="36" height="36" rx="7" %s/><circle cx="72" cy="28" r="18" %s/><rect x="10" y="54" width="36" height="36" rx="18" %s/><rect x="54" y="54" width="36" height="36" rx="7" %s/>' % (F, F, F, F)
    if kind == 'orbit':
        return '<circle cx="50" cy="50" r="34" %s stroke-width="8"/><circle cx="80" cy="26" r="12" %s/><circle cx="50" cy="50" r="9" %s/>' % (S, F, F)
    if kind == 'arrow':
        return '<polygon points="50,6 92,52 64,52 64,94 36,94 36,52 8,52" %s/>' % F
    if kind == 'drop':
        return '<path d="M50,6 C70,34 86,52 86,66 A36,36 0 0 1 14,66 C14,52 30,34 50,6 Z" %s/>' % F
    if kind == 'arcs':
        return ''.join('<path d="M%d,76 A%d,%d 0 0 1 %d,76" %s stroke-width="9"/>' % (50 - r, r, r, 50 + r, S) for r in (40, 27, 14)) + '<circle cx="50" cy="76" r="6" %s/>' % F
    if kind == 'stripes':
        return ''.join('<polygon points="%d,90 %d,90 %d,10 %d,10" %s/>' % (8 + k * 30, 28 + k * 30, 48 + k * 30, 28 + k * 30, F) for k in range(3))
    if kind == 'shield':
        return '<path d="M50,8 L88,22 V52 C88,74 70,86 50,94 C30,86 12,74 12,52 V22 Z" %s stroke-width="10"/><circle cx="50" cy="48" r="10" %s/>' % (S, F)
    if kind == 'cross':
        return '<circle cx="50" cy="50" r="40" %s stroke-width="8"/><rect x="42" y="24" width="16" height="52" rx="3" %s/><rect x="24" y="42" width="52" height="16" rx="3" %s/>' % (S, F, F)
    if kind == 'sun':
        return '<circle cx="50" cy="50" r="18" %s/>' % F + ''.join('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="8" stroke-linecap="round"/>' % (
            50 + 30 * math.cos(math.radians(a)), 50 + 30 * math.sin(math.radians(a)), 50 + 44 * math.cos(math.radians(a)), 50 + 44 * math.sin(math.radians(a)), c) for a in range(0, 360, 45))
    if kind == 'mountain':
        return '<polygon points="4,88 36,30 56,60 70,40 96,88" %s/>' % F
    if kind == 'play':
        return '<polygon points="26,14 88,50 26,86" fill="%s" stroke="%s" stroke-width="8" stroke-linejoin="round"/>' % (c, c)
    if kind == 'roof':
        return '<polygon points="50,8 94,46 80,46 80,90 20,90 20,46 6,46" %s/>' % F
    raise KeyError(kind)

EMBLEMS = ['ring', 'bars', 'chevrons', 'tri', 'hex', 'wave', 'leaf', 'bolt', 'spark', 'grid', 'orbit', 'arrow', 'drop', 'arcs', 'stripes', 'shield', 'cross', 'sun', 'mountain', 'play', 'roof']

# ---------------------------------------------------------------- recipe and drawing
LAYOUT_W = {  # style -> (inline, stacked, wordmark, boxed, rule)
 'serious': (3, 1, 3, 1, 1), 'tech': (5, 2, 1, 1, 0), 'bold': (3, 1, 3, 3, 1), 'soft': (4, 2, 2, 1, 1), 'lux': (0, 1, 6, 2, 3),
}
LAYOUTS = ['inline', 'stacked', 'wordmark', 'boxed', 'rule']

def make_recipe(rng, seg):
    cat, label, suf, prim, fonts, embs, style = SEGMENTS[seg]
    layout = rng.choices(LAYOUTS, LAYOUT_W[style])[0]
    case = 'upper' if style in ('bold', 'lux', 'serious') and rng.random() < 0.75 else ('lower' if style in ('soft', 'tech') and rng.random() < 0.5 else 'title')
    return {
        'layout': layout,
        'emblem': rng.choice(embs) if layout in ('inline', 'stacked') else None,
        'font': rng.choice(fonts),
        'case': case,
        'suffix': rng.random() < 0.6,
        'tracking': {'lux': 0.22, 'serious': 0.08, 'tech': 0.04, 'bold': 0.04, 'soft': 0.0}[style] + (0.06 if case == 'upper' else 0),
    }

def apply_case(s, case):
    return s.upper() if case == 'upper' else (s.lower() if case == 'lower' else s)

def logo_svg(sp, col, pad=6):
    """One-colour logo. Returns (svg_inner_group, width, height) in a box of height ~100."""
    r = sp['logo']
    suf = sp['suffix']
    main_t = apply_case(sp['stem'], r['case'])
    sub_t = apply_case(suf, 'upper' if r['case'] in ('upper', 'title') else 'lower')
    fnt = r['font']
    # main text size from a target cap height of 36
    cap1 = text.cap_height(fnt, 100)
    size = 36 / cap1 * 100
    md, mw = text.text_path(main_t, fnt, size, r['tracking'])
    sfnt = 'inter-semibold' if fnt not in ('cardo-bold', 'crimson-bold', 'gelasio-bold') else fnt
    ssize = 11 / text.cap_height(sfnt, 100) * 100
    sd, sw = (text.text_path(sub_t, sfnt, ssize, 0.34) if r['suffix'] else ('', 0))
    out = ''
    layout = r['layout']
    em = emblem(r['emblem'], col) if r['emblem'] else ''
    gap = 10
    if layout == 'inline':
        eh = 64
        ex = pad
        tx = pad + eh + 14
        by = 50 + (36 + (14 if sd else 0)) / 2 - (14 if sd else 0)
        by = 50 + 18 - (8 if sd else 0)
        out += '<g transform="translate(%d %d) scale(%.3f)">%s</g>' % (ex, 50 - eh / 2, eh / 100, em)
        out += '<path transform="translate(%.1f %.1f)" d="%s" fill="%s"/>' % (tx, by, md, col)
        if sd:
            out += '<path transform="translate(%.1f %.1f)" d="%s" fill="%s"/>' % (tx + 1, by + 12 + 11, sd, col)
        w = tx + max(mw, sw) + pad
    elif layout == 'stacked':
        eh = 44
        W = max(mw, sw, eh)
        out += '<g transform="translate(%.1f %d) scale(%.3f)">%s</g>' % (pad + (W - eh) / 2, 4, eh / 100, em)
        out += '<path transform="translate(%.1f %.1f)" d="%s" fill="%s"/>' % (pad + (W - mw) / 2, 4 + eh + 10 + 36, md, col)
        if sd:
            out += '<path transform="translate(%.1f %.1f)" d="%s" fill="%s"/>' % (pad + (W - sw) / 2, 4 + eh + 10 + 36 + 8 + 11, sd, col)
        w = W + 2 * pad
        return out, w, 4 + eh + 10 + 36 + (8 + 11 if sd else 0) + 8
    elif layout == 'wordmark':
        by = 50 + 18 - (8 if sd else 0)
        out += '<path transform="translate(%.1f %.1f)" d="%s" fill="%s"/>' % (pad, by, md, col)
        if sd:
            out += '<path transform="translate(%.1f %.1f)" d="%s" fill="%s"/>' % (pad + 1, by + 12 + 11, sd, col)
        w = pad + max(mw, sw) + pad
    elif layout == 'boxed':
        px, py = 14, 12
        bw, bh = mw + 2 * px, 36 + 2 * py + (11 + 8 if sd else 0)
        out += '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="8" fill="none" stroke="%s" stroke-width="5"/>' % (pad, 50 - bh / 2, bw, bh, col)
        top = 50 - bh / 2
        out += '<path transform="translate(%.1f %.1f)" d="%s" fill="%s"/>' % (pad + px, top + py + 36, md, col)
        if sd:
            out += '<path transform="translate(%.1f %.1f)" d="%s" fill="%s"/>' % (pad + (bw - sw) / 2, top + py + 36 + 8 + 11, sd, col)
        w = pad + bw + pad
    else:  # rule: wordmark with a bar under it
        by = 50 + 18 - (14 if sd else 6)
        out += '<path transform="translate(%.1f %.1f)" d="%s" fill="%s"/>' % (pad, by, md, col)
        out += '<rect x="%.1f" y="%.1f" width="%.1f" height="6" fill="%s"/>' % (pad, by + 9, mw, col)
        if sd:
            out += '<path transform="translate(%.1f %.1f)" d="%s" fill="%s"/>' % (pad, by + 9 + 6 + 8 + 11, sd, col)
        w = pad + max(mw, sw) + pad
    return out, w, 100

def logo_standalone(sp, col, bg=None):
    inner, w, h = logo_svg(sp, col)
    h = max(h, 100)
    s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %.0f %.0f" width="%.0f" height="%.0f">' % (w, h, w, h)
    if bg:
        s += '<rect width="%.0f" height="%.0f" fill="%s"/>' % (w, h, bg)
    return s + inner + '</svg>', (w, h)

def logo_colour_for(base):
    """white or near-black, whichever contrasts more with the car's base colour"""
    return '#FFFFFF' if contrast(base, '#FFFFFF') >= contrast(base, '#14171C') else '#14171C'

def describe(sp):
    """plain words for the prompt"""
    r = sp['logo']
    f = r['font']
    fam = ('a heavy condensed sans-serif' if f == 'anton' else
           'a wide heavy sans-serif' if f in ('archivo-black', 'inter-black', 'montserrat-xbold', 'fira-xbold') else
           'a heavy italic sans-serif' if f == 'montserrat-xbold-it' else
           'a classical serif' if f in ('cardo-bold', 'crimson-bold', 'gelasio-bold') else
           'a slab serif' if f == 'bitter-bold' else
           'a light, wide-spaced sans-serif' if f == 'inter-light' else 'a clean geometric sans-serif')
    txt = apply_case(sp['stem'], r['case'])
    em = {'ring': 'a ring with a dot', 'bars': 'three rising bars', 'chevrons': 'two stacked chevrons', 'tri': 'a triangle with a cut-out', 'hex': 'a hexagon outline with a dot',
          'wave': 'two wave lines', 'leaf': 'a leaf outline with a stem', 'bolt': 'a lightning bolt', 'spark': 'a four-point star', 'grid': 'four rounded squares',
          'orbit': 'a ring with an orbiting dot', 'arrow': 'an upward arrow', 'drop': 'a water drop', 'arcs': 'three signal arcs', 'stripes': 'three slanted stripes',
          'shield': 'a shield outline with a dot', 'cross': 'a plus sign in a ring', 'sun': 'a small sun with rays', 'mountain': 'a mountain peak', 'play': 'a play triangle', 'roof': 'a house shape'}
    lay = r['layout']
    sub = (' with "%s" in small spaced capitals beneath' % apply_case(sp['suffix'], 'upper')) if r['suffix'] else ''
    if lay == 'inline':
        return 'the word "%s" in %s, %s, with %s to its left' % (txt, fam, sub.strip() or 'no second line', em[r['emblem']]) if False else 'the word "%s" in %s%s, with %s to its left' % (txt, fam, sub, em[r['emblem']])
    if lay == 'stacked':
        return '%s above the word "%s" in %s%s' % (em[r['emblem']], txt, fam, sub)
    if lay == 'boxed':
        return 'the word "%s" in %s inside a thin rounded rectangle outline%s' % (txt, fam, sub)
    if lay == 'rule':
        return 'the word "%s" in %s with a thick underline%s' % (txt, fam, sub)
    return 'the word "%s" in %s%s' % (txt, fam, sub)
