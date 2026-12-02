// Guide data for the Roboquest tracker.
// Sources:
//   Steam patch notes (https://store.steampowered.com/news/app/692890): Super Patch-Notes (v1.3,
//     2024-06-06), Endless Patch-Notes (v1.5, 2024-11-27) and its "LIVE NOW" post, Hotfixes 1.5.1/1.5.2,
//     Mid-January Patch (2025-01-16), "The End of the Journey" (2025-05-07: no more content updates),
//     Multiplayer Hotfix (2026-03-25: fixes the session ID error that blocked co-op).
//   Roboquest wiki (https://roboquest.wiki.gg): Gadgets, Unlockables, Bosses, Difficulty, Basecamp,
//     Guardian, Ranger, Engineer, Elementalist, Superbot, Neutral Perks, Buyable Items.
//   Steam guides (claims are backed by a second source or credited to the guide in the tip):
//     Jakapoa, "Roboquest Achievement Guide" (updated 2024-11-27)
//       https://steamcommunity.com/sharedfiles/filedetails/?id=3077089960
//     kaidenSgamer, "How to unlock super bot" (updated 2025-09-18)
//       https://steamcommunity.com/sharedfiles/filedetails/?id=3262933524
//     "Data-Log Locations" (2023, before Harmony Square)
//       https://steamcommunity.com/sharedfiles/filedetails/?id=3081341874
//     Bas1k, Endless mode guide (Russian, 2024-11-30)
//       https://steamcommunity.com/sharedfiles/filedetails/?id=3374532172
//   PSTHC trophy guides for the PS5 port, version 1.003.000 (2026-03):
//     https://www.psthc.fr/unjeu/roboquest-ps5/guide-trophees-dlc1.htm (Super Update)
//     https://www.psthc.fr/unjeu/roboquest-ps5/guide-trophees-dlc2.htm (Endless Update)
//   GamesFuze: https://gamesfuze.com/guides/roboquest-how-to-get-all-power-crystals/
//     https://gamesfuze.com/guides/roboquest-how-to-open-all-locked-doors-guide/
//     https://gamesfuze.com/guides/roboquest-tips-tricks-for-guardian-iv-difficulty/
//   Steam discussions, app 692890, threads 4343238688636844281, 4348869643731036908,
//     4343239199136246560, 7404569601246980818, 4520009057931378075, 4343238688638045270,
//     7404569763076645541, 4035852333634150096, 4035852333642125232, 4355620416675938193,
//     4692280570914339931, 4633737354676330984, 4137186960642237882, 4633737354676346206,
//     597391023313841361, 3954784199557794403, 4036976577927205499, 560232227703637450,
//     3765607455777003033 (developer: nothing is permanently missable).
// Current build: the Mid-January 2025 patch plus the March 2026 multiplayer hotfix. The developer
// ended content updates in May 2025, so the Endless Update (v1.5) is the last rework.
// Keys are lower-case Steam API names. Achievements without a tip show Steam's description.
// Class names: MAGUS = Elementalist, SENTINEL = Ranger.
// Flags (one per card): "quest" (multi-run unlock chain), "run" (single-run condition),
// "g4" (Guardian 4 difficulty), "coop" (needs a Brobot).
//
// Unlock chain (checklist on the Superbot card): 6 Power Crystals -> Grappling Hook (Haven City)
//   -> Harmony Square run (Bow Tie, Captain Mc Slice) -> later run: Alfred in Aqua Station
//   -> same run: Superbot on the Moon -> talk to him at Basecamp.
// Stacking plan (also on the Hardened Guardian card): pair each class finish with its class challenge
//   on Discovery; one Endless run covers all four Endless goals plus level 15; one G4 run with S on
//   every level gives Hardened Guardian, Ultimate Guardian and Perfect Run together.
window.GUIDE = {
  appid: "692890",
  title: "Roboquest",
  titleAccent: "quest",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from the Roboquest wiki (wiki.gg), Steam patch notes, Steam community guides and discussions, PSTHC trophy guides and GamesFuze.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#d9480f", accent2: "#0c8599" },
    dark: { accent: "#ff9254", accent2: "#3bc9db" },
  },
  flags: {
    quest: { label: "Multi-run unlock chain", tone: "accent" },
    run: { label: "Single-run condition", tone: "accent2" },
    g4: { label: "Guardian 4 difficulty", tone: "accent" },
    coop: { label: "Needs a Brobot (co-op)", tone: "accent2" },
  },
  highlight: { flag: "quest", label: "Unlock chains left", note: "Crystals, Grappling Hook, Superbot" },
  missables: "Nothing is missable. Unlocks carry over between runs, and a failed timer or run only costs that attempt (the developer and PSTHC both confirm).",
  categories: [
    ["classes", "Classes: unlocks & finishes"],
    ["classch", "Class challenges"],
    ["quests", "Secrets & quests"],
    ["collect", "Collections"],
    ["limits", "Stat limits in one run"],
    ["skill", "Guardian 4 & rank"],
    ["endless", "Endless Mode"],
    ["coop", "Co-op"],
    ["events", "Bosses, bombs & quick tricks"],
    ["grind", "Counters"],
    ["story", "Story"],
  ],
  achievements: {
    // ---------- Classes: unlocks & finishes ----------
    commando_unlock: { cat: "classes" },
    engineer_unlock: { cat: "classes" },
    recon_unlock: { cat: "classes" },
    sentinel_unlock: { cat: "classes" },
    magus_unlock: { cat: "classes", flag: "quest", wide: true, missable: false,
      tip: ["The Elementalist sits behind a 6-digit code door in the Energy Center starting area. The code comes from a lab behind a key door in the Energy Center mid safe area.",
            "Bring fire, cryo and shock damage. Weapon affixes count, and so do Engineer elemental upgrades. Chef Paul and the Jigsaw Box corrupted item can reroll affixes (Jakapoa's guide).",
            "Write down each digit as it appears. GamesFuze says you can gather the parts over several runs."],
      steps: [
        "Get the Tech Room Key: press the 4 laser buttons in the Ruins tunnel (see the Crystal Claimer card). It opens the Fields checkpoint door",
        "In Fields, open the mid safe area doors to Doom Gardens: one key plus 25 Powercells",
        "Clear Doom Gardens before its timer runs out, then pick up the Tech Lab Key in the next area",
        "In the Energy Center mid safe area, open the lab with the Tech Lab Key",
        "The lab screen shows 2 of the 6 digits. Hit the orb with fire, cryo and shock damage to reveal the other 4",
        "Enter the full code on the locked door in the Energy Center starting area. If you cannot walk back to it, enter it at the start of Energy Center on your next run",
        "Grab the Prismatic Cell inside. The Elementalist unlocks (a data-log and the Blue Ticket are in the same area)",
      ] },
    superbot_unlock: { cat: "classes", flag: "quest", wide: true, missable: false,
      tip: ["The quest needs the Grappling Hook, and the Grappling Hook needs all 6 Power Crystals. Get the crystals first.",
            "The achievement pops only when you talk to Superbot at Basecamp, after his cutscene. One player handed over the battery and saw no achievement; replies said to talk to Superbot at Basecamp. Sources place him on top of the start van near the START sign (PSTHC) or on a roof near the crystal generator (Steam).",
            "Alfred sits in the Aqua Station safe area, frozen in ice (wiki, GamerJournalist, Steam players). Reach Aqua Station through the Quarry.",
            "No source says whether the battery survives a failed run. Play the battery run on Discovery."],
      steps: [
        "Claim all 6 Power Crystals (checklist on Crystal Claimer Gold). One player says they must all be active at Basecamp before the hook cave opens (unconfirmed)",
        "Haven City: enter the orange secret area and climb into the small cave above the Harmony Square door. Take the Grappling Hook",
        "Same run or later: in Haven City, kill all 4 Goliaths (big red map markers) and reach the orange door within 22 minutes of total run time",
        "Harmony Square: in the safe room before the boss, go up through the hole in the ceiling (Pogo Stick, Jetpack or Grappling Hook). Take the Battery Bow Tie",
        "New run, Grappling Hook equipped: take Canyons, Quarry, Aqua Station and find Alfred in the Aqua Station safe area. Melt his ice with burn damage if he is frozen, then give him the Bow Tie (Butlers Never Die). He gives you Superbot's battery",
        "Same run: on the Moon, give the battery to the slumped robot on the stairs before IRIS's door",
        "Beat IRIS, return to Basecamp and talk to Superbot. Watch the cutscene",
      ] },
    guardian_finish_game: { cat: "classes" },
    commando_finish_game: { cat: "classes", flag: "run",
      tip: "Play on Discovery; Jakapoa's guide recommends it for every class finish. Go for Special Delivery in the same run." },
    engineer_finish_game: { cat: "classes", flag: "run",
      tip: "Discovery works. Carry Buddybot all run to also get Best Buddy Forever, and go for For the Swarm! on the way. Drones and Buddybot draw fire; GamesFuze recommends this setup even for Guardian IV." },
    recon_finish_game: { cat: "classes", flag: "run",
      tip: "Discovery works. Do Sushi Master in the Canyons at the start of the same run." },
    sentinel_finish_game: { cat: "classes", flag: "run",
      tip: "The Ranger. Discovery works. In the same run: take the Oasis timed door for The Rift (Faster Than Light), then build Javelin damage for Bot Skewer." },
    magus_finish_game: { cat: "classes", flag: "run",
      tip: "The Elementalist; unlock it first (see its card). Discovery works. Build Comet damage for Final Flash in the same run." },
    superbot_finish_game: { cat: "classes", flag: "run",
      tip: ["Superbot cannot pick up weapons. He eats them to heal, and his arm cannon is the weapon you upgrade. Sunglasses switch off; the Grappling Hook and Hero Cape are always on (PSTHC).",
            "Play on Discovery. PSTHC advises having the Workshop upgrades that make Max's friendly bots appear, so you can upgrade the arm. Try Hero Landing in the same run."] },

    // ---------- Class challenges ----------
    commando_multi_rocket: { cat: "classch", flag: "run",
      tip: "Works on any difficulty at the start of a run. Outside the Canyons starting area, find 3 Small Bots, weaken them with the Fox Gun, wait for them to bunch up, then fire one Rocket into the group. A Starter Boost pick of rocket damage or radius helps (Jakapoa's guide)." },
    engineer_summon: { cat: "classch", flag: "run",
      tip: ["Have 5 friends out at once as the Engineer. Deploy both drones, then place Buddybots as fast as you can.",
            "A Fantastic Buddybot has two charges and a shorter cooldown, so a third goes down before the first expires. Upgrade it behind the Oasis waterfall door. The Family Swarm perk adds a third drone, so two Buddybots then suffice. A Kangaroo Sentry with turret charges also works (Jakapoa's guide)."] },
    guardian_ammo: { cat: "classch", flag: "run",
      tip: ["Guardian's passive already gives +25% magazine (wiki). Add +50% more: take the common upgrade Size Matters (+25% ammo, wiki) twice if it stacks (no source confirms), or pick up the corrupted item Bag, which Jakapoa's guide lists at +50%.",
            "Jakapoa's guide says the Big Mag weapon affix does not count. Sources name no other route."] },
    guardian_hammer: { cat: "classch", flag: "run",
      tip: ["Diggy Mole is one of three random Act 1 bosses, at the end of the Oasis, Ruins or Quarry. Bonk Hammer is a Guardian perk that turns Bash into the hammer. Perks come at levels 2, 4, 7 and 10, so you need it offered by the first boss. Lottery Ticket rerolls and the Max-imum Engineering perk choice (Workshop) raise the odds.",
            "The killing blow must be a Bonk Hammer hit. Drop Diggy low with guns, then bonk. Avoid burn and other damage over time: Diggy keeps taking it underground, and one player lost the kill to a burn tick. Some players needed several tries, and one used the hammer for the whole fight.",
            "If the first boss is Billy Boom instead, do Oopsie... in that run."] },
    recon_multi_slash: { cat: "classch", flag: "run",
      tip: "Do it in the Canyons, where weak enemies crowd. Drop Pawns below about half health, build up to an Overslash (+200% damage) and hit 3 at once. The Cutlass upgrade adds 35% melee damage (Jakapoa's guide)." },
    sentinel_javelin_damage: { cat: "classch", flag: "run",
      tip: ["Javelin damage grows 25% per level, so aim late in the run. Stack Feral Patience (+75% on the next Javelin after Stealth or 3 s without throwing), Sharpened Spear (crit), Hunter's Mark: Impale (+50% on marked targets) and Giant's Bane (+25% on elites, Goliaths and bosses). Sunglasses add 30% damage.",
            "Throw it at a marked Goliath or boss weak point. Players disagree on whether multi-target hits add up; one big single hit is the safe goal."] },
    magus_meteor_damage: { cat: "classch", flag: "run",
      tip: ["One damage number must exceed 1,000. Two hits of 700 do not count (Steam discussion and Jakapoa's guide).",
            "Comet gains 25% damage per level, and Jakapoa reports 2,000+ per Comet by the end of the game. Take Critical Burst and its Turbo Ray upgrade: Comet becomes a beam that crits weak points at 1.5x. Use Trinity before Comet for perks that boost the next Comet. Aim at a boss weak point in Act 3."] },
    superbot_herolanding: { cat: "classch", flag: "run",
      tip: "Superbot always has the Hero Cape. Jump, then press Crouch in the air to stomp. Damage grows with fall distance, and the stomp also hits low-flying bots. Retreat so enemies chase you into a tight group, then land in the middle. The Big Stomp upgrade adds 25% radius. Skip the Canyons; later levels have bigger groups (PSTHC)." },

    // ---------- Secrets & quests ----------
    loot_sword: { cat: "quests", flag: "quest", missable: false,
      tip: ["Captain Mc Slice is in Harmony Square. To open its door, kill all 4 Goliaths (big red map markers) in Haven City and reach the orange area within 22 minutes of total run time. Miss either and the door stays shut for that run only.",
            "In the Harmony Square starting area, climb to the upper part (Pogo Stick, Jetpack or Grappling Hook) and enter the recess. The sword and a data-log are at the back.",
            "For the timer: skip corrupted levels. One player suggests Quarry, Aqua Station, Waste Station, Haven City as the shortest route. Lower difficulty makes it easier."] },
    alfred_reboot: { cat: "quests", flag: "quest", missable: false,
      tip: ["Give Alfred Beauregard his Battery Bow Tie, with the Grappling Hook unlocked. PSTHC calls the hook mandatory; a Steam player says Alfred's last secret needs the hook and the Bow Tie.",
            "Get the Bow Tie in Harmony Square (see the Superbot card), then start a new run. Alfred sits in the Aqua Station safe area (route: Canyons, Quarry, Aqua Station); melt his ice with burn damage if he is still frozen.",
            "This is step 5 of the Superbot unlock."] },
    loot_buddybot: { cat: "quests" },
    legendary_buddybot: { cat: "quests" },
    legendary_equip: { cat: "quests" },
    finish_game_buddybot: { cat: "quests", flag: "run",
      tip: "Keep Buddybot in a weapon slot until IRIS dies. Boss area attacks kill the placed bot, so carry a strong main weapon. Play on Discovery, ideally as the Engineer to stack For the Swarm! and the Engineer finish." },
    loot_shovel: { cat: "quests" },
    fields_portal: { cat: "quests" },
    quarry_detonator: { cat: "quests" },
    level_corrupted_discovered: { cat: "quests" },
    slim_powercell: { cat: "quests" },

    // ---------- Collections ----------
    compendium_full: { cat: "collect", flag: "quest", wide: true,
      tip: ["Fill every Museum page. Leonardo Brushido sells cards for things you have met but not carded. Weapon cards come from takedowns with each weapon; a star under the weapon in the HUD shows you own its card.",
            "Some entries need other modes: the Security Rover spawns only in Endless Mode with the Singularity \"Angry Rovers\". A few Bazaar items appear mostly in co-op. One player joined co-op and disconnected after the run started; the items still showed up in shops."],
      steps: [
        "All gadgets and Bazaar items (some items show up mostly in co-op)",
        "Every weapon card, including Captain Mc Slice (Harmony Square)",
        "Robo-Zoo: every enemy and boss. Elites and Goliaths are likelier on Guardian difficulties",
        "Goliath Driller and Goliath Diggler: added in v1.5. Haven City has one of each; players also report them in Endless",
        "Security Rover: Endless Mode with the \"Angry Rovers\" Singularity; it then appears at Leonardo's",
        "Buy any remaining cards from Leonardo Brushido",
      ] },
    log_unlock_bronze: { cat: "collect" },
    log_unlock_silver: { cat: "collect" },
    log_unlock_gold: { cat: "collect", flag: "quest", wide: true,
      tip: ["51 logs unlock it. The 2023 guide lists 51, and the Super Update added 3 more in Harmony Square. Hand logs to Papy Pawn in the Canyons safe area: 5 give the Roller gadget, 35 more give the Metal Detector, which marks unfound logs on your map. Get that first.",
            "Several logs need keys, tickets, the Shovel or all 6 crystals. Some camp and dig-site logs spawn at random; check them across runs. Per-level counts below come from the 2023 Data-Log guide."],
      steps: [
        "Canyons (8): spawn antenna, above the starting door, Buddybot camp, Ruins-route cliff (Ruins Key), Quarry Key dig site, random camp and dig spot",
        "Oasis (6): room behind the waterfall (Buddybot door), Johnny Waterfall ledge, mid safe room, random dig spot",
        "Ruins (6): behind you on entry, dead robot in the secret area, mid safe area rock wall, pipe by a corrupted area",
        "Quarry (5): spawn antenna, room before the boss, hole behind the code door",
        "Fields (5): high behind spawn, duct in the locked tech room, ledge by a corrupted area, random dig spot",
        "Aqua Station (5): vines by the Waste Station door, mid safe room and its exit ledge, near the Energy Center exit",
        "Energy Center (5): behind the code door (lab code), behind the Tech Lab Key door, corridor by the Med Bot, corner before the boss",
        "Haven City (8): Cinema (Red Ticket), Museum (Blue Ticket), Stadium (Green Ticket), secret area (all 6 crystals) and outside it, spawn room top",
        "District XIII (3): next to each corrupted area, ledge before the boss",
        "Harmony Square (3, added later): one sits with Captain Mc Slice",
      ] },
    gadget_unlock_bronze: { cat: "collect" },
    gadget_unlock_silver: { cat: "collect" },
    gadget_unlock_gold: { cat: "collect", flag: "quest", wide: true,
      tip: "All 11 gadgets. The wiki lists these; tick off the ones you own.",
      steps: [
        "Explorer Slippers: dig a glowing dig site in the Canyons with the Shovel",
        "Pogo Stick: Quarry, a sad baby bot on the supports above the purple (corrupted) door. Double-jump or rocket-jump up and hug it",
        "Roller: give Papy Pawn (Canyons safe area) 5 data-logs",
        "Hero Cape: Aqua Station safe area, melt Alfred's ice with burn damage and talk to him",
        "Business Briefcase: give Powercells to Wallstreet Slim in the Ruins spawn area, once per run, over several runs",
        "Battery Burger: carry the swimming trunks from the Oasis waterfall room (Buddybot door) to Johnny Waterfall",
        "Cooking Gloves: show Snapshot Sam (Fields safe area) a Blunderbuzz, a Junk Rifle, then a Sheriff's Carbine; progress saves between runs",
        "Sunglasses: finish the game once",
        "Jetpack: take Randy's Nose from the Fusion Core platforming course to Randy Marshmallow in the Haven City Cinema (Red Ticket from The Pit)",
        "Grappling Hook: all 6 Power Crystals, then the cave in the Haven City orange area",
        "Metal Detector: give Papy Pawn 35 more data-logs (40 in total)",
      ] },
    crystal_unlock_bronze: { cat: "collect" },
    crystal_unlock_silver: { cat: "collect", flag: "quest",
      tip: "Three corrupted levels. The Rift, Scrapyard and Doom Gardens are the shortest chain; see the Gold card." },
    crystal_unlock_gold: { cat: "collect", flag: "quest", wide: true, missable: false,
      tip: ["Each crystal sits at the end of a corrupted level. Most of them run a timer (a yellow bar at the top). When it empties, the run ends, and players say the warning is easy to miss. A failed timer costs only that run.",
            "Order matters: the Tech Room Key opens Fields doors, and the Shovel opens The Pit. Steps follow GamesFuze and Jakapoa's guide; GamesFuze predates the 2024 updates."],
      steps: [
        "The Rift (blue): reach the Oasis timed door within 3 minutes of run start. Grab yellow speed orbs, then defuse the bomb at the end",
        "Scrapyard (purple): Ruins tunnel with 4 laser walls. Press 4 buttons: on the wrecked truck, two above the tunnel, one midway inside. The Tech Room Key is here too. Beat the elite gang at the end",
        "Doom Gardens (teal): Fields mid safe area, two doors: a key from outside the Scrapyard door, then 25 Powercells. Timed; kills drop time orbs",
        "The Pit (red): note the 3-digit code beside the Quarry door in the Canyons (it differs per player). Enter it on the Quarry keypad door for the Shovel. Reach the high Pit door with the Pogo Stick, a rocket jump or Recon Blink. Boss: El' Moustiko. The Red Ticket is here",
        "Fusion Core (yellow): Tech Lab Key from the area after Doom Gardens, then buy the Fusion Core key from Heisenbot for 9 Powercells (GamesFuze: he appears once you hold the red crystal). Reach it through Aqua Station. Boss: Duke Nuker. Randy's Nose is on the platforming course",
        "Waste Station (green): a portal that sometimes spawns by the Fields corrupted area, or a hidden ledge in Aqua Station on the Quarry route. Timed, with a bomb at the end; the Green Ticket is here",
      ] },
    basecamp_full: { cat: "collect", flag: "quest",
      tip: ["Buy every Workshop upgrade with Wrenches. Tiers open as you buy upgrades in the tier below. Jakapoa's guide says you also need all Power Crystals; no other source confirms that.",
            "Save Wrenches: unlock Endless Mode by clearing Guardian 1 instead of paying for the portal."] },

    // ---------- Stat limits in one run ----------
    armor_max: { cat: "limits", flag: "run",
      tip: ["The cap is +60% armor. Engineer reaches it most easily: Elemental Suit at full charge (+28%), its upgrade that raises that to 36% (+8%), a Scrap Snacks upgrade (+12% while it runs) and Frontliner near enemies (+16%).",
            "Items add more: Shell (+12%), Avocado (+12%), Carnival Mask (+4%). Each weapon with the Armored affix adds 8%. A player reached 60% on Recon with Cutlass: Alacrity, Happy Slice: Thick Skin, Tactical Rush: Kevlar Pad and Close Combat: Frontliner. A player reported two Guardian armor upgrades broken in December 2024."] },
    movespeed_max: { cat: "limits", flag: "run", missable: false,
      tip: "Jakapoa's guide gives the cap as +70%, with The Rift's speed orbs stacking to 55% and the Ranger's Stealth adding 15% (wiki); no second source confirms the numbers. Players also use the Roller gadget and sprint along rails. Play Ranger, reach the Oasis timed door within 3 minutes, collect orbs, then use Stealth. Missing the door costs only that run." },
    max_level_reached: { cat: "limits", flag: "run",
      tip: ["Easiest in Endless Mode, where you level faster; it comes with Overperked (perk at level 15).",
            "In a normal run, Jakapoa's guide says you must clear at least 8 levels fully. Its 10-level route: Canyons, Ruins, Scrapyard, Fields, Doom Gardens, Aqua Station, Energy Center or Fusion Core, Haven City, District XIII, the Moon."] },
    items_equipped: { cat: "limits", flag: "run",
      tip: "You need not buy 15 items. Free sources (Jakapoa's guide): Max's chests carry items once you buy the Max's Furnitures upgrade; each level's corrupted chest; Johnny Waterfall gives one free Fantastic item per run after the swimming trunks; opening every Haven City location adds 3 chests. Take the longest route." },
    powercells_spent: { cat: "limits" },

    // ---------- Guardian 4 & rank ----------
    finish_game_diff_max: { cat: "skill", flag: "g4", wide: true,
      tip: ["Each win unlocks the next difficulty: Hard, then Guardian 1, 2, 3 and 4. Clearing Guardian 1 also repairs the Endless portal (PSTHC).",
            "Builds players recommend: summoner Engineer (drones plus Buddybot draw fire), Ranger, or Commando with missiles. Equip the Sunglasses (+30% damage, -25% health). Fight from rooftops with the Grappling Hook; enemies struggle to reach you. A Steam player confirms the achievement counts in co-op.",
            "Plan: go for an S on every level in this run. That earns Hardened Guardian, Ultimate Guardian and Perfect Run together."],
      steps: [
        "Discovery runs: one per class finish, each with its class challenge. Unlock the Elementalist and Superbot first (their checklists)",
        "Climb Hard, then clear Guardian 1, which repairs the Endless portal for free",
        "Endless run: Overperked, level 15, Evolution, BOOSTER!, then die for Endless Journey",
        "Climb Guardian 2 and 3 to Guardian 4",
        "Guardian 4 with an S on every level: Hardened Guardian, Ultimate Guardian and Perfect Run",
        "With a partner: any finish together gives The Power of Friendship",
      ] },
    finish_game_diff_max_rank_s: { cat: "skill", flag: "g4",
      tip: ["Rank comes from XP and time per level. XP comes from kills, and big enemies give more; a bar under the minimap shows your XP rank. Kill almost everything and move fast. Leaving through a secret exit counts only the enemies possible up to there (Jakapoa's guide).",
            "\"S average\" works out to an S on every level: players with one A among S ranks got an A average.",
            "Kill Rovers (high XP) and Shield Beacons first. Jakapoa prefers Canyons, Quarry, The Pit, Aqua Station, Energy Center for the extra chests. One player cleared it as Engineer in 29 minutes."] },
    finish_game_rank_s: { cat: "skill", flag: "run",
      tip: "Needs an S on every level (see Ultimate Guardian); any difficulty counts. A lower difficulty makes the speed easier. A G4 run with all S ranks unlocks this too." },

    // ---------- Endless Mode ----------
    endless_unlock: { cat: "endless",
      tip: "Clear Guardian 1, or repair the portal at Basecamp with Wrenches. It costs 120 Wrenches (v1.5 patch notes and players; the launch post's 100 was a typo). Clearing G1 keeps your Wrenches for Home Sweet Home." },
    endless_death: { cat: "endless",
      tip: "Get knocked out in an Endless run. Finish the other Endless goals first, then die." },
    endless_mutator: { cat: "endless", flag: "run",
      tip: ["You gain a Singularity after each duo-boss fight, every second level (2, 4, 6 ...). Beat the duo boss on level 12 for the sixth. Glitches from other levels do not count.",
            "Read each Singularity; they stack and can wreck a build even on Discovery. Bosses after level 12 get lava and pits again (Bas1k)."] },
    endless_upgrade: { cat: "endless", flag: "run",
      tip: "Once you hold every perk and upgrade, level-ups offer Boosters instead. PSTHC says the first comes at player level 26; Bas1k got it around stage 12. Pick any." },
    endless_perks: { cat: "endless", flag: "run",
      tip: "Endless gives perks at levels 2, 4, 7, 11 and 15, so reach level 15. Normal runs stop at 4 perks, so only Endless works (PSTHC)." },

    // ---------- Co-op ----------
    brobot_join: { cat: "coop", flag: "coop",
      tip: "Join another player's game; do not host. Use the Brobot Lounge at Basecamp: Quickplay matches strangers, or Join By ID. The March 2026 hotfix fixed the session ID error that blocked many players." },
    brobot_rebooted: { cat: "coop", flag: "coop",
      tip: "When your partner drops to 0 health, interact with them to reboot them. A downed Brobot can also reboot on their own after a while, so get there fast." },
    finish_game_multi: { cat: "coop", flag: "coop",
      tip: "Finish a run with a partner. Discovery is easiest. Stack it with Field Mechanic, or with a G4 S-rank run (it counts in co-op)." },

    // ---------- Bosses, bombs & quick tricks ----------
    billy_explosion: { cat: "events", flag: "run", missable: false,
      tip: "Billy Boom is a random Act 1 boss. Stand close: a bar under his health fills, and at full he explodes and knocks you out at once, which ends a solo run. Use a throwaway run; if the boss is Diggy Mole instead, go for Whack-A-Mole." },
    defuse_bomb: { cat: "events", flag: "run", missable: false,
      tip: ["Bombs wait at the end of The Rift and the Waste Station. Defusing takes just under 3 seconds. Jakapoa's guide says to start holding Interact when the timer shows 3.7 to 3.5 seconds.",
            "If the timer reaches zero, the planet explodes and the run ends. Try it in The Rift, 3 minutes into a run, so a miss costs little."] },
    wonkabar_trigger: { cat: "events", flag: "run",
      tip: "Bazaar Bob sometimes sells the Wonka Bar. Each purchase has a 25% chance to pay out 20 Powercells (wiki). Buy it every time you see it; some players needed 15 or more." },
    untouched_boss: { cat: "events" },
    headbonk_straight: { cat: "events" },
    bus_jump: { cat: "events" },
    canyon_death: { cat: "events",
      tip: "Die in the Canyons, the first level. Do it in a run you would abandon anyway." },
    language_french: { cat: "events",
      tip: "Options > Game > Language > French, then switch back." },

    // ---------- Counters ----------
    boss_takedown_bronze: { cat: "grind" },
    boss_takedown_silver: { cat: "grind" },
    boss_takedown_gold: { cat: "grind" },
    damage_dealt_bronze: { cat: "grind" },
    damage_dealt_silver: { cat: "grind" },
    damage_dealt_gold: { cat: "grind" },
    enemy_destroy_bronze: { cat: "grind" },
    enemy_destroy_silver: { cat: "grind" },
    enemy_destroy_gold: { cat: "grind",
      tip: "Cumulative. Endless levels are shorter and packed with enemies, so the Endless run adds a lot." },
    powercell_gather_bronze: { cat: "grind" },
    powercell_gather_silver: { cat: "grind",
      tip: "Cumulative; it comes with normal play. Business Briefcase gives 1 Powercell per level-up." },
    powercell_gather_gold: { cat: "grind",
      tip: "Cumulative; 2,000 Powercells. Business Briefcase gives 1 per level-up." },
    wrench_gather_bronze: { cat: "grind" },
    wrench_gather_silver: { cat: "grind" },
    wrench_gather_gold: { cat: "grind",
      tip: "Cumulative; gathered, not held. Hard and Guardian difficulties give bonus Wrenches per level (wiki: 1 on Hard, 2 on Guardian)." },

    // ---------- Story ----------
    act1_completed: { cat: "story" },
    act2_completed: { cat: "story" },
    act3_completed: { cat: "story" },
    finish_game: { cat: "story" },
  },
};
