"""Real-person surname blocklist for the cast generator (doc 13 section 3.5, step 2).

Written from general knowledge, with no web check. It is a filter that keeps invented surnames away from real
motorsport people and a few very well-known public figures. It is NOT legal clearance: a manual pass before release
closes the gap (doc 13 section 3.5, "Risks"). Names are lowercase, ASCII, letters only.
"""

import json
import re
import unicodedata
from pathlib import Path

# Formula One drivers, all eras (surnames only; a surname shared by several people appears once).
F1_DRIVERS = """
alonso hamilton verstappen leclerc sainz norris russell piastri perez gasly ocon stroll albon tsunoda bottas zhou
magnussen hulkenberg ricciardo vettel raikkonen massa button webber rosberg schumacher hakkinen coulthard barrichello
montoya trulli fisichella heidfeld kubica kovalainen glock sutil buemi alguersuari petrov grosjean maldonado senna prost
mansell piquet lauda hunt stewart clark hill surtees brabham hulme rindt fittipaldi peterson scheckter jones reutemann
villeneuve andretti laffite arnoux pironi tambay watson patrese alboreto berger capelli nannini boutsen warwick cesaris
alesi brundle herbert blundell irvine frentzen diniz salo panis wurz zonta badoer katayama suzuki inoue sato takagi
kobayashi nakajima yamamoto davidson wilson liuzzi speed vergne bianchi chilton pic resta gutierrez garde palmer nasr
ericsson wehrlein haryanto vandoorne hartley sirotkin latifi mazepin giovinazzi kvyat lawson vries sargeant bearman
antonelli colapinto doohan hadjar bortoleto lindblad fangio farina ascari moss collins hawthorn gurney mclaren ginther
bandini amon siffert rodriguez ickx cevert beltoise pescarolo regazzoni depailler jabouille jarier mass stuck lunger
ertl brise pace hailwood gethin redman oliver bell nilsson lombardi merzario ongais giacomelli cheever sullivan rebaque
daly salazar winkelhock schlesser gugelmin danner dumfries martini modena moreno schneider comas grouillard lehto
larini barilla bernard chiesa gachot alliot pirro raphanel foitek caffi morbidelli naspetti belmondo wendlinger zanardi
hattori gounon langes ratzenberger marques bruni lamy fontana mazzacane gene tuero rosset nakano montermini sospiri
pizzonia baumgartner karthikeyan monteiro albers doornbos friesacher yoong mcnish enge burti bernoldi klien sakon
chandhok grassi rosa merhi stevens rossi aitken iwasa matsushita vesti hauger drugovich ilott maloney fornaroli
browning crawford verschoor marti camara daruvala shwartzman ticktum boschung deletraz gelael lundgaard nissany
markelov ghiotto pourchaire armstrong cecotto taylor brooks flockhart salvadori trintignant behra bonnier ireland
hill gendebien hawthorn musso castellotti schell whitehouse allison andersson baghetti bonnier de portago
cabral fry gerard rolt stacey ashley bueb ruttman sweikert unser vukovich ward wallard walker thompson
parnell harroun parsons abecassis ambrose beaufort bira branca brandon bristow claes cole collins crook
godia habin hampshire hamilton hartmann hayje heyer hoffmann hoshino jover kling kozarowitsky kuwashima
laine lang lawrence leston lewis liebner lovely macdowel mcalpine mcrae meyrat migault mieres milhoux
mitter moser neve oliver owen pilette pollet prince pryce ramirez rathmann reece reventlow ricart rodriguez
rosier ruby russo scarlatti scarfiotti schiattarella seidel serafini serrurier sommer spence stommelen
surer tarquini taruffi testut tingle tomaso trips vaccarella veyron volonterio von wharton wietzes wilds
williamson wunderink yeoman zorzi zunino
"""

