"""Watch Fallout: New Vegas while you play and feed the build planner.

    py -I fnv-tracker/live/fnv_live.py [--mo2 D:/Games/MO2] [--profile Default] [--watch]
                                       [--challenges] [--perks]

By default it reads the newest save once, prints skills, books and quests, and exits. --watch
keeps running and updates on every new save. --challenges adds challenge progress and --perks
adds your perks by source. --help lists every option.

It reads, and never writes, the newest save in the MO2 profile's saves folder: level, XP,
karma, SPECIAL at creation, implants, tag skills, level-up points and book points per skill,
perks and traits, misc stats, challenge progress, the map markers you have found, and the
placed skill books that have changed (taken). From these it computes each skill's total, the
number the Pip-Boy shows without magazines, chems and gear.

Perks are grouped by source. A level perk shows the level of the first save that has it, so
a level-up you never saved at shows under the next saved level.

Each run rewrites live-data.js beside this script (window.FNV_LIVE); the planner page
reloads it every few seconds. The file holds your character, so .gitignore keeps it out.
"""
import argparse
import json
import re
import struct
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent / "planner"))
from fos import Save, SPECIAL_AV, SKILL_AV  # noqa: E402
import build_perks as bp  # noqa: E402

OUT = HERE / "live-data.js"
CACHE = HERE / "perk-cache.json"
MARKER_CACHE = HERE / "marker-cache.json"
MAP_DATA = HERE.parent / "map" / "map-data.js"
BUILD_DATA = HERE.parent / "planner" / "build-data.js"
QUESTS_DATA = HERE.parent / "quests" / "quests-data.js"
CHAL_DATA = HERE.parent / "challenges" / "challenges-data.js"
BASE_PLUGINS = {"falloutnv.esm", "deadmoney.esm", "honesthearts.esm", "oldworldblues.esm",
                "lonesomeroad.esm", "gunrunnersarsenal.esm", "classicpack.esm", "mercenarypack.esm",
                "tribalpack.esm", "caravanpack.esm"}
# Companion perks, by name: the game adds them while that companion follows you.
COMPANION_PERKS = {"Enhanced Sensors": "ED-E", "Spotter": "Boone", "Whiskey Rose": "Cass",
                   "Scribe Assistant": "Veronica", "Stealth Girl": "Lily", "Regulator": "Raul",
                   "Search and Mark": "Rex", "Better Healing": "Arcade"}
SOURCE_ORDER = ["level", "trait", "implant", "challenge", "companion", "other", "mod"]
CACHE_VERSION = 2
# Each skill's governing SPECIAL.
GOV = {"Barter": "C", "Energy Weapons": "P", "Explosives": "P", "Guns": "A", "Lockpick": "P",
       "Medicine": "I", "Melee Weapons": "S", "Repair": "I", "Science": "I", "Sneak": "A",
       "Speech": "C", "Survival": "E", "Unarmed": "E"}


def args():
    ap = argparse.ArgumentParser(
        prog="fnv_live.py",
        description="Read your newest Fallout: New Vegas save, print skills, books and quests, "
                    "and write live-data.js for the planner page.")
    ap.add_argument("--mo2", default="D:/Games/MO2", help="Mod Organizer 2 folder (default: %(default)s)")
    ap.add_argument("--profile", default="Default", help="MO2 profile whose saves to read (default: %(default)s)")
    ap.add_argument("--data", default=bp.DEFAULT_DATA, help="game Data folder (default: %(default)s)")
    ap.add_argument("--watch", action="store_true", help="keep running and update on every new save")
    ap.add_argument("--challenges", action="store_true", help="also print challenge progress")
    ap.add_argument("--perks", action="store_true", help="also print your perks by source")
    return ap.parse_args()


def find_plugin(name, mo2, data):
    """A plugin file from the MO2 mods folder, else the game's Data folder."""
    for f in (Path(mo2) / "mods").glob("*/" + name):
        return f
    f = Path(data) / name
    return f if f.exists() else None


