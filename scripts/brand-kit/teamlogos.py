"""The fourteen team logos, drawn in code (doc 21 section 7a).
A logo is a badge (shape + emblem, in the team's base, second and accent colours) and a wordmark.
Invented marks; none copies a real team's mark. Draft tool: the game's generator replaces it."""
import math
import text

# ---------------------------------------------------------------- colour helpers
def rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def lin(c):
    c /= 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def lum(h):
    r, g, b = rgb(h)
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)

def contrast(a, b):
    la, lb = lum(a), lum(b)
    if la < lb: la, lb = lb, la
    return (la + 0.05) / (lb + 0.05)

def darkest(cols):
    return min(cols, key=lum)

# ---------------------------------------------------------------- badge shapes (200 x 200 box)
SHAPES = {
    'circle':  lambda f, s: '<circle cx="100" cy="100" r="90" %s/>' % (f + s),
    'shield':  lambda f, s: '<path d="M24,20 H176 V100 C176,148 140,176 100,192 C60,176 24,148 24,100 Z" %s/>' % (f + s),
    'hexagon': lambda f, s: '<polygon points="100,8 180,54 180,146 100,192 20,146 20,54" %s/>' % (f + s),
    'arch':    lambda f, s: '<path d="M26,192 V84 C26,38 60,10 100,10 C140,10 174,38 174,84 V192 Z" %s/>' % (f + s),
    'rsquare': lambda f, s: '<rect x="14" y="14" width="172" height="172" rx="34" %s/>' % (f + s),
    'pshield': lambda f, s: '<polygon points="22,20 178,20 178,112 100,192 22,112" %s/>' % (f + s),
    'oval':    lambda f, s: '<ellipse cx="100" cy="100" rx="76" ry="92" %s/>' % (f + s),
    'octagon': lambda f, s: '<polygon points="62,10 138,10 190,62 190,138 138,190 62,190 10,138 10,62" %s/>' % (f + s),
    'crest':   lambda f, s: '<path d="M26,22 Q63,38 100,22 Q137,38 174,22 V104 C174,150 138,178 100,194 C62,178 26,150 26,104 Z" %s/>' % (f + s),
}
CLIP = {  # clip paths for emblems that may overflow the badge
    'circle': '<circle cx="100" cy="100" r="90"/>',
    'shield': '<path d="M24,20 H176 V100 C176,148 140,176 100,192 C60,176 24,148 24,100 Z"/>',
    'hexagon': '<polygon points="100,8 180,54 180,146 100,192 20,146 20,54"/>',
    'arch': '<path d="M26,192 V84 C26,38 60,10 100,10 C140,10 174,38 174,84 V192 Z"/>',
    'rsquare': '<rect x="14" y="14" width="172" height="172" rx="34"/>',
    'pshield': '<polygon points="22,20 178,20 178,112 100,192 22,112"/>',
    'oval': '<ellipse cx="100" cy="100" rx="76" ry="92"/>',
    'octagon': '<polygon points="62,10 138,10 190,62 190,138 138,190 62,190 10,138 10,62"/>',
    'crest': '<path d="M26,22 Q63,38 100,22 Q137,38 174,22 V104 C174,150 138,178 100,194 C62,178 26,150 26,104 Z"/>',
}

def poly(pts, fill, extra=''):
    return '<polygon points="%s" fill="%s" %s/>' % (' '.join('%.1f,%.1f' % p for p in pts), fill, extra)

def line(x1, y1, x2, y2, col, w, cap='round', extra=''):
    return '<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="%s" stroke-width="%.1f" stroke-linecap="%s" %s/>' % (x1, y1, x2, y2, col, w, cap, extra)

def circ(x, y, r, fill, extra=''):
    return '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s" %s/>' % (x, y, r, fill, extra)

def star4(cx, cy, r, fill):
    k = r * 0.28
    return poly([(cx, cy - r), (cx + k, cy - k), (cx + r, cy), (cx + k, cy + k), (cx, cy + r), (cx - k, cy + k), (cx - r, cy), (cx - k, cy - k)], fill)

