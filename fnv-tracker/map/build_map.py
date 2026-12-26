"""Build the map data for the Fallout: New Vegas tracker.

Reads the installed game (never writes to it) and writes beside this script:

  map-data.js    every map, its named markers and its collectibles, in map pixels (committed)
  worldmap.jpg   the game's own Mojave world map texture (git ignores it, as with icons)
  dlc-*.jpg      one shaded-relief map per DLC worldspace, drawn from its terrain (ignored too)

    py -I fnv-tracker/map/build_map.py [path to the game's Data folder] [--mo2 D:/Games/MO2 [--profile Default]]

With --mo2, the builder reads the profile's load order and enabled mods instead of the
Data folder alone: each plugin comes from the highest-priority enabled mod that holds
it. Markers and items a mod adds carry the mod's name, and a worldspace a mod adds gets
its own map, so the page can show or hide each mod's additions.

Run items/build_items.py first: the unique flags come from items/items-data.js.

The Mojave map is wasteland_nv_1024_no_map.dds from Fallout - Textures2.bsa, the
texture the WastelandNV record names (ICON) and the Pip-Boy draws. The 2048 file
beside it is an unused early draft with older roads. The 1024 texture is scaled up
to 2048 pixels. Its square is not the cell range in the MNAM record, so the
projection below was fitted by hand to a Pip-Boy screenshot and the texture's cell
grid (13.3 pixels a cell at 1024): Primm lands on its airstrip, Hoover Dam on the
dam, Black Mountain on its switchbacks and Boulder City in its streets. Freeside, the Strip and the other city worldspaces
have their own coordinates; their WRLD ONAM record gives the scale and offset the
game uses to draw them on the world map.

Each DLC worldspace gets its own map. The DLC world map textures follow no single ONAM
rule (the door pairs between their worldspaces disagree with every reading of it), so
the builder draws each worldspace's relief from its LAND heights instead. A position
on those maps is exact by construction. Building footprints come from each static's
bounding box (OBND), turned and scaled as placed.

An item inside a building sits at the building's outside door.
"""
import hashlib
import json
import math
import re
import statistics
import struct
import sys
import zlib
from collections import defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "items"))
sys.path.insert(0, str(HERE))
import build_items as bi  # noqa: E402  (the item builder's plugin, BSA and DDS readers)
import playthrough_layers  # noqa: E402  (checks, crafting, merchants, beds, water, locks, terminals, ...)

OUT = HERE / "map-data.js"
QUESTS_JS = HERE.parent / "quests" / "quests-data.js"
CHALLENGES_JS = HERE.parent / "challenges" / "challenges-data.js"
ITEMS_JS = HERE.parent / "items" / "items-data.js"
WASTELAND = 0x0DA726  # FalloutNV.esm WRLD WastelandNV
TEXTURE = r"textures\interface\worldmap\wasteland_nv_1024_no_map.dds"
MAP_PX = 2048  # the texture is scaled up to this size
CELL = 4096.0
# Mojave map pixel = (cell - C0) * SX across, (R0 - cell) * SY down.
SX, C0, SY, R0 = 26.6, -568 / 13.3, 26.82, 590.5 / 13.41

# Places the plan names that have no marker of their own in the Mojave worldspace. Each
# sits at the middle of its own worldspace's doors, moved onto the Mojave map; Vault 3 is a
# marker in the South Vegas ruins worldspace (WastelandNVmini).
DERIVED = {
    "Freeside": ("doors", ["FreesideWorld", "FreesideNorthWorld"], 1),
    "The Strip": ("doors", ["TheStripWorldNew"], 1),
    "Vault 3": ("marker", ["WastelandNVmini"], 14),
}
# Map marker types, the TNAM byte. The page draws one symbol per type.
MARKER_TYPES = {1: "City", 2: "Settlement", 3: "Encampment", 4: "Natural landmark", 5: "Cave",
                6: "Factory", 7: "Monument", 8: "Military", 9: "Office", 10: "Town ruins",
                11: "Urban ruins", 12: "Sewer", 13: "Metro", 14: "Vault"}
DLC_GROUPS = {"DeadMoney.esm": "Dead Money", "HonestHearts.esm": "Honest Hearts",
              "OldWorldBlues.esm": "Old World Blues", "LonesomeRoad.esm": "Lonesome Road"}
# Map names where the worldspace's own name is shared or empty.
MAP_LABELS = {"NVDLC04DivideVistaWorld": "The Divide entrance", "NVDLC04DivideWorld": "The Divide",
              "NVDLC04NukeNCR": "Long 15 (nuked)", "NVDLC04NukeLegion": "Dry Wells (nuked)"}

# Layer ids, in the order the map lists them.
LAYERS = ["questlog", "books", "magazines", "snowglobes", "starcaps", "weapons", "armor",
          "companions", "caravan", "casinos", "quests", "dlc",
          "sinkholo", "sinkupgrades", "warheads", "eyebot", "commissary",
          "checks", "locks", "terminals", "pickpocket", "crafting", "merchants", "beds", "water", "storage", "wildwasteland"]
# Achievement layers. The page names the achievements from the Steam snapshot.
COMPANIONS = [("CraigBoone", "a04 a05"), ("RoseofSharonCassidy", "a04 a05"), ("NVCompanionEdEDdisabled", "a04 a05"),
              ("Veronica", "a04 a05"), ("RaulTejada", "a04 a05"), ("VFSArcadeGannon", "a04 a05"),
              ("Lily", "a04 a05"), ("Rex", "a04 a05"),
              ("NVDLC01Dog", "a51"), ("NVDLC01Christine", "a51"), ("NVDLC01Dean", "a51")]  # NPC editor IDs
CASINOS = [("VikkiAndVance", "a25 a26 a27"), ("FreesideAtomicWrangler", "a25 a26 a27"),
           ("Gomorrah01", "a25 a26 a27 a29"), ("TOPSCasino", "a25 a26 a27 a29"),
           ("ULCasino", "a25 a26 a27 a29")]  # casino floor cells: slots, roulette, blackjack, bans
