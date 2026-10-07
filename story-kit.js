/* ============================================================
   FABLE PIXELS — STORY KIT
   Shared helpers for the library, the story player and the
   grown-ups corner: players (riders), settings, saved story
   progress, and read-aloud with word highlighting.
   Everything is stored on this device only (localStorage).
   Keys: fp_riders (shared with the puzzles), fp_settings, fp_stories, fp_week.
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
  var DEFAULTS = { read: true, wide: false, calm: false, refs: true, stop: 0, older: false, sound: true, together: false, night: "off", lang: "en", books: true, kidlang: "en" };
  FP.settings = function () {
    var s = read("fp_settings", {}), out = {};
    for (var k in DEFAULTS) out[k] = (s && k in s) ? s[k] : DEFAULTS[k];
    /* An earlier build saved night:"auto" for everyone who changed any setting.
       Night mode only counts if a grown-up or the top-bar switch actually chose it. */
    if (!(s && s.nightSet)) out.night = "off";
    return out;
  };
  /* Save only what was changed, so defaults never get frozen into the device. */
  FP.setSetting = function (k, v) {
    var s = read("fp_settings", {}) || {}; s[k] = v;
    if (k === "night") s.nightSet = true;
    write("fp_settings", s); FP.applySettings();
    try { document.dispatchEvent(new CustomEvent("fp-settings")); } catch (e) {}
  };
  /* wider letters + calm mode are classes on <html>, styled in stories.css */
  FP.applySettings = function () {
    var s = FP.settings(), h = document.documentElement;
    h.classList.toggle("fp-wide", !!s.wide);
    h.classList.toggle("fp-calm", !!s.calm);
    h.classList.toggle("fp-night", FP.nightNow());
  };
  /* Night mode: a warm, dimmed screen for bedtime (not a grey "dark mode").
     off · auto (when this device is set to dark) · evening (7pm to 7am) · on */
  var darkMQ = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  FP.nightNow = function () {
    var n = FP.settings().night, hr = new Date().getHours();
    if (n === "on") return true;
    if (n === "evening") return hr >= 19 || hr < 7;
    if (n === "auto") return !!(darkMQ && darkMQ.matches);
    return false;
  };
  if (darkMQ && darkMQ.addEventListener) darkMQ.addEventListener("change", function () { FP.applySettings(); });
  setInterval(function () { FP.applySettings(); }, 5 * 60 * 1000);
  FP.applySettings();

  /* ---------- language for grown-ups (Phase 1: English or Spanish) ----------
     Only the grown-up text changes. Kids' stories stay in English.
     es.js is written in right here, so it runs before app.js and the page's own scripts. */
  /* a shared or searched link can pick the language: ?lang=es (kids' stories and grown-up notes in Spanish) or ?lang=en */
  try {
    var lq = /[?&]lang=(es|en)(&|$)/.exec(location.search);
    if (lq) { var cur = read("fp_settings", {}) || {}; cur.lang = lq[1]; cur.kidlang = lq[1]; write("fp_settings", cur); }
  } catch (e) {}
  FP.lang = function () { return FP.settings().lang === "es" ? "es" : "en"; };
  FP.T = FP.T || function (s) { return s; };
  FP.esStory = FP.esStory || function () { return null; };
  FP.setLang = function (l) { FP.setSetting("lang", l === "es" ? "es" : "en"); location.reload(); };
  if (FP.lang() === "es" && document.readyState === "loading") {
    try { document.write('<script src="es.js"><\/script>'); } catch (e) {}
  }
  /* the kids' story language (separate from the grown-ups' one): on a story page,
     Spanish loads the shared kids' words and that story's Spanish text */
  FP.kidLang = function () { return FP.settings().kidlang === "es" ? "es" : "en"; };
  FP.K = FP.K || function (s) { return s; };
  FP.setKidLang = function (l) { FP.setSetting("kidlang", l === "es" ? "es" : "en"); location.reload(); };
  var GROWN_PAGE = /(^|\/)(grown-ups|privacy|about)\.html$/.test(location.pathname);
  if (FP.kidLang() === "es" && document.readyState === "loading" && !GROWN_PAGE) {
    try {
      if (typeof window.FP_STORY === "string" && /^[a-z0-9-]+$/.test(window.FP_STORY)) document.write('<script src="es-kids/core.js"><\/script><script src="es-kids/' + window.FP_STORY + '.js"><\/script>');
      else document.write('<script src="es-kids/all.js"><\/script>');
    } catch (e) {}
  }


  /* ---------- plain names for pictures ----------
     The shortest name any story gives a picture (usually the plain noun: "Sheep", "Crowd"),
     with a few fixed ones. Used by Build a scene and I Spy. */
  var NAME_BY_IMG = null;
  var GENERIC = null;
  /* generic: only the fixed object names (sheep, boat, crowd), never a person's name borrowed from another story */
  FP.plainName = function (img, fallback, generic) {
    if (generic) { FP.plainName("", ""); return GENERIC[img] || fallback; }
    if (!NAME_BY_IMG) {
      NAME_BY_IMG = {};
      var FIXED = { houses: "Town", sun: "Sun", moon: "Moon", star: "Star", sparkles: "Sparkles", rain: "Rain", storm: "Storm", mountain: "Hills", city: "City", tree: "Tree", wood: "Wood", hammer: "Hammer", bread: "Bread", boat: "Boat", ark: "Ark", fish: "Fish", whale: "Big fish", fire: "Fire", rainbow: "Rainbow", heart: "Heart", dove: "Pip", bird: "Bird", ewe: "Sheep", lion: "Lion", camel: "Camel", donkey: "Donkey", pig: "Pigs", cow: "Cow", coin: "Coin", crown: "Crown", ring: "Ring", scroll: "Scroll", book: "Book", door: "Door", window: "Window", home: "Home", hut: "Hut", hotel: "Inn", manger: "Manger", cross: "Cross", palm: "Palm", seed: "Seed", seedling: "Sprout", plant: "Plant", leaf: "Leaf", rock: "Rock", desert: "Desert", bush: "Bush", staff: "Staff", sandal: "Sandal", cup: "Cup", gift: "Gift", party: "Party", wave: "Waves", droplet: "Water", traveler: "Traveler", hourglass: "Hourglass", giraffe: "Giraffes", elephant: "Elephants", zebra: "Zebras", beetle: "Beetles", amphora: "Jar", robe: "Robe", royalrobe: "Royal robe", officials: "Officials", elders: "Elders", hamanangry: "Angry Haman", jonahgrump: "Grumpy Jonah", jonahsleep: "Sleeping Jonah", elijahsleep: "Sleeping Elijah", farmersleep: "Sleeping farmer", josephtears: "Sad Joseph", sonsad: "Sad son", brotherangry: "Angry brother", hugface: "Hug", hearthands: "Kind hands", glow: "Light", speech: "Words", thought: "Thought", bulb: "Idea" };
      var up = function (n) { return n.charAt(0).toUpperCase() + n.slice(1); };
      var short = function (n) { return n.replace(/^You, (the )?/, "").split(/[,(]/)[0].replace(/^(A|An|The) /, "").trim(); };
      if (typeof STORIES !== "undefined") Object.keys(STORIES).forEach(function (id) { (STORIES[id].scenes || []).forEach(function (sc) { (sc.props || []).forEach(function (p) {
        if (/^You[,.]/.test(p.name)) return;
        var n = up(short(p.name)); if (!NAME_BY_IMG[p.img] || n.length < NAME_BY_IMG[p.img].length) NAME_BY_IMG[p.img] = n;
      }); }); });
      FIXED.crowd = "Crowd"; FIXED.ewe = "Sheep"; FIXED.lamb = "Lamb"; FIXED.ship = "Ship"; FIXED.wheat = "Wheat"; FIXED.grain = "Grain"; FIXED.tent = "Tent"; FIXED.well = "Well";
      GENERIC = {};
      Object.keys(FIXED).forEach(function (k) { NAME_BY_IMG["img/3d/" + k + ".png"] = FIXED[k]; GENERIC["img/3d/" + k + ".png"] = FIXED[k]; });
      /* Spanish for kids: the same plain names, in Spanish */
      if (FP.KS && FP.plainNameES) Object.keys(FP.plainNameES).forEach(function (img) { NAME_BY_IMG[img] = FP.plainNameES[img]; GENERIC[img] = FP.plainNameES[img]; });
    }
    return NAME_BY_IMG[img] || fallback;
  };

  /* ---------- this week's story (picked by a grown-up, or set by a shared link) ----------
     Stored as fp_week {id, at}. Lasts 8 days, then Home goes back to its own pick. */
  FP.week = function () {
    var w = read("fp_week", null);
    if (!w || !w.id || typeof STORIES === "undefined" || !STORIES[w.id]) return null;
    if (Date.now() - (w.at || 0) > 8 * 86400000) return null;
    return w;
  };
  FP.setWeek = function (id, by) {
    if (!id) { try { localStorage.removeItem("fp_week"); } catch (e) {} return; }
    write("fp_week", { id: id, at: Date.now(), by: by || "grown-up" });
  };

  /* ---------- move progress to another device (no accounts) ----------
     Everything Fable Pixels saves lives in localStorage keys starting with "fp".
     Export bundles them into one small JSON file or a copyable code; import writes them back. */
  var SKIP = { fp_offline: 1, fp_session: 1, fp_session_done: 1 };
  FP.exportProgress = function () {
    var data = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf("fp") === 0 && !SKIP[k]) data[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    return { app: "fable-pixels", v: 1, at: new Date().toISOString(), data: data };
  };
  FP.progressCode = function () {
    var json = JSON.stringify(FP.exportProgress());
    try { return "FP1:" + btoa(unescape(encodeURIComponent(json))); } catch (e) { return ""; }
  };
  FP.importProgress = function (input) {
    var obj = input;
    try {
      if (typeof input === "string") {
        var t = input.trim();
        if (t.indexOf("FP1:") === 0) t = decodeURIComponent(escape(atob(t.slice(4).replace(/\s+/g, ""))));
        obj = JSON.parse(t);
      }
    } catch (e) { return { ok: false, why: "That doesn’t look like a Fable Pixels file or code." }; }
    if (!obj || obj.app !== "fable-pixels" || !obj.data) return { ok: false, why: "That doesn’t look like a Fable Pixels file or code." };
    var n = 0;
    try {
      Object.keys(obj.data).forEach(function (k) {
        if (k.indexOf("fp") === 0 && !SKIP[k] && typeof obj.data[k] === "string") { localStorage.setItem(k, obj.data[k]); n++; }
      });
    } catch (e) { return { ok: false, why: "This device wouldn’t let us save. Is it in private browsing?" }; }
    return { ok: true, n: n };
  };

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
  /* a Spanish voice when the story is in Spanish (Latin American first, then any) */
  function spanishVoice() {
    try {
      var vs = window.speechSynthesis.getVoices() || [];
      return vs.filter(function (v) { return /^es[-_](US|MX|419)/i.test(v.lang); })[0] || vs.filter(function (v) { return /^es/i.test(v.lang); })[0] || null;
    } catch (e) { return null; }
  }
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
        if (FP.speakLang) { u.lang = FP.speakLang; var v = spanishVoice(); if (v) u.voice = v; }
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
