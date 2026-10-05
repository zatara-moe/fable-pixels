# FablePixels app framework

FablePixels is organized like an app, the same way freescripture.org and luthersworld.com are: a few tabs, several ways into the same stories, progress saved on the device, and no accounts.

## The five tabs

| Tab | Page | What's there |
|---|---|---|
| Home | `index.html` | Keep going, Story of the week (or the Christmas/Easter story in season), "How are you feeling?", Paths, Way of knowing of the week, Newest stories |
| Paths | `paths.html` | Guided sets of stories. `paths.html?p=<id>` shows one path as a trail. Finish them all to earn the path's stamp |
| Stories | `stories.html` | Every story by shelf, age or length. Links to the Bible timeline, feelings and 8 ways to know |
| Play | `games.html`, `pixels.html`, `find-it.html`, `who-said-it.html`, `build.html`, `order.html` | Three shelves: Make, Find and match, Puzzles. **Who said it?** (a character’s line, read aloud; tap who said it; stamp `who:<story>` when known first time), **Pixel painter** (colour-by-number; pictures in `pixels.js`, generated from `img/3d/` by `tools/make_pixels.py`; stamp `pixel:<picture>`), **I Spy** (find a named character in a real story scene), **Build a scene** (sticker stage built from a story's cast, saved per player in `fp_scenes`), word searches, crosswords, and **Put it in order** (sequence each story's parts, with hints and no timer). All three story games read `STORIES[id].scenes`/`acts` from `stories.js`, so a new story appears in them automatically, and each stamps the passport (`find:<id>`, `build:<id>`, `order:<id>`) |
| Me | `me.html` | Who's playing, badges, path stamps, story stamps, ways of knowing used, puzzle passport |

Phones and small tablets get a bottom tab bar. Desktops use the top navigation. Story pages hide the bottom bar so nothing distracts during a story.

The grown-ups corner (`grown-ups.html`) stays behind the press-and-hold gate. Any button with `data-gate` opens it.

## Other ways in (under Stories)

| Page | Built from |
|---|---|
| `feelings.html` | `FEELINGS` in `stories.js`: Pip's line, one thing to try, and stories |
| `timeline.html` | `ERAS` plus each story's `era` and `order` |
| `ways.html` | Every lens moment in every story, grouped by way of knowing. Each one links straight to that scene |

## Where it's all set (stories.js)

- `STORY_META`: each story's `era`, `order` (Bible order), `ages` [min, max] and `feelings`
- `FEELINGS`: the seven feelings and their stories
- `PATHS`: the paths and their stories, in order
- `SEASONAL`: Christmas (fixed dates) and Easter (worked out each year)

**Adding a story:** add it to `STORY_META`, then to any feelings and paths it fits. Every hub page updates by itself.

## Works like an app

- `manifest.webmanifest` and `img/app/`: name, colors, home-screen icons, shortcuts (Paths, Feelings, All stories)
- `sw.js` (service worker):
  - Pages are always fresh when online, and the saved copy is used offline.
  - The first visit saves about 1 MB: every page plus the shell.
  - Pictures are saved as they're viewed.
  - "Save every story for offline" in the grown-ups corner downloads everything (about 6 MB). This happens automatically once FablePixels is on the home screen.
- `sw.js` lists the files to save. It's regenerated whenever new stories are added. If a new page isn't listed yet, it still works online.

## Files

| File | Job |
|---|---|
| `app.js` | Tabs, grown-ups gate, path progress, story cards, offline and install |
| `app.css` | Tab bar and hub page styles |
| `story-player.js` | Shows the “What to expect” card (length, who you'll be, heads-up, calm mode), the screens-left counter, "Path: … story 2 of 4", "Where it fits in the Bible", and "Next on the path" or "Path complete!" at the end |

## Links to other sites

Inside the app, links to sister sites appear in only three places: the "Ready for more?" card at the end of a story (Older-kids mode only, from `LW_NEXT` in `stories.js`), the "Your next passport" card on Me (after 10 stories or 2 paths), and "When they're ready" in the grown-ups corner. Each story's "Going deeper?" line links to that story on Free Scripture. Everything else lives on the About page. Dismissals are saved per player in `fp_handoff`.