QUEST_GIVERS = [("Manny Vargas", "a42"), ("No-bark Noonan", "a42"), ("Tommy Torini", "a43"),
                ("Tech Sergeant Reyes", "a44"), ("The King", "a47"), ("Fantastic", "a48"),
                ("Pearl", "a49"), ("Festus", "a50")]  # who starts each side quest achievement
DLC_DOORS = [("Abandoned BoS Bunker", "Dead Money: follow the Sierra Madre broadcast inside", "a51 a52 a53 a54 a55"),
             ("Northern Passage", "Honest Hearts: join the Happy Trails caravan", "a56 a57 a58 a59 a60"),
             ("Mojave Drive-in", "Old World Blues: follow the Mysterious Broadcast", "a61 a62 a63 a64 a65"),
             ("Canyon Wreckage", "Lonesome Road: the entrance to the Divide", "a66 a67 a68 a69 a70")]
# Placed activators and notes, by editor ID pattern: layer, note, achievements.
OBJECTS = [
    (re.compile(r"^NVDLC03HQBuddy\w+NOTE$"), "sinkholo", "Bring it to the Sink to wake the appliance", "a62"),
    (re.compile(r"^NVDLC03HQUpgrade\w+NOTE$"), "sinkupgrades", "Bring it to the Sink to install the upgrade", ""),
    (re.compile(r"^NVDLC04(Warhead|DivideSniperWarhead0\d|DivideDeathclawWarhead|DivideBldgWarhead)$"), "warheads",
     "Detonate it with the laser detonator", "a70"),
    (re.compile(r"^NVDLC04EDECommissary(Dirty)?$"), "commissary", "Buy the Red Glare mods here", "a69"),
]
JUNK = re.compile(r"(broken|jammed|malfunctioning|missing) ", re.I)
# Everyday gear the item data marks unique because one record has few sources.
NOT_UNIQUE = {"machete gladius", "welding helmet", "brotherhood t-45d power armor"}

# One LAND record in the game files has a bad zlib checksum; its deflate stream is fine.
_plugin_data = bi.Plugin._data


def _data(self, off, size, flags):
    try:
        return _plugin_data(self, off, size, flags)
    except zlib.error:
        return zlib.decompressobj(-15).decompress(self.buf[off + 6: off + size])


bi.Plugin._data = _data


def present(data_dir):
    return [n for n in bi.LOAD_ORDER if (data_dir / n).exists()]


VANILLA = list(bi.LOAD_ORDER)  # the game's own masters, before an MO2 load order replaces the list
MOD_OF = {}                    # plugin file name -> the MO2 mod that adds it (vanilla masters excluded)


class Mo2Data:
    """Stands in for the Data folder: data / "x.esp" answers with the file the MO2 profile uses.

    A plugin or archive comes from the highest-priority enabled mod that holds it, else from
    the game's own Data folder. The item builder joins paths only with "/", so Game, Where
    and Bsa read the modded load order unchanged."""

    def __init__(self, mo2, profile, data):
        self.data = Path(data)
        prof = Path(mo2) / "profiles" / profile
        lines = lambda f: [l.strip() for l in (prof / f).read_text(encoding="utf-8", errors="replace").splitlines()
                           if l.strip() and not l.startswith("#")]
        enabled = [l[1:] for l in lines("modlist.txt") if l.startswith("+")]  # first line = highest priority
        self.paths = {}
        for mod in enabled:
            folder = Path(mo2) / "mods" / mod
            if not folder.is_dir():
                continue
            for f in folder.iterdir():
                if f.suffix.lower() in (".esm", ".esp", ".bsa") and f.name.lower() not in self.paths:
                    self.paths[f.name.lower()] = f
                    if f.suffix.lower() != ".bsa" and f.name.lower() not in {v.lower() for v in VANILLA}:
                        MOD_OF[f.name] = mod
        active = {l.lstrip("*").lower() for l in lines("plugins.txt")}
        order = [l for l in lines("loadorder.txt") if l.lower() in active or l.lower() == "falloutnv.esm"]
        bi.LOAD_ORDER[:] = order

    def __truediv__(self, name):
        return self.paths.get(str(name).lower(), self.data / name)

    def __str__(self):
        return str(self.data)


def mod_of_id(fid):
    """The mod that adds a record, from its load-order id, or None for the game's own."""
    i = fid >> 24
    return MOD_OF.get(bi.LOAD_ORDER[i]) if i < len(bi.LOAD_ORDER) else None


def fields(subs):
    d = {}
    for st, sd in subs:
        d.setdefault(st, sd)
    return d


# ---------------------------------------------------------------- the Mojave and its cities

def project(x, y):
    return round((x / CELL - C0) * SX, 1), round((R0 - y / CELL) * SY, 1)


def world_transforms(data_dir, game):
    """Child worldspace -> (scale, x offset, y offset) into WastelandNV coordinates.

    The WRLD ONAM record gives the transform the Pip-Boy uses. Two worlds miss: the
    Westside (GreenhouseWorld01) by two cells, and Boulder City, whose ONAM a later
    master overrides, by about the same. Where the doors that lead straight out into
    the Mojave agree with each other and miss ONAM by more than two cells, their median
    offset replaces it."""
    out = {}
    for name in present(data_dir):
        plugin = bi.Plugin(data_dir / name, present(data_dir))
        for t, gid, _f, subs, _c, _w in plugin.records({"WRLD"}):
            d = fields(subs)
            if t == "WRLD" and "WNAM" in d and plugin.gid(bi.u32(d["WNAM"])) == WASTELAND and len(d.get("ONAM", b"")) >= 12:
                out[gid] = list(struct.unpack_from("<3f", d["ONAM"], 0))
    fits = {}
    for rid, dest in game.doors.items():
        a, b = game.refs.get(rid), game.refs.get(dest)
        if not a or not b:
            continue
        wa, wb = outside_world(game, a), outside_world(game, b)
        if wa in out and wb == WASTELAND:
            sc, ox, oy = out[wa]
            fits.setdefault(wa, []).append((b[3] - (a[3] * sc + ox), b[4] - (a[4] * sc + oy)))
    for w, res in fits.items():
        mx, my = statistics.median(r[0] for r in res), statistics.median(r[1] for r in res)
        agree = sum(1 for r in res if abs(r[0] - mx) + abs(r[1] - my) < 1000)
        # Doors that agree with each other but miss ONAM by more than two cells win. A city gate
        # opens about a cell outside its wall, so a smaller miss is the gate, not ONAM.
        if agree * 2 > len(res) and abs(mx) + abs(my) > 2 * CELL:
            out[w][1] += mx
            out[w][2] += my
    return out


