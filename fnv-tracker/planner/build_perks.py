"""Build perks-data.js for the Fallout: New Vegas build planner from the installed game.

The script reads every PERK record (perks and traits) from the game's master
files in load order, matches each perk and trait in build-data.js by name,
and writes the in-game description and icon path of each to
window.PERKINFO. It extracts each icon from the BSA archives, decodes the
DDS texture, and writes it as a PNG to icons/<edid>.png. Game art stays
local: icons/ is gitignored.

Python 3 standard library only, and the script only reads the game folder:

    py -I build_perks.py ["...\\Fallout New Vegas\\Data"]
"""
import json
import re
import struct
import sys
import time
import zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
BUILD_DATA = HERE / "build-data.js"
OUT = HERE / "perks-data.js"
ICONS = HERE / "icons"
DEFAULT_DATA = r"D:\Games\Steam\steamapps\common\Fallout New Vegas\Data"

# Masters in the game's load order: a later file overrides an earlier one.
LOAD_ORDER = ["FalloutNV.esm", "DeadMoney.esm", "HonestHearts.esm", "OldWorldBlues.esm",
              "LonesomeRoad.esm", "GunRunnersArsenal.esm", "ClassicPack.esm",
              "MercenaryPack.esm", "TribalPack.esm", "CaravanPack.esm"]
# Archives that can hold textures, in the order the game loads them.
ARCHIVES = ["Fallout - Textures.bsa", "Fallout - Textures2.bsa", "Fallout - Misc.bsa", "Update.bsa",
            "DeadMoney - Main.bsa", "HonestHearts - Main.bsa", "OldWorldBlues - Main.bsa",
            "LonesomeRoad - Main.bsa", "GunRunnersArsenal - Main.bsa", "ClassicPack - Main.bsa",
            "MercenaryPack - Main.bsa", "TribalPack - Main.bsa", "CaravanPack - Main.bsa"]
ICON_MAX = 128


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


def read_records(path, want):
    """Yield (type, global id, subrecords) for each record of a wanted type."""
    buf = path.read_bytes()
    masters = []

    def rec_data(off, size, flags):
        raw = buf[off:off + size]
        return zlib.decompress(raw[4:]) if flags & 0x00040000 else raw

    tag, size, flags = struct.unpack_from("<4sII", buf, 0)
    if tag != b"TES4":
        raise ValueError("%s is not a plugin file" % path.name)
    for st, sd in subrecords(rec_data(24, size, flags)):
        if st == "MAST":
            masters.append(sd.rstrip(b"\0").decode("latin-1"))

    def gid(fid):
        idx = fid >> 24
        owner = masters[idx] if idx < len(masters) else path.name
        return "%s:%06X" % (owner.lower(), fid & 0xFFFFFF)

    stack = [(24 + size, len(buf))]
    while stack:
        i, end = stack.pop()
        while i < end:
            t = buf[i:i + 4]
            if t == b"GRUP":
                gsize, label = struct.unpack_from("<I4s", buf, i + 4)
                # Top-level groups name their record type; skip the ones we do not want.
                gtype = struct.unpack_from("<i", buf, i + 12)[0]
                if gtype != 0 or label.decode("latin-1") in want:
                    stack.append((i + 24, i + gsize))
                i += gsize
                continue
            rsize, rflags, fid = struct.unpack_from("<III", buf, i + 4)
            if t.decode("latin-1") in want:
                yield t.decode("latin-1"), gid(fid), subrecords(rec_data(i + 24, rsize, rflags))
            i += 24 + rsize


def zstr(b):
    return b.split(b"\0", 1)[0].decode("cp1252", "replace")


def load_perks(data_dir):
    """Return {global id: perk dict} with later masters overriding earlier ones."""
    perks = {}
    for name in LOAD_ORDER:
        path = data_dir / name
        if not path.exists():
            continue
        for _t, key, subs in read_records(path, {"PERK"}):
            p = dict(src=name, edid="", name="", desc="", icon="", trait=0, playable=0, hidden=0, ranks=1)
            seen_data = False
            for st, sd in subs:
                if st == "EDID":
                    p["edid"] = zstr(sd)
                elif st == "FULL":
                    p["name"] = zstr(sd)
                elif st == "DESC":
                    p["desc"] = zstr(sd)
                elif st == "ICON":
                    p["icon"] = zstr(sd)
                elif st == "DATA" and not seen_data:
                    # The first DATA is the perk's own: trait, level, ranks, playable, hidden.
                    seen_data = True
                    p["trait"], p["ranks"], p["playable"] = sd[0], sd[2], sd[3]
                    p["hidden"] = sd[4] if len(sd) > 4 else 0
                elif st == "PRKE":
                    break  # perk effects follow; their DATA is not the header
            perks[key] = p
    return perks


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


def _color_block(data, o, out, w, x0, y0, opaque4):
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
                    _color_block(data, o, out, bw, bx, by, False)
                else:
                    _color_block(data, o + 8, out, bw, bx, by, True)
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
    return w, h, rows, fmt


def write_png(path, w, h, rows):
    def chunk(tag, body):
        return struct.pack(">I", len(body)) + tag + body + struct.pack(">I", zlib.crc32(tag + body))
    raw = b"".join(b"\0" + bytes(c for px in row for c in px) for row in rows)
    png = (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
           + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))
    path.write_bytes(png)


# ---------------------------------------------------------------- name matching

def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def name_variants(name):
    """Names to try for a build-data entry, best first."""
    out = [name]
    if "/" in name:  # "Action Boy/Action Girl": the first is the male record
        out += [part.strip() for part in name.split("/")]
    if ":" in name:  # "Hypertrophy Accelerator: Strength Implant"
        out += [part.strip() for part in name.split(":")]
    return out


