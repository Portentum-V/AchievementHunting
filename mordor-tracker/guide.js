// Guide data for the Middle-earth: Shadow of Mordor tracker.
// Keys are lower-case Steam API names, so Steam unlocks match exactly.
// `steps` become a per-achievement checklist saved in the browser.
// `flag` marks planning concerns: multi-step Nemesis setups and timed
// challenges. DLC membership is shown by category (Exophase grouping).
// Inputs in the tips are Xbox controller inputs, as the sources give them.
// Sources:
//   https://powerpyx.com/guides/middle_earth_shadow_of_mordor.html (base game guide and comments)
//   https://kosgames.com/middle-earth-shadow-of-mordor-100-achievement-guide-base-game-dlc-40561/ (Zonoxius Steam guide mirror)
//   https://www.gamerguides.com/shadow-of-mordor/guide/miscellaneous/leveling-up/runes (epic runes, Death Threats)
//   https://truesteamachievements.com/a40799/the-white-rider-achievement
//   https://www.gamepressure.com/shadowofmordor/achievements/z96b98
//   https://www.exophase.com/game/middle-earth-shadow-of-mordor-steam/achievements/ (DLC grouping)
//   https://www.playstationlifestyle.net/?p=344221 (base game trophy guide)
//   https://www.playstationlifestyle.net/?p=364073 (Lord of the Hunt trophy guide)
//   https://www.gamerguides.com/shadow-of-mordor/guide/miscellaneous/trophiesachievements/side-missions
//   https://trophieshunter.com/games/middle-earth-shadow-of-mordor-game-of-the-year-edition-xbox/achievements/
//     (mirrors of TrueAchievements solutions and comments: the-hunt-is-my-mistress, lord-of-the-ring,
//      beyond-epic, the-collector, nom-nom-nom, ghuls-gone-wild, from-shadow-to-shadow, the-silver-fist,
//      the-white-rider, rise-and-fall, no-power-in-numbers, a-mighty-doom, stinking-rebels,
//      burning-vengeance, black-celebration)
//   https://shadowofwar.fandom.com/wiki/Lord_of_the_Hunt
//   https://shadowofwar.fandom.com/wiki/Hypocritical_Oath
//   https://shadowofwar.fandom.com/wiki/The_Bright_Lord
//   https://shadowofwar.fandom.com/wiki/Strength_in_Numbers
//   https://shadowofwar.fandom.com/wiki/Press_the_Advantage
//   https://godisageek.com/reviews/middle-earth-shadow-mordor-lord-hunt-dlc-review/
//   https://steamcommunity.com/app/241930/discussions/0/3001052925611257441 (Jan 2021 server shutdown;
//     quotes the WB Games support status update of 12 Jan 2021)
//   https://steamcommunity.com/app/241930/discussions/0/613937306877814634/ (save slots, new game; seen only as a search summary)
window.GUIDE = {
  appid: "241930",
  title: "Middle-earth: Shadow of Mordor",
  titleAccent: "Mordor",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from PowerPyx, the Zonoxius Steam guide, GamePressure, PlayStation LifeStyle, Gamer Guides, TrueAchievements solutions (via TrophiesHunter), the Shadow of War Wiki (Fandom), GodisaGeek, Exophase, and Steam discussions quoting WB Games support.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#9c2a0e", accent2: "#24648f" },
    dark: { accent: "#ff6f3c", accent2: "#8fd3ff" },
  },
  flags: {
    setup: { label: "Nemesis setup: plan several steps", tone: "accent" },
    timed: { label: "Timed challenge", tone: "accent2" },
  },
  highlight: { flag: "setup", label: "Nemesis setups left", note: "Base-game free roam after the story; one save covers them all" },
  missables: "Nothing on the list is missable: the base game and Lord of the Hunt keep free roam, and the Trials of War modes (Test of the Wild, Test of the Ring) replay from the main menu. The online features shut down in January 2021, but WB says the affected achievements still unlock.",
  categories: [
    ["story", "Main story"],
    ["nemesis", "Nemesis system"],
    ["runes", "Runes"],
    ["combat", "Combat and the wild"],
    ["side", "Side missions and collectibles"],
    ["hunt", "Lord of the Hunt (DLC)"],
    ["bright", "The Bright Lord (DLC)"],
    ["trials", "Trials of War (DLC challenge maps)"],
  ],
  achievements: {
    // ---------------- Main story ----------------
    bring_it_down: { cat: "story" },
    flashback: { cat: "story" },
    lithariel: { cat: "story" },
    made_in_mordor: { cat: "story" },
    ratbag: { cat: "story" },
    the_banishing: { cat: "story" },
    the_black_hand: { cat: "story" },
    the_great_white: { cat: "story" },
    the_udun_story: { cat: "story" },
    the_tower: { cat: "story" },

    // ---------------- Nemesis system ----------------
    domination: { cat: "nemesis" },
    havoc: { cat: "nemesis", flag: "setup" },
    lured: { cat: "nemesis", flag: "setup" },
    marked: { cat: "nemesis" },
    follow_through: { cat: "nemesis", flag: "setup" },
    vulnerable: { cat: "nemesis", flag: "setup" },
    power_vacuum: { cat: "nemesis", flag: "setup" },
    in_command: { cat: "nemesis", flag: "setup" },
    payback: { cat: "nemesis", missable: false,
      tip: "Online Vendetta missions ended in January 2021. WB's status update says Repaid in Blood still unlocks; per Monolith QA (quoted in a Steam thread), you now kill the uruk that last killed you." },
    betrayal: { cat: "nemesis", flag: "setup", missable: false, wide: true,
      tip: [
        "Get 5 branded Captains into one Warchief's bodyguard group, then fight him and turn them. Needs the Brand and Command powers from the Nurn half of the story (PowerPyx).",
        "Pick an unbranded Warchief with many bodyguard slots in Sauron's Army. The Nurn story brands all 5 Nurn Warchiefs, so after the story use Udun, or kill a branded Warchief and wait for an unbranded replacement (the same applies to Rise and Fall). Two ways to fill them: dominate an existing bodyguard, press Y (Command) and order him to betray his Warchief; or dominate any Captain, command him to Infiltrate that Warchief, then help him win the blue Power Struggle that follows (PowerPyx, TrueAchievements).",
        "Check Sauron's Army: 5 branded Captains must link to the target as bodyguards. Keep a spare branded Captain nearby; one may die or fail to show. Make sure none of them is in a pending Power Struggle when you start.",
        "Start the Warchief's mission to draw him out. In the fight, press D-pad up to turn the bodyguards. Do not let them hit him before you activate them. One player reports only 3 of 5 showed up; retrying the mission fixed it for others.",
        "Speed-ups: a Captain vulnerable to stealth finishers brands instantly from behind (RT+B); one vulnerable to combat finishers brands with A+B at a x5 hit streak (x8 without the upgrade).",
        "Suggested order for the hardest setups: base-game free roam first (this, Black Celebration, No Power in Numbers, Rise and Fall, Burning Vengeance, The White Rider, A Mighty Doom). Then a Lord of the Hunt session (Nom Nom Nom, Ghuls Gone Wild, The Collector). Then Test of the Ring (From Shadow to Shadow, The Silver Fist, Beyond Epic, then the full Lord of the Ring run). Finish with Test of the Wild.",
      ],
      steps: [
        "Choose an unbranded Warchief with open bodyguard slots",
        "Branded bodyguard 1",
        "Branded bodyguard 2",
        "Branded bodyguard 3",
        "Branded bodyguard 4",
        "Branded bodyguard 5",
        "Spare branded Captain nearby",
        "Start his mission, press D-pad up in the fight",
      ] },
    drink_up: { cat: "nemesis", flag: "setup", missable: false,
      tip: [
        "Poison a Captain's grog at his own Feast. The poison power comes from the story mission The Outcasts (PowerPyx); Power Struggles appear after The Spirit of Mordor (Gamer Guides).",
        "Feasts appear at random on the map as Power Struggles. If none shows, hover a Forge Tower on the map and advance time until one does. Advancing time reshuffles Sauron's Army, so avoid it while you build other setups (Betrayal, Rise and Fall). One player advanced 20+ times without a Feast; keep going or try later.",
        "In the Feast area, hold LB (wraith vision) to see the grog barrels, sneak to one unseen and press RB to poison it, then hide and wait. A commenter saw the Captain visit only 2 of 4 barrels, so watch his route and poison one he uses.",
        "If you are spotted, the Captain will not drink. PowerPyx says quit and retry the event. A TrueAchievements commenter instead killed everyone except the Captain, hid in bushes until he reset, then poisoned a barrel.",
      ] },
    recruit: { cat: "nemesis", flag: "setup", missable: false,
      tip: [
        "Help a Captain through a Recruitment Power Struggle, then kill him and every recruit he gained. Needs the Command power (late Nurn story) per PowerPyx; Gamer Guides only lists The Spirit of Mordor.",
        "Find one: Recruitment Power Struggles show on the map. PowerPyx says commanding branded Captains to infiltrate Warchiefs spawns new missions at random, so keep commanding until a Recruitment appears. Advancing time at a Forge Tower also rolls new events.",
        "During it, stay out of the Captain's sight. Use wraith vision and shoot the yellow-marked uruks in each of the three groups so his recruitment succeeds. One player says the yellow markers never appeared after the Captain spotted him.",
        "When it ends, kill the Captain and every new recruit, including recruits that ran off to fight. One player got nothing after killing only the Captain. If the Captain was branded, Dispatch (D-pad down) kills all branded uruks; some players say Dispatch failed and a sword kill worked.",
        "One player only succeeded after removing a rune that makes enemies flee on headshots. Reports conflict on whether the Captain must be branded; unbranded ones have worked.",
      ] },
    the_mighty_fall: { cat: "nemesis", flag: "setup", missable: false, wide: true,
      tip: [
        "Let a regular uruk kill you so he is promoted to Captain, raise him to Warchief, then kill him. Commenters say the killer must be a grunt, not an existing Captain, and the army needs an open Captain slot for the promotion.",
        "Brand the new Captain and command him to infiltrate an unbranded Warchief as bodyguard. Then dominate him again and order him to betray that Warchief, and make sure he wins. He takes the Warchief rank.",
        "Trap: a branded Warchief cannot be betrayed by your own bodyguard. Commenters confirm the betray step fails on a branded target. If all Warchiefs are branded, kill the Warchief yourself while the new uruk is his bodyguard, then kill the promoted uruk.",
        "Kill him by hand once the promotion is complete. GamePressure says to command him to kill himself, but several commenters report Dispatch (D-pad down) gave nothing; a grab-and-stab or a normal kill with finishers worked. One player got nothing after killing him too early with arrows.",
        "PlayStation LifeStyle gives the same outline: get killed, brand him, command him to attack a Warchief, kill him in his blue-icon mission once he is Warchief.",
      ],
      steps: [
        "Die to a regular uruk (not a Captain) with an open Captain slot",
        "Check Sauron's Army: he is a new Captain",
        "Brand him",
        "Command him to infiltrate an unbranded Warchief (bodyguard)",
        "Order him to betray that Warchief and help him win",
        "Kill him by hand once he is Warchief",
      ] },

    // ---------------- Runes ----------------
    bow_smith: { cat: "runes" },
    dagger_smith: { cat: "runes" },
    sword_smith: { cat: "runes" },
    powerful: { cat: "runes", flag: "setup", missable: false, wide: true,
      tip: [
        "Get a level 25 rune. Rune level comes from the kill: the target's power level plus bonuses. PowerPyx's base-game formula: power 20 + 2 for a Warchief + 1 revenge kill (he killed you before; red mark in Sauron's Army) + 1 known weakness (from intel) + 1 exploited fear or hate = 25.",
        "Raise a Warchief to level 20 by letting him kill you repeatedly. PowerPyx: do not put a Death Threat on him; it makes an epic rune drop instead. Back up your save before the fight and reload if the drop is wrong.",
        "Sources conflict on Death Threats. A TrueAchievements guide counts +5 for a Death Threat and +1 for killing the threatened target, and uses it in The Bright Lord: gain intel to find a power 19 Captain, death-threat him (he rises to 24), then kill him with a Graug (Y to eat) or caragor bite for a level 25 rune.",
        "Commenters disagree on whether a level 26+ rune counts. Several say it must be exactly 25; one says 26 worked. Aim for exactly 25.",
      ] },

    // ---------------- Combat and the wild ----------------
    didnt_see_it_coming: { cat: "combat" },
    it_burns: { cat: "combat" },
    freedom: { cat: "combat" },
    flies: { cat: "combat" },
    feeding_time: { cat: "combat" },
    up_in_flames: { cat: "combat", missable: false,
      tip: [
        "Execute a Berserker (big uruk with two weapons) while he burns. Execution is Y+B on Xbox, once your hit streak allows one (PowerPyx, TrueAchievements).",
        "PowerPyx method: at a stronghold campfire, let the alarm bring a crowd (a Berserker usually comes), build a hit streak, throw him into the fire (RB), then execute the moment he ignites. Each campfire works once; fast travel away and back to reset it.",
        "Commenters: kill the others with headshots first and keep the Berserker alive; fire-arrow flames fade too fast for some players, while a campfire burn lasts longer. One reports a lone Berserker on the small bluff southeast of the Fern Outskirts Forge Tower (Nurn) works every time. Berserker Captains also count.",
        "If it does not pop, several players fixed it by removing all epic runes. Others got it with epic runes equipped.",
      ] },
    liberation: { cat: "combat", flag: "timed", missable: false,
      tip: [
        "Free 30 slaves within 180 seconds without leaving the caragor. There is no on-screen counter or timer.",
        "PowerPyx route: Nurn, starting at the south-west Forge Tower. TrueSteamAchievements prefers the south-west Forge Tower in Udun instead, and GamePressure the Black Gate area in Udun. Go in daytime; slaves are in other places (or barely out) at night. Advance time at the tower to reach day. Shadow Mount lets you mount a caragor from range.",
        "Each slave group has one or two uruk guards. Kill or hit the guards from the saddle; the left-side XP text shows 'slaves liberated'. Stay a few seconds so the whole group counts, then move on. Use the minimap: red arrows with clusters of small triangles are guards with slaves.",
        "Sources disagree on resets: some say dismounting resets the run. The Zonoxius guide says you need not keep the same caragor, that the timer starts only at the first freed slave, and that fast travel to another tower mid-run is fine. Avoid the mounted takedown button, which can dismount you. Brand Captains along the route beforehand; unbranded ones trigger time-wasting intro scenes. Archers, other uruks and wild caragors can kill fleeing slaves.",
        "Groups reportedly respawn, so you can loop the route. Commenters doubt the exact count (one got it after 9 groups, another missed with 5), so free as many groups as you can.",
      ] },

    // ---------------- Side missions and collectibles ----------------
    amature_collector: { cat: "side" },
    armorer: { cat: "side" },
    master_armorer: { cat: "side" },
    professional_collector: { cat: "side" },
    explorer: { cat: "side" },
    bow_novice: { cat: "side" },
    bow_master: { cat: "side" },
    dagger_novice: { cat: "side" },
    dagger_master: { cat: "side" },
    sword_novice: { cat: "side" },
    sword_master: { cat: "side" },
    outcast_rescue: { cat: "side" },
    outcast_savior: { cat: "side" },
    herbalist: { cat: "side" },
    master_herbalist: { cat: "side" },
    hunter: { cat: "side" },
    master_hunter: { cat: "side" },

    // ---------------- Lord of the Hunt ----------------
    a_short_intro: { cat: "hunt" },
    most_dangerous: { cat: "hunt" },
    on_the_prowl: { cat: "hunt" },
    uruk_showers: { cat: "hunt" },
    rattle_the_hive: { cat: "hunt" },
    omother: { cat: "hunt" },
    i_had_to_put_him_down: { cat: "hunt" },
    flames_make_it_go_faster: { cat: "hunt" },
    hot_flashes: { cat: "hunt" },
    ghuls_gone_wild: { cat: "hunt", missable: false,
      tip: [
        "Lord of the Hunt (start it from the main menu Play list). Kill a Graug with exploding branded Ghuls. The Ghuls must die by Dispatch; if they kill the Graug in normal combat, it does not count.",
        "Best place: the mission Hypocritical Oath (after the first four Beastmaster Warchiefs). Brand Ghuls with the area brand (X+Y with a hit streak) until a Wretched Graug arrives. Stun it with two charged headshots so Ghuls climb on, wait for many to latch on, then hold D-pad down. One commenter says you need a Ghul Matron or two for enough damage.",
        "If the Graug dies the wrong way, run out of the mission area: the wiki says you restart from a checkpoint right where the Graug appears. Several players needed 2-11 tries; one says it popped only after leaving the area.",
        "Free roam option: the Cab-Gwanath Forge Tower area (north-east) has a Graug, a Graug bait under the bridge west of the tower, and Ghul mounds west, east and south. Commenters call free roam hard: mounds may spawn only 4-8 Ghuls. Some TrueAchievements commenters call this missable; it is not, while Hypocritical Oath can be retried or free roam used.",
      ] },
    nom_nom_nom: { cat: "hunt", missable: false,
      tip: [
        "Lord of the Hunt. Eat an uruk Captain while riding a Wretched Graug: get close and press Y (bite). Available from the mission Unwarranted Aggression, which puts you on a Wretched Graug (PlayStation LifeStyle).",
        "Free roam: mark a Captain with wraith vision, shadow-mount a Wretched Graug and ride to him. If he will not hold still, hit him with Projectile Vomit first (hold LT to aim, RT to fire), then bite.",
        "Mission option: brand Zugor's Captains before No Rest for the Wretched. You start that mission on the Graug; vomit on 20 archers to draw Zugor out, then eat one of his Captains. Eat grunts between volleys to keep the Graug's health up.",
      ] },
    the_collector: { cat: "hunt", missable: false,
      tip: [
        "Lord of the Hunt. Have a dominated Caragath, Wretched Graug and Spitter Ghul at the same time. Needs Ghul branding, which arrives after four of the five Beastmaster Warchiefs (PlayStation LifeStyle).",
        "Free roam (PlayStation LifeStyle and TrueAchievements only; unconfirmed elsewhere): fast travel to the Cab-Gwanath Bluff Forge Tower. Caragaths roam near the tower, a Graug bait hangs under the bridge west of it, and Ghul mounds sit west, east and south. If no Graug is there, advance time (one commenter says to night) until one spawns.",
        "Order (sources differ: the Zonoxius guide mounts the Caragath and Graug first, then ignites a Ghul mound and brands the Spitters): brand Spitter Ghuls first (area brand X+Y with a hit streak), then target a Caragath and press A to dominate and mount it (LT+A from range), then do the same to the Graug. Shoot the hanging bait to bring Graug and Caragath at once.",
        "Mission option: the final Beastmaster Warchief fight against Zagflak. Brand Spitters early; three Caragaths come at half his health and a Graug at a quarter. Do not kill him before it pops: his death ends the fight and your beasts go with it.",
      ] },

    // ---------------- The Bright Lord ----------------
    betrayed: { cat: "bright" },
    scouring: { cat: "bright" },
    burning_shadow: { cat: "bright" },
    dominion: { cat: "bright" },
    battle_forged: { cat: "bright" },
    eregion_reforged: { cat: "bright" },
    shadow_to_shadow: { cat: "bright", missable: false,
      tip: [
        "Bright Lord content only: the base story cannot give it (TrueAchievements). Brand a Captain from stealth: hold RT to sneak, get behind or above him unseen, press B.",
        "Look in Sauron's Army (Y shows strengths and weaknesses) for a Captain 'vulnerable to stealth finishers' (light blue vulnerability text). That one brands at full health. Many Captains are immune to stealth; one player replaced Captains for an hour before one fit.",
        "Places: a Test of the Ring run (Trials of War, main menu) where you can rerun until a suitable Captain appears, or the Bright Lord tower mission Press the Advantage, whose Captain one commenter says has a stealth weakness. Another commenter names the Test of Wisdom trial, where all intel is pre-revealed.",
        "One Ring power (LS+RS) makes you briefly invisible, which gives more brand attempts.",
      ] },
    silver_fist: { cat: "bright", flag: "timed", missable: false,
      tip: [
        "Brand 20 uruks within 60 seconds with Flash Brand (X+A on Xbox with a hit streak), a Bright Lord power. Fill the One Ring meter first: while the Ring is active (LS+RS) Flash Brand has no limit for a short time.",
        "Spots: the optional One Ring mission Strength in Numbers (defend a Forge Tower against waves for 3 minutes), the Bright Lord mission Press the Advantage (brand 15, then hold 10 branded for 2 minutes), or Test of the Ring. Commenters prefer Test of the Ring: at the western stronghold with the bridge, run between its two halves to raise the alarm, then pop the Ring and spam Flash Brand. Dispatch branded uruks (D-pad down) to clear space and spawn more.",
        "If it does not pop, several players fixed it by removing epic runes. Some say it is impossible without the Ring's power; others got it without.",
      ] },

    // ---------------- Trials of War ----------------
    beast_master: { cat: "trials", flag: "timed", missable: false, wide: true,
      tip: [
        "Test of the Wild comes with Lord of the Hunt (wiki). Start it from the main menu: Play, Trials of War, Test of the Wild. It is a separate challenge map with its own Warchiefs; uruks there cannot ride beasts.",
        "Online: leaderboards went offline on 12 Jan 2021. WB's status update says this achievement still unlocks; the leaderboard only shows your own score now. Commenters unlocked it in Dec 2020 runs at about 38:30 with 15,400 points.",
        "Clock: the timer pauses in the map and Sauron's Army screens and in wraith vision (commenters), but dialogue counts. Points count only for kills you land yourself; kills by your branded Warchief's allies score nothing.",
        "Route (TrueAchievements guides): use Shadow Strike and interrogations to reveal Captains and find Warchief intel by about 7:30. Shadow-mount the Wretched Graug from the hanging bait near the starting tower and loop the map eating Captains; aim for 10 beast kills by 20-22 minutes. Brand one Warchief (Ugakuga is the usual pick; Zugor works but is dangerous) and send him to riot against the others, with Graug bait near the riot sites.",
        "Points: aim for about 11,000-12,000 by minute 37-38, then Dispatch the branded army (D-pad down) for the rest. Execute beasts (RT+B) for extra points. Death-threat Captains: they reveal themselves and are worth more.",
        "Traps: do not eat your branded Warchief by accident. Do not finish the last kill before the beast and point objectives are done. Commenters say Shagflak needs a Graug, and Zugor is dangerous. Luck matters: Captains may not spawn where expected; restart a bad run early.",
      ],
      steps: [
        "Kill 10 Captains with beasts (Warchiefs do not count; branded beasts count)",
        "Score 13,000 points",
        "Kill all 20 Captains",
        "Kill all 5 Warchiefs (the last core kill ends the run, so do it last)",
        "Finish within 40 minutes",
      ] },
    beyond_epic: { cat: "trials", missable: false,
      tip: [
        "Test of the Ring (main menu: Play, Trials of War, Test of the Ring) comes with The Bright Lord per Exophase's grouping. Uruks there go up to power 25, so a level 30 rune is possible: power 25 + 2 Warchief + 1 Vengeance (he killed you) + 1 Fear or Hatred exploited + 1 Knowing Weaknesses (intel) = 30 (Zonoxius Steam guide, mirrored on KosGames).",
        "Do not put a Death Threat on him. A Death Threat makes a Warchief drop an epic rune, which has no level (Gamer Guides runes page; a Steam rune-farming thread calls the chance of a level 25+ rune with a threat 0%).",
        "Method 1 (2020): get a Captain through a Power Struggle for intel on a Warchief and keep him alive. Start the Warchief's mission and let him kill you. Brand as many uruks as you can and let them land the killing blow.",
        "Method 2 (2015, also the Zonoxius guide): find the Warchief Skak Raid Leader (hates caragors) or Rug the Crafty (hates Morgai flies), let him kill you, then attack him while you exploit that hatred, e.g. from a caragor, and let branded uruks finish him. Later commenters report Skak sometimes kneels and will not die, and that drops are not guaranteed.",
        "One commenter (2023) got a level 30 rune but no achievement, even after a restart. No fix is known. You can combine this with practice runs for Lord of the Ring.",
      ] },
    lord_of_the_ring: { cat: "trials", flag: "timed", missable: false, wide: true,
      tip: [
        "Test of the Ring (main menu: Play, Trials of War). WB's January 2021 status update says this achievement still unlocks with leaderboards offline. One commenter's achievement only appeared once leaderboard servers were back; that predates the 2021 patch.",
        "The run ends as soon as the core kills are done, so keep the 5th Warchief alive until the three optional objectives are met. There are no riots in this test; draw Warchiefs out through their missions.",
        "Route (TrueAchievements guide): gather intel on all Captains by dominating uruks. A Beast Hunt event early gives a Graug: ride it and eat 12 Captains (restart if it dies early). Brand the remaining Captains. Use Flash Brand on crowds for the 50 grunts and Dispatch them to clear space. Kill Warchiefs in quick succession; when one dies his follower is promoted, so kill the new one before he runs.",
        "Traps: killing a Captain you meant to brand, or a branded Warchief, costs a run. Branded uruks that die lower the count of 8, so one guide brands a spare or two; the Zonoxius guide says to brand exactly 8. Combat Master Captains resist executions; the One Ring speeds them up. A Fear of Graugs Captain can be run down by the Graug.",
      ],
      steps: [
        "Kill 5 Warchiefs (save the last kill for the end)",
        "Kill 12 Captains",
        "Have 8 branded Warchiefs or Captains alive at the end",
        "Brand 50 grunts",
        "Finish within 60 minutes",
      ] },
  },
};
