# Open questions

- **Game name.** "Team Principal" is a working title.
- **Licence.** Proprietary, source-available, or open core? Decide before the first public release.
- **Series structure.** One top series only, or a feeder ladder later?
- **Physics fidelity ceiling.** Point-mass lap-time sim (planned) versus adding transient effects (weight transfer, tyre thermal model) later.
- **Race pace of AI cars.** Pure physics versus physics plus a fudge factor for competitive balance.
- **Art style.** Mockups to come from the owner. Placeholder style until then. The 2D race view is a Motorsport Manager-style top-down view (decided 1 Dec 2026). A reference screenshot arrived on 2 Dec 2026 (notes in `03-architecture.md`). It shows a 3D aerial camera with scenery, not a flat map. Still open: is that the look the owner wants for the 2D view, or a flat top-down map? Default: flat top-down in slice 2, and an Aerial camera preset in slice 7.
- **Regulations.** Partly answered: two eras, 2014-2019 inspired first, 2022-2025 ground-effect inspired second (`01-vision-and-decisions.md`). Still open:
  - Does the player pick a starting era, or does every career start in era 1 and meet era 2 as a rule change? How many fictional seasons before the change, and is the date fixed or does the world vote on it?
  - Do we add the 2026-style formula (active aero, bigger electric share) as era 3? Its facts rest on one magazine feature so far.
  - Era 1 inside itself: the 2017 rule step changed the cars noticeably [K], so one parameter set may not cover 2014-2019. One baseline car (the dissertation's 2017 car) plus a "slower 2014-16" variant, or two sub-eras?
  - Finance rules differ by era (a cost cap exists only in the later era [K]). Do we model the era-1 money game without a cap?
- **Data licence for calibration.** FastF1 is MIT, but the timing data behind it comes from F1's live timing, which is unofficial. Whether constants fitted from it can ship in a commercial game is unverified. The Jolpica terms page could not be read in this session. Needs a proper check (and probably legal advice) before release. We never ship raw data.
- **Management design** (full list in `08-management-design.md` section 14). Decided 1 Dec 2026: structured-choice meetings (optional free-text layer parked) and a board that can sack you. Still open: power-unit supply in era 1 (works, customer or a simplified supplier); how realistic gardening leave should be; whether media and public image get their own system; how much of staff's personal life matters; whether a chief of staff can triage your inbox.
- **Competition.** Motorsport Manager 2 (announced 25 June 2026, Steam, 2027, unlicensed, mod support) targets the same management space. Re-read its gameplay material when it is out and decide what is our edge beyond the physics link.
- **Modding.** How open should the database be (teams, drivers, tracks)?
- **Monetisation.** Premium price, DLC, or something else.
- **Repository visibility.** Private until release, or public from the start?
