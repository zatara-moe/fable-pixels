#!/usr/bin/env python3
"""Make the 1200x630 share image (og:image) for every FablePixels page.

Run from anywhere:  python3 tools/make_share_cards.py
Needs: pip install playwright && playwright install chromium

Story cards read stories.js (cover gradient, art, question, ref, minutes) and the
story page itself (its <h1> and "educationalLevel" ages). Hub cards come from HUBS below.
Writes img/og/<page>.png, plus og-image.png for Home.
See docs/SEO.md for the rules every page follows.
"""
import os, re, html
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE=ROOT
def P(*a): return os.path.join(ROOT,*a)

# eyebrow, title, sentence, chips, art (img/3d/<art>.png), gradient start, gradient end
HUBS={'stories.html': ('Every story',
                  'All Bible stories',
                  'Every story read aloud. Kids make the choices.',
                  ['19 stories', 'Ages 4–12', 'Read aloud'],
                  'book',
                  '#E6E8FF',
                  '#8A90DC'),
 'paths.html': ('Guided journeys',
                'Paths',
                'A few stories that belong together, one step at a time.',
                ['Christmas', 'Easter', 'Brave hearts'],
                'footprints',
                '#E0F5D6',
                '#7CC46E'),
 'games.html': ('Puzzles and games',
                'Bible puzzles and games',
                'Word searches, crosswords and story order games.',
                ['New puzzle daily', 'No sign-up', 'Free'],
                'puzzle',
                '#FFF1C9',
                '#E2B55A'),
 'word-search.html': ('Puzzles',
                      'Word search',
                      'Find the words from Bible stories and classic books.',
                      ['3 levels', 'Big clear letters', 'Free'],
                      'w-magnify',
                      '#D6EBFF',
                      '#6F95D4'),
 'crossword.html': ('Puzzles',
                    'Crossword',
                    'Every clue teaches a piece of the story.',
                    ['Check and reveal help', 'Unlimited', 'Free'],
                    'bulb',
                    '#FFE3C2',
                    '#E8935A'),
 'who-said-it.html': ('Listening game',
                'Who said it?',
                'Hear a line from a story, then tap who said it.',
                ['Read aloud', 'No timer', 'Free'],
                'ear',
                '#EDE7FF',
                '#B49AE6'),
 'pixels.html': ('Colour by number',
                'Pixel painter',
                'Paint the numbers until the picture appears.',
                ['New picture daily', 'No timer', 'Free'],
                'sparkles',
                '#FFF4DD',
                '#F4C65C'),
 'find-it.html': ('Story game',
                'I Spy',
                'Pip asks you to find someone in the story picture. Tap it!',
                ['No timer', 'No score', 'Free'],
                'eye',
                '#E3F6EC',
                '#7FC79B'),
 'build.html': ('Make something',
                'Build a scene',
                'Drag a story’s people onto the picture and make it yours.',
                ['No wrong answers', 'Prints', 'Free'],
                'sparkles',
                '#FFE9F3',
                '#E88BB4'),
 'order.html': ('Story game',
                'Put it in order',
                'Tap the pictures in the order they happened.',
                ['No timer', 'No score', 'Free'],
                'ladder',
                '#F3E1FF',
                '#C98BD8'),
 'feelings.html': ('Big feelings',
                   'How are you feeling?',
                   'Pick a feeling. Find a story that fits, and one calm thing to try.',
                   ['Scared', 'Sad', 'Angry'],
                   'hugface',
                   '#FFE0E8',
                   '#F2B266'),
 'timeline.html': ('Bible timeline',
                   'Where each story fits',
                   'From Noah to the first Easter, in order.',
                   ['For kids', 'Read aloud', 'Free'],
                   'hourglass',
                   '#ECE3FF',
                   '#8FB3E8'),
 'ways.html': ('Ways of knowing',
               '8 ways to know',
               'See it, remember it, feel it, trust it, and more, through Bible stories.',
               ['Theory of knowledge', 'For kids', 'Free'],
               'eye',
               '#D9F2CF',
               '#7CC271'),
 'grown-ups.html': ('For parents and caregivers',
                    'Grown-ups corner',
                    'See the choices your child made, and get a question to talk about.',
                    ['Read-aloud settings', 'Calm mode', 'Wide letters'],
                    'hearthands',
                    '#FFD3C2',
                    '#E8836B'),
 'about.html': ('About us',
                'Interactive Bible stories',
                'Read aloud, free, and built for every kind of mind.',
                ['No ads', 'No sign-ups', 'Nonprofit'],
                'sparkles',
                '#ECE3FF',
                '#9C8FD8'),
 'me.html': ('My page',
             'Badges and stamps',
             'Everything you have finished, saved on your own device.',
             ['No sign-up', 'Private', 'Free'],
             'trophy',
             '#FFF1C9',
             '#E2B55A'),
 'passport.html': ('My passport',
                   'Collect a stamp for every story',
                   'Finish a puzzle to earn that story’s stamp.',
                   ['No sign-up', 'Saved on your device', 'Free'],
                   'compass',
                   '#D6EBFF',
                   '#9C8FD8'),
 'privacy.html': ('Privacy',
                  'We collect nothing',
                  'No accounts, no ads, no tracking. Progress stays on your device.',
                  ['No accounts', 'No ads', 'No tracking'],
                  'lock',
                  '#E0F5D6',
                  '#7CC46E')}

