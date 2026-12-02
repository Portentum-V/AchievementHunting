// Guide data for the ATLYSS tracker.
// Checked against build 12026.a3 (January 2026 update, hotfix 2026-01-12). No later patch appears
// in the Steam news feed (https://store.steampowered.com/news/app/2768430) up to December 2026.
// Version 102025 (October 2025) reworked the map, moved subclass tomes to the Mad Statue and
// added fishing levels, so pre-October 2025 guides name the wrong vendor for subclasses.
// Sources:
// - ATLYSS Wiki (atlyss.wiki.gg): Achievements, Classes, Paladin, Magus, Bishop, Tome of the Paladin,
//   Tome of the Magus, Tome of the Bishop, Mad Statue, Experience Bond, Cotoo, Windcore Badge, Valdur,
//   Crescent Grove, Strength and Honor, Disciple of Magic, Skills, Consumables, Shops, Frankie, Craig,
//   Cold Shoulder, Focusin' in, Call of Fury, Beckoning Foes, Blossom of Life, Whatta' Rush!, Races,
//   Fishing, Fisher Overalls, Sugshrimp, Torta, Trial of the Stars, Up and Over It, Wall of the Stars,
//   Angela, Sanctum, Mirror of Illusion, Illusion Stone, Items (storage), Game Mechanics (party play),
//   Version History, Version 102025, Version 112025, Version 12026.
//   https://atlyss.wiki.gg/wiki/Achievements
// - Last Word on Gaming, "ATLYSS Achievements Guide" (2024-12-03): https://lastwordongaming.com/?p=14571
// - GamerBlurb, "How to Annoy Angela in ATLYSS" (2024-11-26):
//   https://gamerblurb.com/articles/how-to-annoy-angela-in-atlyss
// Keys are lower-case Steam API names, so Steam unlocks match exactly.
window.GUIDE = {
  appid: "2768430",
  title: "ATLYSS",
  titleAccent: "LYSS",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from the ATLYSS Wiki (atlyss.wiki.gg) and its patch-note pages through 12026.a3, with Angela tips from Last Word on Gaming and GamerBlurb.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#2b6cb0", accent2: "#b0447e" },
    dark: { accent: "#a5c8ff", accent2: "#f5a3d8" },
  },
  flags: {
    class: { label: "Class choice (one per character)", tone: "accent" },
    multi: { label: "Needs a second player", tone: "accent2" },
    grind: { label: "Grind", tone: "accent2" },
  },
  highlight: { flag: "class", label: "Classes left",
    note: "Three more characters: one Fighter, two Mystics." },
  missables: "Class tomes are permanent: a Novice that reads one class tome loses the other classes, and a Mystic that reads the Bishop or Magus tome loses the other subclass. A new character gets them back. Nothing else is missable.",
  categories: [
    ["classes", "Classes and subclasses"],
    ["dungeons", "Dungeons"],
    ["sanctum", "Sanctum secrets"],
    ["side", "Side goals"],
    ["start", "Getting started"],
    ["multi", "Multiplayer"],
  ],
  achievements: {
    // Classes. Every class and subclass choice is permanent for that character.
    atlyss_achievement_04: { cat: "classes", flag: "class",
      missable: "Before this Novice reads the Tome of the Mystic or the Tome of the Bandit",
      tip: ["At level 10, take Enok's quest Strength and Honor. Enok paces around the Barracks in Sanctum, behind the World Portal. He hands you the Tome of the Fighter; read it to become a Fighter.",
            "The quest also gives Warrior Chest and Warrior Leggings. Free a slot in your gear inventory first: the tome checks for space before it lets you read it.",
            "Use a new character. A character that already read a class tome can never change class. A character that is already a Bandit cannot take it.",
            "Make this the Paladin character too (see Judgement). If you lose the tome before reading it, Enok gives another."] },
    atlyss_achievement_05: { cat: "classes", flag: "class",
      missable: "Before this Novice reads the Tome of the Fighter or the Tome of the Bandit",
      tip: ["At level 10, take Angela's quest Disciple of Magic. Angela paces around the World Portal in the middle of Sanctum. She hands you the Tome of the Mystic; read it to become a Mystic.",
            "The quest also gives an Apprentice Robe and a Cryo Cane. Free a gear slot first: the tome checks for space before use.",
            "Use a new character. The class is permanent, and the two Mystic subclasses need two separate Mystics, so this unlocks on the first of them.",
            "If you lose the tome before reading it, Angela gives another."] },
    atlyss_achievement_06: { cat: "classes", flag: "class" },
    atlyss_achievement_17: { cat: "classes", flag: "class", wide: true,
      missable: "Before this Mystic reads the Tome of the Magus",
      tip: ["Read the Tome of the Bishop on a level 28 Mystic. The level cap is 32, so 28 is near the top.",
            "Since 102025.a1 the tome comes from the Mad Statue in the Sanctum Courtyard (left warp circle on the spawn platform) for 1 Experience Bond. Cotoo sells the bond for 3 Windcore Badges, and Valdur drops one badge per kill in Crescent Grove (20-25). Older guides that say Cotoo sells the tome for 2 badges are out of date.",
            "A subclass is permanent. One Mystic can take Bishop or Magus, never both. Plan two Mystic characters.",
            "The wiki says the tomes can go in Spike's storage, and storage is shared across characters. Storage is also shared, so your strongest character can farm the badges. Store the badges or the bond, and let each class character make the statue trade itself. No source says whether the statue sells a tome to a class that cannot use it.",
            "Reading the tome refunds your skill points."],
      steps: [
        "Make a new character and reach level 10.",
        "Take Angela's Disciple of Magic and read the Tome of the Mystic.",
        "Kill Valdur in Crescent Grove (20-25) three times for 3 Windcore Badges. Any character can farm them.",
        "If another character farmed them, put the badges (or the bond from the next step) in Spike's storage and take them out on the Mystic.",
        "Trade 3 badges to Cotoo in Crescent Grove for 1 Experience Bond.",
        "On the Mystic, trade the bond to the Mad Statue in the Sanctum Courtyard for the Tome of the Bishop.",
        "Reach level 28 on the Mystic and read the tome.",
      ] },
    atlyss_achievement_18: { cat: "classes", flag: "class",
      missable: "Before this Mystic reads the Tome of the Bishop",
      tip: ["Read the Tome of the Magus on a level 28 Mystic. It costs 1 Experience Bond at the Mad Statue in the Sanctum Courtyard; the bond costs 3 Windcore Badges at Cotoo. See Holier than Thou for the full route.",
            "Use a second Mystic: a subclass is permanent, and the Bishop Mystic can never take Magus."] },
    atlyss_achievement_19: { cat: "classes", flag: "class",
      missable: "Read the Tome of the Fighter, not another class tome, on the character meant for Paladin",
      tip: ["Read the Tome of the Paladin on a level 28 Fighter. It costs 1 Experience Bond at the Mad Statue in the Sanctum Courtyard; the bond costs 3 Windcore Badges at Cotoo. See Holier than Thou for the full route.",
            "Paladin is the only Fighter subclass in the game so far, so a Fighter cannot lock it out by picking another subclass.",
            "Plan for all three subclasses: one Fighter and two Mystics, each at level 28, and 9 Windcore Badges in total (3 per bond). One character can farm all 9 badges. Pass 3 badges or 1 bond to each class character through Spike's shared storage, and let that character buy its own tome."] },

    // Dungeons.
    atlyss_achievement_01: { cat: "dungeons" },
    atlyss_achievement_02: { cat: "dungeons" },
    atlyss_achievement_03: { cat: "dungeons" },
    atlyss_achievement_07: { cat: "dungeons" },
    atlyss_achievement_13: { cat: "dungeons", missable: false,
      tip: ["Clear the hard version of Crescent Grove, the level 20-25 one, and kill its boss Valdur. Go at level 20 or higher; 102025.a3 raised the health of its regular enemies.",
            "Valdur is a four-armed golem, immune to knockback. Manage stamina and block. Dodge his Tri-beam diagonally back-left, or block it. Under 50% HP his Colossal Rush comes much faster, so keep some distance. When he slams for Artificial Earthquake, back off; or stun him with Shield Bash, Fluxspear or Pay Day (Bandit).",
            "At 50% HP the Death Knights Nagrath and Sirius join. Stay away from Valdur and kill them first.",
            "If you die, run back fast: Valdur's passive regeneration often does not refill his health.",
            "A party of up to 6 can run it (since 112025.a1). Only the party leader can open the dungeon instance.",
            "Each Valdur kill also drops a Windcore Badge. Keep them: the subclass achievements need 9. Enok's repeatable quest Cleansing the Grove (level 20, after The Colossus) pays 4,000 Crowns per round of kills here."] },

    // Sanctum secrets.
    atlyss_achievement_09: { cat: "sanctum", missable: false,
      tip: ["The Mirror of Illusion stands behind the World Portal inside Angela's tower in Sanctum.",
            "A new look costs 1 Illusion Stone. Sally sells them (350 Crowns in the wiki's shop list, 300 in the item infobox). Buy one before you go.",
            "Make a change and pay the stone. No source says whether only opening the mirror counts. You cannot change race or name."] },
    atlyss_achievement_10: { cat: "sanctum", missable: false,
      tip: ["Climb to the top of Angela's tower, the library around the World Portal in the middle of Sanctum. A 2024 guide says players climb by jumping up the bookcases.",
            "A chest at the top can drop Bunhost Leggings or Bunhost Garb. From the top you can drop to two more hidden chests: a cliff behind the Barracks, and a campfire on the island by Sanctum Lake."] },
    atlyss_achievement_11: { cat: "sanctum", missable: false,
      tip: ["Wait at the World Portal until Angela stops to pick up a book. While she bends down, hit her. She slaps you back for no damage.",
            "Keep a melee weapon equipped. A Steam guide warns that bare-handed hits can miss her on short races such as Imps.",
            "If it does not pop, wait for her next book and try again. An unlock bug was fixed in Beta 1.5.0a (November 2024)."] },

    // Side goals.
    atlyss_achievement_14: { cat: "side", missable: false,
      tip: ["Reach the chest at the top of the Trial of the Stars, a parkour tower. Since 102025.a1 the tower stays closed until you take Craig's quest Up and Over It (level 15).",
            "Craig runs a tent in the Wall of the Stars, reached from the Gate of the Moon. The tower portal sits on an outcrop in the wall, past some platforming.",
            "The wiki names three or four checkpoints (it contradicts itself), with portals at the bottom to each one. Checkpoints reset when you leave the area, so finish in one session and do not Recall.",
            "White star traps pulse every 5 seconds; they chime about one second before the pulse. The second section (after checkpoint 1) is the longest. The third has big spike rows on a cycle: watch the timing. The end has a spinning spike trap on a thin diagonal walkway.",
            "Bandits have it easiest: their triple jump covers gaps that other classes need a dash or a ledge grab for. A Bandit character is the best pick.",
            "Take the Epic Carrot from the chest back to Craig for 500 Crowns and the Agility Ears cosmetic. A blue warp next to the chest takes you back down."] },
    atlyss_achievement_15: { cat: "side", flag: "grind", missable: false,
      tip: ["Trade 99 Sugshrimp to Torta at Sanctum Lake for the Fisher Overalls. Reach the lake through the rightmost warp circle on the spawn platform.",
            "Buy a Fishing Rod from Torta (25 Crowns). A pre-October 2025 Wooden Rod no longer works.",
            "Fish at Sanctum Lake. It needs only fishing level 1 and gives Sugshrimp 42.3% of the time, the best rate of any spot. Plan on about 230 catches (99 at 42.3%).",
            "Press interact at the water. When the exclamation mark shows over your head, reel in with interact or jump. Emoting cancels the cast.",
            "Never sell Sugshrimp: they sell for 1 Crown and stack to 99."] },
    atlyss_achievement_16: { cat: "side", missable: false, wide: true,
      tip: ["Add 12 Novice skills to your skillbook. Novice skills work on every class, so any character can do this. The skillbook has no slot limit since 72025.a3.",
            "Every character starts with Recall, Recovery and Rock Toss, plus one race skill. Skills you start with likely do not count: guides say the 12 must come from scrolls. The list below reaches 12 from scrolls alone.",
            "A skill scroll adds the skill when you read it; the wiki calls that learning it. A Steam guide comment says reading the scrolls is enough; you need not spend skill points.",
            "Quest scrolls are free and can only come from that quest, so do not drop one: dropping it cancels the quest."],
      steps: [
                "Crya: Angela's quest Cold Shoulder, level 4.",
        "Focus Shot: Sally's quest Focusin' in, level 4.",
        "Multi Bash: Enok's quest Call of Fury, level 4.",
        "Taunt: Enok's quest Beckoning Foes, level 12.",
        "Curis: Angela's quest Blossom of Life, level 12.",
        "Adrenaline: Sally's quest Whatta' Rush!, level 12.",
        "Spread Shot: Frankie, Chapel of the Elders, 450 Crowns.",
        "Fira: Frankie, 500 Crowns.",
        "Aquos: Craig, Wall of the Stars, 600 Crowns.",
        "Gust: Craig, 1,250 Crowns.",
        "Two more, from scrolls that are not your race skill (Imp: Siphon Leech, Poon: Leg Up, Kubold: Alacrity, Byrdle: Inner Focus, Chang: Sturdy): Leg Up (Frankie, 3,500), Sturdy (Craig, 5,000), or a dropped scroll: Spire, Alacrity, Inner Focus, Siphon Leech (Sanctum Catacombs chests) or Talus, Life Tap (Crescent Grove chests).",
      ] },

    // Getting started.
    atlyss_achievement_00: { cat: "start" },
    atlyss_achievement_08: { cat: "start" },

    // Multiplayer.
    atlyss_achievement_12: { cat: "multi", flag: "multi", missable: false,
      tip: ["Host or join a multiplayer lobby (up to 16 players). Press O, select another player and choose Invite to Party; joining someone else's party works too.",
            "Any second player counts, so a public lobby works if no friend is online."] },
  },
};
