"""Build items-data.js for the Fallout: New Vegas item reference page and build planner.

The script reads the game's master files in load order and writes every item
a player can hold (WEAP, ARMO, ALCH, AMMO, MISC, BOOK, KEYM records) to
window.ITEMS: stats, the effects the item applies when worn or consumed, and
where to get it. It extracts each inventory icon from the BSA archives,
decodes the DDS texture, and writes it as a PNG to icons/<edid>.png. Game art
stays local.

Python 3 standard library only, and the script only reads the game folder:

    py -I build_items.py ["...\\Fallout New Vegas\\Data"]

How the script decides:
- unique: the record carries the quest-item flag, or it is a weapon, apparel,
  aid or misc item that no vendor sells and no recipe makes, whose spread is
  at most 4, and whose name no other kept item shares or whose model an item
  of another name shares (a named variant of a generic item). Spread counts
  placements, carrying actors, containers, and the actors and containers
  that can produce each leveled list holding the item.
- where: placements outside test cells; actors that hold the item in their
  own inventory or death item list, or through a Use Inventory template;
  placed containers that hold it directly; merchants whose merchant
  container (XMRC on the actor reference) reaches it through leveled lists;
  leveled lists reachable from the world; quests whose stage, dialogue or
  quest script runs AddItem on it.
- aid sub: the equip type (Chem, Stimpak, Food, Alcohol), the ENIT food and
  medicine flags, and the use sound (comic: Magazine, drinking: Drink).
- An item with no route and no crafting recipe is dropped unless no other
  item has its name.
"""
import json
import math
import re
import struct
import sys
import time
import zlib
from collections import Counter, defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE / "items-data.js"
ICONS = HERE / "icons"
DEFAULT_DATA = r"D:\Games\Steam\steamapps\common\Fallout New Vegas\Data"

# Masters in the game's load order: a later file overrides an earlier one.
LOAD_ORDER = ["FalloutNV.esm", "DeadMoney.esm", "HonestHearts.esm", "OldWorldBlues.esm",
              "LonesomeRoad.esm", "GunRunnersArsenal.esm", "ClassicPack.esm",
              "MercenaryPack.esm", "TribalPack.esm", "CaravanPack.esm"]
DLC = {"FalloutNV.esm": "", "DeadMoney.esm": "DM", "HonestHearts.esm": "HH", "OldWorldBlues.esm": "OWB",
       "LonesomeRoad.esm": "LR", "GunRunnersArsenal.esm": "GRA", "ClassicPack.esm": "CS",
       "MercenaryPack.esm": "CS", "TribalPack.esm": "CS", "CaravanPack.esm": "CS"}
# Archives that can hold textures, in the order the game loads them.
ARCHIVES = ["Fallout - Textures.bsa", "Fallout - Textures2.bsa", "Fallout - Misc.bsa", "Update.bsa",
            "DeadMoney - Main.bsa", "HonestHearts - Main.bsa", "OldWorldBlues - Main.bsa",
            "LonesomeRoad - Main.bsa", "GunRunnersArsenal - Main.bsa", "ClassicPack - Main.bsa",
            "MercenaryPack - Main.bsa", "TribalPack - Main.bsa", "CaravanPack - Main.bsa"]
ICON_MAX = 128
MAX_LIST = 6

ITEM_TYPES = {"WEAP": "weapon", "ARMO": "apparel", "ALCH": "aid", "AMMO": "ammo", "MISC": "misc",
              "BOOK": "book", "KEYM": "key"}
REF_TYPES = {"REFR", "ACHR", "ACRE"}
WANT = set(ITEM_TYPES) | REF_TYPES | {
    "ENCH", "MGEF", "CONT", "NPC_", "CREA", "LVLI", "LVLN", "LVLC", "CELL", "WRLD", "FACT", "SCPT",
    "QUST", "DIAL", "INFO", "RCPE", "PERK", "FLST", "GLOB", "RACE", "CLAS", "DOOR", "SPEL", "IMOD", "SOUN"}
MAP_MARKER = 0x000010  # FalloutNV.esm STAT "MapMarker"
# Placed references worth keeping: by the type of their base record.
KEEP_BASES = set(ITEM_TYPES) | {"CONT", "NPC_", "CREA", "LVLN", "LVLC", "DOOR"}

# ---------------------------------------------------------------- readable names

AV = {0: "Aggression", 1: "Confidence", 2: "Energy", 3: "Responsibility", 4: "Mood",
      5: "Strength", 6: "Perception", 7: "Endurance", 8: "Charisma", 9: "Intelligence", 10: "Agility",
      11: "Luck", 12: "Action Points", 13: "Carry Weight", 14: "Critical Chance", 15: "Heal Rate",
      16: "Health", 17: "Melee Damage", 18: "Damage Resistance", 19: "Poison Resistance",
      20: "Radiation Resistance", 21: "Speed", 22: "Fatigue", 23: "Karma", 24: "XP",
      25: "Head Condition", 26: "Torso Condition", 27: "Left Arm Condition", 28: "Right Arm Condition",
      29: "Left Leg Condition", 30: "Right Leg Condition", 31: "Brain Condition", 32: "Barter",
      33: "Big Guns", 34: "Energy Weapons", 35: "Explosives", 36: "Lockpick", 37: "Medicine",
      38: "Melee Weapons", 39: "Repair", 40: "Science", 41: "Guns", 42: "Sneak", 43: "Speech",
      44: "Survival", 45: "Unarmed", 46: "Inventory Weight", 47: "Paralysis", 48: "Invisibility",
      49: "Chameleon", 50: "Night Eye", 51: "Turbo", 52: "Fire Resistance", 53: "Water Breathing",
      54: "Rads", 55: "Bloody Mess", 56: "Unarmed Damage", 57: "Assistance", 58: "Electric Resistance",
      59: "Frost Resistance", 60: "Energy Resistance", 61: "EMP Resistance", 62: "Variable01",
      63: "Variable02", 64: "Variable03", 65: "Variable04", 66: "Variable05", 67: "Variable06",
      68: "Variable07", 69: "Variable08", 70: "Variable09", 71: "Variable10",
      72: "Ignore Crippled Limbs", 73: "Dehydration", 74: "Hunger", 75: "Sleep Deprivation",
      76: "Damage Threshold"}
SPECIAL = {"Strength", "Perception", "Endurance", "Charisma", "Intelligence", "Agility", "Luck"}
# Magic effect archetypes other than Value Modifier (0) and Value And Parts (34),
# whose actor value is the effect itself.
ARCHETYPES = {1: "Script", 2: "Dispel", 3: "Cure Disease", 11: "Invisibility", 12: "Chameleon",
              13: "Light", 16: "Lock", 17: "Open", 18: "Bound Item", 19: "Summon Creature",
              24: "Paralysis", 30: "Cure Paralysis", 31: "Cure Addiction", 32: "Cure Poison",
              33: "Concussion", 35: "Limb Condition", 36: "Turbo"}
