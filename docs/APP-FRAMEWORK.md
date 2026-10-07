# Fable Pixels app framework

Fable Pixels is organized like an app, the same way freescripture.org and luthersworld.com are: a few tabs, several ways into the same stories, progress saved on the device, and no accounts.

## The five tabs

| Tab | Page | What's there |
|---|---|---|
| Home | `index.html` | Start here (In the Beginning on a first visit, or a story someone sent), Keep going, Story of the week (or the Christmas/Easter story in season), "How are you feeling?", Paths, Way of knowing of the week, Newest stories |
| Paths | `paths.html` | Twelve guided sets of stories. `paths.html?p=<id>` shows one path as a trail. Finish them all to earn the path's stamp |
| Stories | `stories.html` | Every story by shelf, age or length. Links to the Bible timeline, feelings and 8 ways to know |
| Puzzles | `games.html` + the game pages | “For the story you played” (`games-guide.js`), in two rooms behind a sticky switch: **Bible puzzles** (Build a scene, Pixel painter, I Spy, Put it in order, Who said it?, Bible word search and crossword, each with an age chip, then stamps and a door to the other room) and **Storybook worlds** (`#storybook`: the five classic-book worlds, their stamps). Room switching lives in `games-guide.js` |
| Me | `me.html` | Who's playing, badges, path stamps, story stamps, ways of knowing used, puzzle passport |

Phones and small tablets get a bottom tab bar and **no footer** (About, Privacy and the grown-ups corner live at the bottom of the Me tab). Desktops use the top navigation and a one-line footer. Story pages hide the bottom bar; on phones the story cover shows one way back instead of the tabs.

The grown-ups corner (`grown-ups.html`) stays behind the press-and-hold gate. Any button with `data-gate` opens it.

## Other ways in (under Stories)

| Page | Built from |
|---|---|
| `feelings.html` | `FEELINGS` in `stories.js`: Pip's line, one thing to try, and stories |
| `timeline.html` | `ERAS` plus each story's `era` and `order` |
| `ways.html` | Every lens moment in every story, grouped by way of knowing. Each one links straight to that scene |

## Grown-up tools (v1.2)

- **Night mode:** `night` setting (`off` default, `auto`, `evening`, `on`) → `html.fp-night`, a warm tint layer in `app.css`
- **This week’s story:** `fp_week` {id, at}; set in the grown-ups corner or by `index.html?week=<id>`; lasts 8 days
- **Share:** `FP.share()` in `app.js` (share sheet, or copy link)
- **Move progress:** `FP.exportProgress()` / `FP.importProgress()` / `FP.progressCode()` in `story-kit.js`; every `fp*` key except offline/session flags

## Spanish for grown-ups (v1.3, Phase 1)

- **Setting:** `lang` in `fp_settings` (`en` default, `es`). Switched from “Language for grown-ups” in the grown-ups corner, or the “Español / English” pill on Home's grown-ups card. Switching reloads the page.
- **Loading:** when `lang` is `es`, `story-kit.js` writes in `es.js`, so it runs before `app.js` and the page. English visitors never download it.
- **`es.js`** is generated: edit `es/ui.py` (interface phrases, number patterns, Bible book names, Spanish Luther's World pages) and `es/es-1..4.json` (each story's grown-up notes), then run `python3 tools/make_es.py`. It provides `FP.T()`, `FP.esStory(id)`, `FP.books()`, `FP.lwES()`.
- **What turns Spanish:** the grown-ups corner, Privacy and About (whole pages); on Home, Me and story pages only the grown-up parts (Home's grown-ups card, the “For grown-ups” folds, “New to this story?”, the footer, the press-and-hold gate). Kids' story words, story titles, choices and the “Ask me” cards stay English. Anything marked `data-en` is left alone.
- Every Spanish grown-up surface shows “Traducción en revisión…” until a native speaker has read it.

## Bible vs storybook: one pattern everywhere

Gold + dove = from the Bible stories. Teal + book = classic storybook worlds (“not Bible stories”). Where both appear, they sit in two rooms behind a sticky switch (`FP.rooms(navId)` in `app.js`; tabs are `[data-room="bible|storybook"]` with `aria-controls`; `#storybook` opens the second room and tints the page teal). Used on: Puzzles (`games.html`), Passport (`passport.html`). Home and Me use two side-by-side doors in the same colors. Bible always comes first.

## Stories in Spanish for kids (Phase 2)

- Setting `kidlang` (`en` default, `es`), separate from the grown-ups' `lang`. Switch on any story cover (`.klang`) or in the grown-ups settings.
- On a story page with `kidlang: "es"`, `story-kit.js` writes in `es-kids/core.js` and `es-kids/<id>.js`, so they run before `story-player.js`. `FP.mergeKids()` copies the Spanish into `STORIES[id]` (lines, choices, lenses, picture names, acts, title); `core.js` renames badges, ways of knowing, paths, eras and other stories' titles on that page, and translates the player's interface words (`FP.K`, plus a small walker over `#player` and the top bar). `FP.speakLang = "es-US"` picks a Spanish voice.
- Code that recognizes "you" pictures and roles accepts both `You, …`/`Now YOU are …` and `Tú, …`/`¡Ahora TÚ eres …`. Older-kids mode is off in Spanish.
- Source: `es/kids/es-1..5.json` (story text), `es/kids/kid_ui.py` (interface), built by `tools/make_es_kids.py`.

## Puzzle worlds (worlds.js)

- Each world has `kind` (`bible` or `book`), `source` (book, author, year), and `ages`.
- `WKEYS` lists Bible Stories first, then the storybook worlds. When a grown-up turns off “Storybook puzzles” (`fp_settings.books = false`), `WKEYS` is just `["bible"]`. Every page that lists worlds uses `WKEYS`, and `fpWorldOk()` sends old links back to Bible Stories.
- Storybook worlds use only public-domain books, and only what's in the book (Oz: Baum's 1900 text, so silver shoes, not the 1939 film's ruby slippers or rainbow song).
- `FP.plainName(img, fallback, generic)` in `story-kit.js` gives a picture's plain name (“Sheep,” “Crowd”). Build a scene uses it for sticker names, and I Spy for what to ask.

## Where it's all set (stories.js)

- `GROWN_UPS`: per story, the "New to this story?" note for parents (what the Bible says, the question kids ask, and the Digital Lutheran Church page that fits). Shown only inside the "For grown-ups" fold at the end of a story
- `LW_NEXT`: per story, the Luther's World page that continues it (older-kids hand-off, and the second door in "New to this story?")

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
  - "Save every story for offline" in the grown-ups corner downloads everything (about 6 MB). This happens automatically once Fable Pixels is on the home screen.
- `sw.js` lists the files to save. It's regenerated whenever new stories are added. If a new page isn't listed yet, it still works online.

## Files

| File | Job |
|---|---|
| `app.js` | Tabs, grown-ups gate, path progress, story cards, offline line, update toast, install |
| `404.html` | Friendly not-found page in the app shell; GitHub Pages serves it for bad links |
| `app.css` | Tab bar and hub page styles |
| `story-player.js` | Shows the “What to expect” card (length, who you'll be, heads-up, calm mode), the screens-left counter, "Path: … story 2 of 4", "Where it fits in the Bible", and "Next on the path" or "Path complete!" at the end |
