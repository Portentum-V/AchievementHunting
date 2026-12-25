// Route links for the Quests and Challenges pages. A route step in guide.js can name items
// (items: ["quest:...", "chal:..."]). For such an item the step's tick (the tracker store's plan
// ticks) is the one record, so a tick or untick on the Playthrough page reaches every page.
// Any other item keeps its own mark in the map store's found[id]. The map page has the same rule.
window.RouteLinks = (() => {
  const G = window.GUIDE || {};
  const LS = G.storageKey || "tracker-" + (G.appid || "game");
  const MS = "fnv-map-v1";
  const read = key => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } };
  const write = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} };
  const LINKS = {}, LEGS = {};
  for (const plan of G.plans || []) for (const st of plan.stages || []) for (const raw of st.steps || []) {
    if (!raw) continue;
    const key = `${st.save || st.title}|${raw.text}`;
    // A quest leg (route_plan.py) names its quest; its last leg also lists it in items.
    if (raw.quest) (LEGS[raw.quest] ||= []).push({ plan: plan.id, key });
    if (!raw.items) continue;
    for (const id of raw.items) (LINKS[id] ||= []).push({ plan: plan.id, key });
  }
  const ticked = (id, plan) => (LINKS[id] || []).some(l => plan[l.plan]?.[l.key]);
  return {
    LS, MS,
    linked: id => !!LINKS[id],
    // begun(id): some leg of the quest is ticked, so it is under way even without a Started mark.
    begun(id, plan = read(LS).plan || {}) { return (LEGS[id] || []).some(l => plan[l.plan]?.[l.key]); },
    // done(id): a linked route step ticked, or else the item's own mark. Pass stores to avoid rereading.
    done(id, found = read(MS).found || {}, plan = read(LS).plan || {}) { return LINKS[id] ? ticked(id, plan) : !!found[id]; },
    set(id, on) {
      const m = read(MS); m.found ||= {};
      if (on && !LINKS[id]) m.found[id] = true; else delete m.found[id];
      write(MS, m);
      if (!LINKS[id]) return;
      const t = read(LS); t.plan ||= {};
      for (const l of LINKS[id]) { const p = t.plan[l.plan] ||= {}; if (on) p[l.key] = true; else delete p[l.key]; }
      write(LS, t);
    },
    stores: () => ({ found: read(MS).found || {}, plan: read(LS).plan || {} }),
  };
})();
