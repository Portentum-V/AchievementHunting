# Sub-agent brief template

Fill in the `<...>` fields. Send the brief to one `general-purpose` sub-agent
per game, in the background. Write the game-specific "Research" paragraph
yourself. Name the hard or unclear achievements from the pull summary there,
so the agent knows where to spend effort.

---

Write an achievement guide file for <GAME> (Steam app <APPID>) for the
user's offline achievement tracker.

## Context
Repo: `<REPO>` (git, public on GitHub). Each game has a
`<game>-tracker/guide.js` that sets `window.GUIDE`. A Python tracker serves a
page that merges the guide with the user's live Steam unlocks. It matches them
by lower-case Steam API name.
- Read `steam-achievements/README.md` (section "guide.js fields") for the format.
- Read `<MODEL>-tracker/guide.js` as the style model. For a roguelite or a
  long list, use `megabonk` or `ror2`. For a story game with endings and
  missables, use `bg3` or `dawnwalker`. For collection checklists, use `valheim`.
- The full list (API names, descriptions, hidden flags, global %, the user's
  unlocks) is at `<LIST.json>`: <N> achievements, <DONE> unlocked. Read it with
  `py -I` and `sys.stdout.reconfigure(encoding="utf-8")`; the Windows console
  is cp1252 and crashes on non-ASCII names.
- Completed achievements need only `cat`, plus a flag where one applies. Spend
  the effort on the <REMAINING> remaining ones.
- <FOR AN UNSTARTED GAME, replace the line above. Write: "Every one of the
  <N> needs a tip. On the main-story card, add a whole-game plan as a
  checklist. Say what to do when, and what to finish before the final
  mission.">

## Research
<GAME-SPECIFIC: name the remaining achievements that need real detail.
- Missables: name any you suspect, and ask for single-run conditions and
  mutually exclusive endings. Ask about any offer to skip the story, such as
  a jump to DLC. A skip can delete content from the save.
- DLC and collections: ask for collection lists that can become `steps`
  checklists. Do not guess which achievement belongs to which DLC. Ask the
  agent to map them. Exophase groups each Steam list by DLC.
- Version: do not assert it. Ask the agent to find the current build and any
  announced major update.>

Use the game's wiki, Steam community guides (steamcommunity.com/sharedfiles)
and discussions, and patch notes, through WebSearch and WebFetch. For a
small studio, search the discussions for the developer's own answers. They
settle rules that guides only guess at. When
WebFetch returns 429, 403 or a JavaScript-only page, use `curl` with a browser
user agent. Save each download in a new, empty folder in the scratchpad
(`<SCRATCHPAD>`). Where sources disagree or are thin, say so in the tip.
Never invent a detail. For a mature-rated game, Steam pages may return only
an age gate. Do not send age cookies to get past it, because the permission
system blocks that. Try each guide's own `filedetails` URL, and if the gate
stays, use other sources. Every Steam guide page holds a hidden "removed"
banner template. That text alone proves nothing about the guide. A
Steam 429 returns an empty shell page. Back a single guide's claims with a
second source, or hedge the tip.

Collect the practical catches, not only the rules. A player who follows a
tip must not fail on something the tip left out. For each remaining
achievement, look for these:
- codes, combinations and exact inputs, such as an artifact code or a
  password, written out in full;
- traps that end a run or waste an attempt: an item thief, a choice that
  locks a route;
- items, builds or settings that make the attempt much easier;
- timing windows, stated the right way round: what happens first, and how
  long you have.
In an earlier test, the most useful tips were codes and run-ending traps.

## Write
Create `<REPO>\<slug>-tracker\guide.js`:
- `appid: "<APPID>"`, `title`, a `titleAccent` that is a substring of the
  title, `subtitle: "Achievement tracker, synced from Steam"`, a `credit` line
  naming the sources, and `defaultStatus: "todo"`. Add a header comment with
  the source URLs.
- Pick `colors` (light and dark `accent` and `accent2`) that suit the game and
  differ from the existing guides. Grep `#[0-9a-f]{6}` across
  `*-tracker/guide.js` to see the colors already in use.
- `categories` grouped by how you unlock them. `flags` mark planning concerns
  such as single-run conditions, endings, difficulty, DLC or co-op.
  A card holds one flag. When one flag makes the most useful third stat card,
  add a `highlight` for it. The card counts the flagged achievements still
  locked, so end its label with "left", such as "Challenges left".
  When the card counts missables, give that flag to every entry with a
  `missable` deadline, and to no other entry. The validator checks this.
- Audit every achievement for missability. An achievement is missable when
  the wrong order, choice or skipped prerequisite loses it on that save.
  Getting it back then takes a reload, a replay or a new game. Free roam,
  chapter select or a later chance means it is not missable.
  - On each missable, set `missable` to its deadline: what to do, before which
    point. Example: "Recruit Scratch before you leave Act 1." The page shows it
    as a red callout.
  - When a tip mentions a lockout that does not cost this achievement, set
    `missable: false`.
  - Set a top-level `missables` string: one line naming every missable risk,
    or saying that nothing is missable. The page shows it in a banner.
  - Search for the game's missables list ("<GAME> missable achievements") and
    check each entry against it.
- Every Steam API name appears exactly once as a lower-cased key, with no
  extra keys. Use `steps` for "do all of X" achievements and for routes.
  Mark entries with long checklists `wide: true`.
- When several achievements stack in one run, write a plan. For a short
  one, use a tip or a checklist on the most relevant card. For a route
  through the whole game, use the top-level `plans` field. The tracker
  shows it on a separate playthrough page, as a timeline.
  `fnv-tracker/guide.js` is the model.
  - Give each step an `ach` list: the achievements it earns.
  - When the route needs a save to reload, such as one save before
    exclusive endings, add a `save` stage. List the prerequisites in
    `before`. List the actions to avoid in `avoid`, each with the
    achievements it `locks`. Put the endings after it in `branches`.
  - When separate runs are safer, such as a mode-locked run, add a second
    plan. Group its stages with `run`.
  - Check each plan step against the item locations. No step may need an
    item from an area a later step opens.
  - Check each step against every condition of the achievements it names.
    A step that pairs two of them must meet both, such as a mode setting.
  - Find each step that starts a new rule. Example: after a faction mark,
    any lost reputation fails its quest line. Move that step as late as
    the plan allows, and name the rule in the plan.

## Validate
Run `node <SKILL>\scripts\validate_guide.js <guide.js> <LIST.json>`. Fix the
guide until the script prints PASS. Resolve every missable warning. Report
its output.

## Rules
- Create only that one file in the repo. Scratch files go in the scratchpad.
  Do not run git. Do not start the tracker server. Do not use Playwright,
  because it writes logs into the repo.
- Prose: active voice, short sentences, lead with the action. ASCII only:
  straight quotes and hyphens, no em dashes or curly quotes. No filler.
  State facts plainly, and mark uncertain ones as uncertain.
- Before you report, reread every unhedged claim. Hedge or cut any claim that
  no source you read states.
- Before you write "no source says", read each cited page to the end. A
  trophy roadmap often puts its DLC section far down the page.
- When a major update reworked the game, check names, costs and missables
  against a source from after that update. Older lists may name items that
  no longer exist, and a patch may have removed a lockout.
- Never put the user's SteamID, username or unlock data in the file. The
  brief may give account facts, such as another launcher's unlock count or
  a save's year. Use them to plan, but keep them out of the file.

Report back with these items:
- the file path, the categories with counts, and the flags;
- every missable with its deadline, and the source that calls it missable;
- any playthrough or stacking plan, in brief;
- the sources (URLs) and the validation output;
- the achievements without reliable information.
