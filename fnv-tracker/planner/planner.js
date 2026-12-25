// Fallout: New Vegas build planner. Simulates a character level by level from the data in
// build-data.js: creation SPECIAL, traits, tags, a perk every two levels, implants, the
// Lonesome Road SPECIAL point, skill books, and how you spend skill points. Several builds
// can be kept and up to three compared on the charts. Everything saves in this browser.
//
// Rules the simulation uses (Fallout Wiki, checked by the fact-check of build-data.js):
// - Skill = 2 + 2 x governing SPECIAL + ceil(Luck / 2), +15 when tagged, plus traits, books
//   and spent points, capped at 100. The SPECIAL part follows SPECIAL changes later on.
// - Each level-up gives floor(10 + min(Int, 10) / 2) points, +1 on even levels when that
//   Intelligence is odd, then +2 after Educated. Int is permanent Intelligence (implants
//   count) at the moment of the level-up. Read from the game's level-up code (FalloutNV.exe
//   1.4.0.525, functions at 0x648BC0 and 0x648C10, perk entry point 10 for Educated);
//   iLevelUpSkillPointsBase is never read. You spend them before you pick that level's perk.
// - Books give +3, or +4 once Comprehension is taken. An implant needs a free slot: the
//   implant limit is base Endurance (Dr. Usanagi's INFO 14B057 compares the implants installed
//   with player.GetBaseActorValue Endurance). Creation, Intense Training and the Lonesome Road
//   point are base; implants and trait abilities such as Small Frame are permanent modifiers,
//   not base, so the Endurance implant never adds a slot.
// - Only unconditioned ability spells write permanent SPECIAL (ValueModifierEffect at 0x82CA50:
//   spell type 4 without the conditions flag). Hardcore needs, radiation, crippled limbs,
//   withdrawal, chems, alcohol and worn items change current SPECIAL only: they move dialogue
//   checks, never perk requirements or skill points.
// - Old World Blues gives Spineless (+1 Strength); the Sink Auto-Doc swaps it for Reinforced
//   Spine (+2). Both abilities carry a condition (HasPerk on their own perk), so their Strength is
//   current, not permanent: it counts for dialogue checks, like worn gear, never for perks.
// - Skill magazines add +10 to a skill for 60 s, +20 with Comprehension, 180 s with Retention
//   (the magazine records). Dialogue skill checks read the current skill, so they count there.
(() => {
  const B = window.BUILD;
  const host = document.querySelector("#plannerTab");
  if (!B || !host) return;
  const $ = s => host.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Perk art and in-game descriptions from build_perks.py (perks-data.js; icons/ stays local).
  const INFO = window.PERKINFO || {};
  const picon = (name, size) => INFO[name]?.icon ? `<img class="picon" src="${esc(INFO[name].icon)}" width="${size}" height="${size}" alt="" loading="lazy" onerror="this.remove()">` : "";
  const pdesc = name => INFO[name]?.desc || PERK_ALL[name]?.effect || "";
  const PERK_ALL = Object.fromEntries(B.perks.map(p => [p.name, p]));
  const SP = B.special;
  const KEYS = SP.map(s => s.key);
  const SNAME = Object.fromEntries(SP.map(s => [s.key, s.name]));
  const SKEY = Object.fromEntries(SP.map(s => [s.name.toLowerCase(), s.key]));
  const SKILLS = B.skills.map(s => s.name);
  const GOV = Object.fromEntries(B.skills.map(s => [s.name, s.gov]));
  const SHORT = Object.fromEntries(SKILLS.map(s => [s, { "Energy Weapons": "Energy", "Melee Weapons": "Melee", "Explosives": "Explos." }[s] || s]));
  const PERKS = B.perks.filter(p => p.kind === "level").sort((a, b) => a.name.localeCompare(b.name));
  // Perk categories, picked by hand from each perk's effect: what it mostly does for you.
  // Damage: damage, accuracy, criticals, combat AP. Survival: HP, DT, healing, radiation,
  // addiction, limbs. Utility: loot, carry weight, map, stealth, locks and hacking, crafting.
  // Growth: XP, skill points, SPECIAL, tags, books. Social: dialogue perks.
  const CAT_LIST = [["damage", "Damage"], ["survival", "Survival"], ["utility", "Utility"], ["growth", "Growth"], ["social", "Social"]];
  const CAT_OF = {};
  for (const [k, names] of Object.entries({
    damage: ["Heave, Ho!", "Hunter", "Rapid Reload", "Entomologist", "Run 'n Gun", "Bloody Mess", "Demolition Expert", "Gunslinger", "Shotgun Surgeon", "The Professional", "Commando", "Cowboy", "Quick Draw", "Super Slam!", "Finesse", "Math Wrath", "Miss Fortune", "Mister Sandman", "Mysterious Stranger", "Plasma Spaz", "Piercing Strike", "Pyromaniac", "Robotics Expert", "Sniper", "Splash Damage", "Unstoppable Force", "Center of Mass", "Purifier", "Action Boy/Action Girl", "Better Criticals", "Meltdown", "Weapon Handling", "Concentrated Fire", "Paralyzing Palm", "Grim Reaper's Sprint", "Ninja", "Laser Commander", "Slayer", "Nerves of Steel", "Light Touch", "And Stay Back", "Hobbler", "Grunt", "Sneering Imperialist", "Fight the Power!", "Eye for Eye", "Atomic!", "Implant GRX", "Certified Tech", "Ain't Like That Now", "Just Lucky I'm Alive"],
    survival: ["Cannibal", "Rad Child", "Ferocious Loyalty", "Lead Belly", "Toughness", "Rad Resistance", "Stonewall", "Animal Friend", "Nerd Rage!", "Fast Metabolism", "Ghastly Scavenger", "Hit the Deck", "Life Giver", "Adamantium Skeleton", "Chemist", "Light Step", "Chem Resistant", "Solar Powered", "Rad Absorption", "In Shining Armor", "Old World Gourmet", "Tribal Wisdom", "Them's Good Eatin'", "Irradiated Beauty", "Roughin' It", "Thought You Died"],
    utility: ["Friend of the Night", "Travel Light", "Fortune Finder", "Hand Loader", "Vigilant Recycler", "Living Anatomy", "Pack Rat", "Scrounger", "Strong Back", "Night Person", "Long Haul", "Silent Running", "Jury Rigging", "Computer Whiz", "Infiltrator", "Explorer", "Nuka Chemist", "Spray and Pray", "Junk Rounds", "Heavyweight", "Home on the Range", "Mile in Their Shoes", "Alertness", "Walker Instinct", "Tunnel Runner", "Burden to Bear", "Broad Daylight", "Mad Bomber"],
    growth: ["Intense Training", "Retention", "Swift Learner", "Comprehension", "Educated", "Here and Now", "Tag!", "Voracious Reader", "Lessons Learned"],
    social: ["Black Widow / Lady Killer", "Cherchez La Femme / Confirmed Bachelor", "Terrifying Presence"]
  })) for (const n of names) CAT_OF[n] = k;
  const catOf = name => CAT_OF[name] || "utility";
  const catChip = name => `<span class="cat cat-${catOf(name)}">${esc(Object.fromEntries(CAT_LIST)[catOf(name)])}</span>`;

  const PERK = Object.fromEntries(PERKS.map(p => [p.name, p]));
  const TRAIT = Object.fromEntries((B.traits || []).map(t => [t.name, t]));
  // Implants. The New Vegas Medical Clinic sells nine, and each takes a slot: the seven SPECIAL implants
  // (b.implants keys S to L) plus Sub-Dermal Armor (DT) and Monocyte Breeder (Regen), which raise no stat.
  // The four Old World Blues Sink implants take no slot, so the planner only lists them.
  const EXTRA_IMPL = ["DT", "Regen"];
  const IMPL_NAME = { DT: "Sub-Dermal Armor", Regen: "Monocyte Breeder" };
  const IMPLANTS = B.perks.filter(p => p.kind === "implant").map(p => {
    const m = String(p.effect || "").match(/^\+1 (\w+)$/);
    const key = m ? KEYS.find(k => SNAME[k] === m[1]) : /Sub-Dermal/.test(p.name) ? "DT" : /Monocyte/.test(p.name) ? "Regen" : null;
    return { p, key };
  });
  const IMPL_BY_NAME = Object.fromEntries(IMPLANTS.map(x => [x.p.name, x.key]));
  const BOOKS = {};
  for (const b of B.books) if (GOV[b.skill]) BOOKS[b.skill] = (BOOKS[b.skill] || 0) + 1;
  // Extra copies the Long 15 and Dry Wells mods place, from map/map-data.js: [skill, mod, place, copies].
  // The reading pace does not count them.
  const MOD_BOOKS = [["Barter","Dry Wells","Hunter's Lodge Basement (Dry Wells Lodge)",1],["Barter","Dry Wells","near Dry Wells Ranch House",1],["Barter","Long 15","Baker Education Center",1],["Barter","Long 15","near DRC 15, West",1],["Energy Weapons","Long 15","near Fort Westin",1],["Explosives","Long 15","Cima Cinder Mine",1],["Explosives","Long 15","near Cima Cinder Mine Camp",1],["Guns","Dry Wells","Dry Wells Administration Building (Dry Wells Ranch House)",1],["Lockpick","Dry Wells","Dan and Jan's Odds and Ends (Dry Wells Villa)",1],["Medicine","Dry Wells","Medicus Felix's Home (Dry Wells Crossroads)",1],["Melee Weapons","Long 15","Rainbow Wells Lava Tubes",1],["Repair","Long 15","Casa Stanton Worker Quarters (Hacienda Workers' Housing)",1],["Science","Dry Wells","Dry Wells Villa Suite",1],["Science","Long 15","Z-16 Intake Center (California State Route 127)",1],["Sneak","Dry Wells","Dry Wells Administration Building (Dry Wells Ranch House)",1],["Sneak","Long 15","near DRC 15, East",1],["Speech","Dry Wells","Dry Wells Bungalow (Dry Wells Crossroads)",1],["Speech","Long 15","Baker Town Hall Floor 2",2],["Speech","Long 15","Hawaiian King Motel Room 105",1],["Speech","Long 15","Hightower Mansion",1],["Survival","Dry Wells","near Dry Wells Villa",1],["Survival","Long 15","Baker Sewers Lower Level (Baker Main Street)",1],["Survival","Long 15","Cynthia's House (Baker Cemetery)",1]];
  const DLC_NAME = { DM: "Dead Money", HH: "Honest Hearts", OWB: "Old World Blues", LR: "Lonesome Road" };
  // The skill's book list under its chart: base game first, then each DLC, then the mod copies.
  const openBooks = new Set();
  function bookList(sk) {
    const order = ["", "DM", "HH", "OWB", "LR"];
    const own = B.books.filter(b => b.skill === sk).sort((x, y) => order.indexOf(x.dlc) - order.indexOf(y.dlc) || x.where.localeCompare(y.where));
    const mods = MOD_BOOKS.filter(m => m[0] === sk);
    const modN = mods.reduce((n, m) => n + m[3], 0);
    const n = own.length;
    const li = own.map(b => `<li><span class="bksrc">${b.dlc ? esc(DLC_NAME[b.dlc] || b.dlc) : "Base"}</span>${esc(b.where)}${b.missable ? ` <b class="bkmiss" title="${esc(String(b.missable))}">missable</b>` : ""}</li>`).join("")
      + mods.map(m => `<li class="bkmod"><span class="bksrc">${esc(m[1])} mod</span>${esc(m[2])}${m[3] > 1 ? ` (${m[3]} copies)` : ""}</li>`).join("");
    return `<details class="bk" data-skill="${esc(sk)}" ${openBooks.has(sk) ? "open" : ""}><summary title="+3 each, +4 each with Comprehension">${n} books: +${n * 3} (+${n * 4})${modN ? `, mods +${modN}` : ""}</summary><ul>${li}</ul></details>`;
  }

  // ---------- Builds ----------
  const LS = "fnv-build-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch { return {}; } };
  // hidden: perks you never want offered in the perk picker, for every build.
  let st = Object.assign({ builds: [], active: null, compare: [], colors: {}, hidden: [] }, load());
  // The reference tab shares this key; re-read before writing so neither tab loses the other's fields.
  const save = () => { const f = load(); for (const k of ["builds", "active", "compare", "colors", "goal", "pl", "hidden", "proj"]) f[k] = st[k]; try { localStorage.setItem(LS, JSON.stringify(f)); } catch {} };
  const uid = () => Math.random().toString(36).slice(2, 9);

  // A level-plan entry such as "Intense Training (Luck 6 to 7)" or "Action Boy/Girl" names a perk.
  function resolvePerk(name) {
    const n = String(name || "");
    if (PERK[n]) return { perk: n };
    const bare = n.replace(/\s*\(.*$/, "");
    const p = PERK[bare] || PERKS.find(x => x.name.startsWith(bare.split("/")[0]));
    if (!p) return null;
    const pick = { perk: p.name };
    const m = n.match(/\((\w+)/);
    if (p.name === "Intense Training" && m && SKEY[m[1].toLowerCase()]) pick.stat = SKEY[m[1].toLowerCase()];
    return pick;
  }

  function recommended() {
    const picks = {};
    for (const l of B.levelPlan || []) { const p = resolvePerk(l.perk); if (p) picks[l.level] = p; }
    return {
      id: uid(), name: "Recommended",
      special: { ...B.startPlan.special }, traits: [...(B.startPlan.traits || [])], tags: [...(B.startPlan.tags || [])],
      cap: 50, picks,
      // Assumed purchase levels: the Luck implant before the Strip casinos, the rest after the bans.
      implants: { S: 12, P: 12, E: 12, C: 12, I: 12, A: 12, L: 8 },
      divide: { ...(B.startPlan.divide || { level: 30, stat: "S" }) },
      spine: "reinforced",
      // Assumed reading pace: the share of all skill books read by each level. Edit it to match your run.
      books: { hold: true, pace: [[6, 15], [12, 40], [18, 65], [25, 85], [30, 100]] },
      alloc: { mode: "priority", order: ["Speech", "Science", "Guns", "Lockpick", "Repair", "Medicine", "Sneak", "Barter", "Survival", "Explosives", "Energy Weapons", "Melee Weapons", "Unarmed"], targets: {} },
    };
  }
  const without = (b, names, label) => {
    const c = JSON.parse(JSON.stringify(b));
    c.id = uid(); c.name = label;
    for (const [lv, p] of Object.entries(c.picks)) if (names.includes(p.perk)) delete c.picks[lv];
    return c;
  };
  // The previous plan: all 10 Intense Training ranks for the most permanent SPECIAL (build-data.js maxPlan).
  function maxSpecial() {
    const M = B.maxPlan, b = recommended();
    if (!M) return b;
    b.name = M.name; b.special = { ...M.special };
    if (M.divide) b.divide = { ...M.divide };
    b.picks = {};
    for (const l of M.levelPlan || []) { const p = resolvePerk(l.perk); if (p) b.picks[l.level] = p; }
    return b;
  }
  // The Skilled, Charisma 1 build (build-data.js skilledPlan): its own creation, traits, implants and perks.
  function skilled() {
    const M = B.skilledPlan, b = recommended();
    if (!M) return b;
    b.name = M.name; b.special = { ...M.special }; b.traits = [...M.traits];
    b.implants = { ...M.implants }; b.divide = { ...M.divide };
    b.picks = {};
    for (const l of M.levelPlan || []) { const p = resolvePerk(l.perk); if (p) b.picks[l.level] = p; }
    return b;
  }
  const PRESETS = {
    recommended: () => recommended(),
    maxSpecial: () => maxSpecial(),
    skilled: () => skilled(),
    noComp: () => without(recommended(), ["Comprehension"], "No Comprehension"),
    noEdu: () => without(recommended(), ["Educated"], "No Educated"),
    neither: () => without(recommended(), ["Comprehension", "Educated"], "Neither"),
    blank: () => { const b = recommended(); b.name = "Blank"; b.picks = {}; b.implants = {}; b.divide = null; return b; },
  };
  if (!st.builds.length) {
    st.builds = [PRESETS.recommended(), PRESETS.maxSpecial()];
    st.active = st.builds[0].id; st.compare = [st.builds[1].id];
  }
  const active = () => st.builds.find(b => b.id === st.active) || st.builds[0];

  // Up to three builds show on the charts: the active one first. Each keeps its color slot
  // while shown, so turning one off never repaints the others.
  function shown() {
    const ids = [active().id, ...st.compare.filter(id => id !== active().id && st.builds.some(b => b.id === id))].slice(0, 3);
    const used = new Set();
    for (const id of ids) if (st.colors[id] !== undefined && !used.has(st.colors[id])) used.add(st.colors[id]); else delete st.colors[id];
    for (const id of ids) if (st.colors[id] === undefined) { const free = [0, 1, 2].find(i => !used.has(i)); st.colors[id] = free; used.add(free); }
    return ids.map(id => st.builds.find(b => b.id === id));
  }

  // ---------- Simulation ----------
  // Skill points for the level-up to level L, before Educated (see the header comment).
  const ptsAt = (int, L) => { const x = Math.min(int, 10); return Math.floor(10 + x / 2) + (L % 2 === 0 && x % 2 === 1 ? 1 : 0); };
  const SPEC_LIMIT = { strength: "S", perception: "P", endurance: "E", charisma: "C", intelligence: "I", agility: "A", luck: "L" };
  // Perk slots: every even level from 2, or every level from 2 with a "perk every level" mod
  // (the iLevelsPerPerk game setting at 1). The build's perkEvery switch picks which.
  const perkStep = b => (b?.perkEvery ? 1 : 2);
  const isPerkLevel = (b, L) => L >= 2 && (L - 2) % perkStep(b) === 0;

  function simulate(b, pre = false) {
    const traits = (b.traits || []).map(t => TRAIT[t]).filter(Boolean);
    const cap = Math.min(b.cap || 50, ...traits.map(t => t.levelCap || 50));
    const sp = { ...b.special };
    // Base SPECIAL (GetBaseActorValue): creation, Intense Training and the Lonesome Road point.
    // Trait abilities and implants raise sp (permanent) but not base.
    const base0 = { ...b.special };
    for (const t of traits) for (const [k, n] of Object.entries(t.special || {})) sp[k] += n;
    const tags = new Set(b.tags);
    const traitSkill = Object.fromEntries(SKILLS.map(s => [s, traits.reduce((n, t) => n + (t.allSkills || 0) + (t.skills?.[s] || 0), 0)]));
    const spent = Object.fromEntries(SKILLS.map(s => [s, 0]));
    const bookPts = Object.fromEntries(SKILLS.map(s => [s, 0]));
    const read = Object.fromEntries(SKILLS.map(s => [s, 0]));
    const pickAt = name => Number(Object.keys(b.picks).find(l => b.picks[l]?.perk === name)) || 0;
    const eduAt = pickAt("Educated"), compAt = pickAt("Comprehension");
    const holdUntil = b.books?.hold && compAt ? compAt : 0;
    const pace = [[1, 0], ...(b.books?.pace || [])].filter(p => p[0] >= 1).sort((x, y) => x[0] - y[0]);
    const frac = L => {
      let prev = pace[0];
      for (const p of pace) { if (L <= p[0]) return prev[0] === p[0] ? p[1] / 100 : (prev[1] + (p[1] - prev[1]) * (L - prev[0]) / (p[0] - prev[0])) / 100; prev = p; }
      return prev[1] / 100;
    };
    const base = s => 2 + 2 * sp[GOV[s]] + Math.ceil(sp.L / 2);
    // Skilled stacking (Old World Blues): the trait's script adds +5 to every skill with ModActorValue
    // and never takes it back, and the Sink Auto-Doc psych eval can be repeated. Each re-pick adds +5.
    let skilledBonus = 0;
    const raw = s => base(s) + (tags.has(s) ? 15 : 0) + traitSkill[s] + skilledBonus + spent[s] + bookPts[s];
    const val = s => Math.max(0, Math.min(100, raw(s)));
    // A first pass without spending finds each skill's value from SPECIAL, tags, traits and books
    // alone, level by level. Foresight stops spending where those would push a skill past 100,
    // and the reserve below uses the pass to keep later perks' skill requirements reachable.
    const prePass = pre ? null : simulate(b, true);
    const ahead = prePass && b.alloc?.foresight !== false ? prePass.other : null;
    const sched = prePass ? reqSchedule(b.picks, prePass.rows) : [];
    const cum = prePass ? cumPoints(prePass.rows) : null;
    const target = s => Math.min(100, b.alloc?.targets?.[s] ?? 100);
    const room = s => ahead ? Math.max(0, 100 - ahead[s] - spent[s]) : Infinity;
    const ranks = {}, implants = new Set();
    let unspent = 0;
    const rows = [], problems = [];

    for (let L = 1; L <= cap; L++) {
      const row = { L, pts: 0, book: 0, events: [], unmet: [], pick: null };
      if (L >= 2) {
        const pts = ptsAt(sp.I, L) + (eduAt && eduAt < L ? 2 : 0);
        let left = pre ? 0 : pts;
        row.pts = pts;
        // First the skills the perks at this level and the next need, then the build's strategy.
        const need = {};
        for (const lv of [L, L + 1]) {
          const p = PERK[b.picks[lv]?.perk];
          for (const [k, n] of Object.entries(p?.req?.skills || {})) need[k] = Math.max(need[k] || 0, n);
        }
        for (const [k, n] of Object.entries(need)) if (k in spent) { const g = Math.max(0, Math.min(left, n - raw(k))); spent[k] += g; left -= g; }
        // Reserve: when later picks need more skill points than the levels between now and them
        // will earn, spend the shortfall now, earliest pick first. A plan that meets its
        // requirements without it never reaches this branch.
        if (sched.length && left > 0) {
          let deficit = 0;
          for (const e of sched) if (e.L >= L) {
            const rem = Object.entries(e.R).reduce((n, [k, v]) => n + Math.max(0, v - spent[k]), 0);
            deficit = Math.max(deficit, rem - (cum[e.L] - cum[L]));
          }
          let give = Math.min(left, deficit);
          for (const e of sched) {
            if (give <= 0) break;
            if (e.L < L) continue;
            for (const [k, v] of Object.entries(e.R)) { const g = Math.min(give, Math.max(0, v - spent[k])); spent[k] += g; give -= g; left -= g; }
          }
        }
        if (b.alloc?.mode === "even") {
          while (left > 0) {
            const c = SKILLS.filter(s => raw(s) < target(s) && room(s) > 0).sort((x, y) => raw(x) - raw(y))[0];
            if (!c) break;
            spent[c]++; left--;
          }
        } else {
          for (const s of b.alloc?.order || SKILLS) { if (!left) break; const g = Math.max(0, Math.min(left, target(s) - raw(s), room(s))); spent[s] += g; left -= g; }
        }
        unspent += left; row.unspent = left;
        row.spPre = { ...sp };
        row.skPre = Object.fromEntries(SKILLS.map(s => [s, val(s)]));
        // Each skill without any spent points: what no allocation can change at this level-up.
        row.fixed = Object.fromEntries(SKILLS.map(s => [s, raw(s) - spent[s]]));

        const pick = b.picks[L];
        if (pick && isPerkLevel(b, L)) {
          const p = PERK[pick.perk];
          row.pick = pick;
          if (!p) row.unmet.push("not a level-up perk");
          else {
            if (L < p.level) row.unmet.push(`needs level ${p.level}`);
            for (const [k, n] of Object.entries(p.req?.special || {})) if (sp[k] < n) row.unmet.push(`needs ${k} ${n}`);
            for (const [k, n] of Object.entries(p.req?.skills || {})) if (val(k) < n) row.unmet.push(`needs ${k} ${n}`);
            const mx = String(p.req?.other || "").match(/^(\w+) (?:below|less than) (\d+)/i);
            if (mx && SPEC_LIMIT[mx[1].toLowerCase()] && sp[SPEC_LIMIT[mx[1].toLowerCase()]] >= Number(mx[2])) row.unmet.push(`needs ${p.req.other.charAt(0).toLowerCase()}${p.req.other.slice(1)}`);
            if (mx && mx[1].toLowerCase() === "level" && L >= Number(mx[2])) row.unmet.push(`needs ${p.req.other.charAt(0).toLowerCase()}${p.req.other.slice(1)}`);
            ranks[p.name] = (ranks[p.name] || 0) + 1;
            if (ranks[p.name] > (p.ranks || 1)) row.unmet.push(`only ${p.ranks || 1} rank${(p.ranks || 1) > 1 ? "s" : ""}`);
            if (p.name === "Intense Training") {
              if (!pick.stat) row.unmet.push("pick a stat");
              else if (sp[pick.stat] >= 10) row.unmet.push(`${pick.stat} already 10`);
              else { sp[pick.stat]++; base0[pick.stat]++; }
            }
            if (p.name === "Tag!") {
              if (!pick.skill) row.unmet.push("pick a skill");
              else if (tags.has(pick.skill)) row.unmet.push(`${pick.skill} already tagged`);
              else tags.add(pick.skill);
            }
          }
          if (row.unmet.length) problems.push({ L, text: `${pick.perk}: ${row.unmet.join(", ")}` });
        }
      }
      // Stacked Skilled picks before your final traits: creation and Doc Mitchell's rebuild at level 1,
      // then the Sink psych evals. Final traits (b.traits) add their own +5 if they include Skilled.
      if (b.skilled?.on && L === 1 && Number(b.skilled.early ?? 2) > 0) {
        const n = Number(b.skilled.early ?? 2); skilledBonus += 5 * n;
        row.events.push(`Skilled stacking: ${n === 2 ? "creation and Doc Mitchell's rebuild" : "creation"}, +${5 * n} every skill`);
      }
      if (b.skilled?.on && Number(b.skilled.n ?? 1) > 0 && Number(b.skilled.level) === L) {
        const n = Number(b.skilled.n ?? 1); skilledBonus += 5 * n;
        row.events.push(`Skilled stacking: ${n} Sink psych eval${n > 1 ? "s" : ""}, +${5 * n} every skill`);
      }
      // Purchases during this level: implants, then the Lonesome Road point.
      for (const k of KEYS) if (Number(b.implants?.[k]) === L) {
        const limit = base0.E;
        if (implants.size + 1 > limit) { row.events.push(`${k} implant: no free slot (limit ${limit})`); problems.push({ L, text: `${SNAME[k]} implant: no free slot (Endurance limit ${limit})` }); continue; }
        if (sp[k] >= 10) { row.events.push(`${k} implant wasted: already 10`); problems.push({ L, text: `${SNAME[k]} implant wasted: already 10` }); continue; }
        implants.add(k); sp[k]++; row.events.push(`${k} implant`);
      }
      for (const k of EXTRA_IMPL) if (Number(b.implants?.[k]) === L) {
        const limit = base0.E;
        if (implants.size + 1 > limit) { row.events.push(`${IMPL_NAME[k]}: no free slot (limit ${limit})`); problems.push({ L, text: `${IMPL_NAME[k]} implant: no free slot (Endurance limit ${limit})` }); continue; }
        implants.add(k); row.events.push(`${IMPL_NAME[k]} implant`);
      }
      if (b.divide && Number(b.divide.level) === L) {
        if (sp[b.divide.stat] >= 10) problems.push({ L, text: "Divide Survivor point wasted: already 10" });
        else { sp[b.divide.stat]++; base0[b.divide.stat]++; row.events.push(`Divide Survivor +1 ${b.divide.stat}`); }
      }
      // Books read during this level, held until Comprehension when the build says so.
      if (!holdUntil || L >= holdUntil) {
        const per = compAt && compAt <= L ? 4 : 3;
        for (const s of SKILLS) {
          const want = Math.floor(frac(L) * (BOOKS[s] || 0) + 1e-9);
          while (read[s] < want) { read[s]++; bookPts[s] += per; row.book += per; }
        }
      }
      row.sp = { ...sp };
      row.skills = Object.fromEntries(SKILLS.map(s => [s, val(s)]));
      // The part of each skill that is not skill books: base, tags, traits and spent points.
      row.points = Object.fromEntries(SKILLS.map(s => [s, Math.min(row.skills[s], Math.max(0, raw(s) - bookPts[s]))]));
      row.total = SKILLS.reduce((n, s) => n + row.skills[s], 0);
      row.done = SKILLS.filter(s => row.skills[s] >= 100).length;
      rows.push(row);
    }
    if (pre) return { other: Object.fromEntries(SKILLS.map(s => [s, raw(s)])), rows };
    const last = rows[rows.length - 1];
    const over = SKILLS.reduce((n, s) => n + Math.max(0, raw(s) - 100), 0);
    const allAt = rows.find(r => r.done === SKILLS.length)?.L || null;
    const perkLevels = rows.filter(r => isPerkLevel(b, r.L)).map(r => r.L);
    const free = perkLevels.filter(l => !b.picks[l]);
    const checks = (B.checks || []).filter(c => (KEYS.includes(c.stat) ? last.sp[c.stat] : last.skills[c.stat]) >= c.value).length;
    // With boosts: worn gear plus the strongest chem for SPECIAL checks, a skill magazine for skill checks.
    const mag = compAt ? 20 : 10;
    const checksBoost = (B.checks || []).filter(c => {
      if (!KEYS.includes(c.stat)) return Math.min(100, last.skills[c.stat] + mag) >= c.value;
      const bf = boostFor(b, c.stat);
      return last.sp[c.stat] + bf.worn + bf.temp >= c.value;
    }).length;
    const open = PERKS.filter(p => p.level <= cap && Object.entries(p.req?.special || {}).every(([k, n]) => last.sp[k] >= n)
      && Object.entries(p.req?.skills || {}).every(([k, n]) => last.skills[k] >= n)).length;
    const targetsMet = SP.filter(s => last.sp[s.key] >= s.target).length;
    return { b, cap, rows, last, allAt, over, unspent, free, problems, checks, checksBoost, mag, open, targetsMet, implants: implants.size, implantLimit: base0.E, booksRead: Object.values(read).reduce((a, c) => a + c, 0), preRows: prePass.rows };
  }

  // ---------- Skill requirements as deadlines ----------
  // Points are fungible across levels: a point earned at level 6 can go into any skill, so a perk
  // at level 20 can draw on every level-up from 2 to 20. Each pick with a skill requirement is a
  // deadline; R holds the points each skill must have received by then, on top of what SPECIAL,
  // tags, traits and books give without spending (row.fixed from the no-spending pass).
  function reqSchedule(picks, preRows) {
    const at = Object.fromEntries(preRows.map(r => [r.L, r]));
    const R = {}, out = [];
    for (const L of Object.keys(picks).map(Number).sort((x, y) => x - y)) {
      const p = PERK[picks[L]?.perk], r = at[L];
      if (!p || !r?.fixed || L < 2) continue;
      let any = false;
      for (const [k, n] of Object.entries(p.req?.skills || {})) if (k in r.fixed) { R[k] = Math.max(R[k] || 0, n - r.fixed[k]); any = true; }
      if (any) out.push({ L, R: { ...R } });
    }
    return out;
  }
  // Skill points earned through each level (level-ups 2 to L).
  function cumPoints(preRows) {
    const cum = { 1: 0 };
    let n = 0;
    for (const r of preRows) { n += r.pts || 0; cum[r.L] = n; }
    return cum;
  }
  // Can some allocation meet every pick's skill requirements? Earliest deadline first is optimal
  // here: points earned by a deadline must cover every requirement due by then.
  function reqFeasible(picks, preRows) {
    const cum = cumPoints(preRows);
    for (const e of reqSchedule(picks, preRows)) {
      const need = Object.values(e.R).reduce((n, v) => n + Math.max(0, v), 0);
      if (need > cum[e.L]) return { ok: false, L: e.L, short: need - cum[e.L] };
    }
    return { ok: true };
  }

  // ---------- Charts ----------
  // One line per shown build, colors from the validated categorical slots 1-3.
  const COLOR = i => `var(--s${i + 1})`;
  let hoverL = null;
  // bands: [{ lo, hi, fill, opacity }] areas drawn under the lines; hlines: [{ v, cls }] across the plot.
  function lineChart({ w, h, cap, yMax, yTicks, series, pad = { l: 34, r: 10, t: 10, b: 20 }, labelEnds = false, mini = false, bands = [], hlines = [], defs = "" }) {
    const X = L => pad.l + (w - pad.l - pad.r) * (L - 1) / Math.max(1, cap - 1);
    const Y = v => pad.t + (h - pad.t - pad.b) * (1 - v / yMax);
    let g = defs ? `<defs>${defs}</defs>` : "";
    for (const b of bands) {
      const top = b.hi.map((v, i) => `${X(i + 1).toFixed(1)},${Y(v).toFixed(1)}`);
      const bot = b.lo.map((v, i) => `${X(i + 1).toFixed(1)},${Y(v).toFixed(1)}`).reverse();
      g += `<polygon class="band" points="${[...top, ...bot].join(" ")}" fill="${b.fill}" fill-opacity="${b.opacity ?? 1}"/>`;
    }
    for (const t of yTicks) g += `<line class="grid" x1="${pad.l}" x2="${w - pad.r}" y1="${Y(t)}" y2="${Y(t)}"/><text class="tick" x="${pad.l - 4}" y="${Y(t) + 3}" text-anchor="end">${t}</text>`;
    const xt = mini ? [1, cap] : [1, 10, 20, 30, 40, 50].filter(x => x <= cap);
    for (const t of xt) g += `<text class="tick" x="${X(t)}" y="${h - 4}" text-anchor="middle">${t}</text>`;
    g += `<line class="axis" x1="${pad.l}" x2="${w - pad.r}" y1="${Y(0)}" y2="${Y(0)}"/>`;
    for (const l of hlines) g += `<line class="${l.cls || "ceil"}" x1="${pad.l}" x2="${w - pad.r}" y1="${Y(l.v)}" y2="${Y(l.v)}"/>`;
    for (const s of series) {
      const d = s.values.map((v, i) => `${i ? "L" : "M"}${X(i + 1).toFixed(1)},${Y(v).toFixed(1)}`).join("");
      g += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      if (s.mark) g += `<circle cx="${X(s.mark)}" cy="${Y(s.values[s.mark - 1])}" r="4" fill="${s.color}" stroke="var(--panel)" stroke-width="2"/>`;
      if (labelEnds && s.label) g += `<text class="endlabel" x="${w - pad.r - 2}" y="${Y(s.values[s.values.length - 1]) + (s.dy || 0)}" text-anchor="end">${esc(s.label)}</text>`;
    }
    g += `<line class="xh" x1="0" x2="0" y1="${pad.t}" y2="${h - pad.b}" visibility="hidden"/>`;
    return { svg: `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" tabindex="0" data-cap="${cap}" data-pl="${pad.l}" data-pr="${pad.r}" data-w="${w}">${g}</svg>`, X };
  }

  function renderCharts(sims) {
    const cap = Math.max(...sims.map(s => s.cap));
    const pad = v => Array.from({ length: cap }, (_, i) => v[Math.min(i, v.length - 1)]);
    // Headline: total skill points (13 skills x 100 = 1300) by level, one line per build.
    const series = sims.map((s, i) => ({
      color: COLOR(st.colors[s.b.id]), values: pad(s.rows.map(r => r.total)), mark: s.allAt || null,
      label: `${s.b.name}: ${s.allAt ? "all 100 at " + s.allAt : 1300 - s.last.total + " short"}`, dy: i * 13 - (sims.length - 1) * 6,
    }));
    const main = lineChart({ w: 860, h: 250, cap, yMax: 1300, yTicks: [0, 325, 650, 975, 1300], series, pad: { l: 40, r: 12, t: 12, b: 20 } });
    $("#chartTotal").innerHTML = main.svg;
    // Small multiples: one panel per skill, 0 to 100, the same builds in the same colors.
    // Under the active build's line, two bands split the skill: points (base, tags, traits and spent
    // points) filled, and skill books hatched above them. The dashed line is 100 less every book's
    // value: spend points up to it, and the books carry the skill the rest of the way.
    const A = sims[0], ac = COLOR(st.colors[A.b.id]);
    const per = Object.values(A.b.picks || {}).some(p => p?.perk === "Comprehension") ? 4 : 3;
    $("#chartSkills").innerHTML = SKILLS.map(sk => {
      const ss = sims.map(s => ({ color: COLOR(st.colors[s.b.id]), values: pad(s.rows.map(r => r.skills[sk])) }));
      const pts = pad(A.rows.map(r => r.points[sk])), tot = pad(A.rows.map(r => r.skills[sk]));
      const ceil = 100 - (BOOKS[sk] || 0) * per;
      const pid = "bk-" + sk.replace(/\W/g, "");
      const defs = `<pattern id="${pid}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="${ac}" fill-opacity=".12"/><line x1="0" y1="0" x2="0" y2="5" stroke="${ac}" stroke-width="2" stroke-opacity=".75"/></pattern>`;
      const bands = [{ lo: pts.map(() => 0), hi: pts, fill: ac, opacity: .28 }, { lo: pts, hi: tot, fill: `url(#${pid})` }];
      // One "100 at" number per build, each keyed by its line color.
      const hits = sims.map(s => `<span class="hit"><i style="background:${COLOR(st.colors[s.b.id])}"></i>${s.rows.find(r => r.skills[sk] >= 100)?.L ?? "-"}</span>`).join("");
      return `<figure class="mini" data-skill="${esc(sk)}"><figcaption><b title="${esc(sk)}">${esc(SHORT[sk])}</b> <span title="Level it reaches 100, per build">100 at ${hits}</span></figcaption>
        ${lineChart({ w: 220, h: 96, cap, yMax: 100, yTicks: [0, 100], series: ss, pad: { l: 24, r: 6, t: 6, b: 16 }, mini: true, bands, defs, hlines: [{ v: ceil }] }).svg}
        <div class="ceilnote" title="${esc(`${BOOKS[sk] || 0} books at +${per} each make ${(BOOKS[sk] || 0) * per} points. Mod copies are not counted.`)}">Points to <b>${ceil}</b>, then ${BOOKS[sk] || 0} books (+${(BOOKS[sk] || 0) * per})</div>${bookList(sk)}</figure>`;
    }).join("");
    $("#legend").innerHTML = sims.map(s => `<span class="key"><i style="background:${COLOR(st.colors[s.b.id])}"></i><b>${esc(s.b.name)}</b>
      ${s.allAt ? `all 100 at level ${s.allAt}` : `${1300 - s.last.total} points short at level ${s.cap}`}</span>`).join("");
    hoverL = null;
  }

  // The crosshair snaps to the nearest level on every chart at once; the tooltip lists every build.
  function hover(svg, clientX) {
    const r = svg.getBoundingClientRect();
    const w = Number(svg.dataset.w), pl = Number(svg.dataset.pl), pr = Number(svg.dataset.pr), cap = Number(svg.dataset.cap);
    const x = (clientX - r.left) * w / r.width;
    return Math.max(1, Math.min(cap, Math.round(1 + (x - pl) / (w - pl - pr) * (cap - 1))));
  }
  function showHover(L, svg, sims) {
    hoverL = L;
    for (const s of host.querySelectorAll("#chartTotal svg, #chartSkills svg")) {
      const w = Number(s.dataset.w), pl = Number(s.dataset.pl), pr = Number(s.dataset.pr), cap = Number(s.dataset.cap);
      const x = pl + (w - pl - pr) * (L - 1) / Math.max(1, cap - 1);
      const xh = s.querySelector(".xh"); xh.setAttribute("x1", x); xh.setAttribute("x2", x); xh.setAttribute("visibility", "visible");
    }
    const tip = $("#tip");
    tip.replaceChildren();
    const skill = svg.closest(".mini")?.dataset.skill;
    const head = document.createElement("div"); head.className = "th";
    head.textContent = `Level ${L}` + (skill ? `: ${skill}` : ": total skill points");
    tip.append(head);
    for (const s of sims) {
      const r = s.rows[Math.min(L, s.rows.length) - 1];
      const line = document.createElement("div"); line.className = "tr";
      const key = document.createElement("i"); key.style.background = COLOR(st.colors[s.b.id]);
      const v = document.createElement("b"); v.textContent = skill ? `${r.skills[skill]} (${r.points[skill]} points, ${r.skills[skill] - r.points[skill]} books)` : `${r.total} / 1300`;
      const n = document.createElement("span"); n.textContent = s.b.name;
      line.append(key, v, n);
      tip.append(line);
    }
    const box = svg.getBoundingClientRect(), hb = host.getBoundingClientRect();
    tip.style.left = Math.min(hb.width - 220, Math.max(0, box.left - hb.left + box.width * (L - 1) / Math.max(1, Number(svg.dataset.cap) - 1))) + "px";
    tip.style.top = (box.top - hb.top + box.height + 4) + "px";
    tip.hidden = false;
  }
  function hideHover() {
    $("#tip").hidden = true;
    for (const xh of host.querySelectorAll(".xh")) xh.setAttribute("visibility", "hidden");
  }

  // ---------- Panels ----------
  function renderBuilds(sims) {
    const show = new Set(sims.map(s => s.b.id));
    $("#builds").innerHTML = st.builds.map(b => `<span class="bchip ${b.id === active().id ? "on" : ""}">
        <button data-act="select" data-id="${b.id}">${show.has(b.id) ? `<i style="background:${COLOR(st.colors[b.id])}"></i>` : ""}${esc(b.name)}</button>
        ${b.id === active().id ? "" : `<label title="Show on the charts (up to three)"><input type="checkbox" data-act="compare" data-id="${b.id}" ${show.has(b.id) ? "checked" : ""}>chart</label>`}
      </span>`).join("") +
      `<span class="bacts"><select data-act="preset" aria-label="New build from a preset"><option value="">New build...</option>
        <option value="recommended">Recommended plan</option><option value="maxSpecial">Max SPECIAL (10 Intense Training)</option><option value="skilled">Skilled, Charisma 1 (tier-list perks)</option><option value="noComp">Without Comprehension</option>
        <option value="noEdu">Without Educated</option><option value="neither">Without both</option><option value="blank">Blank (start plan only)</option></select>
        <button class="btn" data-act="dup">Duplicate</button><button class="btn" data-act="rename">Rename</button>
        <button class="btn" data-act="delete" ${st.builds.length < 2 ? "disabled" : ""}>Delete</button></span>`;
  }

  function renderCompare(sims) {
    const row = s => `<tr><td><i class="sw" style="background:${COLOR(st.colors[s.b.id])}"></i><b>${esc(s.b.name)}</b></td>
      <td class="num">${s.allAt ? `<b>${s.allAt}</b>` : `<span class="bad">! ${1300 - s.last.total} short at ${s.cap}</span>`}</td>
      <td class="num">${s.problems.length ? `<span class="bad">! ${s.problems.length}</span>` : `<span class="good">none</span>`}</td>
      <td class="num">${s.free.length}</td><td class="num">${s.over + s.unspent}</td>
      <td class="num">${s.targetsMet} / 7</td><td class="num">${s.checks} / ${(B.checks || []).length}</td>
      <td class="num">${s.checksBoost < (B.checks || []).length ? `<span class="bad">! ${s.checksBoost}</span>` : s.checksBoost} / ${(B.checks || []).length}</td><td class="num">${s.open} / ${PERKS.length}</td>
      <td class="mono">${KEYS.map(k => `${k}${s.last.sp[k]}`).join(" ")}</td></tr>`;
    $("#compare").innerHTML = `<thead><tr><th>Build</th><th class="num">All skills 100 at</th><th class="num">Problems</th><th class="num">Free perk slots</th>
      <th class="num" title="Points past 100 plus points with nowhere to go">Wasted points</th><th class="num">SPECIAL at target</th><th class="num" title="Dialogue checks the final permanent SPECIAL and skills pass; chems and worn items can cover more">Checks without boosts</th>
      <th class="num" title="Adds your worn gear and the strongest chem to SPECIAL checks, and a skill magazine (+10, +20 with Comprehension) to skill checks">Checks with boosts</th>
      <th class="num" title="Level-up perks whose requirements the final character meets">Perks open</th><th>Final SPECIAL</th></tr></thead><tbody>${sims.map(row).join("")}</tbody>`;
  }

  function renderEditor(s) {
    const b = s.b;
    const used = KEYS.reduce((n, k) => n + b.special[k], 0);
    const traitOpts = cur => `<option value="">none</option>` + Object.keys(TRAIT).map(t => `<option ${t === cur ? "selected" : ""}>${esc(t)}</option>`).join("");
    const skillOpts = cur => SKILLS.map(k => `<option ${k === cur ? "selected" : ""}>${esc(k)}</option>`).join("");
    const statOpts = cur => KEYS.map(k => `<option value="${k}" ${k === cur ? "selected" : ""}>${esc(SNAME[k])}</option>`).join("");
    $("#editor").innerHTML = `
      <section><h3>Creation <small class="${used === 40 ? "" : "bad"}">${used} of 40 points${used === 40 ? "" : " (must be 40)"}</small></h3>
        <div class="spec">${KEYS.map(k => `<label title="${esc(SNAME[k])}"><span>${k}</span>
          <button data-act="sp" data-k="${k}" data-d="-1" ${b.special[k] <= 1 ? "disabled" : ""}>-</button><b>${b.special[k]}</b>
          <button data-act="sp" data-k="${k}" data-d="1" ${b.special[k] >= 10 || used >= 40 ? "disabled" : ""}>+</button></label>`).join("")}</div>
        <div class="row2"><label>Trait 1 <select data-act="trait" data-i="0">${traitOpts(b.traits[0])}</select></label>
          <label>Trait 2 <select data-act="trait" data-i="1">${traitOpts(b.traits[1])}</select></label>
          <label>Level cap <select data-act="cap">${[30, 35, 40, 45, 50].map(c => `<option ${c === b.cap ? "selected" : ""}>${c}</option>`).join("")}</select></label>
          <label title="For a mod that sets the iLevelsPerPerk game setting to 1"><input type="checkbox" data-act="perkEvery" ${b.perkEvery ? "checked" : ""}> Perk every level</label></div>
        <div class="note">${b.traits.filter(Boolean).map(t => `${esc(t)}: ${esc(TRAIT[t]?.effect)}`).join(" ") || "No traits."} The cap is 30 plus 5 per story DLC.
          ${b.perkEvery ? "Perk every level: a slot at every level from 2, as with a mod that sets iLevelsPerPerk to 1. Turning it off drops the picks on odd levels." : "A perk comes every even level, as in the vanilla game."}</div>
        <div class="row2"><label title="Old World Blues glitch"><input type="checkbox" data-act="skilledOn" ${b.skilled?.on ? "checked" : ""}> Skilled stacking glitch</label>
          ${b.skilled?.on ? (() => { const e = Number(b.skilled.early ?? 2), n = Number(b.skilled.n ?? 1); return `<label>picks at level 1 <select data-act="skilledE">${[0, 1, 2].map(v => `<option value="${v}" ${v === e ? "selected" : ""}>${["none", "creation", "creation + Doc Mitchell"][v]}</option>`).join("")}</select></label>
          <label>Sink psych evals <input type="number" min="0" max="20" data-act="skilledN" value="${n}"></label>
          <label>at level <input type="number" min="1" max="50" data-act="skilledL" value="${b.skilled.level}"></label>
          <span class="note">+${5 * (e + n)} to every skill, on top of your final traits</span>`; })() : ""}</div>
        <div class="note">A glitch, and only without YUP. Skilled's script adds +5 to every skill and nothing takes it back, so every pick of Skilled adds 5 more.
          Pick it at creation, again in Doc Mitchell's Rebuild Character menu before you leave his house, and again on each psych eval at the Big MT Sink Auto-Doc. Then pick your real traits last; dropping Skilled also drops its -10% XP.
          YUP (Yukichigai Unofficial Patch), in the Viva New Vegas bug-fix list, fixes it, according to the Fallout Wiki. The wiki counts three picks; the vanilla files put no limit on psych evals.</div>
        <div class="row2">${[0, 1, 2].map(i => `<label>Tag ${i + 1} <select data-act="tag" data-i="${i}">${skillOpts(b.tags[i])}</select></label>`).join("")}</div>
      </section>
      <section><h3>Old World Blues <small>${esc(spineOf(b).name)}${spineOf(b).n ? ` +${spineOf(b).n} Strength for checks` : ""}</small></h3>
        <div class="row2"><label>Spine <select data-act="spine">${Object.entries(SPINE).map(([v, x]) => `<option value="${v}" ${spineOf(b) === x ? "selected" : ""}>${esc(x.name)}${x.n ? ` (+${x.n} Strength)` : ""}</option>`).join("")}</select></label></div>
        <div class="note">Old World Blues gives Spineless; the Sink Auto-Doc swaps it for Reinforced Spine. Their Strength counts for dialogue checks, as worn gear does, but not for perk requirements: the game applies it only while you have the perk, so it never becomes permanent SPECIAL.</div>
      </section>
      <section><h3>Lonesome Road <small>implants: ${s.implants} of ${s.implantLimit} slots; pick them in the Implants section</small></h3>
        <div class="row2"><label><input type="checkbox" data-act="divide" ${b.divide ? "checked" : ""}> Divide Survivor</label>
          ${b.divide ? `<label>at level <input type="number" min="1" max="50" data-act="divideL" value="${b.divide.level}"></label>
          <label>into <select data-act="divideS">${statOpts(b.divide.stat)}</select></label>` : ""}</div>
        <div class="note">Divide Survivor, the Lonesome Road reward, adds 1 to a base SPECIAL stat at the level you finish the DLC. Into Endurance, it also adds an implant slot.</div>
      </section>
      <section><h3>Skill books <small>${s.booksRead} of ${Object.values(BOOKS).reduce((a, c) => a + c, 0)} read by level ${s.cap}</small></h3>
        <label class="inline"><input type="checkbox" data-act="hold" ${b.books?.hold ? "checked" : ""}> Hold every book until Comprehension</label>
        <div class="row2">${(b.books?.pace || []).map((p, i) => `<label>by level <input type="number" min="1" max="50" data-act="paceL" data-i="${i}" value="${p[0]}">
          read <input type="number" min="0" max="100" data-act="paceP" data-i="${i}" value="${p[1]}">%</label>`).join("")}</div>
        <div class="note">Your reading pace is an assumption: the share of all ${Object.values(BOOKS).reduce((a, c) => a + c, 0)} books (fixed copies plus the Old World Blues recipes) read by each level. Edit it to match your run.</div>
      </section>`;
    $("#spend").innerHTML = `
      <section>
        <div class="row2"><label>Strategy <select data-act="mode"><option value="priority" ${b.alloc?.mode !== "even" ? "selected" : ""}>Priority order</option>
          <option value="even" ${b.alloc?.mode === "even" ? "selected" : ""}>Lowest skill first</option></select></label>
          <label title="Stop spending on a skill where later books, SPECIAL and tags will carry it to 100"><input type="checkbox" data-act="foresight" ${b.alloc?.foresight !== false ? "checked" : ""}> Spend with foresight</label></div>
        <div class="note">Each level first pays for the skill requirements of the perks you take at that level and the next. When a later perk needs more points than the levels before it will earn, the shortfall is spent early, earliest perk first. With foresight, no point is spent where a later book or SPECIAL raise would push the skill past 100.</div>
        ${b.alloc?.mode === "even" ? "" : `<ol class="order">${(b.alloc?.order || SKILLS).map((k, i, a) => `<li><span>${esc(k)}</span>
          <button data-act="up" data-i="${i}" ${i ? "" : "disabled"} aria-label="Raise ${esc(k)}">^</button>
          <button data-act="down" data-i="${i}" ${i < a.length - 1 ? "" : "disabled"} aria-label="Lower ${esc(k)}">v</button>
          <input type="number" min="0" max="100" data-act="target" data-k="${esc(k)}" value="${b.alloc?.targets?.[k] ?? 100}" title="Stop at"></li>`).join("")}</ol>`}
      </section>`;
  }

  // ---------- Gear ----------
  // Items with SPECIAL effects, from ../items/items-data.js (build_items.py). Worn gear and chems
  // pass dialogue checks (they read current SPECIAL) but never perk requirements.
  const ITEMS = window.ITEMS?.items || [];
  const spKey = av => SKEY[String(av || "").toLowerCase()];
  // Gear lists leave out items with no known source (cut content).
  const obtainable = i => { const w = i.where || {}; return !!(w.places?.length || w.carriers?.length || w.vendors?.length || w.containers || w.leveled || w.quest); };
  const GEAR = ITEMS.filter(i => obtainable(i) && (i.effects || []).some(e => e.kind === "worn" && spKey(e.av) && e.mag > 0));
  // A consumed SPECIAL effect without a duration restores damage (it cannot raise a stat past its base), so only timed effects count as boosts.
  const CHEMS = ITEMS.filter(i => obtainable(i) && i.type === "aid" && (i.effects || []).some(e => e.kind === "consumed" && spKey(e.av) && e.mag > 0 && e.dur > 0));
  const ITEM = Object.fromEntries(ITEMS.map(i => [i.id, i]));
  const gearMag = (i, k) => (i.effects || []).filter(e => e.kind === "worn" && spKey(e.av) === k && !e.cond).reduce((n, e) => n + e.mag, 0);
  const chemMag = (i, k) => Math.max(0, ...(i.effects || []).filter(e => e.kind === "consumed" && spKey(e.av) === k && e.dur > 0).map(e => e.mag));
  // The build's loadout: worn bonus per stat, and any two items that share a body slot.
  function loadout(b) {
    const items = (b.gear || []).map(id => ITEM[id]).filter(Boolean);
    const worn = Object.fromEntries(KEYS.map(k => [k, items.reduce((n, i) => n + gearMag(i, k), 0)]));
    const bySlot = {};
    for (const i of items) for (const sl of i.apparel?.slots || []) (bySlot[sl] ||= []).push(i.name);
    const clash = Object.entries(bySlot).filter(([, n]) => n.length > 1);
    return { items, worn, clash };
  }
  const bestChem = k => CHEMS.map(i => ({ i, m: chemMag(i, k) })).sort((a, b) => b.m - a.m)[0];
  // The Old World Blues spine: an always-on Strength bonus for checks only (see the notes at the top).
  // A build without the setting gets Spineless, which the DLC gives everyone.
  const SPINE = { none: { n: 0, name: "no spine perk" }, spineless: { n: 1, name: "Spineless" }, reinforced: { n: 2, name: "Reinforced Spine" } };
  const spineOf = b => SPINE[b?.spine] || SPINE.spineless;
  // Boost per stat for dialogue checks: your loadout plus the strongest chem, and the spine for
  // Strength. Without item data, the summary table in build-data.js stands in for gear and chems.
  function boostFor(b, k) {
    let r;
    if (!ITEMS.length) r = { worn: BOOST[k]?.worn || 0, temp: BOOST[k]?.temp || 0, wornWhat: BOOST[k]?.wornWhat || "", tempWhat: BOOST[k]?.tempWhat || "" };
    else {
      const lo = loadout(b), c = bestChem(k);
      r = { worn: lo.worn[k], temp: c?.m || 0, wornWhat: lo.worn[k] ? "your gear" : "no gear in your loadout", tempWhat: c ? c.i.name : "no chem" };
    }
    const sp = spineOf(b);
    if (k === "S" && sp.n) { r.worn += sp.n; r.wornWhat = `${r.wornWhat}, ${sp.name} +${sp.n}`; }
    return r;
  }
  const itemIcon = i => i.icon ? `<img class="picon" src="../items/${esc(i.icon)}" width="32" height="32" alt="" loading="lazy" onerror="this.remove()">` : "";
  const whereShort = w => [w?.places?.[0], w?.carriers?.length ? "carried by " + w.carriers[0] : "", w?.vendors?.length ? "sold by " + w.vendors[0] : "", w?.leveled ? "random loot" : ""].filter(Boolean).slice(0, 2).join("; ");
  function renderGear(s) {
    const el = document.getElementById("gear");
    if (!el) return;
    if (!ITEMS.length) { el.innerHTML = `<p class="note">No item data. Run <code>py -I fnv-tracker/items/build_items.py</code> to list gear here.</p>`; return; }
    const b = s.b, lo = loadout(b), mine = new Set(b.gear || []);
    const head = `<div class="gearsum"><b>Your loadout:</b> ${KEYS.filter(k => lo.worn[k]).map(k => `<span class="req ok">${k} +${lo.worn[k]}</span>`).join("") || `<span class="muted">nothing worn yet; tick items below</span>`}
      ${lo.clash.length ? `<span class="bad">! Same slot: ${lo.clash.map(([sl, n]) => `${esc(sl)} (${esc(n.join(", "))})`).join("; ")}</span>` : ""}
      <span class="note">Worn gear and chems count for dialogue checks, never for perk requirements. The ladder above uses this loadout plus the strongest chem.</span></div>`;
    const blocks = KEYS.map(k => {
      const gear = GEAR.filter(i => gearMag(i, k) > 0 || (i.effects || []).some(e => e.kind === "worn" && spKey(e.av) === k && e.mag > 0))
        .sort((x, y) => gearMag(y, k) - gearMag(x, k) || (x.dlc ? 1 : 0) - (y.dlc ? 1 : 0) || x.name.localeCompare(y.name));
      const chems = CHEMS.filter(i => chemMag(i, k) > 0).sort((x, y) => chemMag(y, k) - chemMag(x, k) || x.name.localeCompare(y.name)).slice(0, 4);
      const rows = gear.map(i => {
        const cond = (i.effects || []).find(e => e.kind === "worn" && spKey(e.av) === k && e.cond);
        return `<li><label><input type="checkbox" data-act="gear" data-id="${esc(i.id)}" ${mine.has(i.id) ? "checked" : ""}>
          ${itemIcon(i)}<span><b>${esc(i.name)}</b> <span class="req ok">+${gearMag(i, k) || (cond ? cond.mag : 0)}${cond ? "*" : ""}</span>
          ${(i.apparel?.slots || []).length ? `<span class="tag">${esc(i.apparel.slots.join(", "))}</span>` : ""}${i.dlc ? `<span class="tag">${esc(i.dlc)}</span>` : ""}${i.apparel?.power ? `<span class="tag">power armor</span>` : ""}
          <span class="note">${esc(cond ? cond.cond + ". " : "")}${esc(whereShort(i.where))}</span></span></label>
          <a class="ilink" href="../items/index.html#q=${encodeURIComponent(i.name)}" title="Open on the item page">info</a></li>`;
      }).join("");
      return `<section class="gearstat"><h3>${esc(SNAME[k])} <small>${gear.length} worn item${gear.length === 1 ? "" : "s"}</small></h3>
        <ul class="gearlist">${rows || `<li class="muted">No worn item raises it.</li>`}</ul>
        <div class="chems"><b>Chems:</b> ${chems.map(i => `<span class="tag">${esc(i.name)} +${chemMag(i, k)}${(() => { const e = i.effects.find(e => e.kind === "consumed" && spKey(e.av) === k); return e?.dur ? ` (${e.dur}s)` : ""; })()}</span>`).join("") || `<span class="muted">none</span>`}</div></section>`;
    }).join("");
    el.innerHTML = head + `<div class="gearwrap">${blocks}</div>`;
  }

  // ---------- What your SPECIAL opens ----------
  // One ladder per stat, values 1 to 10: where creation puts you, what you gain later and when,
  // and every perk and check that needs each value. Values you never reach lock those out.
  const UPPER = PERKS.map(p => {
    const m = String(p.req?.other || "").match(/^(\w+) (?:below|less than) (\d+)/i);
    return m && SPEC_LIMIT[m[1].toLowerCase()] ? { p, k: SPEC_LIMIT[m[1].toLowerCase()], below: Number(m[2]) } : null;
  }).filter(Boolean);
  let ladderPick = null;
  // Targets per goal. Perk requirements read permanent SPECIAL only; dialogue checks read the
  // current value, so chems and worn items can cover them (game code and INFO conditions).
  const PERK_T = Object.fromEntries(KEYS.map(k => [k, Math.max(1, ...PERKS.map(p => p.req?.special?.[k] || 0))]));
  const CHECK_T = Object.fromEntries(KEYS.map(k => [k, Math.max(0, ...(B.checks || []).filter(c => c.stat === k).map(c => c.value))]));
  // The perks this build picks (Intense Training aside): the least its own plan needs.
  const takenT = (b, k) => Math.max(1, ...Object.values(b.picks || {}).map(p => PERK[p?.perk]?.req?.special?.[k] || 0));
  // Checks passed with a boost: the highest check less your ticked gear and the strongest chem.
  const boostedCheckT = (b, k) => { const bf = boostFor(b, k); return Math.max(1, CHECK_T[k] - bf.worn - bf.temp); };
  const GOALS = {
    taken: { label: "Only the perks this build takes", t: (k, b) => takenT(b, k) },
    takenChecks: { label: "Only the perks this build takes, and checks with chems and gear", t: (k, b) => Math.max(takenT(b, k), boostedCheckT(b, k)) },
    perks: { label: "Every perk requirement, and checks with chems and gear", t: (k, b) => Math.max(PERK_T[k], boostedCheckT(b, k)) },
    all: { label: "Every perk and dialogue check, all permanent", t: k => Math.max(PERK_T[k], CHECK_T[k]) },
  };
  const BOOST = B.boosts || {};
  function itPlan(s, goal) {
    const b = s.b;
    const traits = (b.traits || []).map(t => TRAIT[t]).filter(Boolean);
    const tr = k => traits.reduce((n, t) => n + (t.special?.[k] || 0), 0);
    const imp = k => (Number(b.implants?.[k]) ? 1 : 0);
    // Base Endurance must cover every planned implant; the Endurance implant and traits sit on top.
    const slots = [...KEYS, ...EXTRA_IMPL].reduce((n, k) => n + imp(k), 0);
    const T = k => Math.max(GOALS[goal].t(k, b), k === "E" ? slots + imp("E") + tr("E") : 0);
    const dv = k => (b.divide?.stat === k ? 1 : 0);
    const other = k => tr(k) + imp(k) + dv(k);
    // This build: ranks needed on top of its creation, implants, traits and Lonesome Road point.
    const deficit = Object.fromEntries(KEYS.map(k => [k, Math.max(0, T(k) - (b.special[k] + other(k)))]));
    const need = KEYS.reduce((n, k) => n + deficit[k], 0);
    // Best creation: the least each stat needs; spare points go to Intelligence (skill points), then Luck.
    const best = Object.fromEntries(KEYS.map(k => [k, Math.min(10, Math.max(1, T(k) - other(k)))]));
    let spare = 40 - KEYS.reduce((n, k) => n + best[k], 0);
    for (const k of ["I", "L", "C", "P", "S", "A", "E"]) {
      // Weapon Handling needs Strength below 10 and Alertness Perception below 10.
      const top = UPPER.filter(u => u.k === k).reduce((m, u) => Math.min(m, u.below - 1), 10);
      const add = Math.max(0, Math.min(spare, top - other(k) - best[k]));
      best[k] += add; spare -= add;
    }
    // Over 40: take points back from the stats with the most slack; ranks cover the gap.
    while (KEYS.reduce((n, k) => n + best[k], 0) > 40) {
      const k = KEYS.filter(x => best[x] > (x === "E" ? Math.max(1, slots - dv("E")) : 1)).sort((x, y) => (best[y] + other(y) - T(y)) - (best[x] + other(x) - T(x)))[0];
      best[k]--;
    }
    const bestDef = Object.fromEntries(KEYS.map(k => [k, Math.max(0, T(k) - (best[k] + other(k)))]));
    const planned = Object.values(b.picks).filter(p => p?.perk === "Intense Training").length;
    return { need, deficit, planned, best, bestNeed: KEYS.reduce((n, k) => n + bestDef[k], 0), bestDef };
  }
  // Apply the best creation and keep only the Intense Training ranks it needs, aimed at the deficits.
  function applyBest(goal) {
    const s = simulate(active()), b = s.b, plan = itPlan(s, goal);
    b.special = { ...plan.best };
    const stats = KEYS.flatMap(k => Array(plan.bestDef[k]).fill(k));
    const itLevels = Object.keys(b.picks).filter(l => b.picks[l]?.perk === "Intense Training").map(Number).sort((x, y) => x - y);
    itLevels.forEach((l, i) => { if (i < stats.length) b.picks[l] = { perk: "Intense Training", stat: stats[i] }; else delete b.picks[l]; });
    for (let i = itLevels.length, l = 2; i < stats.length && l <= 50; l += perkStep(b)) if (!b.picks[l]) { b.picks[l] = { perk: "Intense Training", stat: stats[i] }; i++; }
  }
  function needsAt(k, v) {
    const perks = PERKS.filter(p => p.req?.special?.[k] === v).map(p => ({ kind: "perk", name: p.name, level: p.level }));
    const checks = (B.checks || []).filter(c => c.stat === k && c.value === v).map(c => ({ kind: "check", name: c.where, ach: c.ach }));
    return perks.concat(checks);
  }
  function gainSource(s, k, L) {
    const r = s.rows[L - 1];
    const out = [];
    if (r.pick?.perk === "Intense Training" && r.pick.stat === k) out.push("Intense Training");
    if (r.events.some(e => e.startsWith(k + " implant") && !/no free|wasted/.test(e))) out.push("implant");
    if (r.events.some(e => e === `Divide Survivor +1 ${k}`)) out.push("Divide Survivor");
    return out.join(" + ") || "change";
  }
  function renderImpact(s) {
    const first = s.rows[0].sp, fin = s.last.sp;
    const reached = (k, v) => s.rows.find(r => r.sp[k] >= v)?.L ?? null;
    let lockedPerks = 0, lockedChecks = 0, boostChecks = 0, delayed = 0;
    const lines = KEYS.map(k => {
      const cells = [];
      for (let v = 1; v <= 10; v++) {
        const at = reached(k, v);
        const needs = needsAt(k, v);
        const locked = at === null;
        const bk = boostFor(s.b, k);
        const boostable = locked && fin[k] + bk.worn + bk.temp >= v;
        const onlyChecks = needs.length > 0 && needs.every(n => n.kind === "check");
        if (locked) {
          lockedPerks += needs.filter(n => n.kind === "perk").length;
          if (boostable) boostChecks += needs.filter(n => n.kind === "check").length;
          else lockedChecks += needs.filter(n => n.kind === "check").length;
        }
        else delayed += needs.filter(n => n.kind === "perk" && n.level < at).length;
        const upper = UPPER.filter(u => u.k === k && u.below === v);
        const upperHit = upper.length && fin[k] >= v;
        const cls = v <= first[k] ? "c" : at ? "g" : "n";
        const label = v <= first[k] ? "creation" : at ? `level ${at}, ${gainSource(s, k, at)}` : "never reached";
        cells.push(`<button class="cell ${cls} ${ladderPick === k + v ? "sel" : ""}" data-act="ladder" data-k="${k}" data-v="${v}"
          title="${esc(SNAME[k])} ${v}: ${esc(label)}${needs.length ? "; " + needs.length + " need it" : ""}">
          <span class="v">${v}</span>${cls === "g" ? `<span class="at">L${at}</span>` : ""}
          ${needs.length ? `<span class="nb ${locked ? (boostable && onlyChecks ? "boost" : "bad") : ""}">${locked ? (boostable && onlyChecks ? "+" : "! ") : ""}${needs.length}</span>` : ""}
          ${upper.length ? `<span class="cap ${upperHit ? "bad" : ""}" title="${esc(upper.map(u => u.p.name).join(", "))} needs ${esc(SNAME[k])} below ${v}">${upperHit ? "! " : ""}max</span>` : ""}</button>`);
      }
      const per = i => { const a = ptsAt(i, 3), b2 = ptsAt(i, 2); return a === b2 ? `${a}` : `${a} / ${b2}`; };
      const extra = k === "I" ? `<span class="note" title="Odd / even levels, before Educated">skill points a level: ${per(first.I)} at creation, ${per(fin.I)} at the end (odd / even levels)</span>`
        : k === "E" ? `<span class="note">implant slots: ${s.b.special.E} at creation, ${s.implantLimit} at the end (base Endurance; the implant adds none)</span>` : "";
      return `<div class="lad"><b title="${esc(SNAME[k])}">${k}</b><div class="cells">${cells.join("")}</div>
        <span class="fin">${first[k]} -> ${fin[k]}</span>${extra}</div>`;
    }).join("");
    let detail = "";
    if (ladderPick) {
      const k = ladderPick[0], v = Number(ladderPick.slice(1));
      const at = reached(k, v);
      const needs = needsAt(k, v);
      const upper = UPPER.filter(u => u.k === k && u.below === v);
      detail = `<div class="ladinfo"><b>${esc(SNAME[k])} ${v}</b>: ${v <= first[k] ? "you start with it" : at ? `reached at level ${at} (${esc(gainSource(s, k, at))})` : `<span class="bad">! never reached in this build</span>`}.
        ${needs.length ? "<ul>" + needs.map(n => n.kind === "perk"
          ? `<li>${picon(n.name, 20)} Perk <b title="${esc(pdesc(n.name))}">${esc(n.name)}</b>, from level ${n.level}${at && n.level < at ? ` <span class="warnt">waits until level ${at}</span>` : ""}${!at ? ` <span class="bad">locked out</span>` : ""}</li>`
          : `<li>Check: ${esc(n.name)}${!at ? (fin[k] + boostFor(s.b, k).worn + boostFor(s.b, k).temp >= v
              ? ` <span class="warnt">pass it with a boost: you end at ${fin[k]}; ${esc(boostFor(s.b, k).tempWhat)} +${boostFor(s.b, k).temp}, ${esc(boostFor(s.b, k).wornWhat)} +${boostFor(s.b, k).worn}</span>`
              : ` <span class="bad">locked out, even with boosts</span>`) : ""}</li>`).join("") + "</ul>" : " Nothing needs exactly this value."}
        ${upper.map(u => `<div>${esc(u.p.name)} needs ${esc(SNAME[k])} below ${v}${fin[k] >= v ? ` <span class="bad">! this build reaches ${fin[k]}</span>` : ""}.</div>`).join("")}</div>`;
    }
    const boostNote = boostChecks ? `; ${boostChecks} check${boostChecks === 1 ? "" : "s"} need a chem or worn boost` : "";
    const sum = lockedPerks || lockedChecks
      ? `<span class="bad">! Locked out: ${lockedPerks} perk${lockedPerks === 1 ? "" : "s"} and ${lockedChecks} check${lockedChecks === 1 ? "" : "s"}</span>`
      : `<span class="good">Nothing locked out</span>`;
    const goal = st.goal in GOALS ? st.goal : "taken";
    const it = itPlan(s, goal);
    const bestStr = KEYS.map(k => `${k}${it.best[k]}`).join(" ");
    const itCard = `<div class="itcalc"><b>Intense Training</b> <span class="muted">(10 ranks at most)</span>
        <label>Goal <select data-act="goal">${Object.entries(GOALS).map(([id, g]) => `<option value="${id}" ${id === goal ? "selected" : ""}>${esc(g.label)}</option>`).join("")}</select></label>
        <span>This build needs <b>${it.need}</b> rank${it.need === 1 ? "" : "s"} and plans <b>${it.planned}</b>${it.planned > it.need ? ` <span class="warnt">(${it.planned - it.need} more than the goal needs)</span>` : it.planned < it.need ? ` <span class="bad">! ${it.need - it.planned} short</span>` : ""}.</span>
        <span>Best creation for this goal: <b class="mono">${bestStr}</b> needs <b>${it.bestNeed}</b>.</span>
        <button class="btn" data-act="applyBest" title="Set creation to the best allocation and keep only the Intense Training ranks it needs">Apply to this build</button>
        <div class="note">Perk requirements count only permanent SPECIAL: creation, Intense Training, implants, Small Frame and the Lonesome Road point. Dialogue checks read your current SPECIAL, so chems, alcohol and worn items count there; so do Hardcore needs, radiation and crippled limbs, downward. Spare creation points go to Intelligence first, for skill points.</div></div>`;
    $("#impact").innerHTML = itCard + `<h3>What your SPECIAL opens <small>${sum}${boostNote}; ${delayed} perk${delayed === 1 ? "" : "s"} must wait for a stat. Click a value for details.</small></h3>
      <div class="ladkey"><span><i class="c"></i>creation</span><span><i class="g"></i>gained later (level)</span><span><i class="n"></i>never reached</span>
        <span><b class="nbk">3</b> perks and checks that need this value</span><span><b class="nbk boost">+1</b> checks a chem or worn item covers</span></div>${lines}${detail}`;
  }

  // Implants: one card per implant. Clinic implants get a Buy tick and a purchase level.
  function renderImplants(s) {
    const b = s.b, el = $("#implants");
    if (!el) return;
    const problem = k => s.problems.find(p => p.text.startsWith(`${k in IMPL_NAME ? IMPL_NAME[k] : SNAME[k]} implant`));
    const failed = k => !!problem(k);
    $("#implSum").textContent = `${s.implants} of ${s.implantLimit} slots used by level ${s.cap}; the limit is your base Endurance`;
    const card = ({ p, key }) => {
      const info = INFO[p.name] || {}, at = key ? b.implants?.[key] : undefined, buy = at !== undefined;
      const ctl = key ? `<div class="pextra"><label><input type="checkbox" data-act="implantBuy" data-k="${key}" ${buy ? "checked" : ""}> Buy</label>
          ${buy ? `<label>at level <input type="number" min="1" max="50" data-act="implant" data-k="${key}" value="${at}"></label>` : ""}
          ${buy && failed(key) ? `<span class="bad">! ${esc(problem(key).text)}</span>` : ""}</div>`
        : `<div class="pextra muted">Old World Blues: the Sink Auto-Doc installs it free. It takes no slot.</div>`;
      return `<div class="pcard ${buy ? "" : "free"} ${buy && failed(key) ? "bad" : ""}"><div class="pslot static">${picon(p.name, 48) || "<div></div>"}<div>
        <h4>${esc(p.name)}</h4><p>${esc(info.desc || p.effect)}</p>${info.desc && p.effect !== info.desc ? `<p><b>Effect:</b> ${esc(p.effect)}</p>` : ""}</div></div>${ctl}</div>`;
    };
    const clinic = IMPLANTS.filter(x => x.key), sink = IMPLANTS.filter(x => !x.key);
    el.innerHTML = `<p class="note">The New Vegas Medical Clinic sells these for 4,000 caps each, after Dr. Usanagi's examination. Each takes a slot.
      The limit is your base Endurance: creation, Intense Training into Endurance and the Lonesome Road point raise it. The Endurance implant raises permanent Endurance, not base, so it adds no slot.</p>
      <div class="perkgrid">${clinic.map(card).join("")}</div>
      ${sink.length ? `<h3 class="subh">Old World Blues implants</h3><div class="perkgrid">${sink.map(card).join("")}</div>` : ""}`;
  }

  // A perk is new at slot L when its level requirement falls after the previous slot and by L.
  // Only the level counts: SPECIAL and skill requirements do not make a perk "new".
  const newAt = (p, L, b) => (p.level || 1) > 1 && p.level <= L && p.level > L - perkStep(b);
  const newCount = (L, b) => { const hid = new Set(st.hidden || []); return PERKS.filter(p => newAt(p, L, b) && !hid.has(p.name)).length; };

  // Trade the picks of two slots; an empty slot takes the other's pick and leaves it free.
  function swapPicks(b, a, c) {
    if (a === c) return;
    const pa = b.picks[a], pc = b.picks[c];
    if (pc) b.picks[a] = pc; else delete b.picks[a];
    if (pa) b.picks[c] = pa; else delete b.picks[c];
  }

  // Your perks: every perk slot in order, with art, description and any unmet requirement.
  function renderPerkGrid(s) {
    const b = s.b;
    const slots = s.rows.filter(r => isPerkLevel(b, r.L));
    const taken = slots.filter(r => b.picks[r.L]).length;
    const it = slots.filter(r => b.picks[r.L]?.perk === "Intense Training").length;
    $("#perkSum").textContent = `${taken} of ${slots.length} slots taken, ${it} on Intense Training; click a slot to pick its perk, or drag a perk onto another slot to swap the two`;
    $("#perkGrid").innerHTML = slots.map(r => {
      const pk = b.picks[r.L];
      const nc = newCount(r.L, b), newTag = nc ? `<span class="newc" title="Perks whose level requirement is first met at this slot">${nc} new</span>` : "";
      if (!pk) return `<div class="pcard free" data-dl="${r.L}"><button class="pslot" data-act="slot" data-l="${r.L}" aria-haspopup="dialog"><div></div><div><h4>Level ${r.L} <small>free slot: choose a perk</small>${newTag}</h4></div></button></div>`;
      // Intense Training and Tag! need a stat or skill; their selects sit outside the button.
      let extra = "";
      if (pk.perk === "Intense Training") extra = `<label>Stat <select data-act="pickStat" data-l="${r.L}"><option value="">choose</option>${KEYS.map(k => `<option value="${k}" ${k === pk.stat ? "selected" : ""}>${esc(SNAME[k])}</option>`).join("")}</select></label>`;
      if (pk.perk === "Tag!") extra = `<label>Skill <select data-act="pickSkill" data-l="${r.L}"><option value="">choose</option>${SKILLS.map(k => `<option ${k === pk.skill ? "selected" : ""}>${esc(k)}</option>`).join("")}</select></label>`;
      return `<div class="pcard catbar cat-${catOf(pk.perk)} ${r.unmet.length ? "bad" : ""}" data-dl="${r.L}" draggable="true" title="Drag onto another slot to swap"><button class="pslot" data-act="slot" data-l="${r.L}" aria-haspopup="dialog" aria-label="Level ${r.L}: ${esc(pk.perk)}. Change perk">${picon(pk.perk, 48) || "<div></div>"}<div>
        <h4>${esc(pk.perk)} ${catChip(pk.perk)} <small>level ${r.L}</small>${newTag}</h4><p>${esc(pdesc(pk.perk))}</p>
        ${r.unmet.length ? `<p class="bad">! ${esc(r.unmet.join(", "))}</p>` : ""}</div></button>
        ${extra ? `<div class="pextra">${extra}</div>` : ""}</div>`;
    }).join("");
    renderPicker(s);
  }

  // ---------- Perk picker ----------
  // The dialog for one perk slot. "Can take" uses the values at that level-up after its skill points
  // are spent, as the game does: requirements, the level, "below" limits and ranks left.
  let pickL = null;
  const dlg = () => $("#perkPick");
  // Perks that change skill points or SPECIAL on their own: swapping one in or out changes what
  // the no-spending pass sees, so the feasibility test reruns it.
  const SHAPERS = new Set(["Intense Training", "Tag!", "Educated", "Comprehension"]);
  // Could some allocation of skill points meet this perk's skill requirements at level L, while
  // every other pick keeps meeting its own? Returns the extra points each short skill needs.
  function shiftFit(s, p, L, from = null) {
    const b = s.b, picks = { ...b.picks, [L]: { perk: p.name } };
    if (from !== null) delete picks[from];
    const rows = SHAPERS.has(p.name) || SHAPERS.has(b.picks[L]?.perk) ? simulate({ ...b, picks }, true).rows : s.preRows;
    return reqFeasible(picks, rows).ok;
  }
  // The first perk level from L on where moving skill points opens this perk; SPECIAL, level and
  // "below" limits must hold there already.
  function shiftAt(s, p, from) {
    const mx = String(p.req?.other || "").match(/^(\w+) (?:below|less than) (\d+)/i);
    const lim = mx && SPEC_LIMIT[mx[1].toLowerCase()];
    const lvlMax = mx && mx[1].toLowerCase() === "level" ? Number(mx[2]) : Infinity;
    for (const r of s.rows) {
      if (r.L < from || !isPerkLevel(s.b, r.L) || r.L < (p.level || 1) || r.L >= lvlMax) continue;
      if (!Object.entries(p.req?.special || {}).every(([k, n]) => r.spPre[k] >= n)) continue;
      if (lim && r.spPre[lim] >= Number(mx[2])) continue;
      if (shiftFit(s, p, r.L)) return r.L;
    }
    return null;
  }
  // Taking a perk at L when all its ranks already sit in other slots moves the latest later rank
  // here, so a perk only ever moves earlier. With every rank at earlier levels it cannot move.
  function moveFrom(b, name, L) {
    const max = PERK[name]?.ranks || 1;
    const lv = Object.keys(b.picks).map(Number).filter(l => l !== L && b.picks[l]?.perk === name).sort((x, y) => x - y);
    const later = lv.filter(l => l > L);
    return lv.length >= max && later.length ? later[later.length - 1] : null;
  }
  function pickOptions(s, L, skip = new Set()) {
    const r = s.rows.find(x => x.L === L), b = s.b;
    // Ranks this build takes in other slots: before this level they set the rank number here;
    // after it they still count toward the perk's rank limit.
    const others = {};
    for (const [lv, pk] of Object.entries(b.picks)) if (pk?.perk && Number(lv) !== L) (others[pk.perk] ||= []).push(Number(lv));
    for (const k in others) others[k].sort((x, y) => x - y);
    return PERKS.filter(p => !skip.has(p.name)).map(p => {
      const miss = [], chips = [], short = [];
      const chip = (ok, text) => { chips.push(`<span class="req ${ok ? "ok" : ""}">${esc(text)}</span>`); if (!ok) miss.push(text); };
      if (p.level > 1) chip(L >= p.level, `Level ${p.level}`);
      for (const [k, n] of Object.entries(p.req?.special || {})) chip(r.spPre[k] >= n, `${SNAME[k]} ${n}`);
      for (const [k, n] of Object.entries(p.req?.skills || {})) { chip(r.skPre[k] >= n, `${k} ${n}`); if (r.skPre[k] < n) short.push({ k, n, have: r.skPre[k] }); }
      const mx = String(p.req?.other || "").match(/^(\w+) (?:below|less than) (\d+)/i);
      const lim = mx && SPEC_LIMIT[mx[1].toLowerCase()];
      if (lim) chip(r.spPre[lim] < Number(mx[2]), p.req.other);
      else if (mx && mx[1].toLowerCase() === "level") chip(L < Number(mx[2]), p.req.other);
      else if (p.req?.other) chips.push(`<span class="req txt">${esc(p.req.other)}</span>`);
      const max = p.ranks || 1, from = moveFrom(b, p.name, L);
      // Every rank already sits in other slots: picking it here moves the latest later rank (from).
      // When every rank sits earlier, there is nothing to move: say where they are instead.
      const lv = (others[p.name] || []).filter(x => x !== from), had = lv.filter(x => x < L).length, after = lv.filter(x => x > L);
      const full = from === null && lv.length >= max
        ? (max === 1 ? `already taken at level ${lv[0]}` : `all ${max} ranks already taken, at levels ${lv.join(", ")}`) : "";
      if (full) miss.push(full);
      // A perk already in another slot can trade places with this slot's pick instead.
      const swapL = full ? lv[lv.length - 1] : null;
      // Only skills stand in the way: test whether a different allocation gets there.
      const onlySkills = short.length > 0 && miss.length === short.length;
      const shift = onlySkills && shiftFit(s, p, L, from) ? short : null;
      const at = miss.length ? readyAt(s, p) : L;
      // For the rest, the earliest level moving points would open it, when that beats this build.
      const movedAt = !shift && !full && miss.length && Object.keys(p.req?.skills || {}).length ? shiftAt(s, p, L + perkStep(b)) : null;
      return { p, chips, miss, had, after, max, from, full, swapL, at, shift, movedAt: movedAt && (at === null || movedAt < at) ? movedAt : null };
    });
  }
  function renderPicker(s) {
    if (pickL === null || !dlg()?.open) return;
    const L = pickL, cur = s.b.picks[L]?.perk;
    const q = ($("#ppQ").value || "").trim().toLowerCase();
    $("#ppAll").checked = !!st.ppAll;
    // Hidden perks stay out of every list, except the slot's current pick.
    const hidden = new Set((st.hidden || []).filter(n => PERK[n] && n !== cur));
    const match = p => !q || [p.name, pdesc(p.name), p.effect, p.note].join(" ").toLowerCase().includes(q);
    const cats = new Set(st.ppCat || []);
    $("#ppCats").innerHTML = CAT_LIST.map(([k, label]) => `<button class="btn catbtn cat-${k}" data-act="ppCat" data-cat="${k}" aria-pressed="${cats.has(k)}">${esc(label)}</button>`).join("")
      + (cats.size ? `<button class="btn" data-act="ppCatAll">All categories</button>` : "");
    let opts = pickOptions(s, L, hidden).filter(o => match(o.p) && (!cats.size || cats.has(catOf(o.p.name))));
    const can = opts.filter(o => !o.miss.length), moved = opts.filter(o => o.shift), swaps = opts.filter(o => o.swapL !== null && o.p.name !== cur),
      cannot = opts.filter(o => o.miss.length && !o.shift && o.swapL === null)
      .sort((a, b) => (a.full ? 999 : a.movedAt ?? a.at ?? 99) - (b.full ? 999 : b.movedAt ?? b.at ?? 99) || a.p.name.localeCompare(b.p.name));
    const fresh = opts.filter(o => newAt(o.p, L, s.b)).length;
    $("#ppTitle").textContent = `Level ${L} perk: ${can.length} you can take, ${moved.length} more by moving skill points` + (fresh ? `, ${fresh} new at this level` : "") + (hidden.size ? `, ${hidden.size} hidden` : "");
    const card = o => `<div class="poptw">${optButton(o)}${o.p.name === cur ? "" : `<button class="btn phide" data-act="ppHide" data-perk="${esc(o.p.name)}" title="Hide ${esc(o.p.name)} from the picker for every build" aria-label="Hide ${esc(o.p.name)}">Hide</button>`}</div>`;
    const hiddenList = [...hidden].filter(n => match(PERK[n])).sort();
    const hiddenBlock = hidden.size ? `<details class="pphidden" ${ppHidOpen ? "open" : ""}><summary>Hidden perks (${hidden.size}${q ? `, ${hiddenList.length} match the search` : ""})</summary>
      <div class="phlist">${hiddenList.map(n => `<span class="phitem">${picon(n, 20)}${esc(n)} <button class="btn" data-act="ppUnhide" data-perk="${esc(n)}" aria-label="Unhide ${esc(n)}">Unhide</button></span>`).join("")}</div>
      <button class="btn" data-act="ppUnhideAll">Unhide all</button></details>` : "";
    const optButton = o => {
      const info = INFO[o.p.name] || {}, swap = o.swapL !== null && o.p.name !== cur, no = o.miss.length > 0 && !o.shift && !swap;
      const swapMiss = swap ? o.miss.filter(m => m !== o.full) : [];
      // The rank this pick would be, counting only earlier picks; later ones are named.
      const rank = [o.max > 1 && !o.full ? `rank ${o.had + 1} of ${o.max}` : "",
        o.after.length && o.had + o.after.length < o.max ? `also at level${o.after.length > 1 ? "s" : ""} ${o.after.join(", ")}` : ""].filter(Boolean).join(", ");
      const why = swap
        ? `<span class="warnt">swap: ${esc(o.p.name)} moves here from level ${o.swapL}, ${cur ? esc(cur) + " goes" : "and level " + o.swapL + " is left free"}${cur ? ` to level ${o.swapL}` : ""}</span>`
          + (swapMiss.length ? ` <span class="bad">needs ${esc(swapMiss.join(", "))} at level ${L}</span>` : "")
        : o.shift
        ? `<span class="warnt">move points: ${esc(o.shift.map(x => `${x.k} ${x.have} to ${x.n} (+${x.n - x.have})`).join(", "))}</span>`
        : o.full ? `<span class="bad">${esc(o.full)}</span>`
        : no ? `<span class="bad">needs ${esc(o.miss.join(", "))}${o.at ? `; this build meets it at level ${o.at}` : "; this build never meets it"}</span>`
          + (o.movedAt ? ` <span class="warnt">moving skill points opens it at level ${o.movedAt}</span>` : "") : "";
      const isNew = newAt(o.p, L, s.b);
      return `<button class="popt catbar cat-${catOf(o.p.name)} ${o.p.name === cur ? "cur" : ""} ${no ? "no" : ""} ${isNew ? "newlvl" : ""}" data-act="${swap ? "swap" : "choose"}" data-perk="${esc(o.p.name)}"${swap ? ` data-from="${o.swapL}"` : ""}>
        ${picon(o.p.name, 48) || `<div class="noicon"></div>`}<div style="min-width:0">
        <div class="ptitle">${esc(o.p.name)} ${catChip(o.p.name)}${isNew ? ` <span class="newc">New at level ${o.p.level}</span>` : ""} <small>${[o.p.name === cur ? "current pick" : "", rank, o.p.dlc].filter(Boolean).map(esc).join(" - ")}</small></div>
        ${info.desc ? `<p class="desc">${esc(info.desc)}</p>` : ""}
        ${o.p.effect && o.p.effect !== info.desc ? `<p class="eff"><b>Effect:</b> ${esc(o.p.effect)}</p>` : ""}
        <div class="reqs">${o.chips.join("") || `<span class="muted">No requirements</span>`} ${why}${o.from !== null && o.p.name !== cur ? ` <span class="warnt">moves here from level ${o.from}${cur ? `; ${esc(cur)} goes to level ${o.from}` : ""}</span>` : ""}</div></div></button>`;
    };
    $("#ppBody").innerHTML =
      (cur ? `<div><button class="btn" data-act="choose" data-perk="">Clear this slot</button></div>` : "") +
      `<h4>You can take at level ${L} (${can.length})</h4>` + (can.map(card).join("") || `<p class="muted">None${q ? " match the search" : ""}.</p>`) +
      (swaps.length ? `<h4>Swap with another slot (${swaps.length})</h4><p class="note">These perks sit in another slot already. Pick one to trade places with this slot's pick.</p>` + swaps.map(card).join("") : "") +
      `<h4>Open if you move skill points (${moved.length})</h4>` +
      (moved.length ? `<p class="note">Your skill points as planned fall short, but a different split of the points you earn by level ${L} meets the requirement, and every other perk you picked still meets its own. Pick one and the planner spends the points it needs first, ahead of your priority order; skills you were raising instead get there later.</p>` + moved.map(card).join("")
        : `<p class="muted">None${q ? " match the search" : ""}.</p>`) +
      (st.ppAll ? `<h4>Not yet (${cannot.length}), by the level this build meets them</h4>` + (cannot.map(card).join("") || `<p class="muted">None.</p>`)
        : cannot.length ? `<p class="muted">${cannot.length} more perk${cannot.length > 1 ? "s" : ""} need something this level lacks. Tick "Show perks you cannot take yet" to see them, with the level moving skill points would open each one.</p>` : "") +
      hiddenBlock;
  }
  let ppHidOpen = false;
  function openPicker(L) {
    pickL = L;
    $("#ppQ").value = "";
    dlg().showModal();
    renderPicker(render.sims[0]);
    $("#ppBody").scrollTop = 0; dlg().scrollTop = 0;
    $("#ppQ").focus();
  }
  function closePicker() {
    if (dlg().open) dlg().close();
  }

  // ---------- Perks tab ----------
  // Every perk with art, in-game description, effect and requirements, and the first level the
  // active build meets all of them. Lives outside the planner section, so it queries the document.
  const PL = id => document.getElementById(id);
  const KIND_LABEL = { level: "Level-up", dlc: "DLC reward", challenge: "Challenge", companion: "Companion", special: "Special", implant: "Implant" };
  function readyAt(s, p) {
    const mx = String(p.req?.other || "").match(/^(\w+) (?:below|less than) (\d+)/i);
    const lim = mx && SPEC_LIMIT[mx[1].toLowerCase()];
    const lvlMax = mx && mx[1].toLowerCase() === "level" ? Number(mx[2]) : Infinity;
    return s.rows.find(r => r.L >= (p.level || 1) && r.L < lvlMax
      && Object.entries(p.req?.special || {}).every(([k, n]) => r.sp[k] >= n)
      && Object.entries(p.req?.skills || {}).every(([k, n]) => r.skills[k] >= n)
      && (!lim || r.sp[lim] < Number(mx[2])))?.L ?? null;
  }
  function renderPerkList(s) {
    if (!PL("perkList")) return;
    st.pl ||= { kind: "level", sort: "level", unmet: false };
    const cfg = st.pl;
    // Level: perks you can take at or below that level. SPECIAL and skill: perks that require that stat or skill.
    const lvls = [...new Set(B.perks.map(p => p.level || 1))].sort((a, b) => a - b);
    const opt = (v, label, cur) => `<option value="${esc(v)}" ${String(cur ?? "") === String(v) ? "selected" : ""}>${esc(label)}</option>`;
    PL("plLevel").innerHTML = opt("", "Any level", cfg.lvl) + lvls.map(n => opt(n, `Up to level ${n}`, cfg.lvl)).join("");
    PL("plSpecial").innerHTML = opt("", "Any SPECIAL", cfg.spec) + opt("none", "No SPECIAL requirement", cfg.spec) + KEYS.map(k => opt(k, `Needs ${SNAME[k]}`, cfg.spec)).join("");
    PL("plSkill").innerHTML = opt("", "Any skill", cfg.skill) + opt("none", "No skill requirement", cfg.skill) + SKILLS.map(k => opt(k, `Needs ${k}`, cfg.skill)).join("");
    PL("plImpl").innerHTML = opt("", "Any implant", cfg.impl) + opt("bought", "Implants this build buys", cfg.impl) + opt("skipped", "Implants this build skips", cfg.impl);
    const bought = x => { const key = IMPL_BY_NAME[x.p.name]; return key !== undefined && key !== null && s.b.implants?.[key] !== undefined; };
    const implOk = x => !cfg.impl || (x.p.kind === "implant" && (cfg.impl === "bought" ? bought(x) : !bought(x)));
    const hasReq = (obj, want) => !want || (want === "none" ? !Object.keys(obj || {}).length : (obj || {})[want] !== undefined);
    PL("perksBuild").textContent = s.b.name;
    const kinds = ["all", ...Object.keys(KIND_LABEL).filter(k => B.perks.some(p => p.kind === k))];
    PL("plKinds").innerHTML = kinds.map(k => `<button class="chip" data-plkind="${k}" aria-pressed="${cfg.kind === k}">${esc(k === "all" ? "All" : KIND_LABEL[k])}</button>`).join(" ");
    PL("plSort").value = cfg.sort;
    PL("plUnmet").setAttribute("aria-pressed", !!cfg.unmet);
    const taken = {};
    for (const [lv, pk] of Object.entries(s.b.picks)) if (pk?.perk) (taken[pk.perk] ||= []).push(Number(lv));
    for (const { p, key } of IMPLANTS) if (key && s.b.implants?.[key] !== undefined) (taken[p.name] ||= []).push(Number(s.b.implants[key]));
    const q = (PL("plQ").value || "").trim().toLowerCase();
    let list = B.perks.map(p => ({ p, at: readyAt(s, p), info: INFO[p.name] || {} }))
      .filter(x => (cfg.impl || cfg.kind === "all" || x.p.kind === cfg.kind) && implOk(x) && (!cfg.unmet || x.at === null)
        && (!cfg.lvl || (x.p.level || 1) <= Number(cfg.lvl)) && hasReq(x.p.req?.special, cfg.spec) && hasReq(x.p.req?.skills, cfg.skill)
        && (!q || [x.p.name, x.info.desc, x.p.effect, x.p.note, x.p.dlc].join(" ").toLowerCase().includes(q)));
    const by = { level: (a, b) => (a.p.level || 0) - (b.p.level || 0) || a.p.name.localeCompare(b.p.name),
      name: (a, b) => a.p.name.localeCompare(b.p.name),
      ready: (a, b) => (a.at ?? 99) - (b.at ?? 99) || a.p.name.localeCompare(b.p.name) };
    list.sort(by[cfg.sort] || by.level);
    const last = s.last;
    const chip = (ok, text) => `<span class="req ${ok ? "ok" : ""}">${esc(text)}</span>`;
    PL("plCount").textContent = `${list.length} perk${list.length === 1 ? "" : "s"}; ${list.filter(x => x.at !== null).length} reachable in this build by level ${s.cap}.`;
    PL("perkList").innerHTML = list.map(({ p, at, info }) => {
      const reqs = [
        p.level ? chip(at !== null || p.level <= s.cap, `Level ${p.level}`) : "",
        ...Object.entries(p.req?.special || {}).map(([k, n]) => chip(last.sp[k] >= n, `${SNAME[k]} ${n}`)),
        ...Object.entries(p.req?.skills || {}).map(([k, n]) => chip(last.skills[k] >= n, `${k} ${n}`)),
        p.req?.other ? `<span class="req txt">${esc(p.req.other)}</span>` : "",
      ].filter(Boolean).join("");
      return `<article class="plcard ${at === null ? "never" : ""}">
        ${picon(p.name, 64) || `<div class="noicon"></div>`}
        <div style="min-width:0">
          <h3>${esc(p.name)} <small>${esc(KIND_LABEL[p.kind] || p.kind)}${p.dlc ? " - " + esc(p.dlc) : ""}${(p.ranks || 1) > 1 ? ` - ${p.ranks} ranks` : ""}</small></h3>
          ${info.desc ? `<p class="desc">${esc(info.desc)}</p>` : ""}
          ${p.effect && p.effect !== info.desc ? `<p class="eff"><b>Effect:</b> ${esc(p.effect)}</p>` : ""}
          ${p.note ? `<p class="eff">${esc(p.note)}</p>` : ""}
          <div class="reqs">${reqs || `<span class="muted">No requirements</span>`}
            <span class="ready ${at === null ? "bad" : "good"}">${at === null ? "! not reachable in this build" : `ready at level ${at}`}</span></div>
          ${taken[p.name] ? `<div class="reqs" style="margin-top:4px"><span class="tag pick">in this build at level ${taken[p.name].join(", ")}</span></div>` : ""}
        </div></article>`;
    }).join("") || `<p class="empty">No perks match.</p>`;
  }

  // ---------- Traits tab ----------
  // One card per trait: art, in-game description, effect, the stat changes the planner applies,
  // and whether the active build has it.
  const signed = n => (n > 0 ? "+" : "") + n;
  function renderTraitList(s) {
    if (!PL("traitList")) return;
    PL("traitsBuild").textContent = s.b.name;
    const mine = new Set((s.b.traits || []).filter(Boolean));
    PL("traitList").innerHTML = (B.traits || []).map(t => {
      const info = INFO[t.name] || {};
      const mods = [
        ...Object.entries(t.special || {}).map(([k, n]) => `${SNAME[k]} ${signed(n)} (permanent, counts for perks)`),
        ...Object.entries(t.skills || {}).map(([k, n]) => `${k} ${signed(n)}`),
        t.allSkills ? `Every skill ${signed(t.allSkills)}` : "",
        t.levelCap ? `Level cap ${t.levelCap}` : "",
      ].filter(Boolean);
      return `<article class="plcard ${mine.has(t.name) ? "mine" : ""}">
        ${picon(t.name, 64) || `<div class="noicon"></div>`}
        <div style="min-width:0">
          <h3>${esc(t.name)} <small>${t.dlc ? { OWB: "Old World Blues", GRA: "Gun Runners' Arsenal" }[t.dlc] || esc(t.dlc) : "Base game"}</small></h3>
          ${info.desc ? `<p class="desc">${esc(info.desc)}</p>` : ""}
          <p class="eff"><b>Effect:</b> ${esc(t.effect)}</p>
          <div class="reqs"><b>Planner models:</b> ${mods.map(m => `<span class="tag">${esc(m)}</span>`).join("") || `<span class="muted">no stat change</span>`}
            ${t.dlc ? `<span class="tag">${esc(t.dlc)}</span>` : ""}
            ${mine.has(t.name) ? `<span class="ready good">in this build</span>` : ""}</div>
        </div></article>`;
    }).join("");
  }

  function renderTimeline(s) {
    const b = s.b;
    const head = `<thead><tr><th class="num">Lvl</th><th>Perk</th><th class="num">+Pts</th><th class="num">Books</th>
      ${KEYS.map(k => `<th class="num sp">${k}</th>`).join("")}${SKILLS.map(k => `<th class="num sk" title="${esc(k)}">${esc(SHORT[k])}</th>`).join("")}<th>Events</th></tr></thead>`;
    let prev = null;
    const body = s.rows.map(r => {
      let perk = "";
      if (isPerkLevel(b, r.L)) {
        // Read-only: Your perks picks them. The cell names the perk, and its stat or skill.
        const pick = b.picks[r.L] || {};
        const sub = pick.perk === "Intense Training" && pick.stat ? ` (${SNAME[pick.stat]})` : pick.perk === "Tag!" && pick.skill ? ` (${pick.skill})` : "";
        perk = pick.perk ? `<span title="${esc(pdesc(pick.perk))}">${picon(pick.perk, 24)}${esc(pick.perk + sub)}</span>` : `<span class="muted">free slot</span>`;
        if (r.unmet.length) perk += `<div class="bad">! ${esc(r.unmet.join(", "))}</div>`;
      }
      const spc = KEYS.map(k => `<td class="num sp ${prev && r.sp[k] !== prev.sp[k] ? "chg" : ""}">${r.sp[k]}</td>`).join("");
      const skc = SKILLS.map(k => {
        const v = r.skills[k];
        return `<td class="num sk ${v >= 100 ? "max" : ""}">${v}</td>`;
      }).join("");
      prev = r;
      return `<tr class="${r.unmet.length ? "warnrow" : ""}"><td class="num"><b>${r.L}</b></td><td class="perk">${perk}</td><td class="num">${r.pts || ""}</td>
        <td class="num">${r.book || ""}</td>${spc}${skc}<td class="ev">${esc(r.events.join("; "))}${r.unspent ? `<span class="muted">${r.events.length ? "; " : ""}${r.unspent} pts unspent</span>` : ""}</td></tr>`;
    }).join("");
    $("#timeline").innerHTML = head + `<tbody>${body}</tbody>`;
    $("#problems").innerHTML = s.problems.length
      ? `<b class="bad">! ${s.problems.length} problem${s.problems.length > 1 ? "s" : ""}:</b> ` + s.problems.map(p => `level ${p.L}: ${esc(p.text)}`).join("; ")
      : `<span class="good">No problems: every perk's requirements are met when you take it.</span>`;
  }

  // ---------- Your game ----------
  // live/fnv_live.py writes ../live/live-data.js (window.FNV_LIVE) from the newest save, and this
  // page reloads it every few seconds. The save keeps skill book points (with the Skilled
  // trait's +5) apart from level-up points, so points = total less book points. The stop line moves as you read: 100 less the books read and the books left.
  const EDID_NAME = Object.fromEntries(Object.entries(INFO).map(([n, i]) => [String(i.edid || "").toLowerCase(), n]));
  const ago = iso => { const s = Math.max(0, (Date.now() - Date.parse(iso)) / 1000); return s < 90 ? `${Math.round(s)} s ago` : s < 5400 ? `${Math.round(s / 60)} min ago` : `${Math.round(s / 3600)} h ago`; };
  let liveStamp = null;
  function pollLive() {
    const s = document.createElement("script");
    s.src = "../live/live-data.js?t=" + Date.now();
    s.onload = () => {
      s.remove();
      const v = window.FNV_LIVE;
      if (v && v.updated !== liveStamp) { liveStamp = v.updated; if (render.sims) renderLive(render.sims[0]); }
      setTimeout(pollLive, 3000);
    };
    // No file yet: the watcher is not running. Look again now and then.
    s.onerror = () => { s.remove(); setTimeout(pollLive, 30000); };
    document.head.appendChild(s);
  }
  function renderLive(A) {
    const box = $("#live"), sub = $("#liveSub");
    if (!box) return;
    const v = window.FNV_LIVE;
    if (!v) {
      sub.textContent = "not connected";
      box.innerHTML = `<p class="note">Run <code>py -I fnv-tracker/live/fnv_live.py</code> to read your newest save once, or add <code>--watch</code> to follow each new save while you play. This section then shows your character against the active build.</p>`;
      return;
    }
    const b = A.b, sv = v.save;
    const L = Math.max(1, Math.min(A.cap, sv.level));
    const row = A.rows[L - 1];
    const taken = (v.perks || []).map(p => ({ ...p, name: EDID_NAME[String(p.edid).toLowerCase()] || p.name || p.edid }));
    const has = n => taken.some(p => p.name === n);
    const per = has("Comprehension") ? 4 : 3;
    const sk = v.skilledBonus || 0;
    // SPECIAL now: creation plus implants, from the save.
    const spNow = Object.fromEntries(KEYS.map(k => [k, (v.creation?.[k] || 0) + (v.implants?.[k] || 0)]));
    const skNow = s => v.skillTotal?.[s] ?? null;
    sub.textContent = `${sv.name}, level ${L}, ${sv.location}. Save ${sv.number}, ${ago(sv.mtime)}`;

    const skillRows = SKILLS.map(s => {
      const bookPts = Math.max(0, (v.skillPerm?.[s] || 0) - sk);
      const read = Math.round(bookPts / 3);
      const left = Math.max(0, (BOOKS[s] || 0) - read);
      const stop = 100 - bookPts - left * per;
      const tot = skNow(s), temp = v.skillTemp?.[s] || 0;
      const pts = tot == null ? null : tot - bookPts;
      const room = pts == null ? null : stop - pts;
      const roomCell = room == null ? `<td class="num muted">-</td>`
        : room < 0 ? `<td class="num bad" title="Books will push this past 100: ${-room} points are wasted">over by ${-room}</td>`
        : room === 0 ? `<td class="num good" title="Spend no more here; the books left carry it to 100">stop</td>`
        : `<td class="num">${room}</td>`;
      const diff = tot == null ? "" : tot - row.skills[s];
      return `<tr><td>${esc(s)}${(v.tags || []).includes(s) ? ` <span class="muted" title="Tag skill, +15">tag</span>` : ""}</td>
        <td class="num">${tot == null ? "-" : `<b>${tot}</b>${temp ? ` <span class="muted" title="Magazines, chems and gear">(${temp > 0 ? "+" : ""}${temp})</span>` : ""}`}</td>
        <td class="num">${row.skills[s]}${diff ? ` <span class="${diff > 0 ? "good" : "bad"}">${diff > 0 ? "+" : ""}${diff}</span>` : ""}</td>
        <td class="num">${pts == null ? "-" : pts}</td>
        <td class="num" title="${read} of ${BOOKS[s] || 0} books read (base game and DLC)">+${bookPts} <span class="muted">${read}/${BOOKS[s] || 0}</span></td>
        <td class="num">${stop}</td>${roomCell}</tr>`;
    }).join("");

    const spRow = KEYS.map(k => {
      const d = spNow[k] - row.sp[k];
      return `<span class="lsp"><b>${k}</b> ${spNow[k]}${d ? ` <span class="${d > 0 ? "good" : "bad"}">${d > 0 ? "+" : ""}${d}</span>` : ""}</span>`;
    }).join("");

    // Perk slots up to this level against the plan, then the next slot and whether you meet it.
    const levelPerks = taken.filter(p => PERK[p.name]);
    const slots = A.rows.filter(r => isPerkLevel(b, r.L) && r.L <= L).map(r => r.L);
    const planned = slots.map(l => {
      const want = b.picks[l]?.perk;
      const ok = want && has(want);
      return `<li class="${ok ? "good" : ""}">Level ${l}: ${want ? esc(want) : `<span class="muted">no pick planned</span>`}${want && !ok ? ` <span class="bad">not taken</span>` : ""}</li>`;
    }).join("");
    const extra = levelPerks.filter(p => !slots.some(l => b.picks[l]?.perk === p.name))
      .map(p => { const at = Object.keys(b.picks).find(l => b.picks[l]?.perk === p.name); return at ? `${p.name} (planned at ${at})` : p.name; });
    const pending = slots.length - levelPerks.length;
    const nextL = A.rows.find(r => r.L > L && isPerkLevel(b, r.L))?.L;
    const nextP = nextL && PERK[b.picks[nextL]?.perk];
    let nextTxt = nextL ? `Next perk at level ${nextL}` : "No perk slots left";
    if (nextP) {
      const miss = [
        ...Object.entries(nextP.req?.special || {}).filter(([k, n]) => spNow[k] < n).map(([k, n]) => `${k} ${n} (now ${spNow[k]})`),
        ...Object.entries(nextP.req?.skills || {}).filter(([s, n]) => skNow(s) != null && skNow(s) < n).map(([s, n]) => `${s} ${n} (now ${skNow(s)})`),
      ];
      const unknown = Object.keys(nextP.req?.skills || {}).some(s => skNow(s) == null);
      nextTxt += `: ${esc(nextP.name)}. ${miss.length ? `<span class="bad">Needs ${esc(miss.join(", "))}</span>` : unknown ? `<span class="muted">Skill needs show with live numbers</span>` : `<span class="good">Requirements met</span>`}`;
    } else if (nextL) nextTxt += ": no pick planned";
    const others = taken.filter(p => !PERK[p.name]);

    box.innerHTML = `
      ${v.skillTotal ? "" : `<p class="note">This data comes from an older fnv_live.py. Run it again to see totals, points and room.</p>`}
      <div class="lspecial" title="SPECIAL now (permanent: creation, implants), and the difference from the plan at level ${L}">${spRow}</div>
      <div class="tbl"><table class="livet">
        <thead><tr><th>Skill</th><th class="num" title="Permanent value; magazines, chems and gear in brackets">Now</th><th class="num">Plan at ${L}</th><th class="num" title="Base, tags, traits and the points you spent">Points</th><th class="num">Books</th><th class="num" title="Spend points up to here; the books left take the skill to 100 (+${per} each)">Stop at</th><th class="num" title="Points you can still spend before the books take over">Room</th></tr></thead>
        <tbody>${skillRows}</tbody></table></div>
      <div class="lperks">
        <p><b>${nextTxt}</b>${pending > 0 ? ` <span class="bad">${pending} perk${pending > 1 ? "s" : ""} not chosen yet</span>` : ""}</p>
        <ul class="lslots">${planned}</ul>
        ${extra.length ? `<p class="note">Taken, not planned for these slots: ${extra.map(esc).join(", ")}</p>` : ""}
        <p class="note">Traits, implants and other perks: ${others.map(p => esc(p.name)).join(", ") || "none"}. ${(v.booksTaken || []).length} placed skill books taken.</p>
      </div>
      ${renderProjection(A, v, { L, spNow, skNow, per, has, taken })}`;
    renderPlaces();
  }

  // ---------- Your game: project ahead ----------
  // Plan the skill points of the coming level-ups and the books you will read before each one,
  // starting from the save. Each perk level checks a perk against the projected values, and lists
  // the perks that first open there. The place check reads each place's locks and terminals from
  // the map data. st.proj = { n: levels shown, lv: { level: { pts: {skill: n}, books: {skill: n}, perk } } }.
  const TIERS = [["Very Easy", 0], ["Easy", 25], ["Average", 50], ["Hard", 75], ["Very Hard", 100]];
  const TIER = Object.fromEntries(TIERS);
  const tierOf = v => TIERS.filter(([, n]) => v >= n).pop()[0];
  let projCtx = null;
  function projRows(v, c) {
    const P = st.proj ||= { n: 4, lv: {} };
    const val = Object.fromEntries(SKILLS.map(s => [s, Math.min(100, c.skNow(s) ?? 0)]));
    const left = Object.fromEntries(SKILLS.map(s => {
      const read = Math.round(Math.max(0, (v.skillPerm?.[s] || 0) - (v.skilledBonus || 0)) / 3);
      return [s, Math.max(0, (BOOKS[s] || 0) - read)];
    }));
    const rows = [];
    for (let L = c.L + 1; L <= Math.min(50, c.L + P.n); L++) {
      const e = P.lv[L] || {}, prev = { ...val };
      const avail = ptsAt(c.spNow.I, L) + (c.has("Educated") ? 2 : 0);
      let spent = 0;
      for (const s of SKILLS) {
        const n = Math.max(0, Number(e.pts?.[s]) || 0), bk = Math.min(left[s], Math.max(0, Number(e.books?.[s]) || 0));
        spent += n; left[s] -= bk;
        val[s] = Math.min(100, val[s] + n + bk * c.per);
      }
      rows.push({ L, avail, spent, prev, val: { ...val }, e, left: { ...left } });
    }
    return rows;
  }
  // Does SPECIAL, the level and these skill values meet a perk? Returns the unmet parts.
  function perkMiss(p, L, sp, val) {
    const miss = [];
    if ((p.level || 1) > L) miss.push(`Level ${p.level}`);
    for (const [k, n] of Object.entries(p.req?.special || {})) if (sp[k] < n) miss.push(`${SNAME[k]} ${n}`);
    for (const [k, n] of Object.entries(p.req?.skills || {})) if (val[k] < n) miss.push(`${k} ${n}`);
    const mx = String(p.req?.other || "").match(/^(\w+) (?:below|less than) (\d+)/i);
    if (mx && SPEC_LIMIT[mx[1].toLowerCase()] && sp[SPEC_LIMIT[mx[1].toLowerCase()]] >= Number(mx[2])) miss.push(p.req.other);
    if (mx && mx[1].toLowerCase() === "level" && L >= Number(mx[2])) miss.push(p.req.other);
    return miss;
  }
  function renderProjection(A, v, c) {
    const b = A.b, P = st.proj ||= { n: 4, lv: {} };
    const rows = projRows(v, c);
    projCtx = { v, c, rows };
    const hid = new Set(st.hidden || []);
    const takenN = name => c.taken.filter(p => p.name === name).length;
    // Perks you could still take: ranks left and not hidden.
    const open = p => !hid.has(p.name) && takenN(p.name) < (p.ranks || 1);
    let lastLvl = c.L, lastVal = Object.fromEntries(SKILLS.map(s => [s, Math.min(100, c.skNow(s) ?? 0)]));
    const head = `<thead><tr><th class="num">Lvl</th><th></th>${SKILLS.map(s => `<th class="num" title="${esc(s)}">${esc(SHORT[s])}</th>`).join("")}<th>Perk</th></tr></thead>`;
    const body = rows.map(r => {
      const perkL = isPerkLevel(b, r.L);
      let perkCell = `<td rowspan="3" class="pjperk muted">no perk at this level</td>`;
      if (perkL) {
        const want = r.e.perk ?? b.picks[r.L]?.perk ?? "";
        const p = PERK[want];
        const miss = p ? perkMiss(p, r.L, c.spNow, r.val) : [];
        const fresh = PERKS.filter(x => open(x) && !perkMiss(x, r.L, c.spNow, r.val).length && perkMiss(x, lastLvl, c.spNow, lastVal).length).map(x => x.name);
        const opts = PERKS.filter(x => !hid.has(x.name) || x.name === want).map(x => `<option ${x.name === want ? "selected" : ""}>${esc(x.name)}</option>`).join("");
        perkCell = `<td rowspan="3" class="pjperk"><select data-pj="perk" data-l="${r.L}" aria-label="Perk at level ${r.L}"><option value="">no perk chosen</option>${opts}</select>
          ${p ? (miss.length ? `<div class="bad">! needs ${esc(miss.join(", "))}</div>` : `<div class="good">requirements met</div>`) : ""}
          ${p && takenN(p.name) >= (p.ranks || 1) ? `<div class="bad">! already taken</div>` : ""}
          ${fresh.length ? `<div class="muted">Opens here: ${esc(fresh.join(", "))}</div>` : ""}</td>`;
        lastLvl = r.L; lastVal = r.val;
      }
      const over = r.spent - r.avail;
      const ptsLine = over > 0 ? `<span class="bad">${over} over</span>` : over < 0 ? `${-over} left` : `<span class="good">all spent</span>`;
      const inp = (kind, s, max) => `<td class="num"><input type="number" min="0" max="${max}" step="1" inputmode="numeric" data-pj="${kind}" data-l="${r.L}" data-k="${esc(s)}" value="${r.e[kind]?.[s] || ""}" aria-label="${kind === "pts" ? "Points into" : "Books read for"} ${esc(s)} at level ${r.L}"></td>`;
      const valCell = s => {
        const d = r.val[s] - r.prev[s];
        const tierUp = (s === "Lockpick" || s === "Science") && tierOf(r.val[s]) !== tierOf(r.prev[s]) ? ` title="${s === "Lockpick" ? "Locks" : "Terminals"}: ${tierOf(r.val[s])} from here"` : "";
        return `<td class="num ${r.val[s] >= 100 ? "max" : ""} ${tierUp ? "tierup" : ""}"${tierUp}>${d ? `<b>${r.val[s]}</b>` : `<span class="muted">${r.val[s]}</span>`}</td>`;
      };
      return `<tbody class="pjlv"><tr><td class="num" rowspan="3"><b>${r.L}</b></td><td class="pjlab">points <span class="muted">${r.avail}: ${ptsLine}</span></td>${SKILLS.map(s => inp("pts", s, 100)).join("")}${perkCell}</tr>
        <tr><td class="pjlab">books</td>${SKILLS.map(s => inp("books", s, (r.e.books?.[s] || 0) + r.left[s])).join("")}</tr>
        <tr class="pjval"><td class="pjlab">skill after</td>${SKILLS.map(valCell).join("")}</tr></tbody>`;
    }).join("");
    const mag = c.has("Comprehension") ? 20 : 10;
    return `<details class="pj" ${st.projOpen === false ? "" : "open"}><summary><b>Project ahead</b> <span class="muted">plan your next level-ups from the save</span></summary>
      <p class="note">Type the points you will spend at each level-up and the books you will read before it (+${c.per} each). Values stop at 100. At a perk level, the perk is checked against the skills after that level's points, as the game does. "Opens here" lists perks you first qualify for. When your save reaches a level, its row drops off.</p>
      <div class="pjbar"><span>Levels ahead</span><button class="btn" data-pj="less" ${P.n <= 1 ? "disabled" : ""} aria-label="Fewer levels">-</button><b>${P.n}</b><button class="btn" data-pj="more" ${P.n >= 20 ? "disabled" : ""} aria-label="More levels">+</button>
        <button class="btn" data-pj="clear">Clear projection</button></div>
      <div class="tbl"><table class="pjt">${head}${body}</table></div>
      <h4 class="pjh">Locks and terminals at a place</h4>
      <p class="note">Lock and terminal tiers need Lockpick or Science: Very Easy 0, Easy 25, Average 50, Hard 75, Very Hard 100. A Locksmith's Reader or Programmer's Digest adds ${mag} while it lasts.</p>
      <input type="search" id="pjQ" list="pjPlaceList" placeholder="Type a place, such as REPCONN" value="${esc(st.projQ || "")}" aria-label="Place to check"><datalist id="pjPlaceList"></datalist>
      <div id="pjPlaces"></div></details>`;
  }
  // The map data is large, so it loads the first time the place check needs it.
  let mapItems = null, mapLoading = false;
  function loadMapData(done) {
    if (mapItems) return done();
    if (mapLoading) return;
    mapLoading = true;
    const s = document.createElement("script");
    s.src = "../map/map-data.js";
    s.onload = () => {
      const D = window.FNV_MAP || Object.values(window).find(x => x && Array.isArray(x.items) && Array.isArray(x.maps));
      mapItems = (D?.items || []).filter(i => i[1] === "locks" || i[1] === "terminals");
      done();
    };
    s.onerror = () => { mapItems = []; done(); };
    document.head.appendChild(s);
  }
  function renderPlaces() {
    const out = $("#pjPlaces"); if (!out || !projCtx) return;
    const q = (st.projQ || "").trim().toLowerCase();
    if (!q) { out.innerHTML = ""; return; }
    if (!mapItems) { out.innerHTML = `<p class="muted">Loading the map data...</p>`; return loadMapData(renderPlaces); }
    if (!$("#pjPlaceList").options.length) $("#pjPlaceList").innerHTML = [...new Set(mapItems.map(i => i[5]))].sort().map(n => `<option value="${esc(n)}">`).join("");
    const { c, rows } = projCtx, mag = c.has("Comprehension") ? 20 : 10;
    const now = s => Math.min(100, c.skNow(s) ?? 0);
    const byPlace = {};
    for (const i of mapItems) if (i[5].toLowerCase().includes(q)) (byPlace[i[5]] ||= {})[i[1]] = i[7];
    const places = Object.keys(byPlace).sort().slice(0, 15);
    if (!places.length) { out.innerHTML = `<p class="muted">No place with locks or terminals matches.</p>`; return; }
    const chips = (note, skill) => [...String(note).matchAll(/(\d+) (Very Easy|Easy|Average|Hard|Very Hard|key only)/g)].map(([, n, tier]) => {
      if (tier === "key only") return `<span class="req txt">${n} key only</span>`;
      const need = TIER[tier], have = now(skill);
      if (have >= need) return `<span class="req ok">${n} ${tier}</span>`;
      const at = rows.find(r => r.val[skill] >= need)?.L;
      const hint = [have + mag >= need ? `with the magazine now` : "", at ? `level ${at} by your projection` : ""].filter(Boolean).join("; ");
      return `<span class="req" title="${esc(skill)} ${need}; you have ${have}">${n} ${tier}: ${esc(skill)} ${need}${hint ? ` (${esc(hint)})` : ""}</span>`;
    }).join("");
    out.innerHTML = `<ul class="pjplaces">${places.map(pl => `<li><b>${esc(pl)}</b>
      ${byPlace[pl].locks ? `<div>Locks: ${chips(byPlace[pl].locks, "Lockpick")}</div>` : ""}
      ${byPlace[pl].terminals ? `<div>Terminals: ${chips(byPlace[pl].terminals, "Science")}</div>` : ""}</li>`).join("")}</ul>`
      + (Object.keys(byPlace).length > places.length ? `<p class="muted">${Object.keys(byPlace).length - places.length} more places match; type more of the name.</p>` : "");
  }
  // Projection edits redraw only Your game, then put focus back where it went.
  host.addEventListener("change", e => {
    const t = e.target, k = t.dataset?.pj; if (!k || k === "q") return;
    const P = st.proj ||= { n: 4, lv: {} }, L = Number(t.dataset.l);
    const e2 = P.lv[L] ||= {};
    if (k === "perk") { if (t.value === (active().picks[L]?.perk || "")) delete e2.perk; else e2.perk = t.value; }
    if (k === "pts" || k === "books") {
      const n = Math.max(0, Math.min(100, Math.floor(Number(t.value) || 0)));
      e2[k] ||= {}; if (n) e2[k][t.dataset.k] = n; else delete e2[k][t.dataset.k];
    }
    save();
    setTimeout(() => {
      const a = document.activeElement, key = a?.dataset?.pj ? `[data-pj="${a.dataset.pj}"][data-l="${a.dataset.l}"]${a.dataset.k ? `[data-k="${CSS.escape(a.dataset.k)}"]` : ""}` : null;
      renderLive(render.sims[0]);
      const el = key && host.querySelector(key); if (el) { el.focus({ preventScroll: true }); el.select?.(); }
    });
  });
  host.addEventListener("click", e => {
    const t = e.target.closest("button[data-pj]"); if (!t) return;
    const P = st.proj ||= { n: 4, lv: {} };
    if (t.dataset.pj === "more") P.n = Math.min(20, P.n + 1);
    if (t.dataset.pj === "less") P.n = Math.max(1, P.n - 1);
    if (t.dataset.pj === "clear" && confirm("Clear every projected level?")) P.lv = {};
    save(); renderLive(render.sims[0]);
  });
  host.addEventListener("input", e => { if (e.target.id === "pjQ") { st.projQ = e.target.value; renderPlaces(); } });
  host.addEventListener("toggle", e => { if (e.target.classList?.contains("pj")) st.projOpen = e.target.open; }, true);

  function render() {
    const sims = shown().map(b => simulate(b));
    renderBuilds(sims);
    renderCompare(sims);
    renderCharts(sims);
    renderEditor(sims[0]);
    renderImpact(sims[0]);
    renderGear(sims[0]);
    renderImplants(sims[0]);
    renderPerkGrid(sims[0]);
    renderPerkList(sims[0]);
    renderTraitList(sims[0]);
    renderTimeline(sims[0]);
    renderLive(sims[0]);
    $("#activeName").textContent = sims[0].b.name;
    save();
    render.sims = sims;
  }

  // ---------- Events ----------
  const keepScroll = fn => { const y = scrollY; fn(); render(); scrollTo(0, y); };
  host.addEventListener("click", e => {
    const t = e.target.closest("[data-act]"); if (!t || t.tagName === "SELECT" || t.tagName === "INPUT") return;
    const b = active(), act = t.dataset.act;
    if (act === "slot") return openPicker(Number(t.dataset.l));
    if (act === "ppClose") return closePicker();
    // Hide and unhide re-render the picker in place, keeping its scroll position.
    if (act === "ppHide" || act === "ppUnhide" || act === "ppUnhideAll") {
      const set = new Set(st.hidden || []);
      if (act === "ppHide") set.add(t.dataset.perk);
      if (act === "ppUnhide") set.delete(t.dataset.perk);
      if (act === "ppUnhideAll") set.clear();
      st.hidden = [...set].sort(); save();
      const y = $("#ppBody").scrollTop, d = dlg().scrollTop;
      renderPicker(render.sims[0]);
      $("#ppBody").scrollTop = y; dlg().scrollTop = d;
      return;
    }
    // Category filter in the picker: each button toggles one category; none pressed shows all.
    if (act === "ppCat" || act === "ppCatAll") {
      const set = new Set(st.ppCat || []);
      if (act === "ppCatAll") set.clear(); else if (set.has(t.dataset.cat)) set.delete(t.dataset.cat); else set.add(t.dataset.cat);
      st.ppCat = [...set]; save();
      renderPicker(render.sims[0]);
      $("#ppBody").scrollTop = 0;
      return;
    }
    if (act === "swap") {
      const L = pickL;
      swapPicks(b, L, Number(t.dataset.from));
      closePicker(); keepScroll(() => {});
      return host.querySelector(`.pslot[data-l="${L}"]`)?.focus({ preventScroll: true });
    }
    if (act === "choose") {
      const L = pickL;
      const name = t.dataset.perk;
      if (!name) delete b.picks[L];
      else if (b.picks[L]?.perk !== name) {
        // A perk from a later slot moves here, and this slot's old pick takes its place there.
        const from = moveFrom(b, name, L), old = b.picks[L];
        b.picks[L] = from !== null ? { ...b.picks[from] } : { perk: name };
        if (from !== null) { if (old) b.picks[from] = old; else delete b.picks[from]; }
      }
      closePicker(); keepScroll(() => {});
      return host.querySelector(`.pslot[data-l="${L}"]`)?.focus({ preventScroll: true });
    }
    keepScroll(() => {
      if (act === "select") st.active = t.dataset.id;
      if (act === "dup") { const c = JSON.parse(JSON.stringify(b)); c.id = uid(); c.name = b.name + " copy"; st.builds.push(c); st.compare = [...new Set([b.id, ...st.compare])]; st.active = c.id; }
      if (act === "rename") { const n = prompt("Build name", b.name); if (n && n.trim()) b.name = n.trim().slice(0, 40); }
      if (act === "delete" && st.builds.length > 1 && confirm(`Delete the build "${b.name}"?`)) { st.builds = st.builds.filter(x => x.id !== b.id); st.compare = st.compare.filter(id => id !== b.id); st.active = st.builds[0].id; }
      if (act === "sp") { const k = t.dataset.k, d = Number(t.dataset.d); b.special[k] = Math.max(1, Math.min(10, b.special[k] + d)); }
      if (act === "applyBest") applyBest(st.goal in GOALS ? st.goal : "taken");
      if (act === "ladder") { const id = t.dataset.k + t.dataset.v; ladderPick = ladderPick === id ? null : id; }
      if (act === "up" || act === "down") { const o = b.alloc.order, i = Number(t.dataset.i), j = act === "up" ? i - 1 : i + 1; [o[i], o[j]] = [o[j], o[i]]; }
    });
  });
  host.addEventListener("change", e => {
    const t = e.target, act = t.dataset.act; if (!act) return;
    const b = active();
    keepScroll(() => {
      if (act === "compare") {
        if (t.checked) st.compare = [...st.compare.filter(id => id !== t.dataset.id), t.dataset.id].slice(-2);
        else st.compare = st.compare.filter(id => id !== t.dataset.id);
      }
      if (act === "preset" && PRESETS[t.value]) { const c = PRESETS[t.value](); st.builds.push(c); st.compare = [...new Set([b.id, ...st.compare])].slice(-2); st.active = c.id; }
      if (act === "trait") { b.traits[Number(t.dataset.i)] = t.value; b.traits = b.traits.filter((x, i, a) => x && a.indexOf(x) === i); }
      if (act === "cap") b.cap = Number(t.value);
      if (act === "perkEvery") {
        b.perkEvery = t.checked;
        if (!t.checked) for (const l of Object.keys(b.picks)) if (!isPerkLevel(b, Number(l))) delete b.picks[l];
      }
      if (act === "tag") b.tags[Number(t.dataset.i)] = t.value;
      if (act === "implant") { b.implants ||= {}; if (t.value === "") delete b.implants[t.dataset.k]; else b.implants[t.dataset.k] = Math.max(1, Math.min(50, Number(t.value))); }
      if (act === "skilledOn") b.skilled = t.checked ? { on: true, early: b.skilled?.early ?? 2, n: b.skilled?.n ?? 1, level: b.skilled?.level || 20 } : { ...(b.skilled || {}), on: false };
      if (act === "skilledE") b.skilled.early = Math.max(0, Math.min(2, Number(t.value) || 0));
      if (act === "skilledN") b.skilled.n = Math.max(0, Math.min(20, Number(t.value) || 0));
      if (act === "skilledL") b.skilled.level = Math.max(1, Math.min(50, Number(t.value) || 20));
      if (act === "implantBuy") { b.implants ||= {}; if (t.checked) b.implants[t.dataset.k] = 12; else delete b.implants[t.dataset.k]; }
      if (act === "spine") b.spine = t.value;
      if (act === "divide") b.divide = t.checked ? { level: 30, stat: "S" } : null;
      if (act === "divideL") b.divide.level = Math.max(1, Math.min(50, Number(t.value) || 30));
      if (act === "divideS") b.divide.stat = t.value;
      if (act === "hold") b.books.hold = t.checked;
      if (act === "paceL") b.books.pace[Number(t.dataset.i)][0] = Math.max(1, Math.min(50, Number(t.value) || 1));
      if (act === "paceP") b.books.pace[Number(t.dataset.i)][1] = Math.max(0, Math.min(100, Number(t.value) || 0));
      if (act === "goal") st.goal = t.value;
      if (act === "mode") b.alloc.mode = t.value;
      if (act === "foresight") b.alloc.foresight = t.checked;
      if (act === "target") { b.alloc.targets ||= {}; b.alloc.targets[t.dataset.k] = Math.max(0, Math.min(100, Number(t.value) || 0)); }
      if (act === "pick") { if (t.value) b.picks[t.dataset.l] = { perk: t.value }; else delete b.picks[t.dataset.l]; }
      if (act === "pickStat") b.picks[t.dataset.l].stat = t.value;
      if (act === "gear") { b.gear = (b.gear || []).filter(id => id !== t.dataset.id); if (t.checked) b.gear.push(t.dataset.id); }
      if (act === "pickSkill") b.picks[t.dataset.l].skill = t.value;
    });
  });
  // Your perks: drag a perk card onto another slot to swap the two picks.
  let dragL = null;
  const dropCard = e => { const c = e.target.closest?.("#perkGrid .pcard[data-dl]"); return c && dragL !== null && Number(c.dataset.dl) !== dragL ? c : null; };
  host.addEventListener("dragstart", e => {
    const c = e.target.closest?.("#perkGrid .pcard[draggable]"); if (!c) return;
    dragL = Number(c.dataset.dl);
    e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(dragL));
    c.classList.add("dragging");
  });
  host.addEventListener("dragover", e => { const c = dropCard(e); if (!c) return; e.preventDefault(); e.dataTransfer.dropEffect = "move"; c.classList.add("dropto"); });
  host.addEventListener("dragleave", e => { const c = dropCard(e); if (c && !c.contains(e.relatedTarget)) c.classList.remove("dropto"); });
  host.addEventListener("drop", e => {
    const c = dropCard(e); if (!c) return;
    e.preventDefault();
    const from = dragL, to = Number(c.dataset.dl); dragL = null;
    keepScroll(() => swapPicks(active(), from, to));
  });
  host.addEventListener("dragend", () => { dragL = null; for (const c of host.querySelectorAll("#perkGrid .dragging, #perkGrid .dropto")) c.classList.remove("dragging", "dropto"); });
  host.addEventListener("pointermove", e => {
    const svg = e.target.closest("#chartTotal svg, #chartSkills svg");
    if (!svg) return;
    showHover(hover(svg, e.clientX), svg, render.sims);
  });
  host.addEventListener("pointerleave", hideHover);
  host.addEventListener("toggle", e => { const d = e.target; if (d.classList?.contains("bk")) d.open ? openBooks.add(d.dataset.skill) : openBooks.delete(d.dataset.skill); }, true);
  host.addEventListener("pointerout", e => { if (e.target.closest("svg") && !e.relatedTarget?.closest?.("#chartTotal svg, #chartSkills svg")) hideHover(); });
  // Keyboard: focus a chart, then step the crosshair with the arrow keys.
  host.addEventListener("keydown", e => {
    const svg = e.target.closest?.("#chartTotal svg, #chartSkills svg");
    if (!svg || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    const cap = Number(svg.dataset.cap);
    showHover(Math.max(1, Math.min(cap, (hoverL || 1) + (e.key === "ArrowLeft" ? -1 : 1))), svg, render.sims);
  });
  host.addEventListener("focusout", e => { if (e.target.closest?.("svg")) hideHover(); });

  // Perks tab controls (outside the planner section).
  PL("plControls")?.addEventListener("click", e => {
    const k = e.target.closest("[data-plkind]");
    if (k) { st.pl.kind = k.dataset.plkind; save(); renderPerkList(render.sims[0]); }
    if (e.target.id === "plUnmet") { st.pl.unmet = !st.pl.unmet; save(); renderPerkList(render.sims[0]); }
  });
  PL("plSort")?.addEventListener("change", e => { st.pl.sort = e.target.value; save(); renderPerkList(render.sims[0]); });
  for (const [id, key] of [["plLevel", "lvl"], ["plSpecial", "spec"], ["plSkill", "skill"], ["plImpl", "impl"]])
    PL(id)?.addEventListener("change", e => { st.pl[key] = e.target.value; save(); renderPerkList(render.sims[0]); });
  PL("plQ")?.addEventListener("input", () => renderPerkList(render.sims[0]));
  $("#ppQ").addEventListener("input", () => renderPicker(render.sims[0]));
  $("#ppAll").addEventListener("change", e => { st.ppAll = e.target.checked; save(); renderPicker(render.sims[0]); });
  // Escape or Close: hand focus back to the slot that opened the picker.
  $("#perkPick").addEventListener("close", () => { host.querySelector(`.pslot[data-l="${pickL}"]`)?.focus({ preventScroll: true }); });
  // A click on the backdrop (outside the dialog box) closes it.
  $("#perkPick").addEventListener("click", e => { if (e.target === e.currentTarget) closePicker(); });
  // toggle does not bubble; catch it on the way down to remember the hidden list's open state.
  $("#ppBody").addEventListener("toggle", e => { if (e.target.classList?.contains("pphidden")) ppHidOpen = e.target.open; }, true);

  render();
  pollLive();
})();