def marker_table(save, mo2, data):
    """{runtime form id: name} for every named map marker in the save's plugins, cached.
    Map markers are placed references to the MapMarker static (FalloutNV.esm 0x10)."""
    key = "1|%s" % "|".join(save.plugins)
    try:
        c = json.loads(MARKER_CACHE.read_text(encoding="utf-8"))
        if c.get("key") == key:
            return {int(k): v for k, v in c["markers"].items()}
    except (OSError, ValueError):
        pass
    out = {}
    for name in save.plugins:
        path = find_plugin(name, mo2, data)
        if not path:
            continue
        try:
            for t, gid, subs in bp.read_records(path, {"WRLD", "REFR"}):
                if t != "REFR":
                    continue
                f = {}
                for st, sd in subs:
                    f.setdefault(st, sd)
                if "FULL" not in f or len(f.get("NAME", b"")) < 4 or struct.unpack_from("<I", f["NAME"])[0] != 0x10:
                    continue
                owner, local = gid.split(":")
                rid = save.runtime_id(owner, int(local, 16))
                if rid is not None:
                    out[rid] = bp.zstr(f["FULL"])
        except (OSError, ValueError) as e:
            print("  skipped %s: %s" % (name, e))
    MARKER_CACHE.write_text(json.dumps({"key": key, "markers": {str(k): v for k, v in out.items()}}), encoding="utf-8")
    return out


def perk_table(save, mo2, data):
    """{runtime form id: (editor id, name, trait, playable, owning plugin)} for every perk in
    the save's plugins, cached."""
    key = "%d|%s" % (CACHE_VERSION, "|".join(save.plugins))
    try:
        c = json.loads(CACHE.read_text(encoding="utf-8"))
        if c.get("key") == key:
            return {int(k): tuple(v) for k, v in c["perks"].items()}
    except (OSError, ValueError):
        pass
    out, case = {}, {n.lower(): n for n in save.plugins}
    for i, name in enumerate(save.plugins):
        path = find_plugin(name, mo2, data)
        if not path:
            continue
        try:
            for _t, gid, subs in bp.read_records(path, {"PERK"}):
                owner, local = gid.split(":")
                rid = save.runtime_id(owner, int(local, 16))
                f = {}
                for st, sd in subs:
                    if st == "PRKE":
                        break  # perk effects follow; their DATA is not the header
                    f.setdefault(st, sd)
                # DATA: trait, minimum level, ranks, playable, hidden.
                dat = f.get("DATA", b"\0" * 5)
                if rid is not None:
                    out[rid] = (bp.zstr(f.get("EDID", b"")), bp.zstr(f.get("FULL", b"")),
                                dat[0], dat[3] if len(dat) > 3 else 0, case.get(owner, owner))
        except (OSError, ValueError) as e:
            print("  skipped %s: %s" % (name, e))
    CACHE.write_text(json.dumps({"key": key, "perks": {str(k): v for k, v in out.items()}}), encoding="utf-8")
    return out


HISTORY = {}  # (save path, mtime) -> (character name, level, perk ids)


def perk_levels(saves, name, perk_ids):
    """{perk id: level of the first save of this character that has it}, oldest save first."""
    first = {}
    for f in sorted(saves, key=lambda f: f.stat().st_mtime):
        k = (f, f.stat().st_mtime)
        if k not in HISTORY:
            try:
                s = Save(f)
                HISTORY[k] = (s.name, s.level, [fid for fid, _r in s.perks(perk_ids)])
            except (OSError, ValueError, IndexError, struct.error):
                continue
        who, lvl, ids = HISTORY[k]
        if who == name:
            for fid in ids:
                first.setdefault(fid, lvl)
    return first


def perk_source(edid, name, trait, playable, owner):
    """Where a perk came from: (kind, detail)."""
    if trait:
        return "trait", ""
    if owner.lower() not in BASE_PLUGINS:
        return "mod", owner.rsplit(".", 1)[0]
    if playable:
        return "level", ""
    if edid.startswith("Implant"):
        return "implant", ""
    if "Challenge" in edid:
        return "challenge", ""
    if name in COMPANION_PERKS:
        return "companion", COMPANION_PERKS[name]
    return "other", ""


