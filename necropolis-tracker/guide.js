// Guide data for the NECROPOLIS: BRUTAL EDITION tracker (version 1.1.x, the Brutal Edition update).
// Sources:
// - Steam guide "Achievements guide" by UnknDoomer, and its comments
//   (https://steamcommunity.com/sharedfiles/filedetails/?id=729847510). Steam shows it with a
//   "removed" banner; claims used here are backed by a second source or hedged.
// - Steam guide "Necropolis 100% Achievement EN / FR" by Phoenix Eraser
//   (https://steamcommunity.com/sharedfiles/filedetails/?id=1700917974). Also shows a "removed" banner.
// - Steam discussion "Achievements questions" (July 2016)
//   (https://steamcommunity.com/app/384490/discussions/0/359543951706224928/).
// - GamePressure guide, achievements and codex pages (August 2016, before Brutal Edition)
//   (https://www.gamepressure.com/necropolis/achievements-and-trophies/z89078,
//   https://www.gamepressure.com/necropolis/codexes/z3907c,
//   https://www.gamepressure.com/necropolis/objectives/zf905a).
// - TrueAchievements walkthrough (December 2016, after Brutal Edition; codex names)
//   (https://www.trueachievements.com/game/NECROPOLIS/walkthrough) and Steam thread
//   https://steamcommunity.com/app/384490/discussions/0/350542145707055021/ (Master Chef).
// - GameSkinny "Necropolis codex guide" (July 2016)
//   (https://www.gameskinny.com/tips/necropolis-codex-guide/).
// - Patch notes 1.0.2 to 1.1.1 (https://www.gogdb.org/product/1453282796/releasenotes).
// - r/necropolis threads on a "Master Chef fix" (2017, 2018), seen only as search summaries:
//   https://www.reddit.com/r/necropolis/comments/5zt5gp/master_chef_fix/ and
//   https://www.reddit.com/r/necropolis/comments/a6ixkp/master_chef_fix_how_is_it_supposed_to_work/
// The codex list predates Brutal Edition (1.1.0, September 2016). No source found lists codexes
// added or removed by 1.1, so treat the list as likely but unconfirmed.
// Keys are lower-case Steam API names, so Steam unlocks match exactly.
window.GUIDE = {
  appid: "384490",
  title: "NECROPOLIS: BRUTAL EDITION",
  titleAccent: "BRUTAL",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from the Steam guides by UnknDoomer and Phoenix Eraser, the Steam \"Achievements questions\" thread, the GamePressure, GameSkinny and TrueAchievements guides, and the official patch notes.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#6f7d00", accent2: "#4f5d8a" },
    dark: { accent: "#cddc5a", accent2: "#9fb0e0" },
  },
  flags: {
    run: { label: "Single run", tone: "accent" },
    grind: { label: "Across many runs", tone: "accent2" },
    death: { label: "Deliberate death", tone: "accent2" },
  },
  highlight: { flag: "run", label: "Single-run goals left", note: "Gems and recipes reset when you die" },
  missables: "Nothing is permanently missable. Tokens of Favor and codexes carry across runs. Gems and recipes reset each run, so a failed Epic Miser or Master Chef attempt costs only that run.",
  categories: [
    ["codex", "Codexes and tokens"],
    ["run", "Single-run goals"],
    ["basics", "First-run basics"],
    ["deaths", "Deaths"],
  ],
  achievements: {
    // Codexes and tokens. Tokens are the lasting progress between runs.
    new_achievement_1_1: { cat: "codex" },
    new_achievement_1_2: { cat: "codex", flag: "grind", wide: true,
      tip: ["Buy every codex in the Scriptorium, the room full of books across from the Brazen Head. You pay with Tokens of Favor, and tokens carry across deaths and runs.",
            "Earn tokens from the Brazen Head's tasks: each completed task pays 1 token, and new tasks replace finished ones when you next meet the Brazen Head. GameSkinny says smashing objects, crafting, kills and reaching deeper levels also count, and that tokens are paid out only when you die or reach the end.",
            "The 2016 guides list 20 codexes costing 156 tokens in total. Both guides predate Brutal Edition. If the list below is complete and the achievement does not pop, look for a codex the Scriptorium shows that is not on it.",
            "Buy Carpe Per Diem (12) early: it doubles the value of gems you pick up and makes Epic Miser easier. You can equip only one codex at a time."],
      steps: [
        "Eating Is Overrated (3)",
        "The \"I Never Thought I'd Finish\" Guide to Recipes (3)",
        "Rotten Is Just Another Word for Delicious (4)",
        "The Shield Goes in Front of You (4)",
        "Combat Got You Down? Regenercise! (5)",
        "Berzerking: Get That Party Started (5)",
        "Ogralem's Crossbow Training (cost unconfirmed; the 2016 lists had YOU'RE IT here for 5)",
        "Half the Fun of Falling Is Missing the Ground (5)",
        "The Burly Ogre's Guide to No Fall Down (6)",
        "Gud's Necropolis Cookbook (cost unconfirmed; the 2016 lists had a Survival Guide here for 6)",
        "The Burly Ogre's Guide to Smashing Stuff (7)",
        "50? 40 Is a Lot of Money. What Do You Need 30 For? (7)",
        "You Can't Hit What Isn't There (9)",
        "Mr. Monk's Most Excellent Pamphlet on Avoiding Exhaustion (10)",
        "That's Not So Far (10)",
        "Carpe Per Diem (12)",
        "Keeping Your Blood on the Inside (And Other Tips) (12)",
        "The Key to a Good Defense, Is a Good Defense (Stupid) (12)",
        "Unlock Your Inner Power Potential (14)",
        "Vampirism Is Your Friend (17)",
      ] },

    // Single-run goals. Gems and recipes do not survive death.
    new_achievement_1_9: { cat: "run", flag: "run", missable: false,
      tip: ["Hold 15,000 gems at one time in a single run. A Steam thread reply says you may spend gems, but you must refill the stock to 15,000. Gems do not carry over after death.",
            "Equip Carpe Per Diem (12 tokens), which doubles the value of gems you pick up. Smash every vase and pot. Skip gem purchases you can live without.",
            "Players in July 2016 reached 15,000 around the end of level 3 or early level 4. Patch 1.0.4 later reduced gem drops on all enemies. Expect to need more levels now.",
            "UnknDoomer's guide recommends at least 2-player co-op, because solo play from level 4 on gets hard. No source says whether co-op partners share or split gem drops."] },
    new_achievement_1_11: { cat: "run", flag: "run", wide: true, missable: false,
      tip: ["Learn every potion, bomb and food recipe within one run. Buy recipes with gems from the birds that appear inside some chests; each bird sells only a few. Since patch 1.1.0, recipes also drop as loot.",
            "Gud's Necropolis Cookbook grants the potion recipes while equipped, but players report those do not count. Learn each recipe from a bird or a drop, and keep the Cookbook unequipped on this run: two players suspect it blocks the achievement (unconfirmed).",
            "UnknDoomer's guide says level 9 has no birds (no second source), so aim to finish before you reach it. Birds spawn at random, sometimes behind secret walls (marked walls you walk into).",
            "Treat this achievement as bugged. TrueAchievements lists it as unobtainable. The usual failure: the potion recipe Essence of Lizard Countenance never appears. Several players also report learning all recipes (counts given: 27 to 30, and they rose after Brutal Edition) without an unlock. Some players report success with a community file edit in StreamingAssets/Data/TUNING. Others report it failed. A 2018 report says one potion recipe stayed missing even with it. No source here verifies it.",
            "Phoenix Eraser's guide backs up the save before a bird chest so a bad roll can be retried, and notes that Alt+F4 returns you to the last checkpoint. Use at your own risk."] },
    new_achievement_1_0: { cat: "run", flag: "run",
      tip: "Reach a lower level by dropping through a hole in the floor instead of taking the elevator. The Half the Fun of Falling codex halves fall damage." },
    new_achievement_1_7: { cat: "run", flag: "run" },
    new_achievement_1_12: { cat: "run" },

    // First-run basics.
    new_achievement_1_5: { cat: "basics" },
    new_achievement_1_8: { cat: "basics" },
    new_achievement_1_10: { cat: "basics" },
    new_achievement_1_13: { cat: "basics" },

    // Deaths.
    new_achievement_1_6: { cat: "deaths", flag: "death" },
    new_achievement_1_14: { cat: "deaths", flag: "death" },
  },
};