# ---------------------------------------------------------------- emblems (drawn on the badge)
def e_lyra(c):  # T1 constellation lyre
    b, s, a = c['base'], c['second'], c['accent']
    o = ''
    o += '<path d="M64,56 C44,84 48,132 82,156" fill="none" stroke="%s" stroke-width="8" stroke-linecap="round"/>' % s
    o += '<path d="M136,56 C156,84 152,132 118,156" fill="none" stroke="%s" stroke-width="8" stroke-linecap="round"/>' % s
    o += '<path d="M82,156 Q100,166 118,156" fill="none" stroke="%s" stroke-width="8" stroke-linecap="round"/>' % s
    o += line(60, 56, 140, 56, s, 9)
    for x in (86, 100, 114):
        o += line(x, 62, x, 142, a, 3.6)
        o += circ(x, 142, 4.6, a)
    o += star4(100, 36, 13, a)
    return o

def e_vessanti(c):  # T2 shield with V and band
    b, s, a = c['base'], c['second'], c['accent']
    o = '<rect x="20" y="16" width="160" height="34" fill="%s"/>' % a
    o += poly([(52, 66), (76, 66), (100, 122), (124, 66), (148, 66), (112, 156), (88, 156)], s)
    o += circ(100, 36, 7, b)
    o += circ(70, 36, 4.5, b) + circ(130, 36, 4.5, b)
    return o

def e_halvane(c):  # T3 hex with H of facets
    b, s, a = c['base'], c['second'], c['accent']
    o = poly([(54, 56), (82, 48), (82, 150), (54, 150)], s)
    o += poly([(118, 50), (146, 56), (146, 150), (118, 150)], s)
    o += poly([(82, 108), (118, 80), (118, 112), (82, 140)], a)
    return o

def e_wren(c):  # T4 perched wren on an arch
    b, s, a = c['base'], c['second'], c['accent']
    o = ''
    o += poly([(66, 104), (40, 62), (56, 56), (84, 92)], s)             # cocked tail
    o += '<ellipse cx="96" cy="112" rx="42" ry="30" fill="%s" transform="rotate(-12 96 112)"/>' % s
    o += circ(132, 92, 19, s)
    o += poly([(148, 86), (174, 92), (148, 99)], s)                      # beak
    o += circ(136, 89, 4.2, b)
    o += '<path d="M68,116 Q94,92 124,110" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round"/>' % a
    o += line(96, 138, 94, 162, a, 4) + line(110, 138, 110, 162, a, 4)
    o += line(66, 164, 140, 164, a, 5)
    return o

def e_penhallow(c):  # T5 lighthouse on a roundel
    b, s, a = c['base'], c['second'], c['accent']
    o = '<circle cx="100" cy="100" r="76" fill="none" stroke="%s" stroke-width="5"/>' % s
    o += poly([(160, 40), (112, 60), (112, 72)], s, 'opacity=".55"')
    o += poly([(40, 40), (88, 60), (88, 72)], s, 'opacity=".55"')
    o += poly([(86, 54), (100, 36), (114, 54)], s)
    o += '<rect x="90" y="54" width="20" height="18" fill="%s"/>' % a
    o += '<rect x="82" y="72" width="36" height="7" fill="%s"/>' % s
    o += poly([(88, 79), (112, 79), (120, 152), (80, 152)], s)
    o += poly([(86.5, 98), (113.5, 98), (115.4, 112), (84.6, 112)], a)
    o += poly([(83, 126), (117, 126), (118.5, 138), (81.5, 138)], a)
    o += '<path d="M24,160 Q44,148 64,160 T104,160 T144,160 T184,160 V196 H24 Z" fill="%s"/>' % a
    return o

def e_tessaro(c):  # T6 slanted T
    b, s, a = c['base'], c['second'], c['accent']
    o = '<g transform="skewX(-10) translate(18 0)">'
    o += '<rect x="46" y="46" width="118" height="32" fill="%s"/>' % s
    o += '<rect x="84" y="78" width="38" height="82" fill="%s"/>' % s
    o += '<rect x="60" y="86" width="86" height="7" fill="%s"/>' % a
    o += '</g>'
    return o

