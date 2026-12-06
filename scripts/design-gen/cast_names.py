"""Draft generator for the names of the fixed starting cast (doc 13 section 3.5).

Run: python3 scripts/design-gen/cast_names.py        (writes data/world/drafts/cast-names.json)

What it makes: names, nationality and sex for 481 people. Nothing else (no ages, skills, faces, contracts).
  22 Formula One drivers (20 seats and 2 reserves), 126 ladder drivers, 300 staff (30 roles for each of the ten set teams),
  16 stewards, 9 owners and 8 team principals (two owner-managers hold both jobs).
Each of the 22 countries has an invented naming pattern: ASCII given names plus a surname table (stems and endings).
A name is rejected when its family name echoes a real motorsport person or well-known public figure (real_people.py),
a real brand (data/world/drafts/real-brand-blocklist.json), a fictional team, sponsor or circuit name, or a surname already used.
It is deterministic: the same seed gives the same file. Fixes go into an overrides file later (doc 13 section 3.5, step 4).
"""

import json
import random
import re
from pathlib import Path

import real_people as rp

ROOT = Path(__file__).resolve().parents[2]
DRAFTS = ROOT / "data" / "world" / "drafts"
SEED = "team-principal-cast-v1"

V = set("aeiouy")

# ---------------------------------------------------------------------------------------------------------------------
# The 22 country naming patterns. sound: the family of sounds the pattern leans on (a design note, not a claim about a real country).
# gm / gf: given names. stems + ends: surname = stem + end (a stem's last vowel is dropped before a vowel ending). plain: whole surnames.
# pre: optional (prefix, chance) pairs placed before the surname (van, de, Mac).
# ---------------------------------------------------------------------------------------------------------------------
C = {
    "Asterra": dict(
        sound="central European (German, Austrian, Czech)",
        gm="Lukas Felix Jonas Matthias Tobias Florian Anton Karel Viktor Stefan Emil Jan Oskar Paul Dominik Leon Moritz Rainer Konrad Ludwig Marek Henrik",
        gf="Anna Marta Lena Katrin Eva Hanna Klara Petra Sabine Greta Ilse Nora Vera Jana Lotte Miriam",
        stems="Brand Kell Wald Stein Rauh Hof Weid Falk Kron Lind Mau Nord Ober Pfal Rein Saal Thal Vog Zeh Hart Bern Dorn Eck Fuhr Gast Holz Jaeg Kamp Sieb Trau Unger Wend",
        ends="ner mann ler berg ek ing hofer feld auer bach",
        plain="Novak Hruska Pokorny Lehner Brunner Kovar Dvorak Reiter Sedlak Wimmer"),
    "Bellarion": dict(
        sound="northern Italian",
        gm="Matteo Luca Marco Davide Alessio Enrico Giorgio Lorenzo Filippo Nicolo Stefano Paolo Fabio Riccardo Tommaso Andrea Carlo Dario Emanuele Massimo Sergio Valerio",
        gf="Chiara Giulia Elena Martina Silvia Francesca Paola Ilaria Giorgia Serena Beatrice Alessia Marta Federica Laura Roberta",
        stems="Bar Cas Cor Dal Fer Gal Lon Mar Mont Nor Pal Rav Sal Tor Vig Zan Bel Cav Gri Lom Mor Pel Sar Ves Bon Fon Gen Lat Rin Sav",
        ends="ini etti elli oni ucci ano ero ari ola",
        plain="Brambilla Colombo Ferraris Galimberti Lombardo Pellegrini Sartori Valenti Zanotti Brunelli"),
    "Caldris": dict(
        sound="Spanish",
        gm="Javier Alejandro Diego Sergio Pablo Rafael Andres Ignacio Hugo Mateo Adrian Ruben Alvaro Gonzalo Emilio Tomas Ivan Joaquin Cristian Marcos Fernando Lorenzo",
        gf="Lucia Carmen Elena Marta Paula Sofia Irene Laura Beatriz Pilar Rocio Ines Alba Noelia Teresa Clara",
        stems="Mont Cabr Corr Gall Mend Nav Ort Pard Quin Rib Sald Tor Vald Zub Barr Cast Delg Escob Herr Lop Garr Sorr Villar Ferr Bust Cerv Frag Lag Mol",
        ends="ez ero eda ales ano illo ado osa ete",
        plain="Aguirre Calderon Escudero Gimeno Larrea Muniz Olmedo Quiroga Zamora Barrios"),
    "Saharim": dict(
        sound="Gulf Arabic",
        gm="Khalid Omar Yusuf Tariq Faisal Hamad Rashid Nasser Salim Zaid Idris Karim Walid Jamal Adel Samir Bilal Hassan Majid Anwar Rami Sultan",
        gf="Layla Noor Maryam Amira Huda Salma Dana Reem Yasmin Farah Lina Mona Hana Aisha Rania Zainab",
        stems="Qasim Marzu Najar Rahim Salem Tamim Zahran Jabir Haman Kasir Dawud Faris Ghan Mubar Nabil Othm Sabr Taha Wahb Sulaim Barak Fahim Raji Nadim",
        ends="i an ani awi",
        plain="Mansoori Hashimi Kaabi Suwaidi Shamsi Dhaheri Marri Nuaimi"),
    "Veyra": dict(
        sound="Balkan Slavic",
        gm="Marko Nikola Stefan Luka Milan Dragan Ivan Dusan Bojan Goran Petar Zoran Vlado Andrej Matej Darko Tihomir Branko Filip Aleksandar Vuk",
        gf="Jelena Milica Ana Marija Tamara Ivana Katarina Sanja Dragana Mirjana Vesna Nina Jovana Maja Tijana Irena",
        stems="Petr Jovan Mark Nik Stank Vuk Brank Drag Mil Rad Tom Zor Bog Dim Ilij Kost Luk Mih Pavl Sav Gruj Vlah Peric Kral",
        ends="ic ovic ov ak in ek",
        plain="Babic Cosic Vidakovic Lazarevic Kostadinov Tadic Obradovic Zivkovic"),
    "Norvale": dict(
        sound="Nordic",
        gm="Erik Lars Anders Mikael Henrik Nils Magnus Jonas Soren Bjorn Olav Gustav Axel Viggo Emil Tobias Kasper Rolf Leif Sten Torsten Ulrik",
        gf="Ingrid Astrid Freja Sigrid Maja Linnea Karin Elin Hedda Signe Thea Solveig Annika Liv Maren Ida",
        stems="Berg Lund Dahl Eng Foss Gran Hald Holm Kjel Lind Moll Nyg Ostr Rask Sand Tveit Vik Strand Ahl Bakk Skog Hamm Fjell Rud",
        ends="sen strom gren mark lund by gaard",
        plain="Holmqvist Lindqvist Nordahl Thorsen Aasen Brekke Haugen Solberg"),
    "Lysara": dict(
        sound="Japanese",
        gm="Haruto Kenji Daichi Ren Takumi Shota Yuto Sora Hiroshi Kaito Ryota Daiki Naoki Tomoki Itsuki Satoru Kenta Masato Jun Akira Riku Taiga",
        gf="Yui Hina Sakura Mio Aoi Rin Miyu Nanami Emi Kaede Haruka Saki Ayaka Mei Rina Yuna",
        stems="Taka Hira Mats Yosh Kane Fuji Ishi Kita Maru Nara Ogi Saku Take Ueno Wata Yana Sasa Hase Kuro Shima Tani Ono Mina Aki",
        ends="mura yama hara kawa moto ta shita zawa saki sawa uchi",
        plain="Aoki Hayashi Ikeda Kimura Noguchi Ota Shimizu Tanabe"),
    "Ardenne": dict(
        sound="French",
        gm="Antoine Julien Mathieu Hugo Lucas Theo Maxime Etienne Remi Baptiste Olivier Thibault Clement Gaspard Pascal Yves Xavier Florent Quentin Romain Damien Alexis",
        gf="Camille Chloe Manon Elise Margaux Juliette Claire Louise Mathilde Noemie Pauline Sabine Lea Anais Delphine Odile",
        stems="Mar Bel Cor Dub Fon Gar Lav Mont Pel Rou Sev Tren Vial Beau Cha Dela Duf Lef Mon Per Roy Lang Gau",
        ends="eau ier ard ont ois ot ac et ault",
        plain="Fournier Mercier Perrin Vidal Chevalier Lemaire Barbier Giraud"),
    "Veloria": dict(
        sound="Portuguese and Brazilian",
        gm="Joao Tiago Rodrigo Gabriel Thiago Caio Bruno Rafael Gustavo Henrique Leandro Matheus Vinicius Lucas Felipe Ricardo Diogo Nuno Rui Duarte Andre Fabio",
        gf="Beatriz Ana Mariana Camila Larissa Carolina Joana Leticia Fernanda Patricia Sofia Ines Bianca Luana Helena Rita",
        stems="Alb Barb Carv Cost Duar Fari Guim Lim Marq Nasc Oliv Pere Quint Rib Sanc Teix Vasc Pinh Mend Ferr Brit Cald Lac",
        ends="eira eiro inho oso",
        plain="Almeida Cardoso Figueiredo Macedo Nogueira Saraiva Tavares Valente"),
    "Sahari": dict(
        sound="Maghrebi and Berber",
        gm="Amine Youssef Mehdi Rachid Karim Nabil Samir Hakim Anis Slim Fouad Tarek Yacine Idir Massin Redouane Walid Sofiane Ilyes Mounir Zakaria Said",
        gf="Amel Leila Nadia Samira Imane Yasmine Salima Kenza Soraya Thiziri Meriem Hind Lamia Dounia Ouarda Nawel",
        stems="Belk Benm Bouz Cherf Dahm Hamd Kadr Laaz Messa Nassr Oukhl Rahm Sebb Tazr Zegh Meghr Amr Fass Guer Haddou",
        ends="ani aoui ouni ine ali adi",
        plain="Amrani Bensaid Cherif Djebbar Hamidi Kaddour Mansouri Zerrouki"),
    "Caldria": dict(
        sound="southern Italian and Maltese",
        gm="Salvatore Gaetano Antonio Vincenzo Rocco Pasquale Carmelo Domenico Giuseppe Santo Nino Mario Franco Luigi Angelo Michele Rosario Calogero Biagio Gennaro Nunzio Tano",
        gf="Rosa Concetta Lucia Carmela Angela Maria Grazia Assunta Teresa Filomena Annunziata Dina Pina Nunzia Santina Rita",
        stems="Cal Cam Cat Cos Fal Gen Lat Mer Pas Raf Sic Tom Vit Zaf Bru Cap Fio Gua Lan Mag Nic Pol Sca Mel",
        ends="ello ullo aro isi ace ito uso ino",
        plain="Abela Borg Camilleri Farrugia Gauci Mifsud Spiteri Vella"),
    "Nivara": dict(
        sound="Indian",
        gm="Arjun Rohan Vikram Aditya Karan Rahul Siddharth Nikhil Kabir Ishaan Dev Ravi Manav Aarav Tarun Vihaan Yash Kunal Naveen Pranav Sanjay Hemant",
        gf="Priya Ananya Kavya Meera Sneha Isha Diya Neha Tara Riya Anjali Nandini Pooja Sita Divya Leela",
        stems="Bhan Chand Gad Hari Jag Kash Mand Pur Rav Sand Tripa Ved Wad Yad Zav Dhan Lakh Manj Nara Pras Ram Shet",
        ends="wal kar ani ari an esh ar",
        plain="Bhatia Chopra Desai Kapadia Malhotra Menon Saxena Tandon"),
    "Aurelia": dict(
        sound="Dutch and Flemish",
        gm="Daan Sander Joris Pieter Bram Maarten Wout Thijs Koen Niels Lars Jasper Stijn Floris Hendrik Willem Gerrit Jeroen Dirk Bas Teun",
        gf="Anouk Femke Sanne Lotte Marieke Esther Lieke Fleur Iris Roos Inge Annelies Mirthe Sophie Eline",
        stems="Bak Brink Dek Jans Kuip Meul Nieu Oost Plant Rijn Smit Teun Veen Wolt Zand Bos Hoek Kamer Lamm Maas Pols Wester",
        ends="huis sma man ink stra hout veld kamp",
        plain="Bakker Dijkstra Hendriks Mulder Peeters Visser Willems Zwart",
        pre=[("van", 0.18), ("de", 0.12), ("ter", 0.05)]),
    "Ordan": dict(
        sound="Polish",
        gm="Piotr Tomasz Marcin Krzysztof Lukasz Jakub Mateusz Pawel Michal Grzegorz Bartosz Kamil Wojciech Adam Rafal Dawid Szymon Maciej Jan Zbigniew Radek",
        gf="Agnieszka Katarzyna Magdalena Ewa Joanna Monika Aleksandra Beata Karolina Zofia Halina Dorota Natalia Marta Iwona Weronika",
        stems="Kow Now Wisn Zaj Kam Maz Gor Dab Pol Sob Lew Jab Kub Mal Osi Pas Rad Szym Tom Wal Gron Bial",
        ends="ski czyk wicz ak ek ewski owski",
        plain="Nowak Wojcik Kaminski Adamczyk Dudek Sikora Baran Mroz"),
    "Noctis": dict(
        sound="Finnish and Baltic",
        gm="Matti Jukka Mikko Antti Teemu Ville Eero Juhani Aleksi Lauri Toni Petri Risto Kalle Jari Sakari Otso Veikko Esa Tapio Harri Aarne",
        gf="Aino Helmi Katja Laura Maija Pirkko Sari Tuulia Venla Ilona Kaisa Outi Riikka Satu Elina Anneli",
        stems="Aho Halo Jarv Kark Laak Mak Nieme Ojal Pelto Rant Saar Tuom Vaar Heik Kiv Lehti Salmi Virt Koski Hirv Kall Parv",
        ends="nen la inen lainen",
        plain="Koskela Lindroos Nyberg Ollila Rautio Sirola Turunen Vuorela"),
    "Eldwyn": dict(
        sound="Welsh and Cornish-Welsh",
        gm="Rhys Owain Gethin Dafydd Emrys Cai Idris Bryn Gareth Huw Evan Tomos Morgan Llewelyn Aled Dylan Ieuan Rhodri Iolo Gwilym Arwel Trefor",
        gf="Cerys Megan Bronwen Eirlys Nia Seren Gwen Angharad Carys Rhiannon Ffion Sian Mared Lowri Elin Catrin",
        stems="Bryn Cad Dyf Gar Gwyn Hew Llan Mer Pen Pry Tre Wyn Mor Bev Ev Rhyd Gwal Cyn",
        ends="wen ed ach ydd ogan ant ell ow",
        plain="Pritchard Bowen Probert Gruffydd Prosser Meredith Wynne Cadwallader"),
    "Tavora": dict(
        sound="English",
        gm="Oliver Harry George Jack Thomas Edward William Henry Arthur Charlie Callum Oscar Freddie Ben Sam Joel Rory Toby Miles Hugo Alfie Nathan",
        gf="Emily Charlotte Amelia Holly Grace Imogen Hannah Eleanor Lucy Florence Poppy Georgia Alice Rosie Harriet Isla",
        stems="Ash Brad Cart Dun Fair Grim Hast Kings Lang Marsh North Pem Rush Stan Thorn Wick Whit Bax Hale Elm Fenn Rye Sutt",
        ends="ley ford worth ton wood field well by ham dale",
        plain="Fletcher Hollis Kendrick Lowther Whitlock Aldous Gresham Pickering"),
    "Meridia": dict(
        sound="North American English",
        gm="Ethan Jake Tyler Austin Cole Mason Logan Wyatt Carter Hunter Brady Trevor Dustin Grant Chase Colt Derek Garrett Landon Preston Reid",
        gf="Madison Ashley Brooke Kayla Taylor Savannah Morgan Paige Hailey Jordan Sierra Lindsey Alexis Brianna Megan Tessa",
        stems="Bren Calv Dill Emer Gunn Hayd Kend Lock Mace Nash Ogd Pierc Quill Sloan Tuck Wend Yat Brew Cass Hollo",
        ends="son er ins ey ton wood man den",
        plain="Dunning Halloran Mercer Rutledge Sawyer Whitaker Cutler Langdon"),
    "Skeld": dict(
        sound="Scots and Irish Gaelic",
        gm="Callum Fraser Angus Hamish Ruairi Eoin Cormac Fergus Niall Declan Lachlan Murdo Ronan Seamus Colm Iain Duncan Rory Brodie Cathal Eamon Kenneth",
        gf="Fiona Moira Aileen Isla Niamh Orla Siobhan Eilidh Catriona Morag Ailsa Mairi Roisin Sorcha Tara Una",
        stems="Ban Bru Cam Don Dun Fer Gal Gil Kin Lam Mur Nei Ros Tul Bra Cull Dal Gor",
        ends="ach ie an lay ock ley",
        plain="Gillies Kinnear Rennie Urquhart Wishart Galbraith Lockhart Menzies",
        pre=[("Mac", 0.30)]),
    "Rovinia": dict(
        sound="Romanian",
        gm="Andrei Mihai Radu Cristian Vlad Bogdan Ionut Florin Dragos Sorin Costin Laurentiu Stefan Marius Catalin Tudor Gheorghe Dorin Lucian Emil Octavian Viorel",
        gf="Ioana Elena Andreea Maria Alina Cristina Raluca Simona Mihaela Daniela Corina Oana Teodora Irina Carmen Roxana",
        stems="Pop Ilie Mold Radu Dobr Stan Vlad Mihal Tudor Lung Grig Barb Cost Draga Neag Bucur",
        ends="escu eanu aru oiu ache ei",
        plain="Dumitru Marinescu Constantin Toma Munteanu Rusu Preda Stoica"),
    "Pelagos": dict(
        sound="Greek",
        gm="Nikos Yannis Dimitris Kostas Giorgos Stavros Panos Thanos Christos Manolis Alexandros Petros Vasilis Lefteris Sotiris Andreas Michalis Theo Spyros Aris Odysseas Haris",
        gf="Eleni Maria Katerina Sofia Dimitra Ioanna Anna Eirini Zoe Penelope Georgia Despina Athina Vasiliki Kalliopi Natasa",
        stems="Papad Konst Dim Kar Mav Nikol Paps Sar Theod Vass Zach Lamb Mich Petr Stav Xen Alex Chrys Dem Loul Kal Sark",
        ends="opoulos akis idis atos ellis os",
        plain="Anagnos Galanis Kourtis Lazaridis Manolis Prokopiou Stamatis Tsolakis"),
    "Ilyon": dict(
        sound="Korean",
        gm="Minjun Seojun Jihoon Hyunwoo Dohyun Junho Taehyun Sungmin Jaewon Woojin Seungho Kyungsoo Donghyun Youngjae Hojun Jinwoo Siwoo Minseok Yunho Jisung Chanwoo Eunwoo",
        gf="Seoyeon Jiwoo Haeun Yuna Minseo Soyeon Chaewon Hyejin Jiyeon Dayeon Nari Eunji Sumin Yerin Bora Hana",
        stems="", ends="",
        plain="Kang Baek Han Yoon Seo Moon Shin Hwang Ryu Jeon Nam Gong Bae Heo Noh Min Ahn Cho Song Yang Kwon Lim Jang Hong Bang Chae Yeo"),
}
COUNTRIES = list(C.keys())
assert len(COUNTRIES) == 22

