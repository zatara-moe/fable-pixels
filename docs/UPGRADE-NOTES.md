# FablePixels upgrade: Bible stories you step inside (October 2026)

## How to put it live (GitHub web uploader, no terminal)

1. Open the `fable-pixels` repository on GitHub.
2. Click **Add file → Upload files**.
3. Drag in **everything inside this folder**, including the `img` folder. Replace files when asked.
4. Write a short message like "Story library upgrade" and click **Commit changes**.
5. Your host redeploys automatically. Then open fablepixels.com and play one story.
6. Optional: submit the new `sitemap.xml` in Google Search Console.

No build step and no new services. Everything still runs as plain static files.

## Newest: Who said it? and Play shelves (October 4, 2026, evening)

- **Who said it?** (`who-said-it.html`): a line a character says in a story appears in a big speech bubble and is read aloud with word highlighting. Three faces; tap who said it. A wrong tap fades that face with a nudge; "Give me a hint" removes a wrong face. Eight lines per game, mixed from every story (two of the three faces come from the same story when it has them). `who-said-it.html?s=<story>` plays one story's lines. Stamp `who:<story>` when a voice is known first time with no hint; the Me tab counts "voices you know".
- **Play tab now has three shelves:** Make (Pixel painter, Build a scene), Find and match (I Spy, Who said it?), Puzzles (Put it in order, Word search, Crossword). `shelf-head` style in `app.css`.
- `sw.js` VERSION `fp-activities3-2026-10-04`; sitemap, `llms.txt`, share card `img/og/who-said-it.png`.

## Newest: Pixel painter (October 4, 2026, later the same day)

