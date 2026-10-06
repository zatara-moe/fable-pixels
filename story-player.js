/* ============================================================
   FABLE PIXELS — STORY PLAYER
   Plays one story from stories.js inside <div id="player">.
   The page sets window.FP_STORY = "<story id>" before loading.
   Needs: stories.js, story-kit.js (and engine.js for passport stamps).
   ============================================================ */
(function () {
  var ID = window.FP_STORY, S = (typeof STORIES !== "undefined") ? STORIES[ID] : null;
  var root = document.getElementById("player");
  if (!S || !root) { if (root) root.innerHTML = '<p class="empty-k">This story could not load. <a href="index.html">Go Home</a></p>'; return; }
  var esc = FP.esc, W = FP.wordsHTML;
  function endDot(t) { return /[.!?…]$/.test(t) ? t : t + "."; }
  /* Spanish for grown-ups (es.js): E holds this story's notes; kids' words stay English */
  var E = FP.esStory ? FP.esStory(ID) : null, T = FP.T || function (x) { return x; }, BK = FP.books || function (x) { return x; };
  function ref(r) { return E ? BK(r) : r; }
  /* Spanish for kids (es-kids/*.js, merged into S before this runs): K translates the kids' interface */
  var KS = !!S.esKids, K = FP.K || function (x) { return x; };
  function kref(r) { return KS && FP.kidBooks ? FP.kidBooks(r) : r; }
  var N = S.scenes.length;
  var ICON = {
    home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A2140" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7 M5 10v10h14V10"/></svg>',
    speak: '<svg viewBox="0 0 24 24" fill="none" stroke="#3A2E8C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z M16 9a4 4 0 0 1 0 6 M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>'
  };

  /* ---------- state ---------- */
  var st = { screen: "cover", i: 0, phase: "ask", picks: {}, lenses: {}, open: null, tappedOnce: false, more: {} };
  var saved = FP.progress(ID);

  function save(done) {
    FP.saveProgress(ID, { i: st.i, phase: st.phase, picks: st.picks, lenses: st.lenses, done: !!done || !!(saved && saved.done) });
    saved = FP.progress(ID);
  }
  /* ---------- paths and the Bible timeline (app.js + stories.js) ---------- */
  var PID = (FP.currentPath ? FP.currentPath() : null);
  var PATHX = (PID && FP.path) ? FP.path(PID) : null;
  if (PATHX && PATHX.P.stories.indexOf(ID) < 0) PATHX = null;
  function pathNoteHTML() {
    if (!PATHX) return "";
    var n = PATHX.P.stories.indexOf(ID) + 1;
    return '<a class="path-note" href="paths.html?p=' + PATHX.P.id + '"><img src="' + PATHX.P.img + '" alt="">Path: ' + esc(PATHX.P.title) + ' · story ' + n + ' of ' + PATHX.total + '</a>';
  }
  function whereHTML() {
    if (typeof ERAS === "undefined" || !S.era) return "";
    var k = -1, bars = ERAS.map(function (E, i) { if (E.id === S.era) k = i; return '<span' + (E.id === S.era ? ' class="on"' : '') + '></span>'; }).join("");
    if (k < 0) return "";
    return '<a href="timeline.html#' + S.era + '" style="display:block;max-width:420px;text-decoration:none;color:var(--k-ink2);font-size:15px">' +
      '<span>Where it fits in the Bible: <b>' + esc(ERAS[k].name) + '</b></span><span class="where">' + bars + '</span></a>';
  }
  /* what comes after this story on its path (the first unfinished one after it, else the first unfinished at all) */
  function pathNext() {
    if (!PATHX) return null;
    var P = PATHX.P, at = P.stories.indexOf(ID), after = P.stories.slice(at + 1).concat(P.stories.slice(0, at));
    for (var i = 0; i < after.length; i++) { var pr = FP.progress(after[i]); if (!(pr && pr.done)) return after[i]; }
    return null;
  }
  /* "What to expect": who you'll be, a heads-up, and whether calm mode helps. Read aloud on request. */
  function rolesOf() {
    var out = [];
    S.scenes.forEach(function (sc) {
      if (!sc.pov || !/^(Now YOU are |¡Ahora TÚ eres )/.test(sc.pov)) return;
      var r = sc.pov.replace(/^Now YOU are /, "").replace(/^¡Ahora TÚ eres /, "").replace(/!$/, "");
      if (/ again$/.test(r) || /^todavía /.test(r) || out.indexOf(r) >= 0) return;
      out.push(r);
    });
    return out;
  }
  function calmHelps() { return S.scenes.some(function (sc) { return sc.calmLine || (sc.props || []).some(function (p) { return p.calmHide; }); }); }
  function previewText() {
    var r = rolesOf();
    if (KS) {
      var e = "Esto es lo que vas a encontrar. Esta historia tiene " + N + " pantallas y dura unos " + S.minutes + " minutos. ";
      if (r.length) e += "Vas a ser " + r.join(", ") + ". ";
      if (S.heads) e += "Aviso: " + S.heads + " ";
      if (calmHelps()) e += "El modo tranquilo hace más suaves las partes que asustan.";
      return e;
    }
    var t = "Here’s what to expect. This story has " + N + " screens and takes about " + S.minutes + " minutes. ";
    if (r.length) t += "You’ll get to be " + r.join(", ") + ". ";
    if (S.heads) t += "Heads up: " + S.heads + " ";
    if (calmHelps()) t += "Calm mode makes the scary parts gentler.";
    return t;
  }
  function previewHTML() {
    var r = rolesOf();
    return '<div class="preview" id="preview"><div class="pv-head"><span class="pv-t">What to expect</span>' +
        '<button class="round" data-act="hear-preview" aria-label="Hear what to expect" style="width:44px;height:44px">' + ICON.speak + '</button></div>' +
      '<div class="pv-row"><span class="pv-k">How long</span><span>' + N + ' screens · about ' + S.minutes + ' minutes</span></div>' +
      (r.length ? '<div class="pv-row"><span class="pv-k">You’ll be</span><span class="pv-roles">' + r.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join("") + '</span></div>' : '') +
      (S.heads ? '<div class="pv-row"><span class="pv-k">Heads up</span><span>' + esc(S.heads) + '</span></div>' : '') +
      (calmHelps() ? '<div class="pv-row"><span class="pv-k">Calm mode</span><span>Makes the scary parts gentler. You can turn it on below.</span></div>' : '') +
      '</div>';
  }
  function calm() { return FP.settings().calm; }
  function scene() { return S.scenes[st.i]; }
  /* older-kids mode (ages 10–12): OLDER[id].scenes[i] can replace line / why / noticed */
  function older() { return !KS && !!FP.settings().older && typeof OLDER !== "undefined" && !!OLDER[ID]; }
  function oldOf(sc) { if (!older()) return {}; return OLDER[ID].scenes[S.scenes.indexOf(sc)] || {}; }
  function lineOf(sc) { var o = oldOf(sc); if (o.line) return o.line; return (calm() && sc.calmLine) ? sc.calmLine : sc.line; }
  function whyOf(sc) { return oldOf(sc).why || sc.why; }
  function noticedOf() { return (older() && OLDER[ID].noticed) || S.noticed; }
  /* character traits spotted so far in this play-through (badges are earned when you finish) */
  function spotted() { var out = []; S.scenes.forEach(function (sc, i) { if (sc.type === "choice" && st.picks[i] != null && out.indexOf(sc.trait) < 0) out.push(sc.trait); }); return out; }
  function badgeCount() { return spotted().length; }
  /* a little burst of sparkles in the picture (skipped in calm mode and for reduced motion) */
  function burstHTML(color) {
    if (calm()) return '<div class="glow-pulse" style="--gc:' + (color || '#FFE07D') + '"></div>';
    var h = '<div class="burst" aria-hidden="true">';
    for (var i = 0; i < 10; i++) h += '<img src="img/3d/' + (i % 2 ? 'sparkles' : 'star') + '.png" alt="" style="--a:' + (i * 36) + 'deg;--d:' + (60 + (i % 3) * 25) + 'px;animation-delay:' + (i % 3) * 0.04 + 's">';
    return h + '</div>';
  }

  /* ---------- shared bits ---------- */
  function toolsHTML() {
    var s = FP.settings();
    return '<button class="pill' + (s.wide ? ' on' : '') + '" data-act="wide" aria-pressed="' + s.wide + '" aria-label="Wider letters"><span class="aa">Aa</span><span>' + (s.wide ? 'Wide letters' : 'Normal letters') + '</span></button>' +
      '<button class="pill' + (s.read ? ' on' : '') + '" data-act="read" aria-pressed="' + s.read + '" aria-label="Read aloud"><img src="img/3d/speaker.png" alt=""><span>' + (s.read ? 'Read aloud on' : 'Read aloud off') + '</span></button>' +
      '<button class="pill' + (s.calm ? ' on' : '') + '" data-act="calm" aria-pressed="' + !!s.calm + '"><img src="img/3d/seedling.png" alt=""><span>' + (s.calm ? 'Calm mode on' : 'Calm mode off') + '</span></button>';
  }

  function bfRow(k, v, act, btn) {
    return '<div class="bf-row"><span class="bf-k">' + esc(k) + '</span><span class="bf-v">' + esc(v) + '</span><button class="btn-soft bf-b" data-act="' + act + '">' + esc(btn) + '</button></div>';
  }
  /* Start-screen banner style (design review, Oct 2026):
     "tile" = near-square tile with the story picture (default)
     "thin" = slim band in the story's colour, no picture */
  var COVER_STYLE = "tile";
  document.documentElement.classList.add("cover-" + COVER_STYLE);
  /* ---------- COVER ---------- */
  function renderCover() {
    var s = FP.settings(), resume = saved && !saved.done && (saved.i > 0 || saved.phase !== "ask");
    var choices = S.scenes.filter(function (x) { return x.type === "choice"; }).length;
    var lenses = S.scenes.filter(function (x) { return x.type === "lens"; }).length;
    root.innerHTML =
      '<div class="cover k-rise">' +
        '<div class="cover-art" style="background:' + S.cover + '"><img class="bob" src="' + S.art + '" alt=""></div>' +
        '<div>' +
          pathNoteHTML() +
          '<h1>' + esc(S.title) + '</h1>' +
          '<p class="q">' + esc(S.q) + '</p>' +
          '<div class="cover-btns">' +
            (resume ? '<button class="btn-main btn-sun" data-act="resume">Keep going</button><button class="btn-soft" data-act="start">Start over</button>'
                    : '<button class="btn-main btn-sun" data-act="start">' + (saved && saved.done ? 'Read it again' : 'Start the story') + '</button>') +
            '<a class="btn-soft" href="stories.html">All stories</a>' +
          '</div>' +
          (S.prev && STORIES[S.prev] && !(FP.progress(S.prev) || {}).done ? '<p style="font-size:17px;margin:0">This is the second half of the story. <a href="' + STORIES[S.prev].page + '" style="font-weight:600">Play ' + esc(STORIES[S.prev].title.split(":")[0].replace(/^.*, /, "")) + ' first</a></p>' : '') +
          whereHTML() +
          '<div class="meta-chips"><span>' + choices + ' choices</span><span>' + lenses + ' ways of looking</span><span>About ' + S.minutes + ' minutes</span><span>Every word read aloud</span></div>' +
          previewHTML() +
          '<div class="pip"><img src="' + PIP.img + '" alt="Pip the dove"><div><div class="who">Pip</div><div class="say" id="say-pip">' +
            W(K(resume ? "Welcome back! Want to keep going where you left off?" : "Hi! I’m Pip. You choose what to do. Then we’ll see what really happened!")) + '</div></div></div>' +
          '<div class="set-row">' + toolsHTML() + '</div>' +
          /* story language: for kids who play in Spanish, and for reading together with abuela */
          '<div class="klang" role="group" aria-label="Story language / Idioma de las historias"><span class="klang-k">' + (KS ? 'Idioma de las historias' : 'Story language') + '</span>' +
            '<button data-act="klang" data-l="en" lang="en" aria-pressed="' + !KS + '">English</button><button data-act="klang" data-l="es" lang="es" aria-pressed="' + KS + '">Español</button></div>' +
          /* the settings a parent cares about, gathered in one place before the story starts */
          '<details class="before"' + (st.bfOpen ? ' open' : '') + '><summary><img src="img/3d/lock.png" alt="">For grown-ups: before you start</summary><div class="bf-body">' +
            (KS ? '<p class="es-review" lang="es">Historia en español: traducción en revisión. La versión para niños mayores (10 a 12) está solo en inglés por ahora. ¿Algo no suena bien? hello@luthersworld.com</p>' : '') +
            (!KS && typeof OLDER !== "undefined" && OLDER[ID] ? bfRow("Version", s.older ? "Older kids (10–12): fuller wording" : "Younger kids (4–9): short and simple", "older", s.older ? "Switch to younger" : "Switch to older") : '') +
            bfRow("Calm mode", s.calm ? "On: gentler words, no scary pictures, no motion" : "Off" + (calmHelps() ? ". This story has a scary part." : ""), "calm", s.calm ? "Turn off" : "Turn on") +
            bfRow("Reading together", s.together ? "On: the voice stays quiet and your question shows on every page" : "Off: the story reads itself aloud", "together", s.together ? "Turn off" : "Turn on") +
            bfRow("Break after", s.stop ? s.stop + (s.stop === 1 ? " story" : " stories") + ", then Pip suggests a rest" : "No limit", "stop-n", "Change") +
            bfRow("Sounds", s.sound ? "On" : "Off", "sound", s.sound ? "Turn off" : "Turn on") +
            (E && E.heads ? '<div class="bf-row"><span class="bf-k">' + esc(T("Heads up")) + '</span><span class="bf-v">' + esc(E.heads) + '</span></div>' : '') +
            (E ? '<p class="es-review">' + esc(FP.REVIEW) + '</p>' : '') +
          '</div></details>' +
        '</div>' +
      '</div>';
  }

  /* ---------- PLAY: the story reader ----------
     One page at a time, like a picture book: one 3D picture, big readable text,
     and small hints that things can be tapped (dotted words, soft rings, a sparkle). */
  function choiceById(sc, k) { return (k === 0 || k === 1) ? sc.choices[k] : null; }
  function propsShown(sc) { var c = calm(); return (sc.props || []).filter(function (p) { return !(c && p.calmHide); }); }
  /* the page's one picture: who you are, else who is talking, else the biggest thing */
  function spotOf(sc) {
    var ps = propsShown(sc), me = ps.filter(function (p) { return /^(You|Tú)[,.]/.test(p.name); })[0];
    if (me) return { img: me.img, name: me.name };
    if (sc.speaker && sc.speaker.name !== "Pip") return { img: sc.speaker.img, name: sc.speaker.name };
    var big = ps.slice().sort(function (x, y) { return y.s - x.s; })[0];
    return big ? { img: big.img, name: big.name } : { img: S.art, name: S.title };
  }
  function shortName(n) { return n.replace(/^(You|Tú), (the |el |la |los |las )?/, "").split(/[,(]/)[0].replace(/^(A|An|The|El|La|Los|Las|Un|Una|Unos|Unas) /, "").trim(); }
  /* names in the sentence become dotted, tappable words (they say who or what it is) */
  function lineHTML(sc) {
    var html = W(lineOf(sc)), used = {};
    sc.props.forEach(function (p, k) {
      if (calm() && p.calmHide) return;
      var words = shortName(p.name).split(" "), word = words[words.length - 1];
      if (!word || word.length < 3 || used[word.toLowerCase()]) return;
      var re = new RegExp('<span class="w">([“"(¡¿]?)(' + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ')([^<]*)</span>', "i");
      if (!re.test(html)) return;
      used[word.toLowerCase()] = 1;
      html = html.replace(re, '<span class="w">$1<button class="tw" data-prop="' + k + '" aria-label="' + esc(p.name) + '">$2</button>$3</span>');
    });
    return html;
  }
  function phaseHTML(sc) {
    var h = "", foot = "";
    if (sc.type === "choice") {
      var pick = st.picks[st.i], picked = st.phase !== "ask" && pick != null;
      h += '<p class="rd-ask" id="say-ask">' + W(sc.ask) + '</p><div class="rd-opts">' + sc.choices.map(function (c, k) {
          return '<button class="rd-opt' + (picked && pick === k ? ' picked' : '') + '" data-pick="' + k + '"' + (picked ? ' disabled' : '') + '><img src="' + c.img + '" alt=""><span>' + esc(c.label) + '</span></button>';
        }).join("") + '</div>';
      if (picked) {
        var theirs = choiceById(sc, sc.taken), tr = TRAITS[sc.trait];
        var head = (sc.taken == null || pick === sc.taken) ? sc.same : sc.diff;
        var full = older() || st.more[st.i];
        h += '<div class="rd-reveal k-rise" aria-live="polite">' +
          '<span class="rd-src">' + (sc.taken == null ? 'The Bible doesn’t say. Your idea counts!' : '<img src="img/3d/book.png" alt="">In the Bible') + '</span>' +
          '<p class="rd-rh" id="say-head">' + W(head) + '</p>' +
          (full ? '<p class="rd-rw k-rise" id="say-why">' + W(whyOf(sc)) + '</p>' : '<button class="rd-more" data-act="more">Tell me more</button>') +
          '<div class="rd-rfoot">' + (theirs && pick !== sc.taken ? '<span class="rd-them"><img src="' + theirs.img + '" alt="">' + esc(sc.who) + ': ' + esc(theirs.label) + '</span>' : '') +
          '<span class="rd-badge k-pop"><img src="' + tr.img + '" alt="">You spotted ' + esc(tr.name) + '!</span></div></div>';
        foot = '<button class="btn-main btn-sun" data-act="next">' + (st.i < N - 1 ? 'Next page' : 'The end') + ' <span aria-hidden="true">→</span></button>';
      } else foot = '<span class="rd-wait">Pick one to keep going</span>';
    } else {
      var seen = st.lenses[st.i] || [];
      h += '<p class="rd-ask" id="say-ask">' + W(sc.ask) + '</p><div class="rd-lenses">' + sc.lenses.map(function (l) {
          var L = LENSES[l.k];
          return '<button class="rd-lens' + (st.open === l.k ? ' open' : '') + (seen.indexOf(l.k) >= 0 ? ' seen' : '') + '" data-lens="' + l.k + '" aria-pressed="' + (st.open === l.k) + '" style="--ls:' + L.soft + ';--lc:' + L.color + '"><img src="' + L.img + '" alt="">' + esc(L.kid) + '</button>';
        }).join("") + '</div>';
      if (st.open) {
        var lo = sc.lenses.filter(function (l) { return l.k === st.open; })[0], L2 = LENSES[st.open];
        h += '<div class="rd-lbody k-rise" style="--ls:' + L2.soft + ';--lc:' + L2.color + '">' +
          (older() ? '<div class="rd-lk">What it shows you</div>' : '') + '<p id="say-shows">' + W(lo.shows) + '</p>' +
          (older() ? '<div class="rd-lk">What it can miss</div><p class="m" id="say-misses">' + W(lo.misses) + '</p>'
                   : '<p class="m" id="say-misses">' + W(K("But… ") + lo.misses) + '</p>') + '</div>';
      }
      foot = seen.length ? '<button class="btn-main btn-sun" data-act="next">' + (st.i < N - 1 ? 'Next page' : 'The end') + ' <span aria-hidden="true">→</span></button>'
                         : '<span class="rd-wait">Pick a way to look</span>';
    }
    return { body: h, foot: foot };
  }

  /* pages whose words are close to the Bible's own words (BIBLE_WORDS in stories.js) */
  function bibleRef() { return (typeof BIBLE_WORDS !== "undefined" && BIBLE_WORDS[ID] && BIBLE_WORDS[ID][String(st.i)]) || ""; }
  function minsLeft() {
    var m = Math.max(1, Math.round(S.minutes * (N - st.i) / N));
    return K(st.i === N - 1 ? 'last page!' : 'about ' + m + ' min left');
  }
  function renderPlay() {
    var sc = scene(), sp = sc.speaker || PIP, spot = spotOf(sc), act = S.acts[sc.act], s = FP.settings(), ph = phaseHTML(sc);
    var cast = propsShown(sc).filter(function (p) { return p.img !== spot.img; }).slice(0, 4);
    root.innerHTML =
      '<div class="rd-top"><div class="rd-in">' +
        '<a class="round" href="stories.html" aria-label="Back to all stories (your place is saved)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3A2E8C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a>' +
        '<div class="rd-ttl">' + esc(S.title) + '<small class="left-pill">Page ' + (st.i + 1) + ' of ' + N + '<span class="ml-left"> · ' + minsLeft() + '</span></small></div>' +
        '<span class="rd-stars' + (st.bump ? ' bump' : '') + '" id="stars" aria-label="' + badgeCount() + ' character traits spotted"><img src="img/3d/star.png" alt="">' + badgeCount() + '</span>' +
        '<button class="round' + (s.calm ? ' on' : '') + '" data-act="calm" aria-pressed="' + s.calm + '" aria-label="Calm mode ' + (s.calm ? 'on' : 'off') + '"><img src="img/3d/seedling.png" alt=""' + (s.calm ? '' : ' style="opacity:.5"') + '></button>' +
        '<button class="round' + (s.read ? ' on' : '') + '" data-act="read" aria-pressed="' + s.read + '" aria-label="Read aloud ' + (s.read ? 'on' : 'off') + '"><img src="img/3d/speaker.png" alt=""' + (s.read ? '' : ' style="opacity:.45"') + '></button>' +
        '<button class="round' + (s.wide ? ' on' : '') + '" data-act="wide" aria-pressed="' + s.wide + '" aria-label="Wider letters"><b class="aa">Aa</b></button>' +
      '</div><div class="rd-prog" aria-hidden="true">' + S.scenes.map(function (_, k) { return '<i class="' + (k < st.i ? 'done' : (k === st.i ? 'now' : '')) + '"></i>'; }).join("") + '</div></div>' +
      '<div class="rd">' +
        '<aside class="rd-spot"><div class="rd-art" style="background:' + S.cover + '"><span class="rd-act">' + esc(act.name) + '</span><img src="' + spot.img + '" alt=""></div>' +
          '<div class="rd-cap">' + esc(spot.name) + '</div>' +
          (cast.length ? '<div class="rd-cast">' + cast.map(function (p) { return '<button class="rd-face" data-prop="' + sc.props.indexOf(p) + '"><img src="' + p.img + '" alt="">' + esc(shortName(p.name)) + '</button>'; }).join("") + '</div>' : '') +
        '</aside>' +
        '<article class="rd-page' + (st.react ? ' cheer' : '') + '">' +
          (sc.type === "lens" ? '<img class="rd-spark" src="img/3d/sparkles.png" alt="">' : '') +
          (sc.pov ? '<div class="rd-pov">' + esc(sc.pov) + '</div>' : '') +
          '<div class="rd-who"><img src="' + sp.img + '" alt=""><span>' + esc(sp.name) + '</span>' +
            '<button class="rd-voice" data-act="voice" id="voiceBtn" aria-label="Read this page to me">' + ICON.speak + '<span>Read to me</span></button></div>' +
          '<p class="rd-line' + (st.i < 3 && !calm() ? ' shimmer' : '') + '" id="say-line">' + lineHTML(sc) + '</p>' +
          (bibleRef() ? '<div class="rd-bible"><img src="img/3d/book.png" alt="">Words from the Bible <span>' + esc(kref(bibleRef())) + '</span></div>' : '') +
          (st.i < 2 && !st.tappedOnce ? '<div class="rd-hint" id="tapHint"><i></i>Tap a dotted word to meet who it is</div>' : '') +
          ph.body +
          '<div class="rd-nav">' + (st.i > 0 ? '<button class="btn-soft" data-act="back">Back</button>' : '') +
            '<span class="sp"></span>' + ph.foot + '</div>' +
          '<details class="rd-grown"' + (FP.settings().together ? ' open' : '') + '><summary>For grown-ups' + (sc.grownAsk ? ': a question to ask' : '') + '</summary>' +
            (sc.grownAsk ? '<p>' + esc((E && E.grown[st.i]) || sc.grownAsk) + '</p>' : '') +
            '<p class="rd-ref"><img src="img/3d/book.png" alt="">' + esc(T("This story is in")) + ' <b>' + esc(ref(S.ref)) + '</b>. ' + (bibleRef() ? esc(T("The words marked “Words from the Bible” follow")) + ' ' + esc(ref(bibleRef())) + esc(T(", shortened for kids.")) + ' ' : esc(T("This page retells the story in our own words.")) + ' ') + (S.freescripture ? '<a href="' + S.freescripture + '" rel="noopener" target="_blank">' + esc(E ? T("Read it together (in English)") : "Read it together") + '</a>' : '') + '</p></details>' +
        '</article>' +
      '</div>';
  }

  /* ---------- "your story": every choice you made, next to what happened ---------- */
  function yourStoryHTML() {
    var same = 0, own = 0, open = 0, rows = "";
    S.scenes.forEach(function (sc, i) {
      if (sc.type !== "choice" || st.picks[i] == null) return;
      var mine = choiceById(sc, st.picks[i]), kind;
      if (sc.taken == null) { open++; kind = '<span class="ys-k open">Your idea. The Bible doesn’t say!</span>'; }
      else if (st.picks[i] === sc.taken) { same++; kind = '<span class="ys-k same">Same as the story</span>'; }
      else { own++; kind = '<span class="ys-k own">Your own way</span>'; }
      rows += '<li><img src="' + mine.img + '" alt=""><span><span class="ys-q">' + esc(sc.pov ? sc.pov.replace(/^Now YOU are /, "As ").replace(/^Now YOU /, "When you ").replace(/^¡Ahora TÚ eres /, "Como ").replace(/^¡Ahora TÚ /, "Cuando tú ").replace(/!$/, ":") + ' ' : '') + esc(mine.label) + '</span>' + kind + '</span></li>';
    });
    if (!rows) return "";
    if (KS) {
      var v = function (n) { return n + (n === 1 ? " vez" : " veces"); };
      var es = "Elegiste " + (same ? v(same) + " como en la historia" : "") + (same && own ? " y " : "") + (own ? v(own) + " a tu manera" : "") +
        ((same || own) && open ? ", y además " : "") + (open ? (open === 1 ? "una vez donde dependía de ti" : open + " veces donde dependía de ti") : "") + ".";
      es += same && own ? " Las dos cosas están bien. Eso hace que sea tu historia." : own ? " ¡Está bien! Eso hace que sea tu historia." : same ? " Igual que la gente de la historia." : " Eso hace que sea tu historia.";
      return '<div class="panel ys"><h2>Your story</h2><p class="ys-sum" id="say-ys">' + W(es) + '</p><ul class="ys-list">' + rows + '</ul></div>';
    }
    var sum = "You chose " + (same ? same + (same === 1 ? " time" : " times") + " like the story" : "") +
      (same && own ? " and " : "") + (own ? own + (own === 1 ? " time" : " times") + " your own way" : "") +
      ((same || own) && open ? ", plus " : "") + (open ? open + " where it was up to you" : "") + ".";
    return '<div class="panel ys"><h2>Your story</h2><p class="ys-sum" id="say-ys">' + W(sum + (same && own ? " Both are okay. That’s what makes it your story." : own ? " That’s okay! That’s what makes it your story." : same ? " Just like the people in the story did." : " That’s what makes it your story.")) + '</p><ul class="ys-list">' + rows + '</ul></div>';
  }

  /* ---------- END ---------- */
  function renderEnd() {
    var s = FP.settings();
    var counts = {}, lensSet = [];
    S.scenes.forEach(function (sc, i) {
      if (sc.type === "choice") counts[sc.trait] = 1;
      (st.lenses[i] || []).forEach(function (k) { if (lensSet.indexOf(k) < 0) lensSet.push(k); });
    });
    /* the "ask me about" card: the first time they chose differently, else their first choice */
    var card = null;
    S.scenes.forEach(function (sc, i) {
      if (card || sc.type !== "choice" || sc.taken == null || st.picks[i] == null) return;
      if (st.picks[i] !== sc.taken) card = { sc: sc, i: i };
    });
    if (!card) S.scenes.some(function (sc, i) { if (sc.type === "choice" && st.picks[i] != null) { card = { sc: sc, i: i }; return true; } return false; });
    var cardText = "";
    if (card) {
      var mine = card.sc.choices[st.picks[card.i]], theirs = choiceById(card.sc, card.sc.taken);
      cardText = 'I chose “' + endDot(mine.label) + '”' + (theirs ? ' ' + card.sc.who.replace(/ chose$/, "") + ' chose “' + endDot(theirs.label) + '”' : '');
    }
    var limit = s.stop > 0 && FP.sessionCount() >= s.stop;
    /* what comes next: the path, Part 2, or play again */
    var nextHTML;
    if (PATHX && !limit) {
      var nx = pathNext(), done = FP.path(PATHX.P.id);
      nextHTML = nx
        ? '<div class="panel" style="background:var(--k-soft)"><span class="eyebrow">Path: ' + esc(PATHX.P.title) + ' · ' + done.done + ' of ' + done.total + ' done</span>' +
          '<p style="font-size:18px;margin:6px 0 12px">Next on the path: <b>' + esc(STORIES[nx].title) + '</b></p>' +
          '<div class="cover-btns" style="margin:0"><a class="btn-main" href="' + FP.pathLink(nx, PATHX.P.id) + '">Next story</a><button class="btn-soft" data-act="start">Play again</button></div></div>'
        : '<div class="panel" style="background:#E3F0DF"><span class="eyebrow">Path complete!</span>' +
          '<div style="display:flex;gap:14px;align-items:center;margin:8px 0 12px"><img class="k-pop" src="' + PATHX.P.img + '" alt="" style="width:64px;height:64px;transform:rotate(-6deg)">' +
          '<p style="font-size:19px;margin:0">You finished every story on the <b>' + esc(PATHX.P.title) + '</b> path and earned its stamp!</p></div>' +
          '<div class="cover-btns" style="margin:0"><a class="btn-main" href="me.html">See my stamps</a><a class="btn-soft" href="paths.html">Pick another path</a></div></div>';
    } else if (S.next && STORIES[S.next] && !limit) {
      nextHTML = '<div class="cover-btns"><a class="btn-main" href="' + STORIES[S.next].page + '">Play ' + esc(STORIES[S.next].title.split(":")[0].replace(/^.*, /, "")) + '</a><button class="btn-soft" data-act="start">Play again</button><a class="btn-soft" href="stories.html">Pick another story</a></div>';
    } else if (!limit && suggestNext(ID, FP.progress)) {
      var sn = STORIES[suggestNext(ID, FP.progress)];
      nextHTML = '<a class="up-next" href="' + sn.page + '" style="--c:' + sn.cover + '"><span class="un-art"><img src="' + sn.art + '" alt=""></span>' +
        '<span class="un-txt"><span class="eyebrow">Up next</span><b>' + esc(sn.title) + '</b><span>' + esc(sn.q) + '</span></span></a>' +
        '<div class="cover-btns"><a class="btn-main" href="' + sn.page + '">Play next story</a><button class="btn-soft" data-act="start">Play again</button><a class="btn-soft" href="stories.html">All stories</a></div>';
    } else {
      nextHTML = '<div class="cover-btns"><button class="btn-main" data-act="start">Play again</button><a class="btn-soft" href="' + (limit ? 'index.html' : 'stories.html') + '">' + (limit ? 'Go Home' : 'Pick another story') + '</a></div>';
    }
    root.innerHTML =
      '<div class="end1 k-rise">' +
        '<div class="end1-head"><span class="end-art"><img class="k-pop" src="' + S.art + '" alt="">' + burstHTML("#FFE07D") + '</span><div><div class="eyebrow">You finished</div><h1>' + esc(S.title) + '!</h1></div></div>' +
        (limit ? '<div class="stop-note"><b>That’s ' + FP.sessionCount() + (FP.sessionCount() === 1 ? ' story' : ' stories') + ' today!</b> Pip says: time for a break. Your badges will be here next time.</div>' : '') +
        yourStoryHTML() +
        /* rewards: badges and ways of knowing in one panel */
        '<div class="panel"><h2>You earned</h2><div class="badge-row">' +
          Object.keys(counts).map(function (t) { return '<div class="badge-k k-pop"><img src="' + TRAITS[t].img + '" alt=""><span><span class="bn">' + esc(TRAITS[t].name) + '</span><br><span class="bc">Badge</span></span></div>'; }).join("") +
          '</div>' +
          (lensSet.length ? '<p class="end1-sub">Ways you looked:</p><div class="lens-used">' + lensSet.map(function (k) { var L = LENSES[k]; return '<span style="--ls:' + L.soft + '"><img src="' + L.img + '" alt="">' + esc(L.kid) + '</span>'; }).join("") + '</div>' : '') +
        '</div>' +
        /* Pip's big thought */
        '<div class="pip end1-pip"><img src="' + PIP.img + '" alt="Pip the dove"><div><div class="who">' + esc(S.bigIdea.title) + '</div><div class="say" id="say-noticed">' + W(noticedOf()) + '</div>' +
          '<button class="btn-soft" style="margin-top:8px;min-height:44px" data-act="hear-noticed">' + ICON.speak.replace('viewBox', 'width="20" height="20" viewBox') + 'Hear it</button></div></div>' +
        nextHTML +
        (FP_HANDOFF.showFor(ID) ? '<div class="lw-next" id="lwNext"><span class="eyebrow">Ready for more?</span><p>' + esc(LW_NEXT[ID].line) + '</p>' +
          '<div class="cover-btns" style="margin:0"><a class="btn-main" href="' + FP_HANDOFF.url(ID) + '" rel="noopener" target="_blank" data-act="lw-go">Go to Luther’s World</a><button class="btn-soft" data-act="lw-later">Not now</button></div>' +
          '<span class="lw-next-note">Luther’s World is our sister site for ages 10 and up. Free, no ads, no sign-up.</span></div>' : '') +
        /* Bible puzzles for this story: the same three as the Puzzles tab suggests */
        '<div class="end-play"><span class="eyebrow">Play with this story</span>' +
          '<div class="fs-ways"><a class="fs-way" href="order.html?s=' + ID + '"><img src="img/3d/puzzle.png" alt="">Put it in order</a>' +
          '<a class="fs-way" href="find-it.html?s=' + ID + '"><img src="img/3d/eye.png" alt="">I Spy</a>' +
          '<a class="fs-way" href="build.html?s=' + ID + '"><img src="img/3d/party.png" alt="">Build a scene</a></div>' +
          '<a class="more" href="games.html">More Bible puzzles ›</a></div>' +
        /* everything for grown-ups, one tap away */
        '<details class="end1-grown"><summary>For grown-ups: verse, questions and an “Ask me” card</summary><div class="end1-gbody">' +
          '<p style="font-size:17px"><b>The big idea:</b> ' + esc(E ? E.idea_b : S.bigIdea.body) + '</p>' +
          (card ? '<div class="ask-card"><img src="' + S.art + '" alt=""><div><div class="t">Ask me about ' + esc(S.title.replace(/^The /, "the ")) + '!</div><p style="font-size:17px">' + esc(cardText) + '</p></div></div>' : '') +
          (s.refs ? '<p class="verse">' + esc(S.verse.t) + '<span class="ref">' + esc(ref(S.verse.r)) + ' ' + esc(T("(BSB, in English)").replace(/, in English/, E ? ", en inglés" : "")) + ' · ' + esc(T("The whole story:")) + ' ' + esc(ref(S.ref)) + '</span></p>' : '') +
          '<h3 style="margin:10px 0 4px">Talk about it together</h3><ol style="padding-left:22px;display:flex;flex-direction:column;gap:6px;font-size:17px">' +
            ((E && E.talk) || S.talk).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ol>' +
          (S.calmNote ? '<p style="font-size:15px;color:var(--k-ink3)">' + esc(E ? E.calm : S.calmNote) + '</p>' : '') +
          '<div class="share-row"><button class="btn-soft" data-act="share"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>Share this story</button><span class="share-msg" id="shareMsg" role="status"></span></div>' +
          '<a class="pill-link" href="grown-ups.html" style="align-self:flex-start">See every choice in the grown-ups corner</a>' +
          '<a class="pill-link" href="mailto:hello@luthersworld.com?subject=' + encodeURIComponent("Fable Pixels: " + S.title) + '" style="align-self:flex-start">Spot a mistake? Tell us</a>' +
          deeperHTML() +
        '</div></details>' +
      '</div>';
  }


  /* "New to this story?" — for grown-ups who don't know the Bible well.
     Three doors, one home each (see GROWN_UPS in stories.js). */
  function deeperHTML() {
    var G = (typeof GROWN_UPS !== "undefined") && GROWN_UPS[ID];
    var links = '';
    if (S.freescripture) links += '<a href="' + S.freescripture + '" rel="noopener" target="_blank">Read the whole story<small>Free Scripture · ' + esc(S.ref) + '</small></a>';
    if (typeof LW_NEXT !== "undefined" && LW_NEXT[ID]) links += '<a href="' + FP_HANDOFF.url(ID) + '" rel="noopener" target="_blank">' + esc(LW_NEXT[ID].t) + '<small>Luther’s World · what it teaches, ages 10+</small></a>';
    if (G && G.dlc) links += '<a href="' + DLC_HOME + G.dlc.u + '" rel="noopener" target="_blank">' + esc(G.dlc.t) + '<small>Digital Lutheran Church · for you</small></a>';
    if (E && G) return deeperES(G);
    if (!G) return '<p class="sister">Going deeper? Read the whole story on <a href="' + S.freescripture + '" rel="noopener" target="_blank">Free Scripture</a>.</p>';
    return '<div class="deeper"><h3>New to this story?</h3><p>' + esc(G.what) + '</p>' +
      (G.ask ? '<div class="dq"><b>If they ask: “' + esc(G.ask.q) + '”</b>' + esc(G.ask.a) + '</div>' : '') +
      '<div class="deeper-links">' + links + '</div>' +
      '<p class="tonight">Tonight: <a class="pill-link" href="' + DLC_HOME + DLC_TONIGHT.u + '" rel="noopener" target="_blank">' + esc(DLC_TONIGHT.t) + '</a></p></div>';
  }

  /* the same block for Spanish-speaking grown-ups: where each link goes, and in which language */
  function deeperES(G) {
    var links = '';
    if (S.freescripture) links += '<a href="' + S.freescripture + '" rel="noopener" target="_blank">' + esc(T("Read the whole story")) + '<small>' + esc(T("Free Scripture · in English")) + ' · ' + esc(ref(S.ref)) + '</small></a>';
    if (typeof LW_NEXT !== "undefined" && LW_NEXT[ID]) {
      var u = LW_NEXT[ID].u, has = FP.lwHasES(u);
      links += '<a href="' + FP.lwES(u) + '" rel="noopener" target="_blank">' + esc(has ? E.lwt : "Historias bíblicas en español") + '<small>' + esc(has ? T("Luther’s World · in Spanish, ages 10+") : "Luther’s World · desde 10 años") + '</small></a>';
    }
    if (G.dlc) links += '<a href="' + DLC_HOME + G.dlc.u + '" rel="noopener" target="_blank">' + esc(E.dlc || G.dlc.t) + '<small>' + esc(T("Digital Lutheran Church · for you, in English")) + '</small></a>';
    return '<div class="deeper" lang="es"><h3>' + esc(T("New to this story?")) + '</h3><p>' + esc(E.what) + '</p>' +
      (E.q ? '<div class="dq"><b>' + esc(T("If they ask:")) + ' “' + esc(E.q) + '”</b>' + esc(E.a) + '</div>' : '') +
      '<div class="deeper-links">' + links + '</div>' +
      '<p class="tonight">' + esc(T("Tonight:")) + ' <a class="pill-link" href="' + DLC_HOME + DLC_TONIGHT.u + '" rel="noopener" target="_blank">' + esc(T("A bedtime prayer with kids (in English)")) + '</a></p>' +
      '<p class="es-review">' + esc(FP.REVIEW) + '</p></div>';
  }

  /* ---------- reading aloud ---------- */
  function el(id) { return document.getElementById(id); }
  function voiceBtn(on) {
    var b = el("voiceBtn"); if (!b) return;
    b.classList.toggle("on", on);
    b.lastChild.textContent = on ? "Stop" : "Read to me";
    b.setAttribute("aria-label", on ? "Stop reading" : "Read this page to me");
  }
  function speakScene(force) {
    var s = FP.settings();
    if (!force && (!s.read || s.together)) return;
    var sc = scene(), items = [{ text: lineOf(sc), el: el("say-line") }];
    if (sc.type === "choice" && st.phase === "ask") {
      items.push({ text: sc.ask, el: el("say-ask") });
      items.push({ text: sc.choices.map(function (c) { return c.label; }).join(K(" Or: ")) });
    } else if (sc.type === "choice") {
      items = [{ text: el("say-head").textContent, el: el("say-head") }];
      if (el("say-why")) items.push({ text: whyOf(sc), el: el("say-why") });
    } else if (st.open) {
      var lo = sc.lenses.filter(function (l) { return l.k === st.open; })[0];
      items = older()
        ? [{ text: LENSES[st.open].kid + ". What it shows you:" }, { text: lo.shows, el: el("say-shows") }, { text: "What it can miss:" }, { text: lo.misses, el: el("say-misses") }]
        : [{ text: LENSES[st.open].kid + "." }, { text: lo.shows, el: el("say-shows") }, { text: K("But… ") + lo.misses, el: el("say-misses") }];
    } else {
      items.push({ text: sc.ask, el: el("say-ask") });
      items.push({ text: sc.lenses.map(function (l) { return LENSES[l.k].kid; }).join(K(" Or: ")) });
    }
    voiceBtn(true);
    FP.speak(items, function () { voiceBtn(false); });
  }


  /* ---------- flow ---------- */
  function go(screen) {
    FP.hush();
    st.screen = screen;
    if (screen === "cover") renderCover();
    else if (screen === "play") { renderPlay(); speakScene(false); }
    else renderEnd();
    var pop = document.querySelector(".rd-pop"); if (pop) pop.remove();
    /* while reading, hide the site menu and the page notes so nothing pulls attention away */
    document.body.classList.toggle("reading", screen === "play");
    window.scrollTo(0, 0);
  }
  function start(resume) {
    if (resume && saved) {
      st.i = Math.min(saved.i || 0, N - 1); st.phase = saved.phase || "ask";
      st.picks = saved.picks || {}; st.lenses = saved.lenses || {};
    } else {
      st.i = 0; st.phase = "ask"; st.picks = {}; st.lenses = {};
    }
    st.more = {};
    st.open = null;
    save(false);
    go("play");
  }
  function next() {
    if (st.i < N - 1) { st.i++; st.phase = "ask"; st.open = null; save(false); go("play"); }
    else {
      st.phase = "end"; save(true);
      FP.bumpSession();
      FP.sfx("finish");
      if (typeof fpStamp === "function") {
        fpStamp("story:" + ID, "story");
        if (PATHX && FP.path(PATHX.P.id).complete) fpStamp("path:" + PATHX.P.id, "path");
      }
      go("end");
    }
  }

  function back() {
    if (st.i === 0) return;
    st.i--; st.open = null;
    var sc = scene();
    st.phase = (sc.type === "choice" && st.picks[st.i] != null) ? "reveal" : "ask";
    save(false); go("play");
  }

  /* ---------- events ---------- */
  root.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act],[data-pick],[data-lens],[data-prop]");
    if (!t) return;
    var sc = st.screen === "play" ? scene() : null;
    if (t.hasAttribute("data-prop")) {
      var k = +t.getAttribute("data-prop"), p = sc.props[k];
      st.tappedOnce = true;
      var hint = el("tapHint"); if (hint) hint.remove();
      var old = document.querySelector(".rd-pop"); if (old) old.remove();
      var r = t.getBoundingClientRect(), d = document.createElement("div");
      d.className = "rd-pop"; d.setAttribute("role", "status");
      d.innerHTML = '<img src="' + p.img + '" alt="">' + esc(p.name);
      d.style.left = Math.max(8, Math.min(document.documentElement.clientWidth - 290, r.left + window.scrollX - 12)) + "px";
      d.style.top = (r.top + window.scrollY - 78) + "px";
      document.body.appendChild(d);
      clearTimeout(root._pt); root._pt = setTimeout(function () { if (d.parentNode) d.remove(); }, 2600);
      FP.sfx("tap");
      /* never cut off the story voice: only say the name when it's quiet */
      if (!FP.isSpeaking()) FP.speak([{ text: p.name }]);
      return;
    }
    if (t.hasAttribute("data-pick")) {
      st.picks[st.i] = +t.getAttribute("data-pick"); st.phase = "reveal"; save(false);
      FP.sfx("reveal"); st.react = "#FFE07D"; st.bump = true;
      FP.hush(); renderPlay(); st.react = null; st.bump = false; speakScene(false);
      var rv = root.querySelector(".rd-reveal"); if (rv && rv.scrollIntoView) rv.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
    if (t.hasAttribute("data-lens")) {
      var key = t.getAttribute("data-lens");
      st.open = key;
      var seen = st.lenses[st.i] || []; if (seen.indexOf(key) < 0) seen.push(key); st.lenses[st.i] = seen;
      st.phase = "lens"; save(false);
      FP.sfx("lens"); st.react = LENSES[key].color;
      FP.hush(); renderPlay(); st.react = null; speakScene(false);
      var card = root.querySelector(".rd-lbody"); if (card && card.scrollIntoView) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
    var act = t.getAttribute("data-act");
    if (st.screen === "cover") st.bfOpen = !!t.closest(".before");
    if (act === "start") start(false);
    else if (act === "resume") start(true);
    else if (act === "next") { FP.sfx("tap"); next(); }
    else if (act === "back") { back(); }
    else if (act === "more") { st.more[st.i] = true; FP.hush(); renderPlay(); FP.speak([{ text: whyOf(scene()), el: el("say-why") }]); var w = el("say-why"); if (w && w.scrollIntoView) w.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    else if (act === "voice") { if (FP.isSpeaking()) { FP.hush(); voiceBtn(false); } else speakScene(true); }
    else if (act === "cover") { save(false); go("cover"); }
    else if (act === "lw-later" || act === "lw-go") { FP_HANDOFF.hide(ID); if (act === "lw-later") { var ln = el("lwNext"); if (ln) ln.remove(); } return; }
    else if (act === "share" && FP.share) {
      FP.share({ title: S.title + " on Fable Pixels", text: E ? T("We played") + " “" + S.title + "” " + T("on Fable Pixels. Free Bible stories kids step inside.") : "We played “" + S.title + "” on Fable Pixels. Free Bible stories kids step inside.", url: FP.SITE + S.page }).then(function (r) {
        var m = el("shareMsg"); if (m) m.textContent = r === "copied" ? "Link copied." : r === "shared" ? "Shared." : r === "failed" ? "Couldn’t share from this browser." : "";
      });
    }
    else if (act === "klang") { var kl = t.getAttribute("data-l"); if ((kl === "es") !== KS) FP.setKidLang(kl); return; }
    else if (act === "replay") speakScene(true);
    else if (act === "hear-noticed") FP.speak([{ text: noticedOf(), el: el("say-noticed") }]);
    else if (act === "hear-preview") FP.speak([{ text: previewText() }]);
    else if (act === "stop-n") { var sv = FP.settings().stop, order = [0, 1, 2, 3]; FP.setSetting("stop", order[(order.indexOf(sv) + 1) % order.length]); renderCover(); }
    else if (act === "wide" || act === "read" || act === "calm" || act === "older" || act === "sound" || act === "together") {
      var s = FP.settings(); FP.setSetting(act, !s[act]);
      if (act === "read" && s.read) FP.hush();
      if (st.screen === "cover") renderCover(); else if (st.screen === "play") renderPlay(); else renderEnd();
    }
  });

  /* deep link for testing: #scene-3 opens that scene */
  var m = /#scene-(\d+)/.exec(location.hash);
  if (m) { st.i = Math.max(0, Math.min(N - 1, +m[1] - 1)); go("play"); }
  else go("cover");
})();
