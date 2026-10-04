/* ============================================================
   FABLE PIXELS — STORY KIT
   Shared helpers for the library, the story player and the
   grown-ups corner: players (riders), settings, saved story
   progress, and read-aloud with word highlighting.
   Everything is stored on this device only (localStorage).
   Keys: fp_riders (shared with the puzzles), fp_settings, fp_stories.
   ============================================================ */
(function () {
  var FP = window.FP = window.FP || {};

  /* ---------- tiny helpers ---------- */
  FP.esc = function (s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  function read(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function write(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  /* ---------- players (same store and avatars as the puzzle homepage) ---------- */
  FP.AVATARS = [
    { e: "🦊", c: "#D4940E" }, { e: "🐢", c: "#2BA868" }, { e: "🦉", c: "#7C5AC8" },
    { e: "🐝", c: "#C79A3A" }, { e: "🐰", c: "#4E6FB5" }, { e: "🦔", c: "#6E9F5B" }
  ];
  FP.riders = function () {
    var r = read("fp_riders", null);
    if (r && r.list && r.list.length) { if (typeof r.active !== "number" || !r.list[r.active]) r.active = 0; return r; }
    return { list: [{ name: "Player 1", av: 0 }], active: 0 };
  };
  FP.saveRiders = function (r) { write("fp_riders", r); };
  FP.riderKey = function (idx) { return "r" + (typeof idx === "number" ? idx : FP.riders().active); };

  /* ---------- settings (set by grown-ups, used everywhere) ---------- */
  var DEFAULTS = { read: false, wide: false, calm: false, refs: true, stop: 0, older: false, sound: true, together: false };
  /* Oct 2026: the computer voice no longer starts on its own. Turn read-aloud off once for
     everyone who had the old default; after that, whatever a grown-up picks is kept. */
  (function () {
    try {
      if (localStorage.getItem("fp_voice_optin") === "1") return;
      var s0 = read("fp_settings", null);
      if (s0 && s0.read) { s0.read = false; write("fp_settings", s0); }
      localStorage.setItem("fp_voice_optin", "1");
    } catch (e) {}
  })();
  FP.settings = function () {
    var s = read("fp_settings", {}), out = {};
    for (var k in DEFAULTS) out[k] = (s && k in s) ? s[k] : DEFAULTS[k];
    return out;
  };
  FP.setSetting = function (k, v) {
    var s = FP.settings(); s[k] = v; write("fp_settings", s); FP.applySettings();
  };
  /* wider letters + calm mode are classes on <html>, styled in stories.css */
  FP.applySettings = function () {
    var s = FP.settings(), h = document.documentElement;
    h.classList.toggle("fp-wide", !!s.wide);
    h.classList.toggle("fp-calm", !!s.calm);
  };
  FP.applySettings();

  /* ---------- little sounds (made in the browser, no audio files) ----------
     Soft and short. Calm mode makes them quieter and skips the bigger ones.
     Turn them off in the grown-ups corner or on a story's start screen. */
  var actx = null;
  function ctx() {
    if (actx) return actx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { actx = new AC(); } catch (e) { actx = null; }
    return actx;
  }
  function tone(c, f, t0, dur, vol, type) {
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(f, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  var SOUNDS = {
    tap:    [[660, 0, .09]],
    pick:   [[523, 0, .14], [784, .07, .2]],
    reveal: [[523, 0, .18], [659, .08, .2], [784, .16, .3]],
    lens:   [[440, 0, .16], [660, .06, .22]],
    place:  [[587, 0, .1]],
    oops:   [[392, 0, .16], [349, .1, .22]],
    finish: [[523, 0, .2], [659, .1, .2], [784, .2, .2], [1047, .32, .5]]
  };
  FP.sfx = function (name) {
    var s = FP.settings(); if (!s.sound || !SOUNDS[name]) return;
    if (s.calm && (name === "finish" || name === "reveal")) name = "pick";
    var c = ctx(); if (!c) return;
    if (c.state === "suspended" && c.resume) c.resume();
    var vol = s.calm ? 0.035 : 0.07, t = c.currentTime + 0.01;
    SOUNDS[name].forEach(function (n) { tone(c, n[0], t + n[1], n[2], vol, name === "finish" ? "triangle" : "sine"); });
  };

  /* ---------- story progress, per player ---------- */
  FP.allProgress = function () { return read("fp_stories", {}); };
  FP.progress = function (storyId, idx) {
    var all = FP.allProgress(), rk = FP.riderKey(idx);
    return (all[rk] && all[rk][storyId]) || null;
  };
  FP.saveProgress = function (storyId, data) {
    var all = FP.allProgress(), rk = FP.riderKey();
    all[rk] = all[rk] || {};
    data.updated = Date.now();
    all[rk][storyId] = data;
    write("fp_stories", all);
  };
  /* badges earned by a player: each FINISHED story gives one badge for each
     character trait it explores (no wrong answers, but you have to finish) */
  FP.storyTraits = function (st) {
    var out = [];
    st.scenes.forEach(function (sc) { if (sc.type === "choice" && sc.trait && out.indexOf(sc.trait) < 0) out.push(sc.trait); });
    return out;
  };
  FP.traitCounts = function (idx) {
    var out = {}, all = FP.allProgress()[FP.riderKey(idx)] || {};
    if (typeof STORIES === "undefined") return out;
    Object.keys(all).forEach(function (id) {
      var st = STORIES[id], p = all[id];
      if (!st || !p || !p.done) return;
      FP.storyTraits(st).forEach(function (t) { out[t] = (out[t] || 0) + 1; });
    });
    return out;
  };
  /* stories finished in this visit (for the gentle stopping point) */
  FP.sessionCount = function () { try { return parseInt(sessionStorage.getItem("fp_session_done") || "0", 10) || 0; } catch (e) { return 0; } };
  FP.bumpSession = function () { try { sessionStorage.setItem("fp_session_done", String(FP.sessionCount() + 1)); } catch (e) {} };

  /* ---------- read aloud, with word-by-word highlighting ----------
     items: [{text, el}] where el is an element whose child spans are
     the words of text (made with FP.wordsHTML). Spoken in order. */
  var token = 0;
  FP.canSpeak = function () { return !!(window.speechSynthesis && typeof SpeechSynthesisUtterance !== "undefined"); };
  FP.hush = function () {
    token++;
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    var on = document.querySelectorAll(".w.hi");
    for (var i = 0; i < on.length; i++) on[i].classList.remove("hi");
  };
  FP.isSpeaking = function () { try { return !!(window.speechSynthesis && window.speechSynthesis.speaking); } catch (e) { return false; } };
  FP.wordsHTML = function (text) {
    return String(text).split(" ").map(function (w) { return '<span class="w">' + FP.esc(w) + "</span>"; }).join(" ");
  };
  FP.speak = function (items, done) {
    FP.hush();
    if (!FP.canSpeak()) { if (done) done(); return; }
    var my = token, queue = items.slice();
    function step() {
      if (my !== token) return;
      var it = queue.shift();
      if (!it) { if (done) done(); return; }
      var words = it.el ? it.el.querySelectorAll(".w") : [];
      var starts = [], pos = 0;
      it.text.split(" ").forEach(function (w) { starts.push(pos); pos += w.length + 1; });
      var last = null;
      function mark(i) {
        if (last) last.classList.remove("hi");
        last = words[i] || null;
        if (last) last.classList.add("hi");
      }
      try {
        var u = new SpeechSynthesisUtterance(it.text);
        u.rate = 0.9;
        u.onboundary = function (e) {
          if (my !== token || (e.name && e.name !== "word")) return;
          var idx = 0;
          for (var k = 0; k < starts.length; k++) if (starts[k] <= e.charIndex) idx = k;
          mark(idx);
        };
        u.onend = function () { if (last) last.classList.remove("hi"); step(); };
        u.onerror = function () { if (last) last.classList.remove("hi"); step(); };
        mark(0);
        window.speechSynthesis.speak(u);
      } catch (e) { step(); }
    }
    step();
  };
  /* speak plain text (no highlight) if read-aloud is on */
  FP.say = function (text) { if (FP.settings().read) FP.speak([{ text: text }]); };
})();
