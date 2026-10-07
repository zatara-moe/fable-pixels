/* ============================================================
   FABLE PIXELS — PUZZLES: "picked for you"
   At the top of the Puzzles tab: puzzles for the story this player
   played last, or for the first story on a first visit.
   Needs stories.js and story-kit.js. Optional: pixels.js (not loaded here).
   ============================================================ */
(function () {
  var box = document.getElementById("forStory");
  if (!box || typeof STORIES === "undefined" || !window.FP) return;
  var esc = FP.esc;

  var all = FP.allProgress()[FP.riderKey()] || {}, last = null;
  Object.keys(all).forEach(function (id) {
    if (STORIES[id] && (!last || (all[id].updated || 0) > (all[last].updated || 0))) last = id;
  });
  var first = !last;
  if (first) {
    var P = (typeof PATHS !== "undefined") && PATHS.filter(function (p) { return p.id === "start-here"; })[0];
    last = (P && P.stories[0]) || STORY_ORDER[0];
  }
  var S = STORIES[last];
  var ways = [
    ["order.html?s=" + last, "puzzle", "Put it in order"],
    ["find-it.html?s=" + last, "eye", "I Spy"],
    ["build.html?s=" + last, "party", "Build a scene"]
  ];
  box.innerHTML =
    '<div class="fs-top"><span class="fs-art" style="background:' + S.cover + '"><img src="' + S.art + '" alt=""></span>' +
      '<span><span class="eyebrow">' + (first ? 'New here? Start with the first story' : 'For the story you played') + '</span>' +
      '<b>' + esc(S.title) + '</b>' +
      '<span class="fs-sub">' + (first ? 'Play the story, then try a puzzle about it. Good for ages 4 and up.' : 'Three quick ways to remember it. Good for ages 4 and up.') + '</span></span></div>' +
    '<div class="fs-ways">' +
      (first ? '<a class="btn-main btn-sun" href="' + S.page + '">Play the story</a>' : '') +
      ways.map(function (w) { return '<a class="fs-way" href="' + w[0] + '"><img src="img/3d/' + w[1] + '.png" alt="">' + w[2] + '</a>'; }).join("") +
    '</div>';
  box.hidden = false;
})();

/* ---------- the two rooms: Bible puzzles | Storybook worlds ----------
   A sticky switch under the top bar (FP.rooms in app.js). games.html#storybook opens the second room. */
if (window.FP && FP.rooms) FP.rooms("roomSwitch");

/* ---------- one-time question: calm mode (asked once, on the Puzzles tab) ---------- */
(function () {
  var box = document.getElementById("calmAsk"); if (!box || !window.FP) return;
  var asked; try { asked = localStorage.getItem("fp_calmask"); } catch (e) { asked = "1"; }
  if (asked || (FP.settings && FP.settings().calm)) return;
  box.hidden = false;
  box.addEventListener("click", function (e) {
    var b = e.target.closest("[data-calm]"); if (!b) return;
    try { localStorage.setItem("fp_calmask", "1"); } catch (e2) {}
    if (b.getAttribute("data-calm") === "yes") {
      FP.setSetting("calm", true);
      box.innerHTML = '<img src="img/3d/turtle.png" alt=""><div class="ca-t"><b>Calm mode is on.</b><span>A grown-up can turn it off in the grown-ups corner.</span></div>';
      if (FP.say) FP.say("Calm mode is on.");
    } else box.hidden = true;
  });
})();
