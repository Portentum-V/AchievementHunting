// Guide data for the Watch_Dogs tracker.
// Keys are lower-case Steam API names, so Steam unlocks match exactly.
// `steps` become a per-achievement checklist saved in the browser.
// `flag` marks planning concerns: online modes, Bad Blood DLC, and known bugs.
// Sources:
//   https://steamcommunity.com/games/243470/announcements (Steam news, 2025-02-04: "Achievements Unlocked for Watch Dogs", retroactive sync)
//   https://www.pcgamesn.com/watchdogs/steam-achievements-new (date and count)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3613735799 (Watch_Dogs 100% Achievements Guide)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3657674992 ([2026] Online Fix, online achievements)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3489649826 (Online Multiplayer how to fix/access, NexusTools)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3531425617 (Watch_Dog's bugs and how to avoid them)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3784685001 (Traced method)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3530277900 (Disk Space Full, hack-only songs)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3648475342 (Negative Eugenics)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3476310203 (Easy Negative Eugenics)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=264272817 (Free Radical)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=264128318 (QR Codes)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=264268903 (ctOS Towers)
//   https://steamcommunity.com/app/243470/discussions/0/600768571255106787/ (City Hotspot bug)
//   https://steamcommunity.com/app/243470/discussions/0/570429562442429771/ (online help, Nov 2026)
//   https://steamcommunity.com/app/243470/discussions/0/573806344824650920/ (online co-op, Nov 2026)
//   https://steamcommunity.com/app/243470/discussions/0/592943469164639259/ (friend lobby bug, Oct-Nov 2026)
//   https://www.playstationlifestyle.net/?p=316355 (Watch Dogs trophy guide)
//   https://www.playstationlifestyle.net/2014/10/01/watch-dogs-bad-blood-trophy-guide/
//   https://powerpyx.com/guides/watch_dogs.html (collectibles and misc trophies)
//   https://www.ps4trophiesgaming.com/?p=1448 (SongSneak song locations)
//   https://www.gamepressure.com/watchdogs/achievements-trophies/z0632e
//   https://watchdogs.fandom.com/wiki/Progression_Tree
//   https://watchdogs.fandom.com/wiki/Skills_Tree
//   https://watchdogs.fandom.com/wiki/Investigations
//   https://watchdogs.fandom.com/wiki/Burner_Phones
//   https://watchdogs.fandom.com/wiki/QR_Codes
//   https://watchdogs.fandom.com/wiki/Missing_Persons
//   https://watchdogs.fandom.com/wiki/Weapons_Trade
//   https://watchdogs.fandom.com/wiki/Drinking
//   https://watchdogs.fandom.com/wiki/Fixer_Contracts
//   https://watchdogs.fandom.com/wiki/Gang_Hideouts
//   https://watchdogs.fandom.com/wiki/Criminal_Convoys
//   https://watchdogs.fandom.com/wiki/Hope_is_a_Sad_Thing
//   https://watchdogs.fandom.com/wiki/Bugs_and_Glitches_in_Watch_Dogs
window.GUIDE = {
  appid: "243470",
  title: "Watch_Dogs",
  titleAccent: "Dogs",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from Steam community guides and discussions, PlayStation LifeStyle, PowerPyx, PS4 Trophies Gaming, GamePressure, the Watch Dogs Wiki and Ubisoft's Steam announcement.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#566270", accent2: "#c0392b" },
    dark: { accent: "#a9b8c8", accent2: "#ff7a6b" },
  },
  flags: {
    online: { label: "Online (needs Ubisoft online access and other players)", tone: "accent2" },
    dlc: { label: "Bad Blood DLC", tone: "accent" },
    buggy: { label: "Known bug reports", tone: "accent2" },
  },
  highlight: { flag: "online", label: "Online left", note: "Online still works in late 2026, but many Steam copies need an online fix first; bring a partner" },
  missables: "Nothing is missable: free roam continues after Act 5, side content stays open, and Fixer and Bad Blood contracts repeat. The risks are bugs (hotspot check-ins, Vigilante, Social Lubricant) and online access, not lockouts. Launch the game once so Ubisoft Connect unlocks sync to Steam.",
  categories: [
    ["story", "Main story"],
    ["invest", "Investigations"],
    ["side", "Side missions and ctOS"],
    ["city", "Hotspots, songs and City Games"],
    ["police", "Police scans and chases"],
    ["combat", "Combat, driving and skills"],
    ["online", "Online modes"],
    ["dlc", "Bad Blood (T-Bone)"],
  ],
  achievements: {
    // ---------------- Main story ----------------
    watchdogs_ach_1: { cat: "story", missable: false,
      tip: [
        "Story: the first mission, Bottom of the Eighth (GamePressure). It cannot be missed.",
        "Steam sync: Ubisoft's Steam announcement (4 Feb 2025) says achievements already earned on Ubisoft Connect unlock on Steam retroactively once you launch the game. One player saw Hello World appear on Steam only when the next achievement unlocked (Steam bugs guide). If some earned achievements do not show, play until the next unlock and restart the game before you redo anything.",
        "See Log Off for the whole-game plan.",
      ] },
    watchdogs_ach_8: { cat: "story", missable: false,
      tip: "Story: finish Act 1. The last Act 1 mission, Dressed in Peels, starts you at police level 4: a good place for Free Radical (Steam guide by lordfiSh). Act 1 Mission 5 opens Tier 2 skills (Watch Dogs Wiki, Progression Tree)." },
    watchdogs_ach_9: { cat: "story", missable: false,
      tip: "Story: finish Act 2 (15 missions). During Act 2, A Risky Bid opens Human Traffic, and Jury Rigged opens the Weapons Trade final mission (Steam bugs guide, PlayStation LifeStyle). Mission 11 gives the song C.R.E.A.M. for Disk Space Full (PS4 Trophies Gaming)." },
    watchdogs_ach_10: { cat: "story", missable: false,
      tip: "Story: finish Act 3. Act 3 Mission 1, Hope is a Sad Thing, opens Pawnee: its ctOS tower, the third Drinking Game opponent, the Pawnee burner phones, QR code and missing person (Watch Dogs Wiki, Steam guides). By Any Means Necessary, the last Act 3 mission, gives the song Jesus Built My Hot Rod (PS4 Trophies Gaming)." },
    watchdogs_ach_11: { cat: "story", missable: false,
      tip: "Story: finish Act 4. Mission 4 gives the song Conduction (Santiago & Bushido Remix) for Disk Space Full (PS4 Trophies Gaming)." },
    watchdogs_ach_12: { cat: "story", wide: true, missable: false,
      tip: [
        "Story: finish Act 5. Act 5 is a single mission (Watch Dogs Wiki, Progression Tree).",
        "Nothing locks after it. The Steam 100% guide lists no missables, PowerPyx says side content such as ctOS Breaches can be done after the story, and Fixer contracts can be repeated (Watch Dogs Wiki). The plan below is about saving time, not about deadlines.",
        "You do not know which 17 achievements Ubisoft Connect holds. Launch the game first and let the sync run; the tracker then shows what is left.",
      ],
      steps: [
        "Launch Watch_Dogs from Steam once and let Ubisoft Connect sync (Steam announcement); if some are missing, they may appear with the next unlock (Steam bugs guide)",
        "Load your old save if it is still there. On a fresh save, watch for the City Hotspot bug (see Geolocated)",
        "Once Online Contracts open (the Hacking Contract interlude in Act 1, or at once on an old save), test Online Tailing; if it fails, fix online access now (see Hackification) and find a partner",
        "In the options, turn on Online Invasions and friend invasions and leave them on for Traced",
        "Skills as they open (Tier 2 opens at Act 1 Mission 5, Open Your World): Focus, Jam Coms, IED, Disable Helicopter; they carry Magic Smoke, the police scans, Black Hat Trick and Free Radical",
        "Act 1: try Free Radical in Dressed in Peels (starts at police level 4). Beat the Wards and Loop drinking opponents to level 10; Pawnee needs both",
        "Act 2: hack ctOS towers as districts open (Clear Signals reveals the side content); start Human Traffic after A Risky Bid; meet Tobias and finish Jury Rigged for the Weapons Trade final",
        "Act 3: Hope is a Sad Thing opens Pawnee: third drinking opponent, phones 6 to 8, the last QR code. The last two Missing Persons bodies appear later in Act 3, after T-Bone's Pawnee missions",
        "Any time: Fixer contracts, hideouts, convoys, breaches, privacy invasions, CDS crimes, City Games, hotspots, songs",
        "Finish the story (Log Off); keep playing free roam for anything left, then spend the last skill points (Freeware)",
        "Bad Blood last: start T-Bone from the main menu, reach Fading Signal for the contracts, plan co-op with a partner",
      ] },

    // ---------------- Investigations ----------------
    watchdogs_ach_4: { cat: "invest", flag: "buggy", missable: false,
      tip: [
        "Unlocks when all five investigations are done: Burner Phones (Sanity Check), QR Codes (Read-only), Missing Persons (Darkness Looms), Weapons Trade (Saturday Night Special) and Human Traffic (Revoking Client Privileges) (Watch Dogs Wiki, GamePressure).",
        "The Palace Pack's Black Market Hard Drives do not count (Watch Dogs Wiki).",
        "Bug: one player finished all five and never got it; Ubisoft support told him to restart from an older save (Steam bugs guide). If it does not pop, check the Progression Tree in the phone for a part you missed before you reload.",
      ] },
    watchdogs_ach_24: { cat: "invest", missable: false,
      tip: [
        "Human Traffic opens after the Act 2 mission A Risky Bid (Watch Dogs Wiki, Steam bugs guide).",
        "Each stage: go to the white silhouette icon, profile the buyer (often in a coat like Aiden's), then go to the buyer's apartment and hack your way to the briefcase. After 10 briefcases a final mission opens: hack and eliminate a target (Steam 100% guide). PlayStation LifeStyle counts 11 missions including the final.",
      ] },
    watchdogs_ach_25: { cat: "invest", missable: false,
      tip: [
        "Find the weapon crates (white crosshair icons). Each sits in a locked garage: open the phone, follow the wire from the door to the unlock box, hack it, then scan the crate (Steam 100% guide).",
        "Count: the Steam 100% guide and PlayStation LifeStyle say 9; the Watch Dogs Wiki says 10, with the Spec Ops Goblin rifle at 9. Work until the final mission appears.",
        "Final mission: Tobias sends you to a warehouse; you must have met him. It opens after Jury Rigged (Act 2, mission 6) per PlayStation LifeStyle and a Steam guide; the Wiki names A Blank Spot There-ish. Expect waves of Fixers, then Enforcers. Bring explosives, an automatic shotgun and plenty of ammo.",
      ] },
    watchdogs_ach_26: { cat: "invest", wide: true, missable: false,
      tip: "Eight of Maurice's burner phones. The first is a mission objective in Bottom of the Eighth, so you cannot miss it. The last three are in Pawnee, which opens in Act 3. There is no final mission; the eighth phone unlocks it. The audio logs play in order whichever phone you pick up.",
      steps: [
        "1: May Stadium locker room, Parker Square (during Bottom of the Eighth)",
        "2: Rossi-Fremont, The Wards: third floor of the burned central building in the courtyard (Shacknews, SegmentNext)",
        "3: Brandon Docks: desk on the second floor of a warehouse on the east side",
        "4: Brandon Docks: dirty mattress in a warehouse on the south side",
        "5: The Loop: on a bed near Tobias's shop",
        "6: Pawnee: roof behind the MOTEL sign of the Crazy Moose Inn at the entrance to Pawnee",
        "7: Pawnee trailer park (south): balcony of a dark blue trailer next to a red trailer with a pink umbrella",
        "8: Pawnee: shack with shutters at a boat shop on the south side of town",
      ] },
    watchdogs_ach_27: { cat: "invest", wide: true, missable: false,
      tip: [
        "QR codes are painted in fragments on walls. Find the security camera that lines the fragments up into one square code, then scan it (Steam 100% guide). Map markers only show the area (PowerPyx).",
        "Count: 16 per PowerPyx, the QR Codes wiki page and a Steam guide; PlayStation LifeStyle and the Wiki's Investigations page say 17. The last code is in Pawnee (Act 3) and gives the final mission, which is short: hack into G1gg1L3s' computer through the building's router (Watch Dogs Wiki, Steam guide). One commenter finished the codes in Act 1, so the Act 3 note may only apply to Pawnee.",
      ],
      steps: [
        "The Wards: at the dam",
        "The Wards: to the west",
        "The Loop: Hollenkamp L-train station",
        "The Loop: under the highway fork",
        "The Loop: alley south of the Ambrose Theatre",
        "The Loop: east of Western Station",
        "Parker Square (south): north of the meds shop",
        "Parker Square: east of the Phoebus Theater",
        "Mad Mile: north of the St. Valentine's Day Massacre hotspot",
        "Mad Mile: central",
        "Mad Mile: along the train tracks near the Water Tower",
        "Brandon Docks: smokestacks by the train tracks, west of Rhodes station",
        "Brandon Docks: west of the river",
        "Brandon Docks: northern island, south of The Loop",
        "Brandon Docks: north of the eastern canal",
        "Pawnee: top of a tunnel entrance by the bridge under construction (Act 3)",
        "Final QR mission",
      ] },
    watchdogs_ach_28: { cat: "invest", missable: false,
      tip: [
        "Find the missing persons (magnifying glass icons) and scan each body. The Steam 100% guide and the Wiki say 6; PlayStation LifeStyle says 7 missions, which may include the final.",
        "Final: after the last body and after Hope is a Sad Thing (Act 3), a call leads to a trailer park in Pawnee. Stop the crime in progress there and take down Edgar Noone; killing or knocking him down both work (Watch Dogs Wiki).",
        "A Steam guide reports the final would not start until the Pawnee ctOS tower was unlocked, even with all bodies found.",
      ] },

    // ---------------- Side missions and ctOS ----------------
    watchdogs_ach_2: { cat: "side", missable: false,
      tip: [
        "Fixer Contracts are blue steering-wheel icons, also offered while you drive and from the phone. Types: Decoy, Getaway, Interception and Transporter. There are 46; you need 40 (Steam 100% guide). New ones unlock as you finish others.",
        "You can replay the same contract and it counts (Watch Dogs Wiki). Track the count in the phone's Progression Tree.",
        "Catches (Watch Dogs Wiki): in Decoy, do not linger in a scan zone; Jam Coms helps. In Interception, park a fast car near the marker first. At 5 contracts the Offensive Driver skill opens (Freeware needs it).",
      ] },
    watchdogs_ach_3: { cat: "side", missable: false,
      tip: [
        "15 Gang Hideouts (blue fist icons), unlocked by hacking civilian phone calls (Steam 100% guide, Watch Dogs Wiki).",
        "The catch: take the marked leader down non-lethally with a melee takedown. Killing him fails the hideout. Profile everyone before you shoot, so you do not kill the target by mistake (PlayStation LifeStyle, Watch Dogs Wiki). His guards can be killed.",
        "Hack cameras to tag guards first. After the takedown you must still escape any pursuers. At 5 hideouts Rapid Reload opens (Freeware needs it).",
      ] },
    watchdogs_ach_5: { cat: "side", missable: false,
      tip: "30 Privacy Invasions (white eye icons), revealed by ctOS towers. Find the router on the outside wall; follow the wire to unlock it (often through a camera), solve the link puzzle if one appears, and watch the scene (PlayStation LifeStyle, Watch Dogs Wiki). Track the count in the Progression Tree." },
    watchdogs_ach_6: { cat: "side", missable: false,
      tip: [
        "18 Criminal Convoys (blue icons with a wheel). Stop the target before the convoy reaches the end of its yellow route (Steam 100% guide).",
        "Catch: some convoys require a non-lethal takedown with the baton. Shooting the target in the leg still counts as a kill and fails the mission (Watch Dogs Wiki).",
        "Stop the whole convoy with a steam pipe or the Destroyer rifle (10 convoys) or an IED ambush. Your first convoy opens Critical Focus (Freeware needs it).",
      ] },
    watchdogs_ach_7: { cat: "side", missable: false,
      tip: [
        "Crime Detection System crimes pop up while you roam; you can also find them by hacking phones. Go to the area, profile people until one shows the yellow suspect or victim bar, and follow them (Steam 100% guide).",
        "Catch: wait until the bar turns red and Intervene appears. Act early and the crime does not start. Then chase down or shoot the criminal; both count per the Steam 100% guide (PlayStation LifeStyle says take him down).",
        "Your first crime opens Quick Switch (Freeware needs it).",
      ] },
    watchdogs_ach_35: { cat: "side", missable: false,
      tip: "16 ctOS Breaches (white arrow icons), revealed by towers. Hack the first box; four more appear on the map and a timer starts. Some need cameras, cranes, or a car as a ramp (Steam 100% guide, PowerPyx). PowerPyx says to unlock all 13 towers first and that they can be done after the story." },
    watchdogs_ach_39: { cat: "side", missable: false,
      tip: [
        "13 ctOS Towers (red icons). Hack each district's ctOS Control Center to show its towers, then find the security boxes that open each tower's door, often through cameras (Steam guide by lordfiSh, PlayStation LifeStyle). Keep the phone out to see the wires.",
        "Do these first: they reveal the investigations and side missions on the map (Steam 100% guide, PowerPyx).",
        "Pawnee: the 14th tower unlocks in Hope is a Sad Thing (Act 3) and does not count toward the 13 (Watch Dogs Wiki).",
      ] },

    // ---------------- Hotspots, songs and City Games ----------------
    watchdogs_ach_16: { cat: "city", missable: false,
      tip: "Play five different City Games; winning is not needed. City Games are dark blue icons on the map (PlayStation LifeStyle, Steam 100% guide). Catch: games played in Bad Blood do not count (Steam bugs guide), so play them as Aiden.",
      steps: ["Chess", "Drinking Game", "Poker", "Shell Game", "Slot Machine"] },
    watchdogs_ach_29: { cat: "city", flag: "buggy", missable: false,
      tip: [
        "100 City Hotspots (white check marks; bright means not yet visited). Stand next to the plaque and use the check-in prompt (PlayStation LifeStyle). When you are down to the last few, the City Hotspots app lists nearby unvisited ones and sets a waypoint (Steam 100% guide).",
        "Bug 1: hotspots greyed out on a fresh save, with the count at 0/100, after an earlier save had them (Steam discussion, Jan 2025). Bug 2: a check-in during an autosave may not register; check the same hotspot again (same thread).",
        "Fix reported by two Steam sources: back up the folder, turn off cloud saves in Ubisoft Connect settings, then in Ubisoft Game Launcher\\savegames\\<your id>\\541 delete only 1.save, and load Aiden again. Five players confirmed it worked in 2025; one said it did not. The bugs guide warns to do this only after you have visited all 100, or it scrambles the markers. No source says what else 1.save holds, so keep the backup.",
        "One player's missing 100th was the lighthouse.",
      ] },
    watchdogs_ach_30: { cat: "city", wide: true, missable: false,
      tip: [
        "23 songs count; the 41 you start with do not. 3 come from story missions, 17 can be caught with the SongSneak app inside shops that play them, and 3 only from hacking pedestrians' phones (PS4 Trophies Gaming).",
        "Shops shuffle their playlist on each visit; wait for the track. Do not skip tracks. Newsstands also play songs (PlayStation LifeStyle).",
        "Hack-only songs: pedestrians with a music note on their profile carry a song. It is random. A Steam guide walks a route north of Mad Mile and quits to the main menu to reshuffle the crowd; it took 7 runs. Commenters report 25 minutes to 5 days.",
      ],
      steps: [
        "Story: C.R.E.A.M. (Act 2 Mission 11)",
        "Story: Jesus Built My Hot Rod (By Any Means Necessary, the last Act 3 mission)",
        "Story: Conduction (Santiago & Bushido Remix) (Act 4 Mission 4)",
        "Alarm Clocks: Brandon Docks restaurant, Parker Square bar",
        "Bright Idea: The Loop lounge",
        "Cluj Napoca: coffee shops (Brandon Docks, The Loop, Mad Mile, Parker Square), The Loop lounge",
        "Dance: Brandon Docks restaurant; Parker Square bar, gun shop, pawn shop",
        "Funeral Singers: coffee shops (Brandon Docks, The Loop, Mad Mile, Parker Square), Pawnee pharmacy",
        "Going Down High: Mad Mile bar or restaurant",
        "High Class Slim Came Floatin' In: The Loop lounge",
        "Lost Boys: Parker Square coffee shop",
        "My My My: Brandon Docks restaurant; Parker Square bar, basement",
        "Never Again: Brandon Docks bar, Pawnee bar; gun shops in The Loop, Mad Mile, Pawnee",
        "Out To Lunch: The Wards gun/pawn shop",
        "Simplify: Brandon Docks bar, The Loop coffee shop #2/#3; gun shops in The Loop, Mad Mile, Pawnee",
        "Talk: The Loop coffee shop #2/#3 or restaurants, Pawnee pharmacy",
        "The Bottom: The Loop or Mad Mile gun shop",
        "Wake Up Sunshine: The Loop restaurants, Parker Square pawn shop",
        "Where The Sidewalk Ends: The Wards gun/pawn shop",
        "You Burnt Me: Brandon Docks bar; Parker Square basement, pawn shop; Pawnee gun shop; The Wards coffee shop",
        "Hack-only: Blvck And White (muGz feat. SRH)",
        "Hack-only: Dark Steering (Squarepusher)",
        "Hack-only: Ms. Crumby (The Audition)",
      ] },
    watchdogs_ach_31: { cat: "city", flag: "buggy", wide: true, missable: false,
      tip: [
        "Beat level 10 against each of the three drinking opponents. The Pawnee bar opens with Hope is a Sad Thing (Act 3 Mission 1), where T-Bone teaches the game (Watch Dogs Wiki). The extreme 11th level is not needed.",
        "Order: The Wards, then The Loop, then Pawnee. Pawnee mixes both earlier mini-games and is the hardest; save it for last (Watch Dogs Wiki, PlayStation LifeStyle).",
        "Tips (Watch Dogs Wiki): button-prompt rounds have dots for multi-press prompts that time out slower; chained prompts spawn new ones whose timers start at once. In the stick rounds, an orange circle means that stick is reversed. Level 8 and up may need a second person on one stick, or adjusted stick sensitivity. After a win, the next round unlocks after 30 seconds. Failing makes Aiden black out and wake elsewhere.",
        "Bug: for one player it did not pop; it popped later on a replay of a level 10 (Steam bugs guide). Bug: the Wiki says passing out in a drinking game can reset the skill tree; spend skill points after your attempts, or check the tree afterwards.",
      ],
      steps: [
        "The Wards: The Unicorn & Dragon Pub, level 10",
        "The Loop: Miller's Rail Bar, level 10",
        "Pawnee: Jedediah's Bar, level 10 (after Hope is a Sad Thing)",
      ] },

    // ---------------- Police scans and chases ----------------
    watchdogs_ach_14: { cat: "police", missable: false,
      tip: "A civilian about to call the police gets a warning triangle. Run up unarmed and use the takedown prompt to break the phone before the triangle fills (Steam 100% guide, PlayStation LifeStyle). Farm it: fire a few shots in a crowd or carjack a moving car (not a parked one) to set off callers." },
    watchdogs_ach_18: { cat: "police", missable: false,
      tip: "Escape 15 police chases. Most come naturally. To farm, commit crimes, let a call go through, and break line of sight: blockers, bridges, steam pipes, a boat or the L-train tracks (PlayStation LifeStyle, Steam guide by lordfiSh)." },
    watchdogs_ach_19: { cat: "police", missable: false,
      tip: [
        "Raise the chase to level 5 by killing police, then escape (PlayStation LifeStyle). Level 5 brings helicopters and armored units.",
        "Easy chance: the last Act 1 mission, Dressed in Peels, starts at level 4; shoot police until 5 (Steam guide by lordfiSh). The same guide says a later story mission also makes you escape a level 5 chase; it does not name it.",
        "Escape: by boat, by L-train, or along the train tracks; take out the helicopter first (shoot the gunner or use Disable Helicopter) (lordfiSh). PowerPyx suggests a tunnel gate room in north Loop: wait about two minutes for police to leave.",
      ] },
    watchdogs_ach_20: { cat: "police", missable: false,
      tip: [
        "A scan is the stage after a call goes through and before a chase: expanding yellow circles on the minimap. Stay out of them until the scan ends; if you are inside one at 100%, it becomes a chase and does not count (PlayStation LifeStyle).",
        "Unlock Jam Coms in the skill tree (1 point) and craft some. It stalls the scan for a few seconds (Steam 100% guide). To set off a call, carjack a moving car (Steam 100% guide), let the caller finish, then drive away from the circles.",
        "Only 0.8% of Steam players have it, so expect the counter to need patience.",
      ] },
    watchdogs_ach_21: { cat: "police", missable: false,
      tip: [
        "The scan must start at level 5. Build the crime meter first and stop every caller: kill or take down anyone with a red triangle before the call ends (PlayStation LifeStyle, PowerPyx).",
        "Once the meter is full (it shows full but white per the Steam 100% guide), let one call go through. The bar turns yellow and the level 5 scan starts.",
        "Escape: a boat, or a fast car on a long straight road; use Jam Coms if you have to cross a circle (Steam 100% guide). PowerPyx recommends building the wanted level at the north-eastern docks.",
        "Raising the police level costs reputation (PlayStation LifeStyle). A level 5 scan you escape should also count toward White Rabbit Object.",
      ] },

    // ---------------- Combat, driving and skills ----------------
    watchdogs_ach_13: { cat: "combat", missable: false,
      tip: "Ten vehicle takedowns: the car must crash out (a notification appears top right). Ramming, steam pipes, blockers, road spikes and traffic lights work; shooting a car does not count per the Steam 100% guide. Chases and Interception contracts give plenty." },
    watchdogs_ach_15: { cat: "combat", missable: false,
      tip: "Tag 100 enemies: look at them with the profiler out, or through a hacked camera (Steam 100% guide). Gang hideouts and story missions tag dozens; it should come before the story ends." },
    watchdogs_ach_17: { cat: "combat", missable: false,
      tip: [
        "Unlock Focus (1 point), then Improved Focus, Slowed Focus and Maximized Focus (Maximized needs 10 chess puzzles) (Watch Dogs Wiki).",
        "Group four enemies, start Focus, and get four kills before it ends. PowerPyx: shoot through police windshields as their cars arrive. Drinks at restaurants refill Focus (Steam 100% guide). If it fails, reload the autosave.",
      ] },
    watchdogs_ach_22: { cat: "combat", missable: false,
      tip: "Shoot out a tire on 15 different vehicles, parked or moving. Hit the black rubber, not the rim. Use a silenced pistol in a parking lot so nobody calls the police (Steam 100% guide, PlayStation LifeStyle)." },
    watchdogs_ach_23: { cat: "combat", missable: false,
      tip: "Unlock IED in the skill tree (2 points). PowerPyx says IEDs cost $300 at Tobias's shop in The Loop. Start a police chase, step out, and throw the IED where two police cars stop together, then detonate. Gang hideouts with lures also work (Steam 100% guide). If it fails, reload the autosave to get the IED back (PowerPyx)." },
    watchdogs_ach_37: { cat: "combat", wide: true, missable: false,
      tip: [
        "52 skills for 137 skill points (Steam 100% guide). Points come with levels: story, side missions, stopping crimes, kills and online wins all give XP (PlayStation LifeStyle). Tier 2 skills open after Act 1 Mission 5 (Watch Dogs Wiki). All 137 points need level 50 and every Gang Hideout (PS4 Trophies Gaming).",
        "Six skills are locked behind activities; the tree shows the condition (Watch Dogs Wiki).",
        "Bug: the Wiki says passing out in a drinking game can reset the skill tree. Do Social Lubricant before you spend the last points, then check the tree.",
      ],
      steps: [
        "Critical Focus: finish 1 Criminal Convoy",
        "Quick Switch: stop 1 crime with the Crime Detection System",
        "Offensive Driver: finish 5 Fixer Contracts",
        "Rapid Reload: finish 5 Gang Hideouts",
        "Auto Weapons Expert: reach wave/level 5 in NVZN",
        "Maximized Focus: finish 10 chess puzzles",
        "Spend every remaining point until all 52 are bought",
      ] },

    // ---------------- Online modes ----------------
    watchdogs_ach_32: { cat: "online", flag: "online", wide: true, missable: false,
      tip: [
        "Status (late 2026): online still works. Steam threads from Oct-Nov 2026 show players doing online and Bad Blood co-op achievements together, and a Steam guide comment dated 21 Sep 2026 says the fix still works. Ubisoft servers are described as unstable at times.",
        "Catch: many Steam copies do not have online access on the Ubisoft account. Test first: open the phone, check your online profile and search for a session. If you played online in 2014-15 on this account it may already work; no source confirms that.",
        "Fixes reported on Steam: (1) ask Ubisoft Support for a key with proof of purchase; a commenter says it took 2 to 8 weeks. (2) A Steam guide has players buy the Standard Edition on Ubisoft Connect, play it 10 to 20 minutes, then go back to the Steam copy; that means owning a second copy. (3) NexusTools runs custom servers (Nexus Mods, work in progress); a guide says all modes work there. Saves are separate between the two copies.",
        "The mode: start Online Hacking from the Online Contracts app on the phone. Find the target, start the hack, and stay hidden: the search radius shrinks as the hack progresses (PlayStation LifeStyle). Matchmaking is slower than tailing, so do it with a partner (Steam online-fix guide).",
        "Friend-list bug: friends show as blank slots; click the slot anyway and retry after a few seconds (Steam bugs guide). Some players with the fix cannot join friends' lobbies at all (Steam thread, Oct-Nov 2026). Invasions inside Bad Blood do not count (Steam bugs guide).",
      ] },
    watchdogs_ach_33: { cat: "online", flag: "online", missable: false,
      tip: "Online Tailing from the Online Contracts app: Request Tailing Target, then profile and follow the target until the observe meter hits 100% without being profiled. Act like a civilian: no wild driving, no weapon out (PlayStation LifeStyle). Ten successes. With a partner, they simply leave you alone. See Hackification for online access." },
    watchdogs_ach_34: { cat: "online", flag: "online", missable: false,
      tip: "Online Races from the Online Contracts app, Join Public Session. You must finish; a DNF does not count, but winning is not needed (PlayStation LifeStyle). It must be a public session: with a partner, both search at the same time. A Steam guide warns matchmaking can take hours and a leaver sends you back to the search (Steam online-fix guide, 2026). See Hackification for online access." },
    watchdogs_ach_36: { cat: "online", flag: "online", missable: false,
      tip: "Finish one Online Tailing without the target detecting you; it comes with Piggyback (PlayStation LifeStyle, Steam online-fix guide). With a partner who does not search for you, it is guaranteed." },
    watchdogs_ach_38: { cat: "online", flag: "online", missable: false,
      tip: [
        "Someone must tail you successfully 5 times. There is no counter in game, and random invaders are rare now (PlayStation LifeStyle).",
        "Method (Steam guide, 2026): you and a friend are friends on Ubisoft Connect, both play as Aiden. You go idle in your world with Online Invasions and friend invasions on. The friend quits to the main menu, comes back as Aiden, and tails you from the friend list in Online Tailing mode, not Hacking. Your name may show as a blank slot; pick it anyway. On an error, back to menu and retry. Let each tail finish; it popped after 4 or 5.",
        "Do not be in a shootout or menu, or the friend gets a busy message (Steam online-fix guide). Tails in Bad Blood do not count (Steam bugs guide).",
      ] },

    // ---------------- Bad Blood (T-Bone) ----------------
    watchdogs_ach_40: { cat: "dlc", flag: "dlc", missable: false,
      tip: "Bad Blood story, Act 1. The DLC is a separate T-Bone campaign of 10 missions set a year after the main game (Watch Dogs Wiki). Fading Signal opens the contracts, so finish it early (PlayStation LifeStyle)." },
    watchdogs_ach_41: { cat: "dlc", flag: "dlc", missable: false,
      tip: "Bad Blood story, Act 2. Along the story, Needs of the Few unlocks Eugene, the RC car, and Bait opens the first side investigation (PlayStation LifeStyle). No source read lists which missions fall in which act." },
    watchdogs_ach_42: { cat: "dlc", flag: "dlc", missable: false,
      tip: "Bad Blood story, Act 3. The last mission has four searching enemies close together before the final area: a chance for Negative Eugenics (PlayStation LifeStyle). If you miss it, a Steam guide uses a repeatable contract instead." },
    watchdogs_ach_43: { cat: "dlc", flag: "dlc", missable: false,
      tip: "Street Sweep contracts for the Chicago South Club: orange fist icons, open after Fading Signal. Solo or co-op; co-op runs count here and toward Tag Team (PlayStation LifeStyle). Do some in co-op to stack." },
    watchdogs_ach_44: { cat: "dlc", flag: "dlc", missable: false,
      tip: "Militia contracts: orange icons with two arrows, open after Fading Signal; solo or co-op (PlayStation LifeStyle). At 15 Militia contracts the RC car's detonator unlocks, which Negative Eugenics needs." },
    watchdogs_ach_45: { cat: "dlc", flag: "dlc", missable: false,
      tip: "Bad Blood Fixer contracts: orange icons with horizontal lines, open after Fading Signal; solo or co-op (PlayStation LifeStyle). These are separate from the 40 base-game Fixer Contracts." },
    watchdogs_ach_46: { cat: "dlc", flag: "dlc", missable: false,
      tip: "29 driving missions: orange steering-wheel icons, open after Fading Signal. Single player only; they cannot be done in co-op (PlayStation LifeStyle)." },
    watchdogs_ach_47: { cat: "dlc", flag: "online", missable: false,
      tip: [
        "Bad Blood DLC. Ten co-op missions: open them from the phone or the white skull icon after Fading Signal. Chicago South Club, Militia and Fixer contracts can all be played co-op, and each counts toward its own 20 as well (PlayStation LifeStyle). Optional objectives are not needed (Steam online-fix guide).",
        "Status (Nov 2026): co-op works. Players in a Steam thread were pairing up for it in Nov 2026, and the online-fix guide author completed it. Both players need Bad Blood and online access (see Hackification). Public matchmaking rarely finds anyone; arrange a partner in the Steam discussions or the Ubisoft Discord.",
      ] },
    watchdogs_ach_48: { cat: "dlc", flag: "dlc", missable: false,
      tip: "Bad Blood has two side investigations (white Watch Dogs logo icons). The first opens after the story mission Bait, the second after Illusions (PlayStation LifeStyle).",
      steps: ["First investigation (after Bait)", "Second investigation (after Illusions)"] },
    watchdogs_ach_49: { cat: "dlc", flag: "dlc", missable: false,
      tip: [
        "Needs: Eugene the RC car (story mission Needs of the Few) and its detonator (15 Militia contracts) (PlayStation LifeStyle).",
        "Method (Steam guides): take a contract where you download from laptops with no guards present, such as a repeatable Fixer contract in south Brandon Docks with two laptops. Start the download, hide, and park the RC car at a spot where the reinforcement cars arrive. Blow it up when a full car stops. If it fails, restart from the autosave.",
        "Catch: cars may carry only 2 or 3 enemies; one commenter needed about 30 tries and suggests the highest difficulty so they spawn with 4. Another guide uses a Militia contract where you let them call backup. The final story mission also offers four grouped enemies (PlayStation LifeStyle).",
      ] },
  },
};
