/* Divo prototypes: BOLD EDITORIAL variant. Renders every page from window.DIVO (../shared/content.js). */
(function () {
  "use strict";
  var D = window.DIVO;
  var app = document.getElementById("app");
  if (!D || !app) return;

  var page = document.body.getAttribute("data-page");
  var isCreators = page === "creators";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  var I = {
    arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"/></svg>',
    check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 8.5 3.2 3.2L13 4.8"/></svg>',
    play: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 1.6v12.8L14 8z"/></svg>'
  };

  function chip(text, plain) {
    return '<span class="chip' + (plain ? " chip--plain" : "") + '">' + (plain ? "" : "<i></i>") + esc(text) + "</span>";
  }
  function btn(label, href, kind, extra) {
    return '<a class="btn btn--' + kind + (extra ? " " + extra : "") + '" href="' + href + '"><span>' + esc(label) +
      '</span><span class="btn__ic">' + I.arrow + "</span></a>";
  }
  function status(key) {
    return '<span class="status status--' + key + '"><i></i>' + esc(D.brands.statusLabels[key]) + "</span>";
  }
  /* headline split into masked words; pillAfter = index of the word after which the image pill sits */
  function split(text, pillAfter, pillSrc) {
    var words = String(text).split(" "), out = [];
    for (var i = 0; i < words.length; i++) {
      out.push('<span class="w"><span>' + esc(words[i]) + "</span></span>");
      if (pillAfter === i) {
        out.push('<span class="w"><span><span class="pill-img"><img src="' + pillSrc + '" alt=""></span></span></span>');
      }
    }
    return out.join(" ");
  }
  function num(value, cls) {
    var m = /^([\d.,]+)(.*)$/.exec(value);
    if (!m) return '<span class="num ' + (cls || "") + '">' + esc(value) + "</span>";
    return '<span class="num ' + (cls || "") + '" data-count="' + esc(m[1]) + '"><span class="num__v">' + esc(m[1]) + "</span>" +
      (m[2] ? "<small>" + esc(m[2]) + "</small>" : "") + "</span>";
  }
  function poster(c, i, cls) {
    return '<div class="poster poster--v' + (i % 5) + (cls ? " " + cls : "") + '">' +
      '<div class="poster__fb"><div class="poster__top"><span class="poster__brand"><img src="../assets/brands/' + D.brandSlug(c.brand) + '.jpg" alt="" onerror="this.remove()">' + esc(c.brand) + "</span><span>" + esc(c.platform) + "</span></div>" +
      '<div class="poster__title">' + esc(c.title) + "</div></div>" +
      '<img src="../assets/campaigns/' + c.slug + '.jpg" alt="' + esc(c.title) + ' campaign" onerror="this.remove()">' +
      "</div>";
  }
  function logo(name, cls) {
    return '<span class="logo' + (cls ? " " + cls : "") + '" title="' + esc(name) + '"><span class="logo__t">' + esc(name) + '</span><img src="../assets/brands/' + D.brandSlug(name) +
      '.jpg" alt="' + esc(name) + '" onerror="this.remove()"></span>';
  }
  function brandPill(name) {
    return '<span class="bpill"><img src="../assets/brands/' + D.brandSlug(name) + '.jpg" alt="" onerror="this.remove()">' + esc(name) + "</span>";
  }
  function initials(name) {
    var p = name.replace(/[^A-Za-z ]/g, "").split(" ").filter(Boolean);
    return (p.length > 1 ? p[0][0] + p[1][0] : name.slice(0, 2)).toUpperCase();
  }
  function rosterItem(name) {
    for (var i = 0; i < D.creators.roster.length; i++) if (D.creators.roster[i].name === name) return D.creators.roster[i];
    return { name: name, img: "" };
  }
  function avatar(r) {
    return '<span class="av"><span class="av__i" aria-hidden="true">' + esc(initials(r.name)) + "</span>" +
      (r.img ? '<img src="' + r.img + '" alt="' + esc(r.name) + '" onerror="this.remove()">' : "") + "</span>";
  }
  function marquee(itemsHtml, cls, dur) {
    var group = '<div class="marquee__group">' + itemsHtml.map(function (h) { return '<div class="marquee__item">' + h + "</div>"; }).join("") + "</div>";
    return '<div class="marquee ' + (cls || "") + '"' + (dur ? ' style="--dur:' + dur + 's"' : "") + '><div class="marquee__track">' +
      group + group.replace('class="marquee__group"', 'class="marquee__group" aria-hidden="true"') + "</div></div>";
  }
  function shead(tag, title, right, cls) {
    return '<div class="shead' + (right ? "" : " shead--full") + '"><div class="shead__l">' + chip(tag) +
      '<h2 class="display ' + (cls || "d-lg") + ' split">' + split(title) + "</h2></div>" +
      (right ? '<div class="shead__r rv">' + right + "</div>" : "") + "</div>";
  }
  function workCard(c, i, wide) {
    var isCase = c.slug === D.caseStudy.slug;
    var media = poster(c, i, "");
    return '<article class="work rv' + (wide ? " work--wide" : "") + '" style="--d:' + (i % 2) + '">' +
      (isCase ? '<a class="work__media zoom" href="case-study.html" aria-label="' + esc(c.title) + ' case study">' + media + "</a>"
              : '<div class="work__media zoom">' + media + "</div>") +
      '<div class="work__meta mono"><span>' + esc(c.category) + "</span><span>" + esc(c.platform) + "</span></div>" +
      '<div class="work__body"><div><h3 class="work__t">' + (isCase ? '<a href="case-study.html">' + esc(c.title) + "</a>" : esc(c.title)) +
      '</h3><p class="work__d">' + esc(c.card) + "</p></div>" +
      '<div class="work__res"><b>' + esc(c.resultShort) + '</b><span class="mono">' + esc(c.resultLabel) + "</span></div></div></article>";
  }

  /* ---------- shared: nav + footer ---------- */
  var current = { home: "index.html", brands: "brands.html", creators: "creators.html", "case": "case-study.html" }[page];
  function navHref(h) { return h === "#" ? "#" : h; }
  function nav() {
    var bKind = isCreators ? "outline" : "primary", cKind = isCreators ? "lime" : "outline";
    var links = D.nav.map(function (n) {
      return '<a href="' + navHref(n.href) + '"' + (n.href === current ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a>";
    }).join("");
    var mlinks = D.nav.map(function (n, i) {
      return '<a class="nav__m" href="' + navHref(n.href) + '"' + (n.href === current ? ' aria-current="page"' : "") + ">" + esc(n.label) + "<span>" + pad(i + 1) + "</span></a>";
    }).join("");
    return '<header class="nav' + (isCreators ? " t-dark" : "") + '"><div class="wrap nav__in">' +
      '<a class="nav__logo" href="index.html" aria-label="Divo home"><img src="' + D.assets.logo + '" alt="Divo" width="1380" height="650"></a>' +
      '<nav class="nav__links" aria-label="Main">' + links + "</nav>" +
      '<div class="nav__cta">' + btn(D.cta.brands, "brands.html#enquiry", bKind, "btn--sm") + btn(D.cta.creators, "creators.html#apply", cKind, "btn--sm") + "</div>" +
      '<button class="nav__burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>' +
      '<div class="nav__menu" id="menu"><nav aria-label="Mobile">' + mlinks + '</nav><div class="btns">' +
      btn(D.cta.brands, "brands.html#enquiry", bKind) + btn(D.cta.creators, "creators.html#apply", cKind) + "</div></div>" +
      "</div></header>";
  }
  var linkMap = { Brands: "brands.html", Creators: "creators.html", Work: "case-study.html", Contact: "#contact" };
  function footer() {
    var f = D.footer;
    return '<footer class="panel t-dark footer' + (isCreators ? " panel--raise" : "") + '" id="contact"><div class="wrap">' +
      '<div class="footer__top"><a class="footer__logo" href="index.html" aria-label="Divo home"><img src="' + D.assets.logo + '" alt="Divo" width="1380" height="650"></a>' +
      '<div class="footer__wmi"><img class="inv" src="' + D.assets.warnerBlack + '" alt="Warner Music India" width="480" height="130"><span class="mono">' + esc(f.line) + "</span></div></div>" +
      '<div class="footer__grid">' +
      '<div class="footer__col footer__col--a"><span class="mono">Office</span><strong>' + esc(f.company) + "</strong><address>" + esc(f.address) + "</address></div>" +
      '<div class="footer__col footer__col--b"><span class="mono">Email</span>' + f.emails.map(function (e) {
        return '<a class="footer__mail" href="mailto:' + e + '">' + esc(e) + "</a>";
      }).join("") + "</div>" +
      '<div class="footer__col footer__col--c"><span class="mono">Menu</span><div class="footer__links">' + f.links.map(function (l) {
        return '<a href="' + (linkMap[l] || "#") + '">' + esc(l) + "</a>";
      }).join("") + "</div></div>" +
      "</div>" +
      '<div class="footer__bot mono"><span>' + esc(f.company) + "</span><span>" + esc(f.line) + "</span></div>" +
      "</div></footer>";
  }

  /* ---------- HOME ---------- */
  function home() {
    var h = D.home, P = D.assets.photos, camps = D.work.campaigns;
    var b = h.paths[0], c = h.paths[1];
    var out = "";

    out += '<section class="hero"><div class="wrap">' +
      '<div class="hero__top rv">' + chip(h.tag) + "</div>" +
      '<h1 class="display d-xl split">' + split(h.headline, 3, P.studio1) + "</h1>" +
      '<div class="hero__grid"><p class="lead rv">' + esc(h.sub) + "</p></div></div>" +
      '<div class="paths">' +
        '<div class="path path--brands rv">' +
          '<div class="path__top">' + chip(b.label) + '<span class="mono">01</span></div>' +
          '<h2 class="path__title">' + esc(b.title) + "</h2>" +
          '<p class="path__line">' + esc(b.line) + "</p>" +
          '<p class="path__body">' + esc(b.body) + "</p>" +
          '<div class="path__visual"><div class="path__posters">' + poster(camps[1], 1, "poster--mini") + poster(camps[0], 0, "poster--mini") + poster(camps[3], 3, "poster--mini") + "</div></div>" +
          '<div class="path__foot">' + btn(b.cta, b.href, "primary") + "</div>" +
        "</div>" +
        '<div class="path path--creators t-dark rv" style="--d:1">' +
          '<div class="path__top">' + chip(c.label) + '<span class="mono">02</span></div>' +
          '<h2 class="path__title">' + esc(c.title) + "</h2>" +
          '<p class="path__line">' + esc(c.line) + "</p>" +
          '<p class="path__body">' + esc(c.body) + "</p>" +
          '<div class="path__visual"><div class="path__photo zoom"><img src="' + P.community + '" alt="Creator community">' +
            '<div class="path__avs">' + D.creators.roster.slice(0, 5).map(avatar).join("") + "</div></div></div>" +
          '<div class="path__foot">' + btn(c.cta, c.href, "lime") + "</div>" +
        "</div>" +
      "</div></section>";

    out += '<section class="panel t-dark" aria-label="Proof"><div class="wrap"><div class="proof__grid">' +
      h.proof.map(function (p, i) {
        return '<div class="proof__item rv" style="--d:' + (i % 3) + '"><span class="mono proof__idx">' + pad(i + 1) + " / " + pad(h.proof.length) + "</span>" +
          num(p.value) + '<span class="proof__label">' + esc(p.label) + "</span>" +
          (p.note ? '<span class="mono proof__note">' + esc(p.note) + "</span>" : "") + "</div>";
      }).join("") + "</div></div></section>";

    out += '<section class="sec"><div class="wrap">' + shead("What we do", "What we do") +
      '<div class="rows">' + h.whatWeDo.map(function (w, i) {
        return '<div class="row rv"><span class="mono row__n">[' + pad(i + 1) + ']</span><h3 class="row__t">' + esc(w.title) + '</h3><p class="row__d">' + esc(w.body) + "</p></div>";
      }).join("") + "</div></div></section>";

    out += '<section class="sec" style="padding-top:0" id="work"><div class="wrap">' +
      shead("Featured work", "Featured work", '<p class="lead">' + esc(D.work.intro) + "</p>") +
      '<div class="works works--asym">' + camps.map(function (cc, i) { return workCard(cc, i, i === 4); }).join("") + "</div></div></section>";

    out += '<section class="sec--tight" aria-label="Brands"><div class="wrap"><div class="strip__head">' + chip("Brands") +
      "</div></div>" + marquee(D.headlineBrands.map(function (n) { return logo(n) + '<span class="marquee__name">' + esc(n) + "</span>"; }), "", 40) + "</section>";

    out += '<section class="sec" style="padding-bottom:var(--inset)"></section>' +
      '<section class="panel t-dark" style="--tag:var(--lime);--hi:var(--lime)"><div class="wrap">' +
      '<div class="strip__head"><div class="shead__l">' + chip("Creators") + '<h2 class="display d-lg split">' + split(D.creators.tagline) + "</h2></div>" +
      '<div class="rv">' + btn(D.cta.creators, "creators.html", "lime") + "</div></div>" +
      '<div class="cstrip">' + D.creators.roster.map(function (r, i) {
        return '<div class="cstrip__i rv" style="--d:' + i + '">' + avatar(r) + '<span class="mono">' + esc(r.name) + "</span></div>";
      }).join("") + "</div></div></section>";

    out += '<section class="sec"><div class="wrap">' + shead("Why Divo", "Why Divo") +
      '<div class="why">' + h.whyDivo.map(function (w, i) {
        return '<div class="why__i rv" style="--d:' + i + '"><span class="mono">[' + pad(i + 1) + ']</span><h3 class="why__t">' + esc(w.title) + "</h3><p>" + esc(w.body) + "</p></div>";
      }).join("") + "</div></div></section>";

    out += '<section class="panel t-red"><div class="wrap"><div class="closing">' + chip(h.tag) +
      '<h2 class="display d-xl split">' + split(h.headline) + "</h2>" +
      '<div class="btns rv">' + btn(D.cta.brands, "brands.html#enquiry", "light") + btn(D.cta.creators, "creators.html#apply", "ink") + "</div></div></div></section>";
    return out;
  }

  /* ---------- BRANDS ---------- */
  function brands() {
    var b = D.brands, camps = D.work.campaigns, P = D.assets.photos, out = "";

    out += '<section class="hero"><div class="wrap">' +
      '<div class="hero__top rv">' + chip(b.tag) + "</div>" +
      '<h1 class="display d-xl split" style="font-size:clamp(40px,6.3vw,100px)">' + split(b.headline) + "</h1>" +
      '<div class="hero__grid"><p class="lead rv">' + esc(b.sub) + '</p><div class="hero__side rv"><div class="btns">' +
      btn(b.ctas[0], "#work", "primary") + btn(b.ctas[1], "#enquiry", "outline") + "</div></div></div></div>" +
      '<div class="bhero__media rv">' + poster(camps[1], 1) + poster(camps[0], 0) + poster(camps[2], 2) + "</div></section>";

    out += '<section class="panel t-dark" style="margin-top:var(--inset)"><div class="wrap"><div class="more">' +
      '<div class="more__l">' + chip("Approach") + '<h2 class="display d-lg split">' + split(b.more.title) + "</h2></div>" +
      '<div class="more__r rv">' + b.more.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      '<p class="mute">' + esc(b.partners) + "</p></div>" +
      '<div class="more__photo zoom rv"><img src="' + P.team + '" alt="The Divo team at work"></div>' +
      '<div class="more__alt rv"><b>' + esc(b.altHeadline) + "</b>" + btn(D.cta.talk, "#enquiry", "light") + "</div>" +
      "</div></div></section>";

    out += '<section class="sec"><div class="wrap">' + shead("Process", "How it works") +
      '<ol class="flow">' + b.howItWorks.map(function (s, i) {
        return '<li class="flow__s rv" style="--d:' + i + '"><span class="mono"><span>Step ' + pad(i + 1) + "</span>" + I.arrow + '</span><h3 class="flow__t">' + esc(s) + "</h3></li>";
      }).join("") + "</ol></div></section>";

    out += '<section class="sec" style="padding-top:0"><div class="wrap">' + shead("What we do", "Capabilities") +
      '<ol class="caps">' + b.capabilities.map(function (c, i) {
        return '<li class="cap rv' + (i === 0 ? " is-on" : "") + '"><span class="mono cap__n">[' + pad(i + 1) + ']</span><h3 class="cap__t">' + esc(c.title) +
          '</h3><p class="cap__d">' + esc(c.body) + '</p><span class="cap__s">' + status(c.status) + "</span></li>";
      }).join("") + "</ol></div></section>";

    out += '<section class="panel t-dark" id="work"><div class="wrap">' +
      shead("Work", "Selected work", '<p class="lead">' + esc(D.work.intro) + "</p>") +
      '<div class="works works--asym">' + camps.map(function (c, i) { return workCard(c, i, i === 4); }).join("") + "</div></div></section>";

    out += '<section class="sec"><div class="wrap">' + shead("Brands", "Brands by category") + '<div class="wall">' +
      D.logoWall.map(function (cat, i) {
        return '<div class="wall__cat rv"><div class="wall__head"><span class="mono">[' + pad(i + 1) + "]</span><h3>" + esc(cat.category) + '</h3></div><div class="wall__groups">' +
          cat.groups.map(function (g) {
            var cells = '<div class="wall__brands">' + g.brands.map(function (n) { return logo(n); }).join("") + "</div>";
            return g.parent
              ? '<div class="wall__group"><div class="wall__parent">' + logo(g.parent) + '<span><span class="mono">Parent company</span><b>' + esc(g.parent) + "</b></span></div>" + cells + "</div>"
              : '<div class="wall__group wall__group--solo">' + cells + "</div>";
          }).join("") + "</div></div>";
      }).join("") + '<hr class="rule"></div></div></section>';

    out += '<section class="sec" style="padding-top:0"><div class="wrap">' + shead("Case studies", "Work by category") + "</div>" +
      '<div class="cats" style="margin-inline:var(--inset)">' + D.work.categories.map(function (c, i) {
        return '<article class="cat rv" style="--d:' + (i % 4) + '"><span class="mono">[' + pad(i + 1) + "]</span><h3>" + esc(c.title) + "</h3><p>" + esc(c.body) +
          '</p><div class="chips">' + c.brands.map(brandPill).join("") + "</div></article>";
      }).join("") + "</div></section>";

    out += '<section class="panel t-dark"><div class="wrap">' + shead("Watch", "Showreels") + '<div class="reels">' +
      b.showreels.map(function (r, i) {
        return '<div class="reel rv" style="--d:' + i + '"><button class="reel__tile" type="button" aria-label="' + esc(r.cta) + '">' +
          '<span class="mono">Showreel ' + pad(i + 1) + '</span><span class="play">' + I.play + "</span><h3>" + esc(r.title) + "</h3></button>" +
          "<p>" + esc(r.body) + '</p><button class="link-arrow" type="button">' + esc(r.cta) + I.arrow + "</button></div>";
      }).join("") + "</div></div></section>";

    out += '<section class="sec"><div class="wrap">' +
      shead(b.platforms.title, "Platforms we work across", '<p class="lead">' + esc(b.platforms.body) + "</p>") +
      '<div class="plats rv">' + b.platforms.list.map(function (p) { return '<span class="plat">' + esc(p) + "</span>"; }).join("") + "</div></div></section>";

    out += '<section class="panel t-red" id="enquiry"><div class="wrap"><div class="contact">' +
      '<div class="contact__l">' + chip("Contact") + '<h2 class="display d-lg split">' + split(b.closing.title) + '</h2><p class="lead rv">' + esc(b.closing.body) +
      '</p><a class="contact__mail rv" href="mailto:' + b.closing.email + '">' + esc(b.closing.email) + "</a></div>" +
      '<div class="contact__r rv"><form class="form" novalidate><div class="form__head"><h3>' + esc(b.form.title) + "</h3><p>" + esc(b.form.intro) + "</p></div>" +
      b.form.fields.map(function (f, i) {
        var id = "bf" + i, last = i === b.form.fields.length - 1;
        var type = /email/i.test(f) ? "email" : "text";
        return '<div class="field' + (last ? " field--full" : "") + '"><label for="' + id + '">' + esc(f) + "</label>" +
          (last ? '<textarea id="' + id + '" name="' + id + '" rows="3"></textarea>' : '<input id="' + id + '" name="' + id + '" type="' + type + '" autocomplete="off">') + "</div>";
      }).join("") +
      '<div class="form__foot"><button class="btn btn--light" type="submit"><span>' + esc(b.form.submit) + '</span><span class="btn__ic"><span class="ic-go">' + I.arrow +
      '</span><span class="ic-done">' + I.check + "</span></span></button></div></form></div>" +
      "</div></div></section>";
    return out;
  }

  /* ---------- CREATORS ---------- */
  function creators() {
    var c = D.creators, P = D.assets.photos, out = "";

    out += '<section class="hero"><div class="wrap">' +
      '<div class="hero__top rv"><div class="lockup"><img class="lockup__divo" src="' + D.assets.logo + '" alt="Divo" width="1380" height="650"><i></i>' +
      '<img class="lockup__wmi inv" src="' + D.assets.warnerBlack + '" alt="Warner Music India" width="480" height="130"></div></div>' +
      '<div class="hero__top rv">' + chip(c.tag) + "</div>" +
      '<h1 class="display d-xl split">' + split(c.headline) + "</h1>" +
      '<div class="hero__grid"><p class="lead rv">' + esc(c.sub) + '</p><div class="hero__side rv">' + btn(D.cta.creators, "#apply", "lime") + "</div></div></div>" +
      '<div style="margin-top:clamp(36px,4.5vw,64px)">' + marquee(['<span class="marquee__txt">' + esc(c.tagline) + "</span>", '<span class="marquee__txt hi">' + esc(c.tagline) + "</span>"], "marquee--big", 26) + "</div></section>";

    out += '<section class="sec" style="padding-top:clamp(24px,3vw,48px)"><div class="wrap"><div class="strip__head">' + chip("Timeline") + "</div>" +
      '<div class="tl">' + c.timeline.map(function (t, i) {
        return '<div class="tl__i rv" style="--d:' + i + '"><span class="tl__y" data-count="' + t.year + '"><span class="num__v">' + t.year + '</span></span><h3 class="tl__t">' + esc(t.title) + "</h3><p>" + esc(t.body) + "</p></div>";
      }).join("") + "</div></div></section>";

    c.sections.forEach(function (s, i) {
      var extras = "", media = "";
      if (s.flow) {
        extras += '<div class="steps4">' + s.flow.map(function (f, j) { return (j ? I.arrow : "") + "<b>" + esc(f) + "</b>"; }).join("") + "</div>";
      }
      if (s.creators) {
        extras += '<div class="who">' + s.creators.map(function (n) { return '<span class="who__i">' + avatar(rosterItem(n)) + esc(n) + "</span>"; }).join("") + "</div>";
      }
      if (s.badge) extras += '<span class="badge"><i></i>' + esc(s.badge) + "</span>";
      if (s.photos && s.photos.length > 1) {
        media = '<div class="story__media rv"><div class="photos photos--2">' + s.photos.map(function (k) {
          return '<figure class="zoom"><img src="' + P[k] + '" alt="' + esc(s.caption || s.title) + '"></figure>';
        }).join("") + "</div>" + (s.caption ? '<span class="mono cap-mono">' + esc(s.caption) + "</span>" : "") + "</div>";
      } else if (s.photos) {
        media = '<div class="story__media rv"><div class="photo1 zoom"><img src="' + P[s.photos[0]] + '" alt="' + esc(s.title) + '"></div></div>';
      }
      var inner = '<div class="story" id="' + s.key + '"><span class="mono story__n">[' + pad(i + 1) + "]</span>" +
        '<div class="story__h">' + chip(s.tag) + '<h2 class="split">' + split(s.title) + "</h2></div>" +
        '<div class="story__b rv"><p>' + esc(s.body) + "</p>" + extras + "</div>" + media + "</div>";
      out += s.key === "studios"
        ? '<section class="panel t-light"><div class="wrap">' + inner + "</div></section>"
        : '<section><div class="wrap">' + inner + "</div></section>";
    });

    out += '<section class="sec" style="border-top:1.5px dotted var(--line);margin-top:0"><div class="wrap">' + shead("Services", c.tagline) + "</div>" +
      '<div class="svcs" style="margin-inline:var(--inset)">' + c.services.map(function (s, i) {
        return '<article class="svc rv" style="--d:' + i + '"><div class="svc__top"><span class="mono">[' + pad(i + 1) + "]</span>" + status(s.status) + "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.body) + "</p></article>";
      }).join("") + "</div></section>";

    out += '<section class="sec" style="padding-top:0"><div class="wrap">' + shead("Roster", "Creators") +
      '<div class="roster">' + c.roster.map(function (r, i) {
        return '<article class="rcard">' + avatar(r) + '<span class="mono">' + pad(i + 1) + " / " + pad(c.roster.length) + "</span><h3>" + esc(r.name) + "</h3></article>";
      }).join("") + "</div></div></section>";

    out += '<section class="panel t-light"><div class="wrap"><div class="join">' +
      '<div class="join__media rv"><figure class="zoom"><img src="' + P[c.join.photo] + '" alt="' + esc(c.join.caption) + '"></figure><span class="mono cap-mono">' + esc(c.join.caption) + "</span></div>" +
      '<div class="join__b">' + chip(c.join.tag) + '<h2 class="display d-lg split">' + split(c.join.title) + '</h2><p class="rv">' + esc(c.join.body) + '</p><div class="rv">' + btn(c.join.cta, "#apply", "ink") + "</div></div>" +
      "</div></div></section>";

    out += '<section class="panel t-lime" id="apply"><div class="wrap"><div class="contact">' +
      '<div class="contact__l">' + chip("Apply") + '<h2 class="display d-lg split">' + split(c.form.title) + '</h2><p class="lead rv">' + esc(c.form.intro) + "</p></div>" +
      '<div class="contact__r rv"><form class="form" novalidate>' +
      c.form.fields.map(function (f, i) {
        var id = "cf" + i, full = i === 2;
        return '<div class="field' + (full ? " field--full" : "") + '"><label for="' + id + '">' + esc(f) + '</label><input id="' + id + '" name="' + id + '" type="text" autocomplete="off"></div>';
      }).join("") +
      '<fieldset class="field field--full"><legend>' + esc(c.form.choiceLabel) + '</legend><div class="pills">' +
      c.form.choices.map(function (ch, i) {
        return '<label><input type="radio" name="interest" value="' + esc(ch) + '"' + (i === 0 ? " checked" : "") + "><span>" + esc(ch) + "</span></label>";
      }).join("") + "</div></fieldset>" +
      '<div class="form__foot"><button class="btn btn--ink" type="submit"><span>' + esc(c.form.submit) + '</span><span class="btn__ic"><span class="ic-go">' + I.arrow +
      '</span><span class="ic-done">' + I.check + "</span></span></button></div></form></div>" +
      "</div></div></section>";
    return out;
  }

  /* ---------- CASE STUDY ---------- */
  function caseStudy() {
    var s = D.caseStudy, camps = D.work.campaigns, out = "";
    var self = camps.filter(function (c) { return c.slug === s.slug; })[0] || camps[0];
    var meta = [["Brand", s.brand + " (" + s.parent + ")"], ["Category", s.category], ["Platform", s.platform], ["Period", s.period], ["Format", s.format]];

    out += '<section class="hero"><div class="wrap">' +
      '<div class="hero__top rv">' + chip("Case study") + chip(s.category, true) + chip(s.platform, true) + chip(s.period, true) + "</div>" +
      '<p class="mono hi rv" style="margin-bottom:14px;font-size:14px">' + esc(s.brand) + "</p>" +
      '<h1 class="display d-xl split">' + split(s.title) + "</h1>" +
      '<div class="hero__grid"><p class="lead rv" style="color:var(--fg)">' + esc(s.summary) + "</p></div>" +
      '<dl class="cs__meta rv">' + meta.map(function (m) { return '<div><dt class="mono">' + m[0] + "</dt><dd>" + esc(m[1]) + "</dd></div>"; }).join("") + "</dl>" +
      '<div class="cs__stats">' + s.stats.map(function (st, i) {
        return '<div class="cs__stat rv" style="--d:' + i + '">' + num(st.value) + '<span class="mono">' + esc(st.label) + "</span></div>";
      }).join("") + "</div></div></section>";

    out += '<section aria-label="Campaign media"><div class="media rv">' + poster(self, 0, "poster--wide") +
      '<div class="tile tile--ink"><span class="mono">Platform</span><b>' + esc(s.platform) + '</b><img src="../assets/campaigns/' + s.slug + '-2.jpg" alt="' + esc(s.title) + ' creator content" onerror="this.remove()"></div>' +
      '<div class="tile tile--soft"><span class="mono">Format</span><b>' + esc(s.format) + '</b><img src="../assets/campaigns/' + s.slug + '-3.jpg" alt="' + esc(s.title) + ' creator content" onerror="this.remove()"></div>' +
      "</div></section>";

    out += '<section class="panel t-dark" style="margin-top:var(--inset)"><div class="wrap">' + shead("The campaign", "From challenge to results") +
      '<ol class="vsteps">' + s.steps.map(function (st, i) {
        return '<li class="vstep rv"><span class="vstep__n">' + pad(i + 1) + '</span><h3 class="vstep__t">' + esc(st.step) + '</h3><p class="vstep__d">' + esc(st.body) + "</p></li>";
      }).join("") + "</ol></div></section>";

    out += '<section class="sec"><div class="wrap">' + shead("Work", "More work") +
      '<div class="works works--row">' + camps.filter(function (c) { return c.slug !== s.slug; }).map(function (c, i) { return workCard(c, i + 1); }).join("") + "</div>" +
      '<a class="next rv" href="' + s.next.href + '"><span><span class="mono">Next case study</span><b>' + esc(s.next.title) + '</b></span><span class="btn__ic">' + I.arrow + "</span></a>" +
      "</div></section>";

    out += '<section class="panel t-red"><div class="wrap"><div class="cta">' +
      '<div class="cta__l">' + chip(D.brands.tag) + '<h2 class="display d-lg split">' + split(D.brands.closing.title) + "</h2></div>" +
      '<div class="cta__r rv"><p class="lead">' + esc(D.brands.closing.body) + '</p><div class="btns">' + btn(D.cta.brands, "brands.html#enquiry", "light") + btn(D.cta.talk, "brands.html#enquiry", "ink") + "</div></div>" +
      "</div></div></section>";
    return out;
  }

  /* ---------- render ---------- */
  var body = { home: home, brands: brands, creators: creators, "case": caseStudy }[page] || home;
  if (!reduce && "IntersectionObserver" in window) document.documentElement.classList.add("anim");
  app.innerHTML = nav() + '<main id="main">' + body() + "</main>" + footer();
  /* a window as tall as the whole page (full-page capture, print) or ?still=1: no entrance motion at all */
  var still = /[?&]still=1/.test(location.search) || window.innerHeight > 2400 || window.innerHeight >= document.documentElement.scrollHeight - 40;
  if (still) { reduce = true; document.documentElement.classList.remove("anim"); }

  /* ---------- behaviour ---------- */
  var navEl = app.querySelector(".nav"), burger = app.querySelector(".nav__burger");
  function setMenu(open) {
    navEl.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("no-scroll", open);
  }
  burger.addEventListener("click", function () { setMenu(!navEl.classList.contains("is-open")); });
  app.querySelector(".nav__menu").addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", function () { if (window.innerWidth >= 1240) setMenu(false); });

  Array.prototype.forEach.call(app.querySelectorAll("form"), function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var b = f.querySelector('button[type="submit"]');
      if (b) b.classList.add("is-sent");
    });
  });
  Array.prototype.forEach.call(app.querySelectorAll('a[href="#"]'), function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });

  /* capabilities: the hovered row becomes the open one */
  var caps = app.querySelectorAll(".cap");
  Array.prototype.forEach.call(caps, function (c) {
    c.addEventListener("mouseenter", function () {
      Array.prototype.forEach.call(caps, function (o) { o.classList.remove("is-on"); });
      c.classList.add("is-on");
    });
  });

  /* line index per word, for the line-by-line headline reveal */
  function indexLines() {
    Array.prototype.forEach.call(app.querySelectorAll(".split"), function (h) {
      var top = null, line = -1;
      Array.prototype.forEach.call(h.querySelectorAll(":scope > .w"), function (w) {
        var t = w.offsetTop;
        if (top === null || Math.abs(t - top) > 6) { line++; top = t; }
        w.firstElementChild.style.setProperty("--l", line);
      });
    });
  }
  indexLines();

  /* counters: count up once; the final text is already in the markup */
  function count(el) {
    if (el.__done) return; el.__done = true;
    var v = el.querySelector(".num__v"); if (!v) return;
    var raw = el.getAttribute("data-count").replace(/,/g, "");
    var end = parseFloat(raw), dec = (raw.split(".")[1] || "").length;
    var final = v.textContent;
    if (reduce || isNaN(end)) return;
    if (end >= 1900 && end <= 2100 && !dec) return; /* a year is not a quantity: never count it */
    var from = 0, dur = 1300, t0 = null;
    function frame(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      v.textContent = p < 1 ? (from + (end - from) * e).toFixed(dec) : final;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    setTimeout(function () { v.textContent = final; }, dur + 400);
  }

  var targets = app.querySelectorAll(".rv, .split, [data-count]");
  function show(el) {
    el.classList.add("is-in");
    if (el.hasAttribute("data-count")) count(el);
  }
  function showAll() { Array.prototype.forEach.call(targets, show); }

  if (!document.documentElement.classList.contains("anim")) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });
    Array.prototype.forEach.call(targets, function (t) { io.observe(t); });
    /* safety: if the viewport is as tall as the page (or the observer stays silent), show everything */
    var guard = function () {
      var docH = document.documentElement.scrollHeight;
      if (window.innerHeight >= docH - 40) showAll();
    };
    setTimeout(guard, 600);
    window.addEventListener("load", function () { indexLines(); setTimeout(guard, 300); });
    setTimeout(function () {
      if (!app.querySelector(".is-in")) showAll();
    }, 1800);
  }
})();