def stories():
    src=open(P("stories.js"),encoding="utf-8").read()
    out={}
    for m in re.finditer(r'\n  "([a-z0-9-]+)": \{(.*?)\n  \}',src,re.S):
        b=m.group(2); g=lambda k:(re.search(k+r':"([^"]*)"',b) or [None,None])[1]
        if not g("page"): continue
        page=g("page"); h=open(P(page),encoding="utf-8").read()
        name=html.unescape(re.search(r'<main id="player"[^>]*>.*?<h1>(.*?)</h1>',h,re.S).group(1))
        ages=re.search(r'"educationalLevel": "([^"]+)"',h).group(1)
        cov=re.findall(r'#[0-9A-Fa-f]{6}',g("cover"))
        out[page]=dict(eyebrow="Interactive Bible story · "+g("ref"),title=name,sentence=g("q"),
            details=[re.search(r'minutes:(\d+)',b).group(1)+" min · "+ages,"Read aloud","Free, no ads"],
            art=re.search(r'IMG\("([^"]+)"\)',b).group(1),c1=cov[0],c2=cov[1])
    return out

PX=['#F4845F','#FFD66B','#8FC08A','#7FB0EE','#C99BE0','#F4A6C8','#FFD66B','#8FC08A','#7FB0EE']
def card(eyebrow,title,sentence,details,art,c1,c2):
    e=html.escape
    px=''.join(f'<i style="background:{c}"></i>' for c in PX)
    chips=''.join(f'<span>{e(d)}</span>' for d in details)
    tsize=76 if len(title)<=22 else 64 if len(title)<=32 else 56
    return f'''<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="file://{SITE}/fonts/fonts.css"><style>
*{{box-sizing:border-box;margin:0}}
body{{width:1200px;height:630px;background:#FDF6EC;font-family:Lexend,sans-serif;color:#2A2140;display:flex;align-items:center;padding:0 72px 0 80px;gap:56px;overflow:hidden}}
.l{{flex:1;display:flex;flex-direction:column;gap:22px}}
.brand{{display:flex;align-items:center;gap:12px;font-weight:600;font-size:26px;color:#6B4FD8}}
.px{{display:grid;grid-template-columns:repeat(3,10px);gap:3px}} .px i{{width:10px;height:10px;border-radius:3px}}
.eb{{font-size:24px;font-weight:600;color:#5A4E78;margin-top:6px}}
h1{{font-weight:700;font-size:{tsize}px;line-height:1.08;letter-spacing:-.5px}}
p{{font-size:32px;line-height:1.3;color:#3D3358}}
.ch{{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}}
.ch span{{font-size:21px;font-weight:500;background:#fff;border:2px solid #DCD3F5;border-radius:999px;padding:7px 18px}}
.tile{{width:400px;height:400px;flex:none;border-radius:40px;background:linear-gradient(135deg,{c1} 0%,{c2} 100%);display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px rgba(42,33,64,.12)}}
.tile img{{width:240px;height:240px;filter:drop-shadow(0 10px 14px rgba(42,33,64,.18))}}
</style></head><body><div class="l">
<div class="brand"><img src="file://{SITE}/logo.svg" width="44" height="44" alt="">FablePixels</div>
<div class="eb">{e(eyebrow)}</div><h1>{e(title)}</h1><p>{e(sentence)}</p><div class="ch">{chips}</div></div>
<div class="tile"><img src="file://{SITE}/img/3d/{art}.png"></div></body></html>'''


