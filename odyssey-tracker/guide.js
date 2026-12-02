// Guide data for the Assassin's Creed Odyssey tracker (Steam app 812140).
// Keys are lower-case Steam API names ("001".."093"), so Steam unlocks match exactly.
// `steps` become a per-achievement checklist saved in the browser.
// `flag` marks planning concerns: the two paid story arcs (Legacy of the First Blade,
// The Fate of Atlantis). The Lost Tales of Greece quests are free updates.
// Version: last title update found is 1.5.6 (Dec 2021). No 2025-2026 patch or
// achievement change was found. Microsoft's Windows 11 24H2 known issue says Odyssey
// was not affected and needed no fix.
// Sources:
//   https://www.powerpyx.com/assassins-creed-odyssey-trophy-guide-roadmap/ (base game, missables, bugs)
//   https://www.powerpyx.com/assassins-creed-odyssey-all-underwater-locations/ (42 locations + comments)
//   https://www.powerpyx.com/acod-xenias-treasure-map-locations-feather-bracelet-shell-flute-lyre-coffer/
//   https://www.powerpyx.com/assassins-creed-odyssey-birds-of-a-feather-side-quest-walkthrough/
//   https://www.exophase.com/game/assassins-creed-odyssey-steam/achievements/ (DLC groupings)
//   https://assassinscreed.fandom.com/wiki/Assassin%27s_Creed:_Odyssey_achievements (episode mapping)
//   https://assassinscreed.fandom.com/wiki/The_Lost_Tales_of_Greece
//   https://assassinscreed.fandom.com/wiki/Free_Their_Minds,_the_Rest_Will_Follow (Conqueror lockout)
//   https://assassinscreed.fandom.com/wiki/The_Rebellion%27s_Uprising (Conqueror lockout)
//   https://assassinscreed.fandom.com/wiki/Odyssey_Into_the_Past (Friend Worth Dying For not missable)
//   https://assassinscreed.fandom.com/wiki/Test_of_Judgment
//   https://assassinscreed.fandom.com/wiki/Mysterious_Malady (Timosa)
//   https://assassinscreed.fandom.com/wiki/The_Last_Magi , /Smoke_and_Fury , /Golden_Harbinger (Gergis)
//   https://assassinscreed.fandom.com/wiki/Remnant_of_the_Ancients , /The_Sword_of_Kings
//   https://assassinscreed.fandom.com/wiki/Pride_of_the_Lion , /Judgment_of_the_Lion , /Makedonian_Lion
//   https://assassinscreed.fandom.com/wiki/Order_of_Hunters , /Order_of_the_Storm , /Order_of_Dominion
//   https://assassinscreed.fandom.com/wiki/Skill_Tree_(Assassin%27s_Creed:_Odyssey) (Rush Assassination, Rapid Fire, Blessing of Kronos)
//   https://assassinscreed.fandom.com/wiki/The_Fallen , /Tartaros_Rift , /Persephone%27s_Overseers , /Give_%27Em_Hades
//   https://assassinscreed.fandom.com/wiki/Forge_of_Atlantis , /Fire_Amid_the_Water , /Hekatonchires
//   https://www.gamepressure.com/assassins-creed-odyssey/trophy-guide/zfbb74 (LotFB and Lost Tales trophies)
//   https://www.gamepressure.com/assassins-creed-odyssey/stink-eye/z0b5f3
//   https://www.gamepressure.com/assassins-creed-odyssey/what-are-marble-maiden-tributes/z0c26e (+ 4 region pages)
//   https://www.gamepressure.com/assassins-creed-odyssey/list-of-all-perception-of-hermes/z510749 (+ insight pages)
//   https://www.gamepressure.com/assassins-creed-odyssey/how-to-switch-between-the-worlds/z3c268
//   https://www.gamepressure.com/assassins-creed-odyssey/can-i-play-without-the-main-story/z1c2c9
//   https://consolepulse.com/multiplatform/assassins-creed/guides/ac-odyssey-legacy-first-blade-complete-guide
//   https://consolepulse.com/multiplatform/assassins-creed/guides/ac-odyssey-fate-atlantis-complete-guide
//   https://news.ubisoft.com/en-us/article/348606/assassins-creed-odyssey-4-epic-things-to-discover-in-episode-1-of-the-fate-of-atlantis-story-arc
//   https://news.ubisoft.com/en-us/article/5aIOzLr1wOc3tljfl9o64X/assassins-creed-odyssey-enter-the-underworld-in-torment-of-hades
//   https://news.ubisoft.com/en-us/article/2Yz8kyAu7MbAItRTyt7XTv/assassins-creed-odyssey-rule-the-first-civilization-in-judgment-of-atlantis
//   https://www.ubisoft.com/en-ca/game/assassins-creed/news/1C3vdXXHy9IkvRIpeSD8bq/this-month-in-assassins-creed-odyssey-december-2018
//   https://www.ubisoft.com/en-us/game/assassins-creed/news/5N8NHw54jGIDPbiSePoxo9/this-month-in-assassins-creed-odyssey-february-2019-update
//   https://www.ubisoft.com/en-gb/game/assassins-creed/news/5Gyva15dyOsSBE91wYvVY9/assassins-creed-odyssey-151-patch-notes
//   https://learn.microsoft.com/en-us/windows/release-health/known-issues/known-issue-3448
window.GUIDE = {
  appid: "812140",
  title: "Assassin's Creed Odyssey",
  titleAccent: "Odyssey",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from PowerPyx, the Assassin's Creed Wiki (Fandom), Gamepressure, ConsolePulse, Exophase, and Ubisoft news and patch notes.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#13598c", accent2: "#a14e12" },
    dark: { accent: "#6fb4e8", accent2: "#f0a35e" },
  },
  flags: {
    lotfb: { label: "Legacy of the First Blade (DLC)", tone: "accent" },
    foa: { label: "The Fate of Atlantis (DLC)", tone: "accent2" },
  },
  highlight: { flag: "foa", label: "Fate of Atlantis left", note: "Start with The Heir of Memories, never the Level 52 shortcut" },
  missables: "One missable: The Conqueror. Free 8 humans in each of Minos's Faith, Pheraia's Retreat and Deukalion's Heritage before you start The Rebellion's Uprising. Trap: the Level 52 Fate of Atlantis shortcut earns no achievements. Everything else stays open in free roam or through the portals.",
  categories: [
    ["lost", "Lost Tales of Greece (free)"],
    ["hunted", "First Blade 1: Hunted"],
    ["heritage", "First Blade 2: Shadow Heritage"],
    ["bloodline", "First Blade 3: Bloodline"],
    ["elysium", "Atlantis 1: Fields of Elysium"],
    ["hades", "Atlantis 2: Torment of Hades"],
    ["atlantis", "Atlantis 3: Judgment of Atlantis"],
    ["explore", "Exploration"],
    ["quests", "Questlines and myths"],
    ["combat", "Combat and conquest"],
    ["naval", "Ship and crew"],
    ["gear", "Gear and engraving"],
    ["story", "Main story and Cult"],
  ],
  achievements: {
    // ---------------- Lost Tales of Greece (free updates) ----------------
    "051": { cat: "lost" },
    "052": { cat: "lost" },
    "054": { cat: "lost" },
    "055": { cat: "lost" },
    "063": { cat: "lost" },
    "053": { cat: "lost", missable: false,
      tip: [
        "Free Lost Tale. Find the mysterious woman at the Port of Kechries in Korinthia; it opens after Episode 5 (Fandom, Gamepressure).",
        "Five tests: Judgment, then Faith or Character (your choice picks one; only one can be completed), then Adaptability and Courage. Gamepressure says the achievement unlocks after the last test, the tomb by the volcano, whatever you choose along the way.",
      ],
      steps: ["Test of Judgment (Megara graveyard)", "Test of Faith or Test of Character", "Test of Adaptability", "Test of Courage"] },
    "056": { cat: "lost", missable: false,
      tip: [
        "Free Lost Tale. Start A Gathering Storm with Magistrate Periktione near the waterfall in Lalaia, Phokis (Fandom). Lost Tales need Chapter 5 of the main story (Ubisoft).",
        "Seven quests: A Gathering Storm, Sharp Lessons, Daughters of Artemis and Daughters of Aphrodite, Learning the Land, The Ore of Aphrodite, The Best Defense, Blood for Aphrodite. The quests offer choices about the village; no source says a choice blocks the achievement.",
      ] },
    "057": { cat: "lost", missable: false,
      tip: [
        "Free Lost Tale. Go to the poetry festival on the Boeotia coast and start Praxilla's Admirer with Alkibiades and Orchimedes. Ubisoft recommends level 34+ and Chapter 5.",
        "Chain: Praxilla's Admirer, Lyre Lyre, Repairing the Lyre, Praxilla's Legacy.",
      ] },
    "058": { cat: "lost", missable: false,
      tip: [
        "Free Lost Tale. Clear the bandit camp at the Altar of the Cyclops in Korinthia and free Lykinos to start Prodigal Son's Return (Fandom, Ubisoft).",
        "Chain: Prodigal Son's Return, Honoring the Dead (Bloody Libation, Dressing up for Charon), Career Orientation, Wounds of Days Gone By, Moving On.",
      ] },
    "059": { cat: "lost", missable: false,
      tip: [
        "Free Lost Tale with Barnabas. Read the quest he posts on the Adrestia's message board, then sail to the pirate camp in Boulder Bay on Skyros (Odyssey Into the Past).",
        "Choices do not cost the achievement: Fandom says refusing to check the cave for Leda ends the tale early and the achievement still unlocks. Agree with Barnabas if you want the full chain to Daddy's Home and Demeter's Fire.",
      ] },
    "060": { cat: "lost", wide: true, missable: false,
      tip: [
        "Free Lost Tale and the gate to The Fate of Atlantis. It appears after the Pythagoras story (Between Two Worlds) is complete: a cryptic note sends you to the Poseidon statue on the Island of Triton, south of Chios (Fandom, Ubisoft).",
        "Then Finding Theras on Seriphos, then Three Symbols Entombed: the tombs of Agamemnon, Eteokles and Orion. Ubisoft lists this tale as required before Fields of Elysium on a normal save.",
        "DLC plan, in this order. Each step unlocks the next: Legacy of the First Blade needs the Naxos questline and level 28 (Ubisoft); each later episode needs the one before (ConsolePulse).",
      ],
      steps: [
        "Base cleanup: Stink Eye, Infamous, I Have the Power, Wrath of the Amazons, Hermes's Homie and Hippokrates any time; Xenia after Episode 7; Child of Poseidon after We're Not Thieves (Keos)",
        "Free Lost Tales any time after Chapter 5: Divine Intervention, Lalaia, Poet's Legacy, Brother's Seduction, Friend Worth Dying For, One Really Bad Day, Every Story Has an Ending",
        "Legacy of the First Blade 1 Hunted (Makedonia): clear the Order of Hunters, kill the lion, Breaking the Limit with Pride of the Lion",
        "LotFB 2 Shadow Heritage (Achaia): Tides of War before Leviathan's Maw, Order of the Storm, Rapid Fire and Judgment of the Lion tasks",
        "LotFB 3 Bloodline (Messenia): Order of Dominion, Golden Harbinger headshots, then Remnant of the Ancients for Kingmaker",
        "The Heir of Memories (this entry); then choose normal progression, NOT the Level 52 shortcut",
        "Fate of Atlantis 1 Elysium: free 8 humans in all 3 regions BEFORE The Rebellion's Uprising (The Conqueror)",
        "Fate of Atlantis 2 Underworld: kill the Fallen that carry armor pieces, finish the Armor of the Fallen, then the rifts and Veils, the remaining Fallen, and Labors of the Keeper",
        "Fate of Atlantis 3 Atlantis: 9 adamant ingots, Knowledge Sequence, Blessing of Kronos kills, then the finale",
      ] },
    "061": { cat: "lost", missable: false,
      tip: [
        "Free Lost Tale. Talk to General Megakles at the beacon on the cape by Alponos, Lokris, to start Righting a Wrong; someone is posing as the Eagle Bearer (Fandom).",
        "Chain: Righting a Wrong, A Town in Need, Indeed (A Horse, of Course; Ajax on Fire; The Blind Blacksmith), Here Be Pirates, There Can Be Only One. Fandom notes the pirate ships can spawn early; sinking them first auto-completes that objective.",
      ] },
    "062": { cat: "lost", missable: false,
      tip: [
        "Free Lost Tale. Talk to Herodotos aboard the Adrestia after he gets a letter (Letter from Home), then sail him to Pythagoreion on Samos.",
        "Chain: Letter from Home, Regrets, Followers of Truth, Family Values, Defense of Samos, Moving Forward. Defense of Samos opens only after Family Values. A community guide lists level 63 but says it depends on your own level.",
      ] },

    // ---------------- Legacy of the First Blade 1: Hunted ----------------
    "065": { cat: "hunted", flag: "lotfb" },
    "064": { cat: "hunted", flag: "lotfb", missable: false,
      tip: [
        "Kill (or tame) the white Makedonian Lion on its perch at the top of Mount Athos, on the Chalkidike peninsula in Makedonia. It belongs to Hunted (Fandom, Gamepressure).",
        "Fandom: the lion counts as an alpha animal, so taming it also unlocks the achievement. Gamepressure warns it can be high level.",
      ] },
    "066": { cat: "hunted", flag: "lotfb", wide: true, missable: false,
      tip: [
        "Finish the Hunted main story; the last quest is Protector of Persia (Gamepressure). Start: the orange quest The Horsemen Cometh in Makedonia, once you are level 28+ and have finished the Naxos questline (Ubisoft).",
        "Two choices in Hunted change scenes but not this achievement: who you accuse in Mysterious Malady, and the standoff in Whimpers Through the Fog (Fandom, ConsolePulse).",
      ],
      steps: [
        "The Horsemen Cometh (Makedonia, orange marker)",
        "Shadow of a Legend (reward: Pride of the Lion, keep it for Breaking the Limit)",
        "The Order of Hunters / More Questions than Answers",
        "Hunting the Huntsman: Mysterious Malady (attack Timosa), Revealing the Recruiter, Whimpers Through the Fog",
        "Protector of Persia",
        "Before leaving: kill every Order of Hunters member (Shadow Heritage will not start until you do), then the Makedonian Lion and Breaking the Limit",
      ] },
    "067": { cat: "hunted", flag: "lotfb", missable: false,
      tip: [
        "Equip Pride of the Lion, the sword Darius gives you after Shadow of a Legend. Its engraving adds one more chain to Rush Assassination (Fandom). Rush Assassination at level 3 chains 3 times, so level 3 plus the sword reaches 4.",
        "Find four enemies standing close together and unaware, such as a camp or fort courtyard. Rush Assassinate the first and keep chaining. Gamepressure: each of the 4 only needs to be hit; they do not have to die.",
      ] },
    "068": { cat: "hunted", flag: "lotfb", wide: true, missable: false,
      tip: [
        "Kill every Ancient in the Order of Hunters; track them in the Order menu like the Cult of Kosmos. Loot each body, since a clue can be on it (ConsolePulse).",
        "Timosa: in Mysterious Malady, attack Timosa, not the magistrate. If you pick the magistrate she escapes, but Fandom says a clue then points you to the Aristeas Military Camp, so she stays reachable.",
        "Every Ancient's medallion also feeds Kingmaker later.",
      ],
      steps: ["Pactyas the Huntsman (Magus, story)", "Akantha the Deceiver", "Bubares the Conspirator", "Echion the Watcher", "Konon the Fighter", "Phratagoune the Keeper", "Timosa the Physician"] },

    // ---------------- Legacy of the First Blade 2: Shadow Heritage ----------------
    "069": { cat: "heritage", flag: "lotfb", missable: false,
      tip: [
        "Get 10 kills with the arrows of Rapid Fire, a Hunter ability that Fandom lists under Shadow Heritage. Hold the fire button to shoot a stream; each arrow costs about a third of an adrenaline segment at level 1, and higher levels allow special arrows (Fandom).",
        "Method: fill adrenaline, then aim at weak or already-damaged enemies so single arrows finish them, for example bandits in a low-level camp. Sources give no other tips.",
      ] },
    "070": { cat: "heritage", flag: "lotfb", missable: false,
      tip: [
        "Set 10 enemy ships on fire. ConsolePulse uses Chimera's Breath, the prow flamethrower: weaken small ships, close in and burn them without sinking them first.",
        "Get Chimera's Breath from the side quest Tides of War (from Parmys, after Theatrics and Espionage): recover 4 code books, 2 in the Patrai Military Shipyard and 2 on the Tempest's ships off Achaia. Do it before Leviathan's Maw so you can use it in the finale (ConsolePulse, Fandom).",
      ] },
    "071": { cat: "heritage", flag: "lotfb", missable: false,
      tip: [
        "Equip Judgment of the Lion, Phila's heavy axe, the reward for Leviathan's Maw. Its engraving restores 10% health on a successful parry (Fandom).",
        "A parry likely counts only when it actually heals, so take some damage first (ConsolePulse). Parry ordinary soldiers, not elites with unblockable attacks, until 10 heals register.",
      ] },
    "072": { cat: "heritage", flag: "lotfb", missable: false,
      tip: [
        "Story achievement in the Shadow Heritage finale, Home. Fandom calls the romance there unavoidable and ConsolePulse says no dialogue path removes it, so you cannot miss it. Kassandra pairs with Natakas, Alexios with Neema.",
        "Ubisoft renamed it from Growing Up after complaints; the trigger stayed the same.",
      ] },
    "073": { cat: "heritage", flag: "lotfb", missable: false,
      tip: [
        "Kill every Ancient in the Order of the Storm in Achaia; use the Order menu, and check ships as well as land targets (ConsolePulse).",
        "The Order has 5 members (Fandom, Gamepressure, Access the Animus wiki).",
      ],
      steps: ["Phila the Tempest (Magus, Leviathan's Maw)", "Augos the All-Seeing", "Megakreon the Unbreakable", "Nestor the Formidable", "Sophos the Broker"] },

    // ---------------- Legacy of the First Blade 3: Bloodline ----------------
    "074": { cat: "bloodline", flag: "lotfb" },
    "075": { cat: "bloodline", flag: "lotfb", missable: false,
      tip: [
        "Story: finish the Bloodline main story, ending with the quest Legacy of the First Blade (Gamepressure, ConsolePulse). No source calls it missable; the final choice about Elpidios changes only dialogue (Fandom).",
        "Route: The Simple Life, A Flight in Fire, Answers from Ashes, Two Knives Against the Dark, The Last Magi, Smoke and Fury, Legacy of the First Blade.",
      ] },
    "076": { cat: "bloodline", flag: "lotfb", missable: false,
      tip: [
        "Equip the Golden Harbinger staff, dropped by Gergis. Spare him in The Last Magi or not: you fight him either there or in Smoke and Fury, so you get the staff either way (Fandom).",
        "Its engraving restores 1% health on headshots (Fandom). With the staff equipped as your melee weapon, get 10 bow headshot kills. Likely each must heal, so stay below full health (ConsolePulse: take recoverable damage). Use weak enemies that die to one headshot.",
      ] },
    "077": { cat: "bloodline", flag: "lotfb", missable: false,
      tip: [
        "After the Bloodline finale you get a broken blade. Take it to the artisan smith at the Oikos of the Olympians in Kirrha, Phokis (Remnant of the Ancients).",
        "He needs the medallions of every member of all three branches: Hunters, Storm and Dominion (Fandom). With members left he sends you back; kill and loot them, then return. ConsolePulse: if all portraits are done and an item is missing, reload before the last Order kill and loot again.",
      ] },
    "078": { cat: "bloodline", flag: "lotfb", wide: true, missable: false,
      tip: [
        "Kill every Ancient in the Order of Dominion in Messenia; use the Order menu. Fandom lists the members below.",
        "Gergis: sparing him in The Last Magi only delays the fight to Smoke and Fury, so the branch stays completable (Fandom).",
      ],
      steps: ["Amorges, the Tusk of Persia (story finale)", "Gergis the Herald (Magus)", "The Immortals (Magi, story)", "Artazostre the Silence", "Dimokrates the Destroyer", "Gaspar the Gatekeeper", "Harpagos", "Pithias the Architect"] },

    // ---------------- Fate of Atlantis 1: Fields of Elysium ----------------
    "079": { cat: "elysium", flag: "foa", missable: false,
      tip: [
        "Kill the three Overseers: Aegea, Atalanta and Iphigenia (Fandom, Ubisoft). Fandom places one in A Lover and A Fighter (Fortress of the Three Sisters) and the other two in Give 'Em Hades, both main quests.",
        "Each guards an outpost; Ubisoft says the outposts have Torches of Hypnos that only an arrow can destroy.",
      ] },
    "080": { cat: "elysium", flag: "foa", missable: false,
      tip: "Story achievement of Fields of Elysium (Fandom groups it under episode 1; ConsolePulse calls it the episode's identity story beat). Sources do not name the exact quest. Expect it on the main path; no source calls it missable." },
    "081": { cat: "elysium", flag: "foa", wide: true, missable: false,
      tip: [
        "Destroy all 18 Marble Maiden Tributes: Persephone statues, each guarded by a few soldiers. Each gives an ability point and lowers Persephone's sway (Gamepressure, Ubisoft). The map shows which are destroyed.",
        "Two are hidden: in Minos's Faith one sits inside a cave by the Mortal Encampment and one at the end of an underwater cave near the Mausoleum of the Kingless Queen.",
      ],
      steps: [
        "Pheraia's Retreat: west of House of the Bloodline", "Pheraia's Retreat: north of Dead Heroes Haven", "Pheraia's Retreat: west of Stroma's High Peak",
        "Pheraia's Retreat: by Heart of Elysium", "Pheraia's Retreat: by Sacred Sanctuary", "Pheraia's Retreat: by Iphigenia's Compound",
        "Deukalion's Heritage: east of Village of the Glorious Dead", "Deukalion's Heritage: east of Iapetos' Ruins (world edge)", "Deukalion's Heritage: by Fortress of the Three Sisters",
        "Minos's Faith: cave by Mortal Encampment", "Minos's Faith: by Veiled Altar of Hermes", "Minos's Faith: Ariadne's Fields",
        "Minos's Faith: base of mountain by Pillar of Dionysos", "Minos's Faith: underwater cave by Mausoleum of the Kingless Queen", "Minos's Faith: edge of region, west of the Mausoleum",
        "Asphodel Fields: border with Asylum", "Asphodel Fields: eastern plain", "Asphodel Fields: by Asphodel's Arboretum",
      ] },
    "082": { cat: "elysium", flag: "foa", missable: false,
      tip: [
        "Collect the 4 Keeper's Insights in Elysium (stone tablets in Perception of Hermes sites). Gamepressure says you visit each during story missions; activating the fourth completes the quest A Growing Perception.",
        "Collecting counts even before you can use them; an enhancement only applies to an ability at level 3 (Ubisoft). Not missable: portals connect the realms, so you can return later (Ubisoft, Gamepressure).",
      ],
      steps: ["Sunken Jaw of the Styx (underwater cave, Asylum / Deukalion's Heritage border)", "Dead Heroes Haven (via Gaia's Underpass in Asylum)", "Veiled Altar of Hermes (Minos's Faith, climb the mountain)", "Buried Silence Cave (near Persephone's Akropolis)"] },
    "083": { cat: "elysium", flag: "foa", wide: true, missable: "Before you start The Rebellion's Uprising (Fields of Elysium finale)",
      tip: [
        "Missable. Complete Free Their Minds, the Rest Will Follow: free 8 mind-controlled soldiers in each of Minos's Faith, Pheraia's Retreat and Deukalion's Heritage. Then win the conquest battle in The Rebellion's Uprising.",
        "Fandom: finishing The Rebellion's Uprising first abandons Free Their Minds for good and costs The Conqueror. Make a manual save before No Good Deed and before The Rebellion's Uprising (ConsolePulse).",
        "How to free them: knock the soldier out with your fists, then use the Staff prompt. Killing them does not count (Ubisoft, ConsolePulse).",
      ],
      steps: ["Pheraia's Retreat: 8 freed", "Deukalion's Heritage: 8 freed", "Minos's Faith: 8 freed", "Quest Free Their Minds shows complete", "Manual save", "No Good Deed, then The Rebellion's Uprising: win the conquest"] },

    // ---------------- Fate of Atlantis 2: Torment of Hades ----------------
    "084": { cat: "hades", flag: "foa", missable: false,
      tip: "Story: Torment of Hades opens with the Cerberos fight in Guardian of the Gates (Ubisoft, Fandom). Sources give no boss-specific tips." },
    "085": { cat: "hades", flag: "foa", missable: false,
      tip: [
        "Close every Tartaros Rift in the Underworld. A rift is a circle on the ground with shadow souls around it; step into it to make the souls fightable, then kill them. Being inside drains you; each Armor of the Fallen piece reduces the strain and the full set removes it (Fandom).",
        "Some rifts sit behind Tartaros Veils, which only the full five-piece Armor of the Fallen lets you pass (Fandom, ConsolePulse). Collect the set first. ConsolePulse counts 18 rifts; no second source gives a count.",
      ] },
    "086": { cat: "hades", flag: "foa", wide: true, missable: false,
      tip: [
        "Defeat all 11 Fallen; the Fallen menu works like the mercenary list (ConsolePulse). Most are enemies you killed in the base game. The four heroes sit on top and are fought, then recruited as Hades's guards (Ubisoft). Fallen carry the Armor of the Fallen pieces.",
      ],
      steps: [
        "Cyclops of Kephallonia", "The Poisoner of Athens", "Testikles the Olympian",
        "Deianeira the Boeotian Champion", "Epiktetos the Forthcoming", "Swordfish of Octopus Bay", "The Monger of Korinthia",
        "Achilles the Trojan War Hero", "King Agamemnon of Mycenae", "Herakles the Legendary", "Perseus the Gorgon Slayer",
      ] },
    "087": { cat: "hades", flag: "foa", missable: false,
      tip: "Collect the 3 Keeper's Insights in the Underworld. Gamepressure says each is reached on the main storyline. Not missable: the portals let you return.",
      steps: ["Den of Judgment (western Underworld, top of the rock; three hounds guard it)", "Birth Cave of Kronos (Scorched Lands, drop into the hole in Kronos's Treasury)", "Hall of Maniai (Mourning Fields; Achilles stands on the way)"] },
    "088": { cat: "hades", flag: "foa", missable: false,
      tip: "Story: finish Torment of Hades with Labors of the Keeper, the confrontation with Hades after you place the guardians and settle Charon's lost souls (Fandom, ConsolePulse)." },

    // ---------------- Fate of Atlantis 3: Judgment of Atlantis ----------------
    "089": { cat: "atlantis", flag: "foa", missable: false,
      tip: [
        "Blessing of Kronos is the Atlantis enhancement of Venomous Attacks. Raise Venomous Attacks to level 3, collect its Keeper's Insight in Atlantis, then toggle the enhancement on in the ability menu (Fandom, Ubisoft). Gamepressure's insight names suggest Insight of Blessings; no source confirms which.",
        "Activate it, then land 10 Isu soldier kills while it runs: it lasts 15 seconds and gives adrenaline on hits plus immunity to Isu adrenaline drain (Fandom). Kills without it active do not count (ConsolePulse). Use it at a guarded Atlantis compound and chain kills inside each window.",
      ] },
    "090": { cat: "atlantis", flag: "foa", missable: false,
      tip: "Fill all three levels of Isu knowledge. Main quests, Isu codices, Keeper's Insights and scanned Isu Caches raise it; each tier opens gated barriers (Ubisoft, ConsolePulse). Clear every compound fully as you go. Patch 1.5.1 fixed a bug that reset gathered Isu knowledge, so play fully updated." },
    "091": { cat: "atlantis", flag: "foa", missable: false,
      tip: [
        "Collect the 9 Adamant ingots in Atlantis archives and repositories (several sit at the Keeper's Insight sites in the Porimos Ring). Then forge the mace, spear and dagger at the Forge of Atlantis, in a cave far beneath the Palace of Poseidon (Fandom, Ubisoft).",
        "Each weapon costs 3 ingots and can be forged once. The Warrior, Hunter or Assassin version does not matter for the achievement (Ubisoft, ConsolePulse).",
      ] },
    "092": { cat: "atlantis", flag: "foa", missable: false,
      tip: "Collect the 3 Keeper's Insights in Atlantis, all in the Porimos Ring behind caves by the water with golden doors (Gamepressure). Clear the guards first; each site also has codices and loot for the Knowledge Sequence.",
      steps: ["Insight of War (western Porimos Ring)", "Insight of Blessings (eastern Porimos Ring)", "Insight of the Titan (northern Porimos Ring)"] },
    "093": { cat: "atlantis", flag: "foa", missable: false,
      tip: "Story boss: Poseidon sends you to end the project under his palace, and you fight a Hekatoncheir there (Fandom). Fandom notes the description should read Hekatoncheir; you face one. Sources give no boss tactics." },

    // ---------------- Exploration ----------------
    "046": { cat: "explore" },
    "011": { cat: "explore", wide: true, missable: false,
      tip: [
        "Complete all 42 underwater locations: loot every sunken treasure until each shows a checkmark on the map. Use Ikaros to mark the chests. All open once you have the ship (PowerPyx), except the locked chest at #21.",
        "Catches from PowerPyx comments: the Submerged Minoan Palace (#21) has a locked chest that needs a key from the end of the side quest We're Not Thieves on Keos (Access the Animus wiki), and one player found a second chest there only with Ikaros. Several players needed a second pass before the achievement fired. A spear with the Breathe Underwater engraving (Poseidon's Trident) makes deep dives easy.",
        "Sunken Wreck of Datis (#30) also gives a female crew for Wrath of the Amazons.",
      ],
      steps: [
        "1 Ktesipo's Shipwreck", "2 Islet of Zeus", "3 Poseidon's Fury", "4 Sunken Temple of Demeter", "5 Ketos Shipwreck",
        "6 Alekto Shipwreck", "7 Ruins of Arne", "8 Persian Remains", "9 Purrhos the Red", "10 Underwater Cavern",
        "11 Sunken Temple of Aphrodite", "12 Smuggler's Shipwreck", "13 Stormfall Bay", "14 Shark Bay", "15 Prototype Trireme of Ameinokles",
        "16 Aruabignes Shipwreck", "17 Phoibean Lagoon", "18 Phaleron Sunken Harbor", "19 Vouliagmeni Sinkhole", "20 Underwater Cavern",
        "21 Submerged Minoan Palace (key)", "22 Aigisthos Palace", "23 Shipwreck", "24 Nereides Monument", "25 Olympic Shipwreck",
        "26 Underwater Ruins of Dyspontion", "27 Shipwreck of Nestor", "28 Dorion Underwater Cave", "29 Pavlopetri", "30 Sunken Wreck of Datis",
        "31 Ruins of Seas People", "32 Shipwreck of Ajax", "33 Palace of Amphitrite", "34 Anaphi Shipwreck", "35 Sunken Temple of Eileithyia",
        "36 Cave of Wealth", "37 Sunken Ruins", "38 Shipwreck Cove", "39 Hermit's Dive", "40 Polydektes Lagoon",
        "41 Wreckage of the Lost Bandit", "42 Shipwreck of Dionysos and the Pirate",
      ] },
    "023": { cat: "explore", missable: false,
      tip: [
        "Clear all gray fog from the map: visit every sub-region of every region and the whole sea (except an unreachable strip in the north-west). Step onto every tiny island, even unnamed ones that are not grayed out, such as the islet south of Samos; you get a little XP when one counts. Question marks and the four mythical-beast sites are not needed (PowerPyx).",
        "Known bug (PowerPyx): some places do not register, and the achievement may pop hours later while you roam. If you are sure you have everything, keep playing a while before redoing islands.",
      ] },

    // ---------------- Questlines and myths ----------------
    "024": { cat: "quests" },
    "025": { cat: "quests" },
    "026": { cat: "quests" },
    "027": { cat: "quests" },
    "030": { cat: "quests" },
    "031": { cat: "quests" },
    "034": { cat: "quests" },
    "039": { cat: "quests" },
    "022": { cat: "quests", missable: false,
      tip: [
        "Kill goats on Kephallonia and loot them until one drops the Obsidian Eye. It works any time after the Cyclops fight in the opening chapter, even after you leave the island (PowerPyx, Gamepressure).",
        "PowerPyx says the eye can drop from any goat on the island. Gamepressure suggests southern Kephallonia: start at Shepherd's Hill beside the village of the Cyclops fight, and try the southern cliffs if nothing drops. PowerPyx expects 10-20 kills, but players report anything from one to over 100. Shoot goats from range and loot every body. The eye sells for 2,750 drachmae.",
      ] },
    "032": { cat: "quests", missable: false,
      tip: [
        "Hippokrates questline in Boeotia, near Thebes: Hunting Party, Let My Patients Go, Inheritance Insurance, Too Much of a Good Thing (PowerPyx). You must get within 20-50 m of the marker for it to show.",
        "Known bug: Hippokrates sometimes does not offer the quest. Fixes reported by players, unconfirmed: clear the other side quests in Boeotia, kill the elite boar outside the town (PowerPyx comment), or fast travel away and back.",
      ] },
    "033": { cat: "quests", missable: false,
      tip: [
        "Xenia's questline starts on Keos with Birds of a Feather, from story Episode 7. Five treasure hunts: Birds of a Feather (Golden Feather of Ajax), Sacred Vows (Makedonian Bracelet), She Who Controls the Seas (Triton's Shell), Throw the Dice (Pan's Flute and Apollo's Lyre, maps from Autolykos in Argolis), Priceless Treasure (Olouros Fortress, deliver the old coffer) (PowerPyx).",
        "Each hunt hands you several treasure maps; only one is real. Compare each map drawing with the world map. Known bug: Xenia may not offer the quest. Finish other Keos side quests such as Lost and Found, and check your inventory for unread maps she already gave you (PowerPyx and a comment).",
      ] },

    // ---------------- Combat and conquest ----------------
    "016": { cat: "combat" },
    "017": { cat: "combat" },
    "018": { cat: "combat" },
    "020": { cat: "combat" },
    "036": { cat: "combat" },
    "044": { cat: "combat" },
    "045": { cat: "combat" },
    "048": { cat: "combat" },
    "043": { cat: "combat", missable: false,
      tip: [
        "Perform one Overpower attack with each weapon type. Unlock Overpower Attacks (Warrior) and Overpower Bow Strike (Hunter); level 1 of each is enough. An Overpower uses 3 full adrenaline segments (PowerPyx).",
        "The bare-handed takedown is not needed (PowerPyx).",
      ],
      steps: ["Sword", "Dagger", "Heavy Blunt", "Heavy Bladed", "Staff", "Spear", "Bow (Overpower Bow Strike)"] },
    "047": { cat: "combat", missable: false,
      tip: "Raise your bounty to the top level (5 helmets, bottom right). Pick a big fort and keep fighting soldiers for a few minutes. Do not pay off the bounty or kill the bounty issuer, as both lower it (PowerPyx)." },

    // ---------------- Ship and crew ----------------
    "013": { cat: "naval" },
    "028": { cat: "naval" },
    "029": { cat: "naval" },
    "035": { cat: "naval" },
    "037": { cat: "naval" },
    "042": { cat: "naval" },
    "049": { cat: "naval", missable: false,
      tip: [
        "Select an all-female crew cosmetic in the ship menu (bottom right); lieutenants do not matter. PowerPyx lists the Daughters of Artemis and the Olympic questline rewards, the Bandits (Female) crew from the Sunken Wreck of Datis south-west of Delos, and a Ubisoft Club reward whose current availability is unconfirmed.",
        "Then disable a ship without boarding it and ram its middle at full speed to cut it in half (PowerPyx).",
      ] },

    // ---------------- Gear and engraving ----------------
    "012": { cat: "gear" },
    "014": { cat: "gear" },
    "015": { cat: "gear" },
    "038": { cat: "gear" },
    "050": { cat: "gear" },

    // ---------------- Main story and Cult ----------------
    "001": { cat: "story" },
    "002": { cat: "story" },
    "003": { cat: "story" },
    "004": { cat: "story" },
    "005": { cat: "story" },
    "006": { cat: "story" },
    "007": { cat: "story" },
    "008": { cat: "story" },
    "009": { cat: "story" },
    "010": { cat: "story" },
    "019": { cat: "story" },
    "021": { cat: "story" },
    "040": { cat: "story" },
    "041": { cat: "story" },
  },
};
