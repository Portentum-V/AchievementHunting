// The weapon section of the oils and attachments pages' side panel: pick a
// weapon as the base, count the other page's picks too, and see the weapon's
// final values. Needs stack.js and weapons-data.js; oils-data.js and
// attachments-data.js are optional. Both pages share the weapon choice.
window.SulfurWeaponPanel = (() => {
  const W = window.SULFUR_WEAPONS, O = window.SULFUR_OILS, A = window.SULFUR_ATTACHMENTS;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const LS = "sulfur-base-weapon-v1";
  const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
  const st = Object.assign({ weapon: "", withOils: true, withAttachments: true }, read(LS));
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(st)); } catch {} };
  const weapons = W ? W.weapons.filter(w => w.base) : [];
  const byKey = new Map(weapons.map(w => [w.key, w]));
  if (!byKey.has(st.weapon)) st.weapon = "";

  // Every attribute's wording and direction, from every data file loaded.
  const attrs = Object.assign({}, W?.attrs, O?.attrs, A?.attrs);

  const weapon = () => byKey.get(st.weapon) || null;
  const fits = (w, a) => !!w && (w.fits?.[a.slot] || []).some(k => a.keys.includes(k));

  // The picks saved on each page, read fresh so a change in another tab counts.
  function oilPicks() {
    if (!O) return [];
    const keys = read("sulfur-oils-v1").picked;
    const by = new Map(O.oils.map(o => [o.key, o]));
    return (Array.isArray(keys) ? keys : []).map(k => by.get(k)).filter(Boolean).slice(0, 5);
  }
  function attachmentPicks() {
    if (!A) return [];
    const picked = read("sulfur-attachments-v1").picked || {};
    const by = new Map(A.attachments.map(a => [a.key, a]));
    return A.slots.map(s => by.get(picked[s])).filter(a => a);
  }

  const select = () => {
    if (!weapons.length) return "";
    const groups = W.types.map(t => {
      const ws = weapons.filter(w => w.type === t);
      return ws.length ? `<optgroup label="${esc(t)}">${ws.map(w => `<option value="${esc(w.key)}" ${w.key === st.weapon ? "selected" : ""}>${esc(w.name)}</option>`).join("")}</optgroup>` : "";
    }).join("");
    return `<label class="meta" for="base-weapon">Weapon</label>
      <select id="base-weapon" style="width:100%;margin:2px 0 6px"><option value="">None: show percent totals only</option>${groups}</select>`;
  };

  // other: "oils" or "attachments", the page that is not this one.
  function render(other) {
    const w = weapon();
    const extra = other === "oils" ? oilPicks() : attachmentPicks().filter(a => !w || fits(w, a));
    const on = other === "oils" ? st.withOils : st.withAttachments;
    const page = other === "oils" ? "../oils/index.html" : "../attachments/index.html";
    const toggle = (other === "oils" ? O : A) ? `<label class="meta" style="display:flex;gap:6px;align-items:center">
        <input type="checkbox" id="with-other" ${on ? "checked" : ""}>
        Count the ${extra.length} ${other === "oils" ? "oil" : "attachment"}${extra.length === 1 ? "" : "s"} picked on the <a href="${page}">${other} page</a></label>` : "";
    return { html: select() + toggle, extra: on ? extra : [], weapon: w };
  }

  // The weapon's values before and after the modifiers.
  function table(w, mods) {
    if (!w) return "";
    const rows = SulfurStack.weaponRows(w, mods, attrs);
    return `<h2 style="margin-top:12px">On the ${esc(w.name)}</h2>
      <table class="finals"><thead><tr><th>Stat</th><th>Base</th><th>Final</th></tr></thead><tbody>
      ${rows.map(r => `<tr class="${r.changed ? r.kind : ""}"><td>${esc(r.label)}</td><td>${esc(r.base)}</td><td>${esc(r.final)}</td></tr>`).join("")}
      </tbody></table>`;
  }

  // Wire the controls once; onChange reruns the page's panel.
  function bind(root, other, onChange) {
    root.addEventListener("change", e => {
      if (e.target.id === "base-weapon") { st.weapon = e.target.value; save(); onChange(); }
      else if (e.target.id === "with-other") {
        st[other === "oils" ? "withOils" : "withAttachments"] = e.target.checked; save(); onChange();
      }
    });
    addEventListener("storage", e => {
      if (!e.key || !e.key.startsWith("sulfur-")) return;
      if (e.key === LS) { Object.assign(st, read(LS)); if (!byKey.has(st.weapon)) st.weapon = ""; }
      onChange();
    });
  }

  return { render, table, bind, weapon, fits, attrs };
})();
