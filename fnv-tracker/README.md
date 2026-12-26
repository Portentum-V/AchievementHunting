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
  skill. Under each chart, the skill's books list where each copy lies, by
  base game, DLC and the Long 15 and Dry Wells mods. The mod copies are extra:
  the reading pace does not count them. For the active build, each chart
  splits the skill into points, filled, and books, hatched. A dashed line
  marks 100 less the books' value: spend points up to it, and the books
  carry the skill to 100. Barter's 7 books at +3 each put the line at 79;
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

Under Old World Blues, pick the build's spine perk. The DLC gives Spineless
(+1 Strength), and the Sink Auto-Doc swaps it for Reinforced Spine (+2). A
build without the setting gets Spineless; the presets take Reinforced Spine.
The spine's Strength counts for dialogue checks, as worn gear does.

It never counts for perk requirements. Each spine ability applies only while
you have its perk, and an ability with a condition raises your current
SPECIAL alone. Perk requirements read permanent SPECIAL. Small Frame's
ability has no condition, so it counts for perks.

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
can take at that level, with art, description, effect and requirements.

A perk you already took at a later level stays in the list. When all its
ranks sit in other slots, its card says "moves here from level 24". Picking
it moves the latest later rank here, and this slot's old pick goes to level
24. A perk you took at an earlier level shows under "Swap with another
slot": picking it trades the two slots' picks. An Intense Training stat or
a Tag! skill moves with its pick.

To swap two slots without the picker, drag one perk card onto another. A
card dropped on a free slot moves there and leaves its own slot free.

Each perk has a category, chosen by hand from its effect: Damage (red),
Survival (green), Utility (orange), Growth (blue: XP, skill points, SPECIAL,
books) or Social (purple: dialogue perks). Cards show it as a colored left
edge and a labelled chip. The picker's category buttons narrow the list; with
none pressed, it shows every category.

A perk is new at a slot when its level requirement first falls due there,
after the previous slot. Only the level counts, not SPECIAL or skills. Each
slot card counts its new perks, and the picker marks them with a blue tint
and a "New at level" badge.

A perk comes every even level, as in the vanilla game. "Perk every level",
beside the level cap, gives a slot at every level from 2. It matches a mod
that sets the iLevelsPerPerk game setting to 1. The simulation, the picker
and the problems list follow the switch. Turning it off drops the picks on
odd levels.

Below them, "Open if you move skill points" lists perks that lack only
skill points. A perk appears there when another split of the points
earned by that level meets it, and every other pick still meets its own.
Each card shows the points it needs, such as "Repair 29 to 45 (+16)". Pick
one, and the planner spends those points first, ahead of the priority
order.

A toggle adds the rest. Each shows what it lacks and the first level the
build meets it. It also shows the first level that moving skill points
would open it.

"Hide" on a card removes that perk from the picker for every build. The
"Hidden perks" list at the bottom brings one back, or all of them. A
slot's current pick always shows. The browser keeps the list with your
builds. "Level by level" comes last, as a read-only table of every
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

### Your game, live

The planner's "Your game" section follows your character against the active
build. To read your newest save once and print it, run:

```
py -I fnv-tracker/live/fnv_live.py --mo2 D:/Games/MO2
```

To follow each new save while you play, add `--watch` and leave it running.
The printout lists each skill's total, book points and level-up points, the
Star bottle caps and your quest counts. `--help` lists every option.

To print your perks by source too, add `--perks`. A level perk shows the
level of the first save that has it. Traits, implants, challenge, companion
and mod perks show as such.

To print challenge progress too, add `--challenges`. The list shows each open challenge that
grants a perk or counts damage, closest to done first, with the count left.
Locked challenges follow, each with the challenge that unlocks it. The save
keeps a count and a flags field per challenge: 0x01 unlocked, 0x02 done, and
0x04 done at least once for a repeating challenge.

It reads the newest save in the MO2 profile and writes `live/live-data.js`,
which the page reloads every few seconds. Git ignores that file. The save
gives level, XP, SPECIAL at creation, implants, tag skills, perks and
traits, and the placed skill books you took. It also stores level-up points
and book points apart, so the watcher computes each skill's total from the
save alone.

The numbers change only when you save. The page's skill table shows:

- Now: the total. Magazines, chems and gear show in brackets.
- Plan: the active build's value at your level.
- Points: the total minus what the books gave.
- Stop at: 100 less the book points you have and the books you have not
  read yet. Spend points up to it.
- Room: the points you can still spend before the books take over.

Under the table are your perk slots against the build's picks, the next
perk slot, and whether you meet the next pick's requirements.