BIPED = ["Head", "Hair", "Upper Body", "Left Hand", "Right Hand", "Weapon", "Pip-Boy", "Backpack",
         "Necklace", "Headband", "Hat", "Eyes", "Nose Ring", "Earrings", "Mask", "Choker",
         "Mouth", "Body AddOn 1", "Body AddOn 2", "Body AddOn 3"]
OPS = ["==", "!=", ">", ">=", "<", "<="]
# Condition functions seen on item effects (index from the game's script command table).
FUNCS = {1: "GetDistance", 14: "GetActorValue", 18: "GetCurrentTime", 46: "GetDead", 79: "GetQuestVariable",
         214: "HasMagicEffect", 286: "IsSneaking", 399: "IsWeaponInList", 420: "GetObjectiveCompleted",
         438: "GetIsCreatureType", 47: "GetItemCount", 56: "GetQuestRunning", 58: "GetStage",
         59: "GetStageDone", 67: "GetInCell", 69: "GetIsRace", 70: "GetIsSex", 71: "GetInFaction",
         72: "GetIsID", 74: "GetGlobalValue", 77: "GetRandomPercent", 80: "GetLevel",
         136: "GetIsReference", 182: "GetEquipped", 277: "GetBaseActorValue", 300: "IsInInterior",
         310: "GetInWorldspace", 372: "IsInList", 449: "HasPerk", 495: "GetPermanentActorValue",
         586: "IsHardcore"}
AV_FUNCS = {14, 277, 495}
FORM_FUNCS = {47, 56, 58, 59, 67, 69, 71, 72, 74, 79, 136, 182, 214, 310, 372, 399, 420, 449}
CREATURE_TYPES = ["Animal", "Mutated Animal", "Mutated Insect", "Abomination", "Super Mutant", "Feral Ghoul",
                  "Robot", "Giant"]
# Survival meters count up: a "Damage" effect (detrimental) raises them, a "Restore" effect lowers them.
METERS = {54, 73, 74, 75}
PLAYER_IDS = {0x000007, 0x000014}  # the Player actor and the PlayerRef reference

TEST_TOKENS = {"test", "debug", "dev", "backup", "backups", "toolbox", "qa", "dummy"}


def is_test(edid):
    """True for dev, test and debug editor IDs: matched on whole camel-case words."""
    if not edid:
        return False
    low = edid.lower()
    if low.startswith(("test", "debug", "aaa")):
        return True
    words = re.findall(r"[A-Z]+(?=[A-Z][a-z])|[A-Z]?[a-z]+|[A-Z]+|\d+", edid)
    return any(w.lower() in TEST_TOKENS for w in words)


def junk_name(name):
    """Names that are editor IDs or debug labels, not player-facing names.
    One lowercase word, such as the holograms' "hologramoutfit", is a label too."""
    return is_test(name.replace(" ", "")) or bool(" " not in name and (re.search(r"[a-z][A-Z]", name) or name.islower()))


def ascii_text(s):
    table = {"\u2018": "'", "\u2019": "'", "\u201c": '"', "\u201d": '"', "\u2013": "-", "\u2014": "-",
             "\u2026": "...", "\u00a0": " ", "\x91": "'", "\x92": "'", "\x93": '"', "\x94": '"',
             "\x96": "-", "\x97": "-", "\x85": "...", "\u00e9": "e", "\u00e8": "e", "\u00e1": "a",
             "\u00f1": "n", "\u00fc": "u", "\u00f6": "o"}
    s = "".join(table.get(ch, ch) for ch in s)
    s = s.encode("ascii", "ignore").decode("ascii")
    return re.sub(r"\s+", " ", s).strip()


def zstr(b):
    return ascii_text(b.split(b"\0", 1)[0].decode("cp1252", "replace"))


def u32(b, o=0):
    return struct.unpack_from("<I", b, o)[0]


def f32(b, o=0):
    return struct.unpack_from("<f", b, o)[0]


def num(x, nd=2):
    """Round a float for output; whole numbers become ints."""
    if x is None or (isinstance(x, float) and (math.isnan(x) or math.isinf(x))):
        return 0
    x = round(float(x), nd)
    return int(x) if x == int(x) else x


# ---------------------------------------------------------------- plugin files

def subrecords(data):
    """Split record data into (type, bytes) pairs; XXXX gives the next one's size."""
    i, n, big, out = 0, len(data), None, []
    while i + 6 <= n:
        t = data[i:i + 4].decode("latin-1")
        size = struct.unpack_from("<H", data, i + 4)[0]
        i += 6
        if t == "XXXX":
            big = struct.unpack_from("<I", data, i)[0]
            i += size
            continue
        if big is not None:
            size, big = big, None
        out.append((t, data[i:i + size]))
        i += size
    return out


class Plugin:
    """One master file. Form IDs become load-order IDs: load index in the top byte."""

    def __init__(self, path, present):
        self.path = path
        self.name = path.name
        self.buf = path.read_bytes()
        tag, size, flags = struct.unpack_from("<4sII", self.buf, 0)
        if tag != b"TES4":
            raise ValueError("%s is not a plugin file" % path.name)
        masters = [sd.rstrip(b"\0").decode("latin-1") for st, sd in subrecords(self._data(24, size, flags))
                   if st == "MAST"]
        lower = [p.lower() for p in present]
        self.map = [lower.index(m.lower()) for m in masters] + [lower.index(self.name.lower())]
        self.start = 24 + size

    def _data(self, off, size, flags):
        raw = self.buf[off:off + size]
        return zlib.decompress(raw[4:]) if flags & 0x00040000 else raw

    def gid(self, fid):
        if not fid:
            return 0
        idx = fid >> 24
        idx = self.map[idx] if idx < len(self.map) else self.map[-1]
        return (idx << 24) | (fid & 0xFFFFFF)

    def records(self, want):
        """Yield (type, load-order id, record flags, subrecords, cell id, world id) in file order."""
        return self._walk(self.start, len(self.buf), 0, 0, want)

    def _walk(self, i, end, cell, world, want):
        buf = self.buf
        while i < end:
            t = buf[i:i + 4]
            if t == b"GRUP":
                gsize, label, gtype = struct.unpack_from("<IIi", buf, i + 4)
                if gtype == 0:
                    # Top-level groups name their record type; skip the ones we do not want.
                    if label.to_bytes(4, "little").decode("latin-1") in want:
                        yield from self._walk(i + 24, i + gsize, 0, 0, want)
                elif gtype == 1:  # world children: label is the worldspace
                    yield from self._walk(i + 24, i + gsize, 0, self.gid(label), want)
                elif gtype in (6, 8, 9, 10):  # cell children: label is the cell
                    yield from self._walk(i + 24, i + gsize, self.gid(label), world, want)
                else:
                    yield from self._walk(i + 24, i + gsize, cell, world, want)
                i += gsize
                continue
            rsize, rflags, fid = struct.unpack_from("<III", buf, i + 4)
            ts = t.decode("latin-1")
            if ts in want:
                yield ts, self.gid(fid), rflags, subrecords(self._data(i + 24, rsize, rflags)), cell, world
            i += 24 + rsize


