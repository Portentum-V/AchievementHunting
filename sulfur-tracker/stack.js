// Totals SULFUR stat modifiers the way the game stacks them, for the oils,
// attachments, and gear pages, and applies them to one weapon's base values. The game's CharacterStat.CalculateFinalValue sorts a stat's
// modifiers by type, then: flat values (type 100) add to the base, percent-add
// values (200) sum into one multiplier, clamped to 0.01x-10x, and each
// percent-mult value (300) multiplies on its own. The total is shown as the
// tooltip would show one modifier: a flat change, a percent change, or both.
window.SulfurStack = (() => {
  const num = v => { const r = Math.round(v * 100) / 100; return String(r === 0 ? 0 : r); };
  const sign = v => (v >= 0 ? "+" : "");

  // The total of one attribute's modifiers: flat sum, percent factor, and how
  // many modifiers went in.
  function total(list) {
    let flat = 0, add = 0, mult = 1, hasFlat = false, hasPct = false;
    for (const m of list) {
      if (m.t === 200) { add += m.v; hasPct = true; }
      else if (m.t === 300) { mult *= 1 + m.v; hasPct = true; }
      else { flat += m.v; hasFlat = true; }
    }
    const clamped = 1 + add < 0.01 || 1 + add > 10;
    const factor = Math.min(Math.max(1 + add, 0.01), 10) * mult;
    return { flat, factor, hasFlat, hasPct, clamped, n: list.length };
  }

  const flatText = (v, info) =>
    (info.factor ? "x" + num(v) : info.pct ? sign(v) + num(v * 100) + "%" : sign(v) + num(v) + (info.unit || "")) + (info.unitName || "");

  // mods: [{a: attribute key, v: value, t: modType}]; attrs: key -> label, dir,
  // and format flags. Returns one row per attribute, in first-seen order:
  // {a, text, kind, n, flat, factor, clamped}.
  function combine(mods, attrs) {
    const by = new Map();
    for (const m of mods) {
      if (!by.has(m.a)) by.set(m.a, []);
      by.get(m.a).push(m);
    }
    const rows = [];
    for (const [a, list] of by) {
      const info = attrs[a] || { label: a, dir: 0 };
      const s = total(list);
      const pct = s.factor - 1;
      let text, net;
      if (info.bool) {
        text = info.label; net = Math.sign(s.flat) || 1;
      } else {
        const flatNet = s.hasFlat ? Math.sign(Math.round(s.flat * 1e4)) : 0;
        const pctNet = s.hasPct ? Math.sign(Math.round(pct * 1e4)) : 0;
        net = !s.hasPct ? flatNet : !s.hasFlat ? pctNet : flatNet === pctNet || !pctNet ? flatNet : !flatNet ? pctNet : 0;
        if (info.inc) text = net > 0 ? info.inc : net < 0 ? info.dec : info.label + ": no change";
        else {
          const parts = [];
          if (s.hasFlat) parts.push(flatText(s.flat, info));
          if (s.hasPct) parts.push(sign(pct) + num(pct * 100) + "%");
          text = `${info.label}: ${parts.join(", then ")}`;
        }
      }
      const kind = !info.dir || !net ? "side" : net * info.dir > 0 ? "good" : "bad";
      rows.push({ a, text, kind, n: s.n, flat: s.flat, factor: s.factor, clamped: s.clamped });
    }
    return rows;
  }

  // CharacterStat.CalculateFinalValue for one attribute: the modifiers sort by
  // type, so the order they went on in never matters. Flat values add to the
  // base, percent-add values sum into one multiplier clamped to 0.01x-10x, and
  // each percent-mult value multiplies on its own. The game rounds to 4 places.
  function finalValue(base, list) {
    const s = total(list);
    return Math.round((base + s.flat) * s.factor * 1e4) / 1e4;
  }

  // ItemStats.GetPelletDamage: a flat damage bonus splits across a shot's pellets.
  function pelletDamage(base, list, pellets) {
    const s = total(list);
    const dmg = finalValue(base, list);
    return pellets <= 1 ? dmg : dmg - s.flat * (1 - 1 / pellets) * s.factor;
  }

  // Attributes a weapon page always shows, when the weapon has them.
  const CORE = ["Damage", "RPM", "Spread", "CritChance", "MaxDurability"];
  const MELEE_CORE = ["Damage", "MaxDurability"];

  // One row per attribute for a weapon with these modifiers: the base value,
  // the final value, and both as text. weapon comes from weapons-data.js.
  function weaponRows(weapon, mods, attrs) {
    const by = new Map();
    for (const m of mods) {
      if (!by.has(m.a)) by.set(m.a, []);
      by.get(m.a).push(m);
    }
    const melee = weapon.type === "Melee";
    const keys = [...new Set([...(melee ? MELEE_CORE : CORE), ...by.keys()])];
    const pellets = weapon.base.ProjectileAmount || 1;
    const rows = [];
    for (const a of keys) {
      const info = attrs[a] || { label: a };
      const list = by.get(a) || [];
      if (!(a in weapon.base) && !list.length && a !== "CritChance") continue;
      const base = weapon.base[a] ?? 0;
      const fin = finalValue(base, list);
      let show;
      if (a === "Damage") {
        const per = v => num(v) + (pellets > 1 ? " x" + pellets : "");
        show = v => per(v === base ? base : pelletDamage(base, list, pellets));
      } else if (a === "FullAuto") show = v => (v > 0 ? "Full auto" : "Semi-automatic");
      else if (info.bool) show = v => (v > 0 ? "Yes" : "No");
      else if (a === "KickMultiplier" && weapon.kick != null) show = v => `${num(v * 100)}% (recoil ${num(weapon.kick * v)})`;
      else if (info.pct) show = v => num(v * 100) + "%";
      else if (a in weapon.base && base === 1 && !["ProjectileAmount", "Damage", "RPM"].includes(a)) show = v => "x" + num(v);
      else if (a === "RPM" || a === "MaxDurability" || a === "ProjectileAmount") show = v => String(Math.round(v));
      else show = v => num(v) + (info.unit || "");
      const label = a === "FullAuto" ? "Fire mode" : a === "KickMultiplier" ? "Kick" : info.label;
      const dir = info.dir ?? 0;
      const kind = fin === base || !dir ? "side" : (fin - base) * dir > 0 ? "good" : "bad";
      rows.push({ a, label, base: show(base), final: show(fin), changed: fin !== base, kind, n: list.length });
    }
    return rows;
  }

  return { combine, finalValue, pelletDamage, weaponRows };
})();
