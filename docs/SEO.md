# Fable Pixels search, AI search and sharing rules (decided Oct 3, 2026)

Every page's `<head>` is written by hand. If a script ever rebuilds pages (for example `site_parts.py`), it must produce exactly what this file describes.

## Who is reading: parents outside, kids inside
- **Parents** read everything outside the app: search results, link previews, share images, the footer, the About page, the install name and llms.txt. Write these in plain words a parent would use: "Interactive Bible stories for kids", "Your child makes the choices, then hears what really happened."
- **Kids** read the app itself. Playful lines like "Pick a story and step inside" belong here only (the Home heading, story start screens).
- Never use "step inside" in a description, share title, share image or alt text. Parents don't search for it, and out of context it doesn't say what the site is.
- Always say the stories stay true to the Bible ("then hears what really happened"). It is the first thing a parent wants to know about an interactive Bible story.

## Page titles (`<title>`)
- **Story pages:** `{Story name}: Interactive Bible Story for Kids`. No "| Fable Pixels" on the end, because Google shows the site name above the result anyway (from the WebSite schema on Home).
  - Use the name people search for, not the in-app title: "The Prodigal Son" (not "The Son Who Came Home"), "Noah’s Ark" (not "Noah’s Big Boat"), "Joseph’s Coat of Many Colors" (not "Joseph, Part 1").
  - The one exception is Christmas, which uses "Interactive Nativity Story for Kids" because people search for "nativity".
- **Every other page:** `{What it is} | Fable Pixels`.
- Keep titles at 60 characters or less where you can, and never more than 66.

## Descriptions (`meta name="description"`)
- 120–160 characters, never more.
- Story pattern: what the child gets to do (start with a verb: Play, Be), then the feeling or theme, then `Read aloud, free.`, then the Bible reference.
- Lead with Bible content. Classic-book worlds (Pooh, Alice, Oz, Sherlock, Aesop) come second.

## Share tags (on every page, right after the canonical link)
`og:site_name` (Fable Pixels), `og:locale`, `og:type`, `og:url` (same as the canonical link), `og:title`, `og:description`, `og:image`, `og:image:type`, `og:image:width` (1200), `og:image:height` (630), `og:image:alt`, `twitter:card` (summary_large_image), `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`.
- **Story share title** = `{Story name}: {the story’s big question}`, for example "Jonah and the Big Fish: Can you run away from God?" The question is what makes a parent tap the link.
- **Share image:** `https://fablepixels.com/img/og/{page}.png`. Home uses `og-image.png`, which the same script makes.
- **Alt text:** `{Story name}: {question} An interactive, read-aloud Bible story for kids from Fable Pixels.`

## Share images (`img/og/`)
- Run `python3 tools/make_share_cards.py` (it also rebuilds the Home card, `og-image.png`) after adding or renaming a story, or after changing a cover colour or picture. Then commit the new PNGs.
- Layout: cream background, the pixel logo with "Fable Pixels", then the eyebrow, title, question and three detail chips, all on one left edge. The story picture sits on its cover gradient in a 400px tile. Everything is in Lexend, the same reading order as the cards on Home.
- Each card uses the story’s own `cover` gradient and `art`, so the shared link looks like the story’s start screen.
- The script prints "TOO TALL" if the text doesn’t fit. If that happens, shorten the question or the title.
- Keep each file under 300 KB, because WhatsApp drops larger preview images.

## Content that crawlers can read without JavaScript
- AI crawlers (GPTBot, ClaudeBot, PerplexityBot) don’t run JavaScript.
- Every story page puts its `<h1>`, the big question and the first "About this story" paragraph inside `<main id="player">`. story-player.js replaces this when the page loads.
- `paths.html` and `order.html` have a static `<h1>` inside their view divs for the same reason.
- Exactly one `<h1>` per page.

