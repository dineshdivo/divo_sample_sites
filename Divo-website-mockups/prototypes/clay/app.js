/* Divo prototype: claymorphism variant. Renders every page from window.DIVO. */
(function () {
  "use strict";
  var D = window.DIVO;
  if (!D) return;
  var doc = document;
  var page = doc.body.getAttribute("data-page");
  var side = doc.body.getAttribute("data-side");
  doc.documentElement.classList.add("js");

  /* ---------- helpers ---------- */
  function e(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function svg(inner, extra) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ' + (extra || "") + ">" + inner + "</svg>";
  }
  var I = {
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>', 'class="m"'),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>', 'class="x"'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M4 8l8 6 8-6"/>'),
    pin: svg('<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>'),
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.600c0-1.100 1.200-1.800 2.200-1.200l9.200 6.400c.900.600.900 1.800 0 2.400l-9.200 6.400c-1 .600-2.200-.100-2.200-1.200z"/></svg>',
    strategy: svg('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>'),
    users: svg('<circle cx="9.500" cy="8" r="3.200"/><path d="M3.500 19v-1a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v1"/><path d="M16 5a3.200 3.200 0 0 1 0 6M20.500 19v-1a4 4 0 0 0-2.500-3.700"/>'),
    content: svg('<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9.500v5l4.500-2.500z"/>'),
    money: svg('<circle cx="9" cy="9" r="5.500"/><path d="M14.800 10.300a5.500 5.500 0 1 1-4.500 4.500"/><path d="M9 7v4"/>'),
    growth: svg('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
    spark: svg('<path d="M12 3c.600 4.500 2.500 6.400 9 9-6.500 2.600-8.400 4.500-9 9-.600-4.500-2.500-6.400-9-9 6.500-2.600 8.400-4.500 9-9z"/>'),
    globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.200 3 14.800 0 18M12 3c-3 3.200-3 14.800 0 18"/>'),
    loop: svg('<path d="M4 12a8 8 0 0 1 13.700-5.600L20 8.500"/><path d="M20 4v4.500h-4.500"/><path d="M20 12a8 8 0 0 1-13.700 5.600L4 15.500"/><path d="M4 20v-4.500h4.500"/>'),
    music: svg('<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>'),
    bubble: svg('<path d="M4 6.500A2.500 2.500 0 0 1 6.500 4h11A2.500 2.500 0 0 1 20 6.500v7a2.500 2.500 0 0 1-2.500 2.500H11l-4.500 4v-4A2.500 2.500 0 0 1 4 13.500z"/>'),
    bars: svg('<path d="M5 20v-6M12 20V5M19 20v-9"/>')
  };
  /* fix path numbers written with trailing zeros for readability */
  Object.keys(I).forEach(function (k) { I[k] = I[k].replace(/(\d)\.(\d)00/g, "$1.$2"); });

  /* shared SVG gradients for stickers */
  var DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    grad("g-red", "#FF6B62", "#ED1C24", "#C9121A") + grad("g-butter", "#FFF1B8", "#FFDB6E", "#F2B92B") +
    grad("g-sky", "#E2F3FF", "#A9D8FF", "#7DB9F2") + grad("g-ink", "#7A7B80", "#58595B", "#3A3A3F") +
    grad("g-lilac", "#EFE8FF", "#CDB8FF", "#A98BF5") + grad("g-mint", "#DDF9EE", "#A8E6CF", "#6FCFA9") +
    "</defs></svg>";
  function grad(id, a, b, c) {
    return '<radialGradient id="' + id + '" cx="30%" cy="25%" r="85%"><stop offset="0" stop-color="' + a + '"/><stop offset=".55" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></radialGradient>';
  }
  var ART = {
    play: '<svg viewBox="0 0 100 100"><rect x="6" y="17" width="88" height="66" rx="24" fill="url(#g-red)"/><ellipse cx="34" cy="31" rx="20" ry="7" fill="#fff" opacity=".28"/><path d="M42 36l25 14-25 14z" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/></svg>',
    cursor: '<svg viewBox="0 0 100 100"><path d="M22 12v66l17-15 12 27 13-6-12-26h24z" fill="url(#g-ink)" stroke="#fff" stroke-width="7" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 100 100"><path d="M50 8l11 28 31 2-24 20 8 30-26-17-26 17 8-30L8 38l31-2z" fill="url(#g-butter)" stroke="#FFDB6E" stroke-width="9" stroke-linejoin="round"/><path d="M50 8l11 28 31 2-24 20 8 30-26-17-26 17 8-30L8 38l31-2z" fill="url(#g-butter)"/></svg>',
    bubble: '<svg viewBox="0 0 100 100"><path d="M30 66l-8 26 30-22z" fill="#7DB9F2"/><rect x="6" y="12" width="88" height="60" rx="28" fill="url(#g-sky)"/><circle cx="32" cy="42" r="6" fill="#1F1B2E"/><circle cx="50" cy="42" r="6" fill="#1F1B2E"/><circle cx="68" cy="42" r="6" fill="#1F1B2E"/></svg>',
    spark: '<svg viewBox="0 0 100 100"><path d="M50 5c4 29 16 41 45 45-29 4-41 16-45 45-4-29-16-41-45-45 29-4 41-16 45-45z" fill="url(#g-lilac)" stroke="#CDB8FF" stroke-width="8" stroke-linejoin="round"/></svg>',
    sparkMint: '<svg viewBox="0 0 100 100"><path d="M50 5c4 29 16 41 45 45-29 4-41 16-45 45-4-29-16-41-45-45 29-4 41-16 45-45z" fill="url(#g-mint)" stroke="#A8E6CF" stroke-width="8" stroke-linejoin="round"/></svg>'
  };
  var SH = { play: "rgba(237,28,36,.35)", cursor: "rgba(31,27,46,.3)", star: "rgba(230,170,20,.4)", bubble: "rgba(50,130,220,.35)", spark: "rgba(120,80,230,.35)", sparkMint: "rgba(40,170,120,.35)" };
  /* S("play", "top:10%;left:4%", 96, -10, 0.4, "hide-m") */
  function S(type, pos, w, rot, delay, cls) {
    var st = pos + ";--w:" + w + "px;--rot:" + rot + "deg;--d:" + (delay || 0) + "s";
    if (ART[type]) return '<span class="sticker ' + (cls || "") + '" style="' + st + ";--sh:" + SH[type] + '" aria-hidden="true">' + ART[type] + "</span>";
    /* ball-<colour> or ring-<colour> */
    var p = type.split("-");
    return '<span class="sticker sticker--' + p[0] + " c-" + p[1] + " " + (cls || "") + '" style="' + st + '" aria-hidden="true"></span>';
  }
  function stickers(list) { return '<div class="stickers" aria-hidden="true">' + list.join("") + "</div>"; }

  function btn(label, href, color, size, icon) {
    return '<a class="btn clay c-' + (color || "red") + (size ? " btn-" + size : "") + '" href="' + e(href) + '">' + e(label) + (icon === false ? "" : I.arrow) + "</a>";
  }
  function eyebrow(text, color) {
    return '<span class="eyebrow clay c-' + (color || "white") + '"><span class="dot"></span>' + e(text) + "</span>";
  }
  function head(eb, title, sub, center, ebColor) {
    return '<div class="sec-head reveal' + (center ? " center" : "") + '">' + (eb ? eyebrow(eb, ebColor) : "") +
      '<h2 class="h-md">' + e(title) + "</h2>" + (sub ? '<p class="lead">' + e(sub) + "</p>" : "") + "</div>";
  }
  function status(key, labels) {
    return '<span class="status status--' + key + '"><i></i>' + e(labels[key]) + "</span>";
  }
  function rd(i) { return ' style="--rd:' + (i * 0.07).toFixed(2) + 's"'; }

  /* brand logo with text fallback (text shows until the image has loaded) */
  function logoChip(name, cls, color) {
    return '<span class="logo-chip clay c-' + (color || "white") + " " + (cls || "") + '"><img src="../assets/brands/' + D.brandSlug(name) + '.jpg" alt="' + e(name) +
      '" onload="this.parentNode.classList.add(\'has-img\')" onerror="this.remove()"><span class="t">' + e(name) + "</span></span>";
  }
  /* campaign image over a designed poster tile; the tile stays if the image is missing */
  var TONES = side === "creators" ? ["lilac", "butter", "mint", "sky", "coral"] : (side === "brands" ? ["coral", "ink", "butter", "coral-l", "ink"] : ["coral", "butter", "lilac", "mint", "sky"]);
  function poster(brand, title, file, i, cls, extra, logo) {
    var tone = TONES[i % TONES.length];
    return '<div class="poster clay c-' + tone + " " + (cls || "") + '">' +
      '<span class="poster__brand">' + e(brand) + '</span><span class="poster__title">' + e(title) + "</span>" +
      (logo ? '<img class="poster__logo" src="../assets/brands/' + D.brandSlug(logo) + '.jpg" alt="" onerror="this.remove()">' : "") +
      (file ? '<img class="fill" src="../assets/campaigns/' + file + '.jpg" alt="' + e(title) + '" onload="this.classList.add(\'ok\')" onerror="this.remove()">' : "") +
      (extra || "") + "</div>";
  }
  function workCard(c, i, cls) {
    return '<a class="work clay c-white squish reveal ' + (cls || "") + '" href="case-study.html"' + rd(i % 3) + ">" +
      poster(c.brand, c.title, c.slug, i, "", "", c.brand) +
      '<div class="work__meta"><span class="pill">' + e(c.category) + '</span><span class="pill">' + e(c.platform) + "</span></div>" +
      '<div class="work__body"><h3>' + e(c.title) + "</h3><p>" + e(c.card) + "</p></div>" +
      '<div class="work__res"><b>' + e(c.resultShort) + "</b><span>" + e(c.resultLabel) + "</span></div></a>";
  }
  var AVC = ["lilac", "mint", "butter", "sky", "coral", "lilac", "mint"];
  function initials(name) {
    var w = name.replace(/[^A-Za-z ]/g, "").split(/\s+/).filter(Boolean);
    return (w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2)).toUpperCase();
  }
  function avatar(name, size, i) {
    var r = null;
    D.creators.roster.forEach(function (x, k) { if (x.name === name) { r = x; if (i == null) i = k; } });
    return '<figure class="av"><span class="av__ring clay c-' + AVC[(i || 0) % AVC.length] + '"' + (size ? ' style="--s:' + size + 'px"' : "") + '><span class="av__in">' + e(initials(name)) +
      (r ? '<img src="' + e(r.img) + '" alt="" onload="this.classList.add(\'ok\')" onerror="this.remove()">' : "") +
      "</span></span><figcaption>" + e(name) + "</figcaption></figure>";
  }
  function photo(key, alt, rot, cap) {
    return '<figure class="photo clay c-white" style="--rot:' + rot + 'deg"><img src="' + e(D.assets.photos[key]) + '" alt="' + e(alt) + '" loading="lazy">' + (cap ? "<figcaption>" + e(cap) + "</figcaption>" : "") + "</figure>";
  }
  function field(label, i, prefix, type) {
    var id = prefix + "-f" + i;
    var t = type || (/email/i.test(label) && !/phone/i.test(label) ? "email" : "text");
    if (t === "textarea") return '<div class="field full"><label for="' + id + '">' + e(label) + '</label><textarea id="' + id + '" name="' + id + '" rows="4"></textarea></div>';
    return '<div class="field"><label for="' + id + '">' + e(label) + '</label><input id="' + id + '" name="' + id + '" type="' + t + '"' + (t === "email" ? ' autocomplete="email"' : "") + "></div>";
  }

  /* ---------- nav + footer ---------- */
  var current = { home: "index.html", brands: "brands.html", creators: "creators.html", "case": "case-study.html" }[page];
  function navLinks(cls) {
    return D.nav.map(function (n) {
      return '<a class="' + cls + '" href="' + e(n.href) + '"' + (n.href === current ? ' aria-current="page"' : "") + ">" + e(n.label) + "</a>";
    }).join("");
  }
  var brandsHref = page === "brands" ? "#contact" : "brands.html#contact";
  var creatorsHref = page === "creators" ? "#contact" : "creators.html#contact";
  doc.getElementById("nav").innerHTML = DEFS +
    '<nav class="nav clay c-white" aria-label="Main">' +
    '<a class="nav__logo" href="index.html" aria-label="Divo home"><img src="' + e(D.assets.logo) + '" alt="Divo" width="85" height="40"></a>' +
    '<div class="nav__links">' + navLinks("") + "</div>" +
    '<div class="nav__cta">' + btn(D.cta.brands, brandsHref, "red", "sm", false) + btn(D.cta.creators, creatorsHref, "ink", "sm", false) + "</div>" +
    '<button class="nav__burger clay c-cream" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label="Menu">' + I.menu + I.close + "</button>" +
    '<div class="nav__panel clay c-white" id="nav-panel">' + navLinks("l") + btn(D.cta.brands, brandsHref, "red", "", false) + btn(D.cta.creators, creatorsHref, "ink", "", false) + "</div>" +
    "</nav>";

  var F = D.footer;
  var fhref = { Brands: "brands.html", Creators: "creators.html", Work: "case-study.html", Contact: "#contact" };
  doc.getElementById("footer").innerHTML =
    '<div class="footer clay c-white">' +
    '<div class="footer__brand"><img class="logo" src="' + e(D.assets.logo) + '" alt="Divo" width="123" height="58">' +
    '<p class="h-sm" style="font-family:var(--font-d);font-weight:600">' + e(F.company) + "</p>" +
    '<div class="footer__w"><span>' + e(F.line) + '</span><img src="' + e(D.assets.warnerBlack) + '" alt="Warner Music India" width="111" height="30"></div></div>' +
    '<div class="footer__col"><h4>Explore</h4><div class="footer__links">' + F.links.map(function (l) { return '<a href="' + (fhref[l] || "#") + '">' + e(l) + "</a>"; }).join("") + "</div></div>" +
    '<div class="footer__col"><h4>Contact</h4><address>' + I.pin + "<span>" + e(F.address) + "</span></address>" +
    F.emails.map(function (m) { return '<a class="footer__mail" href="mailto:' + e(m) + '">' + I.mail + "<span>" + e(m) + "</span></a>"; }).join("") + "</div>" +
    '<div class="footer__base"><span>' + e(F.company) + "</span><span>" + e(F.line) + "</span></div></div>";

  /* ---------- pages ---------- */
  var H = D.home, B = D.brands, C = D.creators, W = D.work, CS = D.caseStudy;
  var html = "";

  function closing(title, body, buttons, color, id) {
    return '<section class="sec" id="' + (id || "contact") + '"><div class="wrap"><div class="closing clay c-' + color + ' reveal">' +
      stickers([S("play", "top:12%;left:5%", 92, -12, 0, "hide-m"), S("star", "bottom:10%;left:12%", 70, 14, 1.2, "hide-m"), S("cursor", "top:14%;right:7%", 86, 10, .6, "hide-m"), S("bubble", "bottom:8%;right:12%", 84, -8, 1.8, "hide-m")]) +
      '<h2 class="h-lg rel">' + e(title) + "</h2>" + (body ? '<p class="lead rel" style="color:var(--ink)">' + e(body) + "</p>" : "") +
      '<div class="btn-row rel">' + buttons + "</div></div></div></section>";
  }
  function brandMarquee() {
    var set = D.headlineBrands.map(function (n) { return logoChip(n); }).join("");
    return '<div class="marquee reveal"><div class="marquee__track"><div class="marquee__set">' + set + '</div><div class="marquee__set" aria-hidden="true">' + set + "</div></div></div>";
  }

  if (page === "home") {
    var pcol = { brands: "coral", creators: "lilac" };
    var part = {
      brands: S("ball-white", "right:58%;bottom:14%", 40, 0, 1) + S("cursor", "right:8%;bottom:14%", 150, 8, 0) + S("star", "right:48%;bottom:50%", 62, -14, 2),
      creators: S("bubble", "right:50%;bottom:12%", 86, -10, 1.4) + S("play", "right:6%;bottom:12%", 160, 8, .3) + S("sparkMint", "right:50%;bottom:58%", 56, 12, 2.2)
    };
    html += '<section class="hero"><div class="wrap">' +
      '<div class="hero__top">' +
      stickers([S("play", "top:4%;left:2%", 104, -12, 0, "hide-m"), S("star", "top:58%;left:9%", 72, 14, 1.4, "hide-m"), S("cursor", "top:2%;right:4%", 96, 10, .7, "hide-m"), S("bubble", "top:56%;right:8%", 88, -8, 2, "hide-m"), S("ball-mint", "top:34%;left:0%", 34, 0, 1, "hide-m"), S("ball-lilac", "top:36%;right:1%", 40, 0, 2.6, "hide-m")]) +
      '<span class="rel reveal">' + eyebrow(H.tag) + "</span>" +
      '<h1 class="h-xl rel reveal" style="max-width:14ch">' + e(H.headline) + "</h1>" +
      '<p class="lead rel reveal">' + e(H.sub) + "</p></div>" +
      '<div class="paths">' + H.paths.map(function (p, i) {
        return '<a class="path path--' + p.key + " clay c-" + pcol[p.key] + ' squish reveal" href="' + e(p.href) + '"' + rd(i) + ">" +
          '<span class="path__label clay c-white">' + e(p.label) + "</span>" +
          '<h2 class="path__title">' + e(p.title) + "</h2>" +
          '<p class="path__line">' + e(p.line) + "</p>" +
          '<p class="path__body">' + e(p.body) + "</p>" +
          '<span class="btn clay c-' + (p.key === "brands" ? "red" : "ink") + '">' + e(p.cta) + I.arrow + "</span>" +
          '<span class="path__art" aria-hidden="true">' + part[p.key] + "</span></a>";
      }).join("") + "</div></div></section>";

    var pc = ["white", "coral-l", "butter", "mint", "lilac"];
    html += '<section class="sec" style="padding-top:24px" aria-label="Proof"><div class="wrap"><div class="proof">' + H.proof.map(function (p, i) {
      return '<div class="proof__item clay c-' + pc[i] + ' reveal"' + rd(i) + '><span class="proof__v">' + e(p.value) + '</span><span class="proof__l">' + e(p.label) + "</span>" +
        (p.note ? '<span class="proof__n">' + e(p.note) + "</span>" : "") + "</div>";
    }).join("") + "</div></div></section>";

    var wi = [I.strategy, I.users, I.content, I.money, I.growth], wc = ["coral-l", "sky", "butter", "mint", "lilac"];
    html += '<section class="sec"><div class="wrap">' + head("What we do", "Strategy, creators, content and growth") +
      '<div class="grid g-6">' + H.whatWeDo.map(function (w, i) {
        return '<article class="card clay c-white squish reveal' + (i < 2 ? " span-3" : "") + '"' + rd(i % 3) + '><span class="ico clay c-' + wc[i] + '">' + wi[i] + "</span><h3>" + e(w.title) + "</h3><p>" + e(w.body) + "</p></article>";
      }).join("") + "</div></div></section>";

    html += '<section class="sec" id="work"><div class="wrap">' + head("Work", "Featured work", W.intro) +
      '<div class="grid g-6">' + W.campaigns.map(function (c, i) { return workCard(c, i, i < 2 ? "span-3" : ""); }).join("") + "</div></div></section>";

    html += '<section class="sec"><div class="wrap">' + head("Brands", "Brands we work with", null, true) + "</div>" + brandMarquee() + "</section>";

    html += '<section class="sec"><div class="wrap">' + head("Creators", "Creators in the Divo story", null, true, "lilac") +
      '<div class="av-row wave reveal">' + C.roster.map(function (r, i) { return avatar(r.name, 128, i); }).join("") + "</div></div></section>";

    var yi = [I.spark, I.globe, I.loop, I.music], yc = ["butter", "mint", "coral-l", "lilac"];
    html += '<section class="sec"><div class="wrap">' + head("About", "Why Divo") +
      '<div class="grid g-4">' + H.whyDivo.map(function (w, i) {
        return '<article class="card clay c-' + yc[i] + ' squish reveal"' + rd(i) + '><span class="ico clay c-white">' + yi[i] + "</span><h3>" + e(w.title) + "</h3><p>" + e(w.body) + "</p></article>";
      }).join("") + "</div></div></section>";

    html += closing(H.headline, null, btn(D.cta.brands, "brands.html#contact", "red", "lg") + btn(D.cta.creators, "creators.html#contact", "ink", "lg"), "butter");
  }

  if (page === "brands") {
    var cp = W.campaigns;
    function chip(c, short) { return '<span class="res-chip clay c-white tag-float"><b>' + e(c.resultShort) + "</b>" + (short ? '<span class="sr">' + e(c.resultLabel) + "</span>" : e(c.resultLabel)) + "</span>"; }
    html += '<section class="hero"><div class="wrap bhero">' +
      '<div class="bhero__text"><span class="reveal">' + eyebrow(B.tag) + "</span>" +
      '<h1 class="h-lg reveal">' + e(B.headline) + "</h1>" +
      '<p class="lead reveal">' + e(B.sub) + "</p>" +
      '<div class="btn-row reveal">' + btn(B.ctas[0], "#work", "red", "lg") + btn(B.ctas[1], "#contact", "white", "lg") + "</div></div>" +
      '<div class="collage reveal" style="--rd:.15s">' + stickers([S("cursor", "bottom:-34px;left:-34px;z-index:5", 84, 8, 0, "hide-m")]) +
      poster(cp[0].brand, cp[0].title, cp[0].slug, 0, "poster--big", chip(cp[0]), cp[0].brand) +
      poster(cp[2].brand, cp[2].title, cp[2].slug, 1, "", chip(cp[2], true), cp[2].brand) +
      poster(cp[1].brand, cp[1].title, cp[1].slug, 2, "", chip(cp[1], true), cp[1].brand) + "</div></div></section>";

    html += '<section class="sec"><div class="wrap"><div class="panel clay c-white reveal"><div class="split">' +
      '<div class="stack">' + eyebrow("Our approach", "cream") + '<h2 class="h-md">' + e(B.more.title) + "</h2></div>" +
      '<div class="stack">' + B.more.body.map(function (p) { return '<p class="lead">' + e(p) + "</p>"; }).join("") +
      '<p class="pill" style="padding:12px 18px;border-radius:20px;font-size:.98rem">' + e(B.partners) + "</p></div></div></div></div></section>";

    html += '<section class="sec"><div class="wrap">' + head("How it works", "From brand challenge to results") +
      '<ol class="steps">' + B.howItWorks.map(function (s, i) {
        var last = i === B.howItWorks.length - 1;
        return '<li class="step clay c-' + (last ? "coral" : "white") + ' reveal"' + rd(i) + '><span class="num clay c-' + (last ? "white" : (i % 2 ? "cream" : "coral-l")) + '">' + (i + 1) + "</span><h3>" + e(s) + '</h3><span class="step__arrow" aria-hidden="true">' + I.arrow + "</span></li>";
      }).join("") + "</ol></div></section>";

    html += '<section class="sec"><div class="wrap">' + head("Capabilities", "What we do for brands") +
      '<div class="grid g-3">' + B.capabilities.map(function (c, i) {
        return '<article class="card cap clay c-' + (c.status === "dev" ? "cream dev" : "white") + ' squish reveal"' + rd(i % 3) + '><div class="cap__top"><span class="num clay c-' + (c.status === "dev" ? "butter" : "coral-l") + '">' + ("0" + (i + 1)).slice(-2) + "</span>" + status(c.status, B.statusLabels) + "</div><h3>" + e(c.title) + "</h3><p>" + e(c.body) + "</p></article>";
      }).join("") + "</div></div></section>";

    html += '<section class="sec" id="work"><div class="wrap">' + head("Work", "Selected work", W.intro) +
      '<div class="grid g-6">' + cp.map(function (c, i) { return workCard(c, i, i < 2 ? "span-3" : ""); }).join("") + "</div></div></section>";

    html += '<section class="sec"><div class="wrap">' + head("Brands", "Brands we work with") + '<div class="wall">' + D.logoWall.map(function (cat, i) {
      return '<div class="wall__cat clay c-white reveal"' + rd(i) + "><h3>" + e(cat.category) + '</h3><div class="wall__groups">' + cat.groups.map(function (g) {
        return '<div class="wall__group' + (g.parent ? " has-parent" : "") + '">' +
          (g.parent ? '<div class="wall__parent">' + logoChip(g.parent, "", "ink") + "<small>Parent company</small></div>" : "") +
          '<div class="wall__brands">' + g.brands.map(function (b) { return logoChip(b, "sm", "cream"); }).join("") + "</div></div>";
      }).join("") + "</div></div>";
    }).join("") + "</div></div></section>";

    var cc = ["white", "coral-l", "white", "cream", "cream", "white", "coral-l"];
    html += '<section class="sec"><div class="wrap">' + head("Case-study categories", "Work across categories") +
      '<div class="cats">' + W.categories.map(function (c, i) {
        return '<article class="card cat clay c-' + cc[i] + ' squish reveal"' + rd(i % 4) + "><h3>" + e(c.title) + "</h3><p>" + e(c.body) + '</p><div class="chips">' +
          c.brands.map(function (b) { return '<span class="pill white">' + e(b) + "</span>"; }).join("") + "</div></article>";
      }).join("") + "</div></div></section>";

    html += '<section class="sec"><div class="wrap">' + head("Showreels", "Watch the work") + '<div class="grid g-2">' + B.showreels.map(function (r, i) {
      return '<article class="reel clay c-white reveal"' + rd(i) + '><div class="reel__screen clay c-ink"><button class="playbtn clay c-red" type="button" aria-label="' + e(r.cta) + '">' + I.play + "</button></div>" +
        '<div class="reel__body"><h3>' + e(r.title) + '</h3><p class="muted">' + e(r.body) + '</p><a class="linkish" href="#" data-noop>' + e(r.cta) + I.arrow + "</a></div></article>";
    }).join("") + "</div></div></section>";

    html += '<section class="sec"><div class="wrap"><div class="panel clay c-cream reveal"><div class="split">' +
      '<div class="stack"><h2 class="h-md">Platforms we work across</h2><p class="lead">' + e(B.platforms.body) + "</p></div>" +
      '<div class="plat">' + B.platforms.list.map(function (p) { return '<span class="logo-chip clay c-white">' + e(p) + "</span>"; }).join("") + "</div></div></div></div></section>";

    html += '<section class="sec" id="contact"><div class="wrap formgrid">' +
      '<div class="stack reveal" style="display:grid;gap:20px;justify-items:start;position:relative">' + eyebrow(D.cta.brands, "coral-l") +
      '<h2 class="h-lg">' + e(B.closing.title) + '</h2><p class="lead">' + e(B.closing.body) + "</p>" +
      '<a class="mail clay c-white" href="mailto:' + e(B.closing.email) + '">' + I.mail + e(B.closing.email) + "</a></div>" +
      '<form class="form clay c-white reveal" data-form novalidate><h3>' + e(B.form.title) + '</h3><p class="muted">' + e(B.form.intro) + '</p><div class="fields">' +
      B.form.fields.map(function (f, i) { return field(f, i, "b", i === B.form.fields.length - 1 ? "textarea" : (i === 2 ? "text" : null)); }).join("").replace('class="field"><label for="b-f2"', 'class="field full"><label for="b-f2"') +
      '</div><button class="btn clay c-red btn-lg" type="submit">' + e(B.form.submit) + I.arrow + "</button></form></div></section>";
  }

  if (page === "creators") {
    html += '<section class="hero"><div class="wrap chero">' +
      '<div class="chero__text">' +
      '<span class="lockup clay c-white reveal"><img class="l1" src="' + e(D.assets.logo) + '" alt="Divo" width="93" height="44"><i></i><img class="l2" src="' + e(D.assets.warnerBlack) + '" alt="Warner Music India" width="126" height="34"></span>' +
      '<span class="reveal">' + eyebrow(C.tag, "lilac") + "</span>" +
      '<h1 class="h-lg reveal">' + e(C.headline) + "</h1>" +
      '<p class="tagline reveal">' + C.tagline.split(" ").map(function (w, i) { return '<span class="clay c-' + ["butter", "mint", "coral"][i % 3] + '">' + e(w) + "</span>"; }).join("") + "</p>" +
      '<p class="lead reveal">' + e(C.sub) + "</p>" +
      '<div class="btn-row reveal">' + btn(D.cta.creators, "#contact", "red", "lg") + "</div></div>" +
      '<div style="position:relative" class="reveal">' + stickers([S("play", "top:-40px;left:-30px;z-index:3", 96, -12, 0), S("star", "bottom:-30px;right:-14px;z-index:3", 78, 14, 1.2), S("bubble", "top:-30px;right:6%;z-index:3", 74, 8, 2, "hide-m")]) +
      '<div class="cluster clay c-lilac">' + C.roster.slice(0, 6).map(function (r, i) { return avatar(r.name, 104, i + 1); }).join("") + "</div></div></div></section>";

    html += '<section class="sec"><div class="wrap">' + head("Timeline", "Where it started", null, false, "butter") + '<div class="tl">' + C.timeline.map(function (t, i) {
      return '<div class="tl__item reveal"' + rd(i) + '><span class="tl__year clay c-' + ["butter", "mint"][i] + '">' + e(t.year) + '</span><div class="card clay c-white"><h3>' + e(t.title) + "</h3><p>" + e(t.body) + "</p></div></div>";
    }).join("") + "</div></div></section>";

    var sc = ["butter", "lilac", "mint", "sky", "mint", "sky"];
    html += '<div class="wrap">' + C.sections.map(function (s, i) {
      var hasPhotos = s.photos && s.photos.length;
      var avs = s.creators ? '<div class="av-row start">' + s.creators.map(function (n) { return avatar(n, hasPhotos ? 84 : 140); }).join("") + "</div>" : "";
      var media;
      if (s.key === "studios") {
        media = '<div class="photo-pair"><div style="flex:1188">' + photo("studio1", s.caption, -2, s.caption) + '</div><div style="flex:560">' + photo("studio2", s.caption, 3) + "</div></div>" +
          stickers([S("play", "top:-36px;right:-10px;z-index:3", 80, 10, 0)]);
      } else if (hasPhotos) {
        media = photo(s.photos[0], s.title, 2) + stickers([S("star", "top:-30px;left:-16px;z-index:3", 76, -12, .5)]);
      } else if (s.key === "beginnings") {
        media = '<div class="scene clay c-' + sc[i] + '">' + stickers([S("play", "top:16%;left:12%", 130, -10, 0), S("bubble", "top:12%;right:14%", 100, 8, 1), S("cursor", "bottom:10%;right:26%", 110, 6, 1.8), S("spark", "bottom:14%;left:22%", 80, 12, 2.4), S("ball-white", "top:46%;left:47%", 44, 0, .8)]) + "</div>";
      } else if (s.key === "monetisation") {
        media = '<div class="scene clay c-' + sc[i] + '"><div class="coins" aria-hidden="true"><i class="clay c-butter" style="top:130px"></i><i class="clay c-butter" style="top:92px;left:42px"></i><i class="clay c-butter" style="top:54px;left:24px"></i><i class="clay c-butter" style="top:16px;left:38px"></i></div>' +
          stickers([S("star", "top:10%;right:12%", 78, 12, 0), S("sparkMint", "bottom:12%;left:10%", 60, -8, 1.4)]) + "</div>";
      } else if (s.key === "analytics") {
        media = '<div class="scene clay c-' + sc[i] + '"><div style="display:flex;align-items:flex-end;gap:28px;flex-wrap:wrap;justify-content:center;position:relative;z-index:1"><div class="bars" aria-hidden="true"><i class="clay c-white" style="height:34%"></i><i class="clay c-butter" style="height:52%"></i><i class="clay c-lilac" style="height:70%"></i><i class="clay c-red" style="height:100%"></i></div>' + avs + "</div>" +
          stickers([S("cursor", "top:8%;right:8%", 76, 8, .4)]) + "</div>";
        avs = "";
      } else {
        media = '<div class="scene clay c-' + sc[i] + '">' + avs + stickers([S("bubble", "top:7%;right:8%", 78, 10, .3), S("star", "bottom:8%;left:7%", 62, -12, 1.5)]) + "</div>";
        avs = "";
      }
      return '<section class="story" id="' + e(s.key) + '"><div class="story__text reveal">' + eyebrow(s.tag, sc[i]) + '<h2 class="h-md">' + e(s.title) + '</h2><p class="lead">' + e(s.body) + "</p>" +
        (s.flow ? '<div class="flow">' + s.flow.map(function (f, k) { return (k ? I.arrow : "") + '<span class="f clay c-' + ["butter", "mint", "sky", "lilac"][k % 4] + '">' + e(f) + "</span>"; }).join("") + "</div>" : "") +
        (s.badge ? '<span class="badge clay c-butter"><i></i>' + e(s.badge) + "</span>" : "") + avs + "</div>" +
        '<div class="story__media reveal" style="--rd:.12s">' + media + "</div></section>";
    }).join("") + "</div>";

    var si = [I.money, I.bubble, I.growth, I.bars], svc = ["mint", "butter", "sky", "lilac"];
    html += '<section class="sec"><div class="wrap">' + head("Services", "What Divo Creators offers", null, false, "mint") + '<div class="grid g-4">' + C.services.map(function (s, i) {
      return '<article class="card clay c-' + svc[i] + ' squish reveal"' + rd(i) + '><span class="ico clay c-white">' + si[i] + "</span><h3>" + e(s.title) + "</h3><p>" + e(s.body) + "</p>" + status(s.status, B.statusLabels) + "</article>";
    }).join("") + "</div></div></section>";

    html += '<section class="sec"><div class="wrap">' + head("Roster", "Creators in the Divo story", null, true, "lilac") +
      '<div class="av-row wave reveal">' + C.roster.map(function (r, i) { return avatar(r.name, 140, i); }).join("") + "</div></div></section>";

    var J = C.join;
    html += '<section class="sec"><div class="wrap"><div class="join clay c-butter reveal">' +
      '<div class="join__text">' + eyebrow(J.tag, "white") + '<h2 class="h-lg">' + e(J.title) + '</h2><p class="lead" style="color:var(--ink)">' + e(J.body) + "</p>" + btn(J.cta, "#contact", "red", "lg") + "</div>" +
      '<div style="position:relative">' + photo(J.photo, J.caption, 2, J.caption) + stickers([S("bubble", "top:-34px;right:-12px;z-index:3", 86, 10, 0), S("spark", "top:-26px;left:-22px;z-index:3", 70, -8, 1.4)]) + "</div></div></div></section>";

    var CF = C.form;
    html += '<section class="sec" id="contact"><div class="wrap formgrid">' +
      '<div class="reveal" style="display:grid;gap:20px;justify-items:start">' + eyebrow(D.cta.creators, "mint") + '<h2 class="h-lg">' + e(CF.title) + '</h2><p class="lead">' + e(CF.intro) + "</p></div>" +
      '<form class="form clay c-white reveal" data-form novalidate><div class="fields">' + CF.fields.map(function (f, i) { return field(f, i, "c"); }).join("").replace('class="field"><label for="c-f2"', 'class="field full"><label for="c-f2"') +
      '</div><fieldset><legend>' + e(CF.choiceLabel) + '</legend><div class="rpills">' + CF.choices.map(function (c, i) {
        return '<label class="rpill"><input type="radio" name="interest" value="' + e(c) + '"' + (i === 0 ? " checked" : "") + '><span class="clay c-cream">' + e(c) + "</span></label>";
      }).join("") + '</div></fieldset><button class="btn clay c-red btn-lg" type="submit">' + e(CF.submit) + I.arrow + "</button></form></div></section>";
  }

  if (page === "case") {
    var stc = ["coral", "butter", "white"];
    html += '<section class="hero"><div class="wrap cshero">' +
      '<div class="cshero__text"><span class="reveal" style="display:flex;gap:10px;flex-wrap:wrap">' + eyebrow("Case study", "coral-l") + '<span class="eyebrow clay c-white">' + e(CS.brand) + " · " + e(CS.parent) + "</span></span>" +
      '<h1 class="h-xl reveal">' + e(CS.title) + "</h1>" +
      '<p class="lead reveal">' + e(CS.summary) + "</p>" +
      '<dl class="meta reveal">' + [["Category", CS.category], ["Platform", CS.platform], ["Period", CS.period], ["Format", CS.format]].map(function (m) {
        return '<div class="clay c-white"><dt>' + m[0] + "</dt><dd>" + e(m[1]) + "</dd></div>";
      }).join("") + "</dl></div>" +
      '<div class="stats reveal" style="--rd:.15s;position:relative">' + CS.stats.map(function (s, i) {
        return '<div class="stat clay c-' + stc[i] + '"><b>' + e(s.value) + "</b><span>" + e(s.label) + "</span></div>";
      }).join("") + stickers([S("cursor", "top:-30px;right:2%;z-index:3", 84, 8, 0, "hide-m"), S("star", "bottom:-20px;right:6%;z-index:3", 64, -10, 1.2, "hide-m")]) + "</div></div></section>";

    html += '<section class="sec"><div class="wrap">' + head("The campaign", "How it came together", null, true) + '<ol class="vflow">' + CS.steps.map(function (s, i) {
      var last = i === CS.steps.length - 1;
      return '<li class="reveal"' + rd(i % 3) + '><span class="num clay c-' + (last ? "red" : (i % 2 ? "butter" : "coral-l")) + '">' + (i + 1) + '</span><div class="card clay c-' + (last ? "coral" : "white") + '"><h3>' + e(s.step) + "</h3><p>" + e(s.body) + "</p></div></li>";
    }).join("") + "</ol></div></section>";

    html += '<section class="sec"><div class="wrap">' + head("Media", "From the campaign") + '<div class="media reveal">' +
      poster(CS.brand, CS.title, CS.slug, 0, "poster--big", '<span class="poster__play" aria-hidden="true">' + ART.play + "</span>", CS.brand) +
      poster(CS.stats[1].label, CS.stats[1].value, CS.slug + "-2", 2, "") +
      poster(CS.platform, CS.format, CS.slug + "-3", 1, "") + "</div></div></section>";

    var more = W.campaigns.filter(function (c) { return c.slug !== CS.slug; });
    html += '<section class="sec"><div class="wrap">' + head("More work", "More campaigns") + '<div class="grid g-4">' + more.map(function (c, i) { return workCard(c, i + 1); }).join("") + "</div>" +
      '<a class="next clay c-cream squish reveal" href="' + e(CS.next.href) + '"><span><small>Next case study</small><b>' + e(CS.next.title) + "</b></span>" + I.arrow + "</a></div></section>";

    html += closing(B.closing.title, B.closing.body, btn(D.cta.brands, "brands.html#contact", "red", "lg") + btn(D.cta.talk, "mailto:" + B.closing.email, "white", "lg"), "coral-l");
  }

  doc.getElementById("app").innerHTML = html;

  /* ---------- behaviour ---------- */
  var nav = doc.querySelector(".nav"), burger = doc.querySelector(".nav__burger");
  function setNav(open) { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open ? "true" : "false"); }
  burger.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
  doc.addEventListener("keydown", function (ev) { if (ev.key === "Escape") setNav(false); });
  doc.querySelector(".nav__panel").addEventListener("click", function (ev) { if (ev.target.closest("a")) setNav(false); });

  doc.addEventListener("submit", function (ev) { if (ev.target.matches("[data-form]")) ev.preventDefault(); });
  doc.addEventListener("click", function (ev) { if (ev.target.closest("[data-noop]")) ev.preventDefault(); });

  /* fade-up on scroll, with safety nets so nothing can stay hidden */
  var items = [].slice.call(doc.querySelectorAll(".reveal"));
  function showAll() { items.forEach(function (el) { el.classList.add("in"); }); }
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window) || window.innerHeight >= doc.documentElement.scrollHeight * 0.8) {
    doc.documentElement.classList.add("noanim");
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
    /* if the observer never reports (print, odd embeds), show everything */
    var fired = false;
    var probe = new IntersectionObserver(function () { fired = true; probe.disconnect(); });
    probe.observe(doc.body);
    setTimeout(function () { if (!fired) showAll(); }, 1500);
  }
  /* jump links to anchors must not land on hidden content */
  if (location.hash) { setTimeout(showAll, 300); }
})();