# Team principals, engineers, executives, commentators and other paddock figures.
PADDOCK = """
horner wolff brown vasseur steiner binotto domenicali ecclestone todt brawn dennis whitmarsh williams head newey byrne
barnard costa allison key symonds fry capito kaltenborn tost szafnauer krack seidl marko mateschitz mallya fernandes
abiteboul briatore dallara minardi tyrrell jordan sauber chapman ferrari ligier lola vowles bayer permane shovlin
cardile wheatley elliott fallows lowe cowell hobbs croft kravitz slater lazenby lauda mosley balestre mayer parr
sidebottom hunt gascoyne pat hart haas gene lopez ratzenberger fiorio gianni dyer nichols rosche eddie nigel
oakes cesare lotus brundle coughlan adrian walkinshaw ron rory buxton benetton bernie toto mercedes
porsche maserati lamborghini pagani bugatti koenigsegg ginetta lister cosworth ilmor hart judd menard
"""

# Other motorsport: MotoGP, rally, Indy, NASCAR, endurance and junior single-seaters.
OTHER_MOTORSPORT = """
marquez lorenzo stoner pedrosa agostini biaggi capirossi dovizioso bagnaia quartararo bastianini martin acosta binder
miller mir vinales rins zarco espargaro hayden edwards spies crutchlow bautista kallio loeb ogier makinen gronholm
kankkunen vatanen mikkola blomqvist auriol rovanpera neuville tanak evans latvala hirvonen solberg burns meeke lappi
greensmith mcrae unser foyt rahal mears castroneves franchitti dixon power newgarden palou herta hinchcliffe pagenaud
kanaan wheldon hornish tagliani carpenter bourdais oward mclaughlin kirkwood earnhardt gordon johnson petty waltrip
busch harvick hamlin larson blaney logano truex wallace keselowski bowman byron pearson yarborough jarrett labonte
kenseth bodine rudd wood burton kahne kristensen capello rockenfeller lotterer tandy bamber lieb estre makowiecki jani
conway duval sarrazin minassian lapierre lammers wollek haywood bellof vaillant chaves quintanilla lynn pla
dennis hughes brabham stuck bell cheever jenson mann gelael turvey tincknell rao lopez
"""

# Very well-known public figures whose surnames are a common source of accidental echoes.
PUBLIC = """
beckham messi ronaldo federer nadal djokovic bolt phelps curry lebron brady mbappe haaland neymar zidane maradona pele
cruyff swift beyonce rihanna drake eminem bieber sheeran adele spears madonna presley lennon mccartney jagger hendrix
obama trump putin biden macron merkel churchill napoleon gandhi mandela einstein newton hawking darwin tesla edison
musk gates jobs bezos zuckerberg buffett lewandowski ibrahimovic salah kane rooney gerrard lampard owen shearer
tyson ali foreman mayweather pacquiao woods nicklaus mcilroy scheffler spieth koepka serena venus sharapova
williams osaka murray sampras agassi becker borg mcenroe lendl edberg wawrinka thiem alcaraz sinner
dicaprio pitt cruise hanks depp clooney damon ford spielberg nolan tarantino scorsese kubrick hitchcock
shakespeare dickens austen tolkien orwell hemingway rowling kafka tolstoy dostoevsky picasso monet vangogh
dali warhol mozart beethoven bach chopin vivaldi verdi puccini rossini wagner brahms mahler
armstrong aldrin gagarin
ferguson murdoch rousseau tudor beckett alcott garland tennant radcliffe iglesias colombo
"""

# Real three-letter timing-screen codes (and a few close to them), so a fictional driver does not wear a real one.
REAL_TLAS = """
VER HAM LEC SAI NOR RUS PIA PER GAS OCO STR ALB TSU BOT ZHO MAG HUL RIC VET RAI MAS BUT WEB ROS SCH HAK COU BAR MON
TRU FIS HEI KUB KOV GLO SUT BUE ALG PET GRO MAL SEN PRO MAN PIQ LAU HUN STE CLA HIL SUR BRA HUL RIN FIT JON REU VIL
AND LAF ARN PIR TAM WAT PAT BER CAP NAN BOU WAR ALE BRU HER BLU IRV FRE DIN SAL PAN WUR ZON BAD KAT SUZ INO SAT TAK
KOB NAK YAM DAV WIL LIU SPE BIA CHI PIC DIR GUT PAL NAS ERI WEH HAR VAN SIR LAT MAZ GIO KVY LAW DEV SAR BEA ANT COL
DOO HAD BOR LIN FAR ALO MSC HKK DRU MAR PRO ARM CRA ILO VES BRO DEC CEV ICK STU MOS FAN
"""