def best_record(cands, want_trait):
    """Prefer the record of the right kind, playable, with an icon and a description.

    Some perks have a copy for a companion ("Companion version of ...") or an
    Old World Blues "Mirror" copy; the player's own record wins over those.
    """
    def copy(p):
        d = p["desc"].lower()
        return "mirror" in p["edid"].lower() or "companion version" in d or "translation not needed" in d

    def score(p):
        return ((p["trait"] == 1) == want_trait, p["playable"] == 1, not copy(p), not p["hidden"], bool(p["icon"]),
                bool(p["desc"]), not p["edid"].lower().startswith(("zz", "test")))
    return max(cands, key=score)


def load_build(path):
    """Return the perk and trait names from build-data.js (window.BUILD)."""
    text = path.read_text(encoding="utf-8")
    start = text.index("{", text.index("window.BUILD"))
    body = text[start:text.rindex("}") + 1]
    # The file is a JavaScript object literal: drop // comments outside strings
    # and trailing commas so that it parses as JSON.
    body = re.sub(r'("(?:[^"\\]|\\.)*")|//[^\n]*', lambda m: m.group(1) or "", body)
    body = re.sub(r'("(?:[^"\\]|\\.)*")|,(\s*[\]}])', lambda m: m.group(1) or m.group(2), body)
    build = json.loads(body)
    return [p["name"] for p in build["perks"]], [t["name"] for t in build["traits"]]


def ascii_text(s):
    table = {"\u2018": "'", "\u2019": "'", "\u201c": '"', "\u201d": '"', "\u2013": "-", "\u2014": "-",
             "\u2026": "...", "\u00a0": " ", "\x91": "'", "\x92": "'", "\x93": '"', "\x94": '"',
             "\x96": "-", "\x97": "-", "\x85": "..."}
    s = "".join(table.get(ch, ch) for ch in s)
    s = s.encode("ascii", "ignore").decode("ascii")
    return re.sub(r"\s+", " ", s).strip()


# ---------------------------------------------------------------- main

def main():
    t0 = time.time()
    data_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(DEFAULT_DATA)
    if not (data_dir / "FalloutNV.esm").exists() and (data_dir / "Data" / "FalloutNV.esm").exists():
        data_dir = data_dir / "Data"
    if not (data_dir / "FalloutNV.esm").exists():
        sys.exit("FalloutNV.esm not found in %s" % data_dir)

    perk_names, trait_names = load_build(BUILD_DATA)
    records = load_perks(data_dir)
    by_name = {}
    for p in records.values():
        if p["name"]:
            by_name.setdefault(norm(p["name"]), []).append(p)
    by_edid = {p["edid"].lower(): p for p in records.values()}

    info, unmatched = {}, []
    for names, want_trait in ((perk_names, False), (trait_names, True)):
        for name in names:
            rec = None
            for v in name_variants(name):
                cands = by_name.get(norm(v))
                if cands:
                    rec = best_record(cands, want_trait)
                    break
            if rec is None:
                rec = by_edid.get(norm(name))
            if rec is None:
                unmatched.append(name)
                continue
            info[name] = rec

    archives = []
    for n in ARCHIVES:
        if (data_dir / n).exists():
            archives.append(Bsa(data_dir / n))
    ICONS.mkdir(exist_ok=True)
    written, no_icon, formats, cache = 0, [], {}, {}
    entries = {}
    for name, rec in info.items():
        icon_rel = ""
        tex = rec["icon"].lower().replace("/", "\\")
        if tex and not tex.startswith("textures\\"):
            tex = "textures\\" + tex
        src = next((a for a in reversed(archives) if tex in a.files), None) if tex else None
        if src is not None:
            out = ICONS / (rec["edid"] + ".png")
            if tex not in cache:
                cache[tex] = decode_dds(src.read(tex))
            dec = cache[tex]
            if dec:
                w, h, rows, fmt = dec
                formats[fmt] = formats.get(fmt, 0) + 1
                write_png(out, w, h, rows)
                written += 1
                icon_rel = "icons/%s.png" % rec["edid"]
        if not icon_rel:
            no_icon.append("%s (%s)" % (name, rec["icon"] or "no ICON"))
        entries[name] = dict(edid=rec["edid"], desc=ascii_text(rec["desc"]), icon=icon_rel, ranks=rec["ranks"])

    lines = ["// Generated by build_perks.py from the installed game: perk names, descriptions and icon paths.",
             "window.PERKINFO = {"]
    items = list(entries.items())
    for i, (name, e) in enumerate(items):
        lines.append("  %s: { edid: %s, desc: %s, icon: %s, ranks: %d }%s" % (
            json.dumps(ascii_text(name)), json.dumps(e["edid"]), json.dumps(e["desc"]),
            json.dumps(e["icon"]), e["ranks"], "," if i < len(items) - 1 else ""))
    lines.append("};")
    OUT.write_text("\n".join(lines) + "\n", encoding="ascii", newline="\n")

    traits_matched = sum(1 for n in trait_names if n in info)
    print("PERK records read: %d" % len(records))
    print("Perks matched: %d / %d" % (sum(1 for n in perk_names if n in info), len(perk_names)))
    print("Traits matched: %d / %d" % (traits_matched, len(trait_names)))
    print("Icons written: %d (%d distinct textures; formats %s)" % (
        written, len(cache), ", ".join("%s x%d" % kv for kv in sorted(formats.items()))))
    for n in unmatched:
        print("  unmatched: %s" % n)
    for n in no_icon:
        print("  no icon: %s" % n)
    print("Wrote %s in %.1fs" % (OUT.name, time.time() - t0))


if __name__ == "__main__":
    main()