- **Pixel painter** (`pixels.html`): colour by number. Tap a colour, then tap or slide across the matching numbers; when a colour is finished Pip moves you to the next one; when the picture is finished the grid lines melt away and the real story picture pops up beside it. "Show me where" highlights the cells for the current colour. One "Pixel of the day" on the picker. Progress saved per player in `fp_pixels`; stamp `pixel:<picture>`.
- **The pictures are the story art.** `pixels.js` holds 14 pictures (ark, rainbow, lost sheep, star, manger, heart, storm boat, Jonah's fish, crown, mustard seed, burning bush, camel, sun, gift), each shrunk to a 20×20, five-colour grid from the Fluent Emoji icon in `img/3d/` by `tools/make_pixels.py`. To add one, add a line to `PICTURES` in that tool and run it. Icons with faces or thin shapes go mushy at this size, so check the result.
- Play tab card, Me counter ("pixel pictures"), `sw.js` (`pixels.html` + `pixels.js`, VERSION `fp-activities2-2026-10-04`), `sitemap.xml`, `llms.txt`, share card `img/og/pixels.png`.
- Build a scene's Play card now uses the party icon so it doesn't twin with Pixel painter's sparkles.

## Newest: two new Play activities (October 4, 2026)

Two activities that aren't stories, built from the stories. Both read `STORIES[id].scenes` in `stories.js`, so every story is in them already and new stories join automatically. No timers, no scores, no fail states; calm mode and reduced motion respected; nothing leaves the device.

- **I Spy** (`find-it.html`): Pip asks "Can you find the shepherd?" over a real scene from the story. A right tap gets a ✓ and a sparkle burst; a wrong tap gets a gentle wiggle and "That's the bread. Keep looking!". "Give me a hint" rings the answer. Six pictures per story, then a stamp (`find:<story>`).
- **Build a scene** (`build.html`): a sticker stage. Pick a story, tap its people and props to add them, drag them anywhere, make them bigger or smaller, flip them, change the sky. "Done! Show my picture" gives a clean view with Pip's praise, a stamp (`build:<story>`) and a Print button. One picture per story per player, saved in `fp_scenes`.
- **Play tab:** both have cards at the top (`games.html`); the grid now wraps to fit five.
- **Me tab:** two new counters, "I Spy stories" and "scenes built".
- **Offline:** both pages are in `sw.js` (CORE and ALL). `VERSION` is now `fp-activities1-2026-10-04`.
- **Search and sharing:** new entries in `sitemap.xml` and `llms.txt`; share cards `img/og/find-it.png` and `img/og/build.png` (added to `tools/make_share_cards.py`).
- The bottom tab bar now highlights Play on `order.html`, `find-it.html` and `build.html`.

## Newest: Luther's World hand-off, and fewer links (October 3, 2026)

**The rule:** inside the app, no links to other sites except where a grown-up decides, or where a child has earned the next step. Sister sites live on the About page.

- **Footer, every page:** now just the FablePixels blurb plus Grown-ups corner, About and Privacy. The "Explore" column (the tab bar already does that) and the "Sister sites" column are gone. The Grown-ups corner link now opens the press-and-hold gate like every other grown-ups button.
- **"Ready for more?" at the end of a story:** only in Older-kids mode. It names the place on Luther's World that continues that story (Jonah → the Bible Stories stop, Easter → the Christ Is Risen lesson, the Prodigal Son → Forgive Us, and so on). "Not now" hides it for that story and that player. The map is `LW_NEXT` at the bottom of `stories.js`.
- **Me tab: "Your next passport":** after 10 stories or 2 finished paths, one card points to the Luther's World passport. "Not now" hides it for that player.
- **Grown-ups corner:** the three sister-site cards became **"When they're ready"**: Luther's World as the next step, with one line pointing to About for the others.
- **Story end, For grown-ups:** the "Going deeper?" line now links only to that story on Free Scripture.
- **"Safe to use alone"** in the grown-ups corner now says the one exception to "no links out": the Older-kids card.
- **Small phones (320px):** the grown-ups hero and the About cards no longer spill sideways.
- **No more browser-blue links.** The "About this story" box under every story now has two buttons (Read the whole story on Free Scripture, and Grown-ups corner, which opens the gate) instead of underlined blue links. The grown-ups "Read the stories together" list uses small Play and Free Scripture buttons. Every remaining text link (Privacy, story start screen) uses the brand ink colour. Privacy points to About for the sister sites instead of listing them.
- `sw.js` VERSION is now `fp-handoff2-2026-10-03`.

## Newest: one reading order (October 3, 2026)

**Colours stay soft.** We tried deep colours with white text on every card and went back to the soft look:
the Home hero is the light-to-blue gradient with white words, and the other cards are soft pastels with dark words.
(The white words on the hero have a gentle shadow so they stay crisp on its lighter side.)

**One reading order on every card:** a small label above the title, then the title, then the sentence, then the details.
- Path cards: "3 stories · Ages 4–6" moved below the description.
- 8 ways to know: "Sense perception" now sits above "See it".
- Puzzle worlds: "The Hundred Acre Wood" now sits above "Winnie the Pooh".
- Every small label uses the same size and weight.
- The question on the Home hero lines up exactly with the title above it.
- Every main "go" button is yellow (the purple "Start the path" button is now yellow too).

## Newest: first-time journey fixes (October 3, 2026)

We walked through FablePixels as a brand-new family on a phone and fixed the places a first-time child got stuck.

- **No more dead end after a story.** The ending now shows an "Up next" card (the next story's picture and question) with a big **Play next story** button. "Play again" and "All stories" are still there.
- **Home moves on with you.** After a child finishes a story, the big Home card changes from "Start here" to **"Up next"** with the next unplayed story. (It still shows "Keep going" for a story in progress.)
- **One "Start here".** The guided path that was also called "Start here" is now **"First steps"**, so Home and Paths don't point to two different first stories.
- **Story header on phones** shows the full title (up to 2 lines) and "Page 1 of 10" instead of cutting both off.
- **Calm mode is introduced in words.** The start screen now has a "Calm mode" button next to "Read aloud" and "Normal letters", so the little sprout button inside the story isn't a mystery.
- **Kinder ending summary.** "Both are okay" only appears when a child chose both ways. Otherwise it says "That's okay!" or "Just like the people in the story did."
- **Easier to read:** "In the Bible" is no longer in capitals, and the "what really happened" line is less heavy.
- **On brand:** Pip's box on the feelings page and the grown-ups "Hold here" button use the thin lavender outline instead of a thick dark border.
- **For parents:** a short note on Home ("free forever, no ads, no sign-up, nothing leaves this device") links to About FablePixels.

## Newest: readability and product decisions (October 3, 2026)

**Easier to read for every child, including kids with dyslexia, ADHD or autism**
- Nothing a child reads is smaller than 14px. The top menu, tab labels, story-card details and puzzle labels all got bigger.
- Every piece of text passes the WCAG AA contrast standard (4.5:1). The "Start here" hero is a deeper colour so its white text is easy to read, and the "Play →" links on the puzzle cards use the dark brand ink.
- Paragraphs are left-aligned, with 1.6 line spacing and about 70 characters per line at most.
- Every story colour now works with dark text across the whole card. Christmas (was dark navy into gold) and Jonah (was light blue into deep blue) moved into the same soft family as the other stories.

**Decisions**
- "New" now appears only on the 3 newest stories (`NEWEST` in `stories.js`). When you add a story, put its id first and drop the oldest.
- The Play tab leads with **Bible puzzles**. The classic-book worlds (Pooh, Alice, Oz, Sherlock, Aesop) are still there, under "More puzzle worlds". Stamps and progress are unchanged.
- Daniel has his own face (he used to share the turban face with the priest and the wise men), and the wooden cross is fuller.

## Newest: picture and brand pass (October 3, 2026)

Upload everything as usual, including the `img/3d` folder (8 new pictures, 7 updated ones).

**Story start screen.** The wide banner with a small picture is now a near-square tile sized to its picture
(the same proportions as the picture card inside a story). If you'd rather have a slim colour band with no
picture, open `story-player.js`, find `var COVER_STYLE = "tile";` and change it to `"thin"`.

**One colour per story, everywhere.** A story's card on Home and Stories now uses the same colour as its own
page and its "Put it in order" card. Theme colours stay on the theme chips.

**Home and Play.** Story of the week: the title gets the full width and the picture sits beside Play.
Today's puzzle: the dove has its own column instead of floating in the middle.

**Pictures that fit the stories** (55 swaps across 19 stories):
- Joseph's coat is now a coat of many colours (was a Japanese kimono). Royal robes are a purple robe.
- Goliath's and the soldier's helmets are bronze (were a modern army helmet).
- Inns are a simple hut (was a modern hotel with an "H"). Robbers run away (was a ninja).
- Joseph's silver cup is silver (was a glass of red wine). Sandals are a plain leather sandal (was a heeled shoe).
- Moses is a bearded man with his staff. Teachers of the law are an older man.
- The dark, faceless "speaking head" and "hug" pictures are replaced with a speech bubble, a megaphone
  ("tell everyone") and a warm hugging face.
- Framed square tiles (sunrise, desert, cross) are replaced with free-standing pictures. In the Easter story,
  "Jesus, alive!" now uses the same soft glowing star that stands for Jesus in every other story.
- New covers: Noah = the ark, Joseph 1 = the coat, Joseph 2 = the brothers, Ruth = Ruth,
  Good Samaritan = the hurt traveller, Easter = the sun.

**Easier to read.** No more ALL-CAPS labels on the Play pages, passport and puzzles, and small labels are bigger.
On phones, the sister-site cards have a short colour band instead of a tall, thin strip.

Note: the pictures are 256px PNG files (an earlier note said they had become SVG; they haven't). Keep them at
160px or smaller.

## Newest: sharper art and a calmer layout

- (Planned, not in this build: switching the pictures to vector art. The site still uses the 256px `.png` pictures.)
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
