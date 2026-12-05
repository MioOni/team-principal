"""Text to SVG outlines with fontTools, so a logo needs no font at view time.
All fonts used are SIL Open Font Licence (outlined wordmarks are artwork).
Draft tool for the livery kits (doc 21 section 7a); the game's own generator replaces it later."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.varLib import instancer

G = '/usr/share/fonts/truetype/google-fonts'
SPECS = {
    'anton':               (f'{G}/ofl/anton/Anton-Regular.ttf', None),
    'archivo-black':       (f'{G}/ofl/archivoblack/ArchivoBlack-Regular.ttf', None),
    'poppins-light':       (f'{G}/Poppins-Light.ttf', None),
    'poppins-medium':      (f'{G}/Poppins-Medium.ttf', None),
    'poppins-bold':        (f'{G}/Poppins-Bold.ttf', None),
    'inter-light':         ('/usr/share/fonts/opentype/inter/InterDisplay-Light.otf', None),
    'inter-semibold':      ('/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf', None),
    'inter-black':         ('/usr/share/fonts/opentype/inter/InterDisplay-Black.otf', None),
    'montserrat-medium':   (f'{G}/ofl/montserrat/Montserrat[wght].ttf', {'wght': 500}),
    'montserrat-semibold': (f'{G}/ofl/montserrat/Montserrat[wght].ttf', {'wght': 600}),
    'montserrat-xbold':    (f'{G}/ofl/montserrat/Montserrat[wght].ttf', {'wght': 800}),
    'montserrat-xbold-it': (f'{G}/ofl/montserrat/Montserrat-Italic[wght].ttf', {'wght': 800}),
    'bitter-bold':         (f'{G}/ofl/bitter/Bitter[wght].ttf', {'wght': 700}),
    'cardo-bold':          (f'{G}/ofl/cardo/Cardo-Bold.ttf', None),
    'crimson-bold':        (f'{G}/ofl/crimsontext/CrimsonText-Bold.ttf', None),
    'gelasio-bold':        (f'{G}/ofl/gelasio/Gelasio[wght].ttf', {'wght': 700}),
    'dmsans-bold':         (f'{G}/ofl/dmsans/DMSans[opsz,wght].ttf', {'wght': 700, 'opsz': 14}),
    'fira-semibold':       (f'{G}/ofl/firasans/FiraSans-SemiBold.ttf', None),
    'fira-xbold':          (f'{G}/ofl/firasans/FiraSans-ExtraBold.ttf', None),
}
_cache = {}

def font(name):
    if name not in _cache:
        path, loc = SPECS[name]
        f = TTFont(path)
        if loc:
            f = instancer.instantiateVariableFont(f, loc, inplace=False)
        _cache[name] = f
    return _cache[name]

def cap_height(name, size):
    f = font(name)
    os2 = f['OS/2']
    ch = getattr(os2, 'sCapHeight', 0) or 0.7 * f['head'].unitsPerEm
    return ch * size / f['head'].unitsPerEm

def text_path(text, name, size, tracking=0.0, skew=0.0):
    """Returns (path_d, width). Baseline at y=0, x from 0. tracking in em."""
    f = font(name)
    upm = f['head'].unitsPerEm
    cmap = f.getBestCmap()
    gs = f.getGlyphSet()
    s = size / upm
    x = 0.0
    ds = []
    for ch in text:
        gn = cmap.get(ord(ch))
        if gn is None:
            x += 0.3 * size
            continue
        pen = SVGPathPen(gs)
        tp = TransformPen(pen, (s, 0, s * skew, -s, x, 0))
        gs[gn].draw(tp)
        ds.append(pen.getCommands())
        x += gs[gn].width * s + tracking * size
    w = x - tracking * size
    return ' '.join(d for d in ds if d), w
