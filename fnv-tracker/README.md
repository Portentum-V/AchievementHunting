# Fallout: New Vegas tracker

The tracker serves five pages for this game: Achievements, Playthrough, Build,
Items and Map. With the tracker running, they open under `/fnv-tracker/`, and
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
- **Max build (all achievements):** the one-save route with the creation,
  implants and Lonesome Road point of the Build page's "Skilled, Charisma 1"
  preset added at the right stages. No achievement needs a perk. Steps
  marked "Recommended perk" name the four that help one: Black Widow or
  Lady Killer, Strong Back, Explorer and Terrifying Presence.

The hub save block lists what to finish before you save, and what not to do
before it. Each forbidden action names the achievements it would lock.

The Road to Vegas stage runs as one loop. It goes south along the border
from Primm to Camp Searchlight, then up Highway 95 to Novac and east to
Hoover Dam. From there it turns north to Vegas and ends west at Jacobstown.
Each book sits in the step for its town.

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
Recommended plan, with or without Comprehension and Educated.
"Skilled, Charisma 1 (tier-list perks)" starts at S6 P6 E8 C1 I6 A6 L7
with Skilled and Wild Wasteland, and takes no Comprehension or Educated.
Its perks follow a perk tier list on r/fnv, except where an achievement
needs another pick. It misses Animal Friend and Ferocious Loyalty, passes
every check with chems and gear, and reaches 100 in every skill at level
50. The Max build playthrough follows it. A new browser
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

The "Skilled stacking glitch" toggle models an Old World Blues exploit.
Skilled's script adds +5 to every skill and never takes the bonus back, so
every pick of Skilled adds 5 more. Pick it at creation, then again when Doc
Mitchell lets you rebuild your character. Pick it on each psych eval at the
Sink's Auto-Doc in the Big MT, and pick your real traits last.

The default adds +15: creation, the rebuild, and one Sink eval at level 20.
The Recommended plan then reaches 100 in every skill at level 30 instead of
38. The Fallout Wiki says version 1 of YUP fixes the bug. YUP is on the bug
fix list of the Viva New Vegas guide, so with the guide's mods, expect no
stacking.

The implant limit is your base Endurance. Dr. Usanagi's dialogue compares the
implants installed with `GetBaseActorValue Endurance`. The Endurance implant
is an ability, which raises permanent Endurance but not base, so it adds no
slot. Intense Training into Endurance and the Lonesome Road point do add one.

The Implants section, above "Your perks", has a card for each implant with
its art and description. For each implant the clinic in New Vegas sells, tick
Buy and set the level you buy it. Sub-Dermal Armor and Monocyte Breeder raise no
SPECIAL, but they take slots, so the planner counts them against the limit.
The four Old World Blues implants take no slot and appear for reference.

The Intense Training calculator sits above the SPECIAL ladder. Pick one of
four goals:

- only the perks this build takes;
- those perks, plus dialogue checks passed with your ticked gear and the
  strongest chem;
- every perk requirement, plus checks passed the same way;
- every perk and dialogue check from permanent SPECIAL alone.

The calculator shows how many ranks the build needs, and the creation that
needs the fewest. "Apply to this build" sets that creation and keeps only the ranks
it needs.

"Your perks" shows each perk slot with the perk's art and in-game
description. Click a slot to pick its perk. The picker lists the perks you
can take at that level, with art, description, effect and requirements. A
toggle adds the rest, each with what it lacks and the first level the build
meets it. "Level by level" comes last, as a read-only table of every
level-up.

**Perks** shows every perk as a card: art, in-game description, effect,
ranks and requirements. Each card names the first level the active build
meets every requirement, or says the build never does. Filter by kind, by
level (perks you can take up to that level), and by the SPECIAL stat or
skill a perk requires, or by no requirement. The implant filter lists the
implants this build buys, or the ones it skips. Search, and sort by level, name
or ready level.

**Traits** shows the 16 traits as cards: art, in-game description, effect,
the stat changes the planner applies, and the DLC. The active build's traits
stand out. You pick two at most on the creation screen, and the Old World
Blues Sink Auto-Doc can change them, as often as you like.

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
The page leaves out any slot that only one item uses, since that slot can
never clash: Left Hand, Right Hand, Mouth and Nose Ring.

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

## Map

`map/` draws the playthrough plans on the game's own world map. Each plan
step names its places in an `at` list in `guide.js`. The page numbers those
steps in plan order and puts one pin on each place. A line joins the pins of
each stage.

The page opens on the next stage with work left. Click a stage heading to
show one stage, a pin to find its steps, or a place button to find its pin.
The square button shows the whole route. Ticks share the Playthrough page's
store, so a step ticked on one page shows ticked on the other.

The pins come from the game's map markers. Freeside, the Strip and Vault 3
lie in their own worldspaces, so the page averages nearby markers for them
and marks them approximate. The projection onto the map image is a hand
fit: towns on a road land on that road to within about one cell.

`map/build_map.py` reads the installed game:

```
py -I fnv-tracker/map/build_map.py
```

It writes `map/map-data.js` (committed) and `map/worldmap.jpg`, which git
ignores, as with the icons.
