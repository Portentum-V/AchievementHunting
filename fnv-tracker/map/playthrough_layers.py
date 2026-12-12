"""Playthrough layers for the map: dialogue checks, crafting stations, merchants, beds,
water, locks, terminals, Wild Wasteland encounters and pickpocket targets.

build_map.py calls rows(); each row has build_map's item shape, before projection:
[map, layer, name, x, y, place, id, note, achievement keys]. Places with many of one
thing (beds, sinks, locks) become one row per place with counts in the note.
"""
import struct
from collections import Counter, defaultdict

import build_items as bi

# Actor value indexes (FNV): SPECIAL 5-11, skills 32-45.
AV = {5: "Strength", 6: "Perception", 7: "Endurance", 8: "Charisma", 9: "Intelligence", 10: "Agility", 11: "Luck",
      32: "Barter", 34: "Energy Weapons", 35: "Explosives", 36: "Lockpick", 37: "Medicine", 38: "Melee Weapons",
      39: "Repair", 40: "Science", 41: "Guns", 42: "Sneak", 43: "Speech", 44: "Survival", 45: "Unarmed"}
GET_AV, GET_PERM_AV, HAS_PERK, GET_IS_ID = 14, 277, 449, 72
PLAYER = 0x000014
LOCK = {0: "Very Easy", 25: "Easy", 50: "Average", 75: "Hard", 100: "Very Hard", 255: "key only"}
HACK = ["Very Easy", "Easy", "Average", "Hard", "Very Hard"]
# NPC AIDT services bits (FO3/FNV layout)
SERVICES = [(0x1, "weapons"), (0x2, "armor"), (0x4, "alcohol"), (0x8, "books"), (0x10, "food"), (0x20, "chems"),
            (0x40, "stimpaks"), (0x400, "misc"), (0x2000, "potions")]
REPAIR, TRAINING = 0x20000, 0x4000
CRAFT = {"workbench": "Workbench", "reloading bench": "Reloading Bench", "campfire": "Campfire"}
BEDS = ("bed", "bunk", "bedroll", "mattress", "sleeping bag", "cot")
WATER = {"sink": "sink", "water fountain": "water fountain", "toilet": "toilet"}


def scan(data_dir, present, fields):
    """One pass over every plugin: the bases and refs these layers need, later plugins winning."""
    bases, refs, infos, npc_aidt = {}, {}, {}, {}
    for name in present:
        plugin = bi.Plugin(data_dir / name, present)
        g = plugin.gid
        for t, gid, flags, subs, cell, world in plugin.records({"ACTI", "FURN", "TERM", "DOOR", "CONT", "NPC_", "DIAL", "INFO",
                                                                    "REFR", "ACHR", "WRLD", "CELL"}):
            if t in ("ACTI", "FURN", "TERM", "DOOR", "CONT"):
                d = fields(subs)
                bases[gid] = dict(type=t, edid=bi.zstr(d.get("EDID", b"\0")), full=bi.zstr(d["FULL"]) if "FULL" in d else "",
                                  dnam=d.get("DNAM", b""))
            elif t == "NPC_":
                d = fields(subs)
                if len(d.get("AIDT", b"")) >= 12:
                    npc_aidt[gid] = struct.unpack_from("<I", d["AIDT"], 8)[0]
            elif t == "INFO":
                conds, speakers = [], []
                for st, sd in subs:
                    if st != "CTDA" or len(sd) < 28:
                        continue
                    op = sd[0] >> 5
                    val = struct.unpack_from("<f", sd, 4)[0]
                    fn = struct.unpack_from("<H", sd, 8)[0]
                    p1, run_on, ref = bi.u32(sd, 12), bi.u32(sd, 20), bi.u32(sd, 24)
                    on_player = run_on == 1 or (run_on == 2 and g(ref) == PLAYER)
                    if fn in (GET_AV, GET_PERM_AV) and on_player and p1 in AV and op in (2, 3) and val > 0:
                        conds.append("%s %d" % (AV[p1], round(val + (1 if op == 2 else 0))))
                    elif fn == HAS_PERK and on_player and op in (0, 3) and val >= 1:
                        conds.append(("perk", g(p1)))
                    elif fn == GET_IS_ID and run_on == 0 and op == 0 and val >= 1:
                        speakers.append(g(p1))
                if conds and speakers:
                    infos[gid] = (conds, speakers)
                elif gid in infos and not conds:
                    del infos[gid]  # a later plugin removed the check
            elif t in ("REFR", "ACHR"):
                d = fields(subs)
                if "NAME" not in d or len(d.get("DATA", b"")) < 12:
                    continue
                x, y, _z = struct.unpack_from("<fff", d["DATA"], 0)
                refs[gid] = dict(base=g(bi.u32(d["NAME"])), cell=cell, world=world, x=x, y=y, disabled=bool(flags & 0x800),
                                 lock=d["XLOC"][0] if "XLOC" in d else None, owner=g(bi.u32(d["XOWN"])) if "XOWN" in d else 0,
                                 parent=g(bi.u32(d["XESP"])) if "XESP" in d else 0, edid=bi.zstr(d["EDID"]) if "EDID" in d else "")
    return bases, refs, infos, npc_aidt


