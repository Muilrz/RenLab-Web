/* Shared header / footer / UI helpers for every page. */
(function () {
  "use strict";

  var ICONS = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'
  };

  var NAV = [
    ["home", "index.html", "Home"],
    ["research", "research.html", "Research"],
    ["members", "members.html", "Members"],
    ["publications", "publications.html", "Publications"],
    ["news", "news.html", "News"],
    ["lab", "lab.html", "Lab Tour"],
    ["gallery", "gallery.html", "Gallery"]
  ];

  // Group logo (round badge); 96px source shown at ~40px so it stays sharp on high-DPI screens.
  var BRAND_SVG = '<img class="brand-mark" src="assets/img/brand/logo-96.png" width="40" height="40" alt="" aria-hidden="true">';

  function brand() {
    return (
      '<a class="brand" href="index.html" aria-label="Ren Research Group home">' + BRAND_SVG +
      '<span class="brand-text"><span class="brand-name">Ren Research Group</span>' +
      '<span class="brand-sub">Xiamen University</span></span></a>'
    );
  }

  function renderHeader(page) {
    var el = document.getElementById("site-header");
    if (!el) return;
    var links = NAV.map(function (n) {
      return '<a href="' + n[1] + '"' + (n[0] === page ? ' class="active" aria-current="page"' : "") + ">" + n[2] + "</a>";
    }).join("");
    links += '<a class="nav-cta' + (page === "join" ? " active" : "") + '" href="join.html">Join Us</a>';
    el.className = "site-header is-transparent";
    el.innerHTML =
      '<div class="container">' + brand() +
      '<nav class="nav" id="main-nav" aria-label="Main">' + links + "</nav>" +
      '<button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav">' + ICONS.menu + "</button>" +
      "</div>";

    var toggle = el.querySelector(".nav-toggle");
    var nav = el.querySelector(".nav");
    if (window.Theme) el.querySelector(".container").insertBefore(window.Theme.button(), toggle);
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.innerHTML = open ? ICONS.close : ICONS.menu;
      el.classList.toggle("menu-open", open);
      onScroll();
    });

    function onScroll() {
      var scrolled = window.scrollY > 24 || el.classList.contains("menu-open");
      el.classList.toggle("is-transparent", !scrolled);
      el.classList.toggle("is-scrolled", scrolled);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function renderFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    var year = new Date().getFullYear();
    el.className = "site-footer";
    el.innerHTML =
      '<div class="container"><div class="footer-grid">' +
      '<div>' + brand() +
      '<p class="footer-about">Advanced spectroscopic and electrochemical instrumentation and methodology for molecular-level studies of surfaces, interfaces, energy and biological systems.</p></div>' +
      "<div><h4>Explore</h4><ul>" +
      NAV.slice(1).map(function (n) { return '<li><a href="' + n[1] + '">' + n[2] + "</a></li>"; }).join("") +
      '<li><a href="join.html">Join Us</a></li></ul></div>' +
      "<div><h4>Affiliations</h4><ul>" +
      '<li><a href="https://en.xmu.edu.cn/" target="_blank" rel="noopener">Xiamen University</a></li>' +
      '<li><a href="https://chem.xmu.edu.cn/en/" target="_blank" rel="noopener">College of Chemistry &amp; Chemical Engineering</a></li>' +
      '<li><a href="https://pcoss.xmu.edu.cn/" target="_blank" rel="noopener">State Key Lab of PCOSS</a></li>' +
      '<li><a href="https://2011-ichem.xmu.edu.cn/en/" target="_blank" rel="noopener">iChEM Center</a></li>' +
      '<li><a href="https://www.ikkem.com/" target="_blank" rel="noopener">Tan Kah Kee Innovation Laboratory</a></li>' +
      '<li><a href="https://ramancloud.xmu.edu.cn/" target="_blank" rel="noopener">Raman Cloud</a></li>' +
      "</ul></div>" +
      "<div><h4>Contact</h4><ul>" +
      "<li>Room 434, Department of Chemistry, Siming Campus, Xiamen University, Xiamen 361005</li>" +
      "<li>Room 2301, IKKEM Building, Xiang'an Campus, Xiamen University, Xiamen 361102</li>" +
      '<li><a href="mailto:bren@xmu.edu.cn">bren@xmu.edu.cn</a> · 0592-2186532</li>' +
      "</ul></div>" +
      "</div>" +
      '<div class="footer-logos">' +
      '<a class="footer-logo xmu" href="https://www.xmu.edu.cn/" target="_blank" rel="noopener"><img src="assets/img/brand/xmu-logo.png" width="286" height="81" alt="Xiamen University" loading="lazy"></a>' +
      '<a class="footer-logo chem" href="https://chem.xmu.edu.cn/" target="_blank" rel="noopener"><img src="assets/img/brand/xmu-chem-logo.png" width="462" height="70" alt="College of Chemistry and Chemical Engineering, Xiamen University" loading="lazy"></a>' +
      '<a class="footer-logo pcoss" href="https://pcoss.xmu.edu.cn/" target="_blank" rel="noopener"><img src="assets/img/brand/pcoss-logo.png" width="668" height="73" alt="State Key Laboratory of Physical Chemistry of Solid Surfaces, Xiamen University" loading="lazy"></a>' +
      '<a class="footer-logo ikkem" href="https://www.ikkem.com/" target="_blank" rel="noopener"><img src="assets/img/brand/ikkem-logo.png" width="786" height="211" alt="Tan Kah Kee Innovation Laboratory" loading="lazy"></a>' +
      "</div>" +
      '<div class="footer-bottom"><span>© ' + year + " Ren Research Group, Xiamen University. All rights reserved.</span>" +
      "<span>厦门大学 化学化工学院 · 任斌课题组</span></div></div>";
  }

  /* ---- Spectrum path generator (sum of Lorentzian peaks) ---- */
  function spectrumPath(w, h, peaks, base, steps) {
    steps = steps || 600;
    var pts = [];
    for (var i = 0; i <= steps; i++) {
      var x = i / steps;
      var y = 0.02 * Math.sin(x * 37) * Math.sin(x * 11) + 0.05 * x;
      for (var k = 0; k < peaks.length; k++) {
        var p = peaks[k], d = (x - p[0]) / p[2];
        y += p[1] / (1 + d * d);
      }
      pts.push([x * w, base - y * h]);
    }
    return pts;
  }
  function toPath(pts) {
    return pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("");
  }

  var GRAD =
    '<defs><linearGradient id="specGrad" x1="0" x2="1"><stop offset="0" stop-color="#a9d3ff"/><stop offset=".45" stop-color="#4ca3ff"/><stop offset="1" stop-color="#2387e4"/></linearGradient>' +
    '<linearGradient id="specFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4ca3ff" stop-opacity=".16"/><stop offset="1" stop-color="#4ca3ff" stop-opacity="0"/></linearGradient></defs>';

  function heroSpectrum(el) {
    var W = 1600, H = 300, base = 280;
    var peaks = [[0.07, 0.08, 0.012], [0.15, 0.15, 0.008], [0.24, 0.1, 0.015], [0.33, 0.18, 0.007], [0.43, 0.12, 0.012],
      [0.56, 0.34, 0.008], [0.63, 0.95, 0.005], [0.69, 0.28, 0.012], [0.77, 0.62, 0.006], [0.85, 0.22, 0.018], [0.93, 0.42, 0.007]];
    var pts = spectrumPath(W, 240, peaks, base, 800);
    var d = toPath(pts);
    var labels = [[0.56, "1350"], [0.63, "1585"], [0.77, "2105"], [0.93, "2930"]];
    var lab = labels.map(function (l, i) {
      var idx = Math.round(l[0] * 800), p = pts[idx];
      var delay = (2.2 + i * 0.25).toFixed(2);
      return '<line class="peak-line" x1="' + p[0] + '" x2="' + p[0] + '" y1="' + (p[1] - 10) + '" y2="' + (p[1] - 34) + '" style="animation-delay:' + delay + 's"/>' +
        '<text class="peak-label" x="' + p[0] + '" y="' + (p[1] - 42) + '" text-anchor="middle" style="animation-delay:' + delay + 's">' + l[1] + "</text>";
    }).join("");
    el.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" aria-hidden="true">' + GRAD +
      '<path class="area" d="' + d + "L" + W + " " + H + "L0 " + H + 'Z"/>' +
      '<path class="trace" d="' + d + '"/>' + lab + "</svg>";
  }

  /* ---- Inner-page spectrum: a realistic Raman spectrum drawn from real peak tables ----
     Each page shows a different molecule. Peaks are Lorentzians at their literature positions
     (wavenumber cm-1, relative intensity, FWHM cm-1) on a gently curved fluorescence background,
     with a little seeded shot noise so the trace looks measured rather than drawn. */
  var SPECTRA = {
    // Rhodamine 6G, SERS
    research: { range: [400, 1800], tick: 200, seed: 7, bg: [0.10, 0.06, 0.05],
      peaks: [[612, 0.62, 12], [774, 0.36, 12], [1127, 0.30, 12], [1183, 0.40, 13], [1310, 0.42, 14],
        [1363, 0.95, 13], [1509, 1.0, 13], [1575, 0.46, 14], [1650, 0.80, 14]],
      labels: [612, 1363, 1509, 1650] },
    // 4-mercaptobenzoic acid, SERS
    publications: { range: [400, 1800], tick: 200, seed: 11, bg: [0.08, 0.05, 0.03],
      peaks: [[525, 0.10, 16], [845, 0.10, 16], [1015, 0.12, 10], [1077, 0.95, 10], [1140, 0.14, 12],
        [1182, 0.18, 12], [1380, 0.10, 22], [1420, 0.12, 22], [1588, 1.0, 12]],
      labels: [1077, 1588] },
    // Graphene: D, G, D' and 2D bands
    news: { range: [1200, 2900], tick: 300, seed: 5, bg: [0.06, 0.03, 0.02],
      peaks: [[1350, 0.18, 30], [1582, 0.55, 16], [1620, 0.08, 12], [2450, 0.05, 40], [2690, 1.0, 32]],
      labels: [1350, 1582, 2690] },
    // Pyridine adsorbed on silver, SERS
    gallery: { range: [500, 1700], tick: 200, seed: 3, bg: [0.12, 0.05, 0.06],
      peaks: [[623, 0.18, 12], [1008, 1.0, 9], [1036, 0.72, 9], [1068, 0.10, 10], [1148, 0.08, 12],
        [1215, 0.16, 12], [1482, 0.06, 14], [1595, 0.30, 12]],
      labels: [1008, 1595] }
  };

  function pageSpectrum(el) {
    var S = SPECTRA[document.body.getAttribute("data-page")] || SPECTRA.research;
    var W = 720, H = 276, x0 = 20, x1 = W - 20, base = 206, amp = 158, N = 680;
    var lo = S.range[0], hi = S.range[1];
    var s = S.seed * 9301 + 49297;
    function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    function clean(wn) {
      var t = (wn - lo) / (hi - lo), v = S.bg[0] + S.bg[1] * t + S.bg[2] * t * t;
      for (var k = 0; k < S.peaks.length; k++) {
        var p = S.peaks[k], d = (wn - p[0]) / (p[2] / 2);
        v += p[1] / (1 + d * d);
      }
      return v;
    }
    var vals = [], max = 0, i;
    for (i = 0; i <= N; i++) {
      var v = clean(lo + (hi - lo) * i / N);
      v += (rnd() + rnd() - 1) * 0.012 * Math.sqrt(v + 0.2);   // shot noise grows with signal
      vals.push(v);
      if (v > max) max = v;
    }
    function X(wn) { return x0 + (x1 - x0) * (wn - lo) / (hi - lo); }
    function Y(v) { return base - v / max * amp; }
    var d = "";
    for (i = 0; i <= N; i++) d += (i ? "L" : "M") + (x0 + (x1 - x0) * i / N).toFixed(1) + " " + Y(vals[i]).toFixed(1);

    var axisY = base + 12, axis = '<line class="ps-axis" x1="' + x0 + '" x2="' + x1 + '" y1="' + axisY + '" y2="' + axisY + '"/>';
    for (var wn = Math.ceil(lo / S.tick) * S.tick; wn <= hi; wn += S.tick) {
      var tx = X(wn).toFixed(1);
      axis += '<line class="ps-axis" x1="' + tx + '" x2="' + tx + '" y1="' + axisY + '" y2="' + (axisY + 5) + '"/>' +
        '<text class="ps-tick" x="' + tx + '" y="' + (axisY + 22) + '" text-anchor="middle">' + wn + "</text>";
    }
    axis += '<text class="ps-tick ps-unit" x="' + x1 + '" y="' + (axisY + 44) + '" text-anchor="end">Raman shift (cm⁻¹)</text>';

    var labels = S.labels.map(function (wn, j) {
      var px = X(wn).toFixed(1), py = Y(clean(wn)) - 8;
      var delay = (1.6 + j * 0.15).toFixed(2);
      return '<g class="ps-peak" style="animation-delay:' + delay + 's">' +
        '<line x1="' + px + '" x2="' + px + '" y1="' + py.toFixed(1) + '" y2="' + (py - 12).toFixed(1) + '"/>' +
        '<text x="' + px + '" y="' + (py - 17).toFixed(1) + '" text-anchor="middle">' + wn + "</text></g>";
    }).join("");

    el.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" aria-hidden="true">' +
      '<defs><linearGradient id="psGrad" x1="0" x2="1"><stop offset="0" stop-color="#7cbcff"/><stop offset=".5" stop-color="#2f8cf0"/><stop offset="1" stop-color="#1667c9"/></linearGradient>' +
      '<linearGradient id="psFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2f8cf0" stop-opacity=".18"/><stop offset="1" stop-color="#2f8cf0" stop-opacity="0"/></linearGradient></defs>' +
      axis +
      '<path class="ps-area" d="' + d + "L" + x1 + " " + base + "L" + x0 + " " + base + 'Z"/>' +
      '<path class="ps-trace" pathLength="1" d="' + d + '"/>' + labels + "</svg>";
  }

  /* ---- Large-title pages: once the big title scrolls under the header, a slim bar with the
     page title stays pinned below the header; the big header fades as it scrolls away ---- */
  function pageBar() {
    var hero = document.querySelector(".page-hero-collapse");
    var h1 = hero && hero.querySelector("h1");
    if (!h1) return;
    document.documentElement.classList.add("has-pagebar");
    var bar = document.createElement("div");
    bar.className = "page-bar";
    bar.setAttribute("aria-hidden", "true");
    bar.innerHTML = '<div class="page-bar-inner"><span class="page-bar-title">' + esc(h1.textContent) + "</span></div>";
    var header = document.getElementById("site-header");
    header.parentNode.insertBefore(bar, header.nextSibling);
    var ticking = false;
    function update() {
      ticking = false;
      var hh = header.getBoundingClientRect().height;
      var r = h1.getBoundingClientRect();
      bar.classList.toggle("show", r.bottom <= hh + 6);
      var span = Math.max(1, hero.offsetHeight - hh);
      var k = Math.min(1, Math.max(0, window.scrollY / span));
      hero.style.setProperty("--k", k.toFixed(3));   // CSS fades the title, text and spectrum with it
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---- Lightbox ---- */
  var lb;
  function openLightbox(src, alt) {
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.innerHTML = '<img alt=""><button class="lightbox-close" aria-label="Close">' + ICONS.close + "</button>";
      lb.addEventListener("click", function () { lb.classList.remove("open"); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });
      document.body.appendChild(lb);
    }
    var img = lb.querySelector("img");
    img.src = src;
    img.alt = alt || "";
    lb.classList.add("open");
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-zoom]") : null;
    if (!t) return;
    var img = t.tagName === "IMG" ? t : t.querySelector("img");
    if (!img) return;
    e.preventDefault();
    openLightbox(img.currentSrc || img.src, img.alt);
  });

  /* ---- Reveal on scroll ---- */
  function initReveal(root) {
    var els = (root || document).querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
  }

  function backToTop() {
    var b = document.createElement("button");
    b.className = "back-top";
    b.setAttribute("aria-label", "Back to top");
    b.innerHTML = ICONS.up;
    b.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    document.body.appendChild(b);
    window.addEventListener("scroll", function () { b.classList.toggle("show", window.scrollY > 900); }, { passive: true });
  }

  /* ---- Background light: a few large, very blurred patches flowing slowly (bottom band + two near the top) ---- */
  function backgroundFx() {
    if (document.querySelector(".bg-fx")) return;
    // [left %, anchored edge, offset %, width vw, colour (0 light blue, 1 sky cyan, 2 pale teal-green), drift vw, rise px, duration s]
    var patches = [
      [8, "bottom", -11, 42, 0, 14, 40, 58],
      [34, "bottom", -16, 36, 1, -12, 30, 72],
      [58, "bottom", -12, 48, 2, 16, 46, 64],
      [84, "bottom", -15, 40, 0, -14, 36, 50],
      [22, "bottom", -21, 54, 2, 10, 24, 80],
      [70, "bottom", -22, 50, 1, -10, 28, 68],
      [90, "top", -16, 44, 1, -10, -30, 66],   // top-right
      [12, "top", -20, 36, 2, 12, -24, 76]     // top-left
    ];
    var now = Date.now() / 1000; // shared clock: the flow continues smoothly from page to page
    var html = patches.map(function (p, i) {
      return '<span class="fx-blob c' + p[4] + '" style="left:' + p[0] + "%;" + p[1] + ":" + p[2] + "%;--w:" + p[3] +
        "vw;--fx:" + p[5] + "vw;--fy:" + p[6] + "px;animation-duration:" + p[7] + "s;animation-delay:" + (-((now + i * 9) % p[7])).toFixed(2) + 's"></span>';
    }).join("");
    var fx = document.createElement("div");
    fx.className = "bg-fx";
    fx.setAttribute("aria-hidden", "true");
    fx.innerHTML = html;
    document.body.insertBefore(fx, document.body.firstChild);
  }

  /* ---- Liquid Glass: the specular highlight follows the pointer (fine pointers only) ---- */
  var GLASS_SEL = ".r-card, .person, .pub, .news-card, .inst, .honor, .link-card, .position-card, .album-grid figure, " +
    ".pi-card, .profile-card, .address-card, .hiring-card, .scholar-link, .btn-outline, .btn-ghost, .chip, " +
    ".year-nav-list button, .icon-btn, .search input, .back-top";
  function glassPointer() {
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var pending = null, last = null;
    document.addEventListener("pointermove", function (e) {
      var el = e.target.closest ? e.target.closest(GLASS_SEL) : null;
      if (!el) return;
      last = { el: el, x: e.clientX, y: e.clientY };
      if (pending) return;
      pending = requestAnimationFrame(function () {
        pending = null;
        var r = last.el.getBoundingClientRect();
        last.el.style.setProperty("--mx", Math.round(last.x - r.left) + "px");
        last.el.style.setProperty("--my", Math.round(last.y - r.top) + "px");
      });
    }, { passive: true });
  }

  /* ---- Small helpers shared by page scripts ---- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function newsKind(text) {
    if (/award|prize|fellow|elected|honou?r/i.test(text)) return ["award", "Award"];
    if (/paper|article|published|review/i.test(text)) return ["paper", "Paper"];
    return ["event", "Event"];
  }
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ---- Page transitions ----
     Cross-document View Transitions are declared in CSS (@view-transition); they need the site to be
     served over http(s) — not opened as file:// — and Chrome/Edge 126+ or Safari 18.2+.
     Here: (a) content already on screen skips its own reveal when arriving through a transition,
           (b) prerender in-site pages on hover so the switch is near-instant. */
  var rootEl = document.documentElement;
  window.addEventListener("pagereveal", function (e) {
    if (!e.viewTransition) return;
    rootEl.classList.add("pt-arrive");
    var done = function () { setTimeout(function () { rootEl.classList.remove("pt-arrive"); }, 60); };
    e.viewTransition.finished.then(done, done);
  });

  if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
    var rules = document.createElement("script");
    rules.type = "speculationrules";
    rules.textContent = JSON.stringify({
      prerender: [{
        source: "document",
        where: { and: [{ href_matches: "/*" }, { not: { selector_matches: "[target], [download]" } }] },
        eagerness: "moderate"
      }]
    });
    document.head.appendChild(rules);
  }

  /* Slideshow shared by the home Highlights and Lab Tour.
     `car` holds .carousel-track (already filled with n .carousel-slide), .carousel-dots and [data-dir] arrows. */
  function carousel(car, n, opts) {
    opts = opts || {};
    var track = car.querySelector(".carousel-track"), dots = car.querySelector(".carousel-dots");
    if (!n) return;
    dots.innerHTML = Array.apply(null, Array(n)).map(function (_, i) {
      return '<button role="tab" aria-label="Slide ' + (i + 1) + '" data-i="' + i + '"></button>';
    }).join("");
    var idx = 0, timer, delay = opts.delay || 6000;
    function go(i) {
      idx = (i + n) % n;
      track.style.transform = "translateX(" + -idx * 100 + "%)";
      dots.querySelectorAll("button").forEach(function (b, j) {
        b.classList.toggle("active", j === idx);
        b.setAttribute("aria-selected", j === idx);
      });
      if (opts.onChange) opts.onChange(idx);
    }
    function auto() { clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, delay); }
    dots.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { go(+b.dataset.i); auto(); } });
    car.querySelectorAll("[data-dir]").forEach(function (b) {
      b.addEventListener("click", function () { go(idx + +b.dataset.dir); auto(); });
    });
    car.addEventListener("mouseenter", function () { clearInterval(timer); });
    car.addEventListener("mouseleave", auto);
    var sx = null;
    car.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    car.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); auto(); }
      sx = null;
    });
    go(0); auto();
  }

  window.Site = {
    icons: ICONS, esc: esc, newsKind: newsKind, months: MONTHS,
    initReveal: initReveal, openLightbox: openLightbox, carousel: carousel,
    data: window.SITE_DATA || {}
  };

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    renderHeader(page);
    renderFooter();
    backgroundFx();
    glassPointer();
    var hs = document.querySelector(".hero-spectrum");
    if (hs) heroSpectrum(hs);
    document.querySelectorAll(".page-hero-spec").forEach(pageSpectrum);
    pageBar();
    document.querySelectorAll("[data-icon]").forEach(function (e) { e.innerHTML = ICONS[e.getAttribute("data-icon")] || ""; });
    backToTop();
    initReveal();
  });
})();