def e_ravenscar(c):  # T7 raven head
    b, s, a = c['base'], c['second'], c['accent']
    pts = [(44, 104), (58, 66), (92, 44), (122, 50), (142, 64), (178, 112), (170, 122), (134, 108), (122, 128), (132, 152), (100, 178), (58, 164), (48, 134)]
    o = poly(pts, s)
    o += poly([(58, 66), (92, 44), (88, 86), (54, 100)], a, 'opacity=".20"')
    o += poly([(100, 178), (132, 152), (122, 128), (96, 140)], a, 'opacity=".16"')
    o += circ(110, 76, 6, a)
    return o

def e_pallas(c):  # T8 owl face
    b, s, a = c['base'], c['second'], c['accent']
    o = poly([(34, 40), (72, 54), (44, 80)], a) + poly([(166, 40), (128, 54), (156, 80)], a)
    o += '<polyline points="46,70 74,80 100,70 126,80 154,70" fill="none" stroke="%s" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>' % a
    for x in (68, 132):
        o += circ(x, 108, 28, a) + circ(x, 108, 20, s) + circ(x, 108, 8.5, a)
    o += poly([(100, 114), (89, 142), (111, 142)], a)
    for k, y in enumerate((152, 166)):
        o += '<polyline points="%d,%d 100,%d %d,%d" fill="none" stroke="%s" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="%s"/>' % (82 - k * 4, y - 6, y + 6, 118 + k * 4, y - 6, s, '1' if k == 0 else '.7')
    return o

def e_brightwater(c):  # T9 sun over waves
    b, s, a = c['base'], c['second'], c['accent']
    o = circ(100, 84, 30, a)
    for i in range(9):
        ang = math.radians(200 + i * 17.5)
        o += line(100 + 38 * math.cos(ang), 84 + 38 * math.sin(ang), 100 + 52 * math.cos(ang), 84 + 52 * math.sin(ang), a, 4)
    for k, y in enumerate((100, 128, 156)):
        o += '<path d="M0,%d Q25,%d 50,%d T100,%d T150,%d T200,%d V200 H0 Z" fill="%s" opacity="%s"/>' % (
            y, y - 14, y, y, y, y, s, ('1', '1', '1')[k])
        if k < 2:
            o += '<path d="M0,%d Q25,%d 50,%d T100,%d T150,%d T200,%d" fill="none" stroke="%s" stroke-width="4"/>' % (
                y, y - 14, y, y, y, y, b)
    return o

def e_dunmere(c):  # T10 hills and mere
    b, s, a = c['base'], c['second'], c['accent']
    o = '<path d="M20,142 Q54,60 90,142 Z" fill="%s"/>' % s
    o += '<path d="M62,142 Q104,36 146,142 Z" fill="%s" opacity=".92"/>' % s
    o += '<path d="M112,142 Q146,82 182,142 Z" fill="%s"/>' % s
    o += '<ellipse cx="100" cy="158" rx="46" ry="13" fill="%s"/>' % a
    o += line(80, 156, 120, 156, s, 3, extra='opacity=".85"') + line(88, 162, 112, 162, s, 3, extra='opacity=".85"')
    return o

def e_aldermoor(c):  # B1 alder leaf
    b, s, a = c['base'], c['second'], c['accent']
    o = '<path d="M100,38 C152,60 152,134 100,164 C48,134 48,60 100,38 Z" fill="%s"/>' % s
    o += line(100, 46, 100, 176, a, 5)
    for i, y in enumerate((70, 94, 118)):
        o += line(100, y + 16, 124 - i * 2, y, a, 3.6) + line(100, y + 16, 76 + i * 2, y, a, 3.6)
    return o