"Project ahead" plans your coming level-ups from the save. Each level has a
row for the points you spend, a row for the books you read before it, and
the skill values after. The points line shows what the level gives
and what remains. Each perk level has a perk menu, preset to the build's
pick, which checks the perk against the values after that level's points.
It also lists the perks you first qualify for there. The browser keeps the
projection, and a row drops off once your save reaches its level.

Below it, type a place to see its locks and terminals. Each tier needs
Lockpick or Science: Easy 25, Average 50, Hard 75, Very Hard 100. A tier you
can open now shows green. Otherwise the chip says whether a magazine opens
it now, and the first projected level that does. The tiers come from the
map data, which loads the first time you search.

## Items

`items/` lists every weapon, piece of apparel, aid item, ammo, book, key and
misc item: stats, effects and where to find it. "Where" names the room or the
nearest map marker, the NPCs who carry it, the vendors who sell it, the
containers that hold it, and whether it drops as random loot. Filter by type,
kind, DLC and effect, search, and sort by any column. Items with no known
source, mostly cut content and keys, stay hidden unless you ask for them.

Under the column headings, the Ammo column for weapons and the Slots column
for apparel each get a filter. It lists only the values the other filters
leave, so Guns with 9mm Round shows the four 9mm guns. Each item name links
to the Fallout Wiki through the wiki's search, as the Map page does.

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

The top bar counts skill books found and Star bottle caps against the 50
the Star Cap quest asks for. Both counts cover every map, DLC included, and
leave out hidden mods. A book or cap your newest save shows as taken counts
as found; `live/fnv_live.py` writes those into `live-data.js`.

Edit order moves steps with the arrow buttons or by dragging, within a stage
or into the next one. Two buttons after the arrows skip ahead. One
sends a step to the start of the next stage; the other sends it to the end
of the route.

A stage that `guide.js` marks `fixed: true` keeps its
order: Goodsprings, the last step before the hub save, and the speed run.
Saves and branches never move. A moved step keeps its tick, because the
tick key names the stage the step came from. Only this page keeps the
edited order; the Playthrough page shows the plan's own order. Reset order
restores it.

Draw route does the same on the map. Click the pin to start from, then
each next stop in turn. Each click moves that pin's open steps, the ones
still ahead in the route, to right after the last stop. After a stop in a
locked stage, they open the next movable stage. Undo steps back one click.

Export downloads the plan's order with its ticks as a JSON file, and Import
loads one back. Use them to move an order between browsers or into
`guide.js`.

The saved order names each stage, so a new stage in `guide.js` does not
shift it. Orders saved before that used stage positions; `addedLater: true`
marks a stage they skip.

Show next N draws only the next N open steps, plus the last done one
before them, where you stand. 0 draws every step. Stage shows one stage's
line, pins and steps, and hides the rest; the page keeps that choice per
plan. A step that names skill
books stops at each book rather than at a map marker. The pin is blue, and
a click marks the book found and ticks the step.

The Free map tab drops the route, and its menu opens each DLC worldspace on
its own map. Layers add markers from the game files:

- Collectibles: locations, skill books and the Old World Blues recipes for
  them, skill magazines, unique weapons and armor, and Sink upgrade holotapes.
- Achievements: snow globes, star bottle caps, companions, Caravan players,
  casinos, quest givers and DLC entrances.
- DLC achievements: Sink personality holotapes, warheads, eyebot circuit
  boards and commissary terminals.
- Counter achievements: dialogue checks per NPC, and locks and locked
  terminals per place with their levels. Pickpocket targets are NPCs who
  carry a key or a unique weapon or armor.
- Services: workbenches, reloading benches and campfires, merchants with what
  they sell and whether they repair, free beds, water, safe storage, and
  Wild Wasteland encounters.

With Skill books on, a menu under it in the Layers menu shows one skill's
books, with how many you found of each.

A marker's card links its name and its location to the Fallout Wiki. The
link uses the wiki's search, which opens the page whose title matches in
any case. A marker that names a kind, such as Locks, links only its
location. Mod additions get no link.

Some workbenches and campfires start switched off, and a quest or script
turns them on. The Living Desert's campfire near Goodsprings is one: it
waits on a marker the mod starts disabled. `build_map.py` follows each
station's enable parent and lists these in `switches` in `map-data.js`.
`live/fnv_live.py` reads from your save which of them are on. The map then
shows only those. Without a save, the map shows all of them, each with a
note.

A dialogue check is a line that tests one of your skills, SPECIAL stats or
perks, and names its speaker. The map counts such lines per speaker, from the
dialogue conditions in the game files. A free bed is a bed with no owner. The
Wild Wasteland layer covers only what hangs off the trait's enable marker.
A script that checks the trait leaves no mark the builder can read.
`map/playthrough_layers.py` builds these layers.

