// Guide data for the Horizon Zero Dawn Complete Edition tracker (original 2020 PC
// release, Steam app 1151640; the 2024 Remastered is a separate app).
// Keys are lower-case Steam API names, so Steam unlocks match exactly.
// `steps` become a per-achievement checklist saved in the browser.
// `flag` marks planning concerns: the New Game+ run and Frozen Wilds content.
// Sources:
//   https://www.powerpyx.com/horizon-zero-dawn-trophy-guide-roadmap/ (base game: 0 missables)
//   https://www.powerpyx.com/?p=16234 (The Frozen Wilds trophy guide: 0 missables, DLC tips)
//   https://horizon.fandom.com/wiki/New_Game%2B (loadout, carry-over, difficulty lock, Ultra Hard)
//   https://horizon.fandom.com/wiki/Difficulty (Ultra Hard numbers; UH NG+ unlocks both trophies)
//   https://horizon.fandom.com/wiki/Shield-Weaver (shield HP by difficulty)
//   https://horizon.fandom.com/wiki/Dismount_Strike
//   https://horizon.fandom.com/wiki/Machine_Repair
//   https://horizon.fandom.com/wiki/Mount_Repair
//   https://horizon.fandom.com/wiki/Override (override groups by Cauldron)
//   https://horizon.fandom.com/wiki/Scorcher
//   https://horizon.fandom.com/wiki/Snowchants_Hunting_Grounds
//   https://horizon.fandom.com/wiki/Into_the_Frozen_Wilds
//   https://horizon.fandom.com/wiki/Horizon_Zero_Dawn_updates (patch notes 1.30-1.50)
//   https://horizonzerodawn.wiki.fextralife.com/NEW+GAME+
//   https://www.pcgames.de/Horizon-Zero-Dawn-Spiel-55719/Tipps/NG-mit-kompletter-Beute-starten-Guide-1232948/
//   https://steamcommunity.com/app/1151640/discussions/0/5312531598980075558/ (final battle on Ultra Hard)
//   https://steamcommunity.com/app/1151640/discussions/0/4361246746313619184/ (Ultra Hard fights, ropecaster)
//   https://steamcommunity.com/app/1151640/discussions/0/4633734182370097573/ (Remastered is a separate app)
//   https://steamcommunity.com/app/1151640/discussions/0/4842022494089097570/ (Remastered upgrade for PC owners)
//   https://emperorsghost.blogspot.com/2025/04/horizon-zero-dawn-tactics-for-ultra.html (Ultra Hard notes)
window.GUIDE = {
  appid: "1151640",
  title: "Horizon Zero Dawn Complete Edition",
  titleAccent: "Zero Dawn",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from PowerPyx, the Horizon Wiki (Fandom), the Fextralife wiki, PC Games, Guerrilla patch notes, and Steam community discussions.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#0a6f9e", accent2: "#9a5b00" },
    dark: { accent: "#6cc8f0", accent2: "#ffb347" },
  },
  flags: {
    ngplus: { label: "New Game+ run", tone: "accent" },
    dlc: { label: "The Frozen Wilds (included)", tone: "accent2" },
  },
  highlight: { flag: "ngplus", label: "New Game+ achievements left", note: "One Ultra Hard NG+ run earns both" },
  missables: "Nothing is missable: PowerPyx lists 0 missables for the base game and for The Frozen Wilds. One trap: New Game+ locks its difficulty at the start, so pick Ultra Hard when you start it.",
  categories: [
    ["plat", "All achievements"],
    ["ngplus", "New Game+"],
    ["story", "Main story"],
    ["side", "Side quests"],
    ["activity", "Activities"],
    ["collect", "Collectibles"],
    ["combat", "Combat and machines"],
    ["progress", "Levels, skills, mods"],
    ["fwstory", "Frozen Wilds: quests"],
    ["fwcombat", "Frozen Wilds: machines and skills"],
    ["fwmisc", "Frozen Wilds: collectibles and progress"],
  ],
  achievements: {
    // ---------------- All achievements ----------------
    new_achievement_3_0: { cat: "plat", wide: true, missable: false,
      tip: [
        "Unlocks by itself after the last other achievement, so it comes last. The plan below does the three Frozen Wilds tasks on your old finished save first, then one New Game+ run on Ultra Hard for the last two.",
        "Why this order: on a normal save you can still change difficulty and you already hold every override, so the Frozen Wilds tasks are quick. In New Game+ the override and mount skills stay locked until The Womb of the Mountain, and Cauldron overrides reset (Horizon Wiki).",
        "Nothing is missable. PowerPyx lists 0 missables for the base game and for The Frozen Wilds.",
        "Remastered (Oct 2024) is a separate Steam app with its own install (app 2561580); owners of this edition could upgrade for a fee. Progress there does not count on this list, so play the original Complete Edition.",
      ],
      steps: [
        "Load your newest save from after the final quest (2021 save). Lower the difficulty if you like; only New Game+ locks it",
        "Frozen Wilds: 5 Dismount Strike kills on Watchers from a Strider or Broadhead",
        "Frozen Wilds: repair 5 machine types (Strider, Broadhead, Charger, plus 2 non-mount overrides)",
        "Frozen Wilds: kill Scorchers until Notebook > Statistics shows 15",
        "Stock up on shards and resources: Ultra Hard prices are up to 5x and free sample boxes are gone",
        "Options menu > Create New Game+ Loadout (keep a backup save first)",
        "Main menu > New Game+ > choose Ultra Hard",
        "Rush the main story to The Face of Extinction; both NG+ achievements unlock",
        "All achievements obtained unlocks last",
      ] },

    // ---------------- New Game+ ----------------
    new_achievement_4_24: { cat: "ngplus", flag: "ngplus", missable: false,
      tip: [
        "Finish the main story in New Game+ on any difficulty. Run it on Ultra Hard and this unlocks together with Ultra Hard Completed: the Horizon Wiki says completing New Game+ on Ultra Hard unlocks the New Game+ trophies.",
        "Start: load a save that has finished the final quest, The Face of Extinction. The game makes a loadout when you beat the story; you can refresh it with Create New Game+ Loadout in the options menu (Horizon Wiki, PC Games; the PC label is not confirmed by a PC source). Then pick New Game+ on the main menu. Keep a backup save first.",
        "Only the main story counts. Side quests, the Frozen Wilds and collectibles are optional in the run.",
      ] },
    new_achievement_4_25: { cat: "ngplus", flag: "ngplus", wide: true, missable: false,
      tip: [
        "Finish the main story in New Game+ on Ultra Hard. Ultra Hard is offered when you start New Game+.",
        "Trap: the difficulty is locked for the whole run. All sources agree you cannot lower Ultra Hard; the Horizon Wiki adds that since PS4 patch 1.50 any New Game+ difficulty is locked. A wrong pick costs the run, not the achievement: you can start another New Game+.",
        "What carries over (Horizon Wiki): level, skills, gear, mods, pouch upgrades and inventory, including the Shield-Weaver and the Frozen Wilds weapons. Not carried: Shadow Stalwart outfits, Bluegleam, quest items, Hunting Ground results and Cauldron overrides. You restart at The Point of the Spear, with the childhood skipped. Very Rare gear sold in NG+ comes as Adept versions with one extra mod slot.",
        "Ultra Hard (Horizon Wiki): enemies deal 200% damage, you deal 70%, tear and elemental effects drop to 50%, no enemy health bars, no aim assist, machines detect you sooner and fight instead of fleeing, prices up to 5x, no free sample boxes. The Shield-Weaver shield drops to 125 HP from 500, so do not rely on it.",
        "Hardest fight by player reports: the final battle (Deathbringer and adds). Steam posters advise: hide from its missile salvos behind cover, build up shock or freeze on it to expose weak spots, and clear adds with the Lodge Blast Sling. For tough machines on the way, tie them down with the Ropecaster. One player reports a 4-5 hour NG+ Ultra Hard rush. Sources give few other boss-specific tips.",
      ],
      steps: [
        "Before the loadout: fill shards, arrows, potions, traps and resources; prices are up to 5x on Ultra Hard",
        "Best weapons fully coiled; carry Ropecaster, Tripcaster, Blast Sling, an elemental sling or Icerail for freeze",
        "Carry resist potions for the fights you know (fire, shock, freeze)",
        "Create New Game+ Loadout from the options menu",
        "Main menu > New Game+ > Ultra Hard (you cannot change it later)",
        "Rush main quests only; skip optional fights",
        "Final battle: use cover vs missiles, shock or freeze the Deathbringer, Blast Sling for adds",
      ] },

    // ---------------- Main story ----------------
    new_achievement_4_9: { cat: "story" },
    new_achievement_4_10: { cat: "story" },
    new_achievement_4_11: { cat: "story" },
    new_achievement_4_12: { cat: "story" },
    new_achievement_4_13: { cat: "story" },
    new_achievement_4_14: { cat: "story" },
    new_achievement_4_15: { cat: "story" },
    new_achievement_4_16: { cat: "story" },
    new_achievement_4_17: { cat: "story" },
    new_achievement_4_18: { cat: "story" },
    new_achievement_4_19: { cat: "story" },

    // ---------------- Side quests ----------------
    new_achievement_4_20: { cat: "side" },
    new_achievement_4_21: { cat: "side" },
    new_achievement_4_22: { cat: "side" },
    new_achievement_4_23: { cat: "side" },

    // ---------------- Activities ----------------
    new_achievement_3_19: { cat: "activity" },
    new_achievement_3_20: { cat: "activity" },
    new_achievement_3_21: { cat: "activity" },
    new_achievement_3_22: { cat: "activity" },
    new_achievement_3_23: { cat: "activity" },
    new_achievement_3_24: { cat: "activity" },
    new_achievement_3_25: { cat: "activity" },
    new_achievement_3_26: { cat: "activity" },
    new_achievement_3_27: { cat: "activity" },
    new_achievement_3_28: { cat: "activity" },
    new_achievement_3_29: { cat: "activity" },
    new_achievement_3_30: { cat: "activity" },

    // ---------------- Collectibles ----------------
    new_achievement_3_8: { cat: "collect" },
    new_achievement_4_0: { cat: "collect" },
    new_achievement_4_1: { cat: "collect" },
    new_achievement_4_2: { cat: "collect" },
    new_achievement_4_3: { cat: "collect" },
    new_achievement_4_4: { cat: "collect" },
    new_achievement_4_5: { cat: "collect" },
    new_achievement_4_6: { cat: "collect" },
    new_achievement_4_7: { cat: "collect" },
    new_achievement_4_8: { cat: "collect" },

    // ---------------- Combat and machines ----------------
    new_achievement_3_1: { cat: "combat" },
    new_achievement_3_2: { cat: "combat" },
    new_achievement_3_3: { cat: "combat" },
    new_achievement_3_4: { cat: "combat" },
    new_achievement_3_5: { cat: "combat" },
    new_achievement_3_6: { cat: "combat" },
    new_achievement_3_7: { cat: "combat" },
    new_achievement_3_10: { cat: "combat" },
    new_achievement_3_11: { cat: "combat" },
    new_achievement_3_12: { cat: "combat" },
    new_achievement_3_13: { cat: "combat" },
    new_achievement_3_31: { cat: "combat" },

    // ---------------- Levels, skills, mods ----------------
    new_achievement_3_9: { cat: "progress" },
    new_achievement_3_14: { cat: "progress" },
    new_achievement_3_15: { cat: "progress" },
    new_achievement_3_16: { cat: "progress" },
    new_achievement_3_17: { cat: "progress" },
    new_achievement_3_18: { cat: "progress" },

    // ---------------- Frozen Wilds: quests ----------------
    new_achievement_4_26: { cat: "fwstory", flag: "dlc" },
    new_achievement_4_27: { cat: "fwstory", flag: "dlc" },
    new_achievement_4_28: { cat: "fwstory", flag: "dlc" },
    new_achievement_4_29: { cat: "fwstory", flag: "dlc" },
    new_achievement_4_30: { cat: "fwstory", flag: "dlc" },
    new_achievement_4_31: { cat: "fwstory", flag: "dlc" },
    new_achievement_5_0: { cat: "fwstory", flag: "dlc" },
    new_achievement_5_1: { cat: "fwstory", flag: "dlc" },
    new_achievement_5_2: { cat: "fwstory", flag: "dlc" },

    // ---------------- Frozen Wilds: machines and skills ----------------
    new_achievement_5_4: { cat: "fwcombat", flag: "dlc", missable: false,
      tip: [
        "Kill 5 enemies with Dismount Strike. The skill sits at the end of the Traveler tree: Mounted Pickup, Mount Repair (2 points), Machine Repair (3), Dismount Strike (3). If you hold All Frozen Wilds Skills, you already have it.",
        "Ride a mount (Strider or Broadhead) at any speed up to a target. When the strike prompt appears, press it: Aloy leaps off and strikes. Only kills count.",
        "Pick small targets: it deals a fixed 400 damage (520 with Strong Strike+) and kills most small machines and humans outright. PowerPyx suggests Watchers. It does not work on Tramplers or Corruptors, and Elite humans need Leader Strike.",
        "Do it on your old save. In New Game+ the mount skills stay locked until The Womb of the Mountain (Horizon Wiki).",
      ] },
    new_achievement_5_5: { cat: "fwcombat", flag: "dlc", wide: true, missable: false,
      tip: [
        "Use Mount Repair or Machine Repair on 5 different machine types. Both are Traveler skills. Mount Repair covers Striders, Broadheads and Chargers; Machine Repair covers any machine you override (Horizon Wiki).",
        "The machine must be yours and damaged. Walk up to it and hold the repair prompt; letting go stops the repair. Each repair costs metal shards (10 shards per 12 HP, cheaper with Mount Repair+), so PowerPyx calls it inexpensive.",
        "Let enemies damage your machine. Do not hit it yourself: damage shortens an override and can end it on mounts (Horizon Wiki).",
        "Easy five: the three mounts (Strider, Broadhead, Charger), then two overridden non-mounts near a fight, such as a Watcher or Grazer. On your old save every override group is open, Scorchers included (Cauldron EPSILON). Sources do not list which machine types the counter accepts, so treat these picks as untested.",
      ],
      steps: ["Strider", "Broadhead", "Charger", "Non-mount override 1 (e.g. Watcher)", "Non-mount override 2 (e.g. Grazer or Scorcher)"] },
    new_achievement_5_6: { cat: "fwcombat", flag: "dlc", missable: false,
      tip: [
        "Kill 15 Scorchers. Track the count in Notebook > Statistics (PowerPyx). Scorchers roam the Cut alone or in packs of up to three, guarding machine herds (Horizon Wiki). Turn on the machine filter on the map to find them (PowerPyx).",
        "Fast option per PowerPyx: the last Snowchants Hunting Ground trial (Chieftain's Trial) holds two daemonic Scorchers. PowerPyx implies daemonic ones count; check Statistics after one run before you farm it.",
        "Patch 1.50 made non-daemonic machines spawn more often after you finish The Forge of Winter.",
        "Fight: weak to freeze, resists fire, and takes 70% less damage from Blast Wires. Shoot the power generator on its back to stun it, and tear off the mine launcher to use against it (Horizon Wiki). On your old save, drop to an easy difficulty to speed this up.",
      ] },
    new_achievement_5_7: { cat: "fwcombat", flag: "dlc" },
    new_achievement_5_8: { cat: "fwcombat", flag: "dlc" },
    new_achievement_5_9: { cat: "fwcombat", flag: "dlc" },

    // ---------------- Frozen Wilds: collectibles and progress ----------------
    new_achievement_5_3: { cat: "fwmisc", flag: "dlc" },
    new_achievement_5_10: { cat: "fwmisc", flag: "dlc" },
    new_achievement_5_11: { cat: "fwmisc", flag: "dlc" },
    new_achievement_5_12: { cat: "fwmisc", flag: "dlc" },
    new_achievement_5_13: { cat: "fwmisc", flag: "dlc" },
    new_achievement_5_14: { cat: "fwmisc", flag: "dlc" },
  },
};
