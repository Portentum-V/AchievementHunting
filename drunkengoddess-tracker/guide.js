// Guide data for the Drunken Goddess Reflux tracker (Japanese title: PUKEY GODDESS SHOT TRICK).
// WHO YOU / Alliance Arts, released 2026-12-08. Current build: v1.0.2 (2026-12-17).
// Sources:
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3853075165 (100% Achievements Guide, verified against v1.0.1)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3854249022 (SELF-POLLUTION Guide)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3853017842 (LUSSURIA achievement)
//   https://steamcommunity.com/sharedfiles/filedetails/?id=3855760426 (Astaquila achievement)
//   https://www.whisperofthehouse.com/drunken-goddess-reflux/achievements
//   https://www.whisperofthehouse.com/drunken-goddess-reflux/endings
//   https://www.whisperofthehouse.com/drunken-goddess-reflux/cards
//   https://meowdb.com/db/drunken-goddess-reflux/achievements (and its endings, rules, levels, 99-showdowns-in-hell pages)
//   https://wikily.gg/drunken-goddess-reflux (achievements, endings, femme-deception, rules, patches)
//   https://www.treyexgaming.com/drunken-goddess-reflux-achievements-guide/
//   https://prodigygamers.com/2026/12/09/drunken-goddess-reflux-all-endings-achievements-guide/
//   https://gaming-st.com/pc-games/pukey-goddess-shot-trick-endings-achievements/
//   Fact-check fixes: https://drunkengoddess.wikitactics.com/ (endings, femme-rules, self-pollution, walkthrough, how-to-win, levels, patch-notes),
//     https://cubiq.ru/gayd-pukey-goddess-shot-trick-vse-11-kontsovok-i-kak-ih-poluchit/ ,
//     https://steamcommunity.com/app/4150720/discussions/0/564802009084024753/ , .../573809516149224515/ , .../573809516149230886/
//   Patch notes v1.0.1 and v1.0.2 (Steam announcements, quoted on wikily.gg/drunken-goddess-reflux/patches)
// Keys are lower-case Steam API names, so Steam unlocks match exactly.
// Terms: "Level" is the story level (Level 1-4; 99 Showdowns in Hell counts as Level 5).
// "player LEVEL" is the permanent x/20 bar that adds max intoxication, hand size and candles.
window.GUIDE = {
  appid: "4150720",
  title: "Drunken Goddess Reflux",
  titleAccent: "Goddess",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from Steam community guides, Whisper of the House, NiaMeowDB, Wikily, Treyex Gaming, Prodigy Gamers, gaming-st.com and the developer's patch notes.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#8f1d6b", accent2: "#2e8b57" },
    dark: { accent: "#f06bb4", accent2: "#6fe8b8" },
  },
  flags: {
    missable: { label: "Missable: order matters on this save", tone: "accent" },
    ending: { label: "Ending: Continue returns you after it", tone: "accent2" },
    chance: { label: "Random: retry until it fires", tone: "accent2" },
  },
  highlight: { flag: "missable", label: "Missables left", note: "All four hinge on the Level 3 order" },
  missables: "Order traps, each for one run (a New Game resets them). RIVEDER LE STELLE: open the door before you swallow Cursed Soul III, or it gives I'm In instead. RIVEDER LE STELLE, I'm In and BEHOLD are Level 3 endings: get all three before you swallow the pain of reality. PANDORA'S BOX: look at the painting in Femme's room on your first or second One Night, because the third ends in LUSSURIA. A loss with no candles left is PERDITION, which ends the run: no Continue, back to Level 1 without your keys.",
  categories: [
    ["story", "Story and keys"],
    ["drinks", "Hell's liquor"],
    ["endings", "Endings"],
    ["secrets", "Actions and secrets"],
  ],
  achievements: {
    // Story and keys
    trophy_01: { cat: "story", missable: false, tip: "Make the first toast in the opening event of a New Game." },
    trophy_02: { cat: "story", tip: "Win any showdown: push Femme past her max intoxication." },
    trophy_03: { cat: "story", tip: "Play any Drunken Deception card before you pick a glass. Check Lv.1 needs only 1 intoxication." },
    trophy_29: { cat: "story", tip: "Win three Level 1 matches, then swallow the free Silver Soul at the wall mirror." },
    trophy_30: { cat: "story", missable: false,
      tip: "Win three Level 2 matches. Go to the wall mirror and swallow the free Golden Soul. Then sit on the stool and pick Challenge Femme to start Level 3. Femme swallows both keys there; the achievement stays." },
    trophy_31: { cat: "story", missable: false,
      tip: ["Use Pukey Kiss in a showdown, then win that showdown. Pukey Kiss need not land the final blow. Femme pukes up the fragment: click it to pick it up before you leave.",
        "Route: an Overkill win on Level 3 or later opens Femme's room. After the first One Night, Lustful Soul I appears in the bar (50 coins). It adds Asmoretto; drink it and Pukey Kiss comes on your next draw. Pukey Kiss Lv.1 is playable when you are within 4 of your max. It ends the card phase, so play Check first. At Lv.1 your next hand is empty, so finish the match soon after."],
      steps: ["Overkill win on Level 3+ (Femme ends 10+ over her max)", "Enter the room behind the counter (first One Night)", "Swallow Lustful Soul I (50 coins)", "Drink Asmoretto yourself", "Play Pukey Kiss, then win the match", "Click the fragment"] },
    trophy_34: { cat: "story", missable: false,
      tip: ["Win three Level 3 matches so Femme pukes up both keys. Carry the Goddess Fragment. At the stool pick I want to close Hell, then Swallow the pain of reality. Level 4 starts and the achievement unlocks.",
        "Without the fragment, the close-Hell option leads to BEHOLD, HELL IS WITHIN YOU instead (and only appears after RIVEDER LE STELLE). Take the door endings first: no source says you can return to the Level 3 stool from Level 4."] },
    trophy_24: { cat: "story", missable: false,
      tip: "Get PARADISE LOST. Then pick 99 Showdowns in Hell on the title screen; it counts as Level 5. The 100% guide says that since v1.0.1 starting the mode is enough; older guides say play one match, so play the first match to be safe. Clearing all 99 rounds gives the A TOAST TO HELL ending, which has no achievement." },

    // Hell's liquor. You must drink the glass yourself; Femme drinking it does not count.
    trophy_04: { cat: "drinks", missable: false,
      tip: ["Water (ABV -3) joins the bottles under Femme's Water Chaser rule (Levels 1 and 2, and 99 Showdowns) or Armageddon (Level 3 and later). Heaven or Hell, the Lucifabsinthe card, can also flip a glass into Water or Hellspirytus.",
        "Femme picks a new rule every three glasses she drinks; pay coins to change a rule you do not want. Find the Water glass with Check, then drink it."] },
    trophy_22: { cat: "drinks", missable: false,
      tip: "Hellspirytus (ABV 9) joins the bottles under Femme's Hellspirytus rule (Level 1 and 99 Showdowns) or Armageddon (Level 3 and later), or through a Heaven or Hell flip. Check your margin first: 9 can push you over your max, and Double or Triple rules raise it further." },
    trophy_15: { cat: "drinks", tip: ["After a win, search the glowing objects in the bar for Prideful Soul I and swallow it (50 coins). Use Change until Lucifabsinthe is in the lineup, Lock In, find it with Check and drink it.",
      "The first Change each turn is free. Drinking it deals Heaven or Hell on your next draw, which opens Water and Hellspirytus too."] },
    trophy_21: { cat: "drinks", tip: "Swallow Slothful Soul I (50 coins) from a glowing object after a win. Change until Belphemead shows, then drink it. It deals Bell of Confusion, which tries to make Femme drink two glasses: a key Overkill card." },
    trophy_17: { cat: "drinks", tip: "Lustful Soul I appears only after your first One Night (see One-Night Stand). Swallow it (50 coins), Change until Asmoretto shows, and drink it. It deals Pukey Kiss next draw." },
    trophy_18: { cat: "drinks", tip: ["Envious Soul I appears only after you swallow four other Sin Souls I. Swallow it (50 coins), Change until Leviavit shows, and drink it. It deals Resetting Shot.",
      "If a soul you want has not appeared, keep winning and exploring; rerolling drinks does not add a liquor whose soul you lack."],
      steps: ["Prideful Soul I (Lucifabsinthe)", "Greedy Soul I (Mammotreau)", "Lustful Soul I (Asmoretto)", "Gluttonous Soul I (Beelzebourbon)", "Wrathful Soul I (Satavodka)", "Slothful Soul I (Belphemead)", "Any four done: swallow Envious Soul I, drink Leviavit"] },
    trophy_16: { cat: "drinks" },
    trophy_19: { cat: "drinks" },
    trophy_20: { cat: "drinks" },
    trophy_23: { cat: "drinks", flag: "chance", missable: false,
      tip: ["Femme's Astaquila rule appears on Level 3 (once you hold the Goddess Fragment), Level 4 and 99 Showdowns in Hell (from round 54) (fan wiki rules page). The rule halves Femme's intoxication and adds Astaquila, whose ABV equals that halved value.",
        "On the Straight difficulty the rule needs Femme at half her max or more. Since v1.0.2 it has no minimum on the Strong difficulty or in 99 Showdowns, and comes more often (fan wiki patch notes). Wait for the rule or pay to change rules until it comes. Bell of Confusion makes her drink faster, so rules change faster. It is rare; players report it came right after they dropped their own intoxication near 0.",
        "Catch: Astaquila is only in the lineup on the turn the rule applies. Save coins, Change until it shows (one player says it joins the bottle pool), find it with Check and drink it. A Level 4 example showed ABV 57. Losing afterwards does not matter, so have a candle left."] },

    // Endings. After most endings Continue returns you to your last spot.
    trophy_05: { cat: "endings", flag: "ending", missable: false, tip: "Lose with no candles left. PERDITION ends the run: you restart at Level 1 without your keys, and Continue does not bring the story back (fan wiki walkthrough)." },
    trophy_07: { cat: "endings", flag: "missable", missable: "Before you swallow Cursed Soul III, and before you swallow the pain of reality on Level 3",
      tip: ["Win three Level 3 matches so Femme returns both keys. At the stool pick I want to open the door while you hold fewer than three Cursed Souls.",
        "With all three Cursed Souls the door gives I'm In instead. Cursed Souls do not carry into a New Game (cubiq, a Steam thread), so the lockout lasts one run, not forever. Labelled TRUE END? in game; it is not the true ending."] },
    trophy_08: { cat: "endings", flag: "missable", missable: "Before you swallow the pain of reality on Level 3 (it is a Level 3 ending)",
      tip: ["Gather Cursed Souls I, II and III at the restroom mirror, 10 coins each. Each one needs its own loss with a candle left, which wakes you in the restroom. Keep 30 coins.",
        "Then, with both keys recovered on Level 3, pick I want to open the door. Do RIVEDER LE STELLE first."] },
    trophy_09: { cat: "endings", flag: "chance", missable: false,
      tip: ["Lose by Overkill (your intoxication 10+ over your max) with a candle left. You wake in the restroom; take the door and stairs back to the bar. You may fall: the chance is 50% (two guides, fan wiki). Do it early, on Level 1 or 2: Cursed Souls raise your max by 5, 8 and 12, which makes an Overkill loss harder later.",
        "If you reach the bar, lose by Overkill again. Do not quit the game in the restroom: the 100% guide reports the Overkill loss is not saved, so you will not fall after a reload."] },
    trophy_10: { cat: "endings", missable: false, wide: true,
      tip: ["Get your max intoxication to 0 with Cool Off, then pick a glass. The rarest achievement. Cool Off needs 2 intoxication and lowers intoxication by 8 and your max by 3 at Lv.1.",
        "Your max must be a multiple of 3. Upgraded Cool Off (the Lost Souls upgrade it) takes only 2 or 1, and a max of 1 strands you below the 2 intoxication the card needs. Use an upgraded copy only to round to a multiple of 3. Stuck at 1: the Blessed Soul cuts card requirements by 3 for the next round.",
        "The lost max stays for the rest of the run, even after a Game Over and Continue. A New Game or a fresh start of 99 Showdowns in Hell restores it (fan wiki). So do it in 99 Showdowns, after the story.",
        "Save-scum: when your starting hand lacks Cool Off, press Esc, Title Screen, Continue to replay the round. A lowered max survives this. Pick One Drink, One Chat at the stool to start at 1 intoxication. Quitting the game (not just the title screen) loses the progress, per one guide.",
        "Where: the 100% guide suggests save-scumming in 99 Showdowns in Hell, with no player LEVEL needed; one run there opened with a max of 15. Its other method uses a fresh New Game at player LEVEL 20, where your max is 34, not a multiple of 3: swallow a +5 Virtue Soul for 39. Back up your save and turn off Steam Cloud before a fresh run."],
      steps: ["Max is a multiple of 3 (15 in one 99 Showdowns run)", "Each round: reset until a Cool Off is in hand", "Drink to 2+ intoxication, play Cool Off, back to title, Continue", "At max 3: drink only 1s (Check helps), reach 2, play the last base Cool Off", "Pick any glass: the ending plays"] },
    trophy_11: { cat: "endings", flag: "missable", missable: "Look at the room painting on your first or second One Night",
      tip: ["Look at three paintings in this order: 1) in Femme's room, 2) in the restroom, 3) beside the suit of armour in the bar. Press OK on the last prompt. The game remembers each one, so they can span explorations.",
        "Catch: you can walk Femme's room only on the morning after your first or second One Night; the third triggers LUSSURIA. After LUSSURIA the room stays shut for the rest of the run, even after an Overkill (Steam thread); a new run reopens it.",
        "Reach the restroom by losing with a candle left; the 100% guide says its bar door stays locked, though another guide says it opens. Paintings seen in 99 Showdowns in Hell do not count. Femme's documents in her room are not part of it."],
      steps: ["Painting in Femme's room (first or second One Night)", "Painting in the restroom", "Painting beside the armour in the bar; press OK"] },
    trophy_12: { cat: "endings", flag: "missable", missable: "Before you swallow the pain of reality on Level 3 (it is a Level 3 ending)",
      tip: "On the Level 3 stool after the keys come back: with the Goddess Fragment, pick I want to close Hell, then Fear the pain of reality. Without the fragment, the close-Hell option appears only after RIVEDER LE STELLE and leads straight here." },
    trophy_06: { cat: "endings", flag: "ending", missable: false,
      tip: ["Spend a third One Night with Femme: three Overkill wins on Level 3 or later, each followed by Enter the room at the door behind the counter.",
        "The 100% guide (checked on v1.0.1) says the count carries over a New Game; other guides say do all three in one run. Do them in one run to be safe, and see the room painting on night 1 or 2 first."] },
    trophy_13: { cat: "endings", flag: "ending", missable: false,
      tip: "After DELIRIUM, win three Level 4 matches. Two glasses appear: pick the left one, Close Hell, and confirm with I'm sure. Let me think it over lets you choose again. Then press Continue: it should return you to the last Level 4 match for PARADISE LOST." },
    trophy_14: { cat: "endings", flag: "ending", missable: false,
      tip: "Same as GODDESS REGAINED, but pick the right glass, Keep Toasting, and confirm. It unlocks 99 Showdowns in Hell on the title screen. If it drops you at the title screen, use Continue rather than New Game." },

    // Actions and secrets
    trophy_33: { cat: "secrets" },
    trophy_32: { cat: "secrets" },
    trophy_27: { cat: "secrets", missable: false,
      tip: ["On Level 3 or later, win by Overkill: Femme must end 10+ over her max (at 34/40 she needs to reach 50). She falls and retreats to her room; walk to the door behind the counter and pick Enter the room. Do not pick I am ready instead, or you skip the night (Steam PSA).",
        "Overkill kit: Change for a strong lineup, Check to find the strong glass, Demon's Blessing to multiply it, Heaven or Hell for a 9, then Bell of Confusion last so she drinks two. Under Last Call she can only lose by Overkill, which makes the margin easy to plan.",
        "On this first night, look at the painting in her room (PANDORA'S BOX)."] },
    trophy_26: { cat: "secrets", missable: false,
      tip: "Play the Pukey Kiss card in a showdown. Drink Asmoretto to draw it (see Goddess Fragment), or get lucky with Femme's Chaos Trick rule or Resetting Shot. Win that same match and you also get the Goddess Fragment." },
    trophy_25: { cat: "secrets", flag: "chance", missable: false,
      tip: "Femme's Hangover rule appears on Level 4 and in 99 Showdowns in Hell. It turns a random card in your hand into Bad Buzz; holding it unlocks the achievement. Keep at least one card in hand, and do not pay to change the rule away. View Hand (v1.0.1) shows your hand when she proposes a rule." },
    trophy_28: { cat: "secrets", missable: false,
      tip: ["Make one glass on the table show ABV 99, the cap. You need not drink it. Demon's Blessing (from Mammotreau) multiplies a glass: x2 at Lv.1 (10 intoxication), then x3, x4 and x5 after Greedy Souls II, III and IV. The higher levels need 22, 34 and 46 intoxication.",
        "Recipes: Hellspirytus 9 x4 x4 = 144, shown as 99 (two Lv.3 copies, 34 intoxication). Any ABV 4+ glass x5 x5 (46 intoxication). Under Femme's Triple rule (Level 3+), Hellspirytus is 27, and one x4 makes 108. One commenter did Hellspirytus x3 three times at about 22 intoxication.",
        "Play Check first, then multiply the same glass, then pick a safe glass for yourself, or send the 99 to Femme with Pukey Kiss or Double-Fist."] },
    trophy_35: { cat: "secrets", missable: false,
      tip: ["Spend coins until you hold exactly 0. Coins go on Change, rule changes, souls (50) and Cursed Souls (10).",
        "Change: the first each turn is free; each paid Change costs one step more than the last, and the price resets next turn. Steps: Level 2 20, Level 3 30, Level 4 40, 99 Showdowns 50 (60 after round 10); Level 1 is probably 10 (unconfirmed). Under the Double and Triple rules, coins earned and spent are doubled or tripled. 99 Showdowns starts with 300 coins: the free Change plus 50, 100 and 150 spends exactly that. So aim for a balance that is a multiple of the step, and read each price before you pay.",
        "Do it after the souls you still need; coins carry over, so you rebuild them by winning."] },
  },
  plans: [
    { id: "story", label: "One save, Continue after each ending",
      note: "One story run. Most endings return you to your last spot, so you never replay a level on purpose. Only SELF-POLLUTION waits for 99 Showdowns in Hell, because its lowered max lasts the whole run.",
      stages: [
        { title: "Levels 1 and 2", note: "Buy souls early: every new House Special adds a card. Keep about 50 coins spare for the next soul.", steps: [
          { text: "Swallow Prideful Soul I and Slothful Soul I; Change until each liquor shows, then drink it", ach: ["trophy_15", "trophy_21"] },
          { text: "Drink Water under Water Chaser (Levels 1-2 only), or flip a glass with Heaven or Hell", ach: ["trophy_04"] },
          { text: "Drink Hellspirytus: Heaven or Hell flip now, or Armageddon from Level 3", ach: ["trophy_22"] },
          { text: "After four Sin Souls I, swallow Envious Soul I and drink Leviavit", ach: ["trophy_18"] },
          "Buy Greedy Souls II-IV when they show (Demon's Blessing x3, x4, x5) for Overkills and 99",
          { text: "With a candle left: lose by Overkill, take the restroom stairs, repeat until you fall. The chance drops to 5% after the first fall, and Cursed Souls make this harder later", ach: ["trophy_09"] },
          { text: "Third Level 2 win: swallow the Golden Soul at the wall mirror, then Challenge Femme", ach: ["trophy_30"] },
        ] },
        { title: "Level 3: room, Pukey Kiss, fragment", note: "Rule: from now on, hold at most two Cursed Souls until RIVEDER LE STELLE.", steps: [
          { text: "Overkill win, then Enter the room (not I am ready). Look at the painting in the room", ach: ["trophy_27"] },
          { text: "Swallow Lustful Soul I and drink Asmoretto", ach: ["trophy_17"] },
          { text: "Play Pukey Kiss and win that match; click the fragment", ach: ["trophy_26", "trophy_31"] },
          { text: "Try 99 with Demon's Blessing, or with the Triple rule on Hellspirytus", ach: ["trophy_28"] },
          { text: "Astaquila if the rule shows: Femme at half max or more, drink it the same turn", ach: ["trophy_23"] },
          "Second One Night if an Overkill comes (optional)",
          "Win the third Level 3 match: Femme returns both keys",
        ] },
        { save: "Level 3 stool, keys back",
          note: "The hub. Sources say Continue after these endings returns you here. Do them all before you swallow the pain of reality. Watch your candles (3 at most, from player LEVEL 10): each Cursed Soul costs one loss, and a loss with none left is PERDITION, which ends the run.",
          before: ["Both keys recovered (third Level 3 win)", "Goddess Fragment held", "At most two Cursed Souls", "Room painting seen", "30+ coins for Cursed Souls", "DARLING DIED done", "Player LEVEL 10 or higher (3 candles)"],
          avoid: [
            { text: "Swallow Cursed Soul III before opening the door", locks: ["trophy_07"] },
            { text: "Spend a third One Night before seeing the room painting", locks: ["trophy_11"] },
            { text: "Swallow the pain of reality before the door endings (they are Level 3 endings only)", locks: ["trophy_07", "trophy_08", "trophy_12"] },
            { text: "Lose with no candles left: PERDITION ends the run, back to Level 1 without keys", locks: ["trophy_07", "trophy_08", "trophy_12", "trophy_34"] },
          ] },
        { title: "Hub endings, in order", note: "Press Continue after each one.",
          branches: [
            { title: "1. Open the door", ach: ["trophy_07"], steps: ["I want to open the door, with two or fewer Cursed Souls"] },
            { title: "2. Fear the pain", ach: ["trophy_12"], steps: ["I want to close Hell, then Fear the pain of reality"] },
            { title: "3. Losses with candles", ach: ["trophy_11"],
              steps: ["Lose with a candle; swallow a Cursed Soul at the restroom mirror", "Look at the restroom painting, then the painting by the armour"] },
            { title: "4. Third Cursed Soul", ach: ["trophy_08"], steps: ["Lose once more and swallow Cursed Soul III", "I want to open the door"] },
            { title: "5. Third One Night", ach: ["trophy_06"], steps: ["Overkill wins until the third room visit"] },
          ] },
        { title: "Level 4", steps: [
          { text: "I want to close Hell, then Swallow the pain of reality", ach: ["trophy_34"] },
          { text: "Keep a card in hand when Femme applies Hangover", ach: ["trophy_25"] },
          { text: "Astaquila and 99 if still missing", ach: ["trophy_23", "trophy_28"] },
          "Win three Level 4 matches",
        ] },
        { save: "Final glasses",
          note: "Continue after the first ending returns you to the last Level 4 match.",
          before: ["Bad Buzz, Astaquila and 99 done, or left for 99 Showdowns (Astaquila shows there from round 54)", "PANDORA'S BOX and DARLING DIED done (one bug report: a DARLING DIED after GODDESS REGAINED blocked exploration)"],
          avoid: [{ text: "Pick New Game after an ending" }] },
        { title: "Final glass, both ways",
          branches: [
            { title: "1. Close Hell", ach: ["trophy_13"], steps: ["Left glass, I'm sure", "Continue, win the last Level 4 match again"] },
            { title: "2. Keep Toasting", ach: ["trophy_14"], steps: ["Right glass, I'm sure"] },
          ] },
        { title: "99 Showdowns in Hell", note: "Rule from here: SELF-POLLUTION lowers your max for the rest of the run, so do it last.", steps: [
          { text: "Start the mode from the title screen and play the first match", ach: ["trophy_24"] },
          { text: "Spend to exactly 0 coins with Changes", ach: ["trophy_35"] },
          { text: "Round your max to a multiple of 3 (34 at player LEVEL 20: swallow a +5 Virtue Soul for 39), then Cool Off save-scum until it reaches 0 and pick a glass", ach: ["trophy_10"] },
        ] },
      ] },
  ],
};
