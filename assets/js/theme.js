/* Light / dark theme.
   Every fresh visit follows the system setting. The header button overrides it for the rest of
   this browsing session (sessionStorage, so it carries across pages but resets on the next visit).
   Loaded in <head> right after style.css so the choice applies before the first paint.
   How: the dark styles live in "@media (prefers-color-scheme: dark)" blocks; for a manual choice
   we rewrite those media conditions to always-true (dark) or always-false (light). */
(function () {
  "use strict";
  var KEY = "rg-theme";
  var DARK_Q = "(prefers-color-scheme: dark)";
  var ON = "(min-width: 0px)", OFF = "(max-width: -1px)";
  var mq = window.matchMedia ? window.matchMedia(DARK_Q) : null;
  var rules = null;

  function collect() {
    rules = [];
    for (var i = 0; i < document.styleSheets.length; i++) {
      var list;
      try { list = document.styleSheets[i].cssRules; } catch (e) { continue; } // e.g. file:// access
      walk(list);
    }
  }
  function walk(list) {
    if (!list) return;
    for (var j = 0; j < list.length; j++) {
      var r = list[j];
      if (r.media && r.media.mediaText && r.media.mediaText.indexOf("prefers-color-scheme") >= 0) {
        rules.push({ rule: r, text: r.media.mediaText });
      }
      if (r.cssRules) walk(r.cssRules);
    }
  }

  function stored() {
    try { var v = sessionStorage.getItem(KEY); return v === "light" || v === "dark" ? v : null; } catch (e) { return null; }
  }
  function store(v) {
    try { if (v) sessionStorage.setItem(KEY, v); else sessionStorage.removeItem(KEY); } catch (e) {}
  }

  function apply(mode) { // "light" | "dark" | null (follow system)
    if (!rules) collect();
    rules.forEach(function (x) {
      var t = x.text;
      if (mode) t = t.split(DARK_Q).join(mode === "dark" ? ON : OFF);
      if (x.rule.media.mediaText !== t) x.rule.media.mediaText = t;
    });
    var root = document.documentElement;
    if (mode) root.setAttribute("data-theme", mode); else root.removeAttribute("data-theme");
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = mode || "light dark";
    var btn = document.querySelector(".theme-btn");
    if (btn) sync(btn);
  }

  function current() {
    return stored() || (mq && mq.matches ? "dark" : "light");
  }

  function sync(btn) {
    var dark = current() === "dark";
    btn.setAttribute("aria-pressed", dark);
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    btn.title = dark ? "Light mode" : "Dark mode";
  }

  function toggle() {
    var next = current() === "dark" ? "light" : "dark";
    // Picking what the system already shows means "follow the system" again.
    var sys = mq && mq.matches ? "dark" : "light";
    var mode = next === sys ? null : next;
    store(mode);
    var root = document.documentElement;
    root.classList.add("theme-switching");
    apply(mode);
    setTimeout(function () { root.classList.remove("theme-switching"); }, 450);
  }

  var SUN = '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  var MOON = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';

  window.Theme = {
    button: function () {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "theme-btn";
      b.innerHTML = SUN + MOON;
      b.addEventListener("click", toggle);
      sync(b);
      return b;
    },
    current: current
  };

  var initial = stored();
  if (initial) apply(initial);
  if (mq) {
    var onSys = function () { if (!stored()) apply(null); else { var b = document.querySelector(".theme-btn"); if (b) sync(b); } };
    if (mq.addEventListener) mq.addEventListener("change", onSys); else if (mq.addListener) mq.addListener(onSys);
  }
  // Re-apply on back/forward cache restores and once late stylesheets are in.
  window.addEventListener("pageshow", function () { var s = stored(); rules = null; apply(s); });
})();
