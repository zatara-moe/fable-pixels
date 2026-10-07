# Fable Pixels upgrade: Bible stories you step inside (October 2026)

## How to put it live (GitHub web uploader, no terminal)

1. Open the `fable-pixels` repository on GitHub.
2. Click **Add file → Upload files**.
3. Drag in **everything inside this folder**, including the `img`, `es`, `es-kids` and `docs` folders. Replace files when asked.
4. Write a short message like "Story library upgrade" and click **Commit changes**.
5. Your host redeploys automatically. Then open fablepixels.com and play one story.
6. Optional: submit the new `sitemap.xml` in Google Search Console.

No build step and no new services. Everything still runs as plain static files.

## Newest: SEO + GEO review (Oct 6, 2026, evening)

Details and rules in `docs/SEO.md` (bottom section). In short: a Spanish front door at `/es/` with hreflang; `?lang=es` links; “If your child asks” and “What the Bible says” on every story page; `llms.txt` refreshed and a new `llms-full.txt`; crawler text on the puzzle hubs and Paths; game schema; 11 descriptions trimmed; breadcrumbs say Puzzles; the notes files moved into `/docs/`.

**After uploading:** on GitHub, delete these old files from the top folder: `APP-FRAMEWORK.md`, `HANDOFF.md`, `JONAH-VOICE-COMPARISON.md`, `STORIES.md`, `UPGRADE-NOTES.md`, `VOICE-COMPARISON-3-STORIES.md`, `VOICE.md` (they now live in `docs/`). Then in Google Search Console: submit `sitemap.xml` again and request indexing for `https://fablepixels.com/es/`.

## Newest: first-time walkthrough fixes (Oct 6, 2026, night, part 4)

Walked Home → Puzzles → every game → back, on a phone (390 px) and a tablet (820 px), with nothing saved.
- **Phones: the word-search word list and the crossword clue were hiding behind the tab bar** (the second row of words and the big word strip were covered). They now sit on top of it.
- **Back pill in exactly the same spot** on every puzzle page (word search and crossword were 26 px lower and 6 px further left).
- **I Spy:** small pictures (stars, a bird) were 25 px targets on a phone. Every picture now has at least a 52 px tap area, with no change to how it looks.
- **"LORD" → "Lord"** in the story lines and Bible verses kids see (22 places). Capitals read as shouting to young and dyslexic readers; Spanish already uses "Señor." The Bible's small-capital convention is a grown-up topic.
- **Decision (content director):** “Lord” stays everywhere kids read, quoted verses included. About now says why, in English and Spanish.
- `sw.js` → `fp-v24-2026-10-06`.

## Newest: one frame for every puzzle, and the calm-mode question (Oct 6, 2026, night, part 3)

