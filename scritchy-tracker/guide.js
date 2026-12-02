// Guide data for the Scritchy Scratchy tracker.
// Sources:
// - Patch 1.2 "The Challenge Update" (2026-09-28), hotfixes 1.2.55 and 1.2.61d, and v1.2.98 (2026-11-02),
//   from the Steam news feed for app 3948120 (https://store.steampowered.com/news/app/3948120).
// - "Complete Detailed Guide, 100% Achievements & Challenges" (https://steamcommunity.com/sharedfiles/filedetails/?id=3805330708)
// - "[UPDATED] Scritchy Scratchy 100% Guide (Spoiler-free)" (https://steamcommunity.com/sharedfiles/filedetails/?id=3812742803)
// - "[Challenge Update] [EN] 100% Achievement Guide" (https://steamcommunity.com/sharedfiles/filedetails/?id=3698757004)
// - "[EN] 100% Achievement Guide [38 Achievements]" (https://steamcommunity.com/sharedfiles/filedetails/?id=3809713368)
// - Headquarters ending guide in Chinese (https://steamcommunity.com/sharedfiles/filedetails/?id=3809843020)
// - Challenge guides: "Gadgets Only Challenge Guide" (?id=3810403380), "Beating Limited Supply" (?id=3810462176),
//   "\"Print Error\" Strategy Guide" (?id=3811039573), "How to Do Ticket Furnace" (?id=3811638775).
// - Steam discussions (https://steamcommunity.com/app/3948120/discussions/): "Headquarter?" (0/586187095760138420),
//   "Headquarter achievement" (0/586187095760140561), "How do I End a challenge?" (0/564799687174961796),
//   "this furnace challenge" (0/586187435308747774), "Ticket Furnace needs a nerf" (0/586187435308797606),
//   "Print Error Challenge HELP" (0/586187334843717893), "Limited Supply question" (0/586187435308946722),
//   "No Luck challenge needs a nerf" (0/563670940040321377).
// - Scritchy Scratchy Wiki, challenge mode page (https://www.scritchy-scratchy.wiki/guide/scritchy-scratchy-challenge-mode)
// Keys are lower-case Steam API names. Achievements without a tip show Steam's description.
window.GUIDE = {
  appid: "3948120",
  title: "Scritchy Scratchy",
  titleAccent: "Scratchy",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Challenge and ending tips from the Patch 1.2 notes, the Steam community guides \"Complete Detailed Guide, 100% Achievements & Challenges\" and \"Scritchy Scratchy 100% Guide (Spoiler-free)\", four single-challenge guides, and Steam discussions.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#c4265e", accent2: "#946200" },
    dark: { accent: "#ff9ec4", accent2: "#e6c27a" },
  },
  flags: {
    challenge: { label: "Challenge mode", tone: "accent" },
    ending: { label: "Full run to an ending", tone: "accent2" },
  },
  highlight: { flag: "challenge", label: "Challenges left",
    note: "All 9 challenges come before the Headquarters ending." },
  missables: "Nothing is missable. A failed challenge can be started again, and no source calls the Headquarters ending missable. Still, claim the secret catalogue's last jackpot before you scratch Final Chance.",
  categories: [
    ["challenges", "Challenges"],
    ["story", "Story and endings"],
    ["natural", "Comes with progress"],
    ["setup", "Needs a plan"],
    ["meta", "Completion"],
  ],
  achievements: {
    // Challenges. Added in Patch 1.2 (2026-09-28).
    challenge_1: { cat: "challenges", flag: "challenge", missable: false,
      tip: ["Prestige once to open the Challenge menu. Two challenges are open at first. Each one you finish opens more, up to 9.",
            "When you reach a challenge's money goal, a small red scratch card appears on the table. Scratch it to finish the challenge. It can hide under a pile of tickets, so clear the table if you see nothing.",
            "Do not press Abandon to finish: abandoning a run awards no JP.",
            "v1.2.98 fixed challenge achievement tracking. Play on the current build."] },
    challenge_5: { cat: "challenges", flag: "challenge", missable: false,
      tip: "Unlocks with the fifth finished challenge. See Challenge Master for every challenge's goal and tips." },
    challenge_all: { cat: "challenges", flag: "challenge", wide: true, missable: false,
      tip: ["Finish all 9 challenges. A failed challenge costs only time: start it again from the Challenge menu. Players report 30 or more tries on the hardest ones.",
            "Steam guides call Student Loans \"Challenge 1\" and Ticket Furnace \"Challenge 9\", so the list below probably matches the unlock order. No source states the order outright.",
            "Goals come from the main Steam guide. Sources disagree on Print Error: that guide says $50T, one player says $5T. Check the goal on the challenge card.",
            "Hardest by player reports: Ticket Furnace, then Limited Supply (pure luck), Print Error, Student Loans and No Luck Involved.",
            "Completing all 9 also unlocks the secret catalogue for No more gambling.",
            "Earn Winning streak and One of each please before the last challenge. Players report that once the secret catalogue unlocks, both also need its tickets."],
      steps: [
        "Student Loans: earn $50K. You start with 3 loans: tickets cost more, rewards drop 30%, and 1 ticket in 5 is swapped for a cheaper one or a plate. The trash can does not work and symbols stay hidden until fully scratched. Buy Scratch Luck first. Stay on each ticket longer, keep cash for 2 to 3 of the previous ticket, and skip tickets with money-losing symbols such as Apple Tree. Broken plates can bankrupt you early; restart and push through to tickets.",
        "Ticket Merge: reach $2.00T. You can only buy plates; 2 of a kind merge into the next ticket. Buy plates 25 at a time and let them merge. Park the ticket you are scratching on the Sticky Mat so it does not merge. Feed the Scratch Bot by hand, because the Fan blows cheap tickets into it. Skip Mundo: without Picky Eater it claims losing tickets.",
        "Limited Supply: reach $200K with only 15 tickets, from $8,000. Buy Scratch Luck to level 3, then buy Mini Scratch (about a 50% jackpot chance at that luck). If the first or second ticket misses, use Quick Restart. On a jackpot, move to Apple Tree, then spend on Quick Cash. Optional: the Reset and Multiply upgrade clears the table and sets cash to $10 but multiplies all winnings; players who used it once or twice report fast wins.",
        "Lucky Bag: earn $5T buying only Lucky Bags of random tickets. Play normally: Scratch Bot, Mundo with Picky Eater, Scratch Luck and Coin upgrades, then pricier bags.",
        "Print Error: earn $50T (one player says $5T). Tickets cost half and pay 3x, but come from a printer with 50 prints; low ink adds misprints, and an empty printer ends the run. Wash dishes until you own the first 2 Luck upgrades; dishes use no ink. Refill only at 1 or 0 prints, since the refill price does not drop with ink left, and always keep the refill cost in cash. Scratch by hand. Skip Snake Eyes: one misprint ruins a die. Apple Tree, the cat and the turtle ticket pay on single symbols, so misprints hurt them least. One guide warns never to buy Scratch Size.",
        "Shuffle: tickets carry random symbols from other tickets, there are no gadgets, and only Scratch Luck can be upgraded. Treat every ticket like Apple Tree: uncover a little, then scratch only the winning symbols. About 10 to 15 minutes.",
        "Gadget Only: earn 1 No. Gadgets must buy, scratch and claim; you start with every gadget and no permanent upgrades. There are no loans, so a negative balance you cannot recover ends the run. Route from the Gadgets Only guide: Quick Cash, then Sand Dollar until Luck 14, Scratch My Back, Snake Eyes at Luck 15, The Bomb at 18, then Bank Break and Xmas Countdown, Thrift Store at 28, Berry Picking at 30, Trick or Treat, Slot Machine at 38. Skip Apple Tree. Pause the Subscription Bot while you save up.",
        "No Luck Involved: earn 5.50 No without Scratch Luck upgrades. Jackpots pay 1,000x and Super Jackpots 1,000,000x. Pick tickets with high jackpot odds over high prizes, avoid money-losing tickets, and skip Mundo without Picky Eater. The usual wall is Berry Picking to Trick or Treat. Players report 30 to 60 minutes.",
        "Ticket Furnace: earn 1 Sx before the furnace goes out. Rewards get a 21x boost. Throw your most expensive unlocked ticket into the furnace (the trash can) to refill it to 100%. You may scratch the fuel ticket first and bin it only if it does not pay for itself; one player feels unscratched tickets refuel more. Refuel at about 50%. Grind tickets 2 tiers below the top. Before you cross an unlock threshold, refuel to full and hold cash for the new, pricier fuel ticket. Park winning tickets in the Scratch Bot and claim them right after refuelling. The worst wall comes right after The Bomb unlocks: fund it with Scratch My Back and keep Sand Dollar running in the bot. Xmas Countdown to Thrift Store is the second wall.",
      ] },

    // Story and endings.
    "beach ending": { cat: "story", flag: "ending", wide: true, missable: false,
      tip: ["Needs all 9 challenges first. Before that, the secret catalogue never appears.",
            "Then play one more normal run to the end. Do not scratch Final Chance until the secret catalogue's last jackpot is claimed; every source gives this order. No source says what happens if you scratch it early, or confirms that a later run brings the catalogue back (unconfirmed). Keep a save backup before this run.",
            "Guides describe the trigger slightly differently: some say Final Chance plus a money threshold, others say a jackpot on all 3 secret tickets. Follow the steps and push for jackpots on every secret ticket.",
            "Claim the winning Final Chance yourself. Waiting lets the corporation take it, which plays the Faithful Servant ending instead.",
            "Since 1.2.61d the trash can is disabled during the ending, so you cannot bin a ticket the ending needs."],
      steps: [
        "Finish all 9 challenges.",
        "Prestige to start a new normal run. One player saw the catalogue only after this prestige.",
        "Clear all 4 catalogues until Final Chance unlocks. Leave Final Chance on the table.",
        "Answer the phone call. It opens the secret 5th catalogue. Earn more money to unlock each of its 3 tickets.",
        "Hit the jackpot on the last secret ticket: a map with only a Claim button. Claim it.",
        "Answer the second call: you know where headquarters is but lack the power to get there.",
        "Build souls in The Machine as for the True Ending. The main guide suggests max Scratch Luck, 200 to 250 souls, and cash for as many Final Chance tickets.",
        "Buy and scratch Final Chance until one wins, then press Claim yourself.",
        "Scratch everything that appears until the credits roll.",
      ] },
    death_1: { cat: "story", flag: "ending" }, death_2: { cat: "story", flag: "ending" },
    death_3: { cat: "story", flag: "ending" }, death_4: { cat: "story", flag: "ending" },
    "scratch final chance without dying": { cat: "story", flag: "ending" },
    "faithful servant": { cat: "story", flag: "ending" },
    "soul siphon": { cat: "story" },

    // Comes with normal progress.
    "take loan": { cat: "natural" }, "super jackpot": { cat: "natural" },
    "lucky ticket": { cat: "natural" }, "big win": { cat: "natural" }, "high level gambling": { cat: "natural" },
    "spend all the worlds money": { cat: "natural" }, "lucky cat": { cat: "natural" },
    "trash jackpot": { cat: "natural" }, "wizard": { cat: "natural" }, "time machine": { cat: "natural" },
    "idle game": { cat: "natural" }, "visit the night market": { cat: "natural" },
    "broken plates": { cat: "natural" }, "clicker minigame": { cat: "natural" },

    // Needs a deliberate setup or grind.
    "jackpot on first ticket": { cat: "setup" }, "bad kitty": { cat: "setup" },
    "win your job": { cat: "setup" }, "one of each please": { cat: "setup" },
    "winning streak": { cat: "setup" }, "skip a catalogue": { cat: "setup" },
    "nap time": { cat: "setup" }, "honest work": { cat: "setup" }, "workaholic": { cat: "setup" },
    "speedrun": { cat: "setup", flag: "ending" }, "walk-in-closet": { cat: "setup" },
    "max out skill tree": { cat: "setup" },

    "achievement hunter": { cat: "meta" },
  },
};
