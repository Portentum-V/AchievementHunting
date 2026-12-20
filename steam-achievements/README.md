# steam-achievements

Read your own Steam achievements, including unlock times, without making your
profile or game details public.

Steam shows every achievement as locked to visitors when your game details are
private. This library logs in as you, so it reads the real data.

## Install

```
py -m pip install -e %USERPROFILE%\Projects\Achievement_Hunting\steam-achievements
```

Login uses the `WebAuth` class of
[solsticegamestudios/steam](https://github.com/solsticegamestudios/steam), a
maintained fork of ValvePython/steam. The original package stopped working
after Steam's 2023 login change.

## Log in once

```
py -m steam_achievements login
```

The command prompts for your username, your password, and a Steam Guard code
or mobile-app approval. It stores no password. The refresh token (valid 30
days) and the access token (valid 24 hours) go into Windows Credential Manager
under `steam-achievements`. `%APPDATA%\steam-achievements\account.json` holds
only your username and SteamID64.

The library renews the access token on its own, the way a browser does:
`login.steampowered.com/jwt/finalizelogin`, then `steamcommunity.com/login/settoken`.
Steam rejects `GenerateAccessTokenForApp` for web-browser tokens. When
`status` shows the refresh token near expiry, run `login` again.

## Command line

```
py -m steam_achievements status             # show the login and test it against Steam
py -m steam_achievements status --refresh   # force a token renewal
py -m steam_achievements get 3751260        # list your achievements for an app ID
py -m steam_achievements get 3751260 --json
py -m steam_achievements get 3751260 --public --steamid <id>   # public view, no login
py -m steam_achievements logout             # delete the stored tokens
```

Find a game's app ID in its Steam store URL.

## Python

```python
import steam_achievements as sa

game = sa.fetch(3751260)             # your own achievements
print(game.game, len(game.unlocked), "/", len(game.achievements))
for a in game.unlocked:
    print(a.name, a.unlocked_at)

sa.download_icons(game, "icons")     # cache icons for offline use
```

`fetch` raises `sa.NotLoggedIn` when it finds no valid login, and
`sa.SteamError` when Steam returns an error.

## Where the data comes from

| Data | Source | Login |
| --- | --- | --- |
| Full list, hidden ones included, API names, icons, global rates | `IPlayerService/GetGameAchievements` | No |
| Which achievements you unlocked | `IPlayerService/GetTopAchievementsForGames` | Access token |
| Unlock times | Your achievements page on steamcommunity.com, read in UTC | Cookie |

If the page parse fails, `fetch` still returns the unlocks, with empty times.

Do not use the community XML feed (`?xml=1`) for private data. Steam serves it
the public view even to a logged-in session. `fetch_public` uses that feed on
purpose, for other players' public profiles.

## Offline tracker pages

`steam_achievements.tracker` serves checklist pages that sync with Steam. Start
it from the `Achievement_Hunting` folder:

```
py -m steam_achievements.tracker          # hub of every game here, opens the browser
py -m steam_achievements.tracker --once   # sync every game once and exit
py -m steam_achievements.tracker megabonk-tracker   # one game only
```

With no folder argument, the tracker uses the current directory. A folder
whose subfolders hold `guide.js` files becomes a hub: the start page lists
each game with its progress, and each game opens at `/<subfolder>/`. A folder
that holds a `guide.js` itself serves that one game.

The tracker syncs every game once at startup, one game at a time. After that:

- An open game page syncs its game every 60 seconds while its tab is visible.
- The hub shows the last snapshots and never contacts Steam on its own. Its
  Refresh button syncs every game, one at a time.
- Web API calls wait at least 1 second apart. After a timeout, a 429 or a 5xx,
  a call retries twice.

Each game folder needs only a `guide.js`. The tracker copies the page template
into the folder. It also caches icons, the store header image, and the last
Steam snapshot there, so `<folder>\index.html` opens offline from `file://`.
When a port is busy, the tracker takes the next free one.

When `guide.js` has `plans`, the tracker also copies the playthrough template
to `<folder>\playthrough\index.html`. The achievement page links to it under
Utilities. The playthrough page keeps the routes apart from the achievement
list: stages, save checkpoints and branches, each step tagged with the
achievements it earns. The tags link to the cards, and the checklists share
the achievement page's browser store.

A game can add its own pages in subfolders, such as the SULFUR recipe
calculator or the Fallout: New Vegas build planner. List each one in
`utilities`. Do not name such a folder `build` or `dist`: `.gitignore`
excludes them.

### Build a tracker for a new game

1. Get the app ID from the store URL, then pull the list:
   `py -m steam_achievements get <appid> --json > list.json`. The list holds
   API names, descriptions, hidden flags, global rarity, and your unlocks.
2. Find guide content: a Steam community guide, a wiki, or IGN. Prefer a
   guide that groups achievements by how you unlock them. Spend the effort on
   the achievements you still lack.
3. Create `Achievement_Hunting\<game>-tracker\guide.js`. Key each entry by the
   lower-case Steam API name.
4. Check that every Steam API name appears exactly once in the guide.
   Achievements missing from the guide land in "Other".
5. Restart the tracker. The new game appears on the hub; compare its count
   with your Steam profile.

### guide.js fields

```js
window.GUIDE = {
  appid: "3405340",                 // required
  title: "Megabonk", titleAccent: "bonk",
  subtitle: "...", credit: "Tips from ...",
  defaultStatus: "todo",            // "all", "todo", or "done"
  storageKey: "...",                // optional; defaults to tracker-<appid>
  colors: { light: { accent, accent2 }, dark: { accent, accent2 } },
  flags: { run: { label: "Single run", tone: "accent" } },          // tone: accent or accent2
  highlight: { flag, label, note }, // third stat card; default: rarest remaining
  missables: "...",                 // one-line summary, shown in a banner above the list
  utilities: [{ label, href, description }], // optional links under the stats;
                                    // href is relative to the game folder, or https
  pointsLabel, pointsNote, pointsSuffix, // second stat card when entries have `g`
  plans: [{ id: "single", label: "One save", note: "...",  // the playthrough page;
    stages: [                       // several plans show as tabs
      { title: "Act 1", run: "Run 1", note: "...",           // run: optional group heading
        fixed: true,                // optional: a route editor keeps these steps in place
        steps: ["text", { text: "...", ach: ["a_hatcrown"], at: ["Goodsprings"] }] }, // at: map places
      { save: "Hub save", note: "...",                       // a save checkpoint
        before: ["prerequisite", ...],                       // checklist
        avoid: [{ text: "Kill the king", locks: ["a_end1"] }] }, // what not to do, and its cost
      { title: "Branches", branches: [{ title: "Ending A", ach: [...], steps: [...] }] },
    ] }],
  categories: [["hats", "Hats"], ...],
  achievements: {
    a_hatcrown: { cat: "hats", flag: "run", wide: true,
      missable: "Before you leave Act 1", // the deadline; false means checked, not missable
      tip: "text, or an array of paragraphs",
      steps: ["checklist item", ...], g: 10 },
  },
};
```

## Used by

- `..\amalur-tracker` - Kingdoms of Amalur: Reckoning (tips from the Amalur Wiki, Steam community guides and discussions, GamePressure and TrueAchievements).
- `..\atlyss-tracker` - ATLYSS (tips from the ATLYSS Wiki and its patch notes, Last Word on Gaming and GamerBlurb).
- `..\avatar-tracker` - Avatar: Frontiers of Pandora (tips from PowerPyx, Steam community guides and the Avatar Wiki).
- `..\barony-tracker` - Barony (tips from the Barony source code, Steam community guides, the Barony wikis and the V5.0 patch notes).
- `..\bg3-tracker` - Baldur's Gate 3 (tips from bg3.wiki and Steam community guides).
- `..\dawnwalker-tracker` - The Blood of Dawnwalker (tips from the IGN wiki).
- `..\dragonwilds-tracker` - RuneScape: Dragonwilds (tips from the RuneScape: Dragonwilds wiki).
- `..\drunkengoddess-tracker` - Drunken Goddess Reflux (tips from Steam community guides and discussions, the fan wikis, NiaMeowDB, Whisper of the House and cubiq).
- `..\dwarves-tracker` - Dwarves: Glory, Death and Loot (tips from the developer's patch notes and forum answers, Steam community guides and the Dwarves Companion App).
- `..\expedition33-tracker` - Clair Obscur: Expedition 33 (tips from PowerPyx, Push Square, Game8, the Fextralife wiki, SeekingTech and the patch notes).
- `..\fnv-tracker` - Fallout: New Vegas (tips from the Fallout Wiki and Steam community guides and discussions).
- `..\hogwarts-tracker` - Hogwarts Legacy (tips from PowerPyx, Game8, the Hogwarts Legacy Wiki, Fextralife and Portkey Games support).
- `..\homefront-tracker` - Homefront (tips from DualShockers, Stratege.ru, hXcHector, TrueAchievements and Steam community guides).
- `..\hzd-tracker` - Horizon Zero Dawn Complete Edition (tips from PowerPyx, the Horizon Wiki, Fextralife and Steam discussions).
- `..\intravenous2-tracker` - Intravenous 2 (tips from Steam community guides and discussions, the Intravenous Wiki and the patch notes).
- `..\megabonk-tracker` - Megabonk (tips from Steam community guides).
- `..\mordor-tracker` - Middle-earth: Shadow of Mordor (tips from PowerPyx, PlayStation LifeStyle, TrueAchievements and Steam community guides).
- `..\necropolis-tracker` - NECROPOLIS: BRUTAL EDITION (tips from Steam community guides, GamePressure, GameSkinny and TrueAchievements).
- `..\odyssey-tracker` - Assassin's Creed Odyssey (tips from PowerPyx, the Assassin's Creed Wiki, Gamepressure, ConsolePulse and Ubisoft).
- `..\outlaws-tracker` - Star Wars Outlaws (tips from PowerPyx, Game8, Insider Gaming, VULKK and Exophase).
- `..\queensdomain-tracker` - Queen's Domain (tips from Whisper of the House, GAMES.GG, Steam community guides and patch notes).
- `..\roboquest-tracker` - Roboquest (tips from the Roboquest wiki, Steam patch notes, Steam community guides, PSTHC and GamesFuze).
- `..\ror2-tracker` - Risk of Rain 2 (tips from the Risk of Rain 2 wiki and patch notes).
- `..\schedule1-tracker` - Schedule I (tips from the Schedule I wiki, patch notes, Steam community guides, Sportskeeda and 3DJuegos).
- `..\scritchy-tracker` - Scritchy Scratchy (tips from Steam community guides, discussions and patch notes).
- `..\shadowofwar-tracker` - Middle-earth: Shadow of War (tips from PowerPyx, Steam community guides, GamePressure and the Shadow of War wiki).
- `..\starfield-tracker` - Starfield (tips from Bethesda, the Starfield wikis, Steam community guides, TrophiesHunter, Dayngls and NightlyGamingBinge).
- `..\sulfur-tracker` - SULFUR (tips from the SULFUR wiki, Steam community guides and patch notes).
- `..\timberborn-tracker` - Timberborn (tips from the Timberborn Wiki, the developer's patch notes and forum answers, and Steam community guides).
- `..\valheim-tracker` - Valheim (tips from a Steam community guide and its tracking sheet).
- `..\watchdogs-tracker` - Watch_Dogs (tips from Steam community guides, PlayStation LifeStyle, PowerPyx, PS4 Trophies Gaming and the Watch Dogs Wiki).
