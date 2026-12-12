# SULFUR tracker

Besides the achievement guide in `guide.js`, this folder holds six pages
built from the game files and a save editor. Run the commands below from
this folder. With the tracker running, each page opens under
`/sulfur-tracker/`, such as `/sulfur-tracker/recipes/`. Without it, open the
page's `index.html` directly.

## Recipe calculator

`recipes/` holds a cooking calculator. Add what you carry to
the pantry, and it lists the dishes you can cook, the best yield, and the
recipes one ingredient short. Press Cook on a recipe to swap its ingredients
in the pantry for the dish; Undo reverses it. With the tracker running, open
`/recipes/`. Without it, open `index.html` directly.

"Cook next" lists dishes that need other dishes cooked first, up to 4 levels
deep. It ranks them by total heal, number of buffs, or sell value. Its Cook
button runs the whole chain.

The recipes come from your installed copy of SULFUR. The game lists one
recipe per ingredient combination. The calculator folds recipes that differ
in one ingredient into a slot that takes any of its items, and keeps every
combination exact. Once you know a recipe, you can quick-cook it from your
backpack at any stove. "Learn on a 4x4 stove" marks recipes whose
ingredients fit only the Wood Stove, and "Quick-cook only" marks recipes
whose ingredients fit no stove. After a game update, rebuild the recipes:

```
py -I recipes/build_recipes.py
```

## Scrolls

`scrolls/` lists every scroll with its description and the
weapon effects it adds, as the game's tooltip shows them. A chart shows
what the Scholar makes from each pair of scrolls, and each card shows what
makes the scroll and what it combines into. Weapon oils are enchantments
too, and they have their own page. After a game update, rebuild it:

```
py -I scrolls/build_scrolls.py
```

## Oils

`oils/` lists every weapon oil with the effects it adds, as
the game's tooltip shows them. Green marks a benefit and red a drawback.
The groups are the game's own tags for each oil's main effect, such as
Spread or Multishot. Toggle several groups at once, or show only oils with
no drawback.

To plan one weapon, click Add on up to 5 oils, since a rank 5 weapon holds
5. The side panel totals them the way the game stacks modifiers: flat
values add, percents add into one multiplier, and multiplying percents
multiply on top. The game sorts the modifiers by type before it adds them
up, so the order you apply oils in does not change a weapon's stats.

Order matters in two other ways. An oil that lowers max durability cuts the
current durability to the new maximum. A later oil that raises the maximum
does not give it back, but a repair does. The Mystery oil turns into a
random oil that the weapon does not have yet, so oils applied before it
narrow what it can become.

To see the final values, pick a weapon at the top of the side panel. A
table then lists each stat's base and final value, such as the damage per
shot. With a box ticked, the total also counts the attachments picked on the
attachments page. After a game update, rebuild it:

```
py -I oils/build_oils.py
```

## Attachments

`attachments/` lists every weapon attachment by slot: sight, laser, muzzle,
chamber, and Insurance. Each card shows the effects from the game's tooltip,
the fire-mode and muzzle-flash changes the tooltip hides, and how many guns
it fits. The laser sights differ only in color, so they share one card,
except the gold one, which adds crit chance.

Click Add to put an attachment in its slot. A gun takes one per slot, so a
second pick in a slot replaces the first. Pick a weapon in the side panel to
list only the attachments its model can show and to see its final values.
The oils picked on the oils page count too, so the table shows the whole
gun. Each gun's slots come from the weapon data, so after a game update,
rebuild both:

```
py -I weapons/build_weapons.py
py -I attachments/build_attachments.py
```

## Armor and trinkets

`gear/` lists every armor piece and trinket with what it
changes while worn. Click Wear to build an outfit: a head piece, a chest
piece, two feet, and four trinkets. The side panel totals the outfit with the
same stacking rules as the oils page. It also shows how much of each damage
type gets through, since each point of armor or resistance cuts that damage
by 1%. After a game update, rebuild it:

```
py -I gear/build_gear.py
```

## Weapon table

`weapons/` lists every gun and melee weapon in one table. Use
it to decide what to keep and what to sell without paging through each type.
It sorts by sell value by default; click any column to sort by it. Pink
marks the best seller of each type. The table skips throwables.

A star marks each gun whose "Pity for ..." achievement you have: you gave
Telia that gun at rank 5. The stars come from the tracker's last Steam sync,
so the page shows none until the tracker has run once.

With the tracker running, open `/weapons/`. Without it, open
`index.html` directly.