def to_wasteland(tf, world, x, y):
    sc, ox, oy = tf[world]
    return x * sc + ox, y * sc + oy


# ---------------------------------------------------------------- maps

class Maps:
    """Every map: the Mojave (with its city worldspaces) and one per DLC worldspace."""

    def __init__(self, data_dir, game, tf):
        self.data_dir, self.game, self.tf = data_dir, game, tf
        self.wrld = {}     # world -> dict(edid, full, plugin)
        self.marks = defaultdict(list)  # world -> [(name, x, y, type)]
        self.mark_mod = {}              # (world, name) -> the mod that adds the marker
        for name in present(data_dir):
            plugin = bi.Plugin(data_dir / name, present(data_dir))
            for t, gid, flags, subs, _cell, world in plugin.records({"WRLD", "REFR"}):
                d = fields(subs)
                if t == "WRLD":
                    self.wrld.setdefault(gid, dict(edid=bi.zstr(d.get("EDID", b"\0")), full=bi.zstr(d["FULL"]) if "FULL" in d else "",
                                                   plugin=name))
                elif "FULL" in d and "DATA" in d and plugin.gid(bi.u32(d.get("NAME", b"\0\0\0\0"))) == bi.MAP_MARKER:
                    # Keep initially disabled markers: quests enable them (Goodsprings Cemetery is one).
                    x, y, _z = struct.unpack_from("<fff", d["DATA"], 0)
                    self.marks[world].append((bi.zstr(d["FULL"]), x, y, d["TNAM"][0] if d.get("TNAM") else 0))
                    self.mark_mod[world, bi.zstr(d["FULL"])] = mod_of_id(gid)
        self.dlc = {}  # world -> map dict, for the DLC worldspaces that get a map

    def map_of(self, world):
        # Long 15 and Dry Wells hang off the Mojave at a fifth of their size: they get maps of their own.
        if world == WASTELAND or (world in self.tf and self.tf[world][0] >= 0.5):
            return "mojave"
        info = self.wrld.get(world)
        if not info or bi.is_test(info["edid"]):
            return None
        group = DLC_GROUPS.get(info["plugin"]) or (MOD_OF.get(info["plugin"]) and "Mod: " + MOD_OF[info["plugin"]])
        if not group:
            return None
        if world not in self.dlc:
            self.dlc[world] = dict(id="dlc-" + info["edid"].lower(), world=world, edid=info["edid"], plugin=info["plugin"],
                                   label=MAP_LABELS.get(info["edid"]) or info["full"] or info["edid"],
                                   group=group, pts=[], mod=MOD_OF.get(info["plugin"]))
        return self.dlc[world]["id"]

    def spot(self, world, x, y):
        """(map id, x, y) in raw units for DLC maps (projected once their bounds are known), pixels for the Mojave."""
        m = self.map_of(world)
        if m == "mojave":
            if world != WASTELAND:
                x, y = to_wasteland(self.tf, world, x, y)
            return ("mojave",) + project(x, y)
        if m:
            self.dlc[world]["pts"].append((x, y))
            return (m, x, y)
        return None


def outside_world(game, r):
    """The worldspace of an exterior ref, or None for a ref inside a building."""
    info = game.cell.get(r[1])
    if info and info[1]:
        return None
    return r[2] or (info[0] if info else 0)


def ref_spot(game, where, maps, rid, cache):
    """(map id, x, y) of a placed ref, or None outside every map. Indoors, its building's door."""
    r = game.refs[rid]
    if outside_world(game, r) is None:
        return cell_spot(game, where, maps, r[1], cache)
    return maps.spot(outside_world(game, r), r[3], r[4])


def cell_spot(game, where, maps, cell, cache):
    """An interior cell's nearest outside door, through up to five interiors; the Mojave first."""
    if cell not in cache:
        cache[cell] = None
        seen, frontier = {cell}, [cell]
        for _ in range(5):
            nxt = []
            for c in frontier:
                for dest in where.cell_doors.get(c, ()):
                    d = game.refs.get(dest)
                    if not d:
                        continue
                    w = outside_world(game, d)
                    if w is not None:
                        if maps.map_of(w) and (cache[cell] is None or (w == WASTELAND and cache[cell][0] != WASTELAND)):
                            cache[cell] = (w, d[3], d[4])
                    elif d[1] not in seen:
                        seen.add(d[1])
                        nxt.append(d[1])
            if cache[cell] or not nxt:
                break
            frontier = nxt
    if cache[cell] is None:
        return None
    return maps.spot(*cache[cell])


# ---------------------------------------------------------------- relief maps for the DLC worlds

