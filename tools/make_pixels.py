#!/usr/bin/env python3
"""Make pixels.js, the colour-by-number pictures for the Pixel painter.

Every picture is shrunk from a real story icon in img/3d/ (Microsoft Fluent Emoji, MIT),
so the painter uses the same art as the rest of FablePixels.

Run from anywhere:  python3 tools/make_pixels.py
Needs: pip install pillow

To add a picture: add a line to PICTURES below and run this again. Icons with a lot of
fine detail (faces, thin wings) go mushy at 20x20, so check the result in the painter.
"""
import os, json
from collections import Counter
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def P(*a): return os.path.join(ROOT, *a)

N = 20   # cells across
K = 5    # colours per picture (small kids: keep it 6 or fewer)

# icon file (img/3d/<icon>.png), title, story id in stories.js, Pip's line, canvas colour behind the grid
PICTURES = [
    ("ark",      "Noah’s big boat",     "noah",           "Two of every animal, safe and dry.",                 "#E3F1FF"),
    ("rainbow",  "The rainbow",         "noah",           "God’s promise, painted across the sky.",             "#EAF6FF"),
    ("ewe",      "The lost sheep",      "lost-sheep",     "One out of a hundred, and the shepherd went looking.", "#E6F4E8"),
    ("star",     "The star",            "christmas",      "The wise men followed it all the way to Bethlehem.",  "#E4E7FF"),
    ("manger",   "The manger",          "christmas",      "A bed of hay for a brand-new baby.",                  "#FFF1DA"),
    ("heart",    "A kind heart",        "good-samaritan", "The Samaritan stopped. Would you?",                   "#FFE9F0"),
    ("boat",     "The storm boat",      "storm",          "Jesus said “Be still,” and the wind stopped.",       "#E3F1FF"),
    ("fish",     "Jonah’s fish",        "jonah",          "Three days inside, then out he came.",               "#E0F3FA"),
    ("crown",    "The queen’s crown",   "esther",         "Esther wore it, and still spoke up.",                "#F3EAFF"),
    ("seedling", "The mustard seed",    "mustard-seed",   "The tiniest seed grows into the biggest tree.",      "#EAF7E6"),
    ("bush",     "The burning bush",    "moses",          "On fire, but it never burned up.",                   "#FFF0DE"),
    ("camel",    "The wise men’s camel","christmas",      "A long walk under one bright star.",                 "#FFF4DD"),
    ("sun",      "A brand-new day",     "easter",         "The stone was rolled away by sunrise.",              "#FFF8E0"),
    ("gift",     "Joseph’s gift",       "joseph-1",       "A coat of many colours, from a father who loved him.","#FDE8F3"),
]

def grid(icon):
    im = Image.open(P("img", "3d", icon + ".png")).convert("RGBA")
    im = im.crop(im.getbbox())
    w, h = im.size; s = max(w, h)
    sq = Image.new("RGBA", (s, s), (0, 0, 0, 0)); sq.paste(im, ((s - w) // 2, (s - h) // 2))
    sm = sq.resize((N, N), Image.LANCZOS); px = sm.load()
    pts = [(x, y) for y in range(N) for x in range(N) if px[x, y][3] >= 110]
    rgb = Image.new("RGB", (len(pts), 1)); rgb.putdata([px[x, y][:3] for x, y in pts])
    q = rgb.quantize(colors=K, method=Image.MEDIANCUT, kmeans=3)
    pal = q.getpalette()[:K * 3]; idx = list(q.getdata())
    g = {pt: i for pt, i in zip(pts, idx)}
    # smoothing: a cell takes the colour most of its neighbours have, so regions are blobby and easy to paint
    for _ in range(2):
        ng = {}
        for (x, y), i in g.items():
            nb = [g[(x + dx, y + dy)] for dx in (-1, 0, 1) for dy in (-1, 0, 1) if (x + dx, y + dy) in g]
            top = Counter(nb).most_common(1)[0]
            ng[(x, y)] = top[0] if top[1] >= 5 else i
        g = ng
    used = sorted(set(g.values())); remap = {old: n + 1 for n, old in enumerate(used)}
    colors = {str(remap[i]): "#%02X%02X%02X" % tuple(pal[i * 3:i * 3 + 3]) for i in used}
    rows = [["."] * N for _ in range(N)]
    for (x, y), i in g.items(): rows[y][x] = str(remap[i])
    return colors, ["".join(r) for r in rows]

# Hand-drawn pictures: used instead of the downsampled emoji when a small grid reads poorly.
HAND = {
    "ark": ({"1": "#C0563B", "2": "#E2B07E", "3": "#5B3A29", "4": "#8D552C", "5": "#4FA3E0"}, ["....................", "....................", ".........11.........", "........1111........", ".......111111.......", "......11111111......", ".....1111111111.....", "....111111111111....", ".....2222222222.....", ".....2332233223.....", ".....2332233223.....", ".....2222222222.....", "44444444444444444444", ".422222222222222224.", "..4444444444444444..", "...44444444444444...", "55555555555555555555", ".55..555..555..555..", "....................", "...................."]),
}

def main():
    out = []
    for icon, title, story, hint, canvas in PICTURES:
        colors, rows = HAND[icon] if icon in HAND else grid(icon)
        out.append({"id": icon, "title": title, "story": story, "hint": hint, "canvas": canvas, "art": "img/3d/%s.png" % icon, "colors": colors, "rows": rows})
    js = ("/* Fable Pixels — Pixel painter pictures. GENERATED by tools/make_pixels.py from img/3d/ (Fluent Emoji, MIT).\n"
          "   Don't edit by hand: add to PICTURES in the tool and run it again. */\n"
          "var PIXELS = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
    open(P("pixels.js"), "w", encoding="utf-8").write(js)
    print(len(out), "pictures written to pixels.js")

if __name__ == "__main__":
    main()