def e_auvel(c):  # B2 ring and A
    b, s, a = c['base'], c['second'], c['accent']
    o = '<circle cx="100" cy="100" r="72" fill="none" stroke="%s" stroke-width="8"/>' % s
    o += '<path d="M66,148 L100,54 L134,148" fill="none" stroke="%s" stroke-width="13" stroke-linejoin="miter" stroke-linecap="butt"/>' % s
    o += line(80, 122, 120, 122, a, 10, cap='butt')
    return o

def e_marisol(c):  # B3 sun and sea
    b, s, a = c['base'], c['second'], c['accent']
    o = '<path d="M52,108 A48,48 0 0 1 148,108 Z" fill="%s"/>' % s
    for i in range(9):
        ang = math.radians(180 + i * 22.5)
        o += line(100 + 56 * math.cos(ang), 108 + 56 * math.sin(ang), 100 + 72 * math.cos(ang), 108 + 72 * math.sin(ang), s, 5)
    o += '<path d="M0,118 Q25,104 50,118 T100,118 T150,118 T200,118 V200 H0 Z" fill="%s"/>' % a
    o += '<path d="M0,150 Q25,136 50,150 T100,150 T150,150 T200,150" fill="none" stroke="%s" stroke-width="5"/>' % b
    o += '<path d="M0,172 Q25,158 50,172 T100,172 T150,172 T200,172" fill="none" stroke="%s" stroke-width="5"/>' % b
    return o

def e_tolland(c):  # B4 laurel and T
    b, s, a = c['base'], c['second'], c['accent']
    o = ''
    n = 9
    R = 64
    for side in (-1, 1):
        for i in range(n):
            phi = math.radians(28 + 124 * i / (n - 1))          # 0 = bottom, 180 = top
            x = 100 + side * R * math.sin(phi)
            y = 100 + R * math.cos(phi)
            dx, dy = side * -R * math.cos(phi), -R * math.sin(phi)   # direction of travel up the arc
            ang = math.degrees(math.atan2(dy, dx)) + side * 28       # tilt the leaf outwards
            o += '<ellipse cx="%.1f" cy="%.1f" rx="13" ry="5.4" fill="%s" transform="rotate(%.1f %.1f %.1f)"/>' % (x, y, s, ang, x, y)
    o += '<rect x="72" y="66" width="56" height="15" fill="%s"/>' % a
    o += '<rect x="93" y="81" width="14" height="60" fill="%s"/>' % a
    o += '<rect x="82" y="141" width="36" height="8" fill="%s"/>' % a
    o += '<rect x="72" y="80" width="4" height="12" fill="%s"/><rect x="124" y="80" width="4" height="12" fill="%s"/>' % (a, a)
    return o

# id -> (shape, emblem fn, outline?, main font, main size, tracking, sub font, sub size, sub tracking, skew, case)
SPEC = {
 'T1':  ('circle',  e_lyra,       False, 'montserrat-semibold', 66, 0.16, 'montserrat-medium', 21, 0.42, 0.0, 'upper'),
 'T2':  ('shield',  e_vessanti,   False, 'cardo-bold',          62, 0.10, 'cardo-bold',         24, 0.50, 0.0, 'upper'),
 'T3':  ('hexagon', e_halvane,    False, 'archivo-black',       56, 0.06, 'montserrat-medium',  20, 0.40, 0.0, 'upper'),
 'T4':  ('arch',    e_wren,       False, 'poppins-bold',        78, 0.00, 'poppins-light',      28, 0.30, 0.0, 'lower'),
 'T5':  ('circle',  e_penhallow,  False, 'bitter-bold',         52, 0.06, 'bitter-bold',        20, 0.40, 0.0, 'upper'),
 'T6':  ('rsquare', e_tessaro,    False, 'montserrat-xbold-it', 58, 0.04, 'montserrat-medium',  21, 0.40, 0.0, 'upper'),
 'T7':  ('pshield', e_ravenscar,  False, 'anton',               68, 0.06, 'anton',              24, 0.30, 0.0, 'upper'),
 'T8':  ('circle',  e_pallas,     True,  'inter-light',         64, 0.22, 'inter-semibold',     19, 0.50, 0.0, 'upper'),
 'T9':  ('circle',  e_brightwater,False, 'poppins-medium',      60, 0.00, 'poppins-light',      26, 0.28, 0.0, 'lower'),
 'T10': ('oval',    e_dunmere,    False, 'gelasio-bold',        58, 0.08, 'gelasio-bold',       20, 0.42, 0.0, 'upper'),
 'B1':  ('octagon', e_aldermoor,  False, 'crimson-bold',        66, 0.08, 'crimson-bold',       24, 0.40, 0.0, 'upper'),
 'B2':  ('circle',  e_auvel,      False, 'inter-semibold',      66, 0.14, 'inter-light',        20, 0.46, 0.0, 'upper'),
 'B3':  ('circle',  e_marisol,    False, 'dmsans-bold',         76, 0.00, 'dmsans-bold',        26, 0.18, 0.0, 'lower'),
 'B4':  ('crest',   e_tolland,    False, 'cardo-bold',          56, 0.12, 'cardo-bold',         22, 0.52, 0.0, 'upper'),
}

