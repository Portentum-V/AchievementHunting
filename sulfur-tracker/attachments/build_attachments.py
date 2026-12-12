"""Build attachments-data.js for the SULFUR attachment page from the installed game.

An attachment goes in one slot of a gun: a sight, a laser, a muzzle device,
a chamber module, or Insurance. A gun takes one attachment per slot, and
only the attachments its model can show. This script reads every attachment,
the weapon modifiers it adds (its tooltip lines), its slot, and the guns it
fits. The laser sights differ only in color, so the page shows them as one
card, except the gold one, which adds crit chance.
It exports icons to icons/ and writes window.SULFUR_ATTACHMENTS for index.html.

    py -m pip install UnityPy dnfile
    py -I build_attachments.py [path to the SULFUR install folder]
"""
import collections
import json
import re
import sys
from datetime import date
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE.parent))  # -I leaves the script folder off the path
from game_files import WEAPON_DIRECTION, WIKI_SEARCH, Game, game_dir  # noqa: E402

OUT = HERE / "attachments-data.js"
ICONS = HERE / "icons"

# WeaponAttachmentSlot names, in page order, with the name each gets.
SLOTS = {"Sight": "Sight", "Laser": "Laser", "Muzzle": "Muzzle", "ChamberModule": "Chamber", "Insurance": "Insurance"}
# InventoryItem.IsAttachmentCompatible: Insurance fits every weapon but this one.
NO_INSURANCE = {"Weapon_Wakizashi"}
# Attributes the tooltip hides but an attachment changes; the page words them so.
HIDDEN = {
    "FullAuto": {"label": "Full auto", "bool": False, "inc": "Fires full auto", "dec": "Fires semi-automatic only"},
    "DisableMuzzleFlash": {"label": "Hides the muzzle flash", "bool": True},
}


def effect(line):
    """'good', 'bad', or 'side' for one tooltip line."""
    d = WEAPON_DIRECTION.get(line["key"], 0)
    if not d:
        return "side"
    return "good" if (line["value"] > 0) == (d > 0) else "bad"


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    game = Game(game_dir())
    E = game.enums
    ICONS.mkdir(exist_ok=True)

    # Which slot each attachment goes in, and which weapons take it.
    slot_of, fits = {}, collections.defaultdict(list)
    for o in game.scripts("WeaponSO"):
        t = o.read_typetree()
        wtype = E["WeaponTypes"].get(t["weaponType"], "None")
        if wtype in ("None", "Throwable") or t["deprecated"] or t["excludeFromDatabase"] or t["m_Name"].endswith("NotUse"):
            continue
        prefab = game.get(o, t["prefab"])
        for slot, ids in game.attachment_fits(game.components(prefab) if prefab else []).items():
            for i in ids:
                slot_of.setdefault(i, slot)
                if t["m_Name"] not in fits[i]:
                    fits[i].append(t["m_Name"])
        if t["m_Name"] not in NO_INSURANCE:
            insurance = next(i for i, x in game.items.items() if x["m_Name"] == "Attachment_Insurance")
            slot_of[insurance] = "Insurance"
            fits[insurance].append(t["m_Name"])

    items, attrs, unknown, slotless = [], {}, collections.Counter(), []
    for i, t in game.items.items():
        if E["UseType"].get(t["useType"]) != "Attachment" or t["deprecated"] or t["excludeFromDatabase"]:
            continue
        if i not in slot_of:
            slotless.append(game.name(t))
            continue
        raw = t.get("modifiersOnAttachToItem") or []
        lines = game.modifier_lines(raw)
        for m in raw:
            key = E["ItemAttributes"].get(m["attribute"])
            if key in HIDDEN:
                h = HIDDEN[key]
                text = h["label"] if h.get("bool") else h["inc"] if m["value"] > 0 else h["dec"]
                lines.append({"key": key, "attribute": m["attribute"], "value": m["value"], "modType": m["modType"],
                              "text": text, "hidden": True})
        for line in lines:
            line["kind"] = effect(line)
            if line["key"] not in WEAPON_DIRECTION:
                unknown[line["key"]] += 1
            attrs.setdefault(line["key"], {**game.item_attr_info(line["attribute"]), **HIDDEN.get(line["key"], {}),
                                           "dir": WEAPON_DIRECTION.get(line["key"], 0)})
        icon = game.save_icon(i, ICONS)
        items.append({
            "name": game.name(t), "key": t["m_Name"], "keys": [t["m_Name"]],
            "url": WIKI_SEARCH + game.name(t).replace(" ", "+"),
            "img": icon and "icons/" + icon, "quality": game.quality(t), "sell": game.sell(t), "grid": game.grid(t),
            "slot": SLOTS[slot_of[i]], "weapons": sorted(fits[i]),
            "effects": [{"text": l["text"], "kind": l["kind"]} for l in lines],
            "mods": [{"a": l["key"], "v": l["value"], "t": l["modType"]} for l in lines],
            # The item's description, such as a scope's magnification or what
            # a chamber module does; the tooltip leaves most of them out.
            "desc": re.sub(r"^Magnification: None$", "No magnification",
                           game.text(f"Items/{t['m_Name']}_description") or (t["description"] or "").strip()) or None,
            "flavor": game.text(f"Items/{t['m_Name']}_flavor"),
        })

    # Laser sights that differ only in color become one card that lists the colors.
    merged, seen = [], {}
    for a in sorted(items, key=lambda a: a["key"]):
        sig = (a["name"], json.dumps(a["mods"]), json.dumps(a["weapons"]))
        color = re.sub(r"(?<=[a-z])(?=[A-Z])", " ", a["key"].replace("Attachment_LaserSight", "")) \
            if a["key"].startswith("Attachment_LaserSight") else None
        if sig in seen:
            first = seen[sig]
            first["keys"].append(a["key"])
            first["colors"].append(color)
            continue
        a["colors"] = [color] if color else []
        seen[sig] = a
        merged.append(a)
    for a in merged:
        if len(a["colors"]) == 1:  # a color with its own effects keeps its color in the name
            a["name"] += f" ({a['colors'][0]})"
            a["colors"] = []
        elif a["colors"] and a["flavor"]:  # the flavor names one color; drop that sentence
            a["flavor"] = re.sub(r"\s*This one emits [^.]*\.", "", a["flavor"]).strip()

    data = {"source": "SULFUR game files", "version": game.version, "built": date.today().isoformat(),
            "slots": [s for s in SLOTS.values() if any(a["slot"] == s for a in merged)],
            "attrs": attrs,
            "attachments": sorted(merged, key=lambda a: (list(SLOTS.values()).index(a["slot"]), a["name"].lower()))}
    OUT.write_text(
        "// Generated by build_attachments.py from the installed SULFUR game files. Do not edit by hand.\n"
        "window.SULFUR_ATTACHMENTS = " + json.dumps(data, ensure_ascii=False, indent=0) + ";\n",
        encoding="utf-8")
    counts = collections.Counter(a["slot"] for a in merged)
    print(f"{len(merged)} attachments ({len(items)} items) -> {OUT.name}, icons -> {ICONS.name}/")
    print("slots:", {s: counts[s] for s in data["slots"]})
    print("in no weapon's slots (left out):", ", ".join(slotless) or "none")
    print("attributes with no direction (marked side effects):", dict(unknown) or "none")
    print("no icon:", ", ".join(a["name"] for a in merged if not a["img"]) or "none")


if __name__ == "__main__":
    main()