# ---------------------------------------------------------------------------------------------------------------------
# What the cast is made of
# ---------------------------------------------------------------------------------------------------------------------
TEAMS = ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10"]

# Two drivers a team plus two reserves, by nationality. Bellarion's team is the national team (doc 13 section 3.3).
DRIVER_COUNTRIES = {
    "T1": ["Asterra", "Ardenne"], "T2": ["Bellarion", "Aurelia"], "T3": ["Norvale", "Veloria"], "T4": ["Skeld", "Ordan"],
    "T5": ["Tavora", "Meridia"], "T6": ["Caldria", "Saharim"], "T7": ["Eldwyn", "Noctis"], "T8": ["Rovinia", "Veyra"],
    "T9": ["Pelagos", "Ilyon"], "T10": ["Nivara", "Sahari"],
}
RESERVE_COUNTRIES = ["Caldris", "Lysara"]

LADDER = [  # series, drivers, share of women, nationality weights beyond 1
    ("entry", 30, 0.20, {}),
    ("regional", 24, 0.12, {}),
    ("f3", 30, 0.08, {}),
    ("f2", 22, 0.05, {}),
    ("super", 20, 0.05, {"Lysara": 4, "Ilyon": 2, "Tavora": 2, "Bellarion": 2, "Veloria": 2}),
]

