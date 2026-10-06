# Fable Pixels

Interactive, read-aloud Bible stories for kids, plus word search and crossword puzzles.
It's a static web app (a PWA, so it installs to the home screen and works offline). There's no build step and no server.

## Folder layout

```
/                    every page (.html), script (.js) and stylesheet (.css) sits at the top level
├─ img/3d/           all story and interface pictures
├─ img/app/          home-screen app icons
├─ fonts/            Lexend font files (self-hosted)
├─ docs/             internal notes: voice guide, story list, app framework, SEO.md (search + sharing rules)
├─ tools/            make_share_cards.py: rebuilds img/og/ share images (see docs/SEO.md)
├─ CNAME             custom domain for GitHub Pages (fablepixels.com)
├─ .nojekyll         tells GitHub Pages to serve files as-is
├─ manifest.webmanifest, sw.js   install + offline support
├─ img/og/           1200×630 share image for each page (og:image / twitter:image)
└─ sitemap.xml, robots.txt, llms.txt, og-image.png (Home share image)
```

All links are relative, so the pages **must stay at the top level** and `img/` and `fonts/` must keep their names.

## The five tabs

| Tab | Page | Also covers |
|---|---|---|
| Home | index.html | |
| Paths | paths.html | |
| Stories | stories.html | timeline, feelings, ways |
| Play | games.html | word-search, crossword, order, find-it (I Spy), build (Build a scene), pixels (Pixel painter; pictures in pixels.js, made by tools/make_pixels.py), who-said-it |
| Me | me.html | passport |

Grown-ups area: grown-ups.html, behind a press-and-hold gate.

## Where things live

- **Story list, feelings, paths, seasonal picks, and the Luther's World hand-off map (`LW_NEXT`):** `stories.js`
- **One page per story:** e.g. `lost-sheep.html`. Each one sets `FP_STORY` and loads `story-kit.js` + `story-player.js`
- **Tabs, gate, offline, story cards:** `app.js`
- **Styles:** `stories.css` (story look), `app.css` (app shell + overrides), `styles.css` (puzzles)
- **Puzzle worlds:** `worlds.js` + `engine.js`

## Publishing an update (GitHub Pages)

1. In `sw.js`, change `VERSION` to something new. If you skip this, installed copies keep showing old files.
2. Upload everything to the root of the repo, keeping the folders as they are. Include `CNAME` and `.nojekyll`.
3. Check Settings → Pages: it should say "Deploy from branch: main / root" and show the custom domain.

## Adding a story

1. Add its entry to `STORIES` in `stories.js`.
2. Copy an existing story page and rename it.
3. Add the page and any new pictures to `sw.js` (CORE and ALL) and to `sitemap.xml`.
