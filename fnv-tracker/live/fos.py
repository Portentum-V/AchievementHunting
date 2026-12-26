"""Read a Fallout: New Vegas save (.fos): header, misc stats, the player's actor values,
SPECIAL, perks, and which placed references changed.

Layout, worked out from the user's own saves (FO3SAVEGAME format, form version 27):
- Header: magic "FO3SAVEGAME", u32 header size, then '|'-separated fields: language (64 bytes),
  screenshot width and height, save number, name, karma title, level, location, play time.
- The screenshot (width x height x 3 bytes), then the plugin list and the file location table:
  form ID array offset, unknown table, global data table 1, change forms, global data table 2,
  their counts.
- A change form: 3-byte reference ID, u32 change flags, type byte (top 2 bits size the length
  field), version byte, length, data. A reference ID whose top 2 bits are 0 is a 1-based index
  into the form ID array; 1 is a FalloutNV.esm form ID; 2 is a created form.
- Global data table 1, entry 0: misc stats ("Skill Books Read" is stat 15).
- The player's reference (0x14) holds three '|'-separated arrays of 77 actor values each:
  temporary modifiers (magazines, chems), permanent modifiers (the Skilled trait's +5 and every
  skill book's +3 or +4, which ModActorValue adds), and damage.
- Level-up skill points sit in the same form as the player's SetAV overrides (the GECK wiki's
  ActorValue page: "Points put into skills at level up are added to the SetAV override value").
  The list is a count byte (n << 2, the low 2 bits size the field like a change form's length),
  '|', then n entries of (actor value byte, '|', float, '|'). Checked on all 46 of the user's
  saves: each level-up adds exactly 10 + Intelligence / 2 points.
- The tag skills live in the PlayerClass change form (FalloutNV.esm 0x57E6A): four u32 actor
  value indices, 0xFFFFFFFF for an empty slot. The esm leaves all four empty.
- The player's base NPC (0x7) holds the SPECIAL chosen at creation.
- A quest's change form starts with its runtime flags byte: 0x20 once the quest has started,
  0x02 once it is over, and 0x40 with 0x02 when it failed (seen on the user's saves: a started
  quest reads 0x21, a finished one 0x22 or 0x23; the other bits are the quest's own settings).
- A challenge's change form holds its count and state flags (see Save.challenge).
- A map marker's change form (change flag 0x80000000) ends with its marker flags byte and '|':
  bit 0x01 once the marker is on your map, 0x02 once you have been there and can fast travel.
  On the user's save 94 markers read 3, close to the game's "Locations Discovered" count of 97.
"""
import struct
from pathlib import Path

# Actor value indices: SPECIAL 5-11, XP 24, Karma 23, skills 32-45 (Big Guns 33 is unused).
SPECIAL_AV = {"S": 5, "P": 6, "E": 7, "C": 8, "I": 9, "A": 10, "L": 11}
SKILL_AV = {"Barter": 32, "Energy Weapons": 34, "Explosives": 35, "Lockpick": 36, "Medicine": 37,
            "Melee Weapons": 38, "Repair": 39, "Science": 40, "Guns": 41, "Sneak": 42, "Speech": 43,
            "Survival": 44, "Unarmed": 45}
MISC_STATS = ["Quests Completed", "Locations Discovered", "People Killed", "Creatures Killed",
              "Locks Picked", "Computers Hacked", "Stimpaks Taken", "Rad-X Taken", "RadAway Taken",
              "Chems Taken", "Times Addicted", "Mines Disarmed", "Speech Successes",
              "Pockets Picked", "Pants Exploded", "Books Read", "Health From Stimpaks",
              "Weapons Created", "Health From Food", "Water Consumed", "Sandman Kills",
              "Paralyzing Punches", "Robots Disabled", "Times Slept", "Corpses Eaten",
              "Mysterious Stranger Visits", "Doctor Bags Used", "Challenges Completed",
              "Miss Fortunate Occurrences", "Disintegrations", "Have Limbs Crippled",
              "Speech Failures", "Items Crafted", "Weapon Modifications", "Items Repaired",
              "Total Things Killed", "Dismembered Limbs", "Caravan Games Won",
              "Caravan Games Lost", "Barter Amount Traded", "Roulette Games Played",
              "Blackjack Games Played", "Slots Games Played"]
