# FablePixels search, AI search and sharing rules (decided Oct 3, 2026)

Every page's `<head>` is written by hand. If a script ever rebuilds pages (for example `site_parts.py`), it must produce exactly what this file describes.

## Who is reading: parents outside, kids inside
- **Parents** read everything outside the app: search results, link previews, share images, the footer, the About page, the install name and llms.txt. Write these in plain words a parent would use: "Interactive Bible stories for kids", "Your child makes the choices, then hears what really happened."
- **Kids** read the app itself. Playful lines like "Pick a story and step inside" belong here only (the Home heading, story start screens).
- Never use "step inside" in a description, share title, share image or alt text. Parents don't search for it, and out of context it doesn't say what the site is.
- Always say the stories stay true to the Bible ("then hears what really happened"). It is the first thing a parent wants to know about an interactive Bible story.

## Page titles (`<title>`)
- **Story pages:** `{Story name}: Interactive Bible Story for Kids`. No "| FablePixels" on the end, because Google shows the site name above the result anyway (from the WebSite schema on Home).
  - Use the name people search for, not the in-app title: "The Prodigal Son" (not "The Son Who Came Home"), "Noah’s Ark" (not "Noah’s Big Boat"), "Joseph’s Coat of Many Colors" (not "Joseph, Part 1").
  - The one exception is Christmas, which uses "Interactive Nativity Story for Kids" because people search for "nativity".
- **Every other page:** `{What it is} | FablePixels`.
- Keep titles at 60 characters or less where you can, and never more than 66.

## Descriptions (`meta name="description"`)
- 120–160 characters, never more.
- Story pattern: what the child gets to do (start with a verb: Play, Be), then the feeling or theme, then `Read aloud, free.`, then the Bible reference.
- Lead with Bible content. Classic-book worlds (Pooh, Alice, Oz, Sherlock, Aesop) come second.

## Share tags (on every page, right after the canonical link)
`og:site_name` (FablePixels), `og:locale`, `og:type`, `og:url` (same as the canonical link), `og:title`, `og:description`, `og:image`, `og:image:type`, `og:image:width` (1200), `og:image:height` (630), `og:image:alt`, `twitter:card` (summary_large_image), `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`.
- **Story share title** = `{Story name}: {the story’s big question}`, for example "Jonah and the Big Fish: Can you run away from God?" The question is what makes a parent tap the link.
- **Share image:** `https://fablepixels.com/img/og/{page}.png`. Home uses `og-image.png`, which the same script makes.
- **Alt text:** `{Story name}: {question} An interactive, read-aloud Bible story for kids from FablePixels.`

## Share images (`img/og/`)
- Run `python3 tools/make_share_cards.py` (it also rebuilds the Home card, `og-image.png`) after adding or renaming a story, or after changing a cover colour or picture. Then commit the new PNGs.
- Layout: cream background, the pixel logo with "FablePixels", then the eyebrow, title, question and three detail chips, all on one left edge. The story picture sits on its cover gradient in a 400px tile. Everything is in Lexend, the same reading order as the cards on Home.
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
- **Home:** a `WebSite` record (`@id` …/#website, alternate names "Fable Pixels" and "FablePixels Bible Stories") and an `ItemList` of all stories.

## Sitemap, robots and llms.txt
- `sitemap.xml`: every public page, with `lastmod` and its share image. Bump `lastmod` when a page changes.
- `robots.txt` lets crawlers in everywhere except `/docs/` and `/tools/`.
- `llms.txt`: a plain summary of the site and every story, for AI assistants. Add a line when you add a story.
- After changing `sw.js` or any page, bump `VERSION` in `sw.js` so returning visitors get the new files.

## After deploying
To make sites drop old cached previews, paste one story link into the Facebook Sharing Debugger and the LinkedIn Post Inspector.
