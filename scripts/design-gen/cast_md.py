"""Writes a readable review list of the cast (a markdown file) from data/world/drafts/cast-names.json.
Run: python3 scripts/design-gen/cast_md.py [output.md]   (default: data/world/drafts/cast-names.md)"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
d = json.loads((ROOT / "data" / "world" / "drafts" / "cast-names.json").read_text(encoding="utf-8"))
teams = {t["id"]: t for t in json.loads((ROOT / "data" / "world" / "drafts" / "team-identities.json").read_text(encoding="utf-8"))["teams"]}
P = d["people"]
SEX = {"m": "M", "f": "F"}


def nm(p):
    return f"{p['given']} {p['family']}"


L = []
L.append("# Cast names, draft v1 (6 Dec 2026)\n")
L.append("Invented people for the fixed starting cast (doc 13 section 3.5). Name, country and sex only: no ages, skills, faces or contracts yet. "
         "Every family name is unique in the world. Names were screened against a list of real motorsport and public-figure surnames written from "
         "general knowledge: that is a filter, not legal clearance. Source: `data/world/drafts/cast-names.json`, made by `scripts/design-gen/cast_names.py`.\n")
c = d["counts"]
L.append(f"**{c['total']} people:** {c['f1']} Formula One drivers, {c['ladder']} ladder drivers, {c['staff']} staff, {c['steward']} stewards, {c['owner']} owners, {c['principal']} AI team principals.\n")

L.append("## Formula One drivers\n")
L.append("| Team | Seat | Driver | Code | Country | Sex |\n|---|---|---|---|---|---|")
for p in P:
    if p["group"] == "f1":
        tn = teams[p["team"]]["name"] if p["team"] else "Reserve"
        L.append(f"| {tn} | {p['seat']} | {nm(p)} | {p['tla']} | {p['country']} | {SEX[p['sex']]} |")
L.append("")

L.append("## Owners and team principals\n")
L.append("| Team | Owner | Country | Team principal | Country |\n|---|---|---|---|---|")
byid = {p["id"]: p for p in P}
for t in teams:
    if teams[t]["kind"] != "set":
        continue
    o = byid[d["teamOwner"][t]]
    pr = byid[d["teamPrincipal"][t]]
    same = " (also principal)" if pr["id"] == o["id"] else ""
    L.append(f"| {teams[t]['name']} | {nm(o)} | {o['country']} | {nm(pr)}{same if same else ''} | {pr['country']} |")
L.append("")

L.append("## Federation stewards\n")
L.append("| Seat | Steward | Country | Sex |\n|---|---|---|---|")
for p in P:
    if p["group"] == "steward":
        L.append(f"| {p['role']} | {nm(p)} | {p['country']} | {SEX[p['sex']]} |")
L.append("")

L.append("## Junior ladder\n")
for series, label in [("entry", "Entry formula"), ("regional", "Regional formula"), ("f3", "Formula Three"), ("f2", "Formula Two"), ("super", "Super series")]:
    rows = [p for p in P if p["group"] == "ladder" and p["series"] == series]
    L.append(f"### {label} ({len(rows)})\n")
    L.append("| # | Driver | Code | Country | Sex |\n|---|---|---|---|---|")
    for p in rows:
        L.append(f"| {p['slot']} | {nm(p)} | {p['tla']} | {p['country']} | {SEX[p['sex']]} |")
    L.append("")

L.append("## Team staff (30 roles per set team)\n")
for t in teams:
    if teams[t]["kind"] != "set":
        continue
    L.append(f"### {teams[t]['name']} ({teams[t]['country']})\n")
    L.append("| Department | Role | Name | Country | Sex |\n|---|---|---|---|---|")
    for p in P:
        if p["group"] == "staff" and p["team"] == t:
            L.append(f"| {p['department']} | {p['role']} | {nm(p)} | {p['country']} | {SEX[p['sex']]} |")
    L.append("")

out = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "data" / "world" / "drafts" / "cast-names.md"
out.write_text("\n".join(L), encoding="utf-8")
print(out, len("\n".join(L)))
