/* ============================================================
   FABLE PIXELS — APP SHELL
   Loaded on every page after story-kit.js. It adds:
   - the five tabs (top nav on desktop, bottom tab bar on phones)
   - the grown-ups gate (any button with data-gate opens it)
   - path progress helpers
   - offline + "Add to home screen" (service worker, install prompt)
   Story pages keep the top nav but hide the bottom bar, so
   nothing distracts during a story.
   ============================================================ */
(function () {
  var FP = window.FP = window.FP || {};
  var esc = FP.esc || function (s) { return String(s); };

  FP.TABS = [
    { id:"home",    name:"Home",    href:"index.html",    img:"img/3d/home.png",       match:["index.html", ""] },
    { id:"paths",   name:"Paths",   href:"paths.html",    img:"img/3d/footprints.png", match:["paths.html"] },
    { id:"stories", name:"Stories", href:"stories.html",  img:"img/3d/book.png",       match:["stories.html", "timeline.html", "feelings.html", "ways.html"] },
    { id:"play",    name:"Puzzles", href:"games.html",    img:"img/3d/puzzle.png",     match:["games.html", "word-search.html", "crossword.html", "order.html", "find-it.html", "build.html", "pixels.html", "who-said-it.html"] },
    { id:"me",      name:"Me",      href:"me.html",       img:"img/3d/star.png",       match:["me.html", "passport.html"] }
  ];
  var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var isStory = typeof window.FP_STORY === "string";
  function activeTab() {
    if (document.body && document.body.getAttribute("data-tab")) return document.body.getAttribute("data-tab");
    if (isStory) return "stories";
    for (var i = 0; i < FP.TABS.length; i++) if (FP.TABS[i].match.indexOf(file) >= 0) return FP.TABS[i].id;
    return "";
  }

  /* ---------- tabs ---------- */
  function buildTabs() {
    var act = activeTab();
    var nav = document.querySelector(".tb-nav");
    /* story cover on a phone: one way back (to the path it came from, or Stories) */
    if (nav && isStory && window.matchMedia && window.matchMedia("(max-width:760px)").matches) {
      var pid = FP.currentPath && FP.currentPath(), P = pid && FP.path ? FP.path(pid) : null;
      var back = P ? { href: "paths.html?p=" + pid, name: P.P.title || "Path" } : { href: "stories.html", name: "Stories" };
      nav.innerHTML = '<a class="tb-back" href="' + back.href + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>' + esc(back.name) + '</a>';
      nav.setAttribute("aria-label", "Back");
      document.body.classList.add("story-cover");
      return;
    }
    if (nav) {
      nav.innerHTML = FP.TABS.map(function (t) {
        return '<a class="tb-link' + (t.id === act ? ' active' : '') + '" href="' + t.href + '"' + (t.id === act ? ' aria-current="page"' : '') + '>' + t.name + '</a>';
      }).join("");
      nav.setAttribute("aria-label", "Main");
    }
    if (isStory || document.querySelector(".tabbar")) return;
    var bar = document.createElement("nav");
    bar.className = "tabbar no-print";
    bar.setAttribute("aria-label", "Main");
    bar.innerHTML = FP.TABS.map(function (t) {
      return '<a class="tab' + (t.id === act ? ' on' : '') + '" href="' + t.href + '"' + (t.id === act ? ' aria-current="page"' : '') + '><img src="' + t.img + '" alt=""><span>' + t.name + '</span></a>';
    }).join("");
    document.body.appendChild(bar);
    document.body.classList.add("has-tabbar");
  }

  /* ---------- light / night switch in the top bar (every page) ---------- */
  var MOON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
  var SUN = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function buildNightSwitch() {
    var bar = document.querySelector(".topbar-in"); if (!bar || !FP.nightNow) return;
    var b = document.querySelector(".tb-night");
    if (!b) { b = document.createElement("button"); b.type = "button"; b.className = "tb-night"; bar.appendChild(b);
      b.addEventListener("click", function () { FP.setSetting("night", FP.nightNow() ? "off" : "on"); paint(); }); }
    function paint() { var on = FP.nightNow(); b.innerHTML = on ? SUN : MOON; b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-label", on ? "Night mode is on. Switch to light" : "Switch to night mode"); b.title = on ? "Light" : "Night"; }
    paint(); document.addEventListener("fp-settings", paint);
  }

  /* ---------- read it to me, on the puzzle pages (for kids who don't read yet, or read slowly) ----------
     A speaker button on each page header (title + what to do), on the word-search word list,
     and on the crossword clue. Uses the same voice as the stories. */
  var SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="#3A2E8C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z M16 9a4 4 0 0 1 0 6 M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  function hearBtn(label, getText) {
    var b = document.createElement("button"); b.type = "button"; b.className = "hear-pg"; b.setAttribute("aria-label", label); b.innerHTML = SPK;
    b.addEventListener("click", function () { var t = getText(); if (t && FP.speak) FP.speak([{ text: t }]); });
    return b;
  }
  function addHearButtons() {
    if (!/(games|build|pixels|find-it|order|who-said-it|word-search|crossword|passport)\.html$/.test(location.pathname)) return;
    function heads() {
      document.querySelectorAll(".hub-head").forEach(function (h) {
        if (h.querySelector(".hear-pg") || h.querySelector('[aria-label*="Hear"], .round')) return;
        h.appendChild(hearBtn("Hear this page", function () {
          var t = h.querySelector("h1, h2"), d = h.querySelector("p");
          return ((t ? t.textContent.trim() + ". " : "") + (d ? d.textContent.trim() : "")).replace(/\s+/g, " ");
        }));
      });
      var bank = document.querySelector(".bank-head");
      if (bank && !bank.querySelector(".hear-pg")) bank.insertBefore(hearBtn("Hear the words to find", function () {
        var w = [].map.call(document.querySelectorAll("#words .wd:not(.found), #words > *:not(.found)"), function (x) { return x.textContent.replace(/\d+$/, "").trim().toLowerCase(); }).filter(Boolean);
        return (document.getElementById("bkLabel") || {}).textContent + ". " + w.join(", ");
      }), bank.lastElementChild);
      var cb = document.getElementById("clueBar");
      if (cb && !cb.querySelector(".hear-pg")) cb.insertBefore(hearBtn("Hear the clue", function () {
        return (document.getElementById("cbDir") || {}).textContent + ". " + ((document.getElementById("cbText") || {}).textContent || "").replace(/^\d+\.?\s*/, "");
      }), document.getElementById("nextClue"));
    }
    heads();
    if (window.MutationObserver) new MutationObserver(function () { heads(); }).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- two rooms behind a sticky switch (Puzzles, Passport) ----------
     <nav id=… class="room-switch" role="tablist"> with <button role="tab" data-room="bible|storybook" aria-controls="panelId">.
     The first room is the default; any other room is opened by #room in the URL.
     Bible rooms come first; storybook rooms get their own teal page (body.in-storybook). */
  FP.rooms = function (navId) {
    var sw = document.getElementById(navId); if (!sw) return null;
    var tabs = [].slice.call(sw.querySelectorAll("[data-room]")), first = tabs[0].getAttribute("data-room");
    function panel(t) { return document.getElementById(t.getAttribute("aria-controls")); }
    function bar() { var t = document.querySelector(".topbar"); document.documentElement.style.setProperty("--tbh", (t ? t.offsetHeight : 0) + "px"); }
    function show(name, scroll) {
      if (!tabs.some(function (t) { return t.getAttribute("data-room") === name; })) name = first;
      tabs.forEach(function (t) { var on = t.getAttribute("data-room") === name, pn = panel(t);
        t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; if (pn) pn.hidden = !on; });
      document.body.classList.toggle("in-storybook", name === "storybook");
      try { history.replaceState(null, "", name === first ? location.pathname + location.search : "#" + name); } catch (e) {}
      if (scroll) {
        var hero = sw.previousElementSibling, tb = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--tbh"), 10) || 0;
        var top = hero ? hero.getBoundingClientRect().bottom + window.pageYOffset - tb : 0;
        if (window.pageYOffset > top) window.scrollTo(0, top);
        var t = tabs.filter(function (x) { return x.getAttribute("data-room") === name; })[0];
        if (t && FP.say) FP.say(t.textContent.replace(/\s+/g, " ").trim());
      }
    }
    document.addEventListener("click", function (e) { var b = e.target.closest("[data-room]"); if (!b) return; e.preventDefault(); show(b.getAttribute("data-room"), true); });
    sw.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var i = tabs.indexOf(document.activeElement); if (i < 0) return;
      var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; show(n.getAttribute("data-room"), false); n.focus();
    });
    bar(); window.addEventListener("resize", bar);
    var fromHash = function () { return location.hash.replace("#", "") || first; };
    show(fromHash(), false);
    window.addEventListener("hashchange", function () { show(fromHash(), true); });
    return { show: show };
  };

  /* ---------- Home only: a small lock in the top bar, so a first-time parent finds the grown-ups corner
     without scrolling to the bottom. It opens the same press-and-hold gate. ---------- */
  function buildGrownLock() {
    if (!document.getElementById("keep")) return;
    var bar = document.querySelector(".topbar-in"); if (!bar || bar.querySelector(".tb-lock")) return;
    var a = document.createElement("a");
    a.className = "tb-lock"; a.href = "grown-ups.html#start"; a.setAttribute("data-gate", "");
    a.setAttribute("aria-label", "For grown-ups"); a.title = "For grown-ups";
    a.innerHTML = '<img src="img/3d/lock.png" alt="">';
    bar.appendChild(a);
  }

  /* ---------- language for grown-ups: a one-tap switch on Home (grown-up text only) ---------- */
  function buildLangPill() {
    var b = document.getElementById("langPill"); if (!b || !FP.lang) return;
    var es = FP.lang() === "es";
    b.textContent = es ? "English" : "Español";
    b.setAttribute("lang", es ? "en" : "es");
    b.setAttribute("aria-label", es ? "Grown-up notes in English" : "Notas para adultos en español");
    b.onclick = function () { FP.setLang(es ? "en" : "es"); };
  }

  /* ---------- grown-ups gate: a speed bump, not a lock ---------- */
  function buildGate() {
    var openers = document.querySelectorAll("[data-gate]");
    if (!openers.length) return;
    var gate = document.getElementById("gate");
    if (!gate) {
      gate = document.createElement("div");
      gate.className = "modal"; gate.id = "gate";
      gate.setAttribute("role", "dialog"); gate.setAttribute("aria-modal", "true"); gate.setAttribute("aria-labelledby", "gateTitle");
      gate.innerHTML = '<div class="modal-box"><img src="img/3d/lock.png" alt="" style="width:72px;height:72px">' +
        '<h2 id="gateTitle">For grown-ups</h2><p style="font-size:18px;color:var(--k-ink2)">Press and hold the button for 3 seconds.</p>' +
        '<button class="hold" id="hold"><span class="fill" id="holdFill"></span><span class="lbl">Hold here</span></button>' +
        '<button class="btn-soft" id="gateClose">Go back</button></div>';
      document.body.appendChild(gate);
    }
    var hold = document.getElementById("hold"), fill = document.getElementById("holdFill"), iv = null, pct = 0, last = null;
    function open(e) { if (e && e.preventDefault) e.preventDefault(); last = e && e.currentTarget; gate.classList.add("show"); pct = 0; fill.style.width = "0"; hold.focus(); }
    function close() { gate.classList.remove("show"); stop(); if (last) last.focus(); }
    function start() { if (iv) return; iv = setInterval(function () { pct += 5; fill.style.width = pct + "%"; if (pct >= 100) { clearInterval(iv); iv = null; location.href = (last && last.getAttribute && /^grown-ups\.html/.test(last.getAttribute("href") || "")) ? last.getAttribute("href") : "grown-ups.html"; } }, 150); }
    function stop() { clearInterval(iv); iv = null; if (pct < 100) { pct = 0; fill.style.width = "0"; } }
    Array.prototype.forEach.call(openers, function (b) { b.addEventListener("click", open); });
    document.getElementById("gateClose").onclick = close;
    hold.addEventListener("pointerdown", function (e) { e.preventDefault(); start(); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { hold.addEventListener(ev, stop); });
    hold.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); start(); } if (e.key === "Escape") close(); });
    hold.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") stop(); });
    gate.addEventListener("click", function (e) { if (e.target === gate) close(); });
  }

  /* ---------- paths ---------- */
  FP.path = function (pid) {
    if (typeof PATHS === "undefined") return null;
    var P = PATHS.filter(function (p) { return p.id === pid; })[0];
    if (!P) return null;
    var done = 0, next = null;
    P.stories.forEach(function (id) {
      var pr = FP.progress(id);
      if (pr && pr.done) done++; else if (!next) next = id;
    });
    return { P: P, done: done, total: P.stories.length, next: next, complete: done === P.stories.length };
  };
  /* the path a story was opened from (?path=…), remembered for this visit */
  FP.currentPath = function () {
    var m = /[?&]path=([a-z0-9-]+)/.exec(location.search);
    try {
      if (m) sessionStorage.setItem("fp_path", m[1]);
      return m ? m[1] : (isStory ? sessionStorage.getItem("fp_path") : null);
    } catch (e) { return m ? m[1] : null; }
  };
  FP.pathLink = function (storyId, pid) { return STORIES[storyId].page + (pid ? "?path=" + pid : ""); };
  FP.pathStamps = function () {
    try {
      var p = JSON.parse(localStorage.getItem("fp_passport") || "{}"), rk = "r" + FP.riders().active, out = {};
      Object.keys(p[rk] || {}).forEach(function (w) { if (w.indexOf("path:") === 0) out[w.slice(5)] = true; });
      return out;
    } catch (e) { return {}; }
  };

  /* ---------- version (shown in the grown-ups corner) ---------- */
  FP.VERSION = "2026.10.06";

  /* ---------- sharing: the phone's share sheet, or copy the link ---------- */
  FP.share = function (o) {
    var url = o.url || location.href;
    if (navigator.share) {
      return navigator.share({ title: o.title, text: o.text, url: url }).then(function () { return "shared"; }, function (e) { return (e && e.name === "AbortError") ? "cancelled" : FP.copy(o.text + " " + url); });
    }
    return FP.copy(o.text + " " + url);
  };
  FP.copy = function (txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(txt).then(function () { return "copied"; }, function () { return fallback(); });
    return Promise.resolve(fallback());
    function fallback() {
      try { var t = document.createElement("textarea"); t.value = txt; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); var ok = document.execCommand("copy"); t.remove(); return ok ? "copied" : "failed"; } catch (e) { return "failed"; }
    }
  };
  FP.SITE = "https://fablepixels.com/";

  /* ---------- small shared bits ---------- */
  FP.ICON_SPEAK = '<svg viewBox="0 0 24 24" fill="none" stroke="#3A2E8C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z M16 9a4 4 0 0 1 0 6 M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  FP.storyCard = function (id, opts) {
    opts = opts || {};
    var S = STORIES[id], p = FP.progress(id);
    var tag = p ? (p.done ? '<span class="tag played">Played</span>' : '<span class="tag prog">In progress</span>') : '';
    var th = (typeof THEMES !== "undefined") ? THEMES.filter(function (t) { return t.id === S.theme; })[0] : null;
    return '<a class="mini-card" href="' + FP.pathLink(id, opts.path) + '">' +
      '<span class="art" style="background:' + (S.cover || (th && th.bg) || '#EDE7FF') + '"><img src="' + S.art + '" alt="">' + tag + '</span>' +
      '<span class="t">' + esc(S.title) + '</span>' + (opts.noQ ? '' : '<span class="q">' + esc(S.q) + '</span>') +
      '<span class="meta">' + S.minutes + ' min' + (S.ages ? ' · Ages ' + S.ages[0] + '–' + S.ages[1] : '') + '</span></a>';
  };

  /* ---------- offline + install ---------- */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
    /* a new version took over while this page was open: offer one tap to refresh (never during a story) */
    var hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadController || isStory || document.querySelector(".fp-toast")) return;
      var t = document.createElement("div"); t.className = "fp-toast no-print"; t.setAttribute("role", "status");
      t.innerHTML = '<span>Fable Pixels just updated.</span><button type="button">Refresh</button>';
      t.querySelector("button").onclick = function () { location.reload(); };
      document.body.appendChild(t);
    });
  }
  /* offline: one quiet line at the top of the page, gone again when the connection is back */
  function netLine() {
    var main = document.querySelector("main"), old = document.querySelector(".net-line");
    if (navigator.onLine !== false) { if (old) old.remove(); return; }
    if (old || !main || isStory) return;
    var d = document.createElement("p"); d.className = "net-line no-print";
    d.innerHTML = '<img src="img/3d/rain.png" alt="" onerror="this.remove()"><span>You’re offline. Stories you’ve opened before still work' + (FP.offlineSaved && FP.offlineSaved() ? ', and every story is saved on this device.' : '.') + '</span>';
    main.insertBefore(d, main.firstChild);
  }
  window.addEventListener("online", netLine); window.addEventListener("offline", netLine);
  FP.installEvent = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); FP.installEvent = e;
    document.dispatchEvent(new CustomEvent("fp-can-install"));
  });
  FP.isInstalled = function () {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  };
  FP.install = function () {
    if (!FP.installEvent) return Promise.resolve(false);
    FP.installEvent.prompt();
    return FP.installEvent.userChoice.then(function (r) { FP.installEvent = null; return r && r.outcome === "accepted"; });
  };

  /* save every story and picture for offline (asks the service worker) */
  FP.saveOffline = function (onMsg) {
    if (!("serviceWorker" in navigator)) return false;
    navigator.serviceWorker.ready.then(function (reg) {
      if (!reg.active) return;
      var handler = function (e) {
        if (!e.data) return;
        if (onMsg) onMsg(e.data);
        if (e.data.type === "cache-done") {
          try { localStorage.setItem("fp_offline", String(Date.now())); } catch (x) {}
          navigator.serviceWorker.removeEventListener("message", handler);
        }
      };
      navigator.serviceWorker.addEventListener("message", handler);
      reg.active.postMessage({ type: "cache-all" });
    });
    return true;
  };
  FP.offlineSaved = function () { try { return !!localStorage.getItem("fp_offline"); } catch (e) { return false; } };
  /* once it's on the home screen, quietly save everything for offline */
  if (FP.isInstalled() && !FP.offlineSaved()) window.addEventListener("load", function () { setTimeout(function () { FP.saveOffline(); }, 4000); });

  /* ---------- the story page's grown-up panel ("If your child asks", "What the Bible says") in Spanish ---------- */
  function guSpanish() {
    var pill = document.querySelector('.panel a[hreflang="es"]');
    if (pill && FP.kidLang && FP.kidLang() === "es") { pill.href = location.pathname.split("/").pop() + "?lang=en"; pill.hreflang = "en"; pill.lang = "en"; pill.textContent = "Play in English"; }
    if (!FP.lang || FP.lang() !== "es" || !window.ES || !ES.stories || !window.FP_STORY) return;
    var g = ES.stories[window.FP_STORY]; if (!g) return;
    var h = document.querySelector(".gu-ask"), w = document.querySelector(".gu-what");
    if (h && g.q) { h.textContent = "Si tu hijo o hija pregunta: “" + g.q + "”"; var p = h.nextElementSibling; if (p && g.a) p.textContent = g.a; }
    if (w && g.what) { w.querySelector("summary").textContent = "Lo que dice la Biblia"; w.querySelector("p").textContent = g.what; }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { buildTabs(); buildGrownLock(); buildGate(); netLine(); buildNightSwitch(); buildLangPill(); addHearButtons(); guSpanish(); });
  else { buildTabs(); buildGrownLock(); buildGate(); netLine(); buildNightSwitch(); buildLangPill(); addHearButtons(); guSpanish(); }
})();

/* The puzzle worlds still store a plain emoji as their icon (worlds.js).
   Wherever one is shown, swap it for the matching Microsoft 3D picture so
   every page uses the same picture style. */
(function () {
  var MAP = { "🍯": "w-honeypot", "🗝️": "w-oldkey", "🗝": "w-oldkey", "👠": "w-heel", "🦁": "lion",
              "🔍": "w-magnify", "🦊": "w-fox", "🕊️": "dove", "🕊": "dove" };
  var SEL = ".wc-sil,.pa-sil,.pp-disc,.cc-motif,.disc,#fMotif,.pp-hero .motif,.f-motif";
  function swap(root) {
    var els = (root.querySelectorAll ? root.querySelectorAll(SEL) : []);
    for (var i = 0; i < els.length; i++) {
      var e = els[i], t = (e.textContent || "").trim();
      if (MAP[t] && !e.querySelector("img")) e.innerHTML = '<img class="e3d" src="img/3d/' + MAP[t] + '.png" alt="">';
    }
  }
  function start() {
    swap(document);
    if (window.MutationObserver) new MutationObserver(function (ms) { ms.forEach(function (m) { swap(m.target.parentNode || m.target); }); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