# ---------------------------------------------------------------- BSA archives

class Bsa:
    """Read-only reader for FO3/FNV BSA archives (version 104)."""

    def __init__(self, path):
        self.path = path
        self.files = {}  # lower-case path -> (offset, size field)
        with open(path, "rb") as f:
            head = f.read(36)
            magic, ver, foff, self.flags, nfold, nfile, fnlen, filen, _ff = struct.unpack("<4sIIIIIIIH2x", head)
            if magic != b"BSA\0" or ver != 104:
                raise ValueError("%s: not a version 104 BSA" % path.name)
            f.seek(foff)
            folders = [struct.unpack("<QII", f.read(16)) for _ in range(nfold)]
            names_dir = bool(self.flags & 0x1)
            records = []
            for _h, count, _off in folders:
                folder = ""
                if names_dir:
                    n = f.read(1)[0]
                    folder = f.read(n).rstrip(b"\0").decode("cp1252")
                for _ in range(count):
                    _fh, size, off = struct.unpack("<QII", f.read(16))
                    records.append((folder, size, off))
            names = f.read(filen).split(b"\0") if self.flags & 0x2 else [b""] * len(records)
        for (folder, size, off), name in zip(records, names):
            full = (folder + "\\" + name.decode("cp1252")).lower().replace("/", "\\")
            self.files[full] = (off, size)

    def read(self, name):
        off, size = self.files[name]
        compressed = bool(self.flags & 0x4) != bool(size & 0x40000000)
        size &= 0x3FFFFFFF
        with open(self.path, "rb") as f:
            f.seek(off)
            data = f.read(size)
        if self.flags & 0x100:  # embedded file name: a length byte and the name
            data = data[1 + data[0]:]
        if compressed:
            data = zlib.decompress(data[4:])
        return data


# ---------------------------------------------------------------- DDS decoding

def _rgb565(c):
    r, g, b = (c >> 11) & 31, (c >> 5) & 63, c & 31
    return (r << 3) | (r >> 2), (g << 2) | (g >> 4), (b << 3) | (b >> 2)