ROLES = [  # key, label, group
    ("technical_director", "Technical director", "Leadership"), ("trackside_engineering_director", "Trackside engineering director", "Leadership"),
    ("sporting_director", "Sporting director", "Leadership"), ("chief_strategist", "Chief strategist", "Leadership"),
    ("chief_engineer_trackside", "Chief engineer trackside", "Leadership"), ("commercial_director", "Commercial director", "Leadership"),
    ("communications_director", "Communications director", "Leadership"), ("finance_director", "Finance director", "Leadership"),
    ("chief_of_staff", "Chief of staff", "Leadership"), ("head_of_driver_development", "Head of driver development", "Leadership"),
    ("head_of_aerodynamics", "Head of aerodynamics", "Factory"), ("chief_designer", "Chief designer", "Factory"),
    ("head_of_simulation", "Head of simulation", "Factory"), ("head_of_test_and_development", "Head of test and development", "Factory"),
    ("factory_manager", "Factory manager", "Factory"), ("head_of_pu_integration", "Head of power-unit integration", "Factory"),
    ("race_engineer_a", "Race engineer (car A)", "At the track"), ("race_engineer_b", "Race engineer (car B)", "At the track"),
    ("performance_engineer_a", "Performance engineer (car A)", "At the track"), ("performance_engineer_b", "Performance engineer (car B)", "At the track"),
    ("pu_engineer_a", "Power-unit engineer (car A)", "At the track"), ("pu_engineer_b", "Power-unit engineer (car B)", "At the track"),
    ("number_one_mechanic_a", "Number-one mechanic (car A)", "At the track"), ("number_one_mechanic_b", "Number-one mechanic (car B)", "At the track"),
    ("chief_mechanic", "Chief mechanic", "At the track"), ("pit_crew_chief", "Pit crew chief", "At the track"),
    ("tyre_engineer", "Tyre engineer", "At the track"), ("trackside_aero_engineer", "Trackside aero engineer", "At the track"),
    ("press_officer_a", "Press officer (driver A)", "Media"), ("press_officer_b", "Press officer (driver B)", "Media"),
]
assert len(ROLES) == 30
STAFF_SHARE_F = 0.25

