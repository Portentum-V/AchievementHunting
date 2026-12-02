// Guide data for the Schedule I tracker. Researched against v0.4.7 "Special Customers"
// (Steam patch of October 9, 2026), the current build on December 2, 2026. Updates since July 2026:
// v0.4.6 gamepad support (July 31), v0.4.6f12 (August 7), v0.4.6f13 (August 14), v0.4.7 (October 9).
// Sources:
// - Steam patch notes for app 3164500 (https://store.steampowered.com/news/app/3164500):
//   v0.4.0 Rival Cartel (2025-08-27), v0.4.5 (2026-03-29), v0.4.6, v0.4.6f13, v0.4.7.
// - Schedule I Fandom wiki (https://schedule-1.fandom.com/wiki/...): Achievements, Quests,
//   Finishing_the_Job, The_Benzies_Family, Stranger, Hyland_Manor, Stan_Carney, Billy_Kramer,
//   Sam_Thompson, Pickpocketing, Money (net worth), Effects, Ingredients, Mixing, Mixing_Station,
//   Cocaine, Methamphetamine, Businesses, Graffiti.
// - Steam community guides (https://steamcommunity.com/sharedfiles/filedetails/?id=...):
//   3560037797 "A Cheesy Guide to 100% Achievements in Schedule I (v0.4.0)";
//   3451903580 "Schedule I: 100% Achievement & Basic Game Guide"; 3453249482 "100% Achievement
//   Schedule I [UPDATE]"; 3475639023 "SCHEDULE I ACHIEVEMENTS 100%".
// - Steam discussions (https://steamcommunity.com/app/3164500/discussions/1/...): net worth
//   599650671167343137, 599650671167369405, 599651127155254957, 599653731153253961,
//   830458962613709039, 591768102733108756, 591768102733142032; Master Chef 599648970674849461,
//   599648005874822404, 599652266084970235.
// - Sportskeeda, Finishing the Job (https://www.sportskeeda.com/esports/how-get-finishing-job-secret-achievement-schedule-1)
//   and Indian Dealer (https://www.sportskeeda.com/esports/how-complete-indian-dealer-achievement-schedule-1).
// - 3DJuegos, Finishing the Job (https://www.3djuegos.com/juegos/schedule-i/guias-y-trucos/como-derrotar-al-cartel-schedule-1-durante-mision-terminar-trabajo).
// - Switchblade Gaming rival cartel guide, checked against v0.4.5f2
//   (https://www.switchbladegaming.com/schedule-i/rival-guide/).
// - TheGameSlayer and PatchCrazy Indian Dealer guides, GamerBlurb pickpocket guide
//   (https://thegameslayer.com/guides/schedule-i-how-to-get-the-indian-dealer-achievement/,
//   https://patchcrazy.co.uk/schedule-1-how-to-complete-indian-dealer-achievement/,
//   https://gamerblurb.com/articles/schedule-1-pickpocket-guide).
// - Prima Games achievement guide (https://primagames.com/tips/schedule-1-complete-achievements-guide).
// Keys are lower-case Steam API names. Achievements without a tip show Steam's description.
window.GUIDE = {
  appid: "3164500",
  title: "Schedule I",
  titleAccent: "I",
  subtitle: "Achievement tracker, synced from Steam",
  credit: "Tips from the v0.4.x patch notes, the Schedule I Fandom wiki, four Steam community guides, Steam discussions, and guides from Sportskeeda, 3DJuegos, Switchblade Gaming, TheGameSlayer, PatchCrazy, GamerBlurb and Prima Games.",
  defaultStatus: "todo",
  colors: {
    light: { accent: "#0f7b4a", accent2: "#2a6db5" },
    dark: { accent: "#5fe0a0", accent2: "#88c0f8" },
  },
  flags: {
    grind: { label: "Long grind", tone: "accent" },
    host: { label: "Play solo or as host", tone: "accent2" },
  },
  highlight: { flag: "grind", label: "Long grinds left",
    note: "Bigwig, Magnate and the cartel war take the most hours. Work on them in parallel." },
  missables: "Only Left in the Dust is missable: a save that skips the prologue never awards it. The cartel truce does not lock out Finishing the Job, because you can text Thomas to call it off.",
  categories: [
    ["story", "Story and the cartel"],
    ["worth", "Net worth"],
    ["action", "One-off actions"],
    ["counter", "Counters"],
  ],
  achievements: {
    // Story and the cartel.
    complete_prologue: { cat: "story", missable: "Start of a new save: do not skip the prologue" },
    rv_destroyed: { cat: "story" },
    dealer_recruited: { cat: "story" },
    finishing_the_job: { cat: "story", flag: "grind", wide: true, missable: false,
      tip: ["Added in v0.4.0 Rival Cartel (August 2025). The quest \"Finishing the Job\" starts after Uptown unlocks: sleep once, then answer Uncle Nelson's call at a payphone. The ending is a bomb, not a gunfight.",
            "You need a hostile cartel. On a truced save you are capped to Northtown and Westville. The truce is not a lockout: text Thomas to call it off and the status turns hostile at once (wiki).",
            "Regions open one by one as each region's cartel influence drops: Westville, Downtown, Docks, Suburbia, Uptown. Influence shows per region in the Contacts app. Switchblade Gaming reports the next region opens below 300, from community numbers.",
            "Trap: do not sign every customer in a region before you cut its influence. The region's Benzies dealer only comes out for customers you have not converted, so he stops spawning and you lose a source of influence drops. Spray graffiti and take down the dealer first, then convert customers.",
            "Influence drops reported by Switchblade Gaming (not official): new customer about -75, graffiti -50 (each spot once, and only while hostile), won ambush -100, cartel dealer takedown -50 to -200 (its source contradicts itself). Since v0.4.3 you can also interrupt cartel goons tagging walls.",
            "Billy wants 20 cocaine, unmixed and packaged (baggies, jars or a brick all work). One wiki page adds \"moderate quality\". Bring Standard or better to be safe (uncertain).",
            "Kill the thief, do not knock him out: the wiki says a bat or frying pan knockout does not count. He carries an M1911. 3DJuegos recommends the pump shotgun (Stan, $7,500, Block Boss I) for a one-shot kill up close. The M1911 ($2,500, Enforcer I) or revolver ($1,000, Hustler III) also shoot.",
            "Update first: v0.4.6f13 fixed payphones that stopped working if you left the first call before it ended. On the current build, still listen to each call to the end.",
            "The bomb has a 45-second countdown. Walk back out of the tunnel before it blows. Five days later Ray texts that Hyland Manor is for sale at $250,000."],
      steps: [
        "Refuse Thomas's truce at the Taco Ticklers lot, or text him to call off an existing truce.",
        "Unlock Westville, Downtown, Docks, Suburbia and Uptown by lowering each region's cartel influence.",
        "After Uptown unlocks, sleep. Answer Uncle Nelson's payphone call.",
        "Have 20 packaged, unmixed cocaine in stock: from Salvador (see Magnate), or pickpocket it from Benzies dealers you knock out.",
        "Talk to Billy Kramer at the Koyama Chemical Company in Westville (across from the western Gas-Mart, next to the construction site) about explosives.",
        "Trade Billy 20 packaged, unmixed cocaine for the RDX.",
        "Pay Sam Thompson $10,000 cash during the day to dig the tunnel. The wiki places him at Thompson Construction & Demolition, Northtown, from about 11:45 to 16:30.",
        "Talk to Stan Carney at the warehouse about turning the RDX into a bomb.",
        "At night, kill the thief at the Docks. He wears a black beanie and black overalls over a blue shirt. A knockout followed by a drop into the water also kills him (v0.4.0 notes).",
        "Return to Stan for the bomb.",
        "Sleep if the tunnel is not ready yet. Enter the tunnel near Hyland Manor and plant the bomb.",
        "Get clear and wait out the 45-second countdown. The achievement pops at the explosion.",
      ] },

    // Net worth.
    businessman: { cat: "worth" },
    bigwig: { cat: "worth", flag: "grind", missable: false,
      tip: ["The check runs when you sleep. Several players got it only after sleeping on the day they crossed $1M, and some at about $1.3M. Watch the net worth shown on the save-select screen.",
            "What counts: the wiki lists the value of everything in your inventory and in storage. Console users report that cash and bank balance count too. Cash and product held by your dealers do not count, so collect from them before you sleep.",
            "Unsold product counts. Store high-value product on shelves instead of selling it at a discount.",
            "Sources disagree on whether properties and vehicles count. One player says yes. The wiki lists only inventory and storage. Do not plan around big purchases near a threshold.",
            "In co-op, several players report that only the host gets it. Play solo or host.",
            "If it does not pop: sleep once more, then save, quit and reload. One player says the unlock appeared after the Steam Cloud upload finished. Another guesses that quitting before the first sleep past $1M stopped it on that save (unconfirmed)."] },
    magnate: { cat: "worth", flag: "grind", wide: true, missable: false,
      tip: ["Same rules as Bigwig: net worth is checked when you sleep, dealer-held cash and product do not count, and co-op reports favour the host.",
            "Quirk: one player with $12M net worth got nothing until they held $10M in cash and slept. If it stalls above $10M, convert stock to cash and sleep.",
            "Cocaine is the main earner: base value $150 against $70 for meth and $35 for weed. One mixing step lifts it to $180-$228 a unit with any ingredient except Gasoline (wiki).",
            "Bricks versus loose product is disputed. The wiki says stock product in bricks for 10M. A 2025 Steam thread says bricks counted for far less and unpacking pushed one player from 5.9M to 10M. Check the save-select net worth before and after you unpack one stack.",
            "v0.4.7 added travelling customer groups (Hippies, Party Bus, Businessmen, Bikers) that buy large quantities of their favourite drug types. Use them to move bulk stock.",
            "v0.4.7 raised business laundering limits. The wiki lists $45,000 a day with all five businesses, including the new Hyland Medical. Laundering is not needed for net worth, since cash counts, but bank funds buy equipment.",
            "Achievements are not disabled by the developer console: the \"Cheesy Guide\" (v0.4.0) gets all three net worth achievements with changebalance 10000000 and a sleep. That is your choice to make."],
      steps: [
        "Go hostile with the cartel and unlock cocaine. Supplier Salvador Moreno needs the Docks unlocked, rank Enforcer I, and deals with Javier Perez or Mac Cooper until he texts you.",
        "Buy the Docks Warehouse and automate cocaine with botanists, chemists and handlers.",
        "Mix the cocaine with one high-value ingredient before you sell or store it.",
        "Arm your dealers to cut robbery losses. Collect their cash every day.",
        "Sell bulk stock to the travelling customer groups when they visit.",
        "Fill storage racks with finished product instead of selling all of it.",
        "Before each sleep, collect dealer cash and check the save-select net worth.",
      ] },

    // One-off actions.
    master_chef: { cat: "action", flag: "host", missable: false,
      tip: ["Worth = base x (1 + sum of effect multipliers). Bases: weed $35, meth $70, cocaine $150. A one-step mix on meth or cocaine clears $100 with no recipe luck.",
            "Recipe 1, cocaine: cocaine + Horse Semen = $228. The \"Cheesy Guide\" (v0.4.0) unlocked the achievement with exactly this mix. Every other single ingredient also gives $180 or more on cocaine, except Gasoline ($150) (wiki).",
            "Recipe 2, meth: meth + Horse Semen = $106 (Hustler III), meth + Addy = $101 (Hustler II), meth + Viagor = $102 (Hoodlum II). All ingredients come from Gas-Mart.",
            "These one-step mixes add only the ingredient's own effect, so they also work on saves with the v0.4.5 \"seeded mixing\" setting. Multi-step recipes from guides do not work on seeded saves.",
            "Make the mix yourself at a Mixing Station, solo or as host. Several co-op players got nothing while the host unlocked it. One player reports it pops when you take the product out of the station; another when you bag it. Do both.",
            "If you already own a $100+ product and never got it: mix a fresh batch, take it out, then save, quit and reload."] },
    indian_dealer: { cat: "action", missable: false,
      tip: ["Sell one cheap unit, then steal it back from the same customer right away. Use a cheap product: the higher an item's value, the smaller the green zone (wiki).",
            "Controls: crouch (Ctrl) behind the customer and press E. A bar with a moving arrow and green zones appears. Press Space when the arrow is on green. Since v0.4.6 the minigame also has a 'stop arrow' button, and an empty target shows 'Inventory empty'.",
            "Trick from TheGameSlayer: rest the mouse on a green zone and watch the arrow, so you can see where it will stop.",
            "Help from the wiki: the Sneaky effect enlarges the pickpocket success zones. Consume a product with Sneaky first, for example meth + Paracetamol.",
            "If you miss: the customer may fight, run, ignore you or call the police. A phone icon fills over their head before the police arrive. Run to your hideout out of sight, or hide in a large dumpster. Guides say you cannot pickpocket the same customer again once they are alerted, so move on to another customer.",
            "Risk: carry no other drugs when you try. If you get arrested, you lose the product on you.",
            "Do it away from police, and not after curfew. One setup from the \"Cheesy Guide\": sell to Chloe at the western Gas-Mart and pickpocket her from behind the counter."] },
    long_arm_of_the_law: { cat: "action" },
    rolling_in_style: { cat: "action" },

    // Counters.
    upstanding_citizen: { cat: "counter" },
    urban_artist: { cat: "counter" },
  },
};
