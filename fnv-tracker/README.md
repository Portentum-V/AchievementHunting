# Fallout: New Vegas tracker

The tracker serves four pages for this game: Achievements, Playthrough, Build
and Items. With the tracker running, they open under `/fnv-tracker/`, and
each page links to the others.

## Achievements

`index.html` lists all 75 achievements with tips, missable deadlines and
checklists. The tracker generates it from `guide.js`.

## Playthrough

`playthrough/` holds the routes from the `plans` field in `guide.js`. The
tracker installs the page from the library's template, so git ignores the
folder. The page has three tabs:

- **One save, four branches:** one Hardcore run. Finish everything outside
  the faction endings, make the hub save, then reload it once per ending.
- **Hardcore speed run, then full run:** a short Hardcore run for the
  Hardcore achievement, then a normal run for the rest.
- **Max build (all achievements):** the one-save route with the build steps
  from the Build page added at the right stages.

The hub save block lists what to finish before you save, and what not to do
before it. Each forbidden action names the achievements it would lock.

## Build

`planner/` holds four tabs. Click any section heading to collapse it; the
page remembers which sections are closed.

**Planner** simulates a character level by level, from creation to the level
cap. Pick the SPECIAL, traits and tags, a perk for every second level, the
level you buy each implant, and your skill book pace. The planner then shows:

- a ladder per SPECIAL stat, values 1 to 10: what creation gives you, what
  you gain later and at which level, and every perk and check that needs each
  value. Values you never reach show what they lock out;
- each skill's value at every level, in a table and in one small chart per
  skill;
- total skill points by level, with the level where all 13 reach 100;
- every perk taken before its requirements are met, and every implant past
  the Endurance limit.

Keep several builds and chart up to three at once. The presets start from the
Recommended plan, with or without Comprehension and Educated. A new browser
starts with Recommended and "Max SPECIAL (10 Intense Training)" side by side.
The comparison counts dialogue checks twice: from permanent SPECIAL and skills
alone, then with boosts. Boosts are your gear and the strongest chem for
SPECIAL checks, and a skill magazine for skill checks. With foresight
on, the planner spends no skill point that a later book or SPECIAL raise would
push past 100.

The Recommended plan takes no Intense Training. It starts at S5 P5 E7 C3 I9
A4 L7 with Small Frame and Wild Wasteland, and tags Guns, Speech and Science.
The seven implants and the Lonesome Road point (into Agility) end it at S6 P6
E8 C4 I10 A7 L8. That meets every perk it takes, and every skill reaches 100
at level 38. The freed slots go to Hardcore, damage and dialogue-check perks.

Chems cover the Strength 9, Perception 8 and Charisma 7 checks, with
Reinforced Spine from Old World Blues for Strength. The Max SPECIAL preset
keeps the old plan: 10 ranks by level 34 for S9 P8 E8 C7 I10 A8 L9.

The implant limit is your base Endurance. Dr. Usanagi's dialogue compares the
implants installed with `GetBaseActorValue Endurance`. The Endurance implant
is an ability, which raises permanent Endurance but not base, so it adds no
slot. Intense Training into Endurance and the Lonesome Road point do add one.

The Intense Training calculator sits above the SPECIAL ladder. Pick a goal:
every perk requirement, or every perk and dialogue check from permanent
SPECIAL. It shows how many ranks the build needs, and the creation that needs
the fewest. "Apply to this build" sets that creation and keeps only the ranks
it needs.

"Your perks" shows each perk slot with the perk's art and in-game description.

**Perks** shows every perk as a card: art, in-game description, effect,
ranks and requirements. Each card names the first level the active build
meets every requirement, or says the build never does. Filter by kind,
search, and sort by level, name or ready level.

**Traits** shows the 16 traits as cards: art, in-game description, effect,
the stat changes the planner applies, and the DLC. The active build's traits
stand out. You pick two at most on the creation screen, and the Old World
Blues Sink Auto-Doc can change them once.

**Reference** lists the SPECIAL targets, the highest checks, the skill books
and the mods. "Mechanics notes" lists what else moves requirements, checks
and skill growth. Each note names the record or code behind it. Enter your character's numbers,
and every requirement turns green or red.

The data sits in `planner/build-data.js` and the planner in
`planner/planner.js`. The numbers come from the Fallout Wiki. A fact-check
confirmed 43 of 45 sampled claims against the Independent Fallout Wiki, and
we fixed the two wrong ones. The trait effects come from the Independent
Fallout Wiki's trait table. A parser then read `FalloutNV.esm` and the DLC
masters, and confirmed the perks, traits, books and implants against their
records. The header of `build-data.js` lists what it changed.

The skill point formula comes from the game's code, read from a copy of
`FalloutNV.exe` 1.4.0.525 with the Steam DRM wrapper removed. Each level-up
gives floor(10 + min(Intelligence, 10) / 2) points, plus 1 on even levels
when Intelligence is odd, then +2 with Educated. Intelligence here includes
implants. The game never reads the `iLevelUpSkillPointsBase` setting. Both
wikis get part of this wrong: the GECK wiki caps Intelligence at 9 and gives
the extra point to even Intelligence.

The same code settles what counts toward a requirement. Perk requirements
read permanent SPECIAL: creation, Intense Training, implants, Small Frame and
the Lonesome Road point. Worn items and chems never count. Dialogue checks
read your current SPECIAL, so chems, alcohol and worn items do count. So do
Hardcore needs, radiation and crippled limbs, which lower it. The
game has no Luck check on Caesar's tumor; that surgery checks Medicine and
Speech.

Perk art and descriptions come from `planner/build_perks.py`, which reads
the installed game. Run it once after a fresh clone:

```
py -I fnv-tracker/planner/build_perks.py
```

It writes `planner/perks-data.js` (committed) and `planner/icons/`, which
git ignores, as with SULFUR's art.

## Items

`items/` lists every weapon, piece of apparel, aid item, ammo, book, key and
misc item: stats, effects and where to find it. "Where" names the room or the
nearest map marker, the NPCs who carry it, the vendors who sell it, the
containers that hold it, and whether it drops as random loot. Filter by type,
kind, DLC and effect, search, and sort by any column. Items with no known
source, mostly cut content and keys, stay hidden unless you ask for them.

Each item row has an "Add" button, and weapons and apparel have "Equip".
The Backpack panel lists what you carry, with a quantity, weight and value
per line, and the totals.

Your carry capacity is 150 + 10 x Strength. Strong Back and Burden to Bear add 50 each, and Hoarder adds 25. The panel
shows the total weight against that capacity. Pack Rat halves the weight of items that weigh 2 or
less. Ammo weighs nothing outside Hardcore, because the game files store its
Hardcore weight. Equipped items and worn Strength count, as in the game.

The Equipped panel holds a weapon, a second weapon and apparel by body slot.
A piece that shares a slot with a worn piece replaces it. The panel sums DT,
DR and the worn effects, and lists conditional effects apart. "Import gear
from the active build" copies the gear you ticked on the Build page, and
never changes the build. "Fits empty slots" lists only apparel whose every
body slot is free, and its slot menu narrows that to one empty slot.

The Build page's "Gear for SPECIAL" section lists every worn item that
raises each stat, plus the strongest chems. Tick what you will wear, and the
SPECIAL ladder counts that loadout and a chem for dialogue checks. Perk
requirements still ignore gear, as the game does.

`items/build_items.py` builds the data from the installed game:

```
py -I fnv-tracker/items/build_items.py
```

It writes `items/items-data.js` (committed) and `items/icons/`, which git
ignores.