STAFF_POOL_WEIGHT = {"Tavora": 5, "Meridia": 4, "Asterra": 4, "Bellarion": 4, "Eldwyn": 3, "Ardenne": 3, "Caldris": 3,
                     "Aurelia": 2, "Norvale": 2, "Veloria": 2, "Skeld": 2}

STEWARDS = [("chair", 5, 0.2), ("member", 7, 0.3), ("driver", 4, 0.0)]  # panel seat, count, share of women

# Owners: team -> (country is the team's home country with the chance below; share of women is set per person by the generator)
OWNER_HOME_CHANCE = 0.8
OWNER_SAME = {"T8": "T3"}                 # Pallas has the same owner as Halvane
OWNER_IS_PRINCIPAL = {"T4", "T9"}         # owner-managers hold both jobs
OWNER_FAMILY_SURNAME = {"T5": "Penhallow"}  # the founding family
OWNER_WOMEN = {"T7"}                      # draft choice, change in the overrides file
PRINCIPAL_WOMEN = {"T6"}                  # draft choice

TEAM_COUNTRY = {}
TEAM_NAME = {}
TEAM_BRANDS = set()


def load_context():
    teams = json.loads((DRAFTS / "team-identities.json").read_text(encoding="utf-8"))["teams"]
    for t in teams:
        TEAM_COUNTRY[t["id"]] = t["country"]
        TEAM_NAME[t["id"]] = t["name"]
        for w in re.split(r"[^A-Za-z]+", t["name"]):
            if len(w) >= 4:
                TEAM_BRANDS.add(rp.norm(w))
    sp = json.loads((DRAFTS / "sponsors.json").read_text(encoding="utf-8"))["sponsors"]
    for s in sp:
        TEAM_BRANDS.add(rp.norm(s["stem"]))
    brands = json.loads((DRAFTS / "real-brand-blocklist.json").read_text(encoding="utf-8"))["words"]
    for b in brands:
        TEAM_BRANDS.add(rp.norm(b))
    for w in ("veyronis", "monteluce", "azure", "kharif", "altavento", "silverpine", "federation"):
        TEAM_BRANDS.add(w)
    for t in TEAM_COUNTRY:  # the two names a founder family may carry are allowed back for their owner below
        pass


