/* Divo prototype: neo-brutalism variant. Renders every page from window.DIVO (../shared/content.js). */
(function () {
  "use strict";
  var D = window.DIVO;
  if (!D) return;
  var page = document.body.getAttribute("data-page") || "home";

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function map(arr, fn) { return (arr || []).map(fn).join(""); }
  function pad2(n) { return n < 10 ? "0" + n : "" + n; }
  /* wrap chosen phrases of a DIVO string in highlight boxes */
  function hl(str, pairs) {
    var out = esc(str);
    (pairs || []).forEach(function (p) {
      var needle = esc(p[0]);
      out = out.replace(needle, '<span class="hl ' + p[1] + '">' + needle + "</span>");
    });
    return out;
  }
  function burstPoints(n, r1, r2) {
    var pts = [], i, a, r;
    for (i = 0; i < n * 2; i++) {
      a = (Math.PI * i) / n - Math.PI / 2;
      r = i % 2 ? r2 : r1;
      pts.push((50 + r * Math.cos(a)).toFixed(2) + "," + (50 + r * Math.sin(a)).toFixed(2));
    }
    return pts.join(" ");
  }
  var I = {
    arrow: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h16M12 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"/></svg>',
    diag: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M8 6h10v10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l16 9-16 9z" fill="currentColor"/></svg>',
    menu: '<svg class="i-menu" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"/></svg>',
    close: '<svg class="i-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"/></svg>',
    star: '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="' + burstPoints(4, 48, 16) + '" fill="currentColor"/></svg>',
    bigArrow: '<svg viewBox="0 0 120 60" aria-hidden="true"><path d="M4 22h70V4l42 26-42 26V38H4z" fill="#FFD400" stroke="#0B0B0B" stroke-width="4" stroke-linejoin="miter"/></svg>'
  };
  function burst(cls, n) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 100 100" aria-hidden="true"><polygon points="' + burstPoints(n || 14, 47, 36) +
      '" fill="currentColor" stroke="#0B0B0B" stroke-width="2.4" stroke-linejoin="miter"/></svg>';
  }

  /* image fallbacks */
  window.DV = {
    miss: function (img) { var p = img.parentNode; if (p) { p.classList.add("is-missing"); p.removeChild(img); } },
    missUp: function (img) { var p = img.closest(".creator"); if (p) p.classList.add("is-missing"); img.parentNode.removeChild(img); },
    poster: function (img) { img.parentNode.classList.add("is-poster"); },
    drop: function (img) { img.parentNode.removeChild(img); }
  };

  /* ---------- components ---------- */
  function logoTile(name) {
    return '<div class="logo-tile"><img src="../assets/brands/' + D.brandSlug(name) + '.jpg" alt="' + esc(name) +
      '" loading="lazy" width="400" height="400" onerror="DV.miss(this)"><span class="fb">' + esc(name) + "</span></div>";
  }
  function brandChip(name) {
    return '<span class="chip"><img src="../assets/brands/' + D.brandSlug(name) + '.jpg" alt="" loading="lazy" onerror="DV.drop(this)">' + esc(name) + "</span>";
  }
  function initials(name) {
    return name.split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
  }
  function creatorCard(c) {
    return '<div class="creator"><div class="creator-frame"><img src="' + esc(c.img) + '" alt="' + esc(c.name) +
      '" loading="lazy" width="400" height="400" onerror="DV.missUp(this)"><div class="fb" aria-hidden="true">' + esc(initials(c.name)) +
      '</div></div><span class="creator-name">' + esc(c.name) + "</span></div>";
  }
  function creatorsByName(names) {
    return (names || []).map(function (n) {
      for (var i = 0; i < D.creators.roster.length; i++) if (D.creators.roster[i].name === n) return D.creators.roster[i];
      return { name: n, img: "" };
    });
  }
  function poster(c) {
    var long = c.title.length > 18;
    return '<div class="poster poster--' + esc(c.slug) + '" aria-hidden="true">' +
      '<div class="poster-top"><div class="poster-logo"><img src="../assets/brands/' + D.brandSlug(c.brand) + '.jpg" alt="" onerror="DV.drop(this)"></div>' +
      burst("poster-burst", 12) + "</div>" +
      '<div class="poster-title' + (long ? " long" : "") + '">' + esc(c.title) + '</div><i class="poster-stripe"></i></div>';
  }
  function campCard(c, opts) {
    opts = opts || {};
    var isCase = c.slug === D.caseStudy.slug;
    var tagName = isCase ? "a" : "article";
    return "<" + tagName + (isCase ? ' href="case-study.html"' : "") + ' class="card camp lift rv' + (opts.wide ? " wide" : "") + '">' +
      '<div class="camp-media"><img src="../assets/campaigns/' + esc(c.slug) + '.jpg" alt="' + esc(c.title) +
      '" loading="lazy" width="1280" height="720" onerror="DV.poster(this)">' + poster(c) + "</div>" +
      '<div class="camp-body"><div class="camp-meta"><span class="chip c-black">' + esc(c.brand) + '</span><span class="chip">' + esc(c.platform) +
      '</span><span class="chip">' + esc(c.category) + "</span></div>" +
      "<h3>" + esc(c.title) + '</h3><p class="camp-text">' + esc(c.card) + "</p>" +
      '<div class="camp-result"><b>' + esc(c.resultShort) + "</b><span>" + esc(c.resultLabel) + "</span></div>" +
      (isCase ? '<span class="camp-more">View case study ' + I.arrow + "</span>" : "") +
      "</div></" + tagName + ">";
  }
  function ticker(items, cls) {
    var set = '<div class="ticker-set">' + map(items, function (t) {
      return '<span class="ticker-item">' + esc(t) + I.star + "</span>";
    }) + "</div>";
    return '<div class="ticker ' + (cls || "") + '" aria-hidden="true"><div class="ticker-track">' + set + set + set + set + "</div></div>";
  }
  function secHead(tag, title, tagCls, extra) {
    return '<div class="sec-head rv">' + (tag ? '<span class="tag ' + (tagCls || "") + '">' + esc(tag) + "</span>" : "") +
      "<h2>" + title + "</h2>" + (extra || "") + "</div>";
  }
  function status(key, labels) {
    return '<span class="status ' + esc(key) + '">' + esc(labels[key]) + "</span>";
  }
  function fieldId(prefix, i) { return prefix + "-f" + i; }

  /* ---------- nav + footer ---------- */
  function navHTML() {
    var current = { home: "index.html", brands: "brands.html", creators: "creators.html", case: "case-study.html" }[page];
    return '<div class="wrap nav-in">' +
      '<a class="nav-logo" href="index.html" aria-label="Divo home"><img src="' + D.assets.logo + '" alt="Divo" width="1380" height="650"></a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label="Menu">' + I.menu + I.close + "</button>" +
      '<div class="nav-panel" id="nav-panel"><nav class="nav-links" aria-label="Main">' +
      map(D.nav, function (n) {
        return '<a href="' + esc(n.href) + '"' + (n.href === current ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a>";
      }) + "</nav>" +
      '<div class="nav-cta"><a class="btn btn-sm btn-red" href="brands.html#enquiry">' + esc(D.cta.brands) + "</a>" +
      '<a class="btn btn-sm btn-lime" href="creators.html#apply">' + esc(D.cta.creators) + "</a></div></div></div>";
  }
  function footerHTML() {
    var f = D.footer;
    var hrefs = { Brands: "brands.html", Creators: "creators.html", Work: "case-study.html", Contact: "#contact" };
    return '<div class="wrap"><div class="foot-grid">' +
      '<div><div class="foot-logos"><img class="foot-divo" src="' + D.assets.logo + '" alt="Divo" width="1380" height="650">' +
      '<span class="foot-warner"><img src="' + D.assets.warnerBlack + '" alt="Warner Music India" width="480" height="130"></span></div>' +
      '<p class="foot-company">' + esc(f.company) + "</p><p>" + esc(f.line) + "</p></div>" +
      "<div><h4>Contact</h4><address>" + esc(f.address) + '</address><div class="foot-mails" style="margin-top:12px">' +
      map(f.emails, function (e) { return '<a href="mailto:' + esc(e) + '">' + esc(e) + "</a>"; }) + "</div></div>" +
      '<div><h4>Site</h4><div class="foot-links">' +
      map(f.links, function (l) { return '<a href="' + (hrefs[l] || "#") + '">' + esc(l) + "</a>"; }) + "</div></div>" +
      '</div><div class="foot-base"><span>' + esc(f.company) + "</span><span>" + esc(f.line) + "</span></div></div>";
  }

  /* ---------- HOME ---------- */
  function home() {
    var h = D.home, w = D.work;
    var proofBg = ["bg-yellow", "bg-white", "bg-pink", "bg-white", "bg-lime"];
    var wwdBg = ["", "c-yellow", "", "c-lime", "c-pink"];
    var b = h.paths[0], c = h.paths[1];
    function slab(p, cls, tagCls, btnCls) {
      return '<a class="slab slab--' + p.key + " lift rv " + cls + '" href="' + esc(p.href) + '">' +
        '<span class="tag slab-sticker ' + tagCls + '">' + esc(p.label) + "</span>" +
        "<h2>" + esc(p.title) + '</h2><p class="slab-line">' + esc(p.line) + '</p><p class="slab-body">' + esc(p.body) + "</p>" +
        '<span class="slab-foot"><span class="btn btn-lg ' + btnCls + '">' + esc(p.cta) + " " + I.arrow + '</span><span class="slab-arrow">' + I.diag + "</span></span></a>";
    }
    return '<section class="hero home-hero"><div class="wrap">' +
      '<div class="home-hero-top"><div><span class="tag t-white">' + esc(h.tag) + "</span>" +
      "<h1>" + hl(h.headline, [["One Divo.", "h-red"], ["Two ways", "h-lime r"]]) + '</h1><p class="lead">' + esc(h.sub) + "</p></div>" +
      '<div style="color:var(--yellow)">' + burst("hero-burst spin", 16) + "</div></div>" +
      '<div class="paths">' + slab(b, "", "", "btn-yellow") + slab(c, "", "t-pink r", "btn-blue") + "</div>" +
      "</div></section>" +

      ticker(h.whatWeDo.map(function (x) { return x.title; })) +

      '<section class="sec"><div class="wrap">' + secHead("In numbers", "Proof", "t-white") +
      '<div class="proof rv">' + map(h.proof, function (p, i) {
        return '<div class="proof-cell ' + proofBg[i % 5] + '"><span class="proof-val">' + esc(p.value) + '</span><span class="proof-label">' + esc(p.label) + "</span>" +
          (p.note ? '<span class="proof-note">' + esc(p.note) + "</span>" : "") + "</div>";
      }) + "</div></div></section>" +

      '<section class="sec band bg-white"><div class="wrap">' + secHead("Services", "What we " + '<span class="hl">do</span>', "t-red") +
      '<div class="grid g-6">' + map(h.whatWeDo, function (x, i) {
        return '<article class="card pad feat lift rv ' + wwdBg[i] + (i > 2 ? " w3" : "") + '"><div class="feat-top"><span class="num">' + pad2(i + 1) + "</span></div><h3>" +
          esc(x.title) + "</h3><p>" + esc(x.body) + "</p></article>";
      }) + "</div></div></section>" +

      '<section class="sec" id="work"><div class="wrap">' +
      '<div class="sec-head row rv"><div class="sec-head" style="margin:0"><span class="tag">Work</span><h2>Featured <span class="hl h-red">work</span></h2></div>' +
      '<a class="btn btn-sm" href="brands.html#work">' + esc(D.brands.ctas[0]) + " " + I.arrow + "</a></div>" +
      '<div class="grid g-3">' + map(w.campaigns, function (x, i) { return campCard(x, { wide: i === 0 }); }) + "</div></div></section>" +

      '<div class="strip stripes"></div>' +
      '<section class="sec band bg-yellow"><div class="wrap">' +
      '<div class="sec-head row rv"><div class="sec-head" style="margin:0"><span class="tag t-white">' + esc(b.label) + "</span><h2>Brands</h2></div>" +
      '<a class="btn btn-sm btn-red" href="brands.html">' + esc(b.title) + " " + I.arrow + "</a></div>" +
      '<div class="logo-strip rv">' + map(D.headlineBrands, logoTile) + "</div></div></section>" +

      '<section class="sec band bg-blue"><div class="wrap">' +
      '<div class="sec-head row rv"><div class="sec-head" style="margin:0"><span class="tag t-pink r">' + esc(c.label) + "</span><h2>Creators</h2></div>" +
      '<a class="btn btn-sm btn-lime" href="creators.html">' + esc(c.title) + " " + I.arrow + "</a></div>" +
      '<div class="roster rv">' + map(D.creators.roster, creatorCard) + "</div></div></section>" +

      '<section class="sec"><div class="wrap">' + secHead("Why", "Why " + '<span class="hl h-red">Divo</span>', "t-white") +
      '<div class="grid g-2">' + map(h.whyDivo, function (x, i) {
        return '<article class="card pad feat lift rv ' + ["", "c-yellow", "c-lime", ""][i % 4] + '"><div class="feat-top"><span class="num">' + pad2(i + 1) + "</span></div><h3>" +
          esc(x.title) + "</h3><p>" + esc(x.body) + "</p></article>";
      }) + "</div></div></section>" +

      '<div class="strip checker"></div>' +
      '<section class="sec bg-black closing"><div class="wrap rv">' +
      '<span class="tag t-white">' + esc(D.cta.talk) + "</span>" +
      '<h2 style="margin-top:22px">' + hl(h.headline, [["Two ways", "h-lime r"]]) + "</h2>" +
      '<div class="btn-row"><a class="btn btn-lg btn-red" href="brands.html#enquiry">' + esc(D.cta.brands) + " " + I.arrow + "</a>" +
      '<a class="btn btn-lg btn-lime" href="creators.html#apply">' + esc(D.cta.creators) + " " + I.arrow + "</a></div></div></section>";
  }

  /* ---------- BRANDS ---------- */
  function brands() {
    var b = D.brands, w = D.work;
    return '<section class="hero"><div class="wrap split s-7-5">' +
      '<div><span class="tag t-red">' + esc(b.tag) + "</span>" +
      '<h1 style="font-size:clamp(2.1rem,5vw,4.5rem)">' + hl(b.headline, [["your brand.", "h-red"]]) + '</h1><p class="lead">' + esc(b.sub) + "</p>" +
      '<div class="btn-row"><a class="btn btn-lg btn-red" href="#work">' + esc(b.ctas[0]) + " " + I.arrow + '</a><a class="btn btn-lg" href="#enquiry">' + esc(b.ctas[1]) + "</a></div></div>" +
      '<aside class="panel bg-yellow rv"><p class="panel-big">' + esc(b.altHeadline) + '</p><div class="panel-list">' +
      map(b.servicePages, function (s) { return '<span class="chip c-black" style="font-size:.78rem;padding:6px 10px">' + esc(s) + "</span>"; }) + "</div></aside>" +
      "</div></section>" +

      ticker(b.howItWorks, "t-red") +

      '<section class="sec"><div class="wrap split top s-5-7">' +
      '<div class="rv"><span class="tag t-white">Approach</span><h2 style="margin-top:16px">' + hl(b.more.title, [["More", ""]]) + "</h2></div>" +
      '<div class="card pad rv">' + map(b.more.body, function (p) { return '<p class="lead">' + esc(p) + "</p>"; }) +
      '<p style="margin-top:18px;padding-top:18px;border-top:3px solid var(--ink);font-weight:700">' + esc(b.partners) + "</p></div>" +
      "</div></section>" +

      '<section class="sec band bg-white"><div class="wrap">' + secHead("Process", "How it works", "") +
      '<ol class="flow">' + map(b.howItWorks, function (s, i) {
        return '<li class="card flow-step rv"><span class="num">' + pad2(i + 1) + "</span><h3>" + esc(s) + '</h3><span class="flow-arrow">' + I.arrow.replace('class="ic"', "") + "</span></li>";
      }) + "</ol></div></section>" +

      '<section class="sec"><div class="wrap">' + secHead("Capabilities", "What we can do", "t-red") +
      '<div class="grid g-3">' + map(b.capabilities, function (x, i) {
        return '<article class="card pad feat lift rv"><div class="feat-top"><span class="num">' + pad2(i + 1) + "</span></div><h3>" + esc(x.title) + "</h3><p>" + esc(x.body) + "</p>" +
          status(x.status, b.statusLabels) + "</article>";
      }) + "</div></div></section>" +

      '<div class="strip stripes"></div>' +
      '<section class="sec band bg-yellow" id="work"><div class="wrap">' + secHead("Work", "Selected work", "t-white", '<p class="lead">' + esc(w.intro) + "</p>") +
      '<div class="grid g-3">' + map(w.campaigns, function (x, i) { return campCard(x, { wide: i === 0 }); }) + "</div></div></section>" +

      '<section class="sec"><div class="wrap">' + secHead("Brands", "Brands by category", "") +
      '<div class="lw">' + map(D.logoWall, function (cat) {
        return '<div class="card lw-cat rv"><h3 class="lw-cat-title">' + esc(cat.category) + '</h3><div class="lw-groups">' +
          map(cat.groups, function (g) {
            return '<div class="lw-group' + (g.parent ? " has-parent" : "") + '">' +
              (g.parent ? '<div class="lw-parent">' + logoTile(g.parent) + '<div><span class="chip c-yellow">Parent company</span><div class="lw-parent-name">' + esc(g.parent) + "</div></div></div>" : "") +
              '<div class="lw-children">' + map(g.brands, function (n) { return '<div class="lw-item">' + logoTile(n) + "<span>" + esc(n) + "</span></div>"; }) + "</div></div>";
          }) + "</div></div>";
      }) + "</div></div></section>" +

      '<section class="sec band bg-white"><div class="wrap">' + secHead("Categories", "Case study categories", "t-red") +
      '<div class="grid g-4">' + map(w.categories, function (x, i) {
        return '<article class="card pad cat lift rv' + (i === 0 ? " span-2 c-yellow" : "") + '"><span class="num">' + pad2(i + 1) + "</span><h3>" + esc(x.title) + "</h3><p>" + esc(x.body) + '</p><div class="chips">' +
          map(x.brands, brandChip) + "</div></article>";
      }) + "</div></div></section>" +

      '<section class="sec"><div class="wrap">' + secHead("Showreels", "Showreels", "") +
      '<div class="grid g-2">' + map(b.showreels, function (r) {
        return '<article class="card reel rv"><div class="reel-screen"><button class="play" type="button" aria-label="' + esc(r.cta) + '">' + I.play + '</button><span class="reel-title" aria-hidden="true">' + esc(r.title) + "</span></div>" +
          '<div class="reel-body"><h3 style="text-transform:uppercase">' + esc(r.title) + "</h3><p>" + esc(r.body) + '</p><button class="btn btn-sm btn-yellow" type="button">' + esc(r.cta) + " " + I.arrow + "</button></div></article>";
      }) + "</div></div></section>" +

      '<section class="sec band bg-white"><div class="wrap split top s-5-7">' +
      '<div class="rv"><span class="tag">Platforms</span><h2 style="margin-top:16px">Platforms we work across</h2><p class="lead" style="margin-top:20px">' + esc(b.platforms.body) + "</p></div>" +
      '<ul class="plat rv">' + map(b.platforms.list, function (p) { return "<li>" + esc(p) + "</li>"; }) + "</ul>" +
      "</div></section>" +

      '<div class="strip checker"></div>' +
      '<section class="sec bg-red" id="enquiry"><div class="wrap split top">' +
      '<div class="rv" style="color:var(--white)"><span class="tag">' + esc(D.cta.brands) + '</span><h2 style="margin-top:18px">' + esc(b.closing.title) + "</h2>" +
      '<p class="lead" style="margin-top:20px;font-weight:700;font-size:clamp(1.2rem,1.8vw,1.45rem)">' + esc(b.closing.body) + "</p>" +
      '<a class="mail" href="mailto:' + esc(b.closing.email) + '">' + esc(b.closing.email) + "</a></div>" +
      '<form class="card pad form rv" data-form novalidate><h3>' + esc(b.form.title) + "</h3><p>" + esc(b.form.intro) + "</p>" +
      map(b.form.fields, function (f, i) {
        var id = fieldId("b", i), last = i === b.form.fields.length - 1;
        return '<div class="field"><label for="' + id + '">' + esc(f) + "</label>" +
          (last ? '<textarea id="' + id + '" name="' + id + '" rows="4"></textarea>' :
            '<input id="' + id + '" name="' + id + '" type="' + (/email/i.test(f) ? "email" : "text") + '" autocomplete="' + (/email/i.test(f) ? "email" : /^name$/i.test(f) ? "name" : "organization") + '">') + "</div>";
      }) +
      '<div><button class="btn btn-lg btn-red" type="submit">' + esc(b.form.submit) + " " + I.arrow + "</button></div></form>" +
      "</div></section>";
  }

  /* ---------- CREATORS ---------- */
  function creators() {
    var c = D.creators, ph = D.assets.photos;
    var bands = ["", "band bg-lime", "", "band bg-blue", "band bg-pink", ""];
    var tagCls = ["t-pink", "t-white", "t-lime r", "", "t-white r", "t-blue"];

    function photo(key, cap, cls) {
      return '<figure class="photo ' + (cls || "") + '"><img src="' + esc(ph[key]) + '" alt="' + esc(cap || "") + '" loading="lazy">' +
        (cap ? "<figcaption>" + esc(cap) + "</figcaption>" : "") + "</figure>";
    }
    function sideFor(s, i) {
      if (s.photos && s.photos.length > 1) {
        return '<div class="photo-pair">' + map(s.photos, function (k) { return photo(k, s.caption); }) + "</div>";
      }
      if (s.photos) return photo(s.photos[0], "", i % 2 ? "tilt-r" : "tilt-l");
      if (s.badge) return '<div class="badge-burst">' + burst("spin", 18) + "<span>" + esc(s.badge) + "</span></div>";
      if (s.key === "analytics") {
        return '<div class="card" style="rotate:1.5deg"><div class="bars" aria-hidden="true">' +
          '<i style="height:34%;background:var(--yellow)"></i><i style="height:52%;background:var(--pink)"></i><i style="height:44%;background:var(--blue)"></i>' +
          '<i style="height:70%;background:var(--lime)"></i><i style="height:88%;background:var(--red)"></i></div></div>';
      }
      if (s.creators && !s.photos) {
        return '<div class="avatars lg" style="margin-top:0;justify-content:center">' + map(creatorsByName(s.creators), creatorCard) + "</div>";
      }
      return '<div class="story-num" aria-hidden="true">' + pad2(i + 1) + "</div>";
    }
    function story(s, i) {
      var inlineAvatars = s.creators && (s.photos || s.key === "analytics");
      var titleHl = { beginnings: ["creator boom", "h-pink"], pioneering: ["presence", "h-lime"], studios: ["A platform to grow.", "h-pink r"], growth: ["creator growth", "h-lime"], monetisation: ["commercially sustainable", ""], analytics: ["better decisions", "h-lime r"] }[s.key];
      return '<section class="sec story ' + bands[i] + '"><div class="wrap split' + (i % 2 ? " flip" : "") + '">' +
        '<div class="rv"><span class="tag ' + tagCls[i] + '">' + pad2(i + 1) + " / " + esc(s.tag) + "</span>" +
        "<h2>" + hl(s.title, titleHl ? [titleHl] : []) + '</h2><p class="lead">' + esc(s.body) + "</p>" +
        (s.flow ? '<div class="iflow" role="list">' + map(s.flow, function (f, k) {
          return (k ? I.arrow.replace('class="ic"', "") : "") + '<span class="iflow-step" role="listitem">' + esc(f) + "</span>";
        }) + "</div>" : "") +
        (inlineAvatars ? '<div class="avatars">' + map(creatorsByName(s.creators), creatorCard) + "</div>" : "") +
        '</div><div class="rv">' + sideFor(s, i) + "</div></div></section>";
    }

    return '<section class="hero cr-hero"><div class="wrap split s-7-5">' +
      '<div><div class="lockup"><img class="l-divo" src="' + D.assets.logo + '" alt="Divo" width="1380" height="650"><i class="l-x"></i>' +
      '<img class="l-warner" src="' + D.assets.warnerBlack + '" alt="Warner Music India" width="480" height="130"></div><br>' +
      '<span class="tag t-pink">' + esc(c.tag) + "</span>" +
      "<h1>" + hl(c.headline, [["Creator Economy", "h-pink"], ["South India", "h-lime r"]]) + "</h1>" +
      '<div class="tagline">' + map(c.tagline.split(/\s+/), function (wd) { return "<span>" + esc(wd) + "</span>"; }) + "</div>" +
      '<p class="lead">' + esc(c.sub) + "</p>" +
      '<div class="btn-row"><a class="btn btn-lg btn-lime" href="#apply">' + esc(D.cta.creators) + " " + I.arrow + "</a></div></div>" +
      '<div class="cr-collage">' + map(c.roster.slice(0, 3), creatorCard) + burst("burst spin", 14) + "</div>" +
      "</div></section>" +

      ticker(c.tagline.split(/\s+/).concat(c.services.map(function (s) { return s.title; })), "t-pink") +

      '<section class="sec band bg-blue" style="border-top:0"><div class="wrap">' + secHead("Timeline", "2014 to 2016", "t-lime") +
      '<div class="tl">' + map(c.timeline, function (t, i) {
        return (i ? '<span class="tl-arrow">' + I.bigArrow + "</span>" : "") +
          '<article class="card tl-item rv' + (i ? "" : " c-yellow") + '"><div class="tl-year">' + esc(t.year) + "</div><h3>" + esc(t.title) + "</h3><p>" + esc(t.body) + "</p></article>";
      }) + "</div></div></section>" +

      map(c.sections, story) +

      '<div class="strip stripes s-pink"></div>' +
      '<section class="sec band bg-yellow"><div class="wrap">' + secHead("Services", "What creators get", "t-pink r") +
      '<div class="grid g-4">' + map(c.services, function (s, i) {
        return '<article class="card pad feat lift rv" style="rotate:' + [-1, 1, -0.6, 1.2][i % 4] + 'deg"><div class="feat-top"><span class="num" style="background:var(--' + ["pink", "blue", "red", "ink"][i % 4] + ');color:' + (i % 4 === 0 ? "var(--ink)" : "#fff") + '">' + pad2(i + 1) +
          "</span></div><h3>" + esc(s.title) + "</h3><p>" + esc(s.body) + "</p>" + status(s.status, D.brands.statusLabels) + "</article>";
      }) + "</div></div></section>" +

      '<section class="sec"><div class="wrap">' + secHead("Roster", "Creators", "t-lime") +
      '<div class="roster big rv">' + map(c.roster, creatorCard) + "</div></div></section>" +

      '<section class="sec band bg-pink"><div class="wrap"><div class="join rv">' +
      '<div class="join-photo"><img src="' + esc(ph[c.join.photo]) + '" alt="' + esc(c.join.caption) + '" loading="lazy"><span class="chip c-black">' + esc(c.join.caption) + "</span></div>" +
      '<div class="join-body"><span class="tag t-white">' + esc(c.join.tag) + "</span><h2>" + esc(c.join.title) + "</h2><p class=\"lead\">" + esc(c.join.body) + "</p>" +
      '<a class="btn btn-lg btn-blue" href="#apply">' + esc(c.join.cta) + " " + I.arrow + "</a></div></div></div></section>" +

      '<div class="strip checker"></div>' +
      '<section class="sec bg-lime" id="apply"><div class="wrap split top">' +
      '<div class="rv"><span class="tag t-pink">' + esc(D.cta.creators) + '</span><h2 style="margin-top:18px">' + hl(c.form.title, [["Creator Network", "h-white r"]]) + "</h2>" +
      '<p class="lead" style="margin-top:22px">' + esc(c.form.intro) + "</p></div>" +
      '<form class="card pad form rv" data-form novalidate>' +
      map(c.form.fields, function (f, i) {
        var id = fieldId("c", i);
        return '<div class="field"><label for="' + id + '">' + esc(f) + '</label><input id="' + id + '" name="' + id + '" type="text"' + (/^name$/i.test(f) ? ' autocomplete="name"' : "") + "></div>";
      }) +
      '<fieldset class="field"><legend>' + esc(c.form.choiceLabel) + '</legend><div class="pills">' +
      map(c.form.choices, function (ch, i) {
        return '<label class="pill"><input type="radio" name="interest" value="' + esc(ch) + '"' + (i === 0 ? " checked" : "") + "><span>" + esc(ch) + "</span></label>";
      }) + "</div></fieldset>" +
      '<div><button class="btn btn-lg btn-blue" type="submit">' + esc(c.form.submit) + " " + I.arrow + "</button></div></form>" +
      "</div></section>";
  }

  /* ---------- CASE STUDY ---------- */
  function caseStudy() {
    var cs = D.caseStudy, w = D.work;
    var camp = w.campaigns.filter(function (x) { return x.slug === cs.slug; })[0] || { slug: cs.slug, brand: cs.brand, title: cs.title };
    var others = w.campaigns.filter(function (x) { return x.slug !== cs.slug; });
    var meta = [["Brand", cs.brand + (cs.parent ? " (" + cs.parent + ")" : "")], ["Category", cs.category], ["Platform", cs.platform], ["Period", cs.period]];
    return '<section class="hero cs-hero"><div class="wrap">' +
      '<div class="split s-7-5"><div>' +
      '<div class="crumbs"><a class="tag flat t-white" href="brands.html#work" style="text-decoration:none">Work</a>' + I.arrow + '<span class="tag flat t-red">' + esc(cs.brand) + "</span></div>" +
      "<h1>" + hl(cs.title, [["Sun Expert", ""]]) + '</h1><p class="lead">' + esc(cs.summary) + "</p>" +
      '<dl class="meta">' + map(meta, function (m) { return "<div><dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd></div>"; }) + "</dl></div>" +
      '<div class="cs-poster rv">' + poster(camp) + "</div></div>" +
      '<div class="stats rv">' + map(cs.stats, function (s) { return '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>"; }) + "</div>" +
      "</div></section>" +

      ticker(cs.steps.map(function (s) { return s.step; }), "t-yellow") +

      '<section class="sec"><div class="wrap">' + secHead("Case study", "From brief to results", "t-red") +
      '<ol class="steps">' + map(cs.steps, function (s, i) {
        return '<li class="card pad step rv"><span class="num" style="align-self:flex-start">' + pad2(i + 1) + "</span><h3>" + esc(s.step) + "</h3><p>" + esc(s.body) + '</p><span class="step-arrow">' + I.arrow.replace('class="ic"', "") + "</span></li>";
      }) + "</ol></div></section>" +

      '<section class="sec band bg-white"><div class="wrap">' + secHead("Media", "Campaign media", "") +
      '<div class="media"><div class="card media-main rv">' + poster(camp) + '<button class="play" type="button" aria-label="Play ' + esc(cs.title) + '">' + I.play + "</button></div>" +
      '<div class="media-side"><div class="card pad media-tile c-yellow rv"><span class="mono">Format</span><b>' + esc(cs.format) + "</b></div>" +
      '<div class="card pad media-tile rv" style="background:var(--ink);color:#fff"><span class="mono">Platform</span><b>' + esc(cs.platform) + "</b></div></div></div></div></section>" +

      '<section class="sec"><div class="wrap">' + secHead("Work", "More work", "t-white") +
      '<div class="grid g-4">' + map(others, function (x) { return campCard(x); }) + "</div></div></section>" +

      '<div class="strip checker"></div>' +
      '<section class="sec bg-black closing"><div class="wrap rv">' +
      '<span class="tag">' + esc(D.brands.tag) + '</span><h2 style="margin-top:22px">' + hl(D.brands.closing.title, [["your brand", "h-red"]]) + "</h2>" +
      '<p class="lead">' + esc(D.brands.closing.body) + "</p>" +
      '<div class="btn-row"><a class="btn btn-lg btn-red" href="brands.html#enquiry">' + esc(D.cta.brands) + " " + I.arrow + '</a><a class="btn btn-lg" href="brands.html#work">' + esc(D.brands.ctas[0]) + "</a></div>" +
      '<div><a class="next" href="' + esc(cs.next.href) + '"><small>Next</small><span>' + esc(cs.next.title) + "</span>" + I.arrow + "</a></div>" +
      "</div></section>";
  }

  /* ---------- mount ---------- */
  var bodyCls = { home: "v-home", brands: "v-brands", creators: "v-creators", case: "v-case" }[page] || "v-home";
  document.body.classList.add(bodyCls);
  var navEl = document.getElementById("nav"), mainEl = document.getElementById("main"), footEl = document.getElementById("contact");
  navEl.innerHTML = navHTML();
  mainEl.innerHTML = ({ home: home, brands: brands, creators: creators, case: caseStudy }[page] || home)();
  footEl.innerHTML = footerHTML();

  /* mobile menu */
  var toggle = navEl.querySelector(".nav-toggle");
  function setMenu(open) {
    navEl.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  }
  toggle.addEventListener("click", function () { setMenu(!navEl.classList.contains("open")); });
  navEl.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".nav-panel a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  if (location.hash === "#menu") setMenu(true);

  /* forms are non-functional */
  Array.prototype.forEach.call(document.querySelectorAll("[data-form]"), function (f) {
    f.addEventListener("submit", function (e) { e.preventDefault(); });
  });

  /* reveal on scroll: never leaves content hidden */
  (function () {
    var root = document.documentElement;
    var items = Array.prototype.slice.call(document.querySelectorAll(".rv"));
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window) || window.innerHeight > 2400 || !items.length) return;
    var fired = false;
    function show(el) {
      if (el.classList.contains("in")) return;
      el.classList.add("in");
      setTimeout(function () { el.classList.remove("rv"); el.classList.remove("in"); }, 700);
    }
    function showAll() { items.forEach(show); }
    root.classList.add("has-rv");
    var io = new IntersectionObserver(function (entries) {
      fired = true;
      entries.forEach(function (en) { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
    setTimeout(function () { if (!fired) { io.disconnect(); showAll(); } }, 900);
    window.addEventListener("pagehide", showAll);
  })();
})();