def home_card():
    """Home share card (og-image.png): the brand line with four story pictures."""
    px="".join(f'<i style="background:{c}"></i>' for c in PX)
    tiles="".join(f'<div class="t" style="background:{bg}"><img src="file://{SITE}/img/3d/{a}.png"></div>'
                  for a,bg in [("lion","#EDE6FF"),("whale","#FFE07D"),("ewe","#DDEFE3"),("rainbow","#FFE1D6")])
    return f'''<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="file://{SITE}/fonts/fonts.css"><style>
*{{box-sizing:border-box;margin:0}}
body{{width:1200px;height:630px;background:#FDF6EC;font-family:Lexend,sans-serif;color:#2A2140;display:flex;align-items:center;padding:0 80px;gap:48px;overflow:hidden}}
.l{{flex:1;display:flex;flex-direction:column;gap:24px}}
.brand{{display:flex;align-items:center;gap:12px;font-weight:600;font-size:28px;color:#6B4FD8}}
.px{{display:grid;grid-template-columns:repeat(3,11px);gap:3px}} .px i{{width:11px;height:11px;border-radius:3px}}
h1{{font-weight:700;font-size:68px;line-height:1.08;letter-spacing:-.5px}}
p{{font-size:31px;line-height:1.35;color:#3D3358}}
.g{{display:grid;grid-template-columns:170px 170px;gap:22px;flex:none}}
.t{{width:170px;height:170px;border-radius:32px;display:flex;align-items:center;justify-content:center}}
.t img{{width:128px;height:128px;filter:drop-shadow(0 8px 10px rgba(42,33,64,.15))}}
</style></head><body><div class="l"><div class="brand"><img src="file://{SITE}/logo.svg" width="44" height="44" alt="">FablePixels</div>
<h1>Interactive Bible stories for kids</h1>
<p>Your child makes the choices,<br>then hears what really happened.<br>Read aloud. Free, no ads.</p></div>
<div class="g">{tiles}</div></body></html>'''

def main():
    jobs=stories()
    for p,(eb,t,s,det,art,c1,c2) in HUBS.items():
        jobs[p]=dict(eyebrow=eb,title=t,sentence=s,details=det,art=art,c1=c1,c2=c2)
    os.makedirs(P("img","og"),exist_ok=True)
    tmp=P("img","og","_card.html")
    with sync_playwright() as pw:
        b=pw.chromium.launch(); pg=b.new_page(viewport={"width":1200,"height":630})
        for p,j in jobs.items():
            open(tmp,"w",encoding="utf-8").write(card(j["eyebrow"],j["title"],j["sentence"],j["details"],j["art"],j["c1"],j["c2"]))
            pg.goto("file://"+tmp); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(150)
            if pg.evaluate("document.body.scrollHeight>630"): print("TOO TALL, shorten the text:",p)
            pg.screenshot(path=P("img","og",p.replace(".html",".png")))
        open(tmp,"w",encoding="utf-8").write(home_card())
        pg.goto("file://"+tmp); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(150)
        if pg.evaluate("document.body.scrollHeight>630"): print("TOO TALL: home card")
        pg.screenshot(path=P("og-image.png"))
        b.close()
    os.remove(tmp)
    print(len(jobs),"share cards written to img/og/")

if __name__=="__main__": main()
