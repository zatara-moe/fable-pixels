/* ============================================================
   FABLE PIXELS — STORY PLAYER
   Plays one story from stories.js inside <div id="player">.
   The page sets window.FP_STORY = "<story id>" before loading.
   Needs: stories.js, story-kit.js (and engine.js for passport stamps).
   ============================================================ */
(function () {
  var ID = window.FP_STORY, S = (typeof STORIES !== "undefined") ? STORIES[ID] : null;
  var root = document.getElementById("player");
  if (!S || !root) { if (root) root.innerHTML = '<p class="empty-k">This story could not load. <a href="index.html">Back to the library</a></p>'; return; }
  var esc = FP.esc, W = FP.wordsHTML;
  var N = S.scenes.length;
  var ICON = {
    home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A2140" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7 M5 10v10h14V10"/></svg>',
    speak: '<svg viewBox="0 0 24 24" fill="none" stroke="#3A2E8C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z M16 9a4 4 0 0 1 0 6 M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>'
  };

  /* ---------- state ---------- */
  var st = { screen: "cover", i: 0, phase: "ask", picks: {}, lenses: {}, open: null, tappedOnce: false };
  var saved = FP.progress(ID);

  function save(done) {
    FP.saveProgress(ID, { i: st.i, phase: st.phase, picks: st.picks, lenses: st.lenses, done: !!done || !!(saved && saved.done) });
    saved = FP.progress(ID);
  }
  function calm() { return FP.settings().calm; }
  function scene() { return S.scenes[st.i]; }
  function lineOf(sc) { return (calm() && sc.calmLine) ? sc.calmLine : sc.line; }
  function badgeCount() { var n = 0; for (var k in st.picks) if (st.picks[k] != null) n++; return n; }

  /* ---------- shared bits ---------- */
  function toolsHTML() {
    var s = FP.settings();
    return '<button class="pill' + (s.wide ? ' on' : '') + '" data-act="wide" aria-pressed="' + s.wide + '" aria-label="Wider letters"><span class="aa">Aa</span><span>' + (s.wide ? 'Wide letters' : 'Normal letters') + '</span></button>' +
      '<button class="pill' + (s.read ? ' on' : '') + '" data-act="read" aria-pressed="' + s.read + '" aria-label="Read aloud"><img src="img/3d/speaker.png" alt=""><span>' + (s.read ? 'Read aloud on' : 'Read aloud off') + '</span></button>';
  }

  /* ---------- COVER ---------- */
  function renderCover() {
    var s = FP.settings(), resume = saved && !saved.done && (saved.i > 0 || saved.phase !== "ask");
    var choices = S.scenes.filter(function (x) { return x.type === "choice"; }).length;
    var lenses = S.scenes.filter(function (x) { return x.type === "lens"; }).length;
    root.innerHTML =
      '<div class="cover k-rise">' +
        '<div class="cover-art" style="background:' + S.cover + '"><img class="bob" src="' + S.art + '" alt=""></div>' +
        '<div>' +
          '<h1>' + esc(S.title) + '</h1>' +
          '<p class="q">' + esc(S.q) + '</p>' +
          '<div class="meta-chips"><span>' + choices + ' choices</span><span>' + lenses + ' ways of looking</span><span>About ' + S.minutes + ' minutes</span><span>Every word read aloud</span></div>' +
          '<div class="pip"><img src="' + PIP.img + '" alt="Pip the dove"><div><div class="who">Pip</div><div class="say" id="say-pip">' +
            W(resume ? "Welcome back! Want to keep going where you left off?" : "Hi! I’m Pip. You choose what to do. Then we’ll see what really happened!") + '</div></div></div>' +
          '<div class="cover-btns">' +
            (resume ? '<button class="btn-main" data-act="resume">Keep going</button><button class="btn-soft" data-act="start">Start over</button>'
                    : '<button class="btn-main" data-act="start">' + (saved && saved.done ? 'Play again' : 'Start the story') + '</button>') +
            '<a class="btn-soft" href="index.html">Back to the library</a>' +
          '</div>' +
          '<div class="set-row">' + toolsHTML() +
            '<button class="pill' + (s.calm ? ' on' : '') + '" data-act="calm" aria-pressed="' + s.calm + '"><img src="img/3d/seedling.png" alt=""><span>' + (s.calm ? 'Calm mode on' : 'Calm mode off') + '</span></button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* ---------- PLAY ---------- */
  function journeyHTML() {
    var a = scene().act, h = "";
    S.acts.forEach(function (act, k) {
      if (k > 0) h += '<span class="j-line' + (k <= a ? ' past' : '') + '"></span>';
      h += '<span class="j-step ' + (k < a ? 'past' : (k === a ? 'now' : '')) + '"><span class="j-dot"><img src="' + act.img + '" alt=""></span><span class="j-name">' + esc(act.name) + '</span></span>';
    });
    return h;
  }
  function propsHTML(sc) {
    var h = "", c = calm();
    sc.props.forEach(function (p, k) {
      if (c && p.calmHide) return;
      h += '<button class="prop" data-prop="' + k + '" aria-label="' + esc(p.name) + '. Tap to hear." style="left:' + p.x + '%;top:' + p.y + '%;--s:' + p.s + '">' +
        '<span class="bob" style="animation-delay:-' + (k * 0.8) + 's"><img src="' + p.img + '" alt=""></span></button>';
    });
    return h;
  }
  function choiceById(sc, k) { return (k === 0 || k === 1) ? sc.choices[k] : null; }

  function phaseHTML(sc) {
    if (sc.type === "choice" && st.phase === "ask") {
      return '<p class="ask" id="say-ask">' + W(sc.ask) + '</p>' +
        '<div class="choices">' + sc.choices.map(function (c, k) {
          return '<button class="choice" data-pick="' + k + '"><img src="' + c.img + '" alt=""><span>' + esc(c.label) + '</span></button>';
        }).join("") + '</div>';
    }
    if (sc.type === "choice") {
      var pick = st.picks[st.i], mine = choiceById(sc, pick), theirs = choiceById(sc, sc.taken);
      var head = (sc.taken == null || pick === sc.taken) ? sc.same : sc.diff, tr = TRAITS[sc.trait];
      return '<div class="reveal k-rise">' +
        '<div class="r-chips">' +
          (mine ? '<div class="r-chip"><img src="' + mine.img + '" alt=""><span><span class="k">You chose</span><span class="v">' + esc(mine.label) + '</span></span></div>' : '') +
          (theirs ? '<div class="r-chip"><img src="' + theirs.img + '" alt=""><span><span class="k">' + esc(sc.who) + '</span><span class="v">' + esc(theirs.label) + '</span></span></div>' : '') +
        '</div>' +
        '<div><p class="r-head" id="say-head">' + W(head) + '</p><p class="r-why" id="say-why">' + W(sc.why) + '</p></div>' +
        '<div class="r-side"><div class="r-badge k-pop"><img src="' + tr.img + '" alt=""><span>' + esc(tr.name) + ' badge!</span></div>' +
        '<button class="btn-main" data-act="next">' + (st.i < N - 1 ? 'Next' : 'Finish') + '</button></div>' +
      '</div>';
    }
    /* lens scene */
    var seen = st.lenses[st.i] || [];
    var h = '<p class="ask" id="say-ask">' + W(sc.ask) + '</p><div class="lenses">' +
      sc.lenses.map(function (l) {
        var L = LENSES[l.k];
        return '<button class="lens-btn" data-lens="' + l.k + '" aria-pressed="' + (st.open === l.k) + '" style="--lc:' + L.color + ';--ls:' + L.soft + '">' +
          '<img src="' + L.img + '" alt=""><span><span class="ln">' + esc(L.kid) + '</span><span class="lt">' + (seen.indexOf(l.k) >= 0 ? 'You looked this way' : esc(L.tok)) + '</span></span></button>';
      }).join("") + '</div>';
    if (st.open) {
      var lo = sc.lenses.filter(function (l) { return l.k === st.open; })[0], L2 = LENSES[st.open];
      h += '<div class="lens-card k-rise" style="--lc:' + L2.color + ';--ls:' + L2.soft + '">' +
        '<div class="lh"><img src="' + L2.img + '" alt=""><span><span class="ln">' + esc(L2.kid) + '</span><br><span class="lt">' + esc(L2.tok) + '</span></span></div>' +
        '<div class="lb"><div><div class="lk">What it shows you</div><p class="lv" id="say-shows">' + W(lo.shows) + '</p></div>' +
        '<div><div class="lk">What it can miss</div><p class="lv" id="say-misses">' + W(lo.misses) + '</p></div></div></div>';
    }
    h += '<div class="lens-foot"><span class="hint">' + (seen.length ? (seen.length < sc.lenses.length ? 'Try another way, or keep going.' : 'You looked every way!') : 'Pick a way to look.') + '</span>' +
      (seen.length ? '<button class="btn-main" data-act="next">' + (st.i < N - 1 ? 'Next' : 'Finish') + '</button>' : '') + '</div>';
    return h;
  }

  function renderPlay() {
    var sc = scene(), sp = sc.speaker;
    root.innerHTML =
      '<div class="p-top">' +
        '<a class="home" href="index.html" aria-label="Back to the library">' + ICON.home + '</a>' +
        '<div class="journey" aria-label="Story map: part ' + (sc.act + 1) + ' of ' + S.acts.length + ', ' + esc(S.acts[sc.act].name) + '">' + journeyHTML() + '</div>' +
        '<span class="pill" aria-label="' + badgeCount() + ' badges in this story"><img src="img/3d/star.png" alt=""><b>' + badgeCount() + '</b></span>' +
        toolsHTML() +
      '</div>' +
      '<div class="stage" style="background:' + sc.bg + '">' +
        (sc.pov ? '<div class="pov k-rise">' + esc(sc.pov) + '</div>' : '') +
        propsHTML(sc) +
        (st.i === 0 && st.phase === "ask" && !st.tappedOnce ? '<div class="tap-hint" id="tapHint">Tap anything in the picture to hear it!</div>' : '') +
      '</div>' +
      '<div class="dialog"><img class="av" src="' + sp.img + '" alt=""><div class="txt"><div class="who">' + esc(sp.name) + '</div><div class="line" id="say-line">' + W(lineOf(sc)) + '</div></div>' +
        '<button class="round" data-act="replay" aria-label="Hear it again">' + ICON.speak + '</button></div>' +
      phaseHTML(sc);
  }

  /* ---------- END ---------- */
  function renderEnd() {
    var s = FP.settings();
    var counts = {}, lensSet = [];
    S.scenes.forEach(function (sc, i) {
      if (sc.type === "choice" && st.picks[i] != null) counts[sc.trait] = (counts[sc.trait] || 0) + 1;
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
      cardText = 'I chose “' + mine.label + '.”' + (theirs ? ' ' + card.sc.who.replace(/ chose$/, "") + ' chose “' + theirs.label + '.”' : '');
    }
    var limit = s.stop > 0 && FP.sessionCount() >= s.stop;
    root.innerHTML =
      '<div class="end k-rise">' +
        '<div style="display:flex;flex-direction:column;gap:16px">' +
          '<div style="display:flex;align-items:center;gap:16px"><img class="k-pop" src="' + S.art + '" alt="" style="width:96px;height:96px"><div><div class="eyebrow">You finished</div><h1>' + esc(S.title) + '!</h1></div></div>' +
          (limit ? '<div class="stop-note"><b>That’s ' + FP.sessionCount() + (FP.sessionCount() === 1 ? ' story' : ' stories') + ' today!</b> Pip says: time for a break. Your badges will be here next time.</div>' : '') +
          '<div class="panel"><h2>Badges from this story</h2><div class="badge-row">' +
            Object.keys(counts).map(function (t) { return '<div class="badge-k k-pop"><img src="' + TRAITS[t].img + '" alt=""><span><span class="bn">' + esc(TRAITS[t].name) + '</span><br><span class="bc">× ' + counts[t] + '</span></span></div>'; }).join("") +
          '</div></div>' +
          '<div class="panel"><h2>Ways of knowing you used</h2><div class="lens-used">' +
            (lensSet.length ? lensSet.map(function (k) { var L = LENSES[k]; return '<span style="--ls:' + L.soft + '"><img src="' + L.img + '" alt="">' + esc(L.kid) + '</span>'; }).join("") : '<span style="--ls:#F4F2F6">None this time. Try them next time!</span>') +
            '</div><p style="font-size:17px;color:var(--k-ink2)">Every way of knowing shows you something, and every one can miss something. Using more than one helps you see more.</p></div>' +
          '<div class="pip"><img src="' + PIP.img + '" alt="Pip the dove"><div><div class="who">Pip noticed something</div><div class="say" id="say-noticed">' + W(S.noticed) + '</div>' +
            '<button class="btn-soft" style="margin-top:8px;min-height:44px" data-act="hear-noticed">' + ICON.speak.replace('viewBox', 'width="20" height="20" viewBox') + 'Hear it</button></div></div>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:16px">' +
          '<div class="panel dark"><span class="eyebrow">The big idea</span><h2 style="font-size:28px">' + esc(S.bigIdea.title) + '</h2><p style="font-size:18px">' + esc(S.bigIdea.body) + '</p></div>' +
          (card ? '<div class="ask-card"><img src="' + S.art + '" alt=""><div><div class="t">Ask me about ' + esc(S.title.replace(/^The /, "the ")) + '!</div><p style="font-size:17px">' + esc(cardText) + '</p><p style="font-size:15px;color:var(--k-ink3)">Show this to a grown-up.</p></div></div>' : '') +
          (s.refs ? '<div class="panel"><span class="eyebrow">From the Bible</span><p class="verse">' + esc(S.verse.t) + '<span class="ref">' + esc(S.verse.r) + ' (BSB) · The whole story: ' + esc(S.ref) + '</span></p></div>' : '') +
          '<div class="panel"><span class="eyebrow">For grown-ups</span><h2>Talk about it together</h2><ol style="padding-left:22px;display:flex;flex-direction:column;gap:6px;font-size:17px">' +
            S.talk.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ol>' +
            (S.calmNote ? '<p style="font-size:15px;color:var(--k-ink3)">' + esc(S.calmNote) + '</p>' : '') +
            '<a href="grown-ups.html" style="font-size:16px;font-weight:600">See every choice in the grown-ups corner</a></div>' +
          '<div class="cover-btns"><button class="btn-main" data-act="start">Play again</button><a class="btn-soft" href="index.html">' + (limit ? 'Back to the library' : 'Pick another story') + '</a></div>' +
        '</div>' +
      '</div>';
  }

  /* ---------- reading aloud ---------- */
  function el(id) { return document.getElementById(id); }
  function speakScene(force) {
    if (!force && !FP.settings().read) return;
    var sc = scene(), items = [{ text: lineOf(sc), el: el("say-line") }];
    if (sc.type === "choice" && st.phase === "ask") {
      items.push({ text: sc.ask, el: el("say-ask") });
      items.push({ text: sc.choices.map(function (c) { return c.label; }).join(" Or: ") });
    } else if (sc.type === "choice") {
      items = [{ text: el("say-head").textContent, el: el("say-head") }, { text: sc.why, el: el("say-why") }];
    } else if (st.open) {
      var lo = sc.lenses.filter(function (l) { return l.k === st.open; })[0];
      items = [{ text: LENSES[st.open].kid + ". What it shows you:" }, { text: lo.shows, el: el("say-shows") },
               { text: "What it can miss:" }, { text: lo.misses, el: el("say-misses") }];
    } else {
      items.push({ text: sc.ask, el: el("say-ask") });
      items.push({ text: sc.lenses.map(function (l) { return LENSES[l.k].kid; }).join(" Or: ") });
    }
    FP.speak(items);
  }

  /* ---------- flow ---------- */
  function go(screen) {
    FP.hush();
    st.screen = screen;
    if (screen === "cover") renderCover();
    else if (screen === "play") { renderPlay(); speakScene(false); }
    else renderEnd();
    window.scrollTo(0, 0);
  }
  function start(resume) {
    if (resume && saved) {
      st.i = Math.min(saved.i || 0, N - 1); st.phase = saved.phase || "ask";
      st.picks = saved.picks || {}; st.lenses = saved.lenses || {};
    } else {
      st.i = 0; st.phase = "ask"; st.picks = {}; st.lenses = {};
    }
    st.open = null;
    save(false);
    go("play");
  }
  function next() {
    if (st.i < N - 1) { st.i++; st.phase = "ask"; st.open = null; save(false); go("play"); }
    else {
      st.phase = "end"; save(true);
      FP.bumpSession();
      if (typeof fpStamp === "function") fpStamp("story:" + ID, "story");
      go("end");
    }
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
      var old = root.querySelectorAll(".prop .plabel"); for (var i = 0; i < old.length; i++) old[i].remove();
      t.classList.remove("bounce"); void t.offsetWidth; t.classList.add("bounce");
      t.insertAdjacentHTML("beforeend", '<span class="plabel k-rise">' + esc(p.name) + '</span>');
      clearTimeout(t._tm); t._tm = setTimeout(function () { t.classList.remove("bounce"); var l = t.querySelector(".plabel"); if (l) l.remove(); }, 2000);
      FP.speak([{ text: p.name }]);
      return;
    }
    if (t.hasAttribute("data-pick")) {
      st.picks[st.i] = +t.getAttribute("data-pick"); st.phase = "reveal"; save(false);
      FP.hush(); renderPlay(); speakScene(false);
      return;
    }
    if (t.hasAttribute("data-lens")) {
      var key = t.getAttribute("data-lens");
      st.open = key;
      var seen = st.lenses[st.i] || []; if (seen.indexOf(key) < 0) seen.push(key); st.lenses[st.i] = seen;
      st.phase = "lens"; save(false);
      FP.hush(); renderPlay(); speakScene(false);
      var card = root.querySelector(".lens-card"); if (card && card.scrollIntoView) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
    var act = t.getAttribute("data-act");
    if (act === "start") start(false);
    else if (act === "resume") start(true);
    else if (act === "next") next();
    else if (act === "replay") speakScene(true);
    else if (act === "hear-noticed") FP.speak([{ text: S.noticed, el: el("say-noticed") }]);
    else if (act === "wide" || act === "read" || act === "calm") {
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