# ---------------------------------------------------------------------------------------------------------------------
# Name making
# ---------------------------------------------------------------------------------------------------------------------
def join(stem: str, end: str) -> str:
    if stem and end and stem[-1].lower() in V and end[0].lower() in V:
        stem = stem[:-1]
    return stem + end


def ok_shape(s: str) -> bool:
    low = s.lower()
    if not 4 <= len(low) <= 13:
        return False
    if re.search(r"[^aeiouy]{4}", low):
        return False
    if re.search(r"(.)\1\1", low):
        return False
    if re.search(r"[aeiouy]{4}", low):
        return False
    return True


def make_surname(rng: random.Random, country: str):
    c = C[country]
    plain = c["plain"].split()
    stems = c["stems"].split()
    ends = c["ends"].split()
    if stems and rng.random() >= 0.22:
        s = join(rng.choice(stems), rng.choice(ends))
    else:
        s = rng.choice(plain)
    s = s[0].upper() + s[1:]
    pre = ""
    for p, chance in c.get("pre", []):
        if rng.random() < chance:
            pre = p
            break
    if pre == "Mac":
        s = "Mac" + s
        return s, s
    if pre:
        return pre + " " + s, s
    return s, s


class Cast:
    def __init__(self):
        self.rng = random.Random(SEED)
        self.people = []
        self.used_family = set()
        self.used_tla = set()
        self.blocked_surnames = rp.all_surnames()
        self.real_tlas = set(rp.real_tlas())
        self.rejects = {"real person": 0, "brand or team": 0, "used": 0, "shape": 0}
        self.family_allow = set()

    def family(self, country: str, force: str = ""):
        for _ in range(500):
            if force:
                full, coreform = force, force
            else:
                full, coreform = make_surname(self.rng, country)
            key = rp.core(full)
            if not ok_shape(coreform):
                self.rejects["shape"] += 1
                continue
            if key in self.used_family:
                self.rejects["used"] += 1
                continue
            if key not in self.family_allow:
                if rp.blocked(full, self.blocked_surnames):
                    self.rejects["real person"] += 1
                    continue
                if key in TEAM_BRANDS or any(len(b) >= 5 and rp.edit1(key, b) and len(key) >= 5 for b in TEAM_BRANDS):
                    self.rejects["brand or team"] += 1
                    continue
            self.used_family.add(key)
            return full
        raise RuntimeError("no free surname for " + country)

    def given(self, country: str, sex: str) -> str:
        c = C[country]
        return self.rng.choice((c["gf"] if sex == "f" else c["gm"]).split())

    def tla(self, family: str) -> str:
        base = rp.core(family).upper()
        if family.startswith("Mac"):
            base = rp.norm(family[3:]).upper()
        cands = [base[:3], base[:2] + base[4:5], base[:2] + base[3:4], base[:2] + base[-1], base[0] + base[2] + base[3],
                 base[0] + base[-2] + base[-1], base[0] + base[2] + base[-1]]
        for i in range(len(base)):
            for j in range(i + 1, len(base)):
                cands.append(base[0] + base[i] + base[j])
        for t in cands:
            if len(t) == 3 and t not in self.used_tla and t not in self.real_tlas:
                self.used_tla.add(t)
                return t
        raise RuntimeError("no code for " + family)

    def add(self, pid: str, group: str, country: str, sex: str, **extra):
        fam = self.family(country, extra.pop("force_family", ""))
        p = dict(id=pid, group=group, given=self.given(country, sex), family=fam, sex=sex, country=country)
        if group in ("f1", "ladder"):
            p["tla"] = self.tla(fam)
        p.update(extra)
        self.people.append(p)
        return p

    def sex(self, share_f: float) -> str:
        return "f" if self.rng.random() < share_f else "m"

    def pick_country(self, weights: dict, exclude=()):
        pool = [(c, weights.get(c, 1)) for c in COUNTRIES if c not in exclude]
        total = sum(w for _, w in pool)
        r = self.rng.random() * total
        for c, w in pool:
            r -= w
            if r <= 0:
                return c
        return pool[-1][0]


