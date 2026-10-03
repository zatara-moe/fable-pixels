# FablePixels upgrade: Bible stories you step inside (October 2026)

## How to put it live (GitHub web uploader, no terminal)

1. Open the `fable-pixels` repository on GitHub.
2. Click **Add file → Upload files**.
3. Drag in **everything inside this folder**, including the `img` folder. Replace files when asked.
4. Write a short message like "Story library upgrade" and click **Commit changes**.
5. Your host redeploys automatically. Then open fablepixels.com and play one story.
6. Optional: submit the new `sitemap.xml` in Google Search Console.

No build step and no new services. Everything still runs as plain static files.

## Newest: sharper art and a calmer layout

- **Every picture is now vector art** (the Color version of the same Microsoft set). They're sharp on every phone, tablet and Retina screen. The old `.png` pictures in `img/3d/` were replaced by `.svg` files with the same names, so you can delete the old `.png` files from `img/3d/` on GitHub after uploading.
- **The story picture is about a third shorter**, and the start-screen picture is smaller, so the words and choices sit higher on the screen.
- **The ending is one calm column:** Your story, what you earned, Pip's big thought, then what's next. The verse, talk questions and "Ask me" card are behind one "For grown-ups" tap.
- On phones, Pip's text box is roomier and the "Tap a picture" hint no longer covers the counter.

## Newest: polish and game feel (after the publisher review)

- **Privacy page** (`privacy.html`), linked from every page's footer: we collect nothing, and everything stays on the device.
- **Fonts served from our own site** (`fonts/` folder, SIL Open Font License). FablePixels now makes no requests to anyone else.
- **Badges mean something:** finishing a story earns one badge for each kind of goodness it explores. During the story, kids "spot" them ("You spotted Courage!").
- **The picture reacts:** sparkles and cheering characters when you choose, a colored glow when you pick a way of knowing, and a celebration at the end. Calm mode uses a soft glow instead.
- **Little sounds:** soft taps and chimes, made in the browser (no audio files). Turn them on or off on a story's start screen or in the grown-ups corner. They're quieter in calm mode.
- **Your story:** the end screen lists every choice the child made, marked "Same as the story," "Your own way," or "Your idea. The Bible doesn't say!"
- "Back to the library" is now "All stories" / "Go Home."

## Newest: three activities for every story

- **What to expect:** every story's start screen now shows how long it is, who you'll get to be, a one-line heads-up about any scary or sad part, and whether calm mode helps. Tap the speaker to hear it.
- **Screens left:** a small counter in the corner of each story picture ("4 more to go", then "Last screen!").
- **Put it in order** (`order.html`, in the Play tab): tap a story's pictures in the order they happened. It has hints and gentle retries, with no timer and no score. Every story's ending links to it, and the Me tab counts them.

## Newest: the app framework

FablePixels now works like an app (see `APP-FRAMEWORK.md`):
- **Five tabs:** Home · Paths · Stories · Play · Me. On phones they sit in a bottom tab bar.
- **New pages:** `paths.html` (7 guided paths with stamps), `stories.html` (every story by shelf, age or length), `timeline.html` (Bible timeline), `feelings.html` ("How are you feeling?"), `ways.html` (8 ways to know), `me.html` (badges and stamps).
- **Stories know their path:** "Path: Brave hearts · story 2 of 4" on the start screen, and "Next on the path" at the end.
- **Add to home screen:** an app icon, full-screen, works offline. The grown-ups corner has an "Add to home screen" button and a "Save every story for offline" button.
- **Upload everything as usual**, including the new `img/app` folder, `manifest.webmanifest` and `sw.js`.

## What changed

**New**
- `index.html`: the **kids' story library** is now the homepage (Keep going, Story of the week, themes, badges, puzzle games).
- 4 story pages: `jonah-and-the-big-fish.html`, `good-samaritan.html`, `lost-sheep.html`, `prodigal-son.html`.
- `grown-ups.html`: the **grown-ups corner** (their real choices, questions to ask, printable "Ask me about" cards, settings).
- `stories.js` (all story content), `story-player.js`, `story-kit.js`, `stories.css`.
- `img/3d/`: the 3D story art (Microsoft Fluent Emoji, MIT license; see `img/3d/CREDITS.md`).
- `STORIES.md`: how to write and add a story.

**Added after the first draft**
- `david-and-goliath.html`: a fifth story (1 Samuel 16–17).
- **Older-kids mode** (ages 10–12): the same stories told in a drier, more honest voice. Switch it on from any story's start screen or in the grown-ups corner.
- Every story rewritten in the FablePixels storyteller voice (`VOICE.md`).

**Added in the October content update**
- `the-first-christmas.html`: **The First Christmas** (Luke 1–2, Matthew 2). Kids play Mary, a shepherd and a wise man. Jesus is never pictured; a soft light marks the baby.
- `queen-esther.html`: **Queen Esther Speaks Up** (Esther 2–8). Our first female lead.
- `ruth-and-naomi.html`: **Ruth Stays** (Ruth 1–4). Gentle calm-mode wording for the opening loss.
- **Seasonal stories:** from Nov 15 to Jan 6, The First Christmas automatically becomes the homepage feature ("Christmas story") and moves to the front of the shelf. Dates live in `SEASONAL` in `stories.js`.
- `the-easter-story.html`: **The Easter Story** (John 12–21, Luke 22–24). Palm Sunday to the empty tomb, ending with Jesus forgiving Peter on the beach. The cross is told gently; calm mode hides its picture. Uses all 8 ways of knowing.
- **Easter moves by itself:** it becomes the homepage feature ("Easter story") from 3 weeks before Easter Sunday to 2 weeks after, worked out for every year (Mar 7 – Apr 11 in 2027).
- `jesus-calms-the-storm.html`: **Jesus Calms the Storm** (Mark 4:35–41). A short story about fear for younger kids, ending with Pip leading a slow calm-down breath.
- `noahs-ark.html`: **Noah’s Big Boat** (Genesis 6–9). Stays with the people and animals inside the ark; never shows anyone in the water.
- `mustard-seed.html`: **The Mustard Seed** (Matthew 13, Mark 4). Our shortest story (about 4 minutes), a first story for ages 4–7, with a “grow like a seed” stretch.
- `daniel-and-the-lions.html`: **Daniel and the Lions** (Daniel 6). Uses all 8 ways of knowing; leaves out what happened to the accusers.
- `joseph-part-1.html` and `joseph-part-2.html`: **Joseph** in two parts (Genesis 37–41, 42–50). Part 1 ends with a “Play Part 2” button, and Part 2 suggests playing Part 1 first.
- `zacchaeus.html`: **Zacchaeus Climbs a Tree** (Luke 19:1–10). Kids also play someone Zacchaeus cheated, opening the door to his apology.
- `four-friends-and-a-roof.html`: **Four Friends and a Roof** (Mark 2:1–12). Grown-ups notes speak to kids who use a wheelchair or can’t walk.
- `moses-and-the-burning-bush.html`: **Moses Speaks Up** (Exodus 3–4). Written with kids who have speech, language or reading differences in mind.
- `elijah-and-the-quiet-voice.html`: **Elijah and the Quiet Voice** (1 Kings 19). Rest, food and a still, small voice; grown-ups notes cover 1 Kings 19:4 carefully.
- 58 new pictures in `img/3d/` (including our own ark, brothers, mat, burning bush and staff pictures) (same Fluent 3D Emoji, MIT license).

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