- **Same frame on every puzzle page.** Top row: a back pill on the left ("← Puzzles" on each picker, "← Pick another story" in a game, "← Bible puzzles" in word search and crossword), and where you are on the right ("1 of 6", "0 of 3", "Gentle · #1"). Pickers had no way back except the tab bar.
- **Same board under every game.** A warm sky-to-sand surface with the same rounded edge and shadow under Put it in order, Who said it?, Pixel painter, the word search and the crossword (storybook worlds tint it their own color). I Spy and Build a scene already play on the story's own sky.
- **Same width.** Every puzzle page is 860 px wide, centered, so moving between them on a tablet or laptop no longer jumps.
- **Word search and crossword headers** match the rest: "WORD SEARCH" in a black capital badge is now a quiet "Word search" label, and the back pill moved to the top left.
- **Calm-mode question,** asked once on the Puzzles tab: "Do you like it slow and quiet?" Yes turns calm mode on and says a grown-up can turn it off. The grown-ups' Calm mode setting now mentions that puzzles wait for "Next."
- Copy: removed "no timer, no score" lines from the puzzle intros (house rule: say what it does, not what it doesn't).
- `sw.js` → `fp-v22-2026-10-06`.

## Newest: game-design pass for neurodivergent kids (Oct 6, 2026, night, part 2)

- **Calm mode never changes the screen by itself.** I Spy and Who said it? show a big "Next picture →" / "Next line →" button after a right answer (last round: "See what you found →" / "See who you met →"). Outside calm mode they still move on by themselves.
- **Crossword word strip.** The word you're working on shows as big boxes (40×44) under the clue. Tap a box to jump there. The grid is the map; the strip is where you play. No sideways scrolling needed, so the text size default stays Medium.
- **Word search: tap a word to hear it and hear it spelled** ("noah. N, O, A, H."). Words are now pills. Pre-readers match letter shapes, which is how they really play word searches.
- **Who said it?** what's shown now matches what's read aloud (it used to pick two different cheers), and the Spanish reply ("Fue Noemí.", "No fue David. ¿Quién queda?") was still in English.
- `sw.js` → `fp-v21-2026-10-06`.

## Newest: Puzzles for neurodivergent kids (Oct 6, 2026, night)

Reviewed as a first-time neurodivergent player (ADHD, autism, dyslexia, sensory sensitivity). Already strong: Lexend, no italics, no timers, gentle wrong answers, hints, calm mode. Fixed:
- **Hear buttons** on every puzzle page title, the word-search word list and the crossword clue (pre-readers no longer stuck). Spanish labels included.
- **Motion:** the logo pixels animate twice and stop; I Spy pictures no longer bob; tilt cards are still in calm mode.
- **Calm mode** waits longer before I Spy moves to the next picture (2.4 s instead of 1.6 s).
- **Bigger targets:** back links and the passport link are 44 px tall.
- **No shouting:** "Pixel of the day" tag no longer in capitals; I Spy labels wrap instead of cutting off.
- **Crossword Large** keeps big squares and scrolls sideways instead of shrinking them back down.
- **I Spy labels:** bread is "Bread", the brothers picture is "People others left out" (a proper-name shortcut was mislabeling them).
- `sw.js` → `fp-v20-2026-10-06`.

## Newest: Spanish editorial review (Oct 6, 2026, evening)

A Mexican American editorial pass on all the Spanish:
- **Bible stories are “historias,” never “cuentos”** (which means fairy tales). Switches read “Historias en: English | Español” and “Idioma de las historias.” “Cuentos” is kept only for the storybook worlds, which makes the line between the two clear.
- **“Juegos,” not “rompecabezas”** (in Mexico that means a jigsaw): Juegos bíblicos, Juegos de cuentos, Siguiente juego.
- **“Medallas,” not “insignias,”** for badges, on kids' and grown-ups' screens.
- **The Lord's Prayer** uses the words Mexican Catholic and Lutheran families pray: “Perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden.”
- **The First Christmas:** Jesus is wrapped “en mantas” (not “telas”, and not “pañales”, which kids hear as diapers), and the trip to Bethlehem is “unas noventa millas”.
- **“Señor,”** not “SEÑOR” in capitals.
- **The Palm Sunday title** is “El rey montado en un burro” (“burrito” in a title reads as the food).
- **Epiphany on Home** is “Historia del Bautismo de Jesús” (Día de Reyes is the Magi, Jan 6).
- **Gender-neutral praise** (“¡Lo hiciste sin ayuda!”).
- The glossary is in `es/kids/STYLE-KIDS.md`, so new stories follow it.

## Newest: the whole kids' side in Spanish (Oct 6, 2026, late afternoon)

With **Story language: Español**, everything a child sees is Spanish:
- **Every kids' page:** Home, Stories (shelves, Bible timeline, feelings, ways of knowing), Paths, Puzzles and Me, plus the tab bar.
- **The Bible puzzles:**
  - I Spy asks “Busca la oveja.” / “Busca a Jonás.”
  - Put it in order, Build a scene (Spanish sticker names), Who said it? and Pixel painter are all in Spanish.
  - The Bible word search and crossword use a Spanish word list (JONAS, ARCA, PALOMA…) with Spanish clues.
- **Home has a “Cuentos en: English | Español” switch** under the title, so a child can find it without a grown-up.
- **The storybook worlds stay English** (Pooh, Alice, Oz, Sherlock, Aesop are English classics). Their labels are Spanish (“Mundos de cuentos”).
- **Stays English:** the grown-up parts (grown-ups corner, the cards for parents, footer), which follow their own language setting.
- How it's built:
  - `es-kids/all.js` loads on the kids' pages and carries every story's Spanish; `es-kids/core.js` plus one story file load on a story page.
  - Interface text: `es/kids/kid_ui.py` and `es/kids/hub-es.json`. Run `python3 tools/make_es_kids.py` after edits.
- Tested:
  - Every kids' page and puzzle in Spanish, with no English left except the storybook worlds.
  - All 40 stories play to the end in both languages.
  - The Spanish pages pass the same accessibility check.

## Newest: the stories in Spanish for kids (Oct 6, 2026, afternoon)

- **All 40 stories can be played in Spanish:** every line, choice, “In the Bible” reveal, way of knowing, picture name, badge and button. Read-aloud uses the device's Spanish voice (Latin American first) with the same word-by-word highlighting.
- **Two ways to switch:**
  - **English | Español** on every story's first screen, for kids who play in Spanish and for reading together with a grandparent.
  - **Story language (for kids)** in the grown-ups corner settings.
- It's separate from **Language for grown-ups**. A child can play in Spanish while the parent reads notes in English, or the other way round.
- **What stays English for now:**
  - The older-kids (10–12) wording.
  - The Home, Stories, Paths, Puzzles and Me pages. On a story page, the top bar and titles are Spanish.
- The “before you start” fold says the Spanish is in review.
- How it's built:
  - `es-kids/<story>.js` (one per story, loaded only when Spanish is chosen) plus `es-kids/core.js` (the kids' interface words, badge and path names, other stories' titles). Both are in the offline download.
  - To edit the text, change `es/kids/es-1..5.json` or `es/kids/kid_ui.py`, then run `python3 tools/make_es_kids.py`.
- Tested: all 40 play to the end in Spanish with no errors and no English left on the kids' screens; English is unchanged.

## Newest: gap review fixes (Oct 6, 2026, noon)

- **Who said it? could give the wrong answer.** It matched speakers by picture, and some pictures are shared: the soft light is Jesus in one story and an angel in another; one group picture is Joseph’s brothers and also the four friends. An angel’s words could be credited to Jesus. Now each speaker is their own answer, and the three faces in a round never share a picture.
- **Every story is on a path.** Five stories weren't on any path. Now:
  - Baptism joins Christmas (now three stories, ending with the day God called Jesus “my Son”).
  - Paul and Silas joins Brave hearts.
  - Lazarus joins Big feelings.
  - Feeding the 5,000 joins Everyone belongs.
  - A new **Out of Egypt** path holds Moses, the Red Sea and the Ten Commandments. That makes twelve paths.
- **The church year on Home.** Besides Christmas and Easter, Home now features:
  - **Thanksgiving:** The One Who Came Back (ten lepers), the week of U.S. Thanksgiving
  - **Epiphany:** The Voice at the River, Jan 7–14
  - **Palm Sunday:** The King on a Donkey, the days before Palm Sunday
  - **Pentecost:** Wind and Fire, the week around Pentecost

  Dates are worked out each year.
- **Calm notes for the first three stories.** The Good Samaritan, The Lost Sheep and The Son Who Came Home now have the same grown-up “what we left out” note as the other 37, in English and Spanish.
- **For churches, classrooms and families** (About): what you're free to do (home, Sunday school, classroom, big screen, print the cards, share links) and what not to do (sell it, put it behind a login, copy the stories elsewhere).
- **“Spot a mistake? Tell us”** at the end of every story (in the grown-ups fold) opens an email with the story's name. That keeps the promise to fix errors within a week.
- Accessibility: the faded “not yet” ways of knowing on Me now pass contrast, and the word search's crossword link is a button that keeps the same world. Every key page now passes an automated WCAG 2 AA check.

## Newest: the two-room design across the site (Oct 6, 2026, late morning)

The gold/teal split from the Puzzles tab now runs everywhere Bible content and storybook worlds meet:
- **Home:** a new **Puzzles** section after Paths with two doors: **Bible puzzles** (gold) and **Storybook worlds** (teal, “Not Bible stories, just for fun”). The storybook worlds now have a front door on Home. The story shelf also no longer repeats the two stories already shown at the top.
- **Passport:** the same sticky switch: **Bible stamps** (the 40 story stamps and the Bible word-puzzle stamp) and **Storybook stamps** (one per book, in the teal room). `passport.html#storybook` opens the second room.
- **Me:** the nine counters became four (stories, badges, paths, ways of knowing). Puzzles get two doors: a gold Bible puzzles card with your puzzle counts and a teal Storybook worlds card with “X of 5 storybook stamps.” On a first visit, instead of a wall of zeros: “Nothing here yet. That’s how every collection starts!” with a button to play the first story.
- **End of every story:** “Play with this story” offers Put it in order, I Spy and Build a scene, plus “More Bible puzzles.” The choice recap reads naturally (“When you live in the garden: Taste the fruit”).
- The room switch is now one shared piece (`FP.rooms` in `app.js`), so any page can use it.

## Newest: the Puzzles tab has two rooms (Oct 6, 2026, morning)

- **A sticky switch under the top bar: “Bible puzzles | Storybook worlds.”** It stays in view while you scroll, so the storybook worlds are never hidden and never mixed in.
  - Gold room: the Bible puzzles.
  - Teal room: the storybook worlds, with its own background, a welcome panel (“Characters from classic books… These aren’t Bible stories”), the five book cards and their own stamps.
- **The Bible room ends with a door to the other room,** “Visit the Storybook worlds,” showing the five characters. Anyone who scrolls the Bible room finds it.
- **Each room has its own stamps:** Bible room shows stories finished (out of 40) and the Bible word-puzzle stamp; Storybook room shows one stamp per book.
- **Links land in the right room.** `games.html#storybook` opens the storybook room. Inside a word search or crossword, the back link reads “← Bible puzzles” or “← Storybook worlds.”
- **If a grown-up turns the storybook worlds off,** the tab stays visible, and the room says a grown-up closed it and where to turn it back on. The setting is now called “Storybook worlds.”

## Newest: Bible puzzles and Storybook puzzles, kept apart (Oct 6, 2026)

**The rule:** every puzzle is either a **Bible puzzle** (gold, with the dove: made from the 40 stories) or a **Storybook puzzle** (teal, with a book: from classic public-domain books). They never share a shelf.

- **Puzzles tab, top to bottom:**
  - “For the story you played”: Put it in order, I Spy and Build a scene for the last story. On a first visit it's In the Beginning, with a “Play the story” button.
  - **Bible puzzles**: Make, then Look and listen, then Words. Every card has an age chip (Ages 4+, 5+, 6+, 8+).
  - The stamp passport.
  - **Storybook puzzles** last, in their own teal panel headed “Not Bible stories.” Each card shows the book and author (*From The Wonderful Wizard of Oz by L. Frank Baum (1900)*), an age chip, and Word search and Crossword buttons.
- Removed the old duplicates: “Who’s playing today?” (that's on Me), the extra “Bible puzzles” banner, and “Two ways to play.”
- **Inside a word search or crossword**, a label says which kind it is: “Bible puzzle” or “Storybook puzzle · not a Bible story,” with the book's source. The world picker lists Bible Stories first, then a “Storybook puzzles” divider.
- **Passport:** Bible story stamps first, then puzzle stamps, with storybook worlds tagged “Storybook.”
- **Grown-ups corner → Settings → “Storybook puzzles” (On/Off).** Off hides every storybook world everywhere, and old links fall back to Bible Stories. About explains the two kinds.
- **I Spy asks for things a 4-year-old can picture.** Long story phrases (“People others left out”) are skipped in favor of simple targets (“the crowd,” “the sheep”), and moods or times (“calm,” “morning”) are never asked. “Give me a hint” now also shows a small picture of what to find.
- **Content edits:**
  - Bible word list sticks to our 40 stories and the Bible's own words: “a big fish,” not a whale; Moses “led God’s people out of Egypt.” Every word has a clue.
  - Classic-book clues are gentler for young kids: no “Off with their heads,” no pipe-smoking, no Moriarty or suspects. The Wizard is “an ordinary man,” as in the book.
  - Sherlock Holmes is marked Ages 9+.
- **Noah’s big boat** in Pixel painter is hand-drawn now: roof, cabin with windows, hull and water. Pixel painter also keeps names capitalized (“Paint Noah’s big boat!”).

## Newest: Puzzles tab review (Oct 6, 2026)

- **Word search and Crossword open on Bible Stories** (they opened on Winnie the Pooh). The classic-book worlds are still one tap away, and Bible Stories comes first in every world list, including the passport.
- **Crossword fits a phone screen:** the squares shrink so the whole grid shows (the right edge used to be cut off).
- **The Wizard of Oz world sticks to Baum’s 1900 book:** “The Yellow Brick Road,” the Cowardly Lion as its picture, silver shoes. The rainbow song and ruby slippers come from the 1939 film, which is still under copyright.
- **Gentler wrong-answer messages:** “Close!” is gone from Who said it? and I Spy, since a wrong pick often wasn’t close. Now it says “Good guess! Who else was in that story?” and “Nice try! Look again.”
- **Build a scene puts the story’s own picture first** (the sheep for The Lost Sheep, not the teacher).
- “Puzzles” replaces “Play” in every top bar and back link. “Color” spelled the American way in Pixel painter.

## Newest: first-time parent fixes (Oct 6, 2026)

- **A lock button in Home's top bar** opens the press-and-hold gate straight to “New here? Three steps.” Parents no longer have to scroll to the bottom of Home to find the grown-ups corner.
- **First visit starts with In the Beginning**, the first of the First steps stories, instead of Jonah. Now Home and the grown-ups' three steps give the same answer to “where do we start?”
- **A shared story leads:** opening a `?week=` link shows that story at the top of Home as “Sent to you” until it's played.
- Story covers list only real roles under “You’ll be” (no more “Now YOU live in the garden” as a role).
- **The puzzles tab is now called “Puzzles”** (it was “Play,” the same word as every story button). It still opens the same page.
- First steps is marked **Ages 4–8**, matching its five stories.
- Grown-ups corner on a phone: the big picture is gone, so the three steps show without scrolling, and the four stat boxes stay hidden until a story has been played.

## Newest: Spanish for grown-ups (Oct 5, 2026, v1.3 Phase 1)

- **“Language for grown-ups: English | Español”** in the grown-ups corner settings, and an **Español** pill on Home's grown-ups card.
- In Spanish: the grown-ups corner, Privacy and About; every story's “For grown-ups” folds (the question to ask on each page, the big idea, talk questions, the calm note, “New to this story?” with its “If they ask” answer); Home's grown-ups card, the footer and the press-and-hold gate. Bible references use Spanish book names (Lucas 17:11–19).
- **The kids' stories stay in English**, along with story titles, their choices and the “Ask me” cards, so a child plays exactly what they always played.
- Doors are labeled by language: Free Scripture and Digital Lutheran Church say “en inglés”; Luther's World opens its Spanish edition (the matching lesson where one exists, otherwise its Spanish Bible-story trail). Key verses stay BSB, marked “(BSB, en inglés)”.
- Every Spanish surface carries **“Traducción en revisión”** with the email address, until a native-speaking reader has gone through it.
- Also fixed: “Ask me” cards no longer print a double period when a choice already ends in one.

## Newest: light/night switch, even cards, no underlined links (Oct 5, 2026, late)

- **A light/night switch in the top bar on every page** (moon for night, sun to go back). Night mode is off unless someone turns it on.
- Fixed: an earlier build saved the old night-mode default for anyone who changed any setting, so the tint stuck. That saved value is now ignored, and settings only ever save what you actually change.
- **Path cards line up:** the “stories · ages” line and progress bar sit at the bottom of every card, and on desktop the row shows exactly four cards (three on tablets) with none cut off.
- **Links are options, not underlines:** the grown-ups card on Home, the three start steps, About’s contact links and the story-ending links are now pill buttons. Links inside sentences are bold purple, never underlined.
- First steps card now says “Five short, gentle stories.”

## Newest: v1.2 for families (Oct 5, 2026, night)

All in the grown-ups corner unless noted. Nothing new is sent anywhere; it all stays on the device.
- **New here? Three steps.** At the top of the grown-ups corner until you hide it: put it on the home screen, set it up, play First steps together. Home’s grown-ups card links to it (“New here? Three steps to start,” behind the press-and-hold).
- **Night mode** (Settings): a warm, dimmed screen for bedtime. **Off by default.** Off · Like this device (dims whenever the phone or computer is in dark mode) · 7pm–7am · Always. Works on every page.
- **This week’s story:** pick one story for everyone on the device; Home shows it as “This week’s story” for eight days. “Share a link to this story” makes a link like `fablepixels.com/index.html?week=hannah` that does the same on any phone, so a leader can put a whole class on one story.
- **Share:** “Share this story” at the end of every story (inside the “For grown-ups” fold), and “Share Fable Pixels” in the grown-ups corner. Uses the phone’s share sheet, or copies the link.
- **Move to a new phone or tablet:** save all progress as a file or a code you text yourself, then load it on the other device. No accounts.
- **Version** shown at the bottom of the grown-ups corner.
- Privacy page: one sentence on COPPA, and what sharing and the progress file do.
- The Sower’s picture is now a green sprig (the wheat emoji looked like letters at small sizes).

## Newest: parent review of the grown-up notes (Oct 5, 2026, late)

- **Singing in the Dark:** the jailer’s moment is now told without self-harm language on the kids’ screens (“more frightened than he had ever been”; Paul shouts “Wait! Don’t be afraid! We’re all here!”). The older-kids line keeps Acts 16:28’s own words. The grown-up note asks “Why was the jailer so frightened?” and gives parents plain words plus 988.
- **Humor near God removed** (Baptism, Lazarus, Red Sea, Jacob and Esau). Humor about people stays.
- **Six grown-up answers filled out:** Ten Good Rules (does God get angry), Samuel (God never asks a child to keep secrets from parents), Hannah (adopted and foster kids), Bartimaeus (kids with disabilities), The Three Servants (anxious kids), Lazarus and Noah (accuracy, and permission to feel sad).

## Newest: twenty more stories (Oct 5, 2026, evening)

The library goes from 20 to **40 stories**, and from 7 to **11 paths**. Every new story has its older-kids voice, “Words from the Bible” notes, calm-mode wording where it’s needed, a “New to this story?” note for grown-ups with its Free Scripture / Luther’s World / Digital Lutheran Church doors, a share picture, and a sitemap entry. All 40 were played start to finish in both voices with no errors and no missing pictures.

**New stories**
- `jesus-and-the-children.html` **Jesus and the Children** (Mark 10). Ages 4–7. First steps path.
- `the-lords-prayer.html` **The Lord’s Prayer** (Matthew 6; Luke 11). Ages 5–11.
- `jesus-feeds-five-thousand.html` **The Boy Who Shared His Lunch** (John 6). Ages 4–9.
- `the-two-builders.html` **The Two Builders** (Matthew 7). Ages 4–8.
- `moses-and-the-red-sea.html` **A Path Through the Sea** (Exodus 14–15). Ages 5–11. Told from the far shore; calm mode hides the chariots.
- `the-ten-commandments.html` **Ten Good Rules** (Exodus 19–20). Ages 6–12.
- `abraham-and-the-stars.html` **Abraham Counts the Stars** (Genesis 12, 15, 18, 21). Ages 5–10.
- `samuel-hears-his-name.html` **Samuel Hears His Name** (1 Samuel 3). Ages 4–9.
- `bartimaeus-shouts.html` **Bartimaeus Shouts** (Mark 10). Ages 4–9. Written with blind and low-vision kids in mind.
- `pentecost.html` **Wind and Fire** (Acts 2). Ages 5–11. Closes the Easter path.
- `paul-and-silas-sing.html` **Singing in the Dark** (Acts 16). Ages 5–11. The jailer’s darkest moment is told without the sword.
- `the-baptism-of-jesus.html` **The Voice at the River** (Matthew 3; Mark 1). Ages 4–9.
- `the-sower.html` **The Farmer and the Four Soils** (Mark 4). Ages 5–10. Kids become each soil.
- `jesus-and-lazarus.html` **Jesus Cried Too** (John 11). Ages 6–12. A grief story; calm mode softens it; the grown-ups note has words for a child who has lost someone.
- `hannahs-prayer.html` **Hannah’s Quiet Prayer** (1 Samuel 1–2). Ages 5–10.
- `peter-walks-on-water.html` **Peter Steps Out** (Matthew 14). Ages 5–10.
- `the-three-servants.html` **The Three Servants** (Matthew 25). Ages 6–12. The outer-darkness line stays in the grown-ups note.
- `jacob-and-esau.html` **The Brothers Who Made Up** (Genesis 25–33). Ages 6–12. Opens the Family stories path.
- `palm-sunday.html` **The King on a Donkey** (Mark 11; Luke 19). Ages 4–9. Opens the Easter path.
- `the-one-who-came-back.html` **The One Who Came Back** (Luke 17, the ten lepers). Ages 4–9.

**New paths:** In the beginning · Stories Jesus told · Listening for God · Everyone belongs. The Red Sea joins Brave hearts; Peter joins Big feelings; Palm Sunday and Pentecost bracket Holy Week and Easter.

**Art:** about 60 new Fluent 3D pictures in `img/3d/` (MIT; see `CREDITS.md`). `llms.txt`, `sitemap.xml` and `sw.js` list everything. Version bumped.

## Newest: In the Beginning (Oct 5, 2026)

- **`creation.html`: In the Beginning** (Genesis 1–2). The first light, a brand-new fish, Adam naming the animals, "very good," a garden to look after, and a day of rest. 6 screens, about 5 minutes, ages 4–8. Stops before the snake. It opens the **First steps** path and the Bible timeline, and carries the "New" tag on Home.
- Older-kids voice, "Words from the Bible" notes (Genesis 1:1–3, 1:31), the grown-up "New to this story?" note (with the honest answer to "Did it really take six days?"), and its Luther's World and Digital Lutheran Church doors.
- 14 new pictures in `img/3d/` (Fluent 3D, MIT; see `CREDITS.md`): globe, butterfly, rabbit, deer, man, woman, tropicalfish, owl, milkyway, sunflower, chick, horse, hibiscus, blossom.
- **Every share picture in `img/og/` and `og-image.png` now says "Fable Pixels."** New `img/og/creation.png`.
- `sitemap.xml` and `sw.js` updated; version bumped.

## Newest: the shell, and three doors for grown-ups (Oct 5, 2026)

- **It's "Fable Pixels" now**, two words, everywhere on the site (titles, descriptions, the app name on the home screen). The web address stays fablepixels.com. The OG share pictures in `img/og/` still say the old spelling; regenerate them when convenient.
- **No footer on phones.** The tab bar is the menu. About, Privacy and the grown-ups corner now sit at the bottom of the **Me** tab. On desktop the footer is one quiet line.
- **Story covers on phones** show one way back (`‹ Stories`, or the path the story was opened from) instead of five tabs.
- **"New to this story?"** at the end of every story, inside the "For grown-ups" tap: what the Bible actually says (and where), the question kids ask most with a short honest answer, and three doors, each with one job: **Free Scripture** (the whole story), **Luther's World** (what it teaches, ages 10+), **Digital Lutheran Church** (for the grown-up: a question, a prayer, a season). Plus a bedtime-prayer link. The text lives in `GROWN_UPS` in `stories.js`. Kids' screens never link out.
- The grown-ups corner's "Read the stories together" explains the three sites and adds the matching Digital Lutheran Church page to each story's card.
- **Home is one screen's worth now.** The shelf shows six stories and an "All stories" card; the whole library lives on the Stories tab. Picking a theme chip still shows every story in that theme.
- **Grown-ups corner reads like a settings page:** a jump row up top (Settings · Their choices · "Ask me" cards · Read together) and the long explainers fold shut until tapped.
- **`404.html`**: a friendly "that page isn't here" with four stories to pick. GitHub Pages serves it automatically for bad links.
- **Offline line**: when there's no connection, one quiet line at the top of hub pages says which stories still work. Gone again when the connection is back.
- **Update toast**: if Fable Pixels updates while a page is open, a small "Refresh" toast appears (never during a story).
- The puzzle pages (`games`, `crossword`, `word-search`) and `passport` now carry `data-tab`, so the tab bar highlights the right tab without guessing from the file name.
- `sw.js` version bumped so phones pick up the changes.

## Newest: sharper art and a calmer layout

- **Every picture is now vector art** (the Color version of the same Microsoft set). They're sharp on every phone, tablet and Retina screen. The old `.png` pictures in `img/3d/` were replaced by `.svg` files with the same names, so you can delete the old `.png` files from `img/3d/` on GitHub after uploading.
- **The story picture is about a third shorter**, and the start-screen picture is smaller, so the words and choices sit higher on the screen.
- **The ending is one calm column:** Your story, what you earned, Pip's big thought, then what's next. The verse, talk questions and "Ask me" card are behind one "For grown-ups" tap.
- On phones, Pip's text box is roomier and the "Tap a picture" hint no longer covers the counter.

## Newest: polish and game feel (after the publisher review)

- **Privacy page** (`privacy.html`), linked from every page's footer: we collect nothing, and everything stays on the device.
- **Fonts served from our own site** (`fonts/` folder, SIL Open Font License). Fable Pixels now makes no requests to anyone else.
- **Badges mean something:** finishing a story earns one badge for each kind of goodness it explores. During the story, kids "spot" them ("You spotted Courage!").
- **The picture reacts:** sparkles and cheering characters when you choose, a colored glow when you pick a way of knowing, and a celebration at the end. Calm mode uses a soft glow instead.
- **Little sounds:** soft taps and chimes, made in the browser (no audio files). Turn them on or off on a story's start screen or in the grown-ups corner. They're quieter in calm mode.
- **Your story:** the end screen lists every choice the child made, marked "Same as the story," "Your own way," or "Your idea. The Bible doesn't say!"
- "Back to the library" is now "All stories" / "Go Home."

## Newest: three activities for every story

- **What to expect:** every story's start screen now shows how long it is, who you'll get to be, a one-line heads-up about any scary or sad part, and whether calm mode helps. Tap the speaker to hear it.
- **Screens left:** a small counter in the corner of each story picture ("4 more to go", then "Last screen!").
- **Put it in order** (`order.html`, in the Puzzles tab): tap a story's pictures in the order they happened. It has hints and gentle retries, with no timer and no score. Every story's ending links to it, and the Me tab counts them.

## Newest: the app framework

Fable Pixels now works like an app (see `APP-FRAMEWORK.md`):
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
- Every story rewritten in the Fable Pixels storyteller voice (`VOICE.md`).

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