def badge_svg(t, uid):
    shape, emb, outline = SPEC[t['id']][:3]
    c = t['colours']
    ol = ''
    if outline:
        ol = ' stroke="%s" stroke-width="7"' % c['accent']
    fill = 'fill="%s"' % c['base']
    out = '<defs><clipPath id="clp%s">%s</clipPath></defs>' % (uid, CLIP[shape])
    out += SHAPES[shape](fill, ol)
    out += '<g clip-path="url(#clp%s)">%s</g>' % (uid, emb(c))
    return out

def wordmark(t):
    sp = SPEC[t['id']]
    _, _, _, mf, ms, mt, sf, ss, st, skew, case = sp
    words = t['name'].split(' ')
    main, sub = words[0], ' '.join(words[1:])
    if case == 'upper':
        main, sub = main.upper(), sub.upper()
    else:
        main, sub = main.lower(), sub.lower()
    md, mw = text.text_path(main, mf, ms, mt, skew)
    sd, sw = text.text_path(sub, sf, ss, st, 0.0)
    return (md, mw, text.cap_height(mf, ms)), (sd, sw, text.cap_height(sf, ss))

def logo_colours(t):
    c = t['colours']
    ink = darkest([c['base'], c['second'], c['accent']])
    return ink

def lockup_svg(t, uid, bg=None, pad=28):
    """badge + wordmark lockup; transparent unless bg given"""
    c = t['colours']
    (md, mw, mc), (sd, sw, sc) = wordmark(t)
    ink = logo_colours(t)
    gap = 18
    bh = mc + 16 + sc
    top = 100 - bh / 2
    base_main = top + mc
    base_sub = base_main + 16 + sc
    x0 = 200 + 28
    W = x0 + max(mw, sw) + pad
    inner = badge_svg(t, uid)
    inner += '<g transform="translate(%.1f %.1f)"><path d="%s" fill="%s"/></g>' % (x0, base_main, md, ink)
    inner += '<g transform="translate(%.1f %.1f)"><path d="%s" fill="%s" opacity=".85"/></g>' % (x0 + 1, base_sub, sd, ink)
    vb = (-pad, -pad, W + 2 * pad, 200 + 2 * pad)
    s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%d %d %d %d" width="%d" height="%d">' % (vb + (int(vb[2] ), int(vb[3])))
    if bg:
        s += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>' % (vb[0], vb[1], vb[2], vb[3], bg)
    s += inner + '</svg>'
    return s, (vb[2], vb[3])

def emblem_svg(t, uid, bg=None, pad=14):
    vb = (-pad, -pad, 200 + 2 * pad, 200 + 2 * pad)
    s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="%d %d %d %d" width="%d" height="%d">' % (vb + (vb[2], vb[3]))
    if bg:
        s += '<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>' % (vb[0], vb[1], vb[2], vb[3], bg)
    s += badge_svg(t, uid) + '</svg>'
    return s