The builder reads the stats, quality, sell values, and icons from your
installed copy of SULFUR, so the table matches your game version. Sell is
half the base price: what a trader pays for a bare gun before durability
changes it. Reload times come from the length of the reload animations, so
treat them as approximate. The game flags automatic weapons but not burst
fire. After a game update, rebuild the table:

```
py -I weapons/build_weapons.py
```

## Building the pages

All six builders read the game through `game_files.py`.
They find SULFUR through Steam; pass the install folder if that fails.
Install their two packages once:

```
py -m pip install UnityPy dnfile
```

Each builder writes its data file and an `icons/` folder beside its page.
The repo keeps the data files. Git ignores the icon folders, because
someone could reuse the game's art elsewhere, so a page shows icons only
after you run its builder.

## Save editor

`save-editor/save_edit.py` changes a SULFUR save slot. It
sets the amulet charge, the stamps, and the ammo in the backpack or the
church stash. For stamps, `stamps 50` sets the count, and `stamps +20`
adds to it.
The script also adds, removes, moves, and repairs items in the backpack and
each stash. Every command that changes a save is a dry run until you add
`--apply`.

The game reads a save only when you pick its slot, and then overwrites the
file each time it saves. During a run, the next save wipes out an edit.
To apply a change, quit to the main menu and add `--game-open`, or quit the
game. Without the flag, the script refuses to write while SULFUR runs.

```
py -I save-editor/save_edit.py -s 3 show
py -I save-editor/save_edit.py -s 3 amulet 5 --apply
py -I save-editor/save_edit.py -s 3 add stash "Low Fat Milk" --apply
```

Run it with `-h` for every command. Every command but `slots` and `find`
needs `-s N` (or `--slot N`), before or after the command. The `grid`
command draws a grid with the item number in each filled cell. `remove`
and `move` take the same numbers, and `--x` marks filled cells with x
instead. In a terminal, item names and grid cells show in their item
type's color, and the `grid` command prints a key of the types. For plain
text, add `--no-color` before the command or set `NO_COLOR`.

To find an item to add, search its name with `find`, or list a type of item
with `find --type`, such as `attachment`, `oil`, or `crafting`. Run
`find --types` for every type.

To swap items for another item, use `convert`. The new items fill the space
each old item used. For example, `convert backpack "Health Potion" --type food`
turns each food in the backpack into Health Potions, one per cell, so a 1x2
food becomes two potions. Give `all` in place of a grid for every grid, or
item numbers in place of `--type`. For one new item per old item, add
`--one`.

To ready the backpack for a run in one write, use `restock`:

```powershell
py .\save-editor\save_edit.py -s 3 restock --apply
```

It takes the food and organs out of the backpack, repairs every grid, and sets
carried ammo to the caps. Each empty hotbar slot (the gadget slots
on keys 3 to 5) gets a First Aid Kit, and full ones keep their item.
`--hotbar NAME` picks another item, and `--hotbar none` skips the step.

Then `restock` tops the backpack up to 3 repair kits
and fills every free cell with Health Potions. The kits go in before the
potions, so they always get room. To keep a different number of kits, add
`--kits N`, and `--kits 0` skips them. For another item than Health Potion,
add `--item NAME`.

To get the Escape card, the one Endless card that sends you back to the
church, use `endless escape`. It banishes every other card for the rest of
the run, so the next level-up deals Escape. Taking the card in game also
updates the Endless records. `endless` alone shows the card pool and the
odds. `endless rerolls N` and `endless banishes N` set what the run has left.

To end an Endless run without the Escape card, use `leave-endless`. It clears the same run state the card clears, so the slot
loads at the church with the backpack as the game last saved it. The run's
card upgrades end, as they do with the card. The Endless records keep their
old values, since the game updates them only during a run.

Before each write, the script copies the slot to `save-editor/backups/`.
To undo an edit or a bad run, `revert` lists every earlier copy of the slot.
It finds the script's backups and the game's own, newest first, and
`revert N --apply` puts copy N back.

A loadout is a saved set of equipped items, or the contents of one
container. `loadout save NAME` keeps what a slot has equipped, and
`loadout save NAME GRID` keeps a container. `loadout apply NAME` puts
copies of those items back, each with its enchantments, attachments, and
durability. Items it displaces move to the stash, or to the grid that
`--to` names. With a container, `--replace` empties it first. The amulet
stays out of loadouts.

The script keeps the game's limits: the amulet holds 5 charges, and the backpack
holds a set amount of each caliber. It places new
items only in free cells, because the game drops an item that overlaps
another. Leave achievement progress alone: an edit there can unlock
achievements on your Steam account.
