# FablePixels upgrade: Bible stories you step inside (October 2026)

## How to put it live (GitHub web uploader, no terminal)

1. Open the `fable-pixels` repository on GitHub.
2. Click **Add file → Upload files**.
3. Drag in **everything inside this folder**, including the `img` folder. Replace files when asked.
4. Write a short message like "Story library upgrade" and click **Commit changes**.
5. Your host redeploys automatically. Then open fablepixels.com and play one story.
6. Optional: submit the new `sitemap.xml` in Google Search Console.

No build step and no new services. Everything still runs as plain static files.

## What changed

**New**
- `index.html`: the **kids' story library** is now the homepage (Keep going, Story of the week, themes, badges, puzzle games).
- 4 story pages: `jonah-and-the-big-fish.html`, `good-samaritan.html`, `lost-sheep.html`, `prodigal-son.html`.
- `grown-ups.html`: the **grown-ups corner** (their real choices, questions to ask, printable "Ask me about" cards, settings).
- `stories.js` (all story content), `story-player.js`, `story-kit.js`, `stories.css`.
- `img/3d/`: the 3D story art (Microsoft Fluent Emoji, MIT license; see `img/3d/CREDITS.md`).
- `STORIES.md`: how to write and add a story.

**Moved**
- The old puzzle homepage is now `games.html`. Nothing about the puzzles changed.

**Updated**
- Every page uses **Lexend**, with no italics anywhere, plus a site-wide "wider letters" setting.
- Navigation everywhere: Stories · Games · Passport · About.
- `passport.html`: new **Story stamps** section.
- `about.html`: stories, Theory of Knowledge, credits.
- `sitemap.xml`: lists the real pages only.

**Fixed (were already broken on the live site)**
- The passport linked to 12 landing pages (e.g. `winnie-the-pooh-word-search.html`) that aren't in the repo. Those links now open the puzzle directly, and the dead pages are out of the sitemap. If you still have those landing pages somewhere, upload them and they'll work again.
- Navigation overflowed on phones; it now scrolls sideways.

## Things to know

- **SEO:** the homepage title changed from puzzles to stories. The puzzle keywords now live on `games.html`.
- **Read aloud** uses the device's built-in voice. Recorded narration can replace it later.
- **Progress is per device** (no accounts), same as the puzzle passport. Grown-ups see their child's choices only on the device the child played on.
- **The grown-ups gate** (press and hold 3 seconds, or hold Space/Enter) is a speed bump, not a lock.
- **Still to add:** `og-image.png` (1200×630) for social sharing, as before.
