# FablePixels

Interactive Bible stories kids step inside (see STORIES.md and UPGRADE-NOTES.md), plus

Free word search and crossword puzzles built around beloved public-domain
stories. Single-folder static site. No build step, no server, no dependencies
beyond Google Fonts.

## What's in this folder

```
index.html         Landing page — today's daily puzzle (playable on load) + game picker
word-search.html   Word search game — all 6 worlds, 3 difficulties, free play
crossword.html     Crossword game — all 6 worlds, interlocking generator
about.html         Mission, accessibility, the nonprofit
worlds.js          Shared world data (word pools + crossword clues). Add a world here.
engine.js          Shared helpers (RNG, particles, pixel brand, daily helpers)
styles.css         Shared design system
favicon.svg        The pixel mark
sitemap.xml        For search engines
robots.txt         Allows all crawlers, incl. AI
og-image.png       Social-share preview image (ADD THIS — see below)
```

## How to put it online

This is a static site. Any of these works, free:

- **Netlify**: drag this folder onto app.netlify.com/drop. Done.
- **Cloudflare Pages**: connect a repo or upload directly.
- **GitHub Pages**: push to a repo, enable Pages on the main branch.
- **Any web host**: upload the folder contents to the web root.

Then point the `fablepixels.com` domain at it.

## Before launch — two small things

1. **Add `og-image.png`** — a 1200x630 image for social-share previews.
   A screenshot of a puzzle with the FablePixels wordmark works well.
   The pages already reference it; it just needs to exist.

2. **Confirm the domain** in the meta tags is correct. All canonical URLs
   and Open Graph URLs use `https://fablepixels.com/`. If the real domain
   differs, find-and-replace it across the four HTML files.

## Adding a new world later

Edit `worlds.js`. Add one object with: name, tag, motif (emoji), flavor,
bankLabel, a color palette (accent/acc/accDeep/accSoft/paper/paper2/found/foundInk),
a `pool` array (word-search words), a `clues` object (WORD: "clue text" for the
crossword), and `lines` (completion messages). It appears in both games and the
daily rotation automatically. No other file needs to change.

## What's deliberately left for later

- Printable PDF export (captures the "printable" search traffic + KDP path)
- Word scramble (game #3)
- A "my puzzle book" progress page
- More worlds (Greek myth, Grimm, Peter Pan, Robin Hood, Jungle Book, A Christmas Carol)

## Credits

A Hope for Americans project, stewarded by Shepherd of the Hills Lutheran
Church, Flagstaff, Arizona. Stories are public domain. Fonts: Atkinson
Hyperlegible and Crimson Pro (Google Fonts, open licensed).