def book_counts():
    """{skill: number of skill books in the base game and DLC}, from the planner's build data."""
    # The file is JavaScript with comments, so parse only the "books" array.
    try:
        txt = BUILD_DATA.read_text(encoding="utf-8")
        start = txt.index('"books": [') + len('"books": ')
        books, _end = json.JSONDecoder().raw_decode(txt, start)
    except (OSError, ValueError):
        return {}
    out = {}
    for b in books:
        out[b["skill"]] = out.get(b["skill"], 0) + 1
    return out


def quest_ids():
    """Every quest's form ID from quests/quests-data.js (load-order IDs, as the save has them)."""
    try:
        return [int(i, 16) for i in re.findall(r'\{"id": "quest:([0-9A-F]{8})"', QUESTS_DATA.read_text(encoding="utf-8"))]
    except OSError:
        return []


def switched_on(s):
    """Ids of the map items that start switched off (map-data.js switches) and that a script has
    turned on in this save. A reference's own form flags win; else it follows its enable parent,
    which counts as off until the save stores its flags."""
    try:
        t = MAP_DATA.read_text(encoding="utf-8")
        sw = json.loads(re.search(r"\n switches: (\{.*\})\n", t).group(1))
    except (OSError, ValueError, AttributeError):
        return []
    out = []
    for i, (parent, opposite, _own) in sw.items():
        on = s.enabled(int(i, 16))
        if on is None and parent:
            on = bool(s.enabled(int(parent, 16))) != bool(opposite)
        if on:
            out.append(i)
    return out


def challenge_list():
    """Every challenge from challenges/challenges-data.js (load-order IDs, as the save has them)."""
    try:
        t = CHAL_DATA.read_text(encoding="utf-8")
        return json.loads(t[t.index("["):t.rindex("]") + 1])
    except (OSError, ValueError):
        return []


def book_refs(layer="books"):
    """[(runtime id, name, place)] for the placed skill books (or another map layer's items)."""
    if not MAP_DATA.exists():
        return []
    txt = MAP_DATA.read_text(encoding="utf-8")
    pat = r'\["([^"]+)", "' + layer + r'", "((?:[^"\\]|\\.)*)", [-\d.]+, [-\d.]+, "((?:[^"\\]|\\.)*)", "([0-9A-F]{8})"'
    return [(int(i, 16), n, p) for _m, n, p, i in re.findall(pat, txt)]