def relief(data_dir, m, game):
    """Draw a DLC worldspace's shaded relief over the area its places and items cover.

    Sets m["x0"], m["y1"] (the map's north-west cell corner), m["w"], m["h"] and m["image"]."""
    from PIL import Image, ImageDraw
    world = m["world"]
    pts = list(m["pts"]) + [(x, y) for _n, x, y, _t in m["marks"]]
    pts += [(r[3], r[4]) for r in game.refs.values() if r[2] == world]
    xs = sorted(p[0] / CELL for p in pts)
    ys = sorted(p[1] / CELL for p in pts)
    cut = len(xs) // 100  # ignore the odd far-flung ref
    x0, x1 = math.floor(xs[cut]) - 1, math.floor(xs[-1 - cut]) + 1
    y0, y1 = math.floor(ys[cut]) - 1, math.floor(ys[-1 - cut]) + 1
    # Keep every marker and listed item on the map, even an outlier.
    for x, y in m["pts"] + [(x, y) for _n, x, y, _t in m["marks"]]:
        x0, x1 = min(x0, math.floor(x / CELL)), max(x1, math.floor(x / CELL))
        y0, y1 = min(y0, math.floor(y / CELL)), max(y1, math.floor(y / CELL))
    grid, land, objs = {}, {}, []
    plugin = bi.Plugin(data_dir / m["plugin"], present(data_dir))
    for t, gid, _f, subs, cell, w in plugin.records({"WRLD", "CELL", "LAND", "REFR"}):
        if w != world:
            continue
        d = fields(subs)
        if t == "CELL" and "XCLC" in d:
            grid[gid] = struct.unpack_from("<ii", d["XCLC"], 0)
        elif t == "LAND" and "VHGT" in d:
            land[cell] = d["VHGT"]
        elif t == "REFR" and "NAME" in d and len(d.get("DATA", b"")) >= 24:
            x, y, _z, _rx, _ry, rz = struct.unpack_from("<6f", d["DATA"], 0)
            scale = struct.unpack_from("<f", d["XSCL"], 0)[0] if "XSCL" in d else 1.0
            objs.append((plugin.gid(bi.u32(d["NAME"])), x, y, rz, scale))
    # Heights: 32 samples a cell, drawn at ppc pixels a cell so a map is about 1800 pixels wide.
    P = 32
    ppc = max(64, min(256, 32 * round(1800 / max(x1 - x0 + 1, y1 - y0 + 1) / 32)))
    W, H = (x1 - x0 + 1) * P, (y1 - y0 + 1) * P
    hm = [[None] * (W + 1) for _ in range(H + 1)]
    for c, sd in land.items():
        if c not in grid:
            continue
        cx, cy = grid[c]
        if not (x0 <= cx <= x1 and y0 <= cy <= y1):
            continue
        off = struct.unpack_from("<f", sd, 0)[0]
        v = struct.unpack_from("<1089b", sd, 4)
        row = 0.0
        for r in range(33):  # r = 0 is the cell's south edge
            row += v[r * 33]
            col = row
            for k in range(33):
                if k:
                    col += v[r * 33 + k]
                hm[(y1 - cy) * P + (P - r)][(cx - x0) * P + k] = (off + col) * 8
    vals = sorted(v for r in hm for v in r[::3] if v is not None)
    if not vals:
        return False
    lo, hi = vals[len(vals) // 200], vals[-1 - len(vals) // 200]
    for r in hm:
        for i, v in enumerate(r):
            if v is None:
                r[i] = lo
    img = Image.new("L", (W, H))
    px = img.load()
    az, alt, unit = math.radians(315), math.radians(45), CELL / P
    for y in range(H):
        up, here, down = hm[max(y - 1, 0)], hm[y], hm[min(y + 1, H)]
        for x in range(W):
            dzdx = (here[min(x + 1, W)] - here[max(x - 1, 0)]) / (2 * unit)
            dzdy = (down[x] - up[x]) / (2 * unit)
            slope = math.atan(math.hypot(dzdx, dzdy))
            aspect = math.atan2(dzdy, -dzdx)
            shade = math.sin(alt) * math.cos(slope) + math.cos(alt) * math.sin(slope) * math.cos(az - aspect)
            h = (min(max(here[x], lo), hi) - lo) / ((hi - lo) or 1)
            px[x, y] = max(0, min(255, int(255 * (0.5 * max(shade, 0) + 0.5 * h))))
    W, H = (x1 - x0 + 1) * ppc, (y1 - y0 + 1) * ppc
    img = img.resize((W, H), Image.BICUBIC).convert("RGBA")
    # Footprints: each placed building or rock as its rotated bounding box (OBND). The Divide and
    # the Sierra Madre stand on nearly flat ground, so their streets show only this way.
    bounds = object_bounds(data_dir)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    for base, x, y, rz, scale in objs:
        bb = bounds.get(base)
        if not bb:
            continue
        bx1, by1, bx2, by2 = (v * scale for v in bb)
        area = (bx2 - bx1) * (by2 - by1)
        if area < 64 * 64 or max(bx2 - bx1, by2 - by1) > 1.25 * CELL:
            continue  # clutter, or a backdrop or cliff face
        big = area > 1024 * 1024  # a rock pile or a whole block: lighter, so streets still read
        c, s_ = math.cos(rz), math.sin(rz)
        poly = []
        for lx, ly in ((bx1, by1), (bx2, by1), (bx2, by2), (bx1, by2)):
            wx, wy = x + lx * c + ly * s_, y - lx * s_ + ly * c  # rotation Z turns clockwise seen from above
            poly.append(((wx / CELL - x0) * ppc, (y1 + 1 - wy / CELL) * ppc))
        draw.polygon(poly, fill=(30, 22, 18, 18 if big else 50), outline=(20, 14, 10, 30 if big else 80))
    img = Image.alpha_composite(img, layer)
    m["image"] = m["id"] + ".jpg"
    img.convert("RGB").save(HERE / m["image"], quality=85)
    m.update(x0=x0, y1=y1, w=W, h=H, ppc=ppc)
    return True


def buildings(data_dir, game, maps):
    """Doors into interiors on every map, and Mojave building outlines near those doors.

    Returns ({map id: [(x, y, name)]} with DLC doors still in raw units, [[x1, y1, ... x4, y4]]
    in Mojave map pixels). The outlines are each placed static's rotated bounding box (OBND),
    kept when it stands within NEAR units of a door into a building; the DLC relief maps draw
    their own outlines."""
    NEAR = 1500.0
    doors = defaultdict(list)
    near = defaultdict(set)  # (world, grid x, grid y) of Mojave-map doors, for the outline filter
    for rid, dest in game.doors.items():
        r, d = game.refs.get(rid), game.refs.get(dest)
        if not r or not d or r[5]:
            continue
        w = outside_world(game, r)
        if w is None or outside_world(game, d) is not None:
            continue  # only outside doors that lead inside
        spot = maps.spot(w, r[3], r[4])
        if not spot:
            continue
        name = game.full.get(d[1]) or game.edid.get(d[1], "")
        doors[spot[0]].append((spot[1], spot[2], name))
        if spot[0] == "mojave":
            near[w, int(r[3] // NEAR), int(r[4] // NEAR)].add(rid)
    bounds = object_bounds(data_dir)
    shapes, seen = [], set()
    for name in present(data_dir):
        plugin = bi.Plugin(data_dir / name, present(data_dir))
        for t, gid, flags, subs, cell, world in plugin.records({"WRLD", "CELL", "REFR"}):
            if t != "REFR" or gid in seen or flags & 0x820:  # deleted or initially disabled
                continue
            w = world or (game.cell.get(cell, (0, False))[0])
            if w != WASTELAND and w not in maps.tf:
                continue
            d = fields(subs)
            if "NAME" not in d or len(d.get("DATA", b"")) < 24:
                continue
            bb = bounds.get(plugin.gid(bi.u32(d["NAME"])))
            if not bb:
                continue
            x, y, _z, _rx, _ry, rz = struct.unpack_from("<6f", d["DATA"], 0)
            gx, gy = int(x // NEAR), int(y // NEAR)
            if not any((w, gx + i, gy + j) in near for i in (-1, 0, 1) for j in (-1, 0, 1)):
                continue
            scale = struct.unpack_from("<f", d["XSCL"], 0)[0] if "XSCL" in d else 1.0
            bx1, by1, bx2, by2 = (v * scale for v in bb)
            if (bx2 - bx1) * (by2 - by1) < 300 * 300 or max(bx2 - bx1, by2 - by1) > 0.6 * CELL:
                continue  # clutter, or a cliff or a whole block
            seen.add(gid)
            c, s_ = math.cos(rz), math.sin(rz)
            poly = []
            for lx, ly in ((bx1, by1), (bx2, by1), (bx2, by2), (bx1, by2)):
                wx, wy = x + lx * c + ly * s_, y - lx * s_ + ly * c
                if w != WASTELAND:
                    wx, wy = to_wasteland(maps.tf, w, wx, wy)
                poly += list(project(wx, wy))
            shapes.append(poly)
    return doors, shapes


_BOUNDS = {}


def object_bounds(data_dir):
    """Base object -> (x1, y1, x2, y2) footprint from OBND, for statics and static collections."""
    if not _BOUNDS:
        for name in present(data_dir):
            plugin = bi.Plugin(data_dir / name, present(data_dir))
            for t, gid, _f, subs, _c, _w in plugin.records({"STAT", "SCOL", "MSTT"}):
                d = fields(subs)
                if len(d.get("OBND", b"")) >= 12:
                    x1, y1, _z1, x2, y2, _z2 = struct.unpack_from("<6h", d["OBND"], 0)
                    _BOUNDS[gid] = (x1, y1, x2, y2)
    return _BOUNDS


def dlc_px(m, x, y):
    return round((x / CELL - m["x0"]) * m["ppc"], 1), round((m["y1"] + 1 - y / CELL) * m["ppc"], 1)


# ---------------------------------------------------------------- collectibles

def placed_objects(data_dir, game, where):
    """Activators and notes the item builder skips: refs per layer, added to game.refs and where.live."""
    out = defaultdict(list)
    for name in present(data_dir):
        plugin = bi.Plugin(data_dir / name, present(data_dir))
        bases = {}
        for t, gid, flags, subs, cell, world in plugin.records({"ACTI", "NOTE", "REFR", "WRLD", "CELL"}):
            d = fields(subs)
            if t in ("ACTI", "NOTE"):
                e = bi.zstr(d.get("EDID", b"\0"))
                for pat, layer, note, ach in OBJECTS:
                    if pat.match(e):
                        bases[gid] = (layer, bi.zstr(d["FULL"]) if "FULL" in d else e, note, ach)
            elif t == "REFR" and "NAME" in d and plugin.gid(bi.u32(d["NAME"])) in bases and "DATA" in d:
                base = plugin.gid(bi.u32(d["NAME"]))
                x, y, _z = struct.unpack_from("<fff", d["DATA"], 0)
                game.refs[gid] = (base, cell, world, x, y, bool(flags & 0x800))
                where.live[gid] = game.refs[gid]
                out[bases[base]].append(gid)
    return out


def actor_row(game, where, maps, cache, base, layer, label, note, ach):
    """A row for the first enabled placement of an actor that lands on a map."""
    refs = [r for r in where.placed.get(base, ()) if r in where.live]
    for rid in sorted(refs, key=lambda r: where.live[r][5]):
        spot = ref_spot(game, where, maps, rid, cache)
        if spot:
            return [spot[0], layer, label, spot[1], spot[2], where.place_name(rid), "%08X" % rid, note, ach]
    return None


def caravan_players(data_dir):
    """NPCs with a dialogue line that opens the Caravan game (ShowCaravanMenu), by GetIsID."""
    out = set()
    for name in present(data_dir):
        plugin = bi.Plugin(data_dir / name, present(data_dir))
        for t, _gid, _f, subs, _c, _w in plugin.records({"DIAL", "INFO"}):
            if t != "INFO" or not any(st == "SCTX" and b"showcaravanmenu" in sd.lower() for st, sd in subs):
                continue
            for st, sd in subs:
                if st == "CTDA" and len(sd) >= 16 and struct.unpack_from("<H", sd, 8)[0] == 72:  # GetIsID
                    out.add(plugin.gid(bi.u32(sd, 12)))
    return out


def achievement_rows(game, where, maps, cache, data_dir):
    rows, miss = [], []
    by_edid = {game.edid.get(a, ""): a for a in game.actor}
    for e, ach in COMPANIONS:
        a = by_edid.get(e)
        r = a and actor_row(game, where, maps, cache, a, "companions", game.full.get(a, e),
                            "Recruit all eight on one save" if "a05" in ach else "Recruit in Find Collar 8, 12 and 14", ach.split())
        rows.append(r) if r else miss.append(e)
    for a in sorted(caravan_players(data_dir), key=lambda a: game.full.get(a, "")):
        r = actor_row(game, where, maps, cache, a, "caravan", game.full.get(a, "?"), "Plays Caravan", ["a24", "a28"])
        if r:
            rows.append(r)
    by_name = defaultdict(list)
    for a in game.actor:
        if game.full.get(a):
            by_name[game.full[a]].append(a)
    for name, ach in QUEST_GIVERS:
        r = next((r for a in by_name.get(name, ()) for r in [actor_row(game, where, maps, cache, a, "quests", name, "", [ach])] if r), None)
        rows.append(r) if r else miss.append(name)
    cells = {game.edid.get(c, ""): c for c in game.cell}
    for e, ach in CASINOS:
        c = cells.get(e)
        spot = c and cell_spot(game, where, maps, c, cache)
        if spot:
            nm = game.full.get(c, e)
            rows.append([spot[0], "casinos", nm, spot[1], spot[2], nm, "cell:" + e, "Slots, roulette and blackjack" + (
                "; bans you after a big win" if "a29" in ach else ""), ach.split()])
        else:
            miss.append(e)
    mojave = {n: (x, y) for n, x, y, _t in maps.marks[WASTELAND]}
    for name, note, ach in DLC_DOORS:
        if name in mojave:
            rows.append(["mojave", "dlc", name, *project(*mojave[name]), "", "dlc:" + name, note, ach.split()])
        else:
            miss.append(name)
    for (layer, name, note, ach), rids in placed_objects(data_dir, game, where).items():
        for rid in rids:
            spot = ref_spot(game, where, maps, rid, cache)
            if spot:
                rows.append([spot[0], layer, name, spot[1], spot[2], where.place_name(rid), "%08X" % rid,
                             note + ("; starts disabled" if where.live[rid][5] else ""), ach.split()])
    if miss:
        print("not placed:", ", ".join(miss))
    return rows


def collectibles(game, where, maps, data_dir):
    unique, common = {}, set()
    if ITEMS_JS.exists():
        for line in ITEMS_JS.read_text(encoding="ascii").splitlines():
            line = line.strip().rstrip(",")
            if line.startswith('{"id"'):
                it = json.loads(line)
                if not it.get("unique"):
                    common.add(it["name"].lower())
                else:
                    unique[int(it["id"], 16)] = it
        # A "unique" copy of an everyday item (a Legion soldier's Machete Gladius) is not worth a pin.
        unique = {k: v for k, v in unique.items() if v["name"].lower() not in common | NOT_UNIQUE and not JUNK.match(v["name"])}
    else:
        print("items/items-data.js not found: no unique weapons or armor")
    layer = {}
    for gid, (t, _fl, subs, _plugin) in game.items.items():
        e = game.edid.get(gid, "").lower()
        name = game.full.get(gid, "")
        if not name or bi.is_test(e):
            continue
        if t == "BOOK":
            d = next((sd for st, sd in subs if st == "DATA"), b"")
            if len(d) >= 2 and d[1] != 0xFF and not d[0] & 2:
                layer[gid] = "books"
        elif t == "MISC" and e.startswith("nvdlc03recipeskillbook"):
            layer[gid] = "books"  # Old World Blues skill book recipes
        elif t == "ALCH" and e.startswith("magazine"):
            layer[gid] = "magazines"
        elif t == "MISC" and "snowglobe" in e:
            layer[gid] = "snowglobes"
        elif t == "MISC" and e == "nvstarbottlecap":
            layer[gid] = "starcaps"
        elif t == "MISC" and e == "nvdlc04edeupgrade":
            layer[gid] = "eyebot"
        elif gid in unique:
            it = unique[gid]
            if it["type"] == "weapon":
                layer[gid] = "weapons"
            elif it["type"] == "apparel" and it["sub"] in ("Light", "Medium", "Heavy"):
                layer[gid] = "armor"
    # Containers that hold an item directly.
    in_cont = {}
    for c, inv in game.cont.items():
        for it in inv:
            if it in layer:
                in_cont.setdefault(it, []).append(c)
    rows, cache, seen = [], {}, {}
    for gid, lay in layer.items():
        name = game.full[gid]
        refs = [(r, "") for r in where.placed.get(gid, ())]
        for c in in_cont.get(gid, ()):
            refs += [(r, "in a container" if lay != "eyebot" else "in a destroyed eyebot") for r in where.cont_refs.get(c, ())]
        if lay in ("weapons", "armor"):
            for key, (who, _placed) in where.carriers.get(gid, {}).items():
                refs += [(r, "carried by " + who if who else "on an actor") for r in where.placed.get(key, ())]
        refs = [(r, how) for r, how in refs if r in where.live]
        # A quest copy that starts disabled (Benny's suit at the Fort) only counts when no other copy exists.
        if any(not where.live[r][5] for r, _h in refs):
            refs = [(r, how) for r, how in refs if not where.live[r][5]]
        for rid, how in refs:
            spot = ref_spot(game, where, maps, rid, cache)
            if spot is None:
                continue
            place = where.place_name(rid)
            key = (lay, name, spot[0], place)
            if key in seen:  # several copies in one place: one pin
                seen[key][9] += 1
                continue
            note = "; ".join(n for n in (how, "starts disabled: a quest or Wild Wasteland places it" if where.live[rid][5] else "") if n)
            seen[key] = [spot[0], lay, name, spot[1], spot[2], place, "%08X" % rid, note, [], 1]
            rows.append(seen[key])
    for r in rows:
        if r[9] > 1:
            r[7] = "; ".join(n for n in ("%d copies" % r[9], r[7]) if n)
        del r[9]
        # Any star cap counts for Festus; only the seven base-game snow globes count for theirs.
        r[8] = (["a50"] if r[1] == "starcaps" else ["a10"] if r[1] == "snowglobes" and r[0] == "mojave"
                else ["a66"] if r[1] == "eyebot" else [])
    rows += achievement_rows(game, where, maps, cache, data_dir)
    rows += playthrough_layers.rows(data_dir, present(data_dir), fields, game, where, maps, cache, ref_spot, actor_row,
                                    {g for g, lay in layer.items() if lay in ("weapons", "armor")})
    return rows


# ---------------------------------------------------------------- output

def texture(data_dir):
    bi.ICON_MAX = 4096  # keep the full 2048 mip
    for archive in bi.ARCHIVES:
        path = data_dir / archive
        if path.exists():
            bsa = bi.Bsa(path)
            if TEXTURE in bsa.files:
                return bi.decode_dds(bsa.read(TEXTURE))
    return None


# The add-ons with no worldspace of their own, named for lists grouped by source.
PACKS = {"GunRunnersArsenal.esm": "Gun Runners' Arsenal", "CaravanPack.esm": "Courier's Stash", "ClassicPack.esm": "Courier's Stash",
         "MercenaryPack.esm": "Courier's Stash", "TribalPack.esm": "Courier's Stash"}


def src_of(gid):
    """The base game, the DLC or the mod a record comes from."""
    plugin = bi.LOAD_ORDER[gid >> 24]
    return DLC_GROUPS.get(plugin) or PACKS.get(plugin) or mod_of_id(gid) or (
        "Base game" if bi.LOAD_ORDER[gid >> 24] == "FalloutNV.esm" else bi.LOAD_ORDER[gid >> 24].rsplit(".", 1)[0])


def write_challenges():
    """challenges/challenges-data.js: every challenge, with its reward and what unlocks it."""
    order = ["Base game", *DLC_GROUPS.values()]
    order.append("Gun Runners' Arsenal")
    rows = [dict({k: v for k, v in c.items() if k != "gid"}, src=src_of(c["gid"])) for c in playthrough_layers.CHALLENGES]
    rows.sort(key=lambda r: (order.index(r["src"]) if r["src"] in order else len(order), r["src"], not r["perks"], r["name"].lower()))
    CHALLENGES_JS.parent.mkdir(exist_ok=True)
    CHALLENGES_JS.write_text(
        "// Generated by build_map.py from the installed game and its MO2 mods. Do not edit by hand.\n"
        "// Each challenge: id, edid, name, desc, count (the target), kind (the CHAL type), repeats, the perks,\n"
        "// XP and items its completion script grants, src, and after: the challenges whose completion unlocks it.\n"
        "// scripted: a quest or other script unlocks it. never: it starts locked and nothing unlocks it.\n"
        "window.FNV_CHALLENGES = [\n%s\n];\n" % ",\n".join("  " + json.dumps(r, ensure_ascii=True) for r in rows),
        encoding="utf-8", newline="\n")
    print("challenges: %d, %d grant a perk" % (len(rows), sum(1 for r in rows if r["perks"])))


def write_quests(by_id):
    """quests/quests-data.js: every quest the Pip-Boy lists, grouped by the game, DLC or mod that adds it."""
    rows = []
    for q in playthrough_layers.QUESTS:
        start = q["start"] if q["start"] and (q["start"][0] == "mojave" or q["start"][0] in by_id) else None
        rows.append(dict(id=q["id"], name=q["name"], src=src_of(q["gid"]), main=q["main"], edid=q["edid"],
                         map=start[0] if start else None, place=start[1] if start else None, objs=q["objs"]))
    order = ["Base game", *DLC_GROUPS.values()]
    rows.sort(key=lambda r: (order.index(r["src"]) if r["src"] in order else len(order), r["src"], not r["main"], r["edid"].lower()))
    QUESTS_JS.parent.mkdir(exist_ok=True)
    QUESTS_JS.write_text(
        "// Generated by build_map.py from the installed game and its MO2 mods. Do not edit by hand.\n"
        "// Each quest: id (the map marker's id), name, src (base game, DLC or mod), main, edid, map and place of\n"
        "// its first objective's target, and objs: [objective text, [places it points to]] in the game's order.\n"
        "// FNV_QUEST_SPOTS: {place name: [map, x, y]} for every place an objective points to.\n"
        "window.FNV_QUESTS = [\n%s\n];\n" % ",\n".join("  " + json.dumps(r, ensure_ascii=True) for r in rows)
        + "window.FNV_QUEST_SPOTS = %s;\n" % json.dumps(dict(sorted(playthrough_layers.SPOTS.items())), ensure_ascii=True),
        encoding="utf-8", newline="\n")
    by_src = defaultdict(int)
    for r in rows:
        by_src[r["src"]] += 1
    print("quests: %d, %d with a marker; %s" % (len(rows), sum(1 for r in rows if r["map"]), dict(by_src)))


def tag(mod):
    return [mod] if mod else []


def main():
    args = sys.argv[1:]
    opt = {}
    for flag in ("--mo2", "--profile"):
        if flag in args:
            i = args.index(flag)
            opt[flag] = args[i + 1]
            del args[i:i + 2]
    data_dir = Path(args[0] if args else bi.DEFAULT_DATA)
    if "--mo2" in opt:
        data_dir = Mo2Data(opt["--mo2"], opt.get("--profile", "Default"), data_dir)
        print("MO2 load order: %d plugins, %d from mods" % (len(bi.LOAD_ORDER), sum(1 for n in bi.LOAD_ORDER if n in MOD_OF)))
    if not (data_dir / "FalloutNV.esm").exists():
        sys.exit("FalloutNV.esm not found in %s" % data_dir)
    game = bi.Game(data_dir)
    where = bi.Where(game)
    tf = world_transforms(data_dir, game)
    maps = Maps(data_dir, game, tf)

    # The Mojave: its own markers, plus the DERIVED places from the city worldspaces.
    found = {n: (x, y, t) for n, x, y, t in maps.marks[WASTELAND]}
    by_edid = {game.edid.get(w): w for w in tf}
    for name, (kind, worlds, mtype) in DERIVED.items():
        ws = {by_edid[w] for w in worlds if w in by_edid}
        if kind == "doors":
            pts = [to_wasteland(tf, outside_world(game, r), r[3], r[4]) for rid in game.doors
                   for r in [game.refs.get(rid)] if r and outside_world(game, r) in ws]
        else:
            pts = [to_wasteland(tf, w, x, y) for w in ws for n, x, y, _t in maps.marks[w] if n == name]
        if pts and name not in found:
            found[name] = (sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts), mtype)

    items = collectibles(game, where, maps, data_dir)

    # The DLC maps: every DLC worldspace with a marker or an item.
    for world, marks in maps.marks.items():
        if marks:
            maps.map_of(world)
    out_maps = []
    doors, shapes = buildings(data_dir, game, maps)
    decoded = texture(data_dir)
    if decoded is None:
        sys.exit("The world map texture was not found in the archives")
    w, h, rows = decoded
    from PIL import Image
    img = Image.new("RGBA", (w, h))
    img.putdata([px for row in rows for px in row])
    img = img.convert("RGB").resize((MAP_PX, MAP_PX), Image.LANCZOS)
    w = h = MAP_PX
    img.save(HERE / "worldmap.jpg", quality=90)
    # A content hash on the link, so a browser drops its cached copy when the image changes.
    ver = hashlib.md5((HERE / "worldmap.jpg").read_bytes()).hexdigest()[:8]
    out_maps.append(dict(id="mojave", label="Mojave Wasteland", group="Base game", image="worldmap.jpg?v=" + ver, w=w, h=h,
                         markers=[[n, *project(*found[n][:2]), int(n in DERIVED), found[n][2]] + tag(maps.mark_mod.get((WASTELAND, n)))
                                  for n in sorted(found)],
                         doors=[[x, y, n] for x, y, n in doors.get("mojave", [])], shapes=shapes))
    by_id = {}
    groups = list(DLC_GROUPS.values())
    for world, m in sorted(maps.dlc.items(), key=lambda kv: (groups.index(kv[1]["group"]) if kv[1]["group"] in groups else 99,
                                                             kv[1]["group"], kv[1]["label"])):
        m["marks"] = maps.marks.get(world, [])
        if not relief(data_dir, m, game):
            continue
        by_id[m["id"]] = m
        out_maps.append(dict(id=m["id"], label=m["label"], group=m["group"], image=m["image"], w=m["w"], h=m["h"],
                             markers=[[n, *dlc_px(m, x, y), 0, t] + tag(maps.mark_mod.get((world, n)) or m["mod"])
                                      for n, x, y, t in sorted(m["marks"])],
                             doors=[[*dlc_px(m, x, y), n] for x, y, n in doors.get(m["id"], [])], shapes=[]))
    kept = []
    for r in items:
        if r[0] == "mojave":
            kept.append(r)
        elif r[0] in by_id:
            r[3], r[4] = dlc_px(by_id[r[0]], r[3], r[4])
            kept.append(r)
    kept.sort(key=lambda r: (LAYERS.index(r[1]), r[2].lower(), r[0], r[5], r[6]))
    for r in kept:  # the mod that adds the placed ref, or the item itself
        hexid = re.search(r"([0-9A-F]{8})$", r[6])
        mod = mod_of_id(int(hexid.group(1), 16)) if hexid else None
        r += tag(mod)
    # Drop relief maps left over from earlier runs.
    for old in HERE.glob("dlc-*.jpg"):
        if old.name not in {m["image"] for m in out_maps}:
            old.unlink()

    def map_js(m):
        marks = ",\n".join("    " + json.dumps(k, ensure_ascii=True) for k in m["markers"])
        head = {k: m[k] for k in ("id", "label", "group", "image", "w", "h")}
        doors_js = json.dumps([[round(x, 1), round(y, 1), n] for x, y, n in m.get("doors", [])], ensure_ascii=True, separators=(",", ":"))
        shapes_js = json.dumps([[round(v, 1) for v in sh] for sh in m.get("shapes", [])], separators=(",", ":"))
        return "  {%s,\n   markers: [\n%s\n  ],\n   doors: %s,\n   shapes: %s}" % (
            json.dumps(head, ensure_ascii=True)[1:-1], marks, doors_js, shapes_js)
    OUT.write_text(
        "// Generated by build_map.py from the installed game. Do not edit by hand.\n"
        "// maps: the Mojave on the game's world map texture, then one relief map per DLC worldspace.\n"
        "// Each marker: [name, x, y, own worldspace, type, mod?], in the map's pixels. A Mojave place in its own\n"
        "// worldspace (Freeside, the Strip, Vault 3) sits where the game draws that worldspace.\n"
        "// Each item: [map, layer, name, x, y, place, id, note, achievement keys, mod?]. Indoors, the outside door.\n"
        "// doors: [x, y, interior name] for each outside door into a building. shapes: the Mojave's building\n"
        "// outlines near those doors, as four corners [x1, y1, ... x4, y4]; the DLC relief maps draw their own.\n"
        "// switches: items that start switched off, id -> [enable parent id, opposite flag, own disabled flag];\n"
        "// live/fnv_live.py reads from your save which of them a script has turned on.\n"
        "window.FNV_MAP = {\n types: %s,\n maps: [\n%s\n ],\n items: [\n%s\n ],\n switches: %s\n};\n"
        % (json.dumps(MARKER_TYPES), ",\n".join(map_js(m) for m in out_maps),
           ",\n".join("  " + json.dumps(r, ensure_ascii=True) for r in kept),
           json.dumps({k: v for k, v in sorted(playthrough_layers.SWITCHES.items()) if any(r[6] == k for r in kept)})),
        encoding="utf-8", newline="\n")
    mods = defaultdict(int)
    for r in kept:
        if len(r) > 9:
            mods[r[9]] += 1
    for m in out_maps:
        for k in m["markers"]:
            if len(k) > 5:
                mods[k[5]] += 1
    write_quests(by_id)
    write_challenges()
    if mods:
        print("added by mods:", dict(sorted(mods.items(), key=lambda kv: -kv[1])))
    print("buildings: %d Mojave outlines, doors %s" % (len(shapes), {m["id"]: len(m["doors"]) for m in out_maps[:1]}))
    for m in out_maps:
        n = sum(1 for r in kept if r[0] == m["id"])
        print("%-34s %-16s %4dx%-4d %3d markers %4d items" % (m["label"], m["group"], m["w"], m["h"], len(m["markers"]), n))
    print({k: sum(1 for r in kept if r[1] == k) for k in LAYERS})


if __name__ == "__main__":
    main()
