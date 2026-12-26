"""Playthrough layers for the map: dialogue checks, crafting stations, merchants, beds,
water, safe storage, locks, terminals, Wild Wasteland encounters, pickpocket targets, every quest
and every challenge.

build_map.py calls rows(); each row has build_map's item shape, before projection:
[map, layer, name, x, y, place, id, note, achievement keys]. Places with many of one
thing (beds, sinks, locks) become one row per place with counts in the note.
"""
import re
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
PLAYER_FACTION = 0x0001B2A4
CONT_RESPAWNS = 0x02
# Safe storage: player homes by cell EDID, with how you get in. A container keeps what you leave in
# it unless its base respawns, so these list only non-respawning containers. A home whose storage is a
# few named containers (a locker in a barracks) lists those ref EDIDs instead of the whole cell.
HOMES = {
    "NovacPlayersRoom": "Dino Dee-lite motel room: rent it from Jeannie May Crawford, or get it free from Boone's quest",
    "Lucky38SuiteFloor22": "Lucky 38 Presidential Suite: yours once Mr. House lets you in",
    "SafehouseNCRINT": "NCR Ranger Safehouse: the NCR gives you the key once it likes you",
    "SafehouseBoSINT": "Brotherhood of Steel Safehouse: the Brotherhood gives you the key once it likes you",
    "SafehouseFollowersINT": "Followers Safehouse: the Followers give you the key once they like you",
    "SafehouseLegionINT": "Caesar's Legion Safehouse: the Legion gives you the key once it likes you",
    "NVDLC03TheSink": "The Sink, your home in Big MT (Old World Blues)",
    "GSDocMitchellHouse": "Doc Mitchell's house: not a player home, but none of its containers respawn",
}
V21 = "Vault 21 room: the lockers and dressers in the player's room"
HOME_REFS = {
    "V21LockerPlayerRoom01REF": V21, "V21LockerPlayerRoom02REF": V21, "V21DresserPlayerRoom01REF": V21,
    "V21DresserPlayerRoom02REF": V21,
    "HVPlayerContainerREF": "Hidden Valley bunker: your box, once the Brotherhood takes you in",
    "VMcCarranPlayerLocker2REF": "Camp McCarran: your locker in the Terminal Building",
}


def scan(data_dir, present, fields):
    """One pass over every plugin: the bases and refs these layers need, later plugins winning."""
    bases, refs, infos, npc_aidt, quests, cells = {}, {}, {}, {}, {}, {}
    CHAL_RAW.clear(); SCRIPTS.clear(); PERK_NAME.clear()
    for name in present:
        plugin = bi.Plugin(data_dir / name, present)
        g = plugin.gid
        for t, gid, flags, subs, cell, world in plugin.records({"ACTI", "FURN", "TERM", "DOOR", "CONT", "NPC_", "DIAL", "INFO",
                                                                    "REFR", "ACHR", "WRLD", "CELL", "QUST", "CHAL", "SCPT", "PERK"}):
            if t in ("CHAL", "SCPT", "PERK"):
                d = fields(subs)
                if t == "SCPT":
                    SCRIPTS[gid] = d.get("SCTX", b"").decode("cp1252", "replace")
                elif t == "PERK":
                    PERK_NAME[bi.zstr(d.get("EDID", b"\0")).lower()] = bi.zstr(d["FULL"]) if "FULL" in d else ""
                else:
                    CHAL_RAW[gid] = dict(edid=bi.zstr(d.get("EDID", b"\0")), full=bi.zstr(d["FULL"]) if "FULL" in d else "",
                                         desc=bi.zstr(d["DESC"]) if "DESC" in d else "", data=d.get("DATA", b""),
                                         scri=g(bi.u32(d["SCRI"])) if "SCRI" in d else 0)
                continue
            if t == "QUST":
                quests[gid] = quest(subs, g)
                continue
            if t == "CELL":
                d = fields(subs)
                cells[gid] = g(bi.u32(d["XOWN"])) if "XOWN" in d else 0
                continue
            if t in ("ACTI", "FURN", "TERM", "DOOR", "CONT"):
                d = fields(subs)
                bases[gid] = dict(type=t, edid=bi.zstr(d.get("EDID", b"\0")), full=bi.zstr(d["FULL"]) if "FULL" in d else "",
                                  dnam=d.get("DNAM", b""), respawns=t == "CONT" and bool(d.get("DATA", b"\0")[0] & CONT_RESPAWNS))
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
                                 parent=g(bi.u32(d["XESP"])) if "XESP" in d else 0, edid=bi.zstr(d["EDID"]) if "EDID" in d else "",
                                 # XESP's flags byte: bit 0 sets the opposite of the parent's state.
                                 opposite=bool(d["XESP"][4] & 1) if len(d.get("XESP", b"")) > 4 else False)
    return bases, refs, infos, npc_aidt, quests, cells


