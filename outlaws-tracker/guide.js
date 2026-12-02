// Guide data for the Star Wars Outlaws tracker.
// Keys are lower-case Steam API names, so Steam unlocks match exactly.
// `steps` become a per-achievement checklist saved in the browser.
// `flag` marks planning concerns: counter grinds, Expert abilities to unlock
// first, ship combat, and story-pack (Season Pass) content.
// Sources:
//   https://www.powerpyx.com/star-wars-outlaws-trophy-guide-roadmap/
//   https://insider-gaming.com/star-wars-outlaws-achievements-guide/
//   https://game8.co/games/Star-Wars-Outlaws/archives/473702 (capital ship locations)
//   https://trophieshunter.com/games/star-wars-outlaws-ps5/achievements/punching-up
//   https://www.exophase.com/game/star-wars-outlaws-steam/achievements/ (DLC grouping)
//   https://vulkk.com/2025/05/18/star-wars-outlaws-wordsmith-achievement-guide/
//   https://vulkk.com/2025/05/23/star-wars-outlaws-miyuki-trade-league-contracts-guide/
//   https://vulkk.com/2025/05/20/star-wars-outlaws-trailblazer-passive-systems-guide/ (R93 Refractor)
//   https://vulkk.com/2025/07/04/how-to-start-a-pirates-fortune-in-star-wars-outlaws-video-guide/
//   https://vulkk.com/2024/08/28/star-wars-outlaws-pc-and-console-controls-guide/ (PC default keys)
//   https://game8.co/games/Star-Wars-Outlaws/archives/546587 (Pirate's Plight)
//   https://game8.co/games/Star-Wars-Outlaws/archives/546602 (Brave the Unknown)
//   https://www.trueachievements.com/a481160/stranger-tides-achievement (Stranger Tides unlock)
//   https://starwars.fandom.com/wiki/Gend_Chuka (First Voyage broker)
//   https://game8.co/games/Star-Wars-Outlaws/archives/546627 (No Prey, No Pay)
//   https://game8.co/games/Star-Wars-Outlaws/archives/546634 (Lost Treasures)
//   https://game8.co/games/Star-Wars-Outlaws/archives/546640 (Dead Man's Tale)
//   https://www.gamesradar.com/games/action/star-wars-outlaws-fast-talk
//   https://www.pcgamer.com/games/action/star-wars-outlaws-experts-abilities-locations
//   Steam news for app 2842040: Title Update 1.5.0, 1.6, Hotfix 6.1 and Title Update 1.7 notes.
window.GUIDE = {
  appid: "2842040",
  title: "Star Wars Outlaws",
  titleAccent: "Outlaws",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from PowerPyx, Insider Gaming, Game8, VULKK, Trophies Hunter, TrueAchievements, Wookieepedia, GamesRadar+, PC Gamer, Exophase, and Ubisoft patch notes.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#3e5c76", accent2: "#8a4b2a" },
    dark: { accent: "#8fb8de", accent2: "#e0a77a" },
  },
  flags: {
    grind: { label: "Counter grind", tone: "accent" },
    skill: { label: "Needs an Expert ability first", tone: "accent" },
    space: { label: "Ship combat", tone: "accent2" },
    dlc: { label: "Story pack (Season Pass)", tone: "accent2" },
  },
  highlight: { flag: "dlc", label: "Story pack achievements left", note: "A Pirate's Fortune: about 3 hours, opens after the main story" },
  missables: "Nothing is missable: PowerPyx lists no missables and free roam stays open after the story. In A Pirate's Fortune, Wordsmith can be done on a later visit to Hauler's Keep.",
  categories: [
    ["story", "Main story"],
    ["wildcard", "Wild Card (story pack)"],
    ["pirate", "A Pirate's Fortune (story pack)"],
    ["syndicate", "Syndicates, contracts, Wanted"],
    ["combat", "Kay and Nix in combat"],
    ["explore", "Exploration and activities"],
    ["infiltrate", "Slicing and lockpicking"],
    ["space", "Trailblazer and space"],
    ["speeder", "Speeder"],
  ],
  achievements: {
    // ---------------- Main story ----------------
    outlaws_ach_40: { cat: "story" },
    outlaws_ach_41: { cat: "story" },
    outlaws_ach_42: { cat: "story" },
    outlaws_ach_43: { cat: "story" },
    outlaws_ach_44: { cat: "story" },
    outlaws_ach_45: { cat: "story" },
    outlaws_ach_46: { cat: "story" },
    outlaws_ach_47: { cat: "story" },
    outlaws_ach_48: { cat: "story" },
    outlaws_ach_49: { cat: "story" },

    // ---------------- Wild Card ----------------
    outlaws_ach_50: { cat: "wildcard", flag: "dlc" },
    outlaws_ach_51: { cat: "wildcard", flag: "dlc" },
    outlaws_ach_52: { cat: "wildcard", flag: "dlc" },
    outlaws_ach_53: { cat: "wildcard", flag: "dlc" },

    // ---------------- A Pirate's Fortune ----------------
    outlaws_ach_54: { cat: "pirate", flag: "dlc", wide: true, missable: false,
      tip: [
        "Story. Exophase files all six Khepi achievements (Stranger Tides to Wordsmith) under A Pirate's Fortune. The pack comes with the Season Pass or as a separate purchase.",
        "Start: finish the main story. ND-5 then calls about a beeping noise on the Trailblazer. Interact with the source by Kay's bed to see Hondo's hologram and start Pirate's Plight (VULKK, Game8). The story takes about 3 hours (VULKK).",
        "Unlocks at the end of Brave the Unknown, when you talk to Hondo on the Trailblazer after escaping the Khepi Tomb (TrueAchievements, PowerPyx).",
        "Quest order (Game8): Pirate's Plight, Brave the Unknown, No Prey, No Pay, Lost Treasures, Dead Man's Tale. Game8 warns that starting Dead Man's Tale locks you out of other missions while it runs, so talk to the poet (Wordsmith) before you start it. VULKK says the poet stays available afterwards anyway.",
      ],
      steps: [
        "Finish the main story, then check the beeping by Kay's bed on the Trailblazer (Pirate's Plight)",
        "Pirate's Plight: Research Station 57 on Akiva, the pirate base in Karaba Foothills, the Great Basin ruins, then the map on the island with three palm trees",
        "Brave the Unknown: fly to the mysterious coordinates, escape the cell, recover tools, ion shield and blaster, then hold off attackers while Hondo fixes the hyperdrive (Stranger Tides)",
        "No Prey, No Pay: in Hauler's Keep, detour left to the Sullustan poet in the cantina corner (Wordsmith) before you follow Hondo to Reess",
        "No Prey, No Pay: follow and hijack the Rokana Raider ship (Pirate's Honor). Reess becomes a Miyuki contract broker afterwards",
        "Lost Treasures: Hondo's hideout in the South Jundland Wastes on Tatooine; get the hilt (Price of Loyalty)",
        "Dead Man's Tale: the Khepi Tomb (Together)",
        "After the story: Hauler's Keep Mechanic Intel unlocks the R93 Refractor; finish a Gend Chuka contract with it (First Voyage)",
      ] },
    outlaws_ach_55: { cat: "pirate", flag: "dlc",
      tip: "Story. Lost Treasures (quest 4) sends Kay to Hondo's hideout in the South Jundland Wastes on Tatooine to find the hilt. In the trap room, avoid pressure plates marked X and watch for tripwires; to stop the trap, shoot 4 nodes (the side two need the shock module, the other two sit on the ceiling). The droid R5-P8 then sets massiffs on you (Game8). It unlocks after the raider fight, in the cutscene on the return to Wayfar (VULKK)." },
    outlaws_ach_56: { cat: "pirate", flag: "dlc",
      tip: "Story. Ends No Prey, No Pay (quest 3): drop the cargo at the Rokana Raider drop point, trail the raider ship without getting too close, then defend Hondo from the other raiders while he takes the ship (Game8). At the Imperial inspection earlier in the quest, answer \"Reviler\" (one source; unconfirmed) when asked for the admiral's flagship if you choose to submit. With great Pyke reputation, the Pyke ambush lets you pass." },
    outlaws_ach_57: { cat: "pirate", flag: "dlc", missable: false,
      tip: [
        "Story. Unlocks after Dead Man's Tale, the last DLC quest, in the Khepi Tomb (PowerPyx).",
        "Stinger's quarters puzzle (Game8): north computer, right node on; west computer, middle node; south computer, left and right nodes.",
        "Mediation in the burial chamber (Game8): pick \"She's a bad captain\", \"Hondo has a good story\" and \"The treasure is dangerous\". Wrong answers wake the droids and you must run. No source ties this choice to an achievement.",
      ] },
    outlaws_ach_58: { cat: "pirate", flag: "dlc", missable: false,
      tip: [
        "The R93 Refractor is the Rokana Raider ship (Title Update 1.7 notes name it \"the Rokana Raider ship (R93 Refractor)\").",
        "Unlock it (VULKK): finish Dead Man's Tale. The Hauler's Keep Mechanic Intel unlocks on its own. In the Hauler's Keep hangar bay, talk to the mechanic next to the Rokana Raider ship, agree to the test flight, and pick up the cargo she wants. After that intel you can fly the Refractor in the Khepi System.",
        "Then take a contract from Gend Chuka, the Pantoran contract broker in Hauler's Keep, and complete it while flying the Refractor (PowerPyx; Wookieepedia confirms Chuka is a broker there).",
        "Miyuki contracts: pick a faction and up to three of each cargo type; each extra cargo adds pay and a hazard (ion, volatile, timed, suspicious). For a first clear, take the smallest load. Title Update 1.7 fixed contraband contracts missing from Reess, and Hotfix 6.1 fixed contracts failing on save or load. Leaving the area or starting another activity can fail a contraband contract; pick it up again from the vendor.",
        "Only 1% of Steam players have this, so expect it to be fiddly. Nothing locks it out: the Refractor stays in Hauler's Keep.",
      ] },
    outlaws_ach_59: { cat: "pirate", flag: "dlc", missable: false,
      tip: "Not part of any quest (VULKK). First chance: No Prey, No Pay, on arrival at Hauler's Keep in the Khepi System. While Hondo heads right to Reess' office, face the Miyuki trader Jagra and go left instead; a Sullustan sits in the back corner of the cantina. Talk to him and help with his poem about the Khepi. Either answer (blasters or pirates) counts. If you missed him, VULKK says you can return to Hauler's Keep after the quest. Game8 notes that Dead Man's Tale locks other missions while it runs, so do this before you start it." },

    // ---------------- Syndicates, contracts, Wanted ----------------
    outlaws_ach_1: { cat: "syndicate" },
    outlaws_ach_2: { cat: "syndicate" },
    outlaws_ach_10: { cat: "syndicate" },
    outlaws_ach_12: { cat: "syndicate", flag: "grind",
      tip: [
        "Take contracts from Brokers (often in cantinas), from terminals, or from the terminal on the Trailblazer, which saves planet hopping (PowerPyx).",
        "Fastest: space contracts (Insider Gaming). Ground contracts often send you into another syndicate's district, so hold Good reputation or better with all four syndicates and walk in freely (PowerPyx). With that, many take under a minute.",
        "Repeat runs: Title Update 1.5.0 fixed a bug that showed when \"completing a contract for a second time\", so contracts can be repeated. No source confirms that repeats count toward the 40. Watch the progress in the game's achievement menu after a repeat; if it does not rise, switch to a new contract.",
        "The Pirate's Fortune Miyuki contracts may also count; unconfirmed. The launch-era bug report (Insider Gaming, Aug 2024) predates the Steam release.",
      ] },
    outlaws_ach_13: { cat: "syndicate" },
    outlaws_ach_14: { cat: "syndicate" },
    outlaws_ach_15: { cat: "syndicate" },
    outlaws_ach_16: { cat: "syndicate" },
    outlaws_ach_17: { cat: "syndicate" },
    outlaws_ach_29: { cat: "syndicate", flag: "space" },

    // ---------------- Kay and Nix in combat ----------------
    outlaws_ach_3: { cat: "combat", flag: "skill" },
    outlaws_ach_4: { cat: "combat" },
    outlaws_ach_24: { cat: "combat", flag: "grind",
      tip: [
        "When an enemy drops a weapon (for example a stormtrooper's E-11), hold the Nix command (L1 on PlayStation, Nix Mode Q on PC by default), aim at the weapon and give the fetch order. Kill enemies with it (PowerPyx). Nix also fetches from weapon racks.",
        "Kills with any fetched weapon count, and the count is cumulative (Insider Gaming). Ammo is limited, so fetch again from the next body.",
        "Rooster's Can I Try That? lets Kay use high-tier Imperial weapons and I Like This Thing adds 25% ammo to pickups (PC Gamer); neither is stated as required.",
        "At launch the counter under-recorded and one tester needed almost twice the kills (Insider Gaming, Aug 2024). No source says whether the count carries across save files.",
      ] },
    outlaws_ach_25: { cat: "combat", flag: "grind",
      tip: [
        "Hold the Nix command (L1 on PlayStation, Nix Mode Q on PC by default), point at an enemy and give the attack order. Nix jumps on the face (PowerPyx).",
        "The catch: do not take the takedown prompt while Nix is on the face. Let the animation finish; the enemy is then blinded, and only that counts. Make sure Nix attacks rather than distracts (Insider Gaming).",
        "Farm: you can repeat it on the same enemy until it pops (PowerPyx, Insider Gaming). No source says whether the count carries across save files.",
      ] },
    outlaws_ach_28: { cat: "combat", flag: "skill",
      tip: [
        "Unlock Fast-Talk first. It sits in Bram's tree (the bartender, open from the start on Canto Bight). PowerPyx lists the challenges as 3 takedowns on distracted enemies (Nix distracts them) and 5 melee kills. Insider Gaming calls the unlock Subterfuge; PowerPyx, GamesRadar+ and PC Gamer all place Fast-Talk under Bram.",
        "Use: walk into a restricted area. When an enemy spots you and the alert icon shows, look at them and press the prompt (R3 on PlayStation, E on PC by default) in the short gap before they turn hostile (GamesRadar+).",
        "Then kill them at once: the stun shot (R1 on PlayStation, Stun Blaster F on PC) drops them in one hit at short range (PowerPyx). Running or other actions end Fast-Talk (GamesRadar+), so make the stun shot your first move. It recharges slowly, so space out attempts.",
        "Keep Talking (also Bram) spreads Fast-Talk to every nearby enemy; follow with Adrenaline Rush to drop several in one go (GamesRadar+). Fast-Talk does not work in stealth sequences where combat is not allowed.",
      ] },

    // ---------------- Exploration and activities ----------------
    outlaws_ach_5: { cat: "explore" },
    outlaws_ach_6: { cat: "explore" },
    outlaws_ach_7: { cat: "explore" },
    outlaws_ach_8: { cat: "explore" },
    outlaws_ach_9: { cat: "explore" },
    outlaws_ach_11: { cat: "explore" },
    outlaws_ach_18: { cat: "explore" },
    outlaws_ach_19: { cat: "explore" },
    outlaws_ach_20: { cat: "explore" },
    outlaws_ach_21: { cat: "explore" },
    outlaws_ach_22: { cat: "explore" },
    outlaws_ach_23: { cat: "explore" },

    // ---------------- Slicing and lockpicking ----------------
    outlaws_ach_36: { cat: "infiltrate", flag: "grind" },
    outlaws_ach_37: { cat: "infiltrate", flag: "grind" },
    outlaws_ach_38: { cat: "infiltrate" },
    outlaws_ach_39: { cat: "infiltrate", flag: "grind" },

    // ---------------- Trailblazer and space ----------------
    outlaws_ach_26: { cat: "space", flag: "space", wide: true, missable: false,
      tip: [
        "Four syndicate capital ships, each a separate kill: Hutt SRX-T Manta and Pyke B84-Viper in Tatooine orbit, Ashiga B84-Viper in Kijimi orbit, Crimson Dawn SRX-T Manta in Toshara orbit. Kill each one without the hull taking damage. Shield damage is fine, but PowerPyx says to never let the shield go down: once it is depleted, that ship no longer counts and you need a new one. There is no progress counter (Trophies Hunter).",
        "Spawns are chance-based. If a ship does not show, approach the planet until landing starts, cancel, and fly back; or go to the spot straight after the jump into orbit (Game8). Title Update 1.5.0 fixed capital ships not spawning.",
        "Reputation: PowerPyx and Trophies Hunter commenters say to hold Good reputation or better with each syndicate, so the ship does not open fire as you approach. Insider Gaming says \"Good or lower\". Good is the setting both cover. One player reports a reputation-loss message after the kill.",
        "Kit: fully upgrade the Trailblazer first. Game8 recommends the CM-2 Arana cluster missiles to clear escorts and says to hit the shield generator first. Trophies Hunter recommends the PT-240 proton torpedoes. Back off and let shields recharge; repair with D-pad down (F on PC).",
        "Ramming: PowerPyx suggests ramming kills; Insider Gaming says any collision damages the hull. A TrueAchievements guide quoted on Trophies Hunter says ramming hull damage did not break progress, and several players say to turn collision damage off in the settings first. Sources disagree, so prefer weapons.",
        "Save in orbit before each attempt and reload if the hull takes a hit (Trophies Hunter). One player reports Story difficulty reduces incoming damage.",
      ],
      steps: [
        "Fully upgrade the Trailblazer (cannons, missiles, turret, engines, shield, hull)",
        "Check reputation: Good or better with Hutts, Pykes, Ashiga and Crimson Dawn",
        "Tatooine orbit, Battle Aftermath: Hutt SRX-T Manta (left/above per PowerPyx and Insider Gaming; Game8 says east, VULKK south; sources disagree)",
        "Tatooine orbit, Battle Aftermath: Pyke B84-Viper (right side; VULKK says north or northwest); the two can spawn in place of each other",
        "Kijimi orbit: Ashiga B84-Viper, in the nebula southeast of Nebula Core (Game8), between Nebula Core and Pilot's End (Insider Gaming); VULKK says southwest of the Nebula Core label",
        "Toshara orbit: Crimson Dawn SRX-T Manta, south of Renpalli Station (Game8); often seen when you arrive from another planet",
      ] },
    outlaws_ach_27: { cat: "space" },
    outlaws_ach_30: { cat: "space", flag: "skill",
      tip: [
        "Unlock the Loop Maneuver in Rooster Trace's tree (the Mercenary). Its challenges: defeat 6 TIE Interceptors, defeat 12 enemy ships, and finish a space smuggling contract (PowerPyx, Insider Gaming).",
        "Damage an enemy ship to low health. Let it pass you or sit on your tail, then tap L1 + R1 together on PlayStation (the Loop Maneuver, a 180-degree turn; Space on PC by default). Holding instead does the 360-degree Top Roll. Insider Gaming says the Top Roll is also needed (unconfirmed). The loop puts you behind it; shoot it down at once (PowerPyx).",
              ] },
    outlaws_ach_31: { cat: "space", flag: "space" },
    outlaws_ach_32: { cat: "space", flag: "space",
      tip: [
        "Kills count only inside the nebula clouds in Kijimi orbit: the reticle blurs and missiles cannot lock. The clearer Nebula Core does not count (PowerPyx). Insider Gaming says the hyperdrive icon turns red when you are inside.",
        "Scan (R3 on PlayStation, V on PC by default) to find ships in the fog. Insider Gaming suggests raising your Wanted level for more Imperial ships to shoot.",
        "At launch the counter dropped kills and one tester needed nearly 20 (Insider Gaming, Aug 2024). Keep fighting past 10 if it does not pop.",
      ] },

    // ---------------- Speeder ----------------
    outlaws_ach_33: { cat: "speeder" },
    outlaws_ach_34: { cat: "speeder" },
    outlaws_ach_35: { cat: "speeder", flag: "skill" },
  },
};