def build() -> dict:
    load_context()
    cast = Cast()
    rng = cast.rng

    # Formula One: 20 seats and 2 reserves, all men in this draft (see the shares note in the file).
    for t in TEAMS:
        for seat, country in zip("AB", DRIVER_COUNTRIES[t]):
            cast.add(f"d-{t.lower()}-{seat.lower()}", "f1", country, "m", team=t, seat=seat, role="Race driver")
    for i, country in enumerate(RESERVE_COUNTRIES, 1):
        cast.add(f"d-res-{i}", "f1", country, "m", team=None, seat="reserve", role="Reserve driver")

    # The junior ladder.
    for series, n, share_f, boost in LADDER:
        for i in range(1, n + 1):
            country = cast.pick_country(boost)
            cast.add(f"j-{series}-{i:02d}", "ladder", country, cast.sex(share_f), series=series, slot=i, role="Junior driver")

    # Team staff: 30 named roles for each set team.
    driver_country = {p["id"]: p["country"] for p in cast.people if p["group"] == "f1"}
    for t in TEAMS:
        home = TEAM_COUNTRY[t]
        for key, label, grp in ROLES:
            if key.startswith("press_officer"):
                seat = key[-1]
                dc = driver_country[f"d-{t.lower()}-{seat}"]
                country = dc if rng.random() < 0.6 else (home if rng.random() < 0.7 else cast.pick_country(STAFF_POOL_WEIGHT))
            else:
                country = home if rng.random() < 0.55 else cast.pick_country(STAFF_POOL_WEIGHT, exclude=(home,))
            cast.add(f"s-{t.lower()}-{key}", "staff", country, cast.sex(STAFF_SHARE_F), team=t, role=label, roleKey=key, department=grp)

    # Federation stewards: 16 people from 16 different countries.
    steward_countries = rng.sample(COUNTRIES, 16)
    k = 0
    for seat, n, share_f in STEWARDS:
        for i in range(1, n + 1):
            cast.add(f"st-{seat}-{i}", "steward", steward_countries[k], cast.sex(share_f), role={"chair": "Chief steward (chair)", "member": "Steward (member)", "driver": "Driver steward"}[seat], panelSeat=seat)
            k += 1

    # Owners (nine people for ten teams) and team principals (eight, because two owner-managers hold both jobs).
    owner_id = {}
    for t in TEAMS:
        if t in OWNER_SAME:
            owner_id[t] = owner_id[OWNER_SAME[t]]
            continue
        home = TEAM_COUNTRY[t]
        country = home if rng.random() < OWNER_HOME_CHANCE else cast.pick_country(STAFF_POOL_WEIGHT, exclude=(home,))
        sex = "f" if t in OWNER_WOMEN else "m"
        extra = {}
        if t in OWNER_FAMILY_SURNAME:
            cast.family_allow.add(rp.core(OWNER_FAMILY_SURNAME[t]))
            extra["force_family"] = OWNER_FAMILY_SURNAME[t]
            country = home
        role = "Owner" + (" and team principal" if t in OWNER_IS_PRINCIPAL else "")
        p = cast.add(f"o-{t.lower()}", "owner", country, sex, team=t, role=role, **extra)
        owner_id[t] = p["id"]
    for t in TEAMS:
        if t in OWNER_IS_PRINCIPAL:
            continue
        home = TEAM_COUNTRY[t]
        country = home if rng.random() < 0.6 else cast.pick_country(STAFF_POOL_WEIGHT, exclude=(home,))
        cast.add(f"p-{t.lower()}", "principal", country, "f" if t in PRINCIPAL_WOMEN else "m", team=t, role="Team principal (AI)")

    # Link owners that share a person and the two owner-managers who are also principals.
    out = {
        "schema": "cast-names/1",
        "seed": SEED,
        "note": "Names, nationality and sex of the fixed starting cast, draft v1 (doc 13 section 3.5). Nothing else is decided here: no ages, skills, faces, contracts or "
                "junior team names. Names are ASCII; accents can be added in the overrides file. Real-person clearance is a filter plus a manual pass before release.",
        "shares": {
            "womenInF1": 0, "womenByLadderSeries": {s: sf for s, _, sf, _ in LADDER}, "womenInStaff": STAFF_SHARE_F,
            "womenAmongStewards": {s: sf for s, _, sf in STEWARDS}, "womenOwners": sorted(OWNER_WOMEN), "womenPrincipals": sorted(PRINCIPAL_WOMEN),
        },
        "teamOwner": owner_id,
        "teamPrincipal": {t: (owner_id[t] if t in OWNER_IS_PRINCIPAL else f"p-{t.lower()}") for t in TEAMS},
        "countryPatterns": {c: C[c]["sound"] for c in COUNTRIES},
        "rejections": cast.rejects,
        "counts": {},
        "people": cast.people,
    }
    counts = {}
    for p in cast.people:
        counts[p["group"]] = counts.get(p["group"], 0) + 1
    out["counts"] = {**counts, "total": len(cast.people)}
    return out


if __name__ == "__main__":
    data = build()
    path = DRAFTS / "cast-names.json"
    path.write_text(json.dumps(data, indent=1, ensure_ascii=True) + "\n", encoding="utf-8")
    rp.dump(DRAFTS / "real-person-blocklist.json")
    print(data["counts"], data["rejections"])