def quest(subs, g):
    """A quest's name and objectives: QOBJ index, NNAM text, QSTA target refs."""
    q = dict(edid="", full="", objs=[])
    cur = None
    for st, sd in subs:
        if st == "EDID":
            q["edid"] = bi.zstr(sd)
        elif st == "FULL":
            q["full"] = bi.zstr(sd)
        elif st == "QOBJ" and len(sd) >= 4:
            cur = dict(i=struct.unpack_from("<i", sd)[0], text="", targets=[])
            q["objs"].append(cur)
        elif st == "NNAM" and cur is not None:
            cur["text"] = bi.zstr(sd).strip()
        elif st == "QSTA" and cur is not None and len(sd) >= 4:
            cur["targets"].append(g(bi.u32(sd, 0)))
    return q


# Named quests the Pip-Boy never lists: dialogue holders, a variables holder, the cut press demo,
# and an early cut "Return To Sender" (the game runs VMS52, "Return to Sender", instead).
HIDDEN_QUEST = re.compile(r"dialogue|variables", re.I)
HIDDEN_EDID = {"PressDemoQuest", "VMSRSGlobalCommBreakdown"}
MAIN_EDID = re.compile(r"^(VMQ|VCG|NVDLC0\dMQ|ALMQ)", re.I)
QUESTS = []  # filled by rows(): every quest the Pip-Boy lists, for build_map.py to write out
# Where each objective place name sits: {place name: [map, x, y]}, the first target seen.
SPOTS = {}
CHALLENGES = []  # filled by rows(): every challenge, with its reward and what unlocks it
CHAL_RAW, SCRIPTS, PERK_NAME = {}, {}, {}
# CHAL DATA type field (FNVEdit's names).
CHAL_TYPE = ["kill from a list", "kill one target", "kill a category", "hit an enemy", "discover a location", "use an item",
             "acquire an item", "use a skill", "do damage", "use an item from a list", "acquire an item from a list",
             "a counted statistic", "craft with an item", "scripted"]


def challenges(game):
    """Every challenge: name, description, target count, what it rewards (perk, XP, items) and what
    unlocks it. A challenge's completion script grants the reward and may unlock the next one."""
    by_edid = {e.lower(): gid for gid, e in game.edid.items()}
    unlocks = {c["edid"].lower(): {e.lower() for e in re.findall(r"UnlockChallenge\s+(\w+)", SCRIPTS.get(c["scri"], ""), re.I)}
               for c in CHAL_RAW.values()}
    count = {c["edid"].lower(): struct.unpack_from("<I", c["data"], 4)[0] if len(c["data"]) >= 8 else 0 for c in CHAL_RAW.values()}
    unlocked_by = defaultdict(list)
    for c in CHAL_RAW.values():
        u = c["edid"].lower()
        for e in unlocks[u]:
            # Skip a loop back: a higher rank whose script unlocks the lower one again.
            if not (e in unlocks.get(u, ()) and u in unlocks.get(e, ()) and count[u] > count.get(e, 0)):
                unlocked_by[e].append(c["full"] or c["edid"])
    elsewhere = defaultdict(int)  # unlocks from scripts that are not a challenge's own
    own = {c["scri"] for c in CHAL_RAW.values()}
    for sid, src in SCRIPTS.items():
        if sid not in own:
            for e in re.findall(r"UnlockChallenge\s+(\w+)", src, re.I):
                elsewhere[e.lower()] += 1
    CHALLENGES.clear()
    for gid, c in CHAL_RAW.items():
        if not c["full"]:
            continue
        typ, thr, flags = struct.unpack_from("<III", c["data"]) if len(c["data"]) >= 12 else (0, 0, 0)
        src = SCRIPTS.get(c["scri"], "")
        perks = []
        for e in re.findall(r"addperk\s+(\w+)", src, re.I):
            n = PERK_NAME.get(e.lower())
            if n and n not in perks:
                perks.append(n)
        xp = sum(int(x) for x in re.findall(r"RewardXP\s+(\d+)", src, re.I))
        items = []
        for e, n in re.findall(r"additem\s+(\w+)\s+(\d+)", src, re.I):
            name = game.full.get(by_edid.get(e.lower()))
            if name:
                items.append("%s%s" % (name, " x" + n if int(n) > 1 else ""))
        key = c["edid"].lower()
        locked = bool(flags & 1)
        CHALLENGES.append(dict(id="chal:%08X" % gid, gid=gid, edid=c["edid"], name=c["full"], desc=c["desc"], count=thr,
                               kind=CHAL_TYPE[typ] if typ < len(CHAL_TYPE) else "", repeats=bool(flags & 2), perks=perks, xp=xp,
                               items=items, after=unlocked_by.get(key, []) if locked else [],
                               scripted=locked and not unlocked_by.get(key) and elsewhere.get(key, 0) > 0,
                               never=locked and not unlocked_by.get(key) and not elsewhere.get(key)))