PARTICLES = ("van", "von", "de", "di", "da", "del", "della", "der", "den", "ter", "ten", "le", "la", "al", "el", "bin", "ibn")


def norm(name: str) -> str:
    """Lowercase ASCII letters only; Mac and Mc read the same."""
    s = unicodedata.normalize("NFKD", name)
    s = "".join(c for c in s if not unicodedata.combining(c)).lower()
    s = re.sub(r"[^a-z]", "", s)
    if s.startswith("mac") and len(s) > 5:
        s = "mc" + s[3:]
    return s


def core(family: str) -> str:
    """Family name without a leading particle (van, de, ...), normalised."""
    parts = family.replace("'", " ").split()
    while len(parts) > 1 and parts[0].lower() in PARTICLES:
        parts = parts[1:]
    return norm("".join(parts))


def all_surnames() -> list:
    words = []
    for block in (F1_DRIVERS, PADDOCK, OTHER_MOTORSPORT, PUBLIC):
        words += [norm(w) for w in block.split()]
    # Drop first names and fragments that slipped in; keep anything of four letters or more, plus short real surnames.
    keep_short = {"hill", "hunt", "jones", "bell", "mass", "pace", "ward", "wood", "head", "lang", "king", "gene", "rosa",
                  "pla", "rao", "mir", "ali", "kane", "pele", "bolt", "bach", "dali", "ford", "pitt", "drake", "rudd"}
    out = sorted({w for w in words if len(w) >= 4 or w in keep_short})
    return [w for w in out if w not in {"pat", "ron", "rory", "nigel", "eddie", "adrian", "gianni", "cesare", "jenson", "mann"}]


def real_tlas() -> list:
    return sorted(set(REAL_TLAS.split()))


def edit1(a: str, b: str) -> bool:
    """True when a and b differ by at most one insertion, deletion, substitution or adjacent swap."""
    if a == b:
        return True
    la, lb = len(a), len(b)
    if abs(la - lb) > 1:
        return False
    if la == lb:
        diff = [i for i in range(la) if a[i] != b[i]]
        if len(diff) == 1:
            return True
        return len(diff) == 2 and diff[1] == diff[0] + 1 and a[diff[0]] == b[diff[1]] and a[diff[1]] == b[diff[0]]
    if la > lb:
        a, b = b, a
    for i in range(len(b)):
        if a[:i] + b[i] + a[i:] == b:
            return True
    return False


def blocked(family: str, surnames: list) -> str:
    """Return the blocked real surname the family name echoes, or an empty string."""
    c = core(family)
    for w in surnames:
        if c == w:
            return w
        if len(w) >= 5 and len(c) >= 5 and edit1(c, w):
            return w
    return ""


def dump(path: Path) -> None:
    data = {
        "note": "Real motorsport surnames and a few very well-known public figures that the invented cast names must stay clear of. "
                "Written from general knowledge, no web check. A filter, not legal clearance: a manual pass before release closes the gap "
                "(doc 13 section 3.5). A name is rejected when its family name equals one of these or differs by one letter (for names of five letters or more).",
        "surnames": all_surnames(),
        "realTimingCodes": real_tlas(),
        "particles": list(PARTICLES),
    }
    path.write_text(json.dumps(data, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[2]
    dump(root / "data" / "world" / "drafts" / "real-person-blocklist.json")
    print(len(all_surnames()), "surnames,", len(real_tlas()), "codes")