## Structured data (JSON-LD)
- **Story pages:** `LearningResource` with the URL, description, share image, ages (`educationalLevel` plus `typicalAgeRange`), `timeRequired`, the Bible reference (`about` and `isBasedOn`), and these accessibility features: `synthesizedSpeech` (read-aloud uses the browser voice; never claim `audioDescription`), `readingOrder`, `largePrint`, `highContrastDisplay` and `displayTransformability`. Story pages also get a `BreadcrumbList` (Home › Stories › story).
- **Publisher everywhere:** `{"@type":"NGO","@id":"https://fablepixels.com/about.html#org","name":"Hope for Americans"}`. The full NGO record (Flagstaff, AZ, with logo) is on Home and About. When Hope for Americans gets its own website, change its `url` there.
- **Home:** a `WebSite` record (`@id` …/#website, alternate names "Fable Pixels" and "Fable Pixels Bible Stories") and an `ItemList` of all stories.

## Sitemap, robots and llms.txt
- `sitemap.xml`: every public page, with `lastmod` and its share image. Bump `lastmod` when a page changes.
- `robots.txt` lets crawlers in everywhere except `/docs/` and `/tools/`.
- `llms.txt`: a plain summary of the site and every story, for AI assistants. Add a line when you add a story.
- After changing `sw.js` or any page, bump `VERSION` in `sw.js` so returning visitors get the new files.

## After deploying
To make sites drop old cached previews, paste one story link into the Facebook Sharing Debugger and the LinkedIn Post Inspector.


## Oct 6, 2026: SEO + GEO review (what changed and the rules going forward)

### Spanish is now findable
- **`/es/` is the Spanish front door** (`es/index.html`, built by `tools/make_es_landing.py`): Spanish title, description and intro, all 40 stories as links, a “Para los adultos” section. It uses `<base href="/">` because it lives in a folder.
- **`?lang=es` / `?lang=en` on any URL** sets both the kids' and the grown-ups' language (story-kit.js). Story pages keep one canonical (the English URL); the `?lang=` links are for people, not for indexing.
- **hreflang:** Home and `/es/` point at each other (`en`, `es`, `x-default` → Home), in the `<head>` and in `sitemap.xml`.
- Every footer has an “En español” link to `/es/`. Every story page has a “Jugar en español” pill (it flips to “Play in English” when the story is in Spanish).
- Schema: stories and puzzles are `inLanguage: ["en","es"]`.

### Answer-first content (GEO: what AI assistants quote)
- **Every story page** now has, under “For grown-ups”: **“If your child asks: …”** with the honest answer, and **“What the Bible says”** (a `<details>` that crawlers read). Same text as the in-app grown-up note; in Spanish mode it shows the Spanish note.
- **`llms.txt`** now has: Spanish, how the stories are made (source, fidelity, Lord/Señor, storybook worlds kept apart), and **Common questions** (free, ages, Spanish, neurodivergent design, which church, offline).
- **`llms-full.txt`** (new): every story's grown-up note, English then Spanish. Regenerate when a note changes.
- **Puzzle hubs and Paths** have crawler text: a plain paragraph plus a list of every story they cover, inside `<div class="seo-only">`. It shows only without JavaScript (`html.fp-js .seo-only{display:none}`), because the app replaces it with the same content as cards.
- Puzzles have their own `LearningResource` schema (Game / Puzzle / Activity, ages, both languages).

### Fixes
- 11 meta descriptions trimmed to 160 characters or less (og/twitter copies too).
- Breadcrumb “Play” → “Puzzles” (7 pages), matching the tab.
- “Every line read aloud · No timers… · Saved on this device only” removed from 40 story panels (the say-what-it-is rule).
- Internal notes (`UPGRADE-NOTES.md`, `HANDOFF.md`, `VOICE.md`, …) moved from the site root into `/docs/` (blocked in robots.txt). **Delete the old root copies on GitHub**, because the web uploader never deletes files.
- `sitemap.xml`: every `lastmod` is 2026-10-06; `/es/` added.

### Read-aloud in search text (rule updated)
Parents search for “read-aloud Bible stories,” and every page now has hear buttons. Search text may say “read aloud.” The voice still never starts on its own.
