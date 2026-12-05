/* Divo prototype: GLASS variant. Renders every page from window.DIVO (../shared/content.js). */
(function () {
  "use strict";
  var D = window.DIVO;
  if (!D) { return; }
  var page = document.body.getAttribute("data-page");
  var theme = document.body.getAttribute("data-theme");

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function map(arr, fn) { return arr.map(fn).join(""); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  var ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.900 1.900 6.500 5.500"/><path d="M16 4.800a3.500 3.500 0 010 6.400M18.500 14.900c1.700.8 2.700 2.500 3 5.100"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3z"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M14.800 9.200c-.5-.9-1.500-1.400-2.800-1.400-1.700 0-2.900.8-2.900 2.100 0 3 5.900 1.200 5.900 4.200 0 1.300-1.200 2.100-3 2.100-1.400 0-2.500-.6-3-1.600M12 6v1.800M12 16.200V18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M5.300 18.700l1.800-1.800M16.900 7.100l1.800-1.800"/>',
    moon: '<path d="M20.500 14.200A8.500 8.500 0 019.800 3.500a8.500 8.500 0 1010.700 10.700z"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'
  };
  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONS[name] + "</svg>";
  }
  function btn(label, href, kind, extra) {
    return '<a class="btn btn--' + (kind || "primary") + (extra ? " " + extra : "") + '" href="' + esc(href) + '">' + esc(label) + icon("arrow") + "</a>";
  }
  function status(key) {
    return '<span class="status status--' + key + '"><i></i>' + esc(D.brands.statusLabels[key]) + "</span>";
  }
  function secHead(eyebrow, title, sub, extra) {
    return '<div class="sec-head reveal' + (extra ? " sec-head--row" : "") + '"><div style="display:grid;gap:16px">' +
      (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + "</p>" : "") +
      "<h2>" + esc(title) + "</h2>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + "</div>" + (extra || "") + "</div>";
  }

  /* image fallbacks: the designed fallback is the default state; a loaded image covers it */
  window.DV = {
    ok: function (img) { if (img.naturalWidth > 1) { img.parentNode.classList.add("has-img"); } else { img.remove(); } },
    bad: function (img) { img.remove(); }
  };
  var IMG_EVT = ' onload="DV.ok(this)" onerror="DV.bad(this)"';

  function initials(name) {
    var w = name.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean);
    return (w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2)).toUpperCase();
  }
  function rosterItem(name) {
    for (var i = 0; i < D.creators.roster.length; i++) { if (D.creators.roster[i].name === name) { return D.creators.roster[i]; } }
    return { name: name, img: "" };
  }
  function avatar(c, style) {
    var hue = 0, i;
    for (i = 0; i < c.name.length; i++) { hue = (hue * 31 + c.name.charCodeAt(i)) % 360; }
    return '<span class="avatar" style="--h:' + hue + ";" + (style || "") + '"><span class="avatar__in" aria-hidden="true">' + esc(initials(c.name)) + "</span>" +
      (c.img ? '<img src="' + esc(c.img) + '" alt="' + esc(c.name) + '" loading="lazy"' + IMG_EVT + ">" : "") + "</span>";
  }
  function logo(name, cls) {
    return '<span class="logo-tile' + (cls ? " " + cls : "") + '" title="' + esc(name) + '"><span class="logo-tile__name">' + esc(name) + "</span>" +
      '<img src="../assets/brands/' + D.brandSlug(name) + '.jpg" alt="' + esc(name) + '" loading="lazy"' + IMG_EVT + "></span>";
  }
  function campIndex(slug) {
    for (var i = 0; i < D.work.campaigns.length; i++) { if (D.work.campaigns[i].slug === slug) { return i; } }
    return 0;
  }
  function poster(c, opts) {
    opts = opts || {};
    var v = opts.v != null ? opts.v : campIndex(c.slug) % 5;
    return '<span class="poster pv-' + v + (opts.cls ? " " + opts.cls : "") + '">' +
      '<span class="poster__scrim"></span>' +
      '<span class="poster__meta">' + esc(opts.meta || c.brand) + "</span>" +
      '<span class="poster__title">' + esc(opts.title || c.title) + "</span>" +
      (opts.sub ? '<span class="poster__sub">' + esc(opts.sub) + "</span>" : "") +
      '<span class="poster__logo"><img src="../assets/brands/' + D.brandSlug(c.brand) + '.jpg" alt=""' + IMG_EVT + "></span>" +
      '<img src="../assets/campaigns/' + esc(opts.file || c.slug) + '.jpg" alt="' + esc(c.title) + '" loading="lazy"' + IMG_EVT + ">" +
      (opts.inner || "") + "</span>";
  }
  function workCard(c, i, wide) {
    return '<a class="work-card glass lift reveal' + (wide ? " span-3" : "") + '" href="case-study.html" style="--rd:' + (i % 3) * 0.08 + 's">' +
      poster(c) +
      '<span class="work-card__body"><span class="eyebrow">' + esc(c.category) + "</span>" +
      "<h3>" + esc(c.title) + "</h3><p>" + esc(c.card) + "</p>" +
      '<span class="result"><strong>' + esc(c.resultShort) + "</strong><span>" + esc(c.resultLabel) + "</span></span></span></a>";
  }

  /* ---------- nav + footer ---------- */
  var current = { home: "index.html", brands: "brands.html", creators: "creators.html", "case": "case-study.html" }[page];
  function navLinks(cls) {
    return map(D.nav, function (n) {
      return '<a class="' + cls + '" href="' + esc(n.href) + '"' + (n.href === current ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a>";
    });
  }
  function renderNav() {
    var b = btn(D.cta.brands, "brands.html#contact", "primary", "btn--sm");
    var c = btn(D.cta.creators, "creators.html#contact", "glass", "btn--sm");
    document.getElementById("nav").innerHTML =
      '<div class="nav__bar glass">' +
      '<a class="nav__logo" href="index.html" aria-label="Divo home"><img src="' + D.assets.logo + '" alt="Divo" width="1380" height="650"></a>' +
      '<nav class="nav__links" aria-label="Main">' + navLinks("") + "</nav>" +
      '<button class="nav__mode" type="button" aria-label="Light mode" aria-pressed="false">' +
      icon("moon").replace('class="icon"', 'class="icon i-moon"') + icon("sun").replace('class="icon"', 'class="icon i-sun"') + "</button>" +
      '<div class="nav__cta">' + b + c + "</div>" +
      '<button class="nav__toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-panel">' +
      icon("menu").replace('class="icon"', 'class="icon i-menu"') + icon("close").replace('class="icon"', 'class="icon i-close"') + "</button></div>" +
      '<nav class="nav__panel glass" id="nav-panel" aria-label="Menu">' + navLinks("nav__m") + b.replace(" btn--sm", "") + c.replace(" btn--sm", "") + "</nav>";
    var nav = document.getElementById("nav");
    var toggle = nav.querySelector(".nav__toggle");
    function set(open) { nav.classList.toggle("is-open", open); toggle.setAttribute("aria-expanded", String(open)); }
    toggle.addEventListener("click", function () { set(!nav.classList.contains("is-open")); });
    nav.querySelector(".nav__panel").addEventListener("click", function (e) { if (e.target.closest("a")) { set(false); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { set(false); } });
    if (/[?&]menu=open/.test(location.search)) { set(true); }

    /* light / dark switch: <html data-theme> is set before first paint by the inline script in <head> */
    var root = document.documentElement, mode = nav.querySelector(".nav__mode");
    function syncMode() { mode.setAttribute("aria-pressed", String(root.getAttribute("data-theme") === "light")); }
    mode.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("divo-glass-theme", next); } catch (err) { /* file:// may block storage */ }
      syncMode();
    });
    syncMode();
  }
  function renderFooter() {
    var f = D.footer;
    var hrefs = { Brands: "brands.html", Creators: "creators.html", Work: "case-study.html", Contact: "#contact" };
    document.getElementById("footer").innerHTML =
      '<div class="wrap"><div class="footer__panel glass glass--lg">' +
      '<div class="footer__brand"><img class="divo" src="' + D.assets.logo + '" alt="Divo" width="1380" height="650">' +
      '<div class="footer__wmi"><img src="' + D.assets.warnerBlack + '" alt="Warner Music India" width="480" height="130"><span>' + esc(f.line) + "</span></div></div>" +
      "<div><h4>" + esc(D.nav[D.nav.length - 1].label) + '</h4><p class="footer__company">' + esc(f.company) + "</p><address>" + esc(f.address) + "</address>" +
      '<div class="footer__mail">' + map(f.emails, function (e) { return '<a href="mailto:' + esc(e) + '">' + esc(e) + "</a>"; }) + "</div></div>" +
      '<div><h4>Divo</h4><div class="footer__links">' + map(f.links, function (l) { return '<a href="' + (hrefs[l] || "#") + '">' + esc(l) + "</a>"; }) + "</div></div>" +
      '</div><div class="footer__base"><span>' + esc(f.company) + "</span><span>" + esc(f.line) + "</span></div></div>";
  }

  /* ---------- HOME ---------- */
  function home() {
    var h = D.home, camps = D.work.campaigns, roster = D.creators.roster;
    var parts = h.headline.split(". ");
    var head = parts.length > 1 ? esc(parts[0]) + '. <span class="grad">' + esc(parts.slice(1).join(". ")) + "</span>" : esc(h.headline);
    var wwdIcons = ["compass", "users", "film", "coin", "trend"];
    var vis = {
      brands: '<span class="fan" aria-hidden="true">' + map([camps[0], camps[2], camps[1], camps[4]], function (c) { return poster(c); }) + "</span>",
      creators: '<span class="cluster" aria-hidden="true">' + map(roster.slice(0, 6), function (c) { return avatar(c); }) + "</span>"
    };
    var brandChips = map(D.headlineBrands, function (b) { return logo(b, "logo-tile--lg"); });

    return '' +
      '<section class="hero hero--center"><div class="wrap"><div class="hero__stack">' +
      '<p class="pill reveal"><i></i>' + esc(h.tag) + "</p>" +
      '<h1 class="reveal" style="--rd:.06s">' + head + "</h1>" +
      '<p class="lead reveal" style="--rd:.12s">' + esc(h.sub) + "</p></div>" +
      '<div class="paths">' + map(h.paths, function (p, i) {
        return '<a class="path path--' + p.key + ' glass reveal" href="' + esc(p.href) + '" style="--rd:' + (0.18 + i * 0.1) + 's">' +
          '<span class="path__top"><span class="path__label">' + esc(p.label) + '</span><span class="path__go">' + icon("arrow") + "</span></span>" +
          '<span class="path__vis">' + vis[p.key] + "</span>" +
          '<span class="path__txt"><h2>' + esc(p.title) + '</h2><span class="path__line">' + esc(p.line) + '</span><p class="body">' + esc(p.body) + "</p>" +
          '<span class="btn ' + (p.key === "brands" ? "btn--primary" : "btn--glass") + '">' + esc(p.cta) + icon("arrow") + "</span></span></a>";
      }) + "</div></div></section>" +

      '<section class="tight" aria-label="Proof"><div class="wrap"><ul class="proof glass glass--lg reveal">' + map(h.proof, function (p) {
        return '<li class="proof__item"><span class="proof__val">' + esc(p.value) + '</span><span class="proof__label">' + esc(p.label) + "</span>" +
          (p.note ? '<span class="proof__note">' + esc(p.note) + "</span>" : "") + "</li>";
      }) + "</ul></div></section>" +

      '<section><div class="wrap">' + secHead("Divo", "What we do") +
      '<div class="grid g-6">' + map(h.whatWeDo, function (w, i) {
        return '<article class="card glass lift reveal' + (i < 2 ? " span-3" : "") + '" style="--rd:' + (i % 3) * 0.08 + 's"><span class="card__icon">' + icon(wwdIcons[i]) + "</span><h3>" + esc(w.title) + "</h3><p>" + esc(w.body) + "</p></article>";
      }) + "</div></div></section>" +

      '<section id="work"><div class="wrap">' + secHead("Work", "Featured work", D.work.intro) +
      '<div class="grid g-6">' + map(camps, function (c, i) { return workCard(c, i, i < 2); }) + "</div></div></section>" +

      '<section class="tight"><div class="wrap">' + secHead(h.paths[0].label, "Brands") + "</div>" +
      '<div class="marquee reveal"><div class="marquee__track"><div class="marquee__set">' + brandChips + '</div><div class="marquee__set" aria-hidden="true">' + brandChips + "</div></div></div></section>" +

      '<section class="tight"><div class="wrap">' + secHead(h.paths[1].label, "Creators", null, btn(D.cta.creators, "creators.html", "glass")) +
      '<ul class="strip glass glass--lg reveal">' + map(roster, function (c) { return "<li>" + avatar(c) + "<b>" + esc(c.name) + "</b></li>"; }) + "</ul></div></section>" +

      '<section><div class="wrap">' + secHead("Divo", "Why Divo") +
      '<div class="grid g-4">' + map(h.whyDivo, function (w, i) {
        return '<article class="card glass lift reveal" style="--rd:' + i * 0.07 + 's"><span class="card__num">' + pad(i + 1) + "</span><h3>" + esc(w.title) + "</h3><p>" + esc(w.body) + "</p></article>";
      }) + "</div></div></section>" +

      '<section id="contact"><div class="wrap"><div class="closing glass glass--lg reveal">' +
      "<h2>" + head + "</h2>" +
      '<div class="duo">' + map(h.paths, function (p) {
        return '<div><p class="eyebrow" style="color:' + (p.key === "brands" ? "var(--red-soft)" : "var(--lime)") + '">' + esc(p.label) + "</p><h3>" + esc(p.line) + "</h3>" +
          btn(p.cta, p.href + "#contact", p.key === "brands" ? "primary" : "glass") + "</div>";
      }) + "</div></div></div></section>";
  }

  /* ---------- BRANDS ---------- */
  function form(f, opts) {
    opts = opts || {};
    var last = f.fields.length - 1;
    return '<form class="form glass glass--lg reveal" novalidate>' +
      "<h3>" + esc(f.title) + '</h3><p class="form__intro">' + esc(f.intro) + '</p><div class="form__grid">' +
      map(f.fields, function (label, i) {
        var id = "f-" + page + "-" + i;
        var isMail = /email/i.test(label) && !/phone/i.test(label);
        var area = opts.textareaLast && i === last;
        var full = area || (opts.fullFrom != null && i >= opts.fullFrom);
        return '<div class="field' + (full ? " field--full" : "") + '"><label for="' + id + '">' + esc(label) + "</label>" +
          (area ? '<textarea id="' + id + '" name="' + id + '" rows="4"></textarea>'
                : '<input id="' + id + '" name="' + id + '" type="' + (isMail ? "email" : "text") + '"' + (i === 0 ? ' autocomplete="name"' : isMail ? ' autocomplete="email"' : "") + ">") + "</div>";
      }) +
      (f.choices ? '<fieldset class="field field--full"><legend>' + esc(f.choiceLabel) + '</legend><div class="pills">' +
        map(f.choices, function (c, i) { return '<label><input type="radio" name="interest" value="' + esc(c) + '"' + (i === 0 ? " checked" : "") + "><span>" + esc(c) + "</span></label>"; }) + "</div></fieldset>" : "") +
      '</div><button class="btn btn--primary" type="submit">' + esc(f.submit) + icon("arrow") + "</button></form>";
  }

  function brands() {
    var b = D.brands, camps = D.work.campaigns;
    return '' +
      '<section class="hero hero--split hero--brands"><div class="wrap"><div class="hero__stack">' +
      '<p class="pill reveal"><i></i>' + esc(b.tag) + "</p>" +
      '<h1 class="reveal" style="--rd:.06s">' + esc(b.headline) + "</h1>" +
      '<p class="lead reveal" style="--rd:.12s">' + esc(b.sub) + "</p>" +
      '<div class="btn-row reveal" style="--rd:.18s">' + btn(b.ctas[1], "#contact", "primary") + btn(b.ctas[0], "#work", "glass") + "</div></div>" +
      '<a class="cs-poster glass glass--lg lift reveal" href="case-study.html" style="--rd:.2s;justify-self:end;width:100%;max-width:440px">' +
      poster(camps[0], { meta: camps[0].platform + " / " + camps[0].resultShort + " " + camps[0].resultLabel }) + "</a>" +
      "</div></section>" +

      '<section class="tight"><div class="wrap"><div class="split">' +
      '<div class="reveal" style="display:grid;gap:16px"><p class="eyebrow">' + esc(b.tag) + "</p><h2>" + esc(b.more.title) + "</h2></div>" +
      '<div class="split__body reveal" style="--rd:.1s">' + map(b.more.body, function (p) { return "<p>" + esc(p) + "</p>"; }) + "</div></div></div></section>" +

      '<section class="tight"><div class="wrap">' + secHead(null, "How it works") +
      '<ol class="flow">' + map(b.howItWorks, function (s, i) {
        return '<li class="glass reveal" style="--rd:' + i * 0.06 + 's"><b>' + pad(i + 1) + "</b><span>" + esc(s) + "</span></li>";
      }) + "</ol></div></section>" +

      '<section><div class="wrap">' + secHead(b.tag, "Capabilities") +
      '<div class="grid g-3">' + map(b.capabilities, function (c, i) {
        return '<article class="card glass lift reveal" style="--rd:' + (i % 3) * 0.07 + 's"><div class="card__top"><span class="card__num">' + pad(i + 1) + "</span>" + status(c.status) + "</div><h3>" + esc(c.title) + "</h3><p>" + esc(c.body) + "</p></article>";
      }) + "</div></div></section>" +

      '<section class="tight"><div class="wrap"><p class="statement reveal">' + esc(b.altHeadline) + "</p></div></section>" +

      '<section id="work"><div class="wrap">' + secHead("Work", "Selected work", D.work.intro) +
      '<div class="work-rows">' + map(camps, function (c) {
        return '<a class="work-row glass glass--lg lift reveal" href="case-study.html">' + poster(c) +
          '<span class="work-row__body"><span class="tags"><span class="tag">' + esc(c.category) + '</span><span class="tag">' + esc(c.platform) + "</span></span>" +
          "<h3>" + esc(c.title) + "</h3>" +
          '<dl class="kv"><div><dt>Objective</dt><dd>' + esc(c.objective) + "</dd></div><div><dt>Campaign</dt><dd>" + esc(c.campaign) + "</dd></div></dl>" +
          '<span class="result"><strong>' + esc(c.resultShort) + "</strong><span>" + esc(c.resultLabel) + "</span></span></span></a>";
      }) + "</div></div></section>" +

      '<section><div class="wrap">' + secHead(null, "Brands") +
      '<div class="wall">' + map(D.logoWall, function (cat) {
        return '<div class="wall__cat glass glass--lg reveal"><h3>' + esc(cat.category) + '</h3><div class="wall__groups">' + map(cat.groups, function (g) {
          return '<div class="wall__group' + (g.parent ? " has-parent" : "") + '">' +
            (g.parent ? '<div class="wall__parent">' + logo(g.parent, "logo-tile--parent") + "<b>" + esc(g.parent) + "</b></div>" : "") +
            '<div class="wall__brands">' + map(g.brands, function (n) { return logo(n); }) + "</div></div>";
        }) + "</div></div>";
      }) + "</div></div></section>" +

      '<section class="tight"><div class="wrap">' + secHead("Work", "Case studies by category") +
      '<div class="grid g-3 cats">' + map(D.work.categories, function (c, i, all) {
        return '<article class="cat glass lift reveal' + (i === 0 || i === all.length - 1 ? " wide" : "") + '" style="--rd:' + (i % 3) * 0.07 + 's"><span class="cat__n">' + pad(i + 1) + "</span><h3>" + esc(c.title) + "</h3><p>" + esc(c.body) + "</p>" +
          '<div class="tags">' + map(c.brands, function (n) { return '<span class="tag">' + esc(n) + "</span>"; }) + "</div></article>";
      }) + "</div></div></section>" +

      '<section><div class="wrap">' + secHead(null, "Showreels") +
      '<div class="grid g-2">' + map(b.showreels, function (s, i) {
        return '<article class="reel glass glass--lg reveal" style="--rd:' + i * 0.08 + 's"><span class="poster pv-' + (i ? 2 : 4) + '"><span class="poster__scrim"></span><span class="poster__meta">Showreel</span><span class="poster__title">' + esc(s.title) + "</span>" +
          '<button class="play" type="button" aria-label="' + esc(s.cta) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l13-7.500z"/></svg></button></span>' +
          '<div class="reel__body"><h3>' + esc(s.title) + "</h3><p>" + esc(s.body) + '</p><a class="textlink" href="#">' + esc(s.cta) + icon("arrow") + "</a></div></article>";
      }) + "</div></div></section>" +

      '<section class="tight"><div class="wrap"><div class="platforms glass glass--lg reveal">' +
      '<div class="platforms__txt"><small>' + esc(b.platforms.title) + "</small><h2>Platforms we work across</h2><p>" + esc(b.platforms.body) + "</p><p>" + esc(b.partners) + "</p></div>" +
      '<ul class="platforms__list">' + map(b.platforms.list, function (p) { return '<li class="logo-chip">' + esc(p) + "</li>"; }) + "</ul></div></div></section>" +

      '<section id="contact"><div class="wrap"><div class="contact">' +
      '<div class="contact__txt reveal"><p class="eyebrow">' + esc(D.cta.brands) + "</p><h2>" + esc(b.closing.title) + '</h2><p class="lead">' + esc(b.closing.body) + "</p>" +
      '<a class="maillink" href="mailto:' + esc(b.closing.email) + '">' + icon("mail") + esc(b.closing.email) + "</a></div>" +
      form(b.form, { textareaLast: true, fullFrom: 2 }) + "</div></div></section>";
  }

  /* ---------- CREATORS ---------- */
  function creators() {
    var c = D.creators, P = D.assets.photos;
    var spots = [["50%", "50%", "39%"], ["15%", "22%", "25%"], ["84%", "19%", "19%"], ["87%", "64%", "20%"], ["17%", "76%", "18%"], ["54%", "90%", "24%"], ["50%", "7%", "15%"]];
    return '' +
      '<section class="hero hero--split hero--creators"><div class="wrap"><div class="hero__stack">' +
      '<p class="pill reveal"><i></i>' + esc(c.tag) + "</p>" +
      '<h1 class="reveal" style="--rd:.06s">' + esc(c.headline) + "</h1>" +
      '<p class="tagline reveal" style="--rd:.1s">' + esc(c.tagline) + "</p>" +
      '<p class="lead reveal" style="--rd:.14s">' + esc(c.sub) + "</p>" +
      '<div class="btn-row reveal" style="--rd:.18s">' + btn(c.join.cta, "#contact", "primary") + "</div>" +
      '<div class="lockup glass reveal" style="--rd:.22s"><img class="divo" src="' + D.assets.logo + '" alt="Divo" width="1380" height="650"><i></i><img class="wmi" src="' + D.assets.warnerBlack + '" alt="Warner Music India" width="480" height="130"></div>' +
      "</div>" +
      '<div class="orbit reveal" style="--rd:.2s">' + map(c.roster, function (r, i) {
        return avatar(r, "--x:" + spots[i][0] + ";--y:" + spots[i][1] + ";--s:" + spots[i][2] + ";--d:-" + i * 1.3 + "s");
      }) + "</div></div></section>" +

      '<section class="tight" aria-label="Timeline"><div class="wrap"><div class="tl">' + map(c.timeline, function (t, i) {
        return '<article class="tl__item glass glass--lg reveal" style="--rd:' + i * 0.1 + 's"><span class="tl__year">' + esc(t.year) + "</span><h3>" + esc(t.title) + "</h3><p>" + esc(t.body) + "</p></article>";
      }) + '<span class="tl__arrow" aria-hidden="true">' + icon("arrow") + "</span></div></div></section>" +

      '<section><div class="wrap"><div class="story">' + map(c.sections, function (s, i) {
        var extras = "";
        if (s.flow) {
          extras += '<div class="steps4">' + map(s.flow, function (f, j) { return (j ? icon("arrow") : "") + "<span>" + esc(f) + "</span>"; }) + "</div>";
        }
        if (s.creators) {
          extras += '<div class="people">' + map(s.creators, function (n) { return '<span class="person">' + avatar(rosterItem(n)) + esc(n) + "</span>"; }) + "</div>";
        }
        if (s.badge) { extras += '<span class="badge-dev"><i></i>' + esc(s.badge) + "</span>"; }
        var media = "";
        if (s.photos) {
          media = '<figure class="chapter__media"><div class="photos ' + (s.photos.length > 1 ? "photos--two" : "photos--one") + '">' +
            map(s.photos, function (k) { return '<img src="' + P[k] + '" alt="' + esc(s.caption || s.title) + '" loading="lazy">'; }) + "</div>" +
            (s.caption ? "<figcaption>" + esc(s.caption) + "</figcaption>" : "") + "</figure>";
        }
        return '<article class="chapter glass glass--lg reveal" id="' + esc(s.key) + '"><div class="chapter__head"><span class="chapter__n" aria-hidden="true">' + pad(i + 1) + '</span><p class="eyebrow">' + esc(s.tag) + "</p><h2>" + esc(s.title) + "</h2></div>" +
          '<div class="chapter__main"><p>' + esc(s.body) + "</p>" + extras + "</div>" + media + "</article>";
      }) + "</div></div></section>" +

      '<section class="tight"><div class="wrap">' + secHead(c.tagline, "Services") +
      '<div class="grid g-4">' + map(c.services, function (s, i) {
        return '<article class="card glass lift reveal" style="--rd:' + i * 0.07 + 's"><div class="card__top"><span class="card__num">' + pad(i + 1) + "</span>" + status(s.status) + "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.body) + "</p></article>";
      }) + "</div></div></section>" +

      '<section><div class="wrap">' + secHead("Divo Creators", "Creators") +
      '<ul class="roster">' + map(c.roster, function (r, i) {
        return '<li class="glass lift reveal" style="--rd:' + i * 0.05 + 's">' + avatar(r) + "<b>" + esc(r.name) + "</b></li>";
      }) + "</ul></div></section>" +

      '<section class="tight"><div class="wrap"><figure class="join reveal"><img src="' + P[c.join.photo] + '" alt="' + esc(c.join.caption) + '" loading="lazy">' +
      '<div class="join__panel glass glass--lg"><p class="eyebrow">' + esc(c.join.tag) + "</p><h2>" + esc(c.join.title) + "</h2><p>" + esc(c.join.body) + "</p>" + btn(c.join.cta, "#contact", "primary") + "</div>" +
      '<figcaption class="join__cap">' + esc(c.join.caption) + "</figcaption></figure></div></section>" +

      '<section id="contact"><div class="wrap" style="max-width:920px">' + form(c.form, { fullFrom: 2 }) + "</div></section>";
  }

  /* ---------- CASE STUDY ---------- */
  function caseStudy() {
    var s = D.caseStudy, camps = D.work.campaigns;
    var others = camps.filter(function (c) { return c.slug !== s.slug; });
    var meta = [["Category", s.category], ["Platform", s.platform], ["Period", s.period], ["Format", s.format]];
    return '' +
      '<section class="hero hero--split cs-hero"><div class="wrap"><div class="hero__stack">' +
      '<nav class="crumbs reveal" aria-label="Breadcrumb"><a href="brands.html#work">Work</a><span aria-hidden="true">/</span><span>' + esc(s.title) + "</span></nav>" +
      '<div class="cs-brand reveal"><span class="pill"><i></i>' + esc(s.brand) + '</span><span class="tag">' + esc(s.parent) + "</span></div>" +
      '<h1 class="reveal" style="--rd:.06s">' + esc(s.title) + "</h1>" +
      '<p class="lead reveal" style="--rd:.12s">' + esc(s.summary) + "</p>" +
      '<dl class="meta reveal" style="--rd:.16s">' + map(meta, function (m) { return "<div><dt>" + m[0] + "</dt><dd>" + esc(m[1]) + "</dd></div>"; }) + "</dl></div>" +
      '<div class="cs-poster glass glass--lg reveal" style="--rd:.2s;justify-self:end;width:100%;max-width:440px">' + poster(s, { meta: s.brand + " / " + s.platform }) + "</div>" +
      '<div class="stats" style="grid-column:1/-1;margin-top:0">' + map(s.stats, function (t, i) {
        return '<div class="stat glass glass--lg reveal" style="--rd:' + i * 0.08 + 's"><strong>' + esc(t.value) + "</strong><span>" + esc(t.label) + "</span></div>";
      }) + "</div></div></section>" +

      '<section><div class="wrap"><div class="cs-flow">' + secHead(s.brand, "How it works") +
      '<ol class="vflow">' + map(s.steps, function (st, i) {
        return '<li class="reveal" style="--rd:' + i * 0.05 + 's"><span class="vflow__n">' + pad(i + 1) + '</span><div class="vflow__card glass"><h3>' + esc(st.step) + "</h3><p>" + esc(st.body) + "</p></div></li>";
      }) + "</ol></div></div></section>" +

      '<section class="tight"><div class="wrap"><div class="media">' +
      '<div class="glass glass--lg reveal">' + poster(s, { meta: s.format }) + "</div>" +
      '<div class="glass glass--lg reveal" style="--rd:.08s">' + poster(s, { v: 2, cls: "poster--stat", file: s.slug + "-2", meta: s.platform, title: s.stats[1].value, sub: s.stats[1].label }) + "</div>" +
      '<div class="glass glass--lg reveal" style="--rd:.14s">' + poster(s, { v: 4, cls: "poster--stat", file: s.slug + "-3", meta: s.period, title: s.stats[0].value, sub: s.stats[0].label }) + "</div>" +
      "</div></div></section>" +

      '<section><div class="wrap">' + secHead("Work", "More work") +
      '<div class="grid g-4 more">' + map(others, function (c, i) { return workCard(c, i, false); }) + "</div>" +
      '<a class="next glass glass--lg lift reveal" href="' + esc(s.next.href) + '"><span><small>Next</small><b>' + esc(s.next.title) + '</b></span><span class="path__go">' + icon("arrow") + "</span></a>" +
      "</div></section>" +

      '<section id="contact"><div class="wrap"><div class="closing glass glass--lg reveal"><p class="eyebrow">' + esc(D.brands.tag) + "</p><h2>" + esc(D.brands.closing.title) + '</h2><p class="lead">' + esc(D.brands.closing.body) + "</p>" +
      '<div class="btn-row">' + btn(D.cta.brands, "brands.html#contact", "primary") + btn(D.cta.talk, "mailto:" + D.brands.closing.email, "glass") + "</div></div></div></section>";
  }

  /* ---------- aurora ---------- */
  var PALETTES = {
    home:     [[237, 28, 36, 0.50], [124, 58, 237, 0.46], [255, 138, 31, 0.22], [34, 211, 238, 0.20], [224, 33, 138, 0.34]],
    brands:   [[237, 28, 36, 0.52], [224, 33, 138, 0.36], [255, 138, 31, 0.24], [200, 24, 60, 0.42], [160, 20, 90, 0.40]],
    creators: [[124, 58, 237, 0.52], [34, 211, 238, 0.24], [237, 28, 36, 0.30], [200, 255, 77, 0.13], [91, 60, 255, 0.44]]
  };
  var blobCount = -1;
  function buildAurora() {
    var el = document.querySelector(".aurora");
    var h = document.querySelector(".page").offsetHeight;
    var step = 640, n = Math.ceil(h / step) + 1;
    if (n === blobCount) { return; }
    blobCount = n;
    var pal = PALETTES[theme] || PALETTES.home, xs = [-14, 52, 16, 62, -6, 40], html = "";
    for (var i = 0; i < n; i++) {
      var c = pal[i % pal.length];
      html += '<span class="blob" style="left:' + xs[i % xs.length] + "%;top:" + (i * step - 260) + "px;animation-delay:-" + (i * 3.7) + "s;" +
        "background:radial-gradient(closest-side,rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + c[3] + "),rgba(" + c[0] + "," + c[1] + "," + c[2] + ",0))\"></span>";
    }
    el.innerHTML = html;
  }

  /* ---------- reveal ---------- */
  function initReveal() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var items = [].slice.call(document.querySelectorAll(".reveal"));
    if (reduce || !("IntersectionObserver" in window)) { return; }
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
    /* safety net: anything already inside the viewport is shown even if the observer never fires */
    function sweep() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      items.forEach(function (el) {
        if (!el.classList.contains("in") && el.getBoundingClientRect().top < vh) { el.classList.add("in"); }
      });
    }
    setTimeout(sweep, 600);
    window.addEventListener("load", function () { setTimeout(sweep, 100); });
  }

  /* ---------- boot ---------- */
  var views = { home: home, brands: brands, creators: creators, "case": caseStudy };
  renderNav();
  document.getElementById("app").innerHTML = (views[page] || home)();
  renderFooter();
  [].forEach.call(document.querySelectorAll("form"), function (f) {
    f.addEventListener("submit", function (e) { e.preventDefault(); });
  });
  [].forEach.call(document.querySelectorAll('a[href="#"]'), function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });
  buildAurora();
  initReveal();
  window.addEventListener("load", buildAurora);
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(buildAurora, 200); });
})();