def _color_block(data, o, out, x0, y0, opaque4):
    """Decode the 8-byte color part of a DXT block into out (RGBA rows)."""
    c0, c1, bits = struct.unpack_from("<HHI", data, o)
    r0, g0, b0 = _rgb565(c0)
    r1, g1, b1 = _rgb565(c1)
    pal = [(r0, g0, b0, 255), (r1, g1, b1, 255)]
    if c0 > c1 or opaque4:
        pal.append(((2 * r0 + r1) // 3, (2 * g0 + g1) // 3, (2 * b0 + b1) // 3, 255))
        pal.append(((r0 + 2 * r1) // 3, (g0 + 2 * g1) // 3, (b0 + 2 * b1) // 3, 255))
    else:
        pal.append(((r0 + r1) // 2, (g0 + g1) // 2, (b0 + b1) // 2, 255))
        pal.append((0, 0, 0, 0))
    for py in range(4):
        row = out[y0 + py]
        for px in range(4):
            row[x0 + px] = pal[(bits >> (2 * (py * 4 + px))) & 3]


def decode_dds(data):
    """Return (width, height, rows of RGBA tuples) for the largest mip that fits ICON_MAX, or None."""
    if data[:4] != b"DDS ":
        return None
    h, w = struct.unpack_from("<II", data, 12)
    mips = max(1, struct.unpack_from("<I", data, 28)[0])
    pf_flags, fourcc, bitcount, rmask, gmask, bmask, amask = struct.unpack_from("<I4sIIIII", data, 80)
    off = 128
    if pf_flags & 0x4:
        fmt = fourcc.decode("latin-1")
        if fmt not in ("DXT1", "DXT3", "DXT5"):
            return None
        bsize = 8 if fmt == "DXT1" else 16

        def level_size(lw, lh):
            return max(1, (lw + 3) // 4) * max(1, (lh + 3) // 4) * bsize
    else:
        fmt = "RGB%d" % bitcount
        bpp = bitcount // 8

        def level_size(lw, lh):
            return lw * lh * bpp
    # Use the first mip level that fits; it is the game's own box-filtered copy.
    level = 0
    while level + 1 < mips and max(w, h) > ICON_MAX:
        off += level_size(w, h)
        w, h, level = max(1, w // 2), max(1, h // 2), level + 1
    bw, bh = max(4, (w + 3) // 4 * 4), max(4, (h + 3) // 4 * 4)
    out = [[(0, 0, 0, 0)] * bw for _ in range(bh)]
    if fmt in ("DXT1", "DXT3", "DXT5"):
        o = off
        for by in range(0, bh, 4):
            for bx in range(0, bw, 4):
                if fmt == "DXT1":
                    _color_block(data, o, out, bx, by, False)
                else:
                    _color_block(data, o + 8, out, bx, by, True)
                    if fmt == "DXT3":
                        alpha = int.from_bytes(data[o:o + 8], "little")
                        avals = [((alpha >> (4 * i)) & 15) * 17 for i in range(16)]
                    else:
                        a0, a1 = data[o], data[o + 1]
                        if a0 > a1:
                            ap = [a0, a1] + [((6 - i) * a0 + (i + 1) * a1) // 7 for i in range(6)]
                        else:
                            ap = [a0, a1] + [((4 - i) * a0 + (i + 1) * a1) // 5 for i in range(4)] + [0, 255]
                        bits = int.from_bytes(data[o + 2:o + 8], "little")
                        avals = [ap[(bits >> (3 * i)) & 7] for i in range(16)]
                    for i in range(16):
                        row = out[by + i // 4]
                        r, g, b, _a = row[bx + i % 4]
                        row[bx + i % 4] = (r, g, b, avals[i])
                o += bsize
    else:
        if bitcount not in (8, 16, 24, 32):
            return None

        def channel(v, mask):
            if not mask:
                return None
            shift = (mask & -mask).bit_length() - 1
            top = mask >> shift
            return ((v & mask) >> shift) * 255 // top

        o = off
        for y in range(h):
            row = out[y]
            for x in range(w):
                v = int.from_bytes(data[o:o + bpp], "little")
                o += bpp
                if pf_flags & 0x20000:  # luminance
                    lum = channel(v, rmask) if rmask else v & 0xFF
                    a = channel(v, amask) if amask and pf_flags & 0x1 else 255
                    row[x] = (lum, lum, lum, a)
                elif not (pf_flags & 0x40) and pf_flags & 0x2:  # alpha only
                    row[x] = (255, 255, 255, channel(v, amask) or v & 0xFF)
                else:
                    a = channel(v, amask) if amask and pf_flags & 0x1 else 255
                    row[x] = (channel(v, rmask) or 0, channel(v, gmask) or 0, channel(v, bmask) or 0, a)
    rows = [r[:w] for r in out[:h]]
    # Box-filter down when there was no smaller mip level.
    while max(w, h) > ICON_MAX:
        nw, nh = max(1, w // 2), max(1, h // 2)
        new = []
        for y in range(nh):
            r0, r1 = rows[min(2 * y, h - 1)], rows[min(2 * y + 1, h - 1)]
            new.append([tuple((r0[2 * x][c] + r0[min(2 * x + 1, w - 1)][c] + r1[2 * x][c]
                               + r1[min(2 * x + 1, w - 1)][c]) // 4 for c in range(4)) for x in range(nw)])
        rows, w, h = new, nw, nh
    return w, h, rows


def write_png(path, w, h, rows):
    def chunk(tag, body):
        return struct.pack(">I", len(body)) + tag + body + struct.pack(">I", zlib.crc32(tag + body))
    raw = b"".join(b"\0" + bytes(c for px in row for c in px) for row in rows)
    png = (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
           + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))
    path.write_bytes(png)


# ---------------------------------------------------------------- loading

class Game:
    """Every record the item data needs, with later masters overriding earlier ones."""

    def __init__(self, data_dir):
        self.present = [n for n in LOAD_ORDER if (data_dir / n).exists()]
        self.edid, self.full = {}, {}       # id -> editor id / display name, any record
        self.rtype = {}                      # id -> record type
        self.items = {}                      # id -> (type, flags, subrecords, file)
        self.ench, self.mgef = {}, {}
        self.cont = {}                       # CONT id -> [item ids]
        self.actor = {}                      # NPC_/CREA id -> dict
        self.lvl = {}                        # LVLI/LVLN/LVLC id -> [entry ids]
        self.flst = {}                       # FLST id -> [ids]
        self.cell = {}                       # CELL id -> (world, interior, name)
        self.refs = {}                       # ref id -> (base, cell, world, x, y, disabled)
        self.merchant = {}                   # actor ref id -> merchant container ref id
        self.doors = {}                      # door ref id -> destination door ref id
        self.markers = defaultdict(list)     # world id -> [(x, y, name)]
        self.scripts = {}                    # SCPT/QUST/INFO id -> (type, [ref ids], text, quest id)
        self.quest_script = {}               # SCPT id -> QUST id
        self.recipe_out = set()
        for idx, name in enumerate(self.present):
            plugin = Plugin(data_dir / name, self.present)
            for rec in plugin.records(WANT):
                self._take(plugin, *rec)

    def _take(self, plugin, t, gid, flags, subs, cell, world):
        g = plugin.gid
        if t in REF_TYPES:
            base, pos, dest, name, merchant = 0, None, 0, "", 0
            for st, sd in subs:
                if st == "NAME":
                    base = g(u32(sd))
                elif st == "DATA" and len(sd) >= 12:
                    pos = struct.unpack_from("<fff", sd, 0)
                elif st == "XTEL":
                    dest = g(u32(sd))
                elif st == "FULL":
                    name = zstr(sd)
                elif st == "XMRC":
                    merchant = g(u32(sd))
            if base != MAP_MARKER and self.rtype.get(base) not in KEEP_BASES:
                return
            if merchant:
                self.merchant[gid] = merchant
            x, y = (pos[0], pos[1]) if pos else (0.0, 0.0)
            self.refs[gid] = (base, cell, world, x, y, bool(flags & 0x800))
            if dest:
                self.doors[gid] = dest
            if base == MAP_MARKER and name and world:
                self.markers[world].append((x, y, name))
            return
        self.rtype[gid] = t
        for st, sd in subs:
            if st == "EDID":
                self.edid[gid] = zstr(sd)
            elif st == "FULL":
                self.full[gid] = zstr(sd)
                break
        if t in ITEM_TYPES:
            self.items[gid] = (t, flags, subs, plugin)
        elif t == "ENCH":
            self.ench[gid] = (self._effects(plugin, subs), next((u32(sd) for st, sd in subs if st == "ENIT"), 0))
        elif t == "MGEF":
            d = next((sd for st, sd in subs if st == "DATA"), b"")
            if len(d) >= 72:
                self.mgef[gid] = dict(flags=u32(d, 0), arch=u32(d, 64), av=struct.unpack_from("<i", d, 68)[0])
        elif t == "CONT":
            self.cont[gid] = [g(u32(sd)) for st, sd in subs if st == "CNTO"]
        elif t in ("NPC_", "CREA"):
            a = dict(inv=[], death=0, tplt=0, use_inv=False, factions=[])
            for st, sd in subs:
                if st == "CNTO":
                    a["inv"].append(g(u32(sd)))
                elif st == "INAM":
                    a["death"] = g(u32(sd))
                elif st == "TPLT":
                    a["tplt"] = g(u32(sd))
                elif st == "SNAM":
                    a["factions"].append(g(u32(sd)))
                elif st == "ACBS" and len(sd) >= 24:
                    a["use_inv"] = bool(struct.unpack_from("<H", sd, 22)[0] & 0x100)
            self.actor[gid] = a
        elif t in ("LVLI", "LVLN", "LVLC"):
            self.lvl[gid] = [g(u32(sd, 4)) for st, sd in subs if st == "LVLO" and len(sd) >= 8]
        elif t == "FLST":
            self.flst[gid] = [g(u32(sd)) for st, sd in subs if st == "LNAM"]
        elif t == "CELL":
            d = next((sd for st, sd in subs if st == "DATA"), b"\0")
            self.cell[gid] = (world, bool(d[0] & 1))
        elif t in ("SCPT", "QUST", "INFO"):
            refs, texts, quest, script = [], [], 0, 0
            for st, sd in subs:
                if st == "SCRO":
                    refs.append(g(u32(sd)))
                elif st == "SCTX":
                    texts.append(sd.split(b"\0", 1)[0].decode("cp1252", "replace"))
                elif st == "QSTI" and t == "INFO":
                    quest = g(u32(sd))
                elif st == "SCRI" and t == "QUST":
                    script = g(u32(sd))
            if t == "QUST":
                quest = gid
                if script:
                    self.quest_script[script] = gid
            if refs:
                self.scripts[gid] = (t, refs, "\n".join(texts), quest)
        elif t == "RCPE":
            for st, sd in subs:
                if st == "RCOD":
                    self.recipe_out.add(g(u32(sd)))

    @staticmethod
    def _effects(plugin, subs):
        """EFID/EFIT/CTDA groups: [dict(mgef, mag, dur, av, conds)]."""
        out, cur = [], None
        for st, sd in subs:
            if st == "EFID":
                cur = dict(mgef=plugin.gid(u32(sd)), mag=0, dur=0, av=-1, conds=[])
                out.append(cur)
            elif st == "EFIT" and cur is not None and len(sd) >= 20:
                mag, _area, dur, _typ, av = struct.unpack_from("<IIIIi", sd)
                cur.update(mag=mag, dur=dur, av=av)
            elif st == "CTDA" and cur is not None and len(sd) >= 20:
                typ = sd[0]
                cur["conds"].append(dict(op=OPS[typ >> 5] if typ >> 5 < 6 else "?", flags=typ & 0x1F,
                                         value=f32(sd, 4), glob=plugin.gid(u32(sd, 4)) if typ & 0x04 else 0,
                                         func=struct.unpack_from("<H", sd, 8)[0],
                                         p1=u32(sd, 12), p1g=plugin.gid(u32(sd, 12)), p2=u32(sd, 16)))
        return out

    def label(self, gid):
        """Readable name of any record: its display name, else a spaced-out editor ID."""
        n = self.full.get(gid)
        if n:
            return n
        e = self.edid.get(gid, "")
        if not e:
            return "%08X" % gid
        return " ".join(re.findall(r"[A-Z]+(?=[A-Z][a-z])|[A-Z]?[a-z]+|[A-Z]+|\d+", e)) or e


# ---------------------------------------------------------------- effects

def cond_text(game, conds):
    """Turn CTDA conditions into short readable text."""
    parts = []
    for c in conds:
        fn, op, val = c["func"], c["op"], c["value"]
        name = FUNCS.get(fn, "Function%d" % fn)
        yes = (op, val) in (("==", 1), ("!=", 0), (">", 0), (">=", 1))
        no = (op, val) in (("==", 0), ("!=", 1), ("<", 1), ("<=", 0))
        if fn in FORM_FUNCS and not c["p1g"]:
            continue  # the condition names a deleted form: it can never hold
        form = ("the player" if c["p1g"] in PLAYER_IDS else game.label(c["p1g"])) if fn in FORM_FUNCS else ""
        if fn == 586:
            text = "in Hardcore mode" if yes else "outside Hardcore mode" if no else "Hardcore %s %s" % (op, num(val))
        elif fn == 449:
            text = "with the %s perk" % form if yes else "without the %s perk" % form if no else \
                "%s perk rank %s %s" % (form, op, num(val))
        elif fn == 182:
            text = "while wearing %s" % form if yes else "unless wearing %s" % form if no else \
                "GetEquipped %s %s %s" % (form, op, num(val))
        elif fn == 70 and op in ("==", "!="):
            sex = "male" if c["p1"] == 0 else "female"
            text = ("if %s" if (op == "==") == (val == 1) else "unless %s") % sex
        elif fn == 47:
            text = "with %s in inventory" % form if yes else "without %s in inventory" % form if no else \
                "if count of %s %s %s" % (form, op, num(val))
        elif fn in AV_FUNCS:
            text = "if %s %s %s" % (AV.get(c["p1"], c["p1"]), op, num(val))
        elif fn == 74:
            text = "if %s %s %s" % (form, op, num(val))
        elif fn == 71 and (yes or no):
            text = ("if in %s" if yes else "unless in %s") % form
        elif fn in (72, 136):
            text = "if %s %s" % ("it is" if yes else "it is not" if no else op, form)
        elif fn == 438 and op in ("==", "!=") and c["p1"] < len(CREATURE_TYPES):
            kind = CREATURE_TYPES[c["p1"]]
            text = ("against a %s" if yes else "except against a %s" if no else "GetIsCreatureType %s") % kind
        elif fn == 214:
            text = "while under %s" % form if yes else "unless under %s" % form if no else \
                "HasMagicEffect %s %s %s" % (form, op, num(val))
        elif fn in (286, 300) and (yes or no):
            text = ("while sneaking" if yes else "unless sneaking") if fn == 286 else \
                ("indoors" if yes else "outdoors")
        elif fn == 18:
            text = "if the hour %s %s" % (op, num(val))
        elif fn == 372:
            text = "if in list %s" % form if yes else "unless in list %s" % form if no else \
                "IsInList %s %s %s" % (form, op, num(val))
        else:
            arg = form
            text = "%s%s %s %s" % (name, (" " + arg) if arg else "", op, num(val))
        if c["glob"]:
            text = "%s (vs %s)" % (text, game.label(c["glob"]))
        parts.append((text, bool(c["flags"] & 1)))
    out = ""
    for i, (text, is_or) in enumerate(parts):
        out += text
        if i < len(parts) - 1:
            out += " or " if is_or else " and "
    return out


def readable_effects(game, effs, kind):
    """Effects as {av, mag, dur, kind[, cond]} with readable actor values and signed magnitudes."""
    out = []
    for e in effs:
        mg = game.mgef.get(e["mgef"])
        if mg is None:
            continue
        arch = mg["arch"]
        avi = -1
        if arch in (0, 34):
            avi = mg["av"] if arch == 0 and mg["av"] >= 0 else e["av"]
            av = AV.get(avi)
            if av is None:
                continue
        else:
            av = game.full.get(e["mgef"]) or ARCHETYPES.get(arch) or game.label(e["mgef"])
        mag = e["mag"]
        if arch in (0, 34) and avi in METERS:
            mag = mag if mg["flags"] & 0x4 else -mag
        elif mg["flags"] & 0x4:  # Detrimental: the magnitude is subtracted
            mag = -mag
        x = dict(av=ascii_text(av), mag=mag, dur=e["dur"] if kind != "worn" else 0, kind=kind)
        if e["conds"]:
            x["cond"] = cond_text(game, e["conds"])
        out.append(x)
    return out


# ---------------------------------------------------------------- reachability

class Where:
    """Every route to every item: placements, carriers, containers, vendors, leveled lists, quests."""

    def __init__(self, game):
        self.g = game
        g = game
        self.test_cell = {c for c in g.cell if is_test(g.edid.get(c, ""))}
        self.test_world = {w for w, t in g.rtype.items() if t == "WRLD" and is_test(g.edid.get(w, ""))}
        live = {}
        for rid, (base, cell, world, x, y, dis) in g.refs.items():
            w = world or (g.cell.get(cell, (0, False))[0])
            if cell in self.test_cell or w in self.test_world:
                continue
            live[rid] = (base, cell, w, x, y, dis)
        self.live = live
        self.placed = defaultdict(list)   # base id -> [ref ids]
        for rid, r in live.items():
            self.placed[r[0]].append(rid)
        self._interior_loc = {}
        self._door_index()
        self._actors()
        self._leveled()
        self._vendors()
        self._quests()

    # -- locations
    def _door_index(self):
        g = self.g
        self.cell_doors = defaultdict(list)  # interior cell -> [destination door ref]
        for rid, dest in g.doors.items():
            r = g.refs.get(rid)
            if r and r[1] in g.cell and g.cell[r[1]][1]:
                self.cell_doors[r[1]].append(dest)

    def nearest_marker(self, world, x, y):
        best, bd = "", None
        for mx, my, name in self.g.markers.get(world, ()):
            d = (mx - x) ** 2 + (my - y) ** 2
            if bd is None or d < bd:
                best, bd = name, d
        return best

    def interior_marker(self, cell):
        """Nearest map marker to the exterior door that leads, through up to four interiors, into cell."""
        if cell in self._interior_loc:
            return self._interior_loc[cell]
        g, seen, frontier, found = self.g, {cell}, [cell], ""
        for _ in range(5):
            nxt = []
            for c in frontier:
                for dest in self.cell_doors.get(c, ()):
                    r = g.refs.get(dest)
                    if not r:
                        continue
                    dcell = r[1]
                    info = g.cell.get(dcell)
                    if info is None or not info[1]:  # exterior or a world's persistent cell
                        world = r[2] or (info[0] if info else 0)
                        found = self.nearest_marker(world, r[3], r[4]) or g.full.get(world, "")
                        break
                    if dcell not in seen:
                        seen.add(dcell)
                        nxt.append(dcell)
                if found:
                    break
            if found or not nxt:
                break
            frontier = nxt
        self._interior_loc[cell] = found
        return found

    def place_name(self, rid):
        g = self.g
        _base, cell, world, x, y, _dis = self.live[rid]
        info = g.cell.get(cell)
        if info and info[1]:
            name = g.full.get(cell) or g.label(cell)
            near = self.interior_marker(cell)
            if near and near.lower() not in name.lower() and name.lower() not in near.lower():
                return "%s (%s)" % (name, near)
            return name
        near = self.nearest_marker(world, x, y)
        if near:
            return "near " + near
        return g.full.get(world, "") or g.label(world)

    # -- actors
    def inv_sources(self, a, seen=None):
        """Actors whose own inventory a placed actor (or leveled actor list) ends up with.

        An actor with the Use Inventory template flag takes its template's
        inventory; a leveled actor list can produce any of its members."""
        g, seen = self.g, seen if seen is not None else set()
        if a in seen:
            return set()
        seen.add(a)
        if g.rtype.get(a) in ("LVLN", "LVLC"):
            out = set()
            for m in g.lvl.get(a, []):
                out |= self.inv_sources(m, seen)
            return out
        info = g.actor.get(a)
        if info is None:
            return set()
        if info["use_inv"] and info["tplt"]:
            return self.inv_sources(info["tplt"], seen)
        return {a}

    def actor_name(self, a):
        """Display name of a placed actor: its own name, else the name its template gives it."""
        g, seen = self.g, set()
        while a and a not in seen:
            seen.add(a)
            if g.full.get(a):
                return g.full[a]
            a = g.actor.get(a, {}).get("tplt", 0)
            if g.rtype.get(a) in ("LVLN", "LVLC"):
                return ""
        return ""

    def _actors(self):
        g = self.g
        roots = {}  # actor or leveled actor list -> placed in the world by name
        for r in self.live.values():
            if g.rtype.get(r[0]) in ("NPC_", "CREA", "LVLN", "LVLC") and not is_test(g.edid.get(r[0], "")):
                roots[r[0]] = True
        # Actors that scripts place or reference also count.
        for sid, (t, refs, text, _q) in g.scripts.items():
            if not is_test(g.edid.get(sid, "")):
                for r in refs:
                    if g.rtype.get(r) in ("NPC_", "CREA", "LVLN", "LVLC") and not is_test(g.edid.get(r, "")):
                        roots.setdefault(r, False)
        self.reach_actor = set(roots)
        self.carriers = defaultdict(dict)    # item or list id -> {carrier key: (name, placed)}
        for a, placed in roots.items():
            own = self.actor_name(a) if g.rtype.get(a) in ("NPC_", "CREA") else ""
            for src in self.inv_sources(a):
                self.reach_actor.add(src)
                name = own or self.actor_name(src)
                key = a if own else src
                held = list(g.actor[src]["inv"]) + [g.actor[src]["death"], g.actor.get(a, {}).get("death", 0)]
                for it in held:
                    if it:
                        prev = self.carriers[it].get(key)
                        self.carriers[it][key] = (name, placed or bool(prev and prev[1]))

    # -- leveled lists and containers
    def _leveled(self):
        g = self.g
        self.cont_refs = defaultdict(list)  # CONT id -> [placed refs]
        for base, rids in self.placed.items():
            if g.rtype.get(base) == "CONT" and not is_test(g.edid.get(base, "")):
                self.cont_refs[base] = rids
        roots = set()
        for c in self.cont_refs:
            roots.update(g.cont.get(c, []))
        roots.update(self.carriers)
        for sid, (t, refs, _text, _q) in g.scripts.items():
            if not is_test(g.edid.get(sid, "")):
                roots.update(refs)
        roots.update(g.recipe_out)
        self.reach_lvl = set()
        todo = [r for r in roots if g.rtype.get(r) == "LVLI"]
        while todo:
            lv = todo.pop()
            if lv in self.reach_lvl or is_test(g.edid.get(lv, "")):
                continue
            self.reach_lvl.add(lv)
            todo += [e for e in g.lvl.get(lv, []) if g.rtype.get(e) == "LVLI"]
        self.in_leveled = defaultdict(set)  # item -> reachable leveled lists that hold it
        for lv in self.reach_lvl:
            for e in g.lvl.get(lv, []):
                self.in_leveled[e].add(lv)
        # Who holds each leveled list: actors, containers, other lists, scripts.
        self.list_parents = defaultdict(list)
        for a, info in g.actor.items():
            for e in info["inv"] + [info["death"]]:
                self.list_parents[e].append(a)
        for c, inv in g.cont.items():
            for e in inv:
                self.list_parents[e].append(c)
        for lv, inv in g.lvl.items():
            for e in inv:
                self.list_parents[e].append(lv)
        self._uses = {}

    def list_uses(self, lv, seen=None):
        """How many actors and containers can produce a leveled list, through nested lists (capped)."""
        if lv in self._uses:
            return self._uses[lv]
        seen = seen if seen is not None else set()
        if lv in seen:
            return 0
        seen.add(lv)
        n = 0
        for h in set(self.list_parents.get(lv, ())):
            n += self.list_uses(h, seen) if self.g.rtype.get(h) == "LVLI" else 1
            if n >= 50:
                break
        n = max(1, min(n, 50))
        self._uses[lv] = n
        return n

    def spread(self, it):
        """How widely leveled lists hand an item out: the summed uses of the lists that hold it."""
        return sum(self.list_uses(lv) for lv in self.in_leveled.get(it, ()))

    def expand(self, ids, seen=None):
        """Items reachable from a list of ids through leveled item lists."""
        g, out, seen = self.g, set(), seen if seen is not None else set()
        for i in ids:
            if g.rtype.get(i) == "LVLI":
                if i not in seen:
                    seen.add(i)
                    out |= self.expand(g.lvl.get(i, []), seen)
            else:
                out.add(i)
        return out

    def _vendors(self):
        """Merchants: placed actors whose reference names a merchant container (XMRC)."""
        g = self.g
        self.vendor_conts = set()
        self.vendors = defaultdict(set)   # item -> {vendor names}
        for rid, cont_ref in g.merchant.items():
            r, c = self.live.get(rid), g.refs.get(cont_ref)
            if not r or not c or g.rtype.get(c[0]) != "CONT":
                continue
            self.vendor_conts.add(cont_ref)
            name = self.actor_name(r[0])
            if not name:
                continue
            for it in self.expand(g.cont.get(c[0], [])):
                self.vendors[it].add(name)
        self.cont_count = Counter()
        for c, rids in self.cont_refs.items():
            n = sum(1 for r in rids if r not in self.vendor_conts)
            for it in set(g.cont.get(c, ())):
                self.cont_count[it] += n

    def _quests(self):
        g = self.g
        self.quests = defaultdict(set)    # item -> {quest names}
        self.scripted = set()             # items some script adds
        for sid, (t, refs, text, quest) in g.scripts.items():
            if is_test(g.edid.get(sid, "")):
                continue
            low = text.lower()
            if "additem" not in low:
                continue
            if t == "SCPT":
                quest = g.quest_script.get(sid, 0)
            for it in set(refs):
                e = g.edid.get(it, "")
                if not e or not re.search(r"additem(?:healthpercent)?\s+%s\b" % re.escape(e.lower()), low):
                    continue
                self.scripted.add(it)
                if quest and g.full.get(quest) and not is_test(g.edid.get(quest, "")):
                    self.quests[it].add(g.full[quest])
            # A leveled list added by a script makes its items scripted too.

    def for_item(self, it):
        g = self.g
        places = Counter(self.place_name(r) for r in self.placed.get(it, ()))
        carriers = self.carriers.get(it, {})
        named = Counter()
        for name, placed in carriers.values():
            if name:
                # Actors placed in the world come before ones that only leveled lists or scripts produce.
                named[name] += 1000 if placed else 1
        conts = self.cont_count.get(it, 0)
        return dict(
            places=[p for p, _n in places.most_common(MAX_LIST)],
            carriers=[n for n, _s in sorted(named.items(), key=lambda kv: (-kv[1], kv[0]))][:MAX_LIST],
            containers=conts,
            vendors=sorted(self.vendors.get(it, ()))[:MAX_LIST],
            leveled=bool(self.in_leveled.get(it)),
            quest=sorted(self.quests.get(it, ()))[0] if self.quests.get(it) else "",
        ), dict(n_places=sum(places.values()), n_carriers=len(carriers))


# ---------------------------------------------------------------- items

def aid_sub(game, etyp, flags, sound, effects):
    """Aid category from the equip type, the ENIT flags and the sound the item makes when used."""
    sound = game.edid.get(sound, "").lower()
    skills = {AV[i] for i in range(32, 46)}
    if "usingcomic" in sound and any(e["av"] in skills for e in effects):
        return "Magazine"
    if etyp == 13 and "drinking" in sound:
        return "Alcohol"
    if etyp == 11 or flags & 0x4 or "radaway" in sound or "radx" in sound:
        return "Medicine"
    if etyp == 12 or flags & 0x2:
        return "Drink" if "drinking" in sound else "Food"
    return "Chem"


def build_item(game, gid):
    t, rflags, subs, plugin = game.items[gid]
    s = {}
    for st, sd in subs:
        s.setdefault(st, sd)
    edid, name = game.edid.get(gid, ""), game.full.get(gid, "")
    data = s.get("DATA", b"")
    it = dict(id="%08X" % gid, edid=edid, name=name, type=ITEM_TYPES[t], sub="",
              dlc=DLC.get(game.present[gid >> 24], ""), value=0, weight=0, icon="", unique=False)
    extra = dict(icon_path=zstr(s.get("ICON", b"")), model=zstr(s.get("MODL", b"")).lower(),
                 quest_flag=bool(rflags & 0x400), playable=True)
    effects = []
    ench = s.get("EITM")
    if t == "WEAP":
        dn = s.get("DNAM", b"")
        value, health, weight, damage, clip = struct.unpack_from("<iifhB", data) if len(data) >= 15 else (0, 0, 0, 0, 0)
        crit, cmult = (struct.unpack_from("<h2xf", s["CRDT"]) if len(s.get("CRDT", b"")) >= 8 else (0, 0))
        skill = AV.get(struct.unpack_from("<i", dn, 104)[0], "") if len(dn) >= 108 else ""
        flags1 = dn[12] if len(dn) > 12 else 0
        if flags1 & 0x80 or flags1 & 0x20:  # non-playable or embedded (creature) weapon
            extra["playable"] = False
        proj = dn[42] if len(dn) > 42 else 1
        auto = bool(flags1 & 0x02)
        rate = (f32(dn, 64) if auto else f32(dn, 88)) if len(dn) >= 92 else 0
        ap = f32(dn, 68) if len(dn) >= 72 else 0
        str_req = u32(dn, 168) if len(dn) >= 172 else 0
        skill_req = u32(dn, 200) if len(dn) >= 204 else 0
        ammo_id = game.g_ammo(s.get("NAM0"), plugin)
        it.update(value=value, weight=num(weight), sub=skill if skill != "Big Guns" else "Guns")
        it["weapon"] = dict(damage=damage, dps=num(damage * max(1, proj) * rate, 1), rate=num(rate),
                            crit=crit, critMult=num(cmult), ammo=game.full.get(ammo_id, "") if ammo_id else "",
                            clip=clip, strReq=str_req, skillReq=skill_req, ap=num(ap, 1), health=health)
        if ench:
            e = game.ench.get(plugin.gid(u32(ench)))
            if e:
                # Weapon enchantments (type 2) hit the target; apparel ones (type 3) apply to the wielder.
                effects = readable_effects(game, e[0], "worn" if e[1] == 3 else "hit")
    elif t == "ARMO":
        bm = s.get("BMDT", b"\0" * 8)
        biped, gflags = u32(bm, 0), bm[4] if len(bm) > 4 else 0
        value, health, weight = struct.unpack_from("<iif", data) if len(data) >= 12 else (0, 0, 0)
        dn = s.get("DNAM", b"")
        dr = struct.unpack_from("<h", dn, 0)[0] if len(dn) >= 2 else 0
        dt = f32(dn, 4) if len(dn) >= 8 else 0
        if gflags & 0x40:
            extra["playable"] = False
        if gflags & 0x80:
            sub = "Heavy"
        elif gflags & 0x08:
            sub = "Medium"
        elif dt > 0 or dr > 0:
            sub = "Light"
        else:
            sub = "Clothing"
        it.update(value=value, weight=num(weight), sub=sub)
        it["apparel"] = dict(dt=num(dt), dr=dr, slots=[BIPED[i] for i in range(len(BIPED)) if biped & (1 << i)],
                             power=bool(gflags & 0x20), health=health)
        if ench:
            e = game.ench.get(plugin.gid(u32(ench)))
            if e:
                effects = readable_effects(game, e[0], "worn")
    elif t == "ALCH":
        en = s.get("ENIT", b"")
        value = struct.unpack_from("<i", en)[0] if len(en) >= 4 else 0
        aflags = en[4] if len(en) > 4 else 0
        etyp = struct.unpack_from("<i", s["ETYP"])[0] if len(s.get("ETYP", b"")) >= 4 else -1
        effects = readable_effects(game, Game._effects(plugin, subs), "consumed")
        it.update(value=value, weight=num(f32(data) if len(data) >= 4 else 0))
        it["sub"] = aid_sub(game, etyp, aflags, plugin.gid(u32(en, 16)) if len(en) >= 20 else 0, effects)
    elif t == "AMMO":
        value = struct.unpack_from("<i", data, 8)[0] if len(data) >= 12 else 0
        if len(data) > 4 and data[4] & 0x2:
            extra["playable"] = False
        d2 = s.get("DAT2", b"")
        it.update(value=value, weight=num(f32(d2, 8) if len(d2) >= 12 else 0))
    elif t == "BOOK":
        if len(data) >= 10:
            it.update(value=struct.unpack_from("<i", data, 2)[0], weight=num(f32(data, 6)))
        if data and data[0] & 0x2:  # can't be taken
            extra["playable"] = False
    else:  # MISC, KEYM
        if len(data) >= 8:
            value, weight = struct.unpack_from("<if", data)
            it.update(value=value, weight=num(weight))
    it["effects"] = effects
    return it, extra


def g_ammo(self, nam0, plugin):
    """Ammo record behind a weapon's NAM0, which may be a form list of ammo types."""
    if not nam0:
        return 0
    a = plugin.gid(u32(nam0))
    if self.rtype.get(a) == "FLST":
        for x in self.flst.get(a, []):
            if self.rtype.get(x) == "AMMO" and self.full.get(x):
                return x
        return 0
    return a


Game.g_ammo = g_ammo


# ---------------------------------------------------------------- main

def main():
    t0 = time.time()
    sys.stdout.reconfigure(encoding="utf-8")
    data_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(DEFAULT_DATA)
    if not (data_dir / "FalloutNV.esm").exists() and (data_dir / "Data" / "FalloutNV.esm").exists():
        data_dir = data_dir / "Data"
    if not (data_dir / "FalloutNV.esm").exists():
        sys.exit("FalloutNV.esm not found in %s" % data_dir)

    game = Game(data_dir)
    t_load = time.time() - t0
    where = Where(game)

    # Candidates: named, playable, not dev/test.
    cands = []
    for gid in game.items:
        it, extra = build_item(game, gid)
        if not it["name"] or not extra["playable"] or is_test(it["edid"]) or junk_name(it["name"]):
            continue
        w, counts = where.for_item(gid)
        routes = (counts["n_places"] or counts["n_carriers"] or w["containers"] or w["vendors"] or w["leveled"]
                  or gid in where.scripted or gid in game.recipe_out)
        cands.append((gid, it, extra, w, counts, bool(routes)))

    name_count = Counter(c[1]["name"].lower() for c in cands)
    kept = [c for c in cands if c[5] or name_count[c[1]["name"].lower()] == 1]
    kept_names = Counter(c[1]["name"].lower() for c in kept)
    model_names = defaultdict(set)
    for c in kept:
        if c[2]["model"]:
            model_names[(c[1]["type"], c[2]["model"])].add(c[1]["name"].lower())

    archives = [Bsa(data_dir / n) for n in ARCHIVES if (data_dir / n).exists()]
    ICONS.mkdir(exist_ok=True)
    cache, written = {}, 0
    items = []
    for gid, it, extra, w, counts, routed in kept:
        if not routed:
            w = dict(places=[], carriers=[], containers=0, vendors=[], leveled=False, quest="")
        sources = counts["n_places"] + counts["n_carriers"] + w["containers"] + where.spread(gid)
        variant = len(model_names.get((it["type"], extra["model"]), ())) > 1
        it["unique"] = extra["quest_flag"] or (
            it["type"] in ("weapon", "apparel", "aid", "misc") and gid not in game.recipe_out
            and not w["vendors"] and sources <= 4 and (kept_names[it["name"].lower()] == 1 or variant))
        tex = extra["icon_path"].lower().replace("/", "\\")
        if tex and not tex.startswith("textures\\"):
            tex = "textures\\" + tex
        src = next((a for a in reversed(archives) if tex in a.files), None) if tex else None
        if src is not None:
            if tex not in cache:
                cache[tex] = decode_dds(src.read(tex))
            if cache[tex]:
                write_png(ICONS / (it["edid"] + ".png"), *cache[tex])
                it["icon"] = "icons/%s.png" % it["edid"]
                written += 1
        it["where"] = w
        items.append(it)
    # Drop icons left over from earlier runs for items that are no longer in the list.
    current = {i["icon"].split("/", 1)[1] for i in items if i["icon"]}
    for old in ICONS.glob("*.png"):
        if old.name not in current:
            old.unlink()

    order = list(ITEM_TYPES.values())
    items.sort(key=lambda i: (order.index(i["type"]), i["sub"], i["name"].lower(), i["id"]))

    lines = ["// Generated by build_items.py from the installed game's masters: %s." % ", ".join(game.present),
             "// Every item a player can hold, with stats, effects and where to get it. Do not edit by hand.",
             "window.ITEMS = {",
             "  generated: %s," % json.dumps(time.strftime("%Y-%m-%d")),
             "  items: ["]
    for i, it in enumerate(items):
        lines.append("    " + json.dumps(it, ensure_ascii=True, separators=(",", ":")) + ("," if i < len(items) - 1 else ""))
    lines += ["  ]", "};"]
    OUT.write_text("\n".join(lines) + "\n", encoding="ascii", newline="\n")

    # Summary
    by_type = Counter(i["type"] for i in items)
    print("Masters: %s (read in %.1fs)" % (", ".join(game.present), t_load))
    print("Item records: %d; candidates (named, playable, not test): %d; kept: %d" % (
        len(game.items), len(cands), len(items)))
    print("Items per type: " + ", ".join("%s %d" % (t, by_type[t]) for t in order))
    print("Unique: %d; kept without a route (uniquely named): %d" % (
        sum(i["unique"] for i in items), sum(1 for c in kept if not c[5])))
    print("Icons written: %d (%d distinct textures)" % (written, len(cache)))
    for kind in ("worn", "consumed", "hit"):
        n = sum(1 for i in items if any(e["av"] in SPECIAL and e["kind"] == kind for e in i["effects"]))
        print("Items with SPECIAL effects (%s): %d" % (kind, n))
    unknown = Counter()
    for i in items:
        for e in i["effects"]:
            for m in re.findall(r"Function(\d+)", e.get("cond", "")):
                unknown[int(m)] += 1
    if unknown:
        print("Condition functions without a name: %s" % dict(unknown))
    print("Wrote %s (%.0f KB) in %.1fs" % (OUT.name, OUT.stat().st_size / 1024, time.time() - t0))


if __name__ == "__main__":
    main()
