// Guide data for the Middle-earth: Shadow of War tracker.
// Keys are lower-case Steam API names, so Steam unlocks match exactly.
// `steps` become a per-achievement checklist saved in the browser.
// `flag` marks planning concerns: nemesis setups, online servers, and the two
// story expansions (The Blade of Galadriel, The Desolation of Mordor).
// Version: the public Steam build is 3095001, last updated 5 Sep 2018 (SteamCMD
// info API). The last patch notes in the Steam news feed are v1.20 (15 Aug 2018).
// Update v1.18 (17 Jul 2018) removed the Market and shortened the Shadow Wars;
// tips below follow the post-1.18 game.
// Sources:
//   https://www.powerpyx.com/middle-earth-shadow-of-war-trophy-guide-roadmap/ (2017, base game, plus comments to 2025)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=2344348792 (Cynic 0055, 100% guide incl. DLC, updated 2026)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=2641513606 (All Achievements & Roadmap, 2022-2024)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=1447994657 (Desolation of Mordor gold rating run)
//   https://www.gamepressure.com/middle-earth-shadow-of-war/trophies-and-achievements/zda417
//   https://gameranx.com/features/id/150253/article/shadow-of-war-desolation-of-mordor-dlc-all-torvins-gauntlet-upgrades-locations-guide/
//   https://www.exophase.com/game/middle-earth-shadow-of-war-steam/achievements/ (DLC grouping)
//   https://shadowofwar.fandom.com/wiki/Desolation_of_Mordor (and Ratak_the_Lawless, The_Blade_of_Galadriel, Graug, Pit_fight)
//   https://vulkk.com/2018/07/17/shadow-of-war-update-1-patch-notes-17th-july-update/ (v1.18 patch notes)
//   https://wbgamessupport.wbgames.com/hc/en-us/articles/1500002839382-Important-Free-Updates-Coming-to-Shadow-of-War-FAQ-04-02-2018
//   https://wbgamessupport.wbgames.com/hc/en-us/articles/360001099928-How-Do-I-Use-Training-Orders-in-Shadow-of-War
//   https://blog.playstation.com/archive/2018/07/17/the-5-big-changes-coming-to-ps4-action-rpg-middle-earth-shadow-of-war-with-todays-massive-update
//   https://steamcommunity.com/app/356190/discussions/0/1709564118757380082/ (Shadow Wars after v1.18)
//   https://steamcommunity.com/app/356190/discussions/0/6352962504916927198/ (online status, Mar 2024)
//   https://steamcommunity.com/app/356190/discussions/0/3844431603865746065/ (Hydra errors, 2023)
//   https://steamcommunity.com/app/356190/discussions/0/3810656323977130600/ (Training Order bug, 2023)
//   https://steamcommunity.com/app/356190/discussions/0/3387294940189428257/ (GOG version has no online)
//   https://steamcommunity.com/app/356190/discussions/0/1741090847741882692/ (starting the DLCs)
//   https://www.trueachievements.com/game/Middle-earth-Shadow-of-War/walkthrough/4 (Blade of Galadriel; search excerpt only)
//   https://psnprofiles.com/guide/7118-middle-earth-shadow-of-war-the-blade-of-galadriel-story-expansion-dlc-trophy-guide (search excerpt only)
//   https://forum.psnprofiles.com/topic/98951-beware-the-blade-of-galadriel-dlc-glitch/ (search excerpt only)
//   https://www.worthplaying.com/article/2021/1/16/news/123693 (Shadow of Mordor online shutdown, 12 Jan 2021)
//   Steam news for app 356190 (patch notes v1.10-v1.20, Definitive Edition, sales to Nov 2026).
window.GUIDE = {
  appid: "356190",
  title: "Middle-earth: Shadow of War",
  titleAccent: "Shadow of War",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from PowerPyx, Steam community guides and discussions, GamePressure, Gameranx, the Shadow of War Wiki (Fandom), PSNProfiles and TrueAchievements (search excerpts), Exophase, and Monolith / WB patch notes and support FAQs.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#5a4fa0", accent2: "#a86a2a" },
    dark: { accent: "#9a8ad0", accent2: "#d8b85a" },
  },
  flags: {
    setup: { label: "Nemesis setup", tone: "accent" },
    online: { label: "Needs WB online servers", tone: "accent" },
    bog: { label: "Blade of Galadriel (DLC)", tone: "accent2" },
    dom: { label: "Desolation of Mordor (DLC)", tone: "accent2" },
  },
  highlight: { flag: "setup", label: "Nemesis setups left", note: "Army-menu and orc tricks; best before the Shadow Wars end" },
  missables: "Nothing is missable. Endless Siege lets you lose and retake forts after the Shadow Wars, so the fort achievements stay open. A PlayStationTrophies guide lists no Blade of Galadriel missables; PSNProfiles reports a Fixer-recruit and a Lawless glitch, so do those before the DLC finale as insurance. Desolation of Mordor: a death restarts the run, but nothing is lost for good.",
  categories: [
    ["story", "Story and Shadow Wars"],
    ["world", "Exploration and collectibles"],
    ["gear", "Gear, gems and skills"],
    ["army", "Army and fortresses"],
    ["nemesis", "Nemesis setups"],
    ["beasts", "Beasts and mounts"],
    ["online", "Online"],
    ["bog", "The Blade of Galadriel (DLC)"],
    ["dom", "The Desolation of Mordor (DLC)"],
  ],
  achievements: {
    // ---------------- Story and Shadow Wars ----------------
    act1complete: { cat: "story" },
    ratbag1complete: { cat: "story" },
    suladandefeated: { cat: "story" },
    helmhammerhanddefeated: { cat: "story" },
    balrogdefeated: { cat: "story" },
    carnancomplete: { cat: "story" },
    ratbagcomplete: { cat: "story" },
    witchkingmorgul: { cat: "story" },
    gondorcompleted: { cat: "story" },
    bladecompleted: { cat: "story" },
    shadowwarcomplete: { cat: "story", wide: true, missable: false,
      tip: [
        "Finish the Shadow Wars, the Act 4 epilogue of fortress defenses. Update v1.18 (July 2018) cut it down. Two sources (a Steam thread from the day after the patch and the Cynic 0055 100% guide) say it now has 3 stages and 5 defenses (a 2026 thread counts about 4 sieges; the region order has no second source): Cirith Ungol, then Nurnen, then Nurnen, Seregost and Gorgoroth together. The old version had 10 stages.",
        "Returning save: WB's FAQ says a Shadow Wars run already in progress restarted when the update arrived. A save that had finished it stays finished. Optional defenses (Endless Siege) continue after the credits.",
        "Win each defense by killing the assault leaders (PowerPyx). Before each one, open the defense mission to read the attackers' levels, upgrades, strengths and weaknesses, and buy citadel upgrades that counter them; Cynic names the Metal Walls upgrade as essential. Dominate attacking captains and put them in your defense slots. Easy difficulty is fine; no achievement depends on difficulty.",
        "If you lose a defense, the fortress falls and you must retake it. Your overlord gets captured, which also gives a rescue mission (Cynic).",
        "No lockout: PowerPyx (2017) warned that forts lock after the Shadow Wars, but Endless Siege (v1.06, Nov 2017) lets you lose and retake forts afterwards, so The Operative, It Came From Within and Vandal stay available (Steam threads, 2018 and 2026). PowerPyx also advises doing the nemesis achievements before the end, because most captains end up as your followers; that guide predates v1.18.",
        "Rewards: Servant's Blackened Armor and five Nazgul masks. The Mask of the Fell Rider makes Graug Call summon an elemental graug (v1.18 notes), which may help Rough Rider.",
      ],
      steps: [
        "Level the warchiefs and overlords in every fort; fill all defense slots",
        "Buy citadel upgrades (Metal Walls) in each fortress",
        "Stage 1: defend Cirith Ungol",
        "Stage 2: defend Nurnen",
        "Stage 3: defend Nurnen, Seregost and Gorgoroth",
        "Watch the final cinematic; the achievement unlocks",
      ] },

    // ---------------- Exploration and collectibles ----------------
    gondorartifacts: { cat: "world" },
    shelobcomplete: { cat: "world" },
    purifiedhaedir: { cat: "world" },
    ithildindooropened: { cat: "world" },
    monumentdestoyed: { cat: "world", missable: false,
      tip: "Monuments stand only in enemy-held regions. After the Shadow Wars, lose a fort in an Endless Siege to make an enemy-held region again (Steam threads)." },
    outpostdisabled: { cat: "world" },
    sotpregion: { cat: "world" },
    allbeastbait: { cat: "world" },

    // ---------------- Gear, gems and skills ----------------
    gemforge: { cat: "gear" },
    gemslotsunlocked: { cat: "gear" },
    toptiergemforged: { cat: "gear" },
    equipmentupgraded: { cat: "gear" },
    gearcollected: { cat: "gear" },
    playerskillsunlocked: { cat: "gear" },

    // ---------------- Army and fortresses ----------------
    warupgradesequipped: { cat: "army" },
    warchiefdefeated: { cat: "army" },
    warchiefsspies: { cat: "army", missable: false,
      tip: "Missable at the end of the Shadow Wars, when forts can no longer be lost (PowerPyx)." },
    fortassaultspies: { cat: "army", missable: false,
      tip: "Missable at the end of the Shadow Wars, when forts can no longer be lost (PowerPyx, GamePressure)." },
    captiverescued: { cat: "army" },
    followersupport: { cat: "army" },
    followerkillfollower: { cat: "army" },
    alladvancedrecruitment: { cat: "army" },
    orcarenascomplete: { cat: "army", wide: true,
      tip: [
        "Win all 15 Fight Pit missions: Maggot, Warrior and Champion in each of the 5 main regions. Each tier unlocks after you win the one before. A region's pits open once you hold its fortress; the Minas Morgul pits open after Act 3.",
        "Online pit fights and the Lithlad pits do not count (Cynic 0055; the roadmap guide confirms online ones do not).",
        "Pick a follower who exploits the opponent's weaknesses; check them before you choose. PowerPyx: the AI does badly against Berserkers and shield users.",
        "If your fighter is about to lose, quit the game to desktop before the fight ends; the follower survives and you retry (PowerPyx, GamePressure).",
        "Cheap upgrade path (Cynic): send a weak captain to a Champion fight, let him lose, then dominate the winner. Sometimes a much weaker fighter replaces the listed opponent; beating him still counts.",
        "Levels: Champion opponents start around 35 in Nurnen and reach the 50s in Gorgoroth and Minas Morgul. Sources give slightly different numbers. Winning all three Minas Morgul pits also unlocks the Undying Loyalty upgrade for Death is not the End.",
      ],
      steps: [
        "Nurnen: Maggot", "Nurnen: Warrior", "Nurnen: Champion",
        "Cirith Ungol: Maggot", "Cirith Ungol: Warrior", "Cirith Ungol: Champion",
        "Seregost: Maggot", "Seregost: Warrior", "Seregost: Champion",
        "Gorgoroth: Maggot", "Gorgoroth: Warrior", "Gorgoroth: Champion",
        "Minas Morgul: Maggot", "Minas Morgul: Warrior", "Minas Morgul: Champion",
      ] },
    followerresurrect: { cat: "army",
      tip: [
        "Needs the Raise Dead skill (unlocked at the end of Act 3) and its upgrade Undying Loyalty, which unlocks when you win the Minas Morgul Champion pit (Cynic; PowerPyx says all three Minas Morgul pits). Equip the upgrade.",
        "Then open the Army menu, hover over a dead follower captain's body and choose Resurrect. He returns as undead.",
        "No dead follower? Make one your bodyguard, summon him into a fight he cannot win, and let him die. Do not hit him yourself: he may turn hostile (Bad Boss). Cynic reports the Destroy Followers upgrade does not work, because it leaves no head to raise.",
        "Since v1.18, raised followers no longer lose levels, but they never level up again.",
      ] },
    gruntoverlord: { cat: "army", flag: "setup",
      tip: [
        "1. Let a plain grunt kill you; he becomes a captain. 2. Track his vendetta, beat him and dominate (recruit) him. 3. In a region where you hold the fortress, open the Army menu, command him and swap him with the current overlord (PowerPyx, GamePressure, roadmap guide).",
        "You cannot recruit an orc above your level. Level up or shame him down first.",
        "If the swap option is greyed out, make someone else overlord and try again, or issue the command from the overlord instead (PowerPyx).",
        "Stack it with the recruit-after-three-deaths achievement: let the same grunt kill you three times, recruit him, then promote him (Cynic). Cynic advises promoting him only after you hold the fort; a warchief initiation can kill him.",
      ] },
    contractgang: { cat: "army",
      tip: [
        "The Market and War Chests are gone since v1.18. Training Orders now cost Mirian (v1.18 notes, WB FAQ). Some still come from chests (Spoils of War, online pit fights, community challenges).",
        "Open the Army menu, select a follower, choose Command, then Training Orders. Pick a gang order (Olog, Savage, Defender, Hunter, Archer or Warrior gang, per the roadmap guide) and pay the Mirian. The achievement pops at once.",
        "The follower must not already have a gang (Cynic). Prisoners are not eligible; a follower on a mission is (v1.18).",
        "Known bug (Steam threads, 2023): a free order from a chest can fail with 'cannot connect to Hydra' or 'Data Error'. One player's workaround on PC: drop the internet connection while applying the order, then reconnect without leaving the Army screen; it then charges Mirian. If a gang order fails, buy one with Mirian instead.",
      ] },

    // ---------------- Nemesis setups ----------------
    vendettacompleted: { cat: "nemesis" },
    deaththreatmission: { cat: "nemesis" },
    deathcheater: { cat: "nemesis" },
    derangedshame: { cat: "nemesis" },
    followerkill: { cat: "nemesis" },
    mulitfleecaptain: { cat: "nemesis" },
    feastdestroyer: { cat: "nemesis", flag: "setup",
      tip: [
        "Recruit a follower with the Destroyer advanced class (shown under his name in the Army menu).",
        "Let any orc kill you to create a vendetta mission. Then open the Army menu, command your Destroyer, and pick the orc who killed you. The achievement pops in the menu; you need not play the mission (PowerPyx, roadmap guide).",
        "Cynic: it did not pop on the first try. Order the Destroyer against a different captain, then re-order him against the vendetta orc until it pops.",
      ] },
    dominatenemesis: { cat: "nemesis", flag: "setup",
      tip: [
        "Let the same orc kill you three times, then dominate and recruit him on the fourth meeting.",
        "First turn off Saviors: Options, Gameplay, at the bottom (added in v1.18). Saviors are allies or an Orc Slayer who kill your executioner and spoil the count (PowerPyx comments, Cynic).",
        "Also clear your own followers out of that region, or they may rescue you. Nemesis difficulty makes you go down faster. A captain with the No Chance trait kills you without a counter chance.",
        "Each death levels him up. If he ends above your level, shame him down before you recruit him (Cynic).",
        "Stack: start with a plain grunt, then promote him to overlord afterwards for Vertical Mobility (Cynic).",
      ] },
    captainkillsbloodbrother: { cat: "nemesis", flag: "setup",
      tip: [
        "Find a captain with a blood brother: interrogate worms to reveal captains, then check each orc's details in the Army menu (PowerPyx: the hates tab lists the blood brother).",
        "Reliable method (Cynic, roadmap guide): dominate and recruit both brothers, then order one to fight the other in a pit fight. The achievement pops when one kills the other; it does not matter which.",
        "PowerPyx instead orders one brother to attack the other in a nemesis mission, with the final blow from the captain. Cynic reports players saying the nemesis-mission route did not unlock; prefer the pit fight.",
        "If the brother you want is losing, quit the game before the fight ends and retry.",
      ] },
    betrayfollower: { cat: "nemesis", flag: "setup",
      tip: [
        "Make a follower you do not need your bodyguard, summon him, and strike him with your sword until he turns on you (Cynic, GamePressure).",
        "Avoid executions and heavy attacks: he must betray you before he dies.",
        "Cynic: it did not pop on the first follower; it worked on the second, right after the betrayal speech.",
      ] },

    // ---------------- Beasts and mounts ----------------
    allbeastsridden: { cat: "beasts", wide: true,
      tip: [
        "Ride all 7 beast types. Summoned mounts count (Cynic). Skills: Caragor Rider, Graug Rider, Dragon Rider, and Call Mount with its upgrades Dire Caragor, Graug Call and Dragon Song (Dragon Song unlocks after the Carnan quests).",
        "The three elemental graugs are rare spawns, one per region. A normal graug spawn point can roll an elemental one. Advance time at a Haedir and check again (PowerPyx: often 20-30 tries).",
        "Poison graug (Nurnen): Cynic found it at night in Carnan's forest, southwest of the central Haedir, by riding a loop around the central mountain to reset the spawn (12 loops for him). PowerPyx: look near the Haedirs for two graugs fighting.",
        "Frost graug (Seregost): the frozen lake below the westernmost Haedir, at the ends of the two forks (Cynic). One also bursts through a wall in the Eltariel quest The Scourge.",
        "Fire graug (Gorgoroth): from the southwest Haedir head north past the arena to the crags (Cynic). Cynic also lists one in a Nurnen Shadow of the Past mission (Bellas); a PowerPyx commenter says rides inside those missions count.",
        "Possible shortcut: the Mask of the Fell Rider (a Shadow Wars reward) makes Graug Call summon an elemental graug (v1.18 notes). No source says which element you get or whether it counts here.",
      ],
      steps: [
        "Caragor",
        "Dire Caragor",
        "Graug",
        "Drake",
        "Poison graug (Nurnen)",
        "Frost graug (Seregost)",
        "Fire graug (Gorgoroth)",
      ] },
    drakeskilledwithgraug: { cat: "beasts",
      tip: [
        "Kill a drake while you ride a graug. The killing blow may be a bow shot from the graug's back (Cynic).",
        "Easiest (Cynic): replay the Eltariel quest Fire and Fury from the quest log. Shoot a drake to about half health, summon your graug (Graug Call), mount, and finish the drake with headshots.",
        "Alternative (Cynic): break a wild graug, call your own drake with Dragon Song, mount the graug and shoot the drake down.",
        "Wild drakes (PowerPyx): advance time at the central Nurnen Haedir until one spawns. Headshot it while it breathes fire to force it down. Do not break it in the air or it flees; keep it above half health until it lands.",
      ] },
    captainkilledwitholog: { cat: "beasts",
      tip: [
        "Kill a captain while you ride an olog. Plain ologs hit weakly, so first drop the captain until his health bar almost vanishes; then use only single sword strikes and arrows (PowerPyx).",
        "Shoot an olog in the head with a charged arrow and mount at once. Ram the captain and keep pressing attack. Do not wait: the captain regains some health.",
        "Easier: olog captains count and hit much harder (Cynic, PowerPyx comments). Make an olog follower your bodyguard, summon him next to the weakened target, and ride him; a follower can be mounted straight away. Some players beat their olog bodyguard into betrayal first.",
        "One 2025 comment: set the low captain burning or poisoned and ride an olog when he dies; it counted for that player.",
        "Back up your save before the attempt; it is easy to kill the captain too early.",
      ] },

    // ---------------- Online ----------------
    bountycompleted: { cat: "online", flag: "online" },
    conquestrank: { cat: "online", flag: "online",
      tip: [
        "Reach Captain rank, an online rating of 2,500 (Captain covers 2,500-2,999). The rating adds up the assault and defense strength of your 5 main-region armies. You need not win any online conquest if your armies are strong enough (PowerPyx, Cynic).",
        "Raise it: put high-level orcs in every assault and defense slot, and buy all siege and citadel upgrades. PowerPyx (2017) notes the last defense slot comes from finishing the fight pits. Lithlad does not count (Cynic). PowerPyx (2017, before the Shadow Wars were shortened) passed 2,500 during them.",
        "Check it: pause menu, Online, view rating. Stats update slowly. If the achievement does not pop, sync in the Online screen, play a defense in that region, or finish one online conquest (PowerPyx). Online conquests add 100 for gold, 25 for silver, and cost 25 on a loss (roadmap guide).",
        "Server status (Dec 2026): WB has posted no shutdown in the Steam news feed, which runs to Nov 2026. Players report online working in Mar 2024 (Steam thread) and Sep 2026 (Steam threads of players running Online Vendettas and Conquests; Russian players need a VPN). Shadow of Mordor lost its online on 12 Jan 2021; that shutdown did not cover this game. The GOG version has no online at all.",
      ] },

    // ---------------- The Blade of Galadriel ----------------
    eltarielrecruitfollower: { cat: "bog", flag: "bog",
      missable: false,
      tip: [
        "Story: recruit your first follower as Eltariel in Cirith Ungol, through the quest The Architect, The Thrall or The Bow of Morgoth (Cynic).",
        "Start the DLC from the main menu: Start, then choose The Blade of Galadriel (TrueAchievements excerpt). You must own it; it comes with the Story Expansion Pass, the Season Pass or the Definitive Edition. You need not finish Talion's story first, but the DLC is set after the Shadow Wars and spoils them. v1.18 also added a start point in Minas Morgul for switching campaigns.",
        "Missable risk, sources disagree: PSNProfiles lists this and Problem Solved as missable. A player there says you must recruit BOTH orcs the Fixer sends you after; a failed recruit means the Fixer never joins. The two Steam guides call it unmissable. Keep a save backup before each recruit.",
      ] },
    dlc3mtnpass: { cat: "bog", flag: "bog",
      tip: "Story: complete Eltariel quest 5, The Siege of Cirith Ungol, and defend the fortress (Cynic). Before you move on, beat Cirith Ungol's six Fallen Blades captains for Complete in Defeat. One 2023 comment reports missing this achievement despite finishing the story; the cause is unknown." },
    dlc3snowmtn: { cat: "bog", flag: "bog",
      tip: "Story: complete Eltariel quest 7, Poisoned Ground, in Seregost (Cynic). Beat Seregost's six Fallen Blades captains before you leave." },
    dlc3island: { cat: "bog", flag: "bog",
      missable: false,
      tip: [
        "Story: complete Eltariel quest 8, Like a Thief, and raid the Nurnen fortress (Cynic). Nurnen has only this main quest.",
        "Reported glitch (PSNProfiles excerpt only; a PlayStationTrophies guide and the Steam guides call it unmissable): see Unlikely Alliances. Beat Nurnen's six Fallen Blades captains before you leave.",
      ] },
    dlc3volcano: { cat: "bog", flag: "bog",
      tip: "Story: complete Eltariel quest 10, The Battle for Mordor, in Gorgoroth and defeat the Nazgul twins (Cynic). Do the Lawless before you continue to the final quest (see Complete in Defeat)." },
    dlc3finale: { cat: "bog", flag: "bog", wide: true, missable: false,
      tip: [
        "Story: complete Eltariel quest 11, The Fall of Talion, in Minas Morgul (Cynic). Free roam continues after it (GameFAQs excerpt).",
        "Finish the side goals before this quest: PSNProfiles reports the Lawless can become unobtainable if you beat the DLC first, and a recent forum thread reports that fast travel to Gorgoroth after the story drops you in Minas Ithil.",
      ],
      steps: [
        "Cirith Ungol: recruit your first follower; buy Light Trap (end of the Ranged tree) early",
        "Cirith Ungol: The Siege of Cirith Ungol; beat its 6 Fallen Blades captains",
        "Seregost: Poisoned Ground; beat its 6 Fallen Blades captains",
        "Nurnen: Like a Thief; beat its 6 Fallen Blades captains",
        "Gorgoroth: beat its 6 Fallen Blades captains, then The Lawless",
        "Gorgoroth: The Battle for Mordor (Nazgul twins)",
        "Check 100 blinds and 20 Light Trap hits are done",
        "Minas Morgul: The Fall of Talion",
        "Main game save: Online Conquest in an Eltariel skin (Elven Conquest)",
      ] },
    dlc3gearchallenges: { cat: "bog", flag: "bog", wide: true,
      missable: false,
      tip: [
        "Defeat Ratak the Lawless. His quest appears in Gorgoroth after you beat all 24 Fallen Blades legendary captains: six in each of Cirith Ungol, Seregost, Nurnen and Gorgoroth (Cynic, roadmap guide, Fandom wiki). The Fallen Blades captains often die only to specific methods; read their traits first.",
        "Killing him gives the last piece of the Light Bringer set.",
        "Order risk: PSNProfiles notes a glitch if you beat the DLC before the Lawless, and a recent forum thread reports a post-story fast-travel bug to Gorgoroth. Clearing each region's captains before you move on is optional insurance: a PlayStationTrophies guide does the Fallen Blades after the story and calls nothing missable.",
      ],
      steps: [
        "Cirith Ungol: 6 Fallen Blades captains",
        "Seregost: 6 Fallen Blades captains",
        "Nurnen: 6 Fallen Blades captains",
        "Gorgoroth: 6 Fallen Blades captains",
        "Gorgoroth: The Lawless quest",
      ] },
    dlc3lighttraps: { cat: "bog", flag: "bog",
      tip: [
        "Buy Light Trap, the last skill in Eltariel's Ranged tree (Cynic, roadmap guide). It works mid-combat; an orc only has to trigger the trap.",
        "Cynic felt it took about 40 orcs rather than 20, so keep using it. Start early in Cirith Ungol.",
      ] },
    blindorcs: { cat: "bog", flag: "bog",
      tip: [
        "Blade of Galadriel content: blind 100 orcs as Eltariel. Light attacks blind orcs; hold the light cone (B / Circle on a pad) on enemies for a few seconds (TrueAchievements and PlayStationTrophies excerpts).",
        "Once Might is full, the light blast blinds every orc around you. Cynic recommends the Link upgrade of Light Bolt.",
        "The guides disagree on whether repeat blinds of the same orc count: the TrueAchievements excerpt says yes, the Cynic checklist says 100 different orcs. It came naturally for Cynic during the DLC.",
      ] },
    dlc3onlineconquest: { cat: "bog", flag: "online",
      tip: [
        "Finish an Online Conquest in Talion's main campaign while wearing an Eltariel skin. Needs the Blade of Galadriel DLC and the online servers (see Such Great Heights for server status).",
        "Change the skin in the inventory, then start the Online Conquest at the gate of one of your fortresses (roadmap guide).",
        "No-risk trick (Cynic only): in the Online Conquest screen, open the Friendly Conquest tab and assault your own fortress. Cynic says it counts and costs no orcs.",
        "v1.18 added a Dark Eltariel skin for everyone. No source says whether it counts without the DLC.",
      ] },

    // ---------------- The Desolation of Mordor ----------------
    dlc4canyon: { cat: "dom", flag: "dom", missable: false,
      tip: [
        "Story: complete Baranor quest 2, The Raid (Cynic).",
        "Start the DLC from the main menu (Steam thread); v1.18 also added a start point in Lithlad. You must own it (Story Expansion Pass, Season Pass or Definitive Edition).",
        "Baranor is mortal: a death restarts the campaign from the start. Torvin's upgrades carry over to the next run (Fandom wiki, Cynic). Nothing is lost for good.",
      ] },
    dlc4recon: { cat: "dom", flag: "dom", tip: "Story: complete Baranor quest 3, Infiltration, and scar Takra the Sandspider, the overlord (Cynic)." },
    dlc4rescue: { cat: "dom", flag: "dom", tip: "Story: complete Baranor quest 4, The Circus, and rescue Serka (Cynic)." },
    dlc4oasis: { cat: "dom", flag: "dom", tip: "Story: complete Baranor quest 5, A Warm Welcome, and defend the Oasis (Cynic)." },
    dlc4finale: { cat: "dom", flag: "dom", missable: false,
      tip: [
        "Story: complete the last Baranor quest, The Conquest of Shindram (Cynic).",
        "Plan two runs (Cynic, roadmap guide): run 1 at your own pace for the story, the 9 artifacts and Bombardier; run 2 a speedrun on Nemesis for the gold rating. A death restarts the run, so keep Baranor alive.",
      ] },
    dlc4torvinskills: { cat: "dom", flag: "dom", wide: true, missable: false,
      tip: [
        "Collect all 9 Numenorean artifacts and bring them to Torvin. Torvin gives sketches, not map markers; match the sketch to the spot (Fandom wiki, Gameranx).",
        "Upgrades are permanent and carry over after a death (Fandom wiki, Cynic). Collect them in run 1, early: they include the fire and poison ammo for Bombardier.",
        "Locations below follow the Cynic guide; Gameranx agrees on the count and most spots but names them by upgrade. For the citadel one, Gameranx says it is on the keep after you take the stronghold, while Cynic says climb onto the Marauder Citadel roof.",
      ],
      steps: [
        "Great Huge Spring Smasher: Makhrosh-torgh outpost (southeast), off the side of a stone walkway by stacked crates and tall grass",
        "Integrated Inferno-Hurling Launcher: Tozoshi Zadan outpost (south center), on a cliff ledge under the large stone overhang below the waypoint",
        "Improved Hook With Hinged Movable Bits: northwest of the southernmost fast travel point, inside the mouth of the dragon skull",
        "Inline Toxic Death Dispenser: Unduri Bakh outpost (far southwest), inside the stone hideout, up the stairs ahead by crates",
        "Fabulously Complex Chain-Reel Drive: Raushgil outpost (northwest), on top of the wooden lookout arch, zip-line side",
        "Wee Enormously Powerful Power-Increaser: north of Raushgil, on the wooden graug cages behind the fight-pit arena",
        "Big Stoatin' Fire Tank: Azri Aghash outpost (far northeast), under a walkway below a broken stone wall",
        "Retractable Extra Deadly Bits: southeast side of the Marauder Citadel, between crates on the citadel roof",
        "Horribly Sharp Chain Razors: Vanishing Sons outpost (east), climb the pillars left of the entrance onto the roof",
        "Return to Torvin with all 9",
      ] },
    dlc4aerialkills: { cat: "dom", flag: "dom", wide: true, missable: false,
      tip: [
        "Kill at least one enemy with each ammo type while gliding as Baranor. The kills may come in separate glides, but each enemy must die while you are still in the air, and all in one run (Cynic, roadmap guide).",
        "First collect the artifacts; the Inline Toxic Death Dispenser and the Integrated Inferno-Hurling Launcher add poison and fire ammo (Cynic). Buy the bomb capacity upgrades.",
        "Bolts: use Focus and headshot. Bombs: about 3 of one type kill an uruk; throw them all in Focus.",
        "Trap: the crossbow augment Time Explosives removes steel-bolt damage; kills with it do not register (roadmap guide). Remove it.",
        "Easy spot (Cynic, from a commenter): the air vents just outside the southwest wall of the Marauder Citadel keep you aloft. Hover over one, lure uruks out, reload, return.",
        "The six types come from one guide (Cynic); it took him several cycles, and the concussion bomb kill was the one he still lacked.",
      ],
      steps: [
        "Steel bolt kill while gliding",
        "Fire bolt kill while gliding",
        "Poison bolt kill while gliding",
        "Concussion bomb kill while gliding",
        "Fire bomb kill while gliding",
        "Poison bomb kill while gliding",
      ] },
    dlc4highscore: { cat: "dom", flag: "dom", wide: true, missable: false,
      tip: [
        "Finish the DLC with a gold rating: 225,000 points (nekov4ego, Cynic; the roadmap guide calls it the online consensus, since the game shows no thresholds). Score depends on difficulty, time and outposts captured.",
        "Play on Nemesis, the lowest difficulty with a score multiplier (roadmap guide, Cynic). Finish in under 90 minutes for the time bonus (nekov4ego); runs in that guide's comments took 33-47 minutes and scored 369k-388k.",
        "Do it as run 2, after a full run: Torvin's upgrades, Serka's skills (without their upgrades), 1,500 gold and an augment carry over (Cynic). Cynic says to switch to Nemesis, set it in Options and then die so the run restarts on that difficulty; he was unsure you can change it mid-run. Once the run starts, check that it reads Nemesis: one player picked Nemesis and was scored as Brutal (x1).",
        "The overlord never changes: immune to arrows, fire and poison; vulnerable to executions (roadmap guide). Refill ammo from bodies before his fight.",
        "Hard captain? Run, then whittle him down with stealth attacks from the glider, if he is not immune (Cynic).",
      ],
      steps: [
        "Nemesis difficulty set before the run starts",
        "Outpost 1, east of the start: buy 2 Logistics upgrades, guard it with a cheap mercenary",
        "Outpost 2, west of the start: third Logistics, one Honor Guard, hire 2 legendary mercenaries as bodyguards",
        "Outpost 3, southwest below Torvin's hideout: second Honor Guard, third legendary bodyguard",
        "Outposts 4-5, south and southeast: guard each with an epic or legendary mercenary",
        "Optional: kill the warchiefs with the most bodyguards (roadmap guide: three warchiefs)",
        "Buy Sabotage Inner Gate, then start The Conquest of Shindram",
        "Capture the points, let mercenaries handle captains, refill ammo, kill the overlord",
      ] },
    dlc4desert: { cat: "dom", flag: "dom",
      tip: [
        "Conquer the fortress of Shindram as Talion, in the main campaign. Lithlad appears on Talion's map only if you own The Desolation of Mordor (Cynic, Fandom wiki).",
        "Treat it like any fortress: dominate or kill the four warchiefs first, then assault and appoint an overlord. It pops when you regain control (Cynic).",
        "The roadmap guide says to wear the default Talion skin; only that guide says so, but it costs nothing.",
        "Lithlad's pits do not count for No Orc Lives Forever, and its ratings do not count for Such Great Heights (Cynic).",
      ] },
    dlc4sotpdesert: { cat: "dom", flag: "dom", wide: true,
      tip: [
        "Get gold on all 6 Shadow of the Past missions in Lithlad, in Talion's main campaign. Gold needs both bonus objectives (roadmap guide). None has a time limit, and some need a skill first; hover the map icon to see which (Cynic, roadmap guide).",
        "These do not count for Second Age Warrior (a Steam profile comment). Neither guide says whether a finished mission can be replayed for a better rating, so aim for gold on the first try.",
        "Objectives below are from Cynic only.",
      ],
      steps: [
        "Torthad: clear the camp without Celebrimbor taking damage; shoot 8 bait; kill 20 orcs while mounted",
        "Breged: reach the top of the mesa; trigger fewer than 5 mines (the first always goes off); do not get hit",
        "Indreth: fill Might undetected and combat-execute the captain undetected; kill 4 uruks with one Wraith Chain 3 times; stealth-kill 3 caragors",
        "Derth: clear the camp; 8 headshots; avoid getting hit (the captain teleports away if you get close; use ranged attacks)",
        "Darthad: kill 20 uruks with glaive attacks; freeze 3 uruks with one Shower of Ice; set 9 frozen uruks on fire",
        "Tur: defeat the 2 captains; kill 7 orcs in Bird of Prey after Eagle's Eyrie; hit 5 orcs with one Talon Strike",
      ] },
  },
};