A container keeps what you leave in it unless its base respawns, and few do.
Safe storage lists the places meant for your things. Those places are player homes,
faction safehouses, your lockers, cells a mod gives you, and containers you
own. Each card counts the safe containers there.

Each location shows the symbol of its map marker type. A card names the
achievements a marker counts toward and ticks the ones Steam shows unlocked.
Click a marker, or its row in the list, to mark it found. The list counts
what you found, and a search box filters both the list and the map. On the
Free map tab, the box in each list heading shows or hides that layer, as the
Layers menu does. The foot of the list holds the found filter and the mod
switches.

An item inside a building sits at the building's outside door. A unique item
that an NPC carries sits where the NPC stands. Markers that share a spot fan
out in a small ring around it, with a line back to the spot, so none hides
another.

Zoom in on the Mojave and its buildings appear. Each one shows its outline.
Every door that leads inside gets a marker named after the interior, such as
"Goodsprings Home" or "Prospector Saloon". An item's line ends at the door of
the building that holds it. Each outline is the bounding box (OBND) of a
placed object near a door into a building, turned as the game places it.

The DLC relief maps draw their outlines into the image. The Layers menu and
the foot of the list switch doors and outlines apart. Doors start on and
outlines off.

A route step can name the map items it collects, as `items: [ids]` in
`guide.js`. Such an item has no found mark of its own: its route step's
tick is the mark. Ticking either one, on the map or on the Playthrough
page, ticks both. The Max build links its snow globes, companions, named
skill books, casino bans and quest givers this way.

Quest rewards and shop stock have no place in the world, so the Items page
lists them instead.

### Quests on the Max build route

The Max build route holds every quest, split into legs by area.
`map/route_plan.py` writes them into `guide.js` and sets the plan's default
order:

```
py -I fnv-tracker/map/route_plan.py [exported route .json] [--keep 20]
```

- A leg is a run of a quest's objectives whose targets lie within 100 map
  pixels of each other. Goodsprings to Primm is about 375. A leg's pin sits
  where its objectives point. Objectives that read alike, such as "Upgrade
  Ranger Station Alpha" and "... Bravo", are open at once, so their legs go
  in any order.
- The script keeps the exported route's first 20 steps, its ticked steps
  and its story steps in place. It then places each quest leg and each
  loose skill book where it adds the least travel. A place you have already
  visited counts as one fast-travel hop. Legs of one quest that land next to
  each other merge into one step.
- Every Mojave skill book goes in Road to Vegas, at its cheapest spot there,
  so you read books as early as you can. Five wait until after it:
  - two behind Hard locks, which need Lockpick 75;
  - the Followers Safehouse copy, since the Followers must like you;
  - the Tops presidential suite copy, in Benny's suite;
  - the Hidden Valley copy, in the Brotherhood bunker.

  `GATED` in the script lists them, and DLC books stay in their DLC.
- DLC and mod legs follow the step that enters their worldspace, so they
  keep that step's level. Base-game story quests stay with the hand-written
  steps, which order Benny and Mr. House.
- `map/quest-plan.json` sorts each quest into one of three phases. A hub
  quest goes before the hub save. A branch quest goes after it, in one
  branch. A skip quest is a failure state or one side of an either-or
  choice. The file also gives each quest's prerequisites and a warning.
  These come from objective text and game knowledge, not a read wiki page;
  `unsure: true` marks a guess, mostly for mod quests.
- A quest your newest save shows finished or failed gets no legs.
- A step can carry prerequisites in `needs`. Hand-written steps set it in
  `guide.js`. A quest's first leg gets the quest's `after` list from
  `map/quest-plan.json`, plus that entry's own `needs`:
  - `quests`: quest IDs to finish first. The script keeps the step after
    each quest's last step.
  - `places`: map markers to reach first. The script keeps the step after
    the first step at each place.
  - `skills` and `level`: these do not move steps. The Map page checks them
    against your save.

  A story step with `needs` moves like a leg. A final pass moves any step
  that still sits before what it needs to just after it. The script warns
  when a step needs a quest that a locked stage finishes, such as Benny's
  step before the hub save.

### Prerequisites on the Map page

Under a step, the page shows two lines:

- Needs lists the step's prerequisites. A quest reads done or not finished.
  A place reads visited, on your map, or not found. A skill or level shows
  your value.
- Checks lists the skill, SPECIAL, lock, terminal and level checks the
  step's text names. Text such as "Hard lock" reads as Lockpick 75. The text
  may offer these as alternatives, so a short value shows in orange, not
  red.

The page checks your own order too. When a step comes before a quest it
needs, or before the first step at a place it needs, the page marks it red.
A bar above the list names each such step. Its Fix order button moves as
few steps as it can, one late step at a time. It tries two moves and keeps
the one that leaves fewer late steps:

