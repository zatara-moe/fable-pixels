# Fable Pixels — Complete Folder (Drop-In Replacement)

This is the **entire site folder**, updated. Copy everything here into your existing
Fable Pixels folder, replacing the files when prompted. No build step, no dependencies,
same single-folder static architecture as before.

## What changed (and what didn't)

**Untouched:** `styles.css`, `favicon.svg`, `robots.txt`, `about.html`, the game
engines' core logic, and the entire visual design system. Fonts, colors, layout,
and motion are exactly as the original team built them.

**New files (additive — nothing replaced):**
- `passport.html` — the new progress hub (see below)
- `winnie-the-pooh-word-search.html` and 11 more — the 12 SEO/GEO landing pages
- `generate-landing-pages.js` — regenerates those pages from `worlds.js`

**Edited files (small, surgical):**
- `index.html` — **rebuilt as the designed homepage**: a "Who's playing today?" rider
  rail, the daily featured puzzle (preserved from the original), a passport-stamp strip,
  and the six worlds as 3D-tilt cards. All in the existing static stack — their fonts,
  tokens, topbar, and footer. Reads all data from `worlds.js` and progress from the
  shared `fp_passport` store. The original homepage is kept as `index_original_backup.html`.
- `worlds.js` — added two fields per world: `char` and `archetype` (for stamps). Nothing removed.
- `engine.js` — appended passport storage helpers (`fpStamp`, `fpPassport`, `fpEarned`,
  `fpActiveRider`), now **per-rider aware**.
- `word-search.html` / `crossword.html` — **one line each** added to their completion
  function: `if(typeof fpStamp==="function")fpStamp(world,"<game>");` — records the
  completed world to the active rider's passport. Everything else is unchanged.
- `passport.html` — the dedicated passport page, **rider-aware** (matches the homepage).
- All pages — added a "Passport" link to the top nav.
- `sitemap.xml` — now lists all pages.

## The two features, briefly

### 1. SEO/GEO landing pages (the growth engine)
12 pages, one per `[world] × [game]`, targeting high-intent long-tail searches like
"winnie the pooh word search." Each has a real `<h1>`, ~340 words of answer-shaped
prose, and `Game` + `FAQPage` + `BreadcrumbList` schema. They link into the existing
game engine via `?world=` — no engine duplication. This fixes the site's two biggest
SEO gaps: no H1 on the money pages, and 6 worlds collapsed into 2 generic URLs.

### 2. Passport (the retention + dwell-time hub)
`passport.html` shows a stamp for every story. Finishing a word search OR crossword
earns that world's character stamp (e.g. completing Pooh earns "The Loyal Friend").
- Progress is **real** — it reads the same device-local storage the games now write
  (`fp_passport`). No accounts, no server, no tracking. Saved on the player's device only.
- Empty, partial, and complete (6/6 "Fable-keeper") states all handled.
- The page cross-links every world's landing page, which raises internal-link equity
  and dwell time — both ranking signals that compound with feature #1.

## How progress is recorded

The games already tracked *how many* puzzles were played, but not *completions*. The
one-line hook added to each game's completion function calls `fpStamp(world, game)`,
which writes to `localStorage["fp_passport"]`. The passport reads it. That's the whole
mechanism — it degrades gracefully (the `typeof` guard means if `engine.js` ever fails
to load, the games still work, they just don't stamp).

## The rider (player) system

The homepage's "Who's playing today?" rail lets a household keep separate passports on
one device — built for the road-trip use case. Riders live in `localStorage["fp_riders"]`
(`{list:[{name,av}], active}`). Stamps are namespaced per rider inside `fp_passport`
under `r0`, `r1`, etc. `fpStamp` writes to whichever rider is active, and the homepage
and passport page both read the active rider's record, so each person's collection stays
their own (verified: one rider's progress never leaks to another). Rider 0 also inherits
any legacy global stamps, so a solo player who used the site before this update keeps
their progress with no migration step. Everything is device-local — no accounts, no server.

## Adding a new world later

Same one-file workflow as before. Edit `worlds.js`, add a world object — now also
include `char` (the signature public-domain character) and `archetype` (its stamp
label). Then:

```
node generate-landing-pages.js     # rewrites the 12+ landing pages + sitemap
```

Add the new world's slug to the `SLUG` map at the top of both `generate-landing-pages.js`
and the `key2slug()` function inside `passport.html` (one line each). The world then
appears automatically in: both games, the daily rotation, the passport, and 2 new
ranking pages.

## Before launch (pre-existing to-dos, not introduced here)

- Add `og-image.png` (1200×630) — referenced by meta tags across all pages.
- Confirm the domain in canonical/OG tags is correct (currently `fablepixels.com`).
- Submit the updated `sitemap.xml` in Google Search Console after deploy.

## File inventory

```
index.html                              (edited: +Passport nav)
word-search.html                        (edited: +stamp hook, +Passport nav)
crossword.html                          (edited: +stamp hook, +Passport nav)
about.html                              (edited: +Passport nav)
passport.html                           (NEW)
worlds.js                               (edited: +char/+archetype per world)
engine.js                               (edited: +passport helpers)
styles.css                              (unchanged)
favicon.svg                             (unchanged)
robots.txt                              (unchanged)
sitemap.xml                             (edited: all 17 URLs)
generate-landing-pages.js               (NEW — build tool)
README.md                               (original project readme, unchanged)
HANDOFF.md                              (this file)

12 landing pages (NEW):
  winnie-the-pooh-word-search.html      winnie-the-pooh-crossword.html
  alice-in-wonderland-word-search.html  alice-in-wonderland-crossword.html
  wizard-of-oz-word-search.html         wizard-of-oz-crossword.html
  sherlock-holmes-word-search.html      sherlock-holmes-crossword.html
  aesops-fables-word-search.html        aesops-fables-crossword.html
  bible-stories-word-search.html        bible-stories-crossword.html
```
