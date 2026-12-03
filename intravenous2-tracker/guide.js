// Guide data for the Intravenous 2 tracker.
// Sources:
//   Steam guide "Achievements Guide [EN]" by Poor Ukrainian College Seyo (updated Aug 2025)
//     https://steamcommunity.com/sharedfiles/filedetails/?id=3318106548
//   Steam guide "VSE DOSTIZHENIYA [RU]" by Green Fern (updated Apr 2025)
//     https://steamcommunity.com/sharedfiles/filedetails/?id=3311365129
//   Steam guide on all endings [RU] https://steamcommunity.com/sharedfiles/filedetails/?id=3317139957
//   Steam guide "Save files with all endings" https://steamcommunity.com/sharedfiles/filedetails/?id=3339554225
//   Steam guide "Busy Night Walkthrough" by Sh4dow https://steamcommunity.com/sharedfiles/filedetails/?id=3355159273
//   Steam guide "Blueprint locations & Rare Weapons" by stret https://steamcommunity.com/sharedfiles/filedetails/?id=3320388515
//   Steam guide "ALL WEAPONS GUIDE" https://steamcommunity.com/sharedfiles/filedetails/?id=3319144001
//   Steam guide "[Deprecated] Ultimate Weapons Guide" by Sh4dow, with the community chart it links
//     https://steamcommunity.com/sharedfiles/filedetails/?id=3357872853
//   Intravenous fandom wiki, Endings page https://intravenous.fandom.com/wiki/Endings
//   Steam discussions for app 2608270 (ending conditions, Freeloader, NG+ and Throwback, Wetworks, M1014):
//     https://steamcommunity.com/app/2608270/discussions/0/594017161232563563/
//     https://steamcommunity.com/app/2608270/discussions/0/4432191758103456147/
//     https://steamcommunity.com/app/2608270/discussions/0/4432191758100990777/
//     https://steamcommunity.com/app/2608270/discussions/0/6194224803798724035/
//     https://steamcommunity.com/app/2608270/discussions/0/757304900494406990/
//     https://steamcommunity.com/app/2608270/discussions/0/583935973604224472/
//     https://steamcommunity.com/app/2608270/discussions/0/705506553887885870/
//     https://steamcommunity.com/app/2608270/discussions/0/6194225039800000800/
//     https://steamcommunity.com/app/2608270/discussions/0/590685961608785113/
//     https://steamcommunity.com/app/2608270/discussions/0/685241653181638954/
//   Developer patch notes (Steam news, 1.0.2 to 1.4.12HF3, June 2026)
//     https://store.steampowered.com/news/app/2608270
// Keys are lower-case Steam API names, so Steam unlocks match exactly.
// Flags: "run" (whole-playthrough condition), "ending" (one ending per finish), "diff" (difficulty).
//
// Playthrough plan (also on the "Lord of Nothing" card):
//   Run 1: New Game on True. Best ending, 100% Trust, True Pacifist, Straight-Edge, Duality of Man,
//   Wetworks, Punisher, Freeloader, the stealth level challenges, and every weapon. Keep a save
//   at the start of Apartment Alleyways and branch it for the neutral and bad endings.
//   Run 2: New Game+ on True. Money, mods, ammo, gadgets, Stim Junkie.
//   Run 3: Throwback. Kill all three targets for the worst ending and Hook, Line, Sinker.
window.GUIDE = {
  appid: "2608270",
  title: "Intravenous 2",
  titleAccent: "2",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from the Steam guides by Poor Ukrainian College Seyo, Green Fern, stret, Sh4dow and MotaRin, the Intravenous fandom wiki, Steam discussions, and the developer's patch notes up to 1.4.12HF3.",
  defaultStatus: "todo",
  storageKey: "intravenous2-tracker-v1",
  colors: {
    light: { accent: "#9e1f4f", accent2: "#0e6e8c" },
    dark: { accent: "#ff5c93", accent2: "#4fd8f0" },
  },
  flags: {
    run: { label: "Whole-run condition", tone: "accent" },
    ending: { label: "Ending: one per finish", tone: "accent2" },
    diff: { label: "Difficulty run", tone: "accent2" },
  },
  highlight: { flag: "run", label: "Run conditions left", note: "One slip voids them for that run; save often" },
  missables: "Per run: Freeloader (be under $1,000 at your first training), the four endings and Hook, Line, Sinker / Dragon Slayer (target choices and Trust), the whole-run conditions (no slo-mo, no innocent kills, Duality, 100% Trust, never lower the difficulty), and the AS VAL (side mission 5, offered only with high Trust on the best-ending route). NG+ and branch saves recover all of them.",
  categories: [
    ["story", "Story & Steve"],
    ["endings", "Endings"],
    ["run", "Whole-run conditions"],
    ["levels", "Level challenges"],
    ["gadgets", "Fire & gadgets"],
    ["weapons", "Weapons & mods"],
    ["money", "Money"],
    ["misc", "Small stuff"],
  ],
  achievements: {
    // ---------- Story & Steve ----------
    unlikelyalliance: { cat: "story",
      tip: "Story progress: you meet Steve on Mob Corporate Front. You cannot miss it." },
    lordofnothing: { cat: "story", wide: true, missable: false,
      tip: [
        "Finish the campaign with any ending. Watch the credits to the end: players report that the completion achievements and the NG+ carry-over only trigger after the credits finish.",
        "Start each full run from New Game or New Game+. Patch 1.0.3 says a run started from the 'Load map' level list does not count for completion achievements. Patch 1.0.4 says a run started from the first level in Load map now counts, and that loading a save from a playthrough and finishing it should unlock everything.",
        "Whole-game plan below. Version note: the patch notes run to 1.4.12HF3 (June 2026). Patch 1.4.0 (Aug 2025) added a story level and side missions 6-8; the guides before it list five side missions.",
      ],
      steps: [
        "Run 1, New Game on True: spare all three targets, kill no civilians or police as Sean, do all eight side missions, talk to Steve on every hideout visit (best ending + To Hell and Back + Dragon Slayer).",
        "Run 1: never use Sean's slo-mo (Straight-Edge, Abstinent) and kill no one as Sean; kill everyone on Pablo's Hideout, Butchery, Decrepit Industrial Area and the Epilogue Steve floor (Duality of Man, Wetworks in Butchery, Punisher in Decrepit Industrial Area). Side missions do not count.",
        "Run 1: before your first training, spend down below $1,000, then train (Freeloader + Pupil).",
        "Run 1: Busy Night, Private Interview, Damning Evidence, Ghost, Pacifist, Hidden & Dangerous fit this run (no kills as Sean).",
        "Run 1: exfiltrate with every new weapon (MP5SD, Ruger MK IV, AK-107, AN-94, Saiga-12K, AS VAL from side mission 5). Loot all money. Spend little.",
        "Run 1: keep a manual save at the start of Apartment Alleyways. After the credits, branch it: kill that target only for the neutral ending; then branch again for the bad ending: kill 10+ civilians and police, skip the remaining side missions to keep Trust low, and save before the finale. Sparing every target with high Trust can still give the best ending.",
        "Run 2, New Game+ on True: money carries. Reach $120,000 first, then buy every mod and ammo type (Gun Schizo, Ammo Hoarder, the mod achievements).",
        "Run 2: Stim Junkie, the fire and gas grenade achievements, Chain Reaction.",
        "Run 2b, another New Game+ on True if needed: players say Gun Schizo takes several runs of money, and Ammo Hoarder costs about $90,000 more.",
        "Run 3, Throwback: kill all three targets (worst ending, Hook, Line, Sinker, Classic). Do it last: posts say a Throwback finish can overwrite your True NG+ carry-over.",
      ] },
    dragonslayer: { cat: "story", flag: "ending",
      missable: "Spare at least one of the three targets before Decrepit Industrial Area.",
      tip: "Steve saves Sean's father on Decrepit Industrial Area in the best, neutral and bad endings. Only the worst ending (all three targets killed) loses it. Run 1 gets it." },
    hooklinesinker: { cat: "story", flag: "ending",
      missable: "Kill all three targets before Decrepit Industrial Area.",
      tip: "Only the worst ending gives it: with all three targets dead, the father is gone and Steve dies to a trap on Decrepit Industrial Area. No source says exactly when it unlocks, so finish the run. One guide places a Saiga-12K in a small room south of the father's building; the Epilogue has another. Pair it with Collateral and Classic in Run 3." },
    pupil: { cat: "story",
      tip: "Talk to Steve in the hideout and pick the train option. Get Freeloader at the same time: be under $1,000 first. The Russian guide says you can train only once per episode." },
    freeloader: { cat: "story",
      missable: "Get below $1,000 before your first training with Steve in a playthrough.",
      tip: [
        "Training costs $1,000, and every mission before the hideout pays about $1,000, so you never fall short by accident. At the hideout, spend money on weapon mods at the loadout device until you hold less than $1,000 (one player went to $0), then ask Steve to train. Trust does not matter.",
        "Save before you spend. If you already paid for a first training, players disagree on New Game+: one got it on the first NG+ meeting, others say only a fresh New Game works. Get it in Run 1.",
      ] },

    // ---------- Endings ----------
    codeofhonor: { cat: "endings", flag: "ending",
      missable: "Spare every target and keep Trust above 80% through the finale.",
      tip: [
        "Best ending: spare all three targets (always pick spare, never the kill option) and finish with high Trust. The wiki and a forum reply say above 80%; early posts say 100%. Aim for 100% to stack To Hell and Back.",
        "Trust drops when Sean kills civilians, police or a target (one post: -4% per civilian). Knockouts cost nothing. Goons and bodyguards are free to kill. Side missions add Trust (40% in total since patch 1.4.0), and talking to Steve at the hideout adds a little.",
      ] },
    allswell: { cat: "endings", flag: "ending",
      missable: "Kill one or two targets, but not all three, before the finale.",
      tip: [
        "Neutral ending. Most sources agree: kill one or two of the three targets, kill fewer than 10 civilians. Players got it by killing only the Night Club target, or the first and third targets.",
        "Fast route: load your Run 1 save at the start of Apartment Alleyways, kill that level's target, kill no civilians, and finish. One player reports this on True. Sources disagree on the low-Trust case: the wiki lists Trust under 30% for both neutral and bad.",
      ] },
    gooseiscooked: { cat: "endings", flag: "ending",
      missable: "Kill 10 or more civilians, and not all three targets, before the finale.",
      tip: [
        "Bad ending: Steve shoots Sean. Kill at least 10 civilians in total (police alone did not trigger it for one player), or end with very low Trust (the wiki says under 30%). Never kill all three targets: that forces the worst ending.",
        "Easy spots: a Molotov or grenade in the Night Club crowd, or kill 10 civilians on Apartment Alleyways from your branch save. The English guide also kills the target there; sources differ on whether a target kill is needed. Patch 1.0.20 fixed a bad-ending bug when you skip the cutscene.",
      ] },
    collateral: { cat: "endings", flag: "ending",
      missable: "Kill all three targets when the game offers the choice.",
      tip: "Worst ending: kill every target. It overrides Trust and civilian counts. Steve dies on Decrepit Industrial Area, so this run has no Punisher, Dragon Slayer, or side missions 4-5 (no AN-94 or AS VAL). Save before each target choice. Pair it with Classic and Hook, Line, Sinker in Run 3." },

    // ---------- Whole-run conditions ----------
    truepacifist: { cat: "run", flag: "run",
      missable: "From the first level to the credits, never let Sean kill a civilian, a police officer or a spareable target.",
      tip: "Despite the name, Sean may kill goons, bandits and bodyguards. Police-looking goons the game calls disguised are fair game. One player killed freely as Sean on the late levels and still got it. Knockouts are fine. Watch fire and explosions near civilians. Stacks with the best ending in Run 1." },
    straightedge: { cat: "run", flag: "run",
      missable: "Never use Sean's slo-mo from the first level to the credits.",
      tip: "Sean's slo-mo is the inhaler (X key per the Russian guide). Steve's automatic slo-mo when outnumbered does not count. If you trigger it by accident, reload a save from before it: one player did that and still got the achievement. Unbind or avoid the key for Run 1." },
    dualityofman: { cat: "run", flag: "run", wide: true,
      missable: "From the first level to the credits: no kills as Sean, and every enemy dead on Pablo's Hideout, Butchery, Decrepit Industrial Area and the Epilogue Steve floor.",
      tip: [
        "Kills by enemies (friendly fire) and by followers count as yours (patch 1.0.9). On Sean's levels avoid crossfire, flashbanged enemies shooting each other, and fire. Bean-bag shotgun shells and gas grenades help Sean. Check the end-of-level stats: knocked-out enemies do not count as dead.",
        "Patch 1.4.0 split the stinger into 'everyone is neutralized' and 'everyone is dead'. Wait for the second one on Steve's levels. Finish knocked-down enemies by aiming at them (hold right mouse). Save before you exfiltrate.",
      ],
      steps: [
        "Mob Corporate Front: ignored since patch 1.0.10 (you play both men there).",
        "Pablo's Hideout (patch 1.0.12 treats it as a Steve level): kill everyone. The developer says side missions do not count.",
        "Butchery (Steve saves Sean): kill everyone, reinforcements too. Sean's kills count as Steve's here, so arming Sean is fine. Wetworks pops.",
        "Decrepit Industrial Area (Steve saves the father): kill everyone, reinforcements too. Punisher pops.",
        "Epilogue ground floor: any kill, even Steve's, counts as Sean's. Keep Steve hidden and go non-lethal.",
        "Epilogue floor 6 (Steve): kill everyone. The level ends on the last kill.",
        "Epilogue floors 25-27 (Sean): no kills. Patch 1.4.0: if Gideon survives both Gideon's Place and Theo's Police Precinct, he and extra mercs show up in the Epilogue.",
      ] },
    tohellandback: { cat: "run", flag: "run",
      missable: "Reach 100% Trust before the finale: do every side mission and kill no innocents.",
      tip: "Spare all targets, never kill civilians or police, finish all eight side missions (together worth 40% Trust since patch 1.4.0), and talk to Steve on every hideout visit (the English guide says +4%). Check the Trust meter before the last side mission. Comes with the best ending in Run 1." },
    risetothechallenge: { cat: "run", flag: "diff",
      missable: "Never lower the difficulty below True during the run.",
      tip: "Start the run on True and finish it. Patch 1.1 lets you change difficulty mid-run, but going lower locks out the higher difficulty's completion achievement. A Throwback finish does not grant this one (forum report and a Throwback save guide), so plan a True run (Run 1). Guide tips: Kevlar + plate armor, the HK417 and AK-103 for one-shot kills. Run 1's stealth and spare-everyone rules fit True." },
    classic: { cat: "run", flag: "diff",
      missable: "Never lower the difficulty below Throwback during the run.",
      tip: [
        "Start a run on Throwback and finish it, watching the credits to the end. Throwback is its own difficulty: your True unlocks do not carry into it, so you start with stock weapons. Posts say finishing Throwback can overwrite the NG+ carry-over for True, so do it after Kingpin and Gun Schizo.",
        "The English guide: early on use the MP5N, then the HK417, the burst AR-15, the Saiga-12K and the Glock-18. Avoid the sawn-off. Stealth works like Hard. Patches made Throwback easier.",
      ] },

    // ---------- Level challenges ----------
    damningevidence: { cat: "levels", missable: false,
      tip: "Police Precinct (not Road to Police Precinct): pick up all 8 compromising-material items, then finish. The English guide marks them with screenshots; the room with the 6th is dark. The dark building next to the precinct holds only a pistol. Check: the results show $2,400 from the material ($3,400 with the wad of cash). Save before you leave. You can replay the level from the level list after a finish; no source confirms the achievement pops there." },
    busynight: { cat: "levels", missable: false,
      tip: [
        "Night Club: no knockouts and no red ! detections. Sh4dow's route: bring only the HSR-EMP jammer and keep it holstered. Go far left, pick the door lock, enter the vents to the bathrooms, avoid the camera between them, and take the back vent. Zap the camera, then pick the breaker panel. Grab both keycards from the bars; one opens the VIP room. Time the two guards, trip the breakers, zap the camera and reach the VIP room. The game autosaves there.",
        "Two players got it by killing everyone instead, since kills are allowed. In Run 1 that costs Trust if civilians die, so stay stealthy. The achievement shows on the summary screen.",
      ] },
    privateinterview: { cat: "levels", missable: false,
      tip: "Apartment Alleyways: no knockouts and no detections. The Russian guide takes the right side and saves before the last cop guarding the target, whose patrol is erratic. A commenter used the multi-launcher's EMP ammo outside the apartments. Police and civilians here cost Trust if killed." },
    wetworks: { cat: "levels", missable: false,
      tip: "Butchery, as Steve: kill every enemy, including the reinforcements that arrive after you reach Sean (players counted 58 in 2024). Park Sean somewhere safe, then go loud to pull the rest. Count the dead in the results; finish off anyone knocked out. Patch 1.1 fixed it not unlocking. Comes with Duality of Man in Run 1." },
    punisher: { cat: "levels", missable: false,
      tip: "Decrepit Industrial Area, as Steve: kill every enemy, including the reinforcements after you reach the father. Leave the father in cover and go loud in the middle of the map. One player had an enemy stuck at the start, so save before you exfiltrate. A worst-ending run cannot get it." },
    ghost: { cat: "levels",
      tip: "Finish any level without a red ! detection. Comes with Busy Night, Private Interview or Hidden & Dangerous." },
    pacifist: { cat: "levels",
      tip: "Finish any level without killing anyone; knockouts are fine. Every Sean level in Run 1 gives it." },
    hiddendangerous: { cat: "levels",
      tip: "Knock out every enemy on one level without a detection. A sound plays once everyone is neutralized. Players used Scammer's Hideout (the first mission, sparse patrols) or Road to Police Precinct (few enemies; bring the tranq rifle and taser). Patch 1.4.0 gave the Road enemies radios." },
    abstinent: { cat: "levels",
      tip: "Finish any level as Sean without slo-mo. Comes with Straight-Edge in Run 1." },
    skydiver: { cat: "levels",
      tip: "Use Sean's slo-mo once (X key per the Russian guide). Do it in Run 2 so Straight-Edge stays safe in Run 1." },
    stimjunkie: { cat: "levels",
      tip: "Use all three slo-mo charges in one level as Sean. You can do it at the level start. Keep it out of Run 1 (Straight-Edge)." },

    // ---------- Fire & gadgets ----------
    cookingwithgas: { cat: "gadgets",
      tip: "Kill one enemy with fire (Molotov or flare gun). Comes with BBQ Enjoyer. Pedestrians do not count (patch 1.0.2)." },
    bbqenjoyer: { cat: "gadgets",
      tip: "Kill 3 enemies with one fire source. Use the Arsonist setup." },
    arsonist: { cat: "gadgets",
      tip: [
        "Kill 7 enemies with one fire source. Pick a closed room without fire alarms or sprinklers, ideally carpet or wood floor. Make noise with a loud gun, hide, let the crowd gather, then throw a Molotov. It covers more ground than the flare gun.",
        "Named spots: Epilogue floor 26 (20 enemies), floor 27 (no fire alarms but only 10 enemies), or a pile of knocked-out enemies on Road to Police Precinct. Burned enemies are kills, so keep this out of Sean's levels in a Duality run.",
      ] },
    chainreaction: { cat: "gadgets",
      tip: "Bring the PKC-EMP and fire one charge where 5+ lights sit close. It works through walls. The English guide uses the room with three cells on Theo's Police Precinct (screenshot only)." },
    relax: { cat: "gadgets",
      tip: "Knock out one enemy with a gas grenade. Comes with the Mass Hypnosis setup." },
    sleepover: { cat: "gadgets",
      tip: "Knock out 3 enemies with one gas grenade. Use the Mass Hypnosis setup." },
    masshypnosis: { cat: "gadgets",
      tip: "Knock out 7 with one gas grenade. Epilogue floor 27: knock out the first guard, run to the electrical room, let a guard shoot you once there, knock out the second, then throw gas as the floor rushes in. Gas knocks out, so Sean can do it in Run 1 if nothing burns afterward. The Russian guide stacks all six fire and gas achievements: gas the crowd, then set the sleeping pile alight." },

    // ---------- Weapons & mods ----------
    gunnut20: { cat: "weapons", wide: true, missable: false,
      tip: [
        "Unlock every weapon (the English guide says gadgets too). A found weapon unlocks when you finish a level carrying it. Many can also be bought, and unlocks carry into New Game+ on the same or a lower difficulty. A player reports DLC guns do not count if you lack the DLC. The M1014 in the achievement text is the M4 Super 90.",
        "Rare ones below. The AN-94 and AS VAL are on side missions 4-5, which a worst-ending run skips; one source says side mission 5 only appears on the best-ending route.",
      ],
      steps: [
        "Browning Auto-5: Scammer's Hideout, top left.",
        "Ruger MK IV: Mob Corporate Front money stash room (keycards since 1.4.0, or bash the door); also Dolion's Estate garage.",
        "Glock-18: Industrial Front (side mission 2), bottom right; also the east armory on Pablo's Hideout.",
        "HK417: Industrial Front, carried by a goon.",
        "MP5SD: Dilapidated Complex (side 3), locked dark room right of spawn; Butchery; Theo's Police Precinct.",
        "Scorpion EVO 3: Dolion's Estate camera room at the start; Oleander's Objective.",
        "M4 Super 90: Butchery, bottom-left white room; Dolion's Estate.",
        "AK-107 (paler than the AK-103): Butchery surveillance room desk; Epilogue final floor.",
        "Saiga-12K: Decrepit Industrial Area, under the floor of the father's building; one player also found it on Oleander's Objective.",
        "AN-94: Gideon's House (side mission 4), Gideon's room.",
        "AS VAL: Abandoned Port Warehouse (side mission 5); it is the objective.",
        "FAMAS G2 (added in an update): Oleander's Objective.",
      ] },
    tacticool: { cat: "weapons",
      tip: "Buy every upgrade for one weapon. The Russian guide says the sawn-off is cheapest, since its only upgrades are ammo types; unverified. Any weapon you mod out for Gun Schizo also counts." },
    upto11: { cat: "weapons",
      tip: "Fit the full-auto trigger group to the Browning Auto-5. Blueprint: Pablo's Hideout armory (stret: above the bottom-left building; the English guide: near Pablo's room), or Dilapidated Complex next to the objective. Trigger groups need the Improved Trigger first; its blueprint is on Gang Hideout (side 1), Industrial Front (side 2) or Dolion's Estate." },
    weaponizedperforator: { cat: "weapons",
      tip: "Fit the 3-round-burst trigger group to the M4 Super 90 (the M1014). Burst blueprint: Butchery (stret: building above the gym at bottom right; the English guide: bottom-left white room); or Oleander's Objective, in the big dark building at top left. Needs the Improved Trigger first." },
    sffmg: { cat: "weapons",
      tip: "Fit any trigger group to a pistol. Binary Trigger blueprint: Pablo's Hideout, right side near the center; or the Dolion's Estate garage. The burst blueprint also fits most pistols. Install the Improved Trigger first." },
    bullethose: { cat: "weapons",
      tip: "Fit the drum magazine to the Scorpion EVO 3. You can buy the gun or find it on Dolion's Estate or Oleander's Objective." },
    drumfedmonstrosity: { cat: "weapons",
      tip: "Fit the drum magazine to the Saiga-12K (12 rounds since patch 1.4.10). The Saiga is found, not bought: exfiltrate with it from Decrepit Industrial Area." },
    flawlessergonomics: { cat: "weapons",
      tip: "Fit the drum magazine to the Glock-18. Exfiltrate with one first (Industrial Front or Pablo's Hideout)." },
    gunschizo: { cat: "weapons", missable: false,
      tip: [
        "Unlock every upgrade for every moddable weapon, sights included. You need every weapon first. Do it after Kingpin, in New Game+ on the same difficulty: blueprints and money carry over. Patch 1.3.11 made caliber conversions per-weapon unlocks, which adds cost.",
        "Save money: exfiltrate with enemy weapons that already carry mods. Those mods unlock for that weapon. A player reports Gun Schizo needs no ammo types.",
      ] },
    ammohoarder: { cat: "weapons", missable: false,
      tip: "Buy every ammo type for every weapon, about $90,000 per the English guide. Include the free rubber rounds for the multi-launcher and the R870 mini-shells. Two players report it did not pop, so check every gun. One player suggests buying it all, taking the achievement, then quitting without saving to keep the money." },
    rodentannihilator: { cat: "weapons",
      tip: "Fit the suppressor to the Ruger MK IV. Buy the threaded barrel first. Exfiltrate with the Ruger from Mob Corporate Front. Do it with Bullet Whisperer." },
    bulletwhisperer: { cat: "weapons",
      tip: "Equip a pistol with a suppressor and subsonic ammo. Most pistols need a threaded barrel first; the Desert Eagle also needs the light recoil spring. The VP9 and .44 take no suppressor, and the S&W 4575 and MK23 take no subsonic ammo. The Ruger MK IV covers Rodent Annihilator too." },
    silentdeath: { cat: "weapons",
      tip: "Finish a level carrying the MP5SD. First chance: Dilapidated Complex (side 3), in the locked dark room right of spawn. Also on Butchery and Theo's Police Precinct, in dark corners." },
    ghosttrick: { cat: "weapons",
      tip: "Buy and fit the infrared laser on any weapon." },
    silentjackhammer: { cat: "weapons",
      missable: "Keep Trust high (about 80%) on the best-ending route so the Gunsmith offers side mission 5, then play it before the Epilogue and exfiltrate with the AS VAL.",
      tip: "The AS VAL is side mission 5's objective and the only main-campaign copy. The IV1 Remaster DLC Epilogue also has one, in a camera room next to the target; no source says whether that pickup unlocks this. Forum players say only the best-ending route gives the dialogue that starts the mission, and a player who replayed the last side mission from the NG+ level list did not unlock it. Get it in Run 1." },

    // ---------- Money ----------
    moneylaunderer: { cat: "money",
      tip: "Hold $25,000 at once. Spending lowers the count; it is your balance, not your total earned. Loot cash, jewelry, crypto and compromising material." },
    bma: { cat: "money",
      tip: "Hold $65,000. Same method as Kingpin." },
    kingpin: { cat: "money", missable: false,
      tip: [
        "Hold $120,000. One run with no looting pays about $13,000; looting every level and side mission gave about $90,000 before patch 1.4.0 added more levels. Spend as little as you can until it pops.",
        "Money carries into New Game+ on the same difficulty, but only after you watch the credits to the end. Since patch 1.0.9 the game checks money achievements when NG+ starts. Run 2 should get there early. Damning Evidence alone pays $2,400.",
      ] },

    // ---------- Small stuff ----------
    hooligan: { cat: "misc",
      tip: "Get a soda can from a vending machine, stay close, then kick the machine (the kick option or right mouse) until a second can drops." },
    dumpsterdiver: { cat: "misc",
      tip: "Open any dumpster and take a throwable item out of it." },
    diabetesinacan: { cat: "misc" },
  },
};