- the late step goes just after what it waits for;
- what it waits for goes just before the late steps waiting for it. The button
  never moves a quest step this way when that quest has other steps.

A quest your save shows finished
never counts as late. A place button gets a tick once your save shows you
have visited it.

Your save's places come from `live/fnv_live.py`. Each map marker's change
form ends with a flags byte: 1 means on your map, 3 means visited. On the
user's save, 97 markers read visited, matching the game's own "Locations
Discovered" count. The script caches marker names from the game files in
`live/marker-cache.json`, which git ignores.

The Map page uses the plan's order until you edit it. To take up a new
order after an edit, click Reset order. Your ticks stay. The Playthrough
page lists the legs in one "Quests" stage, because it shows stages in
`guide.js` order.

## Quests

The Quests page lists every quest the Pip-Boy shows: 245 with the DLC and
mods installed. It leaves out cut quests the game files still name, such as
an early "Return To Sender". It groups them by base game, DLC and mod, main quests first. Each
quest shows where it starts, its objectives and the places each objective
points to. A map link opens the free map on the quest's marker.

A quest's start is the target of its first objective, usually the quest
giver. A quest without one starts from a script, a radio signal or another
quest. The map's Quests layer holds the same markers, and a tick on either
page marks the quest done on both. Start marks a quest you began and have not
finished. The In progress filter lists those, and the map's quest card has the
same Started box.

Fail marks a quest you can no longer finish. The map then
counts that quest's route legs as done. A ticked route leg also counts as a
start.

When `live/fnv_live.py` has run, the page also reads your newest save's
quest status. The save keeps a flags byte per quest. 0x20 means started,
0x02 means over, and 0x40 marks a failure. A quest the save shows started,
finished or failed counts as such on this page and on the map. Your own
marks stay. `build_map.py` writes
`quests/quests-data.js` from the QUST records of every installed plugin.

A route step can name quests and challenges in its `items` list. For those,
the step's tick is the one record: a tick on the Quests, Challenges, Map or
Playthrough page shows on all four. `route-links.js` holds that rule for the
Quests and Challenges pages.

## Challenges

The Challenges page lists all 184 challenges from the game files: 105 in the
base game, the rest from the DLC and Gun Runners' Arsenal. Each row shows the
target count, what the challenge asks, and what its completion script grants:
a perk, XP or items. A challenge that starts locked names the one that
unlocks it. Four start locked, and no script in the game files unlocks them.

Twenty-four challenges grant a perk, 17 perks in all, since some perks take
two or three challenges for their ranks. The Max build route lists each one
in its grind stage, and the Caza-Death Dealer ranks with Old World Blues.
`build_map.py` writes `challenges/challenges-data.js` from the CHAL records
and the SCPT scripts they run.

The pins come from the game's map markers. Freeside, the Strip and the other
city areas lie in their own worldspaces. The game shows each one on the world map
with the scale and offset in its ONAM record, and the builder does the same. Two records miss by about two cells: the
Westside and Boulder City. For those two, the offset comes from the doors
that lead out into the Mojave.

The Mojave image is the texture the Pip-Boy draws, wasteland_nv_1024_no_map.dds,
scaled up to 2048 pixels. The 2048 texture beside it in the archive is an
unused early draft with older roads, such as a single-line I-15. The projection
onto the image is a hand fit to a Pip-Boy screenshot and the texture's cell
grid. Primm lands on its airstrip, Hoover Dam on the dam and Boulder City in its
streets.

The DLC world map textures follow no single offset rule: the doors between
their worldspaces disagree with every reading of ONAM. So the builder draws
each DLC worldspace itself. Its relief comes from the LAND heights, and its
building outlines come from each placed object's bounding box (OBND). A spot
on those maps is exact by construction.

`map/build_map.py` reads the installed game. Run `items/build_items.py`
first, because the unique flags come from `items/items-data.js`:

```
py -I fnv-tracker/map/build_map.py
py -I fnv-tracker/map/build_map.py --mo2 D:/Games/MO2 --profile Default
```

The second form reads a Mod Organizer 2 profile. It takes the load order and
the enabled mods, and it reads each plugin from the highest-priority mod that
holds it. Each marker and item a mod adds carries that mod's name, and the
Layers menu lists those mods with a switch for each. A worldspace a mod adds
gets its own map, such as the towns of Long 15 and Dry Wells. The committed
`map-data.js` comes from the second form, run on a Viva New Vegas setup.

It writes `map/map-data.js` (committed), plus `map/worldmap.jpg` and one
`map/dlc-*.jpg` per DLC worldspace, which git ignores, as with the icons.
