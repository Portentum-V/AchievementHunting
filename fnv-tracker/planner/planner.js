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
  const PERK = Object.fromEntries(PERKS.map(p => [p.name, p]));
  const TRAIT = Object.fromEntries((B.traits || []).map(t => [t.name, t]));
  const BOOKS = {};
  for (const b of B.books) if (GOV[b.skill]) BOOKS[b.skill] = (BOOKS[b.skill] || 0) + 1;

  // ---------- Builds ----------
  const LS = "fnv-build-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch { return {}; } };
  let st = Object.assign({ builds: [], active: null, compare: [], colors: {} }, load());
  // The reference tab shares this key; re-read before writing so neither tab loses the other's fields.
  const save = () => { const f = load(); for (const k of ["builds", "active", "compare", "colors", "goal", "pl"]) f[k] = st[k]; try { localStorage.setItem(LS, JSON.stringify(f)); } catch {} };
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
  const PRESETS = {
    recommended: () => recommended(),
    maxSpecial: () => maxSpecial(),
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
    const raw = s => base(s) + (tags.has(s) ? 15 : 0) + traitSkill[s] + spent[s] + bookPts[s];
    const val = s => Math.max(0, Math.min(100, raw(s)));
    // Foresight: a first pass without spending finds each skill's final value from SPECIAL,
    // tags, traits and books. Spending then stops where those would push the skill past 100.
    const ahead = !pre && b.alloc?.foresight !== false ? simulate(b, true).other : null;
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

        const pick = b.picks[L];
        if (pick && L % 2 === 0) {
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
      // Purchases during this level: implants, then the Lonesome Road point.
      for (const k of KEYS) if (Number(b.implants?.[k]) === L) {
        const limit = base0.E;
        if (implants.size + 1 > limit) { row.events.push(`${k} implant: no free slot (limit ${limit})`); problems.push({ L, text: `${SNAME[k]} implant: no free slot (Endurance limit ${limit})` }); continue; }
        if (sp[k] >= 10) { row.events.push(`${k} implant wasted: already 10`); problems.push({ L, text: `${SNAME[k]} implant wasted: already 10` }); continue; }
        implants.add(k); sp[k]++; row.events.push(`${k} implant`);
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
      row.total = SKILLS.reduce((n, s) => n + row.skills[s], 0);
      row.done = SKILLS.filter(s => row.skills[s] >= 100).length;
      rows.push(row);
    }
    if (pre) return { other: Object.fromEntries(SKILLS.map(s => [s, raw(s)])) };
    const last = rows[rows.length - 1];
    const over = SKILLS.reduce((n, s) => n + Math.max(0, raw(s) - 100), 0);
    const allAt = rows.find(r => r.done === SKILLS.length)?.L || null;
    const perkLevels = rows.filter(r => r.L % 2 === 0 && r.L >= 2).map(r => r.L);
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
    return { b, cap, rows, last, allAt, over, unspent, free, problems, checks, checksBoost, mag, open, targetsMet, implants: implants.size, implantLimit: base0.E, booksRead: Object.values(read).reduce((a, c) => a + c, 0) };
  }

  // ---------- Charts ----------
  // One line per shown build, colors from the validated categorical slots 1-3.
  const COLOR = i => `var(--s${i + 1})`;
  let hoverL = null;
  function lineChart({ w, h, cap, yMax, yTicks, series, pad = { l: 34, r: 10, t: 10, b: 20 }, labelEnds = false, mini = false }) {
    const X = L => pad.l + (w - pad.l - pad.r) * (L - 1) / Math.max(1, cap - 1);
    const Y = v => pad.t + (h - pad.t - pad.b) * (1 - v / yMax);
    let g = "";
    for (const t of yTicks) g += `<line class="grid" x1="${pad.l}" x2="${w - pad.r}" y1="${Y(t)}" y2="${Y(t)}"/><text class="tick" x="${pad.l - 4}" y="${Y(t) + 3}" text-anchor="end">${t}</text>`;
    const xt = mini ? [1, cap] : [1, 10, 20, 30, 40, 50].filter(x => x <= cap);
    for (const t of xt) g += `<text class="tick" x="${X(t)}" y="${h - 4}" text-anchor="middle">${t}</text>`;
    g += `<line class="axis" x1="${pad.l}" x2="${w - pad.r}" y1="${Y(0)}" y2="${Y(0)}"/>`;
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
    $("#chartSkills").innerHTML = SKILLS.map(sk => {
      const ss = sims.map(s => ({ color: COLOR(st.colors[s.b.id]), values: pad(s.rows.map(r => r.skills[sk])) }));
      // One "100 at" number per build, each keyed by its line color.
      const hits = sims.map(s => `<span class="hit"><i style="background:${COLOR(st.colors[s.b.id])}"></i>${s.rows.find(r => r.skills[sk] >= 100)?.L ?? "-"}</span>`).join("");
      return `<figure class="mini" data-skill="${esc(sk)}"><figcaption><b title="${esc(sk)}">${esc(SHORT[sk])}</b> <span title="Level it reaches 100, per build">100 at ${hits}</span></figcaption>
        ${lineChart({ w: 220, h: 96, cap, yMax: 100, yTicks: [0, 100], series: ss, pad: { l: 24, r: 6, t: 6, b: 16 }, mini: true }).svg}</figure>`;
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
      const v = document.createElement("b"); v.textContent = skill ? r.skills[skill] : `${r.total} / 1300`;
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
        <option value="recommended">Recommended plan</option><option value="maxSpecial">Max SPECIAL (10 Intense Training)</option><option value="noComp">Without Comprehension</option>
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
    const eLimit = b.special.E;
    $("#editor").innerHTML = `
      <section><h3>Creation <small class="${used === 40 ? "" : "bad"}">${used} of 40 points${used === 40 ? "" : " (must be 40)"}</small></h3>
        <div class="spec">${KEYS.map(k => `<label title="${esc(SNAME[k])}"><span>${k}</span>
          <button data-act="sp" data-k="${k}" data-d="-1" ${b.special[k] <= 1 ? "disabled" : ""}>-</button><b>${b.special[k]}</b>
          <button data-act="sp" data-k="${k}" data-d="1" ${b.special[k] >= 10 || used >= 40 ? "disabled" : ""}>+</button></label>`).join("")}</div>
        <div class="row2"><label>Trait 1 <select data-act="trait" data-i="0">${traitOpts(b.traits[0])}</select></label>
          <label>Trait 2 <select data-act="trait" data-i="1">${traitOpts(b.traits[1])}</select></label>
          <label>Level cap <select data-act="cap">${[30, 35, 40, 45, 50].map(c => `<option ${c === b.cap ? "selected" : ""}>${c}</option>`).join("")}</select></label></div>
        <div class="note">${b.traits.filter(Boolean).map(t => `${esc(t)}: ${esc(TRAIT[t]?.effect)}`).join(" ") || "No traits."} The cap is 30 plus 5 per story DLC.</div>
        <div class="row2">${[0, 1, 2].map(i => `<label>Tag ${i + 1} <select data-act="tag" data-i="${i}">${skillOpts(b.tags[i])}</select></label>`).join("")}</div>
      </section>
      <section><h3>Implants and Lonesome Road <small>implant limit ${eLimit} at creation, ${s.implantLimit} at the end (base Endurance)</small></h3>
        <div class="row2">${KEYS.map(k => `<label title="${esc(SNAME[k])} implant, 4,000 caps">${k} at level
          <input type="number" min="1" max="50" placeholder="none" data-act="implant" data-k="${k}" value="${b.implants?.[k] ?? ""}"></label>`).join("")}</div>
        <div class="row2"><label><input type="checkbox" data-act="divide" ${b.divide ? "checked" : ""}> Divide Survivor</label>
          ${b.divide ? `<label>at level <input type="number" min="1" max="50" data-act="divideL" value="${b.divide.level}"></label>
          <label>into <select data-act="divideS">${statOpts(b.divide.stat)}</select></label>` : ""}</div>
        <div class="note">Levels are when you buy them. Implants cost 4,000 caps each at the New Vegas Medical Clinic.
          The implant limit is your base Endurance: Dr. Usanagi compares the implants installed with GetBaseActorValue Endurance.
          Creation, Intense Training into Endurance and the Lonesome Road point raise it. The Endurance implant does not: it is an ability, a permanent bonus but not base, so it counts for perks but adds no slot.
          Sub-Dermal Armor and Monocyte Breeder use slots too; the Old World Blues Sink Auto-Doc implants do not.</div>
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
        <div class="note">Each level first pays for the skill requirements of the perks you take at that level and the next. With foresight, no point is spent where a later book or SPECIAL raise would push the skill past 100.</div>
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
  // Boost per stat for dialogue checks: your loadout plus the strongest chem. Without item data,
  // the summary table in build-data.js stands in.
  function boostFor(b, k) {
    if (!ITEMS.length) return { worn: BOOST[k]?.worn || 0, temp: BOOST[k]?.temp || 0, wornWhat: BOOST[k]?.wornWhat || "", tempWhat: BOOST[k]?.tempWhat || "" };
    const lo = loadout(b), c = bestChem(k);
    return { worn: lo.worn[k], temp: c?.m || 0, wornWhat: lo.worn[k] ? "your gear" : "no gear in your loadout", tempWhat: c ? c.i.name : "no chem" };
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
  const GOALS = {
    taken: { label: "Only the perks this build takes", t: (k, b) => takenT(b, k) },
    perks: { label: "Every perk requirement (checks with chems and gear)", t: k => PERK_T[k] },
    all: { label: "Every perk and dialogue check, all permanent", t: k => Math.max(PERK_T[k], CHECK_T[k]) },
  };
  const BOOST = B.boosts || {};
  function itPlan(s, goal) {
    const b = s.b;
    const traits = (b.traits || []).map(t => TRAIT[t]).filter(Boolean);
    const tr = k => traits.reduce((n, t) => n + (t.special?.[k] || 0), 0);
    const imp = k => (Number(b.implants?.[k]) ? 1 : 0);
    // Base Endurance must cover every planned implant; the Endurance implant and traits sit on top.
    const slots = KEYS.reduce((n, k) => n + imp(k), 0);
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
    for (let i = itLevels.length, l = 2; i < stats.length && l <= 50; l += 2) if (!b.picks[l]) { b.picks[l] = { perk: "Intense Training", stat: stats[i] }; i++; }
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

  // Your perks: every perk slot in order, with art, description and any unmet requirement.
  function renderPerkGrid(s) {
    const b = s.b;
    const slots = s.rows.filter(r => r.L >= 2 && r.L % 2 === 0);
    const taken = slots.filter(r => b.picks[r.L]).length;
    const it = slots.filter(r => b.picks[r.L]?.perk === "Intense Training").length;
    $("#perkSum").textContent = `${taken} of ${slots.length} slots taken, ${it} on Intense Training; pick them in the level-by-level table`;
    $("#perkGrid").innerHTML = slots.map(r => {
      const pk = b.picks[r.L];
      if (!pk) return `<div class="pcard free"><div></div><div><h4>Level ${r.L} <small>free slot</small></h4></div></div>`;
      const extra = pk.perk === "Intense Training" && pk.stat ? ` (${esc(SNAME[pk.stat])})` : pk.perk === "Tag!" && pk.skill ? ` (${esc(pk.skill)})` : "";
      return `<div class="pcard ${r.unmet.length ? "bad" : ""}">${picon(pk.perk, 48) || "<div></div>"}<div>
        <h4>${esc(pk.perk)}${extra} <small>level ${r.L}</small></h4><p>${esc(pdesc(pk.perk))}</p>
        ${r.unmet.length ? `<p class="bad">! ${esc(r.unmet.join(", "))}</p>` : ""}</div></div>`;
    }).join("");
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
    PL("perksBuild").textContent = s.b.name;
    const kinds = ["all", ...Object.keys(KIND_LABEL).filter(k => B.perks.some(p => p.kind === k))];
    PL("plKinds").innerHTML = kinds.map(k => `<button class="chip" data-plkind="${k}" aria-pressed="${cfg.kind === k}">${esc(k === "all" ? "All" : KIND_LABEL[k])}</button>`).join(" ");
    PL("plSort").value = cfg.sort;
    PL("plUnmet").setAttribute("aria-pressed", !!cfg.unmet);
    const taken = {};
    for (const [lv, pk] of Object.entries(s.b.picks)) if (pk?.perk) (taken[pk.perk] ||= []).push(Number(lv));
    const q = (PL("plQ").value || "").trim().toLowerCase();
    let list = B.perks.map(p => ({ p, at: readyAt(s, p), info: INFO[p.name] || {} }))
      .filter(x => (cfg.kind === "all" || x.p.kind === cfg.kind) && (!cfg.unmet || x.at === null)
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
      if (r.L >= 2 && r.L % 2 === 0) {
        const pick = b.picks[r.L] || {};
        const opts = PERKS.filter(p => p.level <= r.L).map(p => {
          const miss = [...Object.entries(p.req?.special || {}).filter(([k, n]) => r.spPre[k] < n).map(([k, n]) => k + n),
            ...Object.entries(p.req?.skills || {}).filter(([k, n]) => r.skPre[k] < n).map(([k, n]) => SHORT[k] + " " + n)];
          return `<option value="${esc(p.name)}" ${p.name === pick.perk ? "selected" : ""}>${esc(p.name)}${miss.length ? " (needs " + esc(miss.join(", ")) + ")" : ""}</option>`;
        }).join("");
        perk = (pick.perk ? `<span title="${esc(pdesc(pick.perk))}">${picon(pick.perk, 24)}</span>` : "") +
          `<select data-act="pick" data-l="${r.L}" title="${esc(pick.perk ? pdesc(pick.perk) : "Free perk slot")}"><option value="">-- free slot --</option>${opts}</select>`;
        if (pick.perk === "Intense Training") perk += `<select data-act="pickStat" data-l="${r.L}">${KEYS.map(k => `<option ${k === pick.stat ? "selected" : ""}>${k}</option>`).join("")}</select>`;
        if (pick.perk === "Tag!") perk += `<select data-act="pickSkill" data-l="${r.L}"><option value="">skill</option>${SKILLS.map(k => `<option ${k === pick.skill ? "selected" : ""}>${esc(k)}</option>`).join("")}</select>`;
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

  function render() {
    const sims = shown().map(b => simulate(b));
    renderBuilds(sims);
    renderCompare(sims);
    renderCharts(sims);
    renderEditor(sims[0]);
    renderImpact(sims[0]);
    renderGear(sims[0]);
    renderPerkGrid(sims[0]);
    renderPerkList(sims[0]);
    renderTraitList(sims[0]);
    renderTimeline(sims[0]);
    $("#activeName").textContent = sims[0].b.name;
    save();
    render.sims = sims;
  }

  // ---------- Events ----------
  const keepScroll = fn => { const y = scrollY; fn(); render(); scrollTo(0, y); };
  host.addEventListener("click", e => {
    const t = e.target.closest("[data-act]"); if (!t || t.tagName === "SELECT" || t.tagName === "INPUT") return;
    const b = active(), act = t.dataset.act;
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
      if (act === "tag") b.tags[Number(t.dataset.i)] = t.value;
      if (act === "implant") { b.implants ||= {}; if (t.value === "") delete b.implants[t.dataset.k]; else b.implants[t.dataset.k] = Math.max(1, Math.min(50, Number(t.value))); }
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
  host.addEventListener("pointermove", e => {
    const svg = e.target.closest("#chartTotal svg, #chartSkills svg");
    if (!svg) return;
    showHover(hover(svg, e.clientX), svg, render.sims);
  });
  host.addEventListener("pointerleave", hideHover);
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
  PL("plQ")?.addEventListener("input", () => renderPerkList(render.sims[0]));

  render();
})();
