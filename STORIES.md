# Writing FablePixels stories

How the story mode works, and how to add a story without touching any code.

## The model in one line

**Choose first, then see what really happened, and look at it more than one way.**

Every story is a short run of screens (scenes). There are two kinds:

| Scene type | What the child does | What they get |
|---|---|---|
| **choice** | Picks what *they* would do (2 big picture buttons) | A gentle reveal of what the Bible character did, and a character badge |
| **lens** | Picks a **way of knowing** (Theory of Knowledge) | A card: **what it shows you** and **what it can miss** |

Mix them. A good story is 6–10 screens with 4–7 choices and 2–4 lens moments.
Two or three choices should put the child in **someone else's place** ("Now YOU are the priest!").

## Adding a story (no coding needed)

1. **`stories.js`**: copy the `"lost-sheep"` block (the shortest), paste it under the last story, and give it a new id, e.g. `"mustard-seed"`.
2. Fill in `page`, `title`, `q` (the hook question), `ref`, `theme`, `art`, `cover`, `minutes`, `freescripture`, `verse`, `acts`, `scenes`, `noticed`, `bigIdea`, `talk`.
3. Add the id to `STORY_ORDER` near the bottom of `stories.js` (and remove it from `COMING_SOON` if it was there).
4. **Make the page**: copy `lost-sheep.html`, rename it to match `page`, then change the title, description, canonical URL, `window.FP_STORY = "…"`, and the "About this story" text.
5. Add the page to `sitemap.xml`.

That's it. The library, passport, badges and grown-ups corner pick it up automatically.

## Writing rules (for kids, dyslexic readers and ADHD)

- **About 20 words per line.** One idea per screen. Read every line out loud as you write it.
- **Exactly 2 choices**, each 2–6 words, each with its own picture.
- **Never "wrong."** The reveal says what the character did: "Jonah stayed quiet too, at first" or "The real sailors tried rowing first."
- **When the Bible doesn't say**, set `taken: null` and say so: "Jesus' story doesn't tell us!"
- **Every lens has a blind spot.** `misses` is the heart of Theory of Knowledge. Never skip it.
- **Plain words, no italics, no all-caps.** Curly apostrophes (’) are fine.
- **Scary moments**: add `calmHide:true` to scary pictures and a gentler `calmLine` where needed. Calm mode uses them.
- **Key verse**: copy it word for word from the BSB (freescripture.org/bsb/ or biblehub.com/bsb/). Never paraphrase inside quotation marks.
- **Grown-up question** (`grownAsk`) on every scene: open, no right answer implied.

## The 8 ways of knowing (lens keys)

| Key | Kid name | TOK name |
|---|---|---|
| `sense` | See it | Sense perception |
| `memory` | Remember it | Memory |
| `reason` | Think it through | Reason |
| `language` | Name it | Language |
| `emotion` | Feel it | Emotion |
| `faith` | Trust it | Faith |
| `imagination` | Imagine it | Imagination |
| `intuition` | Gut feeling | Intuition |

Colors and names match CONTENT-MAP.md, so MOEx can use the same spec.

## Badges (trait keys)

`mercy`, `courage`, `honesty`, `humility`, `loyalty`, `restraint` (shown as "Self-control").

## Pictures

Story art is Microsoft's **Fluent 3D Emoji** (MIT license), saved in `img/3d/`. To add one:
find it at github.com/microsoft/fluentui-emoji (folder `assets/<Name>/3D/`), download the PNG,
rename it to a short lowercase name (e.g. `camel.png`), and upload it to `img/3d/`.
For people, use the **Medium** skin-tone version. Never picture God as a person (we use sparkles),
and we don't picture Jesus; Pip the dove tells his stories.

### Scene prop format

```js
{ img:IMG("whale"), x:50, y:56, s:270, name:"The big fish" }
```

`x` and `y` are where the center sits, as a percent of the scene (0–100). `s` is the size
(90 = small, 150 = medium, 230+ = star of the scene). `name` is read aloud when tapped.

## Where things are saved (on the device only)

| Key | What |
|---|---|
| `fp_riders` | Players on this device (shared with the puzzles) |
| `fp_stories` | Each player's progress, choices and lenses per story |
| `fp_settings` | Read aloud, wider letters, calm mode, Bible references, stopping point |
| `fp_passport` | Puzzle stamps, plus `story:<id>` stamps |
