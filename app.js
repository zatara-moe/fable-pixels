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
    { id:"play",    name:"Play",    href:"games.html",    img:"img/3d/puzzle.png",     match:["games.html", "word-search.html", "crossword.html", "order.html", "find-it.html", "build.html", "pixels.html", "who-said-it.html"] },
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
    function start() { if (iv) return; iv = setInterval(function () { pct += 5; fill.style.width = pct + "%"; if (pct >= 100) { clearInterval(iv); iv = null; location.href = "grown-ups.html"; } }, 150); }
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
  }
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

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { buildTabs(); buildGate(); });
  else { buildTabs(); buildGate(); }
})();

/* The puzzle worlds still store a plain emoji as their icon (worlds.js).
   Wherever one is shown, swap it for the matching Microsoft 3D picture so
   every page uses the same picture style. */
(function () {
  var MAP = { "🍯": "w-honeypot", "🗝️": "w-oldkey", "🗝": "w-oldkey", "👠": "w-heel",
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