def snapshot(save_path, mo2, data):
    s = Save(save_path)
    temp, perm, _dmg = s.actor_values()
    table = perk_table(s, mo2, data)
    have = s.perks(set(table))
    first = perk_levels(save_path.parent.glob("*.fos"), s.name, {fid for fid, _r in have})
    perks = []
    for fid, r in have:
        edid, name, trait, playable, owner = table[fid]
        kind, detail = perk_source(edid, name, trait, playable, owner)
        perks.append({"id": "%08X" % fid, "edid": edid, "name": name, "rank": r, "source": kind,
                      "from": detail, "level": first.get(fid, s.level)})
    perks.sort(key=lambda p: (SOURCE_ORDER.index(p["source"]), p["level"], p["name"] or p["edid"]))
    skilled = sum(1 for p in perks if p["edid"].lower().endswith("traitskilled"))  # NVDLC03TraitSkilled
    places = {}
    for fid, nm in marker_table(s, mo2, data).items():
        v = s.marker_state(fid)
        if v > places.get(nm, 0):
            places[nm] = v
    books = book_refs()
    taken = set(s.changed([b[0] for b in books]))
    caps = book_refs("starcaps")
    caps_taken = set(s.changed([c[0] for c in caps]))
    av_name = {i: k for k, i in SKILL_AV.items()}
    # At level 1 the override list holds character-creation values, not level-up points.
    lp = s.level_points() if s.level > 1 else {}
    level_pts = {k: lp.get(i, 0) for k, i in SKILL_AV.items()}
    tags = [av_name[i] for i in s.tags() if i in av_name]
    sp = {k: (s.special() or {}).get(k, 0) + perm[i] for k, i in SPECIAL_AV.items()}
    # Skill = 2 + 2 x governing SPECIAL + ceil(Luck / 2), +15 tagged, + level-up points
    # + permanent modifiers (Skilled, books). SPECIAL here includes implants.
    totals = {k: 2 + 2 * sp[GOV[k]] + -(-sp["L"] // 2) + (15 if k in tags else 0) + level_pts[k] + perm[i]
              for k, i in SKILL_AV.items()}
    return {
        "updated": datetime.now(timezone.utc).isoformat(),
        "save": {"file": save_path.name, "mtime": datetime.fromtimestamp(save_path.stat().st_mtime, timezone.utc).isoformat(),
                 "number": s.number, "name": s.name, "level": s.level, "location": s.location,
                 "playtime": s.playtime, "karmaTitle": s.karma_title, "xp": perm[24], "karma": perm[23]},
        "creation": s.special(),
        "implants": {k: perm[i] for k, i in SPECIAL_AV.items()},
        "specialTemp": {k: temp[i] for k, i in SPECIAL_AV.items()},
        "skilledBonus": 5 * skilled,
        # Permanent skill modifiers: the Skilled trait's +5 plus every skill book read.
        "skillPerm": {k: perm[i] for k, i in SKILL_AV.items()},
        "skillTemp": {k: temp[i] for k, i in SKILL_AV.items()},
        "tags": tags,
        "levelPoints": level_pts,
        "skillTotal": totals,
        "bookCounts": {k: n for k, n in book_counts().items() if k in SKILL_AV},
        "booksTaken": [{"id": "%08X" % i, "name": n, "place": p} for i, n, p in books if i in taken],
        # Placed Star bottle caps that have changed, the same test as the books.
        "starCapsTaken": ["%08X" % i for i, _n, _p in caps if i in caps_taken],
        "perks": perks,
        "stats": s.stats,
        # Quest status from the save: started, finished or failed; quests not started are left out.
        "quests": {"quest:%08X" % q: st for q in quest_ids() for st in [s.quest_status(q)] if st},
        # Map items that start switched off and that a script has turned on (map-data.js switches).
        "switchesOn": switched_on(s),
        # Map markers by name: 1 on your map, 3 visited. The Map page checks steps' places with it.
        "places": places,
        # Challenge progress: [count, flags] for each challenge the save has touched.
        "challenges": {c["id"]: list(v) for c in challenge_list() for v in [s.challenge(int(c["id"][5:], 16))] if v},
    }


def report_challenges(prog):
    """The open challenges that grant a perk or count damage, closest to done first, then the
    locked ones and what unlocks them."""
    chals = challenge_list()
    if not chals:
        return
    done = sum(1 for c in chals if prog.get(c["id"], [0, 0])[1] & 2)
    print("\n  challenges: %d of %d done. Open perk and damage challenges, closest first:" % (done, len(chals)))
    rows, locked = [], []
    for c in chals:
        if not (c["perks"] or c["kind"] == "do damage"):
            continue
        n, fl = prog.get(c["id"], [0, 0])
        if fl & 2 and not c["repeats"]:
            continue
        # A challenge that starts locked opens when the challenge before it, or a quest, ends.
        if (c["after"] or c["scripted"] or c["never"]) and not fl & 1:
            locked.append(c)
            continue
        rows.append((n / c["count"] if c["count"] else 0, n, fl, c))
    print("  %-36s %15s %5s %8s  %s" % ("challenge", "progress", "", "left", "grants"))
    for pct, n, fl, c in sorted(rows, key=lambda r: -r[0]):
        name = c["name"] + (" (repeat)" if fl & 4 else "")
        grants = ", ".join(c["perks"]) or ("%d XP" % c["xp"] if c["xp"] else "")
        print("  %-36s %15s %4.0f%% %8s  %s" % (name[:36], "{:,}/{:,}".format(n, c["count"]), 100 * pct,
                                               "{:,}".format(max(0, c["count"] - n)), grants))
    if locked:
        print("  locked:")
        for c in locked:
            how = "after " + ", ".join(c["after"]) if c["after"] else "never unlocks" if c["never"] else "a quest unlocks it"
            print("    %-34s %s; grants %s" % (c["name"][:34], how, ", ".join(c["perks"]) or "%d XP" % c["xp"]))


def write(snap):
    tmp = OUT.with_suffix(".tmp")
    tmp.write_text("// Written by fnv_live.py from your newest save. Do not commit.\n"
                   "window.FNV_LIVE = " + json.dumps(snap, indent=1) + ";\n", encoding="utf-8")
    tmp.replace(OUT)


def report(snap, show):
    sv = snap["save"]
    print("\n%s  %s, level %d, %s (save %d, %s)" % (time.strftime("%H:%M:%S"), sv["name"], sv["level"],
                                                   sv["location"], sv["number"], sv["file"]))
    sk = snap["skilledBonus"]
    # A book gives +3, or +4 once you have Comprehension. The save keeps only each skill's sum,
    # so with Comprehension the books read per skill and the maximum are estimates (~).
    comp = any((p["name"] or p["edid"]) == "Comprehension" for p in snap["perks"])
    per, mark = (4, "~") if comp else (3, "")
    counts = snap.get("bookCounts", {})
    # "to 100" is the level-up points still needed for 100 once every remaining book is read.
    print("  %-15s %5s  %-18s %6s %6s" % ("skill", "total", "books: pts (read)", "levels", "to 100"))
    sums = [0, 0, 0, 0, 0, 0]  # book points, max book points, books read, books, level points, to 100
    for name, mod in snap["skillPerm"].items():
        pts = round(mod - sk)
        n = counts.get(name, 0)
        read = min(n, round(pts / per) if comp else pts // 3)
        top = pts + (n - read) * per
        tot = snap["skillTotal"][name]
        tag = " tag" if name in snap["tags"] else ""
        need = max(0, 100 - round(tot) - (top - pts))
        books = "+%d/%s%d (%s%d/%d)" % (pts, mark, top, mark, read, n)
        print("  %-15s %5.0f  %-18s %6.0f %6s%s" % (name, tot, books, snap["levelPoints"][name],
                                                  mark + str(need) if need else "-", tag))
        for i, x in enumerate((pts, top, read, n, snap["levelPoints"][name], need)):
            sums[i] += x
    books = "+%d/%s%d (%s%d/%d)" % (sums[0], mark, sums[1], mark, sums[2], sums[3])
    print("  %-15s %5s  %-18s %6.0f %6s" % ("all skills", "", books, sums[4], mark + str(sums[5])))
    print("\n  star bottle caps: %d of 50 for the Star Cap quest" % len(snap.get("starCapsTaken", [])))
    qs = snap.get("quests", {})
    print("\n  quests: %d started, %d finished, %d failed" % tuple(sum(1 for v in qs.values() if v == k) for k in ("started", "finished", "failed")))
    if show.challenges:
        report_challenges(snap.get("challenges", {}))
    if not show.perks:
        return
    # Level is the first save that has the perk; traits and mod perks come with the character.
    print("\n  %-10s %5s  %s" % ("source", "level", "perk"))
    for p in snap["perks"]:
        name = (p["name"] or p["edid"]) + (" (rank %d)" % p["rank"] if p["rank"] > 1 else "")
        lvl = "" if p["source"] in ("trait", "mod") else p["level"]
        print("  %-10s %5s  %s%s" % (p["source"], lvl, name, " (%s)" % p["from"] if p["from"] else ""))


def main():
    opt = args()
    mo2 = Path(opt.mo2)
    saves = mo2 / "profiles" / opt.profile / "saves"
    if opt.watch:
        print("Watching %s. Ctrl+C stops." % saves)
    last = None
    while True:
        fos = max(saves.glob("*.fos"), key=lambda f: f.stat().st_mtime, default=None)
        if fos:
            key = (fos, fos.stat().st_mtime)
            # Wait until the game has finished writing the save.
            if key != last and time.time() - fos.stat().st_mtime > 1:
                try:
                    snap = snapshot(fos, mo2, opt.data)
                    write(snap)
                    report(snap, opt)
                    last = key
                except (OSError, ValueError, IndexError) as e:
                    print("  could not read %s yet: %s" % (fos.name, e))
        if not opt.watch:
            if not fos:
                print("No saves in %s" % saves)
            return
        time.sleep(2)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        main()
    except KeyboardInterrupt:
        pass
