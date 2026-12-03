// Guide data for the Dwarves: Glory, Death and Loot tracker.
// Sources:
//   Developer news and patch notes on Steam (Hamma Studios), read through Patch v2.1.2 (2026-08-12):
//     https://store.steampowered.com/news/app/2205850
//     Full release v2.0.0 (2026-01-22) added the Forge Demon raid and the last 2 achievements.
//     Update v1.20.0 "Achievement Hunters" (2025-06-20) added 25 achievements and lowered old targets.
//     Update v2.1 / Season 5 (2026-08-06) is the latest content update. Season 6 is planned for early 2027.
//   Steam guide "Dostizheniya (100%) Gayd" (Russian, 2026-02):
//     https://steamcommunity.com/sharedfiles/filedetails/?id=3660459550
//   Steam guide "[Season 5] How to get 'Roguelite? More like roguelike!' achievement" (2026-09):
//     https://steamcommunity.com/sharedfiles/filedetails/?id=3805123026
//   Steam guide "Tips and Common Stumbling Blocks" (2025-03):
//     https://steamcommunity.com/sharedfiles/filedetails/?id=3449234832
//   Steam discussions with developer answers (app 2205850):
//     I hate shopping 759554831917523313, Achievements impossible nowadays? 608668448981179813,
//     jackpot achievement bugged 608668448981160805, Pacifist 595152662749526924,
//     Treasure Hunter 596287971492367243, One-Trick Pony 595152363985076418,
//     Changing Support Runes 508449490226645417, Runes question 690873479687431877,
//     We are warriors, not traders 690873299732877320, Forge Demon 764058696424703115,
//     The Arkenstone? 806845127026901251, No rune circle dragon kill 564800680985943593,
//     Roguelike Errungenschaft 800090666243778677
//     (URL form: https://steamcommunity.com/app/2205850/discussions/0/<id>/)
//   Dwarves Companion App (fan site, data read from the game files): shop costs, raid order, card chances.
//     https://companion-app.derkney.workers.dev/
// The game left Early Access with v2.0.0 on 2026-01-22. Patch v2.1.2 was the newest build found.
// Keys are lower-case Steam API names.
//
// Stacking plan (also the checklist on the "Roguelite? More like roguelike!" card):
//   Clan 1 learns the game and takes the counters, Victorious, shop tiers, the raid chain and the oddities.
//   Clan 2 never upgrades the shop and takes nothing from it until battle 100 (I hate shopping), then
//   kills the Flame Wyvern with the shop still at tier 1 (We are warriors, not traders).
//   Clan 3 keeps 5 dwarves to battle 100 (Elite Dwarves).
//   Clan 4 starts on an empty save slot with the Rune Circle reset to 0 and kills a Dragon
//   (Roguelite + Basic Dragon Slayers). Nothing is lost by spending gems first: the reset is free.
window.GUIDE = {
  appid: "2205850",
  title: "Dwarves: Glory, Death and Loot",
  titleAccent: "Loot",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from the developer's Steam patch notes and forum answers, the Steam guides \"Dostizheniya (100%)\", \"[Season 5] Roguelite? More like roguelike!\" and \"Tips and Common Stumbling Blocks\", and the Dwarves Companion App.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#b5480c", accent2: "#2d5f8a" },
    dark: { accent: "#ff8f4d", accent2: "#8cc4f2" },
  },
  flags: {
    challenge: { label: "Challenge clan", tone: "accent" },
    clan: { label: "Within one clan", tone: "accent2" },
    grind: { label: "Lifetime total", tone: "accent2" },
  },
  highlight: { flag: "challenge", label: "Challenges left", note: "Each needs its own clan rules" },
  missables: "Nothing is missable. Every challenge restarts with a new clan, and the Rune Circle resets for free on an empty save slot.",
  categories: [
    ["challenges", "Challenge clans"],
    ["raids", "Raid bosses"],
    ["clan", "Clan milestones"],
    ["odd", "Tavern, cards and runes"],
    ["title", "Title screen"],
    ["forge", "Forge"],
    ["training", "Dwarf levels"],
    ["lifetime", "Lifetime counters"],
  ],
  achievements: {
    // ---------- Challenge clans ----------
    ach_roguelike: { cat: "challenges", flag: "challenge", wide: true, missable: false,
      tip: ["Kill the Flame Wyvern, the first Dragon raid, in a clan with 0 points in its Rune Circle. Each clan (save slot) has its own Rune Circle.",
            "Setup: pick an empty save slot, open the Rune Circle from the Clan Banner screen, and reset it before you found the clan. Per a forum answer, the reset refunds spent gems as Rune Points, so earlier spending costs nothing. Never add a point during this clan: Rune Circle changes cannot be undone mid-run, and Support Runes are locked for an active clan (developer).",
            "With 0 points no advanced class is unlocked, so Basic Dragon Slayers comes in the same kill (Russian 100% guide and a forum player agree).",
            "Route: raids open after battle 50. Beat 3 Trolls and 3 Spiders before the first Dragon unlocks. The Spiders are the wall; players report hundreds of battles of stat farming.",
            "Season 5 route from the dedicated guide (Eternal on, Easy; Eternal unlocks after your first Troll kill): 3 healers, 1 support, 1 tank, 5 mages. Stack Blueberries (+1 INT per battle) on everyone, farm INT on blue Glacier stages, then use Potions of Growth from the Spiders. That guide also takes a tank Champion; skip it if you want Basic Dragon Slayers from the same kill. Other players add Kakapo Eggs (+1 STA), Holy Crystals and a Staff of Water healer. The developer says achievements work on any difficulty and with Eternal on unless the text says otherwise.",
            "The checklist is the whole-game plan. No challenge locks out another, so the order is about comfort, not deadlines."],
      steps: [
        "Any time: title-screen achievements (Pacifist, Treasure Hunter).",
        "Clan 1, Eternal off, Easy: learn the game, spend gems in the Rune Circle, and push for battle 300 (Victorious I-V, shop tier 20, Champion at victory 100, Growth, Nursing Home).",
        "Clan 1: try Jackpot between battles 16 and 100, while rerolls are cheap.",
        "Clan 1: at the first Troll raid (battle 51+), put the whole squad in one basic class for One-Trick Pony.",
        "Clan 1: clear Trolls, Spiders, Dragons, then the Forge Demon. Upgrade the Arkenstone to mythic, and keep its bearer alive until the achievement pops. Your first Troll kill also unlocks Eternal mode for later clans.",
        "Clan 2, Eternal off: never upgrade the shop. Take nothing from the shop, free Artifacts included, until battle 100 (I hate shopping). You can then shop at tier 1 and try the Flame Wyvern here, but every documented no-upgrade Dragon kill used Eternal on.",
        "Clan 2b, if the Eternal-off Dragon is too slow: a new Eternal-on clan with a full Rune Circle and the shop kept at tier 1 (thorns Paladins worked). Kill the Flame Wyvern (We are warriors, not traders).",
        "Clan 3, Eternal off: never own more than 5 dwarves until battle 100 (Elite Dwarves). A full Rune Circle is allowed.",
        "Clan 4, last: empty save slot (there are 6; retire a clan if all are full), Rune Circle reset to 0, no advanced classes. Skip the Champion pick at victory 100, or keep the Champion out of the Dragon fight: no source says whether it counts as advanced. Kill the Flame Wyvern (Roguelite + Basic Dragon Slayers).",
      ] },
    ach_basic_dragon_slayers: { cat: "challenges", flag: "challenge", missable: false,
      tip: ["Kill a Dragon (the Flame Wyvern is the first) with no advanced class on the battlefield. Advanced classes unlock in the Rune Circle, so the 0-point Roguelite clan earns this in the same kill.",
            "In a normal clan, the rule only covers the dwarves you field in that fight. The sources do not say whether a Champion dwarf counts as advanced; leave it out to be safe."] },
    ach_warriors_not_traders: { cat: "challenges", flag: "challenge", missable: false,
      tip: ["Kill a Dragon in a clan whose shop stays at tier 1. Shop tier belongs to the clan, so a new clan resets it.",
            "Buying from the tier-1 shop is allowed; only the upgrade voids it. You can combine it with I hate shopping, but that clan must run with Eternal off, and every documented kill for this one used Eternal on. A separate Eternal-on clan is the safer route.",
            "A full Rune Circle is allowed. Two players report a block and thorns build (Paladins, Thornmail, Archangel Figurines, block runes plus Vengeance and Crown of Thorns) as the easy route. Players call it very grindy."] },
    ach_no_shopping: { cat: "challenges", flag: "challenge", missable: false,
      tip: ["Reach battle 100 with Eternal off without taking anything from the normal shop. The free Artifact choices count as shop items (developer). Recruits and advanced weapons from the advanced shop are fine (developer).",
            "Traps: an Eternal-on clan does not count. One iOS player reports that upgrading the shop also voided it, and a Russian guide says upgrades are fine. Keep the shop at tier 1 to be safe. Gear up from battle loot and from the gear recruits wear.",
            "It pairs with We are warriors, not traders in one clan, but that Dragon kill is hard with Eternal off. See the plan on Roguelite."] },
    ach_elite_dwarves: { cat: "challenges", flag: "challenge", missable: false,
      tip: ["Reach battle 100 with Eternal off and never more than 5 dwarves in the clan. Only 0.7% of players have it, and no source gives a tested build.",
            "Traps: the sources do not say whether Tavern reserves or the Champion offered at victory 100 count toward the 5. Keep the total, reserves included, at 5 or fewer, and do not take extra dwarves from battle cards or shops.",
            "Easy (Loot) mode revives dwarves after each battle (patch notes), which suits a small squad. A full Rune Circle and veteran recruits help."] },
    ach_one_trick_pony: { cat: "challenges", flag: "challenge", missable: false,
      tip: ["Win a Troll raid with every dwarf in the same basic class. The Cave Troll is the first raid, after battle 50.",
            "The weapon sets the class: before the fight, hand everyone the same weapon type, for example fire staffs for all Mages. Trolls regenerate fast and resist freezing, so bring burst damage; one guide names fire as the best element.",
            "A bug blocked this until Hotfix v1.20.2; it works now."] },

    // ---------- Raid bosses ----------
    ach_trolls_clear: { cat: "raids", flag: "clan",
      tip: ["Beat all 3 Troll raids in order: Cave Troll, Mountain Troll, Forest Troll. Raids open after battle 50, and each win unlocks the next.",
            "Trolls regenerate a share of their HP every few seconds and are immune to freeze, so you need burst damage. Raid bosses are higher level with Eternal on (patch notes)."] },
    ach_spiders_clear: { cat: "raids", flag: "clan",
      tip: ["Beat Black Widow, Shadow Twins and Venomous Trinity, in that order, after the Trolls. Each Spider stacks poison on your squad, more with more Spiders alive.",
            "Bring debuff removal (runes, banners, the Djinn set) and healing. Archangel Figurines help (Season 5 guide). One player found the Spiders harder than the first Dragon."] },
    ach_dragons_clear: { cat: "raids", flag: "clan",
      tip: ["Beat the Flame, Ice and Storm Wyverns in order. Dragon raids unlock after all 3 Spiders.",
            "One guide says each Dragon wipes the squad at about 3 minutes, so build for damage. Bring a healer with a Staff of Water, Holy Crystals against magic damage, and ranged attackers: melee hits trigger a tornado. Against the Storm Wyvern, which reflects magic in bursts, the guide puts a Ring of Thunder on one dwarf."] },
    ach_forge_demon_clear: { cat: "raids", flag: "clan",
      tip: ["The Forge Demon is the final raid. It unlocks after the Storm Wyvern. It gains damage every 10 seconds and summons orcs; two sources say to kill it within about 3 minutes.",
            "Builds that worked for several players: mages with the electric (Thunderstorm) staff, and the Knight Champion's Umbra wings to turn a mage's damage to Dark. Bring Holy Crystals, a Staff of Water healer and a resurrect staff. A thorns-Paladin team also worked."] },
    ach_arkenstone: { cat: "raids", flag: "clan",
      tip: ["The Forge Demon drops the Arkenstone artifact (patch v2.0.0). One guide says it starts at normal quality and takes 5 Forge upgrades to reach mythic.",
            "Trap, from the game's own text: if the bearer falls in battle, the stone drops one quality tier and loses 10% of its stats. Give it to a dwarf who will not die, or unequip it, until the achievement pops.",
            "One guide lists the gold per step as 10, 13, 19, 27 and 38 million, about 107 million in total; no second source confirms the numbers. Farm gold in high battles before you start."] },

    // ---------- Clan milestones ----------
    ach_victorious_i: { cat: "clan", flag: "clan",
      tip: "Reach 50 victories in one clan with Eternal off. The Russian guide reads all Victorious tiers as per clan, not lifetime. In Easy mode a full wipe costs 10 victories." },
    ach_victorious_ii: { cat: "clan", flag: "clan", tip: "100 victories in one Eternal-off clan. The Champion choice appears at the same point." },
    ach_victorious_iii: { cat: "clan", flag: "clan", tip: "150 victories in one Eternal-off clan. The Free Black Market option unlocks at 150 victories." },
    ach_victorious_iv: { cat: "clan", flag: "clan", tip: "200 victories in one Eternal-off clan." },
    ach_victorious_v: { cat: "clan", flag: "clan",
      tip: "300 victories in one Eternal-off clan. Card rerolls get much dearer after battle 100 and again after 300, so reroll less as you climb." },
    ach_shop_tier_2: { cat: "clan", flag: "clan", tip: "Upgrade the shop once (800 gold). Shop tier belongs to the clan." },
    ach_shop_tier_5: { cat: "clan", flag: "clan", tip: "Tier 5 costs 7,500 gold in total (Companion App data)." },
    ach_shop_tier_10: { cat: "clan", flag: "clan", tip: "Tier 10 costs 86,500 gold in total. Mythic items start to appear from tier 10." },
    ach_shop_tier_15: { cat: "clan", flag: "clan", tip: "Tier 15 costs 356,500 gold in total." },
    ach_shop_tier_20: { cat: "clan", flag: "clan", missable: false,
      tip: ["Tier 20 costs about 923,500 gold in total per the Companion App's cost table; tier 19 to 20 alone is about 142,000. Do it in your main clan, not a shopless challenge clan.",
            "If the achievement does not pop, keep Steam online (not Invisible) and restart Steam. One player got it on the next upgrade to tier 21."] },

    // ---------- Tavern, cards and runes ----------
    ach_growth: { cat: "odd",
      tip: ["In the Tavern, give beer to a dwarf whose level-up grants 3 or more growth stats. A basic class gives 1 per level and an advanced class 2 (Russian guide). Artifacts with level-up growth add more; since v2.1 every Artifact grants growth.",
            "Easy setup: put 2 growth Artifacts on a basic-class dwarf, or 1 on an advanced-class dwarf, then right-click it in the Tavern to pour beer."] },
    ach_nursing_home: { cat: "odd",
      tip: "Retire a dwarf with the retire button in the Tavern. You get 90% of its XP back as beer and its gear returns to storage. Do not sell dwarves in the Main Hall instead; that gives no beer." },
    ach_champion: { cat: "odd",
      tip: "At 100 victories the game offers 3 Champion Dwarves (a Knight, a Mage and an Archer). Pick one. This also unlocks Champion battles. The Knight's Umbra set helps later against the Forge Demon." },
    ach_jackpot: { cat: "odd",
      tip: ["Pay the reroll fee on the battle cards and get 3 Chieftain cards at once, with no Champion card (yellow glow). Free cards after a battle do not count (developer).",
            "Turn off card flip animations first; a bug blocked the achievement with them on. It was fixed in v2.0.0, but a player still reported misses in November 2026.",
            "Chieftain cards appear only after battle 15, at 5% base per card. Rerolls are cheap until battle 100, so try between battles 16 and 100. Runes that raise Chieftain chance help. One guide locked Chieftain cards and rerolled the rest; no second source confirms card locking."] },
    ach_runemaster: { cat: "odd", flag: "grind",
      tip: ["Fill the whole Rune Circle. Patch v1.20.0 put the total at 12,510 Rune Points; later rune additions may have changed it. One guide says only the circle and the advanced-class nodes need to be lit, not every alternative rune.",
            "Gems come from daily quests (reroll them to easy ones), every 10th battle, raids, retiring clans and achievement rewards. Higher difficulty multiplies battle gems: Glory x2, Death x3. Spending gems costs nothing for the Roguelite run, because a reset refunds them."] },

    // ---------- Title screen ----------
    ach_pacifist: { cat: "title",
      tip: ["On the title screen, clicking a dwarf knocks it left. Stop every dwarf from reaching the right edge for a full minute.",
            "Put the cursor at the left side and click fast as soon as the title screen loads, before the first dwarf walks in. Heavy dwarves need several clicks. A bug that spawned only heavy dwarves was fixed in v1.20.3."] },
    ach_treasure_hunter: { cat: "title",
      tip: ["Collect over 100 gems on the title screen without closing the game. Sparkling dwarves with bucket helmets appear after a drum roll; click them until they drop a chest of gems.",
            "Or idle: the developer says title-screen dwarves drop about 60 gems an hour, so leave it running for about 2 hours. One player needed 20-25 minutes of active clicking."] },

    // ---------- Forge ----------
    ach_forge_good: { cat: "forge",
      tip: ["Forge an item to good (green) quality. Quality runs normal, good, rare, epic, legendary, mythic.",
            "Put 3 copies of the same item at the same quality on the anvil to get 1 of the next quality; the Storage has a Combine All Items button. Upgrades made from the Storage count since v2.0.2."] },
    ach_forge_rare: { cat: "forge", tip: "Forge to rare (blue). Start from good items bought from a higher shop tier to skip steps." },
    ach_forge_epic: { cat: "forge", tip: "Forge to epic (purple)." },
    ach_forge_legendary: { cat: "forge", tip: "Forge to legendary (orange). Mythril from disassembled loot feeds upgrades; the Miner and Blacksmith runes raise Mythril gains." },
    ach_forge_mythic: { cat: "forge",
      tip: "Forge to mythic (red). Fastest route: raise the shop tier so it sells epic and legendary items, then combine copies or spend Mythril on one item. Mythic upgrades cost more gold since v2.1." },

    // ---------- Dwarf levels ----------
    ach_hard_training_i: { cat: "training", tip: "Any dwarf reaches level 5. Beer in the Tavern grants +1 or +10 levels." },
    ach_hard_training_ii: { cat: "training", tip: "Level 10." },
    ach_hard_training_iii: { cat: "training", tip: "Level 20." },
    ach_hard_training_iv: { cat: "training", tip: "Level 50. Pour your stored beer into one dwarf." },
    ach_hard_training_v: { cat: "training",
      tip: "Level 100 on one dwarf. Long Eternal-on sessions level fast: one player reached level 300 overnight. On Death difficulty a dwarf that dies loses all XP and gear, so level on Easy or Normal." },

    // ---------- Lifetime counters ----------
    ach_kills_orcs_10: { cat: "lifetime", flag: "grind", tip: "Kill 10 Orcs. Kills count across all clans." },
    ach_kills_orcs_100: { cat: "lifetime", flag: "grind", tip: "100 Orc kills, lifetime." },
    ach_kills_orcs_500: { cat: "lifetime", flag: "grind", tip: "500 Orc kills, lifetime." },
    ach_kills_orcs_1000: { cat: "lifetime", flag: "grind", tip: "1,000 Orc kills, lifetime." },
    ach_kills_orcs_10000: { cat: "lifetime", flag: "grind", tip: "10,000 Orc kills, lifetime. Eternal-on battles spawn Orcs endlessly and speed this up." },
    ach_battles_won_10: { cat: "lifetime", flag: "grind", tip: "Win 10 battles in total, across all clans." },
    ach_battles_won_50: { cat: "lifetime", flag: "grind", tip: "50 battle wins, lifetime." },
    ach_battles_won_100: { cat: "lifetime", flag: "grind", tip: "100 battle wins, lifetime." },
    ach_battles_won_500: { cat: "lifetime", flag: "grind", tip: "500 battle wins, lifetime." },
    ach_battles_won_1000: { cat: "lifetime", flag: "grind",
      tip: "1,000 battle wins, lifetime. Every wave won in Eternal-on battles counts (fixed in 2024), so a long Eternal clan finishes this." },
    ach_loot_5: { cat: "lifetime", flag: "grind", tip: "Loot 5 items. An item counts as soon as it shows in the loot table, even if you sell it there. Mythril drops count too." },
    ach_loot_20: { cat: "lifetime", flag: "grind", tip: "20 looted items, lifetime." },
    ach_loot_100: { cat: "lifetime", flag: "grind", tip: "100 looted items, lifetime." },
    ach_loot_500: { cat: "lifetime", flag: "grind", tip: "500 looted items, lifetime." },
    ach_loot_1000: { cat: "lifetime", flag: "grind",
      tip: "1,000 looted items, lifetime. Loot from Eternal-off card battles; old patch notes say Eternal-on battles drop no items." },
    ach_deaths_dwarves_1: { cat: "lifetime", flag: "grind", tip: "Lose one dwarf in battle. Deaths count across all clans." },
    ach_deaths_dwarves_10: { cat: "lifetime", flag: "grind", tip: "10 dwarf deaths, lifetime." },
    ach_deaths_dwarves_50: { cat: "lifetime", flag: "grind", tip: "50 dwarf deaths, lifetime." },
    ach_deaths_dwarves_100: { cat: "lifetime", flag: "grind", tip: "100 dwarf deaths, lifetime." },
    ach_deaths_dwarves_500: { cat: "lifetime", flag: "grind",
      tip: "500 dwarf deaths, lifetime. Failed raid and challenge attempts add up. Easy mode revives dwarves after battle, so lost fights there cost no dwarves, but a full wipe costs 10 victories." },
  },
};