# Map items that start switched off: id -> [enable parent id or "", opposite of the parent,
# disabled on its own]. build_map.py writes it into map-data.js as switches.
SWITCHES = {}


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
    bases, refs, infos, npc_aidt, quests, cells = scan(data_dir, present, fields)
    out = []

    def starts_off(rid, depth=0):
        """True when a reference starts disabled: its own flag, or an enable parent that starts
        disabled (the opposite flag flips it). A script must turn such a reference on, as The
        Living Desert does for a Goodsprings campfire that waits on its GStakenOver marker."""
        r = refs.get(rid)
        if not r or depth > 8:
            return False
        if r["disabled"]:
            return True
        if not r["parent"] or r["parent"] not in refs:
            return False
        return starts_off(r["parent"], depth + 1) != r["opposite"]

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
        if not b or b["type"] != "ACTI":
            continue
        kind = next((v for k, v in CRAFT.items() if b["full"].lower() == k), None)
        if kind:
            pl = place_of(rid)
            if pl:
                (m, x, y), place = pl
                # A station that starts off gets a note; live/fnv_live.py reads from your save
                # whether a script has turned it on, and the Map page hides it while it is off.
                note = ""
                if starts_off(rid):
                    note = "Starts switched off: a quest or script turns it on"
                    SWITCHES["%08X" % rid] = ["%08X" % r["parent"] if r["parent"] else "", int(r["opposite"]), int(r["disabled"])]
                out.append([m, "crafting", kind, x, y, place, "%08X" % rid, note, ["a06"]])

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

    # Safe storage: one row per home. Homes come from HOMES, from cells a plugin gives to the player
    # (mod homes), and from containers owned by the player. Respawning containers get a warning instead.
    home_cell = {c: HOMES[game.edid.get(c, "")] for c in game.cell if game.edid.get(c, "") in HOMES}
    for c, owner in cells.items():
        if (owner == PLAYER_FACTION or "playerhome" in game.edid.get(c, "").lower()) and c not in home_cell:
            home_cell[c] = "Player home"
    store = {}  # home key -> dict(note, kinds, respawning count, first safe container)
    for rid, r in refs.items():
        b = bases.get(r["base"])
        if not b or b["type"] != "CONT" or r["disabled"]:
            continue
        if r["edid"] in HOME_REFS:
            key = note = HOME_REFS[r["edid"]]
        elif r["cell"] in home_cell:
            key, note = r["cell"], home_cell[r["cell"]]
        elif r["owner"] == PLAYER_FACTION:
            key, note = r["cell"], "Containers owned by you"
        else:
            continue
        e = store.setdefault(key, dict(note=note, kinds=Counter(), resp=0, first=None))
        if b["respawns"]:
            e["resp"] += "vendor" not in b["full"].lower()  # a merchant's hidden stock box is not yours to open
        else:
            e["kinds"][b["full"] or "Container"] += 1
            e["first"] = e["first"] or rid
    for e in store.values():
        pl = e["first"] and place_of(e["first"])
        if not pl:
            continue
        (m, x, y), place = pl
        kinds, resp = e["kinds"], e["resp"]
        what = ", ".join("%s%s" % (k, " x%d" % v if v > 1 else "") for k, v in kinds.most_common(8))
        warn = "; %s restock%s, so keep nothing in %s" % (plural(resp, "vendor or respawning box"), "s" if resp == 1 else "",
                                                          "it" if resp == 1 else "them") if resp else ""
        name, _, how = e["note"].partition(": ")  # "Home name: how you get in"
        if not how:
            name, how = place, e["note"]
        how = how[0].upper() + how[1:]
        out.append([m, "storage", name, x, y, place, "store:%08X" % e["first"],
                    "%s. %s: %s%s" % (how, plural(sum(kinds.values()), "safe container"), what, warn), []])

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

    # Every quest with a name and an objective. Its marker sits at the first objective with a
    # target on a map, usually the quest giver; each objective keeps the places it points to.
    challenges(game)
    QUESTS.clear()
    SPOTS.clear()
    for qid, q in quests.items():
        objs = sorted((o for o in q["objs"] if o["text"]), key=lambda o: o["i"])
        if not q["full"] or not objs or HIDDEN_QUEST.search(q["full"]) or q["edid"] in HIDDEN_EDID:
            continue
        start, out_objs = None, []
        for o in objs:
            places = []
            for rid in o["targets"]:
                if rid not in refs:
                    continue
                pl = place_of(rid)
                if not pl:
                    continue
                if start is None:
                    start = pl
                if pl[1] not in places:
                    places.append(pl[1])
                SPOTS.setdefault(pl[1], [pl[0][0], round(pl[0][1], 1), round(pl[0][2], 1)])
            out_objs.append([o["text"], places])
        QUESTS.append(dict(id="quest:%08X" % qid, gid=qid, name=q["full"], edid=q["edid"], main=bool(MAIN_EDID.match(q["edid"])),
                           objs=out_objs, start=start and [start[0][0], start[1]]))
        if start:
            (m, x, y), place = start
            out.append([m, "questlog", q["full"], x, y, place, "quest:%08X" % qid,
                        "%s; %d objective%s" % ("Main quest" if MAIN_EDID.match(q["edid"]) else "Side quest", len(out_objs),
                                               "s" if len(out_objs) != 1 else ""), []])
    return out