PLAYER_REF, PLAYER_NPC, PLAYER_CLASS = 0x14, 0x7, 0x57E6A
AV_COUNT = 77


class Save:
    def __init__(self, path):
        self.path = Path(path)
        d = self.data = self.path.read_bytes()
        if d[:11] != b"FO3SAVEGAME":
            raise ValueError("not a Fallout: New Vegas save")
        hs = struct.unpack_from("<I", d, 11)[0]
        self._header(d[15:15 + hs])
        o = 15 + hs + self.shot[0] * self.shot[1] * 3
        self.form_version = d[o]
        info = struct.unpack_from("<I", d, o + 1)[0]
        n, p = d[o + 5], o + 7
        self.plugins = []
        for _ in range(n):
            ln = struct.unpack_from("<H", d, p)[0]
            self.plugins.append(d[p + 3:p + 3 + ln].decode("latin-1"))
            p += 4 + ln
        fa, _, g1, cf, _, n1, _, ncf = struct.unpack_from("<8I", d, o + 5 + info)
        count = struct.unpack_from("<I", d, fa)[0]
        self.ids = struct.unpack_from("<%dI" % count, d, fa + 4)
        self._stats(g1)
        self.forms = {}
        p = cf
        for _ in range(ncf):
            ref = self.ref(d[p:p + 3])
            flags = struct.unpack_from("<I", d, p + 3)[0]
            typ, size = d[p + 7], d[p + 7] >> 6
            q = p + 9
            if size == 0:
                ln, q = d[q], q + 1
            elif size == 1:
                ln, q = struct.unpack_from("<H", d, q)[0], q + 2
            else:
                ln, q = struct.unpack_from("<I", d, q)[0], q + 4
            self.forms.setdefault(ref, []).append((flags, typ & 63, q, ln))
            p = q + ln

    def _header(self, h):
        # language[64] | width | height | save number | name | karma title | level | location | time
        def wstr(i):
            ln = struct.unpack_from("<H", h, i)[0]
            return h[i + 3:i + 3 + ln].decode("cp1252", "replace"), i + 4 + ln
        i = 70
        w, h_ = struct.unpack_from("<I", h, i)[0], struct.unpack_from("<I", h, i + 5)[0]
        self.shot = (w, h_)
        self.number = struct.unpack_from("<I", h, i + 10)[0]
        self.name, i = wstr(i + 15)
        self.karma_title, i = wstr(i)
        self.level = struct.unpack_from("<I", h, i)[0]
        self.location, i = wstr(i + 5)
        self.playtime, i = wstr(i)

    def _stats(self, g1):
        d = self.data
        n = struct.unpack_from("<I", d, g1 + 8)[0]
        vals = [struct.unpack_from("<I", d, g1 + 13 + 5 * i)[0] for i in range(n)]
        self.stats = {MISC_STATS[i] if i < len(MISC_STATS) else "stat%d" % i: v for i, v in enumerate(vals)}

    def ref(self, b):
        v = (b[0] << 16) | (b[1] << 8) | b[2]
        kind, v = v >> 22, v & 0x3FFFFF
        if kind == 0:
            return self.ids[v - 1] if 0 < v <= len(self.ids) else None
        return v if kind == 1 else 0xFF000000 | v

    def form(self, fid):
        f = self.forms.get(fid)
        if not f:
            return None
        flags, typ, q, ln = f[0]
        return self.data[q:q + ln]

    def actor_values(self):
        """Return (temporary, permanent, damage) modifier lists for the player, 77 each."""
        b = self.form(PLAYER_REF)
        i = 0
        while i < len(b):
            j, vals = i, []
            while j + 5 <= len(b) and b[j + 4] == 0x7C:
                vals.append(struct.unpack_from("<f", b, j)[0])
                j += 5
            if len(vals) >= 3 * AV_COUNT + 1:
                # The three arrays end one value before the run does.
                s = len(vals) - 3 * AV_COUNT - 1
                n = AV_COUNT
                return vals[s:s + n], vals[s + n:s + 2 * n], vals[s + 2 * n:s + 3 * n]
            i = j + 1 if j > i else i + 1
        raise ValueError("player actor values not found")

    def special(self):
        """SPECIAL chosen at character creation, from the player's base NPC."""
        b = self.form(PLAYER_NPC)
        name = self.name.encode("cp1252", "replace")
        i = b.find(b"|" + name + b"|") if b else -1
        if i < 0:
            return None
        # ... | S P E C I A L | sex 00 | name |
        s = b[i - 10:i - 3]
        return dict(zip("SPECIAL", s))

    def perks(self, perk_ids):
        """Return [(form id, rank)] from the player's perk list: the longest run of
        (3-byte ref, '|', rank, '|') entries whose refs are all perks."""
        b = self.form(PLAYER_REF)
        best = []
        i = 0
        while i < len(b) - 6:
            run, j = [], i
            while j + 6 <= len(b) and b[j + 3] == 0x7C and b[j + 5] == 0x7C:
                fid = self.ref(b[j:j + 3])
                if fid not in perk_ids:
                    break
                run.append((fid, b[j + 4]))
                j += 6
            if len(run) > len(best):
                best = run
            i = j if run else i + 1
        return best

    def level_points(self):
        """{actor value index: points} from level-ups: the longest valid override list."""
        b = self.form(PLAYER_REF)
        best = {}
        for i in range(len(b) - 8):
            c = b[i]
            if c & 3 or not c or b[i + 1] != 0x7C:
                continue
            n, j, out = c >> 2, i + 2, {}
            for _ in range(n):
                if j + 7 > len(b) or b[j + 1] != 0x7C or b[j + 6] != 0x7C or not 5 <= b[j] < AV_COUNT:
                    break
                out[b[j]] = struct.unpack_from("<f", b, j + 2)[0]
                j += 7
            else:
                if len(out) == n and len(out) > len(best) and all(32 <= k <= 45 for k in out):
                    best = out
        return {k: round(v, 2) for k, v in best.items()}

    def tags(self):
        """Tagged skills' actor value indices from the PlayerClass change form."""
        b = self.form(PLAYER_CLASS)
        if not b:
            return []
        vals = [struct.unpack_from("<I", b, i)[0] for i in range(0, len(b) - 4, 5) if b[i + 4] == 0x7C]
        return [v for v in vals if 32 <= v <= 45]

    def quest_status(self, fid):
        """'started', 'finished', 'failed', or None when the quest has not started."""
        b = self.form(fid)
        if not b:
            return None
        f = b[0]
        if f & 0x40:
            return "failed"
        if f & 0x02:
            return "finished"
        return "started" if f & 0x20 else None

    def challenge(self, fid):
        """(count, flags) from a challenge's change form, or None while it is untouched.

        Seen on the user's saves: u32 count, '|', u32 flags, '|'. Flag 0x01: unlocked (set on a
        challenge that starts locked), 0x02: completed, 0x04: completed at least once (a
        repeating challenge then restarts its count).
        """
        b = self.form(fid)
        if not b or len(b) < 9:
            return None
        return struct.unpack_from("<I", b, 0)[0], struct.unpack_from("<I", b, 5)[0]

    def enabled(self, fid):
        """True or False from a reference's form flags (change flag 0x01: a u32, 0x800 disabled),
        or None when the save has not stored them."""
        f = self.forms.get(fid)
        if not f or not f[0][0] & 0x01:
            return None
        b = self.form(fid)
        return not struct.unpack_from("<I", b, 0)[0] & 0x800 if len(b) >= 4 else None

    def marker_state(self, fid):
        """A map marker's flags: 0 unknown, 1 on your map, 3 visited (fast travel works)."""
        f = self.forms.get(fid)
        if not f or not f[0][0] & 0x80000000:
            return 0
        b = self.form(fid)
        return b[-2] & 3 if len(b) >= 2 and b[-1] == 0x7C else 0

    def changed(self, fids):
        """The given reference IDs that have a change form (taken, moved or used)."""
        return [f for f in fids if f in self.forms]

    def runtime_id(self, plugin, local):
        """A plugin's form ID in this save's load order, or None when the plugin is not loaded."""
        low = [p.lower() for p in self.plugins]
        if plugin.lower() not in low:
            return None
        return (low.index(plugin.lower()) << 24) | (local & 0xFFFFFF)
