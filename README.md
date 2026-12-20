# Achievement Hunting

Offline Steam achievement trackers that sync with your own account, private
game details included.

## Layout

- `steam-achievements/` - Python library and command line. It logs in to
  Steam, reads your achievements, and serves the tracker pages. Its README
  covers login and building a tracker for a new game.
- `<game>-tracker/guide.js` - one guide per game: categories, tips, and
  checklists, keyed by Steam API name.
- `.claude/skills/add-game-tracker/` - a Claude Code skill that adds a game:
  it pulls the list, briefs a research agent, and validates the guide. To
  use it, start Claude Code in this folder and ask it to add a game.

| Folder | Game | Guide source |
| --- | --- | --- |
| `amalur-tracker` | Kingdoms of Amalur: Reckoning | Amalur Wiki, Steam community guides and discussions, GamePressure, TrueAchievements |
| `atlyss-tracker` | ATLYSS | ATLYSS Wiki and patch notes, Last Word on Gaming, GamerBlurb |
| `avatar-tracker` | Avatar: Frontiers of Pandora | PowerPyx, Steam community guides, Avatar Wiki |
| `barony-tracker` | Barony | Barony source code, Steam community guides, Barony wikis, V5.0 patch notes |
| `bg3-tracker` | Baldur's Gate 3 | bg3.wiki, Steam community guides |
| `dawnwalker-tracker` | The Blood of Dawnwalker | IGN wiki |
| `dragonwilds-tracker` | RuneScape: Dragonwilds | RuneScape: Dragonwilds wiki |
| `drunkengoddess-tracker` | Drunken Goddess Reflux | Steam community guides and discussions, fan wikis, NiaMeowDB, Whisper of the House, cubiq |
| `dwarves-tracker` | Dwarves: Glory, Death and Loot | Developer patch notes and forum answers, Steam community guides, Dwarves Companion App |
| `expedition33-tracker` | Clair Obscur: Expedition 33 | PowerPyx, Push Square, Game8, Fextralife, SeekingTech, patch notes |
| `fnv-tracker` | Fallout: New Vegas | Fallout Wiki, Steam community guides and discussions |
| `hogwarts-tracker` | Hogwarts Legacy | PowerPyx, Game8, Hogwarts Legacy Wiki, Fextralife, Portkey Games support |
| `homefront-tracker` | Homefront | DualShockers, Stratege.ru, hXcHector, TrueAchievements, Steam community guides |
| `hzd-tracker` | Horizon Zero Dawn Complete Edition | PowerPyx, Horizon Wiki, Fextralife, Steam discussions |
| `intravenous2-tracker` | Intravenous 2 | Steam community guides and discussions, Intravenous Wiki, patch notes |
| `megabonk-tracker` | Megabonk | Steam community guides |
| `mordor-tracker` | Middle-earth: Shadow of Mordor | PowerPyx, PlayStation LifeStyle, TrueAchievements, Steam community guides |
| `necropolis-tracker` | NECROPOLIS: BRUTAL EDITION | Steam community guides, GamePressure, GameSkinny, TrueAchievements |
| `odyssey-tracker` | Assassin's Creed Odyssey | PowerPyx, Assassin's Creed Wiki, Gamepressure, ConsolePulse, Ubisoft |
| `outlaws-tracker` | Star Wars Outlaws | PowerPyx, Game8, Insider Gaming, VULKK, Exophase |
| `queensdomain-tracker` | Queen's Domain | Whisper of the House, GAMES.GG, Steam community guides and patch notes |
| `roboquest-tracker` | Roboquest | Roboquest wiki, Steam patch notes, Steam community guides, PSTHC, GamesFuze |
| `ror2-tracker` | Risk of Rain 2 | Risk of Rain 2 wiki, Hallowed Concepts patch notes |
| `schedule1-tracker` | Schedule I | Schedule I wiki, patch notes, Steam community guides, Sportskeeda, 3DJuegos |
| `scritchy-tracker` | Scritchy Scratchy | Steam community guides, discussions and patch notes |
| `shadowofwar-tracker` | Middle-earth: Shadow of War | PowerPyx, Steam community guides, GamePressure, Shadow of War wiki |
| `starfield-tracker` | Starfield | Bethesda, Starfield wikis, Steam community guides, TrophiesHunter, Dayngls, NightlyGamingBinge |
| `sulfur-tracker` | SULFUR | SULFUR wiki, Steam community guides and patch notes |
| `timberborn-tracker` | Timberborn | Timberborn Wiki, developer patch notes and forum answers, Steam community guides |
| `valheim-tracker` | Valheim | Steam community guide and its tracking sheet |
| `watchdogs-tracker` | Watch_Dogs | Steam community guides, PlayStation LifeStyle, PowerPyx, PS4 Trophies Gaming, Watch Dogs Wiki |

## Run

```
py -m pip install -e steam-achievements
py -m steam_achievements login
py -m steam_achievements.tracker
```

The last command opens a hub page that lists every game here. Run it from
this folder.

The SULFUR tracker also has a recipe calculator, item pages, and a save
editor. Its own README, `sulfur-tracker/README.md`, covers them.

## Not in the repo

The tracker writes each game's Steam snapshot (`steam_status.js`), icons,
header image, and page copy into the game folder. `.gitignore` excludes them:
the snapshot holds your SteamID and unlock history, and the rest regenerates.
