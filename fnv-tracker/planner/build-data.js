// Max character build data for the Fallout: New Vegas tracker (Steam app 22380, all DLC).
// Generated from these sources (read through the Fallout Wiki API):
//   https://fallout.fandom.com/wiki/Fallout:_New_Vegas_perks
//   https://fallout.fandom.com/wiki/Fallout:_New_Vegas_SPECIAL
//   https://fallout.fandom.com/wiki/Fallout:_New_Vegas_skills
//   https://fallout.fandom.com/wiki/Fallout:_New_Vegas_skill_books and the 13 book pages
//   https://fallout.fandom.com/wiki/Fallout:_New_Vegas_skill_magazines
//   https://fallout.fandom.com/wiki/Fallout:_New_Vegas_implants
//   https://fallout.fandom.com/wiki/Intense_Training_(Fallout:_New_Vegas)
//   https://fallout.fandom.com/wiki/Fallout:_New_Vegas_traits
//   https://fallout.fandom.com/wiki/Sink_Auto-Doc, https://fallout.fandom.com/wiki/The_Sink
//   https://fallout.fandom.com/wiki/Divide_Survivor, Spineless, Reinforced_Spine
//   The seven SPECIAL pages and thirteen skill pages (dialogue and skill checks)
//   https://fallout.fandom.com/wiki/Skill_book_recipe, Workbench_crate, Casino
//   Viva New Vegas: https://vivanewvegas.moddinglinked.com/ (utilities, bugfix, content, gameplay, faq pages)
//   Reddit perk list (2016, could not be read: 403):
//     https://www.reddit.com/r/fnv/comments/56eq8f/stats_and_special_requirements_for_all_perks_just/
// Achievement keys in checks[].ach are lower-case Steam API names from ../guide.js.
// Checked against the game files (FalloutNV.esm and the DLC masters, read with a local parser, 2026-12-07):
//   - Perks: level, ranks and CTDA requirements of every playable PERK record, including maximums
//     (Weapon Handling Strength < 10, Alertness Perception 6 to 9). Changed: In Shining Armor,
//     Junk Rounds, Light Touch and Old World Gourmet have minimum level 1 (was 2; the first perk
//     slot is still level 2); Here and Now needs level below 35; karma bounds of the level 50 perks.
//   - Traits: the trait list and their spells (Small Frame +1 Agility, Four Eyes -1 Perception,
//     Good Natured +/-5, Skilled +5 all skills by script, Logan's Loophole level 30 limit).
//   - Skill books: BOOK records (one base record per skill; DLC copies reuse them), placed REFRs,
//     script AddItem copies and the 13 Old World Blues recipes. Per-skill totals match the list below.
//   - Implants: +1 abilities, 4,000 caps each; the limit is implants installed == base Endurance
//     (INFO 14B057: player.GetBaseActorValue Endurance). The Endurance implant (ImplantEndurancePerk,
//     spell 14C12F) is an ability, a permanent modifier and not base, so it never adds a slot.
//   - Intense Training, Tag! and the Lonesome Road ending perks run AddSpecialPoints / AddTagSkills.
//   Not in the data files (engine code): the level cap rise per DLC, the 2 x SPECIAL and Luck skill
//   multipliers, the perk interval, and how Intelligence enters skill points per level.
window.BUILD = {
  "summary": [
    "All 10 SPECIAL is not possible in vanilla with all DLC. The base SPECIAL total starts at 40 and can gain at most 19 more: 10 Intense Training ranks, 7 implants from Dr. Usanagi (one per stat), 1 point from the Lonesome Road ending perk, and 1 from the Small Frame trait. That is 59 of the 70 points needed. Spineless and Reinforced Spine add Strength, but the wiki says the bonus is not base and does not count for perks.",
    "Perk requirements count only permanent SPECIAL: creation, Intense Training, implants, Small Frame and the Lonesome Road point. Worn items and chems never count (game code: only unconditioned ability spells write the permanent pool). The highest perk needs are Strength 7, Perception 7, Endurance 8, Charisma 6, Intelligence 7, Agility 8 and Luck 6: 49 points, which creation (40), Small Frame, the seven implants and the Lonesome Road point cover exactly, with no Intense Training at all. Two perks have upper limits (Alertness: Perception 6 to 9; Weapon Handling: Strength below 10).",
    "Dialogue checks read your current SPECIAL, so chems, alcohol and worn items count. The highest SPECIAL checks are Strength 9 (Bye Bye Love), Perception 8 (Sarah Weintraub, Dr. Dala, Christine), Charisma 7 (Keller, the Mini Boomers), Intelligence 9 (Doctor 0) and Luck 7 (REPCONN headquarters). A Mentats (+2 Intelligence, +2 Perception, +1 Charisma) covers three of them from the perk minimums, Buffout (+2 Strength) covers the fourth, and Lucky Shades (+1 Luck) the fifth. Meeting them with permanent SPECIAL instead takes S9 P8 E8 C7 I9 A8 L7: 56 points, so 7 Intense Training ranks. There is no Luck 9 check on Caesar's tumor; that surgery checks Medicine and Speech.",
    "All 13 skills at 100 is reachable with room to spare. At the Recommended plan's final SPECIAL (S6 P6 E8 C4 I10 A7 L8) the 13 skills start at 262 points in total, and tags add 45. Every fixed and crafted skill book read after Comprehension adds 376 (94 books x 4). That leaves 617 points to earn from levels. Levels 2 to 50 give at least 711 at Intelligence 9, and Educated adds 92: 803 in all, a margin of about 185. With every book read by level 30, the planner reaches 100 in every skill at level 38 (36 with the Max SPECIAL preset). Skill points do not depend on reaching level 50.",
    "Core method: Intelligence 9 and Endurance 7 at creation, Small Frame and Wild Wasteland, Educated at 4 and Comprehension at 6 (hold every book until then). Take no Intense Training: the perk slots go to Hardcore, damage and dialogue-check perks instead. Buy all seven SPECIAL implants with the Strip casino winnings: the three bans pay up to 34,000 caps (9,000 + 10,000 + 15,000), and the implants cost 28,000. Endurance 7 sets the implant limit to exactly seven. Stop the Lonesome Road launch for Divide Survivor and put the point in Agility. Permanent SPECIAL ends at S6 P6 E8 C4 I10 A7 L8; Buffout, Mentats, Party Time Mentats and the Old World Blues Reinforced Spine cover the Strength, Perception and Charisma checks above that. The Max SPECIAL preset in the planner keeps the 10-rank plan (S9 P8 E8 C7 I10 A8 L9).",
    "Mods: the Viva New Vegas base section (utilities and bug fixes) changes no rules. Its optional Extended section adds Agua Fria, which lowers the level cap, slows leveling and reworks Hardcore. Skip it for this run, because the plan counts on level 50 and vanilla Hardcore. Per the existing guide, mods do not disable Steam achievements, but any console command does until you relaunch the game.",
    "Not verified: the 2016 reddit perk list could not be read (reddit returned 403 and a login wall), so every number here comes from the Fallout Wiki. The wiki's SPECIAL page also says these buffs total 23 points, while its own list adds up to 19 (21 with Reinforced Spine). This build uses the itemized 19."
  ],
  "sources": [
    {
      "label": "Fallout Wiki: Fallout: New Vegas perks",
      "url": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_perks"
    },
    {
      "label": "Fallout Wiki: Fallout: New Vegas SPECIAL",
      "url": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_SPECIAL"
    },
    {
      "label": "Fallout Wiki: Fallout: New Vegas skills",
      "url": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_skills"
    },
    {
      "label": "Fallout Wiki: Fallout: New Vegas skill books (and each book page)",
      "url": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_skill_books"
    },
    {
      "label": "Fallout Wiki: Fallout: New Vegas skill magazines",
      "url": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_skill_magazines"
    },
    {
      "label": "Fallout Wiki: Fallout: New Vegas implants",
      "url": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_implants"
    },
    {
      "label": "Fallout Wiki: Intense Training (Fallout: New Vegas)",
      "url": "https://fallout.fandom.com/wiki/Intense_Training_(Fallout:_New_Vegas)"
    },
    {
      "label": "Fallout Wiki: Fallout: New Vegas traits",
      "url": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_traits"
    },
    {
      "label": "Fallout Wiki: Sink Auto-Doc and The Sink",
      "url": "https://fallout.fandom.com/wiki/Sink_Auto-Doc"
    },
    {
      "label": "Fallout Wiki: Divide Survivor, Spineless, Reinforced Spine",
      "url": "https://fallout.fandom.com/wiki/Divide_Survivor"
    },
    {
      "label": "Fallout Wiki: SPECIAL pages (dialogue checks) and skill pages (skill checks)",
      "url": "https://fallout.fandom.com/wiki/Strength_(Fallout:_New_Vegas)"
    },
    {
      "label": "Fallout Wiki: Skill book recipe and Workbench crate",
      "url": "https://fallout.fandom.com/wiki/Skill_book_recipe"
    },
    {
      "label": "Fallout Wiki: Casino (ban winnings)",
      "url": "https://fallout.fandom.com/wiki/Casino"
    },
    {
      "label": "Viva New Vegas guide (utilities, bug fixes, content, gameplay, FAQ)",
      "url": "https://vivanewvegas.moddinglinked.com/utilities.html"
    },
    {
      "label": "Reddit r/fnv: Stats and SPECIAL requirements for all perks (2016; could not be read)",
      "url": "https://www.reddit.com/r/fnv/comments/56eq8f/stats_and_special_requirements_for_all_perks_just/"
    }
  ],
  "special": [
    {
      "key": "S",
      "name": "Strength",
      "start": 5,
      "target": 6,
      "note": "Highest perk the plan takes: Strong Back (5). 5 + implant = 6. Highest check: 9 (Omerta thugs in Bye Bye Love): Buffout (+2) with Reinforced Spine (+2, Old World Blues) or Ant Nectar (+4) cover it. Unstoppable Force and Heavyweight (7) stay closed unless you put the Lonesome Road point here. Stay below 10 so Weapon Handling stays open."
    },
    {
      "key": "P",
      "name": "Perception",
      "start": 5,
      "target": 6,
      "note": "Highest perk the plan takes: Better Criticals (6). 5 + implant = 6. Highest check: 8 (Sarah Weintraub in Vault 21; Dr. Dala in Old World Blues; Christine in Dead Money): Mentats (+2) cover it. Infiltrator and Hobbler (7) stay closed."
    },
    {
      "key": "E",
      "name": "Endurance",
      "start": 7,
      "target": 8,
      "note": "Start at 7: the implant limit is base Endurance, and the Endurance implant is not base, so 7 allows exactly the seven SPECIAL implants. 7 + implant = 8 meets every Endurance perk (Implant GRX, Irradiated Beauty). No Endurance dialogue check is listed on the wiki."
    },
    {
      "key": "C",
      "name": "Charisma",
      "start": 3,
      "target": 4,
      "note": "No perk the plan takes needs Charisma. 3 + implant = 4. Highest check: 7 (Keller in Dealing with Contreras; the Mini Boomers): Party Time Mentats (+5) cover it. Ferocious Loyalty and Animal Friend (6) stay closed."
    },
    {
      "key": "I",
      "name": "Intelligence",
      "start": 9,
      "target": 10,
      "note": "Highest check: 9 (Doctor 0's name in Old World Blues). Highest perk need: 7 (Computer Whiz, Voracious Reader). Start high: Intelligence sets skill points per level (10 + Int/2). 9 + implant = 10."
    },
    {
      "key": "A",
      "name": "Agility",
      "start": 4,
      "target": 7,
      "note": "Slider 4, plus 1 from Small Frame = 5 at creation; the implant and the Lonesome Road point make 7. Meets Action Boy (6), Nerves of Steel and Slayer (7). Tunnel Runner (8) stays closed. No Agility dialogue check is listed on the wiki."
    },
    {
      "key": "L",
      "name": "Luck",
      "start": 7,
      "target": 8,
      "note": "7 at creation, 8 with the implant: buy it before the Strip casinos. Highest check: 7 (REPCONN headquarters). Highest perk need: 6 (Better Criticals, Miss Fortune, Mysterious Stranger). Lucky Shades and Naughty Nightwear add +1 each at the tables."
    }
  ],
  "specialSources": [
    {
      "name": "Intense Training",
      "kind": "perk",
      "stats": [
        "any"
      ],
      "amount": "+1 per rank, 10 ranks",
      "where": "Level-up perk",
      "when": "Level 2+ (the Recommended plan takes none; the Max SPECIAL preset takes all 10 at levels 2, 8, 12, 20, 22, 24, 28, 30, 32, 34)",
      "cost": "One perk slot per rank (up to 10 of the 25 slots to level 50)",
      "missable": false,
      "dlc": "",
      "note": "Raises the base stat, so it counts for perk requirements and, in Endurance, for the implant limit. A stat cannot pass 10."
    },
    {
      "name": "Strength implant (\"Hypertrophy Accelerator\")",
      "kind": "implant",
      "stats": [
        "S"
      ],
      "amount": "+1, once",
      "where": "New Vegas medical clinic, Dr. Usanagi (east of the Crimson Caravan Company, outside Freeside)",
      "when": "The Strip stage, paid from the casino winnings",
      "cost": "4,000 caps",
      "missable": false,
      "dlc": "",
      "note": "Cannot be bought if the stat is already 10. Counts against the implant limit (base Endurance, not counting the Endurance implant). Takes 3 in-game hours."
    },
    {
      "name": "Perception implant (\"Optics Enhancer\")",
      "kind": "implant",
      "stats": [
        "P"
      ],
      "amount": "+1, once",
      "where": "New Vegas medical clinic, Dr. Usanagi (east of the Crimson Caravan Company, outside Freeside)",
      "when": "The Strip stage, paid from the casino winnings",
      "cost": "4,000 caps",
      "missable": false,
      "dlc": "",
      "note": "Cannot be bought if the stat is already 10. Counts against the implant limit (base Endurance, not counting the Endurance implant). Takes 3 in-game hours."
    },
    {
      "name": "Endurance implant (\"Nociception Regulator\")",
      "kind": "implant",
      "stats": [
        "E"
      ],
      "amount": "+1, once",
      "where": "New Vegas medical clinic, Dr. Usanagi (east of the Crimson Caravan Company, outside Freeside)",
      "when": "The Strip stage, paid from the casino winnings",
      "cost": "4,000 caps",
      "missable": false,
      "dlc": "",
      "note": "The +1 does not raise the implant limit. Dr. Usanagi compares the implants installed with player.GetBaseActorValue Endurance (INFO 14B057), and this implant is an ability: a permanent modifier, not base. Intense Training into Endurance and the Lonesome Road point do raise base Endurance and the limit. Takes 3 in-game hours."
    },
    {
      "name": "Charisma implant (\"Empathy Synthesizer\")",
      "kind": "implant",
      "stats": [
        "C"
      ],
      "amount": "+1, once",
      "where": "New Vegas medical clinic, Dr. Usanagi (east of the Crimson Caravan Company, outside Freeside)",
      "when": "The Strip stage, paid from the casino winnings",
      "cost": "4,000 caps",
      "missable": false,
      "dlc": "",
      "note": "Cannot be bought if the stat is already 10. Counts against the implant limit (base Endurance, not counting the Endurance implant). Takes 3 in-game hours."
    },
    {
      "name": "Intelligence implant (\"Logic Co-Processor\")",
      "kind": "implant",
      "stats": [
        "I"
      ],
      "amount": "+1, once",
      "where": "New Vegas medical clinic, Dr. Usanagi (east of the Crimson Caravan Company, outside Freeside)",
      "when": "The Strip stage, paid from the casino winnings",
      "cost": "4,000 caps",
      "missable": false,
      "dlc": "",
      "note": "Cannot be bought if the stat is already 10. Counts against the implant limit (base Endurance, not counting the Endurance implant). Takes 3 in-game hours."
    },
    {
      "name": "Agility implant (\"Reflex Booster\")",
      "kind": "implant",
      "stats": [
        "A"
      ],
      "amount": "+1, once",
      "where": "New Vegas medical clinic, Dr. Usanagi (east of the Crimson Caravan Company, outside Freeside)",
      "when": "The Strip stage, paid from the casino winnings",
      "cost": "4,000 caps",
      "missable": false,
      "dlc": "",
      "note": "Cannot be bought if the stat is already 10. Counts against the implant limit (base Endurance, not counting the Endurance implant). Takes 3 in-game hours."
    },
    {
      "name": "Luck implant (\"Probability Calculator\")",
      "kind": "implant",
      "stats": [
        "L"
      ],
      "amount": "+1, once",
      "where": "New Vegas medical clinic, Dr. Usanagi (east of the Crimson Caravan Company, outside Freeside)",
      "when": "Before the casinos if you have 4,000 caps; otherwise right after the bans",
      "cost": "4,000 caps",
      "missable": false,
      "dlc": "",
      "note": "Cannot be bought if the stat is already 10. Counts against the implant limit (base Endurance, not counting the Endurance implant). Takes 3 in-game hours."
    },
    {
      "name": "Small Frame",
      "kind": "trait",
      "stats": [
        "A"
      ],
      "amount": "+1",
      "where": "Creation screen (Doc Mitchell)",
      "when": "Creation",
      "cost": "A trait slot; limbs take 25% more damage",
      "missable": "Pick it at creation",
      "dlc": "",
      "note": "The SPECIAL overview lists it among the base-stat changes. Do not trade it away at the Sink Auto-Doc trait respec; the plan needs this point. Removing it there drops Agility by 1 (Independent Fallout Wiki, Small Frame)."
    },
    {
      "name": "Divide Survivor",
      "kind": "quest",
      "stats": [
        "any"
      ],
      "amount": "+1, once",
      "where": "Lonesome Road: abort the launch at Ulysses' Temple, then return to the Mojave",
      "when": "Side quests, DLC and grind stage",
      "cost": "None; release ED-E from its pod before Ulysses' Temple. ED-E is lost when it stops the launch",
      "missable": "Only one Lonesome Road ending perk per game",
      "dlc": "LR",
      "note": "The Recommended plan puts this point in Agility (6 to 7) for Nerves of Steel and Slayer; the Max SPECIAL preset puts it in Strength (8 to 9). It raises base SPECIAL, so in Endurance it would add an implant slot."
    },
    {
      "name": "Scourge of the East / The Bear-Slayer / Dead Man's Burden",
      "kind": "quest",
      "stats": [
        "any"
      ],
      "amount": "+1, once (instead of Divide Survivor)",
      "where": "Lonesome Road: launch the nukes at the Legion, the NCR, or both",
      "when": "End of Lonesome Road",
      "cost": "Reputation loss; launching at the NCR breaks the NCR-side achievement plan",
      "missable": "Mutually exclusive with Divide Survivor",
      "dlc": "LR",
      "note": "Same +1 as Divide Survivor, so the plan loses nothing by stopping the launch."
    },
    {
      "name": "Spineless / Reinforced Spine",
      "kind": "other",
      "stats": [
        "S"
      ],
      "amount": "+1 / +2 (not base)",
      "where": "Old World Blues: Spineless comes with the brain talk; swap at the Sink Auto-Doc",
      "when": "Old World Blues",
      "cost": "Reinforced Spine lets the torso be crippled again",
      "missable": false,
      "dlc": "OWB",
      "note": "The wiki says neither bonus counts for perk requirements. They do raise effective Strength; whether a Strength 9 dialogue check accepts them is not confirmed by a source."
    },
    {
      "name": "Four Eyes (avoid)",
      "kind": "trait",
      "stats": [
        "P"
      ],
      "amount": "-1 base",
      "where": "Creation screen",
      "when": "Creation",
      "cost": "Lowers base Perception",
      "missable": false,
      "dlc": "",
      "note": "Listed so you skip it: the -1 is permanent and counts for perks; the +2 with glasses does not."
    }
  ],
  // Traits for the planner: `special` and `skills` are permanent changes the planner applies;
  // `allSkills` adds to every skill; `levelCap` overrides the cap. Temporary effects stay in `effect`.
  // Source: https://fallout.wiki/wiki/Fallout:_New_Vegas_Traits
  "traits": [
    { "name": "Built to Destroy", "effect": "+3% critical chance; +15% weapon wear." },
    { "name": "Claustrophobia", "dlc": "OWB", "effect": "+1 to all SPECIAL outdoors; -1 indoors. Not base SPECIAL." },
    { "name": "Early Bird", "dlc": "OWB", "effect": "+2 to SPECIAL from 6 AM to 12 PM; -1 from 6 PM to 6 AM. Not base SPECIAL." },
    { "name": "Fast Shot", "effect": "+20% fire rate and -20% AP cost with guns and energy weapons; +20% spread, -20% V.A.T.S. accuracy." },
    { "name": "Four Eyes", "special": { "P": -1 }, "effect": "-1 Perception, +1 while wearing glasses (record text). Needs Perception 2 to 9. The -1 is a permanent ability, so it counts for perk requirements; the planner counts it." },
    { "name": "Good Natured", "skills": { "Barter": 5, "Medicine": 5, "Repair": 5, "Science": 5, "Speech": 5, "Energy Weapons": -5, "Explosives": -5, "Guns": -5, "Melee Weapons": -5, "Unarmed": -5 }, "effect": "+5 to Barter, Medicine, Repair, Science and Speech; -5 to the five combat skills." },
    { "name": "Heavy Handed", "effect": "+20% melee and unarmed damage; -60% critical damage with them." },
    { "name": "Hoarder", "dlc": "OWB", "effect": "+25 lb carry weight; -1 to SPECIAL while carrying under 160 lb. Not base SPECIAL." },
    { "name": "Hot Blooded", "dlc": "OWB", "effect": "+15% damage below 50% health; -2 Agility and Perception then. Not base SPECIAL." },
    { "name": "Kamikaze", "effect": "+10 Action Points; -2 Damage Threshold and -15% Damage Resistance." },
    { "name": "Logan's Loophole", "dlc": "OWB", "levelCap": 30, "effect": "Level cap 30 (no XP from level 30, no skill points past 30); chems last twice as long; no addiction. Needs level 30 or lower." },
    { "name": "Loose Cannon", "dlc": "GRA", "effect": "+30% throw rate; -25% throw range." },
    { "name": "Skilled", "dlc": "OWB", "allSkills": 5, "effect": "+5 to every skill; -10% XP." },
    { "name": "Small Frame", "special": { "A": 1 }, "effect": "+1 Agility (a permanent ability: counts for perk requirements); +25% limb damage. Needs Agility below 10." },
    { "name": "Trigger Discipline", "effect": "+20% accuracy with guns and energy weapons; -20% fire rate, +20% AP per shot." },
    { "name": "Wild Wasteland", "effect": "Strange encounters and quotes. No stat effect." }
  ],
  // Boosts that pass dialogue checks (they read current SPECIAL) but never perk requirements.
  // From the game files: worn = apparel object effects, temp = ingestibles. Base game unless noted.
  "boosts": {
    "S": { "worn": 2, "wornWhat": "T-45d or Broken Power Armor (needs power armor training)", "temp": 2, "tempWhat": "Buffout (+2; Ant Nectar gives +4)" },
    "P": { "worn": 1, "wornWhat": "1st Recon Beret (DLC: Advanced Riot Gear Helmet +2)", "temp": 2, "tempWhat": "Mentats" },
    "E": { "worn": 1, "wornWhat": "Brahmin-Skin or Wasteland outfits", "temp": 3, "tempWhat": "Buffout" },
    "C": { "worn": 1, "wornWhat": "Eulogy Jones' Hat (General Oliver's Uniform +2 comes only at the end)", "temp": 5, "tempWhat": "Party Time Mentats (60 s; Mentats +1)" },
    "I": { "worn": 0, "wornWhat": "none in the base game (Old World Blues: Dr. Mobius' Glasses and scrubs, +4)", "temp": 2, "tempWhat": "Mentats" },
    "A": { "worn": 1, "wornWhat": "Brahmin-Skin or Pre-War outfits", "temp": 1, "tempWhat": "Coyote Tobacco Chew" },
    "L": { "worn": 2, "wornWhat": "Lucky Shades + Naughty Nightwear", "temp": 0, "tempWhat": "none exists" }
  },
  "startPlan": {
    "special": {
      "S": 5,
      "P": 5,
      "E": 7,
      "C": 3,
      "I": 9,
      "A": 4,
      "L": 7
    },
    "traits": [
      "Small Frame",
      "Wild Wasteland"
    ],
    "divide": {
      "level": 30,
      "stat": "A"
    },
    "traitBonus": {
      "A": 1
    },
    "tags": [
      "Guns",
      "Speech",
      "Science"
    ],
    "note": "Slider total 40; Small Frame makes Agility 5. Second trait: Wild Wasteland, for the strange encounters; it has no stat effect. The plan takes no Intense Training: creation, Small Frame, the seven implants and the Lonesome Road point (into Agility) meet every perk it takes, and chems cover the dialogue checks that permanent SPECIAL misses. Never take Logan's Loophole (caps you at level 30) or Four Eyes (-1 base Perception). Skilled (Old World Blues trait, +5 all skills, -10% XP) is optional; the plan does not need it. Tags: Guns for Hardcore combat, Speech for Cass (50) and the Speech-check counter, Science for hacking and Computer Whiz at 18. Tags only speed up the early game: every skill ends at 100. Starting values (2 + 2 x stat + Luck/2 rounded up, +15 if tagged): Guns 31, Speech 27, Science 39."
  },
  "skills": [
    {
      "name": "Barter",
      "gov": "C",
      "book": "Tales of a Junktown Jerky Vendor",
      "magazine": "Salesman Weekly",
      "topCheck": 100,
      "topCheckWhere": "Legate Lanius (leave the dam) or General Oliver (withdraw) at the Battle of Hoover Dam",
      "note": "Speech or Barter 50 recruits Cass. The Red Glare mods cost less at high Barter (Cynic 0055 guide)."
    },
    {
      "name": "Energy Weapons",
      "gov": "P",
      "book": "Nikola Tesla and You",
      "magazine": "Future Weapons Today",
      "topCheck": 75,
      "topCheckWhere": "Old World Blues: persuade the Courier's brain",
      "note": ""
    },
    {
      "name": "Explosives",
      "gov": "P",
      "book": "Duck and Cover!",
      "magazine": "Patriot's Cookbook",
      "topCheck": 75,
      "topCheckWhere": "Dead Money: threaten Father Elijah in Heist of the Centuries",
      "note": "50 defuses the vertibird bomb in You'll Know It When It Happens."
    },
    {
      "name": "Guns",
      "gov": "A",
      "book": "Guns and Bullets",
      "magazine": "Milsurp Review",
      "topCheck": 75,
      "topCheckWhere": "Old World Blues: K9000 plus ammo from the Think Tank; the bullet talk with Mobius",
      "note": ""
    },
    {
      "name": "Lockpick",
      "gov": "P",
      "book": "Tumblers Today",
      "magazine": "Locksmith's Reader",
      "topCheck": 100,
      "topCheckWhere": "Very Hard locks (dialogue tops out at 75)",
      "note": "Lock tiers: 0, 25, 50, 75, 100."
    },
    {
      "name": "Medicine",
      "gov": "I",
      "book": "D.C. Journal of Internal Medicine",
      "magazine": "Today's Physician",
      "topCheck": 85,
      "topCheckWhere": "Old World Blues: Dr. Klein about healing the Courier",
      "note": "75 heals Caesar in Et Tumor, Brute? (Legion branch)."
    },
    {
      "name": "Melee Weapons",
      "gov": "S",
      "book": "Grognak the Barbarian",
      "magazine": "Taeles of Chivalrie",
      "topCheck": 75,
      "topCheckWhere": "Old World Blues: persuade the Courier's brain",
      "note": ""
    },
    {
      "name": "Repair",
      "gov": "I",
      "book": "Dean's Electronics",
      "magazine": "Fixin' Things",
      "topCheck": 100,
      "topCheckWhere": "Dead Money: vault hologram emitters; Lonesome Road: Ulysses' Temple eyebots (or Science 100)",
      "note": "90 disarms the laser tripwires in Ulysses' Temple."
    },
    {
      "name": "Science",
      "gov": "I",
      "book": "Big Book of Science",
      "magazine": "Programmer's Digest",
      "topCheck": 100,
      "topCheckWhere": "All or Nothing (General Oliver), Mixed Signals (Dead Money), Klein's surrender (Old World Blues, with Speech 75), Ulysses' Temple eyebots",
      "note": "75 opens the Hard terminal with the Ashton silo ED-E board. Science 100 at the Hidden Valley bunker can trigger its self-destruct: do not."
    },
    {
      "name": "Sneak",
      "gov": "A",
      "book": "Chinese Army: Special Ops Training Manual",
      "magazine": "La Fantoma",
      "topCheck": 75,
      "topCheckWhere": "Dead Money: taunt Father Elijah in Heist of the Centuries",
      "note": "Sneak drives pickpocketing (Artful Pocketer)."
    },
    {
      "name": "Speech",
      "gov": "C",
      "book": "Lying, Congressional Style",
      "magazine": "Meeting People",
      "topCheck": 100,
      "topCheckWhere": "Lanius or Oliver at Hoover Dam; Ulysses in Lonesome Road (90 with high NCR, Legion or Strip reputation)",
      "note": ""
    },
    {
      "name": "Survival",
      "gov": "E",
      "book": "Wasteland Survival Guide",
      "magazine": "Lad's Life",
      "topCheck": 90,
      "topCheckWhere": "Crafting all campfire recipes (dialogue tops out at 75)",
      "note": "The Roughin' It perk needs Survival 100. Only five fixed books plus the recipe copy."
    },
    {
      "name": "Unarmed",
      "gov": "E",
      "book": "Pugilism Illustrated",
      "magazine": "Boxing Times",
      "topCheck": 75,
      "topCheckWhere": "Old World Blues: persuade the Courier's brain",
      "note": "50 learns Legion Assault from Lucius."
    }
  ],
  "books": [
    {
      "skill": "Barter",
      "where": "Allied Technologies offices: In the largest room on the west side of the building, on the floor in front of the Nuka-Cola machine",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Tales of a Junktown Jerky Vendor."
    },
    {
      "skill": "Barter",
      "where": "Cap counterfeiting shack: On the suitcase by the bed, in the small back cellar room",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Tales of a Junktown Jerky Vendor."
    },
    {
      "skill": "Barter",
      "where": "Marked men guard outpost: Located through a cellar door on the eastern wall of the building, downstairs on a table near some gore on the northwest wall",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Barter",
      "where": "Primm: Inside the Bison Steve Hotel, on the floor of the gift shop, behind the counter",
      "region": "Primm",
      "dlc": "",
      "missable": false,
      "note": "Book: Tales of a Junktown Jerky Vendor."
    },
    {
      "skill": "Barter",
      "where": "Salida del Sol South: In a building opposite the door to Salida del Sol house, on a book shelf",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: Tales of a Junktown Jerky Vendor."
    },
    {
      "skill": "Barter",
      "where": "Vault 22: In the lab room up the stairs from the elevator in pest control, on the table with the bubbling vials",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Tales of a Junktown Jerky Vendor."
    },
    {
      "skill": "Energy Weapons",
      "where": "Hidden Valley: Located on the first floor of the Hidden Valley bunker building, in the white plastic bin by the desk in Schuler's office, west of the central hub corridor junction",
      "region": "Hidden Valley",
      "dlc": "",
      "missable": false,
      "note": "Inside the Brotherhood bunker."
    },
    {
      "skill": "Energy Weapons",
      "where": "Hopeville Missile Base Headquarters: Located in the first room, on the wooden shelf directly on the right upon entering, hidden underneath a burned book",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Energy Weapons",
      "where": "Old nuclear test site: Inside the nuclear test shack on the small table opposite to the exit",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Nikola Tesla and You."
    },
    {
      "skill": "Energy Weapons",
      "where": "REPCONN headquarters: On the first floor, past the Very Hard locked door, on top of the safe. The key is on the third floor from a suitcase next to a skeleton. The room can also be accessed through a hole in the floor of a western room on the second floor, past a Hard locked door.",
      "region": "REPCONN headquarters",
      "dlc": "",
      "missable": false,
      "note": "Very Hard lock (Lockpick 100) or the key from the third floor."
    },
    {
      "skill": "Energy Weapons",
      "where": "REPCONN headquarters: A second copy can be found on the second floor, through the first door on the left, on the desk with the very easy locked terminal.",
      "region": "REPCONN headquarters",
      "dlc": "",
      "missable": false,
      "note": "Book: Nikola Tesla and You."
    },
    {
      "skill": "Energy Weapons",
      "where": "Sierra Madre vault: In the pipes below the vault, in a duffle bag",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: Nikola Tesla and You."
    },
    {
      "skill": "Explosives",
      "where": "Collapsed overpass tunnel: Just south of the exit to The High Road, behind some sandbags, in a crate underneath a teddy bear",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Explosives",
      "where": "Mojave Outpost: Inside the Mojave Outpost barracks, below the bar counter in the middle of the bottom shelf",
      "region": "Mojave Outpost",
      "dlc": "",
      "missable": false,
      "note": "Book: Duck and Cover!."
    },
    {
      "skill": "Explosives",
      "where": "Nellis Air Force Base: Among the books on the shelf, above the grenade rifle, inside Pearl's barracks",
      "region": "Nellis AFB",
      "dlc": "",
      "missable": false,
      "note": "Book: Duck and Cover!."
    },
    {
      "skill": "Explosives",
      "where": "Ranger Station Foxtrot: On the table next to Comm Officer Lenk.",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Duck and Cover!."
    },
    {
      "skill": "Explosives",
      "where": "Residential District: It is stuck underneath the bed in the room Dean Domino is first encountered, only obtainable by using explosives or other simlilar mechanisms to force the book out",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Wedged: knock it loose with an explosive."
    },
    {
      "skill": "Explosives",
      "where": "Sloan: It is inside the worker barracks on the back left shelf under a first aid box.",
      "region": "Sloan",
      "dlc": "",
      "missable": false,
      "note": "Book: Duck and Cover!."
    },
    {
      "skill": "Guns",
      "where": "Gomorrah: In Big Sal's office past a Hard locked door, upstairs from the main level of Brimstone, on the first low bookshelf on the left",
      "region": "The Strip",
      "dlc": "",
      "missable": false,
      "note": "Big Sal's office: Hard lock (Lockpick 75)."
    },
    {
      "skill": "Guns",
      "where": "Hopeville armory: Underneath the desk in northeast corner, with a bed that can be slept on",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Guns",
      "where": "Nevada Highway Patrol station: On the desk without the computer in the entrance office room, nearest the door leading to the cells",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Guns and Bullets."
    },
    {
      "skill": "Guns",
      "where": "Raul's shack: Inside the shack, in the wooden crate next to the door",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Guns and Bullets."
    },
    {
      "skill": "Guns",
      "where": "Sierra Madre casino: On the floor behind the cashier's desk, accessible by the ceiling beams",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: Guns and Bullets."
    },
    {
      "skill": "Guns",
      "where": "Vault 34: On the small metal table between the sofas by the pool table, in the armory common room",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Guns and Bullets."
    },
    {
      "skill": "Lockpick",
      "where": "Bitter Springs recreation area: Inside the office shack to the west, on the desk in the smaller of the two rooms.",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Tumblers Today."
    },
    {
      "skill": "Lockpick",
      "where": "Hopeville Missile Base: Inside the Hopeville men's barracks, in the toilets underneath an overturned box.",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Lockpick",
      "where": "The Prospector's Den: Inside the caves, in the subterranean den structure, in the large barracks room, on the floor in the far right corner.",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Tumblers Today."
    },
    {
      "skill": "Lockpick",
      "where": "Sierra Madre Casino: In the casino floor area, in the southeast third floor office on top of the tool cabinet.",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: Tumblers Today."
    },
    {
      "skill": "Lockpick",
      "where": "Silver Peak mine: Inside the shack, behind the two small tables, on the ground in an open locker, to the right of the entrance.",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Tumblers Today."
    },
    {
      "skill": "Lockpick",
      "where": "Wolfhorn Ranch: Inside the farmhouse, partially under the fridge without a door.",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Tumblers Today."
    },
    {
      "skill": "Medicine",
      "where": "Cave of the Abaddon: After exiting the Cave of the Abaddon, in the south corner under a nightstand, in the room with the bed and the exit to The Divide (In the \"Buried Building\"), underneath the RALPHIE poster",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Medicine",
      "where": "Followers safehouse: On the bedside table shelf, by the bed on the right, in the second room. Entry requires a key.",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: D.C. Journal of Internal Medicine."
    },
    {
      "skill": "Medicine",
      "where": "HELIOS One: Upstairs in the main building, lying on a bed in the same room with the east terminal password",
      "region": "Novac",
      "dlc": "",
      "missable": false,
      "note": "Book: D.C. Journal of Internal Medicine."
    },
    {
      "skill": "Medicine",
      "where": "Hell's Motel: The shack inside the Mesquite Mountains crater, below the globe with a hat, on the table with the radio and repair kit",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: D.C. Journal of Internal Medicine."
    },
    {
      "skill": "Medicine",
      "where": "Novac: In the middle of the queen-sized bed, inside Ranger Andy's bungalow",
      "region": "Novac",
      "dlc": "",
      "missable": false,
      "note": "Book: D.C. Journal of Internal Medicine."
    },
    {
      "skill": "Medicine",
      "where": "Villa clinic: In the Villa clinic basement, in a tool cabinet next to some fire extinguishers",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: D.C. Journal of Internal Medicine."
    },
    {
      "skill": "Melee Weapons",
      "where": "Cannibal Johnson's cave: On the mattress near the radio, close to the campfire",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Grognak the Barbarian."
    },
    {
      "skill": "Melee Weapons",
      "where": "Cottonwood Cove: Inside Aurelius of Phoenix's office on the upper floor of the HQ, inside the nightstand next to the bed",
      "region": "Cottonwood Cove",
      "dlc": "",
      "missable": false,
      "note": "Legion camp: take it while the Legion is not hostile, or fight through."
    },
    {
      "skill": "Melee Weapons",
      "where": "Hidden supply cave: Resting on one of the large metal crates in the cave, sometimes behind the metal crates. Cave is behind an Average locked door.",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Grognak the Barbarian."
    },
    {
      "skill": "Melee Weapons",
      "where": "Hopeville women's barracks: At the back of the barracks on a small table under a ruined book",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Melee Weapons",
      "where": "Jacobstown: Lying in front of the oven in the southernmost bungalow.",
      "region": "Jacobstown",
      "dlc": "",
      "missable": false,
      "note": "Book: Grognak the Barbarian."
    },
    {
      "skill": "Melee Weapons",
      "where": "Villa police station: Inside the police station basement, on the floor in the room in the northwest corner in front of the filing cabinets",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: Grognak the Barbarian."
    },
    {
      "skill": "Repair",
      "where": "Abandoned BoS bunker: On the metal sill, opposite the reloading bench, in the area with the office. Though the location exists without the add-on, it is sealed by a keyless lock. Note: If the game is unpatched, the door is unlocked and can be accessed.",
      "region": "Mojave Wasteland",
      "dlc": "DM",
      "missable": false,
      "note": "Dead Money adds this copy: the bunker door is sealed without the add-on (wiki)."
    },
    {
      "skill": "Repair",
      "where": "Hopeville missile silo bunker: When walking into the room with the first missile, the book is located to the left of the stairs, amongst some rubble",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Repair",
      "where": "Nellis Air Force Base: Inside Loyal's house, on the long counter next to the ruined terminal",
      "region": "Nellis AFB",
      "dlc": "",
      "missable": false,
      "note": "Book: Dean's Electronics."
    },
    {
      "skill": "Repair",
      "where": "Puesta del Sol switching station: Puesta del Sol switching station in the south center of the map on the upper level next to the terminal that shuts off power to the protected speakers. It is very difficult but possible, to reach without Christine and disarm the tripwire before the collar detonates",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: Dean's Electronics."
    },
    {
      "skill": "Repair",
      "where": "Sloan: In the worker barracks, on the top shelf to the left of the entrance",
      "region": "Sloan",
      "dlc": "",
      "missable": false,
      "note": "Book: Dean's Electronics."
    },
    {
      "skill": "Repair",
      "where": "Southern Nevada wind farm: In the shack, on the table with the clipboard and scrap metal",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Dean's Electronics."
    },
    {
      "skill": "Science",
      "where": "Ashton missile silo: In the north corner of launch deck, level 3 of the silo wreckage just past a Hard locked safe",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Science",
      "where": "Brewer's beer bootlegging: In the cellar, in the back room on a table to the left of the chemistry set",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Big Book of Science."
    },
    {
      "skill": "Science",
      "where": "Camp Forlorn Hope: In the command center, in the southeast corner, on the desk",
      "region": "Camp Forlorn Hope",
      "dlc": "",
      "missable": false,
      "note": "Book: Big Book of Science."
    },
    {
      "skill": "Science",
      "where": "HELIOS One: Reward from Ignacio Rivas for distributing power to entire grid during That Lucky Old Sun",
      "region": "Novac",
      "dlc": "",
      "missable": "That Lucky Old Sun: send the power to the whole grid to get it from Ignacio Rivas",
      "note": "A quest reward, not a static copy. Other HELIOS One choices skip it."
    },
    {
      "skill": "Science",
      "where": "Nipton: On the desk in Mayor Joseph B. Steyn's office on the top floor of the Nipton Town Hall building",
      "region": "Nipton",
      "dlc": "",
      "missable": false,
      "note": "Book: Big Book of Science."
    },
    {
      "skill": "Science",
      "where": "REPCONN headquarters: Located on the first floor through the door next to the radioactive barrel display, located on a shelf past the Hard locked door",
      "region": "REPCONN headquarters",
      "dlc": "",
      "missable": false,
      "note": "Book: Big Book of Science."
    },
    {
      "skill": "Science",
      "where": "Sierra Madre Casino: On a bookshelf in Vera's room, which is found in the Executive suites area of the Sierra Madre casino",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: Big Book of Science."
    },
    {
      "skill": "Science",
      "where": "Y-0 research center: In a corner of the canyon south of the Y-0 building, between two xander root plants by the hand of a skeleton",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "Big MT stays open after Old World Blues."
    },
    {
      "skill": "Sneak",
      "where": "Camp Searchlight: In the east church's basement, by the eastern wall, at the foot of the metal shelves, on the floor.",
      "region": "Searchlight",
      "dlc": "",
      "missable": false,
      "note": "Book: Chinese Army: Special Ops Training Manual."
    },
    {
      "skill": "Sneak",
      "where": "Goodsprings: In the Goodsprings home inhabited by Trudy and Sunny Smiles, east from the schoolhouse, on a bookshelf",
      "region": "Goodsprings",
      "dlc": "",
      "missable": false,
      "note": "Book: Chinese Army: Special Ops Training Manual."
    },
    {
      "skill": "Sneak",
      "where": "NCR sharecropper farms: On some papers, by the corner desk inside the sharecropper barracks near the four water towers in the northeast corner of the fenced-in area",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Chinese Army: Special Ops Training Manual."
    },
    {
      "skill": "Sneak",
      "where": "Puesta del Sol switching station: In the easternmost room of the switching station there is a large machine on the south side of the room, located on the catwalk that runs around the machine",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: Chinese Army: Special Ops Training Manual."
    },
    {
      "skill": "Sneak",
      "where": "Sunstone Tower roof: On a bookshelf facing the wall (hidden from view) on the southeast landing up one flight of stairs from the first floor interior entrance, acquired by placing/throwing explosives onto the bookshelf underneath the filing cabinet",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "Wedged: knock it loose with an explosive."
    },
    {
      "skill": "Sneak",
      "where": "Vault 3: In the living quarters on a shelf, down the stairs from the recreation area through an Average locked door",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Chinese Army: Special Ops Training Manual."
    },
    {
      "skill": "Sneak",
      "where": "X-13 research facility: On the floor, opposite the door in the room where the chest plate for the stealth suit Mk II is found",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "Big MT stays open after Old World Blues."
    },
    {
      "skill": "Sneak",
      "where": "X-13 research facility: In the testing facility section, in the reward safe upon completion of all the stealth suit tests",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "Big MT stays open after Old World Blues."
    },
    {
      "skill": "Speech",
      "where": "Brooks tumbleweed ranch: On an open locker shelf, in the upstairs room with the chessboard",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Lying, Congressional Style."
    },
    {
      "skill": "Speech",
      "where": "Cerulean Robotics: On the floor among the office desks",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Lying, Congressional Style."
    },
    {
      "skill": "Speech",
      "where": "Lucky Jim Mine: Inside the Lucky Jim Mine house, on the bottom shelf below a varmint rifle",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Lying, Congressional Style."
    },
    {
      "skill": "Speech",
      "where": "NCR Correctional Facility: Second floor of the NCR CF administration, on a desk",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Lying, Congressional Style."
    },
    {
      "skill": "Speech",
      "where": "The Tampico: On a shelf, opposite the holotape projector",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: Lying, Congressional Style."
    },
    {
      "skill": "Speech",
      "where": "Third Street Municipal Building: Top floor (accessed through the municipal sewers), in the easternmost corner, underneath a physician's desk (may fall off building after detonating warhead)",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "Wiki: it may fall off the building after the nearby warhead goes off. Take it first."
    },
    {
      "skill": "Survival",
      "where": "Lone Wolf Radio: Inside the radio trailer, near the mattress",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Wasteland Survival Guide."
    },
    {
      "skill": "Survival",
      "where": "Matthews Animal Husbandry Farm: Top balcony of the northern barn, near the barrel crate",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Wasteland Survival Guide."
    },
    {
      "skill": "Survival",
      "where": "Mesquite Mountains camp site: Inside the western tent, behind the bedding and toolbox, may glitch into the ground)",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Wasteland Survival Guide."
    },
    {
      "skill": "Survival",
      "where": "Scavenger platform: Among the books under the fallen metal bookshelf, on the northern platform section",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Wasteland Survival Guide."
    },
    {
      "skill": "Survival",
      "where": "Waste disposal station: In the middle of the fallen radioactive barrels, behind a skeleton draped over one of the barrels, between two lead-lined metal boxes",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Unarmed",
      "where": "Fisherman's Pride shack: On the bedside table, inside the shack",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Pugilism Illustrated."
    },
    {
      "skill": "Unarmed",
      "where": "Nipton Road reststop: Inside the store, lying on the wooden shelf on the left upon entering, close to the counter",
      "region": "Nipton",
      "dlc": "",
      "missable": false,
      "note": "Book: Pugilism Illustrated."
    },
    {
      "skill": "Unarmed",
      "where": "The Tops: Inside the presidential suite, inside the pool room, on the tiny table in the corner",
      "region": "The Strip",
      "dlc": "",
      "missable": false,
      "note": "Book: Pugilism Illustrated."
    },
    {
      "skill": "Unarmed",
      "where": "Vault 11: Inside the living quarters, in the first female dorm, by the fallen dresser near a small sign on the ceiling that says \"ladies\"",
      "region": "Mojave Wasteland",
      "dlc": "",
      "missable": false,
      "note": "Book: Pugilism Illustrated."
    },
    {
      "skill": "Unarmed",
      "where": "Villa: Behind the fountain at the entrance of the Dead Money add-on",
      "region": "Sierra Madre",
      "dlc": "DM",
      "missable": "Before you leave the Sierra Madre (Dead Money); you cannot return",
      "note": "Book: Pugilism Illustrated."
    },
    {
      "skill": "Unarmed",
      "where": "Wastewater treatment plant: In the northeast corner of the third room, behind a set of tipped-over lockers",
      "region": "The Divide",
      "dlc": "LR",
      "missable": false,
      "note": "The Divide stays open after Lonesome Road, so this is not missable."
    },
    {
      "skill": "Barter",
      "where": "Crafted at a workbench: recipe holotape at Signal Hills transmitter, plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Energy Weapons",
      "where": "Crafted at a workbench: recipe holotape at Z-38 lightwave dynamics research (top catwalk), plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Explosives",
      "where": "Crafted at a workbench: recipe holotape at X-7a \"Left Field\" artillery launch (command center console), plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Guns",
      "where": "Crafted at a workbench: recipe holotape at X-7b \"Boom Town\" target zone (footlocker in a crater, after firing the X-7a gun), plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Lockpick",
      "where": "Crafted at a workbench: recipe holotape at X-13 research facility (vent in the reception observation area), plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Medicine",
      "where": "Crafted at a workbench: recipe holotape at Higgs Village house #103, plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Melee Weapons",
      "where": "Crafted at a workbench: recipe holotape at Y-0 research center (roof), plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Repair",
      "where": "Crafted at a workbench: recipe holotape at Higgs Village house #00, plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Science",
      "where": "Crafted at a workbench: recipe holotape at Higgs Village house #102, plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Sneak",
      "where": "Crafted at a workbench: recipe holotape at X-13 research facility (kitchen, between the fridges), plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Speech",
      "where": "Crafted at a workbench: recipe holotape at Higgs Village house #104, plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Survival",
      "where": "Crafted at a workbench: recipe holotape at Little Yangtze (northeast tent, under a bed), plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Unarmed",
      "where": "Crafted at a workbench: recipe holotape at Big MT West Tunnel (behind an Easy lock), plus 25 blank books and 2 Wonderglue",
      "region": "Big MT",
      "dlc": "OWB",
      "missable": false,
      "note": "One copy per recipe; the recipe is used up. The upgraded Sink Book Chute turns pre-War books into blank books (325 blank books and 26 Wonderglue for all 13, wiki)."
    },
    {
      "skill": "Random (non-combat)",
      "where": "Angel Cave: workbench crate next to the workbench",
      "region": "Zion",
      "dlc": "HH",
      "missable": false,
      "note": "Random loot, not a fixed book: each crate rolls twice and can hold non-combat skill books. Honest Hearts has no fixed book spots (wiki). The plan does not count on these."
    },
    {
      "skill": "Random (non-combat)",
      "where": "Cueva Guarache: workbench crate next to the workbench",
      "region": "Zion",
      "dlc": "HH",
      "missable": false,
      "note": "Random loot, not a fixed book: each crate rolls twice and can hold non-combat skill books. Honest Hearts has no fixed book spots (wiki). The plan does not count on these."
    },
    {
      "skill": "Random (non-combat)",
      "where": "Fallen Rock Cave: workbench crate next to the workbench",
      "region": "Zion",
      "dlc": "HH",
      "missable": false,
      "note": "Random loot, not a fixed book: each crate rolls twice and can hold non-combat skill books. Honest Hearts has no fixed book spots (wiki). The plan does not count on these."
    },
    {
      "skill": "Random (non-combat)",
      "where": "Stone Bones Cave: workbench crate next to the workbench",
      "region": "Zion",
      "dlc": "HH",
      "missable": false,
      "note": "Random loot, not a fixed book: each crate rolls twice and can hold non-combat skill books. Honest Hearts has no fixed book spots (wiki). The plan does not count on these."
    }
  ],
  "perks": [
    {
      "name": "Black Widow / Lady Killer",
      "ranks": 1,
      "level": 2,
      "req": {
        "special": {},
        "skills": {},
        "other": "Female character / male character"
      },
      "kind": "level",
      "dlc": "",
      "effect": "+10% damage to the opposite sex and unique dialogue options with certain characters.",
      "pick": false,
      "note": "One perk per character sex; you can only ever meet one of the two."
    },
    {
      "name": "Cherchez La Femme / Confirmed Bachelor",
      "ranks": 1,
      "level": 2,
      "req": {
        "special": {},
        "skills": {},
        "other": "Female character / male character"
      },
      "kind": "level",
      "dlc": "",
      "effect": "+10% damage to the same sex and unique dialogue options with certain characters.",
      "pick": false,
      "note": "One perk per character sex; you can only ever meet one of the two."
    },
    {
      "name": "Friend of the Night",
      "ranks": 1,
      "level": 2,
      "req": {
        "special": {
          "P": 6
        },
        "skills": {
          "Sneak": 30
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Your eyes adapt quickly to low-light conditions.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Heave, Ho!",
      "ranks": 1,
      "level": 2,
      "req": {
        "special": {
          "S": 5
        },
        "skills": {
          "Explosives": 30
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+50% thrown weapon velocity and range.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Hunter",
      "ranks": 1,
      "level": 2,
      "req": {
        "special": {},
        "skills": {
          "Survival": 30
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "In combat, you do 75% more critical damage against animals and mutated animals.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Intense Training",
      "ranks": 10,
      "level": 2,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "You can put a single point into any of your SPECIAL attributes.",
      "pick": true,
      "note": "Each rank adds 1 to a base SPECIAL stat, so it counts for perk requirements and the implant limit (if put in Endurance). A stat cannot pass 10. The plan takes all 10 ranks."
    },
    {
      "name": "Rapid Reload",
      "ranks": 1,
      "level": 2,
      "req": {
        "special": {
          "A": 5
        },
        "skills": {
          "Guns": 30
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "All of your weapon reloads are 25% faster than normal.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Retention",
      "ranks": 1,
      "level": 2,
      "req": {
        "special": {
          "I": 5
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Skill magazines last for 3 real-time minutes.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Swift Learner",
      "ranks": 3,
      "level": 2,
      "req": {
        "special": {
          "I": 4
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "You gain an additional 10% whenever experience points are earned.",
      "pick": false,
      "note": "Not in the plan. Lessons Learned covers XP later; the plan has skill points to spare."
    },
    {
      "name": "Cannibal",
      "ranks": 1,
      "level": 4,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "When you're in Sneak mode, you gain the option to eat a human corpse to regain hit points, but lose Karma.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Comprehension",
      "ranks": 1,
      "level": 4,
      "req": {
        "special": {
          "I": 4
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "You gain one additional skill point for reading books and double the skill points for reading magazines.",
      "pick": true,
      "note": "Only books read after you take it give the extra point, so hoard books until level 6. Also doubles magazines (+20)."
    },
    {
      "name": "Educated",
      "ranks": 1,
      "level": 4,
      "req": {
        "special": {
          "I": 4
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "You gain two more skill points every time you advance in level.",
      "pick": true,
      "note": "Take it as early as possible: it pays +2 points for every later level. Taken at 4, it gives 92 points by level 50."
    },
    {
      "name": "Entomologist",
      "ranks": 1,
      "level": 4,
      "req": {
        "special": {
          "I": 4
        },
        "skills": {
          "Survival": 45
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "You do an additional 50% damage every time you attack a mutated insect.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Rad Child",
      "ranks": 1,
      "level": 4,
      "req": {
        "special": {},
        "skills": {
          "Survival": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Regenerate 2 HP per second per 200 rads accumulated.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Run 'n Gun",
      "ranks": 1,
      "level": 4,
      "req": {
        "special": {},
        "skills": {},
        "other": "Guns 45 or Energy Weapons 45"
      },
      "kind": "level",
      "dlc": "",
      "effect": "Halved spread with one-handed ranged weapons while walking or running.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Travel Light",
      "ranks": 1,
      "level": 4,
      "req": {
        "special": {},
        "skills": {
          "Survival": 45
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "While wearing light armor or no armor, you run 10% faster.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Bloody Mess",
      "ranks": 1,
      "level": 6,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+5% overall damage; more violent death animations.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Demolition Expert",
      "ranks": 3,
      "level": 6,
      "req": {
        "special": {},
        "skills": {
          "Explosives": 50
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+20% damage with explosives.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Ferocious Loyalty",
      "ranks": 1,
      "level": 6,
      "req": {
        "special": {
          "C": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "When you drop below 50% HP, companions gain +50 DR.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Fortune Finder",
      "ranks": 1,
      "level": 6,
      "req": {
        "special": {
          "L": 5
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Considerably more bottle caps will be found in stockpiles.",
      "pick": true,
      "note": "More caps in containers. The build needs 28,000 caps for implants plus the Red Glare mods."
    },
    {
      "name": "Gunslinger",
      "ranks": 1,
      "level": 6,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+25% accuracy in V.A.T.S. with one-handed weapons.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Hand Loader",
      "ranks": 1,
      "level": 6,
      "req": {
        "special": {},
        "skills": {
          "Repair": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "When using Guns, you are twice as likely to recover cases and hulls.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Lead Belly",
      "ranks": 1,
      "level": 6,
      "req": {
        "special": {},
        "skills": {},
        "other": "Endurance 5 or Survival 40"
      },
      "kind": "level",
      "dlc": "",
      "effect": "-50% radiation taken from food and water sources.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Shotgun Surgeon",
      "ranks": 1,
      "level": 6,
      "req": {
        "special": {},
        "skills": {
          "Guns": 45
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "When using shotguns, regardless of ammunition used, you ignore an additional 10 points of a target's Damage Threshold.",
      "pick": false,
      "note": ""
    },
    {
      "name": "The Professional",
      "ranks": 1,
      "level": 6,
      "req": {
        "special": {},
        "skills": {
          "Sneak": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Your Sneak Attack Criticals with revolvers, pistols, and submachine guns (guns and energy weapons) all inflict an additional 20% damage.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Toughness",
      "ranks": 2,
      "level": 6,
      "req": {
        "special": {
          "E": 5
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+3 DT permanently.",
      "pick": true,
      "note": ""
    },
    {
      "name": "Vigilant Recycler",
      "ranks": 1,
      "level": 6,
      "req": {
        "special": {},
        "skills": {
          "Science": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "When using Energy Weapons, you are twice as likely to recover drained ammunition.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Commando",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+25% accuracy in V.A.T.S. with two-handed weapons.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Cowboy",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {},
        "skills": {
          "Guns": 45,
          "Melee Weapons": 45
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+25% damage done by dynamite, hatchets, knives, revolvers, and lever-action guns.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Living Anatomy",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {},
        "skills": {
          "Medicine": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Shows health and Damage Threshold of any target.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Pack Rat",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {
          "I": 5
        },
        "skills": {
          "Barter": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Items with a weight of two pounds or less now weigh half as much.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Quick Draw",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {
          "A": 5
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Makes weapon equipping and holstering 50% faster.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Rad Resistance",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {
          "E": 5
        },
        "skills": {
          "Survival": 40
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+25% radiation resistance permanently.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Scrounger",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {
          "L": 5
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Considerably more ammunition in stockpiles.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Stonewall",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {
          "S": 6,
          "E": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+5 DT against melee and unarmed attacks and cannot be knocked down during combat.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Strong Back",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {
          "S": 5,
          "E": 5
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+50 Carry Weight.",
      "pick": true,
      "note": "+50 carry weight for Hardcore ammo, water and food weight; also passes the Honest Hearts carry check."
    },
    {
      "name": "Super Slam!",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {
          "S": 6
        },
        "skills": {
          "Melee Weapons": 45
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "All melee (except thrown) and unarmed attacks have a chance of knocking your target down. 15% for Unarmed or one-handed melee, 30% for two-handed melee.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Terrifying Presence",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {},
        "skills": {
          "Speech": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Can intimidate foes through dialogue; closing dialogue results in the foe fleeing for 5 seconds.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Here and Now",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {},
        "skills": {},
        "other": "Level below 35"
      },
      "kind": "level",
      "dlc": "",
      "effect": "You instantly level up again.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Animal Friend",
      "ranks": 2,
      "level": 10,
      "req": {
        "special": {
          "C": 6
        },
        "skills": {
          "Survival": 45
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "With the first rank, hostile animals become neutral.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Finesse",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+5% Critical Chance.",
      "pick": true,
      "note": ""
    },
    {
      "name": "Math Wrath",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {},
        "skills": {
          "Science": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Reduces all AP costs by 10%.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Miss Fortune",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {
          "L": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "10% chance that Miss Fortune will incapacitate a target in V.A.T.S.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Mister Sandman",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {},
        "skills": {
          "Sneak": 60
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Can instantly kill a sleeping non-player character and earn bonus XP when doing so.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Mysterious Stranger",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {
          "L": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "10% chance that the Mysterious Stranger will finish off a target in V.A.T.S.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Nerd Rage!",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {
          "I": 5
        },
        "skills": {
          "Science": 50
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+15 DT and Strength increased to 10 whenever health is 20% or lower.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Night Person",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+2 Intelligence and +2 Perception between 6:00 P.M. and 6:00 A.M.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Plasma Spaz",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {},
        "skills": {
          "Energy Weapons": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "AP costs for all plasma weapons are reduced by 20%.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Fast Metabolism",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+20% Hit Points restored with stimpaks.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Ghastly Scavenger",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {},
        "skills": {},
        "other": "Cannibal perk"
      },
      "kind": "level",
      "dlc": "",
      "effect": "When you're in Sneak mode, you gain the option to eat a super mutant or feral ghoul corpse to regain hit points, but lose Karma.",
      "pick": false,
      "note": "Needs the Cannibal perk first."
    },
    {
      "name": "Hit the Deck",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {},
        "skills": {
          "Explosives": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+25 DT against explosives.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Life Giver",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {
          "E": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+30 hit points.",
      "pick": true,
      "note": ""
    },
    {
      "name": "Long Haul",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {
          "E": 6
        },
        "skills": {
          "Barter": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Being over-encumbered no longer prevents you from using fast travel.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Piercing Strike",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {},
        "skills": {
          "Unarmed": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "All your unarmed and melee attacks negate 15 points of DT.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Pyromaniac",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {},
        "skills": {
          "Explosives": 60
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+50% damage with fire-based weapons.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Robotics Expert",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {},
        "skills": {
          "Science": 50
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+25% damage to robots; can shut down robots by sneaking up on them and deactivating.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Silent Running",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {
          "A": 6
        },
        "skills": {
          "Sneak": 50
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Running no longer factors into a successful sneak attempt.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Sniper",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {
          "P": 6,
          "A": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "25% more likely to hit the target's head in V.A.T.S.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Splash Damage",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {},
        "skills": {
          "Explosives": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Explosives have a 25% larger area of effect.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Unstoppable Force",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {
          "S": 7
        },
        "skills": {
          "Melee Weapons": 90
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "x4 normal damage through enemy Blocks with melee and unarmed attacks.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Adamantium Skeleton",
      "ranks": 1,
      "level": 14,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Damage taken by limbs reduced by 50%.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Center of Mass",
      "ranks": 1,
      "level": 14,
      "req": {
        "special": {},
        "skills": {
          "Guns": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "In V.A.T.S., you do an additional 15% damage when targeting the torso.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Chemist",
      "ranks": 1,
      "level": 14,
      "req": {
        "special": {},
        "skills": {
          "Medicine": 60
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Chems and (in Hardcore) stimpaks last twice as long.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Jury Rigging",
      "ranks": 1,
      "level": 14,
      "req": {
        "special": {},
        "skills": {
          "Repair": 90
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Repair any item using a roughly similar item.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Light Step",
      "ranks": 1,
      "level": 14,
      "req": {
        "special": {
          "P": 6,
          "A": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Floor traps or mines will not be set off.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Purifier",
      "ranks": 1,
      "level": 14,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "You do 50% extra damage with melee and Unarmed weapons against centaurs, night stalkers, spore plants, spore carriers, deathclaws and super mutants.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Action Boy/Action Girl",
      "ranks": 2,
      "level": 16,
      "req": {
        "special": {
          "A": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+15 Action Points.",
      "pick": true,
      "note": ""
    },
    {
      "name": "Better Criticals",
      "ranks": 1,
      "level": 16,
      "req": {
        "special": {
          "P": 6,
          "L": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+50% damage with critical hits.",
      "pick": true,
      "note": ""
    },
    {
      "name": "Chem Resistant",
      "ranks": 1,
      "level": 16,
      "req": {
        "special": {},
        "skills": {
          "Medicine": 60
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Half as likely to get addicted.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Meltdown",
      "ranks": 1,
      "level": 16,
      "req": {
        "special": {},
        "skills": {
          "Energy Weapons": 90
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Foes killed by your Energy Weapons emit a corona of harmful energy.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Tag!",
      "ranks": 1,
      "level": 16,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Fourth \"tag\" skill: +15 points to that skill.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Weapon Handling",
      "ranks": 1,
      "level": 16,
      "req": {
        "special": {},
        "skills": {},
        "other": "Strength below 10"
      },
      "kind": "level",
      "dlc": "",
      "effect": "Weapon Strength requirements are now 2 points lower than normal for you.",
      "pick": false,
      "note": "Upper bound: Strength must be below 10. The plan stops Strength at 9, so it stays available."
    },
    {
      "name": "Computer Whiz",
      "ranks": 1,
      "level": 18,
      "req": {
        "special": {
          "I": 7
        },
        "skills": {
          "Science": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Can make one extra attempt to hack a locked-down terminal.",
      "pick": true,
      "note": "Extra hacking attempt: insurance for the Hard terminal at the Ashton silo (ED-Ecated)."
    },
    {
      "name": "Concentrated Fire",
      "ranks": 1,
      "level": 18,
      "req": {
        "special": {},
        "skills": {
          "Energy Weapons": 60,
          "Guns": 60
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+5% accuracy in V.A.T.S. with every subsequent attack on a given body part queued.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Infiltrator",
      "ranks": 1,
      "level": 18,
      "req": {
        "special": {
          "P": 7
        },
        "skills": {
          "Lockpick": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Can make one more attempt to pick a broken lock.",
      "pick": true,
      "note": "Extra attempt at a broken lock."
    },
    {
      "name": "Paralyzing Palm",
      "ranks": 1,
      "level": 18,
      "req": {
        "special": {},
        "skills": {
          "Unarmed": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Can paralyze an enemy for 30 seconds with a V.A.T.S. unarmed attack.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Explorer",
      "ranks": 1,
      "level": 20,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "All locations are marked on your map.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Grim Reaper's Sprint",
      "ranks": 1,
      "level": 20,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "A kill in V.A.T.S. restores 20 AP immediately.",
      "pick": true,
      "note": ""
    },
    {
      "name": "Ninja",
      "ranks": 1,
      "level": 20,
      "req": {
        "special": {},
        "skills": {
          "Melee Weapons": 80,
          "Sneak": 80
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Multiplies Critical Chance by x1.15 with melee and unarmed weapons (despite the description stating it's a flat +15% bonus), and grants +25% damage with...",
      "pick": false,
      "note": ""
    },
    {
      "name": "Solar Powered",
      "ranks": 1,
      "level": 20,
      "req": {
        "special": {
          "E": 7
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "+2 Strength and +1 HP per second while outside, from 6:00 A.M. to 6:00 P.M.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Laser Commander",
      "ranks": 1,
      "level": 22,
      "req": {
        "special": {},
        "skills": {
          "Energy Weapons": 90
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "You do an extra 15% damage and have a 10% extra chance to critically hit with any laser weapon.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Nuka Chemist",
      "ranks": 1,
      "level": 22,
      "req": {
        "special": {},
        "skills": {
          "Science": 90
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Unlocks special Nuka-Cola recipes at the workbench.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Spray and Pray",
      "ranks": 1,
      "level": 22,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "Your attacks do 75% less damage to companions.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Slayer",
      "ranks": 1,
      "level": 24,
      "req": {
        "special": {
          "A": 7
        },
        "skills": {
          "Unarmed": 90
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "The speed of all your melee and unarmed attacks is increased by 30%.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Nerves of Steel",
      "ranks": 1,
      "level": 26,
      "req": {
        "special": {
          "A": 7
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "20% faster AP regeneration.",
      "pick": true,
      "note": ""
    },
    {
      "name": "Rad Absorption",
      "ranks": 1,
      "level": 28,
      "req": {
        "special": {
          "E": 7
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "",
      "effect": "-1 Rad every 20 seconds.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Better Healing",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Arcade Gannon"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Regain +20% more health from all consumable sources.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Enhanced Sensors",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: ED-E"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Detect enemies at a very far range, and enemies that are cloaked can also be targeted in V.A.T.S.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Regular Maintenance",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Raul Tejada"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "The condition of weapons and armor decays 50% slower.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Full Maintenance",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Raul Tejada (complete Old School Ghoul with Raul retiring)"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "The condition of weapons and armor decays 75% slower; replaces Regular Maintenance.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Old Vaquero",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Raul Tejada (complete Old School Ghoul with Raul remaining active)"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Raul's rate of fire with revolvers and lever action firearms is increased by 33%.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Scribe Assistant",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Veronica Santangelo"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "A dialogue option unlocks at-will use of the workbench.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Bonds of Steel",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Veronica Santangelo (complete I Could Make You Care with Veronica staying with the BOS)"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Veronica gains an additional 4 DT.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Causeless Rebel",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Veronica Santangelo (complete I Could Make You Care with Veronica leaving the BOS)"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Veronica's unarmed attack rate is increased by 30%.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Search and Mark",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Rex"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Chems, firearms & ammunition within a short distance are highlighted while aiming down sights/zooming in.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Faithful Protector",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Rex (complete Nothin' But a Hound Dog by using Rey's brain)"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Rex does an additional 25 points of damage.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Blood of the Legion",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Rex (complete Nothin' But a Hound Dog by using Lupa's brain)"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Rex gains an additional 10 DT.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Unshakeable Tracker",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Rex (complete Nothin' But a Hound Dog by using Violetta's brain)"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Rex's movement speed is increased by 50%.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Spotter",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Craig Boone"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Hostile targets are highlighted whenever the player is actively aiming.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Stealth Girl",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Lily Bowen"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Doubles Stealth Boy duration while also granting sneak attack criticals an extra 10% damage.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Whiskey Rose",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Rose of Sharon Cassidy"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Eliminates negative effects of consumption and addiction to alcohol, while drinking specifically whiskey or wasteland tequila will raise the player's Damage...",
      "pick": false,
      "note": ""
    },
    {
      "name": "Calm Heart",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Rose of Sharon Cassidy (complete Heartache by the Number by turning in the evidence to NCR)"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Cass gains an additional 50 Hit Points.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Hand of Vengeance",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Rose of Sharon Cassidy (complete Heartache by the Number by killing Alice McLafferty and Gloria Van Graff)"
      },
      "kind": "companion",
      "dlc": "",
      "effect": "Cass does 15% more damage with Guns.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Abominable",
      "ranks": 3,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Kill 50/100/150 abominations"
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Deal +3%/+6%/+10% damage to abominations.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Animal Control",
      "ranks": 3,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Kill 50/100/150 mutated animals"
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Deal +3%/+6%/+10% damage to mutated animals.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Beautiful Beatdown",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Complete A Fistful of Hollars and inflict 10,000 damage with unarmed weapons."
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "AP costs for unarmed attacks are reduced by 10%.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Bug Stomper",
      "ranks": 3,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Kill 50/100/150 mutated insects"
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Deal +3%/+6%/+10% damage to mutated insects.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Camel of the Mojave",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Drink 100 water items"
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Water items hydrate and heal you 15% better.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Day Tripper",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Use 25 addictive Chems."
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "The effects of addictive Chems last 33% longer.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Dine and Dash",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Eat 25 corpses with Cannibal perk."
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Get option to take Human remains when using Cannibal.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Fast Times",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Use turbo 20 times"
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Turbo's effects last +50% longer.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Free Radical",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Use 20 RadAway"
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "10 additional rads removed upon each RadAway usage.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Friendly Help",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Receive 15 Mysterious Stranger or Miss Fortune visits."
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Mysterious Stranger and Miss Fortune are twice as likely to appear in V.A.T.S.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Lord Death",
      "ranks": 3,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Kill 200/700/1000 enemies"
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Deal an extra +1%/+2%/+4% damage to all enemies.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Machine Head",
      "ranks": 3,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Kill 50/100 robots (glitched; rank is misreported to player, rank 3 is unachievable)."
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Deal +3%/+6% damage to robots.",
      "pick": false,
      "note": "Wiki: rank 3 cannot be earned (glitched)."
    },
    {
      "name": "Meat of Champions",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Cannibalize Mr. House, Caesar, the King and Aaron Kimball."
      },
      "kind": "special",
      "dlc": "",
      "effect": "+1 Luck, Strength, Charisma, and Intelligence for 60 seconds each time a corpse is consumed.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Melee Hacker",
      "ranks": 2,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "First kill 125 enemies with melee weapons. For one rank, deal 10,000 damage with one-handed melee weapons. For another, deal 10,000 damage with two-handed melee weapons."
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Level 1: +5% melee weapon attack speed.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Mutant Massacrer",
      "ranks": 3,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Kill 50/100/150 super mutants."
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Deal +3%/+6%/+10% damage to super mutants.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Power Armor Training",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Complete Eyesight to the Blind or Tend to Your Business or For Auld Lang Syne."
      },
      "kind": "special",
      "dlc": "",
      "effect": "Ability to wear all power armor variants.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Set Lasers for Fun",
      "ranks": 2,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Deal 16,000 damage with pistol grip energy weapons for one rank and 25,000 damage with rifle grip energy weapons for the other."
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "ALL energy weapons gain an extra +2%/+4% chance to get a critical hit.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Tough Guy",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Become crippled 50 times."
      },
      "kind": "challenge",
      "dlc": "",
      "effect": "Take 20% less limb damage.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Hypertrophy Accelerator: Strength Implant",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Buy from Doctor Usanagi for 4000 caps."
      },
      "kind": "implant",
      "dlc": "",
      "effect": "+1 Strength",
      "pick": false,
      "note": "Counts against the implant limit (base Endurance, not counting the Endurance implant). The plan buys all seven SPECIAL implants."
    },
    {
      "name": "Optics Enhancer: Perception Implant",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Buy from Doctor Usanagi for 4000 caps."
      },
      "kind": "implant",
      "dlc": "",
      "effect": "+1 Perception",
      "pick": false,
      "note": "Counts against the implant limit (base Endurance, not counting the Endurance implant). The plan buys all seven SPECIAL implants."
    },
    {
      "name": "Nociception Regulator: Endurance Implant",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Buy from Doctor Usanagi for 4000 caps."
      },
      "kind": "implant",
      "dlc": "",
      "effect": "+1 Endurance",
      "pick": false,
      "note": "Counts against the implant limit (base Endurance, not counting the Endurance implant). The plan buys all seven SPECIAL implants."
    },
    {
      "name": "Empathy Synthesizer: Charisma Implant",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Buy from Doctor Usanagi for 4000 caps."
      },
      "kind": "implant",
      "dlc": "",
      "effect": "+1 Charisma",
      "pick": false,
      "note": "Counts against the implant limit (base Endurance, not counting the Endurance implant). The plan buys all seven SPECIAL implants."
    },
    {
      "name": "Logic Co-Processor: Intelligence Implant",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Buy from Doctor Usanagi for 4000 caps."
      },
      "kind": "implant",
      "dlc": "",
      "effect": "+1 Intelligence",
      "pick": false,
      "note": "Counts against the implant limit (base Endurance, not counting the Endurance implant). The plan buys all seven SPECIAL implants."
    },
    {
      "name": "Reflex Booster: Agility Implant",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Buy from Doctor Usanagi for 4000 caps."
      },
      "kind": "implant",
      "dlc": "",
      "effect": "+1 Agility",
      "pick": false,
      "note": "Counts against the implant limit (base Endurance, not counting the Endurance implant). The plan buys all seven SPECIAL implants."
    },
    {
      "name": "Probability Calculator: Luck Implant",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Buy from Doctor Usanagi for 4000 caps."
      },
      "kind": "implant",
      "dlc": "",
      "effect": "+1 Luck",
      "pick": false,
      "note": "Counts against the implant limit (base Endurance, not counting the Endurance implant). The plan buys all seven SPECIAL implants."
    },
    {
      "name": "NEMEAN: Sub-Dermal Armor",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Buy from Doctor Usanagi for 8000 caps."
      },
      "kind": "implant",
      "dlc": "",
      "effect": "+4 Damage Threshold",
      "pick": false,
      "note": ""
    },
    {
      "name": "PHOENIX: Monocyte Breeder",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Buy from Doctor Usanagi for 12000 caps."
      },
      "kind": "implant",
      "dlc": "",
      "effect": "Regenerate 1 health per 10 seconds",
      "pick": false,
      "note": ""
    },
    {
      "name": "Khan Trick",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Perform all Great Khan drug runs."
      },
      "kind": "special",
      "dlc": "",
      "effect": "Temporarily stun opponents by throwing dust or dirt at their eyes (requires dirt or sand ground)",
      "pick": false,
      "note": ""
    },
    {
      "name": "Legion Assault",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Talk to Lucius with 50 Unarmed and a Legion reputation of Neutral or better"
      },
      "kind": "special",
      "dlc": "",
      "effect": "Knock back opponents",
      "pick": false,
      "note": ""
    },
    {
      "name": "Ranger Takedown",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Talk to Ranger Andy with 30 Speech or complete the unmarked quest, Andy and Charlie."
      },
      "kind": "special",
      "dlc": "",
      "effect": "Knock down opponents",
      "pick": false,
      "note": ""
    },
    {
      "name": "Scribe Counter",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Put Formal wear or White Glove Society attire into Veronica Santangelo's inventory."
      },
      "kind": "special",
      "dlc": "",
      "effect": "Quick counter-attack after Block",
      "pick": false,
      "note": ""
    },
    {
      "name": "In Shining Armor",
      "ranks": 1,
      "level": 1,
      "req": {
        "special": {},
        "skills": {
          "Repair": 20,
          "Science": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "DM",
      "effect": "The perk is not implemented properly and does not function at all.",
      "pick": false,
      "note": "Wiki: the perk does not work at all (bugged)."
    },
    {
      "name": "Junk Rounds",
      "ranks": 1,
      "level": 1,
      "req": {
        "special": {
          "L": 6
        },
        "skills": {
          "Repair": 45
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "DM",
      "effect": "You can craft ammunition using scrap metal and tin cans.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Light Touch",
      "ranks": 1,
      "level": 1,
      "req": {
        "special": {
          "A": 6
        },
        "skills": {
          "Repair": 45
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "DM",
      "effect": "While wearing light armor you gain +5% critical hit chance and your enemies suffer a -25% critical hit chance.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Old World Gourmet",
      "ranks": 1,
      "level": 1,
      "req": {
        "special": {
          "E": 6
        },
        "skills": {
          "Survival": 45
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "DM",
      "effect": "+25% addiction resistance.",
      "pick": false,
      "note": ""
    },
    {
      "name": "And Stay Back",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {},
        "skills": {
          "Guns": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "DM",
      "effect": "Shotguns have a 10% chance, per pellet, of knocking an enemy back in a way similar to the Super Slam! perk.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Heavyweight",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {
          "S": 7
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "DM",
      "effect": "Weapons with a weight of more than 10 have their weight cut in half.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Hobbler",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {
          "P": 7
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "DM",
      "effect": "Your chance to hit an opponent's legs in V.A.T.S. is increased by 25%.",
      "pick": false,
      "note": ""
    },
    {
      "name": "In My Footsteps",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: God"
      },
      "kind": "companion",
      "dlc": "DM",
      "effect": "Traps do not activate and you are given a stealth increase.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Ravenous Hunger",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Dog"
      },
      "kind": "companion",
      "dlc": "DM",
      "effect": "Dog will devour the limbs of any Ghost People, preventing them from resurrecting.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Signal Interference",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Christine"
      },
      "kind": "companion",
      "dlc": "DM",
      "effect": "+50% time to escape signals.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Unclean Living",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Dean Domino"
      },
      "kind": "companion",
      "dlc": "DM",
      "effect": "Temporary cloud protection, take 25% less damage.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Coin Operator",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Dialogue with Christine"
      },
      "kind": "dlc",
      "dlc": "DM",
      "effect": "Adds recipe. 1 fission battery + 2 scrap metal = 50 Sierra Madre chips",
      "pick": false,
      "note": ""
    },
    {
      "name": "Ghost Hunter",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Dialogue with Dog"
      },
      "kind": "dlc",
      "dlc": "DM",
      "effect": "Ghost people are more likely to die outright without needing to be dismembered or disintegrated.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Sierra Madre Martini",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Dialogue with Dean Domino"
      },
      "kind": "dlc",
      "dlc": "DM",
      "effect": "Adds recipe to create Sierra Madre martinis with 2 junk food, 1 tin can, and 1 jar of Cloud residue.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Elijah's Last Words",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Give Veronica holomessage from Elijah."
      },
      "kind": "dlc",
      "dlc": "DM",
      "effect": "Boosts Veronica's melee attack speed 150% & gives her a 25% chance for melee attacks to knock down enemies.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Elijah's Ramblings",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Keep holomessage from Elijah after Veronica unlocks it."
      },
      "kind": "dlc",
      "dlc": "DM",
      "effect": "Boosts melee critical damage by +50% (the description incorrectly states the bonus is 150%)",
      "pick": false,
      "note": ""
    },
    {
      "name": "Grunt",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {},
        "skills": {
          "Guns": 45,
          "Explosives": 20
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "HH",
      "effect": "25% more damage with 9mm pistols and SMGs, .45 pistols and SMGs, service rifles, assault and Marksman carbines, light machine guns, frag grenades, grenade...",
      "pick": false,
      "note": ""
    },
    {
      "name": "Home on the Range",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {},
        "skills": {
          "Survival": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "HH",
      "effect": "Whenever you interact with a campfire, you have the option of sleeping, with all the benefits that sleep brings.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Sneering Imperialist",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "HH",
      "effect": "+15% Damage and +25% accuracy in V.A.T.S. against various tribal and raider characters.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Tribal Wisdom",
      "ranks": 1,
      "level": 8,
      "req": {
        "special": {},
        "skills": {
          "Survival": 70
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "HH",
      "effect": "-50% limb damage from animals, mutated animals, and mutated insects, +25% to Poison Resistance, ability to eat mutated insects in sneak mode.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Fight the Power!",
      "ranks": 1,
      "level": 10,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "HH",
      "effect": "+2 Damage Threshold and +5% Critical Chance against anyone wearing NCR, Legion, or Brotherhood of Steel armor.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Eye for Eye",
      "ranks": 1,
      "level": 20,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "HH",
      "effect": "For each crippled limb you have, you do an additional 10% damage.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Quiet As The Waters",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Waking Cloud in your party."
      },
      "kind": "companion",
      "dlc": "HH",
      "effect": "White Legs' Perception is effectively decreased by 3.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Way of the Canaanite",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Joshua Graham in your party."
      },
      "kind": "companion",
      "dlc": "HH",
      "effect": "Decrease in spread and double the Critical Chance for .45 Auto pistols.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Well-Stacked Cairns",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: Follows-Chalk in your party."
      },
      "kind": "companion",
      "dlc": "HH",
      "effect": "Reaching various summits reveals nearby map markers and grants +3 Perception temporarily.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Atomic!",
      "ranks": 1,
      "level": 20,
      "req": {
        "special": {
          "E": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "OWB",
      "effect": "In irradiated areas, +25% move and attack speed, +2 DT, +2 ST. With excess rad level, AP regen scales from 1.1 times to 1.5 times normal.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Mile in Their Shoes",
      "ranks": 1,
      "level": 20,
      "req": {
        "special": {},
        "skills": {
          "Survival": 25
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "OWB",
      "effect": "You have come to understand night stalkers.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Them's Good Eatin'",
      "ranks": 1,
      "level": 20,
      "req": {
        "special": {},
        "skills": {
          "Survival": 55
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "OWB",
      "effect": "Any living creature you kill has a 50% chance to have the potent healing items thin red paste or blood sausage when looted.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Implant GRX",
      "ranks": 2,
      "level": 30,
      "req": {
        "special": {
          "E": 8
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "OWB",
      "effect": "You gain a non-addictive subdermal turbo (chem) injector.",
      "pick": false,
      "note": "Endurance 8: the plan's final Endurance is exactly 8."
    },
    {
      "name": "Brainless",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Automatically acquired during Welcome to the Big Empty; Can optionally be swapped with Big Brained after completing Old World Blues"
      },
      "kind": "dlc",
      "dlc": "OWB",
      "effect": "Head can no longer be crippled, +25% resistance to chem addiction, +5% DT (min +1)",
      "pick": false,
      "note": ""
    },
    {
      "name": "Heartless",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Automatically acquired during Welcome to the Big Empty; Can optionally be swapped with Cardiac Arrest during and after completing Old World Blues"
      },
      "kind": "dlc",
      "dlc": "OWB",
      "effect": "Poison immunity, -50% chance to get critical hits from robots, and lesser bonus consumable healing.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Spineless",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Automatically acquired during Welcome to the Big Empty; Can optionally be swapped with Reinforced Spine during and after completing Old World Blues"
      },
      "kind": "dlc",
      "dlc": "OWB",
      "effect": "Torso can no longer be crippled.+1 Strength, +1 DT.",
      "pick": false,
      "note": "+1 Strength does not count toward perk requirements (wiki)."
    },
    {
      "name": "Big Brained",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Optionally given by the Sink Auto-Doc after Old World Blues; Can optionally be swapped with Brainless after completing Old World Blues"
      },
      "kind": "dlc",
      "dlc": "OWB",
      "effect": "The perk is not implemented properly and does not function.",
      "pick": false,
      "note": "Wiki: the perk does not work (bugged)."
    },
    {
      "name": "Cardiac Arrest",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Optionally given by the Sink Auto-Doc during and after Old World Blues; Can optionally be swapped with Heartless during and after completing Old World Blues"
      },
      "kind": "dlc",
      "dlc": "OWB",
      "effect": "+50% to poison resistance, -25% chance to get critical hits from robots, and bonus consumable healing.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Reinforced Spine",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Optionally given by the Sink Auto-Doc during and after Old World Blues; Can optionally be swapped with Spineless during and after completing Old World Blues"
      },
      "kind": "dlc",
      "dlc": "OWB",
      "effect": "Torso can still be crippled, +2 Strength, +2 Damage Threshold.",
      "pick": false,
      "note": "+2 Strength does not count toward perk requirements (wiki). Swap at the Sink Auto-Doc during or after Old World Blues."
    },
    {
      "name": "DNAgent",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Complete X-8 Data Retrieval Test in the X-8 research center"
      },
      "kind": "dlc",
      "dlc": "OWB",
      "effect": "10% bonus to damage dealt against night stalkers",
      "pick": false,
      "note": ""
    },
    {
      "name": "DNAvenger",
      "ranks": 3,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Complete ranks of the Caza-Death Dealer challenge (kill 2/3/5 cazadores in Big MT; cazador kills outside Big MT do not count)."
      },
      "kind": "challenge",
      "dlc": "OWB",
      "effect": "10%/20%/30% bonus to damage dealt against cazadores.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Stealth Suit Mk II",
      "ranks": 4,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Complete the last test of Project X-13 in the X-13 research facility"
      },
      "kind": "dlc",
      "dlc": "OWB",
      "effect": "The perk is not implemented properly and does not function.",
      "pick": false,
      "note": "Wiki: the perk does not work (bugged)."
    },
    {
      "name": "Implant C-13",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Surgery purchased through dialogue with the Sink Auto-Doc in The Sink for 8,000 caps."
      },
      "kind": "implant",
      "dlc": "OWB",
      "effect": "Plus 10% damage against cazadores.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Implant M-5",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Surgery purchased through dialogue with the Sink Auto-Doc in The Sink for 10,000 caps."
      },
      "kind": "implant",
      "dlc": "OWB",
      "effect": "Your crouched movement speed is increased by 20%.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Implant Y-3",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Surgery purchased through dialogue with the Sink Auto-Doc in The Sink for 12,000 caps."
      },
      "kind": "implant",
      "dlc": "OWB",
      "effect": "Removes any radiation taken from drinking an irradiated water source.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Implant Y-7",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Surgery purchased through dialogue with the Sink Auto-Doc in The Sink for 20,000 caps."
      },
      "kind": "implant",
      "dlc": "OWB",
      "effect": "+5 health and +2 restored action points through the consumption of food.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Alertness",
      "ranks": 1,
      "level": 12,
      "req": {
        "special": {},
        "skills": {},
        "other": "Perception 6 to 9"
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "+2 Perception when crouched and still.",
      "pick": false,
      "note": "Upper bound: Perception must be 6 to 9 when you take it. The plan's Perception 8 qualifies."
    },
    {
      "name": "Walker Instinct",
      "ranks": 1,
      "level": 18,
      "req": {
        "special": {},
        "skills": {
          "Survival": 50
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "+1 Perception and Agility when outside.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Irradiated Beauty",
      "ranks": 1,
      "level": 22,
      "req": {
        "special": {
          "E": 8
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "Sleep removes all Rads (Hardcore: only -100 Rads).",
      "pick": false,
      "note": "Endurance 8: the plan's final Endurance is exactly 8."
    },
    {
      "name": "Voracious Reader",
      "ranks": 1,
      "level": 22,
      "req": {
        "special": {
          "I": 7
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "Damaged books become blank magazines; can copy existing magazines into blank magazines.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Lessons Learned",
      "ranks": 1,
      "level": 26,
      "req": {
        "special": {
          "I": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "+1% XP gain per player level.",
      "pick": true,
      "note": "+1% XP per level; helps reach level 50 before the hub save."
    },
    {
      "name": "Tunnel Runner",
      "ranks": 1,
      "level": 26,
      "req": {
        "special": {
          "A": 8
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "+25% sneaking speed when wearing light or no armor.",
      "pick": false,
      "note": "Agility 8 is the highest Agility requirement in the game; the plan reaches exactly 8."
    },
    {
      "name": "Roughin' It",
      "ranks": 1,
      "level": 28,
      "req": {
        "special": {},
        "skills": {
          "Survival": 100
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "Sleeping outside gives Well Rested benefit.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Burden to Bear",
      "ranks": 1,
      "level": 30,
      "req": {
        "special": {
          "S": 6,
          "E": 6
        },
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "+50 carry weight.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Broad Daylight",
      "ranks": 1,
      "level": 36,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "No Sneak penalty for using Pip-Boy light.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Certified Tech",
      "ranks": 1,
      "level": 40,
      "req": {
        "special": {},
        "skills": {},
        "other": ""
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "+25% critical hit chance against robots, 85% chance of finding an extra crafting component on destroyed robots.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Ain't Like That Now",
      "ranks": 1,
      "level": 50,
      "req": {
        "special": {},
        "skills": {},
        "other": "Karma -250 or lower"
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "Karma reset to 0, +25% AP regeneration rate, +20% attack speed, immunity to critical hits.",
      "pick": false,
      "note": "Level 50 karma perk; only one of the three is open, set by your karma when you level."
    },
    {
      "name": "Just Lucky I'm Alive",
      "ranks": 1,
      "level": 50,
      "req": {
        "special": {},
        "skills": {},
        "other": "Karma above -250 and below 250"
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "+4 Luck for 3 minutes upon finishing a battle with less than 25% health; immunity to critical hits, +50% critical damage.",
      "pick": false,
      "note": "Level 50 karma perk; only one of the three is open, set by your karma when you level."
    },
    {
      "name": "Thought You Died",
      "ranks": 1,
      "level": 50,
      "req": {
        "special": {},
        "skills": {},
        "other": "Karma at least 250"
      },
      "kind": "level",
      "dlc": "LR",
      "effect": "+10 Health per 100 Karma; Karma reset to 0, +10% damage, immunity to critical hits.",
      "pick": true,
      "note": "Level 50 karma perk. The plan assumes good karma; take whichever of the three your karma opens."
    },
    {
      "name": "The Bear-Slayer",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Launch nuclear missiles at NCR."
      },
      "kind": "dlc",
      "dlc": "LR",
      "effect": "+1 SPECIAL point, Caesar's Legion Fame, NCR Infamy",
      "pick": false,
      "note": "+1 SPECIAL, but launching at the NCR breaks the plan's NCR-side achievements. Same +1 as Divide Survivor, so no build loss."
    },
    {
      "name": "Dead Man's Burden",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Launch nuclear missiles at both Caesar's Legion and NCR."
      },
      "kind": "dlc",
      "dlc": "LR",
      "effect": "+1 SPECIAL point, Boomers and Powder Gangers Fame, Caesar's Legion and NCR Infamy",
      "pick": false,
      "note": "+1 SPECIAL, but it needs launches at both the NCR and the Legion. The plan does not use it."
    },
    {
      "name": "Divide Survivor",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Stop the missile launch."
      },
      "kind": "dlc",
      "dlc": "LR",
      "effect": "+1 SPECIAL point, Brotherhood of Steel and Followers of the Apocalypse Fame",
      "pick": false,
      "note": "+1 to any SPECIAL. Comes from stopping the launch; it is the only Lonesome Road SPECIAL perk the achievement plan allows (nuking the NCR locks You'll Know It When It Happens)."
    },
    {
      "name": "Lonesome Road",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Leave ED-E behind in Ulysses' Temple."
      },
      "kind": "dlc",
      "dlc": "LR",
      "effect": "+10% damage and +10% V.A.T.S. hit chance when you have no companions.",
      "pick": false,
      "note": ""
    },
    {
      "name": "Marked",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Kill three named Marked Men."
      },
      "kind": "challenge",
      "dlc": "LR",
      "effect": "+10% damage and +10% DT against Marked Men",
      "pick": false,
      "note": ""
    },
    {
      "name": "Scourge of the East",
      "ranks": 1,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Launch nuclear missiles at Caesar's Legion."
      },
      "kind": "dlc",
      "dlc": "LR",
      "effect": "+1 SPECIAL point, NCR Fame, Caesar's Legion Infamy",
      "pick": false,
      "note": "+1 SPECIAL. The plan stops the launch instead (Divide Survivor gives the same +1)."
    },
    {
      "name": "Camarader-E",
      "ranks": 5,
      "level": 0,
      "req": {
        "special": {},
        "skills": {},
        "other": "Companion: ED-E"
      },
      "kind": "companion",
      "dlc": "LR",
      "effect": "ED-E repairs 25% weapon condition once per day; ED-E produces energy or microfusion cells once per day; +2 DT; +5 beam weapon damage; +5% V.A.T.S. hit chance",
      "pick": false,
      "note": ""
    },
    {
      "name": "Mad Bomber",
      "ranks": 1,
      "level": 6,
      "req": {
        "special": {},
        "skills": {
          "Repair": 45,
          "Explosives": 45
        },
        "other": ""
      },
      "kind": "level",
      "dlc": "GRA",
      "effect": "Enables you to create special explosive recipes at any workbench.",
      "pick": false,
      "note": ""
    }
  ],
  "levelPlan": [
    {
      "level": 2,
      "perk": "Black Widow / Lady Killer",
      "why": "No requirement. Opens perk dialogue options from the start, and perk checks count toward the 50 dialogue checks (Speech counter). +10% damage against the opposite sex."
    },
    {
      "level": 4,
      "perk": "Educated",
      "why": "Earliest level allowed (Int 4). Pays +2 skill points on each of the next 46 level-ups: 92 points."
    },
    {
      "level": 6,
      "perk": "Comprehension",
      "why": "Int 4. Read the books you saved after taking it: +4 each instead of +3. Magazines give +20 instead of +10 for skill checks."
    },
    {
      "level": 8,
      "perk": "Strong Back",
      "why": "Str 5, End 5 (you have 5 and 7). +50 carry weight for Hardcore, where ammo and water weigh something; passes the Honest Hearts carry check."
    },
    {
      "level": 10,
      "perk": "Fortune Finder",
      "why": "Luck 5 (you have 7). More caps in stockpiles toward the 28,000 caps of implants."
    },
    {
      "level": 12,
      "perk": "Life Giver",
      "why": "End 6 (you have 7). +30 hit points for Hardcore."
    },
    {
      "level": 14,
      "perk": "Toughness",
      "why": "End 5. +3 DT for Hardcore, where stimpaks heal over time."
    },
    {
      "level": 16,
      "perk": "Better Criticals",
      "why": "Per 6, Luck 6: the Perception implant (bought around level 12) makes Perception 6. +50% critical damage speeds up every damage counter."
    },
    {
      "level": 18,
      "perk": "Computer Whiz",
      "why": "Int 7, Science 70. One more attempt at a locked-down terminal: helps the 25 terminals counter and the Ashton silo Hard terminal."
    },
    {
      "level": 20,
      "perk": "Explorer",
      "why": "No requirement. Marks every location on the map, so the 50 map markers and 125 locations achievements need no searching. You still have to visit each one."
    },
    {
      "level": 22,
      "perk": "Terrifying Presence",
      "why": "Speech 70 (tagged Speech gets there in the low teens). Adds intimidation options; perk checks count toward the 50 dialogue checks."
    },
    {
      "level": 24,
      "perk": "Demolition Expert",
      "why": "Explosives 50. +20% explosives damage for the 10,000 explosives damage counter."
    },
    {
      "level": 26,
      "perk": "Lessons Learned",
      "why": "Lonesome Road perk, Int 6. +26% XP or more from here: helps reach level 50 before the hub save."
    },
    {
      "level": 28,
      "perk": "Action Boy/Action Girl",
      "why": "Agility 6: creation 4, Small Frame and the Agility implant. +15 AP for V.A.T.S."
    },
    {
      "level": 30,
      "perk": "Grim Reaper's Sprint",
      "why": "No requirement. AP back on V.A.T.S. kills for the damage counters."
    },
    {
      "level": 32,
      "perk": "Finesse",
      "why": "No requirement. +5% critical chance."
    },
    {
      "level": 34,
      "perk": "Long Haul",
      "why": "End 6, Barter 70. Fast travel while over-encumbered, so Hardcore loot runs never stall."
    },
    {
      "level": 36,
      "perk": "Pack Rat",
      "why": "Int 5, Barter 70. Items of 2 lb or less weigh half: Hardcore food, water, chems and ammo."
    },
    {
      "level": 38,
      "perk": "Bloody Mess",
      "why": "No requirement. +5% damage with every weapon type, for every damage counter."
    },
    {
      "level": 40,
      "perk": "Center of Mass",
      "why": "Guns 70. +15% V.A.T.S. damage to the torso with guns."
    },
    {
      "level": 42,
      "perk": "Toughness",
      "why": "Second rank: +3 DT more."
    },
    {
      "level": 44,
      "perk": "Nerves of Steel",
      "why": "Agility 7: the Lonesome Road point goes into Agility at level 30. 20% faster AP regeneration."
    },
    {
      "level": 46,
      "perk": "Slayer",
      "why": "Agility 7, Unarmed 90. Melee and unarmed attacks 30% faster, for the melee and unarmed damage counters."
    },
    {
      "level": 48,
      "perk": "Cowboy",
      "why": "Guns 45, Melee 45. +25% damage with dynamite, hatchets, knives, revolvers and lever-action guns."
    },
    {
      "level": 50,
      "perk": "Thought You Died (or the karma perk you qualify for)",
      "why": "Lonesome Road level 50 perk. Karma 250+ opens Thought You Died, -250 to 250 Just Lucky I'm Alive, below -250 Ain't Like That Now."
    }
  ],
  // The previous recommended plan, kept as the planner's "Max SPECIAL" preset.
  "maxPlan": {
    "name": "Max SPECIAL (10 Intense Training)",
    "note": "The previous recommended plan: all 10 Intense Training ranks by level 34 for the most permanent SPECIAL vanilla allows (S9 P8 E8 C7 I10 A8 L9).",
    "special": {
      "S": 5,
      "P": 5,
      "E": 7,
      "C": 4,
      "I": 9,
      "A": 4,
      "L": 6
    },
    "divide": {
      "level": 30,
      "stat": "S"
    },
    "levelPlan": [
      {
        "level": 2,
        "perk": "Intense Training (Luck 6 to 7)",
        "why": "Luck first for the casino bans, Fortune Finder and Better Criticals."
      },
      {
        "level": 4,
        "perk": "Educated",
        "why": "Earliest level allowed (Int 4). Pays +2 skill points on each of the next 46 level-ups: 92 points."
      },
      {
        "level": 6,
        "perk": "Comprehension",
        "why": "Int 4. Read the books you saved after taking it: +4 each instead of +3."
      },
      {
        "level": 8,
        "perk": "Intense Training (Luck 7 to 8)",
        "why": "Luck 8 before the Strip casinos; the Luck implant makes it 9."
      },
      {
        "level": 10,
        "perk": "Fortune Finder",
        "why": "Luck 5 (you have 8). More caps for 28,000 caps of implants and the Red Glare mods."
      },
      {
        "level": 12,
        "perk": "Intense Training (Perception 5 to 6)",
        "why": "Opens Better Criticals at 16."
      },
      {
        "level": 14,
        "perk": "Strong Back",
        "why": "Str 5, End 5 (you have 5 and 7). +50 carry weight for Hardcore; passes the Honest Hearts carry check."
      },
      {
        "level": 16,
        "perk": "Better Criticals",
        "why": "Per 6, Luck 6 (you have 6 and 8 base, more with implants)."
      },
      {
        "level": 18,
        "perk": "Computer Whiz",
        "why": "Int 7, Science 70. Science starts at 38 (tagged); put about 32 of your roughly 270 points by level 18 into it, or read the Science books. Extra attempt at the Ashton silo Hard terminal."
      },
      {
        "level": 20,
        "perk": "Intense Training (Perception 6 to 7)",
        "why": "Perception 7 base: Infiltrator and Hobbler need 7."
      },
      {
        "level": 22,
        "perk": "Intense Training (Agility 5 to 6)",
        "why": ""
      },
      {
        "level": 24,
        "perk": "Intense Training (Agility 6 to 7)",
        "why": "Agility 7 base, 8 with the implant: meets Tunnel Runner (8), Slayer and Nerves of Steel (7)."
      },
      {
        "level": 26,
        "perk": "Lessons Learned",
        "why": "Lonesome Road perk, Int 6. +26% XP or more from here: helps reach level 50 before the hub save."
      },
      {
        "level": 28,
        "perk": "Intense Training (Charisma 4 to 5)",
        "why": ""
      },
      {
        "level": 30,
        "perk": "Intense Training (Charisma 5 to 6)",
        "why": "Charisma 6 base, 7 with the implant: meets every Charisma perk (6) and check (7)."
      },
      {
        "level": 32,
        "perk": "Intense Training (Strength 5 to 6)",
        "why": ""
      },
      {
        "level": 34,
        "perk": "Intense Training (Strength 6 to 7)",
        "why": "Last rank. Strength 7 base meets Unstoppable Force and Heavyweight; implant and Divide Survivor take it to 9. All 10 ranks done."
      },
      {
        "level": 36,
        "perk": "Life Giver",
        "why": "End 6. +30 hit points for Hardcore."
      },
      {
        "level": 38,
        "perk": "Grim Reaper's Sprint",
        "why": "No requirement. AP back on V.A.T.S. kills for the damage counters."
      },
      {
        "level": 40,
        "perk": "Action Boy/Action Girl",
        "why": "Agility 6."
      },
      {
        "level": 42,
        "perk": "Finesse",
        "why": "No requirement. +5% critical chance."
      },
      {
        "level": 44,
        "perk": "Nerves of Steel",
        "why": "Agility 7."
      },
      {
        "level": 46,
        "perk": "Toughness",
        "why": "End 5. +3 DT for Hardcore."
      },
      {
        "level": 48,
        "perk": "Infiltrator",
        "why": "Per 7, Lockpick 70."
      },
      {
        "level": 50,
        "perk": "Thought You Died (or the karma perk you qualify for)",
        "why": "Lonesome Road level 50 perk. Karma 250+ opens Thought You Died, -250 to 250 Just Lucky I'm Alive, below -250 Ain't Like That Now."
      }
    ]
  },
  // A Skilled build with no Comprehension or Educated; its perks follow the r/fnv perk tier list
  // ("Fallout NV perk tier list (complete and revised)", r/fnv post nskrdq, 2021) where no achievement needs another pick.
  "skilledPlan": {
    "name": "Skilled, Charisma 1 (tier-list perks)",
    "note": "Creation S6 P6 E8 C1 I6 A6 L7 with Skilled and Wild Wasteland. The seven SPECIAL implants plus Sub-Dermal Armor fill the eight slots base Endurance 8 allows, and the Lonesome Road point goes into Agility for Tunnel Runner. It ends at S7 P7 E9 C2 I7 A8 L8 (9 with Lucky Shades) and misses only Animal Friend and Ferocious Loyalty. Chems and gear pass every dialogue check: Charisma 2 plus Party Time Mentats makes the Charisma 7 check. Every skill reaches 100 at level 50, so read every skill book and reach the cap.",
    "special": { "S": 6, "P": 6, "E": 8, "C": 1, "I": 6, "A": 6, "L": 7 },
    "traits": ["Skilled", "Wild Wasteland"],
    "implants": { "S": 12, "P": 12, "E": 12, "C": 12, "I": 12, "A": 12, "L": 8, "DT": 14 },
    "divide": { "level": 30, "stat": "A" },
    "levelPlan": [
      { "level": 2, "perk": "Black Widow / Lady Killer", "why": "No requirement. Perk dialogue options from the start; they count toward the 50 dialogue checks." },
      { "level": 4, "perk": "Rapid Reload", "why": "Agility 5, Guns 30 (tagged). Tier A: faster reloads for every gun." },
      { "level": 6, "perk": "Toughness", "why": "Endurance 5. +3 DT for Hardcore." },
      { "level": 8, "perk": "Strong Back", "why": "Strength 5, Endurance 5. +50 carry weight for Hardcore; passes the Honest Hearts carry check." },
      { "level": 10, "perk": "And Stay Back", "why": "Guns 70 (Dead Money). Tier S: shotgun hits knock enemies down." },
      { "level": 12, "perk": "Finesse", "why": "No requirement. Tier A: +5% critical chance." },
      { "level": 14, "perk": "Chemist", "why": "Medicine 60. Tier S: chems last twice as long, so Party Time Mentats holds the Charisma 7 check for 2 minutes." },
      { "level": 16, "perk": "Better Criticals", "why": "Perception 6, Luck 6. Tier A: +50% critical damage." },
      { "level": 18, "perk": "Grunt", "why": "Guns 45, Explosives 20 (Honest Hearts). Tier A: +25% damage with 9mm, service rifle, grenades and other army weapons." },
      { "level": 20, "perk": "Explorer", "why": "No requirement. Marks every location, for the 50 map markers and 125 locations achievements." },
      { "level": 22, "perk": "Terrifying Presence", "why": "Speech 70. Intimidation options; perk checks count toward the 50 dialogue checks." },
      { "level": 24, "perk": "Demolition Expert", "why": "Explosives 50. Tier A: +20% explosives damage for the explosives damage counter." },
      { "level": 26, "perk": "Lessons Learned", "why": "Intelligence 6 (Lonesome Road). More XP from here: Skilled costs 10%, and this build needs level 50 for its last skill points." },
      { "level": 28, "perk": "Them's Good Eatin'", "why": "Survival 55 (Old World Blues). Tier A: Thin Red Paste and Blood Sausage from kills." },
      { "level": 30, "perk": "Implant GRX", "why": "Endurance 8 (Old World Blues). Tier S: Turbo on demand." },
      { "level": 32, "perk": "Hand Loader", "why": "Repair 70. Tier A: hand-load ammo and get hulls and cases back." },
      { "level": 34, "perk": "Jury Rigging", "why": "Repair 90. Tier A: repair any item with any similar item." },
      { "level": 36, "perk": "Tunnel Runner", "why": "Agility 8: the Lonesome Road point at level 30. Tier B: faster while sneaking." },
      { "level": 38, "perk": "Burden to Bear", "why": "Strength 6, Endurance 6 (Lonesome Road). +50 carry weight for Hardcore." },
      { "level": 40, "perk": "Implant GRX", "why": "Second rank: more Turbo uses." },
      { "level": 42, "perk": "Toughness", "why": "Second rank: +3 DT more." },
      { "level": 44, "perk": "Laser Commander", "why": "Energy Weapons 90. Tier A: +15% damage and +10% critical chance with lasers." },
      { "level": 46, "perk": "Bloody Mess", "why": "No requirement. +5% damage with every weapon type, for every damage counter." },
      { "level": 48, "perk": "Cowboy", "why": "Guns 45, Melee 45. Tier A: +25% damage with dynamite, hatchets, knives, revolvers and lever-action guns." },
      { "level": 50, "perk": "Thought You Died (or the karma perk you qualify for)", "why": "Lonesome Road level 50 perk, tier S or A. Your karma picks which one." }
    ]
  },
  "checks": [
    {
      "stat": "Barter",
      "value": 100,
      "where": "Legate Lanius or General Oliver at the Battle of Hoover Dam",
      "ach": [
        "a38",
        "a40",
        "a41"
      ],
      "note": "Optional peaceful route in the endings; the ending achievements do not need it."
    },
    {
      "stat": "Barter",
      "value": 50,
      "where": "Recruit Cass at the Mojave Outpost (Speech 50 also works)",
      "ach": [
        "a05"
      ],
      "note": "Cass is the only companion with a skill check (guide)."
    },
    {
      "stat": "Energy Weapons",
      "value": 75,
      "where": "Old World Blues: persuade the Courier's brain",
      "ach": [
        "a63"
      ],
      "note": "Optional dialogue route."
    },
    {
      "stat": "Explosives",
      "value": 75,
      "where": "Dead Money: threaten Father Elijah (Heist of the Centuries)",
      "ach": [],
      "note": ""
    },
    {
      "stat": "Explosives",
      "value": 50,
      "where": "Defuse the vertibird bomb in You'll Know It When It Happens",
      "ach": [
        "a46"
      ],
      "note": "The guide lists Speech 50 or a Stealth Boy past the guard as other ways."
    },
    {
      "stat": "Guns",
      "value": 75,
      "where": "Old World Blues: K9000 and ammo from the Think Tank; Mobius bullet talk",
      "ach": [],
      "note": ""
    },
    {
      "stat": "Lockpick",
      "value": 100,
      "where": "Very Hard locks (REPCONN headquarters Nikola Tesla and You, among others)",
      "ach": [
        "a15"
      ],
      "note": "No Lockpick dialogue check above 75 on the wiki."
    },
    {
      "stat": "Lockpick",
      "value": 50,
      "where": "Vault 21: Sarah's room door for the snow globe (or her key, or her tour)",
      "ach": [
        "a10"
      ],
      "note": ""
    },
    {
      "stat": "Medicine",
      "value": 85,
      "where": "Old World Blues: Dr. Klein about healing the Courier",
      "ach": [],
      "note": "75 heals Caesar in Et Tumor, Brute? (Legion branch)."
    },
    {
      "stat": "Melee Weapons",
      "value": 75,
      "where": "Old World Blues: persuade the Courier's brain",
      "ach": [
        "a63"
      ],
      "note": "Optional dialogue route."
    },
    {
      "stat": "Repair",
      "value": 100,
      "where": "Dead Money vault hologram emitters; Ulysses' Temple eyebots (or Science 100)",
      "ach": [],
      "note": ""
    },
    {
      "stat": "Science",
      "value": 100,
      "where": "All or Nothing (General Oliver), Mixed Signals (Dead Money), Klein's surrender (Old World Blues), Ulysses' Temple eyebots",
      "ach": [
        "a38"
      ],
      "note": "Never use the Science 100 self-destruct option at the Hidden Valley bunker."
    },
    {
      "stat": "Science",
      "value": 75,
      "where": "Ashton missile silo Hard terminal with an ED-E upgrade board",
      "ach": [
        "a66"
      ],
      "note": "Computer Whiz at 18 gives an extra attempt. Magazines (+20 with Comprehension) also work."
    },
    {
      "stat": "Sneak",
      "value": 75,
      "where": "Dead Money: taunt Father Elijah (Heist of the Centuries)",
      "ach": [],
      "note": ""
    },
    {
      "stat": "Sneak",
      "value": 0,
      "where": "Pickpocket 50 times (Vault 21 in the guide); no fixed check, higher Sneak raises the odds",
      "ach": [
        "a20"
      ],
      "note": ""
    },
    {
      "stat": "Speech",
      "value": 100,
      "where": "Lanius or Oliver at Hoover Dam (Veni, Vidi, Vici and the other endings); Ulysses in Lonesome Road (90 with high reputation)",
      "ach": [
        "a39",
        "a68"
      ],
      "note": "Optional routes."
    },
    {
      "stat": "Speech",
      "value": 50,
      "where": "Recruit Cass (or Barter 50)",
      "ach": [
        "a05"
      ],
      "note": "Outstanding Orator counts 50 passed Speech checks."
    },
    {
      "stat": "Survival",
      "value": 90,
      "where": "Crafting every campfire recipe; dialogue checks top out at 75",
      "ach": [],
      "note": "Survival 50 raises the Honest Hearts carry limit to 100 lb."
    },
    {
      "stat": "Unarmed",
      "value": 75,
      "where": "Old World Blues: persuade the Courier's brain",
      "ach": [
        "a63"
      ],
      "note": "Optional dialogue route."
    },
    {
      "stat": "S",
      "value": 9,
      "where": "Bye Bye Love: make the Omerta thugs back off",
      "ach": [],
      "note": "Base 9 comes only after Lonesome Road. Earlier, Buffout (+2) covers it."
    },
    {
      "stat": "P",
      "value": 8,
      "where": "Sarah Weintraub (Vault 21); Dr. Dala in Coming Out of Her Shell (Old World Blues); Christine (Dead Money)",
      "ach": [],
      "note": "Base 8 comes after level 20 and the implant. Earlier, Mentats (+2 Perception) cover it."
    },
    {
      "stat": "E",
      "value": 8,
      "where": "No dialogue check listed on the wiki; Implant GRX and Irradiated Beauty need 8",
      "ach": [],
      "note": ""
    },
    {
      "stat": "C",
      "value": 7,
      "where": "Keller in Dealing with Contreras; the Mini Boomers",
      "ach": [],
      "note": "Party Time Mentats (+5) cover it before level 30."
    },
    {
      "stat": "I",
      "value": 9,
      "where": "Old World Blues: settle Doctor 0's name to win his vote",
      "ach": [
        "a64"
      ],
      "note": "Optional peaceful route; you start at 9."
    },
    {
      "stat": "A",
      "value": 8,
      "where": "No dialogue check listed on the wiki; Tunnel Runner needs 8",
      "ach": [],
      "note": ""
    },
    {
      "stat": "L",
      "value": 7,
      "where": "REPCONN headquarters dialogue (the game's highest Luck check)",
      "ach": [],
      "note": "Read from the game files (INFO conditions). Caesar's tumor in Et Tumor, Brute? checks Medicine (40/50/75) and Speech (55/60/65), not Luck."
    }
  ],
  "mods": [
    {
      "name": "VNV base section (Utilities and Bug Fixes): xNVSE, JIP LN, JohnnyGuitar, ShowOff, NVTF, 4GB patcher, Ultimate Edition ESM Fixes, YUP, Unofficial Patch NVSE Plus, lStewieAl's Tweaks",
      "url": "https://vivanewvegas.moddinglinked.com/utilities.html",
      "inVNV": true,
      "kind": "stability",
      "optional": false,
      "effect": "Script extender, engine and stability fixes, and bug fixes for the base game and DLC. No rebalance.",
      "achievements": "The guide reports that mods do not disable Steam achievements (Steam forum answer, Cynic 0055 guide); only the console disables them until you relaunch.",
      "note": "VNV's own pages do not mention achievements. Bug fixes can change edge cases the wiki notes; for example the wiki says JSawyer patches the Emily Ortal Perception check bug, and YUP may change other quirks (not checked one by one)."
    },
    {
      "name": "Agua Fria - JSawyer Redone",
      "url": "https://www.nexusmods.com/newvegas/mods/94767",
      "inVNV": true,
      "kind": "gameplay",
      "optional": true,
      "effect": "VNV lists: lower starting health and carry weight, slower leveling, a lower level cap, rebalanced Hardcore.",
      "achievements": "No source found on achievements. A lower level cap would break this plan's level-50 math, and its effect on The Boss (level 30) was not checked.",
      "note": "Skip it for this run. It sits in VNV Extended (Gameplay), which VNV calls fully modular and not required. The exact cap was not verified (Nexus page blocked)."
    },
    {
      "name": "Essential DLC Enhancements Merged",
      "url": "https://www.nexusmods.com/newvegas/mods/73803",
      "inVNV": true,
      "kind": "gameplay",
      "optional": true,
      "effect": "VNV: a merge of many gameplay improvements for the DLCs.",
      "achievements": "No source found. Read from its Nexus page (December 2026): nothing it changes touches an achievement condition.",
      "note": "Take it. Its Ghost People fix lowers their level, so Dead Money gives less XP; this build needs level 50, so make it up elsewhere. Turn on Post-Completion Rewards in its INI: after Dead Money, a code in the Abandoned BoS bunker sells any Sierra Madre skill book you missed. Travel Time Fixes makes the Sierra Madre trip take weeks of game time, so eat, drink and sleep before you leave in Hardcore."
    },
    {
      "name": "Goodies",
      "url": "https://www.nexusmods.com/newvegas/mods/91028",
      "inVNV": true,
      "kind": "gameplay",
      "optional": true,
      "effect": "VNV Extended (Content): restored content and gray-area fixes. Delays DLC pop-ups and items until you meet the level or visit the place (configurable, VNV FAQ).",
      "achievements": "No source found.",
      "note": "Skip it. Its author hid it on Nexus in August 2026 as obsolete and points to Trooper's Uncut Merge instead; VNV's Content page still links the hidden files."
    },
    {
      "name": "Better Caravan",
      "url": "https://www.nexusmods.com/newvegas/mods/81002",
      "inVNV": true,
      "kind": "gameplay",
      "optional": true,
      "effect": "Makes the Caravan minigame easier to use; optionally makes the AI a little smarter.",
      "achievements": "No source found.",
      "note": "Leave the smarter-AI option off if you want the 30 Caravan wins to stay easy."
    },
    {
      "name": "JAM, Enhanced Movement, B42 Recoil, Manual Reload and Ammo Memory, Cookable Grenades, Bad Touch NVSE",
      "url": "https://vivanewvegas.moddinglinked.com/gameplay.html",
      "inVNV": true,
      "kind": "gameplay",
      "optional": true,
      "effect": "Loot menu, hit markers, sprint, recoil, manual reload, grenade cooking, fire and shock hazards that hurt.",
      "achievements": "No source found.",
      "note": "None changes SPECIAL, skills, perks or level cap as VNV describes them."
    },
    {
      "name": "Trooper's Uncut Merge",
      "url": "https://www.nexusmods.com/newvegas/mods/95700",
      "inVNV": false,
      "kind": "gameplay",
      "optional": true,
      "effect": "70+ cut-content mods merged, the successor to Goodies.",
      "achievements": "Not checked. It changes quests that achievements depend on: a restored Pacer route in G.I. Blues (New Vegas Uncut 7), Brotherhood truces with House and the Legion, Camp Golf and Chief Hanlon content in Return to Sender, and The House Always Wins II.",
      "note": "Skip it for this run; try it on a later playthrough. It also restores the Child at Heart perk, which the planner does not list."
    },
    {
      "name": "Challenges Tracker and Rewards Hints - ESPless",
      "url": "https://www.nexusmods.com/newvegas/mods/80452",
      "inVNV": false,
      "kind": "ui",
      "optional": true,
      "effect": "Click a challenge in the Pip-Boy to track it; a HUD element shows the progress of every tracked challenge, and each challenge says whether it rewards an achievement, a perk or XP.",
      "achievements": "Display only: no plugin, so it changes no challenge or count. Useful for the counter achievements (damage per weapon type, locks, terminals, dialogue checks).",
      "note": "Needs xNVSE, JIP LN, JohnnyGuitar, ShowOff, UIO and Improved Console, all in the VNV base. Untrack every challenge and save before you uninstall it. Avoid Challenge Fixes and Tweaks (mod 62165): it changes challenge counts."
    },
    {
      "name": "Faster Sleep-Wait and Auto-Save Manager",
      "url": "https://vivanewvegas.moddinglinked.com/gameplay.html",
      "inVNV": true,
      "kind": "ui",
      "optional": true,
      "effect": "Shorter wait animation; timed autosaves and save slots.",
      "achievements": "No source found.",
      "note": "Useful for Hardcore: keep the hub save in its own slot."
    },
    {
      "name": "A \"perk every level\" mod (several exist on Nexus)",
      "url": "https://www.nexusmods.com/newvegas/search/?gsearch=perk%20every%20level",
      "inVNV": false,
      "kind": "gameplay",
      "optional": true,
      "effect": "Doubles perk picks, so Intense Training no longer crowds out other perks.",
      "achievements": "Not checked for any specific mod.",
      "note": "Optional only. Not needed: the vanilla plan meets every requirement. Pick one yourself; specific mods were not verified."
    },
    {
      "name": "A SPECIAL uncapper or unlimited Intense Training mod (several exist on Nexus)",
      "url": "https://www.nexusmods.com/newvegas/search/?gsearch=intense%20training",
      "inVNV": false,
      "kind": "gameplay",
      "optional": true,
      "effect": "The only way to reach 10 in all seven stats (vanilla tops out at 59 of 70 points).",
      "achievements": "Not checked for any specific mod.",
      "note": "Optional only. Search results suggest such mods exist; none was verified."
    }
  ]
};