def plural(n, word):
    return "%d %s%s" % (n, word, "s" if n != 1 else "")


def speaker_name(game, where, a, depth=0):
    """An actor's display name, through templates and leveled lists (the Think Tank's doctors)."""
    if depth > 4 or not a:
        return ""
    name = where.actor_name(a)
    if name:
        return name
    for nxt in game.lvl.get(a, []) + [game.actor.get(a, {}).get("tplt", 0)]:
        name = speaker_name(game, where, nxt, depth + 1)
        if name:
            return name
    return ""


def rows(data_dir, present, fields, game, where, maps, cache, ref_spot, actor_row, unique_ids):
    bases, refs, infos, npc_aidt = scan(data_dir, present, fields)
    out = []

    def place_of(rid):
        r = refs[rid]
        game.refs[rid] = (r["base"], r["cell"], r["world"], r["x"], r["y"], r["disabled"])
        where.live[rid] = game.refs[rid]
        spot = ref_spot(game, where, maps, rid, cache)
        return spot and (spot, where.place_name(rid))

    def grouped(layer, picks, label, note_fn, ach):
        """One row per (map, place): picks is [(ref id, kind)]; note_fn(Counter of kinds) -> text."""
        by = {}
        for rid, kind in picks:
            pl = place_of(rid)
            if not pl:
                continue
            (m, x, y), place = pl
            k = (m, place)
            if k not in by:
                by[k] = [m, layer, label(place), x, y, place, "%s:%08X" % (layer, rid), None, ach, Counter()]
            by[k][9][kind] += 1
        for r in by.values():
            r[7] = note_fn(r.pop())
            out.append(r)

    # Dialogue checks, per speaker: each line gated on the player's skill, SPECIAL or perk.
    per = defaultdict(Counter)
    for conds, speakers in infos.values():
        label = " + ".join(c if isinstance(c, str) else "Perk: " + (game.full.get(c[1]) or "?") for c in conds)
        for s in set(speakers):
            per[s][label] += 1
    for a, checks in per.items():
        if game.rtype.get(a) not in ("NPC_", "CREA", "LVLN", "LVLC"):
            continue
        n = sum(checks.values())
        note = "%d check line%s: %s" % (n, "s" if n > 1 else "", ", ".join("%s%s" % (k, " x%d" % v if v > 1 else "") for k, v in
                                                     sorted(checks.items(), key=lambda kv: (-kv[1], kv[0]))[:12]))
        name = speaker_name(game, where, a)
        r = actor_row(game, where, maps, cache, a, "checks", name or game.edid.get(a, "?"), note, ["a21"])
        if r:
            r[6] = "chk:" + r[6]
            out.append(r)

    # Crafting stations, one marker each.
    for rid, r in refs.items():
        b = bases.get(r["base"])
        if not b or b["type"] != "ACTI" or r["disabled"]:
            continue
        kind = next((v for k, v in CRAFT.items() if b["full"].lower() == k), None)
        if kind:
            pl = place_of(rid)
            if pl:
                (m, x, y), place = pl
                out.append([m, "crafting", kind, x, y, place, "%08X" % rid, "", ["a06"] if kind != "Campfire" else ["a06"]])

    # Merchants: vendor NPCs with a merchant container; services from the NPC's AI data.
    for aref, _cont in game.merchant.items():
        ar = game.refs.get(aref)
        if not ar or aref not in where.live:
            continue
        base = ar[0]
        svc = npc_aidt.get(base, 0)
        info = game.actor.get(base, {})
        if not svc and info.get("tplt"):
            svc = npc_aidt.get(info["tplt"], 0)
        sells = [n for bit, n in SERVICES if svc & bit]
        extra = (["repairs"] if svc & REPAIR else []) + (["trains a skill"] if svc & TRAINING else [])
        spot = ref_spot(game, where, maps, aref, cache)
        if spot:
            note = "; ".join(x for x in (("sells " + ", ".join(sells)) if sells else "", ", ".join(extra)) if x)
            out.append([spot[0], "merchants", where.actor_name(base) or game.edid.get(base, "?"), spot[1], spot[2],
                        where.place_name(aref), "%08X" % aref, note, ["a11"]])

    # Beds without an owner, and water: one row per place.
    beds, water = [], []
    for rid, r in refs.items():
        b = bases.get(r["base"])
        if not b or r["disabled"]:
            continue
        low = b["full"].lower()
        if b["type"] == "FURN" and any(w in low for w in BEDS) and not r["owner"]:
            beds.append((rid, b["full"]))
        elif b["type"] == "ACTI" and low in WATER:
            water.append((rid, WATER[low]))
    grouped("beds", beds, lambda p: "Free beds", lambda c: "%d free: %s" % (sum(c.values()), ", ".join(
        "%s x%d" % kv for kv in c.most_common())), ["a30"])
    grouped("water", water, lambda p: "Water", lambda c: ", ".join("%d %s%s" % (v, k, "s" if v > 1 else "") for k, v in c.most_common()),
            ["a30"])

    # Locks on doors and containers, and terminals to hack: one row per place, counts by level.
    locks, terms = [], []
    for rid, r in refs.items():
        b = bases.get(r["base"])
        if not b or r["disabled"]:
            continue
        if r["lock"] is not None and b["type"] in ("DOOR", "CONT") and r["lock"] in LOCK:
            locks.append((rid, LOCK[r["lock"]]))
        elif b["type"] == "TERM" and len(b["dnam"]) >= 2 and not b["dnam"][1] & 0x02 and "broken" not in b["full"].lower() \
                and b["dnam"][0] < len(HACK):
            terms.append((rid, HACK[b["dnam"][0]]))
    order = ["Very Easy", "Easy", "Average", "Hard", "Very Hard", "key only"]
    fmt = lambda c: ", ".join("%d %s" % (c[k], k) for k in order if c.get(k))
    grouped("locks", locks, lambda p: "Locks", lambda c: "%s: %s" % (plural(sum(c.values()), "lock"), fmt(c)), ["a15"])
    grouped("terminals", terms, lambda p: "Terminals", lambda c: "%s: %s" % (plural(sum(c.values()), "locked terminal"), fmt(c)), ["a19"])

    # Wild Wasteland: named refs whose enable parent is a Wild Wasteland enabler. Unnamed set dressing
    # is left out, and so is content a script checks the trait for, which no enable parent marks.
    enablers = {rid for rid, r in refs.items() if "wildwasteland" in r["edid"].lower()}
    ww = [(rid, nm) for rid, r in refs.items() if r["parent"] in enablers
          for nm in [bases.get(r["base"], {}).get("full") or where.actor_name(r["base"]) or game.full.get(r["base"])] if nm]
    grouped("wildwasteland", ww, lambda p: "Wild Wasteland", lambda c: ", ".join(
        k + (" x%d" % v if v > 1 else "") for k, v in c.most_common(8)), [])

    # Pickpocket targets: placed named NPCs who carry a key or a unique weapon or armor.
    seen = set()
    for rid, (base, cell, world, x, y, dis) in list(where.live.items()):
        if dis or game.rtype.get(base) != "NPC_" or base in seen:
            continue
        info = game.actor.get(base)
        if not info:
            continue
        loot = sorted({game.full.get(i, "") for i in info["inv"]
                       if game.full.get(i) and (game.rtype.get(i) == "KEYM" or i in unique_ids)})
        if not loot or not game.full.get(base):
            continue
        seen.add(base)
        spot = ref_spot(game, where, maps, rid, cache)
        if spot:
            out.append([spot[0], "pickpocket", game.full[base], spot[1], spot[2], where.place_name(rid), "pp:%08X" % rid,
                        "Carries " + ", ".join(loot[:6]) + (" and more" if len(loot) > 6 else ""), ["a20"]])
    return out
