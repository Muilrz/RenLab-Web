document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var S = window.Site, esc = S.esc, I = S.icons;
  var pubs = (window.SITE_DATA || {}).publications || [];
  var EARLY = 2003; // the old site files everything up to 2003 under "2003"
  // Label that bucket with the years it really spans, read from the citations (e.g. "1992–2003").
  var earlyFrom = EARLY;
  pubs.forEach(function (p) {
    if (p.year !== EARLY) return;
    (p.source.match(/\b(19[5-9]\d|200[0-3])\b/g) || []).forEach(function (y) { if (+y < earlyFrom) earlyFrom = +y; });
  });
  var EARLY_LABEL = earlyFrom < EARLY ? earlyFrom + "–" + EARLY : String(EARLY);

  var years = [];
  pubs.forEach(function (p) { if (years.indexOf(p.year) < 0) years.push(p.year); });
  years.sort(function (a, b) { return b - a; });

  var state = { year: "all", q: "" };
  var hash = location.hash.replace("#", "");
  if (/^\d{4}$/.test(hash) && years.indexOf(+hash) >= 0) state.year = +hash;

  var yearList = document.getElementById("year-list");
  yearList.innerHTML = '<button class="all" data-y="all">All years</button>' + years.map(function (y) {
    return y === EARLY
      ? '<button class="span-2" data-y="' + y + '">' + EARLY_LABEL + "</button>"
      : '<button data-y="' + y + '">' + y + "</button>";
  }).join("");
  yearList.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    state.year = b.dataset.y === "all" ? "all" : +b.dataset.y;
    history.replaceState(null, "", state.year === "all" ? location.pathname : "#" + state.year);
    render();
    var top = document.querySelector(".pub-layout").getBoundingClientRect().top + window.scrollY - 128; // header + pinned title bar
    if (window.scrollY > top) window.scrollTo({ top: top, behavior: "smooth" });
  });

  // The search bar sticks below the title chip; mark it while stuck so it gets its glass backing
  var tools = document.querySelector(".pub-tools");
  function stuck() {
    var top = parseFloat(getComputedStyle(tools).top);
    tools.classList.toggle("is-stuck", window.scrollY > 0 && tools.getBoundingClientRect().top <= top + 0.5);
  }
  window.addEventListener("scroll", stuck, { passive: true });
  window.addEventListener("resize", stuck);
  stuck();

  var input = document.getElementById("pub-search");
  var t;
  input.addEventListener("input", function () {
    clearTimeout(t);
    t = setTimeout(function () { state.q = input.value.trim(); render(); }, 120);
  });

  function hl(text, q) {
    var s = esc(text);
    if (!q) return s;
    var re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    return s.replace(re, "<mark>$1</mark>");
  }
  function authors(a, q) {
    return hl(a, q);
  }

  function item(p, q) {
    var links = [];
    if (p.link) links.push('<a class="mini-link" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + I.ext + (p.doi ? "DOI " + hl(p.doi, q) : "Link") + "</a>");
    return '<article class="pub" id="p' + p.n + '"><div class="pub-n">' + p.n + "</div><div>" +
      '<div class="pub-title">' + (p.link ? '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">' + hl(p.title, q) + "</a>" : hl(p.title, q)) + "</div>" +
      '<div class="pub-cite">' + authors(p.authors, q) + (p.source ? ", <em>" + hl(p.source, q) + "</em>" : "") + "</div>" +
      '<div class="pub-links">' + links.join("") + "</div></div>" +
      (p.img ? '<div class="pub-thumb" data-zoom><img src="' + esc(p.img) + '" alt="Graphical abstract" loading="lazy" onerror="this.parentNode.remove()"></div>' : "<div></div>") +
      "</article>";
  }

  var listEl = document.getElementById("pub-list"), countEl = document.getElementById("pub-count");
  function render() {
    yearList.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("active", String(state.year) === b.dataset.y);
    });
    var q = state.q.toLowerCase();
    var list = pubs.filter(function (p) {
      if (state.year !== "all" && p.year !== state.year) return false;
      if (!q) return true;
      return (p.title + " " + p.authors + " " + p.source + " " + p.doi).toLowerCase().indexOf(q) >= 0;
    });
    countEl.innerHTML = "Showing <b>" + list.length + "</b> of " + pubs.length;
    if (!list.length) { listEl.innerHTML = '<p class="empty">No publications match your search.</p>'; return; }
    var html = "", cur = null;
    list.forEach(function (p) {
      if (p.year !== cur) {
        cur = p.year;
        var n = list.filter(function (x) { return x.year === cur; }).length;
        html += '<h2 class="pub-year-head">' + (cur === EARLY ? EARLY_LABEL : cur) + "<small>" + n + (n > 1 ? " papers" : " paper") + "</small></h2>";
      }
      html += item(p, state.q);
    });
    listEl.innerHTML = html;
  }
  render();
});
